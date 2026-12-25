import { ExternalLink, PenLine } from 'lucide-react';

import { BUSINESS_PROFILE } from '@/lib/config/business';

/** Google and the FTC require a neutral request: no incentives and no hint at a rating. */
export function GoogleReviewCta() {
  return (
    <section
      aria-labelledby="google-review-heading"
      className="rounded-3xl border border-slate-700/50 bg-[#1E293B]/50 p-6 text-center sm:p-12"
    >
      <h2 id="google-review-heading" className="mb-3 text-3xl font-bold text-white">
        Share your experience on Google
      </h2>
      <p className="mx-auto mb-8 max-w-xl text-slate-400">
        Have you brought home a puppy from us? Your honest feedback helps other families decide.
      </p>
      <div className="flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
        <a
          href={BUSINESS_PROFILE.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-4 font-bold text-slate-950! transition hover:bg-orange-400"
        >
          <PenLine size={18} aria-hidden="true" />
          Leave a Google review
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a
          href={BUSINESS_PROFILE.googleProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 px-6 py-4 font-bold text-white! transition hover:bg-slate-800"
        >
          Read our Google reviews
          <ExternalLink size={18} aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
