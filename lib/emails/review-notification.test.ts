import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { sendReviewNotification } from './review-notification';

const send = vi.hoisted(() => vi.fn());

vi.mock('resend', () => ({
  Resend: class {
    emails = { send };
  },
}));

const review = {
  authorName: 'Sarah <b>W.</b>',
  authorLocation: 'Huntsville, AL',
  rating: 5,
  body: 'Charlie came home happy.<script>alert(1)</script>',
  photoCount: 2,
};

describe('sendReviewNotification', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'info').mockImplementation(() => {});
    vi.stubEnv('RESEND_DELIVERY_MODE', 'always');
    vi.stubEnv('OWNER_EMAIL', 'owner@example.com');
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com');
    send.mockResolvedValue({ data: { id: 'email-1' }, error: null });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('emails the owner a link to moderation with escaped content', async () => {
    await expect(sendReviewNotification(review)).resolves.toBe(true);

    const message = send.mock.calls[0][0];
    expect(message.to).toEqual(['owner@example.com']);
    expect(message.html).toContain('https://example.com/admin/reviews');
    expect(message.html).toContain('&lt;script&gt;');
    expect(message.html).not.toContain('<script>');
    expect(message.html).not.toContain('<b>W.</b>');
  });

  it('does not send when delivery is disabled', async () => {
    vi.stubEnv('RESEND_DELIVERY_MODE', 'never');

    await expect(sendReviewNotification(review)).resolves.toBe(false);
    expect(send).not.toHaveBeenCalled();
  });

  it('does not send when the owner address is missing', async () => {
    vi.stubEnv('OWNER_EMAIL', '');

    await expect(sendReviewNotification(review)).resolves.toBe(false);
    expect(send).not.toHaveBeenCalled();
  });

  it('reports failure without throwing when Resend returns an error or rejects', async () => {
    send.mockResolvedValueOnce({ data: null, error: { message: 'bad request' } });
    await expect(sendReviewNotification(review)).resolves.toBe(false);

    send.mockRejectedValueOnce(new Error('network down'));
    await expect(sendReviewNotification(review)).resolves.toBe(false);
  });
});
