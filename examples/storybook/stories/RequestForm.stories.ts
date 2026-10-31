import type { Meta, StoryObj } from '@storybook/html-vite';

type Args = { state: 'empty' | 'required' | 'submitting' | 'confirmed' | 'service-error'; title: string };
const meta = {
  title: 'Screens/RequestForm',
  args: { state: 'empty', title: '' },
  render: ({ state, title }: Args) => {
    const screen = document.createElement('main');
    screen.innerHTML = `<h1>Submit a request</h1><form novalidate>
      <label for="title">Title</label><input id="title" data-testid="request-title" aria-describedby="error" maxlength="80">
      <p id="error" role="alert" data-testid="request-error" hidden></p>
      <button data-testid="request-submit" type="submit">Submit request</button>
      <p role="status" data-testid="request-status" aria-live="polite"></p>
      </form>`;
    const input = screen.querySelector<HTMLInputElement>('input')!;
    const error = screen.querySelector<HTMLElement>('[role=alert]')!;
    const status = screen.querySelector<HTMLElement>('[role=status]')!;
    const button = screen.querySelector<HTMLButtonElement>('button')!;
    input.value = title;
    if (state === 'required') {
      error.textContent = 'Title is required.';
      error.hidden = false;
      input.setAttribute('aria-invalid', 'true');
    }
    if (state === 'service-error') {
      error.textContent = 'Unable to submit. Try again.';
      error.hidden = false;
    }
    if (state === 'submitting') {
      status.textContent = 'Submitting…';
      button.disabled = true;
    }
    if (state === 'confirmed') status.textContent = `Request submitted: ${title.trim()}`;
    // Preview states are fixed design examples. They never submit to a live service.
    screen.querySelector('form')!.addEventListener('submit', event => event.preventDefault());
    return screen;
  },
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

export const Empty: Story = {};
export const Required: Story = { args: { state: 'required' } };
export const Submitting: Story = { args: { state: 'submitting', title: 'Example request' } };
export const Confirmed: Story = { args: { state: 'confirmed', title: 'Example request' } };
export const ServiceError: Story = { args: { state: 'service-error', title: 'Example request' } };
