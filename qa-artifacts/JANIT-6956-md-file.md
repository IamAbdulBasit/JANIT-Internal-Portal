# Sprint 75 - Bugs + Stakeholder — Ticket: JANIT-6956
**Approved By:** Abdul Basit
**Approval Date:** June 13, 2026
**Ticket Type:** Bug
**Module:** Global
**Platform:** Internal Portal
**Sprint:** Sprint 75 - Bugs + Stakeholder

---

## Phase 1 — Validated Requirements

### Refined Acceptance Criteria

1. When a logged-in user clicks Logout on the Internal Portal, the `get-menu-security-key` API call must **not** be made — it must be removed from the logout flow entirely.
2. After clicking Logout, no `IDX12709: CanReadToken() returned false. JWT is not well formed` error must appear in the browser console or network tab.
3. The logout flow must complete successfully — the user's session must be terminated and the user must be redirected to the login screen.
4. The `get-menu-security-key` API must continue to be called correctly during **login** and must return the full menu roles/rights payload (page names, security key codes, routes) without errors.
5. The fix must be validated across Demo/QA Testing, Staging, and Production environments.
6. Regression: login flow must be tested after the fix to confirm menu roles and rights load correctly for all users.

---

### Gaps Found

| Category | Gaps Found |
|---|---|
| Field validations | None identified |
| Empty and null value behaviour | None identified — fix removes the call entirely; token value at logout is no longer relevant |
| Duplicate data handling | None identified |
| Permission rules and role-based access | None identified |
| Error messages (exact wording) | None identified — error is console/network only, not user-facing |
| Integration behaviour | Resolved: `get-menu-security-key` is called at login to fetch menu roles/rights. It must remain called at login. It must be removed from the logout flow entirely. |
| Data retention and audit trail | None identified |
| File upload / download rules | None identified |
| Search, sorting, filtering | None identified |
| Mobile responsiveness | None identified — Internal Portal only |

---

### Edge Cases

| # | Category | Edge Case | Priority |
|---|---|---|---|
| 1 | Session expiration | User's session expires before they manually click Logout — confirm `get-menu-security-key` is also not called in the auto-logout/session-expiry flow, not just manual logout | High |
| 2 | Network failures | After fix — `get-menu-security-key` no longer called on logout. Confirm no other API calls during logout are using a stale/expired token | High |
| 3 | Login flow integrity | After removing the call from logout, confirm `get-menu-security-key` still fires correctly on login and returns the full menu roles/rights payload | High |
| 4 | Duplicate actions | User clicks Logout twice rapidly — confirm no `get-menu-security-key` call is triggered on either click post-fix | Medium |
| 5 | API failures | `get-menu-security-key` API is still healthy and responding on login post-fix — removal from logout must not affect login behaviour | Medium |
| 6 | Concurrent users | Multiple users logging out simultaneously — confirm no cross-session token interference post-fix | Medium |

---

### Clarification Questions & Answers

| Question | Answer |
|---|---|
| Q1 — Should `get-menu-security-key` be called on logout? | No — it should be removed. It is a login-only call that fetches menu roles/rights (page names, security key codes, routes). Calling it on logout is redundant and causes the JWT malformed error. |
| Q3 — Steps to Reproduce | Log in to Jan-IT → click Logout → observe Console and Network tab for the failing `get-menu-security-key` API call |
| Q4 — Does logout complete despite the error? | Yes — logout completes successfully. The error is console/log noise only. |
| Q5 — Is the error user-facing? | No — console and network tab only. No visible error message shown to the user. |
| Q6 — Reproducible in Demo/QA? | Yes — reproducible in Demo/QA Testing, Staging, and Production. |

---

### Non-Functional Requirements

| Area | Finding |
|---|---|
| Security | The root cause is a redundant API call firing at logout with a by-then-invalidated token. Removing the call eliminates the security key endpoint receiving malformed tokens. Dev should confirm no other security-sensitive calls are made with stale tokens during logout. |
| Audit Logging | Post-fix, the `IDX12709` error should disappear entirely from Production, Staging, and Demo/QA logs. QA should verify the error no longer appears in console or network tab after deployment. |
| Monitoring | Post-fix verification should confirm zero occurrences of the `IDX12709` error in all three environments. |

---

### UI Automation Readiness Notes

| Item | Detail |
|---|---|
| data-testid attributes required | Logout button (`logout-btn` — to be confirmed with dev) |
| Test data needed | Any active user account with a valid session in Demo/QA Testing environment |
| Environment dependencies | Bug is reproducible in Demo/QA Testing — fix can be validated there. No Production testing required for QA sign-off. |
| Mobile flag | Not applicable — Internal Portal only |

---

---

## Phase 2 — Manual Test Cases

**Generated:** June 13, 2026
**Ticket:** JANIT-6956
**Sprint:** Sprint 75 - Bugs + Stakeholder
**Total Cases:** 8
**Assignee:** Abdul Basit

### Jira Test Case IDs

| Jira ID | Test Case Title |
|---|---|
| JANIT-8819 | Verify get-menu-security-key API is NOT called during logout |
| JANIT-8820 | Verify no IDX12709 JWT error appears in console or network tab on logout |
| JANIT-8821 | Verify logout completes successfully and user is redirected to login screen |
| JANIT-8822 | Verify get-menu-security-key API is still called correctly on login after fix |
| JANIT-8823 | Verify login returns full menu roles and rights payload after fix |
| JANIT-8824 | Verify get-menu-security-key is not called during session-expiry auto-logout |
| JANIT-8825 | Verify rapid double-click on Logout does not trigger get-menu-security-key API call |
| JANIT-8826 | Verify no other logout API calls use a stale or expired token |

---

### Final QA Verdict

**Score:** 7/10
**Status:** ⚠️ Ready with Minor Clarifications
**Justification:** The fix scope is clearly defined — remove the `get-menu-security-key` call from the logout flow, a low-risk, targeted code change. The bug is non-blocking (logout completes successfully) but causes persistent error noise across all three environments. The primary regression risk is the login flow — the same API must remain functional at login, and the fix must not accidentally suppress the login-time call. Steps to Reproduce are confirmed. All critical gaps are resolved.

---

## Phase 3 — Playwright-BDD Automation

**Generated:** June 15, 2026
**Ticket:** JANIT-6956
**Sprint:** Sprint 75 - Bugs + Stakeholder
**Total Automated:** 8 test cases

### Files Generated

**Feature files:**
- features/JANIT-6956_JANIT-8819.feature
- features/JANIT-6956_JANIT-8820.feature
- features/JANIT-6956_JANIT-8821.feature
- features/JANIT-6956_JANIT-8822.feature
- features/JANIT-6956_JANIT-8823.feature
- features/JANIT-6956_JANIT-8824.feature
- features/JANIT-6956_JANIT-8825.feature
- features/JANIT-6956_JANIT-8826.feature

**Step definitions:**
- step-definitions/JANIT-6956_JANIT-8819.steps.ts
- step-definitions/JANIT-6956_JANIT-8820.steps.ts
- step-definitions/JANIT-6956_JANIT-8821.steps.ts
- step-definitions/JANIT-6956_JANIT-8822.steps.ts
- step-definitions/JANIT-6956_JANIT-8823.steps.ts
- step-definitions/JANIT-6956_JANIT-8824.steps.ts
- step-definitions/JANIT-6956_JANIT-8825.steps.ts
- step-definitions/JANIT-6956_JANIT-8826.steps.ts

**Framework files (created on first run only):**
- fixtures/test.fixture.ts
- global-setup/auth.setup.ts
- playwright.config.ts (updated)
- package.json (updated)

### Coverage

| Jira Test Case ID | Test Case Title | Label | Automated |
|---|---|---|---|
| JANIT-8819 | Verify get-menu-security-key API is NOT called during logout | Positive | ✅ |
| JANIT-8820 | Verify no IDX12709 JWT error appears in console or network tab on logout | Positive | ✅ |
| JANIT-8821 | Verify logout completes successfully and user is redirected to login screen | Positive | ✅ |
| JANIT-8822 | Verify get-menu-security-key API is still called correctly on login after fix | Positive | ✅ |
| JANIT-8823 | Verify login returns full menu roles and rights payload after fix | Positive | ✅ |
| JANIT-8824 | Verify get-menu-security-key is not called during session-expiry auto-logout | Edge Case | ✅ |
| JANIT-8825 | Verify rapid double-click on Logout does not trigger get-menu-security-key API call | Edge Case | ✅ |
| JANIT-8826 | Verify no other logout API calls use a stale or expired token | Edge Case | ✅ |

### TODOs for QA

- **JANIT-8819.steps.ts** — `logout-btn`: confirm logout button data-testid with dev
- **JANIT-8820.steps.ts** — `logout-btn`: confirm logout button data-testid with dev
- **JANIT-8821.steps.ts** — `logout-btn`, `login-form`: confirm data-testids with dev; confirm login URL path (e.g. /login)
- **JANIT-8822.steps.ts** — `email`, `password`, `login-btn`: confirm login form data-testids with dev; confirm login URL path; confirm exact response shape of get-menu-security-key payload
- **JANIT-8823.steps.ts** — `nav-menu`, `nav-menu-item`: confirm navigation menu data-testids with dev; confirm test user with known roles exists in Demo/QA; confirm accessible routes
- **JANIT-8824.steps.ts** — confirm session timeout value in Demo/QA Testing; confirm method to mock session expiry; confirm login URL path
- **JANIT-8825.steps.ts** — `logout-btn`: confirm data-testid with dev; confirm login URL path
- **JANIT-8826.steps.ts** — `logout-btn`: confirm data-testid with dev

### Run Commands

```bash
# Install playwright-bdd (first time only)
npm install playwright-bdd --save-dev

# Run all test cases for this ticket
npx bddgen && npx playwright test --grep "JANIT-6956"

# Run a specific test case
npx bddgen && npx playwright test JANIT-6956_JANIT-8819

# Run all BDD tests
npm run bdd:test

# View HTML report
npm run bdd:report
```
