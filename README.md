# career-engine

Markdown-first, not markdown-only, fieldwork system for understanding real work, not just getting hired.

## Core idea

Most career tools optimize for applications.
`career-engine` optimizes for a deeper loop:

1. observe real work
2. map teams, incentives, and status games
3. talk to people
4. test hypotheses about roles and environments
5. record what changed in your model of work
6. decide where to get closer and where to stay away

The project is intentionally thin:

- markdown first
- optional Electron UI for local visibility, not as the source of truth
- ACP as the required call boundary for external harnesses such as Codex, Claude Code, and future agents
- no assumed dev environment
- avoid running code unless truly needed
- describe browser work as markdown fieldwork requests; let the harness choose the browser automation
- if a script is necessary, prefer `uv run` or `uvx`
- skill files are the main product

The app layer should stay a small surface over files and harness protocols. It may read, summarize, display local artifacts, and send prompts through ACP. It should not become a separate career database, workflow engine, automation platform, or direct provider SDK client.

## MVP skills

- `career-engine`: main loop and framing
- `application-routing`: choose the cleanest route when several nearby roles may share one hiring loop
- `workplace-sensing`: read a team / manager / company as a work environment
- `informational-interview`: design a conversation to test hypotheses
- `post-interview-analysis`: turn interview experience into updated evidence and decisions
- `public-surface-positioning`: turn real work evidence into a clearer LinkedIn / GitHub / optional X surface

## Layout

- `SKILL.md`: repo entrypoint
- `DATA_CONTRACT.md`: product layer vs user workspace boundary
- `skills/career-engine/SKILL.md`: installable main skill
- `skills/career-engine/references/loop.md`: field loop and artifact model
- `skills/career-engine/references/evidence-rubric.md`: evidence strength and inference discipline
- `skills/career-engine/references/recruiter-scam-triage.md`: inbound recruiter scam triage checklist
- `skills/career-engine/references/infra-github-fieldwork.md`: public GitHub samples for understanding infrastructure work
- `skills/career-engine/references/browser-fieldwork.md`: harness-neutral browser task protocol
- `skills/career-engine/references/protocols/acp-usage.md`: ACP usage visibility contract
- `app/`: optional local dashboard over markdown files, ACP harnesses, ACP usage updates, and legacy `llm-trace.v1` imports
- `skills/application-routing/SKILL.md`
- `skills/workplace-sensing/SKILL.md`
- `skills/informational-interview/SKILL.md`
- `skills/post-interview-analysis/SKILL.md`
- `skills/public-surface-positioning/SKILL.md`
- `skills/public-surface-positioning/references/surface-loop.md`
- `templates/user/profile.md`
- `templates/user/public-surface.md`
- `templates/user/work-model.md`
- `templates/user/targets.md`
- `templates/user/target.md`
- `templates/user/target-dossier.md`
- `templates/user/signal-ledger.md`
- `templates/user/conversation-note.md`
- `templates/user/decision-log.md`
- `templates/user/weekly-synthesis.md`
- `examples/example-target-openai-platform.md`
- `.codex-plugin/plugin.json`: Codex repo plugin manifest
- `.claude-plugin/marketplace.json`: Claude Code marketplace manifest

## Install

### Hermes

Use the repo `skills/` directory as a local skill root.

### Codex

Open the repo as a repo plugin and install the plugin from `.codex-plugin/plugin.json`.

### Claude Code

Use `.claude-plugin/marketplace.json` as the marketplace manifest.

## Scope

This project is for:

- role sensing
- team and manager reading
- workplace ethnography
- informational interview loops
- post-interview interpretation
- learning what kinds of work make a life better or worse

It is not mainly:

- resume automation
- spray-and-pray application volume
- shallow keyword matching

## Workspace boundary

The repo can be used both as an installable skill source and as a personal fieldwork workspace. Keep those layers separate:

- product behavior lives in `skills/`, `templates/`, `examples/`, and manifests
- optional visibility/protocol glue lives in `app/`
- active personal notes and run output live in `profile.md`, `targets.md`, `targets/`, `notes/`, `logs/`, and optional user-created markdown files
- blank reusable artifacts live in `templates/user/`

See `DATA_CONTRACT.md` before changing files that may contain personal strategy or live process notes.
