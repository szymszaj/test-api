import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <li className="rounded-md border border-zinc-200 px-4 py-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-medium">{product.name}</p>
          <p className="mt-1 text-xs text-zinc-500">{product.category}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-medium">{product.price} zł</p>
          <p className="text-xs text-amber-600">★ {product.rating.toFixed(1)}</p>
          <p
            className={
              product.inStock
                ? "text-xs text-green-600"
                : "text-xs text-red-600"
            }
          >
            {product.inStock ? "Dostępny" : "Niedostępny"}
          </p>
        </div>
      </div>
    </li>
  );
}
