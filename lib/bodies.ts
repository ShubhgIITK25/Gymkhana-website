import data from "@/content/bodies/content.json";

export type Council = (typeof data.councils)[number];
export type Cell = (typeof data.cells)[number];
export type Club = (typeof data.clubs)[number];
export type ClubType = keyof typeof data.types;

export const bodies = data;
export const typeLabels = data.types as Record<string, string>;
export const typePlurals: Record<string, string> = { club: "Clubs", society: "Societies", "hobby-group": "Hobby groups", team: "Teams", wing: "Wings" };
export const councils = data.councils;
export const cells = data.cells;
export const clubs = data.clubs;

export const councilBySlug = (slug: string) => councils.find(council => council.slug === slug);
export const cellBySlug = (slug: string) => cells.find(cell => cell.slug === slug);
export const clubsOf = (council: string) => clubs.filter(club => club.council === council);
export const clubFor = (council: string, slug: string) => clubs.find(club => club.council === council && club.slug === slug);
export const clubPath = (club: Club) => `/${club.council}/clubs/${club.slug}`;
export const verifiedOn = new Date(data.verifiedOn).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Some descriptions only restate the council or the type. Those read as filler in a list. */
const genericBlurb = /^(a|the) (club|team|society|wing|hobby group) (of|for)\b|^(a|the) .+ (club|team|society|wing|hobby group)\.$/i;
export const clubBlurb = (club: Club) => (genericBlurb.test(club.description.trim()) ? "" : club.description);
