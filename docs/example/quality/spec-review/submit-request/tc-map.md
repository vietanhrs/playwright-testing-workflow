# Scenario-to-test map

Generated from Gherkin and step expressions; do not hand-edit. Binding does not prove assertion meaning or execution success. Page Object calls and assertion strength require independent review.

| TC ID | Scenario source | Step | Implementation | Binding |
|---|---|---|---|---|
| TC-JOURNEY-001 | tests/e2e/features/example/e2e/correct-request.test.feature:8 | Given the request form is open | src/steps/example/request.steps.ts:3 | BOUND |
| TC-JOURNEY-001 | tests/e2e/features/example/e2e/correct-request.test.feature:8 | When I submit a request titled "" | src/steps/example/request.steps.ts:5 | BOUND |
| TC-JOURNEY-001 | tests/e2e/features/example/e2e/correct-request.test.feature:8 | Then the title is required and no request is confirmed | src/steps/example/request.steps.ts:15 | BOUND |
| TC-JOURNEY-001 | tests/e2e/features/example/e2e/correct-request.test.feature:8 | And no request has been sent to the service | src/steps/example/request.steps.ts:16 | BOUND |
| TC-JOURNEY-001 | tests/e2e/features/example/e2e/correct-request.test.feature:8 | When I submit a request titled "Corrected request" | src/steps/example/request.steps.ts:5 | BOUND |
| TC-JOURNEY-001 | tests/e2e/features/example/e2e/correct-request.test.feature:8 | Then the request confirmation includes "Corrected request" | src/steps/example/request.steps.ts:9 | BOUND |
| TC-JOURNEY-001 | tests/e2e/features/example/e2e/correct-request.test.feature:8 | And the service has saved the request titled "Corrected request" | src/steps/example/request.steps.ts:10 | BOUND |
| TC-REQUEST-001 | tests/e2e/features/example/requests/submit-request.test.feature:7 | Given the request form is open | src/steps/example/request.steps.ts:3 | BOUND |
| TC-REQUEST-001 | tests/e2e/features/example/requests/submit-request.test.feature:7 | When I submit a request titled "  Example request  " | src/steps/example/request.steps.ts:5 | BOUND |
| TC-REQUEST-001 | tests/e2e/features/example/requests/submit-request.test.feature:7 | Then the request confirmation includes "Example request" | src/steps/example/request.steps.ts:9 | BOUND |
| TC-REQUEST-001 | tests/e2e/features/example/requests/submit-request.test.feature:7 | And the service has saved the request titled "Example request" | src/steps/example/request.steps.ts:10 | BOUND |
| TC-REQUEST-002a | tests/e2e/features/example/requests/submit-request.test.feature:14 | Given the request form is open | src/steps/example/request.steps.ts:3 | BOUND |
| TC-REQUEST-002a | tests/e2e/features/example/requests/submit-request.test.feature:14 | When I submit a request titled "" | src/steps/example/request.steps.ts:5 | BOUND |
| TC-REQUEST-002a | tests/e2e/features/example/requests/submit-request.test.feature:14 | Then the title is required and no request is confirmed | src/steps/example/request.steps.ts:15 | BOUND |
| TC-REQUEST-002a | tests/e2e/features/example/requests/submit-request.test.feature:14 | And no request has been sent to the service | src/steps/example/request.steps.ts:16 | BOUND |
| TC-REQUEST-003 | tests/e2e/features/example/requests/submit-request.test.feature:25 | Given the request form is open | src/steps/example/request.steps.ts:3 | BOUND |
| TC-REQUEST-003 | tests/e2e/features/example/requests/submit-request.test.feature:25 | When I submit a request titled "   " | src/steps/example/request.steps.ts:5 | BOUND |
| TC-REQUEST-003 | tests/e2e/features/example/requests/submit-request.test.feature:25 | Then the title is required and no request is confirmed | src/steps/example/request.steps.ts:15 | BOUND |
| TC-REQUEST-003 | tests/e2e/features/example/requests/submit-request.test.feature:25 | And no request has been sent to the service | src/steps/example/request.steps.ts:16 | BOUND |
| TC-REQUEST-004 | tests/e2e/features/example/requests/submit-request.test.feature:33 | Given the request form is open | src/steps/example/request.steps.ts:3 | BOUND |
| TC-REQUEST-004 | tests/e2e/features/example/requests/submit-request.test.feature:33 | When I enter a title of 81 repeated "A" characters | src/steps/example/request.steps.ts:6 | BOUND |
| TC-REQUEST-004 | tests/e2e/features/example/requests/submit-request.test.feature:33 | Then the title contains exactly 80 characters | src/steps/example/request.steps.ts:8 | BOUND |
| TC-REQUEST-004 | tests/e2e/features/example/requests/submit-request.test.feature:33 | When I submit the entered title | src/steps/example/request.steps.ts:7 | BOUND |
| TC-REQUEST-004 | tests/e2e/features/example/requests/submit-request.test.feature:33 | Then the saved request uses a title of 80 repeated "A" characters | src/steps/example/request.steps.ts:11 | BOUND |
| TC-REQUEST-005 | tests/e2e/features/example/requests/submit-request.test.feature:42 | Given the next submission receives a contract-defined service-unavailable response | src/steps/example/request.steps.ts:4 | BOUND |
| TC-REQUEST-005 | tests/e2e/features/example/requests/submit-request.test.feature:42 | And the request form is open | src/steps/example/request.steps.ts:3 | BOUND |
| TC-REQUEST-005 | tests/e2e/features/example/requests/submit-request.test.feature:42 | When I submit a request titled "Retry request" | src/steps/example/request.steps.ts:5 | BOUND |
| TC-REQUEST-005 | tests/e2e/features/example/requests/submit-request.test.feature:42 | Then the submission can be retried with the title "Retry request" | src/steps/example/request.steps.ts:17 | BOUND |
| TC-REQUEST-005 | tests/e2e/features/example/requests/submit-request.test.feature:42 | When I submit the entered title | src/steps/example/request.steps.ts:7 | BOUND |
| TC-REQUEST-005 | tests/e2e/features/example/requests/submit-request.test.feature:42 | Then the request confirmation includes "Retry request" | src/steps/example/request.steps.ts:9 | BOUND |
| TC-REQUEST-005 | tests/e2e/features/example/requests/submit-request.test.feature:42 | And the service has saved the request titled "Retry request" | src/steps/example/request.steps.ts:10 | BOUND |
