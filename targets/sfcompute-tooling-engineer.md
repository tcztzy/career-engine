---
schema: target.v1
id: sfcompute-tooling-engineer
title: sfcompute - Tooling Engineer
kind: role
company: sfcompute
team: Engineering / Tooling
role: Tooling Engineer
source: official_ashby
stage: applied
outcome: active
decision: pursue
reason_code: fit_good_gpu_tooling_build_ci
status_updated: 2026-07-13
last_event_date: 2026-07-13
last_event: application_submitted
last_event_note: Submitted through Ashby with sfcompute-specific build/CI/tooling resume; page returned success message, "Thank you for applying to SF Compute! We will be in touch with next steps."
fit_level: good
priority: high
work_surfaces: [build_systems, ci_cd, developer_tooling, gpu_compute, rust, typescript, visa_sponsorship]
risk_flags: [onsite_san_francisco, us_work_authorization, bazel_buck2_gap, direct_large_monorepo_gap, visa_sponsorship_required]
locations: [san_francisco_us]
next_action: wait_for_response
privacy: public_safe
---

# sfcompute - Tooling Engineer

## current hypothesis

Good technical target if sfcompute values someone who can own ambiguous engineering bottlenecks across build/test pipelines, developer tooling, GPU workload validation, Rust/Python systems, and structured diagnostics. This is not primarily an agent role; it is a build/CI/tooling role at a GPU infrastructure company.

## public job signals

- source: https://jobs.ashbyhq.com/sfcompute/2f72be9e-cdea-4a82-bf73-a1809053f329/application
- source rank: priority rank 24 / 105 from the 2026-07-08 scan.
- location: San Francisco, CA; in-office signal from job page.
- compensation signal: $220K - $300K.
- company: runs large-scale GPU clusters; customers include NVIDIA, MIT, Liquid AI, Roboflow; operates stack from UEFI upward.
- role surface: internal tooling, build and CI experience, TypeScript monorepo, Rust workspace, protobuf layer, services and container images, Bun/Cargo/buf, Docker/Helm, reproducible/hermetic builds, remote caching/execution, developer sandboxes, data infrastructure, AI tooling.

## fit evidence

- yallm maps to Rust developer tooling, OpenAPI type generation, protocol adapters, streaming compatibility, proxy/mock modes, structured tracing, and integration testing.
- xcc maps to build/test feedback loops, compiler diagnostics, fixture-based validation, larger compilation surfaces, and reproducible regression isolation.
- evo2-bionemo-bench maps to GPU workload validation, distributed evaluation, smoke/full gates, structured logs, failed-run triage, and metrics aggregation.
- Wenyan.py maps to CLI packaging, release artifacts, import hooks, benchmark matrices, and regression reporting.
- miniprot-rs maps to Rust systems/performance work, algorithmic validation, and experimental GPU backends.

## gaps

- JD strongly prefers serious build-system ownership, ideally Bazel monorepo; current public evidence is adjacent rather than direct Bazel/Buck2 production ownership.
- Role is San Francisco in-office; user is in China and requires sponsorship/relocation.
- Ashby form may include U.S. authorization and visa sponsorship questions.

## resume routing

- recommended resume source: `/Users/tcztzy/GitHub/resume/resume-sfcompute-tooling-engineer.typ`
- recommended resume PDF: `/Users/tcztzy/GitHub/resume/resume-sfcompute-tooling-engineer.pdf`

## application log

- 2026-07-13: submitted via official Ashby form using `/Users/tcztzy/GitHub/resume/resume-sfcompute-tooling-engineer.pdf`.
- form answers: current location `Nanjing, Jiangsu, People's Republic of China`; onsite availability `Yes, but I will need to relocate`; immigration sponsorship `Yes`.
- confirmation observed: `Thank you for applying to SF Compute! We will be in touch with next steps.`

## application angle

Lead with build/CI/tooling ownership: "I turn unreliable engineering workflows into repeatable feedback systems: Rust/Python tooling, CI gates, structured traces, compatibility checks, GPU workload validation, CLI/release artifacts, and debugging loops for complex compute systems."
