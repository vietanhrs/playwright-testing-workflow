# Risk map — example

<a id="submit-request"></a>
## Submit request

Source: [charter](charter.md#submit-request) and its linked Gherkin inputs.

| Risk | Consequence | Scenario evidence | Status / limit |
|---|---|---|---|
| False confirmation | UI confirms a record that was not saved | TC-REQUEST-001, TC-JOURNEY-001 | Browser and saved-record assertions |
| Blank input | Invalid record sent to service | TC-REQUEST-002a, TC-REQUEST-003 | Error, focus and no-request assertions |
| Boundary handling | Input beyond allowed length reaches service | TC-REQUEST-004 | Exact length and persistence assertions |
| Service outage | Input lost or success falsely shown | TC-REQUEST-005 | Contract stub; live outage not tested |
| Keyboard accessibility | Non-pointer interaction differs | No complete scenario supplied | Uncovered; propose scope to owner |

These are test-design risks, not additional expected results. Binding coverage and actual run
results must be checked separately; this table does not claim execution.
