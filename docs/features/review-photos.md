# Customer Reviews

**Updated:** December 25, 2026

The site no longer collects reviews. Families are sent to Google, where a review helps the business most, and selected reviews are shown on `/reviews` and in the home page carousel.

## Where reviews come from

| Source                     | How to add                                       | Best for                   |
| -------------------------- | ------------------------------------------------ | -------------------------- |
| Code (main way)            | Add an entry to `lib/reviews/curated-reviews.ts` | Reviews copied from Google |
| Database (`reviews` table) | **Add review** in `/admin/reviews`               | Quick additions and edits  |

`getPublishedReviews()` in `lib/reviews/queries.ts` merges both, newest first. Do not add the same review in both places. Code reviews are not listed in the admin panel.

## Rules

- Publish real customer reviews only, in the author's own words and with the real rating. No sample or placeholder reviews: if the database is unavailable, the page shows only the code reviews and the Google links.
- Set `source: 'google'` for Google reviews so the card is labelled and linked to the profile.
- Ask for reviews neutrally: no incentives and no hint at a rating (`EBL-D-005`).
- Do not add `aggregateRating` markup.

## Google links

`BUSINESS_PROFILE.googleReviewUrl` opens the review window; `BUSINESS_PROFILE.googleProfileUrl` opens the profile. Both live in `lib/config/business.ts` and are used by `components/reviews/google-review-cta.tsx`.

## Admin

Every action in `app/admin/(dashboard)/reviews/actions.ts` checks the admin session itself, because the middleware only guards page URLs.

Photos: put files in `public/images/reviews/` and list their paths, or paste existing public URLs. Older photos stay in the Supabase `reviews` bucket.
