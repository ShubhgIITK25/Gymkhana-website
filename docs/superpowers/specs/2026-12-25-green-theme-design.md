# Green theme: design

Approved in conversation on 25 December 2026 ("Use our real facts").

**Goal.** Turn the site on `ishan` into the design in `usf_homepage.html`: that page becomes the home page, and every other page is restyled to match it.

**Rules**
- Look and section order come from the reference page. Names, events, initiatives, counts and links come from `public/content`.
- Nothing invented is shown as fact. The president's message stays marked as sample text.
- Inner pages keep their text, links and club listings.
- No links or search go to the University of South Florida, whose site the reference was built from. Its five pattern images still load from there, as in the reference.
- Work stays on `green-theme`; `ishan` is untouched, and nothing is pushed without a yes.

**Home page, in order.** Intro animation, menu, photo hero with the typed motto, count strip, overview, councils (five cards; both Academics & Career cards open `/anc`), filmstrip with viewer, events, initiatives, Life at IITK videos, president, photo puzzle, footer.

**Every page.** New menu (dropdowns, mobile drawer, search of this site) and footer. Green, gold and sand; Barlow Condensed headings with Open Sans text; hatch mark over section titles; slanted section edges; photo banners. Council colour is a small accent only.

**Approaches considered**
1. *Port into the existing Next.js site (chosen).* Keeps 100+ pages, content files and the GitHub Pages build.
2. Serve the reference HTML as is. Fastest, but brings jQuery, USF code and dead links, and the other pages could not share it.
3. Rebuild every page as static HTML. Loses the content files.

**Update, 25 December 2026.** The home page, menu and footer are now a 1:1 copy of the reference file, fonts link and pattern images included, at the user's request. Only facts and link targets differ.

**Constraints.** No new packages. Must build both normally and with `GITHUB_PAGES=true` under a sub-path, so photographs use `next/image` and plain asset URLs get `NEXT_PUBLIC_BASE_PATH`.
