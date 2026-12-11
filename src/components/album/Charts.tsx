"use client";

import { useState } from "react";
import { Img } from "./Img";

/* ---------- Horizontal bars: ranked categories, one series ---------- */

export type BarRow = {
  key: string;
  label: string;
  value: number;
  valueLabel: string;
  details: string[];
  /** Cover of the game that anchors this row, drawn beside the label. */
  cover?: (string | null)[];
};

export function BarChart({ rows, label }: { rows: BarRow[]; label: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <div className="bars" role="list" aria-label={label} onPointerLeave={() => setHover(null)}>
      {rows.map((r, i) => (
        <div
          key={r.key}
          role="listitem"
          tabIndex={0}
          className="bar-row"
          aria-label={`${r.label}: ${r.valueLabel}. ${r.details.join(". ")}`}
          onPointerEnter={() => setHover(i)}
          onFocus={() => setHover(i)}
          onBlur={() => setHover(null)}
        >
          <span className="bar-label">
            {r.cover && (
              <Img sources={r.cover} className="bar-cover" width={60} height={90} fallback={<span className="bar-cover" />} />
            )}
            <span className="bar-label-text">{r.label}</span>
          </span>
          <span className="bar-track">
            <span className="bar-fill" style={{ width: `${(r.value / max) * 100}%` }} />
            <span className="bar-value num">{r.valueLabel}</span>
          </span>
          {hover === i && (
            <span className="tip bar-tip" aria-hidden="true">
              <strong>{r.label}</strong>
              {r.details.map((d) => (
                <span key={d} className="muted" style={{ display: "block" }}>
                  {d}
                </span>
              ))}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------- Columns: a count per year ---------- */

export type Column = { key: string; label: string; value: number; detail: string };

export function ColumnChart({ columns, label }: { columns: Column[]; label: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...columns.map((c) => c.value), 1);
  const ticks = niceTicks(max);
  const top = ticks[ticks.length - 1];
  const labelAll = columns.length <= 8;
  return (
    <div className="cols" role="list" aria-label={label} onPointerLeave={() => setHover(null)}>
      <div className="cols-plot">
        {ticks.map((t) => (
          <span key={t} className="cols-grid" style={{ bottom: `${(t / top) * 100}%` }}>
            <span className="cols-tick num">{t}</span>
          </span>
        ))}
        <div className="cols-bars">
          {columns.map((c, i) => (
            <div
              key={c.key}
              role="listitem"
              tabIndex={0}
              className="col"
              aria-label={`${c.label}: ${c.detail}`}
              onPointerEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
            >
              <span className="col-bar" style={{ height: `${(c.value / top) * 100}%` }}>
                {(labelAll || c.value === max) && c.value > 0 && <span className="col-value num">{c.value}</span>}
              </span>
              {hover === i && (
                <span className="tip col-tip" aria-hidden="true">
                  <strong>{c.label}</strong>
                  <span className="muted">{c.detail}</span>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="cols-axis" aria-hidden="true">
        {columns.map((c) => (
          <span key={c.key} className="num">
            {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function niceTicks(max: number): number[] {
  const step = max <= 5 ? 1 : max <= 12 ? 2 : max <= 30 ? 5 : max <= 60 ? 10 : max <= 150 ? 25 : 50;
  const top = Math.ceil(max / step) * step;
  const out: number[] = [];
  for (let t = 0; t <= top; t += step) out.push(t);
  return out;
}

/* ---------- Tall segmented bar: one whole split into parts ---------- */

export type Segment = { key: string; label: string; value: number; color: string; ink: string; display: string };

export function SegmentedBar({ segments, label }: { segments: Segment[]; label: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const parts = segments.filter((s) => s.value > 0);
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  return (
    <div className="segbar-wrap">
      <div className="segbar" role="list" aria-label={label} onPointerLeave={() => setHover(null)}>
        {parts.map((p, i) => {
          const share = p.value / total;
          return (
            <div
              key={p.key}
              role="listitem"
              tabIndex={0}
              className="seg"
              style={{ flexGrow: p.value, background: p.color, color: p.ink }}
              aria-label={`${p.label}: ${p.display}, ${Math.round(share * 100)}%`}
              onPointerEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
            >
              {share >= 0.12 && (
                <span className="seg-label">
                  {p.label} <span className="num">{Math.round(share * 100)}%</span>
                </span>
              )}
              {hover === i && (
                <span className="tip seg-tip" aria-hidden="true">
                  <strong>{p.label}</strong>
                  <span className="muted">
                    {p.display} · {Math.round(share * 100)}%
                  </span>
                </span>
              )}
            </div>
          );
        })}
      </div>
      <ul className="seg-legend">
        {parts.map((p) => (
          <li key={p.key}>
            <span className="swatch" style={{ background: p.color }} aria-hidden="true" />
            {p.label} <span className="num">{p.display}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
