import { faqItems } from '@/config/faq';
import { usePageSeo } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { FAQAccordion } from '@/components/ui/FAQAccordion';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function FAQPage() {
  usePageSeo({
    title: 'Frequently Asked Questions',
    description:
      'Answers regarding ordering, package tiers, instant Telegram & WhatsApp dispatch, and 7-day support.',
    path: '/faq',
    schema: faqSchema,
  });

  return (
    <div className="py-12 md:py-16">
      <div className="site-container max-w-3xl">
        <Breadcrumbs items={[{ label: 'FAQ' }]} />
        <div className="border-b border-[#E2D5C4] pb-8">
          <p className="text-xs font-bold tracking-[0.14em] text-[#8E5630] uppercase">Support</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-5xl">
            Frequently Asked Questions
          </h1>
        </div>
        <div className="mt-10">
          <FAQAccordion items={faqItems} />
        </div>
      </div>
    </div>
  );
}
