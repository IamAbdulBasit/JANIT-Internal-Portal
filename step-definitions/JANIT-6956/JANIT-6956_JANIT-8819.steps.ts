import { Given, When, Then } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import { captureRequests, hasRequestMatching } from '@utils/network';
import { API_FRAGMENTS } from '@test-data/constants';

let capturedRequestUrls: string[] = [];

Given('the user has an active authenticated session on the Internal Portal with network monitoring enabled', async ({ workOrderListPage }) => {
  await workOrderListPage.goto();
  await workOrderListPage.waitForLoad();
});

When('the user clicks the Logout button', async ({ appHeaderPage, page, context }) => {
  await appHeaderPage.openUserMenu();
  await appHeaderPage.clickLogoutMenuItem();

  // Register listener after menu click but before networkidle so we capture
  // any requests fired during the post-logout navigation phase
  capturedRequestUrls = captureRequests(context);
  await page.waitForLoadState('networkidle');
});

Then('no API call to get-menu-security-key is made during the logout flow', async () => {
  expect(hasRequestMatching(capturedRequestUrls, API_FRAGMENTS.menuSecurityKey)).toBe(false);
});
