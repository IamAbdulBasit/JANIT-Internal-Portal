// step-definitions/JANIT-8804/JANIT-8804_JANIT-8856.steps.ts
import { Given, When, Then, Before, test } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import { WorkOrderDetailPage } from '@pages/index';
import { WORK_ORDERS, TIMEOUTS } from '@test-data/constants';

let woDetailPage: WorkOrderDetailPage;

Before({ tags: '@JANIT-8856' }, async () => {
  woDetailPage = undefined as unknown as WorkOrderDetailPage;
});

Given('the user has opened WO 4017514 but has not yet loaded the WO Information tab', async ({ page }) => {
  test.setTimeout(60000);

  const { WorkOrderListPage } = await import('@pages/index');
  const workOrderListPage = new WorkOrderListPage(page);
  await workOrderListPage.gotoWorkOrders();
  await workOrderListPage.searchById(WORK_ORDERS.standard);

  const popup = await workOrderListPage.openWorkOrder();
  woDetailPage = new WorkOrderDetailPage(popup);
});

When('the API call fails or times out', async () => {
  await woDetailPage.abortWoInfoRoute();
  await woDetailPage.clickWoInformationTab(TIMEOUTS.tab);
});

When('the loader is waiting for the API response that does not arrive', async () => {
  await woDetailPage.waitForTimeout(3000);
});

Then('the screen displays an appropriate error message or sustained loading state', async () => {
  await expect(woDetailPage.getNetworkErrorText()).toBeVisible({ timeout: TIMEOUTS.field });
});

Then('the WO Information fields remain hidden or empty', async () => {
  const guaranteedFields = [
    woDetailPage.getOrderTypeField(),
    woDetailPage.getOtDescField(),
    woDetailPage.getWoStatusField(),
    woDetailPage.getPriorityField(),
    woDetailPage.getDateField(),
    woDetailPage.getInputByField(),
    woDetailPage.getInputDateField(),
  ];
  for (const locator of guaranteedFields) {
    const count = await locator.count();
    if (count > 0) {
      const value = await locator.inputValue();
      expect(value).toBe('');
    }
  }
});

Then('clicking the Update button surfaces a Network Error', async () => {
  const updateBtn = woDetailPage.getUpdateButton();
  await expect(updateBtn).toBeVisible({ timeout: TIMEOUTS.shortField });
  await updateBtn.click();
  await expect(woDetailPage.getNetworkErrorText()).toBeVisible({ timeout: TIMEOUTS.field });
});
