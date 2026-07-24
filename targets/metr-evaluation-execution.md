---
schema: target.v1
id: metr-evaluation-execution
title: METR - Member of Technical Staff, Evaluation Execution
kind: role
company: METR
team: Evaluation Execution
role: Member of Technical Staff, Evaluation Execution
source: official_job_board
stage: closed
outcome: rejected
decision: closed
reason_code: application_rejected
status_updated: 2026-07-24
last_event_date: 2026-07-24
last_event: closed
last_event_note: METR declined the application after reviewing the candidate's background and provided no specific gap.
fit_level: strong
priority: none
work_surfaces: [model_evaluation, agent_scaffolds, evaluation_infrastructure, trace_analysis, failure_diagnosis, research_operations, visa_sponsorship]
risk_flags: [frontier_evaluation_ownership_gap, ai_safety_domain_gap, us_relocation, visa_sponsorship_required, competitive_candidate_pool]
locations: [berkeley_california]
next_action: preserve_as_screening_calibration_and_recheck_after_2027_01_19
privacy: private_stub
---

# METR - Member of Technical Staff, Evaluation Execution

## current hypothesis

Rejected at application review on 2026-07-24, before any interview. METR said only that it had reviewed the candidate's background and decided not to move forward, adding that hiring is noisy and one outcome should not be overinterpreted.

The evaluation-execution match remains useful calibration. Agent traces and transcript inspection, fail-closed evidence, exact-artifact replay, distributed evaluation and run triage, provider tracing, hybrid GPU/HPC operations, and production diagnosis all supported the application. Direct frontier-lab evaluation ownership, formal AI-safety experience, U.S. relocation, and sponsorship were known risks, but the email does not establish which factor drove the decision.

## public job signals

- source: https://metr.org/careers
- location: Berkeley / Bay Area.
- immigration: the requisition said METR could likely sponsor a cap-exempt H-1B for an in-person candidate and offered a Bay Area relocation stipend.
- language: English; no second language was required.
- role surface: integrating frontier models into agent scaffolds, running evaluations, inspecting transcripts, improving evaluation software, debugging logs and performance bottlenecks, communicating results, and coordinating concurrent evaluations.

## fit evidence

- SwarmX supported traceable agent workflows, tool execution, and transcript inspection.
- Elwood supported exact-artifact replay, failure attribution, and fail-closed evidence.
- Evo2/BioNeMo work supported distributed evaluation, run completeness, and failed-run triage.
- yallm and hybrid AI/HPC operations supported structured provider traces, live-run diagnosis, and concurrent research workflows.

## resume routing

- submitted resume: `/Users/tcztzy/GitHub/resume/resume-metr-evaluation-execution.pdf`

## application log

- 2026-07-19: submitted through the official Lever form; Lever displayed `Application submitted!`.
- Confirmation email `19f76bdbb19f0140` independently named the exact Member of Technical Staff, Evaluation Execution application.
- 2026-07-24 01:22 CST: result email `19f8fffc82891a72` from the same METR Lever sender declined the application after reviewing the candidate's background.
- The result email did not repeat the role title. Mapping it to Evaluation Execution relies on the exact prior receipt and the workspace's single known METR application.

## outcome record

- Close as an application-review rejection, not an interview failure.
- Do not infer evaluation skill, AI-safety background, seniority, visa, location, or compensation as the deciding cause.
- Keep the existing METR company cooldown through 2027-01-19.

## next action

No active follow-up. Preserve this as calibration for evaluation-operations roles and reconsider METR after 2027-01-19 only with materially stronger public evaluation evidence or a warm route.
