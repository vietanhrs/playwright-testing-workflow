import { test, expect } from '@playwright/test';

for (const state of ['empty', 'required', 'submitting', 'confirmed', 'service-error']) {
  test(`Storybook preview: ${state}`, async ({ page }) => {
    const apiCalls: string[] = [];
    page.on('request', request => {
      if (new URL(request.url()).pathname.startsWith('/api/')) apiCalls.push(request.url());
    });
    await page.goto(`/iframe.html?id=screens-requestform--${state}&viewMode=story`);
    await expect(page.getByRole('heading', { name: 'Submit a request' })).toBeVisible();
    await expect(page.getByTestId('request-title')).toHaveAttribute('maxlength', '80');
    await expect(page.getByTestId('request-submit')).toHaveText('Submit request');
    if (state === 'required') {
      await expect(page.getByRole('alert')).toHaveText('Title is required.');
      await expect(page.getByTestId('request-title')).toHaveAttribute('aria-invalid', 'true');
    } else if (state === 'service-error') {
      await expect(page.getByRole('alert')).toHaveText('Unable to submit. Try again.');
      await expect(page.getByTestId('request-title')).toHaveValue('Example request');
    } else {
      await expect(page.getByTestId('request-error')).toBeHidden();
    }
    if (state === 'submitting') {
      await expect(page.getByRole('status')).toHaveText('Submitting…');
      await expect(page.getByTestId('request-submit')).toBeDisabled();
    } else {
      await page.getByTestId('request-submit').click();
      await expect(page.getByRole('status')).toHaveText(state === 'confirmed' ? 'Request submitted: Example request' : '');
    }
    expect(apiCalls).toEqual([]);
  });
}
