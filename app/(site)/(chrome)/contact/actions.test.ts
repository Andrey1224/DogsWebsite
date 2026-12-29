import { describe, it, expect, beforeEach, afterAll, vi } from 'vitest';

import { submitContactInquiry } from './actions';

const mocks = vi.hoisted(() => ({
  headers: vi.fn(),
  checkInquiryRateLimit: vi.fn(),
  isLikelyBot: vi.fn(),
  createServiceRoleClient: vi.fn(),
  sendOwnerNotification: vi.fn(),
  sendCustomerConfirmation: vi.fn(),
}));

vi.mock('next/headers', () => ({
  headers: mocks.headers,
}));

vi.mock('@/lib/inquiries/rate-limit', () => ({
  checkInquiryRateLimit: mocks.checkInquiryRateLimit,
}));

vi.mock('@/lib/security/bot-check', () => ({
  isLikelyBot: mocks.isLikelyBot,
}));

vi.mock('@/lib/supabase/client', () => ({
  createServiceRoleClient: mocks.createServiceRoleClient,
}));

vi.mock('@/lib/emails/owner-notification', () => ({
  sendOwnerNotification: mocks.sendOwnerNotification,
}));

vi.mock('@/lib/emails/customer-confirmation', () => ({
  sendCustomerConfirmation: mocks.sendCustomerConfirmation,
}));

function createFormData(overrides: Record<string, string | undefined> = {}) {
  const defaults: Record<string, string> = {
    name: 'Jane Doe',
    email: 'JANE@example.com',
    phone: '+1 205-000-5555',
    message:
      'Looking for a healthy bulldog with gentle temperament. Please share next litter availability.',
    puppyId: '550e8400-e29b-41d4-a716-446655440000',
    puppySlug: 'blue-merle-tri',
    contextPath: '/puppies/blue-merle-tri',
  };

  const data = new FormData();
  const entries = { ...defaults, ...overrides };
  Object.entries(entries).forEach(([key, value]) => {
    if (value !== undefined) {
      data.set(key, value);
    }
  });
  return data;
}

function mockHeaders(values: Record<string, string | undefined> = {}) {
  const defaults = {
    'x-forwarded-for': '203.0.113.5, 10.0.0.1',
    referer: 'https://example.com/contact',
    'user-agent': 'Vitest',
    host: 'puppy.test',
  };
  const headers = new Headers({ ...defaults, ...values });
  mocks.headers.mockReturnValue(headers);
  return headers;
}

function mockSupabaseInsert(result: { error: unknown }) {
  const insert = vi.fn().mockResolvedValue(result);
  const from = vi.fn().mockReturnValue({ insert });
  mocks.createServiceRoleClient.mockReturnValue({ from });
  return { insert, from };
}

describe('submitContactInquiry', () => {
  const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

  afterAll(() => {
    consoleErrorSpy.mockRestore();
  });

  beforeEach(() => {
    vi.clearAllMocks();
    mockHeaders();
    mocks.checkInquiryRateLimit.mockResolvedValue({ ok: true });
    mocks.isLikelyBot.mockResolvedValue(false);
    mockSupabaseInsert({ error: null });
    mocks.sendOwnerNotification.mockResolvedValue({ success: true });
    mocks.sendCustomerConfirmation.mockResolvedValue({ success: true });
  });

  it('returns field errors when schema validation fails', async () => {
    const formData = createFormData({
      name: 'A',
      email: 'not-an-email',
      message: '   ',
    });

    const result = await submitContactInquiry({ status: 'idle' }, formData);

    expect(result.status).toBe('error');
    expect(result.message).toBe('Please correct the highlighted fields.');
    expect(result.fieldErrors).toMatchObject({
      name: expect.stringContaining('at least 2 characters'),
      email: expect.stringContaining('valid email'),
      message: expect.stringContaining('short message'),
    });
    expect(mocks.checkInquiryRateLimit).not.toHaveBeenCalled();
    expect(mocks.isLikelyBot).not.toHaveBeenCalled();
  });

  it('returns rate limit message when inquiries exceed threshold', async () => {
    const { insert } = mockSupabaseInsert({ error: null });
    mocks.checkInquiryRateLimit.mockResolvedValue({
      ok: false,
      message: 'Too many recent inquiries',
    });

    const formData = createFormData();
    const result = await submitContactInquiry({ status: 'idle' }, formData);

    expect(result).toEqual({
      status: 'error',
      message: 'Too many recent inquiries',
    });
    expect(mocks.checkInquiryRateLimit).toHaveBeenCalledWith({
      email: 'jane@example.com',
      clientIp: '203.0.113.5',
    });
    expect(mocks.isLikelyBot).not.toHaveBeenCalled();
    expect(insert).not.toHaveBeenCalled();
  });

  it('points a suspected bot to the phone and saves nothing', async () => {
    const { insert } = mockSupabaseInsert({ error: null });
    mocks.isLikelyBot.mockResolvedValue(true);

    const formData = createFormData();
    const result = await submitContactInquiry({ status: 'idle' }, formData);

    expect(result.status).toBe('error');
    expect(result.message).toMatch(/call or text us at \+1 \(\d{3}\)/);
    expect(insert).not.toHaveBeenCalled();
  });

  it('returns persistence error when Supabase insert fails', async () => {
    const insertError = { message: 'Database unavailable' };
    const { insert } = mockSupabaseInsert({ error: insertError });

    const formData = createFormData();
    const result = await submitContactInquiry({ status: 'idle' }, formData);

    expect(insert).toHaveBeenCalled();
    expect(result).toEqual({
      status: 'error',
      message: "We couldn't save your inquiry. Please try again shortly.",
    });
    expect(mocks.sendOwnerNotification).not.toHaveBeenCalled();
    expect(mocks.sendCustomerConfirmation).not.toHaveBeenCalled();
  });

  it('persists inquiry and queues notifications on success', async () => {
    const { insert } = mockSupabaseInsert({ error: null });

    const formData = createFormData();
    const result = await submitContactInquiry({ status: 'idle' }, formData);

    expect(result.status).toBe('success');
    expect(result.message).toContain('Thanks for reaching out');

    expect(mocks.checkInquiryRateLimit).toHaveBeenCalledWith({
      email: 'jane@example.com',
      clientIp: '203.0.113.5',
    });

    expect(insert).toHaveBeenCalledWith(
      expect.objectContaining({
        source: 'form',
        name: 'Jane Doe',
        email: 'jane@example.com',
        phone: '+1 205-000-5555',
        message:
          'Looking for a healthy bulldog with gentle temperament. Please share next litter availability.',
        puppy_id: '550e8400-e29b-41d4-a716-446655440000',
        utm: expect.objectContaining({
          host: 'puppy.test',
          referer: 'https://example.com/contact',
          user_agent: 'Vitest',
          context_path: '/puppies/blue-merle-tri',
          puppy_slug: 'blue-merle-tri',
        }),
        client_ip: '203.0.113.5',
      }),
    );

    expect(mocks.sendOwnerNotification).toHaveBeenCalledWith({
      inquiry: expect.objectContaining({
        name: 'Jane Doe',
        email: 'jane@example.com',
        message:
          'Looking for a healthy bulldog with gentle temperament. Please share next litter availability.',
        puppy_id: '550e8400-e29b-41d4-a716-446655440000',
        source: 'Unknown',
      }),
    });
    expect(mocks.sendCustomerConfirmation).toHaveBeenCalledWith({
      name: 'Jane Doe',
      email: 'jane@example.com',
      kind: 'inquiry',
    });
  });

  it('sends the waitlist confirmation for a waitlist request', async () => {
    await submitContactInquiry({ status: 'idle' }, createFormData({ contextPath: '/waitlist' }));

    expect(mocks.sendCustomerConfirmation).toHaveBeenCalledWith(
      expect.objectContaining({ kind: 'waitlist' }),
    );
  });

  it('saves where the family came from and tells the owner', async () => {
    const { insert } = mockSupabaseInsert({ error: null });
    const visitSource = JSON.stringify({ utm_source: 'google', utm_campaign: 'gbp', host: 'evil' });

    await submitContactInquiry({ status: 'idle' }, createFormData({ visitSource }));

    expect(insert).toHaveBeenCalledWith(
      expect.objectContaining({
        utm: expect.objectContaining({
          utm_source: 'google',
          utm_campaign: 'gbp',
          host: 'puppy.test',
        }),
      }),
    );
    expect(mocks.sendOwnerNotification).toHaveBeenCalledWith({
      inquiry: expect.objectContaining({ source: 'Google Business Profile' }),
    });
  });

  it('accepts the inquiry when the visit source is malformed', async () => {
    mockSupabaseInsert({ error: null });

    const result = await submitContactInquiry(
      { status: 'idle' },
      createFormData({ visitSource: '{broken' }),
    );

    expect(result.status).toBe('success');
  });

  it('accepts a very short question', async () => {
    const { insert } = mockSupabaseInsert({ error: null });

    const result = await submitContactInquiry(
      { status: 'idle' },
      createFormData({ message: 'Hi' }),
    );

    expect(result.status).toBe('success');
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({ message: 'Hi' }));
  });

  it('waits for the emails before responding', async () => {
    mockSupabaseInsert({ error: null });
    let delivered = false;
    mocks.sendOwnerNotification.mockImplementation(async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
      delivered = true;
      return { success: true };
    });

    await submitContactInquiry({ status: 'idle' }, createFormData());

    expect(delivered).toBe(true);
  });

  it('still succeeds when an email fails', async () => {
    mockSupabaseInsert({ error: null });
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    mocks.sendOwnerNotification.mockRejectedValue(new Error('Resend is down'));

    const result = await submitContactInquiry({ status: 'idle' }, createFormData());

    expect(result.status).toBe('success');
    expect(consoleError).toHaveBeenCalled();
    consoleError.mockRestore();
  });
});
