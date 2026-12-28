export type FilterTab = {
  id: string;
  label: string;
  count?: number;
};

type FilterTabsProps = {
  tabs: FilterTab[];
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel?: string;
};

export function FilterTabs({
  tabs,
  activeId,
  onChange,
  ariaLabel = 'Filter categories',
}: FilterTabsProps) {
  return (
    <div
      className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
      role="tablist"
      aria-label={ariaLabel}
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
              active
                ? 'border-[#26231F] bg-[#26231F] text-[#FAF5ED]'
                : 'border-[#E2D5C4] bg-[#FFF9F0] text-[#5B5247] hover:border-[#C89462] hover:text-[#29251F]'
            }`}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  active ? 'bg-white/18 text-[#FAF5ED]' : 'bg-[#EEE4D5] text-[#71675A]'
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
