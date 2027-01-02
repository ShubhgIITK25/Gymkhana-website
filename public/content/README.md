# Site content: one folder

Everything you edit lives here. JSON files hold the words, names and contacts. `images/` holds every picture. No code changes are needed for the edits below. Restart `npm run dev` once if the dev server was already running before this folder was reorganised.

```
public/content/
  home/          the president's message (content.json)
  councils/      the four councils shown on cards
  bodies/        councils (full), cells, and every club, society, hobby group, team and wing
  governance/    DoSA and DOAA officials (office holders are in the data/ folder, see data/README.md)
  support/       emergency and support phone numbers and emails
  hall-of-fame/  awards, Inter-IIT results and the General Championship
  events/ fests/ initiatives/ guide/ gallery/   Campus Life pages
  halls/         wardens and hall offices (wardens.json) and Hall Executive Committees (hec.json), for the CoSHA page
  images/
    people/      photos of people (see below)
    gallery/     festival and campus photographs
    interhall/   pictures on the Takneek, Galaxy and Inferno cards
    events/      photographs on the event cards (the Gymkhana Showcase one is a stand-in: the Y25 batch at orientation)
    brand/       the IIT Kanpur seal used in the navbar
```

The constitution and its manuals are linked from the Senate page: `documents` in `governance/senate.json`.

## Change a name, number or email
Open the JSON file, find the entry, edit the text, save. Examples:
- The home page: its four figures are counted from the other files, its events are the next four in `events/calendar.json`, and its initiatives are the ones `governance/presidents-office.json` lists, from `initiatives/content.json`. Its other words and pictures are in `components/original-home.tsx`, which is an exact copy of the design file. While `presidentNote` in `home/content.json` has text, the president's message is marked as sample text; empty it when the real message goes in.
- The events calendar on `/events`: `events/calendar.json`. Copy an entry, give it a new `id`, and set `title`, `group`, `start` and `end` (as 2027-01-09). `_help` at the top explains the optional fields (`time`, `when`, `note`, `type`, `club`). The page’s title and introduction are in `events/content.json`. The layout follows usf.edu/calendar: month, week, day and card views, with a page for each event at `/events#<id>`. Events of more than two weeks are listed once under the calendar instead of running through every day. A wrong date, group or repeated `id` stops the build and says which entry it is in. Leave out personal entries, classes and internal meetings.
- The interhall events (shown on `/fests`): `events/interhall.json`. Anveshan and Riwayat have no picture until their `image` is filled in.
- The Hall of Fame (`/hall-of-fame`): `hall-of-fame/content.json`. An empty field is left out of the page; fill it in and it appears. `_help` at the top says what each part is. Each meet’s `session` (academic year, such as 2025–26) decides the year it is listed under, and its `photo` goes in `images/hall-of-fame/`. The Tech Meet places, Takneek standings and club achievements come from `councils/snt.json`.
- A council's colour: `tone` in `bodies/content.json` and `councils/content.json`. It is a thin accent on dark green, so keep it light.
- **A new President, General Secretary, convener, cell head, coordinator or nominee:** the `data/2026-27/` folder at the top of the project. `data/README.md` says which file holds whom. Change `name` and the other fields, and keep each `id`. Past years are in `data/archive.json`.
- A senator: `data/2026-27/senate.json` → `senators`. Each has a `batch` that matches a batch `id` in `batches`; the Senate page groups and filters by it, and by the batch’s `programmes`. To add a senator, copy an entry, give it a new unique `id` and set `name` and `batch`. To add a batch, add it to `batches` (its `filter` is the year tab it appears under).
- The `source` and `term` in the same file say which document the list comes from. Update them when a new list is supplied.
- The Senate page: `governance/senate.json`. `announcements` lists coming meetings (`title`, `date` as 2026-09-01, and optionally `time`, `venue`, `file`). `records` lists agendas, minutes and resolutions (`session`, `type`, `title`, `date`, `status`, `file`). To publish a PDF, put it in `public/documents/senate/` and set `file` to `/documents/senate/<name>.pdf`. `documents` holds the links to the governing documents (`current` and `older`); `committees` holds the standing councils and committees; `nominees` holds one link for each Academic Senate and department committee (`href`, and `label` for the note beside it).
- The About page (`/about`): `governance/about.json` holds its text, facts, the Institute links and the principles; each has a `source` naming the article or page it comes from. The structure chart is `images/about/gymkhana-diagram.svg`: when you replace it, update `chart` in the same file, which phones show instead and which places the links (`box` is left, top, width and height in the drawing). The Dean and Associate Deans come from `governance/content.json`.
- A DoSA phone number: `governance/content.json` → `administration.people`.
- The Support & Contact page (`/grievances`): `support/content.json`. Its parts follow the page: `emergency` numbers, `safety`, `health`, the `ombudsperson`, `institute` offices, `gymkhana` (the office, its map and the office-bearers’ post emails; their names and photos come from `data/`). `/contact` only forwards to it, so old links keep working.
- A club: `bodies/content.json` → `clubs`. Set `"placement": "listed"` once the council confirms it. Clubs have no pages of their own: they are cards on `/clubs` and on their council’s page.

## Links to iitk.ac.in
For institute services (library, webmail, Pingala, Health Centre, counselling, complaints and so on), link straight to IIT Kanpur’s own page. Do not copy it into a page here: extra subpages add clutter and go out of date.

- `href` and `more` fields can hold a full address, which opens the other site, or a page here such as `/cosha#halls`. Check that an address opens before adding it.
- Phone numbers and emails for emergencies and complaints stay on this site, in `support/content.json`.
- Some links are dated PDFs and need replacing when the institute publishes a new one: the anti-ragging committee (July), the Ombudsperson panel (appointed in September 2025 for three years), the holiday list (every January), the medical insurance FAQ and cover dates, the fees FAQ and loan fee structure (every July) and the anti-ragging rules (every July).
- The Student Guide (`guide/content.json`) lists its items under their `category`, in the order they stand in the file. `summary` is the line under each title, and `keywords` holds more words for the guide’s search. An item can have several links: give it a `links` list of `label` and `href`, which replaces its single `href` link. An item with one link and no `description` opens that link; the others open a popup with the text and links. `facts` adds short labelled lines to the popup, such as the e-cart routes. Put a PDF in `public/documents/guide/` and link it as `/documents/guide/<name>.pdf`.
- Student Guide: change the Benevolence Fund card’s dates after 10 January 2027.
- “Nominees to Standing Councils” and “Nominees to Standing Committees” on the Senate page both open one full list, `public/documents/senate/2026-27_Council_and_Committee_Nominees.html`; edit the names there.

Keep the quotes, commas and brackets exactly as they are. If the site shows an error after an edit, you have most likely lost a comma or a quote.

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
| Faculty advisors, Academic Senate chairpersons | the `id` beside each name in `governance/content.json`, such as `ketan-rajawat` (square photos fit best) |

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

- **Logo:** save a picture named after the group's slug as `images/logos/<slug>.png` (`.svg`, `.jpg` and `.webp` also work), for example `images/logos/pclub.png`. It appears by itself on the group's card. Square pictures of at least 256 px look best.
- **Website or GitHub link:** add or edit the group's line in `bodies/identity.json`, using the same slug. Only add an address you have opened and checked.
- Slugs are in `bodies/content.json` (the `slug` of each club, and of each cell).
- The photo on a cell’s card (`/cells`) is its `photo` in `bodies/content.json`, with `photoAlt` describing it. They are campus photographs until the cells send their own; use pictures at least 1000 px wide. Its logo, and those of the wings, are `images/about/logos/<Instagram handle>_logo.jpg`, with the handle taken from `instagram` in `bodies/identity.json`. That folder holds the Instagram logo of every Gymkhana account. The logo on a Clubs and teams card (`/hall-of-fame`) is its `logo` under `achievements` in `councils/snt.json`, a path inside `images`.
- Logos belong to the groups that made them.

- Hall Executive Committees: `halls/hec.json` → update the term and each hall’s list of names, roles, institute email addresses and phone numbers (`phone`, ten digits as `"98765 43210"`). This repository is public, so add only numbers the hall’s committee has given out for contact. In a spreadsheet keep numbers as text: `+91-…` can be worked out as a sum and come out 91 too low. The sheet it comes from is linked in the file, and a copy is in `data/cosha-archive/source/IITK_CoSHA_HEC_Members_2026-27.csv`; the 2025–26 lists for Halls 9 and 13 are beside it. The hall keys match the IDs in `services/council-of-wardens.json`. A hall that still shows last year’s committee is named with that year in `earlierTerms`; take it out when its new list goes in. Each hall’s one photograph is in `halls/photos.json` and its website in `halls/websites.json`. Add a photograph under `public/content/images/halls/` and describe it in `alt`. Landscape images around 1300 × 950 pixels work well. Images are cropped to fill; use `focus` (for example `"50% 65%"`) to keep the subject visible, then check desktop and mobile.
