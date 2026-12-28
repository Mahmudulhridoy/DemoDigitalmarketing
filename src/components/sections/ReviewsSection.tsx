import { MessageSquarePlus, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hasGenuineReviews, reviews } from '@/config/reviews';

/**
 * Only renders ratings and feedback when genuine entries exist in content/reviews.json.
 * Otherwise hides aggregate ratings/counts and shows a calm feedback invitation.
 */
export function ReviewsSection() {
  const hasReviews = hasGenuineReviews();

  return (
    <section className="py-20">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#A66B42] uppercase">
              Customer Feedback
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-4xl">
              Honest voices, never fabricated.
            </h2>
          </div>
          <Link
            to="/feedback"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E2D5C4] bg-[#FFF9F0] px-5 py-2.5 text-xs font-bold text-[#29251F] transition hover:border-[#A66B42]"
          >
            <MessageSquarePlus className="h-4 w-4 text-[#A66B42]" aria-hidden="true" />
            <span>Share feedback</span>
          </Link>
        </div>

        {!hasReviews ? (
          <div className="mt-10 rounded-3xl border border-dashed border-[#D8C9B5] bg-[#FFF9F0] p-8 text-center sm:p-12">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEE4D5] text-[#A66B42]">
              <MessageSquarePlus className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#29251F]">
              No published client reviews yet
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#71675A]">
              We publish only genuine, verified feedback submitted by real clients—no placeholder
              testimonials, fake ratings, or inflated review counts. Worked with us recently? We
              would welcome your candid note.
            </p>
            <Link
              to="/feedback"
              className="mt-6 inline-flex items-center rounded-full bg-[#26231F] px-6 py-2.5 text-xs font-bold text-[#FAF5ED] transition hover:bg-[#A66B42]"
            >
              Submit Feedback
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-[#C89462]" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: Math.min(5, Math.max(1, review.rating)) }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  {review.serviceCode && (
                    <span className="rounded-full bg-[#EEE4D5] px-2.5 py-0.5 text-[10px] font-bold text-[#5F564B]">
                      {review.serviceCode}
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#3F3930]">{review.comment}</p>
                <footer className="mt-5 border-t border-[#EEE4D5] pt-3 text-xs">
                  <p className="font-bold text-[#29251F]">{review.author}</p>
                  {review.role && <p className="text-[#71675A]">{review.role}</p>}
                </footer>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
