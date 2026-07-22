# `conversation-note.v1`

Conversation protocol for informational interviews, recruiter calls, hiring-manager conversations, and interview debriefs.

## Metadata

```yaml
---
schema: conversation-note.v1
id: stable-kebab-id
target_id:
conversation_date: YYYY-MM-DD
conversation_type: informational | recruiter | hiring_manager | interviewer | insider | weak_tie
privacy: private
outcome: useful_signal | weak_signal | red_flag | green_flag | process_update
confidence_delta: up | down | unchanged | mixed
---
```

## Body Sections

```markdown
# conversation note

## context

## questions asked

## concrete answers

## evasions or contradictions

## model update

## next check
```

## Visualization Use

- Conversation count by target.
- Confidence changes after human signals.
- Red-flag / green-flag distribution.
