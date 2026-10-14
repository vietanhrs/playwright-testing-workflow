import { Given, When, Then } from '../../fixtures/test.js';
Given('the request form is open', async ({ requestPage }) => { await requestPage.open(); });
When('I submit a request titled {string}', async ({ requestPage }, title: string) => { await requestPage.submit(title); });
Then('the request confirmation includes {string}', async ({ requestPage }, title: string) => { await requestPage.expectConfirmation(title); });
Then('the title is required and no request is confirmed', async ({ requestPage }) => { await requestPage.expectRequiredTitle(); });
