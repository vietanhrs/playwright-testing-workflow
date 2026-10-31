# Risk map — example

<a id="submit-request"></a>
## Submit request

Source: [charter](charter.md#submit-request), [SRS](../../features/srs/requests.md).

| Risk | Consequence | Severity | Source | Covered by | State |
|---|---|---|---|---|---|
| R-REQUEST-01 | UI confirms a request that was not saved | Major | UC-01-MAIN-S2 | TC-REQUEST-001, TC-JOURNEY-001 | covered |
| R-REQUEST-02 | Blank input creates an unintended record | Major | UC-01-E1 | TC-REQUEST-002a, TC-REQUEST-003 | covered |
| R-REQUEST-03 | Service failure loses input or falsely confirms | Major | UC-01-E2 | TC-REQUEST-005 | covered by contract stub |
| R-REQUEST-04 | Keyboard behavior differs from pointer behavior | Minor | NFR-02 | EC-REQUEST-01 | manual-exploratory |

## Exploratory charters

| ID | Mission | Data / role | Source | Status | Result |
|---|---|---|---|---|---|
| EC-REQUEST-01 | Explore correction and submission with keyboard only | Visitor, synthetic title | NFR-02 | manual-exploratory | Not executed; no automated pass claimed |

Severity is illustrative and should be calibrated to the adopting project's consequences.
