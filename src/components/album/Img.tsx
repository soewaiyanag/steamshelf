"use client";

import { useCallback, useState, type ReactNode } from "react";

type Props = {
  sources: (string | null | undefined)[];
  fallback: ReactNode;
  alt?: string;
  className?: string;
  eager?: boolean;
  width?: number;
  height?: number;
  onReady?: () => void;
};

/**
 * An image that walks a list of sources and ends on `fallback`. An image that failed
 * before hydration never fires onError, so the ref checks it once on mount.
 */
export function Img({ sources, fallback, alt = "", className, eager, width, height, onReady }: Props) {
  const list = sources.filter((s, i): s is string => Boolean(s) && sources.indexOf(s) === i);
  const [attempt, setAttempt] = useState(0);
  const next = useCallback(() => setAttempt((a) => a + 1), []);
  const check = useCallback(
    (img: HTMLImageElement | null) => {
      if (!img || !img.complete) return;
      if (img.naturalWidth === 0) next();
      else onReady?.();
    },
    [next, onReady],
  );

  if (attempt >= list.length) return <>{fallback}</>;
  return (
    <img
      key={attempt}
      ref={check}
      src={list[attempt]}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      width={width}
      height={height}
      onError={next}
      onLoad={onReady}
    />
  );
}
