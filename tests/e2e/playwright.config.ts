import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import { requestedIds } from './src/support/gate.js';
import { tagPattern } from './src/support/tags.js';

const project = process.env.PROJECT || 'example';
if (!/^[a-z0-9][a-z0-9-]*$/.test(project)) throw new Error('PROJECT must be a lowercase slug');
const external = process.env.TEST_TARGET === 'app';
const baseURL = external ? process.env.BASE_URL : 'http://127.0.0.1:4173';
if (!baseURL) throw new Error('BASE_URL is required for application tests');
const excluded = [
  '@out-of-scope',
  process.env.INCLUDE_E2E !== '1' && '@e2e',
  process.env.INCLUDE_MONKEY !== '1' && '@monkey',
  process.env.INCLUDE_NOT_IMPLEMENTED !== '1' && '@not-implemented',
  process.env.INCLUDE_USABILITY !== '1' && '@usability',
].filter((x): x is string => Boolean(x));
const requested = requestedIds(process.env.REQUESTED_TC_IDS);
const scopeTags = requested ? `(${[...new Set(requested.map(id => '@' + id.replace(/[a-z]$/, '')))].join(' or ')})` : '';
const generationTags = [scopeTags, ...excluded.map(tag => `not ${tag}`)].filter(Boolean).join(' and ');
const testDir = defineBddConfig({
  tags: generationTags || undefined,
  features: `features/${project}/**/*.feature`,
  steps: ['src/fixtures/test.ts', 'src/steps/**/*.ts'],
  outputDir: '.features-gen',
});
export default defineConfig({
  testDir,
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  workers: 1,
  timeout: 30_000,
  expect: { timeout: 5_000 },
  grepInvert: tagPattern(excluded),
  outputDir: 'reports/playwright-results',
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/playwright-html', open: 'never' }],
    ['json', { outputFile: 'reports/playwright-results/results.json' }],
    ['./src/support/gate-reporter.ts'],
  ],
  use: { baseURL, trace: 'retain-on-failure', screenshot: 'only-on-failure', video: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: external ? undefined : {
    command: 'node ../../examples/web/server.mjs',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
    timeout: 15_000,
  },
});
