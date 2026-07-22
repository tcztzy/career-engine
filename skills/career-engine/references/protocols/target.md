# `target.v1`

Target protocol for a company, team, role, or role cluster.

Canonical field rules live in `../target-metadata.md`.

## Metadata

```yaml
---
schema: target.v1
id: stable-kebab-id
title: Display title
kind: role
company:
team:
role:
source: official_job_board
stage: research
outcome: active
decision: explore
reason_code:
status_updated: YYYY-MM-DD
last_event_date: YYYY-MM-DD
last_event: target_opened
last_event_note: One factual sentence.
fit_level: medium
priority: medium
work_surfaces: []
risk_flags: []
locations: []
next_action:
privacy: private_stub
---
```

## Body Sections

```markdown
# target title

## current hypothesis

## what I want to know

## signals

## workplace read

## likely fit read

## interview angles to test

## decision

## sources
```

## Visualization Use

- Main dashboard target counts use `decision`.
- Process charts use `stage`, `outcome`, and `reason_code`.
- Work-surface charts use `work_surfaces`.
- Risk charts use `risk_flags`.
- The map uses optional `locations`, falling back to conservative text inference when missing.
- The dashboard validates required fields, date shape, list shape, controlled enum fields, and snake_case tags.
