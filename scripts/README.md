# Application pipeline scripts

`application_pipeline.py` removes repeated inference from stable parts of the
application workflow: hard eligibility, exact company-group dedupe, cooldowns,
Gmail query generation, PDF integrity, process holds, and receipt-backed records.

The reusable contract and command examples live in
`skills/application-routing/references/deterministic-application-operations.md`.
Blank input files live in `templates/user/application-ops/`.

The script uses only the Python standard library. `pdfinfo` is optional but
recommended for deterministic page-count validation. Run it with `uv run` when
available; no package installation is required.

`prepare_resume.py` optionally compiles Typst, validates the PDF page count,
extracts text, renders one PNG per page, and writes a SHA-256 manifest. It still
requires a human or visual-capable harness to inspect those page images.

`application_queue.py` handles the earlier queue stage. It validates a canonical
typed CSV, applies hard eligibility and company-group freeze rules to every row,
ranks ready rows deterministically, and scaffolds the selected row into a
candidate TOML. It never turns free-form prose into an eligibility fact.

```sh
uv run scripts/application_queue.py validate \
  --pool targets/application-ops/job-pool.csv \
  --format markdown

uv run scripts/application_queue.py next \
  --pool targets/application-ops/job-pool.csv \
  --format markdown

uv run scripts/application_queue.py scaffold \
  --pool targets/application-ops/job-pool.csv \
  --next \
  --output targets/application-ops/current-candidate.toml
```

The canonical pool header lives in
`templates/user/application-ops/job-pool.csv`. Multi-value cells use `|`, for
example `English|French` or `company.com|former-name`. `state` is one of
`active`, `hold`, or `closed`; immigration fields are one of `explicit_yes`,
`explicit_no`, or `unknown`. The queue is deliberately strict: one active role
per company group must have `selected_for_company=true` after the current
company roles have been compared.
