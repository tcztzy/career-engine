# 2026 云厂商增长与 LLM 推理需求：Google Cloud 求职背景

- 观察截止：2026-07-29，中国标准时间
- 范围：Google Cloud、Microsoft Azure、AWS、Oracle Cloud Infrastructure
- 用途：判断“云增长是否由 LLM 推理需求驱动”，并翻译成 Google Cloud 大客户 GPU / AI infrastructure 岗位的工作现实
- 时点提醒：[Microsoft 将在美国时间 7 月 29 日盘后发布 FY2026 Q4](https://news.microsoft.com/source/2026/07/08/microsoft-announces-quarterly-earnings-release-date-68/)；[Amazon 将在美国时间 7 月 30 日发布 2026 Q2](https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-to-Webcast-Second-Quarter-2026-Financial-Results-Conference-Call/default.aspx)。本笔记对两家公司使用截至当前已经发布的 FY2026 Q3 / 2026 Q1 数据。

## 结论

更准确的说法是：

> 2026 年几家主要云厂商的基础设施业务确实同步加速，LLM / agent 的生产推理是重要增量来源，而且 token 使用量、客户消费、芯片预订和供需缺口都能交叉验证；但没有一家披露可以单独核算的 “inference revenue”。增长还混合了模型训练、传统云迁移、数据库与安全、AI 应用订阅、CPU workload，以及部分硬件销售。

因此：

- **“业务增长很快”成立。**
- **“推理需求暴增”也成立。**
- **“云增长主要或全部由推理造成”目前不能由公开财报证明。**

对求职最有用的判断不是押注一个收入占比，而是看见工作重心已经从“客户能不能拿到 GPU”变成：

> 怎样把有限、昂贵的 accelerator capacity 变成稳定的生产 consumption，同时达到延迟、吞吐、安全、可靠性和单位经济性要求。

这正是 customer-facing Cloud Architect / HPC Customer Solution Architect 类岗位出现价值的地方。

## 最新数据对照

| 厂商 | 最新已发布季度 | 云业务增长 | 推理 / AI 使用的直接证据 | 不能据此推出什么 |
| --- | --- | --- | --- | --- |
| Google Cloud | 2026 Q2 | 收入 **$24.8B，+82% YoY**；Cloud operating income $8.8B | 第一方模型 API 约 **220 亿 tokens / 分钟**，上一季为 160 亿；接近 500 家 Cloud 客户过去一年各处理超过 1T tokens；管理层称模型需求仍受 supply constraint | Google Cloud 包含 GCP、Workspace 和其他 enterprise services，当前披露口径还包含 TPU systems 销售；82% 不是 inference revenue |
| Microsoft Azure | FY2026 Q3，对应 2026 年 1–3 月 | Azure and other cloud services **+40% YoY**；Microsoft Cloud 收入 $54.5B，+29% | AI business ARR 超过 $37B，+123%；300 多家客户预计今年各自在 Foundry 处理超过 1T tokens；Copilot 常用模型 inference throughput 提升 40%；需求仍超过可用产能 | Azure 增长明确同时来自 AI 与 non-AI services；AI ARR 还包含 first-party applications，不等于 Azure 推理收入 |
| AWS | 2026 Q1 | 收入 **$37.6B，+28% YoY**，为 15 个季度最快增速 | AWS AI revenue run rate 超过 $15B；Bedrock 客户支出 QoQ +170%，Q1 token 数超过此前所有年份总和；Bedrock 多数推理由 Trainium 承载 | AWS segment 还包括传统 EC2、storage、database、network 和迁移；芯片口径同时包含 Graviton、Trainium、Nitro |
| Oracle OCI | FY2026 Q4，截至 2026-05-31 | IaaS 收入 **$5.8B，+93% YoY** | Oracle 明确说 RPO 与收入增长来自 AI training and inferencing；大型 AI 合同中有客户预付或自供 GPU | OCI 基数比 Big Three 小；$638B RPO 是未来履约义务，不是当季收入，而且大量来自大型 AI 合同 |

### Google Cloud：当前最强的增长与推理样本

Alphabet 2026 Q2 财报把 Google Cloud 的 82% 增长归因于 enterprise AI solutions、enterprise AI infrastructure 和 core GCP services。Cloud 收入从 $13.6B 增至 $24.8B，经营利润从 $2.8B 增至 $8.8B。[Alphabet Q2 2026 earnings release](https://s206.q4cdn.com/479360582/files/doc_financials/2026/q2/2026q2-alphabet-earnings-release.pdf)

推理侧不只有管理层形容词：

- customer-facing model APIs 从一季度约 160 亿 tokens / 分钟增至二季度约 220 亿，QoQ 增约 37.5%；
- 接近 500 家 Cloud 客户过去 12 个月各处理超过 1T tokens；
- 超过 2,000 家企业各消费超过 100B tokens；
- Google 称需求仍超过可用供给；
- Gemini Flash 的卖点已经明确落到 performance / cost，AI Mode 也在持续降低每次响应成本。

这些指标证明生产使用和推理规模正在扩张，但不能把所有 token 都乘公开 API 单价估算收入：客户模型、批量折扣、缓存、自有 TPU / GPU、不同模态和内部产品的成本结构都不同。[Google CEO Q2 2026 remarks](https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q2-2026/)

一个需要在面试中主动识别的口径细节是：Alphabet 的 2026 Q2 报表写明 Google Cloud 也产生 TPU systems 销售收入。因此同比 82% 同时包含 recurring cloud consumption、subscription 和 product sales，不能与纯 IaaS consumption 等同。Google Cloud 的 segment operating income 也没有分摊部分 shared AI R&D；所以 $8.8B 不能直接理解成完整 AI stack 的利润。

### Azure：需求、产能与推理效率同时被披露

Azure 在 FY2026 Q3 增长 40%，公司明确说提前交付 capacity 带动了 AI 和 non-AI consumption，且广泛客户需求仍超过可用 capacity。[Microsoft FY2026 Q3 earnings call](https://www.microsoft.com/en-us/investor/events/fy-2026/earnings-fy-2026-q3)

更贴近推理工程的信号是：

- 新 GPU 从 dock 到 live 的时间年初以来缩短接近 20%；
- Copilot 常用模型 inference throughput 提升 40%；
- Maia 200 相对现有最新芯片的 tokens / dollar 提高 30% 以上；
- Foundry 中超过 300 家客户预计本年各处理 1T tokens，数量 QoQ 增长 30%；
- Cosmos DB 收入增长 50%，公司明确归因于 AI app workloads。

同时，Microsoft FY2026 Q3 CapEx 为 $31.9B，约三分之二用于 GPU、CPU 等短期资产；公司预计 2026 calendar-year CapEx 约 $190B，即便如此仍预计至少整个 2026 年受 capacity constraint。这里的核心经营问题已经是 capacity landing、fleet efficiency 和尽快把设备转为 revenue-ready。

### AWS：Bedrock 给出了最接近“推理消费暴增”的商业指标

AWS 2026 Q1 收入增长 28% 至 $37.6B，为 15 个季度最高增速；AWS operating income 为 $14.2B。[Amazon Q1 2026 results](https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-First-Quarter-Results/)

Amazon 对 inference 的披露比单看 AWS segment 更有解释力：

- AWS AI revenue run rate 超过 $15B；
- Bedrock 客户支出 QoQ 增长 170%；
- Bedrock 在 Q1 处理的 tokens 超过此前所有年份总和；
- Bedrock 多数 inference 在 Trainium 上运行，已有超过 125,000 家客户；
- Trainium2 基本售罄，Trainium3 接近 fully subscribed。

这是“客户正在为生产推理付钱”的强证据，但仍不能证明 AWS 的 28% 全部由推理驱动，因为传统 compute、storage、database、network 和迁移仍在同一 segment 中。[Amazon on AWS AI demand](https://www.aboutamazon.com/news/company-news/amazon-ceo-andy-jassy-aws-ai-q1-2026-earnings) [Amazon on custom silicon and Bedrock](https://www.aboutamazon.com/news/company-news/amazon-ceo-andy-jassy-amazon-chips-business-q1-2026-earnings)

### OCI：增长最陡，也最能显示大型 AI 合同的特殊性

Oracle FY2026 Q4 OCI IaaS 增长 93% 至 $5.8B，RPO 达到 $638B、YoY 增长 363%。公司直接把增长归因于 AI training and inferencing。[Oracle FY2026 Q4 results](https://investor.oracle.com/investor-news/news-details/2026/Oracle-Announces-Record-Q4-and-FY-2026-Results-Driven-by-Cloud-Infrastructure--Cloud-Applications/)

但 Oracle 同时披露，Q3 和 Q4 的多数 RPO 增量来自大型 AI 合同，客户预付 GPU 或直接向 Oracle 提供 GPU。这说明：

- AI labs 和大客户确实在锁定多年算力；
- 供给、融资和合同结构本身已经成为 cloud architecture 之外的核心经营约束；
- RPO 很大不等于短期、分散、稳定的 inference consumption，也可能包含训练集群和少数超大型客户。

## 为什么“推理”比两年前更重要

这是基于上述财报的分析，而不是厂商披露的统一收入拆分。

### 1. 训练是大额、阶段性的；推理更接近持续消费

frontier training 会占用巨大集群，但项目是阶段性的。进入生产的搜索、客服、coding、security、recommendation 和 agent workflow 会随每次用户或业务事件持续产生 token、database、storage 和 network consumption。

### 2. Agent 增加的是一次业务事件里的推理次数

普通 chat 可能是一问一答；agent 会进行 planning、retrieval、tool call、verification、retry 和多模型路由。即使用户数不变，每个完成任务产生的 model calls 和 context movement 也可能增加。

### 3. 推理需求会外溢到整个平台

模型服务不是孤立 GPU：

- 数据进入 storage、lakehouse、vector / relational database；
- request path 需要 load balancing、network、identity 和 policy；
- agent 需要 state、queue、sandbox 和 tool integration；
- 生产系统需要 logging、evaluation、security scanning 和 incident response。

所以厂商会说 AI 客户使用更多 cloud products。对岗位而言，这意味着只会调 GPU 参数远远不够。

### 4. 单位成本下降会同时扩大需求和压低单价

Google、Microsoft、AWS 都在强调 throughput、tokens / dollar、缓存、量化或自研芯片。更低的 cost per token 能解锁新 workload，但也意味着同样的 token 数不一定产生同等收入。

因此判断市场时要同时看：

1. token / request volume；
2. paid consumption；
3. accelerator utilization；
4. cost per successful task；
5. cloud revenue 与 operating cash flow。

只看 token 数或 GPU 数都不够。

## 这轮增长的反面

### CapEx 与自由现金流已经承压

- Alphabet Q2 CapEx 为 $44.9B，高于当季 $39.1B operating cash flow，free cash flow 为 **-$5.9B**；
- Microsoft FY2026 Q3 CapEx 为 $31.9B，cloud gross margin 受 AI infrastructure 和 usage 投资压制；
- Amazon TTM free cash flow 从 $25.9B 降至 $1.2B，公司称主要来自 AI property and equipment 投资；
- Oracle FY2026 free cash flow 为 **-$23.7B**。

这说明需求是真实的，但回报并非自动发生。设备利用率、供电、网络、部署速度、故障率、客户合同和折旧都会决定最终 economics。

### “供不应求”可能是好消息，也可能是执行问题

capacity constraint 证明客户需求强，也可能意味着：

- 需求无法及时转化为收入；
- 客户被迫 multicloud 或转向 neocloud；
- 某一区域、GPU 型号或配额不能满足 production SLO；
- 错配的 capacity 在别处闲置，热门资源仍短缺；
- 销售承诺与 delivery 能力发生冲突。

customer-facing architect 的工作因此不只是画 target architecture，还要管理可获得性、替代方案、降级路径和交付预期。

### 财报口径不允许简单横向排名

- Google Cloud 是 GCP + Workspace + enterprise services + TPU product sales；
- Microsoft 只披露 Azure 增长率，不披露 Azure 绝对收入；
- AWS 是完整 segment，但没有独立 inference revenue；
- OCI 的 IaaS 规模较小，RPO 受超大型 AI 合同影响明显。

可以比较方向和加速度，不能把四个增长率当成同一测量口径。

## 对 Google Cloud GPU / 大客户岗位的含义

结合当前反向定位的两个候选岗位：

- [Cloud Architect, Google Cloud](./google-cloud-role-identification-2026-07-29.md)：更偏 Professional Services、enterprise foundation、migration、implementation 和 handoff；
- Customer Solution Architect, HPC：更偏 accelerator workload profiling、performance optimization、technical objection 和 consumption / GTM。

宏观增长对两者的共同需求是：帮助客户从 GPU 意向走到可计量、可持续的生产使用。

### 面试中应当表现的五种判断

1. **先问 workload，不先选 GPU**
   - training、batch inference、online inference 还是 agent；
   - model size、modality、context、并发、p95 / p99、地域和数据边界；
   - 成功指标是 tokens/s、TTFT、TPOT、cost/request，还是 business task completion。
2. **把 bottleneck 定位到整个 request path**
   - GPU kernel、memory bandwidth、KV cache、batching；
   - CPU preprocessing、data loading、storage、network；
   - scheduler、autoscaling、cold start 和 quota。
3. **在性能与 economics 之间做选择**
   - GPU / TPU、VM / GKE / managed platform；
   - on-demand、reservation / commitment、shared / dedicated；
   - model routing、quantization、cache、fallback 和 graceful degradation。
4. **把 PoC 变成 production**
   - IAM、network boundary、data governance、observability；
   - canary、rollback、capacity test、failure injection 和 incident owner；
   - IaC、CI/CD、runbook 和 customer handoff。
5. **理解商业激励**
   - 客户要的是单位业务结果，不是最高 benchmark；
   - Google account team 关心 adoption、consumption、renewal 和 expansion；
   - 稀缺 capacity 需要优先分配给可上线、可扩张、可证明价值的 workload。

### 值得向内推者或 recruiter 追问

- 这份岗位的成功指标是 technical win、project delivery milestone，还是 GCP consumption / pipeline？
- 客户主要是 frontier lab、互联网平台、金融、制造、药企，还是中国企业出海？
- workload 中 training 与 inference 各占多少？GPU、TPU 和 managed model API 各占多少？
- 工作是在 presales 阶段处理 technical objection，还是签约后承担 implementation 和 escalation？
- 团队能否直接影响 regional capacity / quota，还是只能帮助客户设计替代方案？
- 当前客户最大的 blocker 是 GPU availability、GKE / networking、data migration、security，还是 cost / ROI？

这些问题比泛问“团队做不做 AI”更能揭示实际工作和权力边界。

## 可用于面试的 45 秒背景表述

> 我对 2026 年 cloud AI 市场的理解不是简单的 GPU 热潮。Google Cloud Q2 增长 82%，Azure 最新季度增长 40%，AWS 增长 28%，OCI IaaS 增长 93%；与此同时，Google 的 customer-facing model API 已到每分钟约 220 亿 tokens，AWS Bedrock 单季 token 量超过此前所有年份总和，几家公司都仍然受到 capacity constraint。这说明 enterprise inference 和 agent workload 正在从试验转向生产。但公开口径没有拆出 inference revenue，而且增长还包含 training、core cloud、Workspace、database、security 和 hardware sales。对客户架构师来说，真正的问题是把客户 workload 做清楚，在有限算力下设计可交付的 runtime、数据路径、安全边界和 SLO，并用 utilization 和 cost per task 证明商业价值。

如果需要英文版本：

> I do not read the 2026 cloud results as a simple GPU boom. Google Cloud grew 82% in Q2, Azure grew 40% in its latest reported quarter, AWS grew 28%, and OCI IaaS grew 93%. At the same time, customer-facing token usage and paid AI consumption accelerated, while several providers remained capacity constrained. That is strong evidence that enterprise inference and agent workloads are moving into production. However, none of the providers discloses standalone inference revenue, and their cloud metrics also include training, core cloud, data, security, SaaS, and in Google's case TPU system sales. The customer-architecture problem is therefore to turn scarce accelerator capacity into reliable, governed consumption with defensible performance and cost per business outcome.

## 后续观察清单

Microsoft 和 Amazon 发布下一季度结果后，只更新以下项目，不追逐所有发布会数字：

- cloud growth 是否继续加速；
- 是否披露 AI / inference 对增长的百分点贡献；
- paid token、Bedrock / Foundry consumption 或客户数；
- capacity constraint 是缓解还是继续；
- CapEx、depreciation、gross margin 和 free cash flow；
- custom silicon 的 booked / subscribed / utilized 区别；
- 大客户合同是 training、inference 还是混合；
- 是否出现区域、供电、network、memory 或交付延迟的明确瓶颈。

架构案例训练继续使用 [Google Cloud 架构案例与 checklist](./google-cloud-architecture-cases-checklist-2026-07-28.md)，但每个 case 增加两个必答项：

1. 客户的推理需求怎样映射为可度量的 cloud consumption？
2. 如果 token volume 上升、cost per token 同时下降，怎样证明该架构仍有商业价值？
