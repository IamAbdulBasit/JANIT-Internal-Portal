# features/JANIT-8794/JANIT-8794_TBD-1.feature
# Label: Positive
# Priority: High
# Linked AC: AC1 — When a user applies underline formatting to text in the TinyMCE rich text
# editor and saves the record, the system stores the content using the correct <u> HTML tag —
# the frontend audit/sanitization step must no longer strip this tag.

Feature: JANIT-8794 — TinyMCE Underline Formatting Fix

  Scenario: Verify underline formatting saves with <u> tag and displays correctly
    Given the user is on the Notes tab for WO 4017514
    When the user adds a note with underlined text "TEST"
    Then the saved note content contains "<u>TEST</u>"
    And the saved note content does not contain a "<span>" tag in place of the underline
