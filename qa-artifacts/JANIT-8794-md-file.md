# Sprint 76 - Field Ops Sch/Rout — Ticket: JANIT-8794
**Approved By:** Abdul Basit
**Approval Date:** July 07, 2026
**Ticket Type:** Bug
**Module:** Global
**Platform:** Internal Portal
**Story Points:** 3
**Story Size:** Small (≤3 pts)

---

## Phase 1 — Validated Requirements

### Original Acceptance Criteria
1. Underlined formatted rich text saves with the proper underlining tags and displays underlined text properly

### Refined Acceptance Criteria
1. When a user applies underline formatting to text in the TinyMCE rich text editor and saves the record, the system stores the content using the correct `<u>` HTML tag — the frontend audit/sanitization step must no longer strip this tag.
2. When the saved record is reloaded or viewed, underlined text displays with visible underline formatting, matching what was originally applied.
3. Underline formatting works correctly in combination with other formatting (bold, italic, strikethrough) applied to the same text — combined/nested formatting is explicitly covered.
4. The fix applies consistently across all TinyMCE-based comment/long-text fields across multiple screens/modules (not limited to Work Order Documents).
5. Bold, italic, and strikethrough formatting continue to save and display correctly (no regression introduced by this fix).
6. This fix applies to new saves going forward only; pre-existing records with already-lost underline formatting are not in scope for migration.

### Requirement Gaps & Clarifications

| Category | Gap Identified | Resolution |
|---|---|---|
| Business Rules | Root cause confirmation | Confirmed — frontend audit/sanitization trims the `<u>` tag on save |
| Validations | Combined formatting coverage | Confirmed — combined/nested formatting (bold+underline, underline+strikethrough, etc.) must be explicitly tested |
| UI Behaviour | Scope of affected screens/modules | Partially resolved — confirmed "Multiple" screens/modules are affected; exact list not itemized. Carried forward as a testing scope note. |
| Error Handling | Legacy data handling | Confirmed — fix applies to new saves only; no migration of already-affected existing records |
| Integration | Related character-limit trimming defect | Skipped by QA — dropped from further consideration |

**Residual note:** Exact list of affected screens/modules not itemized ("Multiple" confirmed by QA). Phase 2 test cases should cover representative TinyMCE usage areas (e.g., WO Documents comments, and other long-text/comment fields) rather than an exhaustive enumerated list.

### Edge Cases & Non-Functional Considerations

| Category | Finding | Priority |
|---|---|---|
| Edge Cases | Combined formatting: underline + bold, underline + italic, underline + strikethrough applied together | High |
| Edge Cases | Underline applied to partial text within a larger block vs. entire block | Medium |
| Edge Cases | Copy-pasting pre-formatted underlined text from external sources into the editor | Medium |
| Edge Cases | Very long underlined text blocks (frontend audit trimming behavior) | Low (confirmed out of scope for this ticket) |
| Performance | None identified beyond existing editor performance | Low |
| Security | Ensure fix doesn't reintroduce HTML injection risk when re-enabling `<u>` tag persistence | Medium |
| Accessibility | Underline is a visual cue; verify no accessibility regression | Low |
| Audit & Monitoring | None stated | N/A |
| Data Scope | Fix applies to new saves only — pre-existing affected records remain unmigrated (expected/accepted behavior, not a defect) | Low |

### Final QA Verdict
Score: 8/10
Status: ✅ Ready for Development
Justification: Root cause is confirmed (frontend audit trimming `<u>` tags), scope is clarified (multiple modules, combined formatting in scope, new-saves-only), and the fix is already implemented and in Release Testing with supporting evidence. Remaining minor gap is the unitemized list of affected modules, which will be handled as a testing-scope note rather than a blocker.

**Phase 1 Token Estimate:** ~4,800 tokens — estimated by Claude at time of writing

---

## Phase 2 — Manual Test Cases

**Generated:** July 07, 2026
**Ticket:** JANIT-8794
**Sprint:** Sprint 76 - Field Ops Sch/Rout
**Total Cases:** 8
**Assignee:** Abdul Basit
**Phase 2 Token Estimate:** ~6,200 tokens — estimated by Claude at time of writing

### Jira Test Case IDs
| Test Case Title | Jira ID |
|---|---|
| Verify underline formatting saves with `<u>` tag and displays correctly | [Auto-assigned by Jira at posting] |
| Verify underline formatting persists and displays correctly on reload/view | [Auto-assigned by Jira at posting] |
| Verify underline formatting is stripped and stored as `<span>` instead of `<u>` (bug regression check) | [Auto-assigned by Jira at posting] |
| Verify combined bold + underline formatting saves and displays correctly | [Auto-assigned by Jira at posting] |
| Verify combined underline + strikethrough formatting saves and displays correctly | [Auto-assigned by Jira at posting] |
| Verify bold, italic, and strikethrough formatting continue to save/display correctly (no regression) | [Auto-assigned by Jira at posting] |
| Verify underline formatting fix applies consistently across multiple TinyMCE fields/modules | [Auto-assigned by Jira at posting] |
| Verify pre-existing records with lost underline formatting are not modified/migrated on this fix | [Auto-assigned by Jira at posting] |

---

Test Case Title
Verify underline formatting saves with `<u>` tag and displays correctly

Jira ID: [Auto-assigned by Jira at posting]
Label: Positive
Priority: High
Labels: LLM_Generated, Frontend, Backend, Database
Linked AC from .md file: AC1 — When a user applies underline formatting to text in the TinyMCE rich text editor and saves the record, the system stores the content using the correct `<u>` HTML tag — the frontend audit/sanitization step must no longer strip this tag.
Assignee: Abdul Basit

Business Intent
Confirms the core fix for this bug — underline formatting must be preserved in storage using the correct HTML tag so the fix is verified at the data layer, not just visually.

Preconditions
- User is logged into the Internal Portal
- User has access to a screen with a TinyMCE rich text field (e.g. Work Order Documents comments)

Scenario
Given the user is in a TinyMCE rich text field
When the user types text, applies underline formatting, and saves the record
Then the underlined text is stored in the database using the `<u>` HTML tag
And no `<span>` tag is used in place of `<u>`

Test Data
- Text: "TEST"
- Formatting applied: Underline

Validation Points
- Saved DB record for the field contains `<u>TEST</u>`
- No `<span>` wrapping is present in place of the underline tag
- No error occurs during save

Automation Notes
- State setup: A record with an editable TinyMCE rich text field must exist (e.g. WO Documents comment) in the test environment
- Complexity: Medium
---

Test Case Title
Verify underline formatting persists and displays correctly on reload/view

Jira ID: [Auto-assigned by Jira at posting]
Label: Positive
Priority: High
Labels: LLM_Generated, Frontend, UI/UX
Linked AC from .md file: AC2 — When the saved record is reloaded or viewed, underlined text displays with visible underline formatting, matching what was originally applied.
Assignee: Abdul Basit

Business Intent
Ensures the fix is visible to end users, not just correct in storage — users must see their intended formatting persist after navigating away and back.

Preconditions
- User is logged into the Internal Portal
- A record already exists with underlined text saved via the TinyMCE editor

Scenario
Given a record has previously been saved with underlined text
When the user reloads or navigates back to view the record
Then the text is displayed with visible underline formatting

Test Data
- Text: "TEST" saved with underline formatting

Validation Points
- Underlined text renders visually underlined on reload
- No visual regression in surrounding text formatting

Automation Notes
- State setup: Pre-seed a record with underlined text saved via the fixed save path
- Complexity: Simple
---

Test Case Title
Verify underline formatting is stripped and stored as `<span>` instead of `<u>` (bug regression check)

Jira ID: [Auto-assigned by Jira at posting]
Label: Negative
Priority: High
Labels: LLM_Generated, Frontend, Backend, Database
Linked AC from .md file: AC1 — When a user applies underline formatting to text in the TinyMCE rich text editor and saves the record, the system stores the content using the correct `<u>` HTML tag — the frontend audit/sanitization step must no longer strip this tag.
Assignee: Abdul Basit

Business Intent
Directly verifies the originally reported bug no longer reproduces — the frontend audit step must no longer strip the `<u>` tag on save.

Preconditions
- User is logged into the Internal Portal
- User has access to a TinyMCE rich text field

Scenario
Given the user applies underline formatting to text in the TinyMCE editor
When the user saves the record
Then the saved content does NOT contain a `<span>` tag replacing the underline formatting
And the underline tag `<u>` is present instead

Test Data
- Text: "TEST"
- Formatting applied: Underline only

Validation Points
- DB record does not contain `<span>` in place of `<u>` for the underlined text
- Confirms original bug (frontend audit trimming `<u>` tag) does not reproduce

Automation Notes
- State setup: Same as TC1 — requires DB-level assertion on saved content, not just UI rendering
- Complexity: Medium
---

Test Case Title
Verify combined bold + underline formatting saves and displays correctly

Jira ID: [Auto-assigned by Jira at posting]
Label: Edge Case
Priority: Medium
Labels: LLM_Generated, Frontend, Backend
Linked AC from .md file: AC3 — Underline formatting works correctly in combination with other formatting (bold, italic, strikethrough) applied to the same text — combined/nested formatting is explicitly covered.
Assignee: Abdul Basit

Business Intent
Ensures the fix does not only work in isolation — combined formatting is a common real-world usage pattern (e.g. emphasized and underlined headers within comments) and must not break either tag.

Preconditions
- User is logged into the Internal Portal
- User has access to a TinyMCE rich text field

Scenario
Given the user applies both bold and underline formatting to the same text
When the user saves the record
Then the saved content preserves both the `<u>` and `<strong>` (or equivalent bold) tags
And the text displays as both bold and underlined on reload

Test Data
- Text: "TEST"
- Formatting applied: Bold + Underline

Validation Points
- Saved DB record contains both underline and bold tags correctly nested
- Rendered text displays both bold and underline styling simultaneously
- Neither tag overwrites or strips the other

Automation Notes
- State setup: Requires TinyMCE toolbar interaction to apply two formatting types before save
- Complexity: Medium
---

Test Case Title
Verify combined underline + strikethrough formatting saves and displays correctly

Jira ID: [Auto-assigned by Jira at posting]
Label: Edge Case
Priority: Medium
Labels: LLM_Generated, Frontend, Backend
Linked AC from .md file: AC3 — Underline formatting works correctly in combination with other formatting (bold, italic, strikethrough) applied to the same text — combined/nested formatting is explicitly covered.
Assignee: Abdul Basit

Business Intent
Validates another common combined-formatting scenario (e.g. marking corrected/retracted underlined text) so the fix holds across formatting combinations, not just one.

Preconditions
- User is logged into the Internal Portal
- User has access to a TinyMCE rich text field

Scenario
Given the user applies both underline and strikethrough formatting to the same text
When the user saves the record
Then the saved content preserves both the `<u>` and `<s>` (or equivalent strikethrough) tags
And the text displays as both underlined and struck through on reload

Test Data
- Text: "TEST"
- Formatting applied: Underline + Strikethrough

Validation Points
- Saved DB record contains both underline and strikethrough tags correctly nested
- Rendered text displays both underline and strikethrough styling simultaneously

Automation Notes
- State setup: Requires TinyMCE toolbar interaction to apply two formatting types before save
- Complexity: Medium
---

Test Case Title
Verify bold, italic, and strikethrough formatting continue to save/display correctly (no regression)

Jira ID: [Auto-assigned by Jira at posting]
Label: Negative
Priority: High
Labels: LLM_Generated, Frontend, Backend, Database
Linked AC from .md file: AC5 — Bold, italic, and strikethrough formatting continue to save and display correctly (no regression introduced by this fix).
Assignee: Abdul Basit

Business Intent
Ensures the fix for underline formatting does not introduce a regression in other formatting types that were previously working correctly, protecting existing functionality.

Preconditions
- User is logged into the Internal Portal
- User has access to a TinyMCE rich text field

Scenario
Given the user applies bold, italic, and strikethrough formatting (each independently) to separate text blocks
When the user saves the record
Then each formatting type is saved and displayed correctly as before the fix
And no formatting type is stripped or altered

Test Data
- Text block 1: "TEST" — Bold
- Text block 2: "TEST" — Italic
- Text block 3: "TEST" — Strikethrough

Validation Points
- Saved DB record contains correct tags for bold, italic, and strikethrough respectively
- No unintended `<span>` substitution occurs for any of these formatting types
- Rendered text displays each formatting type correctly

Automation Notes
- State setup: Requires three separate formatted text blocks within one or more TinyMCE fields
- Complexity: Medium
---

Test Case Title
Verify underline formatting fix applies consistently across multiple TinyMCE fields/modules

Jira ID: [Auto-assigned by Jira at posting]
Label: Edge Case
Priority: Medium
Labels: LLM_Generated, Frontend, Backend
Linked AC from .md file: AC4 — The fix applies consistently across all TinyMCE-based comment/long-text fields across multiple screens/modules (not limited to Work Order Documents).
Assignee: Abdul Basit

Business Intent
Confirms the fix is applied at a shared/common component level rather than patched only on the Work Order Documents screen, preventing the same bug from resurfacing on other TinyMCE fields.

Preconditions
- User is logged into the Internal Portal
- User has access to at least two distinct screens/modules that use the TinyMCE rich text editor (e.g. Work Order Documents comments and one other long-text/comment field)

Scenario
Given the user applies underline formatting on TinyMCE field A (e.g. Work Order Documents comment)
And the user applies underline formatting on TinyMCE field B (a different module's comment/long-text field)
When both records are saved
Then both fields store and display the underline formatting correctly using the `<u>` tag

Test Data
- Field A: Work Order Documents comment — Text "TEST" with Underline
- Field B: [Representative alternate TinyMCE field — module to be confirmed by QA during execution] — Text "TEST" with Underline

Validation Points
- Both fields persist underline formatting correctly with `<u>` tag
- No discrepancy in behavior between the two modules

Automation Notes
- State setup: Requires identifying and navigating to at least one additional TinyMCE-enabled screen beyond WO Documents
- Complexity: Complex
---

Test Case Title
Verify pre-existing records with lost underline formatting are not modified/migrated on this fix

Jira ID: [Auto-assigned by Jira at posting]
Label: Edge Case
Priority: Low
Labels: LLM_Generated, Backend, Database
Linked AC from .md file: AC6 — This fix applies to new saves going forward only; pre-existing records with already-lost underline formatting are not in scope for migration.
Assignee: Abdul Basit

Business Intent
Confirms scope boundaries are respected — QA should not flag unmigrated legacy records as a defect, and the fix should not attempt to alter historical data unexpectedly.

Preconditions
- A pre-existing record exists in the database with underline formatting already lost (stored as `<span>` instead of `<u>`) prior to this fix being deployed

Scenario
Given a pre-existing record has underline formatting already stored as `<span>` instead of `<u>`
When the fix is deployed
And the record is viewed without being re-saved
Then the record's stored content remains unchanged (still `<span>`, not retroactively migrated to `<u>`)

Test Data
- Pre-existing record: content containing `<span>TEST</span>` (previously intended as underline)

Validation Points
- Pre-existing record's stored HTML remains unchanged after fix deployment
- No automated migration script alters historical records
- Confirms fix scope is limited to new saves only, per AC6

Automation Notes
- State setup: Requires a pre-existing DB record seeded with the old `<span>`-based formatting, created before the fix path is exercised
- Complexity: Medium
---

---

## Phase 3 — Playwright-BDD Automation

**Generated:** July 07, 2026
**Ticket:** JANIT-8794
**Sprint:** Sprint 76 - Field Ops Sch/Rout
**Total Automated:** 7 test cases (TC8 excluded — Manual Only, see Exclusions below)
**MCP Exploration Report:** qa-artifacts/JANIT-8794-mcp-exploration.md
**Phase 3 Start:** July 07, 2026, ~12:15 PM UTC (Step A MCP exploration kickoff)
**Phase 3 End:** July 07, 2026, 12:45 PM UTC

### Files Generated

**Feature files:**
- features/JANIT-8794/JANIT-8794_TBD-1.feature
- features/JANIT-8794/JANIT-8794_TBD-2.feature
- features/JANIT-8794/JANIT-8794_TBD-3.feature
- features/JANIT-8794/JANIT-8794_TBD-4.feature
- features/JANIT-8794/JANIT-8794_TBD-5.feature
- features/JANIT-8794/JANIT-8794_TBD-6.feature
- features/JANIT-8794/JANIT-8794_TBD-7.feature

**Step definitions:**
- step-definitions/JANIT-8794/shared.steps.ts (navigation + reused underline-save/assertion steps for TC1/TC3/TC6)
- step-definitions/JANIT-8794/JANIT-8794_TBD-1.steps.ts (empty — TC1 uses only shared steps)
- step-definitions/JANIT-8794/JANIT-8794_TBD-2.steps.ts
- step-definitions/JANIT-8794/JANIT-8794_TBD-4.steps.ts
- step-definitions/JANIT-8794/JANIT-8794_TBD-5.steps.ts
- step-definitions/JANIT-8794/JANIT-8794_TBD-6.steps.ts
- step-definitions/JANIT-8794/JANIT-8794_TBD-7.steps.ts

**New Page Object classes:**
- pages/WoNotesPage.ts — WO detail "Notes" tab, Add Note dialog with TinyMCE field (primary TinyMCE surface / "Field A")
- pages/WoDocumentsPage.ts — WO detail "Documents" tab, Add New panel with TinyMCE Comments field (secondary surface / "Field B", partial coverage only)

**Framework files updated (not recreated):**
- pages/index.ts — added WoNotesPage, WoDocumentsPage exports
- fixtures/test.fixture.ts — added woNotesPage, woDocumentsPage fixtures
- test-data/constants.ts — added API_FRAGMENTS.createOrderNotes/getOrderNotes, NOTE_TYPES, DOCUMENT_TYPES

### Coverage

| Test Case Title | Label | File(s) | Automated |
|---|---|---|---|
| Verify underline formatting saves with `<u>` tag and displays correctly | Positive | JANIT-8794_TBD-1 | ✅ |
| Verify underline formatting persists and displays correctly on reload/view | Positive | JANIT-8794_TBD-2 | ✅ |
| Verify underline formatting is stripped and stored as `<span>` instead of `<u>` (bug regression check) | Negative | JANIT-8794_TBD-3 | ✅ |
| Verify combined bold + underline formatting saves and displays correctly | Edge Case | JANIT-8794_TBD-4 | ✅ |
| Verify combined underline + strikethrough formatting saves and displays correctly | Edge Case | JANIT-8794_TBD-5 | ✅ |
| Verify bold, italic, and strikethrough formatting continue to save/display correctly (no regression) | Negative | JANIT-8794_TBD-6 | ✅ |
| Verify underline formatting fix applies consistently across multiple TinyMCE fields/modules | Edge Case | JANIT-8794_TBD-7 | ✅ (partial — see note) |
| Verify pre-existing records with lost underline formatting are not modified/migrated on this fix | Edge Case | — | ❌ Manual Only |

### Exclusions

**TC8 — Verify pre-existing records with lost underline formatting are not modified/migrated on this fix**
Reason: Requires a pre-existing DB record seeded with legacy `<span>`-based content, created BEFORE the fix's code path is exercised. No UI path exists to create such a record on a post-fix environment — the entire point of the fix is that new saves never produce `<span>` again. Automating this would require direct DB seeding outside Playwright's UI scope. Classified Manual Only per QA decision.

**TC7 — partial automation note**
Field A (Notes tab) has full save-and-persist coverage. Field B (Documents tab Comments field) is editor-DOM-level only — its Save button requires a file upload that was not explored during MCP exploration (see qa-artifacts/JANIT-8794-mcp-exploration.md). QA approved this partial-coverage approach rather than building out the file-upload flow.

### TODOs for QA

**Missing data-testids to confirm with dev (flagged during MCP exploration):**
- TinyMCE toolbar buttons (Bold, Italic, Underline, Strikethrough) — currently only `aria-label`, no `data-testid`
- TinyMCE rich text iframe/wrapper — currently only generic `title="Rich Text Area"` (identical across all TinyMCE instances on a page), no distinguishing `data-testid`
- Note Type combobox (Notes dialog) — currently only `aria-label="Select Note Type"`
- Document Type combobox (Documents panel) — currently only `aria-label="Document Type"`
- Cancel button (Notes dialog) — no `data-testid`, text-only
- `save-button` testid is reused identically across at least 3 different Save buttons on the WO detail page (WO Information tab, Notes dialog, Documents panel) — recommend scoping via unique parent containers or making each Save button's testid unique per context

**Environment/setup to confirm:**
- `auth.json` was expired at time of automation (JWT `exp` June 30, 2026, 7 days stale, empty `refreshToken`) — must be regenerated via `npx playwright test global-setup/auth.setup.ts` before this suite is run in CI or locally
- TC7 Field B: if full save-and-persist coverage is later desired, the Documents panel's file-upload flow and its save endpoint need to be explored and documented (not part of this pass)

### Run Commands

```bash
# Run all test cases for this ticket
npx bddgen && npx playwright test --grep "JANIT-8794"

# Run a specific test case
npx bddgen && npx playwright test JANIT-8794_TBD-1

# Run all BDD tests
npm run bdd:test

# View HTML report
npm run bdd:report
```
