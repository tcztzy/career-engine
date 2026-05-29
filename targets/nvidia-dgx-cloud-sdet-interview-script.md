# NVIDIA DGX Cloud SDET interview script

## Context

- role: Senior DGX Cloud Test Development Engineer, SDET, JR2017224
- target duration: about 50 minutes
- language mode: answer in Chinese if the interviewer starts in Chinese; switch to English if they ask. Keep the same structure.
- positioning: AI infrastructure validation, not generic QA; test-development engineer, not manual tester; practical debugging, not pure research.

## One-sentence thesis

我最适合这个岗位的地方，是我同时做过 GPU/AI workload 的实际运行、Linux/Python 测试工具、失败复现、结构化日志和客户问题验证。我不是把测试理解成写用例，而是把测试系统做成可以稳定暴露问题、复现问题、验证修复的工程基础设施。

English version:

My strongest fit is the intersection of GPU and AI workload operations, Linux/Python test automation, failure reproduction, structured logs, and fix verification. I do not treat testing as just writing cases; I treat it as building an engineering system that exposes failures, reproduces them, and prevents them from coming back.

## 0-3 min: opening

你好，我是 Ziya Tang。我的背景有两条线：一条是软件工程和生产支持，做过 Azure/Office 365 事件支持、PaaS 和大数据平台开发；另一条是现在的 AI infrastructure validation，主要围绕 GPU 集群、模型服务、NVIDIA BioNeMo、SGLang、Linux/CUDA 环境、结构化日志和回归测试。

我看这个 DGX Cloud SDET 岗位时，最吸引我的不是普通 QA title，而是它明确提到 cloud-native systems、Kubernetes、observability、failure testing、AI-powered QA workflows 和 GPU/GPU-accelerated software。我的理解是，这个角色真正要保证的不是一个 UI 或 API 的局部正确性，而是 DGX Cloud 这种托管 GPU 集群平台在 workload lifecycle、资源调度、监控告警、故障恢复和客户问题复现上的可靠性。

所以我今天想重点讲三类证据：第一，我怎么构建 GPU workload 的 benchmark 和测试 harness；第二，我怎么做失败复现、日志和 bug lifecycle；第三，我怎么把 AI 工具用在测试生成、失败归类和回归覆盖里，同时保持验证过程可复现。

## 3-6 min: why this role

如果问为什么是 NVIDIA / DGX Cloud：

我对这个岗位的兴趣很具体。DGX Cloud 对客户来说是一个可以使用 GPU supercomputing 的托管平台，但从工程角度看，它背后是 Kubernetes control plane、GPU 节点、存储网络、租户/RBAC、队列调度、监控告警和客户 workload 之间的组合系统。这样的平台里，质量问题通常不是单点 bug，而是跨层问题：比如 workload 提交成功但排队行为异常，GPU 利用率和作业状态不一致，节点压力导致训练失败，客户 issue 需要在内部环境复现，或者某个修复只解决了表面错误但没有进入回归体系。

这类问题和我过去的经验是对得上的。我做过 Azure 支持里的客户问题复现和 fix verification，也做过 BioNeMo/H800 benchmark harness、SGLang 模型服务验证、yallm API compatibility tests 和 Rust/Python 项目的回归测试。我的优势不是说我已经懂 NVIDIA 内部系统，而是我能把复杂系统拆成可观察、可复现、可自动化验证的路径。

## 6-16 min: project deep dive 1 - BioNeMo / H800 validation

如果面试官让你讲一个最相关项目，优先讲这个。

我最相关的项目是 Evo2 BioNeMo benchmark 和 fine-tuning harness。这个项目表面上是模型评估，但我实际做的是一个 GPU workload validation harness。目标不是只跑通一次，而是让 1B 到 20B 模型在 H800 环境下有 smoke gate、full gate、结构化 run log、失败归类、资源等待、GPU utilization 观察和多配置结果聚合。

当时的问题是，GPU workload 的失败类型很多，而且不一定直接显示成业务错误。可能是 CUDA/Python 环境不一致，可能是 torchrun 分布式进程失败，可能是显存压力，可能是输入 chunk 或 batch 配置导致性能或稳定性异常，也可能是资源不可用导致调度延迟。如果只是手工看 terminal，很难判断失败属于环境、资源、配置、代码还是数据。

我的做法是把运行过程拆成几层验证。第一层是环境和依赖检查，包括 Python、CUDA、torch、BioNeMo 相关组件是否一致。第二层是 smoke test，用小输入和小配置快速验证模型加载、数据路径、输出格式和基础指标。第三层是 full run，用更完整的配置跑 NLL/perplexity，并记录每个 run 的配置、日志、GPU 资源、失败位置和输出 artifact。第四层是失败归类，把 failed run 变成可复现 issue note，而不是只留下一个失败日志。

这个项目和 DGX Cloud SDET 的关系是：DGX Cloud 上的核心对象也是 workload。一个好的测试系统要覆盖 submit、schedule、run、fail、retry、observe、cleanup 这些生命周期。我做过的规模没有 NVIDIA 内部大，但工程方法是一致的：先定义 workload 生命周期，再定义每个阶段的 observable signal，再把失败变成可以被框架捕捉和回归验证的东西。

如果追问结果：

这个项目最后产出了可复现的 benchmark pipeline、多配置聚合结果、结构化运行日志和公开的 Hugging Face model artifact。对我来说更重要的是，它把一次性的研究运行变成了可重复的工程验证流程。

English short version:

The most relevant project is my Evo2 BioNeMo benchmark harness on H800. Although it looks like model evaluation, the real engineering work was GPU workload validation: smoke and full gates, structured run logs, failed-run triage, resource waiting, GPU utilization checks, and aggregation across configurations. That maps well to DGX Cloud because the core object is also a workload lifecycle: submit, schedule, run, fail, retry, observe, and clean up.

## 16-23 min: project deep dive 2 - model serving and API regression

如果面试官想听 model serving / API / SaaS-PaaS 测试：

我还做过 DeepSeek V4 的 SGLang self-hosting 和 yallm 这个 LLM API compatibility crate。SGLang 那部分主要是验证 Linux/CUDA/Python 环境、模型加载、显存压力、OpenAI-compatible API health 和推理失败场景。它让我更敏感于 GPU 服务的真实问题：不是 API 返回 200 就够了，还要看模型是否正确加载，显存是否稳定，错误是否可解释，服务在资源受限时是否可恢复。

yallm 则更偏测试框架和兼容性。它把 OpenAI、Anthropic、Ollama 等不同 provider schema 抽象成一个 IR，然后提供 proxy/mock/auto modes、streaming checks、SDK-validated endpoints 和 structured JSON tracing。这个项目的重点是让协议差异、流式响应错误、schema mismatch 和 provider-specific 行为可以被自动化检测，而不是靠手动调用 API。

这类经验对 DGX Cloud SDET 有两个价值。第一，DGX Cloud 也会有 control plane API、CLI/UI、workload 状态和平台内部服务之间的契约，测试必须能发现 contract drift。第二，客户问题复现时，结构化 trace 很重要，因为它能把“客户说失败了”变成“在这个输入、配置、版本、资源状态和日志上下文下失败”。

## 23-30 min: technical question - how would you test DGX Cloud

如果问：你会怎么为 DGX Cloud / Kubernetes GPU platform 设计测试策略？

我会先把测试对象拆成五个面：

第一是 workload lifecycle：提交、排队、调度、运行、失败、重试、取消、清理。这里的 oracle 不只是成功失败，还包括状态转换是否正确、事件是否完整、日志是否能解释失败、资源是否被释放。

第二是 resource and tenant model：namespace、project、department、quota、RBAC、GPU 资源分配。这里我会重点测越权、quota 边界、资源竞争和错误信息，因为企业客户最怕隔离和配额语义不清。

第三是 observability：Prometheus/Grafana 或类似系统里的 metrics、logs、alerts、dashboard 是否和真实 workload 状态一致。比如一个 GPU workload OOM，测试不应该只看 job failed，还要看是否有对应的 GPU memory metric、pod/node event、告警和排障路径。

第四是 failure injection and reliability：pod failure、node pressure、GPU memory pressure、网络/存储延迟、scheduler delay、control plane 组件异常、客户 workload 镜像错误。大规模集群可以用 KWOK 这类模拟很多节点/Pod 的工具，真实故障可以用 Chaos Monkey 或类似框架，但我会先定义 failure hypothesis 和成功标准，避免为了 chaos 而 chaos。

第五是 regression and risk-based selection：pre-merge 跑 smoke，nightly 跑更完整的性能和可靠性矩阵，release 前跑客户关键路径和历史 bug 回归。每个线上或客户 issue 修复后，必须沉淀成一个 regression case 或至少一个可自动验证的 checklist。

最后我会把这些面连接到 CI/CD：测试不是越多越好，而是要可分层、可追踪、可定位。每个失败要能回答：是产品 bug、测试 bug、环境问题、资源问题，还是 flaky behavior。

## 30-35 min: technical question - flaky tests and failure analysis

如果问 flaky test：

我处理 flaky test 的原则是先不急着删或重跑。第一步是把 flaky 的条件记录下来：版本、环境、资源状态、时间窗口、并发度、输入、日志、指标。第二步是判断它属于哪一类：测试本身不稳定、异步时序问题、资源竞争、环境漂移、外部依赖、还是产品真实 race condition。第三步是最小化复现，把大测试缩成更小的触发条件。第四步是加 instrumentation，比如结构化日志、事件时间戳、资源快照、request id 或 workload id。第五步才是修复：如果是测试问题就修 test，如果是产品问题就建 bug，如果暂时无法修，也要 quarantine 并绑定 owner、条件和过期时间。

我不喜欢用“flaky”把问题扫掉。很多大型系统里，flaky test 是 race condition 或资源边界问题的早期信号。SDET 的价值就是把这种不稳定从噪音变成可诊断的信号。

## 35-39 min: AI-powered QA

如果问你怎么用 AI 提升测试：

我使用 AI 的方式比较工程化，不把它当成 oracle。我会让 AI 做三类事情。第一是从 requirement、bug report、日志和历史 case 里生成候选测试点，帮助覆盖边界条件。第二是对失败日志做归类和摘要，比如把 CUDA error、OOM、schema mismatch、timeout、resource unavailable、permission denied 分出来。第三是辅助生成 repro steps、test skeleton 或断言草稿。

但关键是，AI 生成的东西必须落到确定性验证里。比如 AI 可以提出一个 failure hypothesis，但最后必须有脚本、测试数据、日志字段、CI gate 或人工可复核的 issue note。否则只是看起来更快，实际上会增加测试噪音。

这个岗位 JD 里提到 AI-powered tools、test generation、defect detection、flaky analysis、coverage optimization。我会把这些理解成提高测试系统吞吐和诊断能力，而不是用 AI 替代 QA 判断。

## 39-42 min: behavior - customer issue and bug lifecycle

如果问客户问题复现或 bug lifecycle：

我在 Microsoft 支持 Azure/Office 365 事件时，学到的是客户 issue 不能只看错误现象。要先确认影响范围、环境、时间线、复现条件和服务健康状态，再判断是客户配置、平台行为、已知问题还是新 bug。需要升级时，给工程团队的信息必须足够具体：复现步骤、日志、错误码、时间戳、环境差异、预期行为、实际行为、业务影响。

这个经验对 SDET 很重要，因为 bug lifecycle 不只是开 bug 和关 bug。真正重要的是让 bug 可复现、可定位、可验证修复、可进入回归。否则同类问题会换一个形态再回来。

## 42-45 min: weakness / gap answer

如果问你的短板：

我会坦诚说，我没有在 NVIDIA 内部规模的 DGX Cloud 上长期工作过，也不会把 KWOK 或 Chaos Monkey 说成我已经深度生产化使用过的工具。我的强项是相邻能力：Linux/Python 自动化、GPU workload validation、模型服务验证、结构化日志、失败复现、客户 issue 验证和回归测试框架。我能比较快补齐具体工具，因为底层方法是一样的：定义系统边界、定义 failure mode、定义 observable signal、定义 pass/fail oracle，然后把它接入自动化和 CI。

这样的回答比硬装“都做过”更可信。

## 45-48 min: questions to ask them

优先问这些，不要一口气全问完。根据时间选 3 到 4 个。

1. 这个 SDET team 在组织上更接近 DGX Cloud platform QA、Enterprise SWQA、SRE/reliability，还是某个产品工程团队？
2. 现在团队最痛的测试问题是什么：coverage、flaky tests、customer issue reproduction、large-cluster simulation、observability validation，还是 release signoff?
3. JD 里提到 AI-powered QA tools。现在团队已经在实际使用哪些 AI workflow？是 test generation、log triage、flaky classification、coverage analysis，还是 bug reproduction?
4. 这个岗位更看重 test framework development，还是 test-case execution 和 release quality reporting?
5. 最近一个 DGX Cloud reliability bug 是什么类型？团队当时怎么复现和验证修复？
6. 上海团队是否拥有某个 DGX Cloud 平台 slice，还是主要验证美国或其他团队交付的 build?
7. 这个岗位入职后三个月，最希望我解决的一个具体问题是什么？

## 48-50 min: closing

如果最后让你补充：

我想补充一点：我知道 SDET 这个岗位最怕候选人只会说“我会写测试”，但不理解系统真实失败模式。我的背景比较适合这个岗位，是因为我做过 GPU workload、模型服务、Linux/CUDA 环境、API compatibility、结构化日志和客户问题复现。我希望加入的不是一个只执行 checklist 的 QA 角色，而是一个能把 DGX Cloud 的关键失败模式变成自动化测试、回归体系和可靠性信号的团队。

如果这个岗位确实需要在 Kubernetes/GPU/cloud-native 系统上做 test infrastructure、failure reproduction、observability validation 和 AI-assisted QA，我认为我的经验是匹配的，也能快速补齐 NVIDIA 内部工具和流程。

English version:

One thing I want to emphasize is that I understand SDET as an engineering role, not just a test execution role. My background fits because I have worked across GPU workloads, model serving, Linux/CUDA environments, API compatibility, structured logs, and customer issue reproduction. If this role is about turning DGX Cloud failure modes into automated tests, regression coverage, and reliability signals, I believe I can contribute quickly while learning NVIDIA's internal systems.

## Short answer bank

Why SDET instead of research:

我喜欢研究里的问题拆解能力，但我现在更想把这种能力用在工程系统里。SDET 对我有吸引力，是因为它要求理解系统、设计验证策略、复现复杂失败，并把经验固化成自动化和回归，而不是只做一次性分析。

Why senior:

Senior 对我来说不是只代表年限，而是能独立拿一个模糊问题，把风险拆清楚，定义测试策略，推动开发、QA、infra 和支持之间对齐，最后产出可维护的测试资产。

How to communicate with developers:

我不会只提交一个“failed”结果。我会尽量给出最小复现、环境信息、日志证据、失败分类、影响面和建议优先级。这样开发能判断问题在哪里，QA 也能把它变成回归资产。

How to measure success:

我会看四类指标：客户或线上同类问题是否减少，失败复现时间是否下降，flaky test 的可解释比例是否提高，关键路径的回归覆盖是否更稳定。测试数量本身不是核心指标，能否更早、更准地暴露风险才是。

How to discuss graduation:

我目前是博士阶段，预计 2026 年毕业。入职时间我可以根据团队节奏和学校流程协调。对我来说，这个岗位不是临时选择；它和我想做的 AI infrastructure validation、GPU systems reliability、test automation 方向是一致的。

## What not to say

- 不要把自己包装成纯 Kubernetes SRE。你是 SDET / validation / infra testing fit。
- 不要把 KWOK、Chaos Monkey 说成已经深度实战。可以说理解用途，并且有相邻 failure-testing 经验。
- 不要过多讲生物背景。BioNeMo 的价值是 NVIDIA GPU software、benchmark harness、distributed run validation，不是生物学本身。
- 不要把 AI-assisted QA 讲成“AI 自动替代测试工程师”。要讲确定性验证、日志、repro、coverage 和 human review。
- 不要急着问薪资。这个阶段优先确认团队归属、工作内容、框架开发比例和上海团队 ownership。

## Sources checked

- NVIDIA Workday posting: https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite/job/China-Shanghai/Senior-DGX-Cloud-Test-Development-Engineer--SDET_JR2017224
- NVIDIA Run:ai on DGX Cloud overview: https://docs.nvidia.com/dgx-cloud/run-ai/latest/overview.html
- NVIDIA DCGM Kubernetes monitoring blog: https://developer.nvidia.com/blog/monitoring-gpus-in-kubernetes-with-dcgm/
- NVIDIA DGX Cloud press release: https://investor.nvidia.com/news/press-release-details/2023/NVIDIA-Launches-DGX-Cloud-Giving-Every-Enterprise-Instant-Access-to-AI-Supercomputer-From-a-Browser/default.aspx
