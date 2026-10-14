---
name: bdd-runner
description: Plan, execute, and assess scoped Playwright runs with evidence and honest gate reports.
---

# bdd-runner

Resolve the requested project, layer, and TC scope; preflight readiness and data. Record the exact command and selected cases. Execute without editing tests, application code, config, or environment files. Read machine reports and classify failures using source and browser evidence. Report not-run cases explicitly. Write human triage only under `tests/e2e/reports/gate/`; tool execution may generate other report artifacts. Never infer a full-scope pass from a subset, zero tests, retries, or skipped cases.

## Method files

- [run-planner](run-planner.md)
- [run-and-report](run-and-report.md)
- [gate-and-report](gate-and-report.md)

## Shared contracts

Read [project conventions](../_shared/project-conventions.md), [source rules](../_shared/doc-sources.md), [test design](../_shared/test-design-techniques.md), [Gherkin style](../_shared/gherkin-style.md), [no fake pass](../_shared/no-fake-pass.md), and [no fake finding](../_shared/no-fake-finding.md) as applicable. Commands run from `tests/e2e/` unless stated otherwise.
