import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), 'tests/.env') });

import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  features: 'tests/helpers/features/*.feature',
  steps:  ['tests/helpers/step-definitions/*.steps.ts', 'tests/helpers/test.ts'],
});

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir,
  expect: {
    timeout: 30_000
  },
  /* Default timeout */
  timeout: 30_000,
  // testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 1,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 3,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [['html'], ['json', {  outputFile: 'test-results.json', onlyFailures: true }], ['list', { printSteps: true, printFailuresInline: true }]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    screenshot: 'only-on-failure', // options: 'on', 'off', 'only-on-failure'
    video: 'off',
  },

  /* Configure projects for major browsers */
  projects: [
    { name: 'bdd', testDir, use: { ...devices['Desktop Chrome'] } },
    { name: 'setup', testDir: './tests', testMatch: /global\.setup\.ts/, teardown: 'teardown'},
    { name: 'teardown', testDir: './tests', testMatch: /global\.teardown\.ts/},
    {
      name: 'chromium',
      testDir: './tests/tests-folder',
      use: { ...devices['Desktop Chrome'] ,
      storageState: 'playwright/.auth/user.json'},
      dependencies: ['setup'],
    },

    {
      name: 'firefox',
      testDir: './tests/tests-folder',
      use: { ...devices['Desktop Firefox'] ,
      storageState: 'playwright/.auth/user.json'},
      dependencies: ['setup'],
    },

    {
      name: 'webkit',
      testDir: './tests/tests-folder',
      use: { ...devices['Desktop Safari'] ,
      storageState: 'playwright/.auth/user.json'},
      dependencies: ['setup'],
    },

    {
      name: 'Pixel 7',
      testDir: './tests/tests-folder',
      use: { ...devices['Pixel 7'] ,
      storageState: 'playwright/.auth/user.json'},
      dependencies: ['setup'],
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
