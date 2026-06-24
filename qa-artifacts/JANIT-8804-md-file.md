# Sprint 75 - Bugs + Stakeholder — Ticket: JANIT-8804
**Approved By:** Abdul Basit
**Approval Date:** June 16, 2026
**Ticket Type:** Bug
**Module:** Work Orders
**Platform:** Internal Portal
**Sprint:** Sprint 75 - Bugs + Stakeholder

---

## Phase 1 — Validated Requirements

### Refined Acceptance Criteria

1. When a user navigates to the WO Information screen on any valid work order, a loader must display until the `get-work-order-information-by-order-num/{orderNum}` API returns its response.
2. WO Information fields must not be visible or interactable while the loader is active — they are shown only after the API response is received.
3. After the loader completes, all fields populated in the API response must display their correct values. At minimum, the following ten fields must always be populated: Date, Category, Order Type, OT Description, Work Order Status, Priority, Client DNE, Bill Type, Input By, Input Date.
4. Field values displayed after the loader completes must persist without clearing or resetting due to any subsequent state change, re-render, or component lifecycle event.
5. If a WO Information field has no value returned by the API, it must display as blank — this blank state must remain stable and must not flash data then clear.
6. When the user clicks Update on the WO Information screen after the loader has completed and fields are displaying correctly, no `[Field Name] is required` validation errors must appear for required fields that are populated.
7. If the `get-work-order-information-by-order-num/{orderNum}` API call fails or times out, the screen must display an appropriate error or loading state — it must not silently clear fields or allow Update to be clicked against an empty form.
8. Regression: navigating away from and back to the WO Information screen must trigger a fresh loader cycle and reload all field values correctly without clearing.
9. Fix to be validated in Demo/QA Testing environment only.

---

### Gaps Found

| Category | Gaps Found |
|---|---|
| Field validations (required vs optional, min/max, character limits) | Confirmed: Date, Category, Order Type, OT Description, Work Order Status, Priority, Client DNE, Bill Type, Input By, Input Date are always populated in a valid WO. The required/optional status of the remaining 13 fields is not fully specified — a known Phase 2 risk, managed by writing edge case TCs for fields that may be legitimately empty. |
| Empty and null value behaviour | For the 10 guaranteed fields, blank after loader = bug. For remaining fields (e.g. TPT Status, Confirmation, Caller), legitimate blank is possible — distinguishable by stable blank state vs flash-then-clear. |
| Error messages (exact wording) | Confirmed: `[Field Name] is required` (e.g. `Category is required`) — triggered on required fields only, not all fields. |
| Integration behaviour | Confirmed: single API endpoint — `GET /get-work-order-information-by-order-num/{orderNum}`. Fix ensures loader spins until this API returns. Example: `https://demo-api.idsbeta.com/get-work-order-information-by-order-num/4017514`. |
| Duplicate data handling | None identified. |
| Permission rules and role-based access | None identified — bug fix only. |
| Data retention and audit trail | None identified. |
| File upload / download rules | None identified. |
| Search, sorting, filtering | None identified. |
| Mobile responsiveness | Not applicable — Internal Portal only. |

---

### Edge Cases

| # | Category | Edge Case | Priority |
|---|---|---|---|
| 1 | Network failures | API call to `get-work-order-information-by-order-num/{orderNum}` is slow or times out — screen must show loading/error state and not allow Update to be clicked against empty fields. | High |
| 2 | Boundary values | A WO where some fields have values and some are legitimately empty — after loader completes, legitimately empty fields must remain empty while populated fields must not be cleared. | High |
| 3 | Duplicate actions | User navigates to WO Information screen, then navigates away and back before the loader completes — second load must trigger a fresh loader cycle and correct data display. | Medium |
| 4 | Concurrent users | Two users open the same WO Information screen simultaneously — one user's state must not affect the other's field display. | Medium |
| 5 | Session expiration | User's session expires while the WO Information loader is active — must not cause fields to clear or display incorrect data on redirect/re-auth. | Medium |
| 6 | Large data volumes | WO with a large number of associated records — additional API load time must not increase probability of post-load clearing. | Low |

---

### Clarification Questions & Answers

| Question | Answer |
|---|---|
| Q1 — Complete list of WO Information fields? | Section A: Date, Category, Order Type, OT Description, Work Order Status, Priority, Work Order Manager, Client PO, Confirmation, Caller, Client DNE, Invoice Status, Bill Type, Quality Status, Input By, Input Date, TPT Status, TPT Last Updated, TPT Scheduled Date, Work Details. Section B: Service Description, Scope of Work, Additional Information. Guaranteed fields (always populated in a valid WO): Date, Category, Order Type, OT Description, Work Order Status, Priority, Client DNE, Bill Type, Input By, Input Date. |
| Q2 — Root cause and consistent reproduction steps? | Dev confirmed root cause: race condition in WorkOrderInformation.tsx between initial data fetch and subsequent state reset. Fix: loader added to spin until API returns data from DB. Fields not shown until loader finishes. |
| Q3 — API endpoint for field population? | Single endpoint: `GET /get-work-order-information-by-order-num/{orderNum}`. Example: `https://demo-api.idsbeta.com/get-work-order-information-by-order-num/4017514`. |
| Q4 — Exact validation error message format? | `[Field Name] is required` (e.g. `Category is required`). Triggered on required fields only, not all fields. |
| Q5 — Loader/skeleton introduced by fix? | Yes — loader spins until API returns data. Fields are not shown/interactable until loader finishes. |
| Q6 — Expected behaviour for fields with no DB value? | Fields with no DB value display as blank. Blank state must be stable (not flash-then-clear). |
| Q7 — Environment scope for validation? | Demo/QA Testing only. |

---

### Non-Functional Requirements

| Area | Finding |
|---|---|
| Performance | Loader introduced by fix may add perceived load time. QA should verify loader dismisses in acceptable time and does not cause noticeable performance degradation on normal network conditions. |
| Security | Not applicable — no security changes. |
| Accessibility | Loading spinner/skeleton introduced by fix should carry appropriate ARIA attributes for screen reader compatibility. Flag for dev to confirm. |
| Audit Logging | Not applicable. |
| Monitoring | Not applicable. |
| Scalability | Not applicable. |

---

### UI Automation Readiness Notes

| Item | Detail |
|---|---|
| data-testid attributes required | `wo-information-form` (container), loader/spinner element (to await dismissal before asserting field values), individual field testids for all 23 WO Information fields (to be confirmed with dev), `update-btn`, validation error elements per field (pattern: `[field-name]-error` — to be confirmed with dev) |
| Test data needed | A work order in Demo/QA Testing environment with all 10 always-populated fields confirmed (Date, Category, Order Type, OT Description, Work Order Status, Priority, Client DNE, Bill Type, Input By, Input Date). Work order number required to construct API call URL. |
| Environment dependencies | Demo/QA Testing only. API `get-work-order-information-by-order-num/{orderNum}` must be reachable. Loader must be present in the deployed fix. |
| Mobile flag | Not applicable — Internal Portal only. |

---

### Final QA Verdict

**Score:** 7/10
**Status:** ⚠️ Ready with Minor Clarifications
**Justification:** With QA answers incorporated, the ticket now has a confirmed root cause (race condition in WorkOrderInformation.tsx), a clear fix approach (loader gating field display until API responds), the full field list (23 fields), confirmed validation error message format (required fields only), the exact API endpoint, and environment scope. The remaining gap — optional vs required status of the 13 non-guaranteed fields — is a known Phase 2 risk, managed by writing edge case test cases for fields that may be legitimately empty. The ticket is testable enough for Phase 2 to proceed.


---

## Phase 2 — Manual Test Cases

**Generated:** June 16, 2026
**Ticket:** JANIT-8804
**Sprint:** Sprint 75 - Bugs + Stakeholder
**Total Cases:** 9
**Assignee:** Abdul Basit

### Jira Test Case IDs

| Test Case Title | Jira ID |
|---|---|
| Verify loader displays on WO Information screen until API returns data | JANIT-8850 |
| Verify WO Information fields are not visible or interactable while loader is active | JANIT-8851 |
| Verify all 10 guaranteed fields display correct values after loader completes | JANIT-8852 |
| Verify WO Information field values persist after loader completes without clearing | JANIT-8853 |
| Verify clicking Update does not trigger validation errors when required fields are populated | JANIT-8854 |
| Verify legitimately empty WO Information fields remain stable and do not flash-then-clear | JANIT-8855 |
| Verify WO Information screen handles API timeout with appropriate error or loading state | JANIT-8856 |
| Verify navigating away and back to WO Information screen triggers a fresh loader cycle and correct data reload | JANIT-8857 |
| Verify rapid navigation away and back before loader completes triggers a fresh correct load | JANIT-8858 |

---

### Test Cases

---
Test Case Jira ID: JANIT-8850
Test Case Title
Verify loader displays on WO Information screen until API returns data

Type: Positive
Priority: High
Labels: LLM_Generated, Frontend, Backend
Linked AC from .md file: AC1 — When a user navigates to the WO Information screen on any valid work order, a loader must display until the get-work-order-information-by-order-num/{orderNum} API returns its response.
Assignee: Abdul Basit

Business Intent
Ensure the loader mechanism introduced by the fix is in place and functioning — users must see a loading state while data is being fetched, preventing any interaction with unpopulated fields.

Preconditions
- User is logged into the Internal Portal
- A valid work order exists in Demo/QA Testing environment
- The fix (loader) is deployed to Demo/QA Testing

Scenario
Given the user is on a Work Order detail page
When the user navigates to the WO Information screen
Then a loader is displayed immediately
And the loader remains visible until the get-work-order-information-by-order-num/{orderNum} API returns its response
And the loader dismisses once the API response is received

Test Data
- Work Order: any valid WO in Demo/QA Testing (e.g. WO# 4017514)

Validation Points
- Loader/spinner element is visible immediately upon navigating to WO Information
- Loader remains active during API call (observable in network tab)
- Loader dismisses after API responds and fields become visible
- No fields are visible or interactable while loader is active

Automation Notes
- data-testid needed: loading-spinner (confirm name with dev), wo-information-form
- State setup: Valid work order must exist in Demo/QA Testing environment
- Complexity: Medium
---

---
Test Case Jira ID: JANIT-8851
Test Case Title
Verify WO Information fields are not visible or interactable while loader is active

Type: Negative
Priority: High
Labels: LLM_Generated, Frontend, Backend
Linked AC from .md file: AC2 — WO Information fields must not be visible or interactable while the loader is active — they are shown only after the API response is received.
Assignee: Abdul Basit

Business Intent
Ensure users cannot interact with empty or partially loaded fields before the API response is received, preventing premature Update actions that would falsely trigger required-field validation errors.

Preconditions
- User is logged into the Internal Portal
- A valid work order exists in Demo/QA Testing environment
- The fix (loader) is deployed to Demo/QA Testing

Scenario
Given the user navigates to the WO Information screen on a valid work order
When the loader is active (API call in progress)
Then the WO Information form fields are not visible
And the Update button is not interactable

Test Data
- Work Order: any valid WO in Demo/QA Testing (e.g. WO# 4017514)

Validation Points
- WO Information fields are not rendered or are hidden while loader is active
- Update button is disabled or not rendered while loader is active
- No field values are visible during loading state

Automation Notes
- data-testid needed: loading-spinner, wo-information-form, update-btn
- State setup: May require network throttling to extend loader visibility for assertion — confirm approach with dev
- Complexity: Complex
---

---
Test Case Jira ID: JANIT-8852
Test Case Title
Verify all 10 guaranteed fields display correct values after loader completes

Type: Positive
Priority: High
Labels: LLM_Generated, Frontend, Backend, Database
Linked AC from .md file: AC3 — After the loader completes, all fields populated in the API response must display their correct values. At minimum, the following ten fields must always be populated: Date, Category, Order Type, OT Description, Work Order Status, Priority, Client DNE, Bill Type, Input By, Input Date.
Assignee: Abdul Basit

Business Intent
Confirm the core fix works — the 10 fields that must always have values in a valid work order are displaying correctly after the loader completes, with no clearing or blank state where data is expected.

Preconditions
- User is logged into the Internal Portal
- A valid work order exists in Demo/QA Testing with known values for Date, Category, Order Type, OT Description, Work Order Status, Priority, Client DNE, Bill Type, Input By, and Input Date
- The fix (loader) is deployed to Demo/QA Testing

Scenario
Given the user navigates to the WO Information screen on a valid work order
When the loader completes and fields become visible
Then the Date field displays the correct saved value
And the Category field displays the correct saved value
And the Order Type field displays the correct saved value
And the OT Description field displays the correct saved value
And the Work Order Status field displays the correct saved value
And the Priority field displays the correct saved value
And the Client DNE field displays the correct saved value
And the Bill Type field displays the correct saved value
And the Input By field displays the correct saved value
And the Input Date field displays the correct saved value

Test Data
- Work Order: WO# 4017514 (or any WO with all 10 guaranteed fields confirmed populated in Demo/QA Testing DB)
- Expected values for each field to be confirmed from API response: https://demo-api.idsbeta.com/get-work-order-information-by-order-num/4017514

Validation Points
- Date field is not blank after loader completes
- Category field is not blank after loader completes
- Order Type field is not blank after loader completes
- OT Description field is not blank after loader completes
- Work Order Status field is not blank after loader completes
- Priority field is not blank after loader completes
- Client DNE field is not blank after loader completes
- Bill Type field is not blank after loader completes
- Input By field is not blank after loader completes
- Input Date field is not blank after loader completes
- All 10 field values match the values returned by the API

Automation Notes
- data-testid needed: field testids for date, category, order-type, ot-description, work-order-status, priority, client-dne, bill-type, input-by, input-date (confirm all with dev), loading-spinner
- State setup: WO with all 10 guaranteed fields populated must exist; expected values retrievable via API before test assertion
- Complexity: Medium
---

---
Test Case Jira ID: JANIT-8853
Test Case Title
Verify WO Information field values persist after loader completes without clearing

Type: Positive
Priority: High
Labels: LLM_Generated, Frontend, Backend, Database
Linked AC from .md file: AC4 — Field values displayed after the loader completes must persist without clearing or resetting due to any subsequent state change, re-render, or component lifecycle event.
Assignee: Abdul Basit

Business Intent
Verify the root cause of the bug is resolved — field values loaded from the API must not be cleared by any post-load state change, re-render, or component lifecycle event in WorkOrderInformation.tsx.

Preconditions
- User is logged into the Internal Portal
- A valid work order exists in Demo/QA Testing with all 10 guaranteed fields populated (Date, Category, Order Type, OT Description, Work Order Status, Priority, Client DNE, Bill Type, Input By, Input Date)
- The fix (loader) is deployed to Demo/QA Testing

Scenario
Given the user navigates to the WO Information screen on a valid work order
And the loader completes and all fields are visible with their correct values
When the screen remains open for a sufficient period to allow any post-load lifecycle events to fire
Then all field values remain displayed correctly
And no fields are cleared or reset to blank

Test Data
- Work Order: WO# 4017514 (or any WO with guaranteed fields populated in Demo/QA Testing DB)

Validation Points
- All fields that displayed values immediately after loader completion still display the same values after a short wait (e.g. 3–5 seconds)
- No field transitions from populated to blank after initial display
- No loading spinner re-appears after initial dismissal

Automation Notes
- data-testid needed: field testids for all 10 guaranteed fields (date, category, order-type, ot-description, work-order-status, priority, client-dne, bill-type, input-by, input-date — confirm all with dev), loading-spinner
- State setup: WO with confirmed populated fields must exist; test must wait after initial load to check for post-load clearing
- Complexity: Complex
---

---
Test Case Jira ID: JANIT-8854
Test Case Title
Verify clicking Update does not trigger validation errors when required fields are populated

Type: Negative
Priority: High
Labels: LLM_Generated, Frontend, Backend
Linked AC from .md file: AC6 — When the user clicks Update on the WO Information screen after the loader has completed and fields are displaying correctly, no [Field Name] is required validation errors must appear for required fields that are populated.
Assignee: Abdul Basit

Business Intent
Confirm the Update action validates actual populated field values — not a transient cleared state — so users are not incorrectly blocked from saving work order information.

Preconditions
- User is logged into the Internal Portal
- A valid work order exists in Demo/QA Testing with all 10 guaranteed fields populated (Date, Category, Order Type, OT Description, Work Order Status, Priority, Client DNE, Bill Type, Input By, Input Date)
- WO Information screen has fully loaded (loader dismissed, all fields visible)

Scenario
Given the user is on the WO Information screen
And the loader has completed and all required fields are displaying their correct values
When the user clicks Update without changing any field
Then no [Field Name] is required validation errors are displayed
And the update completes successfully

Test Data
- Work Order: WO# 4017514 (or any WO with guaranteed required fields populated)

Validation Points
- No validation error messages of format [Field Name] is required appear after clicking Update
- Success confirmation is displayed (confirm testid with dev)
- Field values remain unchanged after update completes

Automation Notes
- data-testid needed: update-btn, validation error elements per required field (pattern: [field-name]-error — confirm with dev), success confirmation element
- State setup: WO with all required fields populated; loader must have completed before Update is clicked
- Complexity: Medium
---

---
Test Case Jira ID: JANIT-8855
Test Case Title
Verify legitimately empty WO Information fields remain stable and do not flash-then-clear

Type: Edge Case
Priority: Medium
Labels: LLM_Generated, Frontend, Backend, Database
Linked AC from .md file: AC5 — If a WO Information field has no value returned by the API, it must display as blank — this blank state must remain stable and must not flash data then clear.
Assignee: Abdul Basit

Business Intent
Distinguish a legitimately empty field from the bug-caused clearing — fields with no DB value must remain consistently blank throughout the load cycle, not briefly show a value before clearing.

Preconditions
- User is logged into the Internal Portal
- A valid work order exists in Demo/QA Testing where at least one non-guaranteed field (e.g. TPT Status, Confirmation, Caller) has no value saved in the database

Scenario
Given the user navigates to the WO Information screen on a work order with some fields legitimately empty
When the loader completes and fields become visible
Then fields with no DB value display as blank
And those blank fields do not flash a value before going blank
And those blank fields remain blank without further state changes

Test Data
- Work Order: a WO in Demo/QA Testing where at least one of TPT Status, Confirmation, or Caller has no value in DB

Validation Points
- Fields with no DB value are blank immediately after loader completes
- No flash of content followed by clearing is observable on blank fields
- Blank state is stable — no subsequent re-render changes blank to populated or vice versa

Automation Notes
- data-testid needed: individual field testids for TPT Status, Confirmation, Caller (or any confirmed non-guaranteed empty field — confirm with dev)
- State setup: WO record must exist with confirmed empty field(s) in Demo/QA Testing DB
- Complexity: Complex
---

---
Test Case Jira ID: JANIT-8856
Test Case Title
Verify WO Information screen handles API timeout with appropriate error or loading state

Type: Edge Case
Priority: Medium
Labels: LLM_Generated, Frontend, Backend
Linked AC from .md file: AC7 — If the get-work-order-information-by-order-num/{orderNum} API call fails or times out, the screen must display an appropriate error or loading state — it must not silently clear fields or allow Update to be clicked against an empty form.
Assignee: Abdul Basit

Business Intent
Ensure the fix degrades gracefully — if the API is unavailable or times out, users see a meaningful state rather than a silently empty form that could be incorrectly submitted.

Preconditions
- User is logged into the Internal Portal
- A valid work order exists in Demo/QA Testing
- Ability to simulate API failure or timeout (e.g. via network throttling or API mocking)

Scenario
Given the user navigates to the WO Information screen on a valid work order
And the get-work-order-information-by-order-num/{orderNum} API call fails or times out
When the loader is waiting for the API response that does not arrive
Then the screen displays an appropriate error message or sustained loading state
And WO Information fields remain hidden or empty
And the Update button is not interactable

Test Data
- Work Order: any valid WO in Demo/QA Testing
- API failure simulation: network throttle to offline or mock API error response

Validation Points
- Error message or persistent loading state is shown when API fails/times out
- Fields are not displayed with empty values that could be submitted
- Update button is disabled or not present in the error/loading state

Automation Notes
- data-testid needed: loading-spinner, error-state element (confirm testid with dev), update-btn
- State setup: Requires network interception or API mocking to simulate failure — confirm approach with dev
- Complexity: Complex
---

---
Test Case Jira ID: JANIT-8857
Test Case Title
Verify navigating away and back to WO Information screen triggers a fresh loader cycle and correct data reload

Type: Positive
Priority: High
Labels: LLM_Generated, Frontend, Backend, Database
Linked AC from .md file: AC8 — Regression: navigating away from and back to the WO Information screen must trigger a fresh loader cycle and reload all field values correctly without clearing.
Assignee: Abdul Basit

Business Intent
Confirm regression is clean — returning to the WO Information screen after navigating away behaves identically to a first visit, with the loader firing and all field values loading correctly.

Preconditions
- User is logged into the Internal Portal
- A valid work order exists in Demo/QA Testing with all guaranteed fields populated
- The fix (loader) is deployed to Demo/QA Testing

Scenario
Given the user has previously loaded the WO Information screen on a valid work order
And all fields loaded correctly
When the user navigates away from the WO Information screen (e.g. to another WO tab)
And then navigates back to the WO Information screen
Then the loader displays again
And all WO Information fields reload with their correct values after the loader completes
And no fields are blank or cleared on the second load

Test Data
- Work Order: WO# 4017514 (or any WO with guaranteed fields populated in Demo/QA Testing)

Validation Points
- Loader displays on second visit to WO Information screen
- All guaranteed fields (Date, Category, Order Type, OT Description, Work Order Status, Priority, Client DNE, Bill Type, Input By, Input Date) display correct values after loader completes on second visit
- No clearing behaviour observed on second load

Automation Notes
- data-testid needed: loading-spinner, field testids for 10 guaranteed fields, wo-information-form
- State setup: WO with all guaranteed fields populated; navigation to another section must be possible within the same WO
- Complexity: Medium
---

---
Test Case Jira ID: JANIT-8858
Test Case Title
Verify rapid navigation away and back before loader completes triggers a fresh correct load

Type: Edge Case
Priority: Medium
Labels: LLM_Generated, Frontend, Backend
Linked AC from .md file: AC8 — Regression: navigating away from and back to the WO Information screen must trigger a fresh loader cycle and reload all field values correctly without clearing.
Assignee: Abdul Basit

Business Intent
Ensure that interrupting the load cycle by navigating away before the loader completes does not leave the component in a broken state — the second load must complete cleanly.

Preconditions
- User is logged into the Internal Portal
- A valid work order exists in Demo/QA Testing
- The fix (loader) is deployed to Demo/QA Testing

Scenario
Given the user navigates to the WO Information screen on a valid work order
And the loader is still active (API call has not yet returned)
When the user navigates away from the WO Information screen before the loader completes
And then immediately navigates back to the WO Information screen
Then a fresh loader cycle starts
And all WO Information fields load correctly after the loader completes
And no fields are blank or in an error state

Test Data
- Work Order: any valid WO in Demo/QA Testing

Validation Points
- No stale or error state from the interrupted load is displayed on second visit
- Loader fires fresh on second visit
- All guaranteed fields display correct values after second load completes

Automation Notes
- data-testid needed: loading-spinner, field testids for 10 guaranteed fields, wo-information-form
- State setup: May require network throttling to slow the API response enough to navigate away before it completes
- Complexity: Complex
---

---

## Phase 3 — Playwright-BDD Automation

**Generated:** June 16, 2026
**Ticket:** JANIT-8804
**Sprint:** Sprint 75 - Bugs + Stakeholder
**Total Automated:** 9 test cases

### Files Generated

**Feature files:**
- features/JANIT-8804/JANIT-8804_JANIT-8850.feature
- features/JANIT-8804/JANIT-8804_JANIT-8851.feature
- features/JANIT-8804/JANIT-8804_JANIT-8852.feature
- features/JANIT-8804/JANIT-8804_JANIT-8853.feature
- features/JANIT-8804/JANIT-8804_JANIT-8854.feature
- features/JANIT-8804/JANIT-8804_JANIT-8855.feature
- features/JANIT-8804/JANIT-8804_JANIT-8856.feature
- features/JANIT-8804/JANIT-8804_JANIT-8857.feature
- features/JANIT-8804/JANIT-8804_JANIT-8858.feature

**Step definitions:**
- step-definitions/JANIT-8804/JANIT-8804_JANIT-8850.steps.ts
- step-definitions/JANIT-8804/JANIT-8804_JANIT-8851.steps.ts
- step-definitions/JANIT-8804/JANIT-8804_JANIT-8852.steps.ts
- step-definitions/JANIT-8804/JANIT-8804_JANIT-8853.steps.ts
- step-definitions/JANIT-8804/JANIT-8804_JANIT-8854.steps.ts
- step-definitions/JANIT-8804/JANIT-8804_JANIT-8855.steps.ts
- step-definitions/JANIT-8804/JANIT-8804_JANIT-8856.steps.ts
- step-definitions/JANIT-8804/JANIT-8804_JANIT-8857.steps.ts
- step-definitions/JANIT-8804/JANIT-8804_JANIT-8858.steps.ts

**Framework files (already in place — not recreated):**
- fixtures/test.fixture.ts
- playwright.config.ts
- package.json

### Coverage

| Jira Test Case ID | Test Case Title | Label | Automated |
|---|---|---|---|
| JANIT-8850 | Verify loader displays on WO Information screen until API returns data | Positive | ✅ |
| JANIT-8851 | Verify WO Information fields are not visible or interactable while loader is active | Negative | ✅ |
| JANIT-8852 | Verify all 10 guaranteed fields display correct values after loader completes | Positive | ✅ |
| JANIT-8853 | Verify WO Information field values persist after loader completes without clearing | Positive | ✅ |
| JANIT-8854 | Verify clicking Update does not trigger validation errors when required fields are populated | Negative | ✅ |
| JANIT-8855 | Verify legitimately empty WO Information fields remain stable and do not flash-then-clear | Edge Case | ✅ |
| JANIT-8856 | Verify WO Information screen handles API timeout with appropriate error or loading state | Edge Case | ✅ |
| JANIT-8857 | Verify navigating away and back to WO Information screen triggers a fresh loader cycle and correct data reload | Positive | ✅ |
| JANIT-8858 | Verify rapid navigation away and back before loader completes triggers a fresh correct load | Edge Case | ✅ |

### TODOs for QA

**data-testids to confirm with dev (used across multiple files):**
- `loading-spinner` — loader/spinner element (all 9 files)
- `wo-information-tab` — WO Information navigation tab (JANIT-8850, 8851, 8852, 8853, 8854, 8855, 8857, 8858)
- `wo-information-form` — form container (JANIT-8850, 8851, 8852, 8853, 8855, 8857, 8858)
- `update-btn` — Update button (JANIT-8851, 8854, 8856)
- `wo-details-tab` — sibling tab to navigate away to (JANIT-8857, 8858)
- `error-state` — API failure error element (JANIT-8856, 8858)
- `success-message` — update success confirmation (JANIT-8854)

**Field data-testids to confirm with dev (JANIT-8852, 8853, 8854, 8857, 8858):**
- `date-field`, `category-field`, `order-type-field`, `ot-description-field`, `work-order-status-field`, `priority-field`, `client-dne-field`, `bill-type-field`, `input-by-field`, `input-date-field`

**Field error data-testids to confirm with dev (JANIT-8854):**
- `date-field-error`, `category-field-error`, `order-type-field-error`, `ot-description-field-error`, `work-order-status-field-error`, `priority-field-error`, `client-dne-field-error`, `bill-type-field-error`, `input-by-field-error`, `input-date-field-error`

**Non-guaranteed empty field data-testids to confirm with dev (JANIT-8855):**
- `tpt-status-field`, `confirmation-field`, `caller-field`

**Test data to confirm:**
- JANIT-8855: Replace `TODO_WO_WITH_EMPTY_FIELDS` with an actual WO number that has confirmed empty non-guaranteed fields in Demo/QA Testing DB

**Approach to confirm with dev:**
- JANIT-8851: Network throttling needed to extend loader visibility for assertion
- JANIT-8856: Network interception via `page.route()` is implemented — confirm API URL pattern matches deployed environment
- JANIT-8858: Network throttling needed to navigate away before loader completes

### Run Commands

```bash
# Run all test cases for this ticket
npx bddgen && npx playwright test --grep "JANIT-8804"

# Run a specific test case
npx bddgen && npx playwright test JANIT-8804_JANIT-8850

# Run all BDD tests
npm run bdd:test

# View HTML report
npm run bdd:report
```
