# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Next.js 16 (App Router, Cache Components) with TypeScript and Tailwind CSS 4. Chosen because the Steam Web API key must stay server-side, and server components plus `use cache` give a key-safe proxy with time-based caching in one deployable app (Vercel or any Node host).

## Users

Primary: the owner, a full-stack developer, looking at their own Steam library to understand their habits: what they actually play, what they buy and never start, and what to pick up next from the backlog.

Secondary: visitors who find the site through the owner's portfolio and may look up their own public Steam profile.

## Product Purpose

Turn a Steam account's raw library data into a readable picture of a player's taste and habits: owned versus played, where the hours went, which genres get played and which only get collected, what was played recently, and what sits untouched. Success means the owner recognises themselves in the page within seconds and leaves with a game to play.

## Positioning

The library itself is the subject: every owned game is shown at once, so the gap between what is collected and what is played is visible rather than summarised. Stats come from the owner's real account through the official Steam Web API.

## Operating Context

- Data sources: Steam Web API (`GetOwnedGames`, `GetPlayerSummaries`, `ResolveVanityURL`, `GetPlayerAchievements`, `GetSchemaForGame`, `GetGlobalAchievementPercentagesForApp`) and the Steam store `appdetails` endpoint for genres and art.
- Steam only returns data for profiles whose Profile and Game details are public.
- Playtime per platform (Windows, Mac, Linux, Steam Deck) is only tracked for recent years, so platform totals can be lower than overall playtime.
- Genre lookups are rate limited by the store (roughly 200 requests per 5 minutes) and are cached for weeks.

## Capabilities and Constraints

- Home page shows the owner's profile, configured by `STEAM_ID`.
- Visitors can look up any public profile by SteamID64, custom URL name or profile link at `/u/[id]`.
- No demo or invented data (owner instruction). Without an API key or Steam ID the site shows setup steps instead of a library.
- The API key lives only in server environment variables (`STEAM_API_KEY`), never in client code.
- Achievements ship as a trophy page: the 24 most-played games with stats are checked on the page (three calls each, cached); the export checks every played game.

## Brand Commitments

- Not affiliated with Valve. The look follows the owner's instruction to be dark and Steam-like with depth allowed (near-black navy ground, light-blue accent, the games' own art for light and color), but uses no Steam or Valve logos, wordmarks or icons, and the footer states there is no affiliation.
- Reference the user pointed to: impeccable.style (avoid generic AI-generated UI tells).

## Evidence on Hand

- Real data: the owner's Steam account via the API key and `STEAM_ID` in `.env.local` (profile steamcommunity.com/id/soewaiyanag).
- Game art: Steam CDN header images per app ID.
- No testimonials, metrics or claims beyond what the API returns. No demo or synthetic data anywhere.

## Product Principles

1. The library is the subject: show every game before summarising any.
2. Honest numbers: say what a figure is based on (for example "genres for your 60 most-played games") whenever coverage is partial.
3. End with an action: the backlog should hand the owner something to play.
4. Readable to a stranger: a visitor who does not know the owner should understand any section without explanation.

## Accessibility & Inclusion

Charts never rely on color alone (labels, legends, table view of the full library). Respect reduced motion. WCAG 2.1 AA contrast for text.
