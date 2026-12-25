'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { getAdminSession } from '@/lib/admin/session';
import { mapRowToReview } from '@/lib/reviews/map-row';
import type { Review } from '@/lib/reviews/types';
import { createServiceRoleClient } from '@/lib/supabase/client';

type ActionResult = { success: true } | { success: false; error: string };

const reviewInputSchema = z.object({
  authorName: z.string().trim().min(1, 'Name is required').max(80),
  authorLocation: z.string().trim().max(120).nullish(),
  rating: z.number().int().min(1).max(5),
  body: z.string().trim().min(1, 'Review text is required').max(5000),
  visitDate: z.string().nullish(),
  photoUrls: z.array(z.string().trim()),
  source: z.enum(['google', 'facebook_manual', 'manual', 'form']),
  status: z.enum(['published', 'pending']),
  featured: z.boolean(),
});

export type ReviewInput = z.infer<typeof reviewInputSchema>;

function revalidateReviews() {
  revalidatePath('/admin/reviews');
  revalidatePath('/reviews');
  revalidatePath('/');
}

/** The middleware only guards page URLs; server actions must check the session themselves. */
async function requireAdminSession() {
  const session = await getAdminSession();
  if (!session) {
    throw new Error('Unauthorized');
  }
}

function toRow(input: ReviewInput) {
  return {
    author_name: input.authorName,
    location: input.authorLocation || '',
    rating: input.rating,
    story: input.body,
    visit_date: input.visitDate || new Date().toISOString().split('T')[0],
    photo_urls: input.photoUrls,
    source: input.source,
    status: input.status,
    featured: input.status === 'published' && input.featured,
  };
}

function fail(context: string, err: unknown): { success: false; error: string } {
  console.error(`[Admin Reviews] ${context}:`, err);
  return { success: false, error: 'Unexpected error occurred' };
}

export async function createReviewAction(
  input: ReviewInput,
): Promise<{ success: true; review: Review } | { success: false; error: string }> {
  await requireAdminSession();

  const parsed = reviewInputSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Invalid review' };
  }

  try {
    const supabase = createServiceRoleClient();
    const { data, error } = await supabase
      .from('reviews')
      .insert(toRow(parsed.data))
      .select('*')
      .single();

    if (error || !data) {
      console.error('[Admin Reviews] Failed to create review:', error);
      return { success: false, error: error?.message ?? 'Review was not saved' };
    }

    revalidateReviews();
    return { success: true, review: mapRowToReview(data) };
  } catch (err) {
    return fail('Unexpected error creating review', err);
  }
}

export async function updateReviewStatusAction(
  reviewId: string,
  status: 'published' | 'pending',
): Promise<ActionResult> {
  await requireAdminSession();

  try {
    const supabase = createServiceRoleClient();
    const { error } = await supabase.from('reviews').update({ status }).eq('id', reviewId);

    if (error) {
      console.error('[Admin Reviews] Failed to update status:', error);
      return { success: false, error: error.message };
    }

    revalidateReviews();
    return { success: true };
  } catch (err) {
    return fail('Unexpected error updating status', err);
  }
}

export async function updateReviewFeaturedAction(
  reviewId: string,
  featured: boolean,
): Promise<ActionResult> {
  await requireAdminSession();

  try {
    const supabase = createServiceRoleClient();

    const { data: review, error: fetchError } = await supabase
      .from('reviews')
      .select('status')
      .eq('id', reviewId)
      .single();

    if (fetchError || !review) {
      console.error('[Admin Reviews] Failed to fetch review:', fetchError);
      return { success: false, error: 'Review not found' };
    }

    if (review.status !== 'published' && featured) {
      return { success: false, error: 'Cannot feature an unpublished review' };
    }

    const { error } = await supabase.from('reviews').update({ featured }).eq('id', reviewId);

    if (error) {
      console.error('[Admin Reviews] Failed to update featured status:', error);
      return { success: false, error: error.message };
    }

    revalidateReviews();
    return { success: true };
  } catch (err) {
    return fail('Unexpected error updating featured', err);
  }
}

export async function updateReviewAction(
  reviewId: string,
  input: ReviewInput,
): Promise<ActionResult> {
  await requireAdminSession();

  const parsed = reviewInputSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Invalid review' };
  }

  try {
    const supabase = createServiceRoleClient();
    const { error } = await supabase.from('reviews').update(toRow(parsed.data)).eq('id', reviewId);

    if (error) {
      console.error('[Admin Reviews] Failed to update review:', error);
      return { success: false, error: error.message };
    }

    revalidateReviews();
    return { success: true };
  } catch (err) {
    return fail('Unexpected error updating review', err);
  }
}

export async function deleteReviewAction(reviewId: string): Promise<ActionResult> {
  await requireAdminSession();

  try {
    const supabase = createServiceRoleClient();
    const { error } = await supabase.from('reviews').delete().eq('id', reviewId);

    if (error) {
      console.error('[Admin Reviews] Failed to delete review:', error);
      return { success: false, error: error.message };
    }

    revalidateReviews();
    return { success: true };
  } catch (err) {
    return fail('Unexpected error deleting review', err);
  }
}
