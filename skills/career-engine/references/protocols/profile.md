# `profile.v1`

User profile protocol for constraints, preferences, and current career hypotheses.

## Metadata

```yaml
---
schema: profile.v1
id: user-profile
updated: YYYY-MM-DD
career_phase: exploration | active_search | interviewing | offer_decision | pause
primary_axis: short stable phrase
location_mode: remote | hybrid | onsite | relocation_possible | constrained
visa_mode: needs_sponsorship | no_sponsorship_needed | uncertain
privacy: private
---
```

## Body Sections

```markdown
# profile

## current constraints

## wants

## refusals

## current hypotheses

## strongest evidence

## open questions
```

## Visualization Use

- Filter targets by location and visa constraints.
- Show whether active targets violate stated refusals.
- Track changes in `primary_axis` over time.
