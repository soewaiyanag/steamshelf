import { fmtHours, fmtPlaytime, plural } from "@/lib/format";
import { storeUrl } from "@/lib/steam-images";
import type { LibrarySummary } from "@/lib/stats";
import { ColumnChart, SegmentedBar } from "./Charts";
import { GameArt } from "./GameArt";

export function Lately({ s }: { s: LibrarySummary }) {
  const recent = s.recent.slice(0, 6);
  const p = s.platform;
  const missing = [
    p.linux === 0 && "Linux",
    p.deck === 0 && "Steam Deck",
    p.mac === 0 && "Mac",
    p.windows === 0 && "Windows",
  ].filter(Boolean) as string[];

  return (
    <section className="album-page" id="lately" aria-labelledby="lately-title">
      <div className="shell">
        <header className="page-head">
          <h2 id="lately-title" className="display">Lately</h2>
          <p className="lede">
            {recent.length
              ? `${fmtPlaytime(s.recentMinutes)} across ${plural(s.recent.length, "game")} in the last two weeks.`
              : "Nothing played in the last two weeks."}
          </p>
        </header>

        {recent.length > 0 && (
          <ol className="recent-row">
            {recent.map((g) => (
              <li key={g.appid}>
                <a href={storeUrl(g.appid)} target="_blank" rel="noreferrer" className="grid-sticker">
                  <span className="sticker sticker-hover">
                    <GameArt appid={g.appid} name={g.name} kind="header" />
                  </span>
                  <span className="plate">
                    <span className="plate-name condensed">{g.name}</span>
                    <span className="plate-hours num">{fmtPlaytime(g.minutes2w)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        )}

        <div className="card-pair">
          <div className="info-card">
            <h3>Last played, by year</h3>
            <p className="caption">Each started game counted once, in the year it was last played.</p>
            <ColumnChart
              label="Games by the year they were last played"
              columns={s.lastPlayedByYear.map((y) => ({
                key: String(y.year),
                label: String(y.year),
                value: y.count,
                detail: `${plural(y.count, "game")} last played`,
              }))}
            />
          </div>
          <div className="info-card">
            <h3>Where the hours were played</h3>
            <p className="caption">
              {p.tracked < s.totalMinutes * 0.98
                ? `Steam only splits recent play by device, so this covers ${fmtHours(p.tracked)} of ${fmtHours(s.totalMinutes)}.`
                : "Playtime as Steam recorded it on each kind of device."}
              {missing.length ? ` No time recorded on ${missing.join(" or ")}.` : ""}
            </p>
            <SegmentedBar
              label="Playtime by device"
              segments={[
                { key: "windows", label: "Windows", value: p.windows, color: "var(--cat-1)", ink: "var(--cat-ink)", display: fmtHours(p.windows) },
                { key: "mac", label: "Mac", value: p.mac, color: "var(--cat-2)", ink: "var(--cat-ink)", display: fmtHours(p.mac) },
                { key: "linux", label: "Linux", value: p.linux, color: "var(--cat-3)", ink: "var(--cat-ink)", display: fmtHours(p.linux) },
                { key: "deck", label: "Steam Deck", value: p.deck, color: "var(--cat-4)", ink: "var(--cat-ink)", display: fmtHours(p.deck) },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
