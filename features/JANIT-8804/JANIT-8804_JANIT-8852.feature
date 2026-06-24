# features/JANIT-8804/JANIT-8804_JANIT-8852.feature
# Label: Positive
# Priority: High
# Linked AC: AC3 — After the loader completes, all fields populated in the API response must
# display their correct values. At minimum, the following ten fields must always be populated:
# Date, Category, Order Type, OT Description, Work Order Status, Priority, Client DNE,
# Bill Type, Input By, Input Date.

Feature: JANIT-8804 — WO Information Fields Clearing on Load

  Scenario: Verify all 10 guaranteed fields display correct values after loader completes
    Given the user is on the WO Information screen for WO 4017514 with the loader complete
    When the loader has completed and fields are visible
    Then the Date field is not blank
    And the Category field is not blank
    And the Order Type field is not blank
    And the OT Description field is not blank
    And the Work Order Status field is not blank
    And the Priority field is not blank
    And the Client DNE field is not blank
    And the Bill Type field is not blank
    And the Input By field is not blank
    And the Input Date field is not blank
