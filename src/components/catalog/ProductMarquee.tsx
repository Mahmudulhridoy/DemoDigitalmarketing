import { Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '@/config/catalog';
import { formatCurrency } from '@/lib/currency';
import { DynamicIcon } from '@/lib/icons';

/**
 * Calm, slow infinite scrolling marquee ticker for all catalog products.
 * Includes pause-on-hover, pause-on-focus, and an explicit Pause/Play toggle (WCAG 2.2.2).
 */
export function ProductMarquee() {
  const [paused, setPaused] = useState(false);
  const doubled = [...products, ...products];

  return (
    <section
      aria-label="Catalog product ticker"
      className="dm-marquee-wrap relative flex items-center overflow-hidden border-y border-[#3E352D] bg-[#26231F] py-3.5 text-[#FAF5ED]"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#26231F] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#26231F] via-[#26231F]/90 to-transparent"
        aria-hidden="true"
      />

      <div
        className="dm-marquee-track items-center gap-3.5 px-4"
        style={paused ? { animationPlayState: 'paused' } : undefined}
      >
        {doubled.map((product, idx) => (
          <Link
            key={`${product.id}-${idx}`}
            to={`/product/${product.slug}`}
            tabIndex={idx >= products.length ? -1 : undefined}
            aria-hidden={idx >= products.length ? true : undefined}
            className="group inline-flex min-h-10 shrink-0 items-center gap-2.5 rounded-full border border-[#4A3F34] bg-[#332D26] py-1.5 pr-4 pl-2 transition hover:border-[#C89462] hover:bg-[#3F372E]"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#A66B42] text-[#FAF5ED] transition group-hover:bg-[#C89462] group-hover:text-[#26231F]">
              <DynamicIcon name={product.icon} className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-semibold text-[#FAF5ED]">{product.name}</span>
            {typeof product.basePrice === 'number' && (
              <span className="font-display text-xs font-bold text-[#E6C59E]">
                {formatCurrency(product.basePrice)}
              </span>
            )}
          </Link>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play product ticker' : 'Pause product ticker'}
        title={paused ? 'Play ticker' : 'Pause ticker'}
        className="absolute right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#5C4F42] bg-[#26231F]/95 text-[#FAF5ED] shadow-md transition hover:border-[#C89462]"
      >
        {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
      </button>
    </section>
  );
}
