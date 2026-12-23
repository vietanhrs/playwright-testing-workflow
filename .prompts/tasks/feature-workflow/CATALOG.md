# Workflow resource catalog

Start with [the seven-stage workflow](README.md). Templates produce project artifacts;
[agents](../../../.claude/agents/README.md) and [skills](../../../.claude/skills/README.md) describe
who does the work and how. Runtime commands are in the [harness guide](../../../tests/e2e/README.md).

## Templates

- [Gherkin scenario template](assets/scenario-template.feature)
- [Gherkin Scenario Outline template](assets/scenario-outline-template.feature)

- [api contract template](assets/api-contract-template.md)
- [bug report template](assets/bug-report-template.md)
- [charter template](assets/charter-template.md)
- [coverage map template](assets/coverage-map-template.md)
- [gate report template](assets/gate-report-template.md)
- [project conventions template](assets/project-conventions-template.md)
- [review report template](assets/review-report-template.md)
- [risk map template](assets/risk-map-template.md)
- [scenario review template](assets/scenario-review-template.md)
- [selector contract template](assets/selector-contract-template.md)

- [Structured verification commands](assets/verification-commands.example.json)

## References

- [Write the first Gherkin inputs](../../../docs/GHERKIN-AUTHORING.md)
- [Canonical Gherkin format and rules](../../../.claude/skills/testing/_shared/gherkin-style.md)

- [api contract guide](references/api-contract-guide.md)
- [coverage guide](references/coverage-guide.md)
- [path rule](references/path-rule.md)
- [slug rule](references/slug-rule.md)

The [epic manifest](../epic-template/index.md) tracks scenario/testing artifacts. BRD/SRS and
design-authoring templates were retired when the workflow boundary moved to Gherkin input.
