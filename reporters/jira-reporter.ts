import {
  Reporter,
  TestCase,
  TestResult,
  FullConfig,
  Suite,
} from '@playwright/test/reporter';
import * as https from 'https';
import * as http from 'http';
import * as url from 'url';

/**
 * Custom Playwright reporter that posts test results as comments on the linked
 * Jira ticket. Ticket keys are extracted from the test title using the JANIT-XXXX
 * naming convention already present in every feature/step file.
 *
 * Required environment variables (add to .env):
 *   JIRA_BASE_URL   — e.g. https://yourcompany.atlassian.net
 *   JIRA_EMAIL      — Atlassian account email
 *   JIRA_API_TOKEN  — API token from https://id.atlassian.com/manage-profile/security/api-tokens
 *
 * The reporter is a no-op when any of those vars are missing, so it is safe to
 * run locally without Jira credentials configured.
 */

interface JiraReporterOptions {
  /** Override the Jira base URL (falls back to JIRA_BASE_URL env var) */
  baseUrl?: string;
}

const JANIT_KEY_REGEX = /JANIT-\d+/g;

function extractJiraKeys(title: string): string[] {
  return [...new Set(title.match(JANIT_KEY_REGEX) ?? [])];
}

function statusEmoji(status: TestResult['status']): string {
  switch (status) {
    case 'passed':  return '✅';
    case 'failed':  return '❌';
    case 'skipped': return '⏭️';
    case 'timedOut': return '⏱️';
    default:        return '❓';
  }
}

function buildComment(test: TestCase, result: TestResult): string {
  const emoji   = statusEmoji(result.status);
  const title   = test.title;
  const status  = result.status.toUpperCase();
  const dur     = `${(result.duration / 1000).toFixed(1)}s`;
  const project = test.parent?.parent?.title ?? '';
  const error   = result.error?.message
    ? `\n\n*Error:*\n{code}${result.error.message.slice(0, 1000)}{code}`
    : '';

  return (
    `${emoji} *Automated test ${status}* (${dur})\n` +
    `*Test:* ${title}\n` +
    `*Project:* ${project}\n` +
    `*Run:* ${new Date().toISOString()}` +
    error
  );
}

function post(baseUrl: string, email: string, token: string, issueKey: string, body: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const parsedUrl = new url.URL(`/rest/api/3/issue/${issueKey}/comment`, baseUrl);
    const payload = JSON.stringify({
      body: {
        type: 'doc',
        version: 1,
        content: [{
          type: 'paragraph',
          content: [{ type: 'text', text: body }],
        }],
      },
    });

    const options: http.RequestOptions = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || 443,
      path: parsedUrl.pathname,
      method: 'POST',
      headers: {
        'Authorization': `Basic ${Buffer.from(`${email}:${token}`).toString('base64')}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
      },
    };

    const protocol = parsedUrl.protocol === 'https:' ? https : http;
    const req = protocol.request(options, (res) => {
      res.resume();
      if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
        resolve();
      } else {
        reject(new Error(`Jira API returned ${res.statusCode} for ${issueKey}`));
      }
    });

    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

class JiraReporter implements Reporter {
  private jiraBaseUrl: string;
  private email: string;
  private token: string;
  private enabled: boolean;

  constructor(options: JiraReporterOptions = {}) {
    this.jiraBaseUrl = options.baseUrl ?? process.env.JIRA_BASE_URL ?? '';
    this.email       = process.env.JIRA_EMAIL     ?? '';
    this.token       = process.env.JIRA_API_TOKEN ?? '';
    this.enabled     = !!(this.jiraBaseUrl && this.email && this.token);

    if (!this.enabled) {
      console.log('[JiraReporter] Disabled — set JIRA_BASE_URL, JIRA_EMAIL, JIRA_API_TOKEN to activate.');
    }
  }

  onBegin(_config: FullConfig, _suite: Suite): void {}

  async onTestEnd(test: TestCase, result: TestResult): Promise<void> {
    if (!this.enabled) return;

    const keys = extractJiraKeys(test.title);
    if (keys.length === 0) return;

    const comment = buildComment(test, result);

    await Promise.allSettled(
      keys.map(key =>
        post(this.jiraBaseUrl, this.email, this.token, key, comment).catch(err =>
          console.warn(`[JiraReporter] Failed to comment on ${key}:`, err.message)
        )
      )
    );
  }

  onEnd(): void {}
}

export default JiraReporter;
