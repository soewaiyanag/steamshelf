import Link from "next/link";
import type { ReactNode } from "react";
import { LookupForm } from "./LookupForm";
import { Wordmark } from "./SlotMark";

const NAV = [
  ["#checklist", "Checklist"],
  ["#most-played", "Most played"],
  ["#taste", "Taste"],
  ["#lately", "Lately"],
  ["#trophies", "Trophies"],
  ["#packs", "Packs"],
  ["#index", "Index"],
] as const;

export function Frame({ children, nav = true, lookup }: { children: ReactNode; nav?: boolean; lookup: boolean }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to the album
      </a>
      <header className="topbar">
        <div className="shell topbar-inner">
          <Link href="/" className="wordmark">
            <Wordmark />
            Steamshelf
          </Link>
          {nav && (
            <nav className="topnav" aria-label="Album pages">
              {NAV.map(([href, label]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="shell footer-inner">
          {lookup && <LookupForm />}
          <p className="footer-note">
            Steamshelf reads public Steam profiles through the Steam Web API and refreshes every hour. Not affiliated
            with Valve or Steam. Game art belongs to its publishers.
          </p>
        </div>
      </footer>
    </>
  );
}
