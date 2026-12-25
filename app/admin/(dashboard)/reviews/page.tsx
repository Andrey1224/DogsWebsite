import { ReviewAdminPanel } from '@/components/admin/reviews/review-admin-panel';
import { getReviewsForAdmin } from '@/lib/reviews/admin-queries';

export default async function AdminReviewsPage() {
  const reviews = await getReviewsForAdmin();

  return (
    <div className="space-y-8 text-white">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Admin Console
        </p>
        <div>
          <h2 className="text-3xl font-bold">Reviews</h2>
          <p className="text-sm text-slate-400">
            Add, publish, feature, edit, or delete customer reviews. Reviews added in the site code
            are not listed here.
          </p>
        </div>
      </div>

      {reviews ? (
        <ReviewAdminPanel initialReviews={reviews} />
      ) : (
        <p
          role="alert"
          className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-100"
        >
          Reviews could not be loaded. Refresh the page in a minute.
        </p>
      )}
    </div>
  );
}
