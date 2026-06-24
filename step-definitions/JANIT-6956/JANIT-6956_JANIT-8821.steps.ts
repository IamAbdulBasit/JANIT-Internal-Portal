import { Given, When, Then } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';

Given('the user has an active authenticated Internal Portal session', async ({ workOrderListPage }) => {
  await workOrderListPage.goto();
  await workOrderListPage.waitForLoad();
});

When('the user clicks the Logout button to end the session', async ({ appHeaderPage, page }) => {
  await appHeaderPage.clickLogout();
  await page.waitForLoadState('networkidle');
});

Then('the user session is terminated and the user is redirected to the login screen', async ({ page }) => {
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByRole('button', { name: 'Login with AD' })).toBeVisible();
});

Then('the user cannot navigate back to an authenticated page without logging in again', async ({ page }) => {
  await page.goBack();
  await expect.poll(async () => {
    const currentUrl = page.url();
    return currentUrl === 'about:blank' || currentUrl.endsWith('/auth/login');
  }).toBe(true);
});
