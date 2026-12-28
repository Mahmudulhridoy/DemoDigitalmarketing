import { Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { defaultHeroFeature } from '@/config/heroFeatures';
import { primaryNavigation } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { useCart } from '@/hooks/useCart';
import { useHeroFeature } from '@/hooks/useHeroFeature';
import { getTelegramUrl, getWhatsAppUrl } from '@/lib/orderMessage';
import { TelegramIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';

export function Navbar({ hasAnnouncement }: { hasAnnouncement: boolean }) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const itemsCount = useCart((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const openDrawer = useCart((s) => s.openDrawer);
  const custom = useHeroFeature((s) => s.custom);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const overHero = isHome && !scrolled;
  const heroPaper = custom.paperOverride ?? defaultHeroFeature.paperColor;
  const heroTile = custom.tileOverride ?? defaultHeroFeature.tileColor;

  const waUrl = getWhatsAppUrl(`Hello ${siteConfig.fullName}! I would like to place an order.`);
  const tgUrl = getTelegramUrl(`Hello ${siteConfig.fullName}! I would like to place an order.`);

  return (
    <header
      className={`z-30 w-full transition-all duration-300 ${
        isHome
          ? scrolled
            ? 'fixed top-0 left-0 border-b border-[#E2D5C4] bg-[#F5EFE6]/95 shadow-xs backdrop-blur-md'
            : `absolute left-0 ${hasAnnouncement ? 'top-9' : 'top-0'} bg-transparent`
          : 'sticky top-0 border-b border-[#E2D5C4] bg-[#F5EFE6]/95 backdrop-blur-md'
      }`}
    >
      <div
        className="mx-auto flex max-w-[1440px] items-center justify-between gap-4"
        style={{
          padding: overHero
            ? 'clamp(14px, 2.2vw, 24px) clamp(16px, 3.5vw, 44px)'
            : '13px clamp(16px, 3.5vw, 44px)',
        }}
      >
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex min-h-11 shrink-0 items-center gap-2.5"
          style={{
            color: overHero ? heroPaper : '#29251F',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(17px, 1.45vw, 21px)',
            fontWeight: 900,
            letterSpacing: '-0.03em',
          }}
        >
          <span
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg font-display text-[11px] font-extrabold tracking-tight"
            style={{
              backgroundColor: overHero ? heroTile : '#26231F',
              color: overHero ? heroPaper : '#FAF5ED',
              boxShadow: overHero ? '0 0 0 1.5px rgba(255,249,240,0.45)' : 'none',
            }}
            aria-hidden="true"
          >
            DM
          </span>
          <span>
            {siteConfig.name}{' '}
            <span className="font-semibold opacity-95">{siteConfig.nameSuffix}</span>
          </span>
        </Link>

        {/* Center Navigation: Home, Catalog, Blog, Reviews, FAQ, About, Contact */}
        <nav
          aria-label="Primary navigation"
          className={`hidden items-center gap-1 rounded-full px-2.5 py-1.5 lg:flex ${
            overHero
              ? 'border border-white/18 bg-[#1C120C]/70 backdrop-blur-md'
              : 'border border-[#E2D5C4] bg-[#FFF9F0]'
          }`}
        >
          {primaryNavigation.map((link) => {
            const active =
              link.href === '/'
                ? pathname === '/'
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-3.5 py-2 text-xs font-bold transition ${
                  overHero
                    ? active
                      ? 'bg-[#FFF9F0] text-[#241108]'
                      : 'text-[#FAF5ED] hover:bg-white/14'
                    : active
                      ? 'bg-[#26231F] text-[#FAF5ED]'
                      : 'text-[#4A4238] hover:bg-[#EEE4D5] hover:text-[#29251F]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Clean Telegram & WhatsApp Logo Buttons (No numbers displayed) + Cart */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={tgUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on Telegram"
            className={`hidden min-h-10 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold transition hover:-translate-y-0.5 sm:inline-flex ${
              overHero
                ? 'bg-[#241108] text-[#FAF5ED] shadow-sm hover:bg-[#170A04]'
                : 'bg-[#0369A1] text-white hover:bg-[#075985]'
            }`}
          >
            <TelegramIcon className="h-3.5 w-3.5" />
            <span>Telegram</span>
          </a>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className={`hidden min-h-10 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold transition hover:-translate-y-0.5 sm:inline-flex ${
              overHero
                ? 'bg-[#FFF9F0] text-[#241108] shadow-sm hover:bg-white'
                : 'bg-[#166534] text-white hover:bg-[#14532D]'
            }`}
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Shopping cart (${itemsCount} items)`}
            className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full transition ${
              overHero
                ? 'bg-[#1C120C]/70 text-[#FFF9F0] hover:bg-[#1C120C]'
                : 'border border-[#D8C9B5] bg-[#FFF9F0] text-[#29251F] hover:border-[#A66B42]'
            }`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {itemsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#26231F] px-1 text-[10px] font-bold text-[#FAF5ED]">
                {itemsCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
            style={
              overHero
                ? { backgroundColor: 'rgba(28,18,12,0.7)', color: heroPaper }
                : { border: '1px solid #D8C9B5', backgroundColor: '#FFF9F0', color: '#29251F' }
            }
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu (No phone numbers shown beside labels) */}
      {menuOpen && (
        <div className="border-b border-[#E2D5C4] bg-[#FFF9F0] px-5 py-5 text-[#29251F] shadow-xl lg:hidden">
          <nav aria-label="Mobile menu" className="flex flex-col gap-1.5">
            {primaryNavigation.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="min-h-11 rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#29251F] hover:bg-[#EEE4D5]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2.5 border-t border-[#EEE4D5] pt-3">
              <a
                href={tgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0369A1] px-4 py-2.5 text-xs font-extrabold text-white"
              >
                <TelegramIcon className="h-4 w-4" />
                <span>Telegram</span>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#166534] px-4 py-2.5 text-xs font-extrabold text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
