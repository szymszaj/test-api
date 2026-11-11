import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

type ProductListProps = {
  products: Product[];
  loading: boolean;
  error: string | null;
};

export function ProductList({ products, loading, error }: ProductListProps) {
  if (loading) return <p className="text-sm text-zinc-600">Ładowanie...</p>;

  if (error) return <p className="text-sm text-red-600">Błąd: {error}</p>;

  if (products.length === 0) {
    return <p className="text-sm text-zinc-600">Brak produktów.</p>;
  }

  return (
    <ul className="space-y-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  );
}
