# Recruitment starter – produkty

Projekt startowy do zadań podczas rozmowy technicznej. Treść zadania dostaniesz w trakcie rozmowy, więc nie musisz nic przygotowywać poza uruchomieniem projektu.

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.

## Uruchomienie

Wymagany Node.js 20.9 lub nowszy (zalecany 22 LTS, jest `.nvmrc`).

```bash
npm install
npm run dev
```

Otwórz http://localhost:3000. Jeśli widzisz stronę „Projekt działa” i linki do API zwracają JSON, wszystko jest gotowe.

## Co jest w projekcie

```
app/
├─ api/products/route.ts   mock API katalogu produktów
├─ task/                   strona na zadanie (szkielet, bez zaimplementowanej logiki)
│  ├─ page.tsx             formularz filtrów (wyszukiwanie, kategoria, dostępność w magazynie)
│  ├─ useProducts.ts       hook do uzupełnienia – pobieranie danych z API
│  ├─ ProductList.tsx      renderowanie listy wyników
│  └─ ProductCard.tsx      pojedynczy produkt na liście
└─ layout.tsx
mocks/                     dane w JSON
types/index.ts             typy
```

Formularz na stronie `/task` jest już podpięty pod stan (wyszukiwanie po nazwie, filtr kategorii, checkbox dostępności w magazynie), ale hook `useProducts` nie pobiera jeszcze danych – to część do zaimplementowania.

### Mock API

| Endpoint | Opis |
|---|---|
| `GET /api/products` | lista produktów |
| `GET /api/products?q=słuchawki` | filtrowanie po nazwie |
| `GET /api/products?category=Elektronika` | filtrowanie po kategorii |
| `GET /api/products?inStock=1` | tylko produkty dostępne w magazynie |
| `GET /api/products?fail=1` | odpowiedź z błędem 500 |
| `GET /api/products?delay=500` | wymuszone opóźnienie odpowiedzi (ms) |
