# `signal-ledger.v1`

Evidence ledger protocol for separating observation from inference.

## Metadata

```yaml
---
schema: signal-ledger.v1
id: stable-kebab-id
target_id:
updated: YYYY-MM-DD
signal_count: 0
dominant_confidence: low | medium | high | mixed
privacy: public_safe | private_stub
---
```

## Body Sections

```markdown
# signal ledger

| date | target_id | evidence | source_type | inference | confidence | next_check |
| --- | --- | --- | --- | --- | --- | --- |
```

## Visualization Use

- Evidence count per target.
- Confidence distribution.
- Stale `next_check` detection.
