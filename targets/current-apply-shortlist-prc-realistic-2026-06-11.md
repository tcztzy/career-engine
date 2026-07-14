# Current application shortlist, PRC-realistic version

## metadata
- date checked: 2026-06-11
- correction: prior shortlist over-weighted U.S. frontier AI lab postings and under-weighted the practical barrier for a Chinese national currently based in mainland China
- hard filter now:
  - exclude Anthropic-style U.S. frontier lab / safety-sensitive roles unless the user is already physically and legally situated in the U.S.
  - prefer Asia / APAC / Hong Kong / Singapore / global remote / contractor-friendly postings
  - prefer crypto/Web3/fintech firms with real Asia hiring surfaces
  - avoid roles whose first screen obviously requires U.S./Canada/EU work authorization
- current resume basis:
  - `/Users/tcztzy/GitHub/resume/resume-infra.typ`
  - `/Users/tcztzy/GitHub/resume/resume.typ`

## corrected read
The strongest "can apply now" cluster is not U.S. AI lab infra.

It is:
- crypto exchange / fintech AI engineering in Asia
- AI agent tooling inside Web3/fintech companies
- internal developer productivity / AI coding / MCP-style tool platforms
- data / observability / SRE roles around exchanges, payments, wallets, and compliance
- stablecoin fintech roles that connect AI agents, payments, and operational automation

This is less prestigious on paper than Anthropic, but the path is more real for someone currently in mainland China.

## 2026-06-19 update - sandboxed execution wedge
The Anthropic sandbox/RL-environment thesis is reliable enough to change the technical packaging, but not enough to reverse the mainland-China location filter.

Use Anthropic as vocabulary and market signal:
- sandboxed code execution
- verifier-backed eval/RL environments
- trace/replay
- dependency isolation
- coding-agent inner-loop tooling
- tool-call inspection and failure taxonomy

Do not use Anthropic as the only near-term application target unless a recruiter/referral confirms sponsorship, location, and security-review feasibility.

For this PRC-realistic shortlist, the practical translation is:
- move OKX AI Agent Security higher when the story is sandbox security, prompt-injection/tool-misuse defense, traceability, and DevSecOps integration.
- keep Binance AI Dev Tools / AI Productivity / Applied AI Agent roles high because they map to coding-assistant workflows, test automation, RAG/agent tooling, and internal developer productivity.
- keep Matrixport / BIT high because MCP service integration, Agent Skills/Plugins, eval/user feedback, and internal AI workflows are close to this lane.
- treat Reap AI Agents as a production-agent reliability bridge, not a model-training role.
- add a public `agent-code-env-lab` artifact before spending another application wave on frontier-lab-style AI infra roles.

## immediate priority

| priority | company | role | location reality | fit now | note |
| --- | --- | --- | --- | --- | --- |
| 1 | Reap | Senior Software Engineer, AI Agents | Hong Kong / Singapore / Ireland; fully remote | strong | stablecoin fintech + AI agents + observability; best current bridge |
| 2 | Matrixport / BIT | Graduate Hiring - AI Engineer | Singapore; crypto financial infrastructure | strong if PhD/current-student angle accepted | MCP, RAG, agent skills/plugins, internal AI infra |
| 3 | OKX | AI Agent Security Research Engineer | APAC / Hong Kong / Singapore | strong stretch | agent security, DevSecOps, LLM app protection; close to SwarmX/yallm/xcc |
| 4 | Binance | Pioneer Talent Program - AI Productivity Engineer | Asia / Taiwan / Hong Kong; full-time remote | strong if career-stage accepted | full-time remote, early-career; internal AI productivity |
| 5 | Binance | AI Engineer, Dev Tools | Asia / Taiwan / Hong Kong; remote; accelerator | strong but early-career/fixed-term | AI devtools, coding assistants, RAG, agents; bilingual English/Mandarin required |
| 6 | Binance | Applied AI Agent Developer | Asia / Hong Kong / Taiwan; remote; accelerator | strong but likely student/new-grad screen | agent workflows, tool integrations, backend, evals |
| 7 | Reap | Senior Software Engineer, Web3 Initiatives | Hong Kong / Singapore / Ireland / UK; fully remote | medium stretch | web3 backend/wallet gap, but stablecoin fintech bridge is right |
| 8 | OKX | AI Native Platform Architect | Hong Kong | medium stretch | very close topic, but 8+ years platform/infrastructure bar |
| 9 | OKX | DevOps / Site Reliability Engineer | Singapore | medium if relocation/work-right possible | observability/AIOps/CI/CD; explicit Singapore work-right preference is a blocker |
| 10 | Bybit | Senior Principal Backend Development Engineer | Kuala Lumpur | medium if relocation possible | AI-assisted engineering, observability, distributed systems; work authorization/relocation required |
| 11 | Amber Group | Software Engineer, AI Coding Expert | Hong Kong | medium | low-level systems + AI coding + trading infra; likely office/HK relocation |
| 12 | 0G Labs | AI Platform Engineer | remote | medium but high company-risk | AI platform + blockchain; check stability after 2026 AI-native layoff signal |

## apply notes

### 1. Reap - Senior Software Engineer, AI Agents
- source: https://careers.reap.global/jobs/7568374-senior-software-engineer-ai-agents
- why it is realistic:
  - fully remote, with Hong Kong / Singapore / Ireland listed
  - stablecoin-enabled finance, not U.S. frontier lab
  - asks for AI agents in real financial workflows, reliability, observability, guardrails, PII, cost, safety
- resume fit:
  - SwarmX: agent runtime, tool use, workflow graphs, traceability
  - yallm: provider abstraction, streaming, structured tracing
  - JupyMCP: tool integration and machine-operable workflows
  - Microsoft support / AI-HPC infra: production-adjacent reliability story
- gap:
  - wants 8+ years and production AI agents
  - fintech/PII domain needs a cover note explaining discipline around reliability and privacy
- action:
  - apply now with `resume-infra.typ`, lightly rewritten toward "AI agents for financial operations".

### 2. Matrixport / BIT - Graduate Hiring, AI Engineer
- source: https://jobs.dragonfly.xyz/companies/matrixport/jobs/74087644-graduate-hiring-ai-engineer
- why it is realistic:
  - Singapore-based crypto financial infrastructure group
  - job explicitly mentions MCP service integration, Agent Skills / Plugins, RAG internal knowledge base, evaluation, user feedback, and internal AI workflows
  - current PhD status may fit "graduate" better than ordinary senior postings
- resume fit:
  - unusually direct match to SwarmX / JupyMCP / ai4s / Codex-Claude tooling experience
  - bilingual China/Asia context is not a disadvantage here
- gap:
  - title is graduate hiring; they may prefer fresh CS grads
  - Singapore location may still require relocation/work authorization
- action:
  - apply now; frame as "PhD researcher with shipped open-source agent/devtool systems".

### 3. OKX - AI Agent Security Research Engineer
- source: https://job-boards.greenhouse.io/okx/jobs/7650023003
- why it is realistic:
  - APAC / Hong Kong / Singapore
  - asks for agent-based code auditing, RAG, tool invocation chains, DevSecOps integration, LLM app protection, prompt-injection/jailbreak/tool-misuse defenses, observability and traceability
- resume fit:
  - SwarmX and yallm can be positioned as agent/tool/protocol infrastructure
  - xcc gives compiler/diagnostic/testing rigor
  - SGLang/DeepSeek/local infra helps with model deployment angle
- gap:
  - AI security is not yet explicit in the resume
  - no CodeQL/Semgrep/CTF/CVE evidence
- action:
  - apply as a stretch; emphasize agent runtime, tracing, test harnesses, deterministic diagnostics, and tool-sandbox mindset.

### 4. Binance - Pioneer Talent Program, AI Productivity Engineer
- source: https://jobs.lever.co/binance/f6e78b0c-f9a5-459b-ac09-d8951f9a47ba
- why it is realistic:
  - Asia / Taiwan / Hong Kong
  - full-time remote
  - up to 5 years relevant work experience; may be more forgiving than senior roles
- resume fit:
  - AI productivity and devtools are already the strongest public story
  - Mandarin/English and Asia timezone likely help
- gap:
  - old professional experience plus PhD may make career-stage ambiguous
- action:
  - apply now if willing to be slotted as early-career / transition role.

### 5. Binance - AI Engineer, Dev Tools
- source: https://jobs.lever.co/binance/ba663e18-e640-4368-af28-7cfe051aab61
- why it is realistic:
  - Asia / Taiwan / Hong Kong remote
  - explicitly requires bilingual English/Mandarin
  - asks for AI-powered coding assistants, knowledge retrieval, workflow automation, code generation, test automation, RAG, and agents
- resume fit:
  - very direct match to SwarmX, JupyMCP, yallm, and AI coding workflows
- gap:
  - accelerator program / current student or recent graduate filter
- action:
  - apply if current PhD enrollment can be used honestly as the student angle.

### 6. Binance - Applied AI Agent Developer
- source: https://jobs.lever.co/binance/0b78f793-4313-4a2a-a4cb-8cbeb2bc7d7b
- why it is realistic:
  - Asia / Hong Kong / Taiwan remote
  - asks for agent workflows, tool integrations, backend services, evaluation metrics, benchmarks, failure analysis, latency/reliability/safety/cost improvement
- resume fit:
  - close to agent-runtime and evaluation-tooling story
- gap:
  - expected graduation in 2026/2027 is written for bachelor/master candidates, not obviously PhD
- action:
  - apply only if the application form allows PhD/current-student explanation without distorting facts.

### 7. Reap - Senior Software Engineer, Web3 Initiatives
- source: https://careers.reap.global/jobs/7606933-senior-software-engineer-web3-initiatives-backend-focused
- why it is realistic:
  - fully remote across Hong Kong / Singapore / Ireland / UK
  - stablecoin fintech, wallet infrastructure, backend services, AI tools, card/payment workflows
- resume fit:
  - backend/devtools systems background is relevant
- gap:
  - wants wallet infrastructure and Web3 production experience
  - stronger after building the web3 indexer/wallet artifact
- action:
  - apply as a calibrated stretch with a short note that you are strongest in backend/devtools/AI infra and actively building Web3 infra depth.

### 8. OKX - AI Native Platform Architect
- source: https://job-boards.greenhouse.io/okx/jobs/7702525003
- why it is realistic:
  - Hong Kong
  - asks for AI agent platform architecture, task orchestration, tool invocation, context/memory, RAG/GraphRAG, AI coding, test automation, DevOps, Kubernetes, Codex/Claude Code/Cursor/Copilot, and Hermes
- resume fit:
  - content match is extremely high
- gap:
  - 8+ years backend/platform/infrastructure expectation
  - likely expects Hong Kong work eligibility or relocation
- action:
  - apply only if comfortable with a senior architecture narrative; otherwise use this JD to shape resume wording for adjacent OKX roles.

### 9. OKX - DevOps / Site Reliability Engineer
- source: https://job-boards.greenhouse.io/okx/jobs/7767872003
- why it is realistic:
  - Singapore crypto platform infra role, not U.S. high-sensitivity AI lab
  - asks for AIOps platform, monitoring/alerting, FinOps cost observability, GitLab/Nexus/Sonar, Alibaba Cloud/AWS, Prometheus/Grafana/ELK, CI/CD, Python, Go/Java, and LLM/RAG/Agent as plus
- resume fit:
  - Linux/cloud/agent/devtools/testing all relevant
- blocker:
  - posting says OKX prioritizes candidates with current Singapore work rights and no sponsorship need
- action:
  - apply only if relocation/work authorization path is acceptable; otherwise do not spend deep effort.

### 10. Bybit - Senior Principal Backend Development Engineer
- source: https://job-boards.greenhouse.io/bybit/jobs/4855357101
- why it is realistic:
  - Kuala Lumpur, crypto exchange, Asia context
  - asks for AI-assisted development, AI code review, AI observability analysis, AI-driven ops automation, distributed systems, Linux troubleshooting, Kafka/etcd/Nacos, RAG, internal-data tooling
- resume fit:
  - strong systems/AI tooling overlap
- blocker:
  - work authorization / relocation to Malaysia
  - senior principal title may be inflated but still implies high bar
- action:
  - apply if relocation to KL is acceptable; otherwise treat as field signal.

### 11. Amber Group - Software Engineer, AI Coding Expert
- source: https://www.ambergroup.io/jobDescription?id=95&source=cms
- why it is realistic:
  - Hong Kong crypto financial services/trading infrastructure
  - role keywords include AI, C++, Linux, low-level systems, network programming, trading infrastructure
- resume fit:
  - C/C++/compiler/runtime/Linux plus AI coding workflow can be made legible
- gap:
  - likely wants deeper C++/network/trading systems than current submitted resume shows
  - Hong Kong location
- action:
  - apply with a systems-heavy version, not the generic AI infra version.

### 12. 0G Labs - AI Platform Engineer
- source: https://jobs.ashbyhq.com/0g/1554138f-15dc-4225-93cc-44b64f2540ed
- why it is realistic:
  - remote
  - AI platform, cloud infrastructure, distributed systems, blockchain-adjacent
- resume fit:
  - Python, cloud, AI infra, distributed systems, GPU/LLM workflows
- risk:
  - company quality/volatility risk is nontrivial; 2026 public reporting included layoffs tied to AI-native restructuring
- action:
  - apply only after checking team and funding/process signals; do not treat as a stable anchor.

## remove from current priority
- Anthropic Research Engineer roles: technically relevant, but wrong geopolitical/person-location assumption.
- Docker U.S.-oriented AI roles: still technically relevant, but likely weak if China-based and needing sponsorship/relocation.
- Kraken AI roles: remote company, but current AI postings appear country-list constrained and not China-friendly.
- Alpaca AI Platform: North America EST; not China-based realistic.
- U.S. remote frontier AI/security companies: assume blocked unless proven otherwise.

## resume routing

### For Reap / OKX / Binance AI-agent roles
Lead with:
- SwarmX: workflow-oriented multi-agent runtime, MCP, browser automation, trace graphs, audit trails
- yallm: OpenAI/Anthropic/Ollama schema translation, streaming, structured JSON tracing, integration tests
- JupyMCP: tool integration, notebook execution, multi-kernel agent workflows
- AI-HPC infra: self-hosted DeepSeek/SGLang, Linux/CUDA/Python runtime constraints

Use positioning:
`AI infra engineer building sandboxed agent/code execution environments, verifier-backed eval loops, MCP/OpenAI-compatible tooling, trace/replay, and reliable developer workflows.`

### For Web3/stablecoin/backend roles
Lead with:
- backend/devtools systems
- reliable workflows, tracing, validation, integration tests
- fintech/Web3 interest as direction, not claimed expertise

Use positioning:
`Systems engineer building AI/developer infrastructure, now applying that background to reliable Web3 backend, stablecoin fintech tooling, and on-chain/off-chain data systems.`

### For systems/trading-infra roles
Lead with:
- xcc compiler/runtime/testing
- C/C++/Rust/Python
- Linux, debugging, performance, validation harnesses

Do not lead with:
- Anthropic/US lab adjacency
- generic "global remote"
- unsupported Solidity/DeFi claims

## first message / cover-note frame
Use this short truth-forward frame:

`I am currently based in mainland China and looking for Asia/APAC/global remote or relocation-compatible engineering roles. My strongest current work is AI agent infrastructure, MCP/OpenAI-compatible tooling, structured tracing, validation harnesses, and GPU-backed LLM workflows. I am especially interested in applying this to fintech/Web3 infrastructure, internal AI productivity systems, and reliable agent/data platforms.`

## next search targets
- OKX AI Native Product & Engineering Center roles, especially APAC roles without Singapore work-right hard filter
- Binance AI/DevTools/Pioneer/Accelerator programs
- Reap stablecoin fintech AI/backend roles
- Matrixport/BIT AI infrastructure roles
- Amber / HashKey / Crypto.com AI-security or AI-infra roles in Hong Kong/Singapore
- Asia remote blockchain data roles where Python/Rust/TypeScript count more than Solidity
