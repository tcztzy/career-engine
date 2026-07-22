from __future__ import annotations

import unittest

from scripts.prepare_resume import parse_pdfinfo


class PrepareResumeTest(unittest.TestCase):
    def test_pdfinfo_parser(self) -> None:
        result = parse_pdfinfo("Title: test\nPages:           2\nPage size:       595.276 x 841.89 pts (A4)\n")
        self.assertEqual(result["pages"], 2)
        self.assertEqual(result["page_size"], "595.276 x 841.89 pts (A4)")

    def test_pdfinfo_requires_page_count(self) -> None:
        with self.assertRaisesRegex(RuntimeError, "page count"):
            parse_pdfinfo("Title: test\n")


if __name__ == "__main__":
    unittest.main()
