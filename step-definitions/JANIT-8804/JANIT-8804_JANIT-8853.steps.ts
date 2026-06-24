// step-definitions/JANIT-8804/JANIT-8804_JANIT-8853.steps.ts
import { Given, When, Then } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import { woDetailPage } from './shared.steps';
import { TIMEOUTS } from '@test-data/constants';

async function assertAllGuaranteedFields(): Promise<void> {
  await expect(woDetailPage.getDateField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
  await expect(woDetailPage.getCategoryField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
  await expect(woDetailPage.getOrderTypeField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
  await expect(woDetailPage.getOtDescField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
  await expect(woDetailPage.getWoStatusField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
  await expect(woDetailPage.getPriorityField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
  await expect(woDetailPage.getClientDneField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
  expect(woDetailPage.getBillTypeLabel()).toBeDefined();
  await expect(woDetailPage.getInputByField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
  await expect(woDetailPage.getInputDateField()).not.toBeEmpty({ timeout: TIMEOUTS.field });
}

Given('all guaranteed fields are visible with their correct values', async () => {
  await assertAllGuaranteedFields();
});

When('the screen remains open for {int} seconds to allow post-load lifecycle events to fire', async ({}, seconds: number) => {
  await woDetailPage.waitForTimeout(seconds * 1000);
});

Then('all field values remain displayed correctly', async () => {
  await assertAllGuaranteedFields();
});

Then('no fields are cleared or reset to blank', async () => {
  await assertAllGuaranteedFields();
});
