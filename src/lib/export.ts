/**
 * Builds a portable snapshot of a library: profile, every game with playtime,
 * genres where known, and unlocked achievements. Serializes to JSON, Markdown or CSV.
 * Pure functions: used by the /api/export route and the CLI.
 */
import { summarize, tierOf } from "./stats.ts";
import type { Achievement, AchievementSet, AlbumData, GenreMap, Tier } from "./types";

export type ExportFormat = "json" | "md" | "csv";
export const EXPORT_FORMATS: ExportFormat[] = ["json", "md", "csv"];

export type ExportGame = {
  appid: number;
  name: string;
  playtimeMinutes: number;
  playtimeHours: number;
  lastTwoWeeksMinutes: number;
  lastPlayed: string | null;
  tier: Tier;
  genres: string[] | null;
  platformMinutes: { windows: number; mac: number; linux: number; steamDeck: number };
  achievements: { unlocked: number; total: number } | null;
};

export type ExportAchievement = {
  appid: number;
  game: string;
  name: string;
  description: string;
  unlockedAt: string | null;
  globalPercent: number | null;
};

export type LibraryExport = {
  generatedAt: string;
  source: "Steam Web API";
  profile: { steamid: string; name: string; profileUrl: string | null; memberSince: string | null };
  summary: {
    gamesOwned: number;
    gamesStarted: number;
    gamesNotStarted: number;
    totalPlaytimeHours: number;
    lastTwoWeeksHours: number;
    achievementsUnlocked: number;
    achievementGamesChecked: number;
    perfectGames: number;
  };
  games: ExportGame[];
  achievements: ExportAchievement[];
};

const iso = (unix: number | null) => (unix ? new Date(unix * 1000).toISOString() : null);
const round1 = (n: number) => Math.round(n * 10) / 10;

export function buildExport(
  album: AlbumData,
  genres: GenreMap,
  trophies: { sets: AchievementSet[]; unlocked: Achievement[]; scanned: number },
  now = new Date(),
): LibraryExport {
  const s = summarize(album.games);
  const sets = new Map(trophies.sets.map((x) => [x.appid, x]));
  const games: ExportGame[] = [...album.games]
    .sort((a, b) => b.minutes - a.minutes || a.name.localeCompare(b.name))
    .map((g) => {
      const set = sets.get(g.appid);
      return {
        appid: g.appid,
        name: g.name,
        playtimeMinutes: g.minutes,
        playtimeHours: round1(g.minutes / 60),
        lastTwoWeeksMinutes: g.minutes2w,
        lastPlayed: iso(g.lastPlayed),
        tier: tierOf(g.minutes),
        genres: genres[g.appid] ?? null,
        platformMinutes: {
          windows: g.platform.windows,
          mac: g.platform.mac,
          linux: g.platform.linux,
          steamDeck: g.platform.deck,
        },
        achievements: set ? { unlocked: set.unlocked, total: set.total } : null,
      };
    });

  const achievements: ExportAchievement[] = [...trophies.unlocked]
    .sort((a, b) => b.unlockedAt - a.unlockedAt)
    .map((a) => ({
      appid: a.appid,
      game: a.gameName,
      name: a.name,
      description: a.description,
      unlockedAt: iso(a.unlockedAt),
      globalPercent: a.globalPct === null ? null : round1(a.globalPct),
    }));

  return {
    generatedAt: now.toISOString(),
    source: "Steam Web API",
    profile: {
      steamid: album.profile.steamid,
      name: album.profile.name,
      profileUrl: album.profile.profileUrl,
      memberSince: iso(album.profile.createdAt),
    },
    summary: {
      gamesOwned: s.owned,
      gamesStarted: s.started,
      gamesNotStarted: s.tierCounts.none,
      totalPlaytimeHours: round1(s.totalMinutes / 60),
      lastTwoWeeksHours: round1(s.recentMinutes / 60),
      achievementsUnlocked: trophies.unlocked.length,
      achievementGamesChecked: trophies.scanned,
      perfectGames: trophies.sets.filter((x) => x.total > 0 && x.unlocked === x.total).length,
    },
    games,
    achievements,
  };
}

/* ---------- Serializers ---------- */

export function toJson(data: LibraryExport): string {
  return JSON.stringify(data, null, 2);
}

const mdCell = (v: string) => v.replace(/\|/g, "\\|").replace(/\n/g, " ");
const day = (isoDate: string | null) => (isoDate ? isoDate.slice(0, 10) : "");

export function toMarkdown(data: LibraryExport): string {
  const s = data.summary;
  const lines: string[] = [
    `# Steam library: ${data.profile.name}`,
    "",
    `Exported ${day(data.generatedAt)} from the Steam Web API. SteamID ${data.profile.steamid}.`,
    "",
    "## Summary",
    "",
    `- Games owned: ${s.gamesOwned}`,
    `- Started: ${s.gamesStarted} (not started: ${s.gamesNotStarted})`,
    `- Total playtime: ${s.totalPlaytimeHours} h`,
    `- Last two weeks: ${s.lastTwoWeeksHours} h`,
    `- Achievements unlocked: ${s.achievementsUnlocked} across ${s.achievementGamesChecked} games checked (${s.perfectGames} complete)`,
    "",
    "## Games",
    "",
    "| Game | Hours | Last played | Achievements | Genres |",
    "| --- | ---: | --- | ---: | --- |",
    ...data.games.map(
      (g) =>
        `| ${mdCell(g.name)} | ${g.playtimeHours} | ${day(g.lastPlayed)} | ${
          g.achievements ? `${g.achievements.unlocked}/${g.achievements.total}` : ""
        } | ${mdCell((g.genres ?? []).join(", "))} |`,
    ),
  ];
  if (data.achievements.length) {
    lines.push(
      "",
      "## Achievements",
      "",
      "| Unlocked | Game | Achievement | Players with it |",
      "| --- | --- | --- | ---: |",
      ...data.achievements.map(
        (a) =>
          `| ${day(a.unlockedAt)} | ${mdCell(a.game)} | ${mdCell(a.name)} | ${
            a.globalPercent === null ? "" : `${a.globalPercent}%`
          } |`,
      ),
    );
  }
  return lines.join("\n") + "\n";
}

const csvCell = (v: string | number | null) => {
  const s = v === null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** One row per game; spreadsheet friendly. */
export function toCsv(data: LibraryExport): string {
  const header = [
    "appid", "name", "playtime_hours", "playtime_minutes", "last_two_weeks_minutes", "last_played",
    "tier", "genres", "windows_minutes", "mac_minutes", "linux_minutes", "steam_deck_minutes",
    "achievements_unlocked", "achievements_total",
  ];
  const rows = data.games.map((g) =>
    [
      g.appid, g.name, g.playtimeHours, g.playtimeMinutes, g.lastTwoWeeksMinutes, g.lastPlayed,
      g.tier, (g.genres ?? []).join("; "), g.platformMinutes.windows, g.platformMinutes.mac,
      g.platformMinutes.linux, g.platformMinutes.steamDeck,
      g.achievements?.unlocked ?? null, g.achievements?.total ?? null,
    ].map(csvCell).join(","),
  );
  return [header.join(","), ...rows].join("\n") + "\n";
}

export function serialize(data: LibraryExport, format: ExportFormat): string {
  if (format === "md") return toMarkdown(data);
  if (format === "csv") return toCsv(data);
  return toJson(data);
}

export const CONTENT_TYPES: Record<ExportFormat, string> = {
  json: "application/json; charset=utf-8",
  md: "text/markdown; charset=utf-8",
  csv: "text/csv; charset=utf-8",
};
