import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

type AccordionEntry = {
  id?: string;
  question: string;
  answer: string;
};

export function FAQAccordion({ items }: { items: AccordionEntry[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E2D5C4] overflow-hidden rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.id ?? item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-[#F7F1E8]"
            >
              <span className="font-display text-base font-bold text-[#29251F]">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#A66B42] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-[#5F564B]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
