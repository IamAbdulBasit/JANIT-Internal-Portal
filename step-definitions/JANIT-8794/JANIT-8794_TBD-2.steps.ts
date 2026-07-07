// step-definitions/JANIT-8794/JANIT-8794_TBD-2.steps.ts
//
// Note: "the user adds a note with underlined text" is defined once in shared.steps.ts as a
// When step and is reused here as a Given (cucumber/playwright-bdd matches step text
// regardless of keyword — Given/When/Then are interchangeable at match time). Only the
// TC2-specific reload/grid/persisted-content steps are defined in this file.
//
// The Notes grid UI is confirmed live to sort newest-first, so the just-created note is
// always at row index 0 — asserting on that specific cell (rather than a global text search)
// avoids "strict mode violation" failures when the shared demo WO accumulates multiple rows
// with identical "TEST" text from repeated runs.
//
// The get-order-notes-by-order-number API array is confirmed ascending by inputDate (oldest
// first) — the opposite order from the UI grid — so the newest note is the LAST array
// element, not found via a global .find() (which would match the oldest identical note and
// could mask a real regression).
import { When, Then, expect } from '@fixtures/test.fixture';
import { woNotesPage, notesState } from './shared.steps';
import { WORK_ORDERS } from '@test-data/constants';

When('the user reloads the Notes tab', async () => {
  notesState.persisted = await woNotesPage.reloadAndGetPersistedNotes(WORK_ORDERS.standard);
});

Then('the note grid contains a row with note text {string}', async ({}, text: string) => {
  await expect(woNotesPage.getLatestNoteTextCell()).toHaveText(text);
});

Then('the persisted note content contains {string}', async ({}, expectedHtml: string) => {
  const latestNote = notesState.persisted[notesState.persisted.length - 1];
  expect(latestNote.notes).toContain(expectedHtml);
});
