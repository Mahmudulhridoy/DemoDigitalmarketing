import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { products, type Product } from '@/config/catalog';
import { categories } from '@/config/categories';
import { useCommandSearch } from '@/hooks/useCommandSearch';
import { useOrderModal } from '@/hooks/useOrderModal';
import { formatCurrency } from '@/lib/currency';
import { DynamicIcon } from '@/lib/icons';

export function CommandSearchModal() {
  const isOpen = useCommandSearch((s) => s.isOpen);
  const closeSearch = useCommandSearch((s) => s.closeSearch);
  const toggleSearch = useCommandSearch((s) => s.toggleSearch);
  const openOrderModal = useOrderModal((s) => s.openOrderModal);
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        toggleSearch();
      } else if (e.key === 'Escape' && isOpen) {
        closeSearch();
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [isOpen, toggleSearch, closeSearch]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.code.toLowerCase().includes(q) ||
            p.subtitle.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.variations.some((v) => v.name.toLowerCase().includes(q))
        )
      : products.filter((p) => p.featured);
    return list.slice(0, 8);
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleSelectProduct = (product: Product) => {
    closeSearch();
    navigate(`/product/${product.slug}`);
  };

  const handleQuickBuy = (product: Product) => {
    closeSearch();
    openOrderModal(product, 'whatsapp', product.variations[0]?.id);
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = results[activeIndex];
      if (target) handleSelectProduct(target);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[85] flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Quick find products"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeSearch}
            className="absolute inset-0 bg-[#1B1714]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#DFD2C0] bg-[#FFF9F0] shadow-2xl"
          >
            {/* Input Row */}
            <div className="flex items-center gap-3 border-b border-[#EAE0D0] px-5 py-4">
              <Search className="h-5 w-5 shrink-0 text-[#A66B42]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Search Gmail, Google Voice, Shopify, GitHub..."
                aria-label="Quick find any product or service"
                className="w-full bg-transparent text-sm font-medium text-[#29251F] placeholder:text-[#8C8070] focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close quick find"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#574E43] hover:bg-[#EEE4D5]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[52vh] overflow-y-auto p-3">
              <p className="px-3 pb-2 text-[10px] font-bold tracking-[0.14em] text-[#7A6F62] uppercase">
                {query.trim() ? `Matches (${results.length})` : 'Popular Quick Picks'}
              </p>

              {results.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="font-display text-sm font-bold text-[#29251F]">No matches found</p>
                  <p className="mt-1 text-xs text-[#574E43]">
                    Try searching a category like email, social, shopify, or github.
                  </p>
                </div>
              ) : (
                <ul className="space-y-1">
                  {results.map((product, idx) => {
                    const isActive = idx === activeIndex;
                    const cat = categories.find((c) => c.id === product.category);
                    const startPrice = product.basePrice ?? product.variations[0]?.price ?? 9.99;
                    return (
                      <li key={product.id}>
                        <div
                          onMouseEnter={() => setActiveIndex(idx)}
                          className={`flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 transition ${
                            isActive ? 'bg-[#EEE4D5]' : 'hover:bg-[#F5EFE6]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleSelectProduct(product)}
                            className="flex min-w-0 flex-1 items-center gap-3 text-left"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#26231F] text-[#E6C59E]">
                              <DynamicIcon name={product.icon} className="h-4.5 w-4.5" />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-display text-sm font-bold text-[#29251F]">
                                {product.name}
                              </p>
                              <p className="truncate text-xs text-[#574E43]">
                                {cat?.name.split(' & ')[0] ?? product.category} · From{' '}
                                <span className="font-bold text-[#29251F]">
                                  {formatCurrency(startPrice)}
                                </span>
                              </p>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleQuickBuy(product)}
                            className="inline-flex min-h-9 shrink-0 items-center rounded-full bg-[#26231F] px-3.5 py-1.5 text-[11px] font-extrabold text-[#FAF5ED] transition hover:bg-[#A66B42]"
                          >
                            Order
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[#EAE0D0] bg-[#F5EFE6] px-5 py-2.5 text-[11px] font-medium text-[#574E43]">
              <span>Use ↑ ↓ to navigate · Enter to open</span>
              <button
                type="button"
                onClick={() => {
                  closeSearch();
                  navigate('/catalog');
                }}
                className="inline-flex items-center gap-1 font-bold text-[#29251F] hover:text-[#8E5630]"
              >
                <span>All {products.length} items</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
