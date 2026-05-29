# NVIDIA - DGX Cloud QA / SDET

## basic
- name: NVIDIA - DGX Cloud QA / SDET
- parent target: NVIDIA
- type: company subteam - role-level (Senior DGX Cloud Test Development Engineer, SDET, JR2017224)
- source: NVIDIA HR/recruiting recommendation based on profile-match description; official NVIDIA Workday posting
- current status: interview stage (received invitation 2026-05-26)
- interview prep artifact: `nvidia-dgx-cloud-sdet-interview-prep-v2.md`
- interview script artifact: `nvidia-dgx-cloud-sdet-interview-script.md`
- team & product deep dive: `nvidia-dgx-cloud-team.md`
- application date: 2026-05-16
- location: China, Shanghai
- recruiter follow-up: 2026-05-22; asked for graduation time and offered manager review path
- current resume artifact: `/Users/tcztzy/GitHub/resume/resume-nvidia-test.pdf`

## note on scope
- This target records public-safe role, team, and process signals only.
- The HR recommendation is recorded as a sourcing signal, not as evidence of hiring-team interest.

## current hypothesis
- This is a stronger NVIDIA fit than the older networking/interconnect test-development target because the JD directly names AI-assisted QA, cloud-native systems, Kubernetes, observability, large-scale failure testing, and NVIDIA GPU/GPU-accelerated software.
- The likely team is close to DGX Cloud platform quality: managed GPU clusters, Kubernetes control planes, workload/resource management, observability, regression, reliability, and customer-issue reproduction.
- The role may be valuable as a company subteam target even if the application does not convert, because it points to a concrete NVIDIA org where the user's GPU infrastructure, BioNeMo, SGLang, test harness, and cloud validation evidence make sense.

## what I want to know
- whether the Shanghai role belongs to DGX Cloud platform QA, enterprise SWQA, SRE/reliability, or a product-specific validation team
- whether "AI-powered tools" means a real internal testing initiative or mainly JD language
- how much daily work is test framework development versus test-case execution and release signoff
- which systems are tested: Run:ai on DGX Cloud, Base Command, DGX Cloud control plane, Kubernetes cluster operations, observability, workload scheduling, customer namespaces, or GPU node health
- whether the China team owns a slice of the DGX Cloud platform or supports a US/core engineering team
- whether the team is testing internal DGX Cloud infrastructure, customer-facing enterprise deployments, or both
- whether the role has access to real GPU cluster failure modes or mostly mocks/staging environments
- how the team evaluates candidates sourced by automated HR match

## signals
- evidence:
  - The user has already applied.
  - The role was sent by NVIDIA HR/recruiting as an automatic recommendation based on matching description/profile.
  - Official title: Senior DGX Cloud Test Development Engineer, SDET.
  - Requisition: JR2017224.
  - Location: China, Shanghai.
  - Official JD asks for AI-powered QA workflows, test-case generation, defect detection, flaky-test analysis, regression testing, and coverage optimization.
  - The role includes functional, performance, fault-injection, reliability, and regression testing for cloud-native systems.
  - Required signals include 5+ years QA/test automation/software testing, Unix/Linux, shell or Python, Kubernetes, containers, CI/CD, cloud-native systems, observability tools, and large-scale failure testing with KWOK/Chaos Monkey or similar frameworks.
  - Standout signals include AI reducing test time or manual effort, SaaS/PaaS testing, and NVIDIA GPU hardware or GPU-accelerated software.
  - Public DGX Cloud material describes the product as an AI supercomputing service for enterprises to train advanced models.
  - Run:ai on DGX Cloud documentation describes dedicated GPU clusters provided through CSP partners, storage and networking, NVIDIA-managed Kubernetes control plane, RBAC/project/department resource scopes, cluster/workload observability, and NVIDIA responsibility for monitoring health and availability of infrastructure.
  - NVIDIA DCGM material shows GPU telemetry in Kubernetes can be collected through dcgm-exporter and exposed to Prometheus/Grafana.
- interpretation:
  - This is probably not a generic QA role. It sits near managed AI infrastructure where quality means cluster state, workload scheduling, GPU telemetry, failure recovery, observability, and customer-visible reliability.
  - The user's strongest evidence for this target is not generic testing language. It is the combination of GPU model-serving operations, BioNeMo/H800 benchmarking, Linux/CUDA runtime diagnosis, structured logs, test harnesses, API compatibility testing, and published reproducible artifacts.
  - The HR auto-match is a weak positive. It says the public profile/resume keywords are close enough for recruiting automation, but it does not prove the hiring team has reviewed the profile.
  - If the team genuinely wants AI-assisted QA infrastructure, this is a unusually good fit. If it mainly wants manual QA execution or release-process coverage, the fit becomes less interesting.
- uncertainty:
  - actual reporting org and manager are unknown
  - whether DGX Cloud's public product direction and internal infrastructure direction are aligned for this team
  - whether the Shanghai team is core engineering, QA enablement, regional validation, or support-adjacent
  - whether KWOK/Chaos Monkey are real expected tools or examples standing in for large-scale failure simulation
  - whether "AI-powered testing" is a budgeted initiative or a screening keyword

## potential team background
- Public product read:
  - DGX Cloud is NVIDIA's managed AI-supercomputing cloud layer for enterprise AI training and model development.
  - The platform appears to combine NVIDIA GPU clusters, NVIDIA AI Enterprise software, CSP-hosted infrastructure, Kubernetes control planes, workload management, observability, and enterprise support.
- Likely work surface:
  - test strategy for managed GPU clusters and cloud-native control planes
  - workload lifecycle testing: submit, schedule, queue, run, fail, retry, monitor, clean up
  - resource and tenant testing: projects, departments, quotas, RBAC, customer namespaces, NVIDIA namespaces
  - observability testing: metrics, logs, dashboards, alerts, GPU health, node health, workload status
  - failure testing: worker failure, node pressure, GPU memory pressure, scheduler delay, networking/storage issues, flaky run detection
  - customer issue reproduction and fix verification across CSP-hosted environments
- Organization read:
  - This should be treated as a DGX Cloud platform/reliability subteam target, not just a generic NVIDIA company target.
  - Secondary reporting suggests DGX Cloud may have shifted away from directly competing with hyperscalers and toward NVIDIA internal/open-source AI infrastructure and core engineering/operations. Treat this as an interview question, not a settled fact.

## fit read
- stronger fit if the team needs:
  - AI-assisted QA workflows and regression generation
  - Python/shell/Linux test automation
  - Kubernetes/cloud-native failure testing
  - observability validation with Prometheus/Grafana-style systems
  - GPU model-serving and BioNeMo/NVIDIA software familiarity
  - customer issue reproduction and fix verification
- weaker fit if the team needs:
  - conventional QA execution with little framework ownership
  - deep prior experience with KWOK/Chaos Monkey as hard requirements
  - commercial SaaS QA process experience more than systems debugging
  - Shanghai-based release support with limited access to core platform decisions

## interview angles to test
- Ask where this SDET team sits: DGX Cloud platform QA, enterprise SWQA, SRE/reliability, or product engineering.
- Ask what changed that created this headcount.
- Ask for one recent DGX Cloud reliability bug and how the team reproduced it.
- Ask which failure modes they regularly simulate: pod/node failure, GPU exhaustion, network partition, storage latency, scheduler delay, quota/RBAC bugs, or customer workload failures.
- Ask what their current test framework cannot do yet.
- Ask what "AI-powered testing" looks like in practice: generated tests, log triage, flaky-test classification, coverage search, or automated reproduction.
- Ask whether Shanghai owns a platform slice or mainly validates builds from another team.
- Ask whether the role is measured by shipped test infrastructure, release quality, customer incident reduction, or bug throughput.

## decision
- current recommendation: pursue as a high-fit NVIDIA subteam target
- reason: the JD aligns unusually well with the user's current NVIDIA-tailored resume: cloud-native testing, GPU systems, BioNeMo, H800/A800, model serving, structured logs, regression harnesses, and bug lifecycle work
- what would change my mind:
  - if the team is mostly manual release QA rather than test infrastructure
  - if the Shanghai role is peripheral to DGX Cloud core engineering
  - if "AI-powered QA" is only aspirational and not part of actual work
  - if the team cannot describe concrete cloud/GPU failure modes they need help testing
- next step:
  - send the NVIDIA DGX Cloud SDET resume variant as the application artifact
  - if recruiter replies, ask first about team ownership and daily work split, not compensation
  - map any interviewer names to DGX Cloud, Run:ai, Base Command, enterprise SWQA, SRE, or NVIDIA cloud software before the call

## sources
- https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite/job/China-Shanghai/Senior-DGX-Cloud-Test-Development-Engineer--SDET_JR2017224
- https://investor.nvidia.com/news/press-release-details/2023/NVIDIA-Launches-DGX-Cloud-Giving-Every-Enterprise-Instant-Access-to-AI-Supercomputer-From-a-Browser/default.aspx
- https://docs.nvidia.com/dgx-cloud/run-ai/latest/overview.html
- https://developer.nvidia.com/blog/monitoring-gpus-in-kubernetes-with-dcgm/
- https://www.techradar.com/pro/nvidia-is-reportedly-reshuffling-its-cloud-efforts-to-help-deal-with-growing-competition
