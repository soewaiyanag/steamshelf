# Steamshelf

Your Steam library as a shelf you browse like a console. Your most played game fills the screen with its own art, and every game you own stands below it as a box cover: lit if you played it, still in the wrapper if you never did.

![Steamshelf: the most played game in the spotlight above a shelf of box covers](docs/screenshot.jpg)

## What it shows

- **Spotlight.** The focused game's hero art, logo, rank, hours and last played, with Play (opens the Steam app) and Store page. Hover, focus or click any cover and the spotlight crossfades to that game.
- **Shelves.** Most played, Lately, and Still sealed: the games you own but never started, dimmed under shrink-wrap.
- **The whole shelf.** Every game as a cover, most played first. The playtime legend (not started, tried, played, hooked, obsessed) works as a filter, and arrow keys move across the wall.
- **Taste and habits.** Hours by genre and the sealed pile by genre, each row anchored by a game's cover; games by the year you last played them; hours by device.
- **Trophy case.** Your rarest achievements lit by rarity, how close each game is to 100%, and your latest unlocks.
- **Booster pack.** Tear open a pack of your backlog and it deals three random never-started games, each with a Play button.
- **Index.** Search and sort the whole library, then copy or download it as **JSON, Markdown or CSV**, with playtime, genres and every achievement included.
- **Lookup.** Open anyone's public profile at `/u/<steamid or custom URL>`.

Everything comes from the official Steam Web API and the Steam store. There is no sample or invented data.

<p>
  <img src="docs/pack.jpg" alt="An opened booster pack: three never-started games dealt as box covers" width="62%">
  <img src="docs/screenshot-mobile.jpg" alt="The spotlight and the Most played shelf on a phone" width="24%">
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

The key stays on the server. The browser never sees it. The shelf refreshes every hour, and genres and library art are cached for weeks to stay under the store's rate limit.

## How it's built

- **Next.js 16** (App Router, Cache Components with `use cache`), **React 19**, **TypeScript**.
- All Steam calls go through the server (`src/lib/steam-api.ts`, `src/lib/album.ts`). Cached functions return result objects instead of throwing, so a failure is never cached into the page.
- Library art (covers, hero banners, headers) comes from the store's item service in batches of 50, which returns the real file paths, including the hashed ones newer games use.
- Charts are plain HTML and CSS on the accent's blue ramp. Every chart has visible labels, a legend and tooltips, so colour is never the only cue.
- Keyboard: Tab focuses a cover and puts it in the spotlight, arrow keys move across the whole shelf, Enter brings the spotlight back into view. Reduced motion is respected.
- The design system is documented in [`DESIGN.md`](DESIGN.md) and the product brief in [`PRODUCT.md`](PRODUCT.md).

Not affiliated with Valve or Steam. Game art and achievement icons belong to their publishers.
