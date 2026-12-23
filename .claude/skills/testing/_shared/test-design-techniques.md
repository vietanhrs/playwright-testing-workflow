# Test techniques for scenario assessment

Use techniques to inspect the supplied scope, identify missing Examples data and explain coverage suggestions. They do not authorize inventing additional business rules or expanding the requested suite.

| Technique | Useful for | Inspect |
|---|---|---|
| Equivalence partitions | Valid/invalid input classes | Every supplied class has a representative; avoid overlapping or empty partitions |
| Boundary values | Defined ordered limits | Boundary and neighboring values where the input contract specifies the limit |
| Decision tables | Several conditions affect an outcome | Feasible combinations required by the supplied scenarios; contradictory outcomes |
| State transitions | Lifecycle and role/state changes | Initial state, trigger, guard, destination and invalid-transition behavior when specified |
| User journeys | Multistep or multi-actor outcomes | Handoffs, persisted outcomes, recovery and actor isolation |

Test invalid inputs independently to avoid one error masking another. Use Scenario Outline rows for meaningful partitions; each row has its own executable TC ID.

Risk review may suggest access/permissions, duplicate actions, stale data, empty/loading/error states, cancellation, field validation, concurrency or recovery cases. Distinguish supplied cases from proposals. If a suggested case needs an unstated policy, ask the owner and keep it out of acceptance assertions until resolved.

Record deliberate scope limits and distinguish automated bindings, executed tests and manual exploration. A subset run or a fully bound feature is not evidence of complete product coverage. Do not require arbitrary numbers of negative or implicit scenarios.
