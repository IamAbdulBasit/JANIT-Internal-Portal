import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import { env } from '@utils/env';

const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: [
    'step-definitions/**/*.steps.ts',
    'fixtures/test.fixture.ts',
  ],
});

export default defineConfig({
  testDir,

  globalSetup: './global-setup/auth.setup.ts',

  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,

  reporter: [
    ['html',  { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'playwright-report/junit.xml' }],
    ['allure-playwright', { outputFolder: 'allure-results' }],
    ['./reporters/jira-reporter.ts'],
    ['list'],
  ],

  use: {
    baseURL: process.env.BASE_URL || 'https://demo.idsbeta.com',
    storageState: 'auth.json',
    headless: env.headless,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
