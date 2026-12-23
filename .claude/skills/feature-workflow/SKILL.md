---
name: feature-workflow
description: Coordinate supplied Gherkin scenarios through Playwright step implementation, independent test review, scoped execution, and verified results. Use for adopting or running this testing workflow, not business or design authoring.
---

# Gherkin-to-results coordinator

Read the [workflow diagram and matching stage table](../../../.prompts/tasks/feature-workflow/README.md).
Resolve the current project, supplied feature files and requested test scope. Use the
[project binding](../../../docs/PROJECT.md) and [environment binding](../../../docs/ARCHITECTURE.md).

Dispatch [intake](../testing/bdd-spec-analyst/SKILL.md),
[normalization](../testing/bdd-feature-writer/SKILL.md),
[step implementation](../testing/bdd-step-writer/SKILL.md), executable validation/mapping,
[independent review](../testing/bdd-reviewer/SKILL.md), and
[execution/result verification](../testing/bdd-runner/SKILL.md) in that order.

Gherkin is the first automation input. If only behavior notes or acceptance criteria are supplied,
first use [feature-writer author mode](../testing/bdd-feature-writer/SKILL.md) and
[the first-input guide](../../../docs/GHERKIN-AUTHORING.md). Validate those inputs with
`npm run gherkin:check`, then dispatch the existing stages. Preserve its meaning and stable IDs; unresolved expectations
remain owner decisions. Adopt relevant API/selector contracts without adding upstream BRD/SRS,
UX, Storybook or API-design stages. Use [templates](../../../.prompts/tasks/feature-workflow/CATALOG.md)
for artifacts that the selected scope actually needs.

Carry source/test revisions, selected TC/Examples IDs, declared dependency boundary and open
findings across handoffs. Use a fresh review context. Changed inputs invalidate affected review
and execution evidence. A review PASS or map is not an executed test result.

Use [verification mechanics](../../../docs/VERIFICATION.md) and actual
[harness commands](../../../tests/e2e/README.md). Never erase failure, missing scope or flaky
execution to produce PASS. Stop affected execution on blocked prerequisites and report what
was not run, its owner and next action. Retain earlier attempts when rerunning.

Finish with verified machine status, evidence locations, triage and unrun scope. Application
changes, tracker posting and release actions are outside this workflow's authorization.
