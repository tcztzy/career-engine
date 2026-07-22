# career-engine

Repo entrypoint.

Main artifact: `skills/career-engine/SKILL.md`

Rules:
- default to markdown artifacts
- markdown-first does not mean markdown-only; optional UI/protocol glue may exist when it stays thin
- do not assume Node/Python/TeX/etc. already exist
- do not execute code unless necessary
- describe browser work as markdown fieldwork requests; let the harness choose browser automation
- use ACP as the live LLM call boundary to Codex, Claude Code, and future backend harnesses rather than reimplementing them or calling provider SDKs directly
- when execution is necessary, prefer `uv run` or `uvx`
- optimize for understanding real work and social reality, not application throughput
- keep product-layer skills/templates separate from user workspace notes; see `DATA_CONTRACT.md`
