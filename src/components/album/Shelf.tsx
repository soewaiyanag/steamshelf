"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { fmtPlaytime } from "@/lib/format";
import type { ShelfGame } from "@/lib/shelf";
import { classicArt } from "@/lib/steam-images";
import { Img } from "./Img";

type ShelfState = {
  games: Map<number, ShelfGame>;
  focus: number;
  /** Hover: waits a beat so sweeping across covers doesn't flicker the spotlight. */
  preview: (appid: number) => void;
  cancel: () => void;
  /** Focus or click: immediate. `reveal` scrolls the spotlight back into view. */
  select: (appid: number, reveal?: boolean) => void;
};

const ShelfContext = createContext<ShelfState | null>(null);

export function useShelf() {
  const ctx = useContext(ShelfContext);
  if (!ctx) throw new Error("useShelf needs a ShelfProvider");
  return ctx;
}

const HOVER_DELAY = 120;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ShelfProvider({ games, initial, children }: { games: ShelfGame[]; initial: number; children: ReactNode }) {
  const map = useMemo(() => new Map(games.map((g) => [g.appid, g])), [games]);
  const [focus, setFocus] = useState(initial);
  const timer = useRef<number | null>(null);
  const warmed = useRef(new Set<number>());

  const warm = useCallback(
    (appid: number) => {
      // Start the hero download during the hover delay so the crossfade has a picture to land on.
      if (warmed.current.has(appid)) return;
      warmed.current.add(appid);
      const g = map.get(appid);
      const src = g?.art.hero ?? classicArt(appid).hero;
      if (src) new Image().src = src;
    },
    [map],
  );

  const cancel = useCallback(() => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = null;
  }, []);

  const preview = useCallback(
    (appid: number) => {
      cancel();
      warm(appid);
      timer.current = window.setTimeout(() => setFocus(appid), HOVER_DELAY);
    },
    [cancel, warm],
  );

  const select = useCallback(
    (appid: number, reveal = false) => {
      cancel();
      setFocus(appid);
      if (!reveal) return;
      const spot = document.getElementById("spotlight");
      if (spot && spot.getBoundingClientRect().bottom < window.innerHeight * 0.35) {
        spot.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
      }
    },
    [cancel],
  );

  const value = useMemo(() => ({ games: map, focus, preview, cancel, select }), [map, focus, preview, cancel, select]);
  return <ShelfContext.Provider value={value}>{children}</ShelfContext.Provider>;
}

/** 2:3 box art. Without library art, the header sits on a blurred copy of itself with the name below. */
export function CoverArt({ game, eager }: { game: ShelfGame; eager?: boolean }) {
  const classic = classicArt(game.appid);
  return (
    <Img
      sources={[game.art.cover, classic.cover]}
      className="cover-img"
      width={300}
      height={450}
      eager={eager}
      fallback={
        <span className="cover-fallback">
          <Img sources={[game.art.header, classic.header]} className="cover-fallback-bg" eager={eager} fallback={null} />
          <Img sources={[game.art.header, classic.header]} className="cover-fallback-art" eager={eager} fallback={null} />
          <span className="cover-fallback-name">{game.name}</span>
        </span>
      }
    />
  );
}

export function hoursLabel(g: ShelfGame) {
  return g.minutes === 0 ? "Sealed" : fmtPlaytime(g.minutes);
}

type CoverButtonProps = {
  game: ShelfGame;
  eager?: boolean;
  /** Name and hours drawn over the art (the wall) instead of under it (the rows). */
  overlay?: boolean;
  tabIndex?: number;
};

/** A cover on the shelf. Hover previews it in the spotlight; focus or click puts it there. */
export function CoverButton({ game, eager, overlay, tabIndex }: CoverButtonProps) {
  const { focus, preview, cancel, select } = useShelf();
  const hours = hoursLabel(game);
  const sealed = game.tier === "none";
  return (
    <>
      <button
        type="button"
        className="cover-btn"
        aria-current={focus === game.appid ? "true" : undefined}
        aria-label={`${game.name}, ${sealed ? "never started" : `${hours} played`}`}
        tabIndex={tabIndex}
        data-appid={game.appid}
        onPointerEnter={(e) => e.pointerType === "mouse" && preview(game.appid)}
        onPointerLeave={cancel}
        onFocus={() => select(game.appid)}
        onClick={() => select(game.appid, true)}
      >
        <span className={`cover${sealed ? " is-sealed" : ""}`}>
          <CoverArt game={game} eager={eager} />
          {overlay && (
            <span className="cover-overlay" aria-hidden="true">
              <span className="cover-name">{game.name}</span>
              <span className="cover-hours num">{hours}</span>
            </span>
          )}
        </span>
      </button>
      {!overlay && (
        <span className="cover-cap" aria-hidden="true">
          <span className="cover-name">{game.name}</span>
          <span className="cover-hours num">{hours}</span>
        </span>
      )}
    </>
  );
}
