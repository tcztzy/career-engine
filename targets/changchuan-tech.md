---
schema: target.v1
id: changchuan-tech
title: 长川科技
kind: company
company: 杭州长川科技股份有限公司 / CCTECH
team: unknown
role: unknown
source: user_provided
stage: closed
outcome: interview_failed
decision: closed
reason_code: technical_screen_failed
status_updated: 2026-06-12
last_event_date: 2026-06-12
last_event: technical_screen
last_event_note: Technical screen failed after vocabulary and scorecard mismatch around simulation, PhD value, and test harness language.
fit_level: weak
priority: none
work_surfaces: [semiconductor_equipment, test_automation, validation_frameworks]
risk_flags: [scorecard_mismatch, hardware_depth, domain_gap]
next_action: preserve_learning
privacy: public_safe
---

# 长川科技

## basic
- name: 杭州长川科技股份有限公司 / CCTECH
- type: company / role unknown
- source: user-provided target + public company research
- current status: closed 2026-06-12 / technical screen failed
- stock code: 300604

## current hypothesis
- 长川科技 is a mature semiconductor test-equipment company, not an AI infra company. It is materially more stable than 容芯致远, but the technical fit depends heavily on the exact role.
- The target is worth exploring if the岗位 is C++/Python software for ATE/test equipment, automation, equipment-control systems, diagnostics, validation frameworks, or reusable test platforms.
- It is a weaker target if the岗位 is mostly hardware testing, electronics-domain application engineering, customer-site support, instrument operation, or production validation.

## what I want to know
- exact JD title, product line, and hiring department
- whether the role is in 测试机、分选机、探针台、AOI, or internal software platform
- software-vs-hardware split: C++/Python/Linux/framework work vs lab instruments, boards, circuits, and customer samples
- whether the team owns reusable engineering infrastructure or mainly supports product release and customer acceptance
- how often engineers go onsite to封测厂、晶圆厂、客户实验室
- what the manager values: software engineering quality, semiconductor test-domain knowledge, delivery speed, or customer responsiveness
- whether PhD/system/software background is treated as useful or as a mismatch against electronics/ATE experience

## signals
- evidence:
  - Official site says the company was founded in 2008 and listed on the Shenzhen ChiNext in 2017.
  - Official products include test machines, handlers/sorters, probe stations, AOI equipment, and automation equipment.
  - Official site says the company has 3000+ employees, about 50% R&D staff, branches in Japan/Taiwan/Hong Kong/Shanghai/Beijing/Chengdu/Harbin, and STI Singapore as a wholly owned AOI subsidiary.
  - 2025 annual-report summaries show revenue around RMB 5.29B, net profit around RMB 1.33B, R&D personnel 2,330, and R&D personnel ratio 52.28%.
  - 2025 performance-meeting coverage says test-machine revenue grew 55.29% to about RMB 3.203B, more than 60% of revenue, with domestic test-machine share around 35%.
  - The same coverage says 2025 R&D investment was about RMB 1.268B, 23.97% of revenue, focused on high-end testers and the four core categories: testers, handlers/sorters, probe stations, and AOI.
  - Public job snippets around 长川 include ATE test development, C++ software engineering, automation software, FPGA, hardware test, and application development roles.
  - 2026-06-12 technical interview failed after the interviewer focused on several broad clarification points: "仿真怎么做?", "博士什么创新?", and "harness 是什么?"
- interpretation:
  - This is a real engineering/manufacturing company with scale, revenue, customers, and product depth.
  - The strongest fit is not “AI infra”; it is testing, diagnostics, automation, equipment software, C++/Python, and root-cause debugging.
  - xcc verification work, Azure support/root-cause work, and yallm/SwarmX integration tests are useful only if framed as test infrastructure and debugging discipline.
  - Hardware/electronics domain depth is the largest mismatch. A role requiring ATE domain expertise, circuit analysis, instruments, or customer sample debugging will be harder.
  - The technical screen did not produce strong evidence that the interviewer understood software validation harnesses, simulation strategy, or productized engineering systems well. Treat this as a process signal, not proof about the whole company.
  - The interview may have been testing vocabulary alignment more than engineering depth: if "harness" itself needed explanation, future semiconductor/equipment interviews should translate it immediately into Chinese and domain terms such as "自动化验证框架", "测试夹具/测试框架", "硬件在环/软件在环验证", "回归测试入口", and "可复现的实验驱动程序".
- uncertainty:
  - exact岗位 may be software-heavy or hardware/customer-heavy; public company research alone cannot decide
  - long-term growth may lead toward semiconductor equipment software, not AI systems
  - China hardware/manufacturing orgs can be customer-deadline driven; actual work rhythm needs direct validation
  - large listed-company process may provide stability but less autonomy than a smaller AI infra startup
  - one interviewer may not represent the team; failed screen can come from communication mismatch, scorecard mismatch, or interviewer weakness

## company model read
- Core business: semiconductor test and inspection equipment for chip design, wafer manufacturing, packaging/testing, and related customers.
- Growth driver: domestic substitution in semiconductor equipment, high-end tester demand, platform expansion across tester/sorter/probe/AOI, and customer penetration in major semiconductor manufacturers.
- Power center likely sits around product lines, customer validation, manufacturing delivery, and R&D roadmaps tied to equipment release cycles.

## workplace read
- Positive signal: company has real products, public financials, large R&D base, and long operating history.
- Risk signal: engineers may live close to customer acceptance, release deadlines, and hardware/debug constraints. The work may be rigorous but less aligned with AI infra ambitions.
- This target should be evaluated as a semiconductor equipment software/test role, not as a generic software role.

## likely fit read
- stronger fit if the team needs:
  - C++/Python software for tester/handler/AOI/probe systems
  - test automation and validation frameworks
  - diagnostics, logs, failure reproduction, and root-cause isolation
  - Linux/control software and tooling around equipment workflows
  - software quality in a hardware-adjacent system
- weaker fit if the team needs:
  - deep analog/digital circuit design
  - semiconductor process or ATE domain knowledge from day one
  - frequent customer-site application engineering
  - manual lab testing and instrument operation as the core job
  - pure PLC/industrial automation without meaningful software architecture

## interview angles to test
- Ask what product line this岗位 serves: tester, sorter, probe station, AOI, or internal platform.
- Ask for the first three months’ deliverables and what percentage is code, lab debugging, documentation, and customer support.
- Ask what programming stack is used: C++, Python, Qt, Linux, real-time control, databases, test frameworks, CI, simulation.
- Ask whether engineers build reusable frameworks or write one-off project code for specific machines/customers.
- Ask how failures are reproduced: logs, simulators, hardware-in-loop, customer samples, or onsite debugging.
- Ask what a strong hire has changed in the past: test cycle reduction, stability, throughput, UI, diagnostics, automation, or customer acceptance speed.
- Ask how often engineers visit customer sites and whether onsite support affects evenings/weekends.

## post-interview outcome - 2026-06-12 technical screen failed
- result: failed after technical interview.
- interviewer focus:
  - "仿真怎么做?"
  - "博士什么创新?"
  - "harness 是什么?"
- process read: mixed to concerning.
- direct evidence:
  - The conversation stayed around broad clarification questions rather than a concrete product/software design discussion.
  - The interviewer appeared to struggle with the user's validation vocabulary, especially "harness".
  - The PhD question surfaced the old risk that some hiring teams interpret a doctorate as research identity first, engineering identity second.
- interpretation:
  - This interview likely exposed a mismatch between the user's systems/validation language and the team's expected hardware/equipment-software vocabulary.
  - It also weakens the earlier optimistic hypothesis that this role might value reusable test infrastructure in the same way AI infra / SDET / compiler-validation teams do.
  - The user felt the interviewer may not have shipped real product systems. Record this as a vibe signal only: useful for calibration, not enough to indict the whole organization.
- likely hidden concern from their side:
  - whether the user can explain simulation and validation in semiconductor-equipment terms
  - whether the user's PhD work has practical product relevance rather than only research novelty
  - whether the user can map AI/runtime/compiler harness experience into equipment control, ATE, HIL/SIL, logs, diagnostics, and customer acceptance
- likely hidden risk from our side:
  - using English infrastructure terms before establishing shared vocabulary
  - answering "innovation" at the research level instead of the product/system level
  - assuming the interviewer will value validation abstractions without first tying them to their machine, tester, or customer workflow
- lesson:
  - In China hardware/equipment interviews, open with concrete domain translation before abstractions:
    - harness = 自动化测试/验证框架: one command or entrypoint that sets up inputs, drives the system under test, captures logs/metrics/results, compares against expected behavior, and makes failures reproducible.
    - simulation = before real hardware/customer samples are available, build software-in-the-loop, hardware-in-the-loop, mock devices, recorded traces, or fault-injection cases to test control logic, protocols, timing assumptions, and error recovery.
    - PhD innovation = not only论文 novelty; emphasize turning ambiguous systems into repeatable experiments, measurable failure modes, and reusable validation assets.
- recommended future answer shape:
  - "我说的 harness 在中文里更接近自动化验证框架/测试入口，不是单独一个脚本。它负责准备输入、驱动被测系统、采集日志和指标、做结果判定，并把失败变成可复现的回归用例。放到设备软件里，可以对应仿真设备、协议 mock、HIL/SIL、异常注入和产测/验收前的回归测试。"
  - "仿真我会分层做：纯软件层先 mock 设备和协议，控制逻辑层用状态机和录制 trace 回放，接近硬件时做 HIL，最后再进真实设备联调。每一层的目标不是替代真实机器，而是提前暴露逻辑、时序、异常恢复和边界条件问题。"
  - "博士阶段的创新如果面向企业解释，我会讲成工程创新：把不确定问题拆成可测假设，设计可复现实验，把一次性分析沉淀成工具、基准、日志和回归流程。"

## decision
- current recommendation: close as failed process; preserve as learning artifact.
- reason: company quality and stability remain credible, but this process did not validate team fit. The screen suggests vocabulary and role-scorecard mismatch around simulation, product validation, PhD value, and test-harness language.
- what would change my mind upward:
  - JD is C++/Python-heavy software for ATE/equipment/control/test platform
  - manager values reusable tooling, validation discipline, and root-cause analysis
  - customer onsite is occasional, not the center of the role
- what would make me pause:
  - role is mostly hardware test, electronics application support, FAE, or customer-site firefighting
  - interviewer expects deep semiconductor test-domain experience immediately
  - growth path is release support rather than software/platform ownership
- next step:
  - do not spend more active search effort on this process unless the company reopens with a clearly software-platform/product-team path.
  - reuse the post-interview lesson for Didi/NVIDIA/infra interviews: translate harness/simulation/PhD innovation into the target team's vocabulary before giving abstractions.

## sources
- https://www.hzcctech.com/index.aspx
- https://www.hzcctech.com/eng/AboutUs/index.aspx
- https://career.hzcctech.com/
- https://money.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12197571&stockid=300604
- https://finance.sina.com.cn/stock/aigc/jgdy/2026-05-14/doc-inhxvpqt4021639.shtml
- https://www.nowcoder.com/enterprise/9268?channel=newCompanyPage&pageSource=5011&recruitType=1
