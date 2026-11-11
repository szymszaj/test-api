"use client";

import { useState } from "react";
import type { ProductFilters } from "@/types";
import { useProducts } from "./useProducts";
import { ProductList } from "./ProductList";

const categories = [
  "",
  "Elektronika",
  "AGD",
  "Moda",
  "Sport",
  "Uroda",
  "Zabawki",
  "Książki",
  "Dom i ogród",
];

export default function TaskPage() {
  const [filters, setFilters] = useState<ProductFilters>({
    q: "",
    category: "",
    onlyInStock: false,
  });
  const { products, loading, error } = useProducts(filters);

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Produkty</h1>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="search" className="block text-sm font-medium">
            Szukaj po nazwie
          </label>
          <input
            id="search"
            type="search"
            value={filters.q}
            onChange={(event) =>
              setFilters((prev) => ({ ...prev, q: event.target.value }))
            }
            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium">
            Kategoria
          </label>
          <select
            id="category"
            value={filters.category}
            onChange={(event) =>
              setFilters((prev) => ({ ...prev, category: event.target.value }))
            }
            className="mt-1 rounded-md border border-zinc-300 px-3 py-2"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "" ? "Wszystkie" : category}
              </option>
            ))}
          </select>
        </div>

        <label className="flex items-center gap-2 pb-2 text-sm">
          <input
            type="checkbox"
            checked={filters.onlyInStock}
            onChange={(event) =>
              setFilters((prev) => ({
                ...prev,
                onlyInStock: event.target.checked,
              }))
            }
          />
          Tylko dostępne w magazynie
        </label>
      </div>

      <div className="mt-6" aria-live="polite">
        <ProductList products={products} loading={loading} error={error} />
      </div>
    </main>
  );
}
