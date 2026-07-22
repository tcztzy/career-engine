# Deterministic application operations

Use this contract after repeated applications have made the same checks stable.
The Markdown/TOML/CSV artifacts remain inspectable source material. The script
is a thin gate, not a job-search agent or a second career database.

## What should be scripted

| operation | deterministic input | deterministic output |
| --- | --- | --- |
| Company/group dedupe | canonical company group, aliases, application ledger | prior event, current freeze, earliest reopen date |
| Hard eligibility gate | live flag, verification date, country, language fields, exact evidence | ready/block plus stable reason codes |
| Gmail dedupe request | company, group, domain/aliases | one repeatable Gmail query |
| One-company route gate | selected role flag, number of roles compared | pass/block |
| Resume integrity | PDF path, visual-review flag | existence, PDF validity, bytes, pages, SHA-256 |
| Successful submission record | verified receipt ID and route | one idempotent ledger event and cooldown date |
| Failed-route hold | route and factual failure reason | process hold without a false application/freeze claim |
| Resume build artifacts | Typst/PDF path | page count, text extraction, PNG pages, SHA-256 manifest |
| Queue hard-gate and ordering | typed job-pool rows, policy, aliases, ledger | every-row blocker report and stable next role |
| Candidate scaffold | one ready queue row | candidate TOML with Gmail/resume facts deliberately incomplete |

## What remains judgment work

- Finding and interpreting current employer evidence.
- Deciding which one role best matches the user's actual evidence.
- Evaluating whether a company-wide immigration policy is credible for a role.
- Tailoring evidence order in the resume and writing motivation answers.
- Handling dynamic forms, contradictions, CAPTCHA, anti-spam behavior, and
  ambiguous success pages.
- Deciding whether an alternate official route is appropriate after a failure.

The harness writes observed facts into `candidate.toml`; the CLI decides only
whether those facts satisfy the configured rules. Never let the CLI invent a
fact that was not observed.

For location eligibility, one of three exact-evidence paths may satisfy the
gate: visa sponsorship, relocation support, or explicit global-remote
employment from the candidate's current country. The third path is not a
synonym for a generic `Remote` label: set
`global_remote_employment = "explicit_yes"` only when the current role and the
employer's official international-engagement policy make the current country
eligible without a work visa or relocation.

## State machine

```text
researched -> evidence_recorded -> preflight_ready -> submitted_receipt
     |                |                  |                  |
     +---- blocked ---+                  +-> process_hold <-+
```

Only `submitted_receipt` creates the normal cooldown. A click, a populated form,
an unresponsive page, or a sent request without a verifiable receipt is not
silently upgraded to a successful submission.

## CLI contract

Copy the blank files from `templates/user/application-ops/` into a private user
workspace. Then run:

```sh
uv run scripts/application_queue.py validate \
  --pool targets/application-ops/job-pool.csv \
  --format markdown

uv run scripts/application_queue.py next \
  --pool targets/application-ops/job-pool.csv \
  --format markdown
```

The canonical CSV uses typed fields instead of asking a model to reinterpret
evidence on each pass. Pipe-separate list cells such as `required_languages`
and `dedupe_terms`. `validate` shows every row, including held and blocked rows;
it never silently drops a target. `next` returns exit `2` when no row passes.

After selecting a row, create the per-application file:

```sh
uv run scripts/application_queue.py scaffold \
  --pool targets/application-ops/job-pool.csv \
  --next \
  --output targets/application-ops/current-candidate.toml
```

The scaffold copies only observed queue facts. It intentionally leaves Gmail
dedupe and resume review incomplete, so the later preflight cannot pass until
those external checks really happened.

Then run:

```sh
uv run scripts/application_pipeline.py preflight \
  --candidate targets/application-ops/current-candidate.toml \
  --format markdown
```

Exit codes:

- `0`: ready or successfully recorded
- `1`: invalid file, schema, date, or runtime failure
- `2`: valid input but blocked by policy

After an authoritative success receipt:

```sh
uv run scripts/application_pipeline.py record \
  --candidate targets/application-ops/current-candidate.toml \
  --route official_ats \
  --receipt-kind success_page \
  --receipt-id 'stable-receipt-or-message-id'
```

If the employer explicitly imposes a longer cooldown, pass its exact reopen
date with `--employer-reopen-on`. Repeating the same receipt ID is idempotent.

If the longer rule arrives later (for example, in a rejection email), append a
visible override event rather than editing history:

```sh
uv run scripts/application_pipeline.py freeze \
  --company 'Example Card' \
  --company-group 'Example group' \
  --reopen-on 2027-07-18 \
  --reason 'Employer requires one year before reapplication.'
```

For a failed route with no receipt:

```sh
uv run scripts/application_pipeline.py hold \
  --candidate targets/application-ops/current-candidate.toml \
  --route official_ats \
  --scope route \
  --reason 'Form blocked by interactive CAPTCHA; no success receipt.'
```

A route hold blocks only the same `planned_route` in a later candidate file.
Use `--scope company` only when no alternative official route should be tried.
Use a stable, specific route token (`ashby`, `greenhouse`, `lever`,
`yc_work_at_a_startup`, `official_email`, or a company-specific form token), so
the same failed route is recognized without blocking a genuinely different one.

## Harness boundary

The external browser/Gmail harness may:

1. collect visible evidence and URLs;
2. run the emitted Gmail query;
3. write the observed result into the candidate file;
4. submit only after preflight exit `0`;
5. pass an authoritative receipt to `record`.

It must not mark its own click as proof of success, bypass CAPTCHA, or override a
freeze without changing the visible policy/ledger evidence.

## Resume preparation

The repeatable compile/render/check sequence is separate from content judgment:

```sh
uv run scripts/prepare_resume.py \
  --source /path/to/resume-company-role.typ \
  --pdf /path/to/resume-company-role.pdf \
  --artifacts-dir /path/to/review-artifacts
```

The manifest proves the exact PDF bytes and produces page images for visual
review. It does not claim the layout is good; `resume_visual_reviewed=true` is a
separate observed fact in the candidate file.
