// step-definitions/JANIT-8794/JANIT-8794_TBD-4.steps.ts
import { When, Then, expect } from '@fixtures/test.fixture';
import { NOTE_TYPES, WORK_ORDERS } from '@test-data/constants';
import { woNotesPage } from './shared.steps';

let persistedNotes: Array<{ id: number; noteType: string; notes: string }>;

When('the user adds a note with bold and underlined text {string}', async ({}, text: string) => {
  await woNotesPage.clickAddNote();
  await woNotesPage.selectNoteType(NOTE_TYPES.general);
  await woNotesPage.typeInRichText(text);
  await woNotesPage.selectAllRichText();
  await woNotesPage.clickBold();
  await woNotesPage.clickUnderline();

  persistedNotes = await woNotesPage.saveNoteAndGetPersistedNotes(WORK_ORDERS.standard);
});

Then('the saved note content contains both underline and bold tags for {string}', async ({}, text: string) => {
  const latestNote = persistedNotes[persistedNotes.length - 1];
  expect(latestNote.notes).toContain('<u>');
  expect(latestNote.notes).toContain('<strong>');
  expect(latestNote.notes).toContain(text);
  expect(latestNote.notes).not.toContain('<span>');
});
