/* eslint-disable @next/next/no-img-element -- a plain image, as on the home page */
import Image from "next/image";
import { HallOfFameArchive } from "@/components/hall-of-fame-archive";
import { Register } from "@/components/hall-of-fame-tabs";
import { CouncilScripts } from "@/components/snt-scripts";
import { OriginalFooter } from "@/components/site-footer";
import { OriginalHeader } from "@/components/site-header";
import { awards, championshipEvents, clubWins, meets, pools, seasons, sessions } from "@/lib/hall-of-fame";
import { file } from "@/lib/snt";

/** The academic year the archive opens on. */
const START = "2025–26";

const awardPanels = [
  { label: "Director’s Gold Medal", content: <Register columns={["Year", "Name", "Department"]} rows={awards.directorsGoldMedal.list.map(([name, department, year]) => [String(year), String(name), String(department)])} /> },
  { label: "President’s Gold Medal", content: <Register columns={["Year", "Name"]} rows={awards.presidentsGoldMedal.list.map(([name, year]) => [String(year), String(name)])} /> },
  { label: "Clubs and teams", content: <dl className="hf-wins">{clubWins.map(win => <div key={win.who}><dt><Image src={`/content/images/${win.logo}`} alt="" width={56} height={56} sizes="56px" />{win.who}</dt><dd>{win.text}</dd></div>)}</dl> },
];

/** Awards, Inter IIT results and the General Championship, in tabs. The records are in public/content/hall-of-fame/content.json. */
export function HallOfFame() {
  return <>
    <div className="original sa hf">
      <OriginalHeader />
      <div id="content" className="page" role="main">
        <div id="hero" className="hf-hero">
          <div className="hf-hero__photo"><img src={file("/content/images/hall-of-fame/stage-cultural-8.webp")} alt="IIT Kanpur’s performers in costume on stage" fetchPriority="high" /></div>
          <div className="hf-hero__text container">
            <p className="hf-hero__label">Achievements &amp; legacy</p>
            <h1>Hall of Fame</h1>
            <p>Celebrating the students, teams and achievements that define the spirit of IIT Kanpur.</p>
          </div>
        </div>

        <HallOfFameArchive awards={awardPanels} meets={meets} seasons={seasons} pools={pools} events={championshipEvents} sessions={sessions} start={START} />
      </div>
      <OriginalFooter />
    </div>
    <CouncilScripts />
  </>;
}
