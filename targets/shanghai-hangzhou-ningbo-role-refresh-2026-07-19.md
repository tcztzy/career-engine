---
schema: market-report.v1
id: shanghai-hangzhou-ningbo-role-refresh-2026-07-19
title: Shanghai Hangzhou Ningbo AI Infrastructure Role Refresh
scope: geography
created: 2026-07-19
updated: 2026-07-19
market: Shanghai / Hangzhou / Ningbo AI infrastructure, agent systems, evals, and reliability roles
decision: pursue
confidence: high_for_direct_roles
primary_constraint: Full-time eligibility while enrolled in a doctoral program must be confirmed before a deep interview process.
privacy: private_stub
---

# 上海、杭州、宁波岗位刷新（2026-07-19）

## 结论

把地域扩到上海和杭州以后，岗位质量发生了实质变化，不只是数量变多：

- **杭州是最贴当前技术楔子的城市**：DeepSeek Agent Harness / Agent Infra / Agent 后端，以及阿里 Token Foundry 的 Agent Infra / 强化学习环境，直接需要 Agent harness、沙箱环境、评测、轨迹分析、工具调用和分布式执行。
- **上海是评测与 Agent 系统工程的最佳补充市场**：MiniMax 与上海 AI Lab 有明确的 Agent/Coding 评测、自动化 benchmark、轨迹归因和系统平台岗位。
- **宁波继续作为本地保底市场**：真正的 Agent runtime / eval infrastructure 岗位仍少，主要机会是工业软件、数字孪生、金融/物流大模型应用。不要为了留在宁波把软件背景硬解释成机器人算法背景。

当前最值得投入的六个岗位：

1. 阿里 Token Foundry / ROCK：大模型平台研发工程师-Agent Infra（杭州/北京）
2. DeepSeek：Agent Harness 团队工程方向（杭州/北京）
3. 上海 AI Lab：大模型评测算法工程师（上海）
4. DeepSeek：服务端开发工程师-Agent 后端方向（杭州/北京）
5. 海康威视研究院：大模型应用算法工程师（杭州）
6. MiniMax：AI 评测工程师（上海/北京）

这里的顺序综合了任务匹配、证据可讲性和申请可达性，不等同于公司品牌排序。

## 核验口径

- `在招-高置信`：2026-07-19 访问官方职位详情页时，职位正文和投递按钮都可见。
- `在招-中置信`：官方招聘页仍列出岗位和申请渠道，但无法确认具体 HC 是否尚未冻结。
- `观察`：只有招聘活动页、搜索结果或关联岗位名，缺少可核验的官方详情页。
- `关闭/排除`：官方页面报错、招聘平台明确显示失效，或岗位核心能力与当前证据错位。

即使是高置信状态，招聘门户也可能晚于内部 HC 变化。准备超过半天前，先确认岗位仍由原团队直接招聘。

## 第一梯队：现在投

| 优先级 | 城市 | 岗位 | 在招状态 | 任务匹配 | 面试现实度 | 决策 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 杭州/北京 | 阿里 Token Foundry，Agent Infra | 在招-高置信；7-16 更新 | 5/5 | 3/5 | 立即投；同时走团队直联 |
| 2 | 杭州/北京 | DeepSeek Agent Harness 工程方向 | 在招-高置信 | 5/5 | 2.5/5 | 用专版简历投；优先内推/团队直联 |
| 3 | 上海 | 上海 AI Lab，大模型评测算法工程师 | 在招-高置信；7-16 发布 | 5/5 | 3.5/5 | 立即投 |
| 4 | 杭州/北京 | DeepSeek 服务端开发-Agent 后端 | 在招-高置信 | 4.5/5 | 3/5 | 与 Harness 错开讲法后投 |
| 5 | 杭州 | 海康威视研究院，大模型应用算法工程师 | 在招-高置信；7-16 发布；1 人 | 4.5/5 | 3.5/5 | 立即投，先确认全职资格 |
| 6 | 上海/北京 | MiniMax，AI 评测工程师 | 在招-高置信 | 4.5/5 | 3.5/5 | 立即投 |

### 1. 阿里 Token Foundry：大模型平台研发工程师-Agent Infra

官方职位：<https://talent-holding.alibaba.com/off-campus/position-detail?positionId=100018640014>

**动态核验**

- 2026-07-19 官方详情页可打开并显示 `投递简历`。
- 页面标注 2026-07-16 更新，地点北京/杭州，硕士，2 年经验。
- 所在工作面是 Coding & Agentic 数据生产、评测 Agent 基础设施、Agentic RL 效率，以及 ROCK/ROLL 开源系统。
- JD 直接把 Agent Harness（OpenCode/OpenClaw）、Coding/Agentic 评测框架、数据生产和大规模分布式系统列为优先条件。

**为什么是第一优先级**

- SwarmX 可直接证明 harness、ACP/MCP、工具调用、轨迹/调试和多后端连接。
- xcc 是可执行 verifier：编译、诊断、测试 oracle、自举验证，比泛泛的“会用 Agent 编程”更接近 Coding Agent 环境。
- yallm 证明协议适配与模型/Agent 边界工程。
- 该团队同时做数据、训练、评测、推理和应用工程，用户的系统工程与研究工作流不会被迫塞进纯算法或纯后端框。

**真实筛选风险**

- `2 年经验`可能按直接生产经验而不是累计工程经历计算。
- 团队会关心大规模运行的吞吐、失败率、环境复现和 RL 训练产出；个人项目的系统设计强度不能替代生产规模指标。
- JD 是算法系统混合岗，需能解释环境如何产生可用于评测或后训练的可靠反馈，而不只讲工具集成。

**组织与激励判断**

- ROCK 团队定位在阿里集团平台技术的 AI Systems，服务内部大模型研发；成功指标更可能是训练/评测效率、环境覆盖、数据质量和跨团队交付，而不是单个终端产品功能。
- 团队公开维护 ROCK/ROLL 并写明论文与开源产出，外部技术成果是正式激励的一部分。好处是工程可见性高，风险是研究、平台和业务三套目标同时存在。
- 团队招聘页给出直接邮箱 `lxm02049624@alibaba-inc.com`，值得在官网投递后发一封短邮件，用 SwarmX+xcc 对齐 JD，而不是只等集团 ATS。

团队招聘页：<https://alibaba.github.io/ROCK/zh-Hans/careers/>

### 2. DeepSeek：Agent Harness 团队工程方向

官方职位：<https://app.mokahr.com/social-recruitment/high-flyer/140576#/job/8d40c764-d2b2-49b1-826c-e3f2adb75c01>

**动态核验**

- 官方 Moka 页面仍显示申请入口，地点杭州/北京。
- 团队同时招聘研究、工程和产品。工程职责包括 Harness 架构选型、产品建设、与研究/训练团队协作、模型与 Harness 协同演进、真实内部任务和用户反馈分析。
- JD 明确要求深度使用 Coding/General Agent，并理解 agent loop、tool use、reasoning、planning、skills、MCP、memory、subagent 和 multi-agent。

**匹配证据**

- SwarmX 是主证据：Agent Harness、ACP/MCP、多 harness 接入、trace/debug 与工具执行工作流。
- xcc 是“用 Agent 推进大型工程，同时保留确定性验证”的证据，不应讲成 token 消耗或简单 vibe coding。
- yallm 补充不同 Agent/模型 API 协议桥接。

**为什么面试现实度低于阿里**

- DeepSeek 可以用极高标准筛选，且旧的 `Agent 全栈开发工程师` 冷投曾长期停在初筛。新 JD 更匹配不代表 ATS 路径变容易。
- 需要让项目在第一页就被识别成该团队每天做的事；泛化成“AI 基础设施”反而会损失信号。
- 这次应使用已准备的 `/Users/tcztzy/GitHub/resume/resume-deepseek-agent-harness-cn.pdf`，并尽量找团队直联或内推。

### 3. 上海 AI Lab：大模型评测算法工程师

官方职位：<https://www.shlab.org.cn/joinus/detail/7629174247638714650?mode=social>

**动态核验**

- 2026-07-19 官方页面显示 `投递`，上海，全职工程技术类，2026-07-16 发布。
- 工作包括 LLM/Agent 评测系统与平台、benchmark/任务环境/指标、LLM-as-Judge、execution-based evaluation、轨迹失败分析和排行榜。
- JD 将 HumanEval、SWE-bench、WebArena、Chatbot Arena 等经验列为加分项。

**为什么适合**

- xcc 的编译器/测试 oracle 可自然映射 execution-based evaluation。
- SwarmX 的轨迹、工具调用、回放与调试可映射 Agent failure analysis。
- 博士研究与可复现实验经历对研究院环境比对纯商业后端团队更容易被承认。

**风险与组织判断**

- 岗位写“算法工程师”，面试可能覆盖 benchmark 设计、统计有效性、judge 偏差和模型行为分析，不会只考平台工程。
- 研究院可能同时受论文、公开 benchmark、项目验收和平台交付驱动。应确认直属团队到底以公开研究影响力还是内部平台交付为主。

### 4. DeepSeek：服务端开发工程师-Agent 后端方向

官方职位：<https://app.mokahr.com/social-recruitment/high-flyer/140576#/job/2eb2e75d-29f3-47b5-bb10-39f12547d398>

**动态核验与工作面**

- 官方页面仍有申请入口，地点杭州/北京。
- Agent 后端方向包括执行环境快照系统、Agent 框架接入、稳定评测，以及 Agent 数据生产。

**判断**

- 比 Agent Infra 的虚拟化/网络/大规模运维要求更接近当前直接证据，也比旧的 Agent 全栈岗减少了前端筛选风险。
- 应强调快照、环境复现、依赖隔离、可回放轨迹、稳定评测和框架 adapter。
- 风险是“服务端开发”仍可能用生产后端规模、数据库/队列、一致性和线上 ownership 过滤候选人。

### 5. 海康威视研究院：大模型应用算法工程师

官方职位：<https://talent.hikvision.com/home/socity/position?postId=F3572C5AD0A1263CE644BEF27E2AA66F>

**动态核验**

- 2026-07-19 页面可投；2026-07-16 发布；杭州；硕士及以上；0 年以上；1 个名额。
- JD 包含 Agent 架构与核心开发、准确率/时延/稳定性/推理成本、自动化 Agent 评测、可观测性和 badcase 归因。
- 明确提到 Agent Harness 框架与 Claude Code 使用经验。

**判断**

- 任务表面几乎为当前经历定制，但 HC 只有 1 个，不能把较宽松的年限要求理解成低竞争。
- 相比前沿模型公司，生产业务约束可能更具体，也更看重交付和成本；这反而能让可靠性、测试和工程化经历成为主信号。
- 面试前要问清服务哪个业务、团队是否真正拥有评测平台、是否由单人承担从 demo 到部署的整条链路。

### 6. MiniMax：AI 评测工程师

官方职位：<https://vrfi1sk8a0.jobs.feishu.cn/index/position/7660063893650606374/detail>

**动态核验**

- 官方飞书招聘页显示 `投递`，北京/上海，社会招聘全职。
- 工作覆盖 code/agent/cowork 评测集、自动化且可扩展的可靠评测系统、benchmark pipeline、Agent 能力边界跟踪和模型版本比较。
- 要求 Python/Go 与工程能力，Agent/模型/产品评测和 benchmark 经验优先。

**组织与激励判断**

- 在快速迭代的模型公司，评测团队可能实际掌握模型版本和产品上线的质量门槛，影响力高于普通测试岗。
- 相应风险是指标频繁变化、发布期救火，以及业务方对 benchmark 的争夺。面试时要确认团队能否否决上线、评测框架是否平台化、失败分析是否进入训练闭环。

## 第二梯队：高匹配但门槛或职业路径有明显风险

| 城市 | 岗位 | 状态 | 适合点 | 主要风险 | 决策 |
| --- | --- | --- | --- | --- | --- |
| 杭州/北京 | 阿里，强化学习环境 | 在招-高置信；7-17 更新 | Agent 仿真环境、大规模评测、Agentic 后训练、Ray/K8S | 3 年经验；分布式系统与 RL 框架深度 | 第一梯队投完后投 |
| 杭州/北京 | DeepSeek，Agent Infra 研发工程师 | 在招-高置信 | 数千沙箱、隔离、临时存储、网络、控制面、可观测性 | VM/网络/云控制面与大规模运维证据不足 | 高收益 stretch |
| 上海 | 上海 AI Lab，Agent 系统与应用工程师-系统平台 | 在招-高置信；3-26 发布 | Agent/eval 系统、训练/微调/推理部署、Python/C++ | 岗位面较宽，可能更看模型部署深度 | 可投 |
| 杭州 | DeepSeek，测试开发工程师 | 在招-高置信 | 测试平台、可测性、稳定性、Go/Rust | 容易把职业轨迹重新锁进 QA | 只作保底 |
| 上海 | MiniMax，高级测试开发工程师-Agent 应用 | 在招-高置信 | Agent 产品测试、TestAgent、自动化 | 要约 3 年测试开发；岗位身份偏 QA | 只作保底 |
| 上海/北京 | MiniMax，K8S 研发工程师-集群管理 | 在招-高置信 | K8S 控制面、调度、可靠性/SLO | 缺少 kubelet/scheduler/etcd/controller 深度 | 不优先 |

### 阿里强化学习环境

官方职位：<https://talent-holding.alibaba.com/off-campus/position-detail?positionId=100006780014>

- 2026-07-19 动态核验仍可投，页面标注 2026-07-17 更新，北京/杭州，硕士，3 年经验。
- 建设大规模强化学习环境平台、真实和仿真环境、大规模评测与 Agentic 后训练，并优化训练效率。
- 明确优先 Ray/K8S、ROLL/VERL、SWE/TerminalBench 数据合成和 Agent 仿真环境。
- 这是正确方向，但比同团队 Agent Infra 更要求可证明的大规模调度/RL 训练经验。可投，不应放在 Agent Infra 前面。

### DeepSeek Agent Infra

官方职位：<https://app.mokahr.com/social-recruitment/high-flyer/140576#/job/bae809fb-1978-4401-b209-34067b26569d>

- 面向数千个 Agent 沙箱，包含 VM/容器隔离、临时存储、虚拟网络、云与控制面、可观测性和高可用。
- Rust/C/Python 与 Linux/system work 匹配，但这是生产基础设施岗，不是靠 Docker/K8S 关键词就能跨过的岗位。
- 只有在能具体回答隔离边界、资源生命周期、调度、故障域和性能测量时才值得优先。

### 上海 AI Lab Agent 系统与应用工程师

官方职位：<https://www.shlab.org.cn/joinus/detail/7583654129794615571?mode=social>

- 官方页面仍显示投递，上海，2026-03-26 发布。
- AI 上层应用架构包含 Agent 与评测系统，同时覆盖训练、微调、推理、部署和性能优化。
- 可作为评测岗之外的第二申请，但简历要避免变成“什么都做”的宽泛 AI 应用叙述。

## 宁波：保留但降级

宁波岗位的详细核验见 [宁波本地市场报告](/Users/tcztzy/GitHub/career-engine/targets/ningbo-local-market-report-2026-07-08.md)。2026-07-17 的有效结论继续适用：

1. 宁波数字孪生研究院：LLM/AI 或 EDA 软件工程，宁波技术深度最高的本地路线。
2. 永赢金融租赁：大模型研发高级工程师，平台/RAG/Agent 匹配，但金融领域和年限是筛选项。
3. 宁波国际物流：AI 应用高级开发，现实度高于前沿性，需确认是否自研和是否拥有平台。
4. 嘉乐智能：AI Agent 开发，任务匹配但薪资有限，且要防“一人 AI 部门”。
5. 科信工程咨询：内部 AI 模型开发，需防数据、模型、应用、运维、培训全部压给一人。
6. 数有超云：先邮件确认宁波软件/HPC HC，再投入准备。

### 已确认排除

- PowerArena 宁波大模型应用岗：登录态页面显示职位失效，旧公开 HTML 是缓存，不再作为机会。
- 润华全芯 AI 算法岗：登录态页面显示失效，不再作为机会。
- 浙江人形机器人创新中心的软件测试/仿真岗：当前核心要求是 ROS、EtherCAT/RTOS、Isaac Sim、URDF、机器人动力学或硬件系统验证。Linux/Python/测试经验只能算迁移基础，不能抵消领域缺口。除非主动转向机器人硬件系统测试，否则不投。

## 上海/杭州本轮排除与观察名单

| 公司/岗位 | 状态 | 处理 |
| --- | --- | --- |
| 上海 AI Lab，Coding Agent 算法工程师 | 官方详情动态打开后显示页面不存在 | 视为关闭，不投 |
| 阶跃星辰，旧“大模型系统工程师” | 搜索结果标记停止招聘，未找到新的官方直达社招页 | 不放入 active shortlist |
| 字节 Seed / AI Coding / Agent | 官方招聘活动仍在，但本轮没有找到可动态核验的上海/杭州社招详情 | 观察；不凭品牌或搜索缓存造岗位 |
| 蚂蚁 2026 招聘活动 | 官方活动显示 AI 与基础设施招聘规模大，覆盖杭州/上海，但未定位到精确社招详情 | 观察；若符合校招毕业窗口再查具体岗位 |
| 网易伏羲，游戏 AI 算法测试开发 | 官方实验室页仍列岗位，但任务偏游戏 AI 测试 | 低优先，不替代上述 eval infra 岗位 |
| 阿里 QoderWake / code-agentic 评测关联岗位 | Agent Infra 页面显示为“可能感兴趣的职位”，但未提取到可复核详情 URL | 观察；拿到直达链接后再评分 |

## 投递顺序与材料路由

### 未来 48 小时

1. DeepSeek Agent Harness：使用 `/Users/tcztzy/GitHub/resume/resume-deepseek-agent-harness-cn.pdf`；官网投递和团队直联并行。
2. 阿里 Token Foundry Agent Infra：基于同一叙事另做阿里版，增加 Agentic RL 环境、execution-based verifier、分布式执行和开源协作词汇；官网投递后联系 ROCK 团队。
3. 上海 AI Lab 大模型评测：用“评测基础设施/可执行验证/轨迹失败分析”版本，不用泛 Agent 产品简历。
4. 海康研究院：用“Agent 工程化、自动化评测、可观测性、稳定性和 badcase 归因”版本。
5. MiniMax AI 评测：突出 code/agent benchmark pipeline、可靠自动化评测和版本对比。
6. DeepSeek Agent 后端：如 Moka 投递规则允许多岗位，再投；不要用同一段话同时把自己说成 Harness 产品工程、底层 Infra 和普通后端。

### 必须先问的资格问题

鉴于此前 HiDream 明确要求拿到博士毕业证和学位证后才能按全职入职，所有中国大陆全职流程在深聊前统一确认：

> 我目前仍有博士学籍，预计的毕业/证书时间为 X。贵团队是否可以按社会招聘全职录用并在入职时签劳动合同，还是必须等毕业证和学位证齐全？

这不是法律结论，而是不同雇主的实际政策差异。若只能实习，立即确认实习周期、到岗强度、转正条件与书面确定性，再决定是否继续。

## 面试中的组织核验问题

不要只问技术栈。用下面的问题判断岗位是否真的拥有基础设施，而不是替业务做临时 glue：

1. 这个团队对模型训练、评测或发布有什么明确的决策权？什么指标由团队负责？
2. 最近一个最贵的 Agent 失败是什么：环境不可复现、工具调用错误、依赖漂移、奖励污染、评测方差，还是线上稳定性？
3. Agent 运行产物是否包含完整轨迹、文件系统 diff、工具调用、sandbox 日志、资源指标和可回放快照？谁消费这些数据？
4. 环境/评测平台服务多少研究员、模型版本或并发任务？失败恢复和容量规划由谁负责？
5. 新人在 90 天内交付的是通用平台能力、一个 benchmark、一个业务 Agent，还是救火式项目？
6. 论文/开源、内部平台采用率、模型指标提升和业务交付在绩效中的权重分别是什么？

## 城市决策

- **只看技术成长与当前证据复用：杭州 > 上海 >>> 宁波。**
- **看拿到合理 offer 的平衡：上海 AI Lab / 海康研究院 / MiniMax 评测，可能比 DeepSeek 前沿团队更现实。**
- **看留在宁波的生活约束：只保留数字孪生/工业软件与真正拥有平台的金融物流 AI，不接受机器人领域的伪匹配。**

本轮不建议继续广撒“LLM 应用工程师”。更有效的搜索词是：

- Agent Harness / Agent Infra / Agent Runtime
- Coding Agent / Code Agent
- Agent 评测 / 大模型评测 / execution-based evaluation
- 强化学习环境 / Agent 仿真环境 / RL environment
- sandbox / 隔离执行 / 轨迹回放 / 环境快照
- Agent 可观测性 / badcase 归因 / benchmark pipeline

## 直接来源

- DeepSeek Agent Harness：https://app.mokahr.com/social-recruitment/high-flyer/140576#/job/8d40c764-d2b2-49b1-826c-e3f2adb75c01
- DeepSeek Agent Infra：https://app.mokahr.com/social-recruitment/high-flyer/140576#/job/bae809fb-1978-4401-b209-34067b26569d
- DeepSeek Agent 后端：https://app.mokahr.com/social-recruitment/high-flyer/140576#/job/2eb2e75d-29f3-47b5-bb10-39f12547d398
- DeepSeek 测试开发：https://app.mokahr.com/social-recruitment/high-flyer/140576#/job/50733e68-4b26-4037-8b63-2ed781aa44ed
- 阿里 Agent Infra：https://talent-holding.alibaba.com/off-campus/position-detail?positionId=100018640014
- 阿里强化学习环境：https://talent-holding.alibaba.com/off-campus/position-detail?positionId=100006780014
- 阿里 ROCK 团队招聘：https://alibaba.github.io/ROCK/zh-Hans/careers/
- 上海 AI Lab 大模型评测：https://www.shlab.org.cn/joinus/detail/7629174247638714650?mode=social
- 上海 AI Lab Agent 系统平台：https://www.shlab.org.cn/joinus/detail/7583654129794615571?mode=social
- 海康研究院大模型应用：https://talent.hikvision.com/home/socity/position?postId=F3572C5AD0A1263CE644BEF27E2AA66F
- MiniMax AI 评测：https://vrfi1sk8a0.jobs.feishu.cn/index/position/7660063893650606374/detail
- MiniMax Agent 测试开发：https://vrfi1sk8a0.jobs.feishu.cn/index/position/7663024680303872306/detail
- MiniMax K8S 集群管理：https://vrfi1sk8a0.jobs.feishu.cn/index/position/7663382571132471558/detail
