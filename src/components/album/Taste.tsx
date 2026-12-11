import { loadGenres } from "@/lib/album";
import { fmtHours, plural } from "@/lib/format";
import { genreStats } from "@/lib/stats";
import { classicArt } from "@/lib/steam-images";
import type { Game, GameArtSet, GenreMap } from "@/lib/types";
import { BarChart } from "./Charts";

/**
 * For each genre in display order, the cover of the first game in `order` that has it
 * and hasn't already anchored a row above, so no cover repeats down the chart.
 */
function anchors(rows: string[], genres: GenreMap, art: Record<number, GameArtSet>, order: Game[]) {
  const used = new Set<number>();
  const out = new Map<string, (string | null)[]>();
  for (const genre of rows) {
    const g = order.find((x) => !used.has(x.appid) && genres[x.appid]?.includes(genre));
    if (!g) continue;
    used.add(g.appid);
    out.set(genre, [art[g.appid]?.cover ?? null, classicArt(g.appid).cover]);
  }
  return out;
}

export async function Taste({ games, art }: { games: Game[]; art: Record<number, GameArtSet> }) {
  const { genres } = await loadGenres(games);
  const g = genreStats(games, genres);
  const playedOrder = games.filter((x) => x.minutes > 0).sort((a, b) => b.minutes - a.minutes);
  const sealedOrder = games.filter((x) => x.minutes === 0).sort((a, b) => b.appid - a.appid);
  const topHours = g.byHours.slice(0, 8);
  const topBacklog = g.byBacklog.slice(0, 8);
  const playedCover = anchors(topHours.map((x) => x.genre), genres, art, playedOrder);
  const sealedCover = anchors(topBacklog.map((x) => x.genre), genres, art, sealedOrder);

  const played = topHours[0]?.genre;
  const second = topHours[1]?.genre;
  const backlog = topBacklog[0]?.genre;
  const summary = played
    ? `Most hours go to ${played}${second ? ` and ${second}` : ""} games.${
        backlog ? ` The sealed pile leans ${backlog === played ? `${backlog} too` : backlog}.` : ""
      }`
    : "Genre data isn't available for these games yet.";

  return (
    <>
      <header className="page-head">
        <h2 id="taste-title" className="display section-title">Taste and habits</h2>
        <p className="lede">{summary}</p>
      </header>
      <div className="bento">
        <div className="panel span-7">
          <h3>Hours by genre</h3>
          <p className="caption">Games with several genres count toward each one. Each row shows its most played game not already shown above.</p>
          <BarChart
            label="Hours played by genre"
            rows={topHours.map((x) => ({
              key: x.genre,
              label: x.genre,
              value: x.minutes,
              valueLabel: fmtHours(x.minutes),
              details: [`${plural(x.owned, "game")} owned`, `${x.owned - x.notStarted} started`],
              cover: playedCover.get(x.genre),
            }))}
          />
        </div>
        <div className="panel span-5">
          <h3>Still sealed, by genre</h3>
          <p className="caption">Games owned with no playtime at all, each shown by its newest game.</p>
          {topBacklog.length ? (
            <BarChart
              label="Games never started, by genre"
              rows={topBacklog.map((x) => ({
                key: x.genre,
                label: x.genre,
                value: x.notStarted,
                valueLabel: String(x.notStarted),
                details: [`${x.notStarted} of ${plural(x.owned, "game")} not started`],
                cover: sealedCover.get(x.genre),
              }))}
            />
          ) : (
            <p className="empty-note">Every game with genre data has been started.</p>
          )}
        </div>
      </div>
      <p className="footnote bento-note">
        Genres come from the Steam store for {g.covered} of {plural(games.length, "game")}.
      </p>
    </>
  );
}

export function TasteFallback() {
  return (
    <>
      <header className="page-head">
        <h2 id="taste-title" className="display section-title">Taste and habits</h2>
        <p className="lede">Looking up genres in the Steam store…</p>
      </header>
      <div className="bento" aria-hidden="true">
        <div className="panel span-7 skeleton-card" />
        <div className="panel span-5 skeleton-card" />
      </div>
    </>
  );
}
