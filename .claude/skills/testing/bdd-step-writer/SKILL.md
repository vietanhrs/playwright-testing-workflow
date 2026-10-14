---
name: bdd-step-writer
description: Implement Gherkin steps and Page Objects with Playwright and TypeScript.
---

# bdd-step-writer

Read feature files, screen selector contracts, fixture setup, and existing step vocabulary. Keep step definitions thin and place interactions/assertions in Page Objects. Every Then must assert an observable expected result. Register Page Objects in the shared fixture and import Given/When/Then from it. Use deterministic data and web-first assertions. Do not soften expected results, swallow errors, skip cases, or invent selectors. Write steps, Page Objects, test fixtures/support as needed; preserve feature intent. Regenerate vocabulary and validate bindings.

## Method files

- [write-steps](write-steps.md)
- [step-vocabulary](step-vocabulary.md)

## Shared contracts

Read [project conventions](../_shared/project-conventions.md), [source rules](../_shared/doc-sources.md), [test design](../_shared/test-design-techniques.md), [Gherkin style](../_shared/gherkin-style.md), [no fake pass](../_shared/no-fake-pass.md), and [no fake finding](../_shared/no-fake-finding.md) as applicable. Commands run from `tests/e2e/` unless stated otherwise.
