# Validate requirements

Run the portable document validator from repository root:

```bash
node .claude/skills/ba-doc-standard/scripts/validate-ba.mjs --project example
```

Replace the example project with the requested project. The validator checks documented structure,
IDs and references; it cannot establish whether a business statement is true or approved.
Run the repository's link/trace checks as described in the [harness](../../../../tests/e2e/README.md).

Before handoff also review source grounding, exact boundaries, business terminology, links between
objectives and use cases, screen selectors, Storybook state coverage, decision status and affected
tests. An authoring pass is incomplete if an edited requirement has unresolved mechanical errors.
Record validator output and remaining decisions; do not label a draft “approved” to satisfy a check.
