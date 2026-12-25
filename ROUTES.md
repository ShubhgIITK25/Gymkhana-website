# Routes

The home page is based on `IITK-Gymkhana-Studio.html`. The council overview and all five Campus Life pages are implemented. The Bodies pages (`/councils`, `/snt`, `/anc`, `/mnc`, `/gns`, `/cells`, `/clubs`, and every club and cell page) are implemented from `content/bodies/content.json`. Governance (`/governance`, `/about`, `/senate`, `/cosha`, `/presidents-office`, `/office-bearers`, `/leadership`, `/archive`, `/elections`, `/constitution`, `/administration`), Hall of Fame, Contact, Grievances, Student Login and Web Team are implemented from `content/governance/content.json` and `content/support/content.json`. Pages show a clear note wherever no verified information was found. There is no login or complaint-submission backend. Only `/snt/[slug]`-style fallbacks remain placeholders.

Campus Life includes searchable events at `/events`, festival profiles at `/fests`, documented programmes at `/initiatives`, resources and an arrival checklist at `/guide`, and a filterable photo gallery at `/gallery`. Each page has the shared navbar, footer, and responsive layout. The home page adds a quick-access row, an at-a-glance band (counts derived from the content JSON), a Campus Life section and event cards; Campus Life pages share `components/campus-shell.tsx`, and typography uses the bundled DM Sans and Instrument Serif (`app/fonts.css`). Content and research references live in `content/`; see `content/README.md`.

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

## Nested pages

- `/services/[slug]` (one page for each file in `content/services/`, such as `/services/wellbeing` and `/services/library`)
- `/cells/[slug]`
- `/cells/[slug]/[wing]` (wings of the Community Welfare Cell and the Outreach Cell)
- `/snt/[slug]`, `/anc/[slug]`, `/mnc/[slug]`, `/gns/[slug]`
- `/snt/clubs/[slug]`, `/anc/clubs/[slug]`, `/mnc/clubs/[slug]`, `/gns/clubs/[slug]`

Both council child URL formats are retained because the PDF specifies both. Known examples use their full names; other slugs are converted to readable titles.

Homepage announcements and event previews share the researched event JSON; this is curated content rather than a live feed. The president’s quote remains sample editorial content from the HTML reference. The embedded photograph and fonts are extracted into `public/`; font licenses are in `public/fonts/LICENSE.txt`.

The PDF’s legacy `/councils/:council` links and named `/clubs/:slug` examples redirect with HTTP 302 while the routes are being tested.
