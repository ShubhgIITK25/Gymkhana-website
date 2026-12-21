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
    ["Grievances & Feedback", "/grievances"], ["Student Resources", "/guide"],
    ["Counselling Service ↗", "https://www.iitk.ac.in/counsel/"], ["Contact & Helplines", "/contact"],
    ["IIT Kanpur ↗", "https://www.iitk.ac.in/"],
  ] },
] as const;

// Editorial examples supplied in the reference HTML; replace with confirmed notices.
export const announcements = [
  { date: "12 JAN", text: "Club orientation evening at the Students’ Activity Centre", href: "/events" },
  { date: "16 JAN", text: "Open meeting on campus facilities and hall life", href: "/events" },
  { date: "20 JAN", text: "Inter-hall sports registrations open", href: "/events" },
];
