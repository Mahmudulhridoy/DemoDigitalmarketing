import { MessageSquarePlus, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hasGenuineReviews, reviews } from '@/config/reviews';

/**
 * Only renders ratings and feedback when genuine entries exist in content/reviews.json.
 * Otherwise hides aggregate ratings/counts and shows a refined editorial invitation.
 */
export function ReviewsSection() {
  const hasReviews = hasGenuineReviews();

  return (
    <section className="py-20 lg:py-24">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#8E5630] uppercase">
              Customer Feedback
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-4xl">
              Honest voices, never fabricated.
            </h2>
          </div>
          <Link
            to="/feedback"
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#D8C9B5] bg-[#FFF9F0] px-5 py-2.5 text-xs font-bold text-[#29251F] transition hover:border-[#A66B42]"
          >
            <MessageSquarePlus className="h-4 w-4 text-[#A66B42]" aria-hidden="true" />
            <span>Share feedback</span>
          </Link>
        </div>

        {!hasReviews ? (
          <div className="mt-10 grid items-center gap-8 rounded-[2rem] border border-[#DFD2C0] bg-[#FFF9F0] p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EEE4D5] px-3 py-1 text-[11px] font-bold text-[#4A4238]">
                <span className="h-2 w-2 rounded-full bg-[#526036]" aria-hidden="true" />
                <span>Verified Reviews Only</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#29251F]">
                Be the first to share your experience.
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#574E43]">
                We never publish placeholder testimonials or inflated star counts. Worked with our
                desk recently? Share a candid review to help future buyers decide with confidence.
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Link
                to="/feedback"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#26231F] px-7 py-3.5 text-sm font-bold text-[#FAF5ED] transition hover:bg-[#8E5630]"
              >
                <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                <span>Submit Feedback</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="rounded-3xl border border-[#DFD2C0] bg-[#FFF9F0] p-6"
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-0.5 text-[#C89462]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: Math.min(5, Math.max(1, review.rating)) }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  {review.serviceCode && (
                    <span className="rounded-full bg-[#EEE4D5] px-2.5 py-0.5 text-[10px] font-bold text-[#574E43]">
                      {review.serviceCode}
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#3F3930]">{review.comment}</p>
                <footer className="mt-5 border-t border-[#EAE0D0] pt-3 text-xs">
                  <p className="font-bold text-[#29251F]">{review.author}</p>
                  {review.role && <p className="text-[#574E43]">{review.role}</p>}
                </footer>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
