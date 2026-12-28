import { Copy, Mail, MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';
import type { CartItem } from '@/hooks/useCart';
import { useToast } from '@/hooks/useToast';
import { formatCurrency } from '@/lib/currency';
import {
  buildOrderSummaryMessage,
  getMailtoUrl,
  getTelegramUrl,
  getWhatsAppUrl,
} from '@/lib/orderMessage';

export function OrderSummary({ items }: { items: CartItem[] }) {
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const pushToast = useToast((s) => s.pushToast);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const message = buildOrderSummaryMessage(items, customerName, notes);
  const waUrl = getWhatsAppUrl(message);
  const tgUrl = getTelegramUrl(message);
  const mailUrl = getMailtoUrl('Order Summary Inquiry', message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      pushToast({
        title: 'Order summary copied',
        description: 'Paste it into WhatsApp, Telegram, or Email to confirm availability.',
        tone: 'success',
      });
    } catch {
      pushToast({
        title: 'Copy blocked',
        description: 'Please copy the generated order summary manually.',
      });
    }
  };

  return (
    <aside className="sticky top-24 rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6 shadow-sm">
      <h2 className="font-display text-lg font-bold text-[#29251F]">Order Summary</h2>
      <p className="mt-1 text-xs text-[#71675A]">
        No online payment is charged here. Send your summary to confirm scope and delivery.
      </p>

      <dl className="mt-5 space-y-2.5 border-y border-[#EEE4D5] py-4 text-sm">
        <div className="flex justify-between text-[#5F564B]">
          <dt>Line items</dt>
          <dd className="font-semibold text-[#29251F]">
            {items.reduce((s, i) => s + i.quantity, 0)}
          </dd>
        </div>
        <div className="flex justify-between text-base">
          <dt className="font-bold text-[#29251F]">Estimated Total</dt>
          <dd className="font-display text-xl font-extrabold text-[#A66B42]">
            {formatCurrency(total)}
          </dd>
        </div>
      </dl>

      <div className="mt-4 space-y-3">
        <label className="block space-y-1">
          <span className="text-xs font-semibold text-[#5F564B]">Customer Name</span>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-[#E2D5C4] bg-white px-3.5 py-2 text-sm focus:border-[#A66B42] focus:outline-none"
          />
        </label>
        <label className="block space-y-1">
          <span className="text-xs font-semibold text-[#5F564B]">Additional Notes</span>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Preferred start date, domain, or questions..."
            className="w-full rounded-xl border border-[#E2D5C4] bg-white px-3.5 py-2 text-sm focus:border-[#A66B42] focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-5 space-y-2.5">
        {waUrl ? (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#777B55] px-5 py-3 text-sm font-bold text-white transition hover:brightness-95"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              handleCopy();
              pushToast({
                title: 'WhatsApp not configured yet',
                description: 'Order summary copied. Add WhatsApp number in src/config/site.ts.',
                tone: 'info',
              });
            }}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#777B55] px-5 py-3 text-sm font-bold text-white transition hover:brightness-95"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Order (Copy)</span>
          </button>
        )}

        <div className="grid grid-cols-2 gap-2">
          {tgUrl ? (
            <a
              href={tgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-full border border-[#E2D5C4] bg-white px-3 py-2.5 text-xs font-bold text-[#29251F] hover:bg-[#F5EFE6]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Telegram</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center justify-center gap-1.5 rounded-full border border-[#E2D5C4] bg-white px-3 py-2.5 text-xs font-bold text-[#29251F] hover:bg-[#F5EFE6]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Telegram</span>
            </button>
          )}

          {mailUrl ? (
            <a
              href={mailUrl}
              className="flex items-center justify-center gap-1.5 rounded-full border border-[#E2D5C4] bg-white px-3 py-2.5 text-xs font-bold text-[#29251F] hover:bg-[#F5EFE6]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center justify-center gap-1.5 rounded-full border border-[#E2D5C4] bg-white px-3 py-2.5 text-xs font-bold text-[#29251F] hover:bg-[#F5EFE6]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#26231F] px-5 py-2.5 text-xs font-bold text-[#FAF5ED] transition hover:bg-[#3B332B]"
        >
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copy Order Summary</span>
        </button>
      </div>
    </aside>
  );
}
