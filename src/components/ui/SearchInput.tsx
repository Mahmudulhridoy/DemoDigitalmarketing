import { Search, X } from 'lucide-react';

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  id?: string;
};

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search Gmail, Google Voice, Shopify, LinkedIn...',
  id = 'catalog-search',
}: SearchInputProps) {
  return (
    <div className="relative w-full">
      <label htmlFor={id} className="sr-only">
        Search offerings
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#71675A]"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-[#E2D5C4] bg-[#FFF9F0] py-2.5 pr-10 pl-11 text-sm text-[#29251F] placeholder:text-[#968A7B] transition focus:border-[#A66B42] focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#71675A] hover:bg-[#EEE4D5] hover:text-[#29251F]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
