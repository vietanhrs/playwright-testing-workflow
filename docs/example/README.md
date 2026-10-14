# Worked example: request submission

This synthetic example demonstrates the complete artifact chain. All documents are illustrative;
their status is not an approval for a real application. No account or persistence is involved.

1. [BRD](epics/request-v1/51-radd/outputs/BRD.md) and [SRS](epics/request-v1/51-radd/outputs/SRS.md)
2. [UX and state flow](features/ux/submit-request.md)
3. [Screen contract](screens/RequestForm.md) and [design rules](components/design.md)
4. [Mockup index](mockup/README.md) and [HTML mockup](mockup/screens/RequestForm.html)
5. [Charter](spec-review/submit-request/charter.md) and [spec issues](spec-review/submit-request/spec-issues.md)
6. [Gherkin feature](../../tests/e2e/features/example/requests/submit-request.test.feature)
7. [Steps](../../tests/e2e/src/steps/example/request.steps.ts) and [Page Object](../../tests/e2e/src/pages/example/RequestPage.ts)
8. [Generated map](spec-review/submit-request/tc-map.md)
9. [Example review](spec-review/submit-request/review.md) and [review checklist](../../.claude/skills/testing/bdd-reviewer/review-checklist.md), then `npm test`

The separate application implementation is [examples/web/index.html](../../examples/web/index.html).
Gate reports and browser evidence are generated under `tests/e2e/reports/` and ignored by Git.
