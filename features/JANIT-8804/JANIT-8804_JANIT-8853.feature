# features/JANIT-8804/JANIT-8804_JANIT-8853.feature
# Label: Positive
# Priority: High
# Linked AC: AC4 — Field values displayed after the loader completes must persist without
# clearing or resetting due to any subsequent state change, re-render, or component lifecycle event.

Feature: JANIT-8804 — WO Information Fields Clearing on Load

  Scenario: Verify WO Information field values persist after loader completes without clearing
    Given the user is on the WO Information screen for WO 4017514 with the loader complete
    And all guaranteed fields are visible with their correct values
    When the screen remains open for 5 seconds to allow post-load lifecycle events to fire
    Then all field values remain displayed correctly
    And no fields are cleared or reset to blank
