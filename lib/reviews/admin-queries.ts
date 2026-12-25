import { mapRowToReview } from './map-row';
import type { Review } from './types';
import { createServiceRoleClient } from '@/lib/supabase/client';

/** Returns `null` when the reviews could not be loaded. */
export async function getReviewsForAdmin(): Promise<Review[] | null> {
  try {
    const supabase = createServiceRoleClient();
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data) {
      console.error('[Admin Reviews] Supabase query failed:', error?.message, error);
      return null;
    }

    return data.map(mapRowToReview);
  } catch (err) {
    console.error('[Admin Reviews] Supabase client error:', err);
    return null;
  }
}
