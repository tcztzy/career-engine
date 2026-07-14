---
schema: target.v1
id: resolve-ai-staff-backend
title: Resolve AI - Staff+ Software Engineer - Backend
kind: role
company: Resolve AI
team: Engineering
role: Staff+ Software Engineer - Backend
source: official_ashby
stage: applied
outcome: active
decision: pursue
reason_code: fit_good_sre_simulation_agent_eval_backend
status_updated: 2026-07-13
last_event_date: 2026-07-13
last_event: application_submitted
last_event_note: Submitted through Ashby with Resolve-specific backend/SRE simulation resume; page returned success message, "Your application was successfully submitted. We'll contact you if there are next steps."
fit_level: good
priority: high
work_surfaces: [agent_eval, sre_simulation, backend_services, observability, cloud_platform, kubernetes, visa_sponsorship]
risk_flags: [onsite_san_francisco_or_new_york, us_work_authorization, staff_plus_seniority, direct_oncall_sre_gap, visa_sponsorship_required]
locations: [san_francisco_us, new_york_us]
next_action: wait_for_response
privacy: private_strategy
---

# Resolve AI - Staff+ Software Engineer - Backend

## current hypothesis

High-upside but selective Staff+ backend target. This is one of the cleaner non-YC matches because the role is not generic backend: it asks for realistic SRE simulation environments where AI agents can be trained/evaluated on debugging, incident response, infrastructure changes, scoring, reliability, and distributed execution.

The main risk is seniority and production SRE depth: they ideally want Staff-level ownership, high-concurrency production services, AWS/Kubernetes, databases/messaging, and bonus SRE/on-call or observability internals. The application is still worth making because the user's strongest evidence maps to agent execution traces, reproducible failure paths, validation harnesses, cloud/GPU troubleshooting, and earlier Azure production support.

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

## application angle

Lead with backend infrastructure for realistic agent evaluation: "I build systems that make execution state, tool boundaries, failures, traces, and scoring loops inspectable enough for agents and humans to debug production-like scenarios."
