import data from "@/content/bodies/club-details.json";
import type { ServiceContact } from "@/lib/services";

// Kept apart from lib/bodies.ts, which the browser also loads for the club search.

/** What a club does, where and when it meets, and who to ask. Clubs with nothing published yet have no entry. */
export type ClubDetails = { about: string[]; activities: string[]; facts: [string, string][]; contacts: ServiceContact[] };

export const detailsFor = (slug: string) => (data.clubs as unknown as Record<string, ClubDetails | undefined>)[slug];
export const detailsChecked = data.checked;
