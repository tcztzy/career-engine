# Google Cloud 内推岗位反向定位

- 检索日期：2026-07-29
- 来源：Google Careers 当前公开职位页
- 已知线索：
  - 办公地点可选北京、上海、深圳；
  - 面向大客户；
  - 帮助客户使用 GCP 的 GPU；
  - senior engineer / architect；
  - infrastructure provisioning、DevOps、cloud enterprise design；
  - 早期口头信息还出现 GPU kernel、AI infrastructure、cloud、Kubernetes 和客户项目。

## 当前结论

公开岗位中没有一个 JD 同时逐字包含全部线索，但有两个岗位分别精确覆盖两组信息：

1. **Cloud Architect, Google Cloud (Mandarin, English)**
   精确覆盖北京/上海/深圳、Google Cloud Consulting Professional Services、infrastructure provisioning、DevOps、enterprise cloud solution 和客户项目交付。
2. **Customer Solution Architect, High Performance Computing, Google Cloud**
   精确覆盖大客户、HPC/GPU、客户模型与数据管线 profiling、custom kernel、GPU/TPU debug 和大型 infrastructure farm。

最合理的解释是：

> 内推岗位属于公开的 Cloud Architect job family，但实际 domain / customer engagement 偏 GPU 和 AI infrastructure；或者联系人把相邻的 Professional Services Cloud Architect 与 Customer Engineering HPC specialist 两个岗位的描述混在了一起。

在拿到 requisition ID 前，不能证明是哪一个。

## 候选 1：Cloud Architect, Google Cloud

- 官方职位：[Cloud Architect, Google Cloud (Mandarin, English)](https://www.google.com/about/careers/applications/jobs/results/84673919864185542-cloud-architect-google-cloud-mandarin-english?q=Google%20Cloud&location=Shenzhen%2C%20Guangdong%20Province%2C%20China)
- Google Careers ID：`84673919864185542`
- level：Mid
- 地点：**北京、上海、深圳**
- 组织：**Google Cloud Consulting Professional Services**
- 当前状态：2026-07-29 官方页显示 `Apply`

### 直接证据

最低要求：

- 3 年 infrastructure provisioning、DevOps、CI 或 delivery；
- 设计 cloud enterprise solutions，并支持 customer projects 完成交付；
- Python / Java / Go / C / C++ 等通用语言和软件设计；
- 中英文客户关系管理。

Preferred：

- advanced computational model interaction、dual encoders、embedding vectors；
- prototype / application；
- IAM、data protection、encryption、certificate / key management；
- container 与 GKE。

职责：

- 解决复杂 cloud platform / infrastructure 问题；
- 与客户设计并实施 cloud architecture、migration 和 application optimization；
- 做 technical advisor 和 troubleshooting；
- 输出 best practices、tutorial、blog 和 sample code；
- 区域内出差最高 30%。

### 为什么它最可能

- 三个办公地点完全一致；
- Professional Services 完全一致；
- infrastructure provisioning、DevOps、enterprise design 几乎与内推描述逐字一致；
- 工作不是纯售前：JD 明确包含 implement、troubleshooting 和 customer project completion；
- GPU 可能是该 headcount 的 domain specialization，而通用公开 JD 没有写到具体客户场景。

### 与用户的匹配

- 强：Python / C / C++ / Rust 邻近能力、云与生产问题诊断、客户支持、GPU/AI infra、原型和公开工程项目；
- 中：Docker / Kubernetes / GKE、CI/CD、跨云环境；
- 需准确表述边界：企业级 GCP landing zone、长期生产 GKE ownership、IAM / network / policy-as-code 的直接所有权。

## 候选 2：Customer Solution Architect, High Performance Computing

- 官方职位：[Customer Solution Architect, High Performance Computing, Google Cloud](https://www.google.com/about/careers/applications/jobs/results/76032391977542342-customer-solution-architect-high-performance-computing-google-cloud?q=GPU&location=Beijing%2C%20China&location=Shanghai%2C%20China&location=Shenzhen%2C%20China)
- Google Careers ID：`76032391977542342`
- level：Advanced
- 地点：北京、上海；公开页**没有深圳**
- 组织：Customer Engineering / customer developing organization
- 当前状态：2026-07-29 官方搜索结果和详情页显示 `Apply`

### 直接证据

最低要求：

- 10 年 customer-facing / support 场景中的 cloud-native architecture；
- 在 HPC hardware 上用 TensorFlow、PyTorch 或 JAX 开发并部署模型。

Preferred：

- HPC 环境与 infrastructure open-source contribution；
- custom kernel、XLA 等底层性能优化；
- 大型 infrastructure farm 设计；
- XProf、PyTorch Profiler、NVIDIA Nsight 等 GPU / TPU profiling 与 debugging。

职责：

- 面向客户推荐 integration strategy、enterprise architecture、platform 和 application infrastructure；
- 识别客户优先级、technical objections 和 blockers；
- 对客户模型和 data pipeline 做 accelerator performance profiling 和 optimization；
- 同时承担 partner GTM、pipeline 和 business growth 责任。

### 为什么它也高度可能

- “帮助大客户使用 GCP GPU”几乎就是这份 JD 的核心；
- GPU kernel、AI infra、cloud、客户项目等早期口头线索全部匹配；
- 你的 CUDA kernel、H800/A800、SGLang / vLLM、profiling / benchmark 证据比一般 cloud architect 更有差异化。

### 主要疑点

- 公开地点只有北京和上海，不含深圳；
- 它属于 Customer Engineering，而不是 Professional Services；
- 最低要求写 10 年相关 customer-facing cloud-native architecture，用户当前证据是 7 年以上的组合经历，并非 10 年直接同类 ownership；
- 职责含 GTM / pipeline growth，可能比口头描述更偏 presales 和 partner influence。

## 候选 3：Strategic Cloud Architect, Google Cloud

- 官方职位：[Strategic Cloud Architect, Google Cloud (Mandarin, English)](https://www.google.com/about/careers/applications/jobs/results/138886135240630982-strategic-cloud-architect/)
- Google Careers ID：`138886135240630982`
- level：Advanced
- 地点：北京、上海；不含深圳
- 组织：Google Cloud Consulting Professional Services
- 当前状态：2026-07-29 官方页显示 `Apply`

### 它与候选 1 的关系

职责和 job family 基本相同，但门槛从 3 年提高到：

- 8 年 infrastructure provisioning、DevOps、CI 或 delivery；
- Advanced level，强调模糊问题、决策和 stakeholder influence。

它更像候选 1 的高级 ladder sibling，而不是另一个 GPU 专项岗位。

### 判断

- “senior engineer / architect”与它一致；
- Professional Services 和内推关键词一致；
- 但地点缺深圳，GPU 也不是显式职责；
- 用户有 7 年以上组合经历，不等于 8 年直接 infrastructure provisioning / DevOps。

在没有 level 确认前，不建议同时用两个 referral slot 投 Cloud Architect 与 Strategic Cloud Architect。

## 低可能候选

### Forward Deployed Architect Manager, Generative AI

- [官方职位](https://www.google.com/about/careers/applications/jobs/results/115101585607926470-forward-deployed-architect-manager-generative-ai-google-cloud?location=shenzhen%2C+guangdong+province%2C+china)
- 地点：上海、北京、新加坡；
- 要求 2 年 people management；
- 重点是带领 Great China FDA 团队交付 multi-agent / RAG 系统。

它面向大客户且 hands-on，但没有深圳，也要求明确的人员管理经历；除非联系人说这是 manager headcount，否则不应当作目标岗位。

### Technical Success Account Manager, Google Cloud Consulting

- [官方职位](https://www.google.com/about/careers/applications/jobs/results/81869092545274566-technical-success-account-manager-google-cloud-consulting)
- 地点：北京；
- 要求 15 年 customer-facing technical experience；
- 重点是关键客户 platform health、technical governance、reliability、escalation 和长期优化。

它符合“大客户支持”，但不符合 GPU 专项、三地选择和当前年限，应排除。

## 线索对照

| 已知线索 | Cloud Architect | Strategic Cloud Architect | HPC Customer Solution Architect |
| --- | --- | --- | --- |
| 北京 / 上海 / 深圳 | **完全匹配** | 北京 / 上海 | 北京 / 上海 |
| Professional Services | **匹配** | **匹配** | 不匹配；Customer Engineering |
| infrastructure provisioning / DevOps | **明确要求** | **明确要求** | 非核心措辞 |
| enterprise cloud design | **明确要求** | **明确要求** | 明确，但偏 customer solution |
| 大客户技术支持 | 匹配 | 匹配 | **强匹配** |
| GCP GPU / HPC | 间接 | 间接 | **直接核心职责** |
| custom kernel / profiler | 未写 | 未写 | **明确 preferred** |
| 用户年限可辩护性 | **最好** | stretch | stretch |

## 建议的可能性排序

### 按“公开 requisition 是哪一个”

1. **Cloud Architect, Google Cloud**：最高可能。地点和内推措辞同时精确匹配。
2. **Customer Solution Architect, HPC**：中高可能。GPU 工作面精确匹配，但组织和地点有冲突。
3. **Strategic Cloud Architect**：中等可能。可能是联系人所说的 senior 版本，但更像高级 sibling。

### 按“实际日常工作最像什么”

1. **HPC Customer Solution Architect**
2. **Cloud Architect with GPU / AI infrastructure specialization**
3. **generic Strategic Cloud Architect**

## 在使用 referral slot 前发送这条确认消息

> 我在 Google Careers 上查到两个最吻合的在招岗位，想确认你说的是哪一个 requisition：
>
> 1）Cloud Architect, Google Cloud，ID `84673919864185542`，属于 Google Cloud Consulting Professional Services，地点是北京/上海/深圳，JD 重点是 infrastructure provisioning、DevOps、enterprise cloud architecture 和客户交付；
>
> 2）Customer Solution Architect, High Performance Computing，ID `76032391977542342`，地点是北京/上海，JD 重点是帮助客户在 GCP accelerator 上部署和优化模型，包括 GPU/TPU profiling、custom kernel 和大型 infrastructure farm。
>
> 你提到的岗位属于 Professional Services 还是 Customer Engineering？深圳是该 requisition 的正式地点，还是内部可以协调？如果方便，直接把 job ID 或 Careers 链接发我即可。

这条消息只要求对方给一个可验证的 job ID，不需要继续描述模糊的团队名称。

## Referral slot 决策

- 先不要因为三个 slot 可用就同时投三个相邻岗位。
- 优先确认候选 1 与候选 2 哪个是内推者实际知道的 headcount。
- 若 24–48 小时内仍拿不到回复：
  - 第一优先考虑 Cloud Architect：门槛、地点和 Professional Services 最完整；
  - HPC Customer Solution Architect 只有在愿意接受 10 年要求的 stretch、并能把 GPU 证据放在第一页时再考虑；
  - Cloud Architect 与 Strategic Cloud Architect 二选一，不建议同投。

## 对准备方向的修正

在确认前，准备内容按共同交集组织：

1. customer discovery：业务目标、GPU workload、数据、延迟、容量、合规；
2. enterprise foundation：IAM、network、project hierarchy、IaC、CI/CD；
3. runtime / accelerator choice：GKE、VM、managed service、GPU / TPU；
4. profiling：model、kernel、data pipeline、storage、network 和 scheduling bottleneck；
5. delivery：PoC、migration、production gate、observability、rollback；
6. customer communication：technical objection、风险、成本和 business value。

确认是 Cloud Architect 后，增加 landing zone、migration 和 DevOps 权重；确认是 HPC Customer Solution Architect 后，增加 profiler、kernel、distributed training / inference 和 GTM objection handling 权重。
