import { describe, it, expect, beforeEach, afterAll, vi } from 'vitest';

import { submitReview } from './actions';

const mocks = vi.hoisted(() => ({
  headers: vi.fn(),
  isLikelyBot: vi.fn(),
  createServiceRoleClient: vi.fn(),
  revalidatePath: vi.fn(),
  sendReviewNotification: vi.fn(),
}));

vi.mock('next/headers', () => ({
  headers: mocks.headers,
}));

vi.mock('next/cache', () => ({
  revalidatePath: mocks.revalidatePath,
}));

vi.mock('@/lib/security/bot-check', () => ({
  isLikelyBot: mocks.isLikelyBot,
}));

vi.mock('@/lib/emails/review-notification', () => ({
  sendReviewNotification: mocks.sendReviewNotification,
}));

vi.mock('@/lib/supabase/client', () => ({
  createServiceRoleClient: mocks.createServiceRoleClient,
}));

type FormOverrides = Partial<{
  authorName: string;
  authorLocation: string;
  rating: string;
  body: string;
  photoUrls: string[];
  agreeToPublish: string | null;
}>;

function createFormData(overrides: FormOverrides = {}) {
  const defaults: Record<string, string | string[]> = {
    authorName: 'Sarah W.',
    authorLocation: 'Huntsville, AL',
    rating: '5',
    body: 'Charlie came home healthy and happy. The breeder kept us updated the entire time and the pickup was so smooth.',
    agreeToPublish: 'on',
    photoUrls: [],
  };

  const entries = { ...defaults, ...overrides } as Record<
    string,
    string | string[] | null | undefined
  >;
  const data = new FormData();

  Object.entries(entries).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      if (Array.isArray(value)) {
        value.forEach((v) => data.append(`${key}[]`, v));
      } else {
        data.set(key, value);
      }
    }
  });

  return data;
}

function mockHeaders(values: Record<string, string | undefined> = {}) {
  const headers = new Headers({
    'x-forwarded-for': '198.51.100.3, 10.0.0.1',
    ...values,
  });
  mocks.headers.mockReturnValue(headers);
  return headers;
}

function mockSupabaseInsert(returnValue: { error: unknown }) {
  const insert = vi.fn().mockResolvedValue(returnValue);
  const from = vi.fn().mockReturnValue({ insert });
  mocks.createServiceRoleClient.mockReturnValue({ from });
  return { insert, from };
}

describe('submitReview', () => {
  const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

  afterAll(() => {
    consoleErrorSpy.mockRestore();
    consoleWarnSpy.mockRestore();
  });

  beforeEach(() => {
    vi.clearAllMocks();
    process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-key';
    mockHeaders();
    mocks.isLikelyBot.mockResolvedValue(false);
    mocks.revalidatePath.mockResolvedValue(undefined);
    mockSupabaseInsert({ error: null });
  });

  it('returns validation errors when form data is invalid', async () => {
    const result = await submitReview(
      { status: 'idle' },
      createFormData({
        authorName: 'A',
        authorLocation: '',
        rating: '9',
        body: 'Tiny',
        agreeToPublish: null,
        photoUrls: ['https://example.com/invalid.jpg'],
      }),
    );

    expect(result.status).toBe('error');
    expect(result.message).toBe('Please correct the highlighted fields.');
    expect(result.fieldErrors).toEqual(
      expect.objectContaining({
        authorName: expect.any(String),
        rating: expect.any(String),
        body: expect.any(String),
        agreeToPublish: expect.any(String),
        photoUrls: expect.any(String),
      }),
    );
    expect(mocks.isLikelyBot).not.toHaveBeenCalled();
  });

  it('points a suspected bot to the phone and saves nothing', async () => {
    const { insert } = mockSupabaseInsert({ error: null });
    mocks.isLikelyBot.mockResolvedValue(true);

    const result = await submitReview({ status: 'idle' }, createFormData());

    expect(result.status).toBe('error');
    expect(result.message).toMatch(/call or text us at \+1 \(\d{3}\)/);
    expect(insert).not.toHaveBeenCalled();
  });

  it('returns persistence error when Supabase insert fails', async () => {
    const insertError = { message: 'DB down' };
    const { insert } = mockSupabaseInsert({ error: insertError });

    const result = await submitReview({ status: 'idle' }, createFormData());

    expect(insert).toHaveBeenCalled();
    expect(mocks.sendReviewNotification).not.toHaveBeenCalled();
    expect(result).toEqual({
      status: 'error',
      message: "We couldn't save your review. Please try again shortly.",
    });
  });

  it('persists review and revalidates the page on success', async () => {
    const { insert } = mockSupabaseInsert({ error: null });

    const result = await submitReview({ status: 'idle' }, createFormData());

    expect(result.status).toBe('success');
    expect(result.message).toContain('Thanks for sharing your story');

    expect(insert).toHaveBeenCalledWith(
      expect.objectContaining({
        author_name: 'Sarah W.',
        location: 'Huntsville, AL',
        rating: 5,
        story: expect.stringContaining('Charlie came home'),
        photo_urls: [],
        source: 'form',
        status: 'pending',
        client_ip: '198.51.100.3',
        visit_date: expect.any(String),
      }),
    );
    expect(mocks.revalidatePath).toHaveBeenCalledWith('/reviews');
    expect(mocks.sendReviewNotification).toHaveBeenCalledWith(
      expect.objectContaining({ authorName: 'Sarah W.', rating: 5, photoCount: 0 }),
    );
  });

  it('still succeeds when the owner notification is not delivered', async () => {
    mocks.sendReviewNotification.mockResolvedValue(false);

    const result = await submitReview({ status: 'idle' }, createFormData());

    expect(result.status).toBe('success');
  });

  it('skips persistence when Supabase client is unavailable outside production', async () => {
    vi.stubEnv('NODE_ENV', 'development');
    mocks.createServiceRoleClient.mockImplementation(() => {
      throw new Error('missing env');
    });

    const result = await submitReview({ status: 'idle' }, createFormData());

    expect(result.status).toBe('success');
    expect(result.message).toContain('Thanks for sharing your story');

    vi.unstubAllEnvs();
  });
});
