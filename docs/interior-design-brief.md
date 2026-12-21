# Interior design brief

Working repo: `/home/ck/Desktop/Gymkhana-website` (Next.js 16, React 19, Bun).
The dev server is already running at `http://localhost:3000`. Do not restart it.
Do not run `git commit`, `git checkout`, or `git pull`. The root agent owns git.

## Goal

The home page is a confident editorial spread. Too many interior pages still read like a
generic template: peach hero, six identical stats, rotated photo, card grid, “Keep
exploring” filler. Make the interior pages feel designed by the same hand as the home
page, without inventing facts or adding fake imagery.

## Voice

- Specific, calm and useful. Write like a good student handbook, not a startup.
- Prefer short declarative sentences. No marketing adjectives stacked up.
- Never invent dates, people, achievements, quotes or affiliations. If information is
  missing, say so plainly and link to the official source.
- Remove filler strings such as “Sample text”, “Demo theme”, “Not available yet” where a
  more direct sentence is possible. Do not replace them with invented content.

## Visual system (already loaded)

- Paper `#f8f0e5`, ink `#1d1611`, soft `#5a4c40`, peach `#e99b69`, brick `#672f00`,
  night `#1b130d`, night ink `#f3e3d1`, tint `#efd6bf`.
- Dark theme flips to paper `#17110c`, ink `#f3e6d6`, soft `#cdb9a4`, tint `#231a12`.
- Council tones: S&T `#226073`, A&C `#815d25`, M&C `#a04428`, G&S `#346753`.
- Display face “Anybody” with `font-stretch: 78%`, weight `610`, tight leading.
  Text face “Familjen Grotesk”.
- Home-page signatures worth carrying inward: oversized condensed headings, hairline
  rules, generous white space, asymmetric two-column heads, alternating paper/peach/
  night bands, underlined text links, photographs treated as prints with a caption.

## Anti-patterns to remove

- Rotated photographs and decorative box shadows on every image.
- The same hero recipe on every page: eyebrow, huge title, paragraph, stat row, image.
- Uniform card grids where every card has the same rounded corners, border and shadow.
- An all-caps eyebrow above every single heading.
- Stat rows used as decoration rather than information.
- “Keep exploring”, “Discover”, “Your journey” style filler.
- Pill clusters, gradient buttons, emoji, fake testimonials, placeholder portraits.
- Copy that explains the website (“This page lists…”) instead of the subject.

## Images

- Use only images already under `public/content/images/`.
- If you need to verify a layout, prefer DOM measurements or a text snapshot. If you must
  take a screenshot, keep it small (max 1000px wide, viewport only) and never take a
  full-page desktop capture. Image context is expensive; do not attach images to reports.

## File ownership (do not edit outside your lane)

| Lane | Owns |
| --- | --- |
| bodies | `components/bodies-shell.tsx`, `components/bodies-pages.tsx`, `components/clubs-directory.tsx`, `app/bodies2.css`, `components/council-cards.tsx` |
| campus-life | `components/campus-shell.tsx`, `components/campus-list.tsx`, `components/campus-gallery.tsx`, `app/events/page.tsx`, `app/fests/page.tsx`, `app/initiatives/page.tsx`, `app/gallery/page.tsx`, `app/guide/page.tsx`, `app/campus3.css` |
| info | `components/info-pages.tsx`, `components/section-tabs.tsx`, `app/info2.css` |
| chrome | `components/home-interactions.tsx`, `components/site-footer.tsx`, `components/home-opening.tsx`, `components/home-slideshow.tsx`, `app/page.tsx`, `app/home2.css`, `app/chrome.css` |

Shared files not in your lane: `app/globals.css`, `app/home.css`, `app/campus-life.css`,
`app/campus2.css`, `app/layout.tsx`, `lib/**`, `public/content/**`. If a change there is
essential, describe it in your report instead of editing it.

New CSS must go in your lane file. Those four files are imported after `campus2.css`, so
they override shared rules without touching another lane.

## Required verification before reporting

1. `bunx tsc --noEmit`
2. `bunx eslint <files you touched>`
3. Load every route in your lane with `curl -s -o /dev/null -w '%{http_code}'` and confirm 200.
4. Check horizontal overflow at 390, 768 and 1440 CSS pixels with a DOM/iframe
   measurement. Report the numbers; do not rely on screenshots.
5. Confirm dark theme still works and keyboard focus is visible.

Report: what you changed, files touched, measured overflow results, anything you could
not verify, and any shared-file change the root should make.