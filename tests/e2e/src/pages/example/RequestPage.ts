import { expect } from '@playwright/test';
import { BasePage } from '../_base/BasePage.js';
export class RequestPage extends BasePage {
  async open() { await this.page.goto('/'); }
  async submit(title: string) {
    await this.page.getByTestId('request-title').fill(title);
    await this.page.getByTestId('request-submit').click();
  }
  async expectConfirmation(title: string) {
    await expect(this.page.getByTestId('request-status')).toHaveText(`Request submitted: ${title}`);
    await expect(this.page.getByTestId('request-error')).toBeHidden();
  }
  async expectRequiredTitle() {
    await expect(this.page.getByTestId('request-error')).toHaveText('Title is required.');
    await expect(this.page.getByTestId('request-title')).toBeFocused();
    await expect(this.page.getByTestId('request-title')).toHaveAttribute('aria-invalid', 'true');
    await expect(this.page.getByTestId('request-status')).toBeEmpty();
  }
}
