import { test as base, createBdd } from 'playwright-bdd';
import { RequestPage } from '../pages/example/RequestPage.js';
export const test = base.extend<{ requestPage: RequestPage }>({
  requestPage: async ({ page }, use) => { await use(new RequestPage(page)); },
});
export const { Given, When, Then, Before, After } = createBdd(test);
After(async ({ page, $testInfo }) => {
  await $testInfo.attach('final-state', { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
});
