import { cache } from 'react';

import { curatedReviews } from './curated-reviews';
import { mapRowToReview } from './map-row';
import type { Review, ReviewAggregate } from './types';
import { createSupabaseClient } from '@/lib/supabase/client';

const MAX_FEATURED = 10;

async function fetchPublishedReviews(): Promise<Review[]> {
  try {
    const supabase = createSupabaseClient();
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false });

    if (error || !data) {
      console.error('[Reviews] Supabase query failed:', error?.message, error);
      return [];
    }

    return data.map(mapRowToReview);
  } catch (err) {
    console.error('[Reviews] Supabase client error:', err);
    return [];
  }
}

/** Reviews from the code and the database, newest first. Never falls back to sample data. */
export const getPublishedReviews = cache(async (): Promise<Review[]> => {
  const stored = await fetchPublishedReviews();
  return [...curatedReviews, ...stored].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  );
});

export async function getFeaturedReviews(): Promise<Review[]> {
  const reviews = await getPublishedReviews();
  return reviews.filter((review) => review.isFeatured).slice(0, MAX_FEATURED);
}

export function getAggregate(reviews: Review[]): ReviewAggregate {
  if (reviews.length === 0) {
    return { averageRating: 0, reviewCount: 0 };
  }

  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return {
    averageRating: parseFloat((total / reviews.length).toFixed(1)),
    reviewCount: reviews.length,
  };
}
