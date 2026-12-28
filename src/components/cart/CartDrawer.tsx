import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, X } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/lib/currency';
import { CartItemRow } from './CartItem';

export function CartDrawer() {
  const isOpen = useCart((s) => s.isDrawerOpen);
  const closeDrawer = useCart((s) => s.closeDrawer);
  const items = useCart((s) => s.items);
  const updateQuantity = useCart((s) => s.updateQuantity);
  const removeItem = useCart((s) => s.removeItem);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative flex h-full w-full max-w-md flex-col bg-[#F5EFE6] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E2D5C4] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#A66B42]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#29251F]">
                  Your Cart ({items.reduce((s, i) => s + i.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="rounded-full p-2 text-[#5F564B] hover:bg-[#EEE4D5]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEE4D5] text-[#A66B42]">
                    <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="font-display text-base font-bold text-[#29251F]">Your cart is empty</p>
                  <p className="mt-1 max-w-xs text-xs text-[#71675A]">
                    Add confirmed-price packages (SH, BM, or RM) to prepare your order summary.
                  </p>
                  <Link
                    to="/catalog"
                    onClick={closeDrawer}
                    className="mt-5 rounded-full bg-[#26231F] px-5 py-2.5 text-xs font-bold text-[#FAF5ED]"
                  >
                    Browse Catalog
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <CartItemRow
                    key={item.key}
                    item={item}
                    compact
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                  />
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#E2D5C4] bg-[#FFF9F0] p-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-[#71675A]">Estimated Total</span>
                  <span className="font-display text-2xl font-extrabold text-[#29251F]">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
                <Link
                  to="/cart"
                  onClick={closeDrawer}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#26231F] px-5 py-3 text-sm font-bold text-[#FAF5ED] transition hover:bg-[#A66B42]"
                >
                  <span>Proceed to Order Summary</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
