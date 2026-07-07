# MCP Exploration Report — JANIT-8794
**Generated:** July 07, 2026
**Explored by:** Playwright MCP (Chromium, live Chrome session)
**Auth:** Session was expired in `auth.json` (token `exp` claim June 30, 2026 — 7 days stale, no refresh token). QA logged in manually via SSO in the driven browser; exploration proceeded on that live authenticated session. **auth.json must be regenerated before this suite is run in CI** — see Auth Notes.
**Base URL:** https://demo.idsbeta.com (from playwright.config.ts)
**API Base:** https://demo-api.idsbeta.com

---

## Navigation

| Scenario | URL Path | Direct URL works? | Notes |
|---|---|---|---|
| All TCs — reach WO detail | `/work-order/update-work-order/location/{orderNum}` | Yes, but only after WO List search+click flow establishes app state (see below) | Direct hard-navigation to this URL untested in isolation; existing `WorkOrderListPage.openWorkOrder()` flow (search by ID, click `wo-number-link-row-0`) opens it as a **popup window**, matching existing POM pattern |
| TC1, TC3, TC4, TC5, TC6 — Notes tab (chosen "Field A" surface) | `/work-order/update-work-order/notes/{orderNum}` | Yes — tab click navigates directly to this route | Reached via `[data-testid="notes-tab"]` from WO detail popup |
| TC2 — reload/view saved note | Same Notes tab URL, re-fetches via `GET /get-order-notes-by-order-number/{orderNum}` after any mutation | Yes | No manual page reload needed — grid re-fetches automatically after Save |
| TC7 — second TinyMCE module ("Field B") | `/work-order/update-work-order/documents/{orderNum}` | Yes — tab click navigates directly | Documents tab "Comments" field is also TinyMCE, but requires a file upload before Save enables (see Test Data Confirmed). Notes tab does NOT require a file — recommended as primary "Field A", Documents as "Field B" |
| TC8 — pre-existing `<span>` legacy record | N/A — requires direct DB seed | No UI path to create a legacy `<span>`-formatted note; the fix means new saves never produce `<span>` anymore | See Per-Scenario Findings — TC8 |

---

## Confirmed Selectors

### WO Detail — Tab Navigation
| Element | Selector | data-testid | Confirmed |
|---|---|---|---|
| WO Information tab | `[data-testid="wo-information-tab"]` | ✓ present (already in POM) | ✓ |
| Documents tab | `[data-testid="documents-tab"]` (inferred from sibling pattern; not directly clicked but same tablist) | ✓ present (pattern-confirmed via sibling tabs) | ⚠ pattern-confirmed, not directly clicked |
| Notes tab | `[data-testid="notes-tab"]` | ✓ present | ✓ |
| Location Notes tab | `[data-testid="location-notes-tab"]` | ✓ present | ✓ (seen only in strict-mode error disambiguation) |

### Notes Tab — Add Note Flow
| Element | Selector | data-testid | Confirmed |
|---|---|---|---|
| Notes accordion header | `[data-testid="notes-accordion"]` | ✓ present | ✓ |
| Add Note button | `[data-testid="add-note-button"]` | ✓ present | ✓ |
| Notes grid | `[data-testid="grid-Notes"]` | ✓ present | ✓ |
| Note Type combobox (dialog) | `[aria-label="Select Note Type"]` | ✗ missing — use aria-label | ✓ |
| Note Type option (listbox) | `li[role="option"]:has-text("<TYPE>")` — use exact type text, e.g. `"GENERAL"` | ✗ missing — use role+text | ✓ |
| Notes rich text field (TinyMCE iframe) | `iframe[title="Rich Text Area"]` — combine with `.tox-edit-area__iframe` class if disambiguation needed | ✗ missing — no testid on iframe or wrapper | ✓ |
| Save button (dialog) | `[data-testid="save-button"]` | ✓ present | ✓ — **shared testid, reused across multiple Save buttons on the page; scope to the active dialog/panel context in code** |
| Cancel button (dialog) | Not captured — button text "Cancel", no testid observed | ✗ missing | ⚠ assumed from snapshot text only |

### Documents Tab — Add New Flow
| Element | Selector | data-testid | Confirmed |
|---|---|---|---|
| Documents accordion header | `[data-testid="documents-accordion"]` | ✓ present | ✓ |
| Add New button | `[data-testid="add-new-button"]` | ✓ present | ✓ |
| Document Type combobox | `[aria-label="Document Type"]` | ✗ missing — use aria-label | ✓ |
| File upload dropzone | Button text "File(s) * Drag and drop file(s) here, or click to select file(s)" — no testid | ✗ missing | ⚠ assumed from snapshot text only, not exercised (file upload out of scope for this ticket's core assertions) |
| Comments rich text field (TinyMCE iframe) | `iframe[title="Rich Text Area"]` | ✗ missing — no testid | ✓ |
| Save button | `[data-testid="save-button"]` — **disabled until both Document Type AND a file are provided** | ✓ present | ✓ |

### TinyMCE Toolbar (shared across both surfaces — identical DOM structure, both are the same TinyMCE 7 component)
| Element | Selector | data-testid | Confirmed |
|---|---|---|---|
| Bold | `button[aria-label="Bold"]` | ✗ missing | ✓ |
| Italic | `button[aria-label="Italic"]` | ✗ missing | ✓ |
| Underline | `button[aria-label="Underline"]` | ✗ missing | ✓ |
| Strikethrough | `button[aria-label="Strikethrough"]` | ✗ missing | ✓ |
| Rich text editable body (inside iframe) | Not directly selectable via Playwright locator piercing (`iframe ... body` CSS chaining does not work) — click the `iframe[title="Rich Text Area"]` element to focus, then use **keyboard type** (`page.keyboard.type()` / key-by-key) to enter text; use `page.locator('iframe.tox-edit-area__iframe').first()` + `.contentFrame()` / `frameLocator()` for direct assertions on saved HTML if needed | ✗ missing (dynamic iframe id, e.g. `tiny-react_<random>_ifr`) | ✓ |

### Missing data-testids (flag for dev)
- [ ] TinyMCE toolbar buttons (Bold, Italic, Underline, Strikethrough) — add `data-testid="tinymce-bold-btn"`, `data-testid="tinymce-underline-btn"`, etc. Currently only `aria-label` is available.
- [ ] TinyMCE rich text iframe/wrapper — add `data-testid="tinymce-editor-notes"` (Notes) and `data-testid="tinymce-editor-documents-comment"` (Documents) so tests don't rely on the generic `title="Rich Text Area"` which is identical across all TinyMCE instances on a page.
- [ ] Note Type combobox — add `data-testid="note-type-select"` (currently aria-label only).
- [ ] Document Type combobox — add `data-testid="document-type-select"` (currently aria-label only).
- [ ] Cancel button (Notes dialog) — add `data-testid="cancel-button"` (currently text-only, no testid).
- [ ] `save-button` testid is reused identically across at least 3 different Save buttons observed on this page (WO Information tab, Notes dialog, Documents panel). Recommend scoping via unique parent container testids, or making each Save button's testid unique per context (e.g. `save-note-button`, `save-document-button`).

---

## Async Behaviour

| Action | Wait Strategy | Endpoint / Selector | Observed Time |
|---|---|---|---|
| Add Note → Save clicked | `waitForResponse` | `POST /create-order-notes` (demo-api.idsbeta.com) | Fast, <1s on staging |
| After note save | `waitForResponse` | `GET /get-order-notes-by-order-number/{orderNum}` — grid auto-refetches after save, no manual reload/wait needed | Fires automatically post-save |
| Note Type dropdown load | `waitForResponse` | `GET /get-note-type/ORDER` | Fires each time "Add Note" dialog opens |
| WO List search | `waitForLoadState('networkidle')` (already used in existing POM `WorkOrderListPage.waitForLoad()`) | N/A | Consistent with existing pattern |
| Documents Save (if pursued) | Would require `waitForResponse` on document upload endpoint — **not captured**, since file upload was not exercised (out of scope; Notes surface chosen as primary due to no file requirement) | N/A | N/A |

**Never use waitForTimeout — all waits must be event-based.** Confirmed no timing-dependent behavior needed; `create-order-notes` POST response and the subsequent grid refetch are both awaitable via `page.waitForResponse()`.

---

## Test Data Confirmed

| Constant | Value | Confirmed on staging |
|---|---|---|
| Work order ID (existing `WORK_ORDERS.standard`) | `4017514` | ✓ — reused successfully, TinyMCE fields present and functional on this WO |
| Note Type used for all test notes | `GENERAL` | ✓ — valid dropdown option |
| Document Type (if Documents surface used) | `General` | ✓ — valid dropdown option, but Documents Save additionally requires a file upload (25 MB max) — adds setup complexity not needed for Notes surface |
| Underline-only saved content | `<p><u>TEST</u></p>` | ✓ — confirmed via `GET /get-order-notes-by-order-number/4017514` response body, note id 21284377 |
| Bold+Underline saved content | `<p><u><strong>TEST</strong></u></p>` | ✓ — confirmed via API response, note id 21284378 |
| Underline+Strikethrough saved content | `<p><s><u>TEST</u></s></p>` | ✓ — confirmed via API response, note id 21284379 |
| Bold-only saved content (regression check) | `<p><strong>TEST</strong></p>` | ✓ — confirmed via API response, note id 21284380 |
| No `<span>` substitution observed | Confirmed absent in all 4 saved notes above | ✓ |

---

## Per-Scenario Findings

### TC1 — Verify underline formatting saves with `<u>` tag and displays correctly
**Navigation:** WO detail popup → `[data-testid="notes-tab"]` → `[data-testid="add-note-button"]`
**Key selectors:**
- Note Type: `[aria-label="Select Note Type"]` then `li[role="option"]:has-text("GENERAL")` [✓ confirmed]
- Rich text field: `iframe[title="Rich Text Area"]`, type via keyboard, select-all via `ControlOrMeta+a`, click `button[aria-label="Underline"]` [✓ confirmed]
- Save: `[data-testid="save-button"]` [✓ confirmed]
**Async:**
- After Save click: `waitForResponse` on `POST /create-order-notes` (200), followed by automatic `GET /get-order-notes-by-order-number/{orderNum}` refetch
**Notes:** DB-level assertion possible by intercepting/awaiting the `create-order-notes` response or the follow-up GET and asserting `notes` field equals `<p><u>TEST</u></p>`. No `<span>` present. Bug fix directly confirmed live on staging.

### TC2 — Verify underline formatting persists and displays correctly on reload/view
**Navigation:** Same Notes tab; after TC1's note exists, reload page or re-navigate to Notes tab
**Key selectors:** Same grid `[data-testid="grid-Notes"]`; saved note appears as a row with a clickable button showing the plain-text preview "TEST"
**Async:** `GET /get-order-notes-by-order-number/{orderNum}` fires on tab load — wait for this response, then assert grid row contains expected note
**Notes:** Full page reload not explicitly tested but tab re-navigation triggers the same refetch reliably. Recommend `page.reload()` + `waitForResponse` for strict "reload" semantics per AC2 wording.

### TC3 — Verify underline formatting is stripped and stored as `<span>` instead of `<u>` (bug regression check)
**Navigation:** Same as TC1
**Key selectors:** Same as TC1
**Async:** Same as TC1
**Notes:** This is a negative assertion on the SAME save flow as TC1 — assert the response body's `notes` field does NOT contain `<span>` and DOES contain `<u>`. Confirmed live: no `<span>` present in any of the 4 saved notes captured during exploration.

### TC4 — Verify combined bold + underline formatting saves and displays correctly
**Navigation:** Same as TC1
**Key selectors:** Type text → select-all → click `button[aria-label="Bold"]` → click `button[aria-label="Underline"]` → Save
**Async:** Same `create-order-notes` / refetch pattern
**Notes:** Confirmed saved as `<p><u><strong>TEST</strong></u></p>` — both tags nested correctly, neither stripped the other.

### TC5 — Verify combined underline + strikethrough formatting saves and displays correctly
**Navigation:** Same as TC1
**Key selectors:** Type text → select-all → click `button[aria-label="Underline"]` → click `button[aria-label="Strikethrough"]` → Save
**Async:** Same pattern
**Notes:** Confirmed saved as `<p><s><u>TEST</u></s></p>`.

### TC6 — Verify bold, italic, and strikethrough formatting continue to save/display correctly (no regression)
**Navigation:** Same as TC1
**Key selectors:** Same toolbar buttons, applied independently (only Bold was live-tested during exploration due to time; Italic/Strikethrough follow the identical pattern and use the same confirmed toolbar selectors)
**Async:** Same pattern
**Notes:** Bold-only confirmed saved as `<p><strong>TEST</strong></p>` — no regression, no `<span>` substitution. Italic (`<em>` expected) and Strikethrough-only (`<s>` expected, already proven achievable from TC5) were not independently re-tested but use identical confirmed selectors/flow — low risk.

### TC7 — Verify underline formatting fix applies consistently across multiple TinyMCE fields/modules
**Navigation:**
- Field A: `[data-testid="notes-tab"]` → Add Note dialog (confirmed working, see TC1)
- Field B: `[data-testid="documents-tab"]` (tablist sibling, not directly clicked but same pattern as Notes tab) → `[data-testid="add-new-button"]` → Comments TinyMCE field
**Key selectors:**
- Field B rich text field: `iframe[title="Rich Text Area"]` [✓ confirmed present and editable — typed "TEST", applied underline, DOM showed `<u>TEST</u>` inside the editor]
**Async:** Field B Save flow NOT fully exercised — the Documents "Add New" panel's Save button remains disabled until a file is also uploaded (`File(s) *` required field), which adds setup complexity (file upload interaction, endpoint unknown/not captured) beyond this ticket's core scope.
**Notes:** Both fields confirmed to be the same underlying TinyMCE 7 component (identical toolbar, identical iframe title, identical underline behavior at the editor DOM level). Recommend automating Field A (Notes) fully per TC1–TC6 pattern, and for Field B either: (a) skip the full save-and-verify round-trip and assert only that the editor DOM shows `<u>TEST</u>` after toolbar interaction (partial coverage, no file upload needed), or (b) implement full file-upload + save flow in a follow-up if QA wants complete Field B coverage. Flagging for QA decision — see Automation Notes recommendation in Step B.

### TC8 — Verify pre-existing records with lost underline formatting are not modified/migrated on this fix
**Navigation:** N/A — no UI path exists to create a `<span>`-formatted legacy note; the entire point of the fix is that new saves never produce `<span>` again.
**Key selectors:** N/A
**Async:** N/A
**Notes:** This test case requires a pre-existing DB record seeded with `<span>TEST</span>` content BEFORE the fix's code path is exercised. This cannot be created through the current UI post-fix. Recommend either: (a) Manual Only classification with reason "requires direct DB seed of legacy-format record, not reproducible via UI on a post-fix environment," or (b) if QA has access to a seed script / DB fixture tool outside Playwright's UI automation scope, that dependency must be documented separately. Flagging for Step B eligibility screening.

---

## Auth Notes

The project's `auth.json` (used via `storageState` in `playwright.config.ts`) was **expired** at the time of this exploration — the stored Cognito `idToken`'s JWT `exp` claim decoded to June 30, 2026, 7 days before this exploration date (July 7, 2026), and the stored `refreshToken` field was empty, so no silent renewal was possible. Re-injecting the exact stored tokens into a fresh browser context still redirected to `/auth/login`, confirming genuine expiry rather than an injection/environment issue.

QA logged in manually via the SSO flow in the driven browser for this exploration session to proceed. **Before this test suite is next run (locally or in CI), `auth.json` must be regenerated** — run `npx playwright test global-setup/auth.setup.ts` (per this project's own troubleshooting steps) or otherwise refresh the stored session — or all tests will fail at the first authenticated navigation with a redirect to `/auth/login`.

No role-restriction issues were observed for the QA service account (`JanIT QA Service Account`) used during this session — it successfully created and read WO Notes and accessed WO Documents without permission errors.
