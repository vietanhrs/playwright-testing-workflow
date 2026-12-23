# Operating rules for testing agents

1. Resolve the current repository root, project and assigned scope at entry. Before a write, verify that the root still exists and identifies the same worktree. Stop if it changed; never fall back to writing in a parent or unrelated checkout.
2. Modify only the artifacts owned by the assigned role. Preserve unrelated local changes. A reviewer does not repair the reviewed tests; a runner does not edit tests, application code, configuration or environment files. Use scratch output for review generation where a command would otherwise modify tracked files.
3. Write reusable instructions, decisions, findings and reports in English. Preserve technical identifiers and exact localized interface values when a supplied scenario requires them.
4. A mechanical gate that cannot execute is `not_run` with its reason and exact command. A manual inspection cannot be reported as execution of a missing validator. Follow [the blocked-result format](stop-format.md).
5. A completed review is not a test pass or permission to publish. External issue creation, messages, deployment and application changes require the corresponding user authorization.
6. Separate writing, independent review and execution. When code or scenario intent changes after review, review the affected scope again before claiming it is verified. Reconcile existing user authorization; do not invent a new approval ceremony for already supplied scenarios.
7. Reuse decision/finding IDs and check the current shared report before allocating one. Preserve answered decisions and concurrent authors' work. Read only relevant sources and cite original paths/sections, not an intermediate context summary.
8. Keep source files, generated bindings, human judgments and execution evidence distinct. Scope, freshness and evidence checks apply even when the test process exits successfully.

Shared contracts: [source authority](oracle-source.md), [no fake pass](no-fake-pass.md), [no fake finding](no-fake-finding.md), [project conventions](project-conventions.md).
