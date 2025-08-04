export interface Game {
  match: string;
  G: number;
  P: number;
  PM: number;
  PIM: number;
  PP: string;
  FO: string;
  ice_time: string;
  SOG: string;
}

export interface SeasonStats {
  season: number;
  team: string;
  GP: number;
  G: number;
  A: number;
  P: number;
  PM: number;
  PIM: number;
  ice_time: string;
}

export interface StatsData {
  recent_games: Game[];
  seasonStats: SeasonStats[];
}
