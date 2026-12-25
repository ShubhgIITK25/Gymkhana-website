import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { HomeFilm } from "@/components/home-film";
import { HomeHero } from "@/components/home-hero";
import { HomeInitiatives } from "@/components/home-initiatives";
import { HomePresident } from "@/components/home-president";
import { HomePuzzle } from "@/components/home-puzzle";
import { HomeSplash } from "@/components/home-splash";
import { HomeVideos } from "@/components/home-videos";
import { ClockIcon, PinIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SlideIn } from "@/components/slide-in";
import events from "@/content/events/content.json";
import governance from "@/content/governance/content.json";
import home from "@/content/home/content.json";
import initiatives from "@/content/initiatives/content.json";
import { clubs, councils } from "@/lib/bodies";
import { officerById, term } from "@/lib/office-holders";

const stats = [
  { value: clubs.length, label: ["Clubs, Societies", "& Teams"] },
  { value: governance.hallsOfResidence.length, label: ["Residence", "Halls"] },
  { value: councils.length, label: ["Executive", "Councils"] },
  { value: governance.about.established, label: ["Year", "Established"] },
];

/** **bold** and *italic* in a line from the content file. */
const styled = (text: string) => text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, index) => <Fragment key={index}>{
  part.startsWith("**") ? <strong>{part.slice(2, -2)}</strong> : part.startsWith("*") ? <em>{part.slice(1, -1)}</em> : part
}</Fragment>);

/** The month and day of an event, or null while its date has not been announced. */
function calendarDate(text: string) {
  const [, day, month] = text.match(/^(\d{1,2}) ([A-Z][a-z]{2})[a-z]* \d{4}$/) ?? [];
  return day ? { day: day.padStart(2, "0"), month } : null;
}

export default function Home() {
  const president = officerById("president")!;
  const upcoming = events.items.filter(item => item.status !== "Past edition").slice(0, 4);
  const programmes = initiatives.items.map(({ id, title, status, description, href, linkLabel }) => ({ id, title, status, description, href, linkLabel, ...home.initiativePhotos[id as keyof typeof home.initiativePhotos] ?? { image: "/content/images/home/hero.webp", alt: "" } }));

  return <div className="home" id="top">
    <a className="skip-link" href="#content">Skip to content</a>
    <HomeSplash />
    <SiteHeader />
    <main id="content">
      <HomeHero motto={home.motto} />

      <ul className="glance" aria-label="The Gymkhana at a glance">{stats.map(({ value, label }) => <li key={label[0]}><b>{value}</b><span>{label[0]}<br />{label[1]}</span></li>)}</ul>

      <section className="section section--white overview" aria-labelledby="overview-title">
        <div className="overview__inner">
          <div className="overview__text">
            <h2 className="section__heading" id="overview-title">Overview</h2>
            {home.overview.paragraphs.map(text => <p key={text}>{styled(text)}</p>)}
            <Link className="chevron-link" href="/constitution">Read the Constitution</Link>
          </div>
          <SlideIn className="overview__photo"><Image src={home.overview.image} alt={home.overview.alt} width={960} height={720} sizes="(max-width: 768px) 92vw, 36rem" /></SlideIn>
        </div>
      </section>

      <section className="section section--green section--dark section--top-desc-tint section--councils" aria-labelledby="councils-title">
        <div className="section__inner">
          <h2 className="section__heading" id="councils-title">Councils</h2>
          <ul className="councils-grid">{home.councils.map((council, index) => <SlideIn as="li" key={council.id} delay={index * 120}>
            <article className={`council-card council-card--${council.id}`}>
              <div className="council-card__visual"><Image className="council-card__bg" src={council.image} alt={council.alt} fill sizes="(max-width: 560px) 92vw, (max-width: 768px) 46vw, 27rem" /><div className="council-card__scrim" /></div>
              <div className="council-card__content">
                <h3 className="council-card__heading">{council.title}</h3>
                <Link className="council-card__link" href={council.href}><span className="council-card__link-text">Explore <strong className="council-card__link-label">{council.label}</strong></span></Link>
              </div>
            </article>
          </SlideIn>)}</ul>
        </div>
      </section>

      <HomeFilm photos={home.filmstrip} />

      <section className="section section--white section--sac-tower" aria-labelledby="events-title">
        <Image className="sac-tower" src="/content/images/home/sac-tower-drawing.webp" alt="" width={1024} height={1536} sizes="38rem" />
        <div className="events-panel">
          <div className="events-panel__photo"><Image src={home.eventsPhoto.image} alt={home.eventsPhoto.alt} fill sizes="(max-width: 768px) 92vw, 30rem" /></div>
          <div className="events-panel__main section--dark">
            <div className="events-panel__header"><h2 className="section__heading" id="events-title">Events</h2></div>
            <ul className="events-panel__list">{upcoming.map(item => {
              const date = calendarDate(item.date);
              return <li key={item.id} className="events-panel__event">
                <span className="events-panel__date"><span className="events-panel__month">{date?.month ?? "Date"}</span> <span className="events-panel__day">{date?.day ?? "TBA"}</span></span>
                <div>
                  <h3 className="events-panel__name">{item.href.startsWith("/") ? <Link href={item.href}>{item.title}</Link> : <a href={item.href} rel="noopener noreferrer">{item.title}<span className="sr-only"> (opens another site)</span></a>}</h3>
                  <p className="events-panel__meta"><span><PinIcon />{item.venue}</span><span><ClockIcon />{item.date}</span></p>
                </div>
              </li>;
            })}</ul>
            <div className="events-panel__footer"><Link href="/events">More Events</Link><Link href="/events/interhall">Interhall Events</Link><Link href="/fests">Fests &amp; Flagships</Link></div>
          </div>
        </div>
      </section>

      <HomeInitiatives items={programmes} />
      <HomeVideos videos={home.videos} more={home.videosMore} />
      <HomePresident name={president.name} role={`${president.title}, ${president.unit} (${term})`} quote={home.presidentQuote} letter={home.presidentLetter} note={home.presidentNote}
        portrait={<Avatar id={president.id} name={president.name} sizes="17.5rem" />} />
      <HomePuzzle photos={home.puzzle} />
    </main>
    <SiteFooter />
  </div>;
}
