# 5. Independent BDD review

Owner: [bdd-reviewer](../../../.claude/agents/bdd-reviewer.md), in a fresh review context.

Review source scenarios, implementation, mapping and supporting contracts. Verify Then outcomes
against real assertions; check roles, validation, failure/recovery paths, isolation, locators,
API boundary and selected scope. Read code and evidence rather than trusting the author's summary.

Use [oracle rules](../../../.claude/skills/testing/_shared/oracle-source.md),
[false-finding prevention](../../../.claude/skills/testing/_shared/no-fake-finding.md), and the
[review template](assets/review-report-template.md). Report only supported findings and keep
scenario decisions, test fixes, environment blockers and suspected application defects separate.

Record PASS, CHANGES-REQUESTED or BLOCKED with exact reviewed inputs/revisions, coverage limitations,
and unresolved decisions. Use BLOCKED when required evidence or verification is unavailable. A review verdict is not a test result. Changes invalidate affected
review evidence and return to stages 2–4 as appropriate. Only reviewed scope proceeds to
[stage 6](step-06-test-execution.md).
