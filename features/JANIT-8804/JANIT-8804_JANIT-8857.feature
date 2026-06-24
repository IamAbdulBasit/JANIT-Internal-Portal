# features/JANIT-8804/JANIT-8804_JANIT-8857.feature
# Label: Positive
# Priority: High
# Linked AC: AC8 — Regression: navigating away from and back to the WO Information screen must
# trigger a fresh loader cycle and reload all field values correctly without clearing.

Feature: JANIT-8804 — WO Information Fields Clearing on Load

  Scenario: Verify navigating away and back to WO Information screen triggers a fresh loader cycle and correct data reload
    Given the user has previously loaded the WO Information screen on WO 4017514 with all fields correct
    When the user navigates away from the WO Information screen to another WO tab
    And then navigates back to the WO Information screen
    Then the loader displays again
    And all 10 guaranteed WO Information fields reload with their correct values after the loader completes
    And no fields are blank or cleared on the second load
