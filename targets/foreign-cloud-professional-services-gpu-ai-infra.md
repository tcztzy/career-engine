---
id: foreign-cloud-professional-services-gpu-ai-infra
title: 外企云厂商 - 专业服务 GPU / AI Infra 专家
type: company / role unknown
status: warm_intro
stage: resume_prepared
location: [北京, 上海, 深圳]
work_surfaces: [gpu_kernel, ai_infra, cloud, kubernetes, professional_services, customer_delivery]
risk_flags: [company_unknown, jd_missing, kubernetes_depth_gap, customer_project_scope_unclear, location_unconfirmed]
resume: /Users/tcztzy/GitHub/resume/resume-cloud-gpu-ai-infra-cn.pdf
resume_en: /Users/tcztzy/GitHub/resume/resume-cloud-gpu-ai-infra-en.pdf
---

# 外企云厂商 - 专业服务 GPU / AI Infra 专家

## 机会原文

朋友转发的招聘信息：某外企云厂商专业服务部门，寻找同时具备 GPU 算子开发、AI infra、云和 Kubernetes 经验、动手能力强并有实际客户项目经验的专家；地点北京、上海、深圳。

## 匹配判断

这是一个值得通过朋友私聊、先做技术校准再正式投递的机会。最强证据不是泛泛的“会 CUDA”，而是 `miniprot-rs` 中可检查的 CUDA C++ 批处理 DP kernel、Rust host/FFI、H800 benchmark、正确性回归和端到端 profitability gate；AI infra 证据来自 A800/H800、BioNeMo/Evo2、SGLang/vLLM 和分布式 workload validation；客户侧证据来自 Microsoft Azure / Office 365 生产问题支持。

主要风险是 Kubernetes 的长期生产集群 ownership 没有 GPU kernel 和 AI infra 证据那么强；“实际客户项目”目前最硬的是客户生产问题支持，而不是已确认的云厂商专业服务项目全周期交付。简历应让对方看到真实相邻能力，不应把这两点写成深度生产 ownership。

## Evidence matrix

| 岗位信号 | 可用证据 | 强度 | 边界 |
| --- | --- | --- | --- |
| GPU 算子开发 | miniprot-rs CUDA C++ / Metal / wgpu DP kernel、Rust FFI、H800 benchmark、CPU fallback | 强 | 不是 PyTorch/Triton LLM 算子 |
| AI infra | A800/H800、BioNeMo/Evo2、SGLang/vLLM、torchrun、日志与失败归类 | 强 | 主要来自科研/开源基础设施 |
| 云 | AWS/Azure/GCP、Microsoft Azure support、云上 GPU workload | 中强 | 未确认目标云厂商及其产品栈 |
| Kubernetes | Docker/Kubernetes 环境中的服务部署、验证与排障 | 中等偏弱 | 缺长期生产 K8s 平台 ownership 证据 |
| 客户项目 | Microsoft 客户生产事件、科大讯飞企业平台、问题复现与升级闭环 | 中等 | 需确认对方是否接受 support / platform delivery 作为客户经验 |
| 动手能力 | CUDA/Rust/Python 代码、benchmark harness、公开仓库和模型 artifact | 强 | 应让技术负责人先看项目链接 |

## 需要朋友先确认

1. 云厂商、正式职级、汇报线和目标客户行业是什么？
2. “GPU 算子”是 CUDA/Triton/PyTorch custom op、推理引擎算子，还是性能调优与迁移？
3. Kubernetes 要求是日常部署排障，还是 EKS/AKS/GKE 级生产平台 ownership？
4. 专业服务工作中，售前、PoC、迁移实施、性能优化、驻场排障各占多少？是否有出差要求？
5. “客户项目经验”是否接受 Microsoft production support 和企业平台交付，还是必须有云厂商 PS 项目履历？
6. 北京、上海、深圳是否可选，是否接受候选人从南京搬迁或混合办公？

## 投递口径

不要自称“全栈 GPU/K8s 专家”。更可信的定位是：

> 我能从 CUDA kernel 和 host runtime 一直做到 H800/A800 workload、模型服务、云上部署验证与客户问题复现。GPU kernel 和 AI infra 是最硬的动手证据；Kubernetes 有部署排障经验，但长期生产集群 ownership 需要和岗位的实际深度进一步校准。

## Decision

- decision: 先私聊并发送定向简历；请朋友把简历转给技术负责人，而不是只经过关键词筛选。
- resume: `/Users/tcztzy/GitHub/resume/resume-cloud-gpu-ai-infra-cn.pdf`
- english resume: `/Users/tcztzy/GitHub/resume/resume-cloud-gpu-ai-infra-en.pdf`
- next action: 先问清 GPU 算子类型、Kubernetes 深度和客户交付边界，再决定是否进入正式流程。
