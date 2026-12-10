# Steamshelf

Your Steam library as a sticker album. Every game you own gets a numbered slot, ordered by hours played. Games you played are filled in and games you never launched stay empty, so the gap between what you collect and what you play shows at a glance.

![Steamshelf: 68 of 93 games started, with every game as a numbered slot](docs/screenshot.jpg)

## What it shows

- **Checklist.** The whole library at once, shaded by how long you played: not started, tried, played, hooked, obsessed. Hover a slot for the game's art and hours. Click a slot to pin it with Play and Store links. The legend works as a filter.
- **Most played.** The games that hold most of your hours, and how few games make up 80% of your playtime.
- **Taste.** Hours by genre next to the genres of the games you own but never started.
- **Lately.** The last two weeks, games by the year you last played them, and hours by platform (Windows, Mac, Linux, Steam Deck).
- **Trophy page.** Your rarest achievements, how close each game is to 100%, and your latest unlocks.
- **Open a pack.** Tear open a pack to get three random games from your backlog, each with its album number and a Play button.
- **Index.** Search and sort the whole library, then copy or download it as **JSON, Markdown or CSV**, with playtime, genres and every achievement included.
- **Lookup.** Open anyone's public profile at `/u/<steamid or custom URL>`.

Everything comes from the official Steam Web API and the Steam store. There is no sample or invented data.

<p>
  <img src="docs/pack.jpg" alt="An opened pack: three never-started games with their album numbers" width="62%">
  <img src="docs/screenshot-mobile.jpg" alt="The checklist on a phone" width="24%">
</p>

## Run it locally

1. Get a Steam Web API key at <https://steamcommunity.com/dev/apikey>. Any domain works, for example `localhost`.
2. Make your Steam profile and game details public: Steam → Profile → Edit Profile → Privacy Settings.
3. Create `.env.local` in the project root:

   ```bash
   STEAM_API_KEY=your-key-here
   STEAM_ID=https://steamcommunity.com/id/your-name/
   ```

   `STEAM_ID` takes a SteamID64, a custom URL name or a full profile link. Set `ALLOW_LOOKUP=false` to turn off lookups of other people's profiles.

4. Install and start:

   ```bash
   npm install
   npm run dev
   ```

   Then open <http://localhost:3000>.

### Other scripts

| Command | What it does |
| --- | --- |
| `npm test` | Unit tests for parsing, tiers, stats, the pack draw and export escaping |
| `npm run check` | Calls the real API with your key and prints what each feature receives |
| `npm run export -- --format md --out exports/library.md` | Writes your full library to a file (`json`, `md` or `csv`) |
| `npm run build` | Production build |

The export is also available over HTTP: `/api/export/me?format=json|md|csv`, and `&download=1` to download it as a file.

## Deploy

On Vercel:

1. Import this repository as a new project. It detects Next.js automatically.
2. Add `STEAM_API_KEY` and `STEAM_ID` as environment variables.
3. Deploy.

The key stays on the server. The browser never sees it. The album refreshes every hour, and genres and store art are cached for a week to stay under the store's rate limit.

## How it's built

- **Next.js 16** (App Router, Cache Components with `use cache`), **React 19**, **TypeScript**.
- All Steam calls go through the server (`src/lib/steam-api.ts`, `src/lib/album.ts`). Cached functions return result objects instead of throwing, so a failure is never cached into the page.
- Newer games keep their art at hashed paths, so `/api/art/[appid]/[kind]` looks up the real URL in the store and redirects to it.
- Charts are plain HTML and CSS, checked with a colorblind-safety validator. Every chart has visible labels, a legend and tooltips.
- Keyboard: arrow keys move through the checklist, Enter pins a slot, Escape closes it. Reduced motion is respected.
- The design system is documented in [`DESIGN.md`](DESIGN.md) and the product brief in [`PRODUCT.md`](PRODUCT.md).

Not affiliated with Valve or Steam. Game art and achievement icons belong to their publishers.
