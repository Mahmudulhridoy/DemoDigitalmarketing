import { useMemo, useState } from 'react';
import { blogPosts, getBlogCategories } from '@/config/blog';
import { FilterTabs } from '@/components/ui/FilterTabs';
import { SearchInput } from '@/components/ui/SearchInput';
import { EmptyState } from '@/components/ui/EmptyState';
import { BlogCard } from './BlogCard';

export function BlogExplorer() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = useMemo(() => getBlogCategories(), []);
  const tabs = useMemo(
    () => [
      { id: 'all', label: 'All Guides', count: blogPosts.length },
      ...categories.map((cat) => ({
        id: cat,
        label: cat,
        count: blogPosts.filter((p) => p.category === cat).length,
      })),
    ],
    [categories]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((post) => {
      if (activeCategory !== 'all' && post.category !== activeCategory) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, activeCategory]);

  const featured = filtered.find((p) => p.featured) ?? filtered[0];
  const rest = featured ? filtered.filter((p) => p.slug !== featured.slug) : [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <FilterTabs
          tabs={tabs}
          activeId={activeCategory}
          onChange={setActiveCategory}
          ariaLabel="Blog categories"
        />
        <div className="w-full md:max-w-xs">
          <SearchInput
            id="blog-search"
            value={query}
            onChange={setQuery}
            placeholder="Search guides..."
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching articles"
          description="Try another keyword or clear your active category filter."
          actionLabel="Reset filters"
          onAction={() => {
            setQuery('');
            setActiveCategory('all');
          }}
        />
      ) : (
        <div className="space-y-6">
          {featured && <BlogCard post={featured} featured />}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
