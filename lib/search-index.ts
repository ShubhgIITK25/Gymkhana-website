import events from "@/content/events/content.json";
import fests from "@/content/fests/content.json";
import governance from "@/content/governance/content.json";
import cosha from "@/content/governance/cosha.json";
import initiatives from "@/content/initiatives/content.json";
import { calendar, datesOf } from "@/lib/calendar";
import { cells, clubPath, clubs, councils, typeLabels } from "@/lib/bodies";
import { cellHeads, festivalHeads, instituteSecretaries, named, presidentsMembers } from "@/lib/holders";
import { officers, roleLine, senators, term } from "@/lib/office-holders";
import { committees, nomineeBodies } from "@/lib/senate";
import { serviceBySlug, serviceSlugs } from "@/lib/services";
import { snt } from "@/lib/snt";

export type SearchEntry = { title: string; kind: string; text: string; href: string };

const page = (title: string, href: string, text: string): SearchEntry => ({ title, href, text, kind: "Page" });

const pages: SearchEntry[] = [
  page("About the Students’ Gymkhana", "/about", `${governance.about.text} Mandate, mission, motto, preamble, structure and constitution.`),
  page("Students’ Senate", "/senate", governance.senate.text),
  page("CoSHA", "/cosha", `The ${cosha.name} looks after matters that concern every hall of residence.`),
  page("President’s Office", "/presidents-office", "The President and the General Secretaries of the councils."),
  page("Leadership and office bearers", "/office-bearers", `The students who lead the Gymkhana in ${term}.`),
  page("Office bearers archive", "/office-bearers#archive", "Past Presidents, Chairpersons and General Secretaries, year by year."),
  page("Rulebooks", "/constitution", "Constitution, statutes, ordinances, Senate Manual, appendices and forms."),
  page("Gymkhana Constitution", "/constitution/full-text", "The full text of the constitution."),
  page("Statutes of the Institute", "/constitution/statutes", "The full text of the statutes."),
  page("Ordinances", "/constitution/ordinances", "The full text of the ordinances."),
  page("Senate Manual", "/constitution/senate-manual", "The full text of the Senate Manual."),
  page("Senate Rules and Procedures", "/constitution/appendix-1", "Appendix I of the Gymkhana constitution."),
  page("Financial Rules and Procedures", "/constitution/appendix-2", "Appendix II of the Gymkhana constitution."),
  page("Faculty advisors and administration", "/administration", "The Dean of Student Affairs office and its contacts."),
  page("Councils", "/councils", "The councils that run student activities."),
  page("Independent cells", "/cells", "Welfare, enterprise, journalism, outreach, policy and elections."),
  page("Clubs directory", "/clubs", "Every club, hobby group, society, team and wing."),
  page("Events", "/events", events.description),
  page("Interhall events", "/fests#interhall", "Takneek, Galaxy, Inferno, Anveshan, Riwayat and the pools."),
  page("Events calendar", "/events#calendar", "What the councils and cells have planned, month by month."),
  page("Fests and flagships", "/fests", fests.description),
  page("Initiatives", "/initiatives", initiatives.description),
  page("Freshers’ and student guide", "/guide", "An arrival checklist and what to sort out in your first weeks."),
  page("Gallery", "/gallery", "Photographs of campus, its halls and its festivals."),
  page("Hall of fame", "/hall-of-fame", "Student awards, Inter-IIT results and the General Championship."),
  page("Awards and honours", "/hall-of-fame#awards", "Gold medals, student awards and the Institute Blues."),
  page("Inter-IIT achievements", "/hall-of-fame#inter-iit", "How IIT Kanpur’s teams have done at the Inter-IIT meets."),
  page("General Championship", "/hall-of-fame#general-championship", "Pool standings in Takneek, Galaxy and Inferno, year by year."),
  page("Contacts and helplines", "/contact", "Emergency numbers, support offices and committees."),
  page("Grievances and feedback", "/grievances", "Pick the office that handles your concern."),
  page("Campus services", "/services", "Health, safety, academics and everyday services."),
  page("About this website", "/webteam", "How these pages are kept, and the web team."),
];

/** Everything the search page looks through, built from the same files as the pages themselves. */
export const searchIndex: SearchEntry[] = [
  ...pages,
  ...councils.map(council => ({ title: council.name, kind: "Council", text: council.description, href: `/${council.slug}` })),
  ...cells.map(cell => ({ title: cell.name, kind: "Cell", text: cell.description, href: `/cells#${cell.slug}` })),
  ...cells.flatMap(cell => cell.wings.map(wing => ({ title: wing.name, kind: `${cell.short} wing`, text: wing.text, href: `/cells#${cell.slug}` }))),
  ...clubs.map(club => ({ title: club.name, kind: typeLabels[club.type], text: club.description, href: clubPath(club) })),
  ...[...snt.executives, snt.advisor, ...snt.coordinators].map(person => ({ title: person.name, kind: "SnT Council", text: person.post, href: "/snt#team" })),
  ...snt.groups.flatMap(group => group.people.map(person => ({ title: person.name, kind: "SnT Council", text: `${person.post}, ${group.name}`, href: `/snt#${group.id}` }))),
  ...serviceSlugs.map(slug => ({ title: serviceBySlug(slug).title, kind: "Service", text: serviceBySlug(slug).description, href: `/services/${slug}` })),
  ...events.items.map(item => ({ title: item.title, kind: "Event", text: item.description, href: "/events" })),
  ...calendar.events.map(event => ({ title: event.title, kind: "Event", text: `${event.by}, ${datesOf(event)}`, href: `/events#${event.id}` })),
  ...fests.items.map(item => ({ title: item.title, kind: "Festival", text: item.description, href: `/fests#${item.id}` })),
  ...officers.map(person => ({ title: person.name, kind: "Office bearer", text: roleLine(person), href: "/office-bearers" })),
  ...named(presidentsMembers).map(person => ({ title: person.name, kind: "Office bearer", text: `${person.post}, ${person.unit}`, href: "/presidents-office" })),
  ...named([...cellHeads, ...festivalHeads]).map(person => ({ title: person.name, kind: "Office bearer", text: `${person.post}, ${person.unit}`, href: "/office-bearers" })),
  ...councils.filter(council => council.slug !== "snt").flatMap(council => named(instituteSecretaries(council.slug)).map(person => ({ title: person.name, kind: "Office bearer", text: `${person.post}, ${council.name}`, href: `/office-bearers#${council.slug}` }))),
  ...senators.map(person => ({ title: person.name, kind: "Senator", text: `Students’ Senate, ${term}`, href: "/senate" })),
  ...committees.map(item => ({ title: item.name, kind: item.kind === "council" ? "Standing council" : "Standing committee", text: item.about, href: `/senate#${item.id}` })),
  ...nomineeBodies.map(body => ({ title: body.short ? `${body.short}: ${body.name}` : body.name, kind: body.group === "department" ? "Departmental nominees" : body.group === "academic" ? "Academic Senate nominees" : "Students’ Senate nominees", text: body.short ? `Students who sit on the ${body.name}.` : "The full list for this session.", href: `/senate#${body.id}` })),
];
