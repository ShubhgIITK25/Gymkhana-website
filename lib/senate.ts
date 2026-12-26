import data from "@/content/governance/senate.json";

/** The Senate page’s committees, nominees and records. All of it lives in public/content/governance/senate.json. */
export type Seat = { officer?: string; role?: string; seat?: string };
export type Committee = { id: string; kind: "council" | "committee"; short: string; name: string; about: string; note?: string; href?: string; seats: Seat[] };
export type NomineeBody = { id: string; short: string; name: string; label: string; href: string };
export type Announcement = { title: string; date: string; time?: string; venue?: string; file?: string };
export type SenateRecord = { id: string; session: string; type: "Agenda" | "Minutes" | "Resolution"; title: string; date: string; status?: string; file?: string };

export const role = data.role;
export const officerDuties = data.officers;
export const meetingRules = data.meetingRules;
export const announcements = data.announcements as Announcement[];
export const records = data.records as SenateRecord[];
export const committees = data.committees as Committee[];
export const nomineeBodies = data.nominees as NomineeBody[];
export const documents = data.documents;

/** "8 August 2026". The time zone is fixed so the server and the browser print the same day. */
export const longDate = (iso: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
