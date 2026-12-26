import { defineConfig, devices } from '@playwright/test';

// CI installs Playwright's Chromium. Set PW_CHANNEL=chrome to use your installed Chrome locally.
const channel = process.env.PW_CHANNEL;

export default defineConfig({
  testDir: './tests',
  forbidOnly: !!process.env.CI,
  use: { baseURL: 'http://localhost:4321', channel },
  webServer: { command: 'npm run preview -- --port 4321', port: 4321, reuseExistingServer: !process.env.CI },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'], channel } },
    { name: 'small phone', use: { ...devices['Pixel 7'], viewport: { width: 360, height: 640 }, channel } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel } },
  ],
});
