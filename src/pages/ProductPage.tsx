import { ArrowRight, Check, Clock, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getBlogPostBySlug } from '@/config/blog';
import { getProductBySlug, getRelatedProducts, type Product } from '@/config/catalog';
import { getCategoryById } from '@/config/categories';
import { getProductDetailExtra } from '@/config/productDetails';
import { siteConfig } from '@/config/site';
import { useCart } from '@/hooks/useCart';
import { useInquiry } from '@/hooks/useInquiry';
import { useToast } from '@/hooks/useToast';
import { formatCurrency } from '@/lib/currency';
import { DynamicIcon } from '@/lib/icons';
import { buildOrderSummaryMessage, getTelegramUrl, getWhatsAppUrl } from '@/lib/orderMessage';
import { usePageSeo } from '@/lib/seo';
import { ProductCard } from '@/components/catalog/ProductCard';
import { QuickViewModal } from '@/components/catalog/QuickViewModal';
import { TelegramIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EmptyState } from '@/components/ui/EmptyState';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { QuantitySelector } from '@/components/ui/QuantitySelector';

export default function ProductPage() {
  const { slug = '' } = useParams();
  const navigate = useNavigate();
  const product = getProductBySlug(slug);

  const [selectedVariationId, setSelectedVariationId] = useState(
    product?.variations[0]?.id ?? ''
  );
  const [quantity, setQuantity] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const addItem = useCart((s) => s.addItem);
  const openDrawer = useCart((s) => s.openDrawer);
  const openInquiry = useInquiry((s) => s.openInquiry);
  const pushToast = useToast((s) => s.pushToast);

  useEffect(() => {
    setSelectedVariationId(product?.variations[0]?.id ?? '');
    setQuantity(1);
  }, [product?.id, product?.variations]);

  const productSchema = useMemo(() => {
    if (!product) return undefined;
    const prices = product.variations.map((v) => v.price);
    const lowPrice = prices.length ? Math.min(...prices) : product.basePrice ?? 9.99;
    const highPrice = prices.length ? Math.max(...prices) : lowPrice;
    const faqEntries = getProductDetailExtra(product.slug).faq;
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product',
          name: product.name,
          sku: product.code,
          description: product.description,
          category: product.category,
          brand: { '@type': 'Brand', name: siteConfig.fullName },
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: siteConfig.currency,
            lowPrice: lowPrice.toFixed(2),
            highPrice: highPrice.toFixed(2),
            offerCount: Math.max(1, product.variations.length),
            availability: 'https://schema.org/InStock',
          },
        },
        ...(faqEntries.length > 0
          ? [
              {
                '@type': 'FAQPage',
                mainEntity: faqEntries.map((entry) => ({
                  '@type': 'Question',
                  name: entry.q,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: entry.a,
                  },
                })),
              },
            ]
          : []),
      ],
    };
  }, [product]);

  usePageSeo({
    title: product ? product.name : 'Product Not Found',
    description: product?.description ?? 'The requested product could not be found.',
    path: `/product/${slug}`,
    type: 'product',
    schema: productSchema,
  });

  if (!product) {
    return (
      <div className="site-container py-20">
        <EmptyState
          title="Product not found"
          description="This item may have moved or been updated."
          actionLabel="Back to catalog"
          actionHref="/catalog"
        />
      </div>
    );
  }

  const category = getCategoryById(product.category);
  const detail = getProductDetailExtra(product.slug);
  const related = getRelatedProducts(product, 4);
  const relatedGuides = detail.relatedGuideSlugs
    .map((gSlug) => getBlogPostBySlug(gSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const hasFixedPrice = !product.contactOnly && product.variations.length > 0;
  const activeVariation =
    product.variations.find((v) => v.id === selectedVariationId) ?? product.variations[0];

  const handleAddToCart = (openCart = true) => {
    if (!activeVariation) return;
    addItem({
      productId: product.id,
      code: product.code,
      name: product.name,
      slug: product.slug,
      icon: product.icon,
      variationId: activeVariation.id,
      variationName: activeVariation.name,
      price: activeVariation.price,
      quantity,
    });
    pushToast({
      title: `Added ${product.name}`,
      description: `${activeVariation.name} (${quantity}×)`,
      tone: 'success',
    });
    if (openCart) openDrawer();
  };

  const singleOrderMessage =
    hasFixedPrice && activeVariation
      ? buildOrderSummaryMessage([
          {
            productId: product.id,
            code: product.code,
            name: product.name,
            variationId: activeVariation.id,
            variationName: activeVariation.name,
            price: activeVariation.price,
            quantity,
          },
        ])
      : '';
  const waUrl = singleOrderMessage ? getWhatsAppUrl(singleOrderMessage) : '';
  const tgUrl = singleOrderMessage ? getTelegramUrl(singleOrderMessage) : '';

  return (
    <div className="py-12 md:py-16">
      <div className="site-container">
        <Breadcrumbs
          items={[
            { label: 'Catalog', href: '/catalog' },
            ...(category
              ? [{ label: category.name, href: `/categories/${category.slug}` }]
              : []),
            { label: product.name },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Content */}
          <div className="space-y-6 lg:col-span-7">
            {/* Hero Header Card */}
            <div className="relative overflow-hidden rounded-3xl border border-[#DFD2C0] bg-[#FFF9F0] p-6 shadow-[0_18px_40px_-28px_rgba(41,37,31,0.28)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-[#C89462]/15 blur-3xl"
              />
              <div className="relative flex flex-wrap items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#26231F] text-[#E6C59E] shadow-sm">
                  <DynamicIcon name={product.icon} className="h-7 w-7" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {category && (
                      <Link
                        to={`/categories/${category.slug}`}
                        className="rounded-full border border-[#DFD2C0] bg-[#F5EFE6] px-3 py-1 font-bold text-[#4A4238] transition hover:border-[#A66B42] hover:text-[#29251F]"
                      >
                        {category.name}
                      </Link>
                    )}
                    <span className="rounded-full bg-[#26231F] px-2.5 py-1 font-display font-bold tracking-wider text-[#E6C59E]">
                      {product.code}
                    </span>
                    {product.badge && (
                      <span className="rounded-full border border-[#A66B42]/30 bg-[#A66B42]/10 px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-[#7C4823] uppercase">
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <h1 className="mt-2.5 font-display text-3xl leading-tight font-extrabold tracking-tight text-[#29251F] sm:text-4xl">
                    {product.name}
                  </h1>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed font-medium text-[#574E43] sm:text-[15px]">
                    {product.subtitle}
                  </p>
                </div>
              </div>

              <div className="relative mt-6 grid gap-3 border-t border-[#EAE0D0] pt-5 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 rounded-2xl bg-[#F5EFE6]/75 px-3.5 py-2.5 text-xs text-[#4A4238]">
                  <Clock className="h-4 w-4 shrink-0 text-[#8E5630]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold tracking-wider text-[#71675A] uppercase">
                      Delivery
                    </span>
                    <strong className="truncate font-bold text-[#29251F]">
                      {product.delivery}
                    </strong>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl bg-[#F5EFE6]/75 px-3.5 py-2.5 text-xs text-[#4A4238]">
                  <ShoppingBag className="h-4 w-4 shrink-0 text-[#8E5630]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold tracking-wider text-[#71675A] uppercase">
                      Fulfillment
                    </span>
                    <strong className="truncate font-bold text-[#29251F]">
                      {product.format}
                    </strong>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl bg-[#F5EFE6]/75 px-3.5 py-2.5 text-xs text-[#4A4238]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#526036]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold tracking-wider text-[#71675A] uppercase">
                      Support
                    </span>
                    <strong className="truncate font-bold text-[#29251F]">
                      7-day coverage
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial SEO Overview & Handover Bento */}
            <section className="overflow-hidden rounded-3xl border border-[#DFD2C0] bg-[#FFF9F0] shadow-[0_18px_40px_-28px_rgba(41,37,31,0.22)]">
              <div className="h-1 w-full bg-gradient-to-r from-[#26231F] via-[#A66B42] to-[#C89462]" />
              <div className="p-6 sm:p-8">
                <p className="text-[11px] font-bold tracking-[0.14em] text-[#8E5630] uppercase">
                  Overview
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#29251F]">
                  About {product.name}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#3F3930]">
                  {product.description}
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {/* Light Sand Bento Card */}
                  <div className="rounded-2xl border border-[#E2D5C4] bg-[#F5EFE6] p-5">
                    <p className="text-[11px] font-bold tracking-[0.12em] text-[#574E43] uppercase">
                      What to Prepare
                    </p>
                    <ul className="mt-3.5 space-y-2.5">
                      {detail.requirements.map((req) => (
                        <li
                          key={req}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#3F3930]"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#526036]/15 text-[#526036]">
                            <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                          </span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Deep Espresso Dark Bento Card */}
                  <div className="flex flex-col justify-between rounded-2xl border border-[#463B30] bg-[#26231F] p-5 text-[#FAF5ED]">
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.12em] text-[#E6C59E] uppercase">
                        Support &amp; Handover
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-[#EAE0D0]">
                        {detail.support}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-[#463B30] pt-4 text-[11px] font-semibold">
                      <span className="rounded-full border border-[#463B30] bg-[#332D26] px-2.5 py-1 text-[#E6C59E]">
                        {product.delivery}
                      </span>
                      <span className="rounded-full border border-[#463B30] bg-[#332D26] px-2.5 py-1 text-[#EAE0D0]">
                        {product.format}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Included Highlights */}
            <section className="rounded-3xl border border-[#DFD2C0] bg-[#FFF9F0] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-xl font-extrabold tracking-tight text-[#29251F]">
                  What&apos;s Included
                </h2>
                <span className="rounded-full bg-[#EEE4D5] px-2.5 py-0.5 text-[11px] font-bold text-[#574E43]">
                  {product.highlights.length} items
                </span>
              </div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {product.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2.5 rounded-2xl border border-[#EAE0D0] bg-[#F5EFE6]/65 px-4 py-3 text-sm font-medium text-[#3F3930]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#526036]/15 text-[#526036]">
                      <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
                    </span>
                    <span className="leading-snug">{hl}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Clean Specifications */}
            <section className="rounded-3xl border border-[#DFD2C0] bg-[#FFF9F0] p-6 sm:p-8">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-[#29251F]">
                Specifications
              </h2>
              <dl className="mt-4 divide-y divide-[#EAE0D0] text-sm">
                {[
                  { label: 'Code', value: product.code },
                  { label: 'Category', value: category?.name ?? product.category },
                  { label: 'Estimated Delivery', value: product.delivery },
                  { label: 'Fulfillment', value: product.format },
                  { label: 'Support Window', value: '7-day configuration support' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="text-xs font-bold tracking-wider text-[#71675A] uppercase">
                      {row.label}
                    </dt>
                    <dd className="font-semibold text-[#29251F] sm:col-span-2">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* FAQ */}
            <section>
              <h2 className="mb-4 font-display text-xl font-extrabold tracking-tight text-[#29251F]">
                Common Questions
              </h2>
              <FAQAccordion
                items={detail.faq.map((entry, idx) => ({
                  id: `${product.slug}-faq-${idx}`,
                  question: entry.q,
                  answer: entry.a,
                }))}
              />
            </section>
          </div>

          {/* Right Sticky Order Box */}
          <div className="lg:col-span-5">
            <aside className="sticky top-24 overflow-hidden rounded-3xl border border-[#DFD2C0] bg-[#FFF9F0] shadow-[0_24px_48px_-28px_rgba(41,37,31,0.32)]">
              {hasFixedPrice && activeVariation ? (
                <>
                  <div className="bg-[#26231F] px-6 py-5 text-[#FAF5ED] sm:px-7">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[11px] font-bold tracking-[0.14em] text-[#E6C59E] uppercase">
                        Instant Order
                      </p>
                      <span className="truncate rounded-full border border-[#463B30] bg-[#332D26] px-2.5 py-0.5 text-[10px] font-bold text-[#EAE0D0]">
                        {activeVariation.name}
                      </span>
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-display text-4xl font-extrabold tracking-tight text-[#FAF5ED]">
                        {formatCurrency(activeVariation.price * quantity)}
                      </span>
                      <span className="text-xs font-semibold text-[#C8B9A6]">
                        total ({quantity}×)
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    {/* Option Selector */}
                    <div className="space-y-2">
                      <p className="text-xs font-bold tracking-wider text-[#574E43] uppercase">
                        {product.variations.length > 1 ? 'Select Option' : 'Available Option'}
                      </p>
                      {product.variations.map((v) => {
                        const active = v.id === activeVariation.id;
                        return (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => setSelectedVariationId(v.id)}
                            aria-pressed={active}
                            className={`min-h-12 w-full rounded-2xl border p-4 text-left transition ${
                              active
                                ? 'border-[#A66B42] bg-[#A66B42]/10 shadow-[inset_0_0_0_1px_rgba(166,107,66,0.22)]'
                                : 'border-[#E2D5C4] bg-white hover:border-[#A66B42]'
                            }`}
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-display text-sm font-bold text-[#29251F]">
                                {v.name}
                              </span>
                              <span className="font-display text-base font-extrabold text-[#8E5630]">
                                {formatCurrency(v.price)}
                              </span>
                            </div>
                            {v.description && (
                              <p className="mt-1 text-xs leading-relaxed text-[#574E43]">
                                {v.description}
                              </p>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Quantity */}
                    <div className="mt-5 flex items-center justify-between border-t border-[#EAE0D0] pt-5">
                      <span className="text-xs font-bold text-[#4A4238]">Quantity</span>
                      <QuantitySelector value={quantity} onChange={setQuantity} />
                    </div>

                    {/* WCAG AA High-Contrast Order Buttons (No numbers displayed) */}
                    <div className="mt-6 space-y-2.5">
                      <div className="grid grid-cols-2 gap-2.5">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#166534] px-4 py-3 text-xs font-extrabold text-white transition hover:bg-[#14532D]"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          <span>WhatsApp</span>
                        </a>
                        <a
                          href={tgUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0369A1] px-4 py-3 text-xs font-extrabold text-white transition hover:bg-[#075985]"
                        >
                          <TelegramIcon className="h-4 w-4" />
                          <span>Telegram</span>
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(true)}
                        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#26231F] px-6 py-3 text-sm font-bold text-[#FAF5ED] transition hover:bg-[#8E5630]"
                      >
                        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                        <span>Add to Cart</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          handleAddToCart(false);
                          navigate('/cart');
                        }}
                        className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#26231F] bg-white px-6 py-2.5 text-xs font-bold text-[#29251F] transition hover:bg-[#F5EFE6]"
                      >
                        <span>View Order Summary</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-4 p-6 sm:p-7">
                  <p className="font-display text-2xl font-extrabold text-[#29251F]">
                    Custom Quote
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openInquiry({ code: product.code, name: product.name, slug: product.slug })
                    }
                    className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#26231F] px-6 py-3.5 text-sm font-bold text-[#FAF5ED] transition hover:bg-[#8E5630]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </aside>
          </div>
        </div>

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-[#29251F]">Related Guides</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {relatedGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  to={`/blog/${guide.slug}`}
                  className="rounded-2xl border border-[#DFD2C0] bg-[#FFF9F0] p-5 transition hover:border-[#A66B42]"
                >
                  <p className="text-xs font-bold text-[#8E5630] uppercase">
                    {guide.category} · {guide.readingTime} min
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold text-[#29251F]">
                    {guide.title}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related Products */}
        <section className="mt-16">
          <h2 className="mb-6 font-display text-2xl font-bold text-[#29251F]">
            Related Products
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </section>
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
