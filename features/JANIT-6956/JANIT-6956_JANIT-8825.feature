# features/JANIT-6956_JANIT-8825.feature
# Label: Edge Case
# Priority: Medium
# Linked AC: AC1 — The get-menu-security-key API call must not be made during the logout flow — it must be removed from the logout flow entirely.

Feature: JANIT-6956 — Rapid Double-Click on Logout Does Not Trigger get-menu-security-key

  Scenario: Verify rapid double-click on Logout does not trigger get-menu-security-key API call
    Given the user has an active authenticated session on the Internal Portal
    And the Network tab is open to monitor requests during double-click logout
    When the user double-clicks the Logout button rapidly
    Then no request to get-menu-security-key appears in the network tab after double-click logout
    And logout completes successfully after the double-click
