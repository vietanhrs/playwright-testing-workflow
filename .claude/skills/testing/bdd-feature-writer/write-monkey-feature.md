# Write seeded exploratory scenarios

This is an optional extension; the starter ships no monkey engine or default monkey scenarios.
Add one only when the project benefits from state exploration beyond deterministic examples.

Derive invariants from the charter and SRS: no unauthorized action, no data loss, consistent totals,
and valid state transitions. Define actions allowed per state, initial data, role, seed, maximum
steps, time budget, and cleanup. An invariant needs an observable falsifiable assertion.

Place scenarios under `tests/e2e/features/{project}/monkey/`, tag `@monkey` plus a classification
and TC ID, and preserve oracle/trace records. Implement a bounded seeded action generator and
record its seed and action history with failure evidence. Replay must use the same seed and initial
state. Exploratory observations outside a cited invariant are findings awaiting confirmation.

Implement supporting fixtures and steps before enabling `INCLUDE_MONKEY=1`. Zero matching scenarios
must fail. Do not claim that random exploration establishes exhaustive coverage.
