import type { Product } from '@/config/catalog';
import { ProductCard } from './ProductCard';

type ProductGridProps = {
  products: Product[];
  onQuickView?: (product: Product) => void;
};

export function ProductGrid({ products, onQuickView }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
      ))}
    </div>
  );
}
