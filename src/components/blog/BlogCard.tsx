import { ArrowUpRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { BlogPost } from '@/config/blog';

export function BlogCard({ post, featured }: { post: BlogPost; featured?: boolean }) {
  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C89462] hover:shadow-[0_18px_42px_-14px_rgba(41,37,31,0.16)] ${
        featured ? 'md:p-8 lg:grid lg:grid-cols-12 lg:gap-8' : ''
      }`}
    >
      <div className={featured ? 'lg:col-span-8' : ''}>
        <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold">
          <span className="rounded-full bg-[#EEE4D5] px-2.5 py-1 text-[#5F564B]">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[#8C8070]">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {post.readingTime} min read
          </span>
          <time dateTime={post.date} className="text-[#8C8070]">
            {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </time>
        </div>

        <h3
          className={`mt-4 font-display font-bold text-[#29251F] transition group-hover:text-[#A66B42] ${
            featured ? 'text-2xl sm:text-3xl' : 'text-lg'
          }`}
        >
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#71675A]">{post.description}</p>
      </div>

      <div
        className={`mt-6 flex items-end ${
          featured ? 'lg:col-span-4 lg:mt-0 lg:justify-end' : 'border-t border-[#EEE4D5] pt-4'
        }`}
      >
        <Link
          to={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE6] px-4 py-2 text-xs font-bold text-[#29251F] transition group-hover:bg-[#26231F] group-hover:text-[#FAF5ED]"
        >
          <span>Read article</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
