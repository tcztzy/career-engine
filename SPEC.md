§G

Stable job-application rules run as local scripts; LLM handles only evidence interpretation, fit judgment, writing, dynamic browser work.

§C

- C1: Python standard library only.
- C2: Markdown/TOML/CSV remain durable source of truth.
- C3: Never infer eligibility from free-form prose.
- C4: Never submit application or call Gmail/browser.
- C5: Never rewrite personal workspace records unless command explicitly names output.
- C6: Existing `application_pipeline.py` CLI remains compatible.

§I

- I1: `scripts/application_queue.py validate|next|scaffold`.
- I2: `templates/user/application-ops/job-pool.csv` canonical queue input.
- I3: `scripts/application_pipeline.py preflight|record|hold|freeze|status` existing per-application gate.
- I4: JSON and Markdown stdout; exit `0` success, `1` invalid input, `2` policy-blocked.

§V

- V1: Queue accepts only typed fields; prose evidence never converted into yes/no.
- V2: Role enters ready queue only when live/fresh, country allowed, posting English, no disallowed required language, exact accepted immigration evidence present.
- V3: One company group has exactly one explicitly selected role; duplicate selections block group.
- V4: Ledger freeze, open company hold, same-route hold, and company aliases block correctly.
- V5: Ranking deterministic: priority score descending, stable row id tie-break.
- V6: Candidate scaffold copies observed queue facts, initializes Gmail/resume checks incomplete, writes atomically, refuses overwrite by default.
- V7: Queue validation reports every row and stable blocker codes; no hidden drop.
- V8: Existing pipeline tests and CLI behavior do not regress.

§T

id|status|goal|cites
T1|x|Implement canonical queue validation, deterministic next-role ranking, candidate scaffold, docs/templates/tests|V1,V2,V3,V4,V5,V6,V7,V8,I1,I2,I3,I4

§B

id|date|cause|fix
