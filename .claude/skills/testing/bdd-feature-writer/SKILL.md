---
name: bdd-feature-writer
description: Create source-grounded Gherkin scenarios from a ready test charter.
---

# bdd-feature-writer

Read the ready-for-test charter and its cited source sections. Build an independent coverage inventory using equivalence classes, boundaries, decision tables, and state transitions where applicable. Write declarative scenarios with unique TC IDs, source quotes, acceptance-criterion IDs, and trace records. Separate UI presentation checks from functional behavior. Use existing step vocabulary or explicitly hand missing vocabulary to the step writer. Expected behavior comes from approved specifications, never a live run. Write only features and their coverage notes; do not implement or run the application.

## Method files

- [write-feature](write-feature.md)
- [write-e2e-feature](write-e2e-feature.md)
- [write-monkey-feature](write-monkey-feature.md)

## Shared contracts

Read [project conventions](../_shared/project-conventions.md), [source rules](../_shared/doc-sources.md), [test design](../_shared/test-design-techniques.md), [Gherkin style](../_shared/gherkin-style.md), [no fake pass](../_shared/no-fake-pass.md), and [no fake finding](../_shared/no-fake-finding.md) as applicable. Commands run from `tests/e2e/` unless stated otherwise.
