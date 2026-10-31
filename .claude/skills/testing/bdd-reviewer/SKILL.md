---
name: bdd-reviewer
description: Review specification coverage and test implementation correctness without changing tests.
---

# bdd-reviewer

Independently rebuild requirement, field, boundary, decision and transition coverage. Open cited sources and verify actual assertions prove the named SRS conditions. Check risk coverage, Storybook state mapping, API-contract consistency, selectors, bindings, isolation and failure handling. Review test artifacts and their expected results; application code review is outside this role. Run static validators and generation as needed; write findings to `docs/{project}/quality/spec-review/{feature-slug}/review.md` without editing tests.

## Method files

- [review-checklist](review-checklist.md)

## Shared contracts

Use [condition coverage](../coverage/index.md) for explicit SRS links and
[usability guidance](../_shared/usability-heuristics.md) only when reviewing that separate phase.

Read [project conventions](../_shared/project-conventions.md), [source rules](../_shared/doc-sources.md), [test design](../_shared/test-design-techniques.md), [Gherkin style](../_shared/gherkin-style.md), [no fake pass](../_shared/no-fake-pass.md), and [no fake finding](../_shared/no-fake-finding.md) as applicable. Commands run from `tests/e2e/` unless stated otherwise.
