// step-definitions/JANIT-8804/JANIT-8804_JANIT-8854.steps.ts
import { When, Then } from '@fixtures/test.fixture';
import { expect } from '@fixtures/test.fixture';
import { woDetailPage } from './shared.steps';
import { TIMEOUTS } from '@test-data/constants';

When('the user clicks Update without changing any field', async () => {
  await woDetailPage.getUpdateButton().click();
});

Then('no required field validation errors are displayed', async () => {
  await expect(woDetailPage.getDateField()).not.toHaveAttribute('aria-invalid', 'true', { timeout: TIMEOUTS.shortField });
  await expect(woDetailPage.getOrderTypeField()).not.toHaveAttribute('aria-invalid', 'true');
  await expect(woDetailPage.getOtDescField()).not.toHaveAttribute('aria-invalid', 'true');
  await expect(woDetailPage.getWoStatusField()).not.toHaveAttribute('aria-invalid', 'true');
  await expect(woDetailPage.getPriorityField()).not.toHaveAttribute('aria-invalid', 'true');
  await expect(woDetailPage.getClientDneField()).not.toHaveAttribute('aria-invalid', 'true');
  await expect(woDetailPage.getInputByField()).not.toHaveAttribute('aria-invalid', 'true');
  await expect(woDetailPage.getInputDateField()).not.toHaveAttribute('aria-invalid', 'true');
});

Then('the update completes successfully', async () => {
  await expect(woDetailPage.getUpdateButton()).not.toBeDisabled({ timeout: TIMEOUTS.field });
  await expect(woDetailPage.getOrderTypeField()).not.toHaveAttribute('aria-invalid', 'true');
});
