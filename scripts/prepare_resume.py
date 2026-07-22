#!/usr/bin/env python3
"""Compile or inspect a resume and emit deterministic review artifacts."""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


def require_tool(name: str) -> str:
    path = shutil.which(name)
    if not path:
        raise RuntimeError(f"required tool is unavailable: {name}")
    return path


def run(command: list[str]) -> subprocess.CompletedProcess[str]:
    process = subprocess.run(command, capture_output=True, text=True, check=False)
    if process.returncode != 0:
        rendered = " ".join(command)
        raise RuntimeError(f"command failed ({process.returncode}): {rendered}\n{process.stderr.strip()}")
    return process


def parse_pdfinfo(text: str) -> dict[str, Any]:
    page_match = re.search(r"^Pages:\s*(\d+)\s*$", text, flags=re.MULTILINE)
    size_match = re.search(r"^Page size:\s*([^\r\n]+)$", text, flags=re.MULTILINE)
    if not page_match:
        raise RuntimeError("pdfinfo did not report a page count")
    return {
        "pages": int(page_match.group(1)),
        "page_size": size_match.group(1).strip() if size_match else "unknown",
    }


def atomic_json(path: Path, data: dict[str, Any]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(prefix=f".{path.name}.", dir=path.parent, text=True)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as handle:
            json.dump(data, handle, ensure_ascii=False, indent=2, sort_keys=True)
            handle.write("\n")
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(temporary, path)
    except Exception:
        try:
            os.unlink(temporary)
        except FileNotFoundError:
            pass
        raise


def prepare(source: Path | None, pdf: Path, artifacts: Path, max_pages: int, dpi: int) -> dict[str, Any]:
    if source is not None:
        typst = require_tool("typst")
        if source.suffix.casefold() != ".typ":
            raise RuntimeError("source must be a .typ file")
        pdf.parent.mkdir(parents=True, exist_ok=True)
        run([typst, "compile", str(source), str(pdf)])

    if not pdf.is_file():
        raise RuntimeError(f"PDF does not exist: {pdf}")
    if pdf.read_bytes()[:5] != b"%PDF-":
        raise RuntimeError(f"not a PDF file: {pdf}")

    pdfinfo = require_tool("pdfinfo")
    pdftotext = require_tool("pdftotext")
    pdftoppm = require_tool("pdftoppm")
    info = parse_pdfinfo(run([pdfinfo, str(pdf)]).stdout)
    if max_pages > 0 and info["pages"] > max_pages:
        raise RuntimeError(f"resume has {info['pages']} pages; maximum is {max_pages}")

    artifacts.mkdir(parents=True, exist_ok=True)
    text_path = artifacts / "resume.txt"
    run([pdftotext, "-layout", str(pdf), str(text_path)])
    text = text_path.read_text(encoding="utf-8", errors="replace")
    if not text.strip():
        raise RuntimeError("PDF text extraction is empty")

    for stale in artifacts.glob("page-*.png"):
        stale.unlink()
    run(
        [
            pdftoppm,
            "-f",
            "1",
            "-l",
            str(info["pages"]),
            "-r",
            str(dpi),
            "-png",
            str(pdf),
            str(artifacts / "page"),
        ]
    )
    previews = sorted(artifacts.glob("page-*.png"))
    if len(previews) != info["pages"]:
        raise RuntimeError(f"rendered {len(previews)} preview pages; expected {info['pages']}")

    manifest = {
        "schema": "resume-artifacts.v1",
        "generated_at": datetime.now(timezone.utc).replace(microsecond=0).isoformat(),
        "source": str(source.resolve()) if source is not None else "",
        "pdf": str(pdf.resolve()),
        "bytes": pdf.stat().st_size,
        "sha256": hashlib.sha256(pdf.read_bytes()).hexdigest(),
        "pages": info["pages"],
        "page_size": info["page_size"],
        "text": str(text_path.resolve()),
        "previews": [str(path.resolve()) for path in previews],
        "visual_review_required": True,
    }
    atomic_json(artifacts / "manifest.json", manifest)
    return manifest


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", help="Optional Typst source to compile before inspection.")
    parser.add_argument("--pdf", required=True, help="PDF to create or inspect.")
    parser.add_argument("--artifacts-dir", required=True)
    parser.add_argument("--max-pages", type=int, default=2)
    parser.add_argument("--dpi", type=int, default=144)
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        manifest = prepare(
            Path(args.source).resolve() if args.source else None,
            Path(args.pdf).resolve(),
            Path(args.artifacts_dir).resolve(),
            args.max_pages,
            args.dpi,
        )
        print(json.dumps(manifest, ensure_ascii=False, indent=2, sort_keys=True))
        return 0
    except (OSError, RuntimeError, subprocess.SubprocessError) as exc:
        print(json.dumps({"error": str(exc)}, ensure_ascii=False), file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
