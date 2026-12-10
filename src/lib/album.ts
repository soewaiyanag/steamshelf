import "server-only";
import { cacheLife } from "next/cache";
import {
  SteamError,
  type SteamErrorCode,
  fetchGameAchievements,
  fetchGenres,
  fetchStoreArt,
  type StoreArt,
  fetchOwnedGames,
  fetchProfile,
  mapLimit,
  resolveSteamId,
} from "./steam-api";
import { pickAchievementLookups, pickGenreLookups } from "./stats";
import type { AlbumData, Game, GenreMap, TrophyData } from "./types";

/** Serializable result: errors thrown inside `use cache` lose their type, so we return them. */
export type Result<T> = { ok: true; data: T } | { ok: false; code: SteamErrorCode; message: string };

const apiKey = () => process.env.STEAM_API_KEY ?? "";
const GENRE_LIMIT = Number(process.env.GENRE_LOOKUP_LIMIT ?? 150);
const ACHIEVEMENT_LIMIT = Number(process.env.ACHIEVEMENT_GAME_LIMIT ?? 24);

function fail(err: unknown): { ok: false; code: SteamErrorCode; message: string } {
  if (err instanceof SteamError) return { ok: false, code: err.code, message: err.message };
  return { ok: false, code: "upstream", message: (err as Error).message ?? "Unknown error" };
}

/** Is the site configured with a key? (Used to show setup steps instead of an error.) */
export const hasApiKey = () => apiKey().length > 0;

/** The owner's profile from STEAM_ID; "me" in URLs means this profile. */
export const ownerProfile = () => (process.env.STEAM_ID ?? "").trim();

/** Visitors may look up other public profiles unless ALLOW_LOOKUP=false. */
export const lookupAllowed = () => process.env.ALLOW_LOOKUP !== "false";

/** Maps a URL segment to a profile input, enforcing the lookup setting. */
export function profileFromSegment(segment: string): string | null {
  const value = decodeURIComponent(segment).trim();
  const owner = ownerProfile();
  if (value === "me") return owner || null;
  if (value === owner) return value;
  return lookupAllowed() ? value : null;
}

/**
 * Profile and full library for a SteamID64, custom URL name or profile link.
 * Cached for an hour; failures for a minute, so fixing privacy settings shows up quickly.
 */
export async function loadAlbum(input: string): Promise<Result<AlbumData>> {
  "use cache";
  try {
    const key = apiKey();
    const steamid = await resolveSteamId(key, input);
    const [profile, games] = await Promise.all([fetchProfile(key, steamid), fetchOwnedGames(key, steamid)]);
    cacheLife("hours");
    return { ok: true, data: { profile, games } };
  } catch (err) {
    cacheLife("minutes");
    return fail(err);
  }
}

/** Genres for one app. Store data rarely changes, so this is cached for weeks. */
async function genresFor(appid: number): Promise<string[] | null> {
  "use cache";
  try {
    const genres = await fetchGenres(appid);
    cacheLife("weeks");
    return genres;
  } catch {
    // Usually the store's rate limit; try again soon rather than caching a gap.
    cacheLife("minutes");
    return null;
  }
}

/** Store art URLs for one app, cached for weeks. */
export async function storeArtFor(appid: number): Promise<StoreArt | null> {
  "use cache";
  try {
    const art = await fetchStoreArt(appid);
    cacheLife("weeks");
    return art;
  } catch {
    cacheLife("minutes");
    return null;
  }
}

export async function loadGenres(
  games: Game[],
  limit = GENRE_LIMIT,
): Promise<{ genres: GenreMap; requested: number }> {
  const appids = pickGenreLookups(games, limit);
  const results = await mapLimit(appids, 4, genresFor);
  const genres: GenreMap = {};
  appids.forEach((id, i) => {
    const list = results[i];
    if (list) genres[id] = list;
  });
  return { genres, requested: appids.length };
}

async function achievementsFor(steamid: string, appid: number, name: string) {
  "use cache";
  try {
    const result = await fetchGameAchievements(apiKey(), steamid, appid, name);
    cacheLife("hours");
    return { ok: true as const, data: result };
  } catch (err) {
    cacheLife("minutes");
    return fail(err);
  }
}

/** Achievements for the most played games. Pass Infinity to check every played game. */
export async function loadTrophies(
  steamid: string,
  games: Game[],
  limit = ACHIEVEMENT_LIMIT,
): Promise<TrophyData & { failed: number }> {
  const picks = pickAchievementLookups(games, limit);
  const results = await mapLimit(picks, 6, (g) => achievementsFor(steamid, g.appid, g.name));
  const trophies: TrophyData & { failed: number } = {
    sets: [],
    unlocked: [],
    scanned: picks.length,
    failed: 0,
  };
  for (const r of results) {
    if (!r || !r.ok) {
      trophies.failed++;
      continue;
    }
    if (!r.data) continue; // game has no achievements
    trophies.sets.push(r.data.set);
    trophies.unlocked.push(...r.data.unlocked);
  }
  return trophies;
}
