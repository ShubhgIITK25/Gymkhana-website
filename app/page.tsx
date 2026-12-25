import { HomeScripts } from "@/components/home-scripts";
import { InlineScript } from "@/components/inline-script";
import { OriginalHome, type HomeEvent, type HomeInitiative } from "@/components/original-home";
import { OriginalFooter } from "@/components/site-footer";
import { OriginalHeader } from "@/components/site-header";
import events from "@/content/events/content.json";
import governance from "@/content/governance/content.json";
import home from "@/content/home/content.json";
import initiatives from "@/content/initiatives/content.json";
import { clubs, councils } from "@/lib/bodies";
import { officerById, term } from "@/lib/office-holders";
import { asset } from "@/lib/original-assets";
import { splashScript } from "@/lib/original-scripts";
import { personImage } from "@/lib/people";

const stats = [
  { value: clubs.length, label: ["Clubs, Societies", "& Teams"] },
  { value: governance.hallsOfResidence.length, label: ["Residence", "Halls"] },
  { value: councils.length, label: ["Executive", "Councils"] },
  { value: governance.about.established, label: ["Year", "Established"] },
] as const;

/** The four coming events. Until a date is announced, the date tile says so. */
const upcoming: HomeEvent[] = events.items.filter(item => item.status !== "Past edition").slice(0, 4).map(({ id, title, venue, date }) => {
  const [, day, month] = date.match(/^(\d{1,2}) ([A-Z][a-z]{2})[a-z]* \d{4}$/) ?? [];
  return { id, title, venue, date, month: month ?? "Date", day: day?.padStart(2, "0") ?? "TBA" };
});

/** The photographs on the initiative cards, in the order usf_homepage.html has them. */
const pictures = [
  { image: "tower.jpg", alt: "The SAC Tower lit against a dark sky" }, { image: "ANCUG.jpg", alt: "Students working around a table" },
  { image: "Home.webp", alt: "Trees and landscaped grounds at IIT Kanpur" }, { image: "ANCPG.jpg", alt: "People working together in a campus lab" },
];
const programmes: HomeInitiative[] = initiatives.items.slice(0, pictures.length).map(({ id, title, status, description }, index) => ({ id, title, owner: status, summary: description, ...pictures[index] }));

export default function Home() {
  const president = officerById("president")!;
  const photo = personImage(president.id);
  const role = `${president.title}, Students' Gymkhana (${term.replace("-", "–")})`;
  return <>
    <a className="skip-link" href="#content">Skip to content</a>
    <div className="original">
      <dialog id="gymkhana-splash" className="gymkhana-splash" aria-label="Students' Gymkhana IIT Kanpur" suppressHydrationWarning>
        {/* eslint-disable-next-line @next/next/no-img-element -- as in usf_homepage.html */}
        <img className="gymkhana-splash__logo" src={asset("Hand-lettered IIT Kanpur Gymkhana logo.png")} alt="Students' Gymkhana IIT Kanpur" width={1254} height={1254} loading="lazy" />
      </dialog>
      <InlineScript html={splashScript} />
      <OriginalHeader />
      <OriginalHome stats={stats} events={upcoming} initiatives={programmes} portrait={photo && `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${photo}`}
        president={{ name: president.name, role: home.presidentNote ? `${role} · Sample text` : role, note: home.presidentNote }} />
      <OriginalFooter />
    </div>
    <HomeScripts />
  </>;
}
