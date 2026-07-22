---
schema: target.v1
id: resolve-ai-staff-backend
title: Resolve AI - Staff+ Software Engineer - Backend
kind: role
company: Resolve AI
team: Engineering
role: Staff+ Software Engineer - Backend
source: official_ashby
stage: closed
outcome: rejected
decision: preserve_learning
reason_code: screening_rejection
status_updated: 2026-07-15
last_event_date: 2026-07-15
last_event: rejection_received
last_event_note: Rejection received by email at 2026-07-15 00:06 CST after application review; Resolve AI said it was moving forward with candidates whose experience more closely matched its current needs. No specific gap or interview feedback was provided.
fit_level: good
priority: none
work_surfaces: [agent_eval, sre_simulation, backend_services, observability, cloud_platform, kubernetes, visa_sponsorship]
risk_flags: [onsite_san_francisco_or_new_york, us_work_authorization, staff_plus_seniority, direct_oncall_sre_gap, visa_sponsorship_required, competitive_candidate_pool]
locations: [san_francisco_us, new_york_us]
next_action: preserve_as_screening_calibration
privacy: private_strategy
---

# Resolve AI - Staff+ Software Engineer - Backend

## current hypothesis

Rejected at application review on 2026-07-15, before any interview. The email was a generic competitive-pool rejection: Resolve AI said it was moving ahead with candidates whose experience more closely matched its current needs, but gave no specific gap or evaluation feedback.

The technical match remains useful calibration because the role was unusually close to the user's agent-evaluation, failure-reproduction, observability, and backend-infrastructure evidence. Staff+ seniority, direct production SRE/on-call depth, and U.S. hiring constraints were known risks, but the rejection does not establish which factor drove the decision.

## public job signals

- source: https://jobs.ashbyhq.com/resolve%20ai/ed7c8fa4-1412-4de7-9249-83b39c355203
- source rank: priority rank 26 / 105 from the 2026-07-08 scan; Openmart at rank 25 was skipped because it is YC.
- location: San Francisco; job page also asks whether candidate can accommodate San Francisco or New York onsite work.
- location type: on-site.
- company: applied AI lab building an autonomous AI Production Engineer for production troubleshooting.
- founders: core creators of OpenTelemetry and former Splunk Observability leaders, per job page.
- funding signal: over $190M from Lightspeed, Greylock, DST, Unusual Ventures, and individual backers listed on the job page.
- benefits signal: Visa Sponsorship & Immigration Support appears on the job page.
- role surface: SRE simulation environments, agent training/evaluation, realistic incident/debugging scenarios, reproducible graded environments, backend services/APIs, high-concurrency execution, reliability, scalability, performance, AWS, Kubernetes, databases, messaging systems, observability and developer-facing tool internals.

## fit evidence

- SwarmX maps to agent workflow execution, per-run trace graphs, inspectable state, replay/debug loops, and machine-operable tool boundaries.
- yallm maps to protocol compatibility, structured tracing, proxy/mock modes, integration testing, and backend API surfaces for agent tooling.
- evo2-bionemo-bench maps to reproducible evaluation harnesses, smoke/full gates, failed-run triage, distributed execution, and metrics aggregation.
- Microsoft Azure support maps to production troubleshooting, reproduction, service-health validation, escalation, and fix verification.
- xcc maps to deterministic diagnostics and verifier-style regression harnesses.

## gaps

- Staff+ bar is high; public evidence has strong systems/tooling proof but less formal Staff-title leadership proof.
- Direct on-call/SRE ownership is adjacent rather than fully explicit.
- Databases/messaging systems are only partially evidenced through data-platform and backend work.
- Onsite San Francisco/New York relocation and U.S. work authorization remain practical constraints.

## resume routing

- submitted resume source: `/Users/tcztzy/GitHub/resume/resume-resolve-ai-backend-sre-sim.typ`
- submitted resume PDF: `/Users/tcztzy/GitHub/resume/resume-resolve-ai-backend-sre-sim.pdf`

## application log

- 2026-07-13: submitted via official Ashby form using `/Users/tcztzy/GitHub/resume/resume-resolve-ai-backend-sre-sim.pdf`.
- form answers: onsite accommodation `Yes`; legally authorized to work in the United States `No`; requires visa sponsorship `Yes`.
- required written response: framed Resolve AI fit around SRE simulation, observability lineage, agent-runtime/evaluation work, traceability, failure reproduction, high-concurrency backend APIs, and scoring loops.
- confirmation observed: `Your application was successfully submitted. We'll contact you if there are next steps.`
- 2026-07-15 00:06 CST: rejection received by email; Resolve AI thanked the user for applying, described the application pool as strong, and said it was proceeding with candidates whose experience more closely matched current needs.

## outcome record

- Close as an application-review / competitive-screen rejection, not an interview failure.
- The email contains no role-specific criticism, so do not infer that agent evaluation, SRE simulation, observability, or backend systems were individually judged weak.
- Plausible first-screen risks remain Staff+ ownership depth, direct high-concurrency production service ownership, explicit SRE/on-call experience, and the practical U.S. relocation/sponsorship path. These are hypotheses, not confirmed rejection reasons.
- Preserve the role as positioning calibration: future applications to similar teams should make production ownership and realistic incident-environment work legible on the first page, while separating direct experience from adjacent validation and support evidence.

## application angle

Lead with backend infrastructure for realistic agent evaluation: "I build systems that make execution state, tool boundaries, failures, traces, and scoring loops inspectable enough for agents and humans to debug production-like scenarios."

## next action

No active follow-up. Revisit Resolve AI only for a materially better-leveled role or through a warm route that can validate fit and sponsorship before applying.
