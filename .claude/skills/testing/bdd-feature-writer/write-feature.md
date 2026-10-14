# Write feature scenarios

Require a ready-for-test charter. Read its acceptance criteria, rules, data, states, errors,
and cited source sections. Resolve project/module/feature scope consistently. Unresolved expected
behavior belongs in the spec issue list; do not create an executable guessed assertion.

Build a coverage inventory using [test design techniques](../_shared/test-design-techniques.md).
Choose equivalence partitions, boundaries, decision tables, state transitions, and use-case paths
where they apply. Cover positive, negative, and edge behavior; record exclusions with reasons.
Test invalid inputs independently to avoid masking defects. Map each obligation to a scenario.

Write declarative English in `tests/e2e/features/{project}/{area}/{feature-slug}.test.feature`.
Assign unique scenario TC tags and outline-row IDs. Follow [Gherkin style](../_shared/gherkin-style.md)
for source, charter, AC, oracle, and trace comments. Oracle syntax is
`# oracle: {repo-path}#{heading-anchor} ("{exact source quote}")`.
Use one trace line per requirement and the screen paths that implement it.

Reuse the [step vocabulary](../../../../tests/e2e/STEP-VOCABULARY.md), or explicitly hand new
expressions to the step writer. Keep implementation selectors out of feature text. Preserve expected
behavior when the build differs; apply known-fail metadata only with a tracked issue and explanation.

Run `npm run validate:tcid` and `npm run validate:feature` from `tests/e2e/`. No grandfather
lists or pending-oracle exemptions exist. Hand valid features to the step writer; do not implement
Page Objects in this role. Read [journey](write-e2e-feature.md) or [exploratory](write-monkey-feature.md)
guidance only when that layer is in scope.
