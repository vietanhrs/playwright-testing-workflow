# Step 06 — BDD test authoring

## Inputs

Approved BRD/SRS, screen specs, mockup map, and an issue reference or direct local spec paths.

## Outputs

Produce charter/spec issues, Gherkin scenarios, TypeScript steps and Page Objects, and `tc-map.md`.

## Procedure

1. Use [bdd-spec-analyst](../../../.claude/agents/bdd-spec-analyst.md) to normalize acceptance criteria. Resolve blocking issues before test design.
2. Use [bdd-feature-writer](../../../.claude/agents/bdd-feature-writer.md) to derive scenario coverage, IDs, oracles, and trace records.
3. Use [bdd-step-writer](../../../.claude/agents/bdd-step-writer.md) to bind steps to screen-contract selectors.
4. Run validation and `npm run gen:tc-map -- {project} {feature-slug}` from `tests/e2e/`. Missing or unresolved trace records must fail.
5. Use [bdd-reviewer](../../../.claude/agents/bdd-reviewer.md) to review coverage and assertions.
6. Use [bdd-runner](../../../.claude/agents/bdd-runner.md) when the application/environment is ready. Record unimplemented or not-run scope honestly.

This workflow produces executable specifications directly; no intermediate manual test-case table is required. Record deliverables in the epic manifest.

## Completion

Record source revisions, remaining questions, artifact paths, and actual approval status in the epic manifest. Follow [the workflow](README.md) for the next stage.
