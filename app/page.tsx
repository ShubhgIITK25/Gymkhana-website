import Link from "next/link";
import Image from "next/image";
import { Navigation, NewsStrip } from "@/components/home-interactions";
import { CouncilCards } from "@/components/council-cards";
import { CampusMedia, StatusBadge } from "@/components/campus-media";
import { SiteFooter } from "@/components/site-footer";
import { ArrowIcon, BookIcon, CalendarIcon, ChatIcon, ClockIcon, CompassIcon, ExternalIcon, HeartIcon, ImageIcon, MailIcon, PinIcon, SparkIcon, UsersIcon } from "@/components/icons";
import homeContent from "@/content/home/content.json";
import eventsContent from "@/content/events/content.json";
import councils from "@/content/councils/content.json";
import fests from "@/content/fests/content.json";
import initiatives from "@/content/initiatives/content.json";
import guide from "@/content/guide/content.json";
import gallery from "@/content/gallery/content.json";

const quickActions = [
  { href: "/grievances", title: "Grievances & feedback", text: "Raise a concern or share an idea.", Icon: ChatIcon },
  { href: "/guide", title: "Student guide", text: "Settle in with official resources.", Icon: CompassIcon },
  { href: "/events", title: "Campus calendar", text: "See what’s on and what’s next.", Icon: CalendarIcon },
  { href: "/contact", title: "Contact & helplines", text: "Reach the right people quickly.", Icon: UsersIcon },
];

const stats = [
  { value: councils.length, label: "Student councils" },
  { value: fests.items.length, label: "Flagship festivals" },
  { value: initiatives.items.length, label: "Community programmes" },
  { value: guide.items.length, label: "Official resources" },
];

const campusLife = [
  { href: "/events", title: "Events", text: "Announced editions, recurring activities and highlights.", image: "/content/gallery/images/antaragni.jpg", fit: "contain", Icon: CalendarIcon, size: "wide" },
  { href: "/fests", title: "Fests & flagships", text: "Antaragni, Techkriti and Udghosh.", image: "/content/gallery/images/techkriti.jpg", fit: "contain", Icon: SparkIcon, size: "wide" },
  { href: "/initiatives", title: "Initiatives", text: "Programmes that give back.", image: "/content/gallery/images/prayas.png", fit: "cover", Icon: HeartIcon, size: "third" },
  { href: "/guide", title: "Student guide", text: "Everything for your first weeks.", image: "/content/gallery/images/halls.jpg", fit: "cover", Icon: CompassIcon, size: "third" },
  { href: "/gallery", title: "Gallery", text: `${gallery.items.length} photographs from campus.`, image: "/content/gallery/images/sports.jpg", fit: "cover", Icon: ImageIcon, size: "third" },
] as const;

const everyday = [
  { href: "https://webmail.iitk.ac.in/", title: "Webmail", text: "Institute email", Icon: MailIcon },
  { href: "https://www.iitk.ac.in/pkklib/", title: "Library", text: "P. K. Kelkar Library", Icon: BookIcon },
  { href: "https://www.iitk.ac.in/counsel/", title: "Counselling", text: "Student support", Icon: ChatIcon },
  { href: "https://students.iitk.ac.in/", title: "Student portal", text: "Academic services", Icon: UsersIcon },
];

export default function Home() {
  const upcoming = eventsContent.items.slice(0, 3);
  return (<>
<a className="skip-link" href="#content">Skip to content</a>

<header id="top">
<Link className="brand" href="/"><svg viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="28" cy="28" r="26"/><path d="M10 23L28 13 46 23H10ZM13 40H43M16 36H40M18 25V36M25 25V36M31 25V36M38 25V36"/></svg><span>Students’ Gymkhana<small>IIT Kanpur</small></span></Link>
<div><span className="tag">Students’ Gymkhana</span><h1>Welcome to <em>IITK</em></h1>
<div className="hero-cta"><Link className="hero-cta-primary" href="/events">Explore campus life<ArrowIcon /></Link><a className="hero-cta-secondary" href="#councils">Meet the councils</a></div></div>
<div className="row"><a href="#news"><span className="down">↓</span> Scroll to explore</a><span><PinIcon className="pin" /> {homeContent.heroLocation}</span></div>
</header>
<Navigation />
<NewsStrip />

<div className="quick-access" role="region" aria-label="Quick actions">
{quickActions.map(({ href, title, text, Icon }) => <Link key={href} href={href}><Icon /><span><b>{title}</b>{text}</span><ArrowIcon className="quick-arrow" /></Link>)}
</div>

<main id="content" className="home-content">
<section id="message"><div className="president-card"><div className="president-portrait"><Image src={homeContent.presidentImage} alt="Illustrated portrait of the Students’ Gymkhana president" width={720} height={840} /></div><div className="president-copy"><span className="tag">From the president</span><h2>President’s<br />message</h2><blockquote>“{homeContent.presidentQuote}”<p>{homeContent.presidentBody}</p><cite>President, Students’ Gymkhana</cite><br /><Link className="section-link" href="/presidents-office">Read full message →</Link></blockquote></div></div></section>

<section className="hx-stats" aria-label="The Gymkhana at a glance"><dl>{stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl></section>

<section id="councils"><span className="tag">Student bodies</span><h2>Explore our councils</h2><Link className="section-link" href="/councils">View all councils →</Link>
<CouncilCards /></section>

<section id="campus-life" className="hx-section">
<div className="hx-head"><div><span className="hx-eyebrow">Beyond the classroom</span><h2>Campus life</h2></div><p>Festivals, programmes, guides and photographs — everything that makes IIT Kanpur more than lectures.</p></div>
<div className="hx-bento">
{campusLife.map(({ href, title, text, image, fit, Icon, size }) => <Link key={href} href={href} className="hx-tile" data-size={size}>
<CampusMedia src={image} fit={fit} sizes="(max-width: 800px) 90vw, 33vw" label={title} />
<span className="hx-tile-copy"><Icon /><b>{title}</b><small>{text}</small></span><ArrowIcon className="hx-tile-arrow" />
</Link>)}
</div>
</section>

<section id="whats-on" className="hx-section hx-events">
<div className="hx-head"><div><span className="hx-eyebrow">Campus calendar</span><h2>What’s on</h2></div><Link className="hx-link" href="/events">View all events<ArrowIcon /></Link></div>
<div className="hx-event-grid">
{upcoming.map(event => <article key={event.id} className="hx-event">
<div className="hx-event-image"><CampusMedia src={event.image} alt={event.imageAlt} fit={(event as { imageFit?: "cover" | "contain" }).imageFit} sizes="(max-width: 800px) 90vw, 30vw" label={event.title} /></div>
<div className="hx-event-body"><div className="hx-event-meta"><span>{event.category}</span><StatusBadge status={event.status} /></div>
<h3>{event.title}</h3><p>{event.description}</p>
<p className="hx-event-date"><ClockIcon />{event.date}</p>
<a href={event.source} rel="noopener noreferrer">Official details<ExternalIcon /></a></div>
</article>)}
</div>
<div className="hx-everyday"><h3>Everyday links</h3><div>{everyday.map(({ href, title, text, Icon }) => <a key={href} href={href} rel="noopener noreferrer"><Icon /><span><b>{title}</b>{text}</span><ExternalIcon className="hx-ext" /></a>)}</div></div>
</section>
</main>
<SiteFooter note={<>Demo theme · Sample events, announcements and president’s message · <a href="https://www.iitk.ac.in/data/media/service-library.jpg" rel="noopener noreferrer">Library photograph courtesy of IIT Kanpur</a></>} />
</>);
}
