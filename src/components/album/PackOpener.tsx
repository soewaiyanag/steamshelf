"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import { fmtPlaytime, plural } from "@/lib/format";
import type { ShelfGame } from "@/lib/shelf";
import { playUrl, storeUrl } from "@/lib/steam-images";
import { drawPack } from "@/lib/stats";
import { CoverArt, useShelf } from "./Shelf";
import { ShelfMark } from "./SlotMark";

type Stage = "sealed" | "opening" | "open";

const FAN = ["-6deg", "0deg", "6deg"];

export function PackOpener({ notStartedIds, triedIds }: { notStartedIds: number[]; triedIds: number[] }) {
  const { games } = useShelf();
  const notStarted = useMemo(() => pick(games, notStartedIds), [games, notStartedIds]);
  const tried = useMemo(() => pick(games, triedIds), [games, triedIds]);
  const [includeTried, setIncludeTried] = useState(false);
  const [stage, setStage] = useState<Stage>("sealed");
  const [pack, setPack] = useState<ShelfGame[]>([]);
  const [round, setRound] = useState(0);
  const timer = useRef<number | null>(null);
  // Three covers from the pool show through the wrapper; the draw itself stays random.
  const preview = useMemo(() => (includeTried ? [...notStarted, ...tried] : notStarted).slice(0, 3), [includeTried, notStarted, tried]);
  const pool = useMemo(() => (includeTried ? [...notStarted, ...tried] : notStarted), [includeTried, notStarted, tried]);

  const open = useCallback(() => {
    if (pool.length === 0) return;
    if (timer.current) window.clearTimeout(timer.current);
    setPack(drawPack(pool, 3));
    setRound((r) => r + 1);
    setStage("opening");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(() => setStage("open"), reduce ? 0 : 900);
  }, [pool]);

  useEffect(() => {
    // Scroll to the pack first, then tear it open once the page has arrived.
    const onOpen = () => {
      const section = document.getElementById("pack");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!section || Math.abs(section.getBoundingClientRect().top) < 80) return open();
      let fired = false;
      const go = () => {
        if (fired) return;
        fired = true;
        window.removeEventListener("scrollend", go);
        open();
      };
      window.addEventListener("scrollend", go);
      window.setTimeout(go, reduce ? 0 : 1200);
      section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    window.addEventListener("shelf:open-pack", onOpen);
    return () => window.removeEventListener("shelf:open-pack", onOpen);
  }, [open]);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  if (notStarted.length + tried.length === 0) {
    return <p className="lede">Every game on the shelf has real playtime. Nothing left in the wrapper.</p>;
  }

  return (
    <div className="pack-layout">
      <div className="pack-controls">
        <div className="pack-pools" role="group" aria-label="Which games can be drawn">
          <button type="button" className="chip" aria-pressed={!includeTried} onClick={() => setIncludeTried(false)}>
            Never started <span className="num">{notStarted.length}</span>
          </button>
          {tried.length > 0 && (
            <button type="button" className="chip" aria-pressed={includeTried} onClick={() => setIncludeTried(true)}>
              Also tried, under 2 h <span className="num">{tried.length}</span>
            </button>
          )}
        </div>
        {stage !== "sealed" && (
          <button type="button" className="btn btn-primary pack-btn" onClick={open} disabled={stage === "opening" || pool.length === 0}>
            Open another pack
          </button>
        )}
        <p className="pack-note">
          {stage === "sealed" ? "Tap the pack to draw" : "Each pack draws"} three games at random from{" "}
          {plural(pool.length, "game")}. Play starts the game in the Steam app.
        </p>
      </div>

      <div className={`pack-stage is-${stage}`} aria-live="polite">
        {stage !== "open" && (
          <button
            type="button"
            className="packet-btn"
            onClick={open}
            disabled={stage === "opening" || pool.length === 0}
            aria-label="Tear open the pack"
          >
            <Packet key={round} tearing={stage === "opening"} preview={preview} />
          </button>
        )}
        {stage !== "sealed" && (
          <ol className="pack-cards" key={`cards-${round}`}>
            {pack.map((g, i) => (
              <li key={g.appid} className="pack-card" style={{ ["--fan" as string]: FAN[i], ["--d" as string]: `${i * 90}ms` }}>
                <span className="cover pack-cover">
                  <CoverArt game={g} eager />
                </span>
                <span className="pack-card-body">
                  <strong className="pack-card-name">{g.name}</strong>
                  <span className="pack-card-meta">
                    {g.minutes === 0 ? "Never started" : `Tried for ${fmtPlaytime(g.minutes)}`}
                  </span>
                  <span className="pack-card-actions">
                    <a className="btn btn-small btn-primary" href={playUrl(g.appid)}>
                      <Play aria-hidden="true" /> Play
                    </a>
                    <a className="btn btn-small" href={storeUrl(g.appid)} target="_blank" rel="noreferrer">
                      <ExternalLink aria-hidden="true" /> Store page
                    </a>
                  </span>
                </span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

function pick(games: Map<number, ShelfGame>, ids: number[]) {
  return ids.map((id) => games.get(id)).filter((g): g is ShelfGame => Boolean(g));
}

/**
 * The pack: three of the pool's own covers, fanned under dark shrink-wrap.
 * The perforated strip tears away first, then the wrap drops.
 */
function Packet({ tearing, preview }: { tearing: boolean; preview: ShelfGame[] }) {
  return (
    <span className={`packet${tearing ? " is-tearing" : ""}`} aria-hidden="true">
      <span className="packet-fan">
        {preview.map((g, i) => (
          <span key={g.appid} className="cover packet-cover" style={{ ["--i" as string]: i - (preview.length - 1) / 2 }}>
            <CoverArt game={g} eager />
          </span>
        ))}
      </span>
      <span className="packet-wrap">
        <span className="packet-strip">Tear to open</span>
        <span className="packet-label">
          <svg className="packet-mark" viewBox="0 0 21 15">
            <ShelfMark />
          </svg>
          <strong className="packet-title">Backlog pack</strong>
          <span className="packet-sub">3 games inside</span>
        </span>
      </span>
    </span>
  );
}
