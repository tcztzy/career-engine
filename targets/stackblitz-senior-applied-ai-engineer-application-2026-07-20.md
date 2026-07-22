# StackBlitz / Bolt.new — Senior Applied AI Engineer application

- Official role: https://job-boards.greenhouse.io/stackblitz/jobs/4005254009
- Route: Greenhouse
- Prepared: 2026-07-20
- Resume: `/Users/tcztzy/GitHub/resume/resume-stackblitz-senior-applied-ai-engineer.pdf`
- Current state: application materials prepared; no form submission and no receipt

## One-company routing decision

Compared all 11 current StackBlitz openings and the two current Applied AI
roles. Senior Applied AI Engineer is the single best route. It has the same core
work as the Staff opening—coding agents, context management, tool orchestration,
multi-provider evaluation, TypeScript, and production reliability—but does not
require prior organization-wide technical leadership or ownership of an AI
system serving significant commercial traffic. The candidate's strongest proof
is hands-on product and runtime work rather than staff-level organizational
scope, so applying to Staff would be title inflation.

## Eligibility and freeze evidence

- The exact posting describes a fully remote, globally distributed team and
  explicitly says applicants do not need to be located in the United States.
- English is explicitly the primary working language; no second language is
  required.
- The required collaboration window is 7:00-10:00 AM Pacific. From Nanjing this
  is approximately 10:00 PM-1:00 AM during Pacific daylight time and 11:00
  PM-2:00 AM during Pacific standard time. The application answer below commits
  to this schedule.
- China is not among the locations excluded by the application question.
- Exact Gmail searches for StackBlitz, `stackblitz.com`, and the role title found
  no application or recruiter receipt. Repository freeze sources also contain no
  StackBlitz application.

## Form answers

### Can you accommodate 7:00-10:00 AM Pacific collaboration hours?

Yes.

### Are you located in Cuba, Iran, North Korea, Syria, Russia, or the Crimea, Donetsk, or Luhansk regions of Ukraine?

No.

### Where are you located?

Jiangsu, China.

### How many years of experience do you have as a software engineer?

5+ years. Select the closest truthful dropdown range offered by the live form.

Basis: three years in full-time software/support engineering roles from 2015 to
2018, plus current hands-on software and AI infrastructure engineering during
the 2022-present PhD period. Do not count the 2018-2022 study interval as
full-time employment.

### Do you have hands-on experience building production applications powered by LLMs?

Yes.

Basis: SwarmX is a public, versioned, npm-installable TypeScript application and
runtime with a React/Electron desktop UI, multi-provider LLM execution,
streaming, MCP tool calls, browser and Jupyter actions, ACP harnesses, encrypted
provider credentials, tests, traces, and update/version handling. It has public
releases and real external adoption. This is not a claim of Bolt-scale traffic;
it is a truthful claim of hands-on work on a shipped LLM-powered application.

### LinkedIn

https://www.linkedin.com/in/ziya-tang-5883b8107/

### GitHub

https://github.com/tcztzy

### Portfolio / Other

https://github.com/tcztzy/swarmx

### Voluntary demographic questions

Prefer not to disclose / decline to self-identify where those choices are
available.

## Optional cover letter

Dear Bolt.new team,

I am applying for the Senior Applied AI Engineer role because the problems in
the posting are the problems I have been building around directly: maintaining
useful context across multi-step work, giving agents safe and inspectable tools,
supporting multiple model providers, and turning plausible output into evidence
that can be tested.

I built SwarmX, a versioned TypeScript multi-agent runtime and React/Electron
desktop product with browser and Jupyter tools, MCP and ACP integrations,
OpenAI-compatible streaming, explicit workflow state, and per-run trace graphs.
I also built yallm in Rust to translate and test OpenAI, Anthropic, and Ollama
protocols through deterministic adapters, and JupyMCP to expose executable
notebook work as inspectable tools. These projects made the tradeoffs in the
role concrete for me: context must remain understandable, provider differences
must not be hand-waved away, and evaluation needs to expose failure modes that
change product decisions.

My earlier work spans Django/Vue product engineering, Azure and Office 365
production diagnosis, multi-tenant scientific SaaS, and current GPU/HPC model
evaluation infrastructure. I have not yet operated an AI product at Bolt's user
scale, but I bring shipped agent tooling, strong debugging discipline, and an
honest habit of making uncertainty visible rather than converting it into a
clean-looking claim.

I am based in Nanjing, China, can work remotely without visa sponsorship, and
can accommodate the required 7:00-10:00 AM Pacific collaboration window. I
would welcome the chance to help make Bolt's coding agents more capable,
reliable, and understandable for the people building real applications with
them.

Best,

Ziya Tang
