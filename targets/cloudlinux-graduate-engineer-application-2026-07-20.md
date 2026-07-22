# CloudLinux — Graduate Engineer application

- Official role: https://apply.workable.com/cloudlinux-1/j/C79D418683/
- Application: https://apply.workable.com/cloudlinux-1/j/C79D418683/apply/
- Official careers page: https://cloudlinux.com/about-us-company-jobs
- Prepared: 2026-07-20
- Resume: `/Users/tcztzy/GitHub/resume/resume-cloudlinux-graduate-engineer.pdf`
- Current state: local materials prepared and resume visually reviewed; form completion awaits salary input, with no submission and no receipt

## One-company routing decision

Compared all 16 current CloudLinux openings. The originally selected Imunify360
backend role is not a responsible application: its hard requirements include
5+ years of professional backend work, roughly 100k requests per second, strong
Go and goroutines, Python asyncio, RabbitMQ or Kafka, MongoDB, Redis, ClickHouse,
HAProxy, and production high-throughput distributed systems. Senior platform,
database, network, security, staff, management, and QA-lead routes similarly
depend on deep production ownership that is not established by the evidence.

Graduate Engineer is the single realistic CloudLinux route. It explicitly does
not require prior industry experience, a CS degree, a named university, or
existing Linux/security expertise. It values personal projects, open-source
work, systems thinking, learning velocity, reflection, and resourcefulness. The
first screen is a phased 1–2 hour engineering challenge where AI tools are
expected and the assessment focuses on judgment, changing requirements,
prioritization, and verification.

This is a deliberate re-entry route, not an attempt to hide prior experience.
The main risk is level ambiguity: the candidate held software roles in 2015–2018
and now has substantial public systems work, while the program is described as
being for people at the start of their engineering career. The application and
cover letter must address that directly.

## Freeze and eligibility evidence

- Exact Gmail searches for CloudLinux, the role, Workable job IDs, and
  application language returned no prior application or recruiter receipt.
- Repository ledger and freeze sources contain no CloudLinux application.
- CloudLinux is headquartered in Palo Alto, California, United States.
- The exact role says worldwide remote, work anywhere, flexible hours, and
  full-time employment from the start.
- Only this role should be submitted. A verified success receipt will freeze all
  CloudLinux applications for six months.

## Workable form mapping

### First name / Last name

Ziya / Tang

### Email

tcztzy@gmail.com

### Photo

Leave blank.

### Phone

+86 15357708868

### Messaging app

Leave blank unless the user chooses a specific app and contact identifier.

### LinkedIn

https://www.linkedin.com/in/ziya-tang-5883b8107/

### Address

Leave the optional address field blank. During read-only inspection, the browser
showed a stale autofill value `Tokyo, Japan`; it is incorrect and must be cleared
before any submission.

### Current country

China

### Expected gross salary

Required, in monthly or annual USD or EUR. Await an explicit user range; do not
infer it from other applications or market estimates.

### How did you learn about this job?

Company's career page.

### English proficiency

Professional working proficiency (C1). Comfortable writing technical designs,
documentation, issue reports, and asynchronous handoffs in English.

### Privacy consent

Do not select until final application transmission is authorized.

## Cover letter

I am applying to the Graduate Engineer program deliberately, despite having
earlier software-industry experience. After three years in backend, full-stack,
and production-support roles, I returned to graduate research and have spent the
last several years building research infrastructure and open-source systems. I
am now re-entering product engineering in a systems-focused direction. I would
rather demonstrate current judgment through a practical challenge and grow from
the right hands-on entry point than overstate production depth for one of
CloudLinux's senior openings.

The way this program evaluates candidates is especially attractive to me. My
strongest work starts with an unfamiliar system, makes the contract and failure
modes observable, and then turns claims into executable evidence. In xcc, I am
building a C11 compiler in Python and validating each implemented behavior
against clang fixtures. In Elwood, incomplete evidence remains unknown rather
than becoming a false pass. SwarmX separates reusable workflow definitions from
per-run traces so tool calls, handoffs, retries, and failures are inspectable.
yallm translates multiple API protocols through explicit Rust adapters and
tests them against real SDK behavior.

I also operate Linux-based AI and HPC workflows across CPU and GPU nodes and
public clouds, where debugging often crosses code, dependencies, storage,
scheduling, and resource limits. I do not yet claim deep production Linux
security expertise. I do know how to start: reproduce the behavior, identify the
invariants, inspect the actual evidence, prioritize the riskiest unknown, and
write down what I accepted, rejected, and verified. That is the judgment I would
bring to CloudLinux's challenge and product teams.

## Challenge preparation

The challenge is intentionally larger than can be completed and changes in
phases. The evaluation target is not maximum code volume. Use this loop:

1. Restate the current requirement and identify the highest-risk ambiguity.
2. Ask the AI product owner one bundled set of clarifying questions.
3. Establish a minimal executable baseline before extending behavior.
4. Record what AI-generated work is accepted, rejected, or rewritten and why.
5. When requirements change, explain which earlier assumption became invalid.
6. Preserve tests, exact commands, failure output, and a short prioritized list
   of unfinished work.

## Links

- GitHub: https://github.com/tcztzy
- LinkedIn: https://www.linkedin.com/in/ziya-tang-5883b8107/
- SwarmX: https://github.com/tcztzy/swarmx
- yallm: https://github.com/tcztzy/yallm
- JupyMCP: https://github.com/tcztzy/jupymcp
- Elwood: https://github.com/tcztzy/elwood
- xcc: https://github.com/tcztzy/xcc
