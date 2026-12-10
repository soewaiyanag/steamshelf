---
name: Steamshelf
description: A Steam library shown as a flat, dark sticker album, with every owned game in a numbered slot.
colors:
  page: "#1b2838"
  page-deep: "#171a21"
  page-print: "#223247"
  page-print-hover: "#2c425c"
  panel: "#16202d"
  print-line: "#557591"
  print-hair: "#26364a"
  ink: "#f1f5f9"
  ink-2: "#c7d5e0"
  ink-3: "#8f98a0"
  accent: "#66c0f4"
  accent-hover: "#8fd1f7"
  accent-ink: "#0e1a26"
  tier-played: "#2e6a99"
  tier-hooked: "#4a9fd8"
  tier-obsessed: "#9fd6fa"
  paper: "#dfe6ec"
  paper-ink: "#16202d"
  paper-ink-2: "#4a5b6c"
  paper-line: "#c2ced8"
  cat-1: "#338ced"
  cat-2: "#e76624"
  cat-3: "#00a888"
  cat-4: "#d28e05"
  cat-ink: "#0e141b"
  danger: "#ff9b8f"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(3.25rem, 5vw + 1rem, 4.75rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(1.9rem, 2.6vw + 1rem, 3rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 750
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 100"
  nameplate:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.02rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 75"
  numeral:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 80"
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.9em"
    fontWeight: 400
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'kern'"
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 600
    lineHeight: 1.2
  caption:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.35
rounded:
  hair: "2px"
  sm: "3px"
  sticker: "4px"
  md: "6px"
  lg: "8px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  gutter: "clamp(1rem, 3vw, 2.5rem)"
  section: "clamp(3.5rem, 8vw, 6rem)"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.lg}"
    padding: "0.5rem 1rem"
    height: "2.5rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "{colors.page-print}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "0.5rem 1rem"
    height: "2.5rem"
  button-secondary-hover:
    backgroundColor: "{colors.page-print-hover}"
  button-small:
    padding: "0.35rem 0.75rem"
    height: "2.1rem"
  field:
    backgroundColor: "{colors.page-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "0.5rem 0.8rem"
    height: "2.5rem"
  chip:
    backgroundColor: "{colors.page-print}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sticker}"
    padding: "0.3rem 0.75rem"
    height: "2.1rem"
  chip-hover:
    backgroundColor: "{colors.page-print-hover}"
    textColor: "{colors.ink}"
  chip-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
  nav-link:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
  nav-link-hover:
    textColor: "{colors.accent}"
  topbar:
    backgroundColor: "{colors.page-deep}"
    height: "3.5rem"
  sticker:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.sticker}"
  info-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sticker}"
    padding: "clamp(1.1rem, 2vw, 1.5rem)"
  hover-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.sticker}"
    padding: "0.6rem 0.75rem"
  number-badge:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.numeral}"
    rounded: "{rounded.sm}"
    height: "1.75rem"
  slot-played:
    backgroundColor: "{colors.tier-played}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sticker}"
  slot-hooked:
    backgroundColor: "{colors.tier-hooked}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.sticker}"
  slot-obsessed:
    backgroundColor: "{colors.tier-obsessed}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.sticker}"
  meter:
    backgroundColor: "{colors.page-print}"
    rounded: "{rounded.sticker}"
    height: "8px"
  meter-fill:
    backgroundColor: "{colors.accent}"
    rounded: "{rounded.sticker}"
---

# Design System: Steamshelf

## Overview

**Creative North Star: "The Album in the Client"**

Steamshelf is a sticker album printed inside the chrome of a dark game client. The ground is flat navy, the bars are near-black, and every owned game is a sticker: game art cut to a 4px corner, laid on a darker well, numbered by hours played. Nothing is lit, glossy or tilted. Depth is a step in navy value, and attention is one light blue.

Density follows the collection. The checklist shows every game at once, so slots shrink as the library grows, while the sections that follow (most played, taste, lately, trophies, packs, index) open up into generous bands, each a page of the album with its own wide title. The type does the album's printing: a wide, extra-bold Archivo for page titles and figures, the same family condensed for nameplates and slot numbers, and Public Sans for everything read as a sentence.

The look follows the owner's instruction: dark, flat and Steam-like, not green. It borrows the client's navy and its light-blue accent and nothing else. There are no Steam or Valve logos, wordmarks or icons, and no foil, sheen, glow or shadow standing in for the collectible feel. Hover cards are the one light surface, like a store hover card over the dark ground.

**Key Characteristics:**
- Flat navy ground in three stepped values; no shadows, gradients or blur.
- One accent, light blue, reserved for figures, the primary action, selection and the top tier.
- Playtime encoded as a single blue ramp: empty outline, hatched, then deep to light fills.
- Game art tiles at the store's own ratios with 4px corners, never framed or tilted.
- Archivo at two widths (wide titles, condensed nameplates) with Public Sans for reading.
- Light blue-gray hover cards over the dark ground.
- One authored motion moment: the pack tears and deals three cards that land flat.

## Colors

A cool, low-chroma navy system with a single light-blue voice, a one-hue data ramp, and a four-color categorical set that stays inside chart panels.

### Primary
- **Client Sky Blue** (#66c0f4): the only accent. Large figures (games started, featured hours), number badges, the primary button, selected chips, rare-achievement percentages, meter fills, the focus ring, text selection and the caret. Also the 2px outline on the top-ranked sticker and rare achievements.
- **Pale Sky** (#8fd1f7): hover state of anything filled with the accent (primary button, chart columns on hover).
- **Deep Ink Navy** (#0e1a26): text on the accent and on the two light tiers (number badges, selected chips, primary buttons, slot numbers on hooked and obsessed slots).

### Secondary
- **Harbor Blue** (#2e6a99): tier "Played, 2 to 20 h" fill; also the stroke and hatch of the "Tried" tier.
- **Open Sky** (#4a9fd8): tier "Hooked, 20 to 100 h".
- **Ice Blue** (#9fd6fa): tier "Obsessed, 100 h or more". The light end means the most hours.

### Tertiary
- **Categorical Azure** (#338ced), **Categorical Ember** (#e76624), **Categorical Teal** (#00a888), **Categorical Amber** (#d28e05): the platform split (Windows, Mac, Linux, Steam Deck), in that order, on the panel well only. Segment labels use **Segment Ink** (#0e141b).
- **Soft Coral** (#ff9b8f): error text (failed lookup, failed export). Never a fill.

### Neutral
- **Client Navy** (#1b2838): the page ground for every album band.
- **Night Bar** (#171a21): the top bar, footer, the packs band, field interiors and the html canvas behind the page.
- **Raised Slate** (#223247): resting fill for secondary buttons and chips, legend and row hover, art placeholders, meter tracks, inline code.
- **Lit Slate** (#2c425c): hover fill for secondary buttons and chips (custom property `--page-print-hover`).
- **Chart Well** (#16202d): the sunken panel under charts and behind sticker art.
- **Slot Line Steel** (#557591): the empty-slot outline, field borders, pack slot frames, the scrollbar thumb and the baseline gridline.
- **Hairline Navy** (#26364a): section rules, table row rules, gridlines and the top bar's bottom border.
- **Frost White** (#f1f5f9): primary text and figures' "of N" tail.
- **Mist Blue-Gray** (#c7d5e0): ledes, meta lines, nav links, secondary values.
- **Pewter** (#8f98a0): footnotes, axis ticks, column numbers, placeholders.
- **Hover-Card Paper** (#dfe6ec), **Card Ink** (#16202d), **Slate Ink** (#4a5b6c), **Card Rule** (#c2ced8): the light hover card's surface, text, muted text, and its divider and action hover.

### Named Rules
**The One Blue Rule.** Light blue is the only accent in the interface. It marks a number that matters, the action to take, what is selected, or the top of the collection; if an element is none of these, it is not blue.

**The Ramp Rule.** Playtime is always the tier ramp: an empty Slot Line Steel outline for not started, a hatched Harbor Blue stroke for tried, then Harbor Blue, Open Sky and Ice Blue fills. Lighter always means more hours. Legend swatches, checklist slots and index tags share the same five fills.

**The Legend Required Rule.** The categorical platform colors appear only inside a chart panel, always with a visible legend and value labels. They never color chrome, buttons or text.

## Typography

**Display Font:** Archivo variable, width axis (with sans-serif fallback)
**Body Font:** Public Sans (with system-ui, sans-serif)
**Label/Mono Font:** ui-monospace, used only for inline code in setup steps

**Character:** One grotesque stretched two ways: wide and extra-bold for album page titles and figures, condensed for the printed nameplates under stickers and the numbers in slots. Public Sans keeps reading text plain and quiet next to it.

### Hierarchy
- **Display** (800, clamp(3.25rem, 5vw + 1rem, 4.75rem), 0.95, width 112%): the cover's completion figure in accent; the featured game's hours uses the same face at clamp(2.5rem, 3vw + 1rem, 3.5rem).
- **Headline** (800, clamp(1.9rem, 2.6vw + 1rem, 3rem), 1.02, width 112%, balanced wrap): album page titles, the owner's name and message-page titles.
- **Title** (750, 1.1 to 1.15rem, width 100%): sub-heads inside a page and chart panel titles.
- **Nameplate** (700, 1.02rem, 1.15, width 75%): game names under stickers; 1.15rem in dealt pack cards, up to 1.75rem for the featured game.
- **Numeral** (800, 0.85rem, width 80%, tabular): number badges; slot numbers use 0.72rem at 700 (0.6rem on small screens).
- **Body** (400, 1rem, 1.55): reading text; ledes at 1.05rem in Mist Blue-Gray, held to a 68ch measure.
- **Label** (600, 0.9rem): nav links, legend items, bar labels; buttons at 0.95rem, chips at 0.85rem.
- **Caption** (400 to 600, 0.85 to 0.875rem): chart captions, footnotes, meta lines and hover-card text.

### Named Rules
**The Two Widths Rule.** Archivo wide (112%) is for titles and figures; Archivo condensed (75 to 85%) is for nameplates, badges and slot numbers; anything read as a sentence is Public Sans.

**The Tabular Figures Rule.** Every number in a slot, badge, chart, legend count or table uses tabular figures, so columns of hours line up.

## Layout

Content sits in a single shell, min(76rem, 100% minus two gutters), with the gutter at clamp(1rem, 3vw, 2.5rem). The page is a stack of full-width album bands, each separated by a 2px Hairline Navy rule and padded clamp(3.5rem, 8vw, 6rem) above and clamp(2.5rem, 5vw, 4rem) below; the packs band drops to Night Bar. Each band opens with a page head: a headline and a lede, with 0.75rem between them and clamp(1.5rem, 3vw, 2.25rem) before the content.

The cover is a two-column grid: a left column of minmax(17rem, 22rem) holding owner, completion figure, tier legend and the primary action, and the checklist filling the rest. The checklist is an auto-fill grid of 4:3 slots whose minimum cell shrinks with library size (60, 36, 26 or 18px), with slot numbers shown only when cells are at least 26px. Sticker grids auto-fill at minmax(min(11.5rem, 40vw), 1fr) with 2rem by 1.5rem gaps; paired chart panels sit two-up; the trophy page splits 1.5fr to 1fr so its two lists end together.

Spacing runs in quarter-rem steps (0.25, 0.5, 1, 1.5, 2rem) inside components and clamp() values between them, with more space above a sub-head (2.75rem) than below it (1rem).

Responsive behavior, from the build: at 960px the most-played split stacks and the featured sticker stops being sticky; at 900px the trophy columns stack; at 860px the cover stacks as intro, checklist, action, legend and chart pairs go single-column; at 720px the top bar stops sticking and its nav wraps to a full-width row; at 640px pack cards stack and the index hides its date and status columns, moving them into a sub-line under each name; at 520px the checklist floors at 32px slots, the completion figure runs inline, and the legend wraps into a row.

## Elevation & Depth

The system is flat. No element casts a shadow, and there are no gradients, glass or blur. Depth is conveyed only by stepping navy value: Night Bar behind and above, Client Navy as the page, Raised Slate for things that can be pressed, and Chart Well for sunken panels. Outlines are drawn as 1.5px full-perimeter inset strokes (empty slots, the selected legend item, pack card frames), which are borders, not shadows. The one light surface, the hover card, floats by value contrast alone.

Hover is a response, not a resting state: sticker tiles lift 3px and brighten to 112%, the sealed pack lifts 4px and brightens to 110%, and buttons press down 1px when active.

### Named Rules
**The Stepped Navy Rule.** To separate a surface, move it one step lighter or darker in the navy set. Never add a shadow, glow or gradient to do it.

**The Outline, Not Foil Rule.** The top-ranked sticker and rare achievements (under 10% of players) get a flat 2px accent outline at a 2px offset. Collectible status is never shown with sheen, foil gradients or glow.

## Shapes

Corners are small and consistent. Art tiles, panels, chips, tooltips, slots and meters use a 4px sticker corner; buttons and fields, the things a hand presses or types into, use 8px; legend items, chart rows and pack frames use 6px; badges and small art use 3px; swatch chips and index thumbnails use 2px. Bars in charts are square at the baseline and rounded (4px) only at their growing end.

Game art always keeps its store proportions: 460:215 for header art on stickers and hover cards, 231:87 for capsules in rows and the index. When art is missing, a Raised Slate fallback prints the game's name in condensed Archivo at the same ratio. Two drawn silhouettes recur: the 3-by-2 slot mark (four slots filled down the tier ramp, two left as empty outlines), used in the top bar and printed on the pack, and the pack itself, a flat wrapper with crimped top and bottom edges and a dashed tear line.

### Named Rules
**The Four Pixel Rule.** Anything that is a sticker or sits on the page as a printed object takes a 4px corner. Only interactive controls step up to 8px.

## Components

### Buttons
Plain, solid and quiet until they are the action.
- **Shape:** gently rounded (8px), 2.5rem tall, 0.5rem by 1rem padding, 600 weight at 0.95rem; icons at 1.05em with a 0.5rem gap.
- **Primary:** Client Sky Blue fill with Deep Ink Navy text. One per context: "Open a pack", "Open another pack", "Play".
- **Secondary:** Raised Slate fill with Frost White text ("Store page", "Show all", export actions).
- **Hover / Focus:** primary lightens to Pale Sky, secondary to Lit Slate, both over 150ms ease-out; pressed buttons drop 1px; focus is the global 2px accent ring at a 3px offset. Disabled buttons fade to 60% with a progress cursor.
- **Small:** 2.1rem tall, 0.35rem by 0.75rem, 0.875rem text, used in dealt pack cards.

### Chips
- **Style:** 4px corners, Raised Slate fill, Mist Blue-Gray 600 text at 0.85rem, optional tier swatch and a count.
- **State:** hover brightens to Lit Slate and Frost White; pressed (`aria-pressed`) fills with the accent and Deep Ink Navy, including the count. Used as single-select filters (index tiers, pack pools).

### Cards / Containers
- **Corner Style:** 4px.
- **Background:** Chart Well on the page; the panel is the only container, and panels are never nested.
- **Shadow Strategy:** none; see Elevation & Depth.
- **Border:** none.
- **Internal Padding:** clamp(1.1rem, 2vw, 1.5rem), with a Title-role heading and a caption-sized note under it.

### Inputs / Fields
- **Style:** Night Bar interior, 1.5px Slot Line Steel border, 8px corners, 2.5rem tall, 500 weight at 0.95rem; placeholders in Pewter. The search field carries a 1rem drawn search icon inset at 0.75rem.
- **Focus:** the global accent ring, pulled in to a 1px offset.
- **Error:** a Soft Coral message line under the field at 0.85rem.

### Navigation
- **Top bar:** sticky, Night Bar, 3.5rem tall, with a 1px Hairline Navy bottom border. The wordmark pairs the slot mark with "Steamshelf" in wide Archivo at 850.
- **Links:** Mist Blue-Gray, 600 at 0.9rem, no underline, turning accent on hover. Links jump to album bands, which carry a 3.5rem scroll margin.
- **Mobile:** at 720px the bar scrolls away with the page and the links wrap onto a full-width second row; nothing is hidden behind a menu.

### Hover Card
The store-style tooltip: Hover-Card Paper with Card Ink text, 4px corners, 0.6rem by 0.75rem padding, 11 to 16rem wide, appearing with a 120ms 3px rise. Muted lines use Slate Ink. In the checklist it shows the header art, a number badge with the name, hours and last played; when pinned (click or Enter) it gains a Card Rule divider and Play and Store page actions with drawn icons.

### Checklist Slots (signature)
Every owned game is one 4:3 slot, ordered by hours, filled by tier per the Ramp Rule, with its rank printed in the bottom-left corner in condensed Archivo. Hatched "tried" slots put their number on a small Client Navy label so it stays legible over the hatch. The grid is one focus stop: arrow keys move an active slot (scaled 110% with a 2px Frost White outline), Enter pins its hover card, Escape clears. A tier legend beside it doubles as a highlight filter, dimming other slots to 16%. Played slots settle in on load: each fades down 4px from 112% scale over 520ms, staggered 9ms per slot.

### Sticker and Nameplate
A game tile is header art on a Chart Well base with 4px corners and no frame. Under it, the plate: an accent number badge (the game's rank in the album), the condensed nameplate, and hours in Mist Blue-Gray tabular figures. Hovering a linked tile lifts it 3px and underlines the nameplate in accent.

### Backlog Pack
The page's one authored moment. A flat printed packet (wrapper #2a475e, dashed accent tear line, a Night Bar label carrying the slot mark, "STEAMSHELF" in wide Archivo, and an accent "TEAR TO OPEN" strip) is itself the button. On open, the top strip tears up and away (460ms), the body drops (620ms, ease-in), and three numbered cards deal in with a slight fan, overshoot 14px and land flat (640ms, staggered 90ms). Each dealt card is a sticker in a 1.5px Slot Line Steel frame with its album number, a "Never started" or "Tried for" line, and Play (primary) and Store page (secondary) small buttons.

### Charts
Charts live on Chart Well panels. Ranked bars and per-year columns use the accent as their single series, with values printed beside or above the marks, Pewter ticks and Hairline Navy gridlines; hovering a row raises it to Raised Slate and opens a hover card. The platform split is a 28px segmented bar in the categorical set with 2px gaps, percentage labels on segments of 12% or more, and a legend with values beneath. Achievement progress uses an 8px meter (accent on Raised Slate) and a flat accent-outlined "Complete" stamp.

## Do's and Don'ts

### Do:
- **Do** ground every band in Client Navy (#1b2838), put bars, footer and the packs band on Night Bar (#171a21), and sink charts into Chart Well (#16202d).
- **Do** reserve Client Sky Blue (#66c0f4) for figures, the primary action, selection, rare items and focus, with Deep Ink Navy (#0e1a26) text on it.
- **Do** encode playtime only with the tier ramp, lighter meaning more hours, and keep its legend visible with counts.
- **Do** keep game art at its store ratio (460:215 or 231:87) with 4px corners, and print the condensed name as the fallback when art is missing.
- **Do** use the light hover card (#dfe6ec with #16202d text) for tooltips over the dark ground.
- **Do** pair the categorical platform colors with a visible legend and value labels, and label segments in #0e141b.
- **Do** use drawn line icons (one stroke set, about 1em) inside buttons and hover-card actions.
- **Do** theme the browser surfaces: accent selection with Deep Ink Navy text, an accent caret, a Slot Line Steel scrollbar on Night Bar, and a 2px accent focus ring at a 3px offset.
- **Do** collapse all motion to 1ms and smooth scrolling to instant under reduced motion.

### Don't:
- **Don't** add shadows, gradients, glass, glow or foil sheen; separation comes from a step in navy value.
- **Don't** introduce a second interface accent or a green theme; the owner replaced green with this navy and blue.
- **Don't** use Steam or Valve logos, wordmarks or icons anywhere.
- **Don't** tilt or rotate stickers at rest; rotation exists only mid-flight in the pack's deal and every card lands flat.
- **Don't** set Pewter (#8f98a0) text on Raised Slate (#223247) or lighter; it falls below 4.5:1 there.
- **Don't** put a kicker or eyebrow label above a heading; the headline stands alone.
- **Don't** use a system face for display type; Archivo is self-hosted and carries every title and figure.
