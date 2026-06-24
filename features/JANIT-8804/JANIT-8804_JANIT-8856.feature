# features/JANIT-8804/JANIT-8804_JANIT-8856.feature
# Label: Edge Case
# Priority: Medium
# Linked AC: AC7 — If the get-work-order-information-by-order-num/{orderNum} API call fails or
# times out, the screen must display an appropriate error or loading state — it must not silently
# clear fields or allow Update to be clicked against an empty form.

Feature: JANIT-8804 — WO Information Fields Clearing on Load

  @JANIT-8856
  Scenario: Verify WO Information screen handles API timeout with appropriate error or loading state
    Given the user has opened WO 4017514 but has not yet loaded the WO Information tab
    And the API call fails or times out
    When the loader is waiting for the API response that does not arrive
    Then the screen displays an appropriate error message or sustained loading state
    And the WO Information fields remain hidden or empty
    And clicking the Update button surfaces a Network Error
