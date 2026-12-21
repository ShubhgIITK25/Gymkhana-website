# Content structure

Each resource has one folder and one JSON file. Shared source assets live in `content/images/`; the matching public copy in `public/content/images/` is the web-served asset directory. Edit the relevant `content.json` to update copy, links, colors, or image paths.

## Campus life

- `events/content.json`: event descriptions, verified dates, status, category, links and sources. Also supplies homepage event previews and the announcement strip.
- `fests/content.json`: festival profiles and participation tips.
- `initiatives/content.json`: documented programmes with their affiliation and official source.
- `guide/content.json`: arrival checklist and searchable student resources.
- `gallery/content.json`: photograph paths, captions, credits and original collection links.

These five pages read their JSON directly. Changes appear during development; rebuild the deployed app after editing. Filters are derived from the categories and statuses in the data. Keep IDs unique and do not invent dates or label archived editions as upcoming. `verifiedOn` records the last source review, not a live update time.

New campus photographs are stored once in `public/content/gallery/images/` and reused by the other resources. Their browser paths start with `/content/gallery/images/`; they do not need another source copy. The pre-existing library image copies are retained for compatibility.

### Research and photograph sources

Reviewed on 21 December 2026. Each item also exposes its source on the page.

- [IITK campus life](https://iitk.ac.in/student-campus-life): halls and sports photographs, campus facilities.
- [Students’ Gymkhana](https://iitk.ac.in/students-gymkhana): official festival photographs (not assigned to an inferred year).
- [Antaragni](https://antaragni.in/): 2026 edition dates, 29 October–1 November; recorded as past.
- [Techkriti](https://techkriti.org/): announced 2027 edition; dates left unspecified.
- [Techkriti 2026](https://2026.techkriti.org/): 19–22 March 2026; recorded as past.
- [Prayas / IITK DoRA](https://www.iitk.ac.in/dora/prayas): programme information and Annual Day photograph.
- [Shiksha Sopan / IITK DoRA](https://iitk.ac.in/dora/new_initiatives/shikshaSopan.php) and [NSS activity archive](https://www.iitk.ac.in/nss/events.html): community programmes.
- [New-student information](https://iitk.ac.in/counsel/cmhw/pages/info-new-students.php), [DoAA](https://www.iitk.ac.in/doaa/), [Computer Centre](https://www.iitk.ac.in/cc/), [Health Centre](https://iitk.ac.in/hc/) and [CMHW](https://iitk.ac.in/cmhw/): student resource links.

Photographs retain IIT Kanpur/office credits; attribution is not a claim of an open image licence. Replace them with approved institutional assets if required by the eventual publisher. Gallery links go to original collections rather than hosting full albums.

## Bodies

- `bodies/content.json`: the four councils, six cells (with wings) and 38 clubs, societies, hobby groups and teams. Each club has `placement` (`listed` or `inferred`), its official page and its source. Club pages are served at `/[council]/clubs/[slug]` and `/[council]/[slug]`; `/clubs/[slug]` redirects.
- `bodies/RESEARCH.md`: sources reached, sources that could not be reached, and what was left out on purpose.

## Governance and support

- `governance/content.json`: about text, office bearers (as listed by the institute, undated), the 2003–04 archive, Senate, constitution documents, DoSA contacts, Institute Blues awardees and the Inter-IIT results we could confirm.
- `support/content.json`: emergency and support contacts copied from institute pages, with notes where pages disagree. Re-check numbers before publishing.
