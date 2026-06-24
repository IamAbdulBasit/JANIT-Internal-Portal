# features/JANIT-6956_JANIT-8822.feature
# Label: Positive
# Priority: High
# Linked AC: AC4 — The get-menu-security-key API must continue to be called correctly during login and must return the full menu roles/rights payload without errors.

Feature: JANIT-6956 — get-menu-security-key Still Called Correctly on Login After Fix

  Scenario: Verify get-menu-security-key API is still called correctly on login after fix
    Given the user is on the Jan-IT Internal Portal login screen with network monitoring enabled
    When the user submits valid credentials to log in
    Then a request to get-menu-security-key is made during the login flow
    And the get-menu-security-key API returns a successful response with status 200
    And the response contains a valid menu roles and rights payload
