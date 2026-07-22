# `target-dossier.v1`

Detailed target dossier protocol for a deeper company, team, role, or manager read.

Use `target.v1` for dashboard identity and status. Use `target-dossier.v1` when the note is a richer research dossier tied to `target_id`.

## Metadata

```yaml
---
schema: target-dossier.v1
target_id: matching-target-v1-id
updated: YYYY-MM-DD
decision: pursue | explore | pause | blocked | closed | avoid
dominant_reason_code:
privacy: public_safe | private_stub
---
```

## Body Sections

```markdown
# target dossier

## prior

## work reality

## power and incentives

## evidence ledger

## application routing

## conversations

## process notes

## decision
```

## Visualization Use

- Join with `target.v1` through `target_id`.
- Populate detail view without duplicating target status metadata.
- Keep long reasoning out of the dashboard overview.
