---
name: bdd-feature-writer
description: Normalize existing Gherkin without changing expected behavior and validate its scenario inventory.
---

# bdd-feature-writer

Start from supplied scenarios, not BRD/SRS authoring. Preserve valid input and normalize identity, formatting and necessary contract metadata. Missing settled outcomes return to the scenario owner.

- [Normalize scenarios](write-feature.md).
- Read [journey](write-e2e-feature.md) or [seeded exploration](write-monkey-feature.md) guidance only for that scope.
- Use [scenario mapping](../coverage/index.md) after step bindings exist.

Follow [operating rules](../_shared/agent-operating-rules.md), [project conventions](../_shared/project-conventions.md), [input authority](../_shared/doc-sources.md), [Gherkin style](../_shared/gherkin-style.md), [no fake pass](../_shared/no-fake-pass.md) and [no fake finding](../_shared/no-fake-finding.md). Commands run from `tests/e2e/` unless stated otherwise.
