/**
 * The Steamshelf mark: three box covers standing on a shelf, the last one still sealed.
 * Used in the top bar and printed on the booster pack.
 */
export function ShelfMark({ x = 0, y = 0, size = 16 }: { x?: number; y?: number; size?: number }) {
  const u = size / 16;
  return (
    <g transform={`translate(${x} ${y}) scale(${u})`}>
      <rect x="0" y="1" width="6" height="11" rx="1.2" fill="var(--tier-obsessed)" />
      <rect x="7.5" y="3" width="6" height="9" rx="1.2" fill="var(--tier-hooked)" />
      <rect x="15.4" y="1.6" width="5.2" height="9.8" rx="1.2" fill="none" stroke="var(--ink-3)" strokeWidth="1.2" />
      <rect x="0" y="13.4" width="21" height="1.6" rx="0.8" fill="var(--ink-2)" />
    </g>
  );
}

/** Standalone mark for the top bar. */
export function Wordmark() {
  return (
    <svg className="wordmark-mark" viewBox="0 0 21 15" aria-hidden="true">
      <ShelfMark />
    </svg>
  );
}
