/**
 * Export your library, playtime and achievements from the real Steam API.
 *
 *   npm run export                         # JSON for STEAM_ID, printed to the terminal
 *   npm run export -- --format md --out library.md
 *   npm run export -- <profile> --format csv --out library.csv
 *
 * Achievements are checked for every played game that has them; that can take a minute
 * on large libraries. Genres come from the store API, which allows ~200 lookups per 5 minutes.
 */
import { writeFileSync } from "node:fs";
import {
  SteamError,
  fetchGameAchievements,
  fetchGenres,
  fetchOwnedGames,
  fetchProfile,
  mapLimit,
  resolveSteamId,
} from "../src/lib/steam-api.ts";
import { pickAchievementLookups, pickGenreLookups } from "../src/lib/stats.ts";
import { EXPORT_FORMATS, buildExport, serialize, type ExportFormat } from "../src/lib/export.ts";
import type { Achievement, AchievementSet, GenreMap } from "../src/lib/types.ts";

function args() {
  const argv = process.argv.slice(2);
  const opts = { profile: process.env.STEAM_ID ?? "", format: "json" as ExportFormat, out: "", genres: 150 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--format") opts.format = argv[++i] as ExportFormat;
    else if (a === "--out") opts.out = argv[++i];
    else if (a === "--genres") opts.genres = Number(argv[++i]);
    else opts.profile = a;
  }
  if (!EXPORT_FORMATS.includes(opts.format)) throw new Error(`--format must be one of ${EXPORT_FORMATS.join(", ")}`);
  return opts;
}

const log = (msg: string) => process.stderr.write(`${msg}\n`);

async function main() {
  const key = process.env.STEAM_API_KEY ?? "";
  const opts = args();
  if (!key) throw new SteamError("no-key", "STEAM_API_KEY is missing from .env.local.");
  if (!opts.profile) throw new SteamError("not-found", "No profile given. Set STEAM_ID in .env.local or pass one.");

  const steamid = await resolveSteamId(key, opts.profile);
  const [profile, games] = await Promise.all([fetchProfile(key, steamid), fetchOwnedGames(key, steamid)]);
  log(`${profile.name}: ${games.length} games`);

  const genreIds = pickGenreLookups(games, opts.genres);
  log(`looking up genres for ${genreIds.length} games...`);
  const genreResults = await mapLimit(genreIds, 4, fetchGenres);
  const genres: GenreMap = {};
  genreIds.forEach((id, i) => {
    if (genreResults[i]) genres[id] = genreResults[i]!;
  });

  const picks = pickAchievementLookups(games, Infinity);
  log(`checking achievements in ${picks.length} played games...`);
  const results = await mapLimit(picks, 6, (g) => fetchGameAchievements(key, steamid, g.appid, g.name));
  const sets: AchievementSet[] = [];
  const unlocked: Achievement[] = [];
  for (const r of results) {
    if (!r) continue;
    sets.push(r.set);
    unlocked.push(...r.unlocked);
  }

  const text = serialize(buildExport({ profile, games }, genres, { sets, unlocked, scanned: picks.length }), opts.format);
  if (opts.out) {
    writeFileSync(opts.out, text);
    log(`wrote ${opts.out}`);
  } else {
    process.stdout.write(text);
  }
}

main().catch((err) => {
  log(`fail${err instanceof SteamError ? ` [${err.code}]` : ""} ${err.message}`);
  process.exit(1);
});
