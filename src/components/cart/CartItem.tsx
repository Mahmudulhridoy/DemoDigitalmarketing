import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CartItem as CartItemType } from '@/hooks/useCart';
import { formatCurrency } from '@/lib/currency';
import { QuantitySelector } from '@/components/ui/QuantitySelector';

type CartItemProps = {
  item: CartItemType;
  onUpdateQuantity: (key: string, next: number) => void;
  onRemove: (key: string) => void;
  compact?: boolean;
};

export function CartItemRow({ item, onUpdateQuantity, onRemove, compact }: CartItemProps) {
  return (
    <div className="flex gap-3.5 rounded-2xl border border-[#E2D5C4] bg-[#FFF9F0] p-3.5">
      <Link
        to={`/product/${item.slug}`}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#26231F] font-display text-sm font-extrabold text-[#FAF5ED]"
      >
        {item.code}
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              to={`/product/${item.slug}`}
              className="block truncate text-sm font-bold text-[#29251F] hover:text-[#A66B42]"
            >
              {item.name}
            </Link>
            <p className="text-xs text-[#71675A]">{item.variationName}</p>
          </div>
          <button
            type="button"
            onClick={() => onRemove(item.key)}
            aria-label={`Remove ${item.name}`}
            className="rounded-lg p-1.5 text-[#8C8070] transition hover:bg-[#EEE4D5] hover:text-[#29251F]"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className={`mt-3 flex flex-wrap items-center justify-between gap-2 ${compact ? 'pt-0.5' : ''}`}>
          <QuantitySelector
            value={item.quantity}
            onChange={(next) => onUpdateQuantity(item.key, next)}
            label={`Quantity for ${item.name}`}
          />
          <div className="text-right">
            <p className="font-display text-sm font-extrabold text-[#29251F]">
              {formatCurrency(item.price * item.quantity)}
            </p>
            {item.quantity > 1 && (
              <p className="text-[10px] text-[#8C8070]">{formatCurrency(item.price)} each</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
