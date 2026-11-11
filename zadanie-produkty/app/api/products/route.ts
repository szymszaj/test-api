import { NextResponse } from "next/server";
import products from "@/mocks/products.json";

// GET /api/products?q=słuchawki
// Parametry:
//   q        – filtr po nazwie produktu (bez rozróżniania wielkości liter)
//   category – filtr po kategorii (dokładne dopasowanie)
//   inStock  – inStock=1 zwraca tylko produkty dostępne w magazynie
//   fail     – fail=1 zwraca błąd 500
//   delay    – stałe opóźnienie w ms (domyślnie losowe 200–1500 ms)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const category = (searchParams.get("category") ?? "").trim().toLowerCase();
  const onlyInStock = searchParams.get("inStock") === "1";
  const delayParam = searchParams.get("delay");
  const delay =
    delayParam !== null ? Number(delayParam) : 200 + Math.random() * 1300;

  await new Promise((resolve) => setTimeout(resolve, delay));

  if (searchParams.get("fail") === "1") {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }

  const result = products.filter((product) => {
    const matchesQuery = product.name.toLowerCase().includes(q);
    const matchesCategory =
      category === "" || product.category.toLowerCase() === category;
    const matchesStock = !onlyInStock || product.inStock;

    return matchesQuery && matchesCategory && matchesStock;
  });

  return NextResponse.json(result);
}
