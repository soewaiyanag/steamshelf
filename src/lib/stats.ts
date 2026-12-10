import type { Achievement, Game, GenreMap, Tier, TrophyData } from "./types";

/** Tier boundaries in minutes. "Tried" ends at 2 hours, Steam's refund window. */
export const TIERS: { tier: Tier; label: string; max: number }[] = [
  { tier: "none", label: "Not started", max: 0 },
  { tier: "tried", label: "Tried, under 2 h", max: 120 },
  { tier: "played", label: "Played, 2 to 20 h", max: 1200 },
  { tier: "hooked", label: "Hooked, 20 to 100 h", max: 6000 },
  { tier: "obsessed", label: "Obsessed, 100 h or more", max: Infinity },
];

export function tierOf(minutes: number): Tier {
  if (minutes <= 0) return "none";
  if (minutes < 120) return "tried";
  if (minutes < 1200) return "played";
  if (minutes < 6000) return "hooked";
  return "obsessed";
}

/** Most played first; ties (mostly unplayed games) alphabetical. */
export function byPlaytime(a: Game, b: Game) {
  return b.minutes - a.minutes || a.name.localeCompare(b.name);
}

export type LibrarySummary = {
  owned: number;
  started: number;
  totalMinutes: number;
  tierCounts: Record<Tier, number>;
  /** Share of all playtime held by the five most played games, 0-1. */
  top5Share: number;
  /** How many games it takes to reach 80% of all playtime. */
  gamesFor80: number;
  recent: Game[];
  recentMinutes: number;
  lastPlayedByYear: { year: number; count: number }[];
  platform: { windows: number; mac: number; linux: number; deck: number; tracked: number };
};

export function summarize(games: Game[]): LibrarySummary {
  const sorted = [...games].sort(byPlaytime);
  const totalMinutes = sorted.reduce((s, g) => s + g.minutes, 0);

  const tierCounts: Record<Tier, number> = { none: 0, tried: 0, played: 0, hooked: 0, obsessed: 0 };
  for (const g of sorted) tierCounts[tierOf(g.minutes)]++;

  const top5 = sorted.slice(0, 5).reduce((s, g) => s + g.minutes, 0);
  let running = 0;
  let gamesFor80 = 0;
  for (const g of sorted) {
    if (totalMinutes === 0 || running >= totalMinutes * 0.8) break;
    running += g.minutes;
    gamesFor80++;
  }

  const recent = sorted.filter((g) => g.minutes2w > 0).sort((a, b) => b.minutes2w - a.minutes2w);

  const years = new Map<number, number>();
  for (const g of sorted) {
    if (!g.lastPlayed || g.minutes === 0) continue;
    const y = new Date(g.lastPlayed * 1000).getUTCFullYear();
    years.set(y, (years.get(y) ?? 0) + 1);
  }
  const yearKeys = [...years.keys()];
  const lastPlayedByYear =
    yearKeys.length === 0
      ? []
      : range(Math.min(...yearKeys), Math.max(...yearKeys)).map((year) => ({
          year,
          count: years.get(year) ?? 0,
        }));

  const platform = sorted.reduce(
    (p, g) => ({
      windows: p.windows + g.platform.windows,
      mac: p.mac + g.platform.mac,
      linux: p.linux + g.platform.linux,
      deck: p.deck + g.platform.deck,
      tracked: 0,
    }),
    { windows: 0, mac: 0, linux: 0, deck: 0, tracked: 0 },
  );
  platform.tracked = platform.windows + platform.mac + platform.linux + platform.deck;

  return {
    owned: sorted.length,
    started: sorted.length - tierCounts.none,
    totalMinutes,
    tierCounts,
    top5Share: totalMinutes ? top5 / totalMinutes : 0,
    gamesFor80,
    recent,
    recentMinutes: recent.reduce((s, g) => s + g.minutes2w, 0),
    lastPlayedByYear,
    platform,
  };
}

export type GenreStat = {
  genre: string;
  minutes: number;
  owned: number;
  notStarted: number;
};

/** Genres that describe business model or release state, not taste. */
const NOT_TASTE = new Set(["Free To Play", "Free to Play", "Early Access"]);

/**
 * Hours and counts per genre, over the games we have genre data for.
 * A game with several genres counts toward each of them.
 */
export function genreStats(games: Game[], genres: GenreMap) {
  const map = new Map<string, GenreStat>();
  let covered = 0;
  for (const g of games) {
    const list = genres[g.appid];
    if (!list) continue;
    covered++;
    for (const genre of list) {
      if (NOT_TASTE.has(genre)) continue;
      const s = map.get(genre) ?? { genre, minutes: 0, owned: 0, notStarted: 0 };
      s.minutes += g.minutes;
      s.owned++;
      if (g.minutes === 0) s.notStarted++;
      map.set(genre, s);
    }
  }
  const stats = [...map.values()];
  return {
    covered,
    byHours: [...stats].sort((a, b) => b.minutes - a.minutes).filter((s) => s.minutes > 0),
    byBacklog: [...stats].sort((a, b) => b.notStarted - a.notStarted).filter((s) => s.notStarted > 0),
  };
}

/** Which games to look up genres for: the most played, plus some of the backlog. */
export function pickGenreLookups(games: Game[], limit: number): number[] {
  const played = games.filter((g) => g.minutes > 0).sort(byPlaytime);
  const unplayed = games.filter((g) => g.minutes === 0).sort((a, b) => b.appid - a.appid);
  // About 60% of slots for played games, the rest for the backlog; unused slots go to whichever has more.
  const playedFirst = played.slice(0, Math.ceil(limit * 0.6));
  const backlog = unplayed.slice(0, limit - playedFirst.length);
  const fill = played.slice(playedFirst.length, playedFirst.length + (limit - playedFirst.length - backlog.length));
  return [...playedFirst, ...backlog, ...fill].map((g) => g.appid);
}

/** Which games to check for achievements: most played games that have stats. */
export function pickAchievementLookups(games: Game[], limit: number): Game[] {
  return games
    .filter((g) => g.minutes > 0 && g.hasStats)
    .sort(byPlaytime)
    .slice(0, limit);
}

export function trophySummary(t: TrophyData) {
  const unlocked = t.unlocked.length;
  const perfect = t.sets.filter((s) => s.total > 0 && s.unlocked === s.total);
  const rarest = t.unlocked
    .filter((a): a is Achievement & { globalPct: number } => a.globalPct !== null)
    .sort((a, b) => a.globalPct - b.globalPct)
    .slice(0, 10);
  const latest = [...t.unlocked].sort((a, b) => b.unlockedAt - a.unlockedAt).slice(0, 10);
  const sets = [...t.sets].sort(
    (a, b) => b.unlocked / b.total - a.unlocked / a.total || b.unlocked - a.unlocked,
  );
  return { unlocked, perfect, rarest, latest, sets };
}

/** Picks n distinct random items. Pass a random source for testability. */
export function drawPack<T>(pool: T[], n: number, rand: () => number = Math.random): T[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

function range(a: number, b: number) {
  return Array.from({ length: b - a + 1 }, (_, i) => a + i);
}
