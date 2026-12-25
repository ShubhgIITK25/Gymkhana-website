# Routes

The home page is `app/page.tsx`, with one component for each section (`components/home-*.tsx`) and its words, photographs and videos in `content/home/content.json`. Every page shares `components/site-header.tsx`, `components/site-footer.tsx` and the tokens in `app/theme.css`; inner pages open with `components/page-banner.tsx`. The council overview and all five Campus Life pages are implemented. The Bodies pages (`/councils`, `/snt`, `/anc`, `/mnc`, `/gns`, `/cells`, `/clubs`, and every club and cell page) are implemented from `content/bodies/content.json`. Governance (`/governance`, `/about`, `/senate`, `/cosha`, `/presidents-office`, `/office-bearers`, `/leadership`, `/archive`, `/elections`, `/constitution`, `/administration`), Hall of Fame, Contact, Grievances, Student Login and Web Team are implemented from `content/governance/content.json` and `content/support/content.json`. Pages show a clear note wherever no verified information was found. There is no login or complaint-submission backend. Only `/snt/[slug]`-style fallbacks remain placeholders.

Campus Life includes searchable events at `/events`, festival profiles at `/fests`, documented programmes at `/initiatives`, resources and an arrival checklist at `/guide`, and a filterable photo gallery at `/gallery`. Each page has the shared navbar, footer, and responsive layout. The home page’s four figures are counted from the content JSON. Campus Life pages share `components/campus-shell.tsx`. Typefaces are Barlow Condensed and Open Sans, fetched at build time by `app/fonts.ts`. Content and research references live in `content/`; see `content/README.md`.

- `/governance` — Governance
- `/about` — About Gymkhana
- `/senate` — Students’ Senate
- `/cosha` — COSHA
- `/presidents-office` — President’s Office
- `/office-bearers` — Office Bearers
- `/leadership` — Office Bearers
- `/archive` — Past Office Bearers Archive
- `/elections` — Elections
- `/constitution` — Constitution
- `/constitution/full-text` — Gymkhana Constitution
- `/constitution/statutes` — Statutes of the Institute
- `/constitution/ordinances` — Ordinances
- `/constitution/senate-manual` — Senate Manual
- `/constitution/appendix-1` — Senate Rules and Procedures
- `/constitution/appendix-2` — Financial Rules and Procedures
- `/administration` — Faculty Advisors & Administration
- `/councils` — Councils
- `/cells` — Independent Cells
- `/clubs` — Clubs, Hobby Groups, Societies & Teams
- `/snt` — Science & Technology Council
- `/anc` — Academics & Career Council
- `/mnc` — Media & Culture Council
- `/gns` — Games & Sports Council
- `/events` — Events
- `/fests` — Fests & Flagships
- `/guide` — Freshers’ & Student Guide
- `/initiatives` — Gymkhana Initiatives
- `/hall-of-fame` — Hall of Fame
- `/gallery` — Gallery
- `/services` — Campus services
- `/grievances` — Grievances & Feedback
- `/grievance` — Grievances & Feedback
- `/contact` — Contact
- `/login` — Student Login
- `/search` — Search (`?q=`), built from the same content files by `lib/search-index.ts`

## Nested pages

- `/services/[slug]` (one page for each file in `content/services/`, such as `/services/wellbeing`, `/services/library`, `/services/webmail`, `/services/pingala` and `/services/sports-facilities`)
- `/cells/[slug]`
- `/cells/[slug]/[wing]` (wings of the Community Welfare Cell and the Outreach Cell)
- `/snt/[slug]`, `/anc/[slug]`, `/mnc/[slug]`, `/gns/[slug]`
- `/snt/clubs/[slug]`, `/anc/clubs/[slug]`, `/mnc/clubs/[slug]`, `/gns/clubs/[slug]`

Both council child URL formats are retained because the PDF specifies both. Known examples use their full names; other slugs are converted to readable titles.

The president’s message on the home page is sample text and says so on the page. The earlier home page’s files (`app/home*.css`, `app/intro.css`, `app/hanging-photos.css`, `app/hero-art.css`, `app/fonts.css`, and the components they style) are still in the repository but no page uses them.

The PDF’s legacy `/councils/:council` links and named `/clubs/:slug` examples redirect with HTTP 302 while the routes are being tested.
