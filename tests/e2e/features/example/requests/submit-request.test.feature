# source: docs/example/features/srs/requests.md
# charter: docs/example/quality/spec-review/charter.md#submit-request
Feature: Submit a request

  # ac: AC-REQUEST-01
  # oracle: docs/example/features/srs/requests.md#uc-01 ("A successful submission shows Request submitted: followed by the trimmed title and makes the saved request retrievable.")
  # trace: req=srs:requests#UC-01 screen=docs/example/features/design/screens/RequestForm.md
  # srs_ref: UC-01-MAIN-S1, UC-01-MAIN-S2, BR-01
  # business: A visitor submits a title with surrounding spaces.
  # business_expected: The trimmed title is saved by the service and confirmed to the visitor.
  # api_contract: docs/example/contracts/openapi.yaml operations=createRequest,getRequest
  @TC-REQUEST-001 @fn @live-api @U1.main
  Scenario: Submit a valid request
    Given the request form is open
    When I submit a request titled "  Example request  "
    Then the request confirmation includes "Example request"
    And the service has saved the request titled "Example request"

  # ac: AC-REQUEST-02
  # oracle: docs/example/features/srs/requests.md#uc-01 ("A blank title shows Title is required., focuses the invalid title field, leaves confirmation empty, and sends no request.")
  # trace: req=srs:requests#UC-01 screen=docs/example/features/design/screens/RequestForm.md
  # srs_ref: UC-01-E1, BR-02
  # business: A visitor submits an empty title.
  # business_expected: The form explains the missing title without creating a request.
  @TC-REQUEST-002 @ui @U2.required
  Scenario Outline: Reject missing title <tcid>
    Given the request form is open
    When I submit a request titled "<title>"
    Then the title is required and no request is confirmed
    And no request has been sent to the service

    Examples:
      | tcid            | title |
      | TC-REQUEST-002a |       |

  # ac: AC-REQUEST-02
  # oracle: docs/example/features/srs/requests.md#uc-01 ("A blank title shows Title is required., focuses the invalid title field, leaves confirmation empty, and sends no request.")
  # trace: req=srs:requests#UC-01 screen=docs/example/features/design/screens/RequestForm.md
  # srs_ref: UC-01-E1, BR-02
  # business: A visitor submits a title containing only spaces.
  # business_expected: Whitespace is rejected and no request is created.
  @TC-REQUEST-003 @ui @U2.required
  Scenario: Reject a whitespace-only title
    Given the request form is open
    When I submit a request titled "   "
    Then the title is required and no request is confirmed
    And no request has been sent to the service

  # ac: AC-REQUEST-05
  # oracle: docs/example/features/srs/requests.md#uc-01 ("The title field accepts at most 80 characters; a title of exactly 80 characters can be submitted.")
  # trace: req=srs:requests#UC-01 screen=docs/example/features/design/screens/RequestForm.md
  # srs_ref: UC-01-F-TITLE, BR-03
  # business: A visitor enters a title beyond the field limit and submits the retained text.
  # business_expected: The field retains 80 characters and the service accepts that boundary-length title.
  # api_contract: docs/example/contracts/openapi.yaml operations=createRequest,getRequest
  @TC-REQUEST-004 @fn @live-api @U2.boundary
  Scenario: Accept the maximum title length
    Given the request form is open
    When I enter a title of 81 repeated "A" characters
    Then the title contains exactly 80 characters
    When I submit the entered title
    Then the saved request uses a title of 80 repeated "A" characters

  # ac: AC-REQUEST-04
  # oracle: docs/example/features/srs/requests.md#uc-01 ("Service failure shows Unable to submit. Try again., retains the entered title, leaves confirmation empty, and permits retry.")
  # trace: req=srs:requests#UC-01 screen=docs/example/features/design/screens/RequestForm.md
  # srs_ref: UC-01-E2
  # business: A visitor encounters one temporary service rejection and retries.
  # business_expected: The failed attempt retains the title; retry can save and confirm the request.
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
