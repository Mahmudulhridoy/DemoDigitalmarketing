import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '@/config/blog';
import { products, type Product } from '@/config/catalog';
import { categories } from '@/config/categories';
import { faqItems } from '@/config/faq';
import { seoDefaults } from '@/config/seo';
import { siteConfig } from '@/config/site';
import { DynamicIcon } from '@/lib/icons';
import { getGmailComposeUrl, getTelegramUrl, getWhatsAppUrl } from '@/lib/orderMessage';
import { usePageSeo } from '@/lib/seo';
import { BlogCard } from '@/components/blog/BlogCard';
import { CategoryCard } from '@/components/catalog/CategoryCard';
import { ProductCard } from '@/components/catalog/ProductCard';
import { ProductMarquee } from '@/components/catalog/ProductMarquee';
import { QuickViewModal } from '@/components/catalog/QuickViewModal';
import { PendulumHero } from '@/components/hero/PendulumHero';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { GmailIcon, TelegramIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { FilterTabs } from '@/components/ui/FilterTabs';
import { SearchInput } from '@/components/ui/SearchInput';

export default function HomePage() {
  usePageSeo({
    title: seoDefaults.defaultTitle,
    description: seoDefaults.defaultDescription,
    path: '/',
  });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [catalogTab, setCatalogTab] = useState('all');
  const [catalogQuery, setCatalogQuery] = useState('');

  const latestPosts = blogPosts.slice(0, 3);

  const quickTabs = useMemo(
    () => [
      { id: 'all', label: 'All', count: products.length },
      ...categories.map((c) => ({
        id: c.id,
        label: c.name.split(' & ')[0],
        count: products.filter((p) => p.category === c.id).length,
      })),
    ],
    []
  );

  const filteredPreview = useMemo(() => {
    const q = catalogQuery.trim().toLowerCase();
    const matched = products.filter((p) => {
      if (catalogTab !== 'all' && p.category !== catalogTab) return false;
      if (!q) return true;
      return (
        p.code.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.variations.some((v) => v.name.toLowerCase().includes(q))
      );
    });
    const sorted = [...matched].sort(
      (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    );
    return sorted.slice(0, 12);
  }, [catalogTab, catalogQuery]);

  const tgDirect = getTelegramUrl(`Hello ${siteConfig.fullName}! I would like to place an order.`);
  const waDirect = getWhatsAppUrl(`Hello ${siteConfig.fullName}! I would like to place an order.`);
  const gmailDirect = getGmailComposeUrl(
    `Inquiry — ${siteConfig.fullName}`,
    `Hello ${siteConfig.fullName}! I would like to discuss an order.`
  );

  return (
    <div>
      {/* 1. Single Full-Viewport Signature Pendulum Hero */}
      <PendulumHero />

      {/* 2. Slow, Calm Infinite Scrolling Marquee Ticker */}
      <ProductMarquee />

      {/* 3. Minimal, Spacious Product Explorer */}
      <section className="bg-[#F5EFE6] py-20 lg:py-24">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#8E5630] uppercase">
                Catalog
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-4xl">
                Explore Digital Setups
              </h2>
            </div>
            <div className="w-full md:max-w-xs">
              <SearchInput
                id="home-catalog-search"
                value={catalogQuery}
                onChange={setCatalogQuery}
                placeholder="Search Gmail, Voice, Shopify..."
              />
            </div>
          </div>

          <div className="mt-7">
            <FilterTabs tabs={quickTabs} activeId={catalogTab} onChange={setCatalogTab} />
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredPreview.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to="/catalog"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#26231F] px-7 py-3.5 text-sm font-bold text-[#FAF5ED] transition hover:bg-[#8E5630]"
            >
              <span>View All {products.length} Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Categories Directory */}
      <section className="border-y border-[#E2D5C4] bg-[#EEE4D5]/70 py-20 lg:py-24">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#8E5630] uppercase">
                Categories
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-4xl">
                Browse by Category
              </h2>
            </div>
            <Link
              to="/categories"
              className="inline-flex min-h-11 w-fit items-center gap-1.5 rounded-full border border-[#D8C9B5] bg-[#FFF9F0] px-5 py-2.5 text-xs font-bold text-[#29251F] transition hover:border-[#26231F]"
            >
              <span>All categories</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Minimal 4-Step Ordering Flow */}
      <section className="bg-[#26231F] py-20 text-[#FAF5ED] lg:py-24">
        <div className="site-container">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#DFB084] uppercase">
              How It Works
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Order in 4 simple steps.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '01',
                icon: 'search',
                title: 'Pick a Product',
                desc: 'Choose from email, voice, social, developer, or storefront setups.',
              },
              {
                step: '02',
                icon: 'layers',
                title: 'Select Option & Qty',
                desc: 'Pick your preferred package tier and quantity.',
              },
              {
                step: '03',
                icon: 'message-square',
                title: 'Send on Chat',
                desc: 'Dispatch your pre-filled order sheet via WhatsApp or Telegram.',
              },
              {
                step: '04',
                icon: 'check-circle-2',
                title: 'Fast Delivery',
                desc: 'Receive complete setup handover backed by 7-day support.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-[#463B30] bg-[#332D26] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-extrabold text-[#DFB084]">
                    {item.step}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#26231F] text-[#DFB084]">
                    <DynamicIcon name={item.icon} className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#FAF5ED]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D6CEC2]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Latest Blog Articles */}
      <section className="bg-[#F5EFE6] py-20 lg:py-24">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#8E5630] uppercase">
                Blog
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-4xl">
                Guides &amp; Checklists
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex min-h-11 w-fit items-center gap-1.5 rounded-full border border-[#D8C9B5] bg-[#FFF9F0] px-5 py-2.5 text-xs font-bold text-[#29251F] hover:border-[#A66B42]"
            >
              <span>All articles</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Customer Reviews */}
      <div className="border-t border-[#E2D5C4] bg-[#EEE4D5]/65">
        <ReviewsSection />
      </div>

      {/* 8. FAQ */}
      <section className="border-t border-[#E2D5C4] bg-[#F5EFE6] py-20 lg:py-24">
        <div className="site-container max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.14em] text-[#8E5630] uppercase">FAQ</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-4xl">
              Common Questions
            </h2>
          </div>
          <div className="mt-10">
            <FAQAccordion items={faqItems} />
          </div>
        </div>
      </section>

      {/* 9. Clean Direct Contact CTA (No phone numbers beside button labels) */}
      <section className="border-t border-[#E2D5C4] bg-[#EEE4D5]/70 py-20">
        <div className="site-container">
          <div className="rounded-[2rem] border border-[#3E352D] bg-[#26231F] px-6 py-14 text-center text-[#FAF5ED] sm:px-12">
            <p className="text-xs font-bold tracking-[0.16em] text-[#DFB084] uppercase">
              Direct Support
            </p>
            <h2 className="mx-auto mt-3 max-w-xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to place an order?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#D6CEC2]">
              Message our desk directly on WhatsApp, Telegram, or Email for fast fulfillment and
              custom agency quotes.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={waDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#166534] px-7 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#14532D]"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>WhatsApp</span>
              </a>

              <a
                href={tgDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0369A1] px-7 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#075985]"
              >
                <TelegramIcon className="h-4.5 w-4.5" />
                <span>Telegram</span>
              </a>

              <a
                href={gmailDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#5B4F43] bg-[#332D26] px-7 py-3.5 text-sm font-bold text-[#FAF5ED] transition hover:border-[#DFB084]"
              >
                <GmailIcon className="h-4.5 w-4.5 text-[#F87171]" />
                <span>Gmail</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
