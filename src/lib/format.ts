const int = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const one = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

export const fmtInt = (n: number) => int.format(n);

/** Playtime for people: "45 min", "3.5 h", "1,204 h". */
export function fmtPlaytime(minutes: number): string {
  if (minutes <= 0) return "Not started";
  if (minutes < 60) return `${minutes} min`;
  const h = minutes / 60;
  return `${h < 10 ? one.format(h) : int.format(h)} h`;
}

/** Hours with zero allowed, for totals and splits: "0 h", "45 min", "1,204 h". */
export function fmtHours(minutes: number): string {
  return minutes <= 0 ? "0 h" : fmtPlaytime(minutes);
}

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const dayMonthYear = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function fmtMonth(unix: number | null): string {
  if (!unix) return "Never";
  return monthYear.format(new Date(unix * 1000));
}

export function fmtDay(unix: number | null): string {
  if (!unix) return "Unknown";
  return dayMonthYear.format(new Date(unix * 1000));
}

export function fmtPct(p: number): string {
  return `${p < 10 ? one.format(p) : int.format(p)}%`;
}

export const plural = (n: number, one: string, many = `${one}s`) =>
  `${fmtInt(n)} ${n === 1 ? one : many}`;
