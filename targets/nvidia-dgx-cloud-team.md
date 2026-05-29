# NVIDIA DGX Cloud — Team & Product Deep Dive

> 这不是岗位 target note，而是对 DGX Cloud 这个团队/产品的深度调研。用于理解你在面试的是什么、为什么它重要、以及你如何在这个上下文里定位自己。
>
> 关联：role target → `nvidia-dgx-cloud-sdet.md`；interview prep → `nvidia-dgx-cloud-sdet-interview-prep-v2.md`
>
> 最近更新：2026-05-28。重点更新：DGX Cloud 不能只按 Run:ai on DGX Cloud 理解；公开材料显示它现在同时包含 internal AI factory、Run:ai managed cluster、DGX Cloud Lepton、DSX OS / NCP reference requirements、Exemplar Cloud benchmarking 等多个工作面。

## 一、DGX Cloud 是什么

### 官方定位（2026 年最新）

**DGX Cloud 已从"对外销售的 GPU 云服务"重新定位为 NVIDIA 的内部 AI 工厂**。这是本次调研最重要的战略发现。

来自 NVIDIA 官网（2026 年 5 月）：

> "DGX Cloud is NVIDIA's internal cloud environment for building and operating AI at scale to support NVIDIA's most demanding internal AI use cases. It is used to develop open source frontier and foundational models, validate new system architectures, and run production AI workloads."

关键变化：
- **旧定位**（2023）：面向企业客户销售的 GPU 超级计算云服务，与 AWS/GCP/Azure 竞争
- **新定位**（2025-2026）：NVIDIA 内部 AI 基础设施，训练 Nemotron/Cosmos/GR00T 等模型，"先在 DGX Cloud 内部解决运维问题，再 externalize 为 DSX OS 等开源产品"

### 产品组成（2026-05 更新）

DGX Cloud 现在更像一个 umbrella，而不是单一云产品。公开材料至少暴露出五个面：

1. **DGX Cloud 本体** — NVIDIA 内部 AI factory / proving ground，用来训练和运行 NVIDIA 自己的 frontier / foundation / production AI workloads。
2. **Run:ai on DGX Cloud** — 面向企业和机构的 managed Kubernetes AI workload platform，提供专用 GPU cluster、Run:ai SaaS control plane、job scheduling、resource management、RBAC、observability 和 24/7 support。
3. **DGX Cloud Lepton** — 面向开发者的 AI platform + compute marketplace，统一连接 NCP / CSP GPU capacity，提供 endpoints、dev pods、batch jobs、node groups、workspace、registry、secrets、observability、BYO compute 等能力。
4. **DSX OS / DSX portfolio** — 从 DGX Cloud 规模化运维中抽取出来的开放、模块化 AI factory operating layer，包括 lifecycle management、runtime consistency、fleet health、multi-tenant operations，以及 Fleet Intelligence、Infra Controller、AI Cluster Runtime、NVSentinel 等组件。
5. **Exemplar Cloud / DGX Cloud Benchmarking / NCP Requirements** — 面向 NVIDIA Cloud Partners 的性能、可靠性、安全、telemetry、Kubernetes、breakfix、capacity/fleet management 要求和验证体系。

这意味着：**DGX Cloud 团队的产出不只是一个云服务，而是内部 AI factory、外部 managed service、开发者平台、合作伙伴 reference architecture、运维/可靠性软件组件的组合**。旧描述把它概括成 “DGX Cloud + DSX OS + Exemplar Cloud” 是对的，但漏掉了 Lepton，也低估了 NCP requirements / validation 对 SDET 的相关性。

### 对外服务形态

尽管官方主页已把 DGX Cloud 首先定位为 NVIDIA 内部 AI factory，DGX Cloud 仍然通过 CSP / NCP 对外提供企业和开发者服务，但形态已经分成两类：

第一类是 **Run:ai on DGX Cloud / DGX Cloud with CSP** 这样的托管企业服务：

- AWS：NVIDIA DGX Cloud on AWS（co-engineered 集群，灵活期限）
- GCP：NVIDIA DGX Cloud on Google Cloud（Marketplace 可用）
- Azure：NVIDIA DGX Cloud on Microsoft Azure（Marketplace 可用）
- OCI：NVIDIA DGX Cloud on Oracle Cloud Infrastructure（Marketplace 可用）

第二类是 **DGX Cloud Lepton marketplace**：通过 CoreWeave、Crusoe、Firmus、Foxconn、GMI Cloud、Lambda、Nebius、Nscale、SoftBank、Yotta 等 NCP / GPU cloud providers 提供区域化 GPU capacity；AWS、Microsoft Azure、Hugging Face Training Cluster as a Service 等也出现在公开合作材料里。

关键洞察：DGX Cloud 不再像 2023 年那样主要讲“我们卖一个 GPU 云给企业”。它现在更像 NVIDIA 的 AI infrastructure control layer：一边自己用，一边把 GPU capacity、software stack、observability、fleet health、benchmarking 和 partner requirements 产品化。

## 二、Run:ai on DGX Cloud — 技术架构

这是 DGX Cloud SDET 岗位最相关的公开对象之一，但不能直接等同于全部 scope。来自 NVIDIA 官方文档 (`docs.nvidia.com/dgx-cloud/run-ai/latest/overview.html`)。

### 架构总览

```
┌─────────────────────────────────────────────┐
│         NVIDIA Run:ai SaaS Control Plane     │
│  (multi-tenant, Realm = tenant unit)         │
│  GUI + CLI + API                             │
└──────────────┬──────────────────────────────┘
               │ SSO / port 443
┌──────────────▼──────────────────────────────┐
│    NVIDIA-Managed Kubernetes Cluster (CSP)   │
│                                              │
│  ┌──────────────┐  ┌──────────────────────┐ │
│  │NVIDIA        │  │Customer Namespaces   │ │
│  │Namespaces    │  │(workloads, data,     │ │
│  │(system pods) │  │ user management)     │ │
│  └──────────────┘  └──────────────────────┘ │
│                                              │
│  Compute: 8× H100 GPU per node              │
│  Storage: CSP high-perf + local SSD          │
│  Network: CSP-provided                       │
└──────────────────────────────────────────────┘
```

### 关键架构事实

1. **专用集群**：每个客户获得专用 GPU 集群（dedicated cluster），不是共享租户
2. **H100 标配**：每个 GPU 计算节点 = 8 张 NVIDIA H100
3. **K8s 管控**：NVIDIA 管理的 K8s 控制平面，客户不能安装 cluster-scoped 组件（CRD、operator）
4. **SaaS 控制平面**：Run:ai 控制平面是多租户 SaaS，每个客户对应一个 Realm
5. **双层命名空间**：NVIDIA 命名空间（系统组件）+ 客户命名空间（用户工作负载）。
6. **入口控制**：控制平面通过 SSO（443）；K8s API 通过 CIDR 白名单（443），客户不能自行修改

### 共享责任模型（Shared Responsibility Model）

| 层 | NVIDIA 负责 | 客户负责 |
|---|---|---|
| 基础设施 | CSP 基础设施健康监控、可用性 | — |
| K8s 集群 | 部署、管理、升级、安全 | — |
| 监控 | K8s audit logs、node metrics、NVIDIA namespace pods、infra metrics | 自己 workload 的监控 |
| 软件 | Run:ai 部署、升级、漏洞修补 | — |
| 工作负载 | — | 所有 CRUD 操作、监控、数据 |
| 用户管理 | — | 授权用户、分配角色、配额 |
| 数据保护 | — | 备份、数据安全、镜像管理 |
| 网络安全 | 初始 CIDR 配置 | 提供 CIDR 范围、额外 VPN/代理 |
| 支持 | 24/7 企业支持、TAM | 报告问题时提供日志和详情 |

### 监控数据源（这正是 SDET 要覆盖的）

NVIDIA 的监控覆盖：
- Kubernetes 控制平面审计日志
- 节点系统级指标
- NVIDIA 命名空间中的 Pod
- 基础设施相关指标

**明确排除**：客户 PII（数据集信息、模型名称、工作负载名称）

### DCGM GPU 监控栈

- **DCGM**（Data Center GPU Manager）：NVIDIA 官方 GPU 管理工具，支持健康监控、诊断、系统验证、电源管理
- **dcgm-exporter**：将 DCGM 遥测数据暴露为 Prometheus 指标（`/metrics` 端点）
- **Prometheus + Grafana**：标准监控栈
- **Alertmanager**：告警管理
- 结合 kube-state-metrics + node_exporter 形成完整 K8s GPU 可观测性

### 用户模型

- **Realm**：控制平面中的租户单元
- **Department**：资源管理分组
- **Project**：工作负载运行单元，关联 K8s namespace
- **RBAC**：用户可以被分配到 department 和/或 project 的任意组合

### Lepton 新增的测试面

DGX Cloud Lepton 文档暴露出的对象和 Run:ai enterprise cluster 不完全一样：

- **Endpoints**：LLM / NIM / custom container endpoint，HTTP serving，replica lifecycle，public / IP allowlist access control，endpoint tokens。
- **Autoscaling**：按 no-traffic timeout、QPM、GPU utilization 扩缩；当前公开文档还说明 scale-to-zero 后不能自动从 0 scale up。
- **Dev Pods**：交互式开发环境，SSH / Jupyter / VS Code 这类用户路径。
- **Batch Jobs**：训练或批处理 job，适合测试 distributed training、data processing、failure retry、artifact/log retention。
- **Workspace**：members、tokens、secrets、registry、templates、external SSO / IdP。
- **Observability / logs / metrics**：endpoint replica metrics、log collection、workspace setting、GPU/resource utilization。

这对面试很重要：如果他们说你测试的是 Lepton，回答要从 “Run:ai cluster workload lifecycle” 扩展到 “developer platform lifecycle”：endpoint create/update/delete、autoscaling、readiness/liveness、token/IP access control、secrets/registry、batch job lifecycle、workspace RBAC、logs/metrics、multi-provider GPU capacity。

## 三、DGX Cloud 的战略意义

### NVIDIA 为什么需要 DGX Cloud

1. **吃自己的狗粮**：NVIDIA 最大的 AI 工作负载（Nemotron、Cosmos、GR00T）必须有一个内部平台来跑。DGX Cloud 就是这个平台
2. **验证新硬件架构**：在新 GPU 架构商业发布前，需要在真实规模上验证
3. **提取运维智慧**：在 DGX Cloud 内部遇到并解决的问题，变成 DSX OS 的开源组件卖给合作伙伴
4. **建立标准**：Exemplar Cloud 提供性能基准，确保任何 CSP 上的 GPU 性能一致

### Run:ai 收购与调度层

NVIDIA 2024 年宣布收购 Run:ai，2024 年 12 月完成交易。Run:ai 是 DGX Cloud 公开文档里最清楚的 workload orchestration / scheduling surface，但不应机械理解成 “DGX Cloud = Run:ai”。Run:ai 提供了：
- GPU 工作负载调度和排队
- 资源分配优化（fractional GPU、动态分配）
- 多租户隔离
- 工作负载可观测性

这解释了为什么 SDET JD 中会出现 Kubernetes、large-scale failure testing、observability、flaky-test analysis、customer issue repro 这些词。它们不是普通 QA 关键词，而是 AI workload orchestration 的质量问题。

### Lepton / AI Efficiency / reliability 公开岗位信号

公开相邻岗位 mirror 还暴露出 DGX Cloud 组织内部至少有这些方向。注意：这些是 job-board mirror，不如 NVIDIA 官方文档和 Workday 原帖硬，但对理解组织语言有帮助。

- **DGX Cloud Lepton Team**：构建 AI/ML platform，服务开发者和 AI research，支持 large-scale training、inference、fine-tuning、Agentic AI in production。
- **DGX Cloud AI Efficiency Team**：优化 pre-training、post-training、inference 的效率和 resiliency，构建 scalable AI / data infrastructure tools and services。
- **DGX Cloud Team / Cloud Services**：关注 ML workload efficiency / resiliency、AI infrastructure services、root cause analysis、reliability metrics、full resilience stack。

这让 SDET 岗位的组织解释更清晰：它很可能不是孤立的 QA 执行岗，而是贴近 DGX Cloud / Lepton / AI Efficiency / platform reliability 的质量工程角色。但上海岗位的具体归属仍必须面试确认。

### 组织推断

基于 Hiring Org (`CN05 NVIDIA Shanghai WFOE`) 和角色名称 (`Senior DGX Cloud Test Development Engineer, SDET`)：

- **DGX Cloud 不是一个单一的团队**，而是横跨多个组织的平台
- **上海团队**（CN05）很可能是 DGX Cloud 平台质量/测试工程团队的一部分，也可能挂在 AI SWQA 体系下服务 DGX Cloud / Lepton / platform reliability。
- 可能的分工模式 A：美国团队做核心平台开发，上海团队做质量保障、测试自动化、customer issue repro、release/regression。
- 可能的分工模式 B：上海团队拥有 DGX Cloud 某个模块的 test ownership，例如 observability pipeline、workload scheduler、Lepton endpoints / batch jobs、large-cluster simulation、AI-assisted QA tooling。
- 可能的分工模式 C：上海团队是跨 DGX Cloud 产品线的 SWQA/test platform group，服务 Run:ai on DGX Cloud、Lepton、DSX/NCP validation 中的一部分。

面试时需要确认的一个关键问题：上海团队的 ownership 边界在哪里。

## 四、DGX Cloud SDET 的工作对象

基于架构和 JD，这个角色实际测试的对象包括：

### 第一层：Workload Lifecycle
- 提交：workload spec 验证、资源请求解析
- 排队：调度策略、优先级、公平性
- 调度：GPU 分配、节点选择、亲和性/反亲和性
- 运行：容器启动、镜像拉取、健康检查
- 失败：OOM、GPU 错误、节点故障、网络中断
- 清理：资源释放、日志保留、状态清理

### 第二层：Resource & Tenant Model
- Project/Department 的 CRUD 和配额
- RBAC：角色定义、权限继承、越权检测
- 多租户隔离：namespace 隔离、网络策略、存储隔离
- 配额边界：overcommit、quota exhaustion、跨 department 资源竞争

### 第三层：Observability Pipeline
- DCGM → dcgm-exporter → Prometheus → Grafana 的数据完整性
- 指标与实际状态的同步性（GPU OOM 时指标是否正确反映）
- 告警规则的准确性和时效性
- 日志的可检索性和结构化程度

### 第四层：Failure & Reliability
- Pod/node failure 的检测和恢复时间
- GPU memory pressure 下的调度行为
- 网络分区对控制平面的影响
- CSP 底层故障的暴露和恢复
- 大规模集群（KWOK 模拟）的压力测试

### 第五层：AI-Assisted QA（差异化最高）
- 从 bug report 和日志中自动生成测试用例
- Flaky test 的自动分类和根因推断
- 失败日志的智能归类（CUDA error vs OOM vs schema mismatch vs timeout）
- 测试覆盖率的智能分析和缺口推荐
- 客户 issue 的自动化复现脚本生成

### 第六层：NCP / DSX / Exemplar Cloud Validation
- KaaS conformance：CNCF upstream version、control plane SLO、zero-downtime upgrade、node pool lifecycle、CRD/admission/controller support、CNI/CSI/DRA/GPU operator support
- Telemetry delivery：OpenTelemetry delivery、metrics/logs latency、network telemetry、GPU telemetry、trace/log/metric correlation
- Breakfix：node cordon、GPU reset、host replacement、maintenance event query、hardware stable identifier、firmware/version inspection
- Capacity and fleet health：healthy / reserved / in-use GPU counts、resource discovery API、per-host health、cluster/nodegroup/reservation status
- Benchmarking：DGX Cloud Benchmarking / Exemplar Cloud performance consistency，尤其是 workload performance per TCO

这层对 SDET 面试很有用，因为它把“测试 DGX Cloud”从应用层扩展到 AI factory 运营层：Kubernetes、telemetry、hardware health、network fabric、capacity handoff、fleet lifecycle 都可能是质量对象。

## 五、技术栈全景图

| 层次 | 技术 |
|---|---|
| 编排 | Kubernetes, Run:ai scheduler |
| 容器 | Docker, containerd, NVIDIA Container Toolkit |
| GPU | H100, DCGM, CUDA, NVIDIA drivers |
| 监控 | Prometheus, Grafana, dcgm-exporter, Alertmanager, kube-state-metrics, node_exporter |
| 日志 | ELK Stack (或 Datadog) |
| 故障测试 | KWOK (Kubernetes Without Kubelet), Chaos Monkey, node cordon/drain/reset, failure injection |
| 网络 | CSP-native networking, CIDR-based ingress, InfiniBand/RDMA/NCCL, NVLink/NVSwitch telemetry |
| 存储 | CSP high-perf storage ( Lustre/EFS/ANF), local NVMe SSD |
| AI/ML | NVIDIA AI Enterprise, NGC containers, NIM, NeMo, Dynamo, PyTorch, TensorFlow, JAX, Ray |
| Developer platform | DGX Cloud Lepton endpoints, dev pods, batch jobs, node groups, workspace, registry, secrets |
| Fleet / validation | DSX OS, Fleet Intelligence, NVSentinel, Infra Controller, AI Cluster Runtime, DGX Cloud Benchmarking |
| CI/CD | GitHub Actions (or similar), container registry, release gates |
| 语言 | Python, Shell, Go (K8s ecosystem) |

## 六、SDET 角色的独特价值判断

### 为什么这个角色不是普通 QA

1. **测试对象是分布式 GPU 系统**，不是 CRUD 应用。失败模式包括 GPU 内存压力、CUDA 错误、NVLink 故障、分布式训练同步失败
2. **质量 = 可靠性**，不只是功能正确性。客户花大价钱买 GPU 时间，workload 失败意味着直接经济损失
3. **AI-assisted QA 是硬需求**，不是 JD 装饰。DGX Cloud 本身就是做 AI 的，团队期望测试也用 AI 提升效率
4. **需要理解 GPU 软件生态**：NVIDIA BioNeMo、CUDA、SGLang、vLLM 都是真实的工作负载类型

### 你的差异化优势在这里

普通 SDET 候选人会说："我会写 Python 测试，会用 K8s，会 CI/CD"
你能说："我实际跑过 GPU workload 的端到端验证，用过 BioNeMo 在 H800 上做 distributed benchmark，做过失败归类、结构化日志、资源等待、GPU 利用率监控，而且我理解 GPU workload 的真实失败模式是什么"

**你和其他候选人的差异不是能力差异，是可展示证据的密度差异**。

## 七、团队推断与待确认

### 已确认
- Hiring org：CN05 NVIDIA Shanghai WFOE
- 招聘时间线：2026-04-30 发帖 → 2026-05-16 你投递 → 2026-05-22 招聘人员联系 → 2026-05-26 面试邀请
- 角色定位：SDET for DGX Cloud platform quality
- MS or PhD 是硬门槛（JD 写 "MS or PhD"）
- DGX Cloud 官方主页已把 DGX Cloud 定位为 NVIDIA internal AI factory，同时仍保留 AWS / GCP / Azure / OCI 的 DGX Cloud with CSP 服务入口
- Run:ai on DGX Cloud 文档仍是活跃公开文档（last updated 2026-02-27），描述了 managed K8s cluster、Run:ai SaaS control plane、H100 GPU nodes、shared responsibility、RBAC/project/department
- DGX Cloud Lepton 文档和新闻稿暴露了开发者平台 / compute marketplace / endpoint / dev pod / batch job / BYO compute 方向
- DSX 文档暴露了 NVIDIA 对 NCP AI cloud 的 Kubernetes、telemetry、breakfix、capacity/fleet management、benchmarking 要求

### 推断（需面试确认）
- 上海团队很可能不是 DGX Cloud 的全栈团队，而是平台质量/test engineering/SWQA 团队
- 上海可能负责：测试自动化框架、AI-assisted QA 工具开发、回归测试、customer issue repro、observability validation、large-cluster simulation
- 美国团队（Santa Clara 等）可能负责：核心平台开发、架构决策、Lepton / AI Efficiency / control plane / resiliency stack 的一部分
- 团队可能处在整合和快速产品化阶段：Run:ai 收购、Lepton marketplace、DSX OS/NCP requirements、internal AI factory 战略都在 2024-2026 之间集中变化
- 如果这个岗位挂在 AI SWQA，而不是 DGX Cloud product engineering，日常可能更偏质量体系和 release gates；如果嵌入 DGX Cloud/Lepton engineering，日常会更接近平台测试框架和 failure/reliability tooling

### 面试中要确认的关键问题
1. 这个岗位具体测试的是 Run:ai on DGX Cloud、DGX Cloud Lepton、DSX/NCP validation，还是跨 DGX Cloud 的 shared QA platform？
2. 上海团队的 scope：整个 DGX Cloud 平台测试，还是某个模块（如 observability、workload scheduler、Lepton endpoints/batch jobs、AI-assisted QA tooling）？
3. 团队目前几个人？是 build from scratch 还是接手已有测试资产？
4. 和美国/以色列/其他团队的关系：独立测试团队、AI SWQA 中心，还是嵌入式 SDET？
5. 测试框架开发的自由度：自建还是基于现有框架（如 pytest + K8s client、internal framework、Run:ai tooling）？
6. 入职三个月内的首要目标是什么：coverage、flaky、customer repro、large cluster simulation、observability validation，还是 AI-assisted QA tooling？

## 八、DGX Cloud 可靠性挑战（SDET 视角）

基于架构和共享责任模型，推断出的关键可靠性风险点：

1. **CSP 底层故障的可见性**：NVIDIA 负责 CSP 基础设施监控，但 CSP 层面的故障（如 AWS 可用区中断）的检测和通知链路有多可靠？
2. **控制平面故障的 blast radius**：Run:ai SaaS 控制平面挂了，所有客户的 GPU 集群是否还能正常调度？
3. **GPU 节点的静默故障**：GPU ECC 错误、NVLink 降级、显存坏块——这些不一定导致 workload crash，但会导致结果不正确
4. **多租户隔离的真实性**：虽然每个客户是 dedicated cluster，但 K8s 层面的 namespace 隔离、网络策略是否正确执行？
5. **监控数据的完整性**：DCGM 指标和实际 GPU 状态是否一致？监控 pipeline 本身挂了怎么办？
6. **Workload 调度的公平性**：多 project 竞争同一 GPU 资源时，调度是否公平？有没有饥饿问题？

## 九、决策框架

### 这个岗位对 Tang Ziya 的价值

**强的点：**
- NVIDIA 的品牌和技术深度——做两年 DGX Cloud SDET，后面任何 AI infra 公司都会认
- 直接接触 GPU 集群的运维现实——这是在别处很难获得的经验
- AI-assisted QA 方向——如果你未来想做 AI testing/validation infra，这是非常好的起点
- 上海——在本地，不用 relocation

**需要想清楚的点：**
- SDET 的角色天花板——如果你最终想做 AI infra 的 architect/SWE 而非 testing，这个路径可能不够直接
- 上海团队的 ownership 边界——如果是执行美国团队测试计划的角色，成长空间有限
- PhD 背景是否被充分利用——如果你的 PhD 训练（独立研究、系统设计）和日常工作（执行 test case）差距太大，一年后可能会有挫败感

### 面试中的判断标准

**绿灯信号：**
- 上海团队自己有 platform ownership，不只是执行
- AI-assisted QA 是真实在做的 initiative，有 budget 和人
- 入职后有技术方向选择空间（可以偏 framework 开发而非纯测试执行）
- 面试官能描述具体的失败场景和技术挑战

**黄灯信号：**
- 上海团队主要是 remote execution，核心决策在美国
- AI-assisted QA 还在"探索阶段"，不确定什么时候落地
- 日常工作 60%+ 是 test case execution 而非 framework development

**红灯信号：**
- 团队规模太小（<3 人），没有 mentor
- 测试对象主要是 UI/CLI 而非核心平台逻辑
- 对 GPU/AI workload 的实际接触远低于 JD 描述

## 十、来源

- NVIDIA DGX Cloud 产品页：https://www.nvidia.com/en-us/data-center/dgx-cloud/
- Run:ai on DGX Cloud 文档：https://docs.nvidia.com/dgx-cloud/run-ai/latest/overview.html
- DGX Cloud Lepton 文档：https://docs.nvidia.com/dgx-cloud/lepton/get-started/
- DGX Cloud for Developers：https://developer.nvidia.com/dgx-cloud
- DGX Cloud Lepton endpoint 文档：https://docs.nvidia.com/dgx-cloud/lepton/features/endpoint/configurations/
- DGX Cloud Lepton 新闻稿 PDF：https://nvidianews.nvidia.com/_gallery/download_pdf/682ab72f3d6332a9c10b1a24/
- NVIDIA DSX Documentation：https://docs.nvidia.com/dsx/home
- NVIDIA DSX telemetry and observability：https://docs.nvidia.com/dsx/part-1-software-reference-guide/telemetry-and-observability
- NVIDIA Requirements for AI Clouds - Capacity and Fleet Management：https://docs.nvidia.com/dsx/guides/nvidia-requirements-for-ai-clouds/capacity-and-fleet-management
- NVIDIA Cloud Accelerator / NCX overview：https://docs.nvidia.com/ncx/
- DGX Cloud Lepton adjacent job mirror：https://www.applinity.com/jobs/a3d6f403-c97b-4496-af30-de58fec1cb13
- DCGM + K8s 监控博客：https://developer.nvidia.com/blog/monitoring-gpus-in-kubernetes-with-dcgm/
- JD (JR2017224)：https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite/job/China-Shanghai/Senior-DGX-Cloud-Test-Development-Engineer--SDET_JR2017224
- NVIDIA 2023 DGX Cloud 新闻稿：https://investor.nvidia.com/news/press-release-details/2023/NVIDIA-Launches-DGX-Cloud-Giving-Every-Enterprise-Instant-Access-to-AI-Supercomputer-From-a-Browser/default.aspx
