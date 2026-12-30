# People: one folder for each year

Every name, photo, email and profile link of a position holder on the site comes from this folder. Edit the JSON, save, and every page that shows the person changes. No code changes are needed.

```
data/
  2026-27/
    presidents-office.json   President, and the members of the President’s Office
    senate.json              Senate office bearers, standing council conveners, senators, nominees
    anc.json gns.json mnc.json snt.json
                             General Secretaries, Institute Secretaries, council coordinators,
                             and the heads of each club, society and team
    cells.json               Heads of the cells, and managers of their wings
    festivals.json           Coordinators of Antaragni, Udghosh and Techkriti
  archive.json               Past Presidents, Chairpersons and General Secretaries
  index.ts                   Says which year’s folder is in use
```

Hall Executive Committees are in `public/content/halls/hec.json`.

## One person

```json
{ "name": "Full Name", "post": "Coordinator", "image": "", "email": "name24@iitk.ac.in", "linkedin": "", "github": "", "instagram": "" }
```

- Leave a field as `""` when you do not have it. It is then not shown.
- `image`: **only the path of a file, never the picture itself.** No base64 (`data:image/…`), no raw image data and no links to other sites: the build stops and says whose image is wrong. Put the photo in `public/content/images/people/` and write its path, for example `/content/images/people/full-name.jpg`. Upright photos, 4:5, at least 240 × 300 px, look best. Where an entry has an `id`, a photo saved as `<id>.jpg` in that folder is found by itself.
- Keep each `id` as it is: it belongs to the post, not the person.
- A post with an empty `name` is a placeholder card (“To be announced”) on the Leadership page. It becomes a real card once `name` is filled in.
- **Never add phone numbers or roll numbers.** The repository is public. The one exception is the Hall Executive Committees’ contact numbers, in `public/content/halls/hec.json` and the CoSHA archive’s lists.

## Where each file shows up

| File | Pages |
|---|---|
| `presidents-office.json` | Leadership, President’s Office, Senate |
| `senate.json` | Leadership, Senate, CoSHA |
| `anc` `gns` `mnc` `snt` | Leadership, the council’s page, each club’s own page |
| `cells.json` | Leadership, each cell’s and wing’s own page |
| `festivals.json` | Leadership |

`previousSenators` in `senate.json` keeps the senators replaced during the year. They are not shown on the site. The full list is also in `senate-archive/source/IITK_Senate_Senators_and_Nominees_2026-27.xlsx`.

`nominees` in `senate.json` holds the nominees’ names and emails. The Senate page links to the published lists and does not show them yet.

## A new year

1. Copy `2026-27` to `2027-28` and fill in the new names.
2. In `index.ts`, change `2026-27` to `2027-28`.
3. In `archive.json`, add last year’s President, Chairperson and General Secretaries at the top of `years`. They appear in the archive at the foot of the Leadership page.
