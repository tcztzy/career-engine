---
name: application-routing
description: Use when the user is comparing multiple nearby roles, deciding whether to apply to one or several positions at the same organization, or trying to avoid looking unfocused inside a shared hiring loop.
license: MIT
---

# application-routing

Use this when application count conflicts with signal quality.

## Goal

Choose the cleanest application route through a company, team, or role cluster.

The aim is not to apply less for moral reasons. The aim is to avoid weakening the user's signal when several roles likely flow into the same recruiter, hiring manager, or interview loop.

## Inputs

- target company or organization
- candidate roles under consideration
- company size and team structure signals
- JD overlap
- known recruiter or hiring-loop clues
- user's strongest evidence match
- sponsorship, location, seniority, and work-model constraints

## Output

Produce:

- primary role
- roles to hold as context, not applications
- whether the hiring loop is likely shared or separate
- evidence for that judgment
- missing facts to verify with recruiter or insider
- minimal recruiter note if needed
- decision: apply one / apply several separately / wait / do not apply

## Rules

- For a small company, usually submit one application at a time.
- For a larger company, do not submit two applications to the same group, team, or hiring loop.
- If roles share the same team, recruiter, hiring manager, JD language, or interview scope, route to one primary role.
- If roles sit in clearly different business units or technical domains, separate applications can be reasonable.
- When two roles are close, choose the stronger evidence match and treat the other as context for recruiter conversation.
- If sponsorship, location, or seniority differs, choose the role with the cleanest eligibility path before optimizing for title appeal.
- Prefer a deliberate application over looking unfocused in a small hiring pipeline.

## Evidence To Check

- company size and funding stage
- careers page grouping
- department, team, or org labels
- recruiter or hiring-manager identity
- location and visa language
- overlapping responsibilities
- shared technical screen topics
- whether one JD says "multiple roles" or "team is hiring"
- whether applications are routed through one ATS profile

## Decision Template

```markdown
# Application Routing

## Target
- company:
- role cluster:
- current constraint:

## Candidate roles
| role | evidence match | eligibility | likely loop | notes |
| --- | --- | --- | --- | --- |
|  |  |  | shared / separate / unclear |  |

## Routing read
- likely shared loop:
- strongest role:
- roles to mention but not apply:
- roles safe to apply separately:

## Decision
- apply one / apply several separately / wait / do not apply:
- reason:
- missing verification:
- recruiter note:
```

## Minimal Recruiter Note

```text
Hi,

I noticed a few adjacent roles on the same team. My strongest fit looks like [primary role] because of [specific evidence]. If the hiring loop covers the nearby [secondary role] as well, I am happy to be considered there too, but I do not want to create duplicate applications.

Thanks.
```

## Good Use Cases

- Two roles at a small AI lab look attractive, but they sit under the same evals team.
- A large company has one platform role and one product full-stack role with different org labels.
- One role is a better technical fit, while another has clearer visa language.
- The user wants to apply broadly inside one company after a rejection or referral.

## Stop Condition

End with one concrete routing action. Do not drift into full company research unless the routing decision depends on missing organization evidence.

## Deterministic Handoff

After choosing the single route, use
`references/deterministic-application-operations.md` when the workspace has the
thin application CLI. The script may enforce evidence freshness, immigration
and language gates, company-group cooldowns, receipt idempotency, and PDF
integrity. It must not choose the role or invent missing evidence.
