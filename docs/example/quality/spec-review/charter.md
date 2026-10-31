# Test charters — example

<a id="submit-request"></a>
## Feature Charter — submit a request

- Project: example
- Platform: web
- Module: REQUEST
- Status: ready-for-test (illustrative fixture only)
- Sources: [BRD](../../features/brd/requests.md), [SRS](../../features/srs/requests.md), [screen](../../features/design/screens/RequestForm.md), [Storybook](../../features/design/storybook.md), [API contract](../../contracts/openapi.yaml)

### 1. Mission and scope

Demonstrate source-grounded frontend integration against a disposable local service. Visitor
submits, corrects and retries a title. No accounts, durable database or external dependencies.

### 2. Acceptance criteria

| AC-ID | Given | When | Then | Source |
|---|---|---|---|---|
| AC-REQUEST-01 | Open form and available service | Submit valid title | Trimmed title is saved, confirmed and retrievable | UC-01-MAIN-S1, UC-01-MAIN-S2, BR-01 |
| AC-REQUEST-02 | Open form | Submit blank/whitespace title | Error, focus, no confirmation and no request | UC-01-E1, BR-02 |
| AC-REQUEST-03 | Prior invalid attempt | Correct title and submit | Prior error clears; saved title is confirmed | UC-01-A1 |
| AC-REQUEST-04 | Temporary service rejection | Submit and retry | Error preserves input; subsequent success confirms | UC-01-E2 |
| AC-REQUEST-05 | Open form | Submit boundary-length title | Exactly 80 characters accepted; extra characters prevented | UC-01-F-TITLE, BR-03 |

### 3. Rules, states and data

Titles are synthetic and inline in the features. States follow the [UX](../../features/design/ux/submit-request.md).
Use the screen's selectors. New browser context per case; service records use unique generated IDs.

### 4. Preview and API boundary

All five [Storybook states](../../features/design/storybook.md) are available. Normal acceptance
and retrieval use the live local API. The unavailable-service case is `@mocked @isolated` and
installs one contract-backed 503 before navigation, then retries against the live local API.
Blank-field cases use no service. [Risk map](risk-map.md#submit-request).

### 5. Decisions and readiness

No open blocking decision in the [shared review](../srs-review/srs-review.md).
Broader accessibility, full API endpoint testing, load, security and concurrency are excluded
from this sample; they require explicit adopting-project scope. All approval statuses remain
illustrative. Next: feature writing, steps, validation/coverage, independent BDD review, execution.
