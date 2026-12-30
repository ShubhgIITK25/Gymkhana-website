import wardens from "@/content/services/council-of-wardens.json";
import hec from "@/content/halls/hec.json";

type Member = { name: string; role: string; email?: string; phone?: string };
const members = hec.halls as Record<string, Member[]>;
/** Halls whose latest committee has not come in show the one before it. */
const earlierTerms = hec.earlierTerms as Record<string, string>;
export const halls = wardens.sections.filter(section => section.table).map(section => ({
  ...section, members: members[section.id] ?? [], term: earlierTerms[section.id] ?? hec.term,
}));
