# scope: submit-request
# charter: docs/example/quality/spec-review/charter.md#submit-request
@e2e
Feature: Correct and submit a request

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
