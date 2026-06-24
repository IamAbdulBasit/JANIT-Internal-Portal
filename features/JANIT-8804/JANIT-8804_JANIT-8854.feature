# features/JANIT-8804/JANIT-8804_JANIT-8854.feature
# Label: Negative
# Priority: High
# Linked AC: AC6 — When the user clicks Update on the WO Information screen after the loader
# has completed and fields are displaying correctly, no [Field Name] is required validation
# errors must appear for required fields that are populated.

Feature: JANIT-8804 — WO Information Fields Clearing on Load

  Scenario: Verify clicking Update does not trigger validation errors when required fields are populated
    Given the user is on the WO Information screen for WO 4017514 with the loader complete
    And all guaranteed fields are visible with their correct values
    When the user clicks Update without changing any field
    Then no required field validation errors are displayed
    And the update completes successfully
