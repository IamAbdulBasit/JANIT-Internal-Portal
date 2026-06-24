# features/JANIT-8804/JANIT-8804_JANIT-8855.feature
# Label: Edge Case
# Priority: Medium
# Linked AC: AC5 — If a WO Information field has no value returned by the API, it must display
# as blank — this blank state must remain stable and must not flash data then clear.

Feature: JANIT-8804 — WO Information Fields Clearing on Load

  Scenario: Verify legitimately empty WO Information fields remain stable and do not flash-then-clear
    Given the user navigates to the WO Information screen on a WO with some fields legitimately empty
    When the loader completes and fields become visible
    Then fields with no DB value display as blank
    And those blank fields do not flash a value before going blank
    And those blank fields remain blank without further state changes
