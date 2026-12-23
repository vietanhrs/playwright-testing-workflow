# Format example only: replace behavior and data with the supplied project intent.
# Allocate a unique parent TC ID and matching row IDs before adoption.
# scope: title-entry
Feature: Keep the title entered by the visitor

  @TC-REQUEST-102 @ui
  Scenario Outline: Display the entered title <tcid>
    Given the request form is open
    When I enter the title "<title>"
    Then the title field contains "<title>"

    Examples:
      | tcid            | title           |
      | TC-REQUEST-102a | Example request |
      | TC-REQUEST-102b | Another request |
