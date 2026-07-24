---
schema: target.v1
id: amo-backend-rust
title: amo - Software Engineer, Backend (Rust)
kind: role
company: amo
team: Backend
role: Software Engineer, Backend (Rust)
source: official_ashby_and_email
stage: closed
outcome: rejected
decision: closed
reason_code: screening_rejection
status_updated: 2026-07-22
last_event_date: 2026-07-22
last_event: rejection_received
last_event_note: amo declined the application at review before interview, saying it was moving forward with candidates whose skills and experience more closely matched the role; no specific gap was provided.
fit_level: strong
priority: none
work_surfaces: [rust_backend, distributed_systems, networking, data_synchronization, production_reliability, visa_relocation]
risk_flags: [production_kafka_cassandra_gap, consumer_mobile_sync_gap, commercial_rust_depth, five_day_paris_onsite, visa_sponsorship_required, competitive_candidate_pool]
locations: [paris_france]
next_action: preserve_as_screening_calibration_and_recheck_after_2027_01_19
privacy: private_strategy
---

# amo - Software Engineer, Backend (Rust)

## current hypothesis

Rejected at application review on 2026-07-22, before any interview. amo said it had several qualified applicants and would move forward with candidates whose skills and experience more closely aligned with the role. It gave no role-specific criticism or evaluation feedback.

The Rust/backend fit remains useful calibration. Measured Rust/C performance and concurrency work, transactional data modeling, distributed execution, production failure diagnosis, and open-source systems evidence supported the application. Production Kafka/Cassandra ownership, consumer-mobile synchronization, commercial Rust depth, five-day Paris onsite work, and visa relocation were known risks, but the email does not establish which factor drove the decision.

## public job signals

- source: https://jobs.ashbyhq.com/amo/9ccad4ce-cc07-4955-b4a0-ca96af3577a5/
- location: Paris; five days per week onsite.
- immigration: the role offered help with a sponsored visa process, a relocation agency, one month of covered Airbnb, and French-paperwork support.
- language: French was explicitly not required.
- role surface: Rust backend systems, networking, data synchronization, distributed systems, Kafka/Cassandra-adjacent infrastructure, and production failure triage.

## fit evidence

- `miniprot-rs` supplied measured Rust/C performance, concurrency, and differential-validation evidence.
- `yallm` supplied normalized transactional SQLite state, Rust backend APIs, protocol adapters, and streaming behavior.
- Evo2/BioNeMo and iFlytek work supplied distributed execution, data-platform, and production diagnosis evidence.
- The application explicitly avoided claiming production Kafka/Cassandra or consumer-mobile-backend ownership.

## resume routing

- submitted resume: `/Users/tcztzy/GitHub/resume/resume-amo-backend-rust.pdf`

## application log

- 2026-07-19: submitted through amo's official Ashby form. Ashby displayed `Success` and thanked the applicant for applying.
- Confirmation email `19f765297e0002b2` said the amo team received the application and would review it.
- 2026-07-22 21:35 CST: result email `19f8a0994303eccc` declined the application before interview. It used generic closer-match wording, invited the candidate to revisit the careers page in coming months as roles change, and said amo would keep the information on file for future opportunities.

## outcome record

- Close as an application-review / competitive-screen rejection, not an interview failure.
- The email does not identify Rust, Kafka/Cassandra, mobile synchronization, experience level, onsite availability, or sponsorship as the deciding gap.
- Keep the existing conservative company cooldown through 2027-01-19. The email imposes no explicit reapplication restriction, but its invitation to revisit future roles is not a reason to submit another nearby role immediately.

## next action

No active follow-up. Preserve this as calibration for Rust backend screens: keep measured systems evidence early, make production ownership boundaries explicit, and revisit amo after 2027-01-19 only for a materially different role or a warm route that can validate the missing domain depth.
