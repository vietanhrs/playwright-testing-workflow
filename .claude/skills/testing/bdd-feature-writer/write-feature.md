# Normalize supplied Gherkin

Use this mode when feature files or pasted Gherkin already exist. Use [author mode](write-first-input.md)
when the first scenarios must be written from supplied plain-language behavior.

Read the supplied features and intake scope. If the features already meet the harness contract,
preserve them and proceed to validation; this role does not need to rewrite valid input.

Normalize English formatting, stable unique TC IDs, outline row IDs, classification and necessary
selection/contract metadata. Preserve values, actors, branches, expected outcomes and existing
IDs. Record meaningful changes against the original input identity. Split or expand scenarios
only when requested or when a confirmed decision supplies the added behavior.

Use [Gherkin format and rules](../_shared/gherkin-style.md). Given/When/Then plus Examples supply
the expected behavior for implementation. Supplemental citations are optional unless an API
assertion requires its contract. Do not add empty requirement/charter/source comments.

Search [the generated vocabulary](../../../../tests/e2e/STEP-VOCABULARY.md) for semantically
identical steps. Wording reuse must preserve intent. Hand missing expressions to the step
writer instead of replacing an unimplemented assertion with a weaker existing one.

From `tests/e2e/`, run `npm run validate:tcid` and `npm run validate:feature`. These commands
validate inputs without requiring step definitions. Generate the [scenario map](../coverage/index.md)
after bindings exist; unbound scenarios remain explicit implementation work. Source existence
and valid syntax do not prove semantic correctness or unchanged intent.

Keep unresolved outcomes in the scenario review and report their affected IDs, not as guessed
executable assertions. Read [journey guidance](write-e2e-feature.md),
[seeded exploration](write-monkey-feature.md) or [usability guidance](../_shared/usability-heuristics.md)
only for an included scope.
