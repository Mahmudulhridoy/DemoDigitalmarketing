import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Search, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProductsByCategory, type Product } from '@/config/catalog';
import { categories } from '@/config/categories';
import { useCommandSearch } from '@/hooks/useCommandSearch';
import { useOrderModal } from '@/hooks/useOrderModal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { formatCurrency } from '@/lib/currency';
import { DynamicIcon } from '@/lib/icons';

type NeedFilter = 'all' | 'under-20' | '1yr' | 'fast';

const needChips: { id: NeedFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'under-20', label: 'Under $20' },
  { id: '1yr', label: '1Yr+ Tiers' },
  { id: 'fast', label: 'Same-Day' },
];

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  e.currentTarget.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
  e.currentTarget.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
}

/**
 * Interactive Two-Tap Service Concierge:
 * - Tap 1 (Left Bento / Mobile Pill Rail): Choose goal or category
 * - Tap 2 (Right Dark Espresso Live Panel): Instantly filter and click Buy Now
 * Pure CSS spotlight coordinates (zero React re-renders on mouse move).
 */
export function TwoTapServiceFinder() {
  const [activeId, setActiveId] = useState<string>(categories[0].id);
  const [needFilter, setNeedFilter] = useState<NeedFilter>('all');
  const openOrderModal = useOrderModal((s) => s.openOrderModal);
  const openSearch = useCommandSearch((s) => s.openSearch);
  const reducedMotion = useReducedMotion();

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === activeId) ?? categories[0],
    [activeId]
  );

  const categoryProducts = useMemo(
    () => getProductsByCategory(activeCategory.id),
    [activeCategory.id]
  );

  const filteredProducts = useMemo(() => {
    const list = categoryProducts.filter((p) => {
      if (needFilter === 'under-20') {
        return (p.basePrice ?? p.variations[0]?.price ?? 99) <= 20;
      }
      if (needFilter === '1yr') {
        return p.variations.some((v) => v.name.toLowerCase().includes('1yr'));
      }
      if (needFilter === 'fast') {
        const d = p.delivery.toLowerCase();
        return d.includes('instant') || d.includes('hour') || d.includes('same');
      }
      return true;
    });
    return list.slice(0, 6);
  }, [categoryProducts, needFilter]);

  const selectCategory = (id: string) => {
    setActiveId(id);
    setNeedFilter('all');
  };

  const handleKeyNav = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = categories.findIndex((c) => c.id === activeId);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      selectCategory(categories[(idx + 1) % categories.length].id);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      selectCategory(categories[(idx - 1 + categories.length) % categories.length].id);
    }
  };

  const handleQuickOrder = (product: Product) => {
    openOrderModal(product, 'whatsapp', product.variations[0]?.id);
  };

  return (
    <section
      aria-labelledby="two-tap-heading"
      className="relative overflow-hidden border-y border-[#E2D5C4] bg-[#EEE4D5]/80 py-20 lg:py-24"
    >
      {/* Subtle warm editorial grid texture */}
      <div className="dm-subtle-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="site-container relative">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C3AE] bg-[#FFF9F0] px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] text-[#8E5630] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Two-Tap Concierge</span>
            </span>
            <h2
              id="two-tap-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-4xl lg:text-[2.6rem]"
            >
              Find your service in two taps.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#574E43] sm:text-base">
              Pick a category, then tap any setup on the live board to choose your option and
              order instantly.
            </p>
          </div>

          <button
            type="button"
            onClick={openSearch}
            className="inline-flex min-h-11 w-fit items-center gap-3 rounded-full border border-[#D4C3AE] bg-[#FFF9F0] px-4 py-2 text-xs font-bold text-[#3F3830] shadow-xs transition hover:border-[#A66B42] hover:text-[#29251F]"
          >
            <Search className="h-4 w-4 text-[#A66B42]" aria-hidden="true" />
            <span>Quick Find</span>
            <kbd className="hidden rounded-md border border-[#DFD2C0] bg-[#F5EFE6] px-1.5 py-0.5 font-sans text-[10px] font-bold text-[#574E43] sm:inline-block">
              Ctrl K
            </kbd>
          </button>
        </div>

        {/* Mobile Horizontal Pill Rail (Tap 1) */}
        <div
          role="tablist"
          aria-label="Service categories"
          onKeyDown={handleKeyNav}
          className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2 lg:hidden"
        >
          {categories.map((cat) => {
            const active = cat.id === activeId;
            const count = getProductsByCategory(cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectCategory(cat.id)}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition ${
                  active
                    ? 'border-[#26231F] bg-[#26231F] text-[#FAF5ED] shadow-sm'
                    : 'border-[#D8C9B5] bg-[#FFF9F0] text-[#4A4238]'
                }`}
              >
                <DynamicIcon name={cat.icon} className="h-3.5 w-3.5" />
                <span>{cat.name.split(' & ')[0]}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active ? 'bg-white/18 text-[#FAF5ED]' : 'bg-[#EEE4D5] text-[#574E43]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Desktop Asymmetric Concierge Layout */}
        <div className="mt-6 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT: Tap 1 — Interactive Bento Category Selector */}
          <div
            role="tablist"
            aria-label="Choose a service category"
            onKeyDown={handleKeyNav}
            className="hidden grid-cols-3 gap-3 lg:col-span-5 lg:grid"
          >
            {categories.map((cat, index) => {
              const active = cat.id === activeId;
              const count = getProductsByCategory(cat.id).length;
              // Asymmetric bento spans for visual rhythm (1st & 2nd items feel prominent)
              const spanClass =
                index === 0 || index === 3 ? 'col-span-2' : 'col-span-1';

              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onMouseMove={handleSpotlightMove}
                  onClick={() => selectCategory(cat.id)}
                  className={`dm-spotlight-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-4 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66B42] ${spanClass} ${
                    active
                      ? 'border-[#26231F] bg-[#FFF9F0] shadow-[0_18px_36px_-18px_rgba(38,35,31,0.28)]'
                      : 'border-[#DCCEBC] bg-[#FFF9F0]/75 hover:border-[#A66B42] hover:bg-[#FFF9F0]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="two-tap-active-ring"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 30 }
                      }
                      className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-[#A66B42]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative z-10 flex items-start justify-between gap-2">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-2xl text-[#FAF5ED] transition group-hover:scale-105"
                      style={{
                        backgroundColor: active ? cat.accentColor : '#26231F',
                      }}
                    >
                      <DynamicIcon name={cat.icon} className="h-4.5 w-4.5" />
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                        active
                          ? 'bg-[#26231F] text-[#FAF5ED]'
                          : 'bg-[#EEE4D5] text-[#574E43]'
                      }`}
                    >
                      {count}
                    </span>
                  </div>

                  <div className="relative z-10 mt-5">
                    <p className="font-display text-sm leading-snug font-extrabold text-[#29251F]">
                      {index === 0 || index === 3 ? cat.name : cat.name.split(' & ')[0]}
                    </p>
                    {(index === 0 || index === 3) && (
                      <p className="mt-1 line-clamp-1 text-[11px] font-medium text-[#574E43]">
                        {cat.shortDescription}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Tap 2 — Live Dark-Espresso Preview Board */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-[#463B30] bg-[#26231F] p-6 text-[#FAF5ED] shadow-[0_24px_60px_-24px_rgba(24,18,12,0.45)] sm:p-8 lg:col-span-7">
            {/* Ambient warm radial glow matching active category accent */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-3xl transition-colors duration-500"
              style={{ backgroundColor: activeCategory.accentColor }}
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                role="tabpanel"
                aria-label={activeCategory.name}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex h-full flex-col"
              >
                {/* Board Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#463B30] pb-5">
                  <div className="flex items-center gap-3.5">
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[#FAF5ED] shadow-md"
                      style={{ backgroundColor: activeCategory.accentColor }}
                    >
                      <DynamicIcon name={activeCategory.icon} className="h-5.5 w-5.5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.14em] text-[#DFB084] uppercase">
                        Tap 2 · {categoryProducts.length} Ready Options
                      </p>
                      <h3 className="font-display text-xl font-extrabold tracking-tight text-[#FAF5ED] sm:text-2xl">
                        {activeCategory.name}
                      </h3>
                    </div>
                  </div>

                  {/* Quick Filter Chips */}
                  <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Quick filter">
                    {needChips.map((chip) => {
                      const activeChip = chip.id === needFilter;
                      return (
                        <button
                          key={chip.id}
                          type="button"
                          onClick={() => setNeedFilter(chip.id)}
                          aria-pressed={activeChip}
                          className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                            activeChip
                              ? 'bg-[#FAF5ED] text-[#26231F]'
                              : 'border border-[#4F4337] bg-[#332D26] text-[#DFD7CB] hover:border-[#C89462]'
                          }`}
                        >
                          {chip.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Product Grid inside Dark Board */}
                <div className="mt-5 flex-1">
                  {filteredProducts.length === 0 ? (
                    <div className="flex h-44 flex-col items-center justify-center rounded-2xl border border-dashed border-[#4F4337] bg-[#2E2923] px-6 text-center">
                      <p className="font-display text-sm font-bold text-[#FAF5ED]">
                        No items match this quick filter
                      </p>
                      <button
                        type="button"
                        onClick={() => setNeedFilter('all')}
                        className="mt-3 rounded-full bg-[#FAF5ED] px-4 py-1.5 text-xs font-bold text-[#26231F]"
                      >
                        Show all in {activeCategory.name.split(' & ')[0]}
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {filteredProducts.map((product) => {
                        const startPrice =
                          product.basePrice ?? product.variations[0]?.price ?? 9.99;
                        return (
                          <div
                            key={product.id}
                            className="group flex flex-col justify-between rounded-2xl border border-[#463B30] bg-[#332D26]/90 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[#C89462] hover:bg-[#3A322A]"
                          >
                            <div className="flex items-start justify-between gap-2.5">
                              <Link
                                to={`/product/${product.slug}`}
                                className="flex min-w-0 items-center gap-3"
                              >
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#26231F] text-[#DFB084]">
                                  <DynamicIcon name={product.icon} className="h-4 w-4" />
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate font-display text-sm font-bold text-[#FAF5ED] group-hover:text-[#DFB084]">
                                    {product.name}
                                  </p>
                                  <p className="truncate text-[11px] text-[#CFC6B8]">
                                    {product.delivery}
                                  </p>
                                </div>
                              </Link>
                              <Link
                                to={`/product/${product.slug}`}
                                aria-label={`Open ${product.name}`}
                                className="rounded-lg p-1 text-[#CFC6B8] hover:text-[#FAF5ED]"
                              >
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            </div>

                            <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#463B30] pt-3">
                              <div className="flex items-baseline gap-1">
                                <span className="text-[10px] font-medium text-[#CFC6B8]">From</span>
                                <span className="font-display text-base font-extrabold text-[#FAF5ED]">
                                  {formatCurrency(startPrice)}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleQuickOrder(product)}
                                className="inline-flex min-h-9 items-center rounded-full bg-[#FAF5ED] px-4 py-1.5 text-[11px] font-extrabold text-[#26231F] transition hover:bg-[#DFB084]"
                              >
                                Buy Now
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Board Footer CTA */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#463B30] pt-5">
                  <p className="text-xs text-[#CFC6B8]">{activeCategory.shortDescription}</p>
                  <Link
                    to={`/categories/${activeCategory.slug}`}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#C89462] px-5 py-2 text-xs font-extrabold text-[#26231F] transition hover:bg-[#FAF5ED]"
                  >
                    <span>Explore {activeCategory.name.split(' & ')[0]}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
