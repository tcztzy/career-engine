# Markdown Protocols

Career-engine markdown files are data protocols, not free-form notes.

Each protocol follows the [Agent Skills](https://agentskills.io/specification) shape:

1. **Metadata**: YAML frontmatter, short and machine-readable.
2. **Instructions / body**: fixed markdown sections for human reasoning.
3. **References**: links, source lists, related files, and templates loaded only when needed.

Rules:

- Keep frontmatter under roughly 25 lines.
- Use controlled values for status, outcome, decision, source, and reason fields.
- Put narrative reasoning in markdown body, not metadata.
- Keep personal/private process notes out of product-layer templates and examples.
- Prefer stable IDs over display names for visualizations and joins.

## Protocol Index

| Protocol | File kind | Spec |
| --- | --- | --- |
| `profile.v1` | user constraints and preferences | `protocols/profile.md` |
| `target.v1` | company, team, role, or cluster target | `protocols/target.md` |
| `target-dossier.v1` | detailed target dossier | `protocols/target-dossier.md` |
| `market-report.v1` | job market or sector report | `protocols/market-report.md` |
| `signal-ledger.v1` | evidence ledger | `protocols/signal-ledger.md` |
| `conversation-note.v1` | informational, recruiter, or interview conversation | `protocols/conversation-note.md` |
| `decision-log.v1` | decision record | `protocols/decision-log.md` |
| `weekly-synthesis.v1` | weekly fieldwork synthesis | `protocols/weekly-synthesis.md` |
| `work-model.v1` | evolving model of good/bad work | `protocols/work-model.md` |
| `public-surface.v1` | LinkedIn/GitHub/X positioning | `protocols/public-surface.md` |
| `llm-trace.v1` | legacy/import JSONL protocol for model request telemetry | `protocols/llm-trace.md` |
| ACP usage | native coding-agent call and session usage updates | `protocols/acp-usage.md` |
