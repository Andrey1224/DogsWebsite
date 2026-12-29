import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import WaitlistPage, { metadata } from './page';

const mocks = vi.hoisted(() => ({ joinWaitlist: vi.fn(), trackEvent: vi.fn() }));
vi.mock('./actions', () => ({ joinWaitlist: mocks.joinWaitlist }));
vi.mock('@/components/analytics-provider', () => ({
  useAnalytics: () => ({ trackEvent: mocks.trackEvent }),
}));

async function renderPage(breed?: string) {
  return render(await WaitlistPage({ searchParams: Promise.resolve({ breed }) }));
}

async function fillAndSubmit() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Your name'), 'Jane Doe');
  await user.type(screen.getByLabelText('Email'), 'jane@example.com');
  await user.click(screen.getByRole('button', { name: 'Join the Waitlist' }));
}

describe('WaitlistPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.joinWaitlist.mockResolvedValue({ status: 'success', message: 'We have your request.' });
  });

  it('explains that joining is free and reserves nothing', async () => {
    const { container } = await renderPage();
    expect(screen.getByText(/joining is free/i)).toBeInTheDocument();
    expect(screen.getByText(/doesn't reserve a puppy or a place in line/i)).toBeInTheDocument();
    expect(metadata.alternates?.canonical).toMatch(/\/waitlist$/);
    expect((await axe(container)).violations).toEqual([]);
  });

  it('preselects the breed from the link and ignores unknown ones', async () => {
    const { unmount } = await renderPage('english');
    expect(screen.getByRole('radio', { name: 'English Bulldog' })).toBeChecked();
    unmount();

    await renderPage('poodle');
    screen.getAllByRole('radio').forEach((radio) => expect(radio).not.toBeChecked());
  });

  it('sends the request, confirms it, and tracks one lead', async () => {
    await renderPage('french');
    await fillAndSubmit();

    const status = await screen.findByRole('status');
    expect(status).toHaveTextContent('We have your request.');
    expect(status).toHaveFocus();
    expect(mocks.joinWaitlist.mock.calls[0][1].get('breed')).toBe('french');
    expect(mocks.trackEvent.mock.calls.filter(([name]) => name === 'generate_lead')).toEqual([
      [
        'generate_lead',
        {
          context_path: '/waitlist',
          location: 'waitlist_page',
          breed: 'french',
          method: 'waitlist_form',
        },
      ],
    ]);
  });

  it('keeps the answers when the request fails', async () => {
    mocks.joinWaitlist.mockResolvedValue({
      status: 'error',
      message: 'Please correct the highlighted fields.',
      fieldErrors: { email: 'Provide a valid email' },
    });
    await renderPage('french');
    await fillAndSubmit();

    expect(await screen.findByRole('alert')).toHaveTextContent('Please correct');
    expect(screen.getByLabelText('Your name')).toHaveValue('Jane Doe');
    expect(screen.getByRole('radio', { name: 'French Bulldog' })).toBeChecked();
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Provide a valid email');
    expect(mocks.trackEvent).not.toHaveBeenCalledWith('generate_lead', expect.anything());
  });
});
