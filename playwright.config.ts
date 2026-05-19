import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  globalSetup: require.resolve('./global-setup'),
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [
    ['list'],
    [
      'allure-playwright',
      {
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          target: 'GoRest API v2',
          baseUrl: process.env.GOREST_BASE_URL ?? 'https://gorest.co.in/public/v2',
        },
      },
    ],
  ],
  use: {
    baseURL: process.env.GOREST_BASE_URL ?? 'https://gorest.co.in/public/v2',
    extraHTTPHeaders: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    trace: 'retain-on-failure',
  },
});
