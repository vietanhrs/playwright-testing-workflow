# source: docs/example/epics/request-v1/51-radd/outputs/SRS.md
# charter: docs/example/spec-review/submit-request/charter.md
Feature: Submit a request

  # ac: AC-REQUEST-01
  # oracle: docs/example/epics/request-v1/51-radd/outputs/SRS.md#uc-01 ("A nonblank title produces a confirmation containing the trimmed title.")
  # trace: req=srs:request-v1#UC-01 screen=docs/example/screens/RequestForm.md
  @TC-REQUEST-001 @fn
  Scenario: Submit a valid request
    Given the request form is open
    When I submit a request titled "  Example request  "
    Then the request confirmation includes "Example request"

  # ac: AC-REQUEST-02
  # oracle: docs/example/epics/request-v1/51-radd/outputs/SRS.md#uc-02 ("A blank or whitespace-only title shows Title is required., focuses the invalid title field, and leaves the confirmation empty.")
  # trace: req=srs:request-v1#UC-02 screen=docs/example/screens/RequestForm.md
  @TC-REQUEST-002 @ui
  Scenario Outline: Reject missing title <tcid>
    Given the request form is open
    When I submit a request titled "<title>"
    Then the title is required and no request is confirmed

    Examples:
      | tcid             | title |
      | TC-REQUEST-002a  |       |

  # ac: AC-REQUEST-02
  # oracle: docs/example/epics/request-v1/51-radd/outputs/SRS.md#uc-02 ("A blank or whitespace-only title shows Title is required., focuses the invalid title field, and leaves the confirmation empty.")
  # trace: req=srs:request-v1#UC-02 screen=docs/example/screens/RequestForm.md
  @TC-REQUEST-003 @ui
  Scenario: Reject a whitespace-only title
    Given the request form is open
    When I submit a request titled "   "
    Then the title is required and no request is confirmed
