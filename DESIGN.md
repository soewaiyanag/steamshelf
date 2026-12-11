---
name: Steamshelf
description: A Steam library you browse like a console at night, one game's art filling the screen and every owned game standing below it as a box cover.
colors:
  page: "#0f151d"
  page-deep: "#0a0e14"
  raise: "#1a2533"
  raise-hover: "#243347"
  panel: "rgb(20 29 41 / 0.72)"
  panel-solid: "#141d29"
  line: "rgb(255 255 255 / 0.08)"
  line-strong: "rgb(255 255 255 / 0.14)"
  print-line: "#557591"
  ink: "#f1f5f9"
  ink-2: "#c7d5e0"
  ink-3: "#8f98a0"
  accent: "#66c0f4"
  accent-hover: "#8fd1f7"
  accent-ink: "#0e1a26"
  accent-glow: "rgb(102 192 244 / 0.5)"
  tier-played: "#2e6a99"
  tier-hooked: "#4a9fd8"
  tier-obsessed: "#9fd6fa"
  dev-1: "#4a9fd8"
  dev-2: "#9fd6fa"
  dev-3: "#2e6a99"
  dev-4: "#c9e9fd"
  paper: "#dfe6ec"
  paper-ink: "#16202d"
  paper-ink-2: "#4a5b6c"
  danger: "#ff9b8f"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(2.4rem, 4.2vw + 1rem, 4.75rem)"
    fontWeight: 850
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(2rem, 2.8vw + 1rem, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(1.2rem, 0.6vw + 1rem, 1.5rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 105"
  title-panel:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 750
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 100"
  figure:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 105"
  nameplate:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.2
    fontVariation: "'wdth' 80"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    lineHeight: 1.2
  button:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 650
    lineHeight: 1.2
  stamp:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "0.04em"
    fontVariation: "'wdth' 85"
rounded:
  xs: "3px"
  sm: "4px"
  cover: "6px"
  md: "8px"
  lg: "10px"
  panel: "14px"
  badge: "16px"
  pill: "999px"
spacing:
  gutter: "clamp(1rem, 3vw, 2.5rem)"
  cover-gap: "clamp(0.75rem, 1.4vw, 1.15rem)"
  bento-gap: "clamp(1rem, 2vw, 1.5rem)"
  panel-pad: "clamp(1.2rem, 2.2vw, 1.75rem)"
  row-gap: "clamp(1.75rem, 3.5vw, 2.75rem)"
  section: "clamp(4rem, 9vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0.5rem 1rem"
    height: "2.5rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-primary-large:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.lg}"
    padding: "0.75rem 1.5rem"
    height: "3rem"
  button-raised:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0.5rem 1rem"
    height: "2.5rem"
  button-raised-hover:
    backgroundColor: "{colors.raise-hover}"
  button-glass:
    backgroundColor: "rgb(255 255 255 / 0.1)"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0.5rem 1rem"
  button-glass-hover:
    backgroundColor: "rgb(255 255 255 / 0.17)"
  icon-button:
    backgroundColor: "rgb(255 255 255 / 0.08)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "2.25rem"
  chip:
    backgroundColor: "rgb(255 255 255 / 0.07)"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.85rem"
    height: "2.25rem"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
  field:
    backgroundColor: "{colors.page-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.5rem 0.8rem"
    height: "2.5rem"
  nav-link:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 0.75rem"
  nav-link-hover:
    backgroundColor: "rgb(255 255 255 / 0.08)"
    textColor: "{colors.ink}"
  owner-chip:
    backgroundColor: "rgb(255 255 255 / 0.08)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.9rem 0.3rem 0.3rem"
  cover:
    backgroundColor: "{colors.raise}"
    rounded: "{rounded.cover}"
    width: "clamp(7.25rem, 10.5vw, 10rem)"
  cover-lead:
    backgroundColor: "{colors.raise}"
    rounded: "{rounded.cover}"
    width: "clamp(8.25rem, 12.5vw, 12rem)"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  panel-solid:
    backgroundColor: "{colors.panel-solid}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  tier-chip:
    backgroundColor: "rgb(10 14 20 / 0.55)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.7rem 0.25rem 0.55rem"
  stamp:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.stamp}"
    rounded: "{rounded.pill}"
    padding: "0.15rem 0.5rem"
  badge:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.badge}"
  tooltip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.md}"
    padding: "0.6rem 0.75rem"
---

# Design System: Steamshelf

## Overview

**Creative North Star: "The Night Shelf"**

Steamshelf is a game client after dark. The ground is a near-black navy that almost disappears, and the light in the room comes from the games themselves: the focused game's hero art fills the top of the page full-bleed, a heavily blurred copy of it bleeds down behind the shelves as ambient colour, and the taste and trophy sections each borrow a backlight from one of their own games. Against that ground every owned game stands as a 2:3 box cover with a lit top edge and a soft shadow beneath it. Played covers glow at full colour; covers never started stay sealed, dimmed and desaturated under a glossy shrink-wrap sheen. The gap between collected and played is something you see on the shelf before any chart says it.

The system has real depth. Covers lift on hover, panels are frosted glass floating over the ambient art, the top bar frosts as the page scrolls under it, and the primary button carries a faint sky-blue glow. Depth is always soft: offset, blurred, black-based shadows and inset hairline highlights, never hard edges or drawn boxes. Steam sky blue is the single accent and is spent on Play, focus, the current cover, figures and progress. Hours are told on one blue ramp that gets lighter as the hours grow. Everything else that has colour is game art.

Type does the console work. Archivo, a variable face, is set wide and heavy for the spotlight name, section titles and the wordmark, and condensed for the nameplates under covers, so one family carries both the billboard and the shelf label. Public Sans handles everything that is read. The system refuses the stat-tile dashboard and the flat grid of coloured squares: a figure appears inside a panel or a sentence, beside the art it describes.

**Key Characteristics:**
- Near-black navy ground; colour and light come from game art (spotlight, ambient blur, section backlights).
- 2:3 box covers as the core unit, with a 1px lit top edge, soft drop shadow and hover lift.
- Unplayed games are sealed: desaturated and dimmed under a shrink-wrap sheen.
- One accent, Steam sky blue; hours on a single deep-to-light blue ramp.
- Frosted translucent panels over ambient art; soft offset shadows throughout.
- Archivo's width axis sets the role: wide for billboards, condensed for nameplates.
- Motion is a crossfade-and-settle spotlight, lifting covers and a tearing booster pack, on one exponential ease-out, all collapsed under reduced motion.

## Colors

A night palette of layered navies lit by one sky blue, with the games' own art supplying every other hue.

### Primary
- **Steam Sky** (#66c0f4): the one accent. The Play button, the focus outline, the ring and glow on the current cover, chart bars and columns, achievement meters, the "Complete" stamp, rarity percentages and headline figures inside panels. Text selection uses it too.
- **Sky Lift** (#8fd1f7): hover state for sky-filled controls and hovered chart columns.
- **Sky Ink** (#0e1a26): text and icons on sky fills.
- **Sky Glow** (`accent-glow`): the soft halo under the primary button, around the current cover and behind rare trophies. Light only, never a fill.

### Secondary
- **Hours ramp**: playtime tiers on one blue hue, lighter means more hours. **Deep Harbour** (#2e6a99) for Played, 2 to 20 h; **Clear Sky** (#4a9fd8) for Hooked, 20 to 100 h; **Pale Sky** (#9fd6fa) for Obsessed, 100 h or more. Tried, under 2 h is Deep Harbour as an outline over a fine diagonal hatch; Not started is an empty outline in **Shelf Steel** (#557591). Used for wall strips under covers, legend swatches, index tags and the spotlight's tier chip.
- **Device ramp** (`dev-1` to `dev-4`): the playtime-by-device split reuses the same blue ramp in a new order plus a palest step, **Frost** (#c9e9fd). Identity is carried by the labels inside segments, the legend below and 2px gaps, not by hue.

### Neutral
- **Night Ground** (#0f151d): the page body.
- **Deep Night** (#0a0e14): the html ground, the footer, text fields and the frosted top bar's tint.
- **Raised Navy** (#1a2533): resting fill for secondary buttons, cover placeholders and empty art; **Raised Hover** (#243347) on hover.
- **Glass Panel** (`panel`, the panel navy at 72% opacity): translucent panels over the ambient art. **Solid Panel** (#141d29) where reading density matters (the library index).
- **Hairline** and **Hairline Strong** (white at 8% and 14%): table rules, panel dividers, the footer's top edge, field borders.
- **Shelf Steel** (#557591): the zero line on column charts, the not-started outline, the scrollbar thumb.
- **Frost White** (#f1f5f9): primary text and selected chips. **Mist** (#c7d5e0): secondary text, ledes, captions, meta lines. **Fog** (#8f98a0): tertiary text, hours under covers, footnotes, ticks.
- **Paper** (#dfe6ec) with **Paper Ink** (#16202d) and **Paper Ink 2** (#4a5b6c): the light hover card for chart tooltips, the only light surface in the system.
- **Soft Coral** (#ff9b8f): error text on export and profile lookup only.

### Named Rules
**The One Sky Rule.** Steam sky blue is the only accent. When a chart needs several series it uses the accent's own blue ramp and carries identity with labels, a legend and gaps; it never introduces a second hue.

**The Hours Are Light Rule.** Playtime is told by lightness on one blue ramp: the more hours, the lighter the mark. Not-started and tried are drawn as outline and hatch so they read without colour, and every tier mark sits beside its label.

**The Art Brings the Colour Rule.** Any colour beyond navy and sky comes from a game's own art: the spotlight hero, the blurred ambient layer, a section backlight, a cover. Do not paint decorative colour into the chrome.

## Typography

**Display Font:** Archivo, variable with a width axis (with sans-serif fallback)
**Body Font:** Public Sans (with system-ui, sans-serif)
**Label/Mono Font:** the platform monospace stack appears only for inline `code` on the setup screen.

**Character:** Archivo stretched wide and set heavy reads like a game title on a console home screen; pulled condensed it becomes the small label under a box on the shelf. Public Sans is plain, open and quiet so the art and the titles carry the voice.

### Hierarchy
- **Display** (850, clamp 2.4rem to 4.75rem, 0.98, width 112): the spotlight game's name when it has no logo art, set with a soft dark text shadow over the hero image. The game's own logo image replaces it whenever one exists.
- **Headline** (800, clamp 2rem to 3.25rem, 1.02, width 112): section titles (the whole shelf, taste and habits, trophy case, backlog pack, index) and full-page message titles. The wordmark uses the same wide cut at 850, 1.1rem.
- **Title** (800, clamp 1.2rem to 1.5rem, 1.1, width 105): shelf row titles above each horizontal track.
- **Title Panel** (750, 1.1 to 1.15rem, width 100): panel headings and sub-heads such as "Rarest unlocks" and "Sets".
- **Figure** (800, 1.6rem, width 105, tabular): the one highlighted number at the foot of a panel, in sky blue.
- **Nameplate** (700, 0.95rem, 1.2, width 80): game names under shelf covers and in wall overlays; the pack's drawn games use 750 at 1.15rem, width 85.
- **Body** (400, 1rem, 1.55): reading text. Ledes are Mist at 1.05rem, held to a 68ch measure.
- **Label** (600, 0.82 to 0.92rem): chips, nav links, hours under covers, chart values and meta lines.
- **Button** (650, 0.95rem, 1.2): every button.
- **Stamp** (800, 0.72rem, width 85, uppercase, 0.04em tracking): the "Complete" stamp on finished achievement sets, and the perforated "Tear to open" strip on the booster pack (0.75rem, 0.14em tracking). Uppercase is reserved for these printed-on-the-object marks.

### Named Rules
**The Width Axis Rule.** Archivo's width carries the role: wide (112) for billboards (spotlight name, section titles, wordmark, pack title), normal to slightly wide (100 to 105) for row and panel titles and figures, condensed (80 to 85) for nameplates and stamps. Body copy is never Archivo.

**The Tabular Hours Rule.** Every count, hour total, percentage and year is set with tabular figures so numbers line up across rows, tables and chart axes.

## Layout

The page has two scales. The spotlight and the shelf rows run full-bleed: the spotlight is at least clamp(34rem, 84svh, 54rem) tall with its content anchored bottom-left, and each shelf track scrolls horizontally edge to edge with scroll snap, its padding aligned to the content column so the first cover lines up with the text above it. The first shelf row ("Most played") overlaps the spotlight's lower edge by 10.5rem (8.5rem on phones) with larger lead covers, so the first viewport holds both the spotlight and a shelf. Everything below sits in a centred shell of at most 76rem with a fluid gutter.

Rhythm is loose and vertical. Shelf rows stack with the row gap; sections open with the section padding; panels sit in a 12-column bento at 7/5 and 5/7 splits with the bento gap and collapse to one column under 900px. The whole-shelf wall is an auto-fill grid of covers at a 6rem minimum (4.75rem on phones), and on phones it shows 36 covers before a "Show all" button. The trophy case is a full-bleed horizontal track like the shelves; achievement sets and latest unlocks sit side by side at 1.5fr/1fr, stacking under 900px.

The top bar is fixed, 4rem tall, with the wordmark, section links and the owner chip pushed right. Under 760px the section links wrap onto their own horizontally scrolling line; under 400px the owner chip shows only the avatar. Hover-only row pagers disappear on touch devices, where the tracks are swiped.

## Elevation & Depth

Steamshelf is layered and lit. Depth comes from three things working together: soft black shadows under objects, translucent frosted panels over the ambient art, and the art itself as a light source behind everything. Every shadow has a vertical offset, a blur and usually a negative spread, so it pools under an object rather than outlining it. Surfaces that sit on the art carry an inset 1px white highlight on their top edge, the way a glossy box catches a ceiling light. There are no drawn borders for containment; hairlines appear only as table rules and dividers inside panels.

### Shadow Vocabulary
- **Cover rest** (`box-shadow: 0 10px 22px -10px rgb(0 0 0 / 0.85), 0 2px 5px rgb(0 0 0 / 0.35)`): every cover on a shelf at rest. The wall uses a tighter version for its smaller covers.
- **Cover lift** (`box-shadow: 0 24px 38px -16px rgb(0 0 0 / 0.9), 0 4px 10px rgb(0 0 0 / 0.35)`): hovered and focused covers, the current cover, covers dealt from the pack.
- **Panel float** (`box-shadow: 0 20px 44px -26px rgb(0 0 0 / 0.9)`): panels and trophy badges, combined with an inset top highlight and a 1px inset hairline.
- **Lit edge** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.2), inset 0 0 0 1px rgb(255 255 255 / 0.06)`): the light catching the top of every cover.
- **Sky glow** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.35), 0 8px 20px -10px` sky glow): the primary button; it widens to 12px 28px on hover.
- **Current ring** (cover lift plus a 2px page-coloured gap, a 4px sky ring and a 26px sky glow): the cover now shown in the spotlight.
- **Tooltip** (`box-shadow: 0 12px 28px -10px rgb(0 0 0 / 0.75)`): the light paper hover card.

Frosted glass is the second layer: panels blur what is behind them at 22px with a slight saturation boost; the top bar at 18px once scrolled; glass buttons, the owner chip and the spotlight's tier chip at 10 to 14px. The library index panel turns the blur off and goes solid, because a long table reads better on a still ground.

### Named Rules
**The Soft Offset Rule.** Every shadow is offset, blurred and black. No hard-edged offset shadows, no coloured shadows except the sky glow on the accent, no outline boxes used for separation.

**The Lift on Intent Rule.** Objects rise only when the visitor reaches for them: covers move up 6px into the lift shadow on hover or focus (the wall's covers rise 4px and grow 4%), the booster pack straightens and rises 8px. Nothing floats or bobs on its own.

**The Frost Over Art Rule.** Translucent, blurred panels are used where a surface sits over ambient or backlit art. Where there is no art behind it, or the content is a long table, use a solid surface.

## Shapes

The core shape is the 2:3 vertical box cover with gently rounded 6px corners, a size every shelf, the wall, the pack and the empty states share. Interactive chrome is softer: buttons and fields at 8px (10px for large buttons), panels at 14px, trophy badge tiles at 16px, and chips, nav links, the owner chip, the tier chip, icon buttons and stamps fully pill-shaped. Small inline art and swatches use 3 to 4px. Chart bars are square at their base and rounded 4px at their growing end. Landscape header and capsule art appear only where the vertical cover would not fit: achievement set rows, the index table and the fallback inside a cover whose library art is missing, where the header sits on a blurred copy of itself above the game's name.

The booster pack is the one silhouette outside the box: a 4:5 packet tilted 3 degrees, three of the pool's own covers fanned behind dark shrink-wrap, a dashed sky perforation across the top.

## Components

### Buttons
Tactile, rounded and lit from above.
- **Shape:** gently rounded (8px); large buttons 10px. Minimum height 2.5rem (small 2.1rem, large 3rem).
- **Primary:** Steam Sky fill with Sky Ink text, an inset white top highlight and a soft sky glow beneath. Used for Play, Start playing and Open another pack. One per context.
- **Raised (default):** Raised Navy fill with Frost White text and a faint inset top highlight; Raised Hover on hover. Used for Store page in the pack and utility actions such as export.
- **Glass:** white at 10% over the art with a 14px backdrop blur; 17% on hover. Used for the spotlight's Store page and "Draw three" on the shelf rows, where the button sits on imagery.
- **Hover / Focus / Active:** fills shift over 180ms on the shared ease-out; pressing nudges the button down 1px. Focus is the global 2px sky outline offset 3px.
- **Icon buttons:** 2.25rem circles in white at 8% (16% on hover), used for shelf pagers.

### Chips
- **Style:** pill-shaped, white at 7% with Mist text, 600 weight; a count rides inside in tabular figures.
- **State:** the selected chip inverts to a Frost White fill with Night Ground text. Chips are filters and pool selectors (the wall's tier legend, the pack's pool, the index filters), always with a visible label and, for tiers, a swatch.

### Cards / Containers
- **Corner Style:** 14px panels; 16px trophy badge tiles.
- **Background:** Glass Panel over art; Solid Panel for the index.
- **Shadow Strategy:** Panel float plus inset top highlight (see Elevation & Depth).
- **Border:** none; an inset 1px white hairline at 4% defines the edge.
- **Internal Padding:** fluid, 1.2rem to 1.75rem. A panel can end in a figure row: a hairline divider, one sky figure and a Mist label.

### Inputs / Fields
- **Style:** Deep Night fill, 1px Hairline Strong border, 8px radius, 2.5rem tall; placeholders in Fog. The index search places a Fog magnifier inside the left padding.
- **Focus:** the global sky outline, pulled in to a 1px offset.
- **Error:** Soft Coral message text below the field; the field itself does not change colour.

### Navigation
- **Top bar:** fixed over the spotlight with a dark-to-clear gradient so the art shows through; as the page scrolls past 220px a frosted layer fades in (Deep Night at 80%, 18px blur, hairline and soft shadow beneath).
- **Wordmark:** the shelf mark (three covers on a shelf, the last one sealed, drawn in the tier blues) beside "Steamshelf" in wide Archivo.
- **Section links:** Mist pills that brighten to Frost White on a white 8% fill when hovered. Under 760px they scroll horizontally on their own line with a resting 7% fill.
- **Owner chip:** a frosted pill with the avatar, name and total hours, linking to the public profile.

### Box Cover (signature)
The unit of the whole system: a 2:3 cover with 6px corners, the lit top edge and the cover rest shadow, captioned below by a condensed nameplate and the hours in Fog. Hover lifts it and brightens it 8%; focus adds a white ring; the cover in the spotlight carries the sky ring and glow. On the wall the caption moves into a dark gradient overlay that rises in on hover, and a 4px tier strip sits under each cover. Hovering any cover for 120ms, focusing it or clicking it sends that game to the spotlight.

**Sealed:** a cover never started is greyscale 75% at 60% brightness under a shrink-wrap of diagonal glints, a corner highlight and a pale top band. Hovering slides the glints across over 700ms and partly unseals the art.

### Spotlight (signature)
Full-bleed hero art of the focused game, masked to fade into the page at its foot, with dark gradients from the bottom and left to seat the text. The game's logo (or its name in Display type) sits bottom-left over a meta line: the tier chip, then rank, hours and last played separated by middots. Play (primary, large) and Store page (glass, large) follow. Changing games crossfades the new art in over 900ms while it settles from 104% scale; the blurred ambient copy below fades to 42% opacity over 1100ms.

### Booster Pack (signature)
The backlog as a sealed packet of three of the pool's own covers under dark shrink-wrap, a "Backlog pack" label and a perforated sky strip. Tapping it tears the strip away, drops the wrap and deals three covers that unseal as they land, each with Play and Store page.

### Trophy Badge
Achievement icons on frosted square tiles. Rarity lights them up: a Deep Harbour ring under 10% of players, a sky ring and glow under 5%, a pale ring, strong glow and sky-tinted tile under 2%. Each badge has a plate below with the achievement name, the game in Mist and the share of players in sky.

### Charts
Single-series bars and columns in sky on panels, with Fog ticks, a Shelf Steel zero line and hairline gridlines; ranked bars carry the anchoring game's cover beside the label. Hovered or focused marks raise the light Paper tooltip. Every chart row is focusable and labelled for screen readers.

## Do's and Don'ts

### Do:
- **Do** let game art supply colour and light: the spotlight hero, a 90px-blurred ambient copy at 42% opacity, and section backlights masked to a soft ellipse.
- **Do** show games as 2:3 box covers with 6px corners, the lit top edge and a soft drop shadow, captioned by a condensed Archivo nameplate.
- **Do** seal unplayed games (greyscale, dimmed, shrink-wrap sheen) rather than hiding or greying them out of the shelf.
- **Do** spend Steam Sky (#66c0f4) only on Play, focus, the current cover, progress and headline figures.
- **Do** tell hours on the one blue ramp, lighter for more hours, always beside a tier label.
- **Do** set translucent panels (72% navy, 22px blur) over art, and go solid for long tables.
- **Do** use the shared exponential ease-out `cubic-bezier(0.16, 1, 0.3, 1)` for state changes and arrivals, and under reduced motion collapse every animation and transition to 1ms and drop the cover and pack lifts.
- **Do** set all counts, hours and percentages in tabular figures.

### Don't:
- **Don't** use Steam or Valve logos, wordmarks or icons anywhere; the shelf mark is the only brand mark.
- **Don't** introduce a second accent hue or a categorical chart palette; separate series with the blue ramp, labels, legends and gaps.
- **Don't** build stat-tile dashboards or flat grids of coloured squares; a figure belongs in a panel or sentence beside its art.
- **Don't** use hard-edged offset shadows, coloured shadows other than the sky glow, or drawn border boxes to separate content.
- **Don't** add per-section entrance animations; motion belongs to the spotlight crossfade, cover lifts and the booster pack.
- **Don't** use a light surface for anything but chart tooltips.
- **Don't** set body text in Archivo or headlines in Public Sans.
- **Don't** rely on colour alone for tiers or chart series.
