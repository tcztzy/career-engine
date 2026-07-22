#!/usr/bin/env python3
"""Deterministic gates and records for a one-company/one-role application flow.

The script deliberately does not scrape jobs, choose roles, write application
answers, or submit forms. A human or external harness records evidence in a
small TOML file; this CLI applies stable rules to that evidence.
"""

from __future__ import annotations

import argparse
import csv
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import tomllib
from calendar import monthrange
from dataclasses import dataclass
from datetime import date, datetime, timezone
from pathlib import Path
from typing import Any, Iterable


EXIT_INVALID = 1
EXIT_BLOCKED = 2

LEDGER_FIELDS = [
    "event_id",
    "company_group",
    "company",
    "role",
    "event_date",
    "status",
    "route",
    "receipt_kind",
    "receipt_id",
    "job_url",
    "resume_path",
    "resume_sha256",
    "reopen_on",
    "reason",
    "recorded_at",
]

DEFAULT_POLICY: dict[str, Any] = {
    "schema": "application-policy.v1",
    "cooldown_months": 6,
    "freshness_days": 3,
    "resume_max_pages": 2,
    "accepted_immigration_evidence_scopes": ["exact_role"],
    "allowed_required_languages": ["English"],
    "allowed_countries": [],
    "low_priority_countries": [],
    "legacy_freeze_markdown": "",
}


@dataclass(frozen=True)
class Finding:
    code: str
    message: str

    def as_dict(self) -> dict[str, str]:
        return {"code": self.code, "message": self.message}


def _norm(value: str) -> str:
    return re.sub(r"\s+", " ", value.strip()).casefold()


def _parse_date(value: str, field: str) -> date:
    try:
        return date.fromisoformat(value)
    except (TypeError, ValueError) as exc:
        raise ValueError(f"{field} must be YYYY-MM-DD, got {value!r}") from exc


def _add_months(day: date, months: int) -> date:
    month_index = day.month - 1 + months
    year = day.year + month_index // 12
    month = month_index % 12 + 1
    return date(year, month, min(day.day, monthrange(year, month)[1]))


def _load_toml(path: Path) -> dict[str, Any]:
    with path.open("rb") as handle:
        return tomllib.load(handle)


def load_policy(path: Path) -> dict[str, Any]:
    data = dict(DEFAULT_POLICY)
    data.update(_load_toml(path))
    if data.get("schema") != "application-policy.v1":
        raise ValueError("policy schema must be application-policy.v1")
    return data


def load_candidate(path: Path) -> dict[str, Any]:
    data = _load_toml(path)
    if data.get("schema") != "application-candidate.v1":
        raise ValueError("candidate schema must be application-candidate.v1")
    data["_candidate_path"] = str(path.resolve())
    return data


def load_aliases(path: Path | None) -> dict[str, str]:
    if path is None or not path.exists():
        return {}
    aliases: dict[str, str] = {}
    with path.open(newline="", encoding="utf-8") as handle:
        reader = csv.DictReader(handle)
        if reader.fieldnames != ["alias", "company_group"]:
            raise ValueError("alias CSV header must be: alias,company_group")
        for row in reader:
            if None in row or any(value is None for value in row.values()):
                raise ValueError("alias CSV contains a malformed row")
            alias = row["alias"].strip()
            group = row["company_group"].strip()
            if not alias or not group:
                continue
            aliases[_norm(alias)] = group
            aliases.setdefault(_norm(group), group)
    return aliases


def resolve_company_group(company: str, declared: str, aliases: dict[str, str]) -> tuple[str, Finding | None]:
    aliased = aliases.get(_norm(company)) or aliases.get(_norm(declared))
    if aliased and declared and _norm(aliased) != _norm(declared):
        return aliased, Finding(
            "company_group_conflict",
            f"{company!r} maps to company group {aliased!r}, not declared group {declared!r}.",
        )
    return aliased or declared or company, None


def load_ledger(path: Path) -> list[dict[str, str]]:
    if not path.exists():
        return []
    with path.open(newline="", encoding="utf-8") as handle:
        reader = csv.DictReader(handle)
        if reader.fieldnames != LEDGER_FIELDS:
            raise ValueError(f"ledger CSV header must be: {','.join(LEDGER_FIELDS)}")
        rows = [dict(row) for row in reader]
        if any(None in row or any(value is None for value in row.values()) for row in rows):
            raise ValueError("ledger CSV contains a malformed row")
        return rows


def _split_freeze_companies(cell: str) -> list[str]:
    cell = re.sub(r"\s*\([^)]*\)\s*$", "", cell.strip())
    cell = re.sub(r",\s+including\b.*$", "", cell, flags=re.IGNORECASE)
    return [part.strip() for part in cell.split(",") if part.strip()]


def load_legacy_freezes(path: Path | None, aliases: dict[str, str]) -> list[dict[str, str]]:
    if path is None or not path.exists():
        return []
    rows: list[dict[str, str]] = []
    in_section = False
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.strip() == "## Company freeze ledger":
            in_section = True
            continue
        if in_section and line.startswith("## "):
            break
        if not in_section:
            continue
        match = re.match(r"^\|\s*(\d{4}-\d{2}-\d{2})\s*\|\s*(.*?)\s*\|$", line)
        if not match:
            continue
        reopen_on, companies = match.groups()
        for company in _split_freeze_companies(companies):
            group = aliases.get(_norm(company), company)
            rows.append(
                {
                    "event_id": f"legacy-{hashlib.sha256((group + reopen_on).encode()).hexdigest()[:12]}",
                    "company_group": group,
                    "company": company,
                    "role": "",
                    "event_date": "",
                    "status": "legacy_freeze",
                    "route": "legacy_markdown",
                    "receipt_kind": "",
                    "receipt_id": "",
                    "job_url": "",
                    "resume_path": "",
                    "resume_sha256": "",
                    "reopen_on": reopen_on,
                    "reason": f"Imported read-only from {path}",
                    "recorded_at": "",
                }
            )
    return rows


def gmail_query(candidate: dict[str, Any]) -> str:
    terms: list[str] = []
    for value in [candidate.get("company", ""), candidate.get("company_group", "")]:
        if value and _norm(value) not in {_norm(item) for item in terms}:
            terms.append(str(value))
    for value in candidate.get("dedupe_terms", []):
        if value and _norm(str(value)) not in {_norm(item) for item in terms}:
            terms.append(str(value))
    escaped = [f'"{term.replace(chr(34), "")}"' for term in terms]
    return f"({' OR '.join(escaped)}) -in:trash" if escaped else "-in:trash"


def _candidate_relative_path(candidate: dict[str, Any], raw: str) -> Path:
    path = Path(raw).expanduser()
    if path.is_absolute():
        return path
    candidate_path = Path(candidate["_candidate_path"])
    return (candidate_path.parent / path).resolve()


def inspect_pdf(candidate: dict[str, Any], policy: dict[str, Any]) -> tuple[dict[str, Any], list[Finding], list[Finding]]:
    blockers: list[Finding] = []
    warnings: list[Finding] = []
    raw_path = str(candidate.get("resume_path", "")).strip()
    result: dict[str, Any] = {"path": raw_path, "exists": False, "sha256": "", "pages": None}
    if not raw_path:
        blockers.append(Finding("resume_missing", "resume_path is required."))
        return result, blockers, warnings

    path = _candidate_relative_path(candidate, raw_path)
    result["path"] = str(path)
    if not path.is_file():
        blockers.append(Finding("resume_not_found", f"Resume does not exist: {path}"))
        return result, blockers, warnings
    result["exists"] = True
    if path.suffix.casefold() != ".pdf":
        blockers.append(Finding("resume_not_pdf", "Resume must be a PDF."))
        return result, blockers, warnings
    with path.open("rb") as handle:
        header = handle.read(5)
    if header != b"%PDF-":
        blockers.append(Finding("resume_bad_magic", "Resume file does not start with a PDF header."))
        return result, blockers, warnings
    result["bytes"] = path.stat().st_size
    result["sha256"] = hashlib.sha256(path.read_bytes()).hexdigest()

    pdfinfo = shutil.which("pdfinfo")
    if pdfinfo:
        proc = subprocess.run(
            [pdfinfo, str(path)],
            capture_output=True,
            text=True,
            timeout=15,
            check=False,
        )
        if proc.returncode != 0:
            blockers.append(Finding("pdfinfo_failed", f"pdfinfo rejected the resume: {proc.stderr.strip()}"))
        else:
            page_match = re.search(r"^Pages:\s*(\d+)\s*$", proc.stdout, flags=re.MULTILINE)
            if page_match:
                pages = int(page_match.group(1))
                result["pages"] = pages
                maximum = int(policy.get("resume_max_pages", 2))
                if maximum > 0 and pages > maximum:
                    blockers.append(Finding("resume_too_long", f"Resume has {pages} pages; maximum is {maximum}."))
            else:
                blockers.append(Finding("pdf_pages_unknown", "pdfinfo did not report a page count."))
    else:
        warnings.append(Finding("pdfinfo_unavailable", "pdfinfo is unavailable; page count was not checked."))

    if candidate.get("resume_visual_reviewed") is not True:
        blockers.append(Finding("visual_review_missing", "Set resume_visual_reviewed=true only after page-by-page review."))
    review_date = str(candidate.get("resume_reviewed_on", "")).strip()
    if not review_date:
        blockers.append(Finding("visual_review_date_missing", "resume_reviewed_on is required."))
    else:
        try:
            _parse_date(review_date, "resume_reviewed_on")
        except ValueError as exc:
            blockers.append(Finding("visual_review_date_invalid", str(exc)))
    return result, blockers, warnings


def _legacy_path(policy: dict[str, Any], policy_path: Path, override: Path | None) -> Path | None:
    if override is not None:
        return override
    configured = str(policy.get("legacy_freeze_markdown", "")).strip()
    if not configured:
        return None
    path = Path(configured).expanduser()
    return path if path.is_absolute() else (policy_path.parent / path).resolve()


def _record_blocks_company(
    row: dict[str, str],
    group: str,
    today: date,
    planned_route: str = "",
) -> Finding | None:
    if _norm(row.get("company_group", "")) != _norm(group):
        return None
    status = row.get("status", "")
    reopen_raw = row.get("reopen_on", "").strip()
    if status == "route_hold":
        same_route = planned_route and _norm(row.get("route", "")) == _norm(planned_route)
        if same_route and (not reopen_raw or today < _parse_date(reopen_raw, "reopen_on")):
            return Finding(
                "route_process_hold",
                f"{group} route {planned_route!r} is on hold: {row.get('reason', '')}",
            )
        return None
    if status == "process_hold" and not reopen_raw:
        return Finding("company_process_hold", f"{group} has an open process hold: {row.get('reason', '')}")
    if reopen_raw:
        try:
            reopen_on = _parse_date(reopen_raw, "reopen_on")
        except ValueError as exc:
            return Finding("ledger_date_invalid", str(exc))
        if today < reopen_on:
            return Finding(
                "company_frozen",
                f"{group} is unavailable until {reopen_on.isoformat()} ({status or 'recorded event'}).",
            )
    elif status in {"submitted", "screening", "interview", "offer", "rejected", "withdrawn", "legacy_freeze"}:
        return Finding("company_open_ended_freeze", f"{group} has {status!r} without reopen_on.")
    return None


def build_report(
    candidate: dict[str, Any],
    policy: dict[str, Any],
    policy_path: Path,
    ledger_rows: list[dict[str, str]],
    aliases: dict[str, str],
    today: date,
    legacy_override: Path | None = None,
) -> dict[str, Any]:
    blockers: list[Finding] = []
    warnings: list[Finding] = []
    company = str(candidate.get("company", "")).strip()
    declared_group = str(candidate.get("company_group", "")).strip()
    role = str(candidate.get("role", "")).strip()
    for field, value in [("company", company), ("company_group", declared_group), ("role", role), ("job_url", str(candidate.get("job_url", "")).strip())]:
        if not value:
            blockers.append(Finding(f"{field}_missing", f"{field} is required."))

    group, group_conflict = resolve_company_group(company, declared_group, aliases)
    if group_conflict:
        blockers.append(group_conflict)

    verified_raw = str(candidate.get("verified_on", "")).strip()
    if not verified_raw:
        blockers.append(Finding("verification_date_missing", "verified_on is required."))
    else:
        try:
            verified_on = _parse_date(verified_raw, "verified_on")
            age = (today - verified_on).days
            if age < 0:
                blockers.append(Finding("verification_in_future", "verified_on cannot be in the future."))
            elif age > int(policy.get("freshness_days", 3)):
                blockers.append(Finding("verification_stale", f"Role evidence is {age} days old; refresh it before submission."))
        except ValueError as exc:
            blockers.append(Finding("verification_date_invalid", str(exc)))

    if candidate.get("role_live") is not True:
        blockers.append(Finding("role_not_live", "role_live must be true after a current official-page check."))

    country = str(candidate.get("country", "")).strip()
    allowed_countries = {_norm(str(item)) for item in policy.get("allowed_countries", [])}
    if not country:
        blockers.append(Finding("country_missing", "country is required."))
    elif allowed_countries and _norm(country) not in allowed_countries:
        blockers.append(Finding("country_not_allowed", f"{country!r} is outside the configured country list."))
    low_priority = {_norm(str(item)) for item in policy.get("low_priority_countries", [])}
    if country and _norm(country) in low_priority:
        warnings.append(Finding("low_priority_country", f"{country} is configured as low priority."))

    if _norm(str(candidate.get("posting_language", ""))) != "english":
        blockers.append(Finding("posting_not_english", "posting_language must be English."))
    required_languages = [str(item) for item in candidate.get("required_languages", [])]
    allowed_languages = {_norm(str(item)) for item in policy.get("allowed_required_languages", ["English"])}
    disallowed = [item for item in required_languages if _norm(item) not in allowed_languages]
    if disallowed:
        blockers.append(Finding("second_language_required", f"Disallowed required language(s): {', '.join(disallowed)}."))
    if not str(candidate.get("language_evidence", "")).strip():
        blockers.append(Finding("language_evidence_missing", "language_evidence is required."))

    visa = str(candidate.get("visa_sponsorship", "unknown"))
    relocation = str(candidate.get("relocation", "unknown"))
    global_remote = str(candidate.get("global_remote_employment", "unknown"))
    if visa != "explicit_yes" and relocation != "explicit_yes" and global_remote != "explicit_yes":
        blockers.append(
            Finding(
                "location_eligibility_unproven",
                "Exact evidence must show visa sponsorship, relocation support, or global-remote employment from the candidate's current country.",
            )
        )
    accepted_scopes = {_norm(str(item)) for item in policy.get("accepted_immigration_evidence_scopes", ["exact_role"])}
    scope = str(candidate.get("immigration_evidence_scope", ""))
    if _norm(scope) not in accepted_scopes:
        blockers.append(Finding("immigration_scope_not_accepted", f"Immigration evidence scope {scope!r} is not accepted."))
    if not str(candidate.get("immigration_evidence", "")).strip():
        blockers.append(Finding("immigration_evidence_missing", "immigration_evidence is required."))
    if not str(candidate.get("immigration_evidence_url", "")).strip():
        blockers.append(Finding("immigration_evidence_url_missing", "immigration_evidence_url is required."))

    if candidate.get("selected_for_company") is not True:
        blockers.append(Finding("company_route_unselected", "selected_for_company must be true."))
    try:
        compared_count = int(candidate.get("company_roles_compared", 0))
    except (TypeError, ValueError):
        compared_count = 0
    if compared_count < 1:
        blockers.append(Finding("company_route_uncompared", "company_roles_compared must be at least 1."))

    dedupe_result = str(candidate.get("gmail_dedupe_result", "not_checked"))
    if dedupe_result == "prior_application_found":
        blockers.append(Finding("gmail_prior_application", "Gmail evidence reports a prior company application."))
    elif dedupe_result != "clear":
        blockers.append(Finding("gmail_dedupe_missing", "Run the generated Gmail query and set gmail_dedupe_result='clear' only if no prior application exists."))
    gmail_checked = str(candidate.get("gmail_dedupe_checked_on", "")).strip()
    if dedupe_result == "clear":
        try:
            checked_on = _parse_date(gmail_checked, "gmail_dedupe_checked_on")
            if (today - checked_on).days > int(policy.get("freshness_days", 3)):
                blockers.append(Finding("gmail_dedupe_stale", "Gmail dedupe check is stale."))
        except ValueError as exc:
            blockers.append(Finding("gmail_dedupe_date_invalid", str(exc)))

    legacy_path = _legacy_path(policy, policy_path, legacy_override)
    all_records = ledger_rows + load_legacy_freezes(legacy_path, aliases)
    seen_finding_keys: set[tuple[str, str]] = set()
    for row in all_records:
        finding = _record_blocks_company(row, group, today, str(candidate.get("planned_route", "")))
        if finding and (finding.code, finding.message) not in seen_finding_keys:
            blockers.append(finding)
            seen_finding_keys.add((finding.code, finding.message))

    resume, resume_blockers, resume_warnings = inspect_pdf(candidate, policy)
    blockers.extend(resume_blockers)
    warnings.extend(resume_warnings)
    return {
        "schema": "application-preflight.v1",
        "ready": not blockers,
        "as_of": today.isoformat(),
        "company": company,
        "company_group": group,
        "role": role,
        "gmail_query": gmail_query(candidate),
        "resume": resume,
        "blockers": [item.as_dict() for item in blockers],
        "warnings": [item.as_dict() for item in warnings],
    }


def _atomic_write_ledger(path: Path, rows: Iterable[dict[str, str]]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(prefix=f".{path.name}.", dir=path.parent, text=True)
    try:
        with os.fdopen(fd, "w", newline="", encoding="utf-8") as handle:
            writer = csv.DictWriter(handle, fieldnames=LEDGER_FIELDS, lineterminator="\n")
            writer.writeheader()
            for row in rows:
                writer.writerow({field: row.get(field, "") for field in LEDGER_FIELDS})
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(temporary, path)
    except Exception:
        try:
            os.unlink(temporary)
        except FileNotFoundError:
            pass
        raise


def _recorded_at() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def _render_report(report: dict[str, Any], output_format: str) -> str:
    if output_format == "json":
        return json.dumps(report, ensure_ascii=False, indent=2, sort_keys=True)
    lines = [
        f"# Application preflight: {report['company']} — {report['role']}",
        "",
        f"- ready: {'yes' if report['ready'] else 'no'}",
        f"- company group: {report['company_group']}",
        f"- as of: {report['as_of']}",
        f"- Gmail query: `{report['gmail_query']}`",
        f"- resume SHA-256: `{report['resume'].get('sha256', '')}`",
        f"- resume pages: {report['resume'].get('pages')}",
    ]
    for title, key in [("Blockers", "blockers"), ("Warnings", "warnings")]:
        lines.extend(["", f"## {title}", ""])
        items = report[key]
        if not items:
            lines.append("- none")
        else:
            lines.extend(f"- `{item['code']}`: {item['message']}" for item in items)
    return "\n".join(lines)


def _common_state(args: argparse.Namespace) -> tuple[dict[str, Any], dict[str, Any], list[dict[str, str]], dict[str, str], date]:
    candidate_path = Path(args.candidate).resolve()
    policy_path = Path(args.policy).resolve()
    candidate = load_candidate(candidate_path)
    policy = load_policy(policy_path)
    ledger = load_ledger(Path(args.ledger).resolve())
    aliases = load_aliases(Path(args.aliases).resolve() if args.aliases else None)
    today = _parse_date(args.today, "today") if args.today else date.today()
    return candidate, policy, ledger, aliases, today


def command_preflight(args: argparse.Namespace) -> int:
    candidate, policy, ledger, aliases, today = _common_state(args)
    report = build_report(
        candidate,
        policy,
        Path(args.policy).resolve(),
        ledger,
        aliases,
        today,
        Path(args.legacy_freeze_markdown).resolve() if args.legacy_freeze_markdown else None,
    )
    print(_render_report(report, args.format))
    return 0 if report["ready"] else EXIT_BLOCKED


def command_record(args: argparse.Namespace) -> int:
    candidate, policy, ledger, aliases, today = _common_state(args)
    receipt_id = args.receipt_id.strip()
    if not receipt_id:
        raise ValueError("receipt-id is required; a click or form fill is not a receipt")
    for row in ledger:
        if row.get("receipt_id") == receipt_id:
            print(json.dumps({"recorded": False, "idempotent": True, "event": row}, ensure_ascii=False, indent=2))
            return 0

    report = build_report(
        candidate,
        policy,
        Path(args.policy).resolve(),
        ledger,
        aliases,
        today,
        Path(args.legacy_freeze_markdown).resolve() if args.legacy_freeze_markdown else None,
    )
    if not report["ready"]:
        print(_render_report(report, args.format))
        return EXIT_BLOCKED

    submitted_on = _parse_date(args.submitted_on, "submitted_on") if args.submitted_on else today
    reopen_on = _add_months(submitted_on, int(policy.get("cooldown_months", 6)))
    if args.employer_reopen_on:
        reopen_on = max(reopen_on, _parse_date(args.employer_reopen_on, "employer_reopen_on"))
    event_seed = f"{report['company_group']}|{receipt_id}"
    row = {
        "event_id": f"application-{hashlib.sha256(event_seed.encode()).hexdigest()[:16]}",
        "company_group": report["company_group"],
        "company": str(candidate["company"]),
        "role": str(candidate["role"]),
        "event_date": submitted_on.isoformat(),
        "status": "submitted",
        "route": args.route,
        "receipt_kind": args.receipt_kind,
        "receipt_id": receipt_id,
        "job_url": str(candidate.get("job_url", "")),
        "resume_path": str(report["resume"].get("path", "")),
        "resume_sha256": str(report["resume"].get("sha256", "")),
        "reopen_on": reopen_on.isoformat(),
        "reason": args.reason,
        "recorded_at": _recorded_at(),
    }
    _atomic_write_ledger(Path(args.ledger).resolve(), [*ledger, row])
    print(json.dumps({"recorded": True, "idempotent": False, "event": row}, ensure_ascii=False, indent=2))
    return 0


def command_hold(args: argparse.Namespace) -> int:
    candidate, _policy, ledger, aliases, today = _common_state(args)
    company = str(candidate.get("company", ""))
    declared_group = str(candidate.get("company_group", ""))
    group, conflict = resolve_company_group(company, declared_group, aliases)
    if conflict:
        raise ValueError(conflict.message)
    event_date = _parse_date(args.event_date, "event_date") if args.event_date else today
    reopen_on = _parse_date(args.until, "until").isoformat() if args.until else ""
    event_seed = f"{group}|{candidate.get('role', '')}|{event_date}|{args.route}|{args.reason}"
    event_id = f"hold-{hashlib.sha256(event_seed.encode()).hexdigest()[:16]}"
    for row in ledger:
        if row.get("event_id") == event_id:
            print(json.dumps({"recorded": False, "idempotent": True, "event": row}, ensure_ascii=False, indent=2))
            return 0
    row = {
        "event_id": event_id,
        "company_group": group,
        "company": company,
        "role": str(candidate.get("role", "")),
        "event_date": event_date.isoformat(),
        "status": "route_hold" if args.scope == "route" else "process_hold",
        "route": args.route,
        "receipt_kind": "",
        "receipt_id": "",
        "job_url": str(candidate.get("job_url", "")),
        "resume_path": str(candidate.get("resume_path", "")),
        "resume_sha256": "",
        "reopen_on": reopen_on,
        "reason": args.reason,
        "recorded_at": _recorded_at(),
    }
    _atomic_write_ledger(Path(args.ledger).resolve(), [*ledger, row])
    print(json.dumps({"recorded": True, "idempotent": False, "event": row}, ensure_ascii=False, indent=2))
    return 0


def command_freeze(args: argparse.Namespace) -> int:
    ledger_path = Path(args.ledger).resolve()
    ledger = load_ledger(ledger_path)
    aliases = load_aliases(Path(args.aliases).resolve() if args.aliases else None)
    today = _parse_date(args.today, "today") if args.today else date.today()
    group, conflict = resolve_company_group(args.company, args.company_group, aliases)
    if conflict:
        raise ValueError(conflict.message)
    event_date = _parse_date(args.event_date, "event_date") if args.event_date else today
    reopen_on = _parse_date(args.reopen_on, "reopen_on")
    if reopen_on <= event_date:
        raise ValueError("reopen_on must be later than event_date")
    event_seed = f"{group}|{reopen_on}|{args.reason}"
    event_id = f"freeze-{hashlib.sha256(event_seed.encode()).hexdigest()[:16]}"
    for row in ledger:
        if row.get("event_id") == event_id:
            print(json.dumps({"recorded": False, "idempotent": True, "event": row}, ensure_ascii=False, indent=2))
            return 0
    row = {
        "event_id": event_id,
        "company_group": group,
        "company": args.company,
        "role": args.role,
        "event_date": event_date.isoformat(),
        "status": "employer_freeze",
        "route": "employer_policy",
        "receipt_kind": "",
        "receipt_id": "",
        "job_url": args.job_url,
        "resume_path": "",
        "resume_sha256": "",
        "reopen_on": reopen_on.isoformat(),
        "reason": args.reason,
        "recorded_at": _recorded_at(),
    }
    _atomic_write_ledger(ledger_path, [*ledger, row])
    print(json.dumps({"recorded": True, "idempotent": False, "event": row}, ensure_ascii=False, indent=2))
    return 0


def command_status(args: argparse.Namespace) -> int:
    policy_path = Path(args.policy).resolve()
    policy = load_policy(policy_path)
    aliases = load_aliases(Path(args.aliases).resolve() if args.aliases else None)
    today = _parse_date(args.today, "today") if args.today else date.today()
    records = load_ledger(Path(args.ledger).resolve())
    legacy = load_legacy_freezes(
        _legacy_path(
            policy,
            policy_path,
            Path(args.legacy_freeze_markdown).resolve() if args.legacy_freeze_markdown else None,
        ),
        aliases,
    )
    blocked: list[dict[str, str]] = []
    for row in records + legacy:
        group = row.get("company_group", "")
        finding = _record_blocks_company(row, group, today, row.get("route", ""))
        if finding:
            blocked.append({"company_group": group, "status": row.get("status", ""), "reopen_on": row.get("reopen_on", ""), "reason": finding.message})
    blocked.sort(key=lambda item: (item["reopen_on"] or "9999-99-99", item["company_group"].casefold()))
    print(json.dumps({"schema": "application-status.v1", "as_of": today.isoformat(), "blocked": blocked}, ensure_ascii=False, indent=2))
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description=__doc__)
    subparsers = parser.add_subparsers(dest="command", required=True)

    def add_state_options(command: argparse.ArgumentParser, *, candidate: bool = True) -> None:
        if candidate:
            command.add_argument("--candidate", required=True)
        command.add_argument("--policy", default="targets/application-ops/policy.toml")
        command.add_argument("--ledger", default="targets/application-ops/application-ledger.csv")
        command.add_argument("--aliases", default="targets/application-ops/company-aliases.csv")
        command.add_argument("--legacy-freeze-markdown")
        command.add_argument("--today", help="Override current date (YYYY-MM-DD), useful for tests.")

    preflight = subparsers.add_parser("preflight", help="Apply deterministic eligibility, dedupe, and artifact gates.")
    add_state_options(preflight)
    preflight.add_argument("--format", choices=["json", "markdown"], default="json")
    preflight.set_defaults(func=command_preflight)

    record = subparsers.add_parser("record", help="Atomically record a verified successful application.")
    add_state_options(record)
    record.add_argument("--submitted-on")
    record.add_argument("--route", required=True)
    record.add_argument("--receipt-kind", required=True)
    record.add_argument("--receipt-id", required=True)
    record.add_argument("--employer-reopen-on", help="Use when the employer requires longer than the default cooldown.")
    record.add_argument("--reason", default="Verified successful application receipt.")
    record.add_argument("--format", choices=["json", "markdown"], default="json")
    record.set_defaults(func=command_record)

    hold = subparsers.add_parser("hold", help="Record a non-submission process hold without inventing a successful application.")
    add_state_options(hold)
    hold.add_argument("--event-date")
    hold.add_argument("--route", required=True)
    hold.add_argument("--scope", choices=["route", "company"], default="route")
    hold.add_argument("--reason", required=True)
    hold.add_argument("--until", help="Optional hold end date; omit for an open-ended hold.")
    hold.set_defaults(func=command_hold)

    freeze = subparsers.add_parser("freeze", help="Append a later employer-mandated company reopen date.")
    add_state_options(freeze, candidate=False)
    freeze.add_argument("--company", required=True)
    freeze.add_argument("--company-group", required=True)
    freeze.add_argument("--role", default="")
    freeze.add_argument("--job-url", default="")
    freeze.add_argument("--event-date")
    freeze.add_argument("--reopen-on", required=True)
    freeze.add_argument("--reason", required=True)
    freeze.set_defaults(func=command_freeze)

    status = subparsers.add_parser("status", help="List current freezes and process holds.")
    add_state_options(status, candidate=False)
    status.set_defaults(func=command_status)
    return parser


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    try:
        return int(args.func(args))
    except (OSError, ValueError, subprocess.SubprocessError) as exc:
        print(json.dumps({"error": str(exc)}, ensure_ascii=False), file=sys.stderr)
        return EXIT_INVALID


if __name__ == "__main__":
    raise SystemExit(main())
