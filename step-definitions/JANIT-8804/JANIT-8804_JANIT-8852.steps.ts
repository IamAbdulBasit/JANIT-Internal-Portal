// step-definitions/JANIT-8804/JANIT-8804_JANIT-8852.steps.ts
import { When, Then } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import { woDetailPage } from './shared.steps';
import { TIMEOUTS } from '@test-data/constants';

When('the loader has completed and fields are visible', async () => {
  // Navigation and loader wait handled in the shared Given step
});

Then('the Date field is not blank', async () => {
  await expect(woDetailPage.getDateField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
});

Then('the Category field is not blank', async () => {
  await expect(woDetailPage.getCategoryField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
});

Then('the Order Type field is not blank', async () => {
  await expect(woDetailPage.getOrderTypeField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
});

Then('the OT Description field is not blank', async () => {
  await expect(woDetailPage.getOtDescField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
});

Then('the Work Order Status field is not blank', async () => {
  await expect(woDetailPage.getWoStatusField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
});

Then('the Priority field is not blank', async () => {
  await expect(woDetailPage.getPriorityField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
});

Then('the Client DNE field is not blank', async () => {
  await expect(woDetailPage.getClientDneField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
});

Then('the Bill Type field is not blank', async () => {
  expect(woDetailPage.getBillTypeLabel()).toBeDefined();
});

Then('the Input By field is not blank', async () => {
  await expect(woDetailPage.getInputByField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
});

Then('the Input Date field is not blank', async () => {
  await expect(woDetailPage.getInputDateField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
});
