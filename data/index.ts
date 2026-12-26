/**
 * Everyone who holds a post, year by year. The whole site reads names, photos, emails and profiles from here.
 *
 * For a new year: copy the folder (2026-27 to 2027-28), fill it in, and change the folder name in the lines below.
 * Then copy last year's President, Chairperson and General Secretaries into archive.json. See data/README.md.
 */
import presidentsOffice from "./2026-27/presidents-office.json";
import senate from "./2026-27/senate.json";
import anc from "./2026-27/anc.json";
import gns from "./2026-27/gns.json";
import mnc from "./2026-27/mnc.json";
import snt from "./2026-27/snt.json";
import cells from "./2026-27/cells.json";
import festivals from "./2026-27/festivals.json";
import archive from "./archive.json";

export { presidentsOffice, senate, anc, gns, mnc, snt, cells, festivals, archive };
