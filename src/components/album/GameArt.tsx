"use client";

import { useCallback, useState } from "react";
import { capsuleArt, headerArt } from "@/lib/steam-images";

type Props = {
  appid: number;
  name: string;
  kind?: "header" | "capsule";
  className?: string;
  eager?: boolean;
};

/**
 * Game art with two fallbacks: the store's real URL (newer apps use hashed paths),
 * then the game's name printed on the slot. An image that already failed before
 * hydration never fires onError, so the ref checks it once on mount.
 */
export function GameArt({ appid, name, kind = "header", className = "sticker-art", eager }: Props) {
  const sources = [kind === "header" ? headerArt(appid) : capsuleArt(appid), `/api/art/${appid}/${kind}`];
  const [attempt, setAttempt] = useState(0);
  const next = useCallback(() => setAttempt((a) => a + 1), []);
  const checkLoaded = useCallback(
    (img: HTMLImageElement | null) => {
      if (img && img.complete && img.naturalWidth === 0) next();
    },
    [next],
  );

  if (attempt >= sources.length) {
    return (
      <span className={`art-fallback ${kind === "capsule" ? "is-small" : ""}`} aria-hidden="true">
        {name}
      </span>
    );
  }
  return (
    <img
      key={attempt}
      ref={checkLoaded}
      src={sources[attempt]}
      alt=""
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      width={kind === "header" ? 460 : 231}
      height={kind === "header" ? 215 : 87}
      onError={next}
    />
  );
}
