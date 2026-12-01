import type { Mission } from "@/types";
import { MissionCard } from "./MissionCard";

type MissionListProps = {
  missions: Mission[];
  loading: boolean;
  error: string | null;
};

export function MissionList({ missions, loading, error }: MissionListProps) {
  if (loading) return <p className="text-sm text-zinc-600">Ładowanie...</p>;

  if (error) return <p className="text-sm text-red-600">Błąd: {error}</p>;

  if (missions.length === 0) {
    return <p className="text-sm text-zinc-600">Brak misji.</p>;
  }

  return (
    <ul className="space-y-3">
      {missions.map((mission) => (
        <MissionCard key={mission.id} mission={mission} />
      ))}
    </ul>
  );
}
