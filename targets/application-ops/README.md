# Application operations workspace

This directory contains the current user's deterministic application policy,
company-group aliases, and new structured event ledger. Existing successful
applications remain authoritative in the legacy Markdown freeze table configured
by `policy.toml`; the CLI reads that table without rewriting it.

For each new company, copy
`templates/user/application-ops/candidate.toml` to a temporary candidate file,
record observed evidence, and run the preflight command documented in
`skills/application-routing/references/deterministic-application-operations.md`.

Only new receipt-backed applications, employer status updates, or explicit route
holds are appended to `application-ledger.csv`. This avoids a risky bulk rewrite
of the current private application queue.

## Employer-language classification

Classify the candidate's operational state, not only the employer's literal
phrasing. If an email says hiring is paused, the role is being recalibrated, the
profile will be kept on file, or the company may reconnect in the future, but
provides no active role, next interview step, or concrete resumption checkpoint,
record the application as `rejected` and closed. Preserve the employer's stated
reason in the event note without treating courtesy language as an active
candidacy.

Use `process_hold` only when the application remains active and the employer
provides a concrete continuation condition or expected resumption checkpoint.
Use a route hold when submission itself was blocked and no authoritative receipt
exists.

The five pre-existing no-receipt holds for Sim, Photoroom, OpenArt, HENNGE, and
Spellbrush were migrated once so preflight does not forget them. Route holds use
stable route tokens such as `ashby`, `yc_work_at_a_startup`, or
`hennge_admission_challenge`; an alternate official route remains eligible.

## YC Work at a Startup quota

Work at a Startup allows at most five applications per platform-defined week.
Treat each available YC submission as scarce capacity, not as a generic fallback
route.

Before using `yc_work_at_a_startup`, all of the following must be true:

1. The exact role is live and passes the visa, language, location, and resume
   preflight gates.
2. All current roles at the company have been compared and this is the single
   strongest evidence-backed role.
3. The candidate has been compared with the remaining YC queue and is among the
   highest-fit, highest-eligibility opportunities worth spending the weekly
   quota on.
4. The resume and founder note are tailored for the exact role; a generic message
   is not enough to consume a slot.
5. No equally official employer ATS, recruiting email, or company-owned route is
   available that would preserve the YC quota.

After `Send`, count the application as successful only when the job changes to
`Applied`, a conversation appears, or another authoritative receipt exists. If
the weekly-limit alert appears and the job remains `Apply`, record a
`yc_work_at_a_startup` route hold, not an application or company freeze. Verify
the platform's current quota availability before the next YC submission because
the precise reset boundary is platform-defined.
