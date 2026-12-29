import Image from "next/image";
import Link from "next/link";
import { BodiesShell } from "@/components/bodies-shell";
import { FestLink, TicketStub } from "@/components/fest-countdown";
import { FestPasses } from "@/components/fest-passes";
import { FestPhotos } from "@/components/fest-photos";
import { ArrowIcon, CompassIcon, HeartIcon } from "@/components/icons";
import { PoolBanners } from "@/components/interhall";
import { InterhallEvents } from "@/components/interhall-events";
import { LuckyDip } from "@/components/lucky-dip";
import { SenateNavigation } from "@/components/senate-navigation";
import interhall from "@/content/events/interhall.json";
import { festDraws, festHeads, festPage, fests, festTips, type Fest } from "@/lib/fests";

const sections: [string, string][] = [...fests.map(({ id, title }): [string, string] => [id, title]), ["dip", "Lucky dip"], ["interhall", "Interhall"]];

function Festival({ fest }: { fest: Fest }) {
  const heads = festHeads(fest.id);
  return <section className="senate-band fest" id={fest.id}>
    {fest.id === "udghosh" && <svg className="fest-pitch" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M600-10v720M-10 190h170v320H-10M1210 190h-170v320h170M160 290a75 75 0 0 1 0 120M1040 290a75 75 0 0 0 0 120" /><circle cx="600" cy="350" r="120" /><circle cx="600" cy="350" r="4" /></svg>}
    <FestPhotos photos={fest.photos} title={fest.title} />
    <div className="fest-copy">
      <h2><span className="fest-logo" style={{ background: fest.logoBg }}><Image src={fest.logo} alt="" width={96} height={96} /></span>{fest.title}</h2>
      <p className="fest-about">{fest.description}</p>
      <div className="fest-ticket">
        <p className="fest-when"><b>{fest.when}</b> {fest.note}</p>
        <TicketStub start={fest.start} end={fest.end} edition={fest.edition} />
      </div>
      <div className="fest-lineup" role="group" aria-label={`Some of the competitions at ${fest.title} ${fest.edition}`}>
        {fest.lineup.map((names, size) => <ul key={size} data-size={size}>{names.map(name => <li key={name}>{name}</li>)}</ul>)}
      </div>
      <div className="fest-actions">
        <FestLink {...fest} />
        <a href={fest.events} rel="noopener">See every {fest.id === "udghosh" ? "sport" : "competition"}</a>
      </div>
      {heads.length > 0 && <p className="fest-heads">Festival Coordinator{heads.length > 1 && "s"}: {heads.map((head, index) => <span key={head.name}>{index > 0 && " and "}{head.linkedin ? <a href={head.linkedin} rel="noopener">{head.name}</a> : head.name}</span>)}</p>}
    </div>
  </section>;
}

export function FestsPage() {
  return <BodiesShell title={festPage.title} description="" hideBanner>
    <div className="senate-bands fests">
      <section className="fest-hero" id="passes">
        <div className="fest-hero-copy">
          <h1>{festPage.title}</h1>
          <p>{festPage.description}</p>
          <p><a className="campus-button" href="#dip">Can’t choose? Try the lucky dip</a></p>
        </div>
        <FestPasses fests={fests} />
      </section>

      <SenateNavigation sections={sections} />
      {fests.map(fest => <Festival key={fest.id} fest={fest} />)}

      <section className="senate-band" id="dip">
        <div className="dip-heading">
          <h2>Lucky dip</h2>
          <p>Don’t know where to start? Let the page pick a competition for you. Every one of them is real.</p>
        </div>
        <LuckyDip draws={festDraws} />
      </section>

      <section className="senate-band" id="interhall">
        <h2>Interhall events</h2>
        <p className="fest-intro">{interhall.intro}</p>
        <div className="ih">
          <InterhallEvents />
          <PoolBanners />
          <p className="ih-more"><Link className="campus-button" href="/events/interhall">Open the Interhall page</Link></p>
        </div>
      </section>

      <section className="senate-band" id="before">
        <h2>Before you go</h2>
        <ol className="fest-tips">{festTips.map(tip => <li key={tip.title}><h3>{tip.title}</h3><p>{tip.text}</p></li>)}</ol>
        <aside className="fest-more" aria-label="More from campus life">
          <div className="campus-more-grid">
            <Link href="/initiatives"><HeartIcon /><span><b>Initiatives</b>Programmes that give back to the community.</span><ArrowIcon /></Link>
            <Link href="/guide"><CompassIcon /><span><b>Student guide</b>Everything you need to settle in.</span><ArrowIcon /></Link>
          </div>
        </aside>
      </section>
    </div>
  </BodiesShell>;
}
