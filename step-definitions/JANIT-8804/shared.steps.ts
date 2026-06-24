// step-definitions/JANIT-8804/shared.steps.ts
// Shared navigation step and WorkOrderDetailPage instance used by JANIT-8852 and JANIT-8853.
import { Given, test } from '@fixtures/test.fixture';
import { WorkOrderDetailPage } from '@pages/index';
import { WORK_ORDERS } from '@test-data/constants';

export let woDetailPage: WorkOrderDetailPage;

Given('the user is on the WO Information screen for WO 4017514 with the loader complete', async ({ page }) => {
  test.setTimeout(60000);

  const { WorkOrderListPage } = await import('@pages/index');
  const workOrderListPage = new WorkOrderListPage(page);
  await workOrderListPage.gotoWorkOrders();
  await workOrderListPage.searchById(WORK_ORDERS.standard);

  const popup = await workOrderListPage.openWorkOrder();
  woDetailPage = new WorkOrderDetailPage(popup);

  await woDetailPage.clickWoInformationTab();
  await woDetailPage.waitForLoaderToHide();
  await woDetailPage.waitForLoad();
});
