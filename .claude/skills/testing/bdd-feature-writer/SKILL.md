---
name: bdd-feature-writer
description: Write initial Gherkin from supplied behavior, user stories or acceptance notes, or normalize existing scenarios without changing intent. Validate scenario format and identity before step implementation.
---

# bdd-feature-writer

Resolve project, scope and mode from the request:

- **Author:** use [write first inputs](write-first-input.md) when clear expected behavior is supplied but `.feature` files do not exist.
- **Normalize:** use [normalize scenarios](write-feature.md) when importing or revising existing Gherkin.

Authoring is optional input preparation before the seven-stage workflow. It requires no
BRD/SRS, screen-design or preview-authoring stage. Supplied behavior is the authoring authority;
new scenarios must preserve it. Unresolved expectations return to the owner, while unaffected
clear behavior can proceed.

Use the canonical [Gherkin format and rules](../_shared/gherkin-style.md),
[writing guide](../../../../docs/GHERKIN-AUTHORING.md),
[single-scenario template](../../../../.prompts/tasks/feature-workflow/assets/scenario-template.feature),
and [outline template](../../../../.prompts/tasks/feature-workflow/assets/scenario-outline-template.feature).
Read [journey](write-e2e-feature.md) or [seeded exploration](write-monkey-feature.md) guidance only
for that scope. Generate [scenario mapping](../coverage/index.md) after step bindings exist.

Follow [operating rules](../_shared/agent-operating-rules.md), [project conventions](../_shared/project-conventions.md),
[input authority](../_shared/doc-sources.md), [oracle review](../_shared/oracle-source.md),
[no fake pass](../_shared/no-fake-pass.md), and [no fake finding](../_shared/no-fake-finding.md).
Commands run from `tests/e2e/` unless stated otherwise.
