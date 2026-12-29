import { beforeEach, describe, expect, it, vi } from 'vitest';

import { joinWaitlist } from './actions';
import { inquirySubmissionSchema } from '@/lib/inquiries/schema';
import { WAITLIST_NOTE_MAX_LENGTH } from '@/lib/inquiries/waitlist';

const submitContactInquiry = vi.hoisted(() => vi.fn());
vi.mock('@/app/(site)/(chrome)/contact/actions', () => ({ submitContactInquiry }));

function form(values: Record<string, string>) {
  const data = new FormData();
  Object.entries({ name: 'Jane Doe', email: 'jane@example.com', ...values }).forEach(([k, v]) =>
    data.set(k, v),
  );
  return data;
}

describe('joinWaitlist', () => {
  beforeEach(() => {
    submitContactInquiry.mockReset().mockResolvedValue({ status: 'success', message: 'Thanks' });
  });

  it('saves the request as an inquiry that names the breed', async () => {
    const result = await joinWaitlist(
      { status: 'idle' },
      form({ breed: 'french', note: ' A calm female ', phone: '2055550123', visitSource: '{}' }),
    );

    const inquiry = Object.fromEntries(submitContactInquiry.mock.calls[0][1]);
    expect(inquiry).toEqual({
      name: 'Jane Doe',
      email: 'jane@example.com',
      phone: '2055550123',
      visitSource: '{}',
      message: 'Waitlist request: French Bulldog\n\nA calm female',
      contextPath: '/waitlist',
    });
    expect(result).toMatchObject({
      status: 'success',
      message: expect.stringContaining('news about a litter'),
    });
  });

  it('works without a note, and the longest note fits the inquiry limit', async () => {
    await joinWaitlist({ status: 'idle' }, form({ breed: 'either' }));
    expect(submitContactInquiry.mock.calls[0][1].get('message')).toBe(
      'Waitlist request: Either breed',
    );

    await joinWaitlist(
      { status: 'idle' },
      form({ breed: 'english', note: 'a'.repeat(WAITLIST_NOTE_MAX_LENGTH) }),
    );
    const longest = Object.fromEntries(submitContactInquiry.mock.calls[1][1]);
    expect(inquirySubmissionSchema.safeParse(longest).success).toBe(true);
  });

  it.each([
    ['a missing breed', {}, 'breed'],
    ['an unknown breed', { breed: 'poodle' }, 'breed'],
    [
      'a note that is too long',
      { breed: 'french', note: 'a'.repeat(WAITLIST_NOTE_MAX_LENGTH + 1) },
      'note',
    ],
  ])('rejects %s without saving', async (_label, values, field) => {
    const result = await joinWaitlist({ status: 'idle' }, form(values));
    expect(result.status).toBe('error');
    expect(result.fieldErrors?.[field]).toBeTruthy();
    expect(submitContactInquiry).not.toHaveBeenCalled();
  });

  it('passes inquiry errors back to the form', async () => {
    const error = { status: 'error', message: 'Slow down' };
    submitContactInquiry.mockResolvedValue(error);
    expect(await joinWaitlist({ status: 'idle' }, form({ breed: 'french' }))).toBe(error);
  });
});
