# features/JANIT-6956_JANIT-8826.feature
# Label: Edge Case
# Priority: Medium
# Linked AC: AC2 — After clicking Logout, no IDX12709: CanReadToken() returned false. JWT is not well formed error must appear in the browser console or network tab.

Feature: JANIT-6956 — No Stale or Expired Token Used in Logout API Calls

  Scenario: Verify no other logout API calls use a stale or expired token
    Given the user has a valid active Internal Portal session with network monitoring enabled
    When the user clicks Logout to initiate the logout flow
    Then all API calls made during the logout sequence return successful responses
    And no API call in the logout sequence receives a JWT-related error
