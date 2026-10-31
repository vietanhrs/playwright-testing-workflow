# Step 06 — Frontend integration test workflow

## Inputs

Jointly approved SRS, screen specifications and Storybook preview/state map; source revisions;
project scope; and local evidence paths or an authorized issue reference. The
[API contract](step-07-api-design.md) runs alongside early test authoring and is required before
API-dependent steps/fixtures are implemented, or explicitly N/A for a feature with no API.
Document/scenario work and API-independent preview checks can proceed from approved sources
while a contract decision is pending. Contract-dependent mocks, assertions and runs wait.

## Stages and outputs

| Stage in the workflow diagram | Owner | Output and completion condition |
|---|---|---|
| **7a. Test charter and risk map** | [bdd-spec-analyst](../../../.claude/agents/bdd-spec-analyst.md) | Feature sections in product `quality/spec-review/charter.md` and `risk-map.md`; QD/TS items in `quality/srs-review/srs-review.md`. No feature-scoped blocking question remains open. |
| **8. Gherkin scenarios** | [bdd-feature-writer](../../../.claude/agents/bdd-feature-writer.md) | `tests/e2e/features/{project}/**/*.test.feature`: AC/TC IDs, expected-result oracles, trace/SRS references and risk coverage. |
| **9. TypeScript steps and Page Objects** | [bdd-step-writer](../../../.claude/agents/bdd-step-writer.md) | `tests/e2e/src/steps/{project}/` and `src/pages/{project}/`; fixtures registered through the shared test fixtures. API responses and selectors follow approved contracts. |
| **10. Validation, traceability and coverage** | Local validators | `quality/spec-review/{feature-slug}/tc-map.md`, SRS coverage report and validation output. Broken sources, unresolved IDs and omitted scope remain failures. |
| **11. BDD review** | [bdd-reviewer](../../../.claude/agents/bdd-reviewer.md) | Reviewed scenarios/assertions, source coverage, data boundaries and severity-ranked findings. Review the test code and test specification. |
| **12. Playwright execution** | [bdd-runner](../../../.claude/agents/bdd-runner.md) | Preflight, explicit test target and API boundary, selected TC IDs, real browser execution and captured evidence. |
| **13. Evidence and gate report** | Reporter and runner | Machine result plus a [gate report](assets/gate-report-template.md); failures use the [bug report](assets/bug-report-template.md). |

Document output paths are relative to `docs/{project}/`. Charter and risk map are one file per
project, with stable feature anchors. `tc-map.md` is per-feature. Use the canonical
[charter template](../../../.claude/skills/ba-doc-standard/templates/charter-template.md),
[risk template](../../../.claude/skills/ba-doc-standard/templates/risk-map-template.md) and
[review template](../../../.claude/skills/ba-doc-standard/templates/srs-review-template.md).

## Validation and review

Run the commands documented in [the harness guide](../../../tests/e2e/README.md) for scenario
IDs, source/trace references, steps, generated tests and coverage. Generate the requirement-to-test
map after scenario changes. Use [the coverage guide](references/coverage-guide.md) to distinguish
source coverage, test implementation and actual execution; none substitutes for the others.

The BDD reviewer checks positive, negative, boundary, permission and recovery coverage against
approved requirements and the risk map. Assertion correctness is judged against cited source
text, never a successful browser run. Resolve findings with the owning author, revalidate changed
scope, and rerun the review before execution. [The review report](assets/review-report-template.md)
records the evidence and verdict.

## Execution and evidence

Preflight confirms the requested target, fixtures and configuration. Run the selected scenarios
once through the harness and preserve failing assertions. Empty selections, unexpected skips,
flaky results, missing requested tests and stale/incomplete evidence cannot earn a pass.

Label a Storybook run as a frontend integration test of the preview and its declared boundary.
A mocked API run proves frontend behavior against controlled responses; it does not certify a
live backend. An application run names the application revision/environment. Record unavailable
or not-run scope explicitly and route defects to the responsible owner. This workflow produces
reports; publishing issues, changing the application or approving a release requires its own
user-authorized task.
