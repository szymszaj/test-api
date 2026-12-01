"use client";

import { useState } from "react";
import type { MissionFilters } from "@/types";
import { useMissions } from "./useMissions";
import { MissionList } from "./MissionList";

const agencies = ["", "NASA", "ESA", "SpaceX", "CNSA", "JAXA", "ISRO", "Roscosmos"];

export default function TaskPage() {
  const [filters, setFilters] = useState<MissionFilters>({
    q: "",
    agency: "",
    onlyCrewed: false,
  });
  const { missions, loading, error } = useMissions(filters);

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Misje kosmiczne</h1>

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
          <label htmlFor="agency" className="block text-sm font-medium">
            Agencja
          </label>
          <select
            id="agency"
            value={filters.agency}
            onChange={(event) =>
              setFilters((prev) => ({ ...prev, agency: event.target.value }))
            }
            className="mt-1 rounded-md border border-zinc-300 px-3 py-2"
          >
            {agencies.map((agency) => (
              <option key={agency} value={agency}>
                {agency === "" ? "Wszystkie" : agency}
              </option>
            ))}
          </select>
        </div>

        <label className="flex items-center gap-2 pb-2 text-sm">
          <input
            type="checkbox"
            checked={filters.onlyCrewed}
            onChange={(event) =>
              setFilters((prev) => ({
                ...prev,
                onlyCrewed: event.target.checked,
              }))
            }
          />
          Tylko misje załogowe
        </label>
      </div>

      <div className="mt-6" aria-live="polite">
        <MissionList missions={missions} loading={loading} error={error} />
      </div>
    </main>
  );
}
