from __future__ import annotations

import csv
import io
import tempfile
import tomllib
import unittest
from contextlib import redirect_stderr, redirect_stdout
from datetime import date
from pathlib import Path

from scripts.application_pipeline import LEDGER_FIELDS
from scripts.application_queue import QUEUE_FIELDS, build_queue_report, load_pool, main


class ApplicationQueueTest(unittest.TestCase):
    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        self.root = Path(self.temp_dir.name)
        self.policy_path = self.root / "policy.toml"
        self.policy_path.write_text(
            '\n'.join(
                [
                    'schema = "application-policy.v1"',
                    'cooldown_months = 6',
                    'freshness_days = 3',
                    'resume_max_pages = 2',
                    'accepted_immigration_evidence_scopes = ["exact_role"]',
                    'allowed_required_languages = ["English"]',
                    'allowed_countries = ["United Kingdom", "United States"]',
                    'low_priority_countries = []',
                    'legacy_freeze_markdown = ""',
                    '',
                ]
            ),
            encoding="utf-8",
        )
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
        self.ledger_path = self.root / "ledger.csv"
        self._write_ledger([])
        self.aliases_path = self.root / "aliases.csv"
        self.aliases_path.write_text("alias,company_group\n", encoding="utf-8")
        self.pool_path = self.root / "pool.csv"

    def tearDown(self) -> None:
        self.temp_dir.cleanup()

    def row(self, row_id: str = "alpha", company: str = "Alpha AI", score: str = "80") -> dict[str, str]:
        return {
            "row_id": row_id,
            "company_group": company,
            "company": company,
            "role": "Infrastructure Engineer",
            "country": "United Kingdom",
            "city": "London",
            "job_url": f"https://example.com/jobs/{row_id}",
            "application_url": f"https://example.com/apply/{row_id}",
            "planned_route": "official_ats",
            "source": "Official job page",
            "priority_score": score,
            "state": "active",
            "verified_on": "2026-07-19",
            "role_live": "true",
            "posting_language": "English",
            "required_languages": "English",
            "language_evidence": "English posting; no second language required.",
            "visa_sponsorship": "explicit_yes",
            "relocation": "unknown",
            "immigration_evidence_scope": "exact_role",
            "immigration_evidence": "This role offers visa sponsorship.",
            "immigration_evidence_url": f"https://example.com/jobs/{row_id}",
            "selected_for_company": "true",
            "company_roles_compared": "1",
            "dedupe_terms": "example.com",
            "notes": "",
        }

    def _write_pool(self, rows: list[dict[str, str]]) -> None:
        with self.pool_path.open("w", newline="", encoding="utf-8") as handle:
            writer = csv.DictWriter(handle, fieldnames=QUEUE_FIELDS, lineterminator="\n")
            writer.writeheader()
            writer.writerows(rows)

    def _write_ledger(self, rows: list[dict[str, str]]) -> None:
        with self.ledger_path.open("w", newline="", encoding="utf-8") as handle:
            writer = csv.DictWriter(handle, fieldnames=LEDGER_FIELDS, lineterminator="\n")
            writer.writeheader()
            writer.writerows(rows)

    def report(self, rows: list[dict[str, str]], aliases: dict[str, str] | None = None):
        return build_queue_report(
            rows,
            self.policy,
            self.policy_path,
            [],
            aliases or {},
            date(2026, 7, 19),
        )

    def test_ready_rows_are_ranked_by_score_then_stable_id(self) -> None:
        alpha = self.row("zeta", "Alpha AI", "80")
        beta = self.row("beta", "Beta AI", "90")
        gamma = self.row("alpha", "Gamma AI", "80")
        report = self.report([alpha, beta, gamma])
        self.assertEqual([row["row_id"] for row in report["ready"]], ["beta", "alpha", "zeta"])

    def test_duplicate_selected_roles_block_company_group(self) -> None:
        first = self.row("first")
        second = self.row("second")
        second["role"] = "Backend Engineer"
        second["company_roles_compared"] = "2"
        first["company_roles_compared"] = "2"
        report = self.report([first, second])
        self.assertEqual(report["totals"]["ready"], 0)
        for row in report["rows"]:
            self.assertIn("multiple_selected_roles", {item["code"] for item in row["blockers"]})

    def test_hard_language_and_immigration_gates_do_not_infer_from_prose(self) -> None:
        row = self.row()
        row["required_languages"] = "English|German"
        row["visa_sponsorship"] = "unknown"
        row["relocation"] = "unknown"
        row["notes"] = "The prose sounds relocation friendly."
        codes = {item["code"] for item in self.report([row])["rows"][0]["blockers"]}
        self.assertIn("second_language_required", codes)
        self.assertIn("immigration_support_unproven", codes)

    def test_alias_group_freeze_blocks_row(self) -> None:
        row = self.row(company="Example Card")
        row["company_group"] = "Example group"
        ledger_row = {field: "" for field in LEDGER_FIELDS}
        ledger_row.update(company_group="Example group", status="rejected", reopen_on="2027-07-19")
        report = build_queue_report(
            [row],
            self.policy,
            self.policy_path,
            [ledger_row],
            {"example card": "Example group"},
            date(2026, 7, 19),
        )
        codes = {item["code"] for item in report["rows"][0]["blockers"]}
        self.assertIn("company_frozen", codes)

    def test_validate_reports_held_rows_instead_of_dropping_them(self) -> None:
        active = self.row("active", "Active AI")
        held = self.row("held", "Held AI")
        held["state"] = "hold"
        report = self.report([active, held])
        self.assertEqual(report["totals"], {"rows": 2, "ready": 1, "blocked": 1, "warnings": 0})
        self.assertEqual({row["row_id"] for row in report["rows"]}, {"active", "held"})

    def test_scaffold_is_parseable_incomplete_and_no_overwrite_by_default(self) -> None:
        self._write_pool([self.row()])
        output = self.root / "candidate.toml"
        arguments = [
            "scaffold",
            "--pool",
            str(self.pool_path),
            "--policy",
            str(self.policy_path),
            "--ledger",
            str(self.ledger_path),
            "--aliases",
            str(self.aliases_path),
            "--today",
            "2026-07-19",
            "--next",
            "--output",
            str(output),
        ]
        with redirect_stdout(io.StringIO()):
            self.assertEqual(main(arguments), 0)
        data = tomllib.loads(output.read_text(encoding="utf-8"))
        self.assertEqual(data["schema"], "application-candidate.v1")
        self.assertEqual(data["gmail_dedupe_result"], "not_checked")
        self.assertEqual(data["resume_path"], "")
        self.assertFalse(data["resume_visual_reviewed"])

        with redirect_stdout(io.StringIO()), redirect_stderr(io.StringIO()):
            self.assertEqual(main(arguments), 1)

    def test_pool_loader_rejects_schema_drift(self) -> None:
        self.pool_path.write_text("company,role\nAlpha AI,Engineer\n", encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "job-pool CSV header"):
            load_pool(self.pool_path)


if __name__ == "__main__":
    unittest.main()
