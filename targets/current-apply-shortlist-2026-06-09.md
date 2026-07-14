# Current application shortlist

## metadata
- date checked: 2026-06-09
- goal: roles that can be applied to with the current resume before building new Web3 artifacts
- current resume basis:
  - `/Users/tcztzy/GitHub/resume/resume-infra.typ`
  - `/Users/tcztzy/GitHub/resume/resume.typ`
- filter:
  - AI infrastructure, agent runtime/tooling, developer infrastructure, backend/data systems
  - Web3 only where off-chain backend, data platform, wallet infra, SDK, or AI/Web3 interface is plausible
  - avoid senior Solidity, DeFi protocol, smart-contract audit, ZK, and pure token/project roles for now

## immediate priority

| priority | company | role | location / immigration read | fit now | use resume angle |
| --- | --- | --- | --- | --- | --- |
| 1 | Anthropic | Research Engineer, AI Observability | San Francisco; posting asks sponsorship and says visa sponsorship is available in related Anthropic postings | strong | AI observability, agentic investigation, evaluation tools, large unstructured data, research workflows |
| 2 | Anthropic | Research Engineer, Model Evaluations | remote-friendly / travel-required; posting says visas are sponsored | strong | eval infrastructure, flaky distributed pipelines, retries, observability, validation harnesses |
| 3 | Docker | Software Engineer III, AI Developer Tools | remote; likely US-oriented; Docker says visa sponsorship case-by-case in similar AI/platform posting | strong but verify location | MCP, agent tooling, developer tools, CI/CD, Docker/Kubernetes |
| 4 | Docker | Senior Software Engineer, AI Developer Tools | remote; likely US-oriented; verify sponsorship/location | strong but seniority/production bar higher | MCP, agent orchestration, OpenAI/Anthropic APIs, developer productivity tools |
| 5 | Zerion | Senior Backend Engineer | remote; fully remote team worldwide; relocation support mentioned | medium-high | backend systems, Web3 platform components, observability, Python/Kubernetes/AWS |
| 6 | Phantom | Backend Engineer, Data Platform | remote; location details need recruiter check | medium-high stretch | data platform, streaming blockchain data, observability, token/price/spam data |
| 7 | SwapRail | Backend Engineer | remote; part-time preferred, full-time available | medium-high but smaller/unknown company | backend APIs, routing/data pipelines, simulation/validation, on-chain/off-chain data |
| 8 | Binance | Java Backend Engineer, Web3 Data | Asia / remote; region likely closer than US-only roles | medium stretch | data-intensive systems, blockchain data parsing, observability; Java gap is real |
| 9 | Binance | Senior Backend Engineer, Golang, AI Chat | Asia / remote; region likely closer than US-only roles | medium | AI/LLM backend, distributed services; Go proof gap is real |
| 10 | Keycard Labs | Software Engineer, SDK | US/Canada remote; hiring focused Americas | very strong technical fit, location blocker | MCP/A2A SDKs, agent identity, telemetry, governance, Go/Python/TS/Rust |

## apply-now notes

### 1. Anthropic - Research Engineer, AI Observability
- source: https://job-boards.greenhouse.io/anthropic/jobs/5125083008
- why it fits:
  - JD asks for systems that let AI analyze large unstructured datasets and produce structured insights.
  - It values LLM application development, evaluation, UX/reliability/docs, and tools used by researchers/investigators.
  - This maps to SwarmX, JupyMCP, AI research workflows, yallm structured tracing, and validation harnesses.
- gap:
  - need stronger production/impact story.
  - likely intense frontier-lab bar.
- use:
  - `resume-infra.typ`, but lead with AI observability / eval / research tooling rather than Web3.

### 2. Anthropic - Research Engineer, Model Evaluations
- source: https://job-boards.greenhouse.io/anthropic/jobs/5198255008
- why it fits:
  - JD explicitly mentions taking a flaky distributed eval pipeline and making it boring through retries, observability, and faster researcher feedback.
  - It also says visa sponsorship is available.
  - This is almost exactly the strongest honest bridge from current profile: eval infrastructure + reliability + research systems.
- gap:
  - remote-friendly means travel/office expectation, not fully remote from China.
  - likely wants stronger direct LLM eval experience than current resume shows.
- use:
  - `resume-infra.typ`, with xcc/yallm/SwarmX framed as eval/debug/trace systems.

### 3. Docker - Software Engineer III, AI Developer Tools
- source: https://jobs.ashbyhq.com/docker/1b89824c-f788-446e-8de2-0c6c6c3d3a68
- why it fits:
  - JD asks for AI developer tools, LLM APIs, prompt/agent work, MCP, developer productivity, Docker/Kubernetes, CI/CD, and platform infrastructure.
  - Current resume already has SwarmX, yallm, JupyMCP, MCP, OpenAI-compatible APIs, Docker/Kubernetes, and CI/CD/testing.
- gap:
  - production service ownership and Go are weaker.
  - likely US-oriented despite remote label.
- use:
  - `resume-infra.typ`; lead with SwarmX + yallm + JupyMCP.

### 4. Docker - Senior Software Engineer, AI Developer Tools
- source: https://jobs.ashbyhq.com/docker/b059e0ac-c4b2-48a9-88b8-2877bc1228a5
- why it fits:
  - Same core match as Software Engineer III, but higher seniority.
  - Stronger emphasis on architecture, mentoring, production-grade backend systems, LLM integrations, distributed systems, and remote async communication.
- gap:
  - seniority/production/on-call bar is higher.
  - verify visa/location before deep process.
- use:
  - apply only if comfortable positioning the 2022-present PhD infrastructure work as serious engineering ownership.

### 5. Zerion - Senior Backend Engineer
- source: https://jobs.lever.co/zerion/5d6221ab-30f7-4820-b2bf-5ea1c4bf10d0
- why it fits:
  - Remote role on platform backend.
  - JD asks for distributed backend systems, Web3 infrastructure, protocol integrations, reliable smart-contract interactions, observability, Docker/Kubernetes, AWS, Python as plus.
  - Web3 experience is a plus, not written as the main hard gate.
  - Posting says the team is fully remote worldwide and mentions relocation support.
- gap:
  - no visible Web3 integration artifact yet.
  - will need a concise explanation for why Web3 now.
- use:
  - current resume plus a short cover note: systems/backend/devtools engineer moving toward Web3 infra and on-chain data.

### 6. Phantom - Backend Engineer, Data Platform
- source: https://jobs.ashbyhq.com/phantom/b7d0a7f7-c1d0-43c3-936f-c97ff46ee72e
- why it fits:
  - Blockchain Data team, streaming data platform, ingestion/transformation/delivery for token, price, and spam data.
  - Web3 knowledge is strongly preferred, not necessarily the whole role.
  - Maps to data platform, validation, observability, and research/data workflow background.
- gap:
  - no event indexer / blockchain data parser proof yet.
  - likely expects more production data engineering than current resume shows.
- use:
  - stretch application; emphasize data correctness, structured traces, reproducible workflows, and distributed/platform work.

### 7. SwapRail - Backend Engineer
- source: https://jobs.ashbyhq.com/swaprail/3b42b9ac-57d4-4701-bb92-92a08c28e8ef
- why it fits:
  - Remote backend role around APIs, routing engines, execution services, data pipelines, on-chain/off-chain data, simulation/validation, monitoring/logging/observability.
  - Tech list allows Node.js / TypeScript / Go / Rust.
  - This is closer to current resume than pure Solidity protocol work.
- gap:
  - DeFi routing/slippage/MEV knowledge is currently weak.
  - company size/quality needs fieldwork.
- use:
  - good low-friction web3 transition application.

### 8. Binance - Java Backend Engineer, Web3 Data
- source: https://jobs.lever.co/binance/eff5ac88-27b8-44bc-bf43-90ad1d19b888
- why it fits:
  - Asia remote.
  - On-chain data parsing, aggregation, real-time/batch pipelines, Kafka/Redis/RDS/data lake, observability.
  - Good match to the "on-chain data systems" transition thesis.
- gap:
  - hard requirement says 8+ years Java/Spring backend; current resume does not show Java.
  - web3 data fundamentals are still missing.
- use:
  - lower-probability but worth trying if Binance region/location is attractive.

### 9. Binance - Senior Backend Engineer, Golang, AI Chat
- source: https://jobs.lever.co/binance/7a7d4a7a-9c4a-4bd6-be32-86a8acfbafb0
- why it fits:
  - Asia remote.
  - AI Chat backend is closer to current AI/agent/tooling background than Binance's pure trading roles.
  - Web3 company context without requiring immediate Solidity.
- gap:
  - likely wants real Go backend proof.
  - exchange workplace may be high-pressure and compliance/process-heavy.
- use:
  - apply if willing to treat Binance as an Asia-remote AI/backend bridge into Web3.

### 10. Keycard Labs - Software Engineer, SDK
- source: https://jobs.ashbyhq.com/keycard-labs/cf6f7c72-3cad-4dd6-814d-dec537404518
- why it fits:
  - Agent SDK, MCP/A2A, identity propagation, policy enforcement, audit logging, runtime governance.
  - It asks for SDK libraries across Go/Python/TypeScript/Rust and agent frameworks.
  - This is one of the cleanest matches to the AI-agent + future Web3-infra thesis, even though it is not a crypto role.
- gap:
  - US/Canada remote and hiring focused Americas; not currently a clean China-based application.
- use:
  - send only with an upfront note asking whether China-based contractor/EOR or future relocation is possible.

## roles to skip for now
- Senior Solidity / smart contract engineer roles: no current Solidity/Foundry proof.
- Protocol security / audit roles: no audit reports or vulnerability writeups.
- ZK / applied cryptography roles: no matching background shown.
- Core protocol roles requiring prior client/consenus/mempool/state-sync contributions.
- Generic Web3 frontend roles: not aligned with strongest evidence.
- US-only remote roles that explicitly say no visa sponsorship.

## resume routing

### use current `resume-infra.typ`
For:
- Anthropic AI Observability
- Anthropic Model Evaluations
- Docker AI Developer Tools
- Keycard SDK

Lead bullets:
- SwarmX: agent runtime, MCP, trace/replay, audit trails
- yallm: LLM API compatibility, streaming, structured JSON tracing, integration tests
- JupyMCP: machine-operable research/Jupyter workflows
- xcc: deterministic diagnostics, compiler validation harnesses

### use current `resume.typ` as material bank, then derive a light web3-backend variant
For:
- Zerion
- Phantom
- SwapRail
- Binance Web3 Data

Do not claim Web3 expertise. Use:
`Systems engineer building AI/developer infrastructure, now applying that background to reliable Web3 backend, developer tooling, and on-chain data systems.`

## first-screen questions
- Is this role open to candidates currently based in China?
- Is China-based remote possible through contractor/EOR, or is relocation required?
- Is visa sponsorship or visa transfer available if the role is U.S.-based?
- Which timezone overlap is required?
- For Web3 roles: is prior professional Web3 required, or can strong backend/infrastructure experience plus current learning pass the screen?
- For AI infra roles: how much on-call / SLO / production service ownership is expected from day one?
