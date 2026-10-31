import { expect, type Page, type Request, type Response } from '@playwright/test';
import { BasePage } from '../_base/BasePage.js';

export class RequestPage extends BasePage {
  private sent: Request[] = [];
  private lastResponse?: Response;

  constructor(page: Page) {
    super(page);
    page.on('request', request => {
      if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/requests') this.sent.push(request);
    });
  }
  async open() { await this.page.goto('/'); }
  async submit(title: string) {
    await this.page.getByTestId('request-title').fill(title);
    await this.submitEntered();
  }
  async submitEntered() {
    const title = await this.page.getByTestId('request-title').inputValue();
    const response = title.trim() ? this.page.waitForResponse(res => res.request().method() === 'POST' && new URL(res.url()).pathname === '/api/requests') : undefined;
    await this.page.getByTestId('request-submit').click();
    this.lastResponse = response ? await response : undefined;
  }
  async enterRepeatedTitle(count: number, character: string) {
    await this.page.getByTestId('request-title').fill(character.repeat(count));
  }
  async expectTitleLength(count: number) {
    await expect(this.page.getByTestId('request-title')).toHaveAttribute('maxlength', String(count));
    expect((await this.page.getByTestId('request-title').inputValue()).length).toBe(count);
  }
  async expectConfirmation(title: string) {
    await expect(this.page.getByTestId('request-status')).toHaveText(`Request submitted: ${title}`);
    await expect(this.page.getByTestId('request-error')).toBeHidden();
    await expect(this.page.getByTestId('request-title')).not.toHaveAttribute('aria-invalid', 'true');
  }
  async expectSaved(title: string) {
    expect(this.lastResponse, 'The browser must receive an actual submission response').toBeDefined();
    const response = this.lastResponse!;
    expect(response.status()).toBe(201);
    expect(response.request().postDataJSON()).toEqual({ title });
    const saved = await response.json();
    expect(saved).toEqual({ id: expect.stringMatching(/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/), title, status: 'submitted' });
    const lookup = await this.page.request.get(`/api/requests/${saved.id}`);
    expect(lookup.status()).toBe(200);
    expect(await lookup.json()).toEqual(saved);
  }
  async expectRequiredTitle() {
    await expect(this.page.getByTestId('request-error')).toHaveText('Title is required.');
    await expect(this.page.getByTestId('request-title')).toBeFocused();
    await expect(this.page.getByTestId('request-title')).toHaveAttribute('aria-invalid', 'true');
    await expect(this.page.getByTestId('request-status')).toBeEmpty();
  }
  async expectNoRequest() { expect(this.sent).toHaveLength(0); }
  async failNextSubmission() {
    await this.page.route('**/api/requests', route => route.fulfill({
      status: 503, contentType: 'application/json',
      body: JSON.stringify({ code: 'UNAVAILABLE', message: 'Service temporarily unavailable.' }),
    }), { times: 1 });
  }
  async expectRetry(title: string) {
    await expect(this.page.getByTestId('request-error')).toHaveText('Unable to submit. Try again.');
    await expect(this.page.getByTestId('request-title')).toHaveValue(title);
    await expect(this.page.getByTestId('request-status')).toBeEmpty();
    await expect(this.page.getByTestId('request-submit')).toBeEnabled();
    expect(this.lastResponse?.status()).toBe(503);
  }
}
