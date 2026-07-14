# Fully remote market gap check

## metadata
- date: 2026-06-04
- scope: fully remote or remote-first software roles adjacent to AI infrastructure, agent systems, developer tooling, observability, GPU/cloud platforms, and applied AI product engineering
- resume material reviewed:
  - `/Users/tcztzy/GitHub/resume/resume.typ`
  - `/Users/tcztzy/GitHub/resume/resume-infra.typ`
  - `/Users/tcztzy/GitHub/resume/resume-amd-llm-inference.typ`
  - `/Users/tcztzy/GitHub/career-engine/profile.md`

## current read
Fully remote roles exist in the target area, but the market is not one market.

The practical split is:
- `Remote US`: often good compensation and strong AI/platform work, but frequently requires current or future U.S. work authorization.
- `Remote EMEA` / `Remote APAC`: real remote, but region-locked for employment, tax, timezone, or customer coverage.
- `Remote worldwide`: rarer, more likely at remote-native developer-tooling or early-stage companies; may be employment, contractor, or EOR.
- `Remote-friendly`: not fully remote. Some research labs now use this to mean office presence or travel is expected.

For this profile, "fully remote" should not be treated as a single positive filter. The first screen must separate location eligibility, employment model, sponsorship, and timezone expectations.

## source sample

### AI compute / GPU cloud
- [Runpod Senior Software Engineer, Cloud](https://job-boards.greenhouse.io/runpod/jobs/4142227008): remote USA; Go-heavy cloud infrastructure; VM management across worldwide data centers; distributed systems, containers, VM/hypervisor, Linux debugging.
- [Moonlite Senior Software Engineer, Compute Platform](https://job-boards.greenhouse.io/moonlite/jobs/4971679008): Chicago or remote; GPU cluster orchestration, bare-metal provisioning, Kubernetes/SLURM, scheduling, GPU isolation, observability, multi-tenancy.
- [Moonlite Senior Software Engineer, Platform Infrastructure](https://job-boards.greenhouse.io/moonlite/jobs/4971689008): Chicago or remote; bridge bare-metal servers, storage, network fabric, APIs, and automation into a programmable infrastructure platform.
- [Pragmatike AI Infrastructure Engineer, GPU](https://jobs.ashbyhq.com/pragmatike/ee36336a-f7ff-49ab-b79b-f4d29b819006): remote EMEA; production model serving, vLLM/TGI/Triton, blue-green/canary deployments, autoscaling, observability, model registries, CI/CD.

### Agent systems / developer tooling
- [Docker Staff Software Engineer, Agentic Platform](https://jobs.ashbyhq.com/docker/348e2a4c-f794-4106-8c36-bb313ff15819/): remote-first; staff-level backend/infrastructure role around agent execution runtime, orchestration primitives, and 24/7 cloud infrastructure; asks for service ownership, on-call, SLOs, incident response, distributed systems, and cloud expertise.
- [LiveKit Senior Software Engineer, Media Backend](https://jobs.ashbyhq.com/livekit/c4a4b4ac-ee45-4eda-800a-6dfb5a573e6e): remote U.S.; voice-agent infrastructure, production systems, media backend, observability and session/replay pipelines.
- [Nova Intelligence Software Engineer](https://jobs.ashbyhq.com/novaintelligence/128d1ed2-e9f4-47f0-9c0b-c547c00577cf): remote; enterprise AI agent platform, codebase indexing/versioning/authentication/execution/integration layers, agent reliability, eval frameworks, cloud/on-prem deployment.
- [Supabase AI Tooling Engineer](https://jobs.ashbyhq.com/supabase/14a99b8b-444b-4d28-b4fd-6fa8e71bcb4e): remote; AI tooling and developer-facing TypeScript/product integrations.

### Observability / SRE / open-source infrastructure
- [Qdrant Senior Software Engineer, Cloud Platform Infrastructure](https://jobs.ashbyhq.com/qdrant.tech/0cf313c6-1691-4729-bdd6-d00b5d3de6f2/): remote EMEA; Kubernetes in production, Go/Python, distributed systems, cloud-native architecture, CI/CD, IaC, on-call, incidents, Prometheus/Grafana/OpenTelemetry.
- [Supabase Infrastructure Engineer, Observability APAC](https://jobs.ashbyhq.com/supabase/894139b0-cc52-4fe4-b84f-ab6660b517d0): APAC remote; 5+ years SRE, Kubernetes, telemetry standards, OpenTelemetry, VictoriaMetrics, Grafana, Prometheus, PostgreSQL operations.
- [Grafana Labs Staff Software Engineer, Grafana Cloud k6](https://job-boards.greenhouse.io/grafanalabs/jobs/5996123004): Germany remote; Grafana describes itself as 100% remote with 1,600+ team members across 40+ countries, but the role still asks country/work eligibility and possible visa sponsorship questions.

### Applied AI full-stack / workflow automation
- [Circle Senior Full-Stack Software Engineer, Applied AI](https://job-boards.greenhouse.io/circle_unlisted/jobs/5112809008): fully remote international company; Rails/React applied AI, AI agents, RAG, AI evaluations, observability, LLM inference infrastructure, experimentation and A/B tests.
- [Unframe Full Stack Software Engineer](https://job-boards.greenhouse.io/unframe/jobs/4847758101): remote; enterprise LLM applications, customer-facing workflow delivery, JavaScript/Node/Vue/React/PostgreSQL, product ownership, asks about visa sponsorship.
- [Glacis Founding Software Engineer, Agentic AI](https://wellfound.com/jobs/4053494-founding-software-engineer-agentic-ai-remote): remote everywhere on Wellfound, visa sponsorship listed available; full-stack agentic AI for supply-chain operations, customer-facing delivery, Python/Django/JS/PostgreSQL.
- [GreenLight Full-Stack AI Engineer / Workflow Automation Lead](https://jobs.ashbyhq.com/greenlight-workforce-solutions/340a15c0-3a4a-4d1f-b793-b05ceb5f9eac): remote; practical AI workflow automation, OpenAI/Anthropic APIs, Python/Node, integrations, operations tooling.

### Not fully remote despite remote-looking language
- [Anthropic Research Engineer, Model Evaluations](https://job-boards.greenhouse.io/anthropic/jobs/5198255008): remote-friendly and travel-required, but the posting states a current expectation that staff be in office at least 25% of the time. Strong fit themes include eval infrastructure, flaky distributed pipelines, observability, and measurable artifacts; this should be treated as relocation/hybrid, not fully remote.

## resume fit

### strong current signals
- Agent/runtime fit is real: SwarmX, yallm, and JupyMCP map well to MCP, OpenAI-compatible APIs, workflow orchestration, streaming, tracing, and agent-tool integration.
- AI infrastructure adjacency is real: A800 cluster operation, SGLang/KTransformers, Linux/CUDA environments, cloud exposure, and GPU-backed workflows are relevant to GPU/cloud infra roles.
- Systems taste is visible: Rust, C/C++, compiler/runtime tooling, validation harnesses, structured tracing, and performance-aware scientific computing are stronger than a generic full-stack profile.
- Remote-native OSS/product-tooling companies may understand the public-project evidence better than corporate ATS screens.

### main gaps

#### 1. Work authorization / location eligibility is not surfaced
The profile says U.S. sponsorship or visa transfer support is a hard filter, but the resume header only says Nanjing, China. Many remote postings ask work-authorization questions before a human reads the rest.

Gap: the resume does not tell recruiters whether the target is:
- remote from China via contractor/EOR
- U.S. relocation with sponsorship
- U.S. remote after work authorization
- APAC-friendly remote employment

Action: add one controlled line in role-specific resumes, not a vague global-remote claim. Example:
`Based in China; open to U.S. relocation with visa sponsorship/transfer, and to APAC/global remote roles via compliant employment or contractor setup.`

#### 2. Production ownership is under-evidenced
Remote senior infra roles repeatedly ask for owning services in production: on-call, incidents, SLOs, postmortems, uptime, customer impact, and operational tradeoffs.

Your resume has production-adjacent evidence, especially Microsoft support and research infrastructure operation, but it does not yet say:
- what service you owned end to end
- what broke
- how failure was detected
- what reliability target mattered
- what operational process improved
- whether real users or customers depended on it

This is the largest gap for Docker/Qdrant/Supabase/Grafana/Runpod-style roles.

#### 3. Kubernetes / IaC / cloud control-plane depth is mostly listed, not proved
The skills section lists Kubernetes, Docker, AWS, Azure, GCP, CI/CD, and Ansible. The bullets do not yet show Terraform/OpenTofu/Pulumi/Helm, Kubernetes operators/controllers, production cluster lifecycle, cloud networking/storage/IAM, cost controls, or control-plane design.

This matters because the AI infra market is asking for programmable infrastructure, not just "used Kubernetes."

#### 4. Go appears as a skill without a matching proof project
Runpod, Qdrant, many cloud/platform teams, and Kubernetes-adjacent roles lean Go. The resume lists Go, but the selected projects are mainly Rust, Python, TypeScript, and C/C++.

This is acceptable for Rust/Python-friendly roles, but it weakens Go-heavy cloud infra screens. Either add a real Go artifact if one exists, or do not let Go be the first implied platform language.

#### 5. Impact metrics are thin
Remote-first companies lean on written evidence. Current bullets describe systems, but rarely include scale, adoption, latency, throughput, cost, reliability, usage, or before/after deltas.

Examples of missing evidence:
- number of users, runs, notebooks, models, repos, tests, or workloads
- throughput/latency/memory improvements
- GPU utilization or cost reduction
- CI time reduction or failure-rate reduction
- number of incidents debugged or classes of failures eliminated

Without these, the work reads interesting but not yet legible as production impact.

#### 6. Seniority story is ambiguous
The resume has early professional software experience, then a long PhD/research period. For remote senior/staff roles, this can be read in two incompatible ways:
- strong systems engineer doing serious infrastructure work
- academic candidate with side projects but limited current product ownership

The current Focus section helps, but the Experience bullets need to make the 2022-present period read as real infrastructure engineering, not only research support.

#### 7. Applied AI product roles need more customer/user-facing proof
Circle, Unframe, GreenLight, Glacis, and similar roles are not mainly "LLM infra" roles. They want someone who can ship user-facing workflows, talk to customers/operators, run experiments, and iterate with product pressure.

Your current resume has the technical substrate, but not enough:
- shipped product surface used by real users
- customer/internal stakeholder workflow
- A/B tests or product experiments
- UI/backend ownership in production
- business/process outcome

This does not block all applications, but it should change which resume variant you send.

#### 8. Evaluation/observability story is promising but not explicit enough
Agent/eval roles care about measurable artifacts, distributed eval pipelines, retries, traceability, failure classification, and researcher feedback loops. SwarmX/yallm/xcc have pieces of this, but the resume currently says "trace graphs", "audit trails", "SDK-validated compatibility", and "validation against clang" without packaging them as an eval/observability system.

Action: create one resume variant around "AI tooling reliability / eval infrastructure" with bullets that foreground traces, replay, compatibility tests, failure triage, and feedback loops.

## target ranking by fit

### better near-term fit
- Agent runtime / developer infrastructure roles where MCP/OpenAI-compatible APIs, tracing, tool integration, and AI coding workflows are central.
- Research infrastructure / eval tooling roles where academic research context is an advantage rather than a stigma.
- GPU/HPC reliability roles where self-hosted model serving, Linux/CUDA debugging, and validation harnesses are enough to get a conversation.
- Remote-native OSS/devtool companies that value public artifacts and written async work.

### stretch but plausible
- AI cloud compute platform roles requiring Kubernetes/SLURM/GPU scheduling/bare-metal orchestration, if the resume is rewritten around infrastructure operation and validation.
- Observability/SRE roles, if you can produce concrete production-like reliability stories and not just list tools.
- Applied AI full-stack roles, if you foreground SwarmX UI/backend and show user/workflow outcomes.

### weaker without new evidence
- Staff-level remote infra roles requiring 8+ years current production service ownership.
- Go/Kubernetes control-plane roles where Go and Kubernetes operator/controller work are hard screens.
- U.S.-only remote roles that explicitly require no future sponsorship.
- "Remote-friendly" research lab roles if the real goal is fully remote from China.

## practical next step
Do not make one universal remote resume. Make three variants:

1. `remote-agent-devtools`
   - lead: SwarmX, yallm, JupyMCP
   - keywords: agent runtime, MCP/ACP, OpenAI-compatible APIs, streaming, trace/replay, eval/debug tooling, TypeScript/Rust/Python

2. `remote-ai-infra-reliability`
   - lead: A800/HPC operation, SGLang/KTransformers, yallm, xcc validation
   - keywords: Linux/CUDA, GPU workloads, model serving, test harnesses, structured tracing, integration tests, incident/debug loops

3. `remote-platform-sre`
   - only use if evidence exists
   - lead: Kubernetes/cloud/IaC/observability/on-call style ownership
   - keywords: Kubernetes, Terraform/OpenTofu/Helm, Prometheus/Grafana/OpenTelemetry, SLOs, incident response, production service ownership

## recruiter-screen questions
- Is this role open to candidates currently based in China?
- Is the role employment, contractor, EOR, or country-specific payroll?
- Is U.S. visa sponsorship or transfer possible for this role if relocation is required?
- If the role says remote, which countries are eligible?
- What timezone overlap is required?
- Does the team expect on-call or incident response?
- Is this a product engineering role, platform/infrastructure role, research tooling role, or customer delivery role?
