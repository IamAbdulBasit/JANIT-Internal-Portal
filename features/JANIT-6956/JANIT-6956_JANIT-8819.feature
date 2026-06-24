# features/JANIT-6956_JANIT-8819.feature
# Label: Positive
# Priority: High
# Linked AC: AC1 — When a logged-in user clicks Logout on the Internal Portal, the get-menu-security-key API call must not be made — it must be removed from the logout flow entirely.

Feature: JANIT-6956 — Redundant get-menu-security-key Call Removed from Logout

  Scenario: Verify get-menu-security-key API is NOT called during logout
    Given the user has an active authenticated session on the Internal Portal with network monitoring enabled
    When the user clicks the Logout button
    Then no API call to get-menu-security-key is made during the logout flow
