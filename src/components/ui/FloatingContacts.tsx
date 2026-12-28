import { useLocation } from 'react-router-dom';
import { siteConfig } from '@/config/site';
import {
  getGmailComposeUrl,
  getTelegramUrl,
  getWhatsAppUrl,
} from '@/lib/orderMessage';
import { GmailIcon, TelegramIcon, WhatsAppIcon } from './BrandIcons';

/**
 * WCAG 2.2 AA high-contrast floating contact buttons (44x44px touch targets)
 * visible on EVERY page. Redirects directly without displaying phone numbers.
 */
export function FloatingContacts() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const greeting = `Hello ${siteConfig.fullName}! I have a question about your catalog.`;
  const waUrl = getWhatsAppUrl(greeting);
  const tgUrl = getTelegramUrl(greeting);
  const gmailUrl = getGmailComposeUrl(`Inquiry — ${siteConfig.fullName}`, greeting);

  return (
    <div
      className={`fixed right-4 z-40 flex flex-col gap-2.5 ${
        isHome ? 'bottom-20 md:bottom-[72px]' : 'bottom-20 md:bottom-6'
      }`}
      role="region"
      aria-label="Quick contact links"
    >
      <a
        href={gmailUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact via Gmail"
        title="Gmail"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#B91C1C] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#991B1B]"
      >
        <GmailIcon className="h-5 w-5" />
      </a>

      <a
        href={tgUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact via Telegram"
        title="Telegram"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#0369A1] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#075985]"
      >
        <TelegramIcon className="h-5 w-5" />
      </a>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact via WhatsApp"
        title="WhatsApp"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#166534] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#14532D]"
      >
        <WhatsAppIcon className="h-5 w-5" />
      </a>
    </div>
  );
}
