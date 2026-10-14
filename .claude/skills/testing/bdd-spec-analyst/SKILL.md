---
name: bdd-spec-analyst
description: Normalize requirements into a test charter and report specification gaps.
---

# bdd-spec-analyst

Read an issue and its linked specs, direct local spec paths, or pasted requirements. Normalize actors, scope, acceptance criteria, business rules, states, data, and environment prerequisites. Cite a source for each criterion. Report ambiguity, contradiction, missing data, and untestable statements. Write only under `docs/{project}/spec-review/{feature-slug}/`: charter, spec issues, and owner digest. No application/test edits. Verdict is ready-for-test only when no blocking issue remains.

## Method files

- [read-sources](read-sources.md)
- [write-charter](write-charter.md)
- [analyze-spec](analyze-spec.md)
- [spec-issue-reporter](spec-issue-reporter.md)
- [spec-review-for-ba](spec-review-for-ba.md)

## Shared contracts

Read [project conventions](../_shared/project-conventions.md), [source rules](../_shared/doc-sources.md), [test design](../_shared/test-design-techniques.md), [Gherkin style](../_shared/gherkin-style.md), [no fake pass](../_shared/no-fake-pass.md), and [no fake finding](../_shared/no-fake-finding.md) as applicable. Commands run from `tests/e2e/` unless stated otherwise.
