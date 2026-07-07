import { test as base } from 'playwright-bdd';
import { createBdd } from 'playwright-bdd';
import { Page } from '@playwright/test';
import { LoginPage, AppHeaderPage, WorkOrderListPage, WoNotesPage, WoDocumentsPage } from '@pages/index';

const test = base.extend<{
  unauthPage: Page;
  loginPage: LoginPage;
  unauthLoginPage: LoginPage;
  appHeaderPage: AppHeaderPage;
  workOrderListPage: WorkOrderListPage;
  woNotesPage: WoNotesPage;
  woDocumentsPage: WoDocumentsPage;
}>({
  /** An unauthenticated page context — no stored auth state */
  unauthPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: undefined });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  /** LoginPage bound to the authenticated page fixture */
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  /** LoginPage bound to the unauthenticated page fixture */
  unauthLoginPage: async ({ unauthPage }, use) => {
    await use(new LoginPage(unauthPage));
  },

  /** AppHeaderPage bound to the authenticated page fixture */
  appHeaderPage: async ({ page }, use) => {
    await use(new AppHeaderPage(page));
  },

  /** WorkOrderListPage bound to the authenticated page fixture */
  workOrderListPage: async ({ page }, use) => {
    await use(new WorkOrderListPage(page));
  },

  /** WoNotesPage bound to the authenticated page fixture */
  woNotesPage: async ({ page }, use) => {
    await use(new WoNotesPage(page));
  },

  /** WoDocumentsPage bound to the authenticated page fixture */
  woDocumentsPage: async ({ page }, use) => {
    await use(new WoDocumentsPage(page));
  },
});

export { test };
export { expect } from '@playwright/test';
export const { Given, When, Then, Before, After } = createBdd(test);
