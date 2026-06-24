# features/JANIT-8804/JANIT-8804_JANIT-8858.feature
# Label: Edge Case
# Priority: Medium
# Linked AC: AC8 — Regression: navigating away from and back to the WO Information screen must
# trigger a fresh loader cycle and reload all field values correctly without clearing.
# Note: the page freezes (UI is non-interactive) while the loader is active — rapid navigation
# away mid-load is not possible. This scenario verifies that the freeze lifts once the API
# responds and all fields load correctly on a second visit after the first load completes.

Feature: JANIT-8804 — WO Information Fields Clearing on Load

  Scenario: Verify page unfreezes after loader completes and fields load correctly on a second visit
    Given the user navigates to the WO Information screen on WO 4017514 while the loader is active
    When the loader completes and the page becomes interactive
    Then all WO Information fields load correctly after the loader completes
    And no fields are blank or in an error state
