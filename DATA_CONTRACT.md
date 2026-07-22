# Data Contract

This repository has two jobs:

1. provide installable career fieldwork skills
2. provide a thin optional visibility/protocol layer over local files and external agent harnesses
3. hold the user's current field notes when the repo is used as a personal workspace

Keep those layers separate. The skills and thin harness layer are product infrastructure. The personal notes are evidence.

## Product Layer

These files define reusable behavior and may be edited when improving the skill source:

| Path | Purpose |
| --- | --- |
| `SKILL.md` | Repository entrypoint |
| `skills/*/SKILL.md` | Installable skills |
| `skills/*/references/*` | Reusable rubrics, loops, and field methods |
| `templates/user/*` | Blank user-facing templates |
| `examples/*` | Sanitized examples |
| `README.md` | User-facing project overview |
| `AGENTS.md` | Repository working rules |
| `app/*` | Optional local dashboard and protocol ingestion layer |
| `.codex-plugin/plugin.json` | Codex plugin manifest |
| `.claude-plugin/marketplace.json` | Claude Code marketplace manifest |

Product-layer changes should stay markdown-first, not markdown-only. Browser work should first be expressed as a markdown fieldwork contract so each harness can choose its own browser automation. The Electron UI and ACP integration are allowed only as a minimum layer for reading, summarizing, displaying, and connecting to Codex, Claude Code, or future harnesses. Live LLM calls must go through ACP harnesses; app code should not add direct provider SDK clients. Add scripts only after a repeated manual workflow is stable enough that prose is the bottleneck.

## User Workspace Layer

These files may contain active personal strategy, targets, and observations:

| Path | Purpose |
| --- | --- |
| `profile.md` | Current constraints, preferences, and working hypotheses |
| `targets.md` | Active target table |
| `targets/*` | Target-specific notes, market reports, interview prep, and process records |
| `notes/*` | Private or semi-private research notes |
| `logs/*` | Local ACP usage event logs and other user-run observability output |
| `public-surface.md` | Optional user-created public positioning artifact |
| `work-model.md` | Optional user-created model of good/bad work |
| `signals.md` | Optional user-created evidence ledger |
| `conversations.md` | Optional user-created conversation notes |
| `decisions.md` | Optional user-created decision log |

Do not rewrite or normalize user workspace files during product-layer work unless the user explicitly asks for that specific file to be updated.

## Template Layer

`templates/user/*` files are blank starting points. They should not contain the user's real history, target list, personal constraints, or private notes.

When a new recurring user artifact emerges from practice, add the blank version under `templates/user/` first. Only add a skill or reference after the artifact has a stable decision loop.

## Example Layer

`examples/*` should be sanitized and reusable. Examples may show realistic texture, but they should not leak current personal strategy, private contacts, or live process details.

## Evolution Rule

New capability should usually appear in this order:

1. user note pattern
2. blank template
3. reference, rubric, or markdown browser task contract
4. installable skill
5. protocol boundary such as ACP when multiple harnesses need one stable shape
6. thin UI or script, only if repetition makes manual markdown the limiting factor

The project should stay usable by someone with only a text editor and an AI assistant. The app may make the work easier to inspect, but it must not become required for the fieldwork loop.
