---
schema: target.v1
id: didi-ad-simulation-platform
title: Didi - AD Simulation Platform
kind: role
company: Didi Chuxing / 滴滴出行
team: Autonomous Driving - Simulation Platform
role: 仿真云平台研发工程师
source: internal_referral
stage: closed
outcome: interview_failed
decision: closed
reason_code: interview_failed
status_updated: 2026-06-17
last_event_date: 2026-06-17
last_event: interview
last_event_note: 面试失败反馈已确认；保留仿真平台、工程动机和领域迁移教训。
fit_level: medium
priority: none
work_surfaces: [simulation_platform, distributed_systems, gpu_infra, backend_platform]
risk_flags: [motivation_fit, ad_domain_gap, production_backend_depth]
next_action: preserve_learning
privacy: public_safe
---

# Didi (滴滴)

## basic
- name: Didi Chuxing / 滴滴出行
- type: company — team-level (Autonomous Driving — Simulation Platform)
- source: official job board (internal referral via share link)
- current status: closed 2026-06-17 / interview failed
- position: 仿真云平台研发工程师 (JR20260423008)
- HR contact: 陈娟 (alinachen)

## note on scope
- This repo keeps only public-safe company research.
- Private interview/process/self-evaluation notes are kept in a personal knowledge base outside this repo and are intentionally not shown here.

## current hypothesis
- Didi's autonomous-driving simulation team is hiring a senior backend engineer to build a distributed cloud computing platform for large-scale offline simulation workloads.
- The JD reads like a genuinely technical platform role: multi-tenant scheduling, lightweight application framework, heterogeneous computing (CPU/GPU), and inference caching for autonomous-driving DNN models.
- This is not a generic backend CRUD role. The team seems serious about building compute infrastructure for simulation-at-scale.

## what I want to know
- whether this simulation platform team is its own org or embedded inside a larger infra team
- what the team's current stack looks like: K8s? Ray? custom scheduler?
- whether GPU inference caching is a new initiative or an existing system needing improvement
- what the team culture is like — autonomous-driving groups in China tend to operate differently from consumer-facing Didi
- whether this role is expected to be deep in one layer (scheduler, framework, caching) or spread across all

## signals
- evidence:
  - JD explicitly lists: distributed cloud computing, multi-tenant scheduling, application framework, heterogeneous compute, GPU inference caching, DNN offline simulation.
  - "Must have: Python, 1+ year high-performance backend, computer fundamentals (OS, compilers, architecture, networking)."
  - "Nice to have: large-scale distributed systems / PaaS, C++, DNN inference optimization, large-model deployment, GPU architecture/CUDA, autonomous-driving/robotics."
  - Didi Autonomous Driving was founded in 2016, one of the earliest L4 AD companies in China.
  - Simulation platform is described as providing "large-scale cloud simulation computing services" for AD R&D.
  - The team operates in an internal-referral context — the user was connected via someone inside Didi.
- interpretation:
  - The role is genuinely infrastructure-facing, not application CRUD. The JD reads like a serious platform engineering description.
  - The compiler requirement ("computer fundamentals: compilers") is concrete enough that xcc (C11 compiler) is a legitimate signal.
  - Multi-tenant scheduling + heterogeneous compute + inference caching are all specific technical areas with their own challenges.
  - The "large model deployment / DNN optimization / GPU architecture" nice-to-haves mean candidates with production LLM deployment experience (DeepSeek-R1 671B on 8×A100) are plausible fits.
  - Internal-referral sourcing suggests the team is expanding and trusts employee referrals over pure cold applications.
- uncertainty:
  - unclear whether the working language is Chinese-only or mixed with English documentation
  - unclear whether the simulation platform team works directly with AD perception/planning teams or is more isolated
  - Didi as a company has a mixed reputation for engineering culture — the autonomous-driving unit may differ from the main ride-hailing org
  - how much autonomy individual engineers have in architecture decisions is unknown

## company model read
- Didi's core business remains ride-hailing (China, LATAM, Africa, emerging markets).
- Autonomous Driving is a long-term strategic bet, not yet revenue-generating, but Didi has a unique advantage: massive real-world driving data.
- The simulation team's job is to make AD development cheaper and faster by running offline simulation at scale.

## workplace read
- mixed signal overall:
  - Didi is a mature company with established engineering practices — not a startup gamble
  - but China's autonomous-driving scene is competitive (Baidu, Pony.ai, WeRide, Momenta), and teams under pressure may have longer hours
  - internal referral is a positive signal about team growth and hiring standards
  - unclear how Didi's recent business restructuring (ride-haling margin pressure, overseas expansion complexity) affects AD investment

## likely fit read
- stronger fit if: the user wants real platform infrastructure work (distributed systems, scheduling, heterogeneous compute, GPU caching) in a driving-application context where the problems are concrete
- weaker fit if: the user wants a pure autonomous-driving algorithms role, a Western-style remote/async workplace, or a startup-like environment

## interview angles to test
- Ask how the simulation platform team is structured: is there a separate scheduler team, framework team, caching team, or does one backend team own it all?
- Ask what the current inference caching solution looks like — is it a Redis-like cache, a dedicated GPU-sharing layer, or something custom?
- Ask how the team handles multi-tenancy: is it namespace-based, quota-based, or a custom hierarchical scheduler?
- Ask what the pain point is: too many simulation tasks, not enough GPU, or poor resource utilization?
- Ask about the team's relationship with the AD perception/planning teams — do they act as internal platform/SRE or as infrastructure product owners?
- Ask what went wrong before that the team is now trying to fix.

## process signal read
- date: 2026-05-15
- stage: 用人部评估 (hiring department evaluation) — rejected pre-interview, then reopened through referral clarification, then closed after interview failure
- stated reason: "暂无合适人选岗位" (no suitable position/candidate match)
- HR: 陈娟 (alinachen)
- channel: internal referral — the referrer received a standard rejection notice with CNPS satisfaction survey
- update:
  - Referral follow-up surfaced the real concern: the hiring side worried that a PhD candidate may prefer research over engineering.
  - The concern was not a hard technical mismatch. It was a positioning gap: the resume did not make the user's engineering motivation and engineering delivery evidence explicit enough.
  - After the referral clarified this point, the process moved into interview stage.
  - Updated 2026-06-17: interview failure is now the confirmed outcome. Keep the earlier reopen signal as process history, not current status.
- assessment:
  - Rejection happened after 简历评估 (resume screening) → 用人部评估 (hiring team eval), which means the resume made it past the first HR screen but failed at the hiring team's review.
  - This was a resume-positioning wall, not necessarily a capability wall.
  - The highest-priority interview risk is now motivational fit: the user must directly show that the desired work is platform engineering, not research continuation.
  - Secondary risks remain:
    1. **Experience depth mismatch**: the JD asks for "1+ year high-performance backend" and the role is senior — the user's resume may not show enough production backend/ops experience specifically in distributed systems or cloud platforms, despite strong adjacent skills.
    2. **Domain gap**: the role is about autonomous-driving simulation workflows. The user has adjacent AI infra / GPU / tooling experience, but not direct AD simulation background.
- uncertainty:
  - how much the hiring manager still worries about PhD-to-engineering motivation after referral clarification
  - whether the team will screen mostly for production distributed-systems depth, AD simulation domain depth, or general systems ability
  - whether the user's compiler/xcc work will be read as low-level systems strength or as a signal away from platform delivery

## prior hypothesis update
- The earlier "closed" decision was too pessimistic. The process reopened because the internal referral could clarify intent that the resume failed to convey.
- The core interview thesis should be: the PhD background adds problem-framing and systems rigor, but the user's current preference is engineering platforms: scheduling, runtime, caching, observability, reproducibility, and reliability.
- The user should not lead with research identity. Lead with engineering artifacts, tradeoffs, debugging loops, and shipped/usable systems.

## post-interview outcome - 2026-06-17 interview failed
- result: interview failed.
- direct evidence:
  - The user has confirmed that this process did not pass the interview stage.
- interpretation:
  - The role remains a useful learning artifact because the work surface was real platform engineering: distributed simulation cloud, multi-tenant scheduling, heterogeneous compute, and inference caching.
  - The failure should not be recorded as "not technical enough" unless more evidence appears. The already-known risks were motivation fit, AD simulation domain gap, and production backend depth.
- lesson:
  - For similar China platform roles, lead with engineering delivery identity before research background.
  - Translate GPU/model-serving and validation experience into the target domain's concrete workflow before using abstract infrastructure vocabulary.

## decision
- current recommendation: closed - interview failed 2026-06-17.
- reason: the role's actual work surface remains a credible engineering fit, but this process has failed at interview stage. Preserve the target as a learning artifact rather than an active application.
- next step:
  - preserve the lesson around engineering motivation and domain translation.
  - reuse system-design preparation for future simulation platform, scheduler, GPU caching, and backend platform roles.

## sources
- (original JD) https://talent.didiglobal.com/neitui/jobDetail?shareCode=f8cc9734bcf84a038becbb2364f1134f&jdId=63407
- rejection notice received 2026-05-15 via internal referral channel
