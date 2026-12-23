import events from "@/content/events/content.json";

export const navigation = [
  { label: "Governance", links: [
    ["About Gymkhana", "/about"], ["Students’ Senate", "/senate"],
    ["COSHA", "/cosha"], ["President’s Office", "/presidents-office"],
    ["Office Bearers", "/office-bearers"], ["Faculty Advisors & Administration", "/administration"],
  ] },
  { label: "Bodies", links: [
    ["All Councils", "/councils"], ["Science & Technology", "/snt"],
    ["Academics & Career", "/anc"], ["Media & Culture", "/mnc"],
    ["Games & Sports", "/gns"], ["Independent Cells", "/cells"], ["Clubs & Teams", "/clubs"],
  ] },
  { label: "Campus Life", links: [
    ["Events", "/events"], ["Fests & Flagships", "/fests"],
    ["Initiatives", "/initiatives"], ["Student Guide", "/guide"], ["Gallery", "/gallery"],
  ] },
  { label: "Hall of Fame", links: [
    ["Awards & Honours", "/hall-of-fame/awards"], ["Inter-IIT Achievements", "/hall-of-fame/inter-iit"],
    ["General Championship", "/hall-of-fame/general-championship"],
  ] },
  { label: "Support & Contact", links: [
    ["Start Here", "/contact#start-here"], ["Grievances & Feedback", "/grievances"], ["Student Resources", "/guide"],
    ["Counselling Service ↗", "https://www.iitk.ac.in/counsel/"], ["Contact & Helplines", "/contact"], ["Web Team", "/webteam"],
    ["IIT Kanpur ↗", "https://www.iitk.ac.in/"],
  ] },
] as const;

export const announcements = events.items.slice(0, 3).map(item => ({
  date: item.status.toUpperCase(),
  text: `${item.title} · ${item.date}`,
  href: "/events",
}));
