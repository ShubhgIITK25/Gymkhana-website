# Site content: one folder

Everything you edit lives here. JSON files hold the words, names and contacts. `images/` holds every picture. No code changes are needed for the edits below. Restart `npm run dev` once if the dev server was already running before this folder was reorganised.

```
public/content/
  home/          home page: president's quote (content.json), the opening and festival photographs (opening.json), the "Life at IITK" reel (slider.json)
  councils/      the four councils shown on cards
  bodies/        councils (full), cells, and every club, society, hobby group, team and wing
  governance/    people.json (office holders and senators), DoSA and DOAA officials, archive, constitution links, awards
  support/       emergency and support phone numbers and emails
  events/ fests/ initiatives/ guide/ gallery/   Campus Life pages
  images/
    people/      photos of people (see below)
    gallery/     festival and campus photographs
    campus/      campus buildings
    brand/       the IIT Kanpur seal used in the navbar
```

## Change a name, number or email
Open the JSON file, find the entry, edit the text, save. Examples:
- A new President, General Secretary, convener or Senate officer: `governance/people.json` → `officers` → the entry with that `id` (for example `"id": "president"`). Change `name`. Keep the `id`. Each entry's `group` decides where it is listed (office bearers page); `council` puts a General Secretary on that council's page; `body: "cosha"` puts a convener on the COSHA page.
- A senator: `governance/people.json` → `senators`. Each has a `batch` that matches a batch `id` in `batches`; the Senate page groups and filters by it. To add a senator, copy an entry, give it a new unique `id` and set `name` and `batch`. To add a batch, add it to `batches` (its `filter` is the year tab it appears under).
- The `source` and `term` in the same file say which document the list comes from. Update them when a new list is supplied.
- A DoSA phone number: `governance/content.json` → `administration.people`.
- An emergency number: `support/content.json` → `emergency` or `support`.
- A club: `bodies/content.json` → `clubs`. Set `"placement": "listed"` once the council confirms it.

Keep the quotes, commas and brackets exactly as they are. If the site shows an error after an edit, you have most likely lost a comma or a quote.

## Add a person's photo
1. Save the photo in `images/people/` and name it after the person's **`id`**: `president.jpg`, `dosa-dean.png`, `gs-snt.webp`. Accepted: jpg, jpeg, png, webp, avif, svg.
2. That is all. Until a photo exists, a grey avatar shows.

Best size: square, at least 600 × 600 px, face in the centre. Portraits are cropped to fill their frame.

The `id` belongs to the **role**, not the person, so a new officeholder keeps the same filename. Replace the file when someone new takes over.

| Where | ids |
|---|---|
| President, Senate | `president`, `senate-chairperson` |
| Council General Secretaries | `gs-snt`, `gs-mnc`, `gs-gns`, `gs-ug-anc`, `gs-pg-anc` |
| DoSA | `dosa-dean`, `dosa-associate-dean-activities`, `dosa-associate-dean-halls`, `dosa-deputy-registrar-1`, `dosa-deputy-registrar-2`, `dosa-hmo-security`, `dosa-hmo-medical` |
| DOAA | `doaa-dean`, `doaa-associate-dean` |

To show a person who is not listed yet, add an entry with a new `id` to the right list and drop `<id>.jpg` in `images/people/`.

To use a file with a different name, set `"image": "/content/images/people/other-name.jpg"` on that person.

## Replace other pictures
Swap the file in `images/` and keep its name, or change the path in the matching JSON (`gallery/content.json`, `fests/content.json` and so on). Paths start with `/content/images/`.

## Change the home page photographs
The home page uses photographs by their `id` in `gallery/content.json`. Add the photograph there first. Then edit `home/opening.json` for the opening and the festivals, or `home/slider.json` for the reel. Use landscape files at least 1600 px wide. The president's portrait appears beside the message once `images/people/president.jpg` exists.

## Sources and gaps
`bodies/RESEARCH.md` lists where each fact came from, which pages could not be reached and what was left out. Pages say "not available" wherever nothing was verified. Re-check phone numbers in `support/content.json` before publishing: institute pages sometimes disagree.

## Logos and websites for clubs, teams, societies and cells

- **Logo:** save a picture named after the group's slug as `images/logos/<slug>.png` (`.svg`, `.jpg` and `.webp` also work), for example `images/logos/pclub.png`. It appears by itself on the group's card and page. Square pictures of at least 256 px look best.
- **Website or GitHub link:** add or edit the group's line in `bodies/identity.json`, using the same slug. Only add an address you have opened and checked.
- Slugs are in `bodies/content.json` (the `slug` of each club, and of each cell).
- Logos belong to the groups that made them.
