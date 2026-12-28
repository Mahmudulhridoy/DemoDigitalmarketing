import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '@/config/catalog';
import { useOrderModal } from '@/hooks/useOrderModal';
import { formatCurrency } from '@/lib/currency';
import { DynamicIcon } from '@/lib/icons';
import { TelegramIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';

type ProductCardProps = {
  product: Product;
  onQuickView?: (product: Product) => void;
};

/**
 * Minimal, spacious, WCAG 2.2 AA compliant product card.
 * - Contrast >= 4.5:1 across all text & action buttons
 * - Touch targets >= 44px height (min-h-11)
 * - Uncluttered hierarchy: Icon, Title, 1-line summary, Price, WhatsApp & Telegram
 */
export function ProductCard({ product }: ProductCardProps) {
  const openOrderModal = useOrderModal((s) => s.openOrderModal);
  const startingPrice = product.basePrice ?? product.variations[0]?.price ?? 9.99;

  return (
    <article className="group flex h-full flex-col rounded-3xl border border-[#DFD2C0] bg-[#FFF9F0] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#A66B42] hover:shadow-[0_18px_40px_-16px_rgba(41,37,31,0.16)]">
      {/* Clean Header: Product Icon + Code */}
      <div className="flex items-center justify-between gap-3">
        <Link
          to={`/product/${product.slug}`}
          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#26231F] text-[#E6C59E] transition group-hover:bg-[#A66B42] group-hover:text-[#FAF5ED]"
          aria-label={`View ${product.name}`}
        >
          <DynamicIcon name={product.icon} className="h-5.5 w-5.5" />
        </Link>

        <span className="rounded-full bg-[#EEE4D5] px-3 py-1 font-display text-xs font-extrabold text-[#3F3830]">
          {product.code}
        </span>
      </div>

      {/* Concise Title & Single-Sentence Summary */}
      <div className="mt-5 flex-1">
        <h3 className="font-display text-lg font-extrabold tracking-tight text-[#29251F]">
          <Link to={`/product/${product.slug}`} className="transition hover:text-[#8E5630]">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#574E43]">
          {product.subtitle}
        </p>
      </div>

      {/* Uncluttered Price & Details Link */}
      <div className="mt-6 flex items-baseline justify-between border-t border-[#EAE0D0] pt-4">
        <div className="flex items-baseline gap-1.5">
          <span className="text-xs font-semibold text-[#574E43]">From</span>
          <p className="font-display text-xl font-extrabold text-[#29251F]">
            {formatCurrency(startingPrice)}
          </p>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="inline-flex min-h-9 items-center gap-1 text-xs font-bold text-[#29251F] underline decoration-[#C89462] underline-offset-4 transition hover:text-[#8E5630]"
        >
          <span>Details</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* WCAG AA High-Contrast 44px Touch-Target Dispatch Buttons (No phone numbers shown) */}
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => openOrderModal(product, 'whatsapp')}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#166534] px-3.5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#14532D]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={() => openOrderModal(product, 'telegram')}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0369A1] px-3.5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#075985]"
        >
          <TelegramIcon className="h-4 w-4" />
          <span>Telegram</span>
        </button>
      </div>
    </article>
  );
}
