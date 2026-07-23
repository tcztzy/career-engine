---
schema: target.v1
id: google-cloud-professional-services-gpu-ai-infra
title: Google Cloud Platform - Professional Services GPU / AI Infra
kind: team
company: Google Cloud Platform
team: Professional Services
source: recruiter
stage: screening
outcome: active
decision: pursue
reason_code: fit_strong
status_updated: 2026-07-23
last_event_date: 2026-07-23
last_event: recruiter_contact
last_event_note: Recruiter confirmed the company is Google Cloud Platform and scheduled a phone conversation for 2026-07-23 at 15:00 China Standard Time.
fit_level: strong
priority: high
work_surfaces: [gpu_kernel, ai_infra, google_cloud, kubernetes, professional_services, customer_delivery]
risk_flags: [formal_role_unknown, employment_entity_unknown, gcp_product_depth_gap, kubernetes_depth_gap, customer_project_scope_unclear, location_unconfirmed]
locations: [beijing_china, shanghai_china, shenzhen_china]
next_action: attend_recruiter_call
privacy: private_stub
---

# Google Cloud Platform - Professional Services GPU / AI Infra

## current status

- 2026-07-23: recruiter confirmed that the company is Google Cloud Platform.
- Next event: recruiter phone conversation at **2026-07-23 15:00 CST (Asia/Shanghai, UTC+8)**.
- Original sourcing route: a friend circulated a Professional Services opening seeking a hands-on expert across GPU kernel development, AI infrastructure, cloud, Kubernetes, and customer projects.
- Exact requisition title, level, hiring entity, reporting line, and official JD remain unknown.
- Chinese resume: `/Users/tcztzy/GitHub/resume/resume-cloud-gpu-ai-infra-cn.pdf`
- English resume: `/Users/tcztzy/GitHub/resume/resume-cloud-gpu-ai-infra-en.pdf`

## current hypothesis

This is now a high-priority recruiter screen, not a generic networking lead. The technical bundle maps to the user's strongest combined evidence: inspectable CUDA C++ kernel work in `miniprot-rs`, A800/H800 AI workloads, BioNeMo/Evo2 and SGLang/vLLM infrastructure, multi-cloud deployment and diagnosis, and Microsoft customer production support.

The call must still establish whether this is direct Google Cloud Professional Services/Consulting headcount, a contractor or partner role delivering GCP projects, or a recruiter using “Google Cloud Platform” as the customer/project label. Do not infer Google employment until the recruiter states the employing entity and requisition.

## evidence matrix

| role signal | available evidence | strength | boundary |
| --- | --- | --- | --- |
| GPU kernel development | `miniprot-rs` CUDA C++ / Metal / wgpu DP kernels, Rust FFI, H800 benchmark, workload-aware CPU fallback | strong | not a PyTorch/Triton LLM custom operator |
| AI infrastructure | A800/H800, BioNeMo/Evo2, SGLang/vLLM, torchrun, structured logs and failed-run triage | strong | primarily research/open-source infrastructure |
| Google Cloud / cloud | GCP/AWS/Azure environments, cloud GPU workloads, Microsoft Azure support | medium-strong | direct GCP product ownership and customer scale remain unclear |
| Kubernetes | Docker/Kubernetes service deployment, validation, and troubleshooting | medium | no evidence of long-term production GKE platform ownership |
| customer projects | Microsoft customer incidents, iFlytek enterprise platform work, reproduction and escalation loops | medium | full-cycle cloud Professional Services delivery is not yet established |
| hands-on execution | public CUDA/Rust/Python code, benchmark harnesses, GitHub repositories, model artifact | strong | technical reviewer should receive project links |

## recruiter call objective

Leave the call with five facts:

1. Who is the legal employer: Google entity, staffing vendor, consulting partner, or another company delivering a GCP account?
2. What is the official requisition title, level, team name, and hiring manager's technical scorecard?
3. Which work dominates: presales discovery, PoC, migration, GKE platform implementation, GPU performance tuning, production escalation, or resident customer delivery?
4. What do “GPU operator” and “Kubernetes” mean in this team: CUDA/Triton/PyTorch custom ops and GKE architecture, or broader workload deployment and troubleshooting?
5. Which location is real, what travel/onsite load is expected, and what are the interview stages and timing?

## 60-second opening

### Chinese

> 我累计有七年以上的软件开发、技术支持和科研基础设施实践。和这个岗位最贴合的有三块：第一，我在 H800 上实现和调优过 CUDA C++ 批处理 DP kernel，也做了 Rust host/FFI、正确性回归和端到端 workload gate；第二，我长期维护 A800/H800 环境，做过 BioNeMo/Evo2、SGLang/vLLM 和 torchrun 任务的部署、验证与失败排查；第三，我在 Microsoft 支持过 Azure 和 Office 365 客户生产问题，习惯把环境、日志、复现条件和业务影响整理成工程团队能行动的证据。我希望先了解这个岗位在 Google Cloud Professional Services 里的正式归属，以及 GPU、GKE/Kubernetes 和客户交付各自占多大比重。

### English

> I have more than seven years of combined experience across software engineering, customer support, and research infrastructure. The strongest overlap with this role is in three areas. First, I implemented and tuned batched CUDA C++ DP kernels on H800, including Rust host integration, correctness regression, and workload-aware fallback. Second, I operate A800/H800 environments for BioNeMo/Evo2, SGLang/vLLM, and torchrun workloads, with hands-on deployment and failure diagnosis. Third, at Microsoft I supported Azure and Office 365 customer production incidents and learned to turn environment details, logs, reproduction conditions, and business impact into actionable engineering evidence. I would like to understand where this role sits within Google Cloud Professional Services and how it balances GPU engineering, GKE/Kubernetes, and customer delivery.

## questions to ask

### role and employment

- Is this a direct Google Cloud headcount? Which entity would employ the person?
- What is the official role title and level? Is there a requisition ID or official JD?
- Does the team sit in Google Cloud Consulting/Professional Services, Customer Engineering, support, or a partner-delivery organization?

### technical scope

- When the team says GPU operator development, does it mean CUDA/Triton/PyTorch custom operators, inference-engine integration, or workload performance tuning and migration?
- Which GCP surfaces are central: GKE, Compute Engine GPU workloads, Vertex AI, data/ML platform work, or customer-specific infrastructure?
- Is Kubernetes depth measured as application deployment and incident diagnosis, or as production GKE platform architecture and cluster lifecycle ownership?

### customer and operating model

- What does a representative customer project look like from discovery through handoff?
- How much time is customer-facing, onsite, or traveling?
- What would the person need to deliver independently in the first 90 days?
- Which evidence matters most in the next interview: public code, a customer incident story, architecture discussion, or live technical exercises?

## interview positioning

Do not claim to be a full-stack GKE platform owner. Use the narrower and more defensible position:

> I can work from a CUDA kernel and host runtime through H800/A800 workloads, model serving, cloud deployment validation, and customer issue reproduction. GPU kernel engineering and AI infrastructure are my strongest evidence. My Kubernetes experience is hands-on deployment and troubleshooting; I want to calibrate the depth of GKE platform ownership expected in this role.

## next action

Attend the 15:00 recruiter call. Capture the exact employer, requisition, level, team, technical work split, location, interview loop, and the recruiter's wording about any gaps. Update this note immediately after the call before doing deeper GCP preparation.
