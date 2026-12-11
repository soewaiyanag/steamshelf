import type { GameArtSet, Tier } from "./types";

/** One game as the client-side shelf sees it: no API data beyond what the page shows. */
export type ShelfGame = {
  appid: number;
  name: string;
  minutes: number;
  minutes2w: number;
  lastPlayed: number | null;
  tier: Tier;
  /** Position by playtime among played games, 1 = most played; null when never started. */
  rank: number | null;
  art: GameArtSet;
};
