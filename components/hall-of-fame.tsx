/* eslint-disable @next/next/no-img-element -- plain images, as on the home page */
import { More, Picker, Register, Tabs } from "@/components/hall-of-fame-tabs";
import { People } from "@/components/people-cards";
import { CouncilScripts } from "@/components/snt-scripts";
import { OriginalFooter } from "@/components/site-footer";
import { OriginalHeader } from "@/components/site-header";
import { awards, championship, clubWins, culturalMeets, sportsElsewhere, sportsMeets, techMeets, type SportsMeet, type Standing, type TechMeet } from "@/lib/hall-of-fame";
import { file, type Member } from "@/lib/snt";

const ToAdd = ({ children = "To be added" }: { children?: string }) => <span className="hf-open">{children}</span>;

/** Holds the place of a whole set of results. */
function Placeholder({ title, text }: { title: string; text: string }) {
  return <div className="hf-placeholder">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0V4ZM7 5.5H4V7a3.5 3.5 0 0 0 3.4 3.5M17 5.5h3V7a3.5 3.5 0 0 1-3.4 3.5M12 14v3.5M8.5 20h7M9.5 20c0-1.6 1-2.5 2.5-2.5s2.5.9 2.5 2.5" /></svg>
    <h4>{title}</h4><p>{text}</p>
  </div>;
}

const Medal = ({ name }: { name: string }) => name ? <span className="hf-medal" data-medal={name.toLowerCase()}>{name}</span> : <ToAdd />;

/** A student's award as a card. Photos can be added later: until then the card shows initials. */
const winner = ({ name, programme, award, where, date }: (typeof awards.recent.items)[number]): Member => ({ name, post: award, note: [programme, where, date].filter(Boolean).join(" · ") });
const winners = awards.recent.items.map(winner);

function TechResults({ meet }: { meet: TechMeet }) {
  return <>
    <table className="hf-table hf-table--medals">
      <caption className="u-hidden">IIT Kanpur at {meet.name}</caption>
      <thead><tr><th scope="col">Medal</th><th scope="col">Event</th><th scope="col">Club or team</th></tr></thead>
      <tbody>
        <tr className="hf-overall"><th scope="row">Overall</th><td data-label="Event">{meet.place ? <strong>{meet.place} place</strong> : <ToAdd>Place to be added</ToAdd>}{meet.points && ` with ${meet.points} points`}</td><td data-label="Club or team">IIT Kanpur</td></tr>
        {meet.medals.map(row => <tr key={`${row.medal}-${row.event}-${row.by}`}><th scope="row"><Medal name={row.medal} /></th><td data-label="Event">{row.event || <ToAdd />}</td><td data-label="Club or team">{row.by || <ToAdd />}</td></tr>)}
      </tbody>
    </table>
    {(meet.host || meet.note) && <p className="hf-count">{[meet.host && `Hosted by ${meet.host}.`, meet.note].filter(Boolean).join(" ")}</p>}
  </>;
}

function MeetResults({ meet, kind }: { meet: SportsMeet; kind: string }) {
  if (meet.results.length === 0) return <Placeholder title={meet.name} text={`IIT Kanpur’s results at the ${kind} will be added here.`} />;
  return <table className="hf-table">
    <caption className="u-hidden">IIT Kanpur at the {kind}, {meet.name}</caption>
    <thead><tr><th scope="col">Sport</th><th scope="col">Men</th><th scope="col">Women</th></tr></thead>
    <tbody>
      <tr className="hf-overall"><th scope="row">Overall</th><td data-label="Men"><ToAdd /></td><td data-label="Women"><ToAdd /></td></tr>
      {meet.results.map(row => <tr key={row.event}><th scope="row">{row.event}</th><td data-label="Men"><Medal name={row.men} /></td><td data-label="Women"><Medal name={row.women} /></td></tr>)}
    </tbody>
  </table>;
}

const places = ["1st", "2nd", "3rd", "4th", "5th"];
function PoolTable({ standings }: { standings: Standing[] }) {
  return <table className="hf-table hf-table--pools">
    <thead><tr><th scope="col">Event</th>{places.map(place => <th key={place} scope="col">{place}</th>)}</tr></thead>
    <tbody>{standings.map((row, index) => <tr key={row.event} className={index === 0 ? "hf-overall" : undefined}>
      <th scope="row">{row.event}</th>
      {row.pools.length === 0
        ? <td colSpan={places.length}><ToAdd>Standings to be added</ToAdd></td>
        : row.pools.map((pool, place) => <td key={pool.name}><span className="hf-pool">{pool.logo && <img src={file(pool.logo)} alt="" width={56} height={56} loading="lazy" />}<span><small>{places[place]}</small>{pool.name}</span></span></td>)}
    </tr>)}</tbody>
  </table>;
}

const best = techMeets[0];
const golds = best.medals.filter(row => row.medal === "Gold").length;
const firstWithData = <T,>(list: T[], has: (item: T) => boolean) => Math.max(0, list.findIndex(has));

/** Awards, Inter-IIT results and the General Championship, on one page. The records are in public/content/hall-of-fame/content.json. */
export function HallOfFame() {
  return <>
    <div className="original sa hf">
      <OriginalHeader />
      <div id="content" className="page" role="main">
        <div id="hero" className="hero"><div className="hero__content container px-4">
          <h1 className="hero__heading">Hall of Fame <span className="hero__institution">Students&apos; Gymkhana, IIT Kanpur</span></h1>
        </div></div>

        <div className="audience-gateway"><ul className="stat-group" role="list" aria-label="Some of the records below">
          {[[best.place, `Overall at Inter IIT ${best.name}`], [golds, `Gold medals at ${best.name}`], [awards.recent.items.length, "Student awards since July 2026"], [awards.presidentsGoldMedal.list.length, "Years of President’s Gold Medals on record"]].map(([value, label]) => <li key={label} className="stat"><span className="stat__value">{value}</span><span className="stat__text">{label}</span></li>)}
        </ul></div>

        <nav className="sa-jump" aria-label="On this page"><ul className="container" role="list">
          {[["#awards", "Awards & honours"], ["#inter-iit", "Inter-IIT"], ["#general-championship", "General Championship"]].map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul></nav>

        <section className="section section--white" id="awards" aria-labelledby="awards-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="awards-title">Awards and honours</h2>
            <Tabs label="Awards" panels={[
              { label: "Student awards", content: <>
                <p className="hf-intro">Prizes, fellowships and grants won since July 2026, newest first.</p>
                <People people={winners.slice(0, 9)} />
                <More label={`Show all ${winners.length} awards`}><People people={winners.slice(9)} className="hf-rest" /></More>
              </> },
              { label: "President’s Gold Medal", content: <>
                <p className="hf-intro">Awarded at convocation. The published list runs from 1965 to 2019.</p>
                <Register columns={["Year", "Name"]} rows={awards.presidentsGoldMedal.list.map(([name, year]) => [String(year), String(name)])} missing={awards.presidentsGoldMedal.missing} search="Search the medallists" />
              </> },
              { label: "Director’s Gold Medal", content: <>
                <p className="hf-intro">Awarded at convocation. The published list runs from 1995 to 2019.</p>
                <Register columns={["Year", "Name", "Department"]} rows={awards.directorsGoldMedal.list.map(([name, department, year]) => [String(year), String(name), String(department)])} missing={awards.directorsGoldMedal.missing} search="Search the medallists" />
              </> },
              { label: "Institute Blues", content: <>
                <p className="hf-intro">The Institute’s list gives names and years only, so each sport is still to be added.</p>
                <Register columns={["Year", "Name", "Sport"]} rows={[...awards.blues.list].reverse().map(([name, year]) => [String(year), String(name), ""])} missing={awards.blues.missing} search="Search the awardees" />
              </> },
              { label: "Clubs and teams", content: <>
                <h3 className="sa-subheading hf-first">Science and Technology</h3>
                <dl className="sa-wins">{clubWins.map(win => <div key={win.who}><dt>{win.who}</dt><dd>{win.text}</dd></div>)}</dl>
                <div className="hf-pair">{["Media and Culture", "Games and Sports", "Academics and Career"].map(council => <Placeholder key={council} title={council} text="The achievements of this council’s clubs and teams will be added here." />)}</div>
              </> },
            ]} />
            <p className="hf-source">Student awards, medals and Blues are from the Dean of Academic Affairs and Physical Education pages of IIT Kanpur, checked on {awards.recent.checked}. Club and team results are from the Science and Technology Council.</p>
          </div>
        </section>

        <section className="section section--usfgreen section--dark section--connected-lines-left" id="inter-iit" aria-labelledby="inter-iit-title">
          <div className="section__inner container">
            <div className="hf-lead">
              <div>
                <h2 className="section__heading" id="inter-iit-title">Inter-IIT achievements</h2>
                <p>IIT Kanpur came <strong>{best.place} overall at {best.name}</strong> with {best.points} points and {golds} gold medals. Pick a meet to see who won what.</p>
              </div>
              <img src={file("/content/images/snt/photos/inter-iit-14.webp")} alt="Brain and Cognitive Science Club members with the trophy at Inter IIT Tech Meet 14.0" width={1000} height={750} loading="lazy" />
            </div>
            <Tabs label="Inter-IIT meets" panels={[
              { label: "Tech Meet", content: <>
                <ol className="sa-places hf-places" role="list" aria-label="IIT Kanpur’s overall place at each Tech Meet">{techMeets.filter(meet => meet.place).map(meet => <li key={meet.name} data-first={meet.place === "1st" ? "" : undefined}><b>{meet.place}</b><span>{meet.name}</span>{meet.year ? <small>{meet.year}</small> : <small>Year to be added</small>}</li>)}</ol>
                <Picker label="Tech Meet" panels={techMeets.map(meet => ({ label: meet.edition && meet.year ? `${meet.name} (${meet.year})` : meet.name, content: <TechResults meet={meet} /> }))} />
              </> },
              { label: "Sports Meet", content: <>
                <Picker label="Sports Meet" start={firstWithData(sportsMeets, meet => meet.results.length > 0)} panels={sportsMeets.map(meet => ({ label: meet.name, content: <MeetResults meet={meet} kind="Inter IIT Sports Meet" /> }))} />
                <h3 className="sa-subheading">At other sports meets</h3>
                <ul className="hf-others" role="list">{sportsElsewhere.map(item => <li key={item.text}><b>Badminton</b> {item.text}</li>)}</ul>
              </> },
              { label: "Cultural Meet", content: culturalMeets.length > 0
                ? <Picker label="Cultural Meet" panels={culturalMeets.map(meet => ({ label: meet.name, content: <MeetResults meet={meet} kind="Inter IIT Cultural Meet" /> }))} />
                : <Placeholder title="Inter IIT Cultural Meet" text="IIT Kanpur’s results at the Inter IIT Cultural Meet will be added here." /> },
            ]} />
          </div>
        </section>

        <section className="section section--sand" id="general-championship" aria-labelledby="championship-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="championship-title">General Championship</h2>
            <p className="hf-intro">Halls are grouped into pools, and the pools compete for the General Championship (GC) in Takneek, Galaxy and Inferno.</p>
            <Picker label="Year" start={firstWithData(championship, item => item.standings.some(row => row.pools.length > 0))} panels={championship.map(item => ({ label: item.year, content: <PoolTable standings={item.standings} /> }))} />
            <p className="hf-source">Takneek standings are from the Science and Technology Council.</p>
          </div>
        </section>
      </div>
      <OriginalFooter />
    </div>
    <CouncilScripts />
  </>;
}
