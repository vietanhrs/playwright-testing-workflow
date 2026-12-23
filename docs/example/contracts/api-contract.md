# API contract notes and UI mapping

Status: illustrative. Contract: [OpenAPI 1.0.0](openapi.yaml).
Behavior: [request scenarios](../../../tests/e2e/features/example/requests/submit-request.test.feature).
No authentication is required by this local example.

| Operation / outcome | Request or setup | Expected technical result | Frontend outcome | Boundary |
|---|---|---|---|---|
| createRequest / accepted | Trimmed nonblank title, 1–80 characters | 201; id is UUID, title matches, status is submitted | Confirm trimmed title; clear prior error | Live local API |
| getRequest / found | Identifier returned by createRequest | 200; same record | Test verifies the saved result after browser submission | Live local API |
| createRequest / blank input | Visitor supplies blank/whitespace title | No request sent by the frontend | Required error and focused field | Browser validation |
| createRequest / unavailable | Explicit 503 response matching the contract | UNAVAILABLE error body | Retained title, no success, retry enabled | Contract-backed stub; retry uses live API |
| createRequest / other failure | Invalid response, network failure or other non-success | No trusted saved result | Same service-failure display | Additional adopting-project cases |

The frontend acceptance assertions originate in the supplied Gherkin outcomes. The status codes and payload fields
originate in the API contract. Evidence for the stubbed outage does not establish production
availability, backend recovery, or deployment correctness.
