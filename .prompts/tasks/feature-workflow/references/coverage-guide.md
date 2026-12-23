# Scenario binding coverage

Generate maps and coverage with the [harness commands](../../../../tests/e2e/README.md).
The input inventory is the supplied Gherkin, including Scenario Outline Examples. Every stable
TC/Examples identity must retain its source location and matching step expressions.

Treat missing or ambiguous bindings as gaps. Validate optional oracle/contract references when
present. Keep selected and excluded scope separate and record why a case was excluded.

Binding coverage, semantic review and execution results are separate facts. A map does not
prove that a step asserts the correct outcome, that the application ran, or that all business
requirements have scenarios. Review assertion quality and verify run evidence separately.

Use the [coverage template](../assets/coverage-map-template.md) for a manual review appendix
when the generated map needs fixture/Page Object or risk context.
