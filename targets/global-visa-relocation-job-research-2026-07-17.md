---
schema: job_market_scan.v1
id: global-visa-relocation-job-research-2026-07-17
title: Global English-only visa/relocation job research
kind: job_market_scan
status_updated: 2026-07-28
privacy: private
---

# Global English-only visa/relocation job research

## 中文执行摘要

- **第一批六家公司（历史计划）：** Adaptive ML、AGI Inc.、Applied Compute、Sygaldry、Preference Model、Seamflow。每家公司只保留一个岗位，岗位页均有明确的签证、移民或工作许可支持证据；Preference Model 已于 2026-07-28 在面试前拒绝本次申请，不再是活跃流程。
- **最可能过简历筛选：** Adaptive ML 和 AGI Inc.。两者的硬要求最接近现有证据，不需要把研究集群经验包装成大规模生产平台所有权。
- **技术匹配最高但需要诚实处理缺口：** Applied Compute。Agent sandbox、隔离、编排、审计和浏览器自动化几乎逐字匹配，但当前没有 Firecracker/gVisor/Kata 的生产证据。
- **美国以外的优先选择：** Adaptive ML（巴黎）、Seamflow（伦敦）、Scope AI（伦敦）。Dust（巴黎）已于 2026-07-21 在简历筛选阶段被拒；amo（巴黎）也于 2026-07-22 在申请审查阶段被拒，两者都不再是活跃流程。澳洲的 Neara 和 Pluralis 技术匹配强，但级别偏高。
- **亚洲只作备选：** Givery 是本轮最好的日本候选；新加坡和韩国没有找到同时满足岗位匹配与岗位级明确 sponsorship 的更强样本。
- **冻结规则已落地：** 大多数最近已投公司的最早解冻日集中在 2027-01-07 至 2027-01-17；NVIDIA 最早为 2026-11-16。PayPay Card 明确要求等待一年，因此单独延长至 2027-07-18。没有成功回执的表单失败单列为流程暂停，不伪装成已投递。

## Decision

The best current market is not generic MLOps. It is the overlap of:

1. researcher-facing ML infrastructure and developer experience;
2. agent execution, sandboxing, evals, traces, and reproducibility;
3. GPU/model-serving systems with Python/Rust tooling.

The original first application batch was **Adaptive ML, AGI Inc., Applied Compute, Sygaldry, Preference Model, and Seamflow**. Preference Model rejected the application before interview on 2026-07-28 and is no longer an active process.

This scan keeps **one role per company**. A company is frozen for six calendar months from the latest successful application. Failed form attempts without a success receipt are process holds, not completed applications.

## Filter used

- Verified on 2026-07-17 against a live official ATS page unless marked `secondary source`.
- Main list requires role-level wording for visa sponsorship, immigration support, or work-permit support.
- No role in the main list requires a language other than English. For non-English-speaking countries, the page must explicitly remove the local-language requirement or identify English as the company language.
- Europe, the United States, Canada, and Australia are ranked first. Japan is a low-priority bench. No Singapore or South Korea role found in this pass met both the technical-fit and explicit role-level sponsorship bar strongly enough to displace the main list.
- `screen chance` is an evidence-based estimate, not a probability claim: it reflects the gap between the posting and the current resume.

## Apply now

| rank | company — one selected role | location | fit / 5 | screen chance | immigration and language evidence | why this role, not another role at the company | principal honest gap |
| ---: | --- | --- | ---: | --- | --- | --- | --- |
| 1 | [Adaptive ML — ML Developer Experience Engineer](https://jobs.ashbyhq.com/adaptive-ml/8d711b59-f384-4471-a0e8-73b803826414) | Paris | 4.9 | medium-high | Visa sponsorship is explicit for Paris; English posting has no French requirement. | SDKs, APIs, docs, tests, evaluation/deployment workflows, distributed training, Python, open source, and an interest in Rust map directly to yallm, JupyMCP, SwarmX, and the research-compute work. RL expertise is explicitly optional. | Must show that the public tools have real developer users and crisp API-design decisions. |
| 2 | [AGI Inc. — ML Platform & Infrastructure Engineer](https://jobs.ashbyhq.com/agi-inc/1e65df30-c05a-4657-acfc-21981aa36301) | San Francisco | 4.9 | medium-high | Exact role promises top-tier relocation and immigration support; no second-language requirement. | The role asks for 3+ years, Python, Docker/Kubernetes, GPU health, vLLM/TGI, eval harnesses, trace inspection, CLIs, and training automation. This is substantially closer than the company's backend role. | Production CI/CD and cloud ownership must be separated from research-cluster operation. |
| 3 | [Applied Compute — Infrastructure Engineer](https://jobs.ashbyhq.com/Applied%20Compute/51f72e51-e5ee-4cb9-9b6d-8a8b692f5f82) | San Francisco | 5.0 | medium | Exact role says it sponsors visas and provides relocation support; English only. | Agent sandboxes, microVM/container isolation, orchestration of agent sessions, audit logging, browser automation, and ML infrastructure are the closest literal match to the target wedge. | No direct Firecracker/gVisor/Kata or enterprise-VPC deployment ownership yet. |
| 4 | [Sygaldry Technologies — ML Infrastructure Engineer](https://jobs.ashbyhq.com/sygaldry-technologies/9a2a55d3-676c-46e9-a78c-253e1468ce92/) | San Francisco | 4.9 | medium | Exact role is open to visa support whenever possible; English only. | Researcher-facing GPU access, reproducible experiments, job submission, artifacts, multi-cloud orchestration, hybrid cloud/on-prem, and HPC scheduling align unusually well with the current cluster work. | Deep AWS/IAM/Terraform and named ML platform ownership are weaker than the posting's ideal profile. |
| 5 | [Preference Model — Member of Technical Staff, Software Engineering Capabilities](https://jobs.ashbyhq.com/Preference-Model) | San Francisco / Seattle / Toronto | 4.8 | closed | The applied role offered visa sponsorship and relocation support; English only. | Coding-agent environments, subtle failure analysis, fail-closed verification, systems, compiler/reference validation, and trace/replay matched the evidence. | Rejected before interview on 2026-07-28 after nine calendar days; high-volume strong-candidate wording, no candidate-specific gap or reapplication period; frozen through 2027-01-19. |
| 6 | [Seamflow — Applied AI Engineer](https://jobs.ashbyhq.com/seamflow/072e72dc-09ac-4823-a20c-717f0651fab7) | London | 4.6 | medium-high | Visa sponsorship is available and relocation/visa costs are fully covered; English only. | Production agents, function calling, structured outputs, evals, failure analysis, Python, TypeScript/React, and end-to-end workflow ownership fit the agent-runtime portfolio. | Limited evidence of a user-facing AI feature operated at startup production pace. |
| 7 | [Dust — Software Engineer](https://jobs.ashbyhq.com/dust/ec0ae613-e480-4d93-b89f-1d6a89db9766) | Paris | 4.5 | medium-high | Up to EUR 10k relocation support plus residence/work-permit procedures; the page says English is the company language. | TypeScript, Rust, Kubernetes, Terraform/Helm, Postgres, vector search, observability, and enterprise agents make this a better company choice than a narrower infrastructure opening. | Terraform/Helm and large multi-tenant SaaS ownership are adjacent rather than direct. |
| 8 | [Scope AI — Software Engineer](https://jobs.ashbyhq.com/getscope/0097b394-ef7e-4beb-95d7-5312642fb9da) | London | 4.4 | medium-high | Exact role offers global visa sponsorship; English only. | Context engineering, multimodal inputs, a workflow builder between Retool/Webflow/n8n, and end-to-end product ownership fit the full-stack agent lane. | More product/customer work and less systems depth than the strongest portfolio evidence. |
| 9 | [amo — Software Engineer, Backend (Rust)](https://jobs.ashbyhq.com/amo/9ccad4ce-cc07-4955-b4a0-ca96af3577a5/) | Paris | 4.2 | rejected / frozen | Sponsored visa, one month of housing, relocation agency, and paperwork support; explicitly says French is not required. | Rust backend, networking, data synchronization, distributed systems, and production failure triage were the best amo match; the application was rejected before interview on 2026-07-22 with no specific gap. | Preserve consumer-mobile synchronization and production Kafka/Cassandra depth as unconfirmed screen risks; keep the company cooldown through 2027-01-19. |
| 10 | [Duffel — Travel Support Engineer (Backend)](https://jobs.lever.co/duffel/147feb5b-f57e-4e8e-b62b-b24154dac24c) | London | 4.0 | medium-high | Exact posting offers visa sponsorship; English only. | Microsoft support engineering plus full-stack tooling and LLM-support-assistant work creates a credible, differentiated story. | Less AI infrastructure and more operational/product support than the primary wedge. |

## Referral first or selective stretch

These meet the visa/language rules, but a cold application is less likely to survive the seniority or scale screen. They are still worth one company-level application when a referral, recruiter reply, or unusually strong tailored artifact exists.

| rank | company — one selected role | location | fit / 5 | why it is a stretch | immigration evidence | action |
| ---: | --- | --- | ---: | --- | --- | --- |
| 11 | [HUD — Research Engineer (General)](https://jobs.ashbyhq.com/hud/bc86fc3d-d469-4ebc-83c8-c1a6e70cee3c) | San Francisco / Singapore | 4.9 | Current role spans agent environments, benchmarks, QC, metrics, and research tooling without the Platform opening's production AWS/EKS/Terraform ownership requirement. | Exact role supports relocation and visas for strong full-time candidates to the US; submitted 2026-07-19. | Frozen through 2027-01-19 after successful Ashby receipt and confirmation email. |
| 12 | [Thinking Machines Lab — Research Engineer, Infrastructure, Inference](https://job-boards.greenhouse.io/thinkingmachines/jobs/5013924008) | San Francisco | 4.9 | SGLang/vLLM, orchestration, reliability, observability, and reproducibility are exact; hundreds-of-billions scale and frontier-lab competition are not. | Exact role sponsors visas and relocation; it also explicitly applies a six-month reapplication rule. | One carefully prepared evergreen application; do not reapply before six months. |
| 13 | [Anthropic — Software Engineer, RL Data](https://job-boards.greenhouse.io/anthropic/jobs/5238606008) | San Francisco / New York | 5.0 | Sandboxing, snapshotting, MCP, QA, graders, and reward-hacking checks are nearly exact, but this is a senior foundational role with a very high ownership bar and geopolitical screening risk. | Exact role says Anthropic sponsors visas and uses immigration counsel. | Referral/recruiter first; use as a market benchmark even if not submitted. |
| 14 | [Periodic Labs — Product Engineer](https://jobs.ashbyhq.com/periodic-labs/d88a6590-a2fa-48c5-86bc-61612b5bb0bc) | Menlo Park | 5.0 | Current role directly covers scientist-agent supervision, executable scientific workflows, tool orchestration, evaluation feedback, telemetry, and end-to-end product engineering; stronger than the company's ML Systems and lab-software routes. | Exact role says visa sponsorship is available and the company will assist through the process; submitted 2026-07-19. | Frozen through 2027-01-19 after official Ashby success receipt; confirmation email not yet received. |
| 15 | [Neara — Staff Machine Learning Engineer, Platform](https://jobs.ashbyhq.com/neara/f4a27471-b8c0-4331-ae01-aba5caab1703) | Sydney | 4.7 | Excellent training/eval/serving/platform match, but it asks for staff-level multi-year strategy and organization-wide standards. | Exact role provides full Australia relocation and visa sponsorship. | Referral first; do not imply staff-level production platform ownership. |
| 16 | [Pluralis Research — Machine Learning Engineer, Distributed ML Systems](https://jobs.ashbyhq.com/pluralis-research/b87f0cf0-a42f-441a-b3f8-766ea3e7521c) | Australia / remote-first | 4.5 | Requires 5+ years of distributed training, FSDP/DeepSpeed/Megatron, model parallelism, P2P networking, and fault recovery. | Visa sponsorship is available for exceptional candidates. | Apply after a concrete multi-node failure/recovery case study is public. |
| 17 | [Solve Intelligence — AI Engineer](https://jobs.ashbyhq.com/solveintelligence/972bab7a-a285-4d22-af00-9ff9d3e41776) | London | 4.4 | Agent/eval fit is real, but the company advertises an unusually intense pace and the role expects fast production ownership. | Exact role offers full visa sponsorship. | Selective application only if the operating style is acceptable. |
| 18 | [Stream — Lead Backend Engineer](https://jobs.ashbyhq.com/stream/d20972bd-6368-4741-9316-30e97936e0a0) | Amsterdam | 3.8 | Requires 8+ years backend plus 2+ years people leadership; current evidence is stronger as an IC/research-platform engineer. | Amsterdam relocation and visa sponsorship are explicit; no Dutch requirement. | Do not prioritize without recruiter calibration to a senior IC level. |

## Asia bench — deliberately lower priority

| company — one selected role | location | fit / 5 | evidence | decision |
| --- | --- | ---: | --- | --- |
| [Givery — Backend Engineer, New Generative AI Product](https://japan-dev.com/jobs/givery/givery-odx-backend-engineer-typescript--nodejs--nestjs-q6dosq) | Tokyo / worldwide remote | 4.5 | JapanDev marks overseas visa sponsorship, Japanese not required, business English; role covers agentic workflows, TypeScript/Node, AI libraries, and developer tooling. `secondary source` | Best Asia fallback. Verify the same terms on Givery's official application page before submitting. |
| [Bluefield Energy — Senior Backend Engineer](https://japan-dev.com/jobs/bluefield-energy/bluefield-energy-inc-senior-backend-engineer-v5ygie) | Tokyo | 3.7 | JapanDev says new-visa and renewal support, moving assistance, Japanese not required, and business English. `secondary source` | Credible fallback, but less aligned to AI infrastructure than Givery. |

## Sponsorship confirmation required before spending application effort

These roles are technically strong, but the exact job page does not make a sufficiently strong sponsorship promise. They do **not** satisfy the user's hard filter yet.

| company — one selected role | technical fit | missing evidence | next check |
| --- | --- | --- | --- |
| [Cohere — Senior Software Engineer, Agent Infrastructure](https://jobs.ashbyhq.com/cohere/70664617-84f6-4ee8-a4f6-4037ebfda9db) | Secure code execution, agent state, model routing, trust boundaries, Kubernetes, gVisor/Firecracker/Kata/WASM. | Exact role has no explicit visa promise. | Ask recruiting whether a China-to-Canada relocation path is supported for this requisition. |
| [Cognition — Software Engineer, Infrastructure](https://jobs.ashbyhq.com/cognition/13fdacf7-b4dc-4b9a-ac43-addc87de79ec) | Devin sandbox compute, VM/container scheduling, isolation, CI/CD, SLOs, observability. | Company has an immigration program, but the exact role does not promise sponsorship. | Recruiter confirmation before resume tailoring. |
| [Baseten — Software Engineer, Infrastructure](https://jobs.ashbyhq.com/baseten/ae64d1d4-7b0a-4be4-8d77-7f5ce63849a7) | Kubernetes model serving, orchestration, monitoring, Python/Go. | Company hires an immigration/mobility lead, but that is not role-level approval. | Ask specifically about new H-1B/O-1 sponsorship from mainland China. |
| [E2B — Platform Engineer](https://jobs.ashbyhq.com/e2b/c8c15520-cfd9-4b04-a902-e60a098aa96c/) | Firecracker/gVisor, Linux, sandbox runtimes, secure networking, Kubernetes/Nomad. | Exact role does not mention sponsorship and requires 5+ years of deep Linux infrastructure. | Do not apply until both sponsorship and seniority are calibrated. |
| [White Circle — MLOps Engineer](https://jobs.ashbyhq.com/whitecircle/2954648f-cc68-42f8-bd93-26b06dd8f1a1) | GPU/Kubernetes/model-serving and research platform fit. | Relocation package is explicit; work-visa sponsorship is not. | Obtain written confirmation that the package includes a French work permit. |

## Company freeze ledger

The dates below use the latest known successful application date. The company becomes eligible again six calendar months later; check for a later recruiter-driven submission before reopening.

| earliest reopen | frozen companies |
| --- | --- |
| 2026-11-16 | NVIDIA (latest known application 2026-05-16) |
| 2027-01-07 | Mistral AI, JetBrains, n8n |
| 2027-01-13 | SF Compute, Resolve AI |
| 2027-01-14 | TwelveLabs, Multiverse Computing, Docker |
| 2027-01-16 | Callosum, Profound, Sequence, Money Forward, Cartesia, Browser Use, Wallapop, Reducto |
| 2027-01-17 | Magentic, Merciv, Mujin, ParadeDB, Luminal, Prodigal, Qonto |
| 2027-01-18 | Dedalus Labs, Duffel, Dust, Loadwise, Metaview, Monzo, Optiver, Resolution, Solstice, Solve Intelligence |
| 2027-01-19 | METR, Magic, HUD, The Exploration Company, Capable Labs, Subsets, QuantCo, Preference Model, Periodic Labs, JustPlay GmbH, Payrails GmbH, Giga, Juicebox, Midpage, Scalable Capital / Scalable GmbH, Poly, Karumi, InspectMind AI, Anara, Deepnote, Scott AI, Sapling.ai, Reaktor, amo |
| 2027-01-22 | Apollo Research (rejection email explicitly permits reapplication in 6-12 months) |
| 2027-07-18 | PayPay group, including PayPay Card (company explicitly requires one year before reapplication; group-level deduplication is the user's rule) |
| 2027-07-24 | DatologyAI (rejection email explicitly recommends waiting at least 12 months before reapplying) |

Reaktor rejected the Senior Fullstack Developer application before interview on 2026-07-21. The email gives only high application volume and limited interview capacity as general context, explicitly provides no individual feedback, and states no reapplication period; keep the existing six-month application cooldown rather than inventing a longer employer rule.

Dust rejected the Software Engineer application before interview on 2026-07-21. Gmail message `19f83b14d1e8b192` says Dust moved forward with candidates whose experience more closely matched the role's specific requirements, but it identifies no requirement and gives no candidate-specific feedback. The email states no reapplication period, so retain the existing cooldown through 2027-01-18 rather than inferring a cause or a longer employer rule.

amo rejected the Software Engineer, Backend (Rust) application before interview on 2026-07-22. Gmail message `19f8a0994303eccc` uses generic closer-match wording, identifies no candidate-specific gap, invites future careers-page checks, and says the company will retain the application. Keep the existing cooldown through 2027-01-19 rather than inferring that Rust, mobile synchronization, Kafka/Cassandra, onsite work, or sponsorship was the deciding factor.

Apollo Research rejected the Backend Software Engineer (Research team) application after CV review in Gmail message `19f8a9fec9ff6198`, received 2026-07-23 00:19 CST. The email gives no specific rejection reason, suggests BlueDot Impact as one optional AI-safety development route, and explicitly permits reapplication in 6-12 months. Use the later evidence-based reopen date 2027-01-22.

Money Forward rejected the AI Engineer (AI Agent Platform Development), ERP application at document screening in Gmail message `19f88a06dc2e20fd`, received 2026-07-22 15:00 CST. It gives no candidate-specific reason or reapplication period. Retain the existing Money Forward cooldown through 2027-01-16 rather than inferring an agent-platform, enterprise SaaS, Japanese-language, visa, or location failure.

Multiverse Computing rejected the Senior MLOps Engineer (Training & Inference Optimization) application before interview in Gmail message `19f8f5e0dc1cd651`, received 2026-07-23 22:25 CST. It says other profiles aligned more closely with all aspects of the role but identifies no specific gap or reapplication period. Retain the cooldown through 2027-01-14.

The Exploration Company rejected the Backend Engineer application before interview in Gmail message `19f8ff4d1cb5cc93`, received 2026-07-24 01:10 CST. It says the company chose other candidates from a strong applicant group and provides no candidate-specific reason or reapplication period. Retain the cooldown through 2027-01-19.

METR rejected the application after background review in Gmail message `19f8fffc82891a72`, received 2026-07-24 01:22 CST. The result email gives no specific gap and does not repeat the role title; exact prior receipt `19f76bdbb19f0140` and the workspace's single known METR application support mapping it to Member of Technical Staff, Evaluation Execution. Retain the cooldown through 2027-01-19.

DatologyAI rejected the Software Engineer, Infrastructure application after resume review in Gmail message `19f90595379f2017`, received 2026-07-24 03:00 CST. It gives no specific gap but explicitly recommends waiting at least 12 months before reapplying. That employer instruction overrides the prior six-month freeze: do not reapply before 2027-07-24.

Payrails operationally rejected the Senior Backend Engineer application before interview in Gmail message `19f8fab991baea05`, received 2026-07-23 23:50 CST. The company framed the closure as a hiring pause while it recalibrates the role scope, disclaimed any judgment about the candidate's qualifications, and retained the application for possible future matching. Because there is no active role or next step, record this as a soft rejection rather than a process hold. Retain the cooldown through 2027-01-19.

Magentic closed the Back-end Engineer application before interview in Gmail message `19f9344af0a58d5d`, received 2026-07-24 16:36 CST. The company said the position had been filled, suggested watching for future roles, and provided no candidate-specific feedback or reapplication period. Treat this as an application-review rejection rather than evidence of a technical, experience, visa, language, location, or compensation gap. Retain the existing cooldown through 2027-01-17.

Optiver rejected the Software Engineer - Research Infrastructure application before interview in Gmail message `19f94ac0658ffbe0`, received 2026-07-24 23:08 CST. It cited high candidate volume, said it could not provide individual feedback, and imposed no reapplication period. The invitation to watch future openings is generic closure language, not an active next step. Retain the existing cooldown through 2027-01-18 rather than inferring a quantitative-finance, C++, infrastructure-scale, seniority, visa, language, location, or compensation cause.

JustPlay GmbH rejected the Developer Experience Engineer application before interview in Gmail message `19fa261a0131e5f6`, received 2026-07-27 15:02 CST. It says the company decided to move forward with other candidates but gives no candidate-specific gap or reapplication period. Retain the existing cooldown through 2027-01-19 rather than inferring a multi-tenant GKE, Istio, ArgoCD, Helm/Kustomize, seniority, visa, language, location, or compensation cause.

QuantCo rejected the Software Engineer application before interview in Gmail message `19fa462848f27e48`, received 2026-07-28 00:22 CST, nine calendar days after submission. It says other candidates' backgrounds and experience aligned more closely, cites high application volume, and declines personalized feedback. The decision applies to all roles applied for, while the workspace records one QuantCo application. It states no reapplication period; retain the cooldown through 2027-01-19 without inferring a Python, data-integration, consulting, visa, language, location, education, or compensation cause.

Preference Model rejected the Member of Technical Staff - Software Engineering Capabilities application before interview in Gmail message `19fa477ebc98d818`, received 2026-07-28 00:45 CST, nine calendar days after submission. It cites a tremendous volume of strong candidates, gives no candidate-specific gap or reapplication period, and encourages future applications. Treat that invitation as future-facing closure language rather than an active next step, and retain the cooldown through 2027-01-19 without inferring a coding-agent evaluation, systems, compiler, seniority, visa, location, or compensation cause.

### Process holds, not completed applications

- Sim and Photoroom: repeated Ashby spam-filter failure; no success receipt. Do not retry without another official channel.
- OpenArt: application was intentionally stopped at the user's request.
- HENNGE: Admission Challenge registration blocked by reCAPTCHA; wait for a recruiter or alternate route.
- Spellbrush: final submission was blocked by the YC weekly limit and then skipped by the user; do not retry the YC route.
- David AI: the `support@withdavid.ai` email attempt was explicitly rejected as the wrong inbox by Iqbal from Babel Audio. The confirmed YC `Send` attempt then hit the platform's five-applications-per-week limit; the job remained `Apply` and Inbox created no conversation. Neither route is a completed application, no company freeze exists, and both `official_email` and `yc_work_at_a_startup` are held until a valid route becomes available or the YC quota resets.
- Panoptive (now AgentHub): indexed Founding Engineer page is stale; the current company page has zero jobs. No submission and no freeze.
- Anara: the official careers route now leads to the current Software Engineer, Product Ashby page. The exact role meets the visa and English-only language rules, and the official form was submitted successfully on 2026-07-19 after controlled-field repair. The Ashby success page is the authoritative receipt; no separate confirmation email had arrived at the immediate check. Freeze Anara through 2027-01-19.
- PayPay group: PayPay Card was submitted and rejected; exclude both PayPay and PayPay Card through 2027-07-18.
- Notify and Cardboard: live role pages were confirmed closed on 2026-07-19. No application was submitted and no company freeze was created.

## Application sequencing

1. **Developer-experience resume:** Adaptive ML. Lead with yallm/JupyMCP API contracts, tests, docs, provider compatibility, and the researcher's path from local experiment to reproducible run.
2. **ML-platform resume:** AGI Inc. and Sygaldry. Lead with the 9 CPU + 2 GPU node environment, A800/H800 work, SGLang/vLLM/KTransformers, reproducible benchmarks, structured triage, and researcher tooling.
3. **Agent-runtime resume:** Applied Compute remains active; Preference Model is now closed after application review. For future comparable roles, lead with SwarmX trace/replay, JupyMCP executable environments, yallm protocol tracing, xcc validation harnesses, and explicit sandbox/evaluator design. Do not claim microVM production experience.
4. **Applied-agent resume:** Seamflow, Dust, and Scope AI. Lead with end-to-end Python/TypeScript/Rust delivery, tool calling, traces, evals, and failure analysis.
5. After those eight, use referrals for HUD, Thinking Machines, Anthropic, Neara, and Pluralis rather than sending generic cold applications. Periodic Labs was submitted through its stronger newly identified Product Engineer route on 2026-07-19.

## Two-week research loop

- Every new job enters one of four states: `hard_pass`, `sponsorship_confirm`, `frozen`, or `process_hold`.
- Before tailoring, search the company name in `targets.md` and the application queue, then calculate the six-month reopen date.
- Save the exact sentence that proves visa/work-permit support and the exact sentence that proves language eligibility.
- If a role page only asks “will you require sponsorship?” that is **not** evidence the employer provides it.
- If an ATS hosts several attractive roles, score them first and submit only the single strongest one.
- Refresh live status immediately before final submission; several roles in the earlier scan closed within days.
