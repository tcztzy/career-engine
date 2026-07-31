---
schema: target.v1
id: google-cloud-professional-services-gpu-ai-infra
title: Google Cloud Platform - Professional Services GPU / AI Infra
kind: team
company: Google Cloud Platform
team: Professional Services
source: internal_referral
stage: screening
outcome: active
decision: pursue
reason_code: fit_strong
status_updated: 2026-07-27
last_event_date: 2026-07-27
last_event: referral_update
last_event_note: Official Google Recruiting email confirmed acceptance of Ian Chen's referral invitation, allowing up to three referred applications within 30 days.
fit_level: strong
priority: high
work_surfaces: [gpu_kernel, ai_infra, google_cloud, kubernetes, professional_services, customer_delivery]
risk_flags: [formal_role_unknown, employment_entity_unknown, gcp_product_depth_gap, kubernetes_depth_gap, customer_project_scope_unclear, location_unconfirmed]
locations: [beijing_china, shanghai_china, shenzhen_china]
next_action: select_referral_roles
privacy: private_stub
---

# Google Cloud Platform - Professional Services GPU / AI Infra

## current status

- 2026-07-27: accepted Ian Chen's official Google referral invitation.
- The accepted invitation allows applications to **up to 3 Google jobs within 30 days**. Applications must use the invitation route and `tcztzy@gmail.com`.
- The referrer will receive high-level application-status updates for one year. A recruiter can later add or remove the referral from an open application.
- Ian's referral note describes an open Google role for a **senior engineer/architect** with strong experience in **infrastructure provisioning, DevOps, and cloud enterprise design**.
- No exact requisition ID, official title, level, location, or application receipt is recorded yet.
- 2026-07-23: recruiter confirmed that the company is Google Cloud Platform.
- A recruiter phone conversation was scheduled for **2026-07-23 15:00 CST (Asia/Shanghai, UTC+8)**, but this record does not yet contain its outcome.
- Original sourcing route: a friend circulated a Professional Services opening seeking a hands-on expert across GPU kernel development, AI infrastructure, cloud, Kubernetes, and customer projects.
- Exact requisition title, level, hiring entity, reporting line, and official JD remain unknown.
- Chinese resume: `/Users/tcztzy/GitHub/resume/resume-cloud-gpu-ai-infra-cn.pdf`
- English resume: `/Users/tcztzy/GitHub/resume/resume-cloud-gpu-ai-infra-en.pdf`

## current hypothesis

This is now an official Google referral route, not a generic networking lead. The referrer's wording strengthens the match around infrastructure provisioning, DevOps, and enterprise cloud design. The broader technical bundle still maps to the user's strongest combined evidence: inspectable CUDA C++ kernel work in `miniprot-rs`, A800/H800 AI workloads, BioNeMo/Evo2 and SGLang/vLLM infrastructure, multi-cloud deployment and diagnosis, and Microsoft customer production support.

The official invitation proves that a Googler referred the user into Google's application system. It does not by itself connect the referral to this exact Professional Services target or identify a requisition. The next decision is therefore which live role or roles should consume the three available referral applications.

## referral evidence

| date | source | observed fact |
| --- | --- | --- |
| 2026-07-27 | Google Recruiting email `19fa23dbea183036` | Ian Chen invited the user to apply and described a senior engineer/architect opening centered on infrastructure provisioning, DevOps, and enterprise cloud design. |
| 2026-07-27 | Google Recruiting email `19fa2476c86c9e52` | Google confirmed the invitation was accepted and granted a 30-day window for up to three referred applications. |

The invitation URLs are intentionally not copied into this note. Open them from the source emails so the referral token remains in Gmail.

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

Before spending a referral slot:

1. Open the accepted-invitation email and inspect current Google roles through its referral link.
2. Shortlist only roles whose minimum qualifications clearly match; compare all candidates before selecting up to three.
3. Prefer the exact infrastructure / DevOps / enterprise-cloud role Ian referenced if it is identifiable and live.
4. Record the requisition ID, official title, level, location, team, job URL, tailored resume, and submission receipt for every application.
5. Ask the recruiter or Ian for the exact requisition if the intended role cannot be identified from the live listings.
