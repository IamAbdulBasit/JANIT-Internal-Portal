import { Page, Locator } from '@playwright/test';
import { TIMEOUTS } from '@test-data/constants';

/**
 * Covers the WO detail "Documents" tab — Add New panel with a TinyMCE Comments field.
 * Used by JANIT-8794 as the secondary TinyMCE surface ("Field B") to confirm the
 * underline fix applies consistently across modules. Save on this panel additionally
 * requires a file upload (not exercised here), so this Page class only supports
 * editor-DOM-level formatting checks — no save/persist flow.
 */
export class WoDocumentsPage {
  constructor(private page: Page) {}

  // ── Navigation ────────────────────────────────────────────────────────────

  async clickDocumentsTab(timeout = TIMEOUTS.tab): Promise<void> {
    await this.page.getByTestId('documents-tab').click({ timeout });
  }

  getDocumentsTab(): Locator {
    return this.page.getByTestId('documents-tab');
  }

  // ── Add New Panel ─────────────────────────────────────────────────────────

  async clickAddNew(): Promise<void> {
    await this.page.getByTestId('add-new-button').click();
  }

  async openDocumentTypeDropdown(): Promise<void> {
    await this.page.locator('[aria-label="Document Type"]').click();
  }

  async selectDocumentType(documentType: string): Promise<void> {
    await this.openDocumentTypeDropdown();
    await this.page.locator(`li[role="option"]:has-text("${documentType}")`).click();
  }

  /** Returns the TinyMCE rich text area iframe locator for the Documents Comments field. */
  getRichTextFrame(): Locator {
    return this.page.locator('iframe[title="Rich Text Area"]');
  }

  async typeInRichText(text: string): Promise<void> {
    await this.getRichTextFrame().click();
    await this.page.keyboard.type(text);
  }

  async selectAllRichText(): Promise<void> {
    await this.page.keyboard.press('ControlOrMeta+a');
  }

  async clickUnderline(): Promise<void> {
    await this.page.locator('button[aria-label="Underline"]').click();
  }

  /** Reads the live editor DOM for the currently open Comments TinyMCE field. */
  async getRichTextInnerHtml(): Promise<string> {
    return this.page.evaluate(() => {
      const iframe = document.querySelector('iframe.tox-edit-area__iframe') as HTMLIFrameElement | null;
      return iframe?.contentDocument?.body?.innerHTML ?? '';
    });
  }
}
