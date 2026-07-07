// step-definitions/JANIT-8794/JANIT-8794_TBD-7.steps.ts
//
// Field A (Notes tab) gets full save-and-persist coverage, matching TC1's pattern.
// Field B (Documents tab Comments) is editor-DOM-level only — its Save button requires a
// file upload that was not explored (see qa-artifacts/JANIT-8794-mcp-exploration.md, TC7).
import { When, Then, expect } from '@fixtures/test.fixture';
import { NOTE_TYPES, WORK_ORDERS } from '@test-data/constants';
import { woNotesPage, woDocumentsPage } from './shared.steps';

let fieldAPersistedNotes: Array<{ id: number; noteType: string; notes: string }>;

When('the user adds a note with underlined text {string} on Field A', async ({}, text: string) => {
  await woNotesPage.clickAddNote();
  await woNotesPage.selectNoteType(NOTE_TYPES.general);
  await woNotesPage.typeInRichText(text);
  await woNotesPage.selectAllRichText();
  await woNotesPage.clickUnderline();

  fieldAPersistedNotes = await woNotesPage.saveNoteAndGetPersistedNotes(WORK_ORDERS.standard);
});

Then('the saved note content contains {string} for Field A', async ({}, expectedHtml: string) => {
  const latestNote = fieldAPersistedNotes[fieldAPersistedNotes.length - 1];
  expect(latestNote.notes).toContain(expectedHtml);
});

When('the user opens the Documents tab Add New panel for Field B', async () => {
  await woDocumentsPage.clickDocumentsTab();
  await woDocumentsPage.clickAddNew();
});

When('the user types underlined text {string} into the Field B rich text editor', async ({}, text: string) => {
  await woDocumentsPage.typeInRichText(text);
  await woDocumentsPage.selectAllRichText();
  await woDocumentsPage.clickUnderline();
});

Then('the Field B rich text editor shows {string} before save', async ({}, expectedHtml: string) => {
  const html = await woDocumentsPage.getRichTextInnerHtml();
  expect(html).toContain(expectedHtml);
  expect(html).not.toContain('<span>');
});
