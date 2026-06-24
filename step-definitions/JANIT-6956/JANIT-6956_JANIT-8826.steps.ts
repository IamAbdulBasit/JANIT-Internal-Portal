import { Given, When, Then, Before } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import { captureFailedResponses, FailedApiCall, ResponseBodyCapture } from '@utils/network';
import { ERROR_STRINGS } from '@test-data/constants';

let failedLogoutApiCalls: FailedApiCall[] = [];
let logoutResponseBodies: ResponseBodyCapture[] = [];

Before(async ({ context }) => {
  const captured = captureFailedResponses(context);
  failedLogoutApiCalls = captured.failedCalls;
  logoutResponseBodies = captured.jwtErrorBodies;
});

Given('the user has a valid active Internal Portal session with network monitoring enabled', async ({ workOrderListPage }) => {
  await workOrderListPage.goto();
  await workOrderListPage.waitForLoad();
});

When('the user clicks Logout to initiate the logout flow', async ({ appHeaderPage, page }) => {
  await appHeaderPage.clickLogout();
  await page.waitForLoadState('networkidle');
});

Then('all API calls made during the logout sequence return successful responses', async () => {
  const serverErrors = failedLogoutApiCalls.filter(({ status }) => status >= 500 && status < 600);
  expect(serverErrors).toHaveLength(0);
});

Then('no API call in the logout sequence receives a JWT-related error', async () => {
  const jwtErrors = logoutResponseBodies.filter(
    ({ bodyText }) =>
      bodyText.includes(ERROR_STRINGS.idx12709) || bodyText.includes(ERROR_STRINGS.jwtMalformed)
  );
  expect(jwtErrors).toHaveLength(0);
});
