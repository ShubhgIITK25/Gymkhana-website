# Design changes: interior pages

This document lists what changed in the interface, component by component, and why.
It covers the work committed as `8b1bbfc` ("New Look With Mobile Devices view support")
plus the design brief in `docs/interior-design-brief.md`.

The direction: the home page is an editorial spread, so interior pages now use the same
language. Oversized condensed headings (Anybody, 78% width, weight 610), hairline rules,
paper/peach/night bands, asymmetric two-column heads, photographs treated as prints with
captions, and underlined text links. Uniform rounded card grids, all-caps eyebrows above
every heading, rotated photos and decorative stat rows were removed.

## New style layers

Four stylesheets were added and imported in `app/layout.tsx` after `campus2.css`, so they
override shared rules without editing them. Each file belongs to one page family.

| File | Purpose |
| --- | --- |
| `app/bodies2.css` | Councils, clubs directory, cells, club and cell detail pages |
| `app/campus3.css` | Events, fests, initiatives, guide, gallery |
| `app/info2.css` | Governance, administration, senate, contacts, support, hall of fame, login |
| `app/chrome.css` | Navigation bar, mobile menu, footer, page background |

## Components changed

### `components/bodies-shell.tsx`
What was there: the same peach hero on every bodies page, a rotated photograph, a row of
six stat boxes, no breadcrumbs (the `crumbs` prop was passed but never rendered).

What it is now:
- `BodiesShell` opens with an editorial masthead: oversized title on the left, a side
  column with the description, a hairline count index and the actions.
- Council pages switch the masthead to that council's own tone colour (S&T teal,
  A&C ochre, M&C brick, G&S green) with white type and inverted buttons.
- Breadcrumbs render as a quiet trail (`Home / Councils / Science & Technology`) with the
  current page marked, styled for paper and for tone mastheads.
- The photograph moved out of the hero into a full-width plate with a caption, and is
  optional (the clubs index has none, so the directory starts sooner).
- Tabs stay below the opening for pages that pass `tabs`.
- New `CouncilIndex` export: a two-column council index with tone dots and group counts,
  used in the clubs masthead.

### `components/clubs-directory.tsx`
What was there: a three-column grid of identical cards (coloured top border, rounded
corners, shadow on hover), 60 cards, about 6,100px of page.

What it is now:
- Directory rows grouped by council, sorted alphabetically inside each group. Each row is
  name, one or two lines of description, type label right-aligned, separated by hairlines.
- Hover tint uses `color-mix` on the council tone, with the name underlined.
- Group headers are a tone square, the council name as a link and a group count, instead
  of a filled coloured bar.
- One row skeleton at all widths: name/description/type on desktop, name and type on one
  line with description below at tablet, stacked on phones. Placement is explicit grid
  areas, so the type column never collapses.
- Search, council select and type filters kept, but restyled by `campus3.css` as underlined
  text filters with counts, not pills.
- Empty state and "Clear filters" kept.
- Page height is now about 5,460px on desktop and 7,900px on a 390px phone.

### `components/bodies-pages.tsx`
- `ClubsIndex`: council index plus "60 groups, lists checked <date>" in the masthead,
  provenance line above the directory, no redundant section heading and no decorative
  photo.
- `CouncilPage`: tone masthead, "The groups" section with the checked date and the source
  note, then the locked directory.
- `ClubPage` and `CellPage`: facts as a hairline definition list, copy beside it, related
  groups as the same rows instead of cards.
- `CellsIndex` and `CouncilsIndex`: rows and the existing expanding council panels; the
  second "Also at the Gymkhana" block uses rows.

### `lib/bodies.ts`
Added `clubBlurb()`: descriptions that only restate the type or council ("A team of the
Science & Technology Council.", "The aeromodelling club.") are suppressed in lists and
detail openings. 32 of 60 club descriptions are boilerplate, so rows now show text only
when it says something.

### `components/campus-shell.tsx`
Replaced the single hero recipe with `CampusOpening`, a component with a `variant`:
- `events`: plain paper masthead with a hairline rule.
- `fests`: night band with the three festival names as a three-column index.
- `initiatives`: full peach banner, no photograph.
- `gallery`: title beside one framed print with credit and caption.
- `guide`: tinted cover.

`CampusSectionTitle` no longer renders an eyebrow label (the prop is still accepted, so existing callers keep compiling), so headings stand on their own.

### Campus life pages
- `app/events/page.tsx`: spotlight treated as a night panel, notice moved into the section
  description, verified date in the opening.
- `app/fests/page.tsx`: night opening, 1:1 feature panels with giant festival names, tips
  as numbered hairline columns.
- `app/initiatives/page.tsx`: peach opening, two-column programme cards without borders or
  shadows, steps as numbered rules, night CTA band.
- `app/gallery/page.tsx`: print opening with the lead photograph, slider block, gallery as
  a three-column print grid with captions below each photo.
- `app/guide/page.tsx`: tinted cover, checklist as hairline disclosure rows with tone
  numbers, support band at the end.

### `components/campus-list.tsx`, `components/campus-gallery.tsx`
- `campus-list.tsx`: removed an always-null `source` slot from all four entry variants, so card and row bodies end on their action link.
- `campus-gallery.tsx`: captions moved out of the image overlay into a `figcaption` under
  the print, so photographs read as prints rather than badges with text on top.

### `components/info-pages.tsx`
Rebuilt the content blocks:
- `InfoHead` (title left, description right, baseline aligned), `InfoIndex` (numbered
  hairline rows), `InfoRoster` (names in rows, role right), `Note` (rule-marked aside, not
  a rounded card), `Source` (small provenance line), `InfoFacts` (two-column definition
  list), `info-president` (portrait and copy side by side without card chrome), forms and
  phone lists as hairline rows.
- Placeholder copy made factual: the president's message is now labelled as home-page
  placeholder copy rather than a supplied statement.

### Chrome
- `components/home-interactions.tsx`: grouped desktop dropdowns in a `.nav-links` wrapper,
  a mobile menu button with animated bars and a full-width panel with grouped links,
  current-section highlighting (`data-current`), Escape/click-outside closing. Added
  `alwaysVisible` support so interior pages can keep the bar on screen.
- `components/site-footer.tsx`: footer is a closing section (identity, tagline, address,
  link columns as `h3`, bottom bar with note and "Back to top") instead of a link dump.
- `components/home-opening.tsx`: button label changed from "Explore campus life" to
  "Events and festivals".
- `app/page.tsx`: "Start here" gained a lead paragraph, council links say "Open <council>",
  placeholder message and footer demo strings replaced with honest copy.
- `app/campus2.css` (shared, appended at the end): mobile navigation rules, slider arrows
  beside the active photo, sticky tab offset under the nav, phone arrow sizing.
- `app/home2.css`: one rule for the new "Start here" lead paragraph.
- `app/chrome.css`: nav bar and dropdowns, mobile panel, footer, and paper/dark page
  background so overscroll never flashes the old teal.

## Behaviour fixes that affect the design
- The navigation bar is now always visible on interior pages (`alwaysVisible`) with the
  page clearing its 71px / 60px height. Before, the base `nav` rule hid it at the top of
  every page while sticky tabs already assumed a 71px bar.
- Breadcrumbs use a `div[role="navigation"]` because the global `nav` selector would
  otherwise hide and transform them.
- `html` and `body` now follow the paper (#f8f0e5) and dark (#17110c) tokens.

## Accessibility and responsiveness
- Focus styles are restyled but kept for every interactive element, including tone
  mastheads (white outline) and toast/tab controls.
- Heading order preserved (one `h1` per page, footer columns now `h3` under the footer).
- Breadcrumbs expose `aria-current="page"`.
- Verified zero horizontal overflow at 390, 768 and 1440 CSS pixels across 36 routes
  (33 static routes plus sample club and cell pages).
- Dark theme checked on paper pages and tone mastheads: ink #f3e6d6 on #17110c, muted
  #cdb9a4, peach accent.


## Club carousel, restored and combined with the list

The rolling flip-card carousel was not part of `ck` when the redesign started: it landed on
`main` in `85ba052`, `561fbfc` and `b8d0bd0` after this branch was cut. `main` is now merged
into `ck`, so the carousel is back and the two approaches are combined:

- `/clubs` stays list-only: all 60 groups, grouped by council, searchable.
- A council page opens with the carousel showing the first six matching groups, then the
  full list under an "All N groups" label. Search and type filters drive both, and the
  carousel resets to the first card when the filtered set changes.
- Carousel keeps its scroll, swipe, arrow and keyboard controls, the flip to description
  and the "Explore club" link. Cards use the council tone on toned councils (`data-toned`),
  monograms from `lib/council-directories.ts`, and logos from `lib/identity.ts` when one
  exists.
- Only the centre card is exposed to screen readers, the stage clips its 3D overflow, and
  reduced-motion turns the transitions off.

## Merging with main

`git merge main` was resolved by keeping the new design and taking main's newer data work:

- Taken from main: `components/club-carousel.tsx`, `lib/council-directories.ts`,
  `lib/identity.ts`, `lib/image-loader.ts`, `components/group-logo.tsx`,
  `components/person-card.tsx`, club and cell logo assets, `public/content/bodies/identity.json`,
  fonts moved to `app/fonts/`, the GitHub Pages workflow and `next.config.ts`.
- Kept from this branch: the four design layers, the masthead and breadcrumbs, the
  directory rows, the info-page blocks and the home copy fixes.
- `components/bodies-pages.tsx` now also shows logo, website and GitHub facts on club and
  cell pages, while related groups remain hairline rows.
- `components/info-pages.tsx` keeps the roster rows instead of main's person cards, since
  the rows fit the editorial system and the photos still show in them.

## What was not changed
- The redesign introduced no new facts, dates, people, quotes or photographs.
- Content JSON was not edited by the redesign. Missing information is still stated plainly,
  with links to the official source. Logo files and `public/content/bodies/identity.json`
  arrived with the merge from `main`, not from this work.
- Home page structure was left intact apart from copy and one lead paragraph.