import { Given, When, Then, Before } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import {
  captureRequests,
  captureConsoleErrors,
  hasRequestMatching,
  hasConsoleErrorMatching,
} from '@utils/network';
import { API_FRAGMENTS, ERROR_STRINGS } from '@test-data/constants';

let capturedAutoLogoutRequests: string[] = [];
let autoLogoutConsoleErrors: string[] = [];

Before(async ({ page, context }) => {
  capturedAutoLogoutRequests = captureRequests(context);
  autoLogoutConsoleErrors = captureConsoleErrors(page);
});

Given('the user has an active session on the Internal Portal that is approaching expiry', async ({ workOrderListPage }) => {
  await workOrderListPage.goto();
  await workOrderListPage.waitForLoad();
});

Given('the user is idle allowing the session to expire naturally', async ({ page }) => {
  await page.evaluate(() => {
    const expiredToken = 'eyJraWQiOiJXY2RHdnMvTWh1ZFk3Vk10bFpjWFRzV0RzMjdsRW9za1p0RFRBQU0xY1JjPSIsImFsZyI6IlJTMjU2In0.eyJhdF9oYXNoIjoiT2h4b3FRNTAxbVZWeWJ6NUtYSldSUSIsInN1YiI6Ijc2YjQzNzg5LTViZDQtNDEwNy1hZmE1LTg4MjZkOTZkODA0MCIsImNvZ25pdG86Z3JvdXBzIjpbIkFkbWluIiwidXMtZWFzdC0xX2hkaDZaanFRY19URkctU1NPLUpBTklUIl0sImVtYWlsX3ZlcmlmaWVkIjpmYWxzZSwiU2VjdXJpdHlLZXlzIjoiWlp8aWl8QUF8VlZ8UFB8UlJ8TU18dzJ8aTJ8YTV8cjJ8cjN8cjR8cjV8bTF8bTJ8bTN8bTR8YzF8dTJ8dzd8dzh8aTV8dTN8cDN8eTF8dzl8dzN8bTV8YTZ8djJ8d2F8djN8d2J8ZDF8d2N8d2R8d2V8U1N8R0F8Vk1BfFJIfFZFfFJNQXxWQ1B8RVZ8RUFFfFZFVHxETUF8QUlXfFNGUHxRUFJ8RUF8QVBSfFZQUnxWQkl8QVBSfFZQUnxWQkl8R1NVfEZPSXxDSUR8Vk5EIiwiaXNzIjoiaHR0cHM6Ly9jb2duaXRvLWlkcC51cy1lYXN0LTEuYW1hem9uYXdzLmNvbS91cy1lYXN0LTFfaGRoNlpqcVFjIiwiY29nbml0bzp1c2VybmFtZSI6IlRGRy1TU08tSkFOSVRfYmFzaXQuZEBkcGxpdC5jb20iLCJub25jZSI6Imd6QTFHdC1vUklfNlhIRUFoa1Bna2x3V0p2VnhITklBbU1RTW5zM0tTamdKTHhkUTY2ZDMwc0hUMm9pMVNNZjhNRFZNVGRtOC1xZ2dPcXEyQTJqZV9lRmphVU1qb3dsWFQza25fWmVRank5NzdBeVRtUUw0YTRsSFVaRkJXdHJ2Y3I4YVpDNGpDYjR2MmxkNmc3alUxaHRVTnJuazFybF9Vc250Nm11eVhWVSIsImF1ZCI6IjQ0M3JnbWkzY3Y2bTBodjR2MDA4ZXF2MTBiIiwiaWRlbnRpdGllcyI6W3siZGF0ZUNyZWF0ZWQiOiIxNjk4MDM1MTM3MjA0IiwidXNlcklkIjoiYmFzaXQuZEBkcGxpdC5jb20iLCJwcm92aWRlck5hbWUiOiJURkctU1NPLUpBTklUIiwicHJvdmlkZXJUeXBlIjoiU0FNTCIsImlzc3VlciI6Imh0dHBzOi8vc3RzLndpbmRvd3MubmV0LzI2ZjU1MDAyLTZiMzYtNDJmNS1iOGI1LTk5MTBkNDA0YTM1NS8iLCJwcmltYXJ5IjoidHJ1ZSJ9XSwidG9rZW5fdXNlIjoiaWQiLCJVc2VySWQiOiIxMDAyMDYiLCJhdXRoX3RpbWUiOjE3ODE3ODIwNDgsImV4cCI6MTc4MTgzMjQ0OCwiaWF0IjoxNzgxNzgyMDQ4LCJqdGkiOiI2MzMyZmI5OS1hMGNiLTQ1ZTUtOWQ1ZC0zMzMyZDViODgxY2IiLCJlbWFpbCI6ImJhc2l0LmRAZHBsaXQuY29tIn0.nFfCLmGlHAV8nTpJJBr4DnudnhJaKb8rVV40OEarFVk9enspeGuNkmSRPpfEk1cKCSVi0vkNn3L4XH2QnP3iUcBlBov4m0b1OcfKB87OZDCFy-CGSWjrTWLsHL_dhWS5wtN2Q6wBkz09FGEkBAVwz2zFNhXuS3qqrz1_imtb0apJBqvvHXn1Ax03DN4rYgA-lluhglTZdqFO66dy2QsDzHsBlCl925za0U-b5euvIyUlHnqHd0af5I63ITYc694lT91un6p08YJiCCKcY4VOevyklqeaFLcUkJkp_qCqhL2_92cGTw14babWG3mW0WxAE9IVD7mpqF38fFlNSLPt7g';

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.includes('.idToken') || key.includes('.accessToken'))) {
        localStorage.setItem(key, expiredToken);
      }
    }
  });
});

When('the session expiry triggers an automatic logout', async ({ page }) => {
  await page.goto('/work-order/list-work-orders');
  await page.waitForURL(/\/login/, { timeout: 30000 });
});

Then('no request to get-menu-security-key appears in the network tab during auto-logout', async () => {
  console.log('Captured Auto-Logout Request URLs:', capturedAutoLogoutRequests);
  expect(hasRequestMatching(capturedAutoLogoutRequests, API_FRAGMENTS.menuSecurityKey)).toBe(false);
});

Then('no IDX12709 error appears in the browser console during auto-logout', async () => {
  expect(
    hasConsoleErrorMatching(autoLogoutConsoleErrors, ERROR_STRINGS.idx12709, ERROR_STRINGS.jwtMalformed)
  ).toBe(false);
});

Then('the user is redirected to the login screen after session expiry', async ({ page }) => {
  await expect(page).toHaveURL(/\/login/);
});
