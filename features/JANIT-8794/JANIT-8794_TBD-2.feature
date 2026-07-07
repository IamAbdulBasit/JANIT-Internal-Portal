# features/JANIT-8794/JANIT-8794_TBD-2.feature
# Label: Positive
# Priority: High
# Linked AC: AC2 — When the saved record is reloaded or viewed, underlined text displays with
# visible underline formatting, matching what was originally applied.

Feature: JANIT-8794 — TinyMCE Underline Formatting Fix

  Scenario: Verify underline formatting persists and displays correctly on reload/view
    Given the user is on the Notes tab for WO 4017514
    And the user adds a note with underlined text "TEST"
    When the user reloads the Notes tab
    Then the note grid contains a row with note text "TEST"
    And the persisted note content contains "<u>TEST</u>"
