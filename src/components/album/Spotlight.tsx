"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Play } from "lucide-react";
import { fmtMonth, fmtPlaytime } from "@/lib/format";
import type { ShelfGame } from "@/lib/shelf";
import { classicArt, playUrl, storeUrl } from "@/lib/steam-images";
import { TIERS } from "@/lib/stats";
import type { Tier } from "@/lib/types";
import { Img } from "./Img";
import { CoverButton, useShelf } from "./Shelf";

const TIER_NAME = Object.fromEntries(TIERS.map((t) => [t.tier, t.label.split(",")[0]])) as Record<Tier, string>;

/** Keeps the outgoing picture under the incoming one until the incoming one has faded in. */
function useLayers(focus: number) {
  const [layers, setLayers] = useState<number[]>([focus]);
  if (layers[layers.length - 1] !== focus) {
    setLayers([...layers.filter((id) => id !== focus).slice(-1), focus]);
  }
  const settle = useCallback((id: number) => setLayers((l) => (l[l.length - 1] === id ? [id] : l)), []);
  return [layers, settle] as const;
}

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady]);
  return null;
}

function HeroLayer({ game, onSettled }: { game: ShelfGame; onSettled: (id: number) => void }) {
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
  const classic = classicArt(game.appid);
  return (
    <div
      className={`spot-layer${ready ? " is-ready" : ""}`}
      onAnimationEnd={(e) => e.target === e.currentTarget && onSettled(game.appid)}
    >
      <Img
        sources={[game.art.hero, classic.hero]}
        className="spot-img"
        width={1920}
        height={620}
        eager
        onReady={markReady}
        fallback={
          <Img
            sources={[game.art.header, classic.header]}
            className="spot-img is-soft"
            eager
            onReady={markReady}
            fallback={<Ready onReady={markReady} />}
          />
        }
      />
    </div>
  );
}

function AmbientLayer({ game, onSettled }: { game: ShelfGame; onSettled: (id: number) => void }) {
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
  const classic = classicArt(game.appid);
  return (
    <div
      className={`ambient-layer${ready ? " is-ready" : ""}`}
      onAnimationEnd={(e) => e.target === e.currentTarget && onSettled(game.appid)}
    >
      <Img
        sources={[game.art.cover, game.art.header, classic.header]}
        className="ambient-img"
        eager
        onReady={markReady}
        fallback={<Ready onReady={markReady} />}
      />
    </div>
  );
}

/** The focused game's colors, blurred into the page behind the spotlight and the rows. */
export function Ambient() {
  const { focus, games } = useShelf();
  const [layers, settle] = useLayers(focus);
  return (
    <div className="ambient" aria-hidden="true">
      {layers.map((id) => {
        const g = games.get(id);
        return g ? <AmbientLayer key={id} game={g} onSettled={settle} /> : null;
      })}
    </div>
  );
}

function metaFor(g: ShelfGame): ReactNode[] {
  if (g.minutes === 0) return ["Still sealed", "never started"];
  const parts: ReactNode[] = [
    g.rank === 1 ? "Most played" : `No. ${g.rank} by playtime`,
    <span key="h" className="num">
      {fmtPlaytime(g.minutes)} played
    </span>,
  ];
  if (g.minutes2w > 0) parts.push(`${fmtPlaytime(g.minutes2w)} in the last two weeks`);
  else if (g.lastPlayed) parts.push(`last played ${fmtMonth(g.lastPlayed)}`);
  return parts;
}

/** Full-bleed art for the focused game; the shelf rows below choose what it shows. */
export function Spotlight({ owner }: { owner: string }) {
  const { focus, games } = useShelf();
  const [layers, settle] = useLayers(focus);
  const game = games.get(focus);
  if (!game) return null;
  const meta = metaFor(game);

  return (
    <section id="spotlight" className="spotlight" aria-labelledby="spot-title">
      <h1 className="visually-hidden">{owner}&apos;s Steam shelf</h1>
      <div className="spot-art" aria-hidden="true">
        {layers.map((id) => {
          const g = games.get(id);
          return g ? <HeroLayer key={id} game={g} onSettled={settle} /> : null;
        })}
      </div>
      <div className="shell spot-body">
        <div className="spot-info" key={game.appid}>
          <h2 id="spot-title" className="spot-title">
            <Img
              sources={[game.art.logo]}
              alt={game.name}
              className="spot-logo"
              eager
              fallback={<span className="spot-name">{game.name}</span>}
            />
          </h2>
          <p className="spot-meta">
            <span className={`tier-chip tier-chip-${game.tier}`}>
              <span className={`swatch tier-${game.tier}`} aria-hidden="true" />
              {TIER_NAME[game.tier]}
            </span>
            {meta.map((m, i) => (
              <span key={i} className="spot-meta-item">
                {m}
              </span>
            ))}
          </p>
          <div className="spot-actions">
            <a className="btn btn-primary btn-large spotlight-play" href={playUrl(game.appid)}>
              <Play aria-hidden="true" /> {game.minutes === 0 ? "Start playing" : "Play"}
            </a>
            <a className="btn btn-glass btn-large" href={storeUrl(game.appid)} target="_blank" rel="noreferrer">
              <ExternalLink aria-hidden="true" /> Store page
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

type RowProps = {
  id: string;
  title: string;
  note?: ReactNode;
  appids: number[];
  action?: ReactNode;
  overlap?: boolean;
};

/** A horizontal shelf of covers. */
export function ShelfRow({ id, title, note, appids, action, overlap }: RowProps) {
  const { games } = useShelf();
  const track = useRef<HTMLOListElement>(null);
  const page = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };
  const list = appids.map((a) => games.get(a)).filter((g): g is ShelfGame => Boolean(g));
  if (list.length === 0) return null;

  return (
    <section id={id} className={`row${overlap ? " is-overlap" : ""}`} aria-labelledby={`${id}-title`}>
      <div className="shell row-head">
        <div className="row-heading">
          <h2 id={`${id}-title`} className="row-title">
            {title}
          </h2>
          {note && <p className="row-note">{note}</p>}
        </div>
        <div className="row-tools">
          {action}
          <span className="row-pager">
            <button type="button" className="icon-btn" aria-label={`Scroll ${title} back`} onClick={() => page(-1)}>
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" className="icon-btn" aria-label={`Scroll ${title} forward`} onClick={() => page(1)}>
              <ChevronRight aria-hidden="true" />
            </button>
          </span>
        </div>
      </div>
      <ol className="row-track" ref={track}>
        {list.map((g, i) => (
          <li key={g.appid} className="row-item">
            <CoverButton game={g} eager={i < 8} />
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Asks the pack section to tear a pack open. */
export function OpenPackButton({ count }: { count: number }) {
  return (
    <button
      type="button"
      className="btn btn-glass btn-small"
      onClick={() => window.dispatchEvent(new Event("shelf:open-pack"))}
    >
      Draw three from {count}
    </button>
  );
}
