"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ExternalLink, Play, X } from "lucide-react";
import { fmtMonth, fmtPlaytime } from "@/lib/format";
import { playUrl, storeUrl } from "@/lib/steam-images";
import { TIERS } from "@/lib/stats";
import type { Tier } from "@/lib/types";
import { GameArt } from "./GameArt";

export type ChecklistCell = {
  appid: number;
  name: string;
  minutes: number;
  lastPlayed: number | null;
  tier: Tier;
};

type Props = {
  cells: ChecklistCell[];
  counts: Record<Tier, number>;
  /** Profile block for the left column (server rendered). */
  intro: ReactNode;
};

const TIER_LABEL = Object.fromEntries(TIERS.map((t) => [t.tier, t.label])) as Record<Tier, string>;

function cellSize(n: number) {
  if (n <= 140) return 60;
  if (n <= 320) return 36;
  if (n <= 700) return 26;
  return 18;
}

export function Checklist({ cells, counts, intro }: Props) {
  const [filter, setFilter] = useState<Tier | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [pinned, setPinned] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tipPos, setTipPos] = useState<{ left: number; top: number; below: boolean } | null>(null);
  const size = cellSize(cells.length);
  const showNumbers = size >= 26;

  const place = useCallback((i: number) => {
    const grid = gridRef.current;
    const wrap = wrapRef.current;
    const el = grid?.children[i] as HTMLElement | undefined;
    if (!grid || !wrap || !el) return;
    const w = wrap.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const tipW = 240;
    const left = Math.min(Math.max(r.left - w.left + r.width / 2 - tipW / 2, 0), w.width - tipW);
    const below = r.top - w.top < 190;
    setTipPos({ left, top: below ? r.bottom - w.top + 8 : r.top - w.top - 8, below });
  }, []);

  useEffect(() => {
    if (active !== null) place(active);
  }, [active, place]);

  useEffect(() => {
    if (!pinned) return;
    const close = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) {
        setPinned(false);
        setActive(null);
      }
    };
    window.addEventListener("pointerdown", close);
    return () => window.removeEventListener("pointerdown", close);
  }, [pinned]);

  const indexFromEvent = (target: EventTarget) => {
    const el = (target as HTMLElement).closest<HTMLElement>("[data-i]");
    return el ? Number(el.dataset.i) : null;
  };

  const columns = useCallback(() => {
    const grid = gridRef.current;
    if (!grid) return 1;
    return getComputedStyle(grid).gridTemplateColumns.split(" ").length;
  }, []);

  function onKeyDown(e: React.KeyboardEvent) {
    const cur = active ?? 0;
    const cols = columns();
    const moves: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols };
    if (e.key in moves) {
      e.preventDefault();
      setPinned(false);
      setActive(Math.min(cells.length - 1, Math.max(0, cur + moves[e.key])));
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      setActive(e.key === "Home" ? 0 : cells.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (active === null) setActive(0);
      else setPinned((p) => !p);
    } else if (e.key === "Escape") {
      setPinned(false);
      setActive(null);
    }
  }

  const activeCell = active !== null ? cells[active] : null;
  const announce = activeCell
    ? `Number ${active! + 1}, ${activeCell.name}, ${fmtPlaytime(activeCell.minutes)}, ${TIER_LABEL[activeCell.tier]}`
    : "";

  const legend = useMemo(() => TIERS.filter((t) => counts[t.tier] > 0), [counts]);

  return (
    <div className="cover">
      <div className="cover-intro">{intro}</div>
      <div className="cover-legend">
        <div className="legend" role="group" aria-label="Highlight games by playtime">
          {legend.map((t) => (
            <button
              key={t.tier}
              type="button"
              className="legend-item"
              aria-pressed={filter === t.tier}
              onClick={() => setFilter((f) => (f === t.tier ? null : t.tier))}
            >
              <span className={`swatch tier-${t.tier}`} aria-hidden="true" />
              <span className="legend-label">{t.label}</span>
              <span className="legend-count num">{counts[t.tier]}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="cover-cta-area">
        <button
          type="button"
          className="btn btn-primary cover-cta"
          onClick={() => window.dispatchEvent(new Event("shelf:open-pack"))}
        >
          Open a pack
        </button>
      </div>

      <div className="checklist-wrap" ref={wrapRef}>
        <div
          ref={gridRef}
          className={`checklist ${filter ? "is-filtered" : ""}`}
          style={{ ["--cell" as string]: `${size}px` }}
          tabIndex={0}
          role="group"
          aria-label={`Checklist of all ${cells.length} games, numbered by hours played. Use arrow keys to read each slot, Enter to pin it.`}
          onPointerMove={(e) => {
            if (pinned || e.pointerType !== "mouse") return;
            const i = indexFromEvent(e.target);
            if (i !== null && i !== active) setActive(i);
          }}
          onPointerLeave={() => !pinned && setActive(null)}
          onClick={(e) => {
            const i = indexFromEvent(e.target);
            if (i === null) return;
            if (pinned && i === active) {
              setPinned(false);
              setActive(null);
            } else {
              setActive(i);
              setPinned(true);
            }
          }}
          onKeyDown={onKeyDown}
          onBlur={(e) => {
            if (!wrapRef.current?.contains(e.relatedTarget as Node)) {
              if (!pinned) setActive(null);
            }
          }}
        >
          {cells.map((c, i) => (
            <span
              key={c.appid}
              data-i={i}
              className={`slot tier-${c.tier} ${c.tier !== "none" ? "stick-in" : ""} ${
                filter && filter !== c.tier ? "is-dim" : ""
              } ${active === i ? "is-active" : ""}`}
              style={{ ["--i" as string]: i }}
            >
              {showNumbers && <span className="slot-n num">{i + 1}</span>}
            </span>
          ))}
        </div>

        {activeCell && tipPos && (
          <div
            className={`tip checklist-tip ${pinned ? "is-pinned" : ""}`}
            style={{ left: tipPos.left, top: tipPos.top, transform: tipPos.below ? undefined : "translateY(-100%)" }}
            role={pinned ? "dialog" : undefined}
            aria-label={pinned ? activeCell.name : undefined}
          >
            <span className="tip-art">
              <GameArt appid={activeCell.appid} name={activeCell.name} kind="header" eager />
            </span>
            <span className="tip-row">
              <span className="number-badge">{active! + 1}</span>
              <strong>{activeCell.name}</strong>
            </span>
            <span className="muted">
              {fmtPlaytime(activeCell.minutes)}
              {activeCell.minutes > 0 && ` · last played ${fmtMonth(activeCell.lastPlayed)}`}
            </span>
            {activeCell.tier !== "none" && <span className="muted">{TIER_LABEL[activeCell.tier]}</span>}
            {pinned && (
              <span className="tip-actions">
                <a href={playUrl(activeCell.appid)}>
                  <Play aria-hidden="true" /> Play
                </a>
                <a href={storeUrl(activeCell.appid)} target="_blank" rel="noreferrer">
                  <ExternalLink aria-hidden="true" /> Store page
                </a>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => {
                    setPinned(false);
                    setActive(null);
                  }}
                >
                  <X aria-hidden="true" />
                </button>
              </span>
            )}
          </div>
        )}
        <p className="visually-hidden" aria-live="polite">
          {announce}
        </p>
      </div>
    </div>
  );
}
