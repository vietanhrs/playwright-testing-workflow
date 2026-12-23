---
name: bdd-runner
description: Preflight, execute and verify scoped Playwright results without changing the test oracle.
---

# bdd-runner

Resolve exact project, TC IDs, layer and mocked/live boundary. Execute the existing harness after preflight and review, without editing tests, configuration, environment files or application code. Account for every requested case, run `verify:result` and inspect fresh machine evidence before triage. Write ignored execution evidence/history only. A pass requires a nonempty selected scope passing on first attempts without skips or active known-fail markers. Distinguish executed FAIL from ERROR caused by incomplete execution or unverifiable evidence.

Read [the skill](../skills/testing/bdd-runner/SKILL.md), [operating rules](../skills/testing/_shared/agent-operating-rules.md) and [repository guidance](../../AGENTS.md). Follow the user's scope and existing authorization. A testing request does not authorize external publication.
