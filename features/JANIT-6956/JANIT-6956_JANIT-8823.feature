# features/JANIT-6956_JANIT-8823.feature
# Label: Positive
# Priority: High
# Linked AC: AC4 — The get-menu-security-key API must continue to be called correctly during login and must return the full menu roles/rights payload (page names, security key codes, routes) without errors.

Feature: JANIT-6956 — Login Returns Full Menu Roles and Rights Payload After Fix

  Scenario: Verify login returns full menu roles and rights payload after fix
    Given the user is on the Internal Portal login screen with known menu access rights
    When the user logs in with valid credentials for a user with defined roles
    Then the application navigation menu renders correctly after login
    And only the menu items the user has access rights to are displayed
    And the correct routes are accessible based on the user's security key codes
