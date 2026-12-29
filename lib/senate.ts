import data from "@/content/governance/senate.json";
import archive from "@/data/senate-archive/meetings.json";

/** Meeting records are grouped by session in data/senate-archive/meetings.json. */
export type Seat = { officer?: string; role?: string; seat?: string };
export type Committee = { id: string; kind: "council" | "committee"; short: string; name: string; about: string; note?: string; href?: string; seats: Seat[] };
export type NomineeBody = { id: string; short: string; name: string; label: string; href: string; department: boolean };
export type Announcement = { title: string; date: string; time?: string; venue?: string; file?: string };
type Publication = { status: string; publishedDate: string | null };
export type SenateRecord = Publication & {
  type: string;
  items?: string[];
  folder?: string;
  versions?: (Publication & { url: string | null })[];
  title?: string;
  minutes?: string;
};
export type SenateMeeting = {
  id: string;
  academicYear: string;
  title: string;
  meetingDate: string;
  scheduledTimeIST: string | null;
  actualStartTimeIST: string | null;
  venue: string | null;
  documented: boolean;
  continuations: { date: string; scheduledTimeIST: string; venue: string; status: string; agenda?: string }[];
  records: SenateRecord[];
  note?: string;
  related?: { title: string; meetingDate: string; publishedDate: string; url: string };
};

export const role = data.role;
export const officerDuties = data.officers;
export const meetingRules = data.meetingRules;
export const announcements = data.announcements as Announcement[];
export const meetings: readonly SenateMeeting[] = archive;
export const committees = data.committees as Committee[];
export const nomineeBodies: NomineeBody[] = data.nominees.map(body => ({
  ...body,
  department: body.id === "dugc" || body.id === "dpgc",
}));
export const documents = data.documents;

/** "8 August 2026". The time zone is fixed so the server and the browser print the same day. */
export const longDate = (iso: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
