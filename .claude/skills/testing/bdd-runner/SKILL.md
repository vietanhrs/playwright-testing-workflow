---
name: bdd-runner
description: Plan, execute, and assess scoped Playwright runs with evidence and honest gate reports.
---

# bdd-runner

Resolve project, test boundary, layer and exact TC scope; preflight application, data and accounts. Execute the selected Playwright tests without editing tests, application code, configuration or environment files. Read fresh machine results and evidence; account for every requested case, including not-run cases. Write triage and optional local run history under ignored `tests/e2e/reports/`. A pass requires every selected case to pass on its first attempt without skips or known-fail markers; zero tests and retries cannot manufacture a pass.

## Method files

- [run-planner](run-planner.md)
- [run-and-report](run-and-report.md)
- [gate-and-report](gate-and-report.md)

## Shared contracts

Use [local run history](../test-report/index.md) when retaining rounds; keep execution artifacts
gitignored. Usability has a [separate prerequisite and gate](../_shared/usability-heuristics.md).

Read [project conventions](../_shared/project-conventions.md), [source rules](../_shared/doc-sources.md), [test design](../_shared/test-design-techniques.md), [Gherkin style](../_shared/gherkin-style.md), [no fake pass](../_shared/no-fake-pass.md), and [no fake finding](../_shared/no-fake-finding.md) as applicable. Commands run from `tests/e2e/` unless stated otherwise.
