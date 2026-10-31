# source: docs/example/features/srs/requests.md
# charter: docs/example/quality/spec-review/charter.md#submit-request
@e2e
Feature: Correct and submit a request

  # ac: AC-REQUEST-01, AC-REQUEST-02, AC-REQUEST-03
  # oracle: docs/example/features/srs/requests.md#uc-01 ("Successful correction clears the previous error and invalid-field state, then confirms the saved request.")
  # trace: req=srs:requests#UC-01 screen=docs/example/features/design/screens/RequestForm.md
  # srs_ref: UC-01-E1, UC-01-A1, UC-01-MAIN-S2
  # business: A visitor corrects a missing title and completes submission.
  # business_expected: The error clears and the corrected title is saved and confirmed.
  # api_contract: docs/example/contracts/openapi.yaml operations=createRequest,getRequest
  @TC-JOURNEY-001 @fn @live-api @U1.alternative
  Scenario: Recover from validation and submit
    Given the request form is open
    When I submit a request titled ""
    Then the title is required and no request is confirmed
    And no request has been sent to the service
    When I submit a request titled "Corrected request"
    Then the request confirmation includes "Corrected request"
    And the service has saved the request titled "Corrected request"
