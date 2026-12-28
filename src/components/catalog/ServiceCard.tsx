import { ArrowUpRight, Check, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ServiceItem } from '@/config/services';
import { DynamicIcon } from '@/lib/icons';

export function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C89462] hover:shadow-[0_18px_42px_-14px_rgba(41,37,31,0.16)] ${
        service.featuredSpan === 'wide' ? 'md:col-span-2' : ''
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#26231F] font-display text-sm font-extrabold text-[#FAF5ED] transition group-hover:bg-[#A66B42]">
              {service.code}
            </span>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EEE4D5] text-[#5F564B]">
              <DynamicIcon name={service.icon} className="h-4.5 w-4.5" />
            </span>
          </div>
          <span className="rounded-full bg-[#F5EFE6] px-3 py-1 text-xs font-bold text-[#29251F]">
            {service.priceLabel}
          </span>
        </div>

        <p className="mt-5 text-[11px] font-bold tracking-[0.14em] text-[#A66B42] uppercase">
          {service.category}
        </p>
        <h3 className="mt-1 font-display text-xl font-bold text-[#29251F]">
          <Link to={`/services/${service.slug}`} className="hover:text-[#A66B42]">
            {service.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#71675A]">{service.summary}</p>

        <ul className="mt-4 space-y-1.5">
          {service.deliverables.slice(0, 3).map((d) => (
            <li key={d} className="flex items-start gap-2 text-xs text-[#4F473E]">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#777B55]" aria-hidden="true" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#EEE4D5] pt-4 text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#71675A]">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {service.timeline}
        </span>
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-1 font-bold text-[#29251F] transition group-hover:text-[#A66B42]"
        >
          <span>View details</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
