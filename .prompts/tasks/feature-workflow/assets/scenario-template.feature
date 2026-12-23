# Format example only: replace behavior and data with the supplied project intent.
# Allocate a unique TC ID before copying into an active project.
# scope: request-validation
Feature: Require a title before submitting a request

  @TC-REQUEST-101 @ui
  Scenario: Reject a blank title
    Given the request form is open
    When I submit a request titled ""
    Then the title is required and no request is confirmed
    And no request has been sent to the service
