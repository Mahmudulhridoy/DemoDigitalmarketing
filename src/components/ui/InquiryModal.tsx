import { Copy, Mail, MessageCircle, Send, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useInquiry } from '@/hooks/useInquiry';
import { useToast } from '@/hooks/useToast';
import {
  buildInquiryMessage,
  getMailtoUrl,
  getTelegramUrl,
  getWhatsAppUrl,
} from '@/lib/orderMessage';

export function InquiryModal() {
  const target = useInquiry((s) => s.target);
  const closeInquiry = useInquiry((s) => s.closeInquiry);
  const pushToast = useToast((s) => s.pushToast);

  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!target) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeInquiry();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [target, closeInquiry]);

  if (!target) return null;

  const message = buildInquiryMessage(target.name, target.code, customerName, notes);
  const waUrl = getWhatsAppUrl(message);
  const tgUrl = getTelegramUrl(message);
  const mailUrl = getMailtoUrl(`Quote Request: ${target.name} (${target.code})`, message);

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(message);
      pushToast({
        title: 'Quote summary copied',
        description: `Ready to paste for ${target.name} (${target.code}).`,
        tone: 'success',
      });
    } catch {
      pushToast({
        title: 'Could not copy automatically',
        description: 'Please select and copy the text manually.',
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={closeInquiry}
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#26231F] font-display text-lg font-extrabold tracking-tight text-[#FAF5ED]">
              {target.code}
            </span>
            <div>
              <h2 id="inquiry-modal-title" className="text-lg font-bold text-[#29251F]">
                Request a Quote
              </h2>
              <p className="text-sm text-[#71675A]">{target.name}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeInquiry}
            aria-label="Close quote modal"
            className="rounded-full p-2 text-[#71675A] hover:bg-[#EEE4D5] hover:text-[#29251F]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 rounded-xl border border-[#E2D5C4] bg-[#F5EFE6] px-3.5 py-2.5 text-xs text-[#5F564B]">
          This service uses custom quote pricing. Please never include passwords, banking details,
          or sensitive identity documents.
        </p>

        <div className="mt-4 space-y-3">
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#5F564B]">Your Name</span>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Optional"
              className="w-full rounded-xl border border-[#E2D5C4] bg-white px-3.5 py-2.5 text-sm text-[#29251F] focus:border-[#A66B42] focus:outline-none"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#5F564B]">Scope &amp; Goals</span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share what you'd like configured, preferred timeline, and any questions..."
              className="w-full rounded-xl border border-[#E2D5C4] bg-white px-3.5 py-2.5 text-sm text-[#29251F] focus:border-[#A66B42] focus:outline-none"
            />
          </label>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={copySummary}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#26231F] px-4 py-2.5 text-sm font-semibold text-[#FAF5ED] transition hover:bg-[#3A332B]"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>Copy Summary</span>
          </button>

          {waUrl ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#777B55] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                copySummary();
                pushToast({
                  title: 'WhatsApp link not configured yet',
                  description: 'Add your number in src/config/site.ts to launch WhatsApp directly.',
                  tone: 'info',
                });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E2D5C4] bg-[#EEE4D5] px-4 py-2.5 text-sm font-semibold text-[#29251F] hover:bg-[#E2D5C4]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </button>
          )}

          {tgUrl ? (
            <a
              href={tgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E2D5C4] bg-white px-4 py-2.5 text-sm font-semibold text-[#29251F] hover:bg-[#F5EFE6]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Telegram</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                copySummary();
                pushToast({
                  title: 'Telegram handle not configured yet',
                  description: 'Add your username in src/config/site.ts.',
                  tone: 'info',
                });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E2D5C4] bg-white px-4 py-2.5 text-sm font-semibold text-[#29251F] hover:bg-[#F5EFE6]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Telegram</span>
            </button>
          )}

          {mailUrl ? (
            <a
              href={mailUrl}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E2D5C4] bg-white px-4 py-2.5 text-sm font-semibold text-[#29251F] hover:bg-[#F5EFE6]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                copySummary();
                pushToast({
                  title: 'Email address not configured yet',
                  description: 'Add your business email in src/config/site.ts.',
                  tone: 'info',
                });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E2D5C4] bg-white px-4 py-2.5 text-sm font-semibold text-[#29251F] hover:bg-[#F5EFE6]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
