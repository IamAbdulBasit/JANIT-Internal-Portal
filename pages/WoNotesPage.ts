import { Page, Locator } from '@playwright/test';
import { TIMEOUTS, API_FRAGMENTS } from '@test-data/constants';

/**
 * Covers the WO detail "Notes" tab — Add Note dialog with a TinyMCE rich text field.
 * Used by JANIT-8794 (underline formatting fix verification) as the primary TinyMCE
 * surface ("Field A") since it requires no file upload before Save enables, unlike
 * the Documents tab's Comments field.
 */
export class WoNotesPage {
  constructor(private page: Page) {}

  // Navigation

  async clickNotesTab(timeout = TIMEOUTS.tab): Promise<void> {
    await this.page.getByTestId('notes-tab').click({ timeout });
  }

  getNotesTab(): Locator {
    return this.page.getByTestId('notes-tab');
  }

  // Add Note Dialog

  async clickAddNote(): Promise<void> {
    await this.page.getByTestId('add-note-button').click();
  }

  /** Opens the Note Type combobox in the Add Note dialog. */
  async openNoteTypeDropdown(): Promise<void> {
    await this.page.locator('[aria-label="Select Note Type"]').click();
  }

  /** Selects a Note Type option by exact visible text (e.g. "GENERAL"). */
  async selectNoteType(noteType: string): Promise<void> {
    await this.openNoteTypeDropdown();
    await this.page.locator(`li[role="option"]:has-text("${noteType}")`).click();
  }

  /** Returns the TinyMCE rich text area iframe locator for the Notes dialog. */
  getRichTextFrame(): Locator {
    return this.page.locator('iframe[title="Rich Text Area"]');
  }

  /**
   * Clicks into the rich text area to focus it, then types the given text via
   * keyboard events (frame-piercing locators don't work reliably against the
   * TinyMCE iframe body, so keyboard input is used against the focused element).
   */
  async typeInRichText(text: string): Promise<void> {
    await this.getRichTextFrame().click();
    await this.page.keyboard.type(text);
  }

  /** Selects all text in the currently focused rich text area. */
  async selectAllRichText(): Promise<void> {
    await this.page.keyboard.press('ControlOrMeta+a');
  }

  async clickBold(): Promise<void> {
    await this.page.locator('button[aria-label="Bold"]').click();
  }

  async clickItalic(): Promise<void> {
    await this.page.locator('button[aria-label="Italic"]').click();
  }

  async clickUnderline(): Promise<void> {
    await this.page.locator('button[aria-label="Underline"]').click();
  }

  async clickStrikethrough(): Promise<void> {
    await this.page.locator('button[aria-label="Strikethrough"]').click();
  }

  /**
   * Reads the live editor DOM (inside the TinyMCE iframe) for the currently
   * open dialog. Useful for asserting formatting tags before save.
   */
  async getRichTextInnerHtml(): Promise<string> {
    return this.page.evaluate(() => {
      const iframe = document.querySelector('iframe.tox-edit-area__iframe') as HTMLIFrameElement | null;
      return iframe?.contentDocument?.body?.innerHTML ?? '';
    });
  }

  /**
   * Clicks Save and waits for the create-order-notes POST response.
   * Returns the parsed JSON body of the follow-up get-order-notes-by-order-number
   * GET so callers can assert on the persisted notes field.
   */
  async saveNoteAndGetPersistedNotes(orderNum: string): Promise<Array<{ id: number; noteType: string; notes: string }>> {
    const createResponsePromise = this.page.waitForResponse(
      (resp) => resp.url().includes(API_FRAGMENTS.createOrderNotes) && resp.status() === 200
    );
    await this.page.getByTestId('save-button').click();
    await createResponsePromise;

    const getResponse = await this.page.waitForResponse(
      (resp) => resp.url().includes(`${API_FRAGMENTS.getOrderNotes}/${orderNum}`) && resp.status() === 200
    );
    const body = await getResponse.json();
    return body.orderNotes ?? [];
  }

  /** Returns the Notes grid locator. */
  getNotesGrid(): Locator {
    return this.page.getByTestId('grid-Notes');
  }

  /**
   * Returns the note-text cell locator for a specific row by its 0-based grid row index.
   * Confirmed live: the Notes grid is sorted newest-first (the most recently saved note
   * appears at data row index 0), so index 0 is always the most recently added note.
   * Scoping by row index (rather than matching note text) avoids ambiguity when multiple
   * notes share the same test text (e.g. repeated "TEST" runs against a shared demo WO) -
   * MUI DataGrid rows have no unique data-testid, so text-based matching alone is not
   * reliable once more than one row contains identical text.
   */
  getNoteTextCellByRowIndex(rowIndex: number): Locator {
    return this.getNotesGrid()
      .locator('[role="row"]')
      .nth(rowIndex + 1)
      .locator('[data-field="notes"]');
  }

  /** Returns the note-text cell locator for the most recently added note (newest-first grid). */
  getLatestNoteTextCell(): Locator {
    return this.getNoteTextCellByRowIndex(0);
  }

  /** Returns the total number of data rows currently rendered in the Notes grid. */
  async getNoteRowCount(): Promise<number> {
    const count = await this.getNotesGrid().locator('[role="row"]').count();
    return Math.max(0, count - 1);
  }

  /**
   * Reloads this page (the WO detail popup) and returns the parsed JSON body
   * of the resulting get-order-notes-by-order-number GET.
   */
  async reloadAndGetPersistedNotes(orderNum: string): Promise<Array<{ id: number; noteType: string; notes: string }>> {
    const getResponsePromise = this.page.waitForResponse(
      (resp) => resp.url().includes(`${API_FRAGMENTS.getOrderNotes}/${orderNum}`) && resp.status() === 200
    );
    await this.page.reload();
    const response = await getResponsePromise;
    const body = await response.json();
    return body.orderNotes ?? [];
  }
}
