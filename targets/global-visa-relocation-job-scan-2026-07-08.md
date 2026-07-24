---
schema: market_scan.v1
id: global-visa-relocation-job-scan-2026-07-08
title: Global visa/relocation AI infra job scan
kind: market_scan
source: official_ats_yc_japandev_relocate
stage: research
status_updated: 2026-07-24
privacy: public_safe
---

# Global visa/relocation AI infra job scan

## Refresh summary

- Refreshed: 2026-07-24 (Money Forward and Multiverse Computing application-state updates; job-market scan content otherwise unchanged).
- Primary artifact: `global-visa-relocation-job-scan-2026-07-08.csv` (updated in place so existing links keep working).
- 48 companies, one role per company.
- 11 `A_apply`, 14 `B_apply`, 1 `B_confirm`, 6 `C_stretch`, 5 `WAIT`, and 11 `HOLD` rows.
- Hard filters: developed-country location; English working language; no required second foreign language; explicit visa, immigration, work-permit, or relocation signal.
- Fit filter: agent runtime/orchestration, evals, tracing/replay, developer tooling, sandboxed execution, GPU/ML infrastructure, model serving, reliability, and platform systems.

The scan is now an action queue rather than a raw job dump. `WAIT` and `HOLD` rows remain in the file so an already-submitted, rejected, expired, blocked, or location-ineligible company is not accidentally reintroduced as a fresh lead.

## Queue semantics

| queue | meaning |
| --- | --- |
| `A_apply` | Best current combination of fit, immigration evidence, and realistic application route. |
| `B_apply` | Worth applying after the A queue; fit is useful but less exact or the seniority gap is larger. |
| `B_confirm` | Technical fit is strong, but visa evidence is not explicit enough for a mainland-China applicant; confirm before resume work. |
| `C_stretch` | Conceptually strong but frontier-lab, research-depth, seniority, or export-control risk makes a warm route preferable. |
| `WAIT` | Already submitted; do not duplicate. |
| `HOLD` | Rejected, expired, blocked, or ineligible; keep only as process memory. |

## Highest-priority new applications

1. Callosum — Systems Tooling: profiling/tracing, agent-serving request traces, inference-DAG debugging, and developer tooling.
2. Apollo Research — Backend SWE: agentic eval runs, MCP tools, sandboxes, remote orchestration, and telemetry.
3. Profound — Workflow Runner: Rust-first durable agent workflow runtime with replay, idempotency, and backpressure.
4. Sim — Agents: workflow execution, Copilot debugging, observability, and multi-model orchestration.
5. Sequence — AI Engineer: reliable agent workflows, tools, evals, and deterministic audit logic.

## Application-state refresh

Already applied and awaiting response:

- Mistral AI — Research Platform Engineer (submitted 2026-07-07).
- JetBrains — Senior Research Engineer, Agentic Behavior (submitted 2026-07-07).
- sfcompute — Tooling Engineer (submitted 2026-07-13).
- TwelveLabs — Senior Backend Software Engineer, Tools & Agents (submitted 2026-07-14).
- Mujin — Senior Build Systems Engineer (submitted 2026-07-17).

Closed or blocked:

- Docker: rejected 2026-07-14 for candidate-area policy; do not reapply to the same role.
- Resolve AI: rejected at application review 2026-07-15.
- Qonto: rejected at application review 2026-07-17; generic closer-match wording, with no specific gap or interview feedback.
- PayPay Card: rejected at application review 2026-07-18; no feedback was provided, and the company requires a one-year wait before reapplication, through 2027-07-18.
- Money Forward: AI Engineer (AI Agent Platform Development), ERP rejected at document screening 2026-07-22; no specific gap; cooldown through 2027-01-16.
- Multiverse Computing: Senior MLOps Engineer rejected at application review 2026-07-23; generic closer-alignment wording and no specific gap; cooldown through 2027-01-14.
- n8n: rejected at application review 2026-07-07.
- HENNGE: live role, but the Admission Challenge registration path remains blocked by reCAPTCHA; skip until an alternate route exists.
- Flatt Security and Synspective: expired before submission.
- Rapyuta Robotics: role accepts applicants already in Japan only.
- Kurashi Tech: page metadata says Japanese is not required, but the role body requires conversational Japanese; the stricter role-body evidence wins, so it is excluded from the application queue.

## Important evidence corrections

- Photoroom is no longer treated as categorically inaccessible: the current Rust posting explicitly describes France-only visa assistance and a relocation package. It is a viable Rust route, though not the closest agent-infrastructure role.
- Money Forward's AI Agent Platform role was materially better aligned than the expired Architect Department role, but the application closed at document screening on 2026-07-22 without specific feedback.
- PayPay and PayPay Card are treated as one corporate group for the user's one-company rule. The 2026-07-18 PayPay Card rejection imposes a one-year cooldown, so do not apply to any PayPay-group role before 2027-07-18.
- White Circle remains conditional: its Paris MLOps posting has a relocation package but does not explicitly promise work-visa sponsorship, so recruiter confirmation comes before resume customization.

## Source rules

- Official ATS: Ashby, Greenhouse, or Lever role text supplies the job scope and immigration/relocation evidence.
- YC Work at a Startup: the detail page must show `Visa = Will sponsor`.
- JapanDev: the role must be overseas-eligible, sponsor visas, and state that Japanese is not required; role-body requirements override metadata tags.
- Relocate.me: the live listing must show visa services or a concrete relocation package.

## First-screen questions

- Is this exact role open to a candidate currently based in mainland China?
- Does sponsorship mean a new work visa for this role and location, not only transfer of an existing visa?
- Is relocation funded before start, reimbursed after arrival, or conditional on work authorization already being secured?
- Which office attendance and timezone overlap are mandatory?
- Will research-infrastructure and open-source runtime evidence count toward the stated production-experience requirement?

Immigration language is evidence for prioritization, not a guarantee. Confirm the exact 2026 route with the recruiter before investing in a long take-home or multi-round process.
