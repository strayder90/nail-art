import { defineConfig, devices } from '@playwright/test';

const ci = Boolean(process.env.CI);
const baseURL = 'http://127.0.0.1:4331';

export default defineConfig({
  testDir: './e2e',
  outputDir: '.playwright/results',
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  failOnFlakyTests: ci,
  reporter: [
    ['list'],
    ['html', { outputFolder: '.playwright/report', open: 'never' }],
    ...(ci ? [['github'] as const] : []),
  ],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chrome', use: devices['Desktop Chrome'] },
    { name: 'firefox', use: devices['Desktop Firefox'] },
    { name: 'safari', use: devices['Desktop Safari'] },
    { name: 'android', use: devices['Pixel 7'] },
    { name: 'iphone', use: devices['iPhone 14'] },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4331',
    url: baseURL,
    reuseExistingServer: false,
  },
});
