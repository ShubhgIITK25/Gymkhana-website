import data from "@/content/governance/senate.json";
import archive from "@/data/senate-archive/meetings.json";

/** Meeting records are grouped by session in data/senate-archive/meetings.json. */
export type Seat = { officer?: string; role?: string; seat?: string; note?: string };
export type Committee = { id: string; kind: "council" | "committee"; short: string; name: string; about: string; note?: string; seats: Seat[]; invitees?: { label: string; seats: Seat[] } };
export type NomineeGroup = "academic" | "department" | "standing";
/** "short" is empty for the lists of nominees to the standing councils and committees. */
export type NomineeBody = { id: string; short: string; name: string; label: string; href: string; group: NomineeGroup };
/** Newest first. The date is when the notice went out; "meeting" is the id of its entry in the archive, which gives the agenda link. */
export type Announcement = { title: string; date: string; summary: string; meeting?: string; agenda?: string; file?: string };
type Publication = { status: string; publishedDate: string | null };
export type SenateRecord = Publication & {
  type: string;
  items?: string[];
  folder?: string;
  versions?: (Publication & { url: string | null })[];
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
/** The page lists agendas and minutes. The archive also holds notices and a resolution. */
export const meetings: readonly SenateMeeting[] = archive.map(meeting => ({
  ...meeting,
  records: meeting.records.filter(record => record.type === "Agenda" || record.type === "Minutes"),
}));
export const announcements: Announcement[] = data.announcements.map(item => ({
  ...item,
  agenda: meetings.find(meeting => meeting.id === item.meeting)?.records.find(record => record.type === "Agenda")?.folder,
}));
export const committees = data.committees as Committee[];
export const nomineeBodies: NomineeBody[] = data.nominees.map(body => ({
  ...body,
  group: body.id === "dugc" || body.id === "dpgc" ? "department" : body.short ? "academic" : "standing",
}));
export const documents = data.documents;

/** "8 August 2026". The time zone is fixed so the server and the browser print the same day. */
export const longDate = (iso: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

/** "8 Aug 2026", for the rows of the meeting archive. */
export const shortDate = (iso: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso)).replace("Sept", "Sep");

/** "3rd Regular Meeting", from "3rd (Regular) Meeting of the Students’ Senate". */
export const shortTitle = (meeting: SenateMeeting) => meeting.title.replace(/[()]/g, "").replace(" of the Students’ Senate", "");
