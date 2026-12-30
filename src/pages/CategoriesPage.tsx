import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductsByCategory, type Product } from '@/config/catalog';
import { categories, getCategoryBySlug } from '@/config/categories';
import { usePageSeo } from '@/lib/seo';
import { CategoryCard } from '@/components/catalog/CategoryCard';
import { ProductGrid } from '@/components/catalog/ProductGrid';
import { QuickViewModal } from '@/components/catalog/QuickViewModal';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EmptyState } from '@/components/ui/EmptyState';

export default function CategoriesPage() {
  const { slug } = useParams();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const category = slug ? getCategoryBySlug(slug) : undefined;

  usePageSeo({
    title: category ? category.seoTitle : 'Categories',
    description: category
      ? category.seoDescription
      : `Explore all ${categories.length} configuration and digital service categories.`,
    path: slug ? `/categories/${slug}` : '/categories',
  });

  if (slug && !category) {
    return (
      <div className="site-container py-20">
        <EmptyState
          title="Category not found"
          description="Choose one of our active service categories below."
          actionLabel="View all categories"
          actionHref="/categories"
        />
      </div>
    );
  }

  if (category) {
    const items = getProductsByCategory(category.id);
    return (
      <div className="py-12 md:py-16">
        <div className="site-container">
          <Breadcrumbs
            items={[
              { label: 'Categories', href: '/categories' },
              { label: category.name },
            ]}
          />
          <div className="flex flex-wrap items-center gap-4 border-b border-[#E2D5C4] pb-8">
            <span
              className="flex h-16 w-16 items-center justify-center rounded-2xl font-display text-2xl font-extrabold text-[#FAF5ED]"
              style={{ backgroundColor: category.accentColor }}
            >
              {category.code}
            </span>
            <div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-4xl">
                {category.name}
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-[#71675A]">{category.description}</p>
            </div>
          </div>

          <div className="mt-8">
            <ProductGrid products={items} onQuickView={setQuickViewProduct} />
          </div>

          <div className="mt-14 border-t border-[#E2D5C4] pt-8">
            <p className="mb-4 text-xs font-bold tracking-[0.14em] text-[#71675A] uppercase">
              Browse other categories
            </p>
            <div className="flex flex-wrap gap-2">
              {categories
                .filter((c) => c.id !== category.id)
                .map((c) => (
                  <Link
                    key={c.id}
                    to={`/categories/${c.slug}`}
                    className="rounded-full border border-[#E2D5C4] bg-[#FFF9F0] px-4 py-2 text-xs font-bold text-[#29251F] hover:border-[#A66B42]"
                  >
                    {c.code} · {c.name}
                  </Link>
                ))}
            </div>
          </div>
        </div>
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      </div>
    );
  }

  return (
    <div className="py-12 md:py-16">
      <div className="site-container">
        <Breadcrumbs items={[{ label: 'Categories' }]} />
        <div className="border-b border-[#E2D5C4] pb-8">
          <p className="text-xs font-bold tracking-[0.14em] text-[#A66B42] uppercase">Directory</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-5xl">
            Service Categories
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#71675A]">
            Explore our specialized digital infrastructure and configuration directories.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </div>
    </div>
  );
}
