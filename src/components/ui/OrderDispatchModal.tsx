import { Check, Copy, Plus, ShoppingBag, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { getProductBySlug } from '@/config/catalog';
import { useCart } from '@/hooks/useCart';
import { useOrderModal } from '@/hooks/useOrderModal';
import { useToast } from '@/hooks/useToast';
import { formatCurrency } from '@/lib/currency';
import { DynamicIcon } from '@/lib/icons';
import {
  buildOrderSummaryMessage,
  getTelegramUrl,
  getWhatsAppUrl,
} from '@/lib/orderMessage';
import { TelegramIcon, WhatsAppIcon } from './BrandIcons';
import { QuantitySelector } from './QuantitySelector';

const quickQuantities = [1, 3, 5, 10];

export function OrderDispatchModal() {
  const product = useOrderModal((s) => s.product);
  const preferredChannel = useOrderModal((s) => s.channel);
  const initialVariationId = useOrderModal((s) => s.initialVariationId);
  const closeOrderModal = useOrderModal((s) => s.closeOrderModal);
  const openOrderModal = useOrderModal((s) => s.openOrderModal);

  const companionProduct = useMemo(() => {
    if (!product) return undefined;
    const pairMap: Record<string, string> = {
      email: 'domain-configuration',
      social: 'business-manager-setup',
      developer: 'static-website-setup',
      ecommerce: 'ecommerce-seo',
      'online-bank': 'merchant-compliance-review',
      'payment-gateways': 'merchant-compliance-review',
      exchange: 'kyc-process-consultation',
      verification: 'business-document-preparation',
      reputation: 'customer-feedback-automation',
      apple: 'apple-business-configuration',
      custom: 'google-workspace-setup',
    };
    const targetSlug = pairMap[product.category];
    if (!targetSlug || targetSlug === product.slug) return undefined;
    return getProductBySlug(targetSlug);
  }, [product]);

  const addItem = useCart((s) => s.addItem);
  const pushToast = useToast((s) => s.pushToast);

  const [selectedVariationId, setSelectedVariationId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (product) {
      const matched =
        initialVariationId && product.variations.some((v) => v.id === initialVariationId)
          ? initialVariationId
          : product.variations[0]?.id ?? '';
      setSelectedVariationId(matched);
      setQuantity(1);
      setNotes('');
    }
  }, [product, initialVariationId]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeOrderModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, closeOrderModal]);

  if (!product) return null;

  const activeVariation =
    product.variations.find((v) => v.id === selectedVariationId) ??
    product.variations[0] ?? {
      id: 'standard',
      name: 'Standard Setup',
      price: product.basePrice ?? 19.99,
    };

  const totalAmount = activeVariation.price * quantity;
  const orderMessage = buildOrderSummaryMessage(
    [
      {
        productId: product.id,
        code: product.code,
        name: product.name,
        variationId: activeVariation.id,
        variationName: activeVariation.name,
        price: activeVariation.price,
        quantity,
      },
    ],
    '',
    notes
  );

  const waUrl = getWhatsAppUrl(orderMessage);
  const tgUrl = getTelegramUrl(orderMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      pushToast({
        title: 'Order details copied',
        description: `${product.name} (${quantity}×)`,
        tone: 'success',
      });
    } catch {
      pushToast({
        title: 'Use WhatsApp or Telegram directly',
      });
    }
  };

  const handleSaveToCart = () => {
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
      title: 'Added to cart',
      description: `${product.name} — ${activeVariation.name} (${quantity}×)`,
      tone: 'success',
    });
    closeOrderModal();
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-dispatch-title"
      onClick={closeOrderModal}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#EAE0D0] bg-[#F5EFE6] px-6 py-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#26231F] text-[#E6C59E]">
              <DynamicIcon name={product.icon} className="h-5.5 w-5.5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#574E43]">{product.delivery}</p>
              <h2 id="order-dispatch-title" className="font-display text-lg font-extrabold text-[#29251F]">
                {product.name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={closeOrderModal}
            aria-label="Close order window"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#574E43] hover:bg-[#E2D5C4]/60 hover:text-[#29251F]"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* Tier Selection */}
          <fieldset className="space-y-2">
            <legend className="text-xs font-bold tracking-wider text-[#574E43] uppercase">
              Choose Option
            </legend>
            <div className="grid gap-2">
              {product.variations.map((v) => {
                const isSelected = v.id === activeVariation.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariationId(v.id)}
                    aria-pressed={isSelected}
                    className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                      isSelected
                        ? 'border-[#26231F] bg-[#F5EFE6]'
                        : 'border-[#E2D5C4] bg-white hover:border-[#A66B42]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border ${
                          isSelected
                            ? 'border-[#26231F] bg-[#26231F] text-[#FAF5ED]'
                            : 'border-[#B8A996]'
                        }`}
                      >
                        {isSelected && <Check className="h-3 w-3" />}
                      </span>
                      <span className="text-sm font-bold text-[#29251F]">{v.name}</span>
                    </div>
                    <span className="shrink-0 font-display text-sm font-extrabold text-[#8E5630]">
                      {formatCurrency(v.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Quantity & Total */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2D5C4] bg-[#F5EFE6] p-4">
            <div>
              <span className="block text-xs font-bold tracking-wider text-[#574E43] uppercase">
                Quantity
              </span>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <QuantitySelector value={quantity} onChange={setQuantity} />
                <div className="flex items-center gap-1">
                  {quickQuantities.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setQuantity(q)}
                      className={`min-h-8 rounded-full px-2.5 py-1 text-xs font-bold transition ${
                        quantity === q
                          ? 'bg-[#26231F] text-[#FAF5ED]'
                          : 'border border-[#D8C9B5] bg-white text-[#574E43] hover:border-[#26231F]'
                      }`}
                    >
                      {q}×
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-semibold text-[#574E43]">Total</span>
              <p className="font-display text-2xl font-extrabold text-[#29251F]">
                {formatCurrency(totalAmount)}
              </p>
            </div>
          </div>

          {/* Optional Note */}
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-[#574E43]">Notes (optional)</span>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any specific preference..."
              className="min-h-11 w-full rounded-xl border border-[#D8C9B5] bg-white px-3.5 py-2 text-sm text-[#29251F] focus:border-[#A66B42] focus:outline-none"
            />
          </label>

          {/* Smart Companion Suggestion */}
          {companionProduct && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#DFD2C0] bg-[#FAF4EC] px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#26231F] text-[#E6C59E]">
                  <DynamicIcon name={companionProduct.icon} className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold tracking-[0.1em] text-[#8E5630] uppercase">
                    Often paired with
                  </p>
                  <p className="truncate text-xs font-bold text-[#29251F]">
                    {companionProduct.name} ·{' '}
                    <span className="text-[#574E43]">
                      {formatCurrency(companionProduct.basePrice ?? 19.99)}
                    </span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  openOrderModal(
                    companionProduct,
                    preferredChannel,
                    companionProduct.variations[0]?.id
                  )
                }
                className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-full border border-[#D4C3AE] bg-white px-3 py-1 text-[11px] font-bold text-[#29251F] transition hover:border-[#26231F]"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
                <span>View</span>
              </button>
            </div>
          )}

          {/* Clean Dispatch Buttons (No phone numbers / handles shown beside labels) */}
          <div className="space-y-2.5 pt-1">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeOrderModal}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold text-white transition ${
                  preferredChannel === 'whatsapp'
                    ? 'bg-[#166534] ring-2 ring-[#166534]/35 hover:bg-[#14532D]'
                    : 'bg-[#15803D] hover:bg-[#166534]'
                }`}
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>Order via WhatsApp</span>
              </a>

              <a
                href={tgUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeOrderModal}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold text-white transition ${
                  preferredChannel === 'telegram'
                    ? 'bg-[#0369A1] ring-2 ring-[#0369A1]/35 hover:bg-[#075985]'
                    : 'bg-[#0284C7] hover:bg-[#0369A1]'
                }`}
              >
                <TelegramIcon className="h-4.5 w-4.5" />
                <span>Order via Telegram</span>
              </a>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSaveToCart}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#D8C9B5] bg-white px-4 py-2 text-xs font-bold text-[#29251F] hover:bg-[#F5EFE6]"
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-[#D8C9B5] bg-white px-4 py-2 text-xs font-bold text-[#574E43] hover:text-[#29251F]"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
