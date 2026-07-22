# Target Metadata

Use this YAML frontmatter for target notes that should appear in dashboards.

Goal: keep the header small, structured, and visualizable. Do not put long analysis in metadata. Put narrative reasoning in the markdown body.

The dashboard treats this as a validation contract. A target note meant to count in charts should use `schema: target.v1`, keep the exact key order below, fill every required field, and use stable snake_case for tags.

## Header

```yaml
---
schema: target.v1
id: kebab-case-stable-id
title: Display title
kind: company | team | role | cluster
company: Company name
team: Team or org slice, if known
role: Role title, if this is a role target
source: official_job_board | internal_referral | recruiter | inbound | public_research | shortlist | user_provided
stage: watchlist | research | applied | screening | interview | offer | closed
outcome: active | rejected | interview_failed | declined_by_user | withdrawn | blocked | expired | org_closed | no_response
decision: pursue | explore | pause | blocked | closed | avoid
reason_code: short_reason_code
status_updated: YYYY-MM-DD
last_event_date: YYYY-MM-DD
last_event: target_opened | strategy_updated | applied | user_confirmed_submitted | recruiter_contact | referral_update | resume_rejected | screening_stalled | interview | interview_failed | technical_screen | system_decline | user_declined | role_expired | org_change | closed
last_event_note: One short factual sentence.
fit_level: strong | medium | weak | unknown
priority: high | medium | low | none
work_surfaces: [tag_one, tag_two]
risk_flags: [tag_one, tag_two]
locations: [shanghai_china, germany]
next_action: short_snake_case_action
privacy: public_safe | private_stub
---
```

## Field Rules

- Required fields: all fields in the header except `company`, `team`, `role`, and `locations`.
- Conditional fields: `kind: company` needs `company`; `kind: team` needs `team`; `kind: role` needs `role`.
- Dates must be `YYYY-MM-DD`.
- `work_surfaces` and `risk_flags` must be inline lists: `[agent_runtime, eval_platform]`.
- `locations` is optional but should be an inline list when used: `[shanghai_china, germany]`.
- Tag-like values (`reason_code`, list entries, `next_action`) should be stable snake_case.
- `stage` is where the process is now.
- `outcome` is what happened.
- `decision` is what to do next.
- `reason_code` is the main reason for charts. Keep it short and stable.
- `last_event_note` is factual, not a full interpretation.
- `work_surfaces` are filters for the kind of work: `agent_runtime`, `simulation_platform`, `sdet`, `gpu_infra`, `test_automation`, `semiconductor_equipment`, `brokerage_infra`, `visa_sponsorship`, `market_scan`.
- `risk_flags` are filters for why the target may fail: `location_mismatch`, `residence_eligibility`, `visa_unknown`, `scorecard_mismatch`, `domain_gap`, `motivation_fit`, `hardware_depth`, `role_expired`, `org_instability`.
- `locations` feeds the map. Use the smallest honest location key: `shanghai_china`, `beijing_china`, `hong_kong`, `singapore`, `germany`, `berlin_germany`, `paris_france`, `china_remote`, `apac_remote`, `emea_remote`, `us_remote`, `global_remote`.

## Reason Codes

Use these before inventing new ones:

| reason_code | Use when |
| --- | --- |
| `fit_strong` | Active target has strong evidence fit. |
| `needs_evidence` | Target is interesting but still under-specified. |
| `needs_response` | Application or outreach was sent and needs a response. |
| `needs_manager_signal` | Target needs manager/team-quality evidence before escalation. |
| `route_cluster` | Note is a cluster or shortlist used to route applications. |
| `screening_stalled` | Application is stuck in screening or the ATS with no useful response; not a confirmed rejection. |
| `interview_failed` | Process failed after an interview. |
| `technical_screen_failed` | Failed specifically at technical screen. |
| `application_rejected` | Rejected before interview or without useful signal. |
| `declined_by_user` | User chose not to continue. |
| `location_mismatch` | Geography or work mode made the process not worth continuing. |
| `residence_eligibility` | Role is blocked by country or residence eligibility. |
| `role_expired` | Job link or posting disappeared. |
| `org_closed` | Target organization or independent target no longer exists. |

## What Not To Put In Metadata

- Full hypotheses
- Long interview notes
- Private self-evaluation
- Multiple reasons crammed into `reason_code`
- Status prose such as `applied / pursue cautiously / maybe revisit`

When a target has multiple important reasons, pick one primary `reason_code` and put the rest in `risk_flags` or the markdown body.
