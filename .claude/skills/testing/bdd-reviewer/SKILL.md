---
name: bdd-reviewer
description: Independently verify scenario inventory, expected-result integrity and Playwright test implementation.
---

# bdd-reviewer

Review the supplied scenario baseline and its test implementation without editing them. Verify actual assertion meaning, not just generated map entries.

- Follow [the review checklist](review-checklist.md).
- Check [scenario coverage](../coverage/index.md) and [oracle authority](../_shared/oracle-source.md).
- Write a scope/revision-specific review report; return corrections to the responsible author.

Follow [operating rules](../_shared/agent-operating-rules.md), [project conventions](../_shared/project-conventions.md), [input authority](../_shared/doc-sources.md), [Gherkin style](../_shared/gherkin-style.md), [no fake pass](../_shared/no-fake-pass.md) and [no fake finding](../_shared/no-fake-finding.md). Commands run from `tests/e2e/` unless stated otherwise.
