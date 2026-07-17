# Global visa/relocation job priority sort - 2026-07-08

Scope: derived from `global-visa-relocation-job-scan-2026-07-08.csv`; the raw scan is unchanged.

Important calibration: `first_screen_probability_pct` means my estimate for getting a first recruiter/hiring-team screen or otherwise entering effective review. It is not an offer probability.

Urgency is inferred from role source, company stage, and likely rolling hiring behavior. I did not treat these as verified application deadlines unless the raw source already contained such a signal.

## Sorting rule

- `priority_score_100` weights fit most heavily, then urgency, then estimated first-screen chance.
- Existing process state can override score: n8n is marked skip because it was rejected on 2026-07-07; Mistral FDE is marked same-company pending because a different Mistral role was already submitted and confirmed by Lever email on 2026-07-03.
- US frontier-lab roles can have high fit and low success at the same time; those are marked referral/recruiter-first rather than cold-apply-first.
- India-only or unclear-location roles are not allowed to outrank stronger US/EU/Japan relocation routes without recruiter confirmation.

## Apply today / fastest-moving high-fit targets

| rank | company | role | location | action | urgent | fit | screen % | why now |
|---:|---|---|---|---|---:|---:|---:|---|
| 1 | Browser Use | [Infra god](https://www.workatastartup.com/jobs/79630) | San Francisco, CA, US | apply_today | 5.0 | 5.0 | 11 | Browser-agent infrastructure, execution reliability, tool use, and debugging are directly on wedge. |
| 2 | Allus AI | [Founding AI Agent Engineer](https://www.workatastartup.com/jobs/92048) | Cupertino, CA, US / Atlanta, GA, US / Remote (CA, US; GA, US) | apply_today | 5.0 | 5.0 | 10 | Founding AI Agent Engineer is directly aligned with agent runtime/tooling/eval surface. |
| 3 | Sim | [Software Engineer, Agents](https://www.workatastartup.com/jobs/90877) | San Francisco, CA, US | apply_today | 5.0 | 5.0 | 9 | Software Engineer, Agents is an obvious match for agent systems and runtime tooling. |
| 4 | Revamp | [Founding Engineer - AI infra & Data Pipeline](https://www.workatastartup.com/jobs/78257) | San Francisco, CA, US | apply_today | 5.0 | 4.8 | 10 | AI infra and data pipeline role matches model-serving reliability, traces, and data infra. |
| 5 | Unsiloed AI | [Founding Software Engineer - Backend and Infrastructure](https://www.workatastartup.com/jobs/87605) | San Francisco, CA, US | apply_today | 5.0 | 4.7 | 10 | Backend and infrastructure founding role is close to platform/runtime reliability wedge. |
| 6 | AnswerThis | [AI agent orchestration](https://www.workatastartup.com/jobs/87988) | San Francisco, CA, US / Remote | apply_today | 4.8 | 4.8 | 9 | AI agent orchestration is directly aligned with runtime, workflow, trace/debug, and tool-call inspection evidence. |

## Apply this week or prepare referral/recruiter path

| rank | company | role | location | action | urgent | fit | screen % | why now |
|---:|---|---|---|---|---:|---:|---:|---|
| 7 | ParadeDB | [Distributed Systems Engineer — Postgres Platform](https://www.workatastartup.com/jobs/74019) | San Francisco, CA, US / Remote (US; CA) | apply_after_tailored_resume | 4.7 | 4.6 | 8 | Distributed systems/Postgres platform matches systems, infra, and debugging evidence. |
| 8 | Luminal | [Senior Compiler Engineer](https://www.workatastartup.com/jobs/94688) | San Francisco, CA, US | apply_after_tailored_resume | 4.8 | 4.6 | 6 | Compiler role connects to xcc/compiler evidence plus systems engineering. |
| 9 | Prodigal | [AI Agent Engineer](https://www.workatastartup.com/jobs/78108) | Mountain View, California | apply_after_tailored_resume | 4.5 | 4.5 | 8 | AI Agent Engineer maps to agent orchestration and tool-call reliability. |
| 10 | Reducto | [LLM/ML Engineer (Inference)](https://www.workatastartup.com/jobs/71707) | San Francisco, CA, US | apply_after_tailored_resume | 4.8 | 4.3 | 7 | LLM/ML inference maps to serving reliability and eval/observability story. |
| 11 | docker | [Staff Software Engineer, Agentic Platform](https://jobs.ashbyhq.com/docker/348e2a4c-f794-4106-8c36-bb313ff15819) | Seattle, WA | skip_existing_rejection | 4.2 | 5.0 | 0 | Rejected 2026-07-14 because Docker is not currently hiring for this role in the candidate's area; preserve the technical fit and location-policy lesson, but do not reapply. |
| 12 | DeepAware AI | [AI/ML Engineer](https://www.workatastartup.com/jobs/79913) | San Francisco, CA, US / Remote | apply_after_tailored_resume | 4.7 | 4.2 | 8 | AI/ML role with likely systems/reliability needs; less explicit agent/devtools wording. |
| 13 | Spellbrush | [AI Infrastructure Engineer](https://www.workatastartup.com/jobs/63491) | Tokyo, JP / San Francisco, CA, US / Remote (Tokyo, JP; San Francisco, CA, US) | apply_after_tailored_resume | 4.3 | 4.5 | 8 | AI infrastructure role matches training/serving pipeline and reliability evidence. |
| 14 | Deepnote | [Software Engineer](https://www.workatastartup.com/jobs/16134) | Prague / Remote | apply_after_tailored_resume | 4.0 | 4.2 | 11 | Developer notebook/product platform aligns with Jupyter/MCP/devtools evidence. |
| 15 | David AI | [Senior Backend Engineer](https://www.workatastartup.com/jobs/79945) | San Francisco, CA, US | apply_after_tailored_resume | 4.7 | 4.1 | 8 | Senior backend for AI startup can use platform/runtime and reliability evidence. |
| 16 | Hennge | [Senior Software Engineer (Backend & Infrastructure)](https://relocate.me/japan/tokyo/hennge/senior-software-engineer-backend-infrastructure-10241) | Japan, Tokyo | apply_after_tailored_resume | 3.2 | 4.2 | 15 | Backend & infrastructure in Japan maps well to platform/cloud/security story. |
| 17 | Kalpa Labs | [Founding ML Research Engineer - Training Infrastructure](https://www.workatastartup.com/jobs/87185) | San Francisco, CA, US | apply_after_tailored_resume | 4.5 | 4.5 | 6 | Training infrastructure maps to GPU/HPC/eval harness work. |
| 18 | Porter | [Staff Infrastructure Engineer](https://www.workatastartup.com/jobs/61258) | New York, NY, US | apply_after_tailored_resume | 4.2 | 4.4 | 8 | Staff infrastructure at deployment/platform company fits cloud infra and devtools. |
| 19 | Flatt Security | [Senior Software Engineer - Policy Platform Engineering](https://japan-dev.com/jobs/flatt-security-senior-software-engineer---policy-platform-engineering-yunu42) | Tokyo | apply_after_tailored_resume | 3.0 | 4.3 | 14 | Policy/platform/security engineering fits sandboxing, isolation, and developer platform story. |
| 20 | Capitol AI | [Software Engineer - Infrastructure](https://www.workatastartup.com/jobs/92029) | Washington, DC, US / Remote (US) | apply_after_tailored_resume | 4.4 | 4.1 | 8 | Infrastructure in AI product company can use trace/replay and reliability evidence. |
| 21 | Omnistrate | [Platform Engineer [US]](https://www.workatastartup.com/jobs/79259) | US / Remote (US) | apply_after_tailored_resume | 4.0 | 4.4 | 8 | Platform engineering maps to cloud infra, service reliability, and developer tooling. |
| 22 | Moneytree | [Data Infrastructure Engineer](https://japan-dev.com/jobs/moneytree-data-infrastructure-engineer-lsel5c) | Remote | apply_after_tailored_resume | 3.0 | 4.2 | 14 | Data infrastructure maps to pipeline reliability and backend/platform evidence. |
| 23 | ZeroEntropy | [Founding Engineer](https://www.workatastartup.com/jobs/74407) | San Francisco, CA, US | secondary_batch | 4.6 | 4.0 | 7 | Founding engineer can fit if search/retrieval/runtime infra is central. |
| 24 | sfcompute | [Tooling Engineer](https://jobs.ashbyhq.com/sfcompute/2f72be9e-cdea-4a82-bf73-a1809053f329) | San Francisco, CA | apply_after_tailored_resume | 4.0 | 4.7 | 6 | Tooling for compute/GPU infrastructure is close to HPC/GPU/devtools evidence. |
| 25 | Openmart | [Founding Engineer (Backend)](https://www.workatastartup.com/jobs/67624) | Foster City, CA, US | secondary_batch | 4.4 | 3.9 | 8 | Backend founding role can fit if data/infrastructure heavy. |
| 26 | resolve ai | [Staff+ Software Engineer - Backend](https://jobs.ashbyhq.com/resolve%20ai/ed7c8fa4-1412-4de7-9249-83b39c355203) | San Francisco | referral_or_recruiter_first | 4.2 | 4.6 | 5 | Backend platform for AI agent/product company; good fit if work includes orchestration, traces, reliability. |
| 27 | Multiverse Computing | [Senior MLOps Engineer (Training & Inference Optimization)](https://relocate.me/spain/san-sebastian/multiverse-computing/senior-mlops-engineer-training-inference-optimization-10243) | Spain, San Sebastian | apply_after_tailored_resume | 3.0 | 4.4 | 12 | MLOps training/inference optimization is close to serving reliability and GPU/HPC evidence. |
| 28 | CTGT | [Machine Learning Engineer: LLM Interpretability & Systems](https://www.workatastartup.com/jobs/92244) | San Francisco, CA, US | apply_after_tailored_resume | 4.4 | 4.2 | 6 | LLM interpretability and systems fits eval/research tooling if engineering-heavy. |
| 29 | Synspective | [Cloud Infrastructure Engineer](https://japan-dev.com/jobs/synspective-cloud-infrastructure-engineer-x026bz) | Tokyo | apply_after_tailored_resume | 3.0 | 4.2 | 13 | Cloud infrastructure fits Kubernetes/cloud/GPU-ish platform reliability evidence. |
| 30 | Antigen | [Infrastructure Engineer](https://www.workatastartup.com/jobs/93218) | San Francisco, CA, US | secondary_batch | 4.4 | 4.0 | 7 | Infrastructure role is aligned, but agent/eval link is less explicit. |

## Secondary batch

| rank | company | role | location | action | urgent | fit | screen % | why now |
|---:|---|---|---|---|---:|---:|---:|---|
| 31 | PayPay Card | [Platform Engineer](https://japan-dev.com/jobs/paypay-card-platform-engineer-apypf9) | Remote | apply_after_tailored_resume | 3.0 | 4.1 | 13 | Platform engineer role fits backend/cloud/platform reliability. |
| 32 | Spark | [Software Engineer, Full Stack - Founding Team](https://www.workatastartup.com/jobs/73632) | San Francisco, CA, US | secondary_batch | 4.7 | 3.6 | 7 | Founding full-stack has some product/build velocity fit but less infra depth. |
| 33 | Photonium | [Founding ML Engineer](https://www.workatastartup.com/jobs/79020) | New York, NY, US | secondary_batch | 4.4 | 4.0 | 6 | Founding ML role fits if infra/eval heavy, but may expect stronger model research/product ML. |
| 34 | Money Forward | [Senior Backend Engineer (ID infrastructure)](https://japan-dev.com/jobs/money-forward-senior-backend-engineer-id-infrastructure-5hsf96) | Tokyo | apply_after_tailored_resume | 3.0 | 4.0 | 13 | ID infrastructure backend has platform/security/reliability surface. |
| 35 | Dataleap | [Founding Engineer](https://www.workatastartup.com/jobs/89634) | San Francisco, CA, US | secondary_batch | 4.3 | 3.9 | 7 | Founding engineer likely data/backend fit, but details need confirmation. |
| 36 | anthropic | [Research Engineer, Code RL (Reinforcement Learning)](https://job-boards.greenhouse.io/anthropic/jobs/5254364008) | San Francisco, CA | referral_or_recruiter_first | 4.0 | 5.0 | 2 | Code RL, task environments, verifiers, sandboxed developer tools: best conceptual match. |
| 37 | Rapyuta Robotics | [Software Engineer - Distributed Intelligence](https://japan-dev.com/jobs/rapyuta-robotics-software-engineer---distributed-intelligence-j3fgno) | Tokyo | apply_after_tailored_resume | 2.9 | 4.2 | 12 | Distributed intelligence maps to distributed systems, robotics, and inference infrastructure. |
| 38 | Closure | [Founding AI Engineer](https://www.workatastartup.com/jobs/78903) | New York, NY, US / Remote (San Francisco, CA, US; New York, NY, US; IL) | secondary_batch | 4.1 | 4.0 | 7 | Founding AI Engineer likely agent/workflow adjacent but details unknown. |
| 39 | twelve-labs | [Senior Backend Software Engineer, Tools & Agents](https://jobs.ashbyhq.com/twelve-labs/9e6a5509-db78-4a04-a493-897d9dd9a6be) | San Francisco | apply_after_tailored_resume | 3.8 | 4.6 | 5 | Tools & Agents backend role closely matches agentic application layer and async orchestration. |
| 40 | NOSO LABS | [Founding Engineer](https://www.workatastartup.com/jobs/79690) | San Francisco, CA, US | secondary_batch | 4.4 | 3.7 | 7 | Founding engineer broad fit; need inspect work surface before prioritizing. |
| 41 | Vooma | [AI Software Engineer](https://www.workatastartup.com/jobs/60818) | San Francisco, CA, US / Palo Alto, CA, US | secondary_batch | 4.2 | 3.8 | 7 | AI software role likely workflow/product heavy; infra link needs probing. |
| 42 | datologyai | [Software Engineer, Infrastructure](https://jobs.ashbyhq.com/datologyai/a61a442c-e640-4542-be68-984f99369ec5) | Redwood City | apply_after_tailored_resume | 3.8 | 4.5 | 5 | Data/infrastructure for ML training maps to GPU/data pipeline and reproducibility evidence. |
| 43 | Solva | [Founding Engineer](https://www.workatastartup.com/jobs/81385) | New York, NY, US | secondary_batch | 4.3 | 3.7 | 7 | Founding engineer broad fit; needs technical surface confirmation. |
| 44 | periodic-labs | [ML Systems Engineer](https://jobs.ashbyhq.com/periodic-labs/d9180228-c113-4d5f-a4d6-793994e50b7c) | Menlo Park | referral_or_recruiter_first | 4.0 | 4.6 | 3 | ML systems role matches infrastructure, reproducibility, and model-serving reliability. |
| 45 | Autify | [Senior Software Engineer, Backend (Web No-Code, TMX)](https://japan-dev.com/jobs/autify-senior-software-engineer-backend-web-no-code-tmx-a3d2yx) | Tokyo | apply_after_tailored_resume | 2.9 | 4.0 | 12 | No-code/testing backend can use workflow, reliability, and developer-tooling evidence. |
| 46 | Structured AI | [Founding Engineer](https://www.workatastartup.com/jobs/85823) | New York, NY, US | secondary_batch | 4.1 | 3.8 | 7 | Founding engineer at AI company; likely adjacent but not enough JD specificity. |
| 47 | Infinite | [Founding Engineer](https://www.workatastartup.com/jobs/72981) | San Francisco, CA, US | secondary_batch | 4.2 | 3.7 | 7 | Founding engineer broad fit; details needed. |
| 48 | 14.ai | [Founding engineer](https://www.workatastartup.com/jobs/77277) | San Francisco, CA, US | secondary_batch | 4.2 | 3.7 | 7 | Founding engineer at AI company likely adjacent, but details unknown. |
| 49 | Legionfarm | [AI Product Engineer](https://www.workatastartup.com/jobs/71028) | San Francisco, CA, US / London, England, GB / Remote | secondary_batch | 4.3 | 3.6 | 7 | AI Product Engineer can fit if it includes agent workflows; otherwise product/app layer. |
| 50 | profound | [Software Engineer, Backend](https://jobs.ashbyhq.com/profound/043bb5b3-3f78-45d8-a115-fb10f4ed3b09) | New York, New York | apply_after_tailored_resume | 4.0 | 4.2 | 5 | Backend role near AI workflows/data products; useful platform story but less explicit agent/runtime language. |
| 51 | SID | [Research Engineer](https://www.workatastartup.com/jobs/94626) | San Francisco, CA, US | secondary_batch | 4.2 | 4.0 | 5 | Research engineer can fit if systems/evals, but may screen for research pedigree. |
| 52 | Drillbit | [Staff Software Engineer, AI](https://www.workatastartup.com/jobs/85663) | Austin, TX, US | secondary_batch | 4.0 | 4.0 | 6 | Staff AI software role has AI infra overlap but seniority/product specifics unclear. |
| 53 | Rokken | [Infrastructure Engineer](https://japan-dev.com/jobs/rokken-infrastructure-engineer-rewsyq) | Osaka | apply_after_tailored_resume | 2.8 | 4.0 | 12 | Infrastructure engineer maps to cloud/platform story. |
| 54 | AlpacaTech | [Senior Data Engineer](https://japan-dev.com/jobs/alpacatech-mid-level-to-senior-data-engineer-7tqeuj) | Tokyo | apply_after_tailored_resume | 2.8 | 4.0 | 12 | Senior data engineering matches data pipeline/reliability evidence. |
| 55 | Axelspace | [Cloud Engineer (AWS Engineer)](https://japan-dev.com/jobs/axelspace-satellite-cloud-infrastructure--devops-engineer-79q0uh) | Tokyo | apply_after_tailored_resume | 2.8 | 4.0 | 12 | Cloud/AWS engineering maps to platform reliability and infra evidence. |
| 56 | Atlas | [Founding Applied AI Engineer](https://www.workatastartup.com/jobs/75881) | San Francisco, CA, US | secondary_batch | 4.2 | 3.8 | 6 | Applied AI engineer can use agent/workflow evidence, but may be app/product heavy. |
| 57 | Mount | [Founding AI Engineer, Underwriting & AI Risk](https://www.workatastartup.com/jobs/92794) | San Francisco, CA, US | secondary_batch | 4.1 | 3.8 | 6 | AI underwriting/risk has evaluation angle, but domain/product depth may dominate. |
| 58 | ProhostAI | [Founding Engineer, Full Stack](https://www.workatastartup.com/jobs/68411) | San Francisco, CA, US / Remote (US) | secondary_batch | 4.2 | 3.5 | 7 | Full-stack founding role has AI workflow overlap but less infra depth. |
| 59 | ExaWizards | [【Tech Lead】Platform QA Engineer (exaBase Studio)](https://japan-dev.com/jobs/exawizards-exabase-studioplatform-qa-engineer-techlead-9mzdja) | Tokyo | apply_after_tailored_resume | 2.8 | 4.0 | 11 | Platform QA/evaluation for AI studio can map to eval harness, traceability, and reliability. |
| 60 | Mujin | [Senior Backend Software Engineer (C++)](https://japan-dev.com/jobs/mujin-senior-backend-software-engineer-c-9x7pw6) | Tokyo | apply_after_tailored_resume | 2.8 | 4.0 | 11 | C++ backend and robotics platform fit systems evidence. |
| 61 | Deeptrace | [Founding Engineer](https://www.workatastartup.com/jobs/90890) | San Francisco, CA, US / Palo Alto, CA, US | secondary_batch | 4.0 | 3.8 | 6 | Founding engineer at AI/security-ish company may fit trace/eval if technical surface aligns. |
| 62 | ZooKeep | [Backend Lead Developer - Django](https://japan-dev.com/jobs/zookeep-backend-lead-developer---django-dxq566) | Remote | secondary_batch | 2.8 | 3.8 | 12 | Django backend lead can use Python/backend evidence, less AI infra. |
| 63 | Theorem | [Systems Engineer](https://www.workatastartup.com/jobs/83838) | San Francisco, CA, US | secondary_batch | 3.8 | 4.1 | 5 | Systems engineer has systems fit but unclear agent/infra surface. |
| 64 | Crustdata | [Founding ML Engineer (India)](https://www.workatastartup.com/jobs/92052) | Bengaluru, KA, IN / Bengaluru, Karnataka, IN | recruiter_confirm_location_first | 3.6 | 4.0 | 6 | Founding ML Engineer has data/agent-adjacent surface, but India location makes this a confirm-before-invest target. |
| 65 | NABLA Mobility | [Machine Learning / Algorithm Specialist](https://japan-dev.com/jobs/nabla-mobility-engineering-scientist-ay9mrg) | Tokyo | secondary_batch | 2.8 | 4.0 | 10 | ML/algorithm role has AI/ML fit; less platform/devtools. |

## Deprioritize / do not cold-apply first

| rank | company | role | location | action | urgent | fit | screen % | why now |
|---:|---|---|---|---|---:|---:|---:|---|
| 77 | Catawiki | [Senior Backend Software Engineer](https://relocate.me/portugal/lisbon/catawiki/senior-backend-software-engineer-9677) | Portugal, Lisbon | secondary_batch | 2.8 | 3.5 | 10 | Backend engineering fit, but not AI infra/devtools. |
| 78 | PayPay Securities | [Backend Engineer](https://japan-dev.com/jobs/paypay-securities-backend-engineer-ljuyvo) | Remote | secondary_batch | 2.6 | 3.5 | 10 | Backend role, fintech domain; less AI infra. |
| 79 | Mercari | [Software Engineer, Machine Learning Leader(Mercari Hallo)](https://japan-dev.com/jobs/mercari-software-engineer-machine-learning-leader-mercarihrmercari-hallo-pnntfx) | Tokyo | secondary_batch | 2.6 | 3.8 | 8 | ML leader role has ML/platform link but leadership/seniority risk. |
| 80 | Picnic | [Senior Software Engineer - Logistics](https://relocate.me/netherlands/amsterdam/picnic/senior-software-engineer-logistics-10261) | Netherlands, Amsterdam | secondary_batch | 2.7 | 3.5 | 9 | Logistics backend has systems fit but not AI/agent/devtools. |
| 81 | TableCheck | [Principal Ruby Engineer - Core Platform](https://japan-dev.com/jobs/tablecheck-principal-ruby-engineer---core-platform-gxqfcr) | Tokyo | secondary_batch | 2.7 | 3.4 | 9 | Core platform backend fit exists, but Ruby principal role is not ideal. |
| 82 | openai | [Senior+ Software Engineer - Research Platform, Consumer Devices](https://jobs.ashbyhq.com/openai/6d9925f4-3d0a-4710-8304-032d0080d12d) | San Francisco | referral_only_stretch | 3.8 | 4.5 | 1 | Research platform/devices infra can use reproducible tooling and platform reliability evidence. |
| 83 | thinkingmachines | [Software Engineer, Full Stack, Tinker](https://job-boards.greenhouse.io/thinkingmachines/jobs/5290314008) | San Francisco | referral_only_stretch | 3.8 | 4.3 | 1 | Tinker developer platform is relevant, but listed role is full-stack and likely extremely selective. |
| 84 | Sapling.ai | [Fullstack Engineer](https://www.workatastartup.com/jobs/15995) | San Francisco, CA / Los Angeles, CA, US / Remote (US; CA) | deprioritize | 3.8 | 3.4 | 6 | Fullstack AI product fit, but less infra/runtime specific. |
| 85 | Stripe | [Machine Learning Engineer, Identity](https://www.workatastartup.com/jobs/47050) | San Francisco / Remote | referral_only_stretch | 4.0 | 3.6 | 2 | ML identity has model/data reliability overlap but less agent/platform specificity. |
| 86 | PAX Markets | [Founding Software Engineer](https://www.workatastartup.com/jobs/76181) | Redwood City, CA, US | deprioritize | 3.9 | 3.4 | 5 | Founding SWE in markets/finance is less aligned with AI infra wedge. |
| 87 | DoorDash | [Software Engineer, Distributed Databases](https://www.workatastartup.com/jobs/46703) | Remote | referral_only_stretch | 3.2 | 4.1 | 3 | Distributed databases match systems evidence, but not agent/AI infra. |
| 88 | Apprentice Health | [Software Engineer II](https://www.workatastartup.com/jobs/15807) | Boston, MA / Remote | deprioritize | 3.8 | 3.3 | 6 | Software engineering fit, but healthcare product domain is not the core wedge. |
| 89 | ramp | [Applied AI Engineer](https://jobs.ashbyhq.com/ramp/d204e136-2749-42de-82b4-88a0dd352090) | New York, NY (HQ) | referral_only_stretch | 3.8 | 3.7 | 2 | Applied AI is relevant, but Ramp likely favors production fintech/product AI evidence. |
| 90 | item | [Product Engineer](https://www.workatastartup.com/jobs/88275) | San Francisco, CA, US | deprioritize | 4.0 | 3.0 | 5 | Product Engineer is likely too app/product oriented for current wedge. |
| 91 | Scott AI | [Product Engineer](https://www.workatastartup.com/jobs/92903) | New York, NY, US / San Francisco, CA, US | deprioritize | 3.8 | 3.1 | 5 | Product Engineer likely app/product heavy, not infra/system wedge. |
| 92 | Alpaca | [Senior Software Engineer - Payments & Treasury](https://japan-dev.com/jobs/alpaca-senior-software-engineer---payments--treasury-uewzks) | Tokyo | deprioritize | 2.6 | 3.5 | 8 | Payments/treasury backend is solid SWE but not target wedge. |
| 93 | Visual Alpha | [Senior Software Engineer](https://japan-dev.com/jobs/visual-alpha-senior-software-engineer-dxw8c7) | Tokyo | deprioritize | 2.5 | 3.4 | 9 | General senior SWE, not target wedge. |
| 94 | Jamm | [Backend Developer](https://japan-dev.com/jobs/jamm-backend-developer-n7o3sk) | Tokyo | deprioritize | 2.5 | 3.4 | 9 | Backend developer but weak AI/platform signal. |
| 95 | Woodstock | [Back-End Engineer (Junior)](https://japan-dev.com/jobs/woodstock-back-end-engineer-junior-r3qmn2) | Tokyo | deprioritize | 2.5 | 3.2 | 10 | Junior backend is not aligned with senior/infra positioning. |
| 96 | Pleap | [Backend Engineer / バックエンドエンジニア](https://japan-dev.com/jobs/pleap-backend-engineer---zd6exv) | Tokyo | deprioritize | 2.5 | 3.3 | 9 | Backend role but not clearly infra/AI/devtools. |
| 97 | Sony Interactive Entertainment | [Development & Evaluation Engineer (Custom LSI for PlayStation)](https://japan-dev.com/jobs/sony-interactive-entertainment-development-and-evaluation-engineer-for-custom-lsi-for-playstation-vjsb0i) | Tokyo | deprioritize | 2.7 | 3.3 | 7 | Evaluation engineer for custom LSI has validation/systems overlap, but hardware-specific. |
| 98 | andurilindustries | [Flight Software Platform Engineer, Embedded C/C++, Air Dominance & Strike](https://boards.greenhouse.io/andurilindustries/jobs/5086631007?gh_jid=5086631007) | Costa Mesa, CA (OC-00) | deprioritize | 3.5 | 3.5 | 1 | Embedded C/C++ platform has systems overlap, but defense/security context and domain mismatch are major. |
| 99 | Scene | [Senior Software Engineer (Full Stack)](https://japan-dev.com/jobs/scene-senior-software-engineer-full-stack-6l5iwe) | Tokyo | deprioritize | 2.4 | 3.1 | 8 | Full-stack senior role, weak AI infra signal. |
| 100 | Scoville | [Experienced Ruby on Rails Engineer](https://japan-dev.com/jobs/scoville-experienced-ruby-on-rails-engineer-1h808e) | Tokyo | deprioritize | 2.5 | 3.0 | 8 | Ruby on Rails is weakly matched to current AI infra wedge. |
| 101 | Webflow | [Senior Software Engineer](https://www.workatastartup.com/jobs/16181) | San Francisco, CA or Remote (US Only) / Remote | deprioritize | 3.2 | 3.2 | 2 | General SWE role, not AI infra/agent systems. |
| 102 | C Teleport | [Lead Software Engineer (Team Lead) - Billing Squad](https://relocate.me/netherlands/rotterdam/c-teleport/lead-software-engineer-team-lead-billing-squad-10270) | Netherlands, Rotterdam | deprioritize | 2.4 | 2.8 | 6 | Billing squad lead is weakly aligned and management-heavy. |
| 103 | Yummy Future | [Mechanical / Robotics Engineer (Full-Time) – Yummy Future](https://www.workatastartup.com/jobs/60930) | Champaign, IL | deprioritize | 3.5 | 2.4 | 2 | Mechanical/robotics role is outside the main software/AI infra track. |
| 104 | mistral | [Applied AI, Forward Deployed Machine Learning Engineer, Critical and Sovereign Institutions, EMEA](https://jobs.lever.co/mistral/c7b7fdfe-a071-4d62-bc15-7bcdff8067e7) | Paris | same_company_pending_do_not_duplicate_cold_apply | 2.5 | 4.0 | 2 | Applied AI/FDE has ML systems and deployment surface, but less pure research-platform ownership than submitted Mistra... |

## Skip because of existing rejection

| rank | company | role | location | action | urgent | fit | screen % | why now |
|---:|---|---|---|---|---:|---:|---:|---|
| 105 | n8n | [Senior Engineer I-II / Core Workflow Engine / Remote / Europe](https://jobs.ashbyhq.com/n8n/7ab55fc3-dee1-4fe4-aa6f-8c71417850f6) | Berlin Office | skip_existing_rejection | 0.0 | 5.0 | 0 | Workflow engine/orchestration fit remains real. |

## Full sorted CSV

The full 105-row sorted sheet is `global-visa-relocation-job-priority-2026-07-08.csv`.

## Immediate operating rule

Apply in this order: A tier first, then B tier where either the role is exact or a referral/recruiter path exists. Do not spend custom-resume effort on D tier until the A/B queue is exhausted.
