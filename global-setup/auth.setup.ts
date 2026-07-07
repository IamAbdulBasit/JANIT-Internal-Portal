import { chromium, FullConfig } from '@playwright/test';
import { env } from '@utils/env';
import { LoginPage } from '@pages/index';

async function globalSetup(config: FullConfig) {
  const baseURL = (config.projects[0].use.baseURL ?? env.baseUrl).replace(/\/$/, '');

  const browser = await chromium.launch({ headless: env.headless });
  const page = await browser.newPage();

  const loginPage = new LoginPage(page);
  await loginPage.gotoFull(baseURL);
  await loginPage.clickLoginWithAD();
  await loginPage.fillEmail(env.testEmail);
  await loginPage.fillPassword(env.testPassword);
  await loginPage.clickStaySignedIn();

  await page.waitForURL('**/work-order/list-work-orders', { timeout: 30000 });
  await page.context().storageState({ path: 'auth.json' });
  await browser.close();
}

export default globalSetup;
