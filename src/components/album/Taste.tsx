import { loadGenres } from "@/lib/album";
import { fmtHours, plural } from "@/lib/format";
import { genreStats } from "@/lib/stats";
import type { Game } from "@/lib/types";
import { BarChart } from "./Charts";

export async function Taste({ games }: { games: Game[] }) {
  const { genres } = await loadGenres(games);
  const g = genreStats(games, genres);
  const topHours = g.byHours.slice(0, 8);
  const topBacklog = g.byBacklog.slice(0, 8);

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
          <p className="caption">Games with several genres count toward each one.</p>
          <BarChart
            label="Hours played by genre"
            rows={topHours.map((x) => ({
              key: x.genre,
              label: x.genre,
              value: x.minutes,
              valueLabel: fmtHours(x.minutes),
              details: [`${plural(x.owned, "game")} owned`, `${x.owned - x.notStarted} started`],
            }))}
          />
        </div>
        <div className="panel span-5">
          <h3>Still sealed, by genre</h3>
          <p className="caption">Games owned with no playtime at all.</p>
          {topBacklog.length ? (
            <BarChart
              label="Games never started, by genre"
              rows={topBacklog.map((x) => ({
                key: x.genre,
                label: x.genre,
                value: x.notStarted,
                valueLabel: String(x.notStarted),
                details: [`${x.notStarted} of ${plural(x.owned, "game")} not started`],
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
