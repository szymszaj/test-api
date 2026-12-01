import { useState } from "react";
import type { Mission, MissionFilters } from "@/types";

// TODO: zaimplementuj pobieranie danych z /api/missions na podstawie `filters`
//  - zmapuj `filters.q`, `filters.agency`, `filters.onlyCrewed` na parametry zapytania
//  - obsłuż stany `loading` i `error`
//  - zadbaj o anulowanie nieaktualnego zapytania (np. AbortController) przy zmianie filtrów
//  - rozważ debounce dla pola tekstowego, żeby nie odpytywać API przy każdym znaku
export function useMissions(filters: MissionFilters) {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return { missions, loading, error };
}
