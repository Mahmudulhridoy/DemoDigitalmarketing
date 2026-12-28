import { ArrowRight, Check, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '@/config/catalog';
import { useCart } from '@/hooks/useCart';
import { useInquiry } from '@/hooks/useInquiry';
import { useToast } from '@/hooks/useToast';
import { formatCurrency } from '@/lib/currency';
import { QuantitySelector } from '@/components/ui/QuantitySelector';

type QuickViewModalProps = {
  product: Product | null;
  onClose: () => void;
};

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const [selectedVariationId, setSelectedVariationId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  const addItem = useCart((s) => s.addItem);
  const openDrawer = useCart((s) => s.openDrawer);
  const openInquiry = useInquiry((s) => s.openInquiry);
  const pushToast = useToast((s) => s.pushToast);

  useEffect(() => {
    if (product) {
      setSelectedVariationId(product.variations[0]?.id ?? '');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const hasFixedPrice = !product.contactOnly && product.variations.length > 0;
  const activeVariation =
    product.variations.find((v) => v.id === selectedVariationId) ?? product.variations[0];

  const handleAdd = () => {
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
      title: `Added ${product.code} × ${quantity}`,
      description: `${product.name} — ${activeVariation.name}`,
      tone: 'success',
    });
    onClose();
    openDrawer();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#EEE4D5] p-6">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#26231F] font-display text-xl font-extrabold text-[#FAF5ED]">
              {product.code}
            </span>
            <div>
              <h2 id="quickview-title" className="text-xl font-bold text-[#29251F]">
                {product.name}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-[#71675A]">
                {product.delivery} · {product.format}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="rounded-full p-2 text-[#71675A] hover:bg-[#EEE4D5] hover:text-[#29251F]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <p className="text-sm leading-relaxed text-[#5F564B]">{product.description}</p>

          <ul className="grid gap-2 sm:grid-cols-2">
            {product.highlights.map((hl) => (
              <li key={hl} className="flex items-start gap-2 text-xs text-[#3F3930]">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#777B55]" aria-hidden="true" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>

          {hasFixedPrice && activeVariation && (
            <div className="space-y-3 rounded-2xl border border-[#E2D5C4] bg-[#F5EFE6] p-4">
              <p className="text-xs font-bold tracking-wider text-[#71675A] uppercase">
                Select Package
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {product.variations.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariationId(v.id)}
                    className={`rounded-xl border p-3 text-left transition ${
                      v.id === activeVariation.id
                        ? 'border-[#26231F] bg-[#FFF9F0] shadow-sm'
                        : 'border-[#E2D5C4] bg-white/60 hover:border-[#C89462]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-[#29251F]">{v.name}</span>
                      <span className="font-display text-sm font-extrabold text-[#A66B42]">
                        {formatCurrency(v.price)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <QuantitySelector value={quantity} onChange={setQuantity} />
                <div className="text-right">
                  <span className="text-[10px] font-semibold text-[#71675A] uppercase">Total</span>
                  <p className="font-display text-lg font-extrabold text-[#29251F]">
                    {formatCurrency(activeVariation.price * quantity)}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <Link
              to={`/product/${product.slug}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#29251F] underline decoration-[#C89462] underline-offset-4 hover:text-[#A66B42]"
            >
              <span>Full details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {hasFixedPrice ? (
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex items-center gap-2 rounded-full bg-[#26231F] px-6 py-2.5 text-sm font-bold text-[#FAF5ED] transition hover:bg-[#A66B42]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openInquiry({ code: product.code, name: product.name, slug: product.slug });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#26231F] px-6 py-2.5 text-sm font-bold text-[#FAF5ED] transition hover:bg-[#A66B42]"
              >
                <span>Request a Quote</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
