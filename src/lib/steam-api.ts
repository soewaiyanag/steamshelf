/**
 * Thin client for the Steam Web API and store API.
 * No framework imports, so it runs in Next.js server code and in plain Node scripts.
 * Never import this from client components: every call needs the private API key.
 */
import type { Achievement, AchievementSet, Game, GameArtSet, Profile } from "./types";

export type { GameArtSet };

const API = "https://api.steampowered.com";
const STORE = "https://store.steampowered.com";

export type SteamErrorCode =
  | "no-key"
  | "bad-key"
  | "not-found"
  | "private"
  | "rate-limited"
  | "upstream";

export class SteamError extends Error {
  code: SteamErrorCode;
  constructor(code: SteamErrorCode, message: string) {
    super(message);
    this.code = code;
    this.name = "SteamError";
  }
}

async function getJson<T>(url: URL, what: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { headers: { accept: "application/json" } });
  } catch (err) {
    throw new SteamError("upstream", `Could not reach Steam for ${what}: ${(err as Error).message}`);
  }
  if (res.status === 401 || res.status === 403) {
    throw new SteamError("bad-key", `Steam rejected the API key while fetching ${what}.`);
  }
  if (res.status === 429) {
    throw new SteamError("rate-limited", `Steam is rate limiting requests for ${what}.`);
  }
  if (!res.ok) {
    throw new SteamError("upstream", `Steam answered ${res.status} for ${what}.`);
  }
  return (await res.json()) as T;
}

function apiUrl(path: string, key: string, params: Record<string, string | number>) {
  if (!key) throw new SteamError("no-key", "STEAM_API_KEY is not set.");
  const url = new URL(API + path);
  url.searchParams.set("key", key);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  return url;
}

/* ---------- Profile lookup ---------- */

const STEAMID64 = /^7656119\d{10}$/;

/** What a visitor typed, before we ask Steam about it. */
export type ProfileInput = { kind: "id"; steamid: string } | { kind: "vanity"; name: string };

/** Accepts a SteamID64, a custom URL name, or a full steamcommunity.com profile link. */
export function parseProfileInput(raw: string): ProfileInput | null {
  const input = decodeURIComponent(raw).trim().replace(/\/+$/, "");
  if (!input) return null;
  if (STEAMID64.test(input)) return { kind: "id", steamid: input };

  const link = input.match(/steamcommunity\.com\/(profiles|id)\/([^/?#]+)/i);
  if (link) {
    const [, type, value] = link;
    if (type.toLowerCase() === "profiles") {
      return STEAMID64.test(value) ? { kind: "id", steamid: value } : null;
    }
    return { kind: "vanity", name: value };
  }
  // Custom URL names are 2-32 chars of letters, digits, _ and -.
  if (/^[A-Za-z0-9_-]{2,32}$/.test(input)) return { kind: "vanity", name: input };
  return null;
}

export async function resolveVanity(key: string, name: string): Promise<string> {
  const data = await getJson<{ response: { success: number; steamid?: string } }>(
    apiUrl("/ISteamUser/ResolveVanityURL/v1/", key, { vanityurl: name }),
    "a custom URL",
  );
  if (data.response.success !== 1 || !data.response.steamid) {
    throw new SteamError("not-found", `No Steam profile uses the custom URL "${name}".`);
  }
  return data.response.steamid;
}

export async function resolveSteamId(key: string, raw: string): Promise<string> {
  const parsed = parseProfileInput(raw);
  if (!parsed) {
    throw new SteamError("not-found", "That doesn't look like a SteamID64, custom URL or profile link.");
  }
  return parsed.kind === "id" ? parsed.steamid : resolveVanity(key, parsed.name);
}

/* ---------- Profile & library ---------- */

type RawPlayer = {
  steamid: string;
  personaname: string;
  avatarfull?: string;
  profileurl?: string;
  timecreated?: number;
  communityvisibilitystate?: number;
};

export async function fetchProfile(key: string, steamid: string): Promise<Profile> {
  const data = await getJson<{ response: { players: RawPlayer[] } }>(
    apiUrl("/ISteamUser/GetPlayerSummaries/v2/", key, { steamids: steamid }),
    "the profile",
  );
  const p = data.response.players[0];
  if (!p) throw new SteamError("not-found", "Steam has no profile with that ID.");
  if (p.communityvisibilitystate !== 3) {
    throw new SteamError("private", `${p.personaname}'s profile is private.`);
  }
  return {
    steamid: p.steamid,
    name: p.personaname,
    avatar: p.avatarfull ?? null,
    profileUrl: p.profileurl ?? null,
    createdAt: p.timecreated ?? null,
  };
}

type RawOwnedGame = {
  appid: number;
  name?: string;
  playtime_forever: number;
  playtime_2weeks?: number;
  rtime_last_played?: number;
  img_icon_url?: string;
  playtime_windows_forever?: number;
  playtime_mac_forever?: number;
  playtime_linux_forever?: number;
  playtime_deck_forever?: number;
  has_community_visible_stats?: boolean;
};

export async function fetchOwnedGames(key: string, steamid: string): Promise<Game[]> {
  const data = await getJson<{ response: { game_count?: number; games?: RawOwnedGame[] } }>(
    apiUrl("/IPlayerService/GetOwnedGames/v1/", key, {
      steamid,
      include_appinfo: 1,
      include_played_free_games: 1,
    }),
    "the game library",
  );
  // Steam returns an empty response (no games key) when "Game details" is private.
  if (!data.response.games) {
    throw new SteamError("private", "This profile's game details are private, so Steam won't list its games.");
  }
  return data.response.games.map((g) => {
    const linuxAll = g.playtime_linux_forever ?? 0;
    const deck = g.playtime_deck_forever ?? 0;
    return {
      appid: g.appid,
      name: g.name ?? `App ${g.appid}`,
      minutes: g.playtime_forever,
      minutes2w: g.playtime_2weeks ?? 0,
      lastPlayed: g.rtime_last_played ? g.rtime_last_played : null,
      icon: g.img_icon_url || null,
      // Steam Deck time is also counted as Linux time; split it out.
      platform: {
        windows: g.playtime_windows_forever ?? 0,
        mac: g.playtime_mac_forever ?? 0,
        linux: Math.max(0, linuxAll - deck),
        deck,
      },
      hasStats: Boolean(g.has_community_visible_stats),
    };
  });
}

/* ---------- Genres (store API, no key) ---------- */

type AppDetails = Record<
  string,
  { success: boolean; data?: { genres?: { id: string; description: string }[] } | [] }
>;

/** Genres for one app. Returns [] when the store has no page for it (delisted apps). */
export async function fetchGenres(appid: number): Promise<string[]> {
  const url = new URL(`${STORE}/api/appdetails`);
  url.searchParams.set("appids", String(appid));
  url.searchParams.set("filters", "genres");
  url.searchParams.set("l", "english");
  const data = await getJson<AppDetails>(url, `genres for app ${appid}`);
  const entry = data[String(appid)];
  if (!entry?.success || !entry.data || Array.isArray(entry.data)) return [];
  return (entry.data.genres ?? []).map((g) => g.description);
}

const ASSET_CDN = "https://shared.akamai.steamstatic.com/store_item_assets/";

type RawItems = {
  response?: {
    store_items?: {
      appid?: number;
      assets?: Record<string, string | number | undefined> & { asset_url_format?: string };
    }[];
  };
};

/**
 * Library art (2:3 cover, hero banner, header, small capsule) for up to ~50 apps in one call.
 * Newer apps keep art under hashed paths, so guessing URLs 404s; the store's
 * item service returns the real file names. No key needed.
 */
export async function fetchArtSets(appids: number[]): Promise<Record<number, GameArtSet>> {
  const url = new URL(`${API}/IStoreBrowseService/GetItems/v1/`);
  url.searchParams.set(
    "input_json",
    JSON.stringify({
      ids: appids.map((appid) => ({ appid })),
      context: { language: "english", country_code: "US" },
      data_request: { include_assets: true },
    }),
  );
  const data = await getJson<RawItems>(url, `art for ${appids.length} apps`);
  const out: Record<number, GameArtSet> = {};
  for (const item of data.response?.store_items ?? []) {
    const a = item.assets;
    if (!item.appid || !a?.asset_url_format) continue;
    const format = a.asset_url_format;
    const file = (key: string) => {
      const name = a[key];
      return typeof name === "string" && name ? ASSET_CDN + format.replace("${FILENAME}", name) : null;
    };
    out[item.appid] = {
      cover: file("library_capsule"),
      hero: file("library_hero"),
      header: file("header"),
      capsule: file("small_capsule"),
      // Logos aren't listed; the classic path still serves most of them.
      logo: `${ASSET_CDN}steam/apps/${item.appid}/logo.png`,
    };
  }
  return out;
}

/** Steam still returns some icons on its retired CDN host; the current host serves the same paths. */
export const modernCdn = (url: string) =>
  url.replace(/^https?:\/\/steamcdn-a\.akamaihd\.net\//, "https://cdn.akamai.steamstatic.com/");

/* ---------- Achievements ---------- */

type RawPlayerAchievements = {
  playerstats: {
    success: boolean;
    gameName?: string;
    achievements?: { apiname: string; achieved: number; unlocktime: number }[];
  };
};
type RawSchema = {
  game?: {
    availableGameStats?: {
      achievements?: { name: string; displayName: string; description?: string; icon: string }[];
    };
  };
};
type RawGlobal = {
  achievementpercentages?: { achievements?: { name: string; percent: number | string }[] };
};

export type GameAchievements = { set: AchievementSet; unlocked: Achievement[] };

/**
 * Achievements one player unlocked in one game, with names, icons and global rarity.
 * Returns null when the game has no achievements.
 */
export async function fetchGameAchievements(
  key: string,
  steamid: string,
  appid: number,
  gameName: string,
): Promise<GameAchievements | null> {
  let player: RawPlayerAchievements;
  try {
    player = await getJson<RawPlayerAchievements>(
      apiUrl("/ISteamUserStats/GetPlayerAchievements/v1/", key, { steamid, appid }),
      `achievements for ${gameName}`,
    );
  } catch (err) {
    // Steam answers 400 for games without stats; that's "no achievements", not a failure.
    if (err instanceof SteamError && err.code === "upstream" && err.message.includes(" 400 ")) return null;
    throw err;
  }
  const list = player.playerstats.achievements;
  if (!player.playerstats.success || !list || list.length === 0) return null;

  const [schema, global] = await Promise.all([
    getJson<RawSchema>(
      apiUrl("/ISteamUserStats/GetSchemaForGame/v2/", key, { appid, l: "english" }),
      `achievement names for ${gameName}`,
    ),
    getJson<RawGlobal>(
      apiUrl("/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/", key, { gameid: appid }),
      `achievement rarity for ${gameName}`,
    ).catch(() => ({}) as RawGlobal),
  ]);

  const meta = new Map(
    (schema.game?.availableGameStats?.achievements ?? []).map((a) => [a.name, a]),
  );
  const pct = new Map(
    (global.achievementpercentages?.achievements ?? []).map((a) => [a.name, Number(a.percent)]),
  );

  const unlocked: Achievement[] = list
    .filter((a) => a.achieved === 1)
    .map((a) => {
      const m = meta.get(a.apiname);
      return {
        appid,
        gameName,
        apiName: a.apiname,
        name: m?.displayName ?? a.apiname,
        description: m?.description ?? "",
        icon: m?.icon ? modernCdn(m.icon) : null,
        unlockedAt: a.unlocktime,
        globalPct: pct.has(a.apiname) ? pct.get(a.apiname)! : null,
      };
    });

  return {
    set: {
      appid,
      name: gameName,
      total: list.length,
      unlocked: unlocked.length,
      lastUnlock: unlocked.reduce<number | null>(
        (max, a) => (a.unlockedAt && (!max || a.unlockedAt > max) ? a.unlockedAt : max),
        null,
      ),
    },
    unlocked,
  };
}

/* ---------- Helpers ---------- */

/** Runs async work over items with a fixed number in flight. Failures become null. */
export async function mapLimit<T, R>(
  items: T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<(R | null)[]> {
  const out: (R | null)[] = new Array(items.length).fill(null);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      try {
        out[i] = await fn(items[i]);
      } catch {
        out[i] = null;
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}
