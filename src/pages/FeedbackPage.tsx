import { Copy, MessageCircle, Send, Star } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { siteConfig } from '@/config/site';
import { useToast } from '@/hooks/useToast';
import { getMailtoUrl, getTelegramUrl, getWhatsAppUrl } from '@/lib/orderMessage';
import { usePageSeo } from '@/lib/seo';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

type FeedbackFormValues = {
  author: string;
  serviceCode: string;
  comment: string;
};

export default function FeedbackPage() {
  usePageSeo({
    title: 'Customer Feedback',
    description:
      'Genuine customer reviews only. Share candid feedback about your setup or consultation experience.',
    path: '/feedback',
  });

  const [rating, setRating] = useState(5);
  const pushToast = useToast((s) => s.pushToast);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FeedbackFormValues>({
    defaultValues: { author: '', serviceCode: '', comment: '' },
  });

  const buildMessage = (data: FeedbackFormValues) =>
    [
      `Customer Feedback for ${siteConfig.fullName}`,
      `Name: ${data.author}`,
      `Service Code: ${(data.serviceCode || 'CS').toUpperCase()}`,
      `Rating: ${rating}/5`,
      `Comment: ${data.comment}`,
    ].join('\n');

  const onSubmit = async (data: FeedbackFormValues) => {
    const text = buildMessage(data);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore clipboard failures
    }
    const tg = getTelegramUrl(text);
    const wa = getWhatsAppUrl(text);
    const mail = getMailtoUrl('Customer Feedback', text);

    if (tg) {
      window.open(tg, '_blank', 'noopener,noreferrer');
    } else if (wa) {
      window.open(wa, '_blank', 'noopener,noreferrer');
    } else if (mail) {
      window.location.href = mail;
    }

    pushToast({
      title: 'Feedback summary prepared & copied',
      description: 'Reviews are verified manually before adding to content/reviews.json.',
      tone: 'success',
    });
    reset();
  };

  return (
    <div className="py-12 md:py-16">
      <div className="site-container">
        <Breadcrumbs items={[{ label: 'Feedback' }]} />
        <div className="border-b border-[#E2D5C4] pb-8">
          <p className="text-xs font-bold tracking-[0.14em] text-[#A66B42] uppercase">
            Transparency Portal
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#29251F] sm:text-5xl">
            Customer Feedback
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#71675A]">
            Only genuine client feedback manually verified and added to{' '}
            <code>content/reviews.json</code> is published on this website.
          </p>
        </div>
      </div>

      <ReviewsSection />

      <div className="site-container max-w-3xl pb-12">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-5 rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6 sm:p-8"
        >
          <div>
            <h2 className="font-display text-xl font-bold text-[#29251F]">
              Submit Verified Experience
            </h2>
            <p className="mt-1 text-xs text-[#71675A]">
              Share your candid note. This static site copies your formatted review for manual
              submission—nothing is auto-published or fabricated.
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-bold text-[#5F564B]">Your Rating</span>
            <div className="flex items-center gap-1.5" role="group" aria-label="Select rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`${star} star${star === 1 ? '' : 's'}`}
                  aria-pressed={rating === star}
                  className="rounded-xl p-1.5 transition hover:bg-[#EEE4D5]"
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= rating ? 'fill-[#C89462] text-[#C89462]' : 'text-[#D8C9B5]'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-xs font-semibold text-[#71675A]">{rating} / 5</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-[#5F564B]">Your Name *</span>
              <input
                type="text"
                {...register('author', { required: 'Please enter your name.' })}
                className="w-full rounded-xl border border-[#E2D5C4] bg-white px-3.5 py-2.5 text-sm focus:border-[#A66B42] focus:outline-none"
              />
              {errors.author && (
                <span className="text-xs text-[#9C4426]">{errors.author.message}</span>
              )}
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-[#5F564B]">Service Code (optional)</span>
              <input
                type="text"
                maxLength={2}
                placeholder="e.g. SH, BM, RM"
                {...register('serviceCode')}
                className="w-full rounded-xl border border-[#E2D5C4] bg-white px-3.5 py-2.5 text-sm font-bold tracking-widest uppercase focus:border-[#A66B42] focus:outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-[#5F564B]">Your Feedback *</span>
            <textarea
              rows={4}
              placeholder="How was the setup experience, communication, and handover?"
              {...register('comment', {
                required: 'Please enter your feedback.',
                minLength: { value: 12, message: 'Please write at least 12 characters.' },
              })}
              className="w-full rounded-xl border border-[#E2D5C4] bg-white px-3.5 py-2.5 text-sm focus:border-[#A66B42] focus:outline-none"
            />
            {errors.comment && (
              <span className="text-xs text-[#9C4426]">{errors.comment.message}</span>
            )}
          </label>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#26231F] px-6 py-3 text-sm font-bold text-[#FAF5ED] transition hover:bg-[#A66B42]"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Prepare Feedback</span>
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#71675A]">
              <Send className="h-3.5 w-3.5 text-[#A66B42]" aria-hidden="true" />
              <MessageCircle className="h-3.5 w-3.5 text-[#777B55]" aria-hidden="true" />
              Dispatched via Telegram, WhatsApp, or Email
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
