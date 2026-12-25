/**
 * Reviews Page Tests
 *
 * Tests the Reviews page rendering, accessibility, and structured data.
 * Tests new dark UI with masonry grid and Google review links.
 */

import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';

import { expectNoA11yViolations } from '@/tests/helpers/axe';

const mocks = vi.hoisted(() => ({
  getPublishedReviews: vi.fn(),
}));

vi.mock('@/lib/reviews/queries', () => ({
  getPublishedReviews: mocks.getPublishedReviews,
  getAggregate: (reviews: Array<{ rating: number }>) => ({
    averageRating:
      reviews.length === 0
        ? 0
        : Number((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)),
    reviewCount: reviews.length,
  }),
}));

import ReviewsPage from './page';

async function renderReviewsPage() {
  return render(await ReviewsPage());
}

describe('Reviews Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getPublishedReviews.mockResolvedValue([
      {
        id: 'manual-1',
        source: 'manual',
        isPublished: true,
        isFeatured: false,
        authorName: 'Taylor R.',
        authorLocation: 'Atlanta, GA',
        rating: 4,
        body: 'Great coordination and healthy puppy delivery.',
        visitDate: '2025-09-01',
        photoUrls: [],
        sourceUrl: null,
        createdAt: '2025-09-15T00:00:00.000Z',
        updatedAt: '2025-09-15T00:00:00.000Z',
      },
      {
        id: 'fb-1',
        source: 'facebook_manual',
        isPublished: true,
        isFeatured: true,
        authorName: 'Sarah W.',
        authorLocation: 'Huntsville, AL',
        rating: 5,
        body: 'Transparent process and healthy puppy.',
        visitDate: '2025-06-18',
        photoUrls: ['/images/reviews/sarah-charlie.webp'],
        sourceUrl: 'https://facebook.com/review/1',
        createdAt: '2025-06-19T00:00:00.000Z',
        updatedAt: '2025-06-19T00:00:00.000Z',
      },
    ]);
  });

  it('renders hero heading with gradient text', async () => {
    await renderReviewsPage();

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Families who chose Exotic Bulldog Legacy/i,
      }),
    ).toBeInTheDocument();
  });

  it('renders Verified Reviews badge', async () => {
    await renderReviewsPage();

    expect(screen.getByText(/Verified Reviews/i)).toBeInTheDocument();
  });

  it('renders description text', async () => {
    await renderReviewsPage();

    expect(
      screen.getByText(/From first kennel visits to flight nanny hand-offs/i),
    ).toBeInTheDocument();
  });

  it('renders stats computed from real review data', async () => {
    await renderReviewsPage();

    // Mock data is one 4-star and one 5-star review -> average 4.5, count 2.
    expect(screen.getByText(/Average Rating/i)).toBeInTheDocument();
    expect(screen.getByText('4.5 / 5.0')).toBeInTheDocument();
    expect(screen.getByText(/Total Reviews/i)).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText(/Delivery Area/i)).toBeInTheDocument();
    expect(screen.getByText('Southeast US')).toBeInTheDocument();
  });

  it('shows "New" for average rating when there are no reviews yet', async () => {
    mocks.getPublishedReviews.mockResolvedValue([]);
    await renderReviewsPage();

    expect(screen.getByText(/Average Rating/i)).toBeInTheDocument();
    expect(screen.getByText('New')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('displays review cards without badges', async () => {
    await renderReviewsPage();

    expect(screen.getByText(/Taylor R\./i)).toBeInTheDocument();
    expect(screen.getByText(/Sarah W\./i)).toBeInTheDocument();
    expect(screen.getByText(/Great coordination and healthy puppy delivery./i)).toBeInTheDocument();
    expect(screen.getByText(/Transparent process and healthy puppy./i)).toBeInTheDocument();

    // Badges should not be present
    expect(screen.queryByText(/From EBL Family/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/From Facebook review/i)).not.toBeInTheDocument();
  });

  it('sends reviewers to Google instead of collecting reviews on the site', async () => {
    const { container } = await renderReviewsPage();

    expect(screen.getByRole('link', { name: /Leave a Google review/i })).toHaveAttribute(
      'href',
      'https://g.page/r/Ce15ECRiPDKREAE/review',
    );
    expect(container.querySelector('form')).toBeNull();
  });

  it('labels Google reviews and shows their real rating', async () => {
    mocks.getPublishedReviews.mockResolvedValue([
      {
        id: 'google-1',
        source: 'google',
        isPublished: true,
        isFeatured: false,
        authorName: 'Test Author',
        rating: 3,
        body: 'Test body',
        photoUrls: [],
        createdAt: '2026-12-01T00:00:00.000Z',
        updatedAt: '2026-12-01T00:00:00.000Z',
      },
    ]);
    await renderReviewsPage();

    expect(screen.getByRole('link', { name: /^Google review/i })).toBeInTheDocument();
    const stars = screen.getByRole('img', { name: '3 out of 5 stars' });
    expect(stars.querySelectorAll('.fill-orange-400')).toHaveLength(3);
  });

  it('shows empty state when no reviews', async () => {
    mocks.getPublishedReviews.mockResolvedValueOnce([]);

    await renderReviewsPage();

    expect(screen.getByText('Read our reviews on Google')).toBeInTheDocument();
  });

  it('renders breadcrumbs (sr-only for SEO)', async () => {
    await renderReviewsPage();

    const nav = screen.getByRole('navigation', { name: /Breadcrumb/i });
    expect(nav).toBeInTheDocument();

    const homeLink = screen.getByRole('link', { name: /Home/i });
    expect(homeLink).toHaveAttribute('href', '/');
  });

  it('has dark theme background', async () => {
    const { container } = await renderReviewsPage();

    const mainContainer = container.querySelector('.bg-\\[\\#0B1120\\]');
    expect(mainContainer).toBeInTheDocument();
  });

  it('does not publish a self-serving aggregate rating that can drift from Google', async () => {
    const { container } = await renderReviewsPage();

    expect(container.innerHTML).not.toContain('aggregateRating');
  });

  it('passes accessibility checks', async () => {
    const { container } = await renderReviewsPage();
    await expectNoA11yViolations(container);
    expect(container).toBeTruthy();
  });
});
