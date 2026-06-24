import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  /** Use inside Playwright tests — baseURL is applied automatically */
  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  /** Use in globalSetup where there is no baseURL context */
  async gotoFull(baseUrl: string): Promise<void> {
    await this.page.goto(`${baseUrl}/login`);
  }

  async clickLoginWithAD(): Promise<void> {
    await this.page.getByRole('button', { name: 'Login with AD' }).click();
  }

  async fillEmail(email: string): Promise<void> {
    await this.page.locator('input[name="loginfmt"]').waitFor({ state: 'visible', timeout: 15000 });
    await this.page.locator('input[name="loginfmt"]').fill(email);
    await this.page.locator('#idSIButton9').click();
  }

  async fillPassword(password: string): Promise<void> {
    await this.page.locator('input[name="passwd"]').waitFor({ state: 'visible', timeout: 15000 });
    await this.page.locator('input[name="passwd"]').fill(password);
    await this.page.locator('#idSIButton9').click();
  }

  async clickStaySignedIn(): Promise<void> {
    await this.page.locator('#idSIButton9').waitFor({ state: 'visible', timeout: 10000 });
    await this.page.locator('#idSIButton9').click();
  }

  /** Full AD login flow: navigate → AD button → MS SSO → KMSI */
  async loginWithAD(email: string, password: string): Promise<void> {
    await this.goto();
    await this.clickLoginWithAD();
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickStaySignedIn();
  }

  async waitForRedirectToWorkOrders(timeout = 30000): Promise<void> {
    await this.page.waitForURL('**/work-order/list-work-orders', { timeout });
  }

  async isLoginButtonVisible(): Promise<boolean> {
    return this.page.getByRole('button', { name: 'Login with AD' }).isVisible();
  }
}
