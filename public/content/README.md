# Site content: one folder

Everything you edit lives here. JSON files hold the words, names and contacts. `images/` holds every picture. No code changes are needed for the edits below. Restart `npm run dev` once if the dev server was already running before this folder was reorganised.

```
public/content/
  home/          the president's message (content.json)
  councils/      the four councils shown on cards
  bodies/        councils (full), cells, and every club, society, hobby group, team and wing
  governance/    DoSA and DOAA officials, constitution links (office holders are in the data/ folder, see data/README.md)
  support/       emergency and support phone numbers and emails
  hall-of-fame/  awards, Inter-IIT results and the General Championship
  events/ fests/ initiatives/ guide/ gallery/   Campus Life pages
  services/      one file for each Campus services page, plus index.json for the list
  images/
    people/      photos of people (see below)
    gallery/     festival and campus photographs
    interhall/   pictures on the Takneek, Galaxy and Inferno cards
    events/      photographs on the event cards (the Gymkhana Showcase one is a stand-in: the Y25 batch at orientation)
    brand/       the IIT Kanpur seal used in the navbar
```

The full text of the constitution, statutes, ordinances and Senate Manual is in `governance/documents/`, converted from the PDFs in `public/documents/`. Replacing a PDF does not update its page text; the matching JSON has to be converted again.

## Change a name, number or email
Open the JSON file, find the entry, edit the text, save. Examples:
- The home page: its four figures are counted from the other files, its events come from `events/content.json` and its initiatives from `initiatives/content.json` (the first four of each). Its other words and pictures are in `components/original-home.tsx`, which is an exact copy of the design file. While `presidentNote` in `home/content.json` has text, the president's message is marked as sample text; empty it when the real message goes in.
- The events calendar on `/events`: `events/calendar.json`. Copy an entry, give it a new `id`, and set `title`, `group`, `start` and `end` (as 2027-01-09). `_help` at the top explains the optional fields (`time`, `when`, `note`, `type`, `club`). The page’s title and introduction are in `events/content.json`. The layout follows usf.edu/calendar: month, week, day and card views, with a page for each event at `/events#<id>`. Events of more than two weeks are listed once under the calendar instead of running through every day. A wrong date, group or repeated `id` stops the build and says which entry it is in. Leave out personal entries, classes and internal meetings.
- The interhall events (shown on `/fests`): `events/interhall.json`. Anweshan and Riwayat are placeholders until their `field`, `text`, `about`, `image`, `href` and `link` are filled in.
- The Hall of Fame (`/hall-of-fame`): `hall-of-fame/content.json`. An empty field shows as “To be added”; fill it in and the page updates. `_help` at the top says what each part is. The Tech Meet places, Takneek standings and club achievements come from `councils/snt.json`.
- A council's colour: `tone` in `bodies/content.json` and `councils/content.json`. It is a thin accent on dark green, so keep it light.
- **A new President, General Secretary, convener, cell head, coordinator or nominee:** the `data/2026-27/` folder at the top of the project. `data/README.md` says which file holds whom. Change `name` and the other fields, and keep each `id`. Past years are in `data/archive.json`.
- A senator: `data/2026-27/senate.json` → `senators`. Each has a `batch` that matches a batch `id` in `batches`; the Senate page groups and filters by it, and by the batch’s `programmes`. To add a senator, copy an entry, give it a new unique `id` and set `name` and `batch`. To add a batch, add it to `batches` (its `filter` is the year tab it appears under).
- The `source` and `term` in the same file say which document the list comes from. Update them when a new list is supplied.
- The Senate page: `governance/senate.json`. `announcements` lists coming meetings (`title`, `date` as 2026-09-01, and optionally `time`, `venue`, `file`). `records` lists agendas, minutes and resolutions (`session`, `type`, `title`, `date`, `status`, `file`). To publish a PDF, put it in `public/documents/senate/` and set `file` to `/documents/senate/<name>.pdf`. `documents` holds the links to the governing documents (`current` and `older`); `committees` holds the standing councils and committees; `nominees` holds one link for each Academic Senate and department committee (`href`, and `label` for the note beside it).
- The About page (`/about`): `governance/about.json` holds its text, facts, the Institute links and the principles; each has a `source` naming the article or page it comes from. The structure chart is `images/about/gymkhana-diagram.svg`: when you replace it, update `chart` in the same file, which phones show instead and which places the links (`box` is left, top, width and height in the drawing). The Dean and Associate Deans come from `governance/content.json`.
- A DoSA phone number: `governance/content.json` → `administration.people`.
- An emergency number: `support/content.json` → `emergency` or `support`.
- A club: `bodies/content.json` → `clubs`. Set `"placement": "listed"` once the council confirms it. What it does, where it meets and who to ask are in `bodies/club-details.json`.

## No links to iitk.ac.in
One exception: the nominee rows on the Senate page open the published lists directly (`nominees` → `href` in `governance/senate.json`). “Nominees” under each standing council and committee (`nominees` in `committees`) opens `public/documents/senate/2026-27_Council_and_Committee_Nominees.html`; edit the names there.

The site does not link to IIT Kanpur’s website. When readers need something from there, put it on a page here (usually a Campus services page) and link to that. `source` fields may hold an iitk.ac.in address: they record where the facts came from and are not shown as links.

Keep the quotes, commas and brackets exactly as they are. If the site shows an error after an edit, you have most likely lost a comma or a quote.

## Update a Campus services page
Each page at `/services/<name>` is one file, `services/<name>.json`. These pages hold information copied from IIT Kanpur's websites, so that readers do not have to leave this site.

- Change the text, numbers or tables in that file, then set `checked` to today's date. The date is shown at the foot of the page.
- A section can have any of: `text`, `image`, `facts`, `table`, `list`, `steps`, `files`, `faqs`, `contacts`, `links` and `note`. They always appear in that order.
- Emails and numbers such as 0512-259-7777 become links by themselves. To link to a page here, write `[label](/services/library)`.
- To add a page, create the file, add it to `pages` in `lib/services.ts`, and list it under a group in `services/index.json`.
- Forms to download are in `public/documents/forms/`.

Dates to recheck: the academic calendar and holidays (every December), insurance dates (January and July), new-student dates (June and December), and the anti-ragging committee (July). Timings for doctors change every few weeks.

Leave out personal mobile numbers and home addresses, even where an institute PDF shows them.

## Add a person's photo
1. Save the photo in `images/people/` and name it after the person's **`id`**: `president.jpg`, `dosa-dean.png`, `gs-snt.webp`. Accepted: jpg, jpeg, png, webp, avif, svg.
2. That is all. Until a photo exists, a grey avatar shows.

Best size: square, at least 600 × 600 px, face in the centre. Portraits are cropped to fill their frame.

The `id` belongs to the **role**, not the person, so a new officeholder keeps the same filename. Replace the file when someone new takes over.

| Where | ids |
|---|---|
| President, Senate | `president`, `senate-chairperson` |
| Council General Secretaries | `gs-snt`, `gs-mnc`, `gs-gns`, `gs-ug-anc`, `gs-pg-anc` |
| DoSA | `dosa-dean`, `dosa-associate-dean-activities`, `dosa-associate-dean-halls`, `dosa-deputy-registrar-1`, `dosa-deputy-registrar-2`, `praveen-yadav`, `dosa-hmo-medical` |
| DOAA | `doaa-dean`, `doaa-associate-dean` |
| Faculty advisors, Academic Senate chairpersons | the `id` beside each name in `governance/content.json`, such as `ark-verma` (square photos fit best) |

To show a person who is not listed yet, add an entry with a new `id` to the right list and drop `<id>.jpg` in `images/people/`.

To use a file with a different name, set `"image": "/content/images/people/other-name.jpg"` on that person.

## Replace other pictures
Swap the file in `images/` and keep its name, or change the path in the matching JSON (`gallery/content.json`, `fests/content.json` and so on). Paths start with `/content/images/`.

Each photo in `gallery/content.json` can also have:
- `"focus": "50% 80%"`: which part stays in view when the photo is cropped (across, then down). Leave it out to keep the centre.
- `"tall": true`: gives a portrait photo a taller tile on the gallery page.
- `"credit"` and `"source"`: the photographer’s name and a link. The site does not show them, but keep filling them in, so there is a record of who took each photograph and under which licence.

## Sources and gaps
`bodies/RESEARCH.md` lists where each fact came from, which pages could not be reached and what was left out. Pages say "not available" wherever nothing was verified. Re-check phone numbers in `support/content.json` before publishing: institute pages sometimes disagree.

## Logos and websites for clubs, teams, societies and cells

- **Logo:** save a picture named after the group's slug as `images/logos/<slug>.png` (`.svg`, `.jpg` and `.webp` also work), for example `images/logos/pclub.png`. It appears by itself on the group's card and page. Square pictures of at least 256 px look best.
- **Website or GitHub link:** add or edit the group's line in `bodies/identity.json`, using the same slug. Only add an address you have opened and checked.
- Slugs are in `bodies/content.json` (the `slug` of each club, and of each cell).
- The photo on a cell’s card (`/cells`) is its `photo` in `bodies/content.json`, with `photoAlt` describing it. They are campus photographs until the cells send their own; use pictures at least 1000 px wide. Its logo, and those of the wings, are `images/about/logos/<Instagram handle>_logo.jpg`, with the handle taken from `instagram` in `bodies/identity.json`.
- Logos belong to the groups that made them.

- Hall Executive Committees: `halls/hec.json` → update the term and each hall’s list of names, roles, institute email addresses and phone numbers (`phone`, ten digits as `"98765 43210"`). This repository is public, so add only numbers the hall’s committee has given out for contact. In a spreadsheet keep numbers as text: `+91-…` can be worked out as a sum and come out 91 too low. The sheet it comes from is linked in the file, and a copy is in `data/cosha-archive/source/IITK_CoSHA_HEC_Members_2026-27.csv`; the 2025–26 lists for Halls 9 and 13 are beside it. The hall keys match the IDs in `services/council-of-wardens.json`. A hall that still shows last year’s committee is named with that year in `earlierTerms`; take it out when its new list goes in. Each hall’s one photograph is in `halls/photos.json` and its website in `halls/websites.json`. Add a photograph under `public/content/images/halls/` and describe it in `alt`. Landscape images around 1300 × 950 pixels work well. Images are cropped to fill; use `focus` (for example `"50% 65%"`) to keep the subject visible, then check desktop and mobile.
