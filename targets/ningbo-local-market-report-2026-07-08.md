---
schema: market-report.v1
id: ningbo-local-market-2026-07-08
title: Ningbo Local Role Market For Tang Ziya
scope: geography
created: 2026-07-08
updated: 2026-07-08
market: Ningbo local software / AI / industrial technology roles
decision: explore
confidence: medium
primary_constraint: Ningbo has real AI+manufacturing demand, but far fewer pure AI-infra / agent-runtime roles than Hangzhou, Shanghai, Beijing, Singapore, or global remote.
privacy: private_stub
---

# Ningbo local role market for Tang Ziya

## question

If the search is constrained to Ningbo-local roles, which roles are worth serious time for a profile strongest in AI infrastructure, agent/devtools, model-serving reliability, test harnesses, GPU/HPC workflows, Linux/Python/C++/Rust systems work, and engineering validation?

## summary read

Ningbo is not a natural market for pure frontier AI infrastructure. The local market is manufacturing-first: automotive, robotics, industrial software, digital twin, logistics/port systems, finance IT, and government-backed research institutes.

The right local search should therefore not be "LLM algorithm engineer in Ningbo" in the abstract. It should be:

- AI / agent application engineering where the work includes evaluation, workflow orchestration, RAG, deployment, observability, and reliability.
- Industrial software / simulation / digital-twin engineering where C++/Python/Linux/HPC/GPU and verification discipline matter.
- Robotics / embodied-intelligence test development where the work includes data collection, training pipeline, OTA, ROS/ROS2, CI/CD, cloud-edge-device reliability, and automation tools.
- Smart-driving simulation / validation / data-loop roles, but only if they are platform or test-infrastructure roles rather than pure AD perception/planning algorithm roles.
- Finance / logistics large-model roles only if the team owns real platform/app delivery, not vendor-style project implementation.

The main local danger is vocabulary mismatch. In Ningbo's hardware/manufacturing-heavy market, "harness", "agent runtime", "model-serving reliability", and "eval infrastructure" should be translated into:

- 自动化验证框架
- 测试平台 / 回归入口
- 数据采集-训练-部署-OTA 全链路质量
- SIL/HIL、仿真、trace 回放、故障注入
- 大模型应用平台、RAG/Agent 工作流、评测与线上稳定性
- 工业软件的数值计算、性能优化、工程化测试

## role-cluster ranking

| rank | role cluster | local evidence | fit | decision |
| --- | --- | --- | --- | --- |
| 1 | Robotics / embodied-intelligence test development and data-platform QA | Ningbo embodied robot center has a test-development role covering Python/Go, Linux, ROS/ROS2, data collection, labeling/training, OTA, CI/CD, cloud-edge-device reliability | High | pursue if role is open and not only student-intern |
| 2 | Digital twin / simulation / EDA / industrial software engineering | Ningbo Digital Twin Institute is hiring EDA software and LLM/AI roles; ShuYou ChaoYun lists structure/fluid/electromagnetic simulation algorithms, C++/Python, HPC/GPU | High | pursue, but translate into industrial-software language |
| 3 | Port/logistics AI application platform | Ningbo International Logistics lists AI application development using Python/Java/OpenAI API; company has port/logistics/platform context | Medium-high | explore as stable local applied-AI path |
| 4 | Finance large-model platform/application | Ningbo Bank/financial affiliates show Prompt/RAG/Agent, large-model app, model-data and platform work | Medium-high | explore selectively; enterprise constraints are real |
| 5 | Smart driving / Geely / automotive simulation and validation | Geely Ningbo postings show embodied multimodal model and smart-driving simulation/test signals | Medium | pursue only platform/test/data-loop roles, not pure AD algorithm |
| 6 | Ningbo Industrial Internet Institute / smart-factory AI | Institute is officially centered on industrial internet, smart manufacturing, AI, incubated companies, and industrial security | Medium | explore by team; ask about product ownership |
| 7 | Small/local AI application companies | BOSS/Zhaopin show Ningbo AI engineer, RAG/Agent, model application, multimodal/CV roles | Medium-low | use as backup or field signal; avoid one-person full-stack AI sinkholes |
| skip | Generic software, implementation, customer support, pure hardware test | Many Ningbo roles are implementation-heavy, onsite/customer-heavy, or hardware/electronics-heavy | Low | skip unless ownership and engineering depth are confirmed |

## target implications

### 1. Ningbo embodied-intelligence / robotics test-development roles

This is the cleanest local translation of the current profile.

Evidence:
- A Ningbo embodied-intelligence robot center test-development posting asks for Python/Go, Linux, ROS/ROS2, scripts/tools, CI/CD, data collection/transmission/labeling/training/OTA testing, cloud-edge-device reliability, and defect tracking.
- Securities Times reports the Ningbo embodied robot center was jointly built by PIA/Jingpu and AgiBot/Zhiyuan, oriented around industrial real-scene data collection, robot hardware/software secondary development, testing/certification, and commercialization.

Why it fits:
- It turns the user's strongest evidence into local vocabulary: SwarmX/yallm/JupyMCP/xcc are not "agent toys"; they are evidence of building automation interfaces, traceable workflows, compatibility checks, and repeatable test systems.
- It also matches the Didi lesson: lead with platform/testing/reliability identity before research identity.

Risks:
- Some visible postings may be student/intern only.
- Robotics teams can bury software engineers under hardware bring-up, onsite demonstrations, and demo pressure.
- Need to confirm whether test development has architecture ownership or is execution QA.

First verification questions:
- Is the role full-time social hire, graduate hire, or intern only?
- Which parts are owned by this role: test framework, data pipeline validation, robot data collection, OTA, simulator, ROS tooling, or manual execution?
- Does the team use logs/traces/replay/rosbag as formal regression artifacts?
- What failed recently in the data-to-training-to-OTA loop, and what should a new hire fix in 90 days?

### 2. Digital twin / simulation / industrial software

This is likely the deepest Ningbo-local technical lane.

Evidence:
- Ningbo Digital Twin Institute's 2026 recruitment says research roles require PhD and engineering roles require master's or above; salary basis includes doctor roles from 400k RMB and engineering master's roles from 200k RMB.
- Its public recruitment includes EDA software development, C++/Linux/gcc/gdb/gprof, OpenMP/MPI/GPU as plus, and LLM/AI model engineers familiar with model training/deployment tuning and prompt/Agent processes.
- ShuYou ChaoYun's hiring page lists AI intelligent algorithm, structure/fluid/electromagnetic simulation algorithm roles, C++/C/Fortran/Python, numerical simulation, HPC, CPU/GPU acceleration, reduced-order models, digital twin, and neural networks in simulation.

Why it fits:
- xcc, miniprot-rs, Cotton2K, GPU/HPC infrastructure, and compiler/runtime/testing work become relevant.
- This is one of the few Ningbo clusters where "systems + research + engineering validation" is not a story stretch.

Risks:
- Domain depth can dominate: PDE, FEM, CFD, electromagnetics, EDA, IC physical verification.
- Institutes may reward papers/projects/grants differently from product engineering.
- Some roles may be closer to research assistant/project delivery than software ownership.

Application angle:
- "I build reliable scientific/AI infrastructure: compilers, runtimes, reproducible experiment systems, model-serving setups, and validation harnesses. For digital-twin/EDA/simulation software, I can own C++/Python/Linux engineering, testing, performance measurement, and AI-assisted workflow integration."

### 3. Port/logistics AI and government-backed platform companies

This is a pragmatic local applied-AI route, not an AI-infra route.

Evidence:
- Ningbo International Logistics has an AI application senior developer role in Yinzhou/Fuming, 12-18k, 5-10 years, requiring Python/Java/OpenAI API/AI.
- Older public recruitment material describes the company as government-led, backed by local logistics/port-related shareholders, with businesses in smart port, smart logistics, smart transportation, cross-border e-commerce, IoT applications, and traceability.

Why it fits:
- Strong fit for agent/RAG/workflow automation, structured data, platform integration, and applied reliability.
- Lower prestige than AI lab roles, but more Ningbo-native and more likely to have real business systems.

Risks:
- Could become ordinary enterprise integration with weak engineering taste.
- Java/legacy-system gravity may dominate.
- The role may need onsite business communication and cross-department delivery more than deep systems work.

First verification questions:
- Is the AI platform built in-house or delivered by vendors?
- What model APIs, vector DBs, RAG stack, evaluation method, and deployment environment are used?
- Is there ownership of observability, hallucination control, permissioning, and rollout safety?
- What is the first AI use case with a measurable KPI?

### 4. Ningbo finance large-model roles

This lane has compensation and organizational scale, but also compliance/process tax.

Evidence:
- Ningbo Bank's financial technology recruitment material includes large-model algorithm development around Prompt, RAG, Agent, pretraining, instruction tuning, RL, data applications, and AI data governance.
- Yongying Financial Leasing's large-model senior engineer posting lists 25-40k/month and work on large-model application transformation, financial-domain downstream applications, model tuning, RAG, intelligent-agent workflows, large-model application platform construction, and stability.

Why it fits:
- yallm/SwarmX/JupyMCP can be presented as agent/RAG/workflow/platform evidence.
- Microsoft support and Azure production issue experience help with enterprise reliability.

Risks:
- Financial-domain experience and compliance vocabulary may be screened hard.
- "Large model" can mean internal demo factory unless the team has production ownership.
- Some postings are vendor/headhunter routes, not direct team signals.

First verification questions:
- Direct bank/affiliate role or vendor outsourcing?
- Which department owns the platform and production incidents?
- Are evaluation, retrieval quality, permission control, and monitoring part of the role?
- Does the role build reusable platform capabilities or case-by-case business demos?

### 5. Geely / smart-driving / automotive AI

This is a stretch, but not irrational if routed through platform, simulation, or validation.

Evidence:
- Public job-board signals show Geely Ningbo roles around embodied multimodal large-model algorithms and smart-driving simulation/testing.
- Older Geely campus material lists Ningbo work locations for AI algorithm, intelligent driving, autonomous-driving software, and intelligent cockpit roles.

Why it fits:
- The user has already tested a similar domain through the Didi simulation-platform process.
- The strongest route is simulation cloud/platform, test infrastructure, data pipeline, model deployment, or evaluation tooling.

Risks:
- Pure perception/planning/control algorithm roles will expose the autonomous-driving domain gap.
- Interviews may again test motivation and production backend depth.
- Automotive orgs may be hardware/process-heavy.

Routing rule:
- Apply to "仿真平台 / 仿真验证 / 测试开发 / 数据闭环 / 座舱大模型工程化 / AI平台" roles.
- Do not prioritize "感知算法 / 规控算法 / SLAM" unless the JD explicitly values software engineering and evaluation infrastructure.

### 6. Ningbo Industrial Internet Institute and related incubated companies

Evidence:
- The institute describes itself as focusing on industrial internet, smart manufacturing, AI, technology transfer, nearly twenty incubated companies, 600+ technical staff, and provincial/national innovation platform status.
- Public job-board snippets show AI algorithm, robotics software/service architecture, smart manufacturing, and industrial security adjacent roles.

Why it fits:
- Could be a good bridge into industrial AI, factory operating systems, safety/security evaluation, and platformization.
- The user's systems/testing background can fit if the team owns industrial AI tools, data, and deployment reliability.

Risks:
- Team variance will be high.
- Institute jobs may be project, grant, or demonstration driven.
- Need to identify the actual company/team under the institute.

## application routing

Primary route:
- Ningbo embodied-intelligence robot center / robotics test-development roles.
- Ningbo Digital Twin Institute / ShuYou ChaoYun / industrial simulation software roles.
- Direct finance/logistics large-model roles only when platform ownership is clear.

Secondary route:
- Geely smart-driving simulation/test/data-loop roles.
- Ningbo Industrial Internet Institute or incubated company roles with product/software ownership.

Backup route:
- Small AI application companies with explicit RAG/Agent/model deployment and evaluation work.

Skip route:
- Pure customer implementation.
- Low-code/RPA.
- Generic full-stack CRUD.
- Pure hardware/electronics testing.
- Hospital HIS implementation unless it is truly AI/data-platform engineering.
- One-person "AI full-stack + algorithm + deployment + business + sales support" roles below the market rate.

## resume positioning for Ningbo

Do not lead with "AI Agent Runtime & Infrastructure" alone. For Ningbo local roles, use one of these headings:

### For robotics / test development

Software engineer building AI/robotics reliability tooling, automated validation frameworks, data-pipeline tests, and Linux/Python systems for model and device workflows.

Lead evidence:
- Python/Go/Rust/C++ systems ability.
- Linux, CI/CD, test harnesses, integration tests.
- SwarmX/yallm/JupyMCP as traceable tool/workflow systems.
- Microsoft support as production issue reproduction and communication.

### For digital twin / simulation / EDA

Systems engineer for scientific/industrial software: C++/Python/Rust, Linux, HPC/GPU workflows, compiler/runtime tooling, simulation validation, and reproducible experiment infrastructure.

Lead evidence:
- xcc: compiler, deterministic diagnostics, clang validation.
- miniprot-rs/Cotton2K: scientific computing and performance work.
- AI/HPC cluster operation and SGLang/DeepSeek deployment.
- test harnesses and reproducible validation.

### For finance/logistics large-model applications

AI platform/application engineer building agent/RAG workflows, OpenAI-compatible APIs, workflow automation, structured tracing, evaluation hooks, and reliable production integration.

Lead evidence:
- yallm: API compatibility and structured tracing.
- SwarmX: agent workflow runtime and audit trails.
- JupyMCP: tool integration and machine-operable workflows.
- Azure support / backend experience.

## interview translation guardrail

Avoid starting with English infrastructure vocabulary. Translate first, abstract second.

Use:
- harness = 自动化验证框架 / 回归测试入口 / 可复现实验驱动程序
- eval = 评测体系 / 质量门禁 / 线上效果与失败归因
- trace/replay = 日志链路 / 运行轨迹 / 失败回放
- agent runtime = 智能体任务编排与工具调用平台
- model serving = 模型服务部署、压测、监控、降级和成本控制
- simulation = SIL/HIL、mock 设备、录制数据回放、异常注入、真实系统前的分层验证

## missing evidence

- Direct current official role pages for some job-board-only postings, especially Geely and smaller AI companies.
- Whether Ningbo embodied-intelligence roles are full-time social hires or mainly student/intern roles.
- Whether finance roles are direct employer roles or vendor/headhunter channels.
- Manager/team-level information: first 90-day deliverables, ownership boundaries, on-call/onsite load, and success metrics.
- Compensation ceilings for local non-finance/non-auto roles.

## next checks

1. Build a Ningbo-specific resume variant with three headings: robotics/test, industrial software, and applied AI platform.
2. Contact or apply first to 5 targets:
   - Ningbo embodied-intelligence robot center: test development / data-pipeline reliability.
   - Ningbo Digital Twin Institute: EDA software or LLM/AI engineering.
   - ShuYou ChaoYun: simulation/HPC/GPU/software engineering.
   - Ningbo International Logistics: AI application senior development.
   - Ningbo Bank/Yongying Financial Leasing: large-model application platform.
3. For each, ask the first-screen questions before deep preparation:
   - direct team or vendor?
   - platform ownership or project delivery?
   - code vs implementation vs customer communication split?
   - what breaks in production today?
   - what is the first 90-day deliverable?
4. Do not spend interview-prep time on generic AI algorithm roles until the team confirms software/platform ownership.

## sources

- Ningbo "AI+manufacturing" action-plan consultation page: https://app.ningbo.gov.cn/jact/front/mailpubdetail.do?sysid=63&transactId=52873
- Xinhua report on Ningbo AI manufacturing scenarios and AI compute ecosystem: https://www.xinhuanet.com/info/20260629/271eec8f6bc54649a5f756036652e110/c.html
- Ningbo Digital Twin Institute 2026 recruitment: https://idt.eitech.edu.cn/2333.html
- Ningbo Digital Twin Institute role details via Gaoxiaojob: https://www.gaoxiaojob.com/announcement/detail/349415.html
- ShuYou ChaoYun careers: https://www.unixde.com/joinus
- Ningbo embodied robot center test-development posting: https://job.tiangong.edu.cn/correcruit/content/id/54827.html
- Securities Times report on Ningbo embodied robot center: https://www.stcn.com/article/detail/3400356.html
- Ningbo International Logistics AI role: https://www.zhaopin.com/jobdetail/CC268242910J40976030802.htm
- Ningbo International Logistics background recruitment page: https://jobcareer.sdu.edu.cn/eweb/jygl/index.so?id=LqyL3sEQcb55ZNRsn5U1cc&lmxhV=0402&modcode=jygl_zpxxck&rklx=jyw&subsyscode=zpfw&type=ssoZxzpView
- Yongying Financial Leasing large-model senior engineer: https://cn.linkedin.com/jobs/view/%E5%A4%A7%E6%A8%A1%E5%9E%8B%E7%A0%94%E5%8F%91%E9%AB%98%E7%BA%A7%E5%B7%A5%E7%A8%8B%E5%B8%88-at-%E6%B0%B8%E8%B5%A2%E9%87%91%E8%9E%8D%E7%A7%9F%E8%B5%81%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-4270137138
- Ningbo Bank fintech recruitment PDF: https://career.cuhk.edu.cn/attachment/careercuhk/ueditor/file/20250222/9171_%E3%80%900228%E6%8B%9B%E8%81%98%E4%BC%9A%E3%80%91%E5%AE%81%E6%B3%A2%E9%93%B6%E8%A1%8C2025%E9%87%91%E7%A7%91%E6%98%A5%E5%AD%A3%E4%B8%93%E5%9C%BA-%E6%8B%9B%E8%81%98%E7%AE%80%E7%AB%A0.pdf
- Ningbo Industrial Internet Institute about page: https://www.niii.com/index.php/about.html
- 21st Century Business Herald report on Ningbo humanoid robot industry: https://www.21jingji.com/article/20250605/herald/a28e876dfdc362a75662efd3aa974143.html
- BOSS Ningbo AI-engineer listing page: https://m.zhipin.com/zhaopin/1cc92655c29f4b48031_2dS9Ew~~/
