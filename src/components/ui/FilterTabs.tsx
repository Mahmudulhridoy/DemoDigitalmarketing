import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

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
  layoutGroup?: string;
};

export function FilterTabs({
  tabs,
  activeId,
  onChange,
  ariaLabel = 'Filter categories',
  layoutGroup = 'filter-tabs-pill',
}: FilterTabsProps) {
  const reducedMotion = useReducedMotion();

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
            className={`relative inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition ${
              active
                ? 'border-[#26231F] text-[#FAF5ED]'
                : 'border-[#E2D5C4] bg-[#FFF9F0] text-[#4A4238] hover:border-[#C89462] hover:text-[#29251F]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutGroup}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 380, damping: 32 }
                }
                className="absolute inset-0 rounded-full bg-[#26231F]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={`relative z-10 rounded-full px-1.5 py-0.5 text-[10px] ${
                  active ? 'bg-white/20 text-[#FAF5ED]' : 'bg-[#EEE4D5] text-[#574E43]'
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
