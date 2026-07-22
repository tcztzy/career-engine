from __future__ import annotations

import csv
import io
import tempfile
import unittest
from contextlib import redirect_stdout
from datetime import date
from pathlib import Path
from unittest.mock import patch

from scripts.application_pipeline import (
    LEDGER_FIELDS,
    _add_months,
    _atomic_write_ledger,
    build_report,
    gmail_query,
    load_ledger,
    load_legacy_freezes,
    main,
    resolve_company_group,
)


class ApplicationPipelineTest(unittest.TestCase):
    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        self.root = Path(self.temp_dir.name)
        self.pdf = self.root / "resume.pdf"
        self.pdf.write_bytes(b"%PDF-1.4\nminimal-test-fixture\n")
        self.candidate_path = self.root / "candidate.toml"
        self.candidate_path.write_text("", encoding="utf-8")
        self.policy_path = self.root / "policy.toml"
        self.policy_path.write_text("", encoding="utf-8")
        self.policy = {
            "cooldown_months": 6,
            "freshness_days": 3,
            "resume_max_pages": 2,
            "accepted_immigration_evidence_scopes": ["exact_role"],
            "allowed_required_languages": ["English"],
            "allowed_countries": ["United Kingdom", "United States"],
            "low_priority_countries": [],
            "legacy_freeze_markdown": "",
        }
        self.candidate = {
            "_candidate_path": str(self.candidate_path),
            "company": "Example AI",
            "company_group": "Example AI",
            "role": "Software Engineer",
            "job_url": "https://example.ai/jobs/1",
            "planned_route": "official_ats",
            "country": "United Kingdom",
            "verified_on": "2026-07-19",
            "role_live": True,
            "posting_language": "English",
            "required_languages": ["English"],
            "language_evidence": "The role and application are in English; no second language is required.",
            "visa_sponsorship": "explicit_yes",
            "relocation": "unknown",
            "immigration_evidence_scope": "exact_role",
            "immigration_evidence": "We sponsor work visas.",
            "immigration_evidence_url": "https://example.ai/jobs/1",
            "selected_for_company": True,
            "company_roles_compared": 2,
            "gmail_dedupe_result": "clear",
            "gmail_dedupe_checked_on": "2026-07-19",
            "dedupe_terms": ["example.ai"],
            "resume_path": str(self.pdf),
            "resume_visual_reviewed": True,
            "resume_reviewed_on": "2026-07-19",
        }

    def tearDown(self) -> None:
        self.temp_dir.cleanup()

    def report(self, *, candidate=None, ledger=None, aliases=None):
        with patch("scripts.application_pipeline.shutil.which", return_value=None):
            return build_report(
                candidate or self.candidate,
                self.policy,
                self.policy_path,
                ledger or [],
                aliases or {},
                date(2026, 7, 19),
            )

    def test_ready_candidate_passes(self) -> None:
        report = self.report()
        self.assertTrue(report["ready"])
        self.assertEqual(report["blockers"], [])
        self.assertEqual(report["resume"]["sha256"], "c1aaa1245f05362925ecaa05e46c5079a56759a086df859bea46c837c83e5784")

    def test_immigration_unknown_blocks(self) -> None:
        candidate = dict(
            self.candidate,
            visa_sponsorship="unknown",
            relocation="unknown",
            global_remote_employment="unknown",
        )
        codes = {item["code"] for item in self.report(candidate=candidate)["blockers"]}
        self.assertIn("location_eligibility_unproven", codes)

    def test_explicit_global_remote_employment_passes_location_gate(self) -> None:
        candidate = dict(
            self.candidate,
            visa_sponsorship="explicit_no",
            relocation="explicit_no",
            global_remote_employment="explicit_yes",
            immigration_evidence="The exact role hires from the candidate's current country through an official international employment path.",
        )
        self.assertTrue(self.report(candidate=candidate)["ready"])

    def test_required_second_language_blocks(self) -> None:
        candidate = dict(self.candidate, required_languages=["English", "German"])
        codes = {item["code"] for item in self.report(candidate=candidate)["blockers"]}
        self.assertIn("second_language_required", codes)

    def test_stale_role_and_gmail_checks_block(self) -> None:
        candidate = dict(self.candidate, verified_on="2026-07-10", gmail_dedupe_checked_on="2026-07-10")
        codes = {item["code"] for item in self.report(candidate=candidate)["blockers"]}
        self.assertIn("verification_stale", codes)
        self.assertIn("gmail_dedupe_stale", codes)

    def test_company_alias_conflict_cannot_bypass_group(self) -> None:
        group, conflict = resolve_company_group(
            "PayPay Card",
            "PayPay Card",
            {"paypay card": "PayPay group"},
        )
        self.assertEqual(group, "PayPay group")
        self.assertIsNotNone(conflict)

    def test_active_freeze_blocks_alias_group(self) -> None:
        candidate = dict(self.candidate, company="PayPay Card", company_group="PayPay group")
        ledger = [{field: "" for field in LEDGER_FIELDS}]
        ledger[0].update(company_group="PayPay group", status="rejected", reopen_on="2027-07-18")
        report = self.report(candidate=candidate, ledger=ledger, aliases={"paypay card": "PayPay group"})
        codes = {item["code"] for item in report["blockers"]}
        self.assertIn("company_frozen", codes)

    def test_route_hold_blocks_same_route_only(self) -> None:
        hold = [{field: "" for field in LEDGER_FIELDS}]
        hold[0].update(
            company_group="Example AI",
            status="route_hold",
            route="official_ats",
            reason="Interactive CAPTCHA",
        )
        codes = {item["code"] for item in self.report(ledger=hold)["blockers"]}
        self.assertIn("route_process_hold", codes)

        alternate = dict(self.candidate, planned_route="official_email")
        alternate_codes = {item["code"] for item in self.report(candidate=alternate, ledger=hold)["blockers"]}
        self.assertNotIn("route_process_hold", alternate_codes)

    def test_legacy_freeze_table_is_parsed(self) -> None:
        legacy = self.root / "legacy.md"
        legacy.write_text(
            "## Company freeze ledger\n\n"
            "| earliest reopen | frozen companies |\n"
            "| --- | --- |\n"
            "| 2027-01-19 | Alpha, Beta |\n"
            "| 2027-07-18 | PayPay group, including PayPay Card (one year) |\n"
            "\n## Next\n",
            encoding="utf-8",
        )
        rows = load_legacy_freezes(legacy, {})
        self.assertEqual([row["company_group"] for row in rows], ["Alpha", "Beta", "PayPay group"])

    def test_gmail_query_is_company_level_and_deduplicated(self) -> None:
        query = gmail_query(self.candidate)
        self.assertEqual(query, '("Example AI" OR "example.ai") -in:trash')
        self.assertNotIn("Software Engineer", query)

    def test_calendar_month_cooldown(self) -> None:
        self.assertEqual(_add_months(date(2026, 8, 31), 6), date(2027, 2, 28))
        self.assertEqual(_add_months(date(2026, 7, 19), 12), date(2027, 7, 19))

    def test_atomic_ledger_write_has_stable_header(self) -> None:
        path = self.root / "ledger.csv"
        row = {field: "" for field in LEDGER_FIELDS}
        row.update(event_id="one", company_group="Example AI")
        _atomic_write_ledger(path, [row])
        with path.open(newline="", encoding="utf-8") as handle:
            reader = csv.DictReader(handle)
            self.assertEqual(reader.fieldnames, LEDGER_FIELDS)
            self.assertEqual(list(reader)[0]["event_id"], "one")

    def test_malformed_ledger_row_is_rejected(self) -> None:
        path = self.root / "ledger.csv"
        path.write_text(
            ",".join(LEDGER_FIELDS) + "\n" + ",".join(["too", "few", "columns"]) + "\n",
            encoding="utf-8",
        )
        with self.assertRaisesRegex(ValueError, "malformed row"):
            load_ledger(path)

    def test_freeze_command_is_idempotent(self) -> None:
        ledger = self.root / "ledger.csv"
        aliases = self.root / "aliases.csv"
        aliases.write_text("alias,company_group\n", encoding="utf-8")
        arguments = [
            "freeze",
            "--ledger",
            str(ledger),
            "--aliases",
            str(aliases),
            "--company",
            "Example Card",
            "--company-group",
            "Example group",
            "--reopen-on",
            "2027-07-19",
            "--reason",
            "Employer requires one year before reapplication.",
            "--today",
            "2026-07-19",
        ]
        with redirect_stdout(io.StringIO()):
            self.assertEqual(main(arguments), 0)
            self.assertEqual(main(arguments), 0)
        rows = load_ledger(ledger)
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]["status"], "employer_freeze")
        self.assertEqual(rows[0]["reopen_on"], "2027-07-19")


if __name__ == "__main__":
    unittest.main()
