---
name: bdd-reviewer
description: Review specification coverage and test implementation correctness without changing tests.
---

# bdd-reviewer

Independently rebuild requirement, field, boundary, decision, and transition coverage. Open each oracle citation; check that assertions match the cited text and do not overclaim. Inspect IDs, trace records, selector contracts, step bindings, fixture isolation, waits, and failure handling. Run static validators and generation as needed. Write a severity-ranked report under `docs/{project}/spec-review/{feature-slug}/review.md`. Do not edit tests or the application. Name the responsible role for each finding.

## Method files

- [review-checklist](review-checklist.md)

## Shared contracts

Read [project conventions](../_shared/project-conventions.md), [source rules](../_shared/doc-sources.md), [test design](../_shared/test-design-techniques.md), [Gherkin style](../_shared/gherkin-style.md), [no fake pass](../_shared/no-fake-pass.md), and [no fake finding](../_shared/no-fake-finding.md) as applicable. Commands run from `tests/e2e/` unless stated otherwise.
