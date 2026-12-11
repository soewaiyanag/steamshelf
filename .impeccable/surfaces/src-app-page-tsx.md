---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/u/[id]/page.tsx"]
---

# Surface: Steamshelf library (home `/`, `/u/[id]`)

Mode: experience. Build path: code-led (no image generation available).
Audience: the owner first, portfolio visitors second. Job: see the whole library, understand taste and habits, show off trophies, leave with a game to play.
Constraints: Steam data only via the server; no invented or demo data ("I don't want invented data I want from my api"). Dark and Steam-like, depth allowed: the owner dropped the strict flat rule after finding the flat build "too plain", "like a dashboard" and "long and samey". Lead with game art ("My game art"). No Steam or Valve logos, wordmarks or icons. Every existing feature stays: whole-library view with tier filter, most played, taste by genre, recent play, trophy page, backlog pack, searchable index, JSON/Markdown/CSV export, profile lookup.

## Direction contract

THESIS: Your Steam library is a shelf you browse like a console. One game at a time fills the screen with its own art, and every game you own stands below it as a box cover: lit if played, still sealed if not. Refuses the stat-tile dashboard and the flat grid of colored squares.

OWN-WORLD: A night-time game client with real depth. Near-black navy ground (#0b1017 to #121a24). The focused game's library hero art is full-bleed at the top, and a heavily blurred copy of it tints the page beneath as ambient light. Covers are 2:3 vertical box art with 6px corners, a 1px top light edge and a soft offset shadow. Hover lifts and brightens a cover. Unplayed covers are sealed: dimmed and desaturated under a glossy shrink-wrap sheen. Steam sky blue #66c0f4 is the one accent (Play, focus, numbers). Hours stay on the deep-to-light blue tier ramp. Dark translucent panels with backdrop blur hold charts over the ambient art. Archivo wide and heavy for titles and figures, condensed for nameplates; Public Sans for reading text.

STORY: The visitor lands on their most-played game, huge. Sliding along the shelves swaps the spotlight to each game, and they see where the hours went, what they played lately and what is still sealed. Then the whole shelf at once, their taste and habits, their rarest trophies. They tear a booster pack for tonight's game, then search or export the full index.

FIRST VIEWPORT: Full-bleed spotlight of the focused game (default: most played). Its logo, or its name in display type, sits bottom-left, with hours, rank, last played and tier on one line. Play is the primary button, Store page the secondary. The top bar floats over the art with the wordmark, section links and an owner chip (avatar, name, total hours). The "Most played" shelf of vertical covers overlaps the spotlight's lower edge, so the first viewport shows the spotlight and the first shelf.

FORM: Big Picture shelf. My top-ranked grounded candidate (#1 of 7), chosen by the owner over the assigned candidate 3 (a games-magazine issue). seed:62fbe800fdc930c3. Signature interaction: hovering, focusing or selecting any cover crossfades the spotlight to that game's hero art and details. Motion grammar: the spotlight crossfades with a slight settle (scale 1.04 to 1) on an exponential ease-out; covers lift on hover; the booster pack tears and deals three covers. No per-section entrance animations, no bounce, reduced motion respected.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
