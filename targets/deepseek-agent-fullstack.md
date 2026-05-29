# DeepSeek - Agent 全栈开发工程师

## basic
- name: DeepSeek / High-Flyer
- type: company - role-level (Agent 全栈开发工程师)
- source: official Moka social recruitment page
- source URL: https://app.mokahr.com/social-recruitment/high-flyer/140576#/job/2e48e1f1-9b7f-40ca-baa5-0d5c9ec90be0
- current status: applied 2026-05-17 / pursue
- location: 浙江·杭州市 / 北京市
- posting date: 2026-05-14
- application artifact: `/Users/tcztzy/GitHub/resume/resume-deepseek-agent-fullstack-cn.pdf`
- supersedes: previous DeepSeek Agent 数据策略 recommendation

## current hypothesis
- This is the strongest visible DeepSeek fit after reading the actual job descriptions, because it is an engineering/platform role around Agent tooling rather than a mostly data-strategy or annotation-ops role.
- The role appears to sit at the junction of Agent development tools, internal RL infrastructure, containerized Agent services, evaluation platforms, trajectory/debug visualization, and internal Agent integration frameworks.
- The user's strongest proof is not generic LLM enthusiasm. It is concrete Agent/runtime/tooling work: SwarmX, yallm, xcc, MCP/ACP integration, API compatibility work, trace/debug harnesses, and heavy AI coding practice.

## what I want to know
- How much daily work is product/platform building versus container operations, dependency management, and environment stabilization.
- What the internal RL infrastructure expects from external Agent tools: trajectory format, tool-call schema, sandboxing, retry model, eval loop, and failure reporting.
- Whether the eval platform is still primitive or already has mature trace replay/debug views.
- How deep the JavaScript/TypeScript bar is: full frontend ownership, trace visualization, internal dashboard work, or mostly integration UI.
- Whether the team values desktop GUI / ACP / MCP experience directly, or treats it as adjacent evidence.
- How strict the location requirement is for 杭州 / 北京.

## signals
- evidence:
  - JD responsibilities include integrating leading Agent development tools into internal RL infrastructure.
  - JD responsibilities include maintaining Agent container services, framework version sync, dependency management, and environment stability.
  - JD responsibilities include building an Agent eval platform and visual tools for trajectory viewing, debugging, and analysis.
  - JD responsibilities include maintaining an internal Agent integration framework that connects RL training frameworks and external Agent scaffolds such as LangChain and OpenAI Agents SDK.
  - JD requirements include JavaScript/TypeScript frontend development, Python/Rust, Docker/Kubernetes, AI coding tools such as Claude Code/Cursor/Copilot, Git workflow, CI/CD, and code review.
  - JD plus points include Agent eval platforms, trajectory replay or visualization tools, Context Window / Token concepts, MCP / Tool Use / Function Calling, deep AI coding tool usage, and CTF experience.
  - Application submitted on 2026-05-17 with `/Users/tcztzy/GitHub/resume/resume-deepseek-agent-fullstack-cn.pdf`.
  - SwarmX is being repositioned around a React + shadcn/ui + Electron desktop GUI, ACP backend connection to Claude Code, Codex, Hermes, and deepseek-TUI, plus MCP servers, browser automation, OpenAI-compatible streaming endpoints, and trace/debug workflows.
  - yallm can translate OpenCode Go chat completion into Anthropic Messages so Claude Code can use DeepSeek V4 Pro.
  - xcc has implemented macOS aarch64/arm64 native compilation on the user's machine; the stronger story is CPython compilation and self-bootstrap, not test coverage or token volume.
- interpretation:
  - SwarmX is the lead project because it maps directly to Agent runtime integration, desktop/debug UI, ACP/MCP, traceability, backend adapters, and tool-use workflows.
  - yallm is a strong supporting project because the role needs protocol/schema integration across Agent tools and model providers.
  - xcc is a supporting proof of engineering discipline and deep AI coding usage. The useful story is bootstrap verification and real compiler work, not token volume by itself.
  - TypeScript/JavaScript should stay visible because the JD explicitly asks for independent frontend development.
  - Docker/Kubernetes, dependency management, environment stability, CI/CD, and code review should stay visible because this role has real platform/ops surface.
- uncertainty:
  - The team may screen hard for frontend depth or production dashboard experience.
  - The role may be more maintenance/ops-heavy than the title suggests.
  - CTF is a plus point but not a core fit signal here; do not overclaim it.
  - The internal RL infrastructure may require prior experience with their specific training stack.

## fit read
- stronger fit if the team needs:
  - Agent tool integration and protocol adapters
  - MCP / Tool Use / Function Calling literacy
  - trajectory viewing, trace replay, and debugging UI
  - JS/TS frontend plus Python/Rust backend work
  - containerized service deployment and dependency stability
  - AI coding tool power users who understand token/context/tool-call failure modes
- weaker fit if the team needs:
  - pure frontend product engineers with little interest in agent/runtime internals
  - pure SRE/container operations with little Agent platform design
  - pure RL researchers or model-training engineers
  - candidates with CTF as a central credential

## resume positioning
- Use: `/Users/tcztzy/GitHub/resume/resume-deepseek-agent-fullstack-cn.pdf`.
- Lead with: Agent Runtime / ACP / MCP / eval-debug tooling / fullstack platform.
- Highlight:
  - SwarmX: React + shadcn/ui + Electron desktop GUI, ACP backend connection, MCP servers, browser automation, trace/debug workflows.
  - yallm: OpenCode Go chat completion to Anthropic Messages bridge, DeepSeek V4 Pro use through Claude Code, LLM API compatibility.
  - xcc: macOS aarch64 native compilation implemented, CPython compilation and self-bootstrap story, deterministic compiler/debug discipline.
  - TypeScript/JavaScript, Python/Rust, Docker/Kubernetes, dependency/version management, CI/CD, and code review.
- De-emphasize:
  - Agent 数据策略 as the main identity.
  - JupyMCP unless specifically asked; it is weaker for this JD than SwarmX/yallm/xcc.
  - generic GPU operations or pure research identity.

## interview angles to test
- Ask what the Agent eval platform currently lacks: trace replay, failure clustering, tool-call inspection, environment reproduction, scoring, or RL feedback wiring.
- Ask how external Agent scaffolds are represented internally: messages, tool calls, trajectories, file-system diffs, sandbox logs, or reward-model inputs.
- Ask what breaks most often in Agent container services: dependency drift, Python/Rust toolchain versions, browser/sandbox issues, model API behavior, or Kubernetes operations.
- Ask how frontend work is scoped: dashboard CRUD, trace graph visualization, replay timeline, log inspection, or interactive debugging.
- Ask what "integration with RL infrastructure" means in practice and who owns the boundary with algorithm teams.
- Ask how they evaluate AI coding tools internally and whether real user traces or synthetic tasks dominate.

## application log
- 2026-05-17: applied through Moka to `Agent 全栈开发工程师`.
- Submitted resume: `/Users/tcztzy/GitHub/resume/resume-deepseek-agent-fullstack-cn.pdf`.
- Reason for final target choice: after checking all visible DeepSeek roles and actual descriptions, this role matched the user's Agent runtime, ACP/MCP, trace/debug UI, JS/TS, Python/Rust, Docker/Kubernetes, and AI coding tool experience better than `Agent 数据策略工程师`.

## decision
- current recommendation: pursue as the main DeepSeek route.
- reason: this is the cleanest intersection between the user's current public work and the JD's actual responsibilities.
- what would change my mind:
  - if the role is mostly container maintenance with little Agent platform ownership
  - if frontend/dashboard production experience is the dominant screen
  - if the team requires prior internal RL infrastructure experience rather than adjacent Agent tooling competence
  - if 杭州/北京 location constraints are hard blockers
- next step:
  - track response.
  - prepare concise stories for SwarmX, yallm, xcc, Docker/Kubernetes/environment stability, and AI coding tool failure modes.

## sources
- https://app.mokahr.com/social-recruitment/high-flyer/140576#/job/2e48e1f1-9b7f-40ca-baa5-0d5c9ec90be0
