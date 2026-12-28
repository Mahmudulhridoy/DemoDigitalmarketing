import { usePageSeo } from '@/lib/seo';
import { BlogExplorer } from '@/components/blog/BlogExplorer';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export default function BlogPage() {
  usePageSeo({
    title: 'Knowledge Base & Blog',
    description:
      'Practical Markdown guides covering business email setup, Shopify launches, social branding, compliance readiness, and ethical review funnels.',
    path: '/blog',
  });

  return (
    <div className="py-12 md:py-16">
      <div className="site-container">
        <Breadcrumbs items={[{ label: 'Blog' }]} />
        <div className="border-b border-[#E2D5C4] pb-8">
          <p className="text-xs font-bold tracking-[0.14em] text-[#A66B42] uppercase">
            Knowledge Base
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-5xl">
            Guides &amp; Field Notes
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#71675A]">
            Straightforward checklists written to help you own, configure, and maintain your digital
            assets cleanly.
          </p>
        </div>
        <div className="mt-10">
          <BlogExplorer />
        </div>
      </div>
    </div>
  );
}
