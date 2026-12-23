# 6. Preflight and scoped Playwright execution

Owner: [bdd-runner](../../../.claude/agents/bdd-runner.md).

Read the review, source scope and [environment binding](../../../docs/ARCHITECTURE.md).
Check current inputs against reviewed revisions. Confirm target readiness, browser installation,
non-secret configuration, session/role, test data and dependency boundaries before execution.

Use explicit project/TC scope and a fresh run directory. Use bounded structured command
execution where configured; do not reinterpret shell text as trusted argv. Record actual
commands, start/end, exit status and redacted diagnostics. Stop on failed prerequisites instead
of issuing success-shaped empty reports.

Run the selected application tests. Preserve assertion failures, skips, interruption and retry
attempts. A Storybook check, API-only call, or static validator cannot replace browser execution.
Apply [no-fake-pass](../../../.claude/skills/testing/_shared/no-fake-pass.md) and
[environment rules](../../../.claude/skills/testing/_shared/env-rules.md).
Handoff the raw result and artifacts to [stage 7](step-07-results-and-evidence.md).
