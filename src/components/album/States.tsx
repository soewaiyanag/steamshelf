import type { SteamErrorCode } from "@/lib/steam-api";
import { LookupForm } from "./LookupForm";

const TITLES: Record<SteamErrorCode, string> = {
  "no-key": "This site needs a Steam API key",
  "bad-key": "Steam turned the API key down",
  "not-found": "No album under that name",
  private: "This album is closed",
  "rate-limited": "Steam asked us to slow down",
  upstream: "Steam didn't answer",
};

const FIXES: Partial<Record<SteamErrorCode, string>> = {
  private:
    "In Steam, open Edit Profile, then Privacy Settings, and set My profile and Game details to Public. Changes show up here within a minute.",
  "not-found": "Check the spelling, or paste the full profile link from your browser.",
  "rate-limited": "Wait a minute and reload the page.",
  upstream: "Steam may be down for maintenance. Reload in a minute.",
  "bad-key": "Check STEAM_API_KEY in .env.local against steamcommunity.com/dev/apikey.",
};

/** An empty album page that explains what went wrong and how to fix it. */
export function AlbumMessage({ code, message, lookup }: { code: SteamErrorCode; message: string; lookup: boolean }) {
  return (
    <section className="album-page message-page">
      <div className="shell message">
        <div className="message-slots" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i} className="slot tier-none" />
          ))}
        </div>
        <div>
          <h1 className="display message-title">{TITLES[code]}</h1>
          <p className="lede">{message}</p>
          {FIXES[code] && <p className="message-fix">{FIXES[code]}</p>}
          {lookup && (
            <div className="message-lookup">
              <LookupForm />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** First run: no key or no profile configured. */
export function SetupMessage({ missingKey }: { missingKey: boolean }) {
  return (
    <section className="album-page message-page">
      <div className="shell message">
        <div className="message-slots" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i} className="slot tier-none" />
          ))}
        </div>
        <div>
          <h1 className="display message-title">Start the album</h1>
          <p className="lede">Add these to .env.local, then restart the server.</p>
          <ol className="setup-steps">
            {missingKey && (
              <li>
                <code>STEAM_API_KEY</code> with your Web API key from steamcommunity.com/dev/apikey
              </li>
            )}
            <li>
              <code>STEAM_ID</code> with your SteamID64, custom URL name or profile link
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Shown while a profile loads: the album's empty checklist. */
export function AlbumLoading() {
  return (
    <section className="album-page message-page" aria-busy="true">
      <div className="shell message">
        <div className="message-slots is-loading" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i} className="slot tier-none" style={{ ["--i" as string]: i }} />
          ))}
        </div>
        <div>
          <p className="display message-title">Opening the album…</p>
          <p className="lede">Fetching the library from Steam.</p>
        </div>
      </div>
    </section>
  );
}
