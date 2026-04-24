import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

export default defineConfig({
  testDir: './tests',

  // Run tests in parallel (good for speed)
  fullyParallel: true,

  // Prevent accidental test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry flaky tests in CI
  retries: process.env.CI ? 2 : 1,

  // IMPORTANT: keep stable execution locally + CI
  workers: process.env.CI ? 1 : 2,

  // Report results in HTML
  reporter: 'html',

  // Global test behavior
  use: {
    baseURL: 'http://localhost:3000',

    // Better stability for UI testing
    actionTimeout: 10000,
    navigationTimeout: 15000,

    // Debugging tools
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',

    // Optional but useful for debugging failures
    video: 'retain-on-failure',
  },

  // Cross-browser testing
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  // Auto-start dev server
  webServer: {
    command: 'npm run dev -- --port=3000',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});