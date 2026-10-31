import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export default defineConfig({
  testDir: './checks',
  retries: 0,
  forbidOnly: true,
  outputDir: '../../tests/e2e/reports/storybook',
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:6006', screenshot: 'only-on-failure' },
  webServer: {
    command: 'node node_modules/vite/bin/vite.js preview --outDir storybook-static --host 127.0.0.1 --port 6006 --strictPort',
    cwd: root,
    url: 'http://127.0.0.1:6006',
    reuseExistingServer: false,
  },
});
