"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { ShelfGame } from "@/lib/shelf";
import { TIERS } from "@/lib/stats";
import type { Tier } from "@/lib/types";
import { CoverButton, useShelf } from "./Shelf";

/** Covers shown on a phone before "Show all"; matches the nth-child rule in globals.css. */
const PHONE_LIMIT = 36;

/**
 * Every game as a cover, most played first. The tier chips are the legend and the filter;
 * arrow keys move between covers (one tab stop for the whole wall).
 */
export function Wall({ appids, counts }: { appids: number[]; counts: Record<Tier, number> }) {
  const { games } = useShelf();
  const [filter, setFilter] = useState<Tier | null>(null);
  const [cursor, setCursor] = useState(0);
  const [open, setOpen] = useState(false);
  const grid = useRef<HTMLOListElement>(null);
  const list = appids.map((a) => games.get(a)).filter((g): g is ShelfGame => Boolean(g));

  const columns = () => {
    const items = grid.current?.children;
    if (!items || items.length < 2) return 1;
    const top = (items[0] as HTMLElement).offsetTop;
    let n = 0;
    while (n < items.length && (items[n] as HTMLElement).offsetTop === top) n++;
    return Math.max(1, n);
  };

  const move = (e: KeyboardEvent<HTMLOListElement>) => {
    const step: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowDown: columns(),
      ArrowUp: -columns(),
    };
    let next: number | null = null;
    if (e.key in step) next = cursor + step[e.key];
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = list.length - 1;
    if (next === null) return;
    e.preventDefault();
    next = Math.min(Math.max(next, 0), list.length - 1);
    setCursor(next);
    grid.current?.querySelectorAll<HTMLButtonElement>(".cover-btn")[next]?.focus();
  };

  return (
    <>
      <div className="legend" role="group" aria-label="Highlight games by playtime">
        {TIERS.filter((t) => counts[t.tier]).map((t) => (
          <button
            key={t.tier}
            type="button"
            className="chip legend-chip"
            aria-pressed={filter === t.tier}
            onClick={() => {
              setFilter((f) => (f === t.tier ? null : t.tier));
              setOpen(true);
            }}
          >
            <span className={`swatch tier-${t.tier}`} aria-hidden="true" />
            {t.label}
            <span className="num legend-count">{counts[t.tier]}</span>
          </button>
        ))}
      </div>
      <ol
        ref={grid}
        className={`wall${filter ? " is-filtered" : ""}${open ? " is-open" : ""}`}
        onKeyDown={move}
        aria-label="Every game, most played first"
      >
        {list.map((g, i) => (
          <li
            key={g.appid}
            className={`wall-item${filter && g.tier !== filter ? " is-dim" : ""}`}
            onFocus={() => setCursor(i)}
          >
            <CoverButton game={g} overlay tabIndex={i === cursor ? 0 : -1} />
            <span className={`tier-strip tier-${g.tier}`} aria-hidden="true" />
          </li>
        ))}
      </ol>
      {!open && list.length > PHONE_LIMIT && (
        <button type="button" className="btn wall-more" onClick={() => setOpen(true)}>
          Show all {list.length} games
        </button>
      )}
    </>
  );
}
