/* eslint-disable @next/next/no-img-element -- these sections are the home page's own, which use plain images */
import Link from "next/link";
import { CouncilScripts, OpenAll } from "@/components/snt-scripts";
import { OriginalFooter } from "@/components/site-footer";
import { OriginalHeader } from "@/components/site-header";
import interhall from "@/content/events/interhall.json";
import { file, groupKinds, snt, type Group, type Member, type SiteLink } from "@/lib/snt";

const External = ({ link, children }: { link: SiteLink; children?: React.ReactNode }) =>
  <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}{children}<span className="u-hidden"> (opens another site)</span></a>;

/** Photo, post, name, email and profiles. A person without a photo gets their initials. */
function Person({ person, heading: Heading = "h3" }: { person: Member; heading?: "h3" | "h4" | "h5" }) {
  const initials = person.name.split(" ").map(word => word[0]).join("").slice(0, 2);
  return <article className="sa-person">
    {person.photo
      ? <img className="sa-person__photo" src={file(person.photo)} alt="" width={320} height={400} loading="lazy" />
      : <span className="sa-person__photo sa-person__photo--none" aria-hidden="true">{initials}</span>}
    <div className="sa-person__body">
      {person.post && <span className="sa-person__post">{person.post}</span>}
      <Heading className="sa-person__name">{person.name}</Heading>
      {person.email && <a className="sa-person__email" href={`mailto:${person.email}`}>{person.email}</a>}
      {person.links && <ul className="sa-person__links" role="list">{person.links.map(link => <li key={link.label}><External link={link}><span className="u-hidden">, {person.name}</span></External></li>)}</ul>}
    </div>
  </article>;
}

const People = ({ people, className = "", heading, slide = false }: { people: readonly Member[]; className?: string; heading?: "h3" | "h4" | "h5"; slide?: boolean }) =>
  <ul className={`sa-people ${className}`} role="list">{people.map(person => <li key={person.name} className={slide ? "animate animate--slide-in" : undefined}><Person person={person} heading={heading} /></li>)}</ul>;

/** One club, society or team: a row that opens to show what it does and who runs it. */
function GroupRow({ group, open }: { group: Group; open: boolean }) {
  // When everyone holds the same post, the heading says it once instead of every card.
  const [{ post }] = group.people;
  const same = group.people.every(person => person.post === post);
  return <details className="sa-group" id={group.id} open={open}>
    <summary className="sa-group__bar">
      <img className="sa-group__logo" src={file(group.logo)} alt="" width={192} height={192} loading="lazy" />
      <span className="sa-group__title"><h4 className="sa-group__name">{group.name}</h4><span className="sa-group__names">{group.people.map(person => person.name).join(", ")}</span></span>
      {group.since && <span className="sa-group__since">Since {group.since.slice(0, 4)}</span>}
    </summary>
    <div className="sa-group__panel">
      <div className="sa-group__about">
        <img src={file(group.photo)} alt={group.alt} width={900} height={600} loading="lazy" />
        <p>{group.about}</p>
        {group.since && group.since.length > 4 && <p className="sa-group__note">Established {group.since}.</p>}
        {(group.links || group.page) && <ul className="link-list link-list--inline chevrons-list chevrons-list_teal" role="list">
          {group.page && <li><Link href={group.page}>More about the club</Link></li>}
          {group.links?.map(link => <li key={link.label}><External link={link}><span className="u-hidden">, {group.name}</span></External></li>)}
        </ul>}
      </div>
      <div className="sa-group__people">
        <h5 className="sa-group__heading">{same ? `${post}s` : "Who runs it"}</h5>
        <People people={same ? group.people.map(person => ({ ...person, post: "" })) : group.people} heading="h5" />
      </div>
    </div>
  </details>;
}

const poolLogo = (name: string) => interhall.pools.find(pool => pool.name === name)?.logo;

/** The home page's filmstrip, with the council's photographs. */
function Filmstrip() {
  return <section className="section section--sand section--top-desc-solid section--bottom-desc-solid film-gallery" aria-label="Photographs from the council">
    <div className="film-gallery__inner"><div id="film-gallery-reel" className="film-gallery__edge"><div className="film-gallery__reel"><div className="film-gallery__track">
      <div className="film-gallery__frames">{snt.gallery.map(photo => <a key={photo.src} className="film-gallery__frame" href={file(photo.src)}><img src={file(photo.src)} alt={photo.alt} loading="lazy" /></a>)}</div>
    </div></div></div></div>
    <dialog className="film-gallery__viewer" aria-label="Council photo gallery">
      <button type="button" className="film-gallery__viewer-button film-gallery__viewer-close" aria-label="Close" data-autofocus=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
      <button type="button" className="film-gallery__viewer-button film-gallery__viewer-prev" data-film-step="-1" aria-label="Previous"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></button>
      <button type="button" className="film-gallery__viewer-button film-gallery__viewer-next" data-film-step="1" aria-label="Next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button>
      <div className="film-gallery__stage"><img className="film-gallery__photo" alt="" /></div>
      <div className="film-gallery__thumbnails"><div className="film-gallery__thumb-list" role="group" aria-label="Select photo"></div></div>
    </dialog>
  </section>;
}

/** About the Science and Technology Council, in the home page's own sections. */
export function SntAbout() {
  const [best] = snt.interIit;
  return <>
    <div className="original sa">
      <OriginalHeader />
      <div id="content" className="page" role="main">
        <div id="hero" className="hero"><div className="hero__content container px-4">
          <h1 className="hero__heading">{snt.name} <span className="hero__institution">Students&apos; Gymkhana, IIT Kanpur</span></h1>
          <div className="hero__divider" aria-hidden="true"><span className="hero__divider-mark"></span></div>
          <p className="hero__motto"><span className="hero__motto-static">{snt.motto}</span></p>
        </div></div>

        <div className="audience-gateway"><ul className="stat-group" role="list" aria-label="The council at a glance">
          {snt.stats.map(stat => <li key={stat.label} className="stat"><span className="stat__value">{stat.value}</span><span className="stat__text">{stat.label}</span></li>)}
        </ul></div>

        <nav className="sa-jump" aria-label="On this page"><ul className="container" role="list">
          {[["#about", "About"], ["#team", "Council team"], ["#clubs", "Clubs and coordinators"], ["#takneek", "Takneek"], ["#results", "Results"], ["#upcoming", "Coming up"]].map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul></nav>

        <section className="section section--white sa-overview" id="about" aria-labelledby="about-title">
          <div className="section__inner section__inner--small grid grid-col-12-sm align-ai-start-sm gap-5 gap-7-md container">
            <div className="section__text grid-col-span-6-sm">
              <h2 className="section__heading" id="about-title">About the council</h2>
              <div className="section__description">{snt.overview.map(text => <p key={text}>{text}</p>)}</div>
              <div className="section__cta"><ul className="link-list link-list--inline chevrons-list chevrons-list_teal" role="list">{snt.links.map(link => <li key={link.label}><External link={link} /></li>)}</ul></div>
            </div>
            <div className="section__media overview-photo card card__image sa-rocket grid-col-span-6-sm animate animate--slide-in">
              <img className="section__media-image" src={file("/content/images/snt/photos/rocket.webp")} alt="Prometheus, a rocket built by IITK RaSET, in front of the P. K. Kelkar Library" loading="lazy" />
            </div>
          </div>
          <div className="container sa-mission"><h3 className="sa-subheading">Our mission</h3><p>{snt.mission}</p></div>
        </section>

        <section className="section section--usfgreen section--dark section--connected-lines-left section--top-desc-tint section--councils" id="team" aria-labelledby="team-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="team-title">Council team {snt.term.replace("-", "–")}</h2>
            <People className="sa-people--leads" people={[...snt.executives, snt.advisor]} slide />
            <h3 className="sa-subheading">Council coordinators</h3>
            <People people={snt.coordinators} heading="h4" slide />
          </div>
        </section>

        <Filmstrip />

        <section className="section section--white" id="clubs" aria-labelledby="clubs-title">
          <div className="section__inner container">
            <div className="sa-head">
              <h2 className="section__heading" id="clubs-title">Clubs and coordinators</h2>
              <OpenAll list="club-list" />
            </div>
            <div id="club-list">{groupKinds.map((kind, index) => {
              const groups = snt.groups.filter(group => group.type === kind.type);
              return <div key={kind.type} className="sa-kind">
                <h3 className="sa-subheading sa-kind__title">{kind.title} <span>{groups.length}</span></h3>
                <div className="sa-kind__list">{groups.map((group, place) => <GroupRow key={group.id} group={group} open={index === 0 && place === 0} />)}</div>
              </div>;
            })}</div>
          </div>
        </section>

        <section className="section section--evergreen section--dark section--top-desc-tint" id="takneek" aria-labelledby="takneek-title">
          <div className="section__inner grid grid-col-12-sm gap-6 gap-7-sm container sa-takneek">
            <div className="grid-col-span-4-sm"><img className="sa-takneek__poster" src={file("/content/images/snt/photos/takneek-2026.webp")} alt="Takneek 2026 poster: Innovate. Compete. Inspire." width={1000} height={1000} loading="lazy" /></div>
            <div className="grid-col-span-8-sm">
              <h2 className="section__heading" id="takneek-title">Takneek</h2>
              <div className="section__description"><p>{snt.takneek.text}</p></div>
              <h3 className="sa-subheading">Pool standings</h3>
              {snt.takneek.standings.map(row => <div key={row.year} className="sa-standing">
                <h4>{row.year}</h4>
                <ol role="list">{row.pools.map((pool, index) => <li key={pool}><span className="sa-standing__logo">{poolLogo(pool) && <img src={file(poolLogo(pool)!)} alt="" loading="lazy" />}</span><b>{index + 1}</b> {pool}</li>)}</ol>
              </div>)}
            </div>
          </div>
        </section>

        <section className="section section--white" id="results" aria-labelledby="results-title">
          <div className="section__inner container">
            <div className="grid grid-col-12-sm align-ai-center-sm gap-5 gap-7-md">
              <div className="grid-col-span-6-sm">
                <h2 className="section__heading" id="results-title">Inter IIT Tech Meet</h2>
                <div className="section__description">
                  <p>IIT Kanpur came <strong>{best.place} overall at Tech Meet {best.edition}</strong> with {snt.medals.points} points, winning <strong>{snt.medals.gold.length} gold medals</strong> ({snt.medals.gold.join(", ")}) and <strong>{snt.medals.silver.length} silver</strong> ({snt.medals.silver.join(", ")}).</p>
                  <p>At Tech Meet 14.0, held at IIT Patna in December 2025, it came {snt.interIit[1].place} with {snt.medals14.gold} gold, {snt.medals14.silver} silver and {snt.medals14.bronze} bronze medals.</p>
                </div>
              </div>
              <div className="section__media overview-photo card card__image grid-col-span-6-sm animate animate--slide-in"><img className="section__media-image" src={file("/content/images/snt/photos/inter-iit-14.webp")} alt="Brain and Cognitive Science Club members with the trophy at Inter IIT Tech Meet 14.0" loading="lazy" /></div>
            </div>
            <ol className="sa-places" role="list" aria-label="IIT Kanpur’s overall place at each Tech Meet">{snt.interIit.map(meet => <li key={meet.edition} data-first={meet.place === "1st" ? "" : undefined}><b>{meet.place}</b><span>Tech Meet {meet.edition}</span>{meet.year && <small>{meet.year}</small>}</li>)}</ol>
            <h3 className="sa-subheading">Other achievements</h3>
            <dl className="sa-wins">{snt.achievements.map(win => <div key={win.who}><dt>{win.who}</dt><dd>{win.text}</dd></div>)}</dl>
          </div>
        </section>

        <section className="section section--usfgreen section--dark section--gradient-left" aria-labelledby="work-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="work-title">Initiatives and flagship events</h2>
            <div className="sa-work">
              <div><h3 className="sa-subheading">Initiatives</h3><ul role="list">{snt.initiatives.map(item => <li key={item.title}><h4>{item.title}</h4><p>{item.text}</p></li>)}</ul></div>
              <div><h3 className="sa-subheading">Flagship events</h3><ul role="list">{snt.flagships.map(item => <li key={item.title}><span className="sa-person__post">{item.by}</span><h4>{item.title}</h4><p>{item.text} <em>{item.when}.</em></p></li>)}</ul></div>
            </div>
          </div>
        </section>

        <section className="section section--white" id="upcoming" aria-labelledby="upcoming-title">
          <svg width={0} height={0} aria-hidden="true" className="events-panel__icons"><symbol id="events-icon-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></symbol></svg>
          <div className="section__inner container">
            <div className="events-panel sa-events"><div className="events-panel__main section--dark">
              <div className="events-panel__header"><h2 className="section__heading" id="upcoming-title">Coming up</h2></div>
              <p className="sa-events__note">Planned dates for December 2026 to April 2027. Check with the organisers before you go.</p>
              <ul className="events-panel__list">{snt.upcoming.map(event => <li key={event.name} className="events-panel__event">
                <span className="events-panel__date"><span className="events-panel__month">{event.month}</span>{event.day && <> <span className="events-panel__day">{event.day}</span></>}</span>
                <div><h3 className="events-panel__name">{event.name}</h3><p className="events-panel__meta"><span>{event.by}</span>{event.when && <span><svg aria-hidden="true"><use href="#events-icon-clock" /></svg>{event.when}</span>}</p></div>
              </li>)}</ul>
            </div></div>
          </div>
        </section>

        <section className="section section--sand" aria-labelledby="past-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="past-title">Past secretaries</h2>
            {snt.past.map(year => <div key={year.term} className="sa-past"><h3 className="sa-subheading">{year.term.replace("-", "–")}</h3><People className="sa-people--past" people={year.people} heading="h4" /></div>)}
          </div>
        </section>
      </div>
      <OriginalFooter />
    </div>
    <CouncilScripts />
  </>;
}
