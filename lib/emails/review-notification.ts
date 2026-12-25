import { Resend } from 'resend';

import { getEmailDeliveryReason, shouldSendTransactionalEmails } from './delivery-control';
import { escapeHtml } from './simple-templates';
import { getSiteUrl } from '@/lib/utils/env';

type ReviewNotificationParams = {
  authorName: string;
  authorLocation?: string | null;
  rating: number;
  body: string;
  photoCount: number;
};

/**
 * Tells the owner that a review is waiting for moderation.
 *
 * Never throws: the review is already saved when this runs, so an email problem must not turn a
 * successful submission into an error for the family.
 */
export async function sendReviewNotification(review: ReviewNotificationParams): Promise<boolean> {
  if (!shouldSendTransactionalEmails()) {
    console.info(
      `[Email] Skipping review notification (delivery disabled: ${getEmailDeliveryReason()})`,
    );
    return false;
  }

  const ownerEmail = process.env.OWNER_EMAIL;
  if (!ownerEmail) {
    console.error('[Email] OWNER_EMAIL is not set; review notification was not sent');
    return false;
  }

  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to: [ownerEmail],
      subject: `New review to approve: ${review.authorName} (${review.rating}/5)`,
      html: buildReviewNotificationHtml(review),
    });

    if (error) {
      console.error('[Email] Failed to send review notification:', error);
      return false;
    }
    return true;
  } catch (error) {
    console.error('[Email] Failed to send review notification:', error);
    return false;
  }
}

function buildReviewNotificationHtml(review: ReviewNotificationParams): string {
  const adminUrl = new URL('/admin/reviews', getSiteUrl()).toString();
  const location = review.authorLocation ? `, ${escapeHtml(review.authorLocation)}` : '';

  return `<!DOCTYPE html>
<html>
  <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
    <h1 style="font-size: 20px;">A new review is waiting for approval</h1>
    <p><strong>${escapeHtml(review.authorName)}</strong>${location}<br>
    Rating: ${review.rating} out of 5<br>
    Photos: ${review.photoCount}</p>
    <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(review.body)}</div>
    <p style="margin-top: 24px;">
      <a href="${adminUrl}" style="display: inline-block; padding: 10px 20px; border-radius: 5px; background: #c2410c; color: #fff; text-decoration: none; font-weight: bold;">Open reviews in admin</a>
    </p>
    <p style="font-size: 12px; color: #666;">The review will not appear on the website until you publish it.</p>
  </body>
</html>`;
}
