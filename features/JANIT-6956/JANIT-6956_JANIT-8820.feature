# features/JANIT-6956_JANIT-8820.feature
# Label: Positive
# Priority: High
# Linked AC: AC2 — After clicking Logout, no IDX12709: CanReadToken() returned false. JWT is not well formed error must appear in the browser console or network tab.

Feature: JANIT-6956 — No IDX12709 JWT Error on Logout

  Scenario: Verify no IDX12709 JWT error appears in console or network tab on logout
    Given the user has an active session on the Internal Portal with console error monitoring active
    When the user initiates logout from the Internal Portal
    Then no IDX12709 JWT error appears in the browser console during logout
    And no failed get-menu-security-key response appears in the network tab during logout
