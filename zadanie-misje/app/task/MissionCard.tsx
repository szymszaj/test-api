import type { Mission } from "@/types";

export function MissionCard({ mission }: { mission: Mission }) {
  return (
    <li className="rounded-md border border-zinc-200 px-4 py-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-medium">{mission.name}</p>
          <p className="mt-1 text-sm text-zinc-600">
            {mission.agency} · {mission.destination}
          </p>
          <p className="mt-1 text-xs text-zinc-500">{mission.launchYear}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-medium">{mission.cost} mln $</p>
          <p
            className={
              mission.crewed
                ? "text-xs text-green-600"
                : "text-xs text-zinc-500"
            }
          >
            {mission.crewed
              ? `Załogowa (${mission.crewSize})`
              : "Bezzałogowa"}
          </p>
        </div>
      </div>
    </li>
  );
}
