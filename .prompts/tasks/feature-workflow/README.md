# Feature workflow

Use `{project}`, `{epic}`, `{module}`, and `{feature-slug}` consistently. Existing approved
BRD/SRS can enter directly at Step 04. Artifacts are documents; BDD names identify AI roles.

| Step | Activity | Output |
|---|---|---|
| [00](step-00-create-epic.md) | Create epic workspace | Manifest and input folders |
| [01](step-01-business-research.md) | Optional business research | Customer, market, sizing evidence |
| [02](step-02-business-solution.md) | Optional solution analysis | Business solution |
| [03](step-03-business-process.md) | Optional process analysis | Business process |
| [50](step-50-strategy-analysis.md) | Strategy analysis | Problem, feasibility, constraints, questions |
| [51](step-51-radd.md) | Requirements analysis | BRD + SRS |
| [04](step-04-ux-design.md) | UX specification | Journeys and states |
| [05](step-05-screen-ui-design.md) | Screen/component specification | Behavior and selector contracts |
| [05a](step-05a-html-mockup.md) | HTML or Storybook mockup | Reviewed visual states |
| [06](step-06-e2e-test-cases.md) | BDD authoring chain | Charter, scenarios, steps, map |
| [07](step-07-api-design.md) | Optional API design | API contracts |
| [08](step-08-technical-design.md) | Optional technical design | TDD |
| [09](step-09-implementation-plan.md) | Implementation handoff | Scoped plan and verification commands |

Steps 01-03 retain an alternative business-analysis path. Normalize its approved outcomes
into BRD/SRS with Step 51 when using the main flow. Choose a path in the epic manifest;
do not silently switch sources or overwrite approved decisions.

Steps 04, 05, and 05a are sequential. Review screen specs and mockups together at Gate 1.
Step 06 may run alongside 07/08 when applicable; no backend design is required for a static site.
After authoring, validate, review, execute, and report. The runnable commands are in
[the harness guide](../../../tests/e2e/README.md).

[Template and reference catalog](CATALOG.md) lists every bundled resource.
[Global gates](../../../docs/SDLC_OVERVIEW.md) define approval responsibilities.
