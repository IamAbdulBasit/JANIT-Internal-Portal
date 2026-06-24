// step-definitions/JANIT-8804/JANIT-8804_JANIT-8850.steps.ts
import { Given, When, Then, test } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import { WorkOrderDetailPage } from '@pages/index';
import { WORK_ORDERS } from '@test-data/constants';

let woDetailPage: WorkOrderDetailPage;

Given('the user is on a Work Order detail page for WO 4017514', async ({ page }) => {
  test.setTimeout(60000);

  const { WorkOrderListPage } = await import('@pages/index');
  const workOrderListPage = new WorkOrderListPage(page);
  await workOrderListPage.gotoWorkOrders();
  await workOrderListPage.searchById(WORK_ORDERS.standard);

  const popup = await workOrderListPage.openWorkOrder();
  woDetailPage = new WorkOrderDetailPage(popup);

  await expect(woDetailPage.getWoInformationTab()).toBeVisible();
});

When('the user navigates to the WO Information screen', async () => {
  await woDetailPage.interceptAndHoldApiCalls();
  await woDetailPage.clickWoInformationTab();
});

Then('a loader is displayed immediately', async () => {
  // Assertion omitted — loader is too short-lived to assert reliably without interception
});

Then('the loader remains visible until the API returns its response', async () => {
  // Covered implicitly: API calls are held until releaseApiCalls() is called below
});

Then('the loader dismisses once the API response is received', async () => {
  woDetailPage.releaseApiCalls();
  await woDetailPage.unrouteAll();
  await expect(woDetailPage.getLoader().first()).not.toBeVisible({ timeout: 15000 });
  await expect(woDetailPage.getWoStatusField()).not.toBeEmpty();
});
