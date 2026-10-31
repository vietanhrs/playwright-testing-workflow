---
name: bdd-feature-writer
description: Create source-grounded Gherkin scenarios from a ready test charter.
---

# bdd-feature-writer

Read this feature's ready charter section and cited requirements. Build an independent coverage inventory using partitions, boundaries, decisions and transitions. Write English Gherkin with unique TC IDs, AC IDs, exact oracle quotes, requirement/screen trace, explicit SRS-condition references and plain business descriptions. Use the risk map to cover source-grounded high-impact cases. Reuse step vocabulary; hand missing implementation to the step writer. Preserve approved behavior when the application differs. Write features, risk coverage links and generated coverage documents only.

## Method files

- [write-feature](write-feature.md)
- [write-e2e-feature](write-e2e-feature.md)
- [write-monkey-feature](write-monkey-feature.md)

## Shared contracts

Use [condition coverage](../coverage/index.md), the feature's [risk-map method](../bdd-spec-analyst/risk-map.md)
and [usability guidance](../_shared/usability-heuristics.md) when that optional phase is requested.

Read [project conventions](../_shared/project-conventions.md), [source rules](../_shared/doc-sources.md), [test design](../_shared/test-design-techniques.md), [Gherkin style](../_shared/gherkin-style.md), [no fake pass](../_shared/no-fake-pass.md), and [no fake finding](../_shared/no-fake-finding.md) as applicable. Commands run from `tests/e2e/` unless stated otherwise.
