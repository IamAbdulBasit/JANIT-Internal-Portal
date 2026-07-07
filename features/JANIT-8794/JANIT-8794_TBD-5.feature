# features/JANIT-8794/JANIT-8794_TBD-5.feature
# Label: Edge Case
# Priority: Medium
# Linked AC: AC3 — Underline formatting works correctly in combination with other formatting
# (bold, italic, strikethrough) applied to the same text — combined/nested formatting is
# explicitly covered.

Feature: JANIT-8794 — TinyMCE Underline Formatting Fix

  Scenario: Verify combined underline + strikethrough formatting saves and displays correctly
    Given the user is on the Notes tab for WO 4017514
    When the user adds a note with underlined and strikethrough text "TEST"
    Then the saved note content contains both underline and strikethrough tags for "TEST"
