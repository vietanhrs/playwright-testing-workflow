# Technical design guide

Use [the TDD template](../assets/tdd-template.md). State the actual technology choices from
project architecture. Describe decisions deeply enough to implement and test, while linking
rather than copying the full requirements.

Include component responsibilities, state transitions and invariants, sequence flows, API/error
contracts, data constraints, authorization, migrations, observability, alternatives, and rollback.
Distinguish generated contracts from hand-maintained sources. Describe concurrency and failure
recovery wherever multiple actors or retries can modify the same state.

An amendment records date, changed requirement IDs, rationale, affected design sections, data/API
compatibility, migration, tests, and rollout. Mark superseded decisions; preserve historical context
without leaving contradictory current instructions. Write in English and explain project-specific
terms. Irrelevant sections are N/A with a reason.
