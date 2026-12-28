import { ArrowRight, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getBlogPostBySlug, getRelatedPosts } from '@/config/blog';
import { getProductById } from '@/config/catalog';
import { usePageSeo } from '@/lib/seo';
import { BlogCard } from '@/components/blog/BlogCard';
import { MarkdownRenderer } from '@/components/blog/MarkdownRenderer';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EmptyState } from '@/components/ui/EmptyState';

export default function BlogPostPage() {
  const { slug = '' } = useParams();
  const post = getBlogPostBySlug(slug);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  usePageSeo({
    title: post ? post.title : 'Article Not Found',
    description: post?.description ?? 'The requested article was not found.',
    path: `/blog/${slug}`,
  });

  if (!post) {
    return (
      <div className="site-container py-20">
        <EmptyState
          title="Article not found"
          description="Browse all available guides inside our Knowledge Base."
          actionLabel="Back to Blog"
          actionHref="/blog"
        />
      </div>
    );
  }

  const relatedPosts = getRelatedPosts(post, 3);
  const relatedProducts = post.relatedProducts
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div>
      {/* Scroll progress indicator */}
      <div className="fixed top-0 left-0 z-50 h-1 w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-[#A66B42] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article className="py-12 md:py-16">
        <div className="site-container">
          <Breadcrumbs
            items={[
              { label: 'Blog', href: '/blog' },
              { label: post.title },
            ]}
          />

          <header className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="rounded-full bg-[#EEE4D5] px-3 py-1 text-[#5F564B]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[#71675A]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readingTime} min read · {post.wordCount} words
              </span>
              <time dateTime={post.date} className="text-[#71675A]">
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#5F564B] sm:text-lg">
              {post.description}
            </p>
            <p className="mt-3 text-xs font-medium text-[#8C8070]">By {post.author}</p>
          </header>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6 sm:p-10 lg:col-span-8">
              <MarkdownRenderer content={post.content} />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              {post.toc.length > 0 && (
                <div className="sticky top-24 space-y-6">
                  <div className="rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6">
                    <h2 className="text-xs font-bold tracking-[0.14em] text-[#A66B42] uppercase">
                      On This Page
                    </h2>
                    <ul className="mt-4 space-y-2 text-sm">
                      {post.toc.map((heading) => (
                        <li key={heading.id} className={heading.level === 3 ? 'pl-4' : ''}>
                          <a
                            href={`#${heading.id}`}
                            className="text-[#5F564B] transition hover:text-[#29251F]"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {relatedProducts.length > 0 && (
                    <div className="rounded-3xl border border-[#E2D5C4] bg-[#26231F] p-6 text-[#FAF5ED]">
                      <h2 className="text-xs font-bold tracking-[0.14em] text-[#C89462] uppercase">
                        Related Offerings
                      </h2>
                      <ul className="mt-4 space-y-3">
                        {relatedProducts.map((prod) => (
                          <li key={prod.id}>
                            <Link
                              to={`/product/${prod.slug}`}
                              className="flex items-center justify-between gap-3 rounded-2xl bg-[#332D26] p-3 transition hover:bg-[#463B30]"
                            >
                              <div className="flex items-center gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#A66B42] font-display text-xs font-extrabold">
                                  {prod.code}
                                </span>
                                <span className="text-xs font-semibold text-[#FAF5ED]">
                                  {prod.name}
                                </span>
                              </div>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#C89462]" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </aside>
          </div>

          <section className="mt-16 border-t border-[#E2D5C4] pt-12">
            <h2 className="mb-6 font-display text-2xl font-bold text-[#29251F]">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedPosts.map((rp) => (
                <BlogCard key={rp.slug} post={rp} />
              ))}
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
