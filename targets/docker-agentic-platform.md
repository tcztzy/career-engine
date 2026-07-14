---
schema: target.v1
id: docker-agentic-platform
title: Docker - Staff Software Engineer, Agentic Platform
kind: role
company: Docker
team: Agentic Platform / Engineering
role: Staff Software Engineer, Agentic Platform
source: official_job_board
stage: closed
outcome: rejected
decision: preserve_learning
reason_code: location_mismatch
status_updated: 2026-07-14
last_event_date: 2026-07-14
last_event: rejection_received_location_mismatch
last_event_note: Docker Recruiting said the application could not proceed because the candidate is based in an area where Docker is not currently hiring for this role. This is a location-policy rejection, not a technical-screen or resume-quality conclusion.
fit_level: strong
priority: none
work_surfaces: [agent_runtime, cloud_infra, sre, distributed_systems, developer_tooling, visa_sponsorship]
risk_flags: [staff_seniority_bar, seattle_preference, us_work_authorization, formal_sre_title_gap, terraform_helm_gap, go_production_depth_gap, recaptcha_spam_flag, unfriendly_application_channel, location_mismatch]
locations: [seattle_us, us_remote]
next_action: preserve_as_location_calibration_no_reapply
privacy: public_safe
---

# Docker - Staff Software Engineer, Agentic Platform

## current hypothesis

Strong technical wedge, but this is not a YC-style agent startup role. Docker's screen is likely Staff platform engineering first, agent-runtime product second: service ownership, SLOs, on-call habits, cloud infrastructure, distributed execution state, Docker/Kubernetes fluency, and mature failure diagnosis.

The application ultimately submitted successfully on 2026-07-13, but Docker rejected it on 2026-07-14 because the candidate's current area is not one where Docker is hiring for this role. The technical match remains meaningful, but this process is closed for a location-policy reason. The earlier Docker/Ashby spam flag remains a separate negative candidate-experience signal.

## public job signals

- source: https://jobs.ashbyhq.com/docker/348e2a4c-f794-4106-8c36-bb313ff15819
- scan priority: rank 11 / 105 after YC roles; urgency 4.2/5; fit 5.0/5; estimated first-screen chance 6%.
- location signal: Seattle, WA; remote-first company, but current role prioritizes Seattle-area candidates.
- visa signal: Docker says sponsorship is considered case by case based on business needs.
- work surface: core agent execution runtime; scheduling, state, lifecycle, long-running workflows; multi-agent coordination, tool use, memory, branching; IDE/local developer workflows; cloud infrastructure and service reliability.

## fit evidence

- SwarmX maps to agent workflow/runtime, execution state, MCP/ACP boundaries, tool execution, browser automation, and traceable runs.
- yallm maps to protocol compatibility, OpenAI-compatible APIs, streaming, provider adapters, and structured tracing.
- JupyMCP maps to machine-operable developer workflows and tool-call execution.
- Microsoft Azure/O365 support maps to production issue reproduction, root-cause analysis, service-health validation, escalation, and fix verification.
- iFlytek/Zettage provide older but useful backend/platform and SaaS/PaaS evidence.

## resume routing

- do not use: `/Users/tcztzy/GitHub/resume/resume-yc-agent-runtime.pdf`
- recommended resume source: `/Users/tcztzy/GitHub/resume/resume-docker-agentic-platform.typ`
- recommended resume PDF: `/Users/tcztzy/GitHub/resume/resume-docker-agentic-platform.pdf`

Reason: `resume-yc-agent-runtime` is directionally close for Browser Use / Sim / AnswerThis, but Docker needs stronger first-page signals around Staff platform ownership, cloud service reliability, Docker/Kubernetes, structured tracing, production diagnosis, and durable agent execution state.

## application answers

- Seattle area: No, currently based in Nanjing, China; open to relocate to Seattle.
- legally authorized to work in the United States: No.
- will require visa sponsorship: Yes.
- mailing address: Nanjing, Jiangsu, China.

## process signal

- 2026-07-13: application submission was initially blocked with: "Your application submission was flagged as possible spam. If you believe this was a mistake, please submit your application again."
- 2026-07-13: application later submitted successfully.
- 2026-07-14: Docker Recruiting replied that the application could not proceed because the candidate is based in an area where Docker is not currently hiring for this role.
- The help text attributed possible false positives to VPN/proxy use, ad blockers or privacy extensions, shared/public networks, unusual browser settings, disabled JavaScript, stale cache/cookies, or reCAPTCHA risk scoring.
- Interpretation: close as a location-policy rejection. Do not count this as a technical screen failure or evidence that the resume/JD match was poor. Preserve the Docker process as a calibration case: US roles can advertise sponsorship while still restricting the eligible hiring geography.

## risks

- Staff title and 12+ year bar may screen against the current career shape unless they count early engineering plus PhD infrastructure work generously.
- Seattle preference and US work authorization questions are practical friction.
- Resume can honestly show Docker/Kubernetes/cloud/platform reliability, but Terraform/Helm/OCI and direct Go production depth are weaker than the JD ideal.
- Cold application probability remains modest; referral or recruiter confirmation would improve odds.

## next action

Do not reapply to this role. Revisit Docker only if a future posting explicitly lists China or a recruiter confirms a relocation path from Nanjing for that specific role.
