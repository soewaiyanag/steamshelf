---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/u/[id]/page.tsx"]
---

# Surface: library album (home `/`, `/u/[id]`)

Mode: experience. Build path: code-led (no image generation available).
Audience: the owner first, portfolio visitors second. Job: see the whole library at once, understand taste and habits, collect trophies, leave with a game to play.
Constraints: Steam data only via server; no invented or demo data (user instruction: "I don't want invented data I want from my api"; the /demo route was removed); dark, flat, Steam-like look by owner instruction ("theme should be dark not green. should be steam theme lookalike but with flat style"), with no Steam/Valve logos, wordmarks or icons; no brand imitation of any real sticker publisher.

## Direction contract

THESIS: A Steam library is a sticker collection: every owned game has a numbered slot, played games are stuck in, never-launched ones stay empty. Refuses the category default of a stat-tile dashboard with glowing neon charts.

OWN-WORLD (revised by the owner after the first build, replacing the teal-and-gold album page): flat dark navy client chrome as the ground everywhere (#1b2838 page, #171a21 bars, #16202d panels, stepped surface values instead of shadows); one accent, Steam-like light blue #66c0f4, for numbers, the primary action and the top tier; tiers as a single blue ramp from deep to light; stickers are game art tiles with 4px corners, no paper frame, no tilt, no shadow; the top tier and rare achievements get a flat 2px blue outline instead of foil; charts sit on darker flat panels; hover cards are light blue-gray, like a store hover card. Archivo at condensed widths for nameplates and numbers, 112% width extra-bold for page titles; Public Sans for reading text.

STORY: The visitor sees how much of the album is filled, finds the few stickers that hold most of the hours, reads which genres get played versus collected, browses the trophy page of rare foil achievements, then opens a pack and gets a game from the backlog to play.

FIRST VIEWPORT: Left column: owner sticker (avatar), name, "N of M stuck" completion in large figures, one plain sentence, tier legend with counts that doubles as a highlight filter. Right two-thirds: the checklist grid, every game as a numbered slot ordered by hours, filled by tier, hover shows the sticker. Primary action: "Open a pack" button in the left column.

FORM: Sticker album, the user's pick (my top-ranked grounded candidate, chosen over the assigned candidate 6, game manual). seed:fc7ccf87d7d520e5. Signature interaction: opening a foil pack that reveals three backlog stickers. Motion grammar: slots fade and settle into place with a short ease-out (no tilt); hover lifts a tile 3px and brightens it; the pack tears and deals three cards that land flat; no bounce, no sheen, reduced motion respected.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
