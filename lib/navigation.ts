import events from "@/content/events/content.json";

type NavLink = readonly [label: string, href: string];
export type NavGroup = { label: string; links: readonly NavLink[] };

/** The menu, after the single "About" link. */
export const navigation: readonly NavGroup[] = [
  { label: "Governance", links: [
    ["Students’ Senate", "/senate"], ["CoSHA", "/cosha"], ["President’s Office", "/presidents-office"],
    ["Leadership", "/office-bearers"], ["Administration", "/administration"], ["Rulebooks", "/constitution"],
  ] },
  { label: "Councils & Clubs", links: [
    ["Councils", "/councils"], ["Cells", "/cells"], ["Clubs Directory", "/clubs"],
  ] },
  { label: "Campus Life", links: [
    ["Events", "/events"], ["Fests & Flagships", "/fests"], ["Initiatives", "/initiatives"],
    ["Hall of Fame", "/hall-of-fame"], ["Student Guide", "/guide"], ["Gallery", "/gallery"],
  ] },
  { label: "Support & Contact", links: [
    ["Grievances & Feedback", "/grievances"], ["Contact & Helplines", "/contact"],
    ["Campus Services", "/services"], ["Counselling & Wellbeing", "/services/wellbeing"],
  ] },
];

export const popularSearches: readonly NavLink[] = [
  ["Clubs Directory", "/clubs"], ["Student Guide", "/guide"], ["Students’ Senate", "/senate"],
  ["Leadership", "/office-bearers"], ["Fests & Flagships", "/fests"], ["Grievances & Feedback", "/grievances"],
];

/** The Gymkhana's own pages elsewhere. */
export const socials = {
  instagram: "https://www.instagram.com/studentsgymkhana_iitk/",
  linkedin: "https://www.linkedin.com/company/students-gymkhana-iit-kanpur/",
} as const;

/** Used by the earlier home page's notice strip (components/home-interactions.tsx). */
export const announcements = events.items.slice(0, 3).map(item => ({
  date: item.status.toUpperCase(),
  text: `${item.title} · ${item.date}`,
  href: "/events",
}));
