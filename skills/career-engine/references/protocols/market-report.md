# `market-report.v1`

Market report protocol for a role cluster, geography, sector, or eligibility question.

## Metadata

```yaml
---
schema: market-report.v1
id: stable-kebab-id
title:
scope: geography | sector | role_cluster | eligibility | compensation | remote_policy
created: YYYY-MM-DD
updated: YYYY-MM-DD
market: short market label
decision: pursue | explore | pause | avoid
confidence: low | medium | high
primary_constraint:
privacy: public_safe | private_stub
---
```

## Body Sections

```markdown
# report title

## question

## summary read

## evidence table

## target implications

## missing evidence

## next checks

## sources
```

## Visualization Use

- Show market constraints next to target decisions.
- Track which reports changed target routing.
- Surface stale reports by `updated`.
