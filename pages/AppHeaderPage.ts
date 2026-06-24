import { Page } from '@playwright/test';

export class AppHeaderPage {
  constructor(private page: Page) {}

  async openUserMenu(): Promise<void> {
    await this.page.getByRole('button').nth(1).click();
  }

  async clickLogoutMenuItem(): Promise<void> {
    await this.page.getByRole('menuitem', { name: 'Log out' }).click();
  }

  /** Opens the user menu and clicks Log out. Does NOT wait for navigation — caller controls that. */
  async clickLogout(): Promise<void> {
    await this.openUserMenu();
    await this.clickLogoutMenuItem();
  }

  /** Opens the user menu then double-clicks Log out to simulate rapid double-click. */
  async doubleClickLogout(): Promise<void> {
    await this.openUserMenu();
    const logoutItem = this.page.getByRole('menuitem', { name: 'Log out' });
    await logoutItem.waitFor({ state: 'visible', timeout: 10000 });
    await logoutItem.dblclick();
  }

  async waitForNetworkIdle(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }
}
