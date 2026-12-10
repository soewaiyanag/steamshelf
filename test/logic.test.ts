import { test } from "node:test";
import assert from "node:assert/strict";
import { parseProfileInput } from "../src/lib/steam-api.ts";
import { drawPack, genreStats, summarize, tierOf } from "../src/lib/stats.ts";
import { buildExport, toCsv, toMarkdown } from "../src/lib/export.ts";
import type { Game } from "../src/lib/types.ts";

const game = (appid: number, name: string, minutes: number, extra: Partial<Game> = {}): Game => ({
  appid,
  name,
  minutes,
  minutes2w: 0,
  lastPlayed: minutes ? Date.UTC(2025, 4, 1) / 1000 : null,
  icon: null,
  platform: { windows: minutes, mac: 0, linux: 0, deck: 0 },
  hasStats: true,
  ...extra,
});

test("parses every way people write a Steam profile", () => {
  assert.deepEqual(parseProfileInput("76561197960287930"), { kind: "id", steamid: "76561197960287930" });
  assert.deepEqual(parseProfileInput("https://steamcommunity.com/profiles/76561197960287930/"), {
    kind: "id",
    steamid: "76561197960287930",
  });
  assert.deepEqual(parseProfileInput("steamcommunity.com/id/some_name"), { kind: "vanity", name: "some_name" });
  assert.deepEqual(parseProfileInput("some-name"), { kind: "vanity", name: "some-name" });
  assert.equal(parseProfileInput("not a profile!"), null);
  assert.equal(parseProfileInput(""), null);
});

test("tiers follow the 2 / 20 / 100 hour boundaries", () => {
  assert.equal(tierOf(0), "none");
  assert.equal(tierOf(119), "tried");
  assert.equal(tierOf(120), "played");
  assert.equal(tierOf(1200), "hooked");
  assert.equal(tierOf(6000), "obsessed");
});

test("summary counts, concentration and year buckets", () => {
  const games = [game(1, "A", 6000), game(2, "B", 3000), game(3, "C", 1000), game(4, "D", 0), game(5, "E", 0)];
  const s = summarize(games);
  assert.equal(s.owned, 5);
  assert.equal(s.started, 3);
  assert.equal(s.tierCounts.none, 2);
  assert.equal(s.top5Share, 1);
  assert.equal(s.gamesFor80, 2); // 6000 + 3000 = 90% of 10000
  assert.deepEqual(s.lastPlayedByYear, [{ year: 2025, count: 3 }]);
});

test("genre stats skip non-taste genres and count the backlog", () => {
  const games = [game(1, "A", 600), game(2, "B", 0)];
  const g = genreStats(games, { 1: ["RPG", "Free To Play"], 2: ["RPG", "Strategy"] });
  assert.equal(g.covered, 2);
  assert.deepEqual(g.byHours.map((x) => x.genre), ["RPG"]);
  assert.deepEqual(g.byBacklog.map((x) => [x.genre, x.notStarted]), [["RPG", 1], ["Strategy", 1]]);
});

test("a pack never repeats a game", () => {
  const pool = Array.from({ length: 10 }, (_, i) => i);
  const pack = drawPack(pool, 3);
  assert.equal(new Set(pack).size, 3);
  assert.equal(drawPack([1], 3).length, 1);
});

test("exports escape Markdown pipes and CSV quotes", () => {
  const data = buildExport(
    {
      profile: { steamid: "1", name: "Tester", avatar: null, profileUrl: null, createdAt: null },
      games: [game(10, 'Say "Hi" | Bye, Now', 90)],
    },
    {},
    { sets: [{ appid: 10, name: "x", total: 4, unlocked: 4, lastUnlock: null }], unlocked: [], scanned: 1 },
    new Date("2026-01-01T00:00:00Z"),
  );
  assert.equal(data.summary.perfectGames, 1);
  assert.match(toMarkdown(data), /Say "Hi" \\\| Bye, Now/);
  assert.match(toCsv(data), /"Say ""Hi"" \| Bye, Now"/);
});

test("genre lookups use every slot when the backlog is small", async () => {
  const { pickGenreLookups } = await import("../src/lib/stats.ts");
  const games = [
    ...Array.from({ length: 10 }, (_, i) => game(i + 1, `P${i}`, 100 + i)),
    game(100, "U1", 0),
  ];
  const picks = pickGenreLookups(games, 8);
  assert.equal(picks.length, 8);
  assert.ok(picks.includes(100));
  assert.equal(pickGenreLookups(games, 50).length, 11);
});
