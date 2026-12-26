/* eslint-disable @next/next/no-img-element -- these sections are the home page's own, which use plain images */
import Link from "next/link";
import { People } from "@/components/people-cards";
import { CouncilScripts } from "@/components/snt-scripts";
import { OriginalFooter } from "@/components/site-footer";
import { OriginalHeader } from "@/components/site-header";
import about from "@/content/governance/about.json";
import governance from "@/content/governance/content.json";
import { personImage } from "@/lib/people";
import { file } from "@/lib/snt";

type Box = { title: string; sub?: string; lines: string[]; href?: string; box?: number[]; main?: boolean; then?: string };
const centre = about.chart.centre as Box[];
const sides = about.chart.sides as { title: string; items: Box[] }[];

/** Text from the content file, with **bold** words. */
const Bold = ({ children }: { children: string }) => <>{children.split("**").map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part)}</>;

/** The structure chart. Wide screens get the supplied drawing, with a link over each box; phones get the same boxes as text. */
function StructureChart() {
  const { width, height } = about.chart;
  const boxes = [...centre, ...sides.flatMap(side => side.items)].filter(item => item.href && item.box);
  const place = ([x, y, w, h]: number[]) => ({ left: `${x / width * 100}%`, top: `${y / height * 100}%`, width: `${w / width * 100}%`, height: `${h / height * 100}%` });
  const card = (item: Box, extra = "") => {
    const inside = <><b>{item.title}</b>{item.sub && <strong>{item.sub}</strong>}{item.lines.map(line => <span key={line}>{line}</span>)}</>;
    return item.href ? <Link className={`ab-box ${extra}`} href={item.href}>{inside}</Link> : <div className={`ab-box ${extra}`}>{inside}</div>;
  };
  const [advisory, body, senate, office] = centre;
  return <>
    <div className="ab-chart">
      <img src={file("/content/images/about/gymkhana-diagram.svg")} width={width} height={height} alt="Chart of the Students’ Gymkhana. The Institute Advisory Body advises the General Body of all students, which works through the Students’ Senate and the President’s Office. The MnC, GnS, SnT and AnC councils, six independent cells and three festivals connect to it. CoFA, a council of the Senate, oversees the festivals." />
      {boxes.map(item => <Link key={item.title} href={item.href!} style={place(item.box!)}><span className="u-hidden">{item.title}</span></Link>)}
    </div>
    <div className="ab-tree">
      {card(advisory)}
      <p className="ab-tree__link"><span>{advisory.then}</span></p>
      {card(body, "ab-box--main")}
      <div className="ab-tree__pair">{card(senate)}{card(office)}</div>
      {sides.map(side => <section key={side.title} className="ab-tree__side"><h3>{side.title}</h3>{side.items.map(item => <div key={item.title}>{card(item)}</div>)}</section>)}
      <p className="ab-tree__note">CoFA, a standing council of the Senate, oversees the festivals.</p>
    </div>
  </>;
}

const advisers = governance.administration.people.slice(0, 3).map(person => ({
  name: person.name, post: person.role, email: person.email, photo: personImage(person.id) ?? undefined,
  note: person.note?.split(".")[0],
}));

/** About the Students' Gymkhana, in the home page's own sections. */
export function AboutGymkhana() {
  return <>
    <div className="original sa ab">
      <OriginalHeader />
      <div id="content" className="page" role="main">
        <div id="hero" className="hero"><div className="hero__content container px-4">
          <h1 className="hero__heading">About the Gymkhana <span className="hero__institution">The student government of IIT Kanpur</span></h1>
        </div></div>

        <div className="audience-gateway"><ul className="stat-group" role="list" aria-label="The Gymkhana at a glance">
          {about.stats.map(stat => <li key={stat.label} className="stat"><span className="stat__value">{stat.value}</span><span className="stat__text">{stat.label}</span></li>)}
        </ul></div>

        <nav className="sa-jump" aria-label="On this page"><ul className="container" role="list">
          {[["#mandate", "Mandate"], ["#preamble", "Motto and preamble"], ["#structure", "Structure"], ["#institute", "With the Institute"], ["#representation", "Where we represent you"], ["#constitution", "Constitution"]].map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul></nav>

        <section className="section section--white" id="mandate" aria-labelledby="mandate-title">
          <div className="section__inner grid grid-col-12-sm align-ai-start-sm gap-5 gap-7-md container">
            <div className="section__text grid-col-span-6-sm">
              <h2 className="section__heading" id="mandate-title">Our mandate</h2>
              <div className="section__description">{about.mandate.map(text => <p key={text}><Bold>{text}</Bold></p>)}</div>
              <div className="ab-mission"><h3 className="sa-subheading">Our mission</h3><p>{about.mission}</p></div>
            </div>
            <dl className="ab-facts grid-col-span-6-sm">{about.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
          </div>
        </section>

        <section className="section section--usfgreen section--dark section--connected-lines-left section--top-desc-tint" id="preamble" aria-labelledby="preamble-title">
          <div className="section__inner grid grid-col-12-sm align-ai-center-sm gap-6 gap-7-sm container">
            <div className="ab-motto grid-col-span-4-sm">
              <h2 className="section__heading">Our motto</h2>
              <p className="ab-motto__sanskrit" lang="sa">{about.motto.sanskrit}</p>
              <p className="ab-motto__latin" lang="sa-Latn">{about.motto.latin}</p>
              <p>{about.motto.meaning}</p>
            </div>
            <blockquote className="ab-preamble grid-col-span-8-sm animate animate--slide-in">
              <h2 id="preamble-title">Preamble</h2>
              <p>{about.preamble.opening}</p>
              <ul>{about.preamble.purposes.map(purpose => <li key={purpose}>{purpose}</li>)}</ul>
              <p>{about.preamble.closing}</p>
              <p className="ab-preamble__from">Constitution of the Students’ Gymkhana</p>
            </blockquote>
          </div>
        </section>

        <section className="section section--white" id="structure" aria-labelledby="structure-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="structure-title">How it is organised</h2>
            <p className="ab-lead">Every student belongs to the General Body. The Senate and the President’s Office work for it, and the councils, cells and festivals do the rest. Choose a box to read more.</p>
            <StructureChart />
          </div>
        </section>

        <section className="section section--sand section--top-desc-solid" id="institute" aria-labelledby="institute-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="institute-title">Working with the Institute</h2>
            <p className="ab-lead">Students have a voice on the Institute’s academic, hostel and campus bodies.</p>
            <div className="ab-links" role="table" aria-label="How the Gymkhana and the Institute connect">
              <div className="ab-links__head" role="row"><span role="columnheader">Students’ Gymkhana</span><span role="columnheader" className="u-hidden">How</span><span role="columnheader">Institute administration</span></div>
              {about.institute.map(row => <div key={row.from + row.to} className="ab-link" role="row" data-back={"back" in row ? "" : undefined}>
                <div className="ab-box" role="cell"><b>{row.from}</b></div>
                <div className="ab-link__how" role="cell"><span>{row.how}</span></div>
                <div className="ab-box" role="cell"><b>{row.to}</b><span>{row.detail}</span></div>
              </div>)}
            </div>
            <ul className="link-list link-list--inline chevrons-list chevrons-list_teal ab-more" role="list"><li><Link href="/senate#nominees">What these committees are, and who sits on them</Link></li></ul>
            <h3 className="sa-subheading">Dean of Student Affairs’ office</h3>
            <p className="ab-lead">The Dean is the Gymkhana’s Chief Counsellor. Counsellors for sports, culture, technology and academics advise their own councils.</p>
            <People people={advisers} heading="h4" />
            <ul className="link-list link-list--inline chevrons-list chevrons-list_teal ab-more" role="list"><li><Link href="/administration">The whole office and its desks</Link></li></ul>
          </div>
        </section>

        <section className="section section--usfgreen section--dark section--gradient-left" id="representation" aria-labelledby="representation-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="representation-title">Where we represent you</h2>
            <ul className="ab-voices" role="list">{about.represents.map(item => <li key={item.area} className="initiatives__card animate animate--stagger animate--slide-in">
              <div className="initiatives__image"><img className="initiatives__photo" src={file(item.image)} alt={item.alt} style={{ objectPosition: item.focus }} loading="lazy" /></div>
              <div className="initiatives__content">
                <span className="initiatives__owner">{item.who}</span>
                <h3 className="initiatives__title">{item.area}</h3>
                <p>{item.text}</p>
                <Link href={item.href}>{item.link}</Link>
              </div>
            </li>)}</ul>
          </div>
        </section>

        <section className="section section--white" id="principles" aria-labelledby="principles-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="principles-title">Our principles</h2>
            <p className="ab-lead">Six rules from Chapter II of the constitution, each with its article number.</p>
            <dl className="ab-rules">{about.principles.map(rule => <div key={rule.article}><dt><span><span className="u-hidden">Article </span>{rule.article}</span>{rule.title}</dt><dd>{rule.text}</dd></div>)}</dl>
          </div>
        </section>

        <section className="section section--evergreen section--dark section--top-desc-tint" id="constitution" aria-labelledby="constitution-title">
          <div className="section__inner grid grid-col-12-sm align-ai-start-sm gap-6 gap-7-sm container">
            <div className="grid-col-span-6-sm">
              <h2 className="section__heading" id="constitution-title">The constitution</h2>
              <div className="section__description"><p>{about.constitution.text}</p></div>
              <a className="button ab-read" href={file(about.constitution.file)}>Read the constitution (PDF)</a>
            </div>
            <div className="grid-col-span-6-sm">
              <h3 className="sa-subheading ab-appendices__title">Its appendices</h3>
              <ol className="ab-appendices">{about.constitution.appendices.map((title, index) => <li key={title}><b>{String.fromCharCode(65 + index)}</b>{title}</li>)}</ol>
            </div>
          </div>
        </section>
      </div>
      <OriginalFooter />
    </div>
    <CouncilScripts />
  </>;
}
