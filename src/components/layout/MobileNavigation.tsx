import { Grid2X2, Home, MessageSquare, ShoppingBag, Store } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '@/hooks/useCart';

export function MobileNavigation() {
  const { pathname } = useLocation();
  const itemsCount = useCart((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));

  const links = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Catalog', href: '/catalog', icon: Store },
    { label: 'Categories', href: '/categories', icon: Grid2X2 },
    { label: 'Cart', href: '/cart', icon: ShoppingBag, badge: itemsCount },
    { label: 'Contact', href: '/contact', icon: MessageSquare },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#E2D5C4] bg-[#FFF9F0]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <ul className="grid grid-cols-5">
        {links.map((item) => {
          const Icon = item.icon;
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                to={item.href}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-semibold transition ${
                  active ? 'text-[#A66B42]' : 'text-[#71675A]'
                }`}
              >
                <span className="relative">
                  <Icon className="h-5 w-5" strokeWidth={active ? 2.2 : 1.75} aria-hidden="true" />
                  {item.badge ? (
                    <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A66B42] px-1 text-[9px] font-bold text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </span>
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
