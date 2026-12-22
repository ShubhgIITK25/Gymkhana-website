# Bodies research notes

Update: the Science & Technology, Academics & Career and Media & Cultural lists now come from the Gymkhana (supplied list), so those entries are `listed`. Games & Sports is still compiled from institute pages. Entries with `"ownPage": false` link to the council website because no institute page for them was found.
 (reviewed 21 December 2026)

Every entry in `content.json` comes from an IIT Kanpur page. `placement: listed` means an official page names the group under that council. `inferred` means it was placed by subject; check it against the council before relying on it.

## Sources reached
- iitk.ac.in/students-gymkhana — the four councils, their sites and the three festivals.
- iitk.ac.in/new/list-of-hobby-clubs (pages 1–2), /cultural-societies, /new/cultural-events, /sports-facilities (pages 1–2), /pes/sports and the individual club pages.
- www.iitk.ac.in/gymkhana/councils.html — older listing (still has a Presidential council).
- iitk.ac.in/cwc, /cwc/services.html, voxiitk.com/about — cell descriptions and CWC wings.
- Search summaries of students.iitk.ac.in/gymkhana/cells and /outreach-cell for E-Cell, Outreach, PPO and Election Commission descriptions.

## Not reachable (DNS or TLS failure from the build sandbox)
students.iitk.ac.in (councils, cells, MnC, GnS, Appendix D), sntiitk.com, anciitk.in. These are the authoritative club lists. When reachable, update `clubs` and `councils` and flip `placement` to `listed`.

## Left out on purpose
- Older-page entries not confirmed as current: Book Club, Ham Club, Photography Club, SPIC MACAY, HLS, Captains, Gymkhana Lecture & Discussion Club, Meander, Students’ Placement Office.
- The project brief’s example clubs (Programming Club, AUV, Design & Construction, Finance Club) — no source found.
- Academics & Career has no clubs listed.
- E-Cell, PPO and Election Commission have no verified website.

## Logos and own websites (added 21 December 2026)

Found for 13 groups; the rest have none yet because their pages could not be read from here (students.iitk.ac.in, anciitk.in and sntiitk.com did not load) or the institute pages carry only the institute's template images.

- Websites opened and checked: pclub.in, bcs-iitk.com, auviitk.com, ariitk.in, igvc-iitk.github.io (Team Vision), ecelliitk.org, voxiitk.com, iitk.ac.in/cwc.
- Websites not opened directly, taken from a GitHub organisation's profile or a search result: era.sntiitk.com, humanoid.sntiitk.com, iitkms.sntiitk.com, fac.sntiitk.com.
- gamedev-iitk.github.io redirects to gamedevii.tk, which did not respond, so only its GitHub organisation is linked.
- humanoid-iitk.github.io returned "Site not found", so it is not used.
- Logos: pclub.in (Programming Club), voxiitk.com site icon (Vox Populi), iitk.ac.in/cwc (CWC), and the GitHub organisation avatars for the rest.

## Logos added 22 December 2026
Astronomy Club, Robotics Club and Electronics Club now have logos (GitHub organisation avatars; each organisation's name and site match the club). Websites opened and checked: astroclubiitk.in, roboticsclubiitk.github.io. The Electronics Club site (eclub.iitk.ac.in) did not load, so only its GitHub page is linked.
Still without a logo: the remaining S&T, ANC, Media & Cultural and Games & Sports groups. sntiitk.com, anciitk.in and students.iitk.ac.in could not be reached from the build machine (timeouts, and a certificate error from the page reader), and iitk.ac.in club pages only carry photos. Logos can be added by saving `images/logos/<slug>.png`.
