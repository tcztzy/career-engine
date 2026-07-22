# Browser fieldwork

Use this note when a career fieldwork task needs public web pages, job boards, company pages, GitHub pages, LinkedIn-like surfaces, or recruiter websites to be inspected.

The skill should describe the browser work in markdown. It should not require Python, Playwright, Selenium, Chrome DevTools, a specific browser profile, or a local script. The harness decides whether to use an in-app browser, the user's browser, HTTP fetch, a browser automation tool, or manual browsing.

## Principle

Specify the fieldwork question, source boundaries, observable signals, and expected markdown output.

Do not specify:
- implementation language
- browser automation library
- CSS selectors
- wait/retry mechanics
- screenshot tooling
- scraping framework
- local runtime setup

If exact interaction mechanics matter, describe them as user-visible actions, not tool commands.

Example:
- use: "Open the company's careers page, follow the engineering roles link, and record visible role titles, locations, and team wording."
- avoid: "Run a Python Playwright script that clicks `.jobs-link` and parses `.role-card`."

## Browser task contract

Use this shape when handing browser work to a harness:

```md
## Browser fieldwork request

Target:

Purpose:

Starting sources:
-

Questions to answer:
-

Actions:
- Open the starting source.
- Follow only links that are visibly relevant to the target.
- Record source URLs and access date.
- Capture exact visible wording only when it is short and decision-relevant.
- Stop when the questions are answered or the page requires unavailable authentication.

Signals to capture:
- role title, team, location, seniority, work model
- manager or team names, if public
- repeated wording about ownership, urgency, collaboration, or on-call load
- signs of stale, missing, contradictory, or redirected pages
- application routing clues: shared team, shared recruiter, adjacent roles, duplicate postings

Do not:
- create accounts
- bypass login, paywalls, robots, or anti-bot controls
- submit forms
- upload documents
- collect personal contact data beyond what is intentionally public and relevant
- turn page text into conclusions without separating evidence from inference

Output:
- markdown note, table, or target dossier update
- evidence / inference / confidence split
- unresolved contradictions
- next verification step
```

## Output table

For lightweight browser passes, prefer:

| evidence | source URL | access date | inference | confidence | next check |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  | low / medium / high |  |

## Stopping rules

Stop and report the blocker when:
- a page requires login that the harness does not already have
- the site blocks automation or repeated access
- a role page disappears, redirects, or contradicts the company page
- the task would require submitting personal information
- further browsing is unlikely to change the decision

## When a script is justified

A script can be proposed only after the markdown task has become repetitive and stable:
- the same source pattern is checked many times
- the output fields no longer change
- manual or harness-driven browsing is the bottleneck
- the user explicitly accepts a local runtime dependency

Even then, keep the markdown contract as the source of truth.
