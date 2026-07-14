---
schema: target.v1
id: deepseek-agent-fullstack
title: DeepSeek - Agent Fullstack
kind: role
company: DeepSeek / High-Flyer
team: Agent platform / RL infrastructure
role: Agent 全栈开发工程师
source: official_job_board
stage: screening
outcome: no_response
decision: closed
reason_code: screening_stalled
status_updated: 2026-06-19
last_event_date: 2026-06-19
last_event: closed
last_event_note: Moka still shows initial screening; mark inactive as stalled/no-response, not confirmed rejection.
fit_level: strong
priority: none
work_surfaces: [agent_runtime, eval_platform, trace_debug_ui, container_services]
risk_flags: [frontend_depth, location_constraint, ops_heavy_role, resume_signal_gap, scorecard_mismatch]
next_action: preserve_learning
privacy: public_safe
---

# DeepSeek - Agent 全栈开发工程师

## basic
- name: DeepSeek / High-Flyer
- type: company - role-level (Agent 全栈开发工程师)
- source: official Moka social recruitment page
- source URL: https://app.mokahr.com/social-recruitment/high-flyer/140576#/job/2e48e1f1-9b7f-40ca-baa5-0d5c9ec90be0
- current status: inactive 2026-06-19 / initial screening stalled; treated as no-response, not confirmed rejection
- location: 浙江·杭州市 / 北京市
- posting date: 2026-05-14
- application artifact: `/Users/tcztzy/GitHub/resume/resume-deepseek-agent-fullstack-cn.pdf`
- supersedes: previous DeepSeek Agent 数据策略 recommendation

## current hypothesis
- This was the strongest visible DeepSeek fit after reading the actual job descriptions, because it is an engineering/platform role around Agent tooling rather than a mostly data-strategy or annotation-ops role.
- The role appears to sit at the junction of Agent development tools, internal RL infrastructure, containerized Agent services, evaluation platforms, trajectory/debug visualization, and internal Agent integration frameworks.
- The user's strongest proof is not generic LLM enthusiasm. It is concrete Agent/runtime/tooling work: SwarmX, yallm, xcc, MCP/ACP integration, API compatibility work, trace/debug harnesses, and heavy AI coding practice.
- The process signal now says this application did not produce visible first-screen progress. Treat the target as a useful calibration sample, not an active route.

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
- 2026-06-19: Moka still shows the application in `初筛中` after a long stall. Record as stalled/no-response unless a later direct contact contradicts it.

## stalled screening read - 2026-06-19
- direct process signal:
  - The application did not progress beyond Moka `初筛中` after more than a month.
  - There is no interview, recruiter contact, referral clarification, or hiring-team evaluation signal in this record.
  - Best current label: stalled/no-response before useful human signal. Close it operationally, but do not call it a confirmed rejection.
- likely reasons:
  - **Resume signal gap**: the role asks for a very specific Agent platform bundle: JS/TS frontend independence, Python/Rust, Docker/Kubernetes, Agent eval platform, trajectory visualization, external Agent framework integration, and container service stability. The resume may have contained the raw materials, but probably did not package them as one obvious "I can own this team's daily work" story in the first screen.
  - **Frontend credibility risk**: the JD explicitly asks for JavaScript/TypeScript frontend development. If the resume led with Agent/runtime/protocol work and treated frontend as supporting evidence, screening may have read the candidate as backend/research-infra adjacent rather than a fullstack engineer who can independently build trace/debug/eval UI.
  - **Production ownership risk**: DeepSeek likely has a high bar for people who can stabilize internal infrastructure quickly. SwarmX/yallm/xcc are strong artifacts, but a resume screen may discount them if it cannot see production users, on-call/service ownership, deployment responsibility, or measurable operational impact.
  - **Location and availability risk**: the role is Hangzhou/Beijing. If the resume or application did not make relocation/on-site availability easy to parse, this can silently fail before the technical fit is evaluated.
  - **Brand/school/company screen risk**: DeepSeek/High-Flyer can afford to be selective. A cold Moka application may be filtered by prior company signal, school/lab match, direct Agent/RL infrastructure experience, or internal referral strength before project nuance is read.
  - **Vocabulary mismatch**: ACP/MCP/OpenAI-compatible adapters, trace/debug harnesses, and AI coding workflows are close to the role, but the resume may not have used the same labels the screener expected: Agent eval platform, trajectory replay, tool-call inspection, sandbox/container stability, framework version sync, RL infrastructure integration.
- not enough evidence to claim:
  - DeepSeek formally rejected the application.
  - The user is technically unfit for the role.
  - The hiring team reviewed the projects deeply.
  - The rejection was caused by one specific missing skill.
  - The role is bad or not worth tracking at company level.
- lesson:
  - For future DeepSeek-like Agent platform roles, the first page must make the target job legible in the target's language: `Agent eval platform`, `trajectory replay/debug UI`, `tool-call/function-calling traces`, `containerized Agent runtime`, `framework adapter`, `dependency/version stability`, `Docker/Kubernetes`, and `JS/TS frontend ownership`.
  - Lead with one role-shaped paragraph rather than three separate project stories. The screen should understand within 20 seconds that SwarmX + yallm + xcc map to one platform capability.
  - If applying cold, add a referral or direct hiring-team path. This target probably needed a human who could translate the artifact strength before the screening process went stale.

## decision
- current recommendation: inactive/closed for tracking - stalled initial screening / no-response on 2026-06-19.
- reason: the process stayed in `初筛中` for too long and produced no interview or recruiter signal. The role remains a strong conceptual fit, but the submitted resume did not produce visible first-screen progress.
- what would change my mind:
  - if a recruiter or hiring-team contact later reopens the application
  - if an internal referral can put the same material in front of the Agent platform team
  - if a revised resume directly targets Agent eval/debug UI plus containerized Agent runtime ownership
- next step:
  - preserve this as a resume-screen calibration artifact.
  - reuse the fit analysis when rewriting the Agent-platform resume, but do not treat this Moka application as active.

## sources
- https://app.mokahr.com/social-recruitment/high-flyer/140576#/job/2e48e1f1-9b7f-40ca-baa5-0d5c9ec90be0
