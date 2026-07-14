---
schema: target.v1
id: multiverse-computing-mlops-training-inference
title: Multiverse Computing - Senior MLOps Engineer (Training & Inference Optimization)
kind: role
company: Multiverse Computing
team: Technical / Training and Inference Optimization
role: Senior MLOps Engineer (Training & Inference Optimization)
source: official_teamtailor
stage: applied
outcome: active
decision: pursue
reason_code: fit_good_llm_infra_training_inference_gpu
status_updated: 2026-07-14
last_event_date: 2026-07-14
last_event: application_submitted
last_event_note: Submitted through Teamtailor with Multiverse-specific MLOps/training-inference resume; confirmation page said, "Thanks for applying" and "We have received your application and we will be reviewing it shortly."
fit_level: good
priority: high
work_surfaces: [llm_infrastructure, training_infrastructure, inference_optimization, gpu_hpc, mlops, kubernetes, relocation, visa_sponsorship]
risk_flags: [senior_mlops_bar, nemo_megatron_bridge_gap, tensorrt_llm_gap, mlflow_gap, slurm_ray_flyte_skypilot_gap, k8s_operator_gap, blackwell_hardware_gap, spain_relocation, visa_sponsorship_required]
locations: [san_sebastian_spain]
next_action: wait_for_response
privacy: private_strategy
---

# Multiverse Computing - Senior MLOps Engineer (Training & Inference Optimization)

## current hypothesis

Good relocation-board target if Multiverse values practical LLM infrastructure and GPU workload reliability over an exact checklist match. The role asks for senior ownership of training and inference optimization: distributed training, high-throughput serving, workload orchestration, reproducible model lifecycle, GPU performance diagnosis, and cost/performance governance.

The application is worth making because the user's strongest evidence maps to reproducible large-model runs, H800/BioNeMo/Evo2 execution, SGLang/KTransformers/vLLM-style serving/debugging, structured logs, smoke/full gates, failed-run triage, Rust/Python systems work, and cloud/GPU troubleshooting. The main risk is that the JD may screen for direct production ownership of NVIDIA NeMo or Megatron-Bridge, TensorRT-LLM, MLflow, Flyte/SkyPilot/Ray, KubeRay/MPI Operator/Run:ai, and H200/B200-scale operations.

## public job signals

- official source: https://multiversecomputing.teamtailor.com/jobs/7461677-senior-mlops-engineer-training-inference-optimization
- relocation-board source: https://relocate.me/spain/san-sebastian/multiverse-computing/senior-mlops-engineer-training-inference-optimization-10243
- priority source: rank 27 / 105 in the 2026-07-08 priority sort; fit 4.4 / 5; estimated success 12%.
- source scan row: rank 86 / 105 in the broad scan.
- location: San Sebastian, Spain.
- workplace: hybrid, 3 office days and up to 2 remote days.
- employment type: contract.
- visa/relocation signal: official page says work visa sponsorship is offered if applicable and relocation package is offered if applicable.
- role surface: NVIDIA NeMo/Nemotron/Megatron-Bridge, vLLM, TensorRT-LLM, SGLang, SLURM/Flyte/Ray/SkyPilot, MLflow, CUDA/NCCL/Triton, Kubernetes and ML operators, GPU observability, H200/B200, Prometheus/Grafana/Jaeger.

## fit evidence

- evo2-bionemo-bench maps to BioNeMo/Evo2 large-model execution, H800 workload validation, torchrun runs, chunking, smoke/full gates, metrics aggregation, failed-run triage, and GPU utilization monitoring.
- Local inference/debugging work maps to SGLang, KTransformers, OpenAI-compatible serving, and vLLM-style runtime surfaces.
- yallm maps to Rust/Python systems work, protocol adapters, streaming compatibility, structured tracing, proxy/mock modes, integration tests, and production-adjacent API reliability.
- xcc maps to deterministic diagnostics, verifier-style regression harnesses, and tight feedback loops around complex toolchains.
- Microsoft Azure support maps to production troubleshooting, reproduction, service-health validation, escalation, and fix verification.

## gaps

- Direct production ownership of NVIDIA NeMo, Megatron-Bridge, TensorRT-LLM, MLflow, Flyte, SkyPilot, KubeRay, MPI Operator, Run:ai, and H200/B200 infrastructure is not currently evidenced.
- The role is explicitly senior and may expect deeper formal MLOps platform ownership than the resume can prove.
- Spain relocation and visa sponsorship are practical constraints even though the posting advertises both as available if applicable.
- Employment type is listed as contract, so immigration route and conversion path should be clarified if they respond.

## resume routing

- submitted resume source: `/Users/tcztzy/GitHub/resume/resume-multiverse-mlops-training-inference.typ`
- submitted resume PDF: `/Users/tcztzy/GitHub/resume/resume-multiverse-mlops-training-inference.pdf`

## application log

- 2026-07-14: submitted via official Teamtailor form using `/Users/tcztzy/GitHub/resume/resume-multiverse-mlops-training-inference.pdf`.
- confirmation observed: `Thanks for applying`; `We have received your application and we will be reviewing it shortly.`
- relocation/commute answer: `Yes`.
- years in MLOps, DevOps, or Software Engineering: `7`.
- at least 2 years LLM infrastructure: `Yes`.
- notice period: `30`.
- desired annual salary expectation: `80000` EUR.
- cover letter summary: framed the fit around reproducible GPU workloads, distributed evaluation, failed-run triage, serving/debugging loops for SGLang/KTransformers/vLLM-style environments, structured logs, smoke/full gates, Rust/Python systems work, Azure production troubleshooting, relocation to San Sebastian, and need for visa sponsorship.
- NeMo / serving answer: stated hands-on NVIDIA BioNeMo/Evo2 distributed evaluation and fine-tuning harnesses on H800; self-hosted and debugged SGLang and KTransformers workflows; worked with vLLM-style OpenAI-compatible inference environments; explicitly noted no direct production ownership of TensorRT-LLM or Megatron-Bridge.
- distributed ML / orchestration answer: stated hybrid AI/HPC infrastructure across local GPU clusters and cloud servers, Linux/CUDA/Python environments, Docker/Kubernetes, AWS/Azure/GCP, torchrun-based distributed evaluation, scheduling/resource-waiting logic, and structured run triage; explicitly noted no production ownership of Flyte or SkyPilot.

## application angle

Lead with making expensive model runs inspectable and repeatable: structured logs, smoke/full gates, failed-run triage, GPU utilization monitoring, run comparison, serving/runtime debugging, and clear failure isolation across Python/Rust/GPU infrastructure.
