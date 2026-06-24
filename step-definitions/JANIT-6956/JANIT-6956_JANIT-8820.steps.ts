import { Given, When, Then, Before } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import {
  captureConsoleErrors,
  captureEndpointFailures,
  hasConsoleErrorMatching,
} from '@utils/network';
import { API_FRAGMENTS, ERROR_STRINGS } from '@test-data/constants';

let consoleErrors: string[] = [];
let failedSecurityKeyCounter: { count: number } = { count: 0 };

Before(async ({ page, context }) => {
  consoleErrors = captureConsoleErrors(page);
  failedSecurityKeyCounter = captureEndpointFailures(context, `${API_FRAGMENTS.menuSecurityKey}-test`);
});

Given('the user has an active session on the Internal Portal with console error monitoring active', async ({ workOrderListPage }) => {
  await workOrderListPage.goto();
  await workOrderListPage.waitForLoad();
});

When('the user initiates logout from the Internal Portal', async ({ appHeaderPage, page }) => {
  await appHeaderPage.clickLogout();
  await page.waitForLoadState('networkidle');
});

Then('no IDX12709 JWT error appears in the browser console during logout', async () => {
  expect(
    hasConsoleErrorMatching(consoleErrors, ERROR_STRINGS.idx12709, ERROR_STRINGS.jwtMalformed)
  ).toBe(false);
});

Then('no failed get-menu-security-key response appears in the network tab during logout', async () => {
  expect(failedSecurityKeyCounter.count).toBe(0);
});
