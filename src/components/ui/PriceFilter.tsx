export type PriceFilterMode = 'all' | 'fixed' | 'quote' | 'under-100' | 'under-250';

const options: { id: PriceFilterMode; label: string }[] = [
  { id: 'all', label: 'All pricing' },
  { id: 'fixed', label: 'Confirmed price' },
  { id: 'under-100', label: 'Under $100' },
  { id: 'under-250', label: 'Under $250' },
  { id: 'quote', label: 'Quote only' },
];

export function PriceFilter({
  value,
  onChange,
}: {
  value: PriceFilterMode;
  onChange: (next: PriceFilterMode) => void;
}) {
  return (
    <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#71675A]">
      <span className="hidden sm:inline">Price</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as PriceFilterMode)}
        className="rounded-full border border-[#E2D5C4] bg-[#FFF9F0] px-3.5 py-2 text-xs font-semibold text-[#29251F] focus:border-[#A66B42] focus:outline-none"
      >
        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
