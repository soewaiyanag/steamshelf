import type { ReactNode } from "react";
import { LookupForm } from "./LookupForm";

/** Skip link, main and footer. Each view brings its own top bar, since only the album knows its owner. */
export function Frame({ children, lookup }: { children: ReactNode; lookup: boolean }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to the shelf
      </a>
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
