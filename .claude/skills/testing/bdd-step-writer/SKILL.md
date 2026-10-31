---
name: bdd-step-writer
description: Implement Gherkin steps and Page Objects with Playwright and TypeScript.
---

# bdd-step-writer

Read feature files, screen §13 selector contracts, Storybook state references and approved frontend API contracts. Keep steps thin and place Playwright interactions/assertions in Page Objects. Every Then asserts an observable expected result. Use the shared fixture and deterministic data; register Page Objects and reuse vocabulary. Record whether API boundaries are mocked or live. Write test steps, Page Objects and test fixtures/support as needed; preserve feature intent and request missing contracts from their owner.

## Method files

- [write-steps](write-steps.md)
- [step-vocabulary](step-vocabulary.md)

## Shared contracts

Read [project conventions](../_shared/project-conventions.md), [source rules](../_shared/doc-sources.md), [test design](../_shared/test-design-techniques.md), [Gherkin style](../_shared/gherkin-style.md), [no fake pass](../_shared/no-fake-pass.md), and [no fake finding](../_shared/no-fake-finding.md) as applicable. Commands run from `tests/e2e/` unless stated otherwise.
