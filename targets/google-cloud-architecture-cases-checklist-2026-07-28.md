# Google 内推岗位：官方频道架构信号与案例学习清单

- 观察截止：2026-07-28
- 目标岗位假设：Google Cloud Professional Services / Consulting 方向的 senior engineer / architect
- 已知关键词：infrastructure provisioning、DevOps、enterprise cloud design、GPU / AI infrastructure、Kubernetes、客户项目
- 重要边界：正式 JD、requisition、level、团队归属和工作占比仍未知。下面是定向准备，不是对面试题目的断言。

## 结论先行

不要按发布时间顺序刷完 Google 的频道，也不要把准备变成产品名记忆。

对这个岗位，当前最有价值的学习顺序是：

1. 企业 cloud foundation、IaC 和迁移交付；
2. 根据 workload 选择 Cloud Run、GKE、VM、CPU、GPU 或 TPU；
3. GKE 上的容量、调度、数据局部性、推理延迟和成本；
4. 安全边界、策略即代码、可观测性和故障恢复；
5. 把 PoC 变成可治理、可回滚、可运营的生产系统；
6. 最后才是具体产品的新功能。

原因：内推者描述的不是纯 GPU kernel 或纯 Kubernetes 运维岗，而是能把客户约束翻译成企业架构、亲手落地并解释取舍的人。GPU / AI infra 是你的差异化，不应遮住 enterprise design 和 delivery 这条主线。

## 最近官方账号在发布什么

### [Google Cloud Tech](https://www.youtube.com/@googlecloudtech/videos)

截至 2026-07-28，最近一批内容集中在：

- [AlloyDB hybrid search](https://www.youtube.com/watch?v=vYB0P9rPXt8)：vector search、full-text search、RRF 和 Elasticsearch FDW；
- [BigQuery + ADK + MCP + Cloud Run 数据 agent](https://www.youtube.com/watch?v=o3aE4tw3vrI)：把企业数据能力暴露给自然语言入口；
- [YouTube 如何让 AI 原型安全进入生产](https://www.youtube.com/watch?v=IYnUpJi7zjY)：sandbox、快速试错、数据与安全 guardrail；
- [用 Model Armor 保护分布式 multi-agent 系统](https://www.youtube.com/watch?v=P6cyzDDAhMA)：PII 处理、prompt injection、red team、Terraform policy-as-code；
- agent harness、context engineering、SDLC automation 等开发工作流内容。

### [Google Cloud](https://www.youtube.com/@googlecloud/videos)

2026-07-24 发布的两条内容与岗位最贴近：

- [Building Enterprise AI Agents on Google Cloud with NVIDIA GPUs & Models](https://www.youtube.com/watch?v=TZTDqtSpzv8)
- [AI Agent Infrastructure Decoded: CPU vs. NVIDIA GPUs on Google Cloud](https://www.youtube.com/watch?v=r9SIOvvNzJw)

它们的共同信息不是“agent 必须上 GPU”，而是把 agent workflow 拆成不同计算面：普通 CPU、serverless Cloud Run、GPU 加速和 GKE sandbox 各自处理适合自己的部分。

该频道同时密集发布 `New Way Now` 客户案例。它们技术深度不一定够，但适合练习从业务结果倒推架构约束：为什么客户现在要改、什么指标算成功、谁承担迁移风险。

### [Google for Developers](https://www.youtube.com/@GoogleDevelopers/videos)

最近内容包括：

- 2026-07-27 的 [dependency resolution challenge](https://www.youtube.com/shorts/UUozyqDNRGg)；
- 2026-07-22 的 [WebMCP](https://www.youtube.com/shorts/eiRlCVtzlm4) 和 [LLM training 介绍](https://www.youtube.com/watch?v=JRArFxEfyQU)；
- 2026-07-17 的 [Gemini Interactions API](https://www.youtube.com/watch?v=iOK1-b_9Dlg)。

它能帮助理解 API 与开发者界面变化，但对当前 cloud architect / Professional Services 假设的投入产出低于 Google Cloud Tech、Architecture Center 和 GKE 官方博客。

### 从发布组合得到的架构信号

这是推断，不是正式岗位要求：

1. **AI 已从单模型调用转向系统工程。** 需要同时处理执行环境、身份、网络、数据、策略、成本和可观测性。
2. **算力正在异构化。** 控制流、sandbox、RAG、模型推理和训练不应默认放在同一种硬件或 runtime 上。
3. **调度需要理解 workload 状态。** 推理路由开始考虑 KV cache、prefix 和模型服务器状态，而不只是 round-robin。
4. **企业采用的瓶颈是治理和运营。** landing zone、IAM、policy-as-code、审计、回滚和迁移波次决定 PoC 能否进入生产。
5. **平台价值来自降低长期操作负担。** managed service、声明式配置和标准接口的意义，是减少客户自建控制面的数量和故障面。

## 对岗位现实的当前判断

### 当前假设

如果这确实是 Google Cloud Professional Services / Consulting 的直接岗位，最可能被奖励的是：发现客户约束、形成可辩护的 target architecture、用 IaC 和 DevOps 方法落地、控制迁移风险，并能在性能、安全、可靠性、成本之间说明取舍。

### 最强信号

- 内推描述明确出现 infrastructure provisioning、DevOps 和 enterprise cloud design。
- Google Cloud 的 Professional Services 迁移方法明确包含 technical workshop、design document、migration plan、生产部署、issue/risk tracking。
- 最新 GKE / AI infra 内容反复把安全、调度、成本和生产可运维性放在产品能力之前。

### 团队与管理方式

- manager 类型：**不明确**；现有证据不足以判断 builder、operator 或 politician。
- team mode：大概率是 **growth + customer delivery**；若岗位长期驻场或承担升级处理，也可能混入 firefighting。
- 权力与激励：客户业务 owner、安全团队、平台团队、Google account team 和交付伙伴可能同时影响设计。技术上“最好”的方案未必能通过预算、合规、技能和迁移窗口。

### 主要风险

- 正式岗位可能更偏 presales、delivery、GKE platform 或 GPU performance，当前无法确定。
- 你的 GPU / AI infra 证据强，但长期生产 GKE platform ownership 和企业 GCP landing-zone ownership 仍是边界。
- 只谈新产品容易显得像看过发布会；只谈 kernel 又会错过 enterprise architect 的评价面。

### 下一步验证

在投入更多时间前，向内推者或 recruiter 确认：

- 正式 title、level、requisition 和团队；
- presales / architecture / hands-on implementation / escalation 的工作占比；
- GKE、GPU / AI infra、enterprise foundation 各自的权重；
- 面试是否包含 system design、customer scenario、GCP product depth、coding 或 troubleshooting。

## 统一的架构思考顺序

每个案例都按同一顺序回答：

1. **Outcome**：客户为什么现在要做，成功指标是什么？
2. **Workload**：流量、并发、数据量、延迟、批处理/在线、CPU/GPU 特征是什么？
3. **Constraints**：预算、期限、团队技能、数据驻留、合规、RTO/RPO 和依赖是什么？
4. **Boundaries**：信任边界、故障域、管理边界、客户与 Google 的责任边界在哪里？
5. **Choice**：为什么选这个 deployment archetype、runtime、compute、network 和 storage？
6. **Operations**：怎样发布、观测、扩缩、升级、回滚和处理 incident？
7. **Trade-off**：至少给一个可行替代方案，并说明为什么现在不选。
8. **Delivery**：PoC、pilot、migration wave、production handoff 各自交付什么证据？

产品名只能出现在第 5 步以后。

## Learn by cases

### Case 1：企业 foundation 与迁移

**场景**

一家已有本地机房、Azure 业务和 GPU 研究集群的企业，要把第一批生产服务与 AI workload 放到 Google Cloud，但安全团队不允许默认公网访问，业务要求可回滚。

**官方材料**

- [Enterprise foundations blueprint](https://docs.cloud.google.com/architecture/blueprints/security-foundations)
- [Migrate to Google Cloud: Get started](https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started)
- [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework)

**要做的架构判断**

- organization / folder / project 怎样按环境、团队和责任拆分；
- Shared VPC、IAM group、service account、secret、集中日志和 org policy 放在哪里；
- Terraform、review、policy check 和 deployment identity 怎样组成 GitOps 路径；
- workload 属于 rehost、replatform、refactor 还是 rebuild；
- 如何按 assess → plan → deploy → optimize 分波迁移；
- 验收、rollback、风险台账和生产 handoff 谁负责。

**必须产出**

- 一张 landing-zone 图；
- 一页 migration wave 表；
- 三项主要风险、owner、验证方式和 rollback trigger；
- 3 分钟口述：“为什么不直接先建一个 GKE cluster”。

**映射到你的经历**

- 可用：多云环境、Microsoft 客户生产问题、环境/日志/复现/影响的证据链。
- 边界：不要声称曾长期拥有企业级 GCP foundation；把它作为你正在补齐的设计能力。

### Case 2：CPU、GPU、Cloud Run 与 GKE 怎么分工

**场景**

客户要上线一个多 agent 药物研发系统：请求突发明显；多数步骤是 API / RAG / orchestration，少数模型必须运行 NVIDIA GPU；agent 还要执行不可信代码。

**官方材料**

- [Enterprise AI agents on Google Cloud with NVIDIA](https://www.youtube.com/watch?v=TZTDqtSpzv8)
- [CPU vs. NVIDIA GPUs on Google Cloud](https://www.youtube.com/watch?v=r9SIOvvNzJw)
- [Cross-cloud infrastructure innovation for the agentic enterprise](https://cloud.google.com/blog/products/compute/cross-cloud-infrastructure-at-next26/)

**要做的架构判断**

- 哪些是 branchy control flow，哪些是真正的 accelerator workload；
- 何时用 Cloud Run 的低操作负担，何时需要 GKE 的调度、网络和 runtime 控制；
- model API、self-hosted inference、GPU VM / GKE 和 managed AI platform 的边界；
- sandbox 的 kernel/network isolation、启动延迟和成本；
- 是否需要混合云连接、数据不出域或 dedicated capacity。

**必须产出**

- `workload component → runtime → compute → reason` 决策表；
- 一张请求路径图，标出 CPU、GPU、数据和 sandbox；
- 两个降级策略：GPU 不可用、外部模型 endpoint 不可用；
- 3 分钟口述：“为什么不是所有东西都放进同一个 GPU GKE cluster”。

**映射到你的经历**

- 可用：H800 CUDA kernel、workload-aware CPU fallback、SGLang / vLLM 和容器化任务。
- 边界：个人项目和研究 infra 不等同于企业多租户 GKE 生产 ownership。

### Case 3：GKE 推理路由、KV cache 与 SLO

**场景**

企业客服 agent 共享很长的 system prompt 和知识上下文。现有 round-robin routing 让 GPU 重复计算，TTFT 抖动且 accelerator 利用率不稳定。

**官方材料**

- [GKE Inference Gateway delivers up to 92% faster AI responses](https://cloud.google.com/blog/products/containers-kubernetes/gke-inference-gateway-prefix-caching-accelerates-ai-inference)
- [What’s new in GKE at Next ’26](https://cloud.google.com/blog/products/containers-kubernetes/whats-new-in-gke-at-next26)

**要做的架构判断**

- 为什么通用 round-robin 不理解 KV cache locality；
- routing metric、prefix hash、queue depth 和 model-server health 怎样参与选择；
- TTFT、ITL、throughput、cache hit rate、GPU utilization 哪些是 SLI；
- cache 热点、pod failure、scale-out cold start 和版本切换会怎样破坏局部性；
- predictive routing 的收益是否值得增加控制面复杂度。

**必须产出**

- 一张从 gateway 到 model pod 的 sequence diagram；
- SLO / SLI 表和 dashboard 草图；
- benchmark 设计：baseline、变量、同硬件对照、warm-up、P50/P95/P99；
- failure matrix：cache miss、pod crash、node shortage、bad rollout。

**映射到你的经历**

- 可用：SGLang / vLLM、structured logs、failed-run triage、benchmark gate。
- 要补：把“模型能跑”提升为“路由、缓存、容量和用户延迟如何共同决定生产效果”。

### Case 4：分布式 agent 的 defense in depth

**场景**

agent 能调用内部数据库、浏览器和代码执行工具。客户担心 prompt injection、PII 泄露、越权工具调用、恶意 egress 和成本型 DoS。

**官方材料**

- [Secure distributed multi-agent systems with Model Armor](https://www.youtube.com/watch?v=P6cyzDDAhMA)
- [Agent Sandbox on GKE and Agent Substrate](https://cloud.google.com/blog/products/containers-kubernetes/bringing-you-agent-sandbox-on-gke-and-agent-substrate)
- [k8s-aibom: runtime AI bill of materials](https://cloud.google.com/blog/products/identity-security/introducing-k8s-aibom-on-gke-for-automated-ai-bills-of-materials)

**要做的架构判断**

- 在 ingress、prompt、agent gateway、tool、sandbox、data store 和 egress 各放什么控制；
- user identity、agent identity、tool identity 如何分离；
- PII redaction、Model Armor、IAM、network policy 和 secret management 谁解决什么问题；
- policy-as-code 如何进入 CI/CD，怎样防止 dev / prod drift；
- red-team test、audit log、runtime inventory 和 incident response 如何闭环。

**必须产出**

- trust-boundary 图；
- 五条 abuse case 及检测/阻断/恢复措施；
- 一条 Terraform / policy-as-code promotion 流程；
- 3 分钟口述：“为什么一个 prompt filter 不等于 agent security”。

**映射到你的经历**

- 可用：sandboxed execution、tool-call inspection、trace/replay、dependency isolation。
- 要补：企业 IAM、网络出口、审计和合规证据的系统化表达。

### Case 5：GKE 大规模 AI 调度

**场景**

同一 AI 平台承载低优先级数据处理、可排队训练和高优先级在线推理。客户问：是做一个大 cluster、多个 cluster，还是跨 region 管理？

**官方材料**

- [How Google built a 130,000-node GKE cluster](https://cloud.google.com/blog/products/containers-kubernetes/how-we-built-a-130000-node-gke-cluster/)
- [What’s new in GKE at Next ’26](https://cloud.google.com/blog/products/containers-kubernetes/whats-new-in-gke-at-next26)
- [GKE standby buffers](https://cloud.google.com/blog/products/containers-kubernetes/gke-standby-buffers-speed-up-autoscaling-for-less-spend/)

**要做的架构判断**

- scale 不只是 node 数，还包括 API QPS、object 数、pod launch rate、scheduler throughput、storage 和 network；
- Kueue / JobSet 怎样表达 quota、priority、gang-like workload 和 fair sharing；
- active / standby buffer 怎样交换成本与启动延迟；
- 单 cluster 的共享效率与 blast radius，和多 cluster 的隔离与操作负担如何权衡；
- accelerator capacity、power、region、data locality 和 cross-region failure 如何影响拓扑。

**必须产出**

- bottleneck tree：control plane、scheduler、compute、network、storage、application；
- workload priority 与 quota 表；
- 单 cluster / multi-cluster / cross-region 三方案比较；
- scale test 计划和停止条件。

**映射到你的经历**

- 可用：A800 / H800、torchrun、任务失败排查和资源受限环境。
- 边界：不要把官方 130k-node 结果说成自己的规模；重点复述其拆解问题的方法。

### Case 6：从快速原型到生产

**场景**

业务团队两周做出一个有价值的 AI 原型，但它使用个人凭据、测试数据、手工部署和不可复现的 prompt。平台团队需要决定是否、怎样进入生产。

**官方材料**

- [Why AI apps fail in production — YouTube prototyping stack](https://www.youtube.com/watch?v=IYnUpJi7zjY)
- [BigQuery AI agent with ADK, MCP and Cloud Run](https://www.youtube.com/watch?v=o3aE4tw3vrI)

**要做的架构判断**

- exploratory sandbox 和 production environment 如何隔离；
- 哪些代码可以丢弃，哪些接口、eval、data contract 和 trace 必须保留；
- service identity、secret、quota、approval、CI/CD、canary 和 rollback 怎样补齐；
- 准确性、延迟、安全、成本和人工接管的上线 gate 是什么；
- 谁接 on-call，怎样定义 unsupported behavior。

**必须产出**

- prototype → pilot → production 的 promotion gates；
- release、rollback 和 incident checklist；
- 最小 observability schema；
- 3 分钟口述：“怎样保留快速试错，同时不把试验性风险带入生产”。

## 每个案例的完成清单

不要因为“看完视频”就打勾。只有产出可检查的东西才算完成。

- [ ] 用一句话写清业务 outcome，不出现产品名。
- [ ] 列出用户、owner、operator、安全团队和外部依赖。
- [ ] 写出流量、数据、延迟、可用性、RTO/RPO、预算和时间假设。
- [ ] 标出信任边界、故障域和责任边界。
- [ ] 画出请求、数据和控制流。
- [ ] 说明 compute、runtime、network、storage 和 deployment archetype 的选择。
- [ ] 给出至少一个可行替代方案和不选它的理由。
- [ ] 定义 SLI / SLO、logging、tracing、alert 和 capacity signal。
- [ ] 说明 IaC、CI/CD、policy check、rollout 和 rollback。
- [ ] 列出三个最可能的 failure mode 及验证方法。
- [ ] 写出 PoC、pilot、production 各自的进入和退出条件。
- [ ] 用一段自己的经历做类比，同时明确经验边界。
- [ ] 录一段 3 分钟口述：context → constraints → design → trade-off → operations。
- [ ] 写五个需要向客户追问、会改变设计的问题。

## 七次练习安排

每次 60–90 分钟；不要求真实创建收费云资源。

| 次数 | 内容 | 最小产出 |
| --- | --- | --- |
| 1 | Case 1：foundation 与迁移 | landing-zone 图 + migration waves |
| 2 | Case 2：runtime / compute 选型 | 决策表 + 请求路径 |
| 3 | Case 3：GKE inference | sequence diagram + SLO + benchmark |
| 4 | Case 4：agent security | trust boundaries + abuse cases |
| 5 | Case 5：scale 与 scheduling | bottleneck tree + topology trade-off |
| 6 | Case 6：prototype to production | promotion gates + rollback |
| 7 | 综合 mock：同一客户从 discovery 到 handoff | 10 分钟白板讲解 + 追问清单 |

综合 mock 使用这一题：

> 一家受监管企业要把本地 GPU 上的 RAG / agent PoC 迁移到 Google Cloud，要求中国团队可运维、敏感数据不出批准边界、P95 首 token 延迟可控、成本可追踪，并且三个月内完成第一批生产上线。请先提问，再给 target architecture、迁移波次、主要风险和验证计划。

## 面试前最终检查

- [ ] 已拿到正式 JD、requisition、level 和团队归属。
- [ ] 能在 60 秒内说明自己的 GPU / AI infra、cloud incident 和客户协作证据。
- [ ] 能先问需求，不直接从 GKE 或 GPU 开始回答。
- [ ] 能解释 Cloud Run、GKE、VM、managed AI service 的选择边界。
- [ ] 能解释 zonal、regional、multi-regional、hybrid、multicloud 的代价。
- [ ] 能画 enterprise foundation：resource hierarchy、IAM、Shared VPC、logging、policy、IaC。
- [ ] 能用 SLO、failure domain、capacity 和 rollback 讨论生产系统。
- [ ] 能讨论成本、合规、团队技能和交付期限，而不只谈性能。
- [ ] 准备两个 incident / troubleshooting 故事和一个 architecture trade-off 故事。
- [ ] 对没有长期生产 ownership 的领域使用准确边界，不包装成做过。

## 观看与笔记规则

- 频道按“信号源”使用，不按“课程”使用。
- 新视频先只看标题和简介；不能对应以上案例就进入 backlog。
- 一个案例最多保留三份官方材料：一条视频、一篇架构文档、一篇产品/客户案例。
- 每条笔记必须含 `problem / constraints / choice / trade-off / operations / evidence gap`。
- preview、private GA、GA 必须分开记录；不能把发布会能力当成所有客户都能立即使用。
- 官方 benchmark 先看 workload、硬件、baseline 和指标定义，再引用数字。
