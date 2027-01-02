# Bodies research notes

Update: the Science & Technology, Academics & Career and Media & Cultural lists now come from the Gymkhana (supplied list), so those entries are `listed`. Games & Sports is still compiled from institute pages. Entries with `"ownPage": false` link to the council website because no institute page for them was found.
 (reviewed 21 December 2026)

Every entry in `content.json` comes from an IIT Kanpur page. `placement: listed` means an official page names the group under that council. `inferred` means it was placed by subject; check it against the council before relying on it.

## Sources reached
- iitk.ac.in/students-gymkhana — the four councils, their sites and the three festivals.
- iitk.ac.in/new/list-of-hobby-clubs (pages 1–2), /cultural-societies, /new/cultural-events, /sports-facilities (pages 1–2), /pes/sports and the individual club pages.
- www.iitk.ac.in/gymkhana/councils.html — older listing (still has a Presidential council).
- iitk.ac.in/cwc, /cwc/services.html, voxiitk.com/about — cell descriptions and CWC wings.
- The six cell descriptions were replaced in December 2026 with text supplied by the site’s editor. The line below covers the earlier ones.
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

## Administration photos added 22 December 2026
Photos of the 7 DoSA contacts come from iitk.ac.in/dosa (Our Team tab) and of the 2 DOAA officeholders from iitk.ac.in/doaa, each matched to the name printed beside it on the page. They are saved in `images/people/` under the role ids (`dosa-dean`, `doaa-dean` and so on). The source photos are small (90–250 px wide), so they look soft on large cards. Replace a file with a larger one of the same name to improve it. If an office changes hands, replace the photo too.
Administration page (31 December 2026): the photos of the faculty advisors, the Academic Senate committee chairpersons, the three DoSA professors and the two DOAA professors come from their iitk.ac.in profile, department page or own webpage, cropped square. The Senate chairpersons are those listed for 2026-27 by the SUGC, SPGC, SSPC and library pages (`source` in `governance/content.json`). The Director, as Chairperson of the Senate, heads the Educational Policy and Honorary Degree Committees (2026 convocation brochure and Senate Manual). For the Elections, Nominations, Rules, Online Programs and Curriculum (SCDMC) Committees only the previous term was found (2026 convocation brochure), and no chairperson for the two appeals committees. For Students’ Affairs (SSAC) the Senate Manual names the Dean of Students’ Affairs and the brochure names Prof. Santanu De. The page shows only the seven committees listed under Academic Senate nominees on the Senate page; SSAC, SEPC and SCDMC have a placeholder card: fill in `name`, `email` and `phone` under `academicSenate` in `governance/content.json`, and name the photo after the `id`.

Arnab Samanta's photo comes from their lab site, sites.google.com/view/fpcal, where it is captioned with their name. A narrow strip of background was added at each side so the face fits the card; the face is unchanged. P. D. Anand's photo (200 pixels) comes from iitk.ac.in/pes. No larger photo of Praveen was found on public pages; it is the roughly 90-pixel one from iitk.ac.in/dosa. It and Ushasi Roy's are shown smaller, with the background continued around them, and were lightly sharpened with Real-ESRGAN (35% and 50% blended into the original); replace them if larger originals are supplied. The faculty advisors are the Faculty Counsellors named in DoSA office order DOSA/IITK/2026/OO-58 of 24 August 2026, for 1 September 2026 to 31 August 2027; emails are from their iitk.ac.in profiles. The order spells one name "Suresh Motheka"; the institute profile has Venkata Suresh Mothika, which the page follows. Ten photos were added on 2 January 2027 from the iitk.ac.in faculty pages, cropped square; that of Dipak Kumar Giri (300 pixels) comes from the Batch of 1993 Faculty Fellowship page, iitk.ac.in/dora/fellowship/12, where it is captioned with their name. That of Rachana Agrawal (166 pixels) comes from the Aerospace Engineering faculty list and looks a little soft, so replace it if a larger one is supplied. The order does not name the festival chairpersons: those (Prakash Chandra Mondal for Antaragni, Amar Behera for Udghosh, Nitin Kaistha for Techkriti) were supplied by the Gymkhana on 2 January 2027; emails and photos (cropped square) are from their iitk.ac.in profiles, where the second is listed as Amar Kumar Behera, Department of Design.

Personal webpages (22 December 2026): five administration people have a `website` in `governance/content.json` and a "Personal webpage" link on their card. All five were opened and checked: Pratik Sen, Suman Saurabh and Abheejeet Mohapatra (iitk.ac.in profiles), Dipin S Pillai (Chemical Engineering faculty page) and Ashoke De (home.iitk.ac.in/~ashoke). The two Deputy Registrars and the two Hall Management Officers have no page on the DoSA site, so none is linked.

## Festival logos and HD photographs (22 December 2026)
- **Logos:** `images/logos/antaragni.svg` (antaragni.in/media/logo/antaragni-mark.svg), `techkriti.svg` (techkriti.org/techkriti-logo.svg) and `udghosh.png` (udghosh.org.in, the 2026 logo). Logos belong to the festivals. The Antaragni file had no viewBox, so one was added.
- **Photographs:** 18 images in `images/gallery/` come from Wikimedia Commons categories IIT Kanpur, Antaragni, Techkriti and Events at IIT Kanpur. All are CC BY-SA 3.0/4.0 or CC BY 2.0; each is credited to its photographer with a link to its Commons page in `gallery/content.json`. They were resized to at most 1920 px, so that counts as a change under the licences. Keep the credit lines.
- **Udghosh:** no photograph of the festival under an open licence was found. The institute's Udghosh news pages only carry newspaper clippings and small collages, which were not used. The Udghosh card uses the institute's football photo (`sports.jpg`) and is not captioned as Udghosh.
- **Removed from the gallery grid:** the three 500 px logo posters (`antaragni.jpg`, `techkriti.jpg`, `udghosh.jpg`). The files are still in `images/gallery/`.
