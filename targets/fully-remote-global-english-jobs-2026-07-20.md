---
schema: job_market_scan.v1
id: fully-remote-global-english-jobs-2026-07-20
title: Fully remote, English-only, developed-country job scan
kind: job_market_scan
status_updated: 2026-07-20
privacy: private
---

# Fully remote, English-only, developed-country job scan

## Decision

The accompanying CSV contains exactly 100 companies and one selected role per company. None of the selected company groups appears in the known six-month application freeze sources as of 2026-07-20.

Do not treat all 100 rows as equally ready to submit:

- Tier A (47 roles): the role or a current worldwide-remote directory explicitly says global, anywhere, worldwide, or an equivalent location-independent term. These are the actual first application pool.
- Tier B (53 roles): the current Himalayas worldwide API returned an empty country restriction and all time zones, and the posting is in English with no second-language requirement found. This is credible discovery evidence but not enough to spend a tailored application. Confirm that the employer can engage a mainland-China resident through an EOR or contractor agreement, or will sponsor relocation for a remote-within-country role.

The market does not honestly support calling all 100 roles hard-pass applications from mainland China. The evidence split is deliberate: a missing location field is not the same thing as employer approval to hire in China.

## User fit used

- strongest lanes: agent systems, AI infrastructure, developer tooling, evals, observability, GPU/cloud infrastructure, backend platforms, and applied AI products
- credible adjacent lanes: QA automation, SRE, data engineering, technical support, developer advocacy, and scientific software
- strongest proof: SwarmX, JupyMCP, yallm, Elwood, Evo2/BioNeMo evaluation infrastructure, Linux/cloud incident diagnosis, Python/TypeScript/Rust, and prior Django/Vue SaaS work
- principal recurring gap: recent production ownership at internet scale, formal SRE/on-call scope, and direct depth in the exact company stack

## Routing and freeze policy

1. Keep only the selected role for each company. Nearby roles are recruiter context, not parallel applications.
2. Before resume work, search the company and its aliases in the legacy freeze table, `targets/application-ops/application-ledger.csv`, recent job-research CSV files, Gmail receipts, and any recruiter-driven submissions after the date of this scan.
3. A successful submission freezes the whole company group for six calendar months. A longer employer rule overrides six months.
4. A failed form or blocked route without an authoritative receipt creates only a route/process hold.
5. Recheck live status, remote geography, employment model, and language immediately before submitting. Job-board location metadata can drift.

## Recommended first wave

Start with roles 1-18 in the CSV, but do not send all 18 at once. Route them in small batches after comparing the exact requirements and tailoring one evidence story per company.

The cleanest immediate clusters are:

- agent and applied AI: Sourcegraph, Automattic, StackBlitz, Circle, Modus, Tailor
- full-stack product engineering: Fueled, Scopic
- platform and infrastructure: Supabase, OpenCraft, Camunda, CloudLinux, Offchain Labs, Railway, PlanetScale
- scientific and human-AI work: INDG, Rightmove, Speechify
- growth and creator tooling: Buffer

## Browser fieldwork record

Target: current fully remote software and technical roles at developed-country companies.

Purpose: identify at least 100 one-company/one-role targets while preserving the six-month company cooldown.

Sources used:

- official employer job pages and ATS pages where discoverable
- Real Work From Anywhere current company and job directory for explicit worldwide-remote evidence
- Himalayas public jobs API with the worldwide filter for second-tier discovery
- existing private application/freeze records in this repository

Signals captured:

- exact role title and current URL
- company country
- worldwide/remote evidence strength
- English-only language evidence
- employment type where visible
- candidate fit and the principal honest gap
- company-group freeze result

Stopping rule: stop at 100 unique non-frozen companies; do not inflate the count with second roles at the same company, expired pages, explicit regional-only roles, second-language requirements, or known frozen company groups.

## Data file

See `fully-remote-global-english-jobs-2026-07-20.csv` for all 100 rows.
