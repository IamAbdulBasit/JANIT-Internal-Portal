# features/JANIT-8804/JANIT-8804_JANIT-8850.feature
# Label: Positive
# Priority: High
# Linked AC: AC1 — When a user navigates to the WO Information screen on any valid work order,
# a loader must display until the get-work-order-information-by-order-num/{orderNum} API returns
# its response.

Feature: JANIT-8804 — WO Information Fields Clearing on Load

  Scenario: Verify loader displays on WO Information screen until API returns data
    Given the user is on a Work Order detail page for WO 4017514
    When the user navigates to the WO Information screen
    Then a loader is displayed immediately
    And the loader remains visible until the API returns its response
    And the loader dismisses once the API response is received
