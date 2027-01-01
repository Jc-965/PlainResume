import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  // The app is one HTML file, so the tests open it directly and need no server.
  use: { ...devices['Desktop Chrome'], viewport: { width: 1400, height: 1000 } },
});
