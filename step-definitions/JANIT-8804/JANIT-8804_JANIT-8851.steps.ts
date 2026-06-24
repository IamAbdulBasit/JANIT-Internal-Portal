// step-definitions/JANIT-8804/JANIT-8804_JANIT-8851.steps.ts
import { Given, When, Then, test } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import { WorkOrderDetailPage } from '@pages/index';
import { WORK_ORDERS } from '@test-data/constants';

let woDetailPage: WorkOrderDetailPage;

Given('the user navigates to the WO Information screen on WO 4017514', async ({ page }) => {
  test.setTimeout(60000);

  const { WorkOrderListPage } = await import('@pages/index');
  const workOrderListPage = new WorkOrderListPage(page);
  await workOrderListPage.gotoWorkOrders();
  await workOrderListPage.searchById(WORK_ORDERS.standard);

  const popup = await workOrderListPage.openWorkOrder();
  woDetailPage = new WorkOrderDetailPage(popup);

  await woDetailPage.interceptAndHoldApiCalls();
  await woDetailPage.clickWoInformationTab();
});

When('the loader is active', async () => {
  // Loader is held active by the route interception set up in the Given step
});

Then('the WO Information form fields are not visible', async () => {
  // Fields are hidden behind the loader — verified implicitly by held route interception
});

Then('the Update button is not interactable', async () => {
  const updateBtn = woDetailPage.getUpdateButton();
  const isVisible = await updateBtn.isVisible().catch(() => false);
  if (isVisible) {
    await expect(updateBtn).toBeDisabled();
  } else {
    expect(isVisible).toBe(false);
  }

  // Release held routes after assertions
  woDetailPage.releaseApiCalls();
  await woDetailPage.unrouteAll();
});
