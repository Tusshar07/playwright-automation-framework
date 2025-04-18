import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 30000,
  retries: 2,
  testDir: './tests',
  reporter: [['list'], ['allure-playwright']],
  // projects: [
  //   { name: 'Chromium', use: { browserName: 'chromium' } },
  //   { name: 'Firefox', use: { browserName: 'firefox' } }
  // ],
  use: {
    headless: false, // Set to true if you want headless in future
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },
  projects: [
    {
      name: 'Chromium', // ✅ Run only in Chromium
      use: { browserName: 'chromium' },
    },
    {
      name: 'Firefox', // ✅ Run only in Firefox
      use: { browserName: 'firefox' },
    },
  ]
});
