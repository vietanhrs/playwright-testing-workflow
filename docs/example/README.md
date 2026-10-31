# Worked example: request submission

This synthetic example demonstrates the entire document-to-test chain. Approval/readiness
labels are illustrative and do not represent a real stakeholder's sign-off.

1. [BRD](features/brd/requests.md), [UX](features/design/ux/submit-request.md), and [screen contract](features/design/screens/RequestForm.md).
2. [SRS](features/srs/requests.md) and [Storybook state mapping](features/design/storybook.md), reviewed as one design package.
3. [API contract](contracts/openapi.yaml) and [API-to-UI mapping](contracts/api-contract.md).
4. [Shared charter](quality/spec-review/charter.md#submit-request), [review ledger](quality/srs-review/srs-review.md), and [risk map](quality/spec-review/risk-map.md#submit-request).
5. [Gherkin feature](../../tests/e2e/features/example/requests/submit-request.test.feature) and [journey](../../tests/e2e/features/example/e2e/correct-request.test.feature).
6. [Steps](../../tests/e2e/src/steps/example/request.steps.ts), [Page Object](../../tests/e2e/src/pages/example/RequestPage.ts), [generated trace map](quality/spec-review/submit-request/tc-map.md), and [coverage](quality/coverage/coverage.md).
7. [Review checklist record](quality/spec-review/submit-request/review.md), then `npm test` and `npm run test:e2e`.

The [application](../../examples/web/index.html) calls the [local service](../../examples/web/server.mjs).
Requests are stored only in server memory. Successful browser scenarios verify actual saved
records. The unavailable-service scenario explicitly mocks one response and is labeled accordingly.
The separate [Storybook example](../../examples/storybook/README.md) supplies fixed design states.

Execution reports, screenshots and local run history are generated under `tests/e2e/reports/`
and ignored. Condition coverage records authored links; it does not establish execution success.
