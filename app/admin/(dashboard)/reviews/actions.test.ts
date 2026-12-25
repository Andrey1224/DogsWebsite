import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  getAdminSession: vi.fn(),
  createServiceRoleClient: vi.fn(),
  insert: vi.fn(),
}));

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/admin/session', () => ({ getAdminSession: mocks.getAdminSession }));
vi.mock('@/lib/supabase/client', () => ({
  createServiceRoleClient: mocks.createServiceRoleClient,
}));

import {
  createReviewAction,
  deleteReviewAction,
  updateReviewAction,
  updateReviewFeaturedAction,
  updateReviewStatusAction,
  type ReviewInput,
} from './actions';

const input: ReviewInput = {
  authorName: 'Test Author',
  authorLocation: null,
  rating: 5,
  body: 'Test review',
  visitDate: '2026-12-01',
  photoUrls: [],
  source: 'google',
  status: 'published',
  featured: false,
};

describe('admin review actions', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getAdminSession.mockResolvedValue({ sub: 'admin' });
    mocks.createServiceRoleClient.mockReturnValue({ from: () => ({ insert: mocks.insert }) });
    mocks.insert.mockImplementation((values: object) => ({
      select: () => ({
        single: async () => ({
          data: { id: 'new-id', created_at: '2026-12-25T00:00:00Z', ...values },
          error: null,
        }),
      }),
    }));
  });

  it.each([
    ['create', () => createReviewAction(input)],
    ['update', () => updateReviewAction('id', input)],
    ['status', () => updateReviewStatusAction('id', 'published')],
    ['featured', () => updateReviewFeaturedAction('id', true)],
    ['delete', () => deleteReviewAction('id')],
  ])('rejects %s without an admin session', async (_name, run) => {
    mocks.getAdminSession.mockResolvedValue(null);
    await expect(run()).rejects.toThrow('Unauthorized');
    expect(mocks.createServiceRoleClient).not.toHaveBeenCalled();
  });

  it('saves a new review and returns the stored row', async () => {
    const result = await createReviewAction(input);

    expect(mocks.insert).toHaveBeenCalledWith(
      expect.objectContaining({ author_name: 'Test Author', source: 'google', location: '' }),
    );
    expect(result).toMatchObject({ success: true, review: { id: 'new-id', source: 'google' } });
  });

  it('rejects an empty review before touching the database', async () => {
    const result = await createReviewAction({ ...input, body: '  ' });
    expect(result).toEqual({ success: false, error: 'Review text is required' });
    expect(mocks.insert).not.toHaveBeenCalled();
  });
});
