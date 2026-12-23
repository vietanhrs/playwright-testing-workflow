# Request form selector binding

The sample's existing accessible UI and test IDs bind the supplied request scenarios to the browser.

| Element | Stable binding | Relevant behavior |
|---|---|---|
| Title | label `Title`; `data-testid=request-title` | Input, focus, value and 80-character limit |
| Submit | button `Submit request`; `data-testid=request-submit` | Submission and pending-state disabled behavior |
| Validation/service error | role `alert`; `data-testid=request-error` | Error text and visibility |
| Confirmation | role `status`; `data-testid=request-status` | Submitted title and no false success |

See the [Page Object](../../../tests/e2e/src/pages/example/RequestPage.ts). Selector presence does
not establish expected behavior; assertions follow the supplied scenario outcomes.
