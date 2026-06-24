import { Given, When, Then } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import { Response } from '@playwright/test';
import { env } from '@utils/env';
import { API_FRAGMENTS, TIMEOUTS } from '@test-data/constants';
import { MenuSecurityKeyResponse } from '@api-types/api';

let menuSecurityKeyResponse: Response | null = null;

Given('the user is on the Jan-IT Internal Portal login screen with network monitoring enabled', async ({ unauthLoginPage, unauthPage }) => {
  await unauthLoginPage.goto();
  await unauthLoginPage.clickLoginWithAD();
  await unauthPage.locator('input[name="loginfmt"]').waitFor({ state: 'visible', timeout: TIMEOUTS.mssoVisible });
});

When('the user submits valid credentials to log in', async ({ unauthLoginPage, unauthPage }) => {
  // Register the listener BEFORE triggering the action that causes the response
  const responsePromise = unauthPage.waitForResponse(
    (response) => response.url().includes(API_FRAGMENTS.menuSecurityKey),
    { timeout: TIMEOUTS.networkIdle }
  );

  await unauthLoginPage.fillEmail(env.testEmail);
  await unauthLoginPage.fillPassword(env.testPassword);
  await unauthLoginPage.clickStaySignedIn();

  menuSecurityKeyResponse = await responsePromise;
});

Then('a request to get-menu-security-key is made during the login flow', async () => {
  expect(menuSecurityKeyResponse).not.toBeNull();
  expect(menuSecurityKeyResponse!.url()).toContain(API_FRAGMENTS.menuSecurityKey);
});

Then('the get-menu-security-key API returns a successful response with status 200', async () => {
  expect(menuSecurityKeyResponse!.status()).toBe(200);
});

Then('the response contains a valid menu roles and rights payload', async () => {
  const body: MenuSecurityKeyResponse = await menuSecurityKeyResponse!.json();
  expect(body.success).toBe(true);
  expect(body).toHaveProperty('securityKeys');
  expect(Array.isArray(body.securityKeys)).toBe(true);
  expect(body.securityKeys.length).toBeGreaterThan(0);
});
