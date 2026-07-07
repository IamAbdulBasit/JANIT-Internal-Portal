# features/JANIT-8794/JANIT-8794_TBD-3.feature
# Label: Negative
# Priority: High
# Linked AC: AC1 — When a user applies underline formatting to text in the TinyMCE rich text
# editor and saves the record, the system stores the content using the correct <u> HTML tag —
# the frontend audit/sanitization step must no longer strip this tag.
# This is the direct bug regression check for the original defect.

Feature: JANIT-8794 — TinyMCE Underline Formatting Fix

  Scenario: Verify underline formatting is stripped and stored as <span> instead of <u> (bug regression check)
    Given the user is on the Notes tab for WO 4017514
    When the user adds a note with underlined text "TEST"
    Then the saved note content does not contain a "<span>" tag in place of the underline
    And the saved note content contains "<u>TEST</u>"
