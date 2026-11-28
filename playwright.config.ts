import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './playwright',
  testMatch: '**/*.spec.ts',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: 'http://127.0.0.1',
  },
});
