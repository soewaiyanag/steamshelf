import { Check } from "lucide-react";
import { loadTrophies } from "@/lib/album";
import { fmtDay, fmtInt, fmtPct, plural } from "@/lib/format";
import { trophySummary } from "@/lib/stats";
import { classicArt } from "@/lib/steam-images";
import type { Achievement, Game, GameArtSet } from "@/lib/types";
import { Backlight } from "./Backlight";
import { Img } from "./Img";

const RARE = 10;
/** Sets shown beside the latest unlocks; kept close to that list's length so the columns end together. */
const SET_ROWS = 8;

/** Rarity tiers by share of players: the rarer, the brighter the badge is lit. */
function rarity(pct: number | null) {
  if (pct === null || pct >= RARE) return "";
  if (pct < 2) return " is-ultra";
  if (pct < 5) return " is-epic";
  return " is-rare";
}

function Badge({ a }: { a: Achievement }) {
  const img = a.icon ? (
    <img src={a.icon} alt="" width={64} height={64} loading="lazy" className="badge-art" />
  ) : (
    <span className="badge-art badge-blank" aria-hidden="true" />
  );
  return <span className={`badge${rarity(a.globalPct)}`}>{img}</span>;
}

type TrophyProps = { steamid: string; games: Game[]; art: Record<number, GameArtSet> };

export async function Trophies({ steamid, games, art }: TrophyProps) {
  const data = await loadTrophies(steamid, games);
  const t = trophySummary(data);

  if (data.scanned === 0 || data.sets.length === 0) {
    return (
      <header className="page-head">
        <h2 id="trophies-title" className="display section-title">Trophy case</h2>
        <p className="lede">No achievements to show yet. Played games with achievements will fill this page.</p>
      </header>
    );
  }

  const open = t.sets.filter((x) => x.unlocked < x.total);
  const closest = open[0];
  const lede = [
    `${fmtInt(t.unlocked)} achievements unlocked across ${plural(data.sets.length, "game")}.`,
    t.perfect.length
      ? `${plural(t.perfect.length, "set")} complete.`
      : closest
        ? `No set complete yet; ${closest.name} is closest at ${closest.unlocked} of ${closest.total}.`
        : "",
  ].join(" ");

  const lit = t.sets.find((x) => art[x.appid]?.hero) ?? t.sets[0];

  return (
    <>
      <Backlight art={art[lit.appid]} appid={lit.appid} />
      <header className="page-head">
        <h2 id="trophies-title" className="display section-title">Trophy case</h2>
        <p className="lede">{lede}</p>
      </header>

      {t.rarest.length > 0 && (
        <>
          <h3 className="sub-head">Rarest unlocks</h3>
          <ol className="case">
            {t.rarest.map((a) => (
              <li key={`${a.appid}-${a.apiName}`} className="case-item">
                <Badge a={a} />
                <span className="badge-plate">
                  <strong className="badge-name">{a.name}</strong>
                  <span className="badge-game">{a.gameName}</span>
                  <span className="badge-pct num">{fmtPct(a.globalPct)} of players</span>
                </span>
              </li>
            ))}
          </ol>
        </>
      )}

      <div className="trophy-columns">
        <div className="panel">
          <h3 className="sub-head">Sets</h3>
          <ul className="sets">
            {t.sets.slice(0, SET_ROWS).map((x) => {
              const done = x.unlocked === x.total;
              return (
                <li key={x.appid} className="set-row">
                  <span className="set-art">
                    <Img
                      sources={[art[x.appid]?.header, classicArt(x.appid).header]}
                      className="set-img"
                      width={460}
                      height={215}
                      fallback={<span className="set-img set-blank" />}
                    />
                  </span>
                  <span className="set-body">
                    <span className="set-name">{x.name}</span>
                    <span className="meter" aria-hidden="true">
                      <span className="meter-fill" style={{ width: `${(x.unlocked / x.total) * 100}%` }} />
                    </span>
                  </span>
                  <span className="set-count num">
                    {done ? (
                      <span className="stamp">
                        <Check aria-hidden="true" /> Complete
                      </span>
                    ) : (
                      <>
                        {x.unlocked}
                        <span className="of">/{x.total}</span>
                      </>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
          {t.sets.length > SET_ROWS && (
            <p className="footnote">
              {t.sets.length - SET_ROWS} more sets in the export. Sorted by how close each set is to complete.
            </p>
          )}
        </div>

        <div className="panel">
          <h3 className="sub-head">Latest unlocks</h3>
          <ol className="latest">
            {t.latest.map((a) => (
              <li key={`${a.appid}-${a.apiName}`}>
                {a.icon ? (
                  <img src={a.icon} alt="" width={40} height={40} loading="lazy" className="latest-icon" />
                ) : (
                  <span className="latest-icon badge-blank" aria-hidden="true" />
                )}
                <span>
                  <strong>{a.name}</strong>
                  <span className="latest-meta">
                    {a.gameName} · {fmtDay(a.unlockedAt)}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="footnote">
        Checked the {plural(data.scanned, "most played game")} with achievements
        {data.failed ? `; ${data.failed} couldn't be reached and will retry` : ""}. The export covers every played
        game. Rarest unlocks are lit by rarity: a ring under {RARE}% of players, brighter under 5%, brightest under 2%.
      </p>
    </>
  );
}

export function TrophiesFallback() {
  return (
    <header className="page-head">
      <h2 id="trophies-title" className="display section-title">Trophy case</h2>
      <p className="lede">Collecting achievements from Steam…</p>
    </header>
  );
}
