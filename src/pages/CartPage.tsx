import { Trash2 } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { usePageSeo } from '@/lib/seo';
import { CartItemRow } from '@/components/cart/CartItem';
import { OrderSummary } from '@/components/cart/OrderSummary';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EmptyState } from '@/components/ui/EmptyState';

export default function CartPage() {
  usePageSeo({
    title: 'Shopping Cart',
    description: 'Review selected packages and generate your WhatsApp, Telegram, or Email order summary.',
    path: '/cart',
    noindex: true,
  });

  const items = useCart((s) => s.items);
  const updateQuantity = useCart((s) => s.updateQuantity);
  const removeItem = useCart((s) => s.removeItem);
  const clearCart = useCart((s) => s.clearCart);

  return (
    <div className="py-12 md:py-16">
      <div className="site-container">
        <Breadcrumbs items={[{ label: 'Cart' }]} />
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E2D5C4] pb-6">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#A66B42] uppercase">
              Order Builder
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-[#29251F] sm:text-4xl">
              Your Cart
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D5C4] bg-[#FFF9F0] px-4 py-2 text-xs font-semibold text-[#71675A] hover:border-[#26231F] hover:text-[#29251F]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear cart</span>
            </button>
          )}
        </div>

        <div className="mt-8">
          {items.length === 0 ? (
            <EmptyState
              title="Your cart is currently empty"
              description="Add confirmed-price packages (SH, BM, or RM) to calculate your estimated total and build a shareable order summary."
              actionLabel="Browse Priced Packages"
              actionHref="/catalog?pricing=fixed"
            />
          ) : (
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                {items.map((item) => (
                  <CartItemRow
                    key={item.key}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </div>
              <div className="lg:col-span-5">
                <OrderSummary items={items} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
