/**
 * The Steamshelf mark: a tiny album page, three slots by two, filled down the tier ramp
 * with the last two still empty. Drawn flat; used in the top bar and printed on the pack.
 */
const FILLS = ["var(--tier-obsessed)", "var(--tier-hooked)", "var(--tier-hooked)", "var(--tier-played)", null, null];

export function SlotMark({ x = 0, y = 0, size = 6 }: { x?: number; y?: number; size?: number }) {
  const w = size * 1.33;
  const gap = size / 3;
  return (
    <g>
      {FILLS.map((fill, i) => {
        const cx = x + (i % 3) * (w + gap);
        const cy = y + Math.floor(i / 3) * (size + gap);
        return fill ? (
          <rect key={i} x={cx} y={cy} width={w} height={size} rx={size / 6} fill={fill} />
        ) : (
          <rect
            key={i}
            x={cx + 0.6}
            y={cy + 0.6}
            width={w - 1.2}
            height={size - 1.2}
            rx={size / 6}
            fill="none"
            stroke="var(--print-line)"
            strokeWidth={1.2}
          />
        );
      })}
    </g>
  );
}

/** Standalone mark for the top bar. */
export function Wordmark() {
  return (
    <svg className="wordmark-mark" viewBox="0 0 30.8 15.4" aria-hidden="true">
      <SlotMark size={6.6} />
    </svg>
  );
}
