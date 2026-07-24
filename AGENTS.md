# AGENTS

## Mission
- Build a markdown-first, not markdown-only, career fieldwork system.
- Optimize for understanding real workplaces, teams, incentives, and power relations.
- Treat job search as one possible output, not the center.

## Branch status
- `main` is the only active integration branch.
- Do not start new work from branches listed below; they are retained only as historical pointers after their commits were integrated into `main`.
- Inactive branches:
  - `codex/google-cloud-recruiter-call` and `origin/codex/google-cloud-recruiter-call` — integrated into `main` on 2026-07-24.

## Constraints
- Do not assume the user machine has a development environment.
- Prefer no code execution.
- Prefer markdown, csv, and plain text for durable artifacts.
- Keep app and protocol layers thin: read, summarize, display, and connect to external harnesses; do not turn them into the product core.
- If execution is truly needed, prefer `uv run` or `uvx`.
- Avoid introducing framework-heavy workflows unless the user explicitly asks.

## Product shape
- `SKILL.md` files are the main product.
- The repository should remain installable as a skill source for Hermes, Codex, and Claude Code.
- New capabilities should usually appear as markdown references, prompts, rubrics, or checklists before any script exists.
- Electron and ACP are allowed as a minimum harness layer for local visibility and backend-agent connection.
- ACP is the required live LLM call boundary for Codex, Claude Code, and future harnesses; career-engine should not reimplement those harnesses or call provider SDKs directly.
- Keep product-layer skills/templates separate from active user workspace notes; consult `DATA_CONTRACT.md` before editing files that may contain personal strategy.

## Writing style
- Concrete, field-oriented, anti-bullshit.
- Prefer observation prompts, interview prompts, and synthesis loops.
- Avoid managerial jargon and empty motivational language.
