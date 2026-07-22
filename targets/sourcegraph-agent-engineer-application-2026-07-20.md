# Sourcegraph — Agent Engineer [IC4] application

- Official role: https://job-boards.greenhouse.io/sourcegraph91/jobs/6103567004
- Route: Greenhouse
- Prepared: 2026-07-20
- Resume: `/Users/tcztzy/GitHub/resume/resume-sourcegraph-agent-engineer.pdf`
- Current state: submitted and verified
- Submitted: 2026-07-20
- Greenhouse confirmation: `Thank you for applying`; application received
- Gmail receipt: `Thank you for applying to Sourcegraph!`, message ID
  `19f7e40d975cada0`, received 2026-07-20 14:40 Asia/Shanghai
- Ledger event: `application-38fe58e76a25c085`
- Company cooldown: through 2027-01-19; eligible again 2027-01-20

## One-company routing decision

Compared all six current Sourcegraph engineering openings. Agent Engineer is the
single best route because it directly matches SwarmX, yallm, JupyMCP, evaluation
harnesses, runtime tracing, and deterministic validation. Compiler Engineer
requires established multi-organization open-source governance; Platform
requires professional Kubernetes depth and prefers UTC-8 to UTC+2.

## Form answers

### How did you hear about this position?

Real Work From Anywhere; I then verified the opening on Sourcegraph's official careers page.

### What experience aligns with the role?

My work sits at the intersection of agent engineering, evaluation, developer tooling, and production software. I built SwarmX, a multi-step agent runtime with MCP/ACP integrations, browser and Jupyter tools, OpenAI-compatible streaming, explicit workflow definitions, and inspectable per-run traces. I built yallm in Rust to translate OpenAI, Anthropic, and Ollama protocols through explicit adapters, with streaming, mocks, compatibility tests, and structured traces. JupyMCP turns notebook execution into machine-operable tools, while Elwood and xcc add fail-closed evidence gates and deterministic compiler validation. In my PhD/HPC work I also built an Evo2/BioNeMo evaluation and fine-tuning harness with smoke/full gates, distributed execution, GPU monitoring, structured logs, failed-run isolation, and comparable aggregation. Earlier roles at iFlytek, Microsoft, and Zettage gave me experience across backend services, APIs, data platforms, cloud incident diagnosis, containers, and customer-facing technical communication.

### Coding-agent experience and opinions

I use coding agents daily and also build the runtimes and guardrails around them. They shine at repository exploration, generating and testing hypotheses, repetitive transformations, test scaffolding, and cross-file changes when the feedback loop is fast and observable. I do not treat plausible output as evidence. In SwarmX I separate reusable workflow definitions from per-run trace graphs so tool calls, state changes, and failures can be inspected and replayed. In yallm, schema conversion stays in deterministic adapters with SDK-validated endpoints rather than being delegated to a model. In xcc, compiler behavior is checked against fixtures and clang; in Elwood, incomplete evidence remains unknown rather than becoming a false pass. I insist on deterministic code for protocol boundaries, parsing, validation, permissions, and regression gates. I insist on human judgment for ambiguous product tradeoffs, security-sensitive changes, and deciding whether an evaluation actually represents user value.

### Multi-step agentic system with production controls

Yes.

SwarmX is a shipped open-source, production-oriented multi-agent runtime. It supports explicit workflow state, MCP tool execution, browser/Jupyter actions, OpenAI-compatible streaming endpoints, and ACP connections to Codex, Claude Code, OpenCode, and Hermes. Reliability comes from explicit state transitions, integration tests, error-preserving tool boundaries, and keeping deterministic steps outside the model. Observability comes from per-run trace graphs, transcripts, tool-call inspection, structured JSON export, and replayable state. Streaming and interchangeable backends make latency visible and allow model/provider selection; bounded workflows and retained traces make expensive or looping behavior diagnosable. I have not yet operated it at Sourcegraph-scale commercial traffic, so I would bring the controls and engineering judgment while expecting to deepen my experience with high-volume cost and latency optimization.

### Production software across a modern stack

Yes.

At iFlytek I built Django/Vue features for a Hadoop-backed enterprise data platform and worked across backend services, multi-tenant workflows, Ansible deployments, and failure reproduction. At Microsoft I diagnosed Azure and Office 365 production incidents from reproduction through escalation and fix verification. At Zettage I built full-stack SaaS/PaaS features for scientific-computing workflows, including backend services, storage/search paths, and containerized execution. My current projects span Python, Rust, TypeScript/React, APIs, streaming protocols, Docker, Linux, cloud platforms, and integration testing.

### Built, evaluated, and operated ML in production

No — not yet in a customer-facing commercial production environment. I have built and operated ML-powered systems in research and self-hosted environments: an Evo2/BioNeMo evaluation and fine-tuning harness on H800, SGLang and KTransformers inference services, GPU/resource monitoring, structured run logs, smoke/full gates, and failed-run isolation. I am answering “No” to keep the distinction honest.

### Why Sourcegraph and this role?

I want my next role to focus on the hard boundary between probabilistic agents and deterministic code understanding. Sourcegraph already owns the code-search, code-intelligence, MCP, and enterprise-scale context surfaces that coding agents need; the role's emphasis on measurable quality, retrieval, observability, cost, and latency matches how I build. I am especially drawn to the team's pragmatic view of evaluations: use rigorous evidence where it changes decisions, lightweight smoke tests where they are sufficient, and avoid ritual metrics. The chance to make Deep Search and related agentic surfaces more reliable and verifiable is a direct continuation of my work on traceable agent runtimes, protocol adapters, executable tools, and fail-closed validation.

### Compensation

USD 88,000+ base, aligned with Sourcegraph's IC4 Zone 4 band, plus the standard equity and benefits package; open to discussing the appropriate location-adjusted total compensation.

### Work location

Nanjing, China, 210095.

### Visa sponsorship in current location

No. I am a Chinese citizen working from China and do not need an employment visa for my current location.

### Voluntary demographic questions

Prefer not to disclose / decline to self-identify where the form offers those options.
