# Explicit requirements coverage

The UC-to-test map and the condition map answer different questions. `# trace:` generates a
requirement/screen/test relationship; `# srs_ref:` states which individual SRS conditions the
scenario actually proves. Both complement the reviewer, who checks the meaning of assertions.

From repository root:

```bash
npm --prefix tests/e2e run gen:coverage -- example
# Fail when a defined SRS condition has no active scenario reference:
npm --prefix tests/e2e run gen:coverage -- example --require-complete
```

Replace `example` with the requested project. Outputs are
`docs/{project}/quality/coverage/coverage.md` and `coverage-review.html`. Regenerate them with
feature changes rather than editing generated output. The report is a portable frontend coverage
view; it does not assume a separate API-test suite or a technical-design document.

Conditions are explicit IDs in the SRS: main steps, alternatives, exceptions, fields, business
rules, lifecycle transitions and user-journey steps. Define them in a heading, anchor or the first
column of a table, as in the [SRS template](../../ba-doc-standard/templates/srs-template.md).
Readability-only mentions are not definitions. Keep IDs stable on amendment.

Only explicit scenario references count. Similar wording and shared use-case membership can guide
a reviewer but cannot close a gap. Open QD decisions remain visible as unresolved requirements;
never invent an expected value to make the coverage report green. A test can have a valid source
link and still be wrong: inspect that its preconditions, action and assertions prove the condition.

For an inapplicable condition document why it is unreachable from the tested frontend boundary,
where it is covered instead, or the owner's accepted risk. Record a named owner/date. A scenario
tagged `@out-of-scope` requires `# scope-decision:` recording owner, reason and source decision;
it remains excluded from execution and never closes a condition gap. Owner decisions are review
evidence, not automatic denominator reductions. `--require-complete` still fails uncovered conditions.
If requirements themselves leave scope, an approved SRS amendment must record that change before
regeneration. Writers never use “hard to test” to hide missing coverage.
Do not borrow component, mocked or API-only results as proof of a live browser integration.

Review feature scope separately from project totals. Report uncovered conditions and explicit
links, missing/invalid references and accepted risks. Test execution results belong to the runner
and [local run history](../test-report/index.md); coverage does not make a release decision.
