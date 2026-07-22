# `decision-log.v1`

Decision protocol for approach, pause, close, decline, or revisit records.

## Metadata

```yaml
---
schema: decision-log.v1
id: stable-kebab-id
target_id:
decision_date: YYYY-MM-DD
decision: pursue | explore | pause | blocked | closed | avoid
reason_code:
reversible: true | false
review_after: YYYY-MM-DD
privacy: public_safe | private_stub
---
```

## Body Sections

```markdown
# decision log

## decision

## evidence that changed the decision

## rejected alternatives

## what would change my mind

## next action
```

## Visualization Use

- Decision timeline.
- Reason-code distribution.
- Revisit reminders.
