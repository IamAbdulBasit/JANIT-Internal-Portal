import { Page } from '@playwright/test';
import { TIMEOUTS } from '@test-data/constants';

export class WorkOrderListPage {
  constructor(private page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto('/work-order/list-work-orders');
  }

  /** Used by JANIT-8804 tests — note the plural 'work-orders' route */
  async gotoWorkOrders(): Promise<void> {
    await this.page.goto('/work-orders/list-work-orders/');
  }

  async waitForLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  async searchById(id: string): Promise<void> {
    const field = this.page.getByRole('textbox', { name: 'IDs (comma delimited)' });
    await field.click();
    await field.fill(id);
    await this.page.getByTestId('search-button').click();
  }

  /**
   * Clicks the WO number link at the given row index and returns the popup Page.
   * Waits for the popup to reach networkidle before returning.
   */
  async openWorkOrder(rowIndex = 0): Promise<Page> {
    const popupPromise = this.page.waitForEvent('popup', { timeout: TIMEOUTS.popup });
    await this.page.getByTestId(`wo-number-link-row-${rowIndex}`).click();
    const popup = await popupPromise;
    await popup.waitForLoadState('networkidle');
    return popup;
  }
}
