import { Page, Locator } from '@playwright/test';
import { TIMEOUTS } from '@test-data/constants';

export const LOADER_SELECTOR = '.MuiBackdrop-root > .MuiCircularProgress-root > .MuiCircularProgress-svg';

export class WorkOrderDetailPage {
  private pendingRouteResolve: (() => void) | null = null;

  constructor(private page: Page) {}

  // ── Navigation & Loader ──────────────────────────────────────────────────

  async clickWoInformationTab(timeout = TIMEOUTS.tab): Promise<void> {
    await this.page.getByTestId('wo-information-tab').click({ timeout });
  }

  async waitForLoaderToHide(timeout = TIMEOUTS.loaderHide): Promise<void> {
    await this.page.locator(LOADER_SELECTOR).waitFor({ state: 'hidden', timeout }).catch(() => {});
  }

  async waitForLoad(timeout = TIMEOUTS.networkIdle): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout }).catch(() => {});
  }

  async waitForTimeout(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }

  // ── Route Interception ────────────────────────────────────────────────────

  /**
   * Intercepts all XHR/fetch calls and holds them until releaseApiCalls() is called.
   * Use this to keep the loader visible so you can assert against it.
   */
  async interceptAndHoldApiCalls(): Promise<void> {
    await this.page.route('**/*', async (route) => {
      const resourceType = route.request().resourceType();
      if (resourceType === 'xhr' || resourceType === 'fetch') {
        await new Promise<void>(resolve => { this.pendingRouteResolve = resolve; });
      }
      try {
        await route.continue();
      } catch {
        // Route already handled (navigation aborted/redirected)
      }
    });
  }

  /** Releases held API calls after interceptAndHoldApiCalls(). */
  releaseApiCalls(): void {
    if (this.pendingRouteResolve) {
      this.pendingRouteResolve();
      this.pendingRouteResolve = null;
    }
  }

  async unrouteAll(): Promise<void> {
    await this.page.unroute('**/*');
  }

  /** Aborts the get-work-order-information-by-order-num route to simulate API failure. */
  async abortWoInfoRoute(): Promise<void> {
    await this.page.route('**/get-work-order-information-by-order-num/**', (route) => route.abort());
  }

  // ── Field Accessors ───────────────────────────────────────────────────────

  getDateField(): Locator {
    return this.page.getByRole('textbox', { name: 'Date', exact: true });
  }

  getCategoryField(): Locator {
    return this.page.getByRole('combobox', { name: 'Category Order Type OT' });
  }

  getOrderTypeField(): Locator {
    return this.page.locator('input[name="orderType"]');
  }

  getOtDescField(): Locator {
    return this.page.locator('input[name="otDesc"]');
  }

  getWoStatusField(): Locator {
    return this.page.locator('input[name="woStatus"]');
  }

  getPriorityField(): Locator {
    return this.page.locator('input[name="priority"]');
  }

  getClientDneField(): Locator {
    return this.page.getByRole('spinbutton', { name: 'Client DNE' });
  }

  getBillTypeLabel(): Locator {
    return this.page.locator('label').filter({ hasText: 'Bill Type *' });
  }

  getInputByField(): Locator {
    return this.page.getByRole('textbox', { name: 'Input By' });
  }

  getInputDateField(): Locator {
    return this.page.getByRole('textbox', { name: 'Input Date' });
  }

  getTptStatusField(): Locator {
    return this.page.locator('input[name="tptStatus"]');
  }

  getConfirmationField(): Locator {
    return this.page.locator('input[name="confirmation"]');
  }

  getCallerField(): Locator {
    return this.page.locator('input[name="caller"]');
  }

  // ── Action Elements ───────────────────────────────────────────────────────

  getUpdateButton(): Locator {
    return this.page.getByTestId('wo-information-update-button');
  }

  getWoInformationTab(): Locator {
    return this.page.getByTestId('wo-information-tab');
  }

  getNavigation(): Locator {
    return this.page.getByRole('navigation');
  }

  getNetworkErrorText(): Locator {
    return this.page.getByText('Network Error');
  }

  getTabs(): Locator {
    return this.page.getByRole('tab');
  }

  getLoader(): Locator {
    return this.page.locator(LOADER_SELECTOR);
  }
}
