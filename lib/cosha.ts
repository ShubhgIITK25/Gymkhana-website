import content from "@/content/governance/cosha.json";
import photos from "@/content/halls/photos.json";
import websites from "@/content/halls/websites.json";
import archive from "@/data/cosha-archive/source/IITK_CoSHA_Archive.json";
import { halls } from "@/lib/halls";
import { documents } from "@/lib/senate";

/** The credit records who took the photograph and its licence. The site does not show it. */
type HallPhoto = { src: string; alt: string; focus?: string; credit?: string };
/** One hall in the directory. "plate" is the large name on its card where it has no photograph. */
export type HallPlate = {
  id: string; name: string; plate: string;
  office: string[];
  officeEmail?: string;
  /** The warden in charge comes first. A warden who looks after one thing, such as the mess, has it in "post". */
  wardens: { name: string; post: string; phone: string; email: string }[];
  /** The Hall Executive Committee, with the President first. A phone number is there where the hall gave one. */
  committee: { name: string; role: string; email?: string; phone?: string }[];
  /** The committee’s year. */
  term: string;
  photo?: HallPhoto;
  /** The hall's own website, where it has one that opens. */
  website?: string;
};

const special: Record<string, Pick<HallPlate, "name" | "plate">> = {
  "hall-6-and-gh-tower": { name: "Hall 6", plate: "Hall 6" },
  "girls-hall-1-gh1": { name: "GH 1", plate: "GH 1" },
  "single-bedroom-apartments-sbra": { name: "Single Bedroom Apartments", plate: "SBRA" },
};

/** "Dr. A, in charge" and "Dr. B, mess" on the Council of Wardens page are a name and what that warden looks after. */
function wardenPost(entry: string) {
  const [name, duty = ""] = entry.split(", ");
  const post = duty === "in charge" ? "Warden in charge" : duty === "faculty in charge" ? "Faculty in charge" : duty ? `${duty[0].toUpperCase()}${duty.slice(1)} warden` : "Warden";
  return { name, post };
}

export const hallPlates: HallPlate[] = halls.map(hall => ({
  id: hall.id,
  ...(special[hall.id] ?? { name: hall.heading, plate: hall.heading }),
  office: hall.lead?.phones ?? [],
  officeEmail: hall.lead && "email" in hall.lead ? hall.lead.email : undefined,
  wardens: hall.table!.rows.map(([entry, , phone, email]) => ({ ...wardenPost(entry), phone, email })),
  committee: hall.members.map(({ name, role, email, phone }) => ({ name, role: role.replace(" (HEC)", ""), email, phone })),
  term: hall.term,
  photo: (photos as Record<string, HallPhoto>)[hall.id],
  website: (websites as Record<string, string>)[hall.id],
}));

/** PDFs from the Senate's list, then documents and pages kept elsewhere. */
export const coshaDocuments = [
  ...content.documents.map(({ title, label }) => ({ label, href: documents.current.find(file => file.title === title)!.href, open: "Open PDF" })),
  ...content.links,
];
/** The tenures, oldest first, each with its latest meeting first. The PDFs are copies of the ones in data/cosha-archive, or links to Google Drive (minutes_url). A meeting whose minutes were not found has no link. */
const meetings = archive.meetings.map(({ id, term, title, topic, date, minutes_path, minutes_url }) => ({
  id,
  term: term.replace("-", "–"),
  title,
  topic,
  date,
  href: minutes_path ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${minutes_path.replace("documents/", "/documents/cosha/")}` : minutes_url,
})).sort((a, b) => a.date.localeCompare(b.date));
export const meetingsByTerm = [...new Set(meetings.map(item => item.term))].map(term => ({ term, items: meetings.filter(item => item.term === term).reverse() }));
export const cosha = content;
