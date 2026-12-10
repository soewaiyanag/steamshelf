/**
 * v1 feature check: talks to the real Steam API with your key and prints what the app will show.
 *
 *   npm run check                 # uses STEAM_ID from .env.local
 *   npm run check -- gabelogannewell
 *   npm run check -- https://steamcommunity.com/profiles/7656119...
 */
import {
  SteamError,
  fetchGameAchievements,
  fetchGenres,
  fetchOwnedGames,
  fetchProfile,
  mapLimit,
  resolveSteamId,
} from "../src/lib/steam-api.ts";
import {
  genreStats,
  pickAchievementLookups,
  pickGenreLookups,
  summarize,
  trophySummary,
} from "../src/lib/stats.ts";
import { fmtHours, fmtInt, fmtMonth, fmtPct, fmtPlaytime, plural } from "../src/lib/format.ts";
import type { Achievement, AchievementSet, GenreMap } from "../src/lib/types.ts";

const key = process.env.STEAM_API_KEY ?? "";
const input = process.argv[2] ?? process.env.STEAM_ID ?? "";

const ok = (label: string, detail = "") => console.log(`  ok   ${label}${detail ? `: ${detail}` : ""}`);
const head = (title: string) => console.log(`\n${title}`);

async function timed<T>(label: string, fn: () => Promise<T>): Promise<T> {
  const start = performance.now();
  const value = await fn();
  ok(label, `${Math.round(performance.now() - start)} ms`);
  return value;
}

async function main() {
  if (!key) throw new SteamError("no-key", "STEAM_API_KEY is missing from .env.local.");
  if (!input) {
    throw new SteamError("not-found", "No profile given. Set STEAM_ID in .env.local or run: npm run check -- <steamid|custom-url|profile-link>");
  }

  head("Steam API");
  const steamid = await timed("resolve profile", () => resolveSteamId(key, input));
  const profile = await timed("profile", () => fetchProfile(key, steamid));
  const games = await timed("owned games", () => fetchOwnedGames(key, steamid));

  head(`Profile: ${profile.name} (${steamid})`);
  console.log(`  member since ${fmtMonth(profile.createdAt)}`);

  const s = summarize(games);
  head("Library");
  console.log(`  ${fmtInt(s.owned)} games owned, ${fmtInt(s.started)} started, ${fmtPlaytime(s.totalMinutes)} played`);
  console.log(
    `  tiers: not started ${s.tierCounts.none} · tried ${s.tierCounts.tried} · played ${s.tierCounts.played} · hooked ${s.tierCounts.hooked} · obsessed ${s.tierCounts.obsessed}`,
  );
  console.log(`  top 5 games hold ${fmtPct(s.top5Share * 100)} of playtime; ${s.gamesFor80} games reach 80%`);

  head("Most played");
  [...games]
    .sort((a, b) => b.minutes - a.minutes)
    .slice(0, 10)
    .forEach((g, i) => console.log(`  ${String(i + 1).padStart(2)}. ${g.name.padEnd(40).slice(0, 40)} ${fmtPlaytime(g.minutes).padStart(9)}   last ${fmtMonth(g.lastPlayed)}`));

  head("Last two weeks");
  if (s.recent.length === 0) console.log("  nothing played");
  s.recent.forEach((g) => console.log(`  ${g.name}: ${fmtPlaytime(g.minutes2w)}`));

  head("Platforms (tracked hours only)");
  console.log(
    `  windows ${fmtHours(s.platform.windows)} · linux ${fmtHours(s.platform.linux)} · steam deck ${fmtHours(s.platform.deck)} · mac ${fmtHours(s.platform.mac)}  (of ${fmtHours(s.totalMinutes)} total)`,
  );

  head("Genres (store API)");
  const genreIds = pickGenreLookups(games, 20);
  const genreResults = await timed(`genres for ${genreIds.length} games`, () => mapLimit(genreIds, 4, fetchGenres));
  const genreMap: GenreMap = {};
  genreIds.forEach((id, i) => {
    if (genreResults[i]) genreMap[id] = genreResults[i]!;
  });
  const gs = genreStats(games, genreMap);
  console.log(`  covered ${gs.covered} of ${genreIds.length} lookups (the full app checks more, cached for weeks)`);
  gs.byHours.slice(0, 6).forEach((g) => console.log(`  ${g.genre.padEnd(22)} ${fmtPlaytime(g.minutes).padStart(9)}  ${plural(g.owned, "game")}`));
  if (gs.byBacklog.length) console.log(`  biggest backlog genre: ${gs.byBacklog[0].genre} (${gs.byBacklog[0].notStarted} not started)`);

  head("Achievements");
  const picks = pickAchievementLookups(games, 8);
  const ach = await timed(`achievements for ${picks.length} most-played games`, () =>
    mapLimit(picks, 4, (g) => fetchGameAchievements(key, steamid, g.appid, g.name)),
  );
  const sets: AchievementSet[] = [];
  const unlocked: Achievement[] = [];
  ach.forEach((r) => {
    if (r) {
      sets.push(r.set);
      unlocked.push(...r.unlocked);
    }
  });
  const t = trophySummary({ sets, unlocked, scanned: picks.length });
  console.log(`  ${fmtInt(t.unlocked)} unlocked across ${sets.length} games, ${t.perfect.length} complete`);
  t.sets.forEach((x) => console.log(`  ${x.name.padEnd(40).slice(0, 40)} ${x.unlocked}/${x.total}`));
  if (t.rarest.length) {
    console.log("  rarest:");
    t.rarest.slice(0, 5).forEach((a) => console.log(`    ${a.name} (${a.gameName}), ${fmtPct(a.globalPct)} of players`));
  }

  head("Backlog pack");
  const pool = games.filter((g) => g.minutes === 0);
  const pack = [...pool].sort(() => Math.random() - 0.5).slice(0, 3);
  pack.forEach((g) => console.log(`  ${g.name}  steam://run/${g.appid}`));
  if (!pack.length) console.log("  every game has been started");

  console.log("\nAll features returned data.");
}

main().catch((err) => {
  const code = err instanceof SteamError ? ` [${err.code}]` : "";
  console.error(`\n  fail${code} ${err.message}`);
  if (err instanceof SteamError && err.code === "private") {
    console.error("  Fix: Steam > Edit Profile > Privacy Settings: set My profile and Game details to Public.");
  }
  process.exit(1);
});
