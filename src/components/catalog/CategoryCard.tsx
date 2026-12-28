import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Category } from '@/config/categories';
import { getProductCountByCategory } from '@/config/catalog';
import { DynamicIcon } from '@/lib/icons';

type CategoryCardProps = {
  category: Category;
};

export function CategoryCard({ category }: CategoryCardProps) {
  const count = getProductCountByCategory(category.id);

  return (
    <article className="group flex h-full flex-col rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C89462] hover:shadow-[0_18px_42px_-14px_rgba(41,37,31,0.16)]">
      <div className="flex items-start justify-between gap-3">
        <span
          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-[#FAF5ED] shadow-xs"
          style={{ backgroundColor: category.accentColor }}
        >
          <DynamicIcon name={category.icon} className="h-5.5 w-5.5" />
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#EEE4D5] px-3 py-1 text-[11px] font-bold text-[#5F564B]">
          {count} items
        </span>
      </div>

      <h3 className="mt-5 font-display text-lg font-bold text-[#29251F]">
        <Link to={`/categories/${category.slug}`} className="hover:text-[#A66B42]">
          {category.name}
        </Link>
      </h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#71675A]">
        {category.shortDescription}
      </p>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EEE4D5] pt-4">
        <Link
          to={`/categories/${category.slug}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#29251F] transition group-hover:text-[#A66B42]"
        >
          <span>Explore category</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <span className="font-display text-xs font-extrabold text-[#A66B42]">
          {category.code}
        </span>
      </div>
    </article>
  );
}
