# 长川科技

## basic
- name: 杭州长川科技股份有限公司 / CCTECH
- type: company / role unknown
- source: user-provided target + public company research
- current status: opened 2026-05-29 / explore cautiously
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
- interpretation:
  - This is a real engineering/manufacturing company with scale, revenue, customers, and product depth.
  - The strongest fit is not “AI infra”; it is testing, diagnostics, automation, equipment software, C++/Python, and root-cause debugging.
  - xcc verification work, Azure support/root-cause work, and yallm/SwarmX integration tests are useful only if framed as test infrastructure and debugging discipline.
  - Hardware/electronics domain depth is the largest mismatch. A role requiring ATE domain expertise, circuit analysis, instruments, or customer sample debugging will be harder.
- uncertainty:
  - exact岗位 may be software-heavy or hardware/customer-heavy; public company research alone cannot decide
  - long-term growth may lead toward semiconductor equipment software, not AI systems
  - China hardware/manufacturing orgs can be customer-deadline driven; actual work rhythm needs direct validation
  - large listed-company process may provide stability but less autonomy than a smaller AI infra startup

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

## decision
- current recommendation: explore cautiously.
- reason: company quality and stability are credible, but role fit is unclear and may drift away from AI infra toward semiconductor equipment delivery.
- what would change my mind upward:
  - JD is C++/Python-heavy software for ATE/equipment/control/test platform
  - manager values reusable tooling, validation discipline, and root-cause analysis
  - customer onsite is occasional, not the center of the role
- what would make me pause:
  - role is mostly hardware test, electronics application support, FAE, or customer-site firefighting
  - interviewer expects deep semiconductor test-domain experience immediately
  - growth path is release support rather than software/platform ownership
- next step:
  - get the exact JD and classify it as software platform, equipment software, test development, application engineering, or hardware validation.
  - if software-heavy, prepare examples around xcc verification, Linux/C++ debugging, test harnesses, Azure incident root cause, and integration-test design.

## sources
- https://www.hzcctech.com/index.aspx
- https://www.hzcctech.com/eng/AboutUs/index.aspx
- https://career.hzcctech.com/
- https://money.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12197571&stockid=300604
- https://finance.sina.com.cn/stock/aigc/jgdy/2026-05-14/doc-inhxvpqt4021639.shtml
- https://www.nowcoder.com/enterprise/9268?channel=newCompanyPage&pageSource=5011&recruitType=1
