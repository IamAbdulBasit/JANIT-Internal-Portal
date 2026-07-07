// step-definitions/JANIT-8794/JANIT-8794_TBD-6.steps.ts
//
// Note: "the saved note content contains {string}" is defined once in shared.steps.ts
// (originally for TC1/TC3) and is reused here for the no-regression assertion — only the
// TC6-specific When and the bold-formatting Then are defined in this file. Both read/write
// the shared `notesState` holder from shared.steps.ts so the reused Then step sees this
// scenario's result.
import { When, Then, expect } from '@fixtures/test.fixture';
import { NOTE_TYPES, WORK_ORDERS } from '@test-data/constants';
import { woNotesPage, notesState } from './shared.steps';

When('the user adds a note with bold-only text {string}', async ({}, text: string) => {
  await woNotesPage.clickAddNote();
  await woNotesPage.selectNoteType(NOTE_TYPES.general);
  await woNotesPage.typeInRichText(text);
  await woNotesPage.selectAllRichText();
  await woNotesPage.clickBold();

  notesState.persisted = await woNotesPage.saveNoteAndGetPersistedNotes(WORK_ORDERS.standard);
});

Then('the saved note content does not contain a {string} tag in place of the bold formatting', async ({}, tag: string) => {
  const latestNote = notesState.persisted[notesState.persisted.length - 1];
  expect(latestNote.notes).not.toContain(tag);
});
