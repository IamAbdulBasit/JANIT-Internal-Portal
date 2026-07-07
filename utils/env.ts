import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env once regardless of which file imports this module first
dotenv.config({ path: path.resolve(__dirname, '../.env') });

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}. Add it to your .env file.`);
  }
  return value;
}

export const env = {
  get testEmail(): string    { return requireEnv('TEST_EMAIL'); },
  get testPassword(): string { return requireEnv('TEST_PASSWORD'); },
  get baseUrl(): string      { return process.env.BASE_URL || 'https://demo.idsbeta.com'; },
  get jiraBaseUrl(): string  { return process.env.JIRA_BASE_URL || ''; },
  get jiraApiToken(): string { return process.env.JIRA_API_TOKEN || ''; },
  get jiraEmail(): string    { return process.env.JIRA_EMAIL || ''; },
  /**
   * Headless toggle: true automatically in CI (GitHub Actions sets CI=true), headed by
   * default locally so developers can still watch the browser while debugging. Runners
   * have no display server, so headless:false there causes hangs/failures.
   */
  get headless(): boolean    { return process.env.CI === 'true' || process.env.CI === '1'; },
};
