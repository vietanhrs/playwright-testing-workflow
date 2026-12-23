---
name: bdd-runner
description: Execute exact Playwright scope and verify fresh machine results, triage and evidence.
---

# bdd-runner

Execute reviewed tests without editing expectations, test code or application/configuration files. Every requested TC must be accounted for; preserve strict gate outcomes and original failures.

- [Plan and preflight](run-planner.md).
- [Execute and inspect evidence](run-and-report.md).
- [Verify the gate and triage](gate-and-report.md), including mandatory `verify:result` integrity verification and PASS/FAIL/ERROR distinctions.
- Check retained round evidence and add [run history](../test-report/index.md) when a project dashboard or further snapshot is useful.

Follow [operating rules](../_shared/agent-operating-rules.md), [project conventions](../_shared/project-conventions.md), [input authority](../_shared/doc-sources.md), [Gherkin style](../_shared/gherkin-style.md), [no fake pass](../_shared/no-fake-pass.md) and [no fake finding](../_shared/no-fake-finding.md). Commands run from `tests/e2e/` unless stated otherwise.
