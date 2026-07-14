---
schema: target.v1
id: visa-sponsoring-ai-infra-2026-05-18
title: Visa-sponsoring AI infra / agent systems shortlist
kind: cluster
company: multiple
team: AI infra / agent systems
role: role cluster
source: shortlist
stage: research
outcome: active
decision: pursue
reason_code: route_cluster
status_updated: 2026-06-19
last_event_date: 2026-06-19
last_event: strategy_updated
last_event_note: Reweighted toward sandboxed code execution, verifier-backed eval/RL environments, trace/replay, and coding-agent developer loops.
fit_level: strong
priority: high
work_surfaces: [visa_sponsorship, ai_infra, agent_runtime, eval_platform, gpu_infra, code_execution_sandbox, verifier_harness]
risk_flags: [visa_unknown, seniority_fit, urgent_product_glue, us_frontier_lab_location_barrier]
next_action: build_agent_code_env_lab_and_confirm_sponsorship_platform_ownership
privacy: public_safe
---

# target

## metadata
- name: Visa-sponsoring AI infra / agent systems shortlist
- type: company cluster / role cluster
- date opened: 2026-05-18
- source: official career pages and job-board pages found on 2026-05-18

## current hypothesis
The best application cluster today is companies whose open roles combine at least two of:
- agent runtime, workflow orchestration, or tool-use systems
- evals, observability, reliability, SRE, or incident simulation
- GPU/cloud/model-serving infrastructure
- data infrastructure for model training, curation, or research loops
- explicit visa sponsorship / transfer / immigration support

This is a better near-term filter than company prestige alone.

## 2026-06-19 strategy update - sandboxed RL environments
Anthropic's public hiring and engineering materials make the blog thesis credible enough to update positioning, but not credible enough to claim knowledge of Anthropic's exact training recipe.

New AI infra wedge:
- sandboxed agent/code execution environments
- verifier-backed eval/RL task loops
- trace/replay and tool-call inspection
- dependency isolation, clean repo reset, and reproducible test execution
- coding-agent developer productivity and internal research feedback loops

This does not remove the visa/location filter. It changes what counts as the strongest technical evidence inside the filter.

## today's highest-priority applications

| priority | company | target role / cluster | why it fits | visa signal | status |
| --- | --- | --- | --- | --- | --- |
| 1 | Anthropic | Code RL; Universes; RL Data; Sandboxing; Developer Productivity; Model Evaluations; AI Observability | Directional benchmark for sandboxed code execution, RL environments, verifiers, trace/replay, coding-agent inner loops, evals, and research feedback systems | official posting language often says sponsorship can be available, but mainland-China-to-U.S. frontier-lab path needs recruiter confirmation before deep process time | apply only with explicit sponsorship/location signal or referral |
| 2 | Profound | Software Engineer, Backend, Workflow Runner | Rust-first agent/workflow runtime: orchestration, durable state, streaming, idempotency, replay, telemetry | official careers page says it supports visa sponsorship for qualified international candidates | apply today |
| 3 | Resolve AI | Staff+ Software Engineer - Backend | Production incident simulation, SRE environments, observability, scalable backend services, AI agent debugging | official Ashby posting lists visa sponsorship and immigration support | apply today / verify seniority bar |
| 4 | Mistral AI | Research Platform Engineer | Research CI, developer environments, reproducible GPU workloads, Python/Rust tooling, structured logs, failed-run triage, documentation, and researcher-facing automation | official Lever posting lists visa sponsorship; actual China-to-Paris path still needs recruiter confirmation | submitted 2026-07-07 |
| 5 | Cartesia | Software Engineer, Platform | Low-latency model serving, inference stack, data processing, eval infrastructure | official Ashby posting says sponsorship support is assessed case-by-case | apply after top 4 |
| 6 | DatologyAI | Software Engineer, Data Infrastructure | Data platform and processing systems for data curation and research/product loop | posting says visa sponsorship is provided for selected candidates | apply after top 4 |
| 7 | TwelveLabs | Senior Backend Software Engineer, agentic application layer | Multimodal AI backend, streaming workflows, long-running orchestration, async APIs | posting says visa support where applicable | explore carefully |
| 8 | San Francisco Compute Company | Software Engineer - Product / compute market | GPU compute market, public cloud developer surface, compute infrastructure product | source text says visas/work permits are sponsored, but metadata conflict needs recruiter confirmation | explore carefully |

## avoid / deprioritize today
- Docker AI Gateway: good technical theme, but visible posting said no visa sponsorship.
- ngrok Agent: good agent/networking theme, but visible posting said no visa sponsorship.
- Beacon AI / Zettabyte / Read AI: relevant AI/backend/cloud language, but visible postings said no sponsorship or U.S. work authorization required.
- xAI: already closed in this repo because the visible role explicitly lacked sponsorship and the company target is organizationally unstable.
- Generic AI app/RAG roles where the candidate would mostly build prompts, dashboards, and integrations without owning execution environments, verifiers, traces, or reliability loops.

## artifact now needed
Build `agent-code-env-lab` before or alongside the next serious AI infra wave:
- small sandboxed coding-agent eval harness
- clean repo reset and dependency pinning
- verifier-backed test execution
- JSONL trace capture
- timeout/resource controls
- adversarial sandbox checks
- replayable failure report

This is the shortest honest route from current SwarmX/yallm/xcc evidence to the Code RL / eval environment / agent devtools scorecard.

## evidence questions for the first recruiter screen
- Is this role eligible for employer-sponsored visa transfer or new employment visa sponsorship?
- Is sponsorship handled in-house or by outside immigration counsel?
- Does the team have recent experience sponsoring candidates in this role family?
- If the role is U.S.-based, is the team still willing to sponsor under the current post-2025 H-1B cost/process environment?
- Is relocation to the listed office expected before start, after approval, or only after work authorization is secured?

## source URLs
- Anthropic Research Engineer, AI Observability: https://job-boards.greenhouse.io/anthropic/jobs/5125083008
- Anthropic Research Engineer, RL Infrastructure: https://job-boards.greenhouse.io/anthropic/jobs/5197337008
- Profound Backend Workflow Runner: https://www.tryprofound.com/careers/4c29c22e-c6fa-4bde-97ed-79edd5a96cea
- Resolve AI Staff+ Backend: https://jobs.ashbyhq.com/resolve%20ai/ed7c8fa4-1412-4de7-9249-83b39c355203
- Mistral AI Research Engineer, Data Infrastructure: https://jobs.lever.co/mistral/37f53ee5-dd88-43e3-be6a-70e3db159c8f
- Mistral Cloud Backend: https://jobs.lever.co/mistral/64c9a48e-6d23-4090-bf0f-5a979830fbaf
- Mistral AI Research Platform Engineer: https://jobs.lever.co/mistral/18be2b70-c05d-48e4-82ac-e5cb462c96c0
- Cartesia Platform: https://jobs.ashbyhq.com/cartesia/7628169d-3703-4b82-a1d0-ed3124790643
- DatologyAI Data Infrastructure: https://jobs.ashbyhq.com/DatologyAI/7a64144a-c612-4af8-bdf8-cdfff03240cc
- TwelveLabs Backend: https://jobs.ashbyhq.com/twelve-labs/48e4f4c3-67cc-4a01-adce-ae797f501026
- San Francisco Compute Company Product: https://jobs.ashbyhq.com/sfcompute/7971e984-a7b0-4d23-b4c4-c8574e948be1
- USCIS H-1B FAQ, 2025 proclamation context: https://www.uscis.gov/newsroom/alerts/h-1b-faq
