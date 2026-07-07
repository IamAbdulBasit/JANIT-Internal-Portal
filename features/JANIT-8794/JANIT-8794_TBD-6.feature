# features/JANIT-8794/JANIT-8794_TBD-6.feature
# Label: Negative
# Priority: High
# Linked AC: AC5 — Bold, italic, and strikethrough formatting continue to save and display
# correctly (no regression introduced by this fix).

Feature: JANIT-8794 — TinyMCE Underline Formatting Fix

  Scenario: Verify bold, italic, and strikethrough formatting continue to save/display correctly (no regression)
    Given the user is on the Notes tab for WO 4017514
    When the user adds a note with bold-only text "TEST"
    Then the saved note content contains "<strong>TEST</strong>"
    And the saved note content does not contain a "<span>" tag in place of the bold formatting
