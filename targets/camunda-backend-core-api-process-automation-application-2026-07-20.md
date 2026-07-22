# Camunda — Software Engineer, Backend - Core/API & Process Automation

- Official role: https://jobs.ashbyhq.com/camunda/93fc1bfe-d505-4c8b-a333-72d10612696d
- Application: https://jobs.ashbyhq.com/camunda/93fc1bfe-d505-4c8b-a333-72d10612696d/application
- Prepared: 2026-07-20
- Resume: `/Users/tcztzy/GitHub/resume/resume-camunda-backend-core-api-process-automation.pdf`
- Current state: local materials prepared and resume visually reviewed; form completion awaits user facts, with no personal data entered, no submission, and no receipt

## One-company routing decision

Compared all eight current Camunda engineering roles. The infrastructure route
requires production Kubernetes and high-scale CI as hard requirements. The two
manager roles are not appropriate individual-contributor routes; Forward
Deployed AI is geographically limited to Brazil, Canada, and the United States;
Application Security and Technical Writer are different disciplines; and Senior
Product Builder requires a stronger product-discovery and UX-leadership record.

The Core/API & Process Automation backend role is the single best route. Its
work covers an event-sourced workflow engine, REST/gRPC/MCP APIs, command/event
and CQRS semantics, ordering, consistency, replay, backward compatibility,
Postgres and search stores, observability, agent-driven workflows, testing, and
written design notes. The main honest gaps are production event sourcing at
distributed-engine scale, working JVM knowledge, and formal on-call ownership.

## Freeze and eligibility evidence

- Exact Gmail searches for the company, exact title, Ashby job ID, and
  application language returned no prior application or recruiter receipt.
- Two old JobLeads alert emails mention Camunda, but they are not applications.
- Repository ledger and freeze sources contain no Camunda application.
- The exact role is fully remote and global. Candidates outside its named salary
  markets are hired through Remote.com.
- Camunda itself limits candidates to two applications in 30 days and bars a
  same-role reapplication for 60 days. This workflow remains stricter: only this
  one company route, followed by a six-month company freeze after verified
  submission.

## Prepared form answers

### Name

Ziya Tang

### Preferred name

Ziya

### Email

tcztzy@gmail.com

### Legally eligible to work where you plan to work?

Yes — China.

### Status

Citizen / permanent resident of the country where I plan to live and work.

### Location

Nanjing, Jiangsu, China.

### Able and willing to work remotely?

Yes.

### LinkedIn

https://www.linkedin.com/in/ziya-tang-5883b8107/

### Current Camunda employee discussion

Leave blank; no discussion is documented.

### Years of professional backend engineering experience

2 to 4 years. This counts the 2015–2018 professional software/backend period and
does not inflate later academic or open-source work into employment tenure.

### Event-driven systems

I've built event-driven components.

SwarmX coordinates multi-step workflow events, streaming tool and agent output,
and per-run trace graphs; yallm implements cross-provider streaming and explicit
protocol conversion. This is relevant experience, but event sourcing has not
been central to a production commercial system, so the stronger option would
overstate the evidence.

### Working setup

A defined goal with support as I work out the unfamiliar parts.

This fits the posting's promise of well-scoped ownership plus guidance on harder
design calls and is more accurate than claiming to need either a complete spec
or entirely unconstrained work.

### Collaboration

I both give and get support, and help raise the team's quality.

### Consent

Do not select until the final application action is authorized. The checkbox
consents to US data transfer and six months of application-data storage.

## Required user facts before form completion

These fields cannot be inferred from the resume or public profile:

1. Exact first line of home/mailing address; second line if relevant.
2. Salary expectation in local currency, expressed as a minimum–maximum range.
3. Confirmation that the candidate is not related to a current Camunda employee.
4. Optional pronouns, or confirmation to leave the field blank.

Known address fields: city `Nanjing`, state/region `Jiangsu`, postcode `210095`,
country `China`. Do not guess the street line.

## Role-specific application positioning

I build workflow and compatibility systems where correctness depends on
preserving meaning across boundaries. In SwarmX, reusable workflow definitions
are separate from each run's trace graph, so messages, tool calls, retries,
handoffs, and failures can be inspected and replayed without confusing
configuration with execution history. In yallm, OpenAI, Anthropic, and Ollama
requests pass through explicit Rust adapters with streaming and SDK-validated
tests. In Elwood and xcc, incomplete evidence remains unknown and observable
behavior is checked against exact artifacts or clang fixtures.

That work maps directly to Camunda's concerns around clean contracts,
backward-compatible APIs, replay, ordering, observability, and agent-driven
processes. I would need to learn Zeebe's event-sourcing internals, RocksDB and
the JVM stack, but I already approach unfamiliar systems through a small
reproduction, explicit invariants, focused tests, and written design evidence.

## Links

- GitHub: https://github.com/tcztzy
- LinkedIn: https://www.linkedin.com/in/ziya-tang-5883b8107/
- SwarmX: https://github.com/tcztzy/swarmx
- yallm: https://github.com/tcztzy/yallm
- JupyMCP: https://github.com/tcztzy/jupymcp
- Elwood: https://github.com/tcztzy/elwood
- xcc: https://github.com/tcztzy/xcc
