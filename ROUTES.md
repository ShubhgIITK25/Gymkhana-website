# Routes

The home page reproduces `IITK-Gymkhana-Studio.html`. All other pages contain only an H1.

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
- `/grievances` — Grievances & Feedback
- `/grievance` — Grievances & Feedback
- `/contact` — Contact
- `/login` — Student Login

## Nested pages

- `/cells/[slug]`
- `/snt/[slug]`, `/anc/[slug]`, `/mnc/[slug]`, `/gns/[slug]`
- `/snt/clubs/[slug]`, `/anc/clubs/[slug]`, `/mnc/clubs/[slug]`, `/gns/clubs/[slug]`

Both council child URL formats are retained because the PDF specifies both. Known examples use their full names; other slugs are converted to readable titles.

Homepage announcements, events, and the president’s quote are sample editorial content from the HTML reference, not live data. The embedded photograph and fonts are extracted into `public/`; font licenses are in `public/fonts/LICENSE.txt`.

The PDF’s legacy `/councils/:council` links and named `/clubs/:slug` examples redirect with HTTP 302 while the routes are being tested.
