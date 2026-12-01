# Recruitment starter – misje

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
├─ api/missions/route.ts   mock API katalogu misji kosmicznych
├─ task/                   strona na zadanie (szkielet, bez zaimplementowanej logiki)
│  ├─ page.tsx             formularz filtrów (wyszukiwanie, agencja, misje załogowe)
│  ├─ useMissions.ts       hook do uzupełnienia – pobieranie danych z API
│  ├─ MissionList.tsx      renderowanie listy wyników
│  └─ MissionCard.tsx      pojedyncza misja na liście
└─ layout.tsx
mocks/                     dane w JSON
types/index.ts             typy
```

Formularz na stronie `/task` jest już podpięty pod stan (wyszukiwanie po nazwie, filtr agencji, checkbox misji załogowych), ale hook `useMissions` nie pobiera jeszcze danych – to część do zaimplementowania.

### Mock API

| Endpoint | Opis |
|---|---|
| `GET /api/missions` | lista misji |
| `GET /api/missions?q=mars` | filtrowanie po nazwie |
| `GET /api/missions?agency=NASA` | filtrowanie po agencji |
| `GET /api/missions?crewed=1` | tylko misje załogowe |
| `GET /api/missions?fail=1` | odpowiedź z błędem 500 |
| `GET /api/missions?delay=500` | wymuszone opóźnienie odpowiedzi (ms) |
