// step-definitions/JANIT-8794/shared.steps.ts
// Shared navigation step, Page instances, and reused When/Then steps for all JANIT-8794
// TinyMCE underline tests. TC1 (JANIT-8794_TBD-1) and TC3 (JANIT-8794_TBD-3) share identical
// step wording ("adds a note with underlined text", "saved note content contains/does not
// contain a tag in place of the underline") — defined once here per the "shared steps" rule.
import { Given, When, Then, test, expect } from '@fixtures/test.fixture';
import { WoNotesPage, WoDocumentsPage } from '@pages/index';
import { NOTE_TYPES, WORK_ORDERS } from '@test-data/constants';

export let woNotesPage: WoNotesPage;
export let woDocumentsPage: WoDocumentsPage;

/**
 * Shared mutable holder for the most recently persisted notes response.
 * Using an object wrapper (rather than reassigning a plain `let` array) so every
 * step file across TC1/TC2/TC3/TC6 reads and writes the same live reference —
 * plain `let` reassignment in one module is not visible to other modules that
 * imported the earlier value.
 */
export const notesState: { persisted: Array<{ id: number; noteType: string; notes: string }> } = {
  persisted: [],
};

Given('the user is on the Notes tab for WO 4017514', async ({ page }) => {
  test.setTimeout(60000);

  const { WorkOrderListPage } = await import('@pages/index');
  const workOrderListPage = new WorkOrderListPage(page);
  await workOrderListPage.gotoWorkOrders();
  await workOrderListPage.searchById(WORK_ORDERS.standard);

  const popup = await workOrderListPage.openWorkOrder();
  woNotesPage = new WoNotesPage(popup);
  woDocumentsPage = new WoDocumentsPage(popup);

  await woNotesPage.clickNotesTab();
});

When('the user adds a note with underlined text {string}', async ({}, text: string) => {
  await woNotesPage.clickAddNote();
  await woNotesPage.selectNoteType(NOTE_TYPES.general);
  await woNotesPage.typeInRichText(text);
  await woNotesPage.selectAllRichText();
  await woNotesPage.clickUnderline();

  notesState.persisted = await woNotesPage.saveNoteAndGetPersistedNotes(WORK_ORDERS.standard);
});

Then('the saved note content contains {string}', async ({}, expectedHtml: string) => {
  const latestNote = notesState.persisted[notesState.persisted.length - 1];
  expect(latestNote.notes).toContain(expectedHtml);
});

Then('the saved note content does not contain a {string} tag in place of the underline', async ({}, tag: string) => {
  const latestNote = notesState.persisted[notesState.persisted.length - 1];
  expect(latestNote.notes).not.toContain(tag);
});
