import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ order: vi.fn() }));

vi.mock('@/lib/supabase/client', () => ({
  createSupabaseClient: () => ({
    from: () => ({ select: () => ({ eq: () => ({ order: mocks.order }) }) }),
  }),
}));

vi.mock('./curated-reviews', () => ({
  curatedReviews: [
    { id: 'code-1', isFeatured: true, rating: 4, createdAt: '2026-06-01T00:00:00.000Z' },
  ],
}));

import { getAggregate, getFeaturedReviews, getPublishedReviews } from './queries';

function row(id: string, createdAt: string, featured = false) {
  return {
    id,
    author_name: 'Test Author',
    location: '',
    visit_date: '2026-01-01',
    rating: 5,
    story: 'Test',
    photo_urls: [],
    source: 'form',
    status: 'published',
    featured,
    client_ip: null,
    created_at: createdAt,
  };
}

describe('review queries', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('merges code and database reviews, newest first', async () => {
    mocks.order.mockResolvedValue({
      data: [row('db-new', '2026-07-01T00:00:00Z'), row('db-old', '2026-01-01T00:00:00Z')],
      error: null,
    });

    const reviews = await getPublishedReviews();
    expect(reviews.map((review) => review.id)).toEqual(['db-new', 'code-1', 'db-old']);
    expect(getAggregate(reviews)).toEqual({ averageRating: 4.7, reviewCount: 3 });
  });

  it('returns only featured reviews for the home page', async () => {
    mocks.order.mockResolvedValue({
      data: [row('db-featured', '2026-07-01T00:00:00Z', true), row('db', '2026-07-02T00:00:00Z')],
      error: null,
    });

    const reviews = await getFeaturedReviews();
    expect(reviews.map((review) => review.id)).toEqual(['db-featured', 'code-1']);
  });

  it('never shows sample reviews when the database fails', async () => {
    mocks.order.mockResolvedValue({ data: null, error: { message: 'down' } });
    expect((await getPublishedReviews()).map((review) => review.id)).toEqual(['code-1']);
  });
});
