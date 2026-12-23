# Scenario charters — example

<a id="submit-request"></a>
## Submit a request

Status: illustrative fixture; not a production approval.

Inputs: [request scenarios](../../../../tests/e2e/features/example/requests/submit-request.test.feature)
and [correction journey](../../../../tests/e2e/features/example/e2e/correct-request.test.feature).
Supporting contracts: [API](../../contracts/openapi.yaml), [selectors](../../contracts/selectors.md).

The visitor submits, corrects and retries a synthetic title. Scope includes TC-REQUEST-001,
TC-REQUEST-002a, TC-REQUEST-003, TC-REQUEST-004, TC-REQUEST-005 and TC-JOURNEY-001.
The Scenario Outline parent TC-REQUEST-002 groups the concrete TC-REQUEST-002a case.

Expected outcomes are the features' Then steps and Examples. Normal acceptance and retrieval
use the local API. The service-unavailable case installs one contract-backed 503 before navigation,
then retries against the live service. Blank inputs cause no service request. Each case has a
fresh browser context; server records use unique IDs and no external persistence.

The sample excludes multiuser authorization, concurrency, load, comprehensive accessibility,
and full API endpoint testing. Those require explicit scenarios and suitable contracts.
Use the [risk map](risk-map.md), [decision ledger](scenario-review.md), and
[review record](submit-request/review.md). Scope generation, semantic review and execution are
separate checks; no production approval is implied by this fixture.
