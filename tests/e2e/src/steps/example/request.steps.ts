import { Given, When, Then } from '../../fixtures/test.js';

Given('the request form is open', async ({ requestPage }) => { await requestPage.open(); });
Given('the next submission receives a contract-defined service-unavailable response', async ({ requestPage }) => { await requestPage.failNextSubmission(); });
When('I submit a request titled {string}', async ({ requestPage }, title: string) => { await requestPage.submit(title); });
When('I enter a title of {int} repeated {string} characters', async ({ requestPage }, count: number, character: string) => { await requestPage.enterRepeatedTitle(count, character); });
When('I submit the entered title', async ({ requestPage }) => { await requestPage.submitEntered(); });
Then('the title contains exactly {int} characters', async ({ requestPage }, count: number) => { await requestPage.expectTitleLength(count); });
Then('the request confirmation includes {string}', async ({ requestPage }, title: string) => { await requestPage.expectConfirmation(title); });
Then('the service has saved the request titled {string}', async ({ requestPage }, title: string) => { await requestPage.expectSaved(title); });
Then('the saved request uses a title of {int} repeated {string} characters', async ({ requestPage }, count: number, character: string) => {
  await requestPage.expectConfirmation(character.repeat(count));
  await requestPage.expectSaved(character.repeat(count));
});
Then('the title is required and no request is confirmed', async ({ requestPage }) => { await requestPage.expectRequiredTitle(); });
Then('no request has been sent to the service', async ({ requestPage }) => { await requestPage.expectNoRequest(); });
Then('the submission can be retried with the title {string}', async ({ requestPage }, title: string) => { await requestPage.expectRetry(title); });
