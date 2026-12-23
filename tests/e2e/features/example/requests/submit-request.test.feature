# scope: submit-request
# charter: docs/example/quality/spec-review/charter.md#submit-request
Feature: Submit a request

  # api_contract: docs/example/contracts/openapi.yaml operations=createRequest,getRequest
  @TC-REQUEST-001 @fn @live-api @U1.main
  Scenario: Submit a valid request
    Given the request form is open
    When I submit a request titled "  Example request  "
    Then the request confirmation includes "Example request"
    And the service has saved the request titled "Example request"

  @TC-REQUEST-002 @ui @U2.required
  Scenario Outline: Reject missing title <tcid>
    Given the request form is open
    When I submit a request titled "<title>"
    Then the title is required and no request is confirmed
    And no request has been sent to the service

    Examples:
      | tcid            | title |
      | TC-REQUEST-002a |       |

  @TC-REQUEST-003 @ui @U2.required
  Scenario: Reject a whitespace-only title
    Given the request form is open
    When I submit a request titled "   "
    Then the title is required and no request is confirmed
    And no request has been sent to the service

  # api_contract: docs/example/contracts/openapi.yaml operations=createRequest,getRequest
  @TC-REQUEST-004 @fn @live-api @U2.boundary
  Scenario: Accept the maximum title length
    Given the request form is open
    When I enter a title of 81 repeated "A" characters
    Then the title contains exactly 80 characters
    When I submit the entered title
    Then the saved request uses a title of 80 repeated "A" characters

  # api_contract: docs/example/contracts/openapi.yaml operation=createRequest response=503
  @TC-REQUEST-005 @fn @mocked @isolated @U7.recovery
  Scenario: Recover from a contract-defined service failure
    Given the next submission receives a contract-defined service-unavailable response
    And the request form is open
    When I submit a request titled "Retry request"
    Then the submission can be retried with the title "Retry request"
    When I submit the entered title
    Then the request confirmation includes "Retry request"
    And the service has saved the request titled "Retry request"
