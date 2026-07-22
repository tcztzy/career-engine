# Automattic — Experienced Software Engineer application

- Official role: https://automattic.com/work-with-us/job/experienced-software-engineer/
- Route: https://job-boards.greenhouse.io/automatticcareers/jobs/5862239
- Prepared: 2026-07-20
- Resume: `/Users/tcztzy/GitHub/resume/resume-automattic-experienced-software-engineer.pdf`
- Current state: application materials prepared; no form submission and no receipt

## One-company routing decision

Compared all 22 current Automattic openings. Experienced Software Engineer is
the single best route because it accepts engineers worldwide and matches the
candidate's open-source product work, backend/full-stack experience, AI-assisted
developer tools, distributed systems, and evidence-driven debugging. Senior
Systems Engineer is a weaker route because it asks for deep operational ownership
of very large Nginx, MySQL, PHP, and public-hosting estates. The earlier Applied
AI Engineer posting is closed and must not be used.

## Form answers

### What motivates you about this role, and why now?

I want to build software that gives people durable control over what they create
on the open web. Automattic is unusual in combining that mission with open-source
development, a genuinely distributed company, frequent production delivery, and
direct contact with users through support. That environment fits how I work: I
write things down, make failures reproducible, ship small inspectable changes,
and improve the system rather than stopping at the assigned ticket.

The timing is right because my recent work has brought together the threads of
my career: backend and full-stack product engineering, cloud and production
diagnosis, open-source developer tools, and practical AI-assisted workflows. I
now want to apply those skills in a high-traffic customer-facing product, learn
the WordPress and PHP ecosystem deeply, and be accountable for what reaches
users. Automattic's emphasis on communication, learning, support, and impact over
status is a strong match for that next step.

### Tell us about a project you are proud of. What was your role, and what decisions, tradeoffs, or challenges mattered?

I am proudest of SwarmX, an open-source workflow-oriented multi-agent runtime and
desktop product that I built. It connects explicit multi-step workflows to MCP
tools, browser and Jupyter actions, OpenAI-compatible streaming endpoints, and
ACP backends such as Codex and Claude Code. I designed and implemented the
runtime, integrations, trace model, React/Electron surface, and validation work.

The central design decision was to separate reusable workflow definitions from
the trace graph produced by each run. Combining them would have made the first
implementation simpler, but it would also have made retries, debugging, import
and export, and comparison across runs ambiguous. The separation creates more
state to manage, yet gives every tool call, handoff, message, and failure an
inspectable history. I also kept deterministic protocol conversion, validation,
and permissions outside the model rather than asking an agent to improvise them.

The hardest challenge was not producing an impressive demo; it was preserving
meaning across streaming providers, tools, desktop state, and multiple agent
harnesses. I handled that with explicit boundaries, integration tests,
error-preserving tool results, structured traces, and replayable state. The
project taught me that flexibility is only useful when a user can understand
what happened and recover when it fails.

### How has AI changed how you work? Give a concrete example of your workflow and where you do or do not use it.

AI has made repository exploration, hypothesis generation, test scaffolding,
repetitive cross-file changes, and documentation much faster for me. A concrete
workflow is: let a coding agent map the relevant code and propose hypotheses;
make it identify the exact files, interfaces, and tests that support each claim;
run the smallest deterministic reproduction; implement the change; then verify
it with the project's real compiler, protocol SDK, fixture, or integration test.
I use MCP and Jupyter tools to expose executable steps and keep the resulting
tool calls and evidence inspectable.

I do not use a model's plausible output as proof. In yallm, provider-schema
conversion lives in explicit Rust adapters and is tested against real SDK
behavior. In xcc, compiler behavior is checked with fixtures and clang. In
Elwood, incomplete evidence stays unknown instead of becoming a false pass. I
also keep human judgment for product tradeoffs, security-sensitive changes, and
deciding whether a metric represents user value. AI is a powerful collaborator;
the verification boundary remains deterministic and accountable.

### Share an idea, book, blog post, or talk that changed how you approach your craft.

The idea that changed my work most is simple: incomplete evidence should remain
unknown instead of being converted into a convenient pass or fail. I arrived at
it while building Elwood, a tool for auditing opaque software behavior across
source, transformation, and runtime layers. If a collector was incomplete or a
mapping was ambiguous, an early version could still produce a clean-looking
conclusion. That was worse than an explicit gap because it hid uncertainty.

I now design validation so every conclusion points back to the exact artifact,
transformation, and observation that supports it. Missing coverage fails closed,
and uncertainty is visible. This has influenced how I test protocol adapters,
compiler behavior, agent traces, research pipelines, and even how I communicate
technical decisions: say what is known, show the evidence, and make the unknowns
actionable.

### What is an unpopular or controversial opinion you hold about software engineering, and why?

Most abstractions should begin as duplicated concrete code and earn
generalization only after two or three real use cases. Duplication is visible and
usually local; a premature abstraction hides differences, spreads assumptions,
and makes later changes expensive. I would rather tolerate a small amount of
repetition while the problem is still being learned, then extract the stable
shape with tests around the variations.

This is not an argument against reuse. In SwarmX and yallm, shared workflow and
protocol layers became valuable only after multiple backends exposed which
semantics were genuinely common. The opinion keeps abstractions tied to observed
needs rather than elegance alone, and makes it easier to delete or revise an
idea before it becomes infrastructure.

### Anything else you would like us to know?

I am a Chinese citizen based in Nanjing and can work remotely from China without
an employment visa. I work asynchronously in English, am available for the
role's expected three to four weeks of travel per year, and am comfortable
learning PHP and WordPress deeply. My recent public work is in Python,
TypeScript/React, Rust, and C rather than PHP, so I would expect to demonstrate
transferable engineering judgment while ramping quickly on the ecosystem.

### Challenge response

`2026-07-20-13ED4E7EOM`

Obtained from `https://public-api.wordpress.com/wpcom/v2/work-with-us` using the
posting's required `X-future: automattician` request header on 2026-07-20.

### Links

- GitHub: https://github.com/tcztzy
- LinkedIn: https://www.linkedin.com/in/ziya-tang-5883b8107/
- SwarmX: https://github.com/tcztzy/swarmx
- yallm: https://github.com/tcztzy/yallm
- yallm on crates.io: https://crates.io/crates/yallm
- JupyMCP: https://github.com/tcztzy/jupymcp
- Elwood: https://github.com/tcztzy/elwood
- xcc: https://github.com/tcztzy/xcc

### How did you hear about Automattic?

Other — independent research into fully remote engineering teams, followed by
verification on Automattic's official careers site.

### Region

Asia.

### Compensation review and expectation

Yes, I reviewed the published compensation information.

USD 110,000 base, paid in the applicable local currency, with flexibility to
discuss the appropriate level and total package within Automattic's published
global range.

### Voluntary demographic questions

Prefer not to disclose / decline to self-identify where those choices are
available.
