"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Search } from "lucide-react";
import { fmtMonth, fmtPlaytime } from "@/lib/format";
import type { ShelfGame } from "@/lib/shelf";
import { classicArt, storeUrl } from "@/lib/steam-images";
import { TIERS } from "@/lib/stats";
import type { Tier } from "@/lib/types";
import { Img } from "./Img";
import { useShelf } from "./Shelf";

type SortKey = "n" | "name" | "minutes" | "lastPlayed";
const PAGE = 25;
const TIER_LABEL = Object.fromEntries(TIERS.map((t) => [t.tier, t.label.split(",")[0]])) as Record<Tier, string>;

export function LibraryIndex() {
  const { games } = useShelf();
  const cells = useMemo<ShelfGame[]>(() => [...games.values()], [games]);
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState<Tier | "all">("all");
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: "n", dir: 1 });
  const [showAll, setShowAll] = useState(false);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const numbered = cells.map((c, i) => ({ ...c, n: i + 1 }));
    const filtered = numbered.filter(
      (c) => (tier === "all" || c.tier === tier) && (!q || c.name.toLowerCase().includes(q)),
    );
    const { key, dir } = sort;
    return filtered.sort((a, b) => {
      if (key === "name") return a.name.localeCompare(b.name) * dir;
      const av = (key === "lastPlayed" ? a.lastPlayed ?? 0 : a[key]) as number;
      const bv = (key === "lastPlayed" ? b.lastPlayed ?? 0 : b[key]) as number;
      return (av - bv) * dir || a.n - b.n;
    });
  }, [cells, query, tier, sort]);

  const visible = showAll ? rows : rows.slice(0, PAGE);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: cells.length };
    for (const x of cells) c[x.tier] = (c[x.tier] ?? 0) + 1;
    return c;
  }, [cells]);

  function header(key: SortKey, label: string, className = "") {
    const activeSort = sort.key === key;
    const ariaSort = activeSort ? (sort.dir === 1 ? "ascending" : "descending") : "none";
    return (
      <th className={className} aria-sort={ariaSort} scope="col">
        <button
          type="button"
          className="sort-btn"
          onClick={() =>
            setSort((s) => ({
              key,
              dir: s.key === key ? ((s.dir * -1) as 1 | -1) : key === "minutes" || key === "lastPlayed" ? -1 : 1,
            }))
          }
        >
          {label}
          {activeSort && (sort.dir === 1 ? <ArrowUp aria-hidden="true" /> : <ArrowDown aria-hidden="true" />)}
        </button>
      </th>
    );
  }

  return (
    <div className="index">
      <div className="index-controls">
        <label className="search">
          <Search aria-hidden="true" />
          <span className="visually-hidden">Search games</span>
          <input
            className="field"
            type="search"
            value={query}
            placeholder="Search the shelf"
            onChange={(e) => {
              setQuery(e.target.value);
              setShowAll(false);
            }}
          />
        </label>
        <div className="index-filters" role="group" aria-label="Filter by playtime">
          {(["all", ...TIERS.map((t) => t.tier)] as const)
            .filter((t) => counts[t])
            .map((t) => (
              <button
                key={t}
                type="button"
                className="chip"
                aria-pressed={tier === t}
                onClick={() => {
                  setTier(t);
                  setShowAll(false);
                }}
              >
                {t !== "all" && <span className={`swatch tier-${t}`} aria-hidden="true" />}
                {t === "all" ? "All" : TIER_LABEL[t]} <span className="num">{counts[t]}</span>
              </button>
            ))}
        </div>
      </div>

      <div className="table-scroll">
        <table className="index-table">
          <caption className="visually-hidden">Every game on the shelf with playtime</caption>
          <thead>
            <tr>
              {header("n", "No.", "col-n")}
              {header("name", "Game")}
              {header("minutes", "Playtime", "col-num")}
              {header("lastPlayed", "Last played", "col-date")}
              <th scope="col" className="col-tier">Status</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={r.appid}>
                <td className="col-n num">{r.n}</td>
                <td>
                  <a className="index-game" href={storeUrl(r.appid)} target="_blank" rel="noreferrer">
                    <span className="index-thumb">
                      <Img
                        sources={[r.art.capsule, classicArt(r.appid).capsule]}
                        className="index-img"
                        width={231}
                        height={87}
                        eager
                        fallback={<span className="index-img index-blank" />}
                      />
                    </span>
                    <span className="index-name">
                      {r.name}
                      <span className="index-sub">
                        {r.minutes ? fmtMonth(r.lastPlayed) : "Never played"} · {TIER_LABEL[r.tier]}
                      </span>
                    </span>
                  </a>
                </td>
                <td className="col-num num">{r.minutes ? fmtPlaytime(r.minutes) : "None"}</td>
                <td className="col-date num">{r.minutes ? fmtMonth(r.lastPlayed) : "Never"}</td>
                <td className="col-tier">
                  <span className="tier-tag">
                    <span className={`swatch tier-${r.tier}`} aria-hidden="true" />
                    {TIER_LABEL[r.tier]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="empty-note">No games match “{query}”.</p>}
      </div>
      {!showAll && rows.length > PAGE && (
        <button type="button" className="btn show-all" onClick={() => setShowAll(true)}>
          Show all {rows.length} games
        </button>
      )}
    </div>
  );
}
