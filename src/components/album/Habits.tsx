import { fmtHours, plural } from "@/lib/format";
import type { LibrarySummary } from "@/lib/stats";
import { ColumnChart, SegmentedBar } from "./Charts";

/** When and where the hours were played. Sits under Taste in the same bento. */
export function Habits({ s }: { s: LibrarySummary }) {
  const p = s.platform;
  const missing = [
    p.linux === 0 && "Linux",
    p.deck === 0 && "Steam Deck",
    p.mac === 0 && "Mac",
    p.windows === 0 && "Windows",
  ].filter(Boolean) as string[];

  return (
    <div className="bento">
      <div className="panel span-5">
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
      <div className="panel span-7">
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
            { key: "windows", label: "Windows", value: p.windows, color: "var(--dev-1)", ink: "var(--accent-ink)", display: fmtHours(p.windows) },
            { key: "mac", label: "Mac", value: p.mac, color: "var(--dev-2)", ink: "var(--accent-ink)", display: fmtHours(p.mac) },
            { key: "linux", label: "Linux", value: p.linux, color: "var(--dev-3)", ink: "var(--ink)", display: fmtHours(p.linux) },
            { key: "deck", label: "Steam Deck", value: p.deck, color: "var(--dev-4)", ink: "var(--accent-ink)", display: fmtHours(p.deck) },
          ]}
        />
        <p className="panel-figure">
          <span className="panel-figure-value num">{fmtHours(s.recentMinutes)}</span>
          <span className="panel-figure-label">
            played in the last two weeks, across {plural(s.recent.length, "game")}
          </span>
        </p>
      </div>
    </div>
  );
}
