import { useState } from "react";
import type { Product, ProductFilters } from "@/types";

// TODO: zaimplementuj pobieranie danych z /api/products na podstawie `filters`
//  - zmapuj `filters.q`, `filters.category`, `filters.onlyInStock` na parametry zapytania
//  - obsłuż stany `loading` i `error`
//  - zadbaj o anulowanie nieaktualnego zapytania (np. AbortController) przy zmianie filtrów
//  - rozważ debounce dla pola tekstowego, żeby nie odpytywać API przy każdym znaku
export function useProducts(filters: ProductFilters) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return { products, loading, error };
}
