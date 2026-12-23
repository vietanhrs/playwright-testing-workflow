# Worked example: request submission

The first inputs are the [request scenarios](../../tests/e2e/features/example/requests/submit-request.test.feature)
and the [correction journey](../../tests/e2e/features/example/e2e/correct-request.test.feature).
They specify valid submission, blank/whitespace validation, a title boundary, and recovery.

The existing local application/API in `examples/web/` is the test target. Supporting inputs:
[API definition](contracts/openapi.yaml), [API binding](contracts/api-contract.md), and
[selectors](contracts/selectors.md). No BRD/SRS or design preview is required.

The [charter](quality/spec-review/charter.md), [risk map](quality/spec-review/risk-map.md),
[decision ledger](quality/spec-review/scenario-review.md), and [review checklist](quality/spec-review/submit-request/review.md)
show the handoffs. The [map](quality/spec-review/submit-request/tc-map.md) and
[binding coverage](quality/coverage/coverage.md) are generated from the scenarios and steps.

Run `npm test` for five application cases and `npm run test:e2e` for the correction journey.
The outage is explicitly stubbed; normal submission/retrieval and the retry use the live local
service. Generated execution evidence stays under `tests/e2e/reports/` and is not committed.
Illustrative review documents are not evidence of an independent production approval.
