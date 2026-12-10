import { fmtMonth, fmtPct, fmtPlaytime, plural } from "@/lib/format";
import { storeUrl } from "@/lib/steam-images";
import { tierOf } from "@/lib/stats";
import type { Game } from "@/lib/types";
import { GameArt } from "./GameArt";

function StickerArt({ game, big }: { game: Game; big?: boolean }) {
  const top = tierOf(game.minutes) === "obsessed";
  return (
    <span className={`sticker sticker-hover${top ? " is-highlight" : ""}`}>
      <GameArt appid={game.appid} name={game.name} kind="header" eager={big} />
    </span>
  );
}

export function MostPlayed({
  games,
  totalMinutes,
  top5Share,
  gamesFor80,
}: {
  games: Game[];
  totalMinutes: number;
  top5Share: number;
  gamesFor80: number;
}) {
  const played = games.filter((g) => g.minutes > 0);
  if (played.length === 0) return null;
  const [first, ...rest] = played.slice(0, 12);

  return (
    <section className="album-page" id="most-played" aria-labelledby="most-played-title">
      <div className="shell">
        <header className="page-head">
          <h2 id="most-played-title" className="display">Most played</h2>
          <p className="lede">
            The top five hold {fmtPct(top5Share * 100)} of all playtime, and {plural(gamesFor80, "game")} account
            for 80% of it. Stickers outlined in blue passed 100 hours.
          </p>
        </header>

        <div className="most-played">
          <a className="feature-sticker" href={storeUrl(first.appid)} target="_blank" rel="noreferrer">
            <StickerArt game={first} big />
            <span className="plate">
              <span className="number-badge">1</span>
              <span className="plate-name condensed">{first.name}</span>
            </span>
            <span className="feature-stats">
              <span className="feature-hours display num">{fmtPlaytime(first.minutes)}</span>
              <span className="feature-meta">
                {fmtPct((first.minutes / totalMinutes) * 100)} of all playtime · last played {fmtMonth(first.lastPlayed)}
              </span>
            </span>
          </a>

          <ol className="sticker-grid" start={2}>
            {rest.map((g, i) => (
              <li key={g.appid}>
                <a href={storeUrl(g.appid)} target="_blank" rel="noreferrer" className="grid-sticker">
                  <StickerArt game={g} />
                  <span className="plate">
                    <span className="number-badge">{i + 2}</span>
                    <span className="plate-name condensed">{g.name}</span>
                    <span className="plate-hours num">{fmtPlaytime(g.minutes)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
