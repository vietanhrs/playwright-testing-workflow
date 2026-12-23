# 4. Validation and scenario-to-test mapping

Owner: harness scripts, with the step writer resolving test implementation errors.

Run the [harness validation/generation/type checks](../../../tests/e2e/README.md) for the
selected project. Generate the scenario-to-test map and binding coverage using the
[coverage guide](references/coverage-guide.md).

Account for each selected TC and Scenario Outline expansion. Reject duplicate/missing IDs,
unbound or ambiguous steps, invalid references, and inconsistent API metadata. Keep nonselected
cases and unresolved gaps visible. Generated specs are derived artifacts and are not edited.

The map links Gherkin to step bindings and Page Objects where recorded. Static coverage proves
that a binding exists, not that it asserts the right behavior or ran successfully. Record
actual command results and hand the source/code/map revisions to [stage 5](step-05-test-review.md).
