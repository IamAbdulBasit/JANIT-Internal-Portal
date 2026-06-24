# features/JANIT-8804/JANIT-8804_JANIT-8851.feature
# Label: Negative
# Priority: High
# Linked AC: AC2 — WO Information fields must not be visible or interactable while the loader
# is active — they are shown only after the API response is received.

Feature: JANIT-8804 — WO Information Fields Clearing on Load

  Scenario: Verify WO Information fields are not visible or interactable while loader is active
    Given the user navigates to the WO Information screen on WO 4017514
    When the loader is active
    Then the WO Information form fields are not visible
    And the Update button is not interactable
