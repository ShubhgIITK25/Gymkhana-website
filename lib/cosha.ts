import content from "@/content/governance/cosha.json";
import { halls, hecTerm } from "@/lib/halls";
import { officerById } from "@/lib/office-holders";
import { committees, documents } from "@/lib/senate";

export type HallPerson = { name: string; role: string; email?: string };
export type HallRole = "president" | "mess" | "maintenance" | "finance" | "sports";
/** One plate on the board. "plate" is the large mark on it and "over" the small word above. */
export type HallPlate = {
  id: string; name: string; plate: string; over: string;
  office: string[];
  warden: { name: string; department: string; phone: string; email: string };
  people: Record<HallRole, HallPerson[]>;
  members: number;
  photo?: { src: string; alt: string; focus?: string };
};

const roleOf = (role: string): HallRole | null =>
  /^president/i.test(role) ? "president"
  : /mess/i.test(role) ? "mess"
  : /maintenance/i.test(role) ? "maintenance"
  : /finance|account/i.test(role) ? "finance"
  : /sports/i.test(role) ? "sports" : null;

const special: Record<string, Pick<HallPlate, "name" | "plate" | "over">> = {
  "hall-6-and-gh-tower": { name: "Hall 6 and GH Tower", plate: "6", over: "Hall, GH Tower" },
  "girls-hall-1-gh1": { name: "Girls’ Hall 1", plate: "GH1", over: "Girls’ Hall" },
  "single-bedroom-apartments-sbra": { name: "Single Bedroom Apartments", plate: "SBRA", over: "Flats" },
};

export const hallPlates: HallPlate[] = halls.map(hall => {
  const people: HallPlate["people"] = { president: [], mess: [], maintenance: [], finance: [], sports: [] };
  for (const { name, role, email } of hall.members) {
    const group = roleOf(role);
    if (group) people[group].push({ name, role, email });
  }
  // The first row of each table is the warden in charge.
  const [name, department, phone, email] = hall.table!.rows[0];
  return {
    id: hall.id,
    ...(special[hall.id] ?? { name: hall.heading, plate: hall.heading.replace("Hall ", ""), over: "Hall" }),
    office: hall.lead?.phones ?? [],
    warden: { name: name.replace(", in charge", ""), department, phone, email },
    people,
    members: hall.members.length,
    photo: hall.details?.image ? { src: hall.details.image, alt: hall.details.imageAlt ?? "", focus: hall.details.imageFocus } : undefined,
  };
});

/** Members come from the Senate's list, so both pages always agree. */
const council = committees.find(committee => committee.id === "cosha")!;
export const officeSeats = council.seats.filter(seat => seat.officer).map(seat => ({
  role: seat.officer === "senate-chairperson" ? "Member" : seat.role!.replace("Ex-officio ", ""),
  name: officerById(seat.officer!)?.name || "To be updated",
  post: seat.officer === "senate-chairperson" ? "Chairperson, Students’ Senate" : seat.note!.replace(/^Ex-officio /, ""),
}));
export const invitees = council.invitees!.seats;

export const coshaDocuments = content.documents.map(item => ({ ...item, href: documents.current.find(file => file.title === item.title)!.href }));
export const cosha = content;
export const committeeTerm = hecTerm;
