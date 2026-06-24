# features/JANIT-6956_JANIT-8821.feature
# Label: Positive
# Priority: High
# Linked AC: AC3 — The logout flow must complete successfully — the user's session must be terminated and the user must be redirected to the login screen.

Feature: JANIT-6956 — Logout Completes and Redirects to Login Screen

  Scenario: Verify logout completes successfully and user is redirected to login screen
    Given the user has an active authenticated Internal Portal session
    When the user clicks the Logout button to end the session
    Then the user session is terminated and the user is redirected to the login screen
    And the user cannot navigate back to an authenticated page without logging in again
