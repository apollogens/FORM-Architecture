import { defineConfig } from '@playwright/test';
import process from 'node:process';

const port = 4174;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './tests',
  forbidOnly: Boolean(process.env.CI),
  workers: process.env.CI ? 1 : undefined,
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  use: { baseURL },
  webServer: {
    command: 'node dev-server.js',
    env: { PORT: String(port) },
    url: baseURL,
  },
});
