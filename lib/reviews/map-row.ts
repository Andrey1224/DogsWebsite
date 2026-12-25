import type { Review, ReviewSource } from './types';
import type { Database } from '@/lib/supabase/database.types';

type ReviewRow = Database['public']['Tables']['reviews']['Row'];

export function mapRowToReview(row: ReviewRow): Review {
  return {
    id: row.id,
    source: (row.source as ReviewSource) ?? 'form',
    isPublished: row.status === 'published',
    isFeatured: row.featured ?? false,
    authorName: row.author_name,
    authorLocation: row.location || null,
    rating: row.rating,
    body: row.story,
    headline: null,
    visitDate: row.visit_date ?? null,
    photoUrls: Array.isArray(row.photo_urls) ? row.photo_urls : [],
    sourceUrl: null,
    createdAt: row.created_at,
    updatedAt: row.created_at,
  };
}
