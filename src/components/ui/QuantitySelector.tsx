import { Minus, Plus } from 'lucide-react';

type QuantitySelectorProps = {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
  label?: string;
};

export function QuantitySelector({
  value,
  min = 1,
  max = 99,
  onChange,
  label = 'Quantity',
}: QuantitySelectorProps) {
  return (
    <div
      className="inline-flex items-center rounded-full border border-[#E2D5C4] bg-[#FFF9F0] p-1"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="flex h-8 w-8 items-center justify-center rounded-full text-[#29251F] transition hover:bg-[#EEE4D5] disabled:opacity-35"
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <span className="min-w-[2.25rem] text-center text-sm font-bold text-[#29251F]" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="flex h-8 w-8 items-center justify-center rounded-full text-[#29251F] transition hover:bg-[#EEE4D5] disabled:opacity-35"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
