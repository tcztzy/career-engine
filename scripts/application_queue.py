#!/usr/bin/env python3
"""Validate and route a typed job pool without inferring facts from prose."""

from __future__ import annotations

import argparse
import csv
import json
import math
import os
import sys
import tempfile
from collections import Counter
from datetime import date
from pathlib import Path
from typing import Any, Iterable
from urllib.parse import urlparse

if __package__:
    from .application_pipeline import (
        EXIT_BLOCKED,
        EXIT_INVALID,
        Finding,
        _legacy_path,
        _norm,
        _parse_date,
        _record_blocks_company,
        gmail_query,
        load_aliases,
        load_ledger,
        load_legacy_freezes,
        load_policy,
        resolve_company_group,
    )
else:
    from application_pipeline import (  # type: ignore[no-redef]
        EXIT_BLOCKED,
        EXIT_INVALID,
        Finding,
        _legacy_path,
        _norm,
        _parse_date,
        _record_blocks_company,
        gmail_query,
        load_aliases,
        load_ledger,
        load_legacy_freezes,
        load_policy,
        resolve_company_group,
    )


QUEUE_FIELDS = [
    "row_id",
    "company_group",
    "company",
    "role",
    "country",
    "city",
    "job_url",
    "application_url",
    "planned_route",
    "source",
    "priority_score",
    "state",
    "verified_on",
    "role_live",
    "posting_language",
    "required_languages",
    "language_evidence",
    "visa_sponsorship",
    "relocation",
    "immigration_evidence_scope",
    "immigration_evidence",
    "immigration_evidence_url",
    "selected_for_company",
    "company_roles_compared",
    "dedupe_terms",
    "notes",
]

QUEUE_STATES = {"active", "hold", "closed"}
IMMIGRATION_VALUES = {"explicit_yes", "explicit_no", "unknown"}


def _split_list(value: str) -> list[str]:
    return [item.strip() for item in value.split("|") if item.strip()]


def _strict_bool(value: str) -> bool | None:
    normalized = _norm(value)
    if normalized == "true":
        return True
    if normalized == "false":
        return False
    return None


def _valid_url(value: str, schemes: set[str]) -> bool:
    parsed = urlparse(value)
    if parsed.scheme not in schemes:
        return False
    if parsed.scheme == "mailto":
        return bool(parsed.path and "@" in parsed.path)
    return bool(parsed.netloc)


def load_pool(path: Path) -> list[dict[str, str]]:
    with path.open(newline="", encoding="utf-8") as handle:
        reader = csv.DictReader(handle)
        if reader.fieldnames != QUEUE_FIELDS:
            raise ValueError(f"job-pool CSV header must be: {','.join(QUEUE_FIELDS)}")
        rows = [dict(row) for row in reader]
    if any(None in row or any(value is None for value in row.values()) for row in rows):
        raise ValueError("job-pool CSV contains a malformed row")
    return rows


def _row_group(row: dict[str, str], aliases: dict[str, str]) -> tuple[str, Finding | None]:
    return resolve_company_group(row.get("company", ""), row.get("company_group", ""), aliases)


def _finding(code: str, message: str) -> Finding:
    return Finding(code, message)


def build_queue_report(
    rows: list[dict[str, str]],
    policy: dict[str, Any],
    policy_path: Path,
    ledger_rows: list[dict[str, str]],
    aliases: dict[str, str],
    today: date,
    source_path: Path | None = None,
    legacy_override: Path | None = None,
) -> dict[str, Any]:
    legacy_path = _legacy_path(policy, policy_path, legacy_override)
    all_records = ledger_rows + load_legacy_freezes(legacy_path, aliases)

    groups: list[str] = []
    group_conflicts: list[Finding | None] = []
    parsed_selected: list[bool | None] = []
    for row in rows:
        group, conflict = _row_group(row, aliases)
        groups.append(group)
        group_conflicts.append(conflict)
        parsed_selected.append(_strict_bool(row.get("selected_for_company", "")))

    active_group_counts = Counter(
        _norm(group)
        for row, group in zip(rows, groups, strict=True)
        if _norm(row.get("state", "")) == "active"
    )
    selected_group_counts = Counter(
        _norm(group)
        for row, group, selected in zip(rows, groups, parsed_selected, strict=True)
        if _norm(row.get("state", "")) == "active" and selected is True
    )
    row_id_counts = Counter(_norm(row.get("row_id", "")) for row in rows if row.get("row_id", "").strip())
    job_url_counts = Counter(_norm(row.get("job_url", "")) for row in rows if row.get("job_url", "").strip())

    reports: list[dict[str, Any]] = []
    for index, (row, group, group_conflict, selected) in enumerate(
        zip(rows, groups, group_conflicts, parsed_selected, strict=True),
        start=1,
    ):
        blockers: list[Finding] = []
        warnings: list[Finding] = []

        row_id = row.get("row_id", "").strip()
        if not row_id:
            blockers.append(_finding("row_id_missing", f"Row {index} has no row_id."))
        elif row_id_counts[_norm(row_id)] > 1:
            blockers.append(_finding("row_id_duplicate", f"row_id {row_id!r} appears more than once."))

        for field in ["company", "company_group", "role", "country", "planned_route", "verified_on"]:
            if not row.get(field, "").strip():
                blockers.append(_finding(f"{field}_missing", f"{field} is required."))

        if group_conflict:
            blockers.append(group_conflict)

        state = _norm(row.get("state", ""))
        if state not in QUEUE_STATES:
            blockers.append(_finding("queue_state_invalid", "state must be active, hold, or closed."))
        elif state != "active":
            blockers.append(_finding(f"queue_state_{state}", f"Queue row state is {state}."))

        job_url = row.get("job_url", "").strip()
        if not job_url:
            blockers.append(_finding("job_url_missing", "job_url is required."))
        elif not _valid_url(job_url, {"http", "https"}):
            blockers.append(_finding("job_url_invalid", "job_url must be an absolute HTTP(S) URL."))
        elif job_url_counts[_norm(job_url)] > 1:
            blockers.append(_finding("job_url_duplicate", "job_url appears in more than one queue row."))

        application_url = row.get("application_url", "").strip()
        if not application_url:
            blockers.append(_finding("application_url_missing", "application_url is required."))
        elif not _valid_url(application_url, {"http", "https", "mailto"}):
            blockers.append(_finding("application_url_invalid", "application_url must be HTTP(S) or mailto."))

        score: float | None = None
        try:
            score = float(row.get("priority_score", ""))
            if not math.isfinite(score):
                raise ValueError
        except ValueError:
            blockers.append(_finding("priority_score_invalid", "priority_score must be a finite number."))

        verified_raw = row.get("verified_on", "").strip()
        if verified_raw:
            try:
                verified_on = _parse_date(verified_raw, "verified_on")
                age = (today - verified_on).days
                if age < 0:
                    blockers.append(_finding("verification_in_future", "verified_on cannot be in the future."))
                elif age > int(policy.get("freshness_days", 3)):
                    blockers.append(_finding("verification_stale", f"Role evidence is {age} days old."))
            except ValueError as exc:
                blockers.append(_finding("verification_date_invalid", str(exc)))

        live = _strict_bool(row.get("role_live", ""))
        if live is None:
            blockers.append(_finding("role_live_invalid", "role_live must be true or false."))
        elif live is not True:
            blockers.append(_finding("role_not_live", "role_live must be true after a current official-page check."))

        country = row.get("country", "").strip()
        allowed_countries = {_norm(str(item)) for item in policy.get("allowed_countries", [])}
        if country and allowed_countries and _norm(country) not in allowed_countries:
            blockers.append(_finding("country_not_allowed", f"{country!r} is outside the configured country list."))
        low_priority = {_norm(str(item)) for item in policy.get("low_priority_countries", [])}
        if country and _norm(country) in low_priority:
            warnings.append(_finding("low_priority_country", f"{country} is configured as low priority."))

        if _norm(row.get("posting_language", "")) != "english":
            blockers.append(_finding("posting_not_english", "posting_language must be English."))
        required_languages = _split_list(row.get("required_languages", ""))
        allowed_languages = {_norm(str(item)) for item in policy.get("allowed_required_languages", ["English"])}
        disallowed = [item for item in required_languages if _norm(item) not in allowed_languages]
        if disallowed:
            blockers.append(_finding("second_language_required", f"Disallowed required language(s): {', '.join(disallowed)}."))
        if not row.get("language_evidence", "").strip():
            blockers.append(_finding("language_evidence_missing", "language_evidence is required."))

        visa = row.get("visa_sponsorship", "").strip()
        relocation = row.get("relocation", "").strip()
        if visa not in IMMIGRATION_VALUES:
            blockers.append(_finding("visa_sponsorship_invalid", "visa_sponsorship has an invalid value."))
        if relocation not in IMMIGRATION_VALUES:
            blockers.append(_finding("relocation_invalid", "relocation has an invalid value."))
        if visa != "explicit_yes" and relocation != "explicit_yes":
            blockers.append(_finding("immigration_support_unproven", "Exact role must explicitly offer visa sponsorship or relocation."))
        accepted_scopes = {
            _norm(str(item)) for item in policy.get("accepted_immigration_evidence_scopes", ["exact_role"])
        }
        scope = row.get("immigration_evidence_scope", "").strip()
        if _norm(scope) not in accepted_scopes:
            blockers.append(_finding("immigration_scope_not_accepted", f"Immigration evidence scope {scope!r} is not accepted."))
        if not row.get("immigration_evidence", "").strip():
            blockers.append(_finding("immigration_evidence_missing", "immigration_evidence is required."))
        immigration_url = row.get("immigration_evidence_url", "").strip()
        if not immigration_url:
            blockers.append(_finding("immigration_evidence_url_missing", "immigration_evidence_url is required."))
        elif not _valid_url(immigration_url, {"http", "https"}):
            blockers.append(_finding("immigration_evidence_url_invalid", "immigration_evidence_url must be HTTP(S)."))

        if selected is None:
            blockers.append(_finding("selected_for_company_invalid", "selected_for_company must be true or false."))
        elif selected is not True:
            blockers.append(_finding("company_route_unselected", "selected_for_company must be true."))
        normalized_group = _norm(group)
        if selected_group_counts[normalized_group] > 1:
            blockers.append(_finding("multiple_selected_roles", f"{group} has multiple selected active roles."))

        compared_count: int | None = None
        try:
            compared_count = int(row.get("company_roles_compared", ""))
            if compared_count < 1:
                raise ValueError
        except ValueError:
            blockers.append(_finding("company_roles_compared_invalid", "company_roles_compared must be an integer of at least 1."))
        if compared_count is not None and compared_count < active_group_counts[normalized_group]:
            blockers.append(
                _finding(
                    "company_comparison_count_too_low",
                    f"company_roles_compared={compared_count}, but pool contains {active_group_counts[normalized_group]} active roles for {group}.",
                )
            )

        seen_ledger_findings: set[tuple[str, str]] = set()
        for record in all_records:
            try:
                ledger_finding = _record_blocks_company(record, group, today, row.get("planned_route", ""))
            except ValueError as exc:
                ledger_finding = _finding("ledger_date_invalid", str(exc))
            if ledger_finding and (ledger_finding.code, ledger_finding.message) not in seen_ledger_findings:
                blockers.append(ledger_finding)
                seen_ledger_findings.add((ledger_finding.code, ledger_finding.message))

        candidate_like = {
            "company": row.get("company", ""),
            "company_group": group,
            "dedupe_terms": _split_list(row.get("dedupe_terms", "")),
        }
        reports.append(
            {
                "row_id": row_id,
                "company_group": group,
                "company": row.get("company", ""),
                "role": row.get("role", ""),
                "country": country,
                "city": row.get("city", ""),
                "job_url": job_url,
                "application_url": application_url,
                "planned_route": row.get("planned_route", ""),
                "source": row.get("source", ""),
                "priority_score": score,
                "state": row.get("state", ""),
                "ready": not blockers,
                "gmail_query": gmail_query(candidate_like),
                "blockers": [item.as_dict() for item in blockers],
                "warnings": [item.as_dict() for item in warnings],
                "_raw": row,
                "_required_languages": required_languages,
                "_dedupe_terms": _split_list(row.get("dedupe_terms", "")),
            }
        )

    ready = [item for item in reports if item["ready"]]
    ready.sort(key=lambda item: (-(item["priority_score"] or 0.0), item["row_id"].casefold()))
    public_rows = [{key: value for key, value in item.items() if not key.startswith("_")} for item in reports]
    public_ready = [{key: value for key, value in item.items() if not key.startswith("_")} for item in ready]
    return {
        "schema": "application-queue-report.v1",
        "as_of": today.isoformat(),
        "source": str(source_path.resolve()) if source_path else "",
        "totals": {
            "rows": len(reports),
            "ready": len(ready),
            "blocked": len(reports) - len(ready),
            "warnings": sum(len(item["warnings"]) for item in reports),
        },
        "ready": public_ready,
        "rows": public_rows,
        "_internal_rows": reports,
    }


def _public_report(report: dict[str, Any]) -> dict[str, Any]:
    return {key: value for key, value in report.items() if not key.startswith("_")}


def _render_queue_report(report: dict[str, Any], output_format: str) -> str:
    if output_format == "json":
        return json.dumps(_public_report(report), ensure_ascii=False, indent=2, sort_keys=True)
    totals = report["totals"]
    lines = [
        "# Application queue",
        "",
        f"- as of: {report['as_of']}",
        f"- rows: {totals['rows']}",
        f"- ready: {totals['ready']}",
        f"- blocked: {totals['blocked']}",
        "",
        "| rank | id | company | role | score | ready | blockers |",
        "| ---: | --- | --- | --- | ---: | --- | --- |",
    ]
    rank_by_id = {row["row_id"]: rank for rank, row in enumerate(report["ready"], start=1)}
    for row in report["rows"]:
        blocker_codes = ", ".join(item["code"] for item in row["blockers"]) or "—"
        rank = str(rank_by_id.get(row["row_id"], "—"))
        score = "" if row["priority_score"] is None else f"{row['priority_score']:g}"
        values = [rank, row["row_id"], row["company"], row["role"], score, "yes" if row["ready"] else "no", blocker_codes]
        escaped = [str(value).replace("|", "\\|").replace("\n", " ") for value in values]
        lines.append(f"| {' | '.join(escaped)} |")
    return "\n".join(lines)


def _toml_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def _toml_list(values: Iterable[str]) -> str:
    return "[" + ", ".join(_toml_string(value) for value in values) + "]"


def candidate_toml(row_report: dict[str, Any]) -> str:
    row = row_report["_raw"]
    required_languages = row_report["_required_languages"]
    dedupe_terms = row_report["_dedupe_terms"]
    values = {
        "company": row.get("company", ""),
        "company_group": row_report["company_group"],
        "role": row.get("role", ""),
        "job_url": row.get("job_url", ""),
        "application_url": row.get("application_url", ""),
        "planned_route": row.get("planned_route", ""),
        "country": row.get("country", ""),
        "city": row.get("city", ""),
        "verified_on": row.get("verified_on", ""),
        "posting_language": row.get("posting_language", ""),
        "language_evidence": row.get("language_evidence", ""),
        "visa_sponsorship": row.get("visa_sponsorship", ""),
        "relocation": row.get("relocation", ""),
        "immigration_evidence_scope": row.get("immigration_evidence_scope", ""),
        "immigration_evidence": row.get("immigration_evidence", ""),
        "immigration_evidence_url": row.get("immigration_evidence_url", ""),
    }
    return "\n".join(
        [
            'schema = "application-candidate.v1"',
            "",
            *[f"{key} = {_toml_string(value)}" for key, value in list(values.items())[:8]],
            "",
            "# Live-role evidence copied from typed queue facts.",
            f"verified_on = {_toml_string(values['verified_on'])}",
            "role_live = true",
            f"posting_language = {_toml_string(values['posting_language'])}",
            f"required_languages = {_toml_list(required_languages)}",
            f"language_evidence = {_toml_string(values['language_evidence'])}",
            "",
            f"visa_sponsorship = {_toml_string(values['visa_sponsorship'])}",
            f"relocation = {_toml_string(values['relocation'])}",
            f"immigration_evidence_scope = {_toml_string(values['immigration_evidence_scope'])}",
            f"immigration_evidence = {_toml_string(values['immigration_evidence'])}",
            f"immigration_evidence_url = {_toml_string(values['immigration_evidence_url'])}",
            "",
            "selected_for_company = true",
            f"company_roles_compared = {int(row['company_roles_compared'])}",
            "",
            "# External Gmail/manual check must fill these; script never claims a search happened.",
            'gmail_dedupe_result = "not_checked"',
            'gmail_dedupe_checked_on = ""',
            f"dedupe_terms = {_toml_list(dedupe_terms)}",
            "",
            "# Resume workflow must fill these after deterministic build plus visual review.",
            'resume_path = ""',
            "resume_visual_reviewed = false",
            'resume_reviewed_on = ""',
            "",
        ]
    )


def _atomic_write_text(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(prefix=f".{path.name}.", dir=path.parent, text=True)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as handle:
            handle.write(text)
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(temporary, path)
    except Exception:
        try:
            os.unlink(temporary)
        except FileNotFoundError:
            pass
        raise


def _load_report(args: argparse.Namespace) -> dict[str, Any]:
    pool_path = Path(args.pool).resolve()
    policy_path = Path(args.policy).resolve()
    policy = load_policy(policy_path)
    aliases = load_aliases(Path(args.aliases).resolve() if args.aliases else None)
    ledger = load_ledger(Path(args.ledger).resolve())
    today = _parse_date(args.today, "today") if args.today else date.today()
    return build_queue_report(
        load_pool(pool_path),
        policy,
        policy_path,
        ledger,
        aliases,
        today,
        pool_path,
        Path(args.legacy_freeze_markdown).resolve() if args.legacy_freeze_markdown else None,
    )


def command_validate(args: argparse.Namespace) -> int:
    report = _load_report(args)
    print(_render_queue_report(report, args.format))
    return 0


def command_next(args: argparse.Namespace) -> int:
    report = _load_report(args)
    if not report["ready"]:
        print(_render_queue_report(report, args.format))
        return EXIT_BLOCKED
    selected = report["ready"][0]
    if args.format == "json":
        print(json.dumps({"schema": "application-queue-next.v1", "as_of": report["as_of"], "selected": selected}, ensure_ascii=False, indent=2, sort_keys=True))
    else:
        print(
            "\n".join(
                [
                    f"# Next application: {selected['company']} — {selected['role']}",
                    "",
                    f"- row id: `{selected['row_id']}`",
                    f"- priority score: {selected['priority_score']:g}",
                    f"- route: `{selected['planned_route']}`",
                    f"- job: {selected['job_url']}",
                    f"- application: {selected['application_url']}",
                    f"- Gmail query: `{selected['gmail_query']}`",
                ]
            )
        )
    return 0


def command_scaffold(args: argparse.Namespace) -> int:
    report = _load_report(args)
    internal_rows = report["_internal_rows"]
    selected: dict[str, Any] | None = None
    if args.next:
        ready_ids = {row["row_id"] for row in report["ready"]}
        selected = next((row for row in internal_rows if row["row_id"] in ready_ids), None)
        if selected is not None:
            ready_rank = {row["row_id"]: index for index, row in enumerate(report["ready"])}
            selected = min((row for row in internal_rows if row["row_id"] in ready_ids), key=lambda row: ready_rank[row["row_id"]])
    else:
        selected = next((row for row in internal_rows if row["row_id"] == args.row_id), None)
        if selected is None:
            raise ValueError(f"row_id not found: {args.row_id}")

    if selected is None:
        print(_render_queue_report(report, args.format))
        return EXIT_BLOCKED
    if not selected["ready"]:
        public = {key: value for key, value in selected.items() if not key.startswith("_")}
        print(json.dumps({"scaffolded": False, "row": public}, ensure_ascii=False, indent=2, sort_keys=True))
        return EXIT_BLOCKED

    output = Path(args.output).resolve()
    if output.exists() and not args.force:
        raise ValueError(f"refusing to overwrite existing candidate file: {output}")
    _atomic_write_text(output, candidate_toml(selected))
    print(
        json.dumps(
            {
                "schema": "application-candidate-scaffold.v1",
                "scaffolded": True,
                "candidate": str(output),
                "row_id": selected["row_id"],
                "gmail_query": selected["gmail_query"],
                "preflight_expected_ready": False,
                "remaining_external_facts": ["gmail_dedupe_result", "resume_path", "resume_visual_reviewed"],
            },
            ensure_ascii=False,
            indent=2,
            sort_keys=True,
        )
    )
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description=__doc__)
    subparsers = parser.add_subparsers(dest="command", required=True)

    def add_common(command: argparse.ArgumentParser) -> None:
        command.add_argument("--pool", required=True)
        command.add_argument("--policy", default="targets/application-ops/policy.toml")
        command.add_argument("--ledger", default="targets/application-ops/application-ledger.csv")
        command.add_argument("--aliases", default="targets/application-ops/company-aliases.csv")
        command.add_argument("--legacy-freeze-markdown")
        command.add_argument("--today", help="Override current date (YYYY-MM-DD), useful for tests.")
        command.add_argument("--format", choices=["json", "markdown"], default="json")

    validate = subparsers.add_parser("validate", help="Report every queue row and stable blocker codes.")
    add_common(validate)
    validate.set_defaults(func=command_validate)

    next_role = subparsers.add_parser("next", help="Return the highest-priority ready role.")
    add_common(next_role)
    next_role.set_defaults(func=command_next)

    scaffold = subparsers.add_parser("scaffold", help="Create a candidate TOML from one ready queue row.")
    add_common(scaffold)
    selection = scaffold.add_mutually_exclusive_group(required=True)
    selection.add_argument("--row-id")
    selection.add_argument("--next", action="store_true")
    scaffold.add_argument("--output", required=True)
    scaffold.add_argument("--force", action="store_true", help="Replace an existing output file deliberately.")
    scaffold.set_defaults(func=command_scaffold)
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        return int(args.func(args))
    except (OSError, ValueError) as exc:
        print(json.dumps({"error": str(exc)}, ensure_ascii=False), file=sys.stderr)
        return EXIT_INVALID


if __name__ == "__main__":
    raise SystemExit(main())
