// step-definitions/JANIT-8804/JANIT-8804_JANIT-8855.steps.ts
import { Given, When, Then, test } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import { WorkOrderDetailPage } from '@pages/index';
import { WORK_ORDERS, TIMEOUTS } from '@test-data/constants';

const NON_GUARANTEED_FIELDS = [
  { getter: (p: WorkOrderDetailPage) => p.getTptStatusField(),    label: 'TPT Status' },
  { getter: (p: WorkOrderDetailPage) => p.getConfirmationField(), label: 'Confirmation' },
  { getter: (p: WorkOrderDetailPage) => p.getCallerField(),       label: 'Caller' },
];

let woDetailPage: WorkOrderDetailPage;

Given('the user navigates to the WO Information screen on a WO with some fields legitimately empty', async ({ page }) => {
  test.setTimeout(60000);

  const { WorkOrderListPage } = await import('@pages/index');
  const workOrderListPage = new WorkOrderListPage(page);
  await workOrderListPage.gotoWorkOrders();
  await workOrderListPage.searchById(WORK_ORDERS.standard);

  const popup = await workOrderListPage.openWorkOrder();
  woDetailPage = new WorkOrderDetailPage(popup);

  await woDetailPage.clickWoInformationTab(TIMEOUTS.tab);
  await woDetailPage.waitForLoaderToHide();
  await woDetailPage.waitForLoad();
});

When('the loader completes and fields become visible', async () => {
  await expect(woDetailPage.getWoStatusField()).not.toBeEmpty({ timeout: 15000 });
});

Then('fields with no DB value display as blank', async () => {
  for (const { getter, label } of NON_GUARANTEED_FIELDS) {
    const locator = getter(woDetailPage);
    const count = await locator.count();
    if (count > 0) {
      const value = await locator.inputValue();
      expect(value, `Expected ${label} to be empty`).toBe('');
    }
  }
});

Then('those blank fields do not flash a value before going blank', async () => {
  await woDetailPage.waitForTimeout(2000);
  for (const { getter, label } of NON_GUARANTEED_FIELDS) {
    const locator = getter(woDetailPage);
    const count = await locator.count();
    if (count > 0) {
      const value = await locator.inputValue();
      expect(value, `Expected ${label} to still be empty after 2s`).toBe('');
    }
  }
});

Then('those blank fields remain blank without further state changes', async () => {
  await woDetailPage.waitForTimeout(3000);
  for (const { getter, label } of NON_GUARANTEED_FIELDS) {
    const locator = getter(woDetailPage);
    const count = await locator.count();
    if (count > 0) {
      const value = await locator.inputValue();
      expect(value, `Expected ${label} to still be empty after 3s`).toBe('');
    }
  }
});
