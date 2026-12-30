import { Check } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '@/config/catalog';
import { useOrderModal } from '@/hooks/useOrderModal';
import { formatCurrency } from '@/lib/currency';
import { DynamicIcon } from '@/lib/icons';

type ProductCardProps = {
  product: Product;
  onQuickView?: (product: Product) => void;
};

function badgeTone(badge: string): string {
  const key = badge.toLowerCase();
  if (key.includes('popular') || key.includes('top')) {
    return 'border-[#6D28D9]/25 bg-[#6D28D9]/10 text-[#5B21B6]';
  }
  if (key.includes('fast') || key.includes('hot') || key.includes('best')) {
    return 'border-[#B91C1C]/25 bg-[#B91C1C]/10 text-[#991B1B]';
  }
  if (key.includes('new') || key.includes('flagship')) {
    return 'border-[#0369A1]/25 bg-[#0369A1]/10 text-[#075985]';
  }
  return 'border-[#A66B42]/30 bg-[#A66B42]/12 text-[#7C4823]';
}

/**
 * Interactive variation-selector product card inspired by the user's reference layout:
 * - Icon + Title + Short descriptor + optional badge pill
 * - Inline clickable SELECT VARIATION rows with live price on each row
 * - Two concise checkmark highlights
 * - Live selected PRICE (/ea) + crisp Buy Now button passing the chosen variation straight to OrderDispatchModal
 */
export function ProductCard({ product }: ProductCardProps) {
  const openOrderModal = useOrderModal((s) => s.openOrderModal);
  const variations =
    product.variations.length > 0
      ? product.variations
      : [
          {
            id: 'standard',
            name: 'Standard Setup',
            price: product.basePrice ?? 9.99,
          },
        ];

  const [selectedId, setSelectedId] = useState<string>(variations[0].id);
  const selectedVariation = variations.find((v) => v.id === selectedId) ?? variations[0];

  const shortDescriptor = product.subtitle || product.format || product.delivery;

  return (
    <article className="flex flex-col rounded-3xl border border-[#DFD2C0] bg-[#FFF9F0] p-5 transition duration-300 hover:border-[#A66B42] hover:shadow-[0_20px_44px_-18px_rgba(41,37,31,0.18)] sm:p-6">
      {/* Header Row: Icon + Title/Subtitle + Badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <Link
            to={`/product/${product.slug}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#26231F] text-[#E6C59E] shadow-xs transition hover:bg-[#A66B42] hover:text-[#FAF5ED]"
            aria-label={`View ${product.name}`}
          >
            <DynamicIcon name={product.icon} className="h-5 w-5" />
          </Link>

          <div className="min-w-0">
            <h3 className="font-display text-[15.5px] leading-snug font-extrabold tracking-tight text-[#29251F]">
              <Link
                to={`/product/${product.slug}`}
                className="transition hover:text-[#8E5630]"
              >
                {product.name}
              </Link>
            </h3>
            <p className="mt-0.5 truncate text-[11.5px] font-medium text-[#574E43]">
              {shortDescriptor}
            </p>
          </div>
        </div>

        {product.badge && (
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider uppercase ${badgeTone(product.badge)}`}
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* Inline SELECT VARIATION Selector */}
      <div className="mt-5">
        <p className="mb-2.5 text-[11px] font-bold tracking-[0.09em] text-[#574E43] uppercase">
          {variations.length > 1 ? 'Select Variation' : 'Available Option'}
        </p>

        <div
          role="radiogroup"
          aria-label={`${product.name} variations`}
          className="space-y-2"
        >
          {variations.map((variation) => {
            const isSelected = variation.id === selectedVariation.id;
            return (
              <button
                key={variation.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedId(variation.id)}
                className={`flex min-h-11 w-full items-center justify-between gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition ${
                  isSelected
                    ? 'border-[#A66B42] bg-[#A66B42]/12 text-[#6B3A18] shadow-[inset_0_0_0_1px_rgba(166,107,66,0.22)]'
                    : 'border-[#E2D5C4] bg-[#F5EFE6]/75 text-[#3F3830] hover:border-[#C89462] hover:bg-[#F5EFE6]'
                }`}
              >
                <span className="line-clamp-1 text-[12.5px] font-semibold">
                  {variation.name}
                </span>
                <span
                  className={`shrink-0 font-display text-[12.5px] font-extrabold ${
                    isSelected ? 'text-[#7C441D]' : 'text-[#29251F]'
                  }`}
                >
                  {formatCurrency(variation.price)}
                </span>
              </button>
            );
          })}
        </div>
        {selectedVariation.description && variations.length === 1 && (
          <p className="mt-2.5 text-[11.5px] leading-relaxed text-[#574E43]">
            {selectedVariation.description}
          </p>
        )}
      </div>

      {/* 2 Concise Checkmark Highlights */}
      {product.highlights.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-[#EAE0D0] pt-4">
          {product.highlights.slice(0, 2).map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs font-medium text-[#574E43]"
            >
              <Check
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#526036]"
                strokeWidth={2.5}
                aria-hidden="true"
              />
              <span className="leading-snug">{item}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Bottom Live Price + Buy Now Action Row */}
      <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#EAE0D0] pt-4">
        <div>
          <span className="block text-[10px] font-bold tracking-[0.1em] text-[#574E43] uppercase">
            Price
          </span>
          <div className="mt-0.5 flex items-baseline gap-1">
            <span className="font-display text-2xl leading-none font-extrabold tracking-tight text-[#29251F]">
              {formatCurrency(selectedVariation.price)}
            </span>
            <span className="text-xs font-medium text-[#574E43]">/ea</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => openOrderModal(product, 'whatsapp', selectedVariation.id)}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-[#26231F] px-6 py-2.5 text-xs font-extrabold text-[#FAF5ED] shadow-xs transition hover:bg-[#A66B42]"
        >
          Buy Now
        </button>
      </div>
    </article>
  );
}
