import Link from "next/link";
import { Wordmark } from "./SlotMark";

const NAV = [
  ["#shelf", "Shelf"],
  ["#taste", "Taste"],
  ["#trophies", "Trophies"],
  ["#pack", "Pack"],
  ["#index", "Index"],
] as const;

export type OwnerChip = { name: string; avatar: string | null; hours: string; profileUrl: string | null };

/** Floats over the spotlight art; turns into frosted glass once the page scrolls. */
export function Topbar({ owner, nav = true }: { owner?: OwnerChip; nav?: boolean }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link href="/" className="wordmark">
          <Wordmark />
          Steamshelf
        </Link>
        {nav && (
          <nav className="topnav" aria-label="Sections">
            {NAV.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
        )}
        {owner && (
          <a className="owner-chip" href={owner.profileUrl ?? undefined} target="_blank" rel="noreferrer">
            {owner.avatar ? (
              <img src={owner.avatar} alt="" width={64} height={64} className="owner-chip-avatar" />
            ) : (
              <span className="owner-chip-avatar owner-chip-initial" aria-hidden="true">
                {owner.name.slice(0, 1).toUpperCase()}
              </span>
            )}
            <span className="owner-chip-text">
              <span className="owner-chip-name">{owner.name}</span>
              <span className="owner-chip-hours num">{owner.hours}</span>
            </span>
          </a>
        )}
      </div>
    </header>
  );
}
