import { Given, When, Then } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import { capturePageRequests, hasRequestMatching } from '@utils/network';
import { API_FRAGMENTS } from '@test-data/constants';

let doubleClickRequestUrls: string[] = [];

Given('the user has an active authenticated session on the Internal Portal', async ({ workOrderListPage }) => {
  await workOrderListPage.goto();
  await workOrderListPage.waitForLoad();
});

Given('the Network tab is open to monitor requests during double-click logout', async () => {
  // Network monitoring starts in the When step, just before the double-click
});

When('the user double-clicks the Logout button rapidly', async ({ appHeaderPage, page }) => {
  await appHeaderPage.openUserMenu();
  const logoutItem = page.getByRole('menuitem', { name: 'Log out' });
  await logoutItem.waitFor({ state: 'visible', timeout: 10000 });

  // Start capturing requests only from this point forward
  doubleClickRequestUrls = capturePageRequests(page);

  await logoutItem.dblclick();
  await page.waitForLoadState('networkidle');
});

Then('no request to get-menu-security-key appears in the network tab after double-click logout', async () => {
  expect(hasRequestMatching(doubleClickRequestUrls, API_FRAGMENTS.menuSecurityKey)).toBe(false);
});

Then('logout completes successfully after the double-click', async ({ page }) => {
  await expect(page).toHaveURL(/\/login/);
});
