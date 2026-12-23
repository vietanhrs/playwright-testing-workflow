# Independent test review

Review the supplied scenario baseline, normalized features and test implementation independently.
For newly authored first inputs, also compare the scenarios with the original behavior/acceptance notes
and explicit owner decisions. The author's generated wording cannot independently justify a new rule. Write findings only. Do not run an authoring fix in the same reviewer pass or silently update expected values from browser results.

## Inventory and coverage

Rebuild the concrete TC inventory, including outline rows, from supplied input. Compare it with normalized features and the [scenario map](../coverage/index.md). Account for every requested case, exclusions and missing bindings. A mapped expression is not proof of a correct assertion.

Check whether any expected value, role, branch or required case changed during normalization. An additional test must have a confirmed outcome. Distinguish missing requested coverage from suggestions about unrequested product behavior. Never require BRD/SRS/Storybook authoring to validate a clear supplied scenario.

## Expected results

Apply [oracle-source](../_shared/oracle-source.md): compare every Then and Examples value with the real assertion and any supplemental source. Check exact contract operations/statuses/shapes where applicable. Reject fabricated citations, app-derived expectations, weakened comparisons and unasserted outcomes.

Inspect skips, focus markers, catches around assertions, best-effort required actions, overly broad selectors and tautological checks. An unexpectedly passing known-fail requires investigation; do not presume either a product fix or a weakened test without evidence.

## Implementation and environment boundary

Check fixture registration, step matching, locators, deterministic data, roles, session and service-data isolation, waits and cleanup. Confirm that the scenario's observation proves its stated outcome rather than merely completing a click.

Check mocked/live labels and contract-based stubs; a mock does not prove live integration. Existing selector or Storybook context may help inspect bindings but is not a mandatory upstream deliverable. Apply [usability guidance](../_shared/usability-heuristics.md) only to an included usability scope.

## Mechanical verification

Run the relevant TC-ID, feature, step, type and binding checks. Generate maps in an allowed output or scratch checkout if generation would alter tracked files; reviewer-owned output is the review report only. Record each command/result. Unavailable checks are `not_run`, not manual substitutes for a pass.

## Report and handoff

Write `docs/{project}/quality/spec-review/{feature-slug}/review.md` with reviewed revision/content identity, exact TC scope, commands and a finding table:

`ID | severity | file:line | evidence | test impact | correction | owner`

Use PASS only when no correctness/verification blocker remains and the required mechanical gates executed successfully. Otherwise use CHANGES-REQUESTED, or BLOCKED for unavailable verification, and identify the affected scope. Style nits do not become false blockers. Route normalization defects to the feature writer, implementation defects to the step writer and unresolved intent to the scenario owner.

Re-review affected artifacts after fixes. The runner receives the verified scope and its revision, not an unqualified assertion that the whole application is correct.
