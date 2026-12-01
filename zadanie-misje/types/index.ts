export type Mission = {
  id: number;
  name: string;
  agency: string;
  destination: string;
  launchYear: number;
  crewSize: number;
  crewed: boolean;
  cost: number;
};

export type MissionFilters = {
  q: string;
  agency: string;
  onlyCrewed: boolean;
};
