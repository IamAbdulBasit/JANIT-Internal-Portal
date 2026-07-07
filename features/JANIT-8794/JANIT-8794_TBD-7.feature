# features/JANIT-8794/JANIT-8794_TBD-7.feature
# Label: Edge Case
# Priority: Medium
# Linked AC: AC4 — The fix applies consistently across all TinyMCE-based comment/long-text
# fields across multiple screens/modules (not limited to Work Order Documents).
#
# Automation Note: Field B (Documents tab Comments field) Save is gated behind a required
# file upload that was not explored in the MCP exploration report — see
# qa-artifacts/JANIT-8794-mcp-exploration.md, TC7 findings and Auth Notes. Field B coverage
# here is therefore editor-DOM-level only (confirms the <u> tag is applied in the live TinyMCE
# instance before save), not a full save-and-persist round trip. Field A (Notes tab) has full
# save-and-persist coverage.

Feature: JANIT-8794 — TinyMCE Underline Formatting Fix

  Scenario: Verify underline formatting fix applies consistently across multiple TinyMCE fields/modules
    Given the user is on the Notes tab for WO 4017514
    When the user adds a note with underlined text "TEST" on Field A
    Then the saved note content contains "<u>TEST</u>" for Field A
    When the user opens the Documents tab Add New panel for Field B
    And the user types underlined text "TEST" into the Field B rich text editor
    Then the Field B rich text editor shows "<u>TEST</u>" before save
