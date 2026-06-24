# features/JANIT-6956_JANIT-8824.feature
# Label: Edge Case
# Priority: High
# Linked AC: AC1 — The get-menu-security-key API call must not be made during the logout flow — it must be removed from the logout flow entirely.

Feature: JANIT-6956 — get-menu-security-key Not Called During Session-Expiry Auto-Logout

  Scenario: Verify get-menu-security-key is not called during session-expiry auto-logout
    Given the user has an active session on the Internal Portal that is approaching expiry
    And the user is idle allowing the session to expire naturally
    When the session expiry triggers an automatic logout
    Then no request to get-menu-security-key appears in the network tab during auto-logout
    And no IDX12709 error appears in the browser console during auto-logout
    And the user is redirected to the login screen after session expiry
