import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, type Product } from '@/config/catalog';
import { categories } from '@/config/categories';
import { usePageSeo } from '@/lib/seo';
import { ProductGrid } from '@/components/catalog/ProductGrid';
import { QuickViewModal } from '@/components/catalog/QuickViewModal';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EmptyState } from '@/components/ui/EmptyState';
import { FilterTabs } from '@/components/ui/FilterTabs';
import { SearchInput } from '@/components/ui/SearchInput';

type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'name';

export default function CatalogPage() {
  usePageSeo({
    title: 'Catalog',
    description:
      'Browse all Digital Marketing offerings with Fresh, 2FA Hardened, 1Yr+ Legacy, and Agency tiers.',
    path: '/catalog',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [categoryFilter, setCategoryFilter] = useState(initialCat);
  const [tierFilter, setTierFilter] = useState<'all' | 'under-20' | 'under-50' | '1yr'>('all');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const tabs = useMemo(
    () => [
      { id: 'all', label: 'All Products', count: products.length },
      ...categories.map((cat) => ({
        id: cat.id,
        label: cat.name.split(' & ')[0],
        count: products.filter((p) => p.category === cat.id).length,
      })),
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      const base = p.basePrice ?? 0;
      if (tierFilter === 'under-20' && base > 20) return false;
      if (tierFilter === 'under-50' && base > 50) return false;
      if (
        tierFilter === '1yr' &&
        !p.variations.some((v) => {
          const name = v.name.toLowerCase();
          return (
            name.includes('1yr') ||
            name.includes('1 year') ||
            name.includes('1+ year') ||
            name.includes('5 year') ||
            name.includes('aged')
          );
        })
      ) {
        return false;
      }

      if (!q) return true;
      return (
        p.code.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.variations.some((v) => v.name.toLowerCase().includes(q)) ||
        p.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'name') return a.name.localeCompare(b.name);
      if (sortMode === 'price-asc') return (a.basePrice ?? 0) - (b.basePrice ?? 0);
      if (sortMode === 'price-desc') return (b.basePrice ?? 0) - (a.basePrice ?? 0);
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [query, categoryFilter, tierFilter, sortMode]);

  const handleReset = () => {
    setQuery('');
    setCategoryFilter('all');
    setTierFilter('all');
    setSortMode('featured');
    setSearchParams({});
  };

  return (
    <div className="py-12 md:py-16">
      <div className="site-container">
        <Breadcrumbs items={[{ label: 'Catalog' }]} />

        <div className="flex flex-col justify-between gap-4 border-b border-[#E2D5C4] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#A66B42] uppercase">
              Digital Marketing Store
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-5xl">
              Product &amp; Setup Catalog
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#71675A]">
              Choose WhatsApp or Telegram on any product to pick your tier (Fresh, 2FA Hardened,
              1Yr+ Legacy, or Agency Pack) and quantity for instant dispatch.
            </p>
          </div>
          <p className="text-xs font-bold text-[#5F564B]" aria-live="polite">
            Showing {filtered.length} of {products.length} products
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="w-full md:max-w-md">
              <SearchInput value={query} onChange={setQuery} />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#71675A]">
                <span className="hidden sm:inline">Filter</span>
                <select
                  value={tierFilter}
                  onChange={(e) => setTierFilter(e.target.value as typeof tierFilter)}
                  className="rounded-full border border-[#E2D5C4] bg-[#FFF9F0] px-3.5 py-2 text-xs font-semibold text-[#29251F] focus:border-[#A66B42] focus:outline-none"
                >
                  <option value="all">All tiers &amp; prices</option>
                  <option value="under-20">Starting under $20</option>
                  <option value="under-50">Starting under $50</option>
                  <option value="1yr">Includes 1Yr+ Legacy Tier</option>
                </select>
              </label>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#71675A]">
                <span className="hidden sm:inline">Sort</span>
                <select
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="rounded-full border border-[#E2D5C4] bg-[#FFF9F0] px-3.5 py-2 text-xs font-semibold text-[#29251F] focus:border-[#A66B42] focus:outline-none"
                >
                  <option value="featured">Featured first</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name (A–Z)</option>
                </select>
              </label>
            </div>
          </div>

          <FilterTabs
            tabs={tabs}
            activeId={categoryFilter}
            onChange={(id) => {
              setCategoryFilter(id);
              const next = new URLSearchParams(searchParams);
              if (id === 'all') next.delete('category');
              else next.set('category', id);
              setSearchParams(next, { replace: true });
            }}
          />
        </div>

        <div className="mt-8">
          {filtered.length === 0 ? (
            <EmptyState
              title="No matching products"
              description="Try another keyword or reset your active filters."
              actionLabel="Reset filters"
              onAction={handleReset}
            />
          ) : (
            <ProductGrid products={filtered} onQuickView={setQuickViewProduct} />
          )}
        </div>
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
