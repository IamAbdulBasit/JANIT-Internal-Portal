import { Given, When, Then } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import { Response } from '@playwright/test';
import { env } from '@utils/env';
import { API_FRAGMENTS, TIMEOUTS } from '@test-data/constants';
import { MenuSecurityKeyResponse } from '@api-types/api';

let menuSecurityKeyResponse: Response | null = null;

Given('the user is on the Internal Portal login screen with known menu access rights', async ({ unauthLoginPage, unauthPage }) => {
  await unauthLoginPage.goto();
  await unauthLoginPage.clickLoginWithAD();
  await unauthPage.locator('input[name="loginfmt"]').waitFor({ state: 'visible', timeout: TIMEOUTS.mssoVisible });
});

When('the user logs in with valid credentials for a user with defined roles', async ({ unauthLoginPage, unauthPage }) => {
  await unauthLoginPage.fillEmail(env.testEmail);
  await unauthLoginPage.fillPassword(env.testPassword);
  await unauthLoginPage.clickStaySignedIn();

  const responsePromise = unauthPage.waitForResponse(
    (response) => response.url().includes(API_FRAGMENTS.menuSecurityKey),
    { timeout: TIMEOUTS.networkIdle }
  );

  menuSecurityKeyResponse = await responsePromise;
  await unauthPage.waitForURL('**/work-order/list-work-orders', { timeout: TIMEOUTS.networkIdle });
});

Then('the application navigation menu renders correctly after login', async ({ unauthPage }) => {
  await expect(unauthPage.getByRole('navigation')).toBeVisible();
});

Then('only the menu items the user has access rights to are displayed', async () => {
  expect(menuSecurityKeyResponse).not.toBeNull();
  expect(menuSecurityKeyResponse!.status()).toBe(200);

  const body: MenuSecurityKeyResponse = await menuSecurityKeyResponse!.json();
  expect(body.success).toBe(true);
  expect(body).toHaveProperty('securityKeys');
  expect(Array.isArray(body.securityKeys)).toBe(true);
  expect(body.securityKeys.length).toBeGreaterThan(0);
});

Then('the correct routes are accessible based on the user\'s security key codes', async ({ unauthPage }) => {
  await unauthPage.goto('/work-order/list-work-orders');
  await expect(unauthPage).not.toHaveURL(/\/login/);
});
