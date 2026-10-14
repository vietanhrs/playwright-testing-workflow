# source: docs/example/epics/request-v1/51-radd/outputs/SRS.md
# charter: docs/example/spec-review/submit-request/charter.md
@e2e
Feature: Correct and submit a request
  # ac: AC-REQUEST-01, AC-REQUEST-02
  # oracle: docs/example/epics/request-v1/51-radd/outputs/SRS.md#uc-01 ("A nonblank title produces a confirmation containing the trimmed title.")
  # trace: req=srs:request-v1#UC-01 screen=docs/example/screens/RequestForm.md
  # trace: req=srs:request-v1#UC-02 screen=docs/example/screens/RequestForm.md
  @TC-JOURNEY-001 @fn
  Scenario: Recover from validation and submit
    Given the request form is open
    When I submit a request titled ""
    Then the title is required and no request is confirmed
    When I submit a request titled "Corrected request"
    Then the request confirmation includes "Corrected request"
