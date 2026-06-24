// step-definitions/JANIT-8804/JANIT-8804_JANIT-8858.steps.ts
import { Given, When, Then, test } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import { WorkOrderDetailPage } from '@pages/index';
import { WORK_ORDERS, TIMEOUTS } from '@test-data/constants';

let woDetailPage: WorkOrderDetailPage;

Given('the user navigates to the WO Information screen on WO 4017514 while the loader is active', async ({ page }) => {
  test.setTimeout(60000);

  const { WorkOrderListPage } = await import('@pages/index');
  const workOrderListPage = new WorkOrderListPage(page);
  await workOrderListPage.gotoWorkOrders();
  await workOrderListPage.searchById(WORK_ORDERS.standard);

  const popup = await workOrderListPage.openWorkOrder();
  woDetailPage = new WorkOrderDetailPage(popup);

  await woDetailPage.clickWoInformationTab(TIMEOUTS.tab);
});

When('the loader completes and the page becomes interactive', async () => {
  await woDetailPage.waitForLoaderToHide();
  await woDetailPage.waitForLoad();
});

Then('all WO Information fields load correctly after the loader completes', async () => {
  await expect(woDetailPage.getDateField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
  await expect(woDetailPage.getOrderTypeField()).not.toBeEmpty();
  await expect(woDetailPage.getOtDescField()).not.toBeEmpty();
  await expect(woDetailPage.getWoStatusField()).not.toBeEmpty();
  await expect(woDetailPage.getPriorityField()).not.toBeEmpty();
  await expect(woDetailPage.getClientDneField()).not.toBeEmpty();
  await expect(woDetailPage.getInputByField()).not.toBeEmpty();
  await expect(woDetailPage.getInputDateField()).not.toBeEmpty();
});

Then('no fields are blank or in an error state', async () => {
  await expect(woDetailPage.getOrderTypeField()).not.toBeEmpty();
  await expect(woDetailPage.getOtDescField()).not.toBeEmpty();
  await expect(woDetailPage.getWoStatusField()).not.toBeEmpty();
  await expect(woDetailPage.getPriorityField()).not.toBeEmpty();
  await expect(woDetailPage.getDateField()).not.toBeEmpty();
  await expect(woDetailPage.getInputByField()).not.toBeEmpty();
  await expect(woDetailPage.getInputDateField()).not.toBeEmpty();
  await expect(woDetailPage.getNetworkErrorText()).not.toBeVisible();
});
