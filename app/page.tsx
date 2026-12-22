import Link from "next/link";
import Image from "next/image";
import { Avatar } from "@/components/avatar";
import { Navigation } from "@/components/home-interactions";
import { HomeOpening } from "@/components/home-opening";
import { GallerySlider, type SliderPhoto } from "@/components/gallery-slider";
import slider from "@/content/home/slider.json";
import { SiteFooter } from "@/components/site-footer";
import { ArrowIcon, BookIcon, ChatIcon, ExternalIcon, MailIcon, UsersIcon } from "@/components/icons";
import homeContent from "@/content/home/content.json";
import governance from "@/content/governance/content.json";
import { bodies, clubFor, clubsOf } from "@/lib/bodies";
import { themeFor } from "@/lib/council-themes";

/** Three real groups shown on each council block (club slugs). Names come from bodies/content.json. */
const councilExamples: Record<string, string[]> = {
  snt: ["robotics-club", "pclub", "astronomy-club"],
  mnc: ["music-club", "dramatics-club", "photography-club"],
  gns: ["football", "chess-club", "cricket"],
  anc: ["ug-academics-wing", "research-wing", "career-development-wing"],
};
import councils from "@/content/councils/content.json";
import fests from "@/content/fests/content.json";
import initiatives from "@/content/initiatives/content.json";
import guide from "@/content/guide/content.json";

const startHere = [
  { href: "/grievances", title: "Raise a concern", text: "Send feedback or a grievance to the Gymkhana." },
  { href: "/guide", title: "Settle in", text: `${guide.items.length} official resources for your first weeks.` },
  { href: "/events", title: "See what’s on", text: "Festivals and recurring activities, with their sources." },
  { href: "/contact", title: "Find a person", text: "Contacts and helplines for students." },
];

const everyday = [
  { href: "https://webmail.iitk.ac.in/", title: "Webmail", text: "Institute email", Icon: MailIcon },
  { href: "https://www.iitk.ac.in/pkklib/", title: "Library", text: "P. K. Kelkar Library", Icon: BookIcon },
  { href: "https://www.iitk.ac.in/counsel/", title: "Counselling", text: "Student support", Icon: ChatIcon },
  { href: "https://students.iitk.ac.in/", title: "Student portal", text: "Academic services", Icon: UsersIcon },
];



export default function Home() {
  return (<div className="hm">
<a className="skip-link" href="#content">Skip to content</a>
<Navigation />

<main id="content">
<HomeOpening councilCount={councils.length} festivalCount={fests.items.length} clubCount={bodies.clubs.length} established={governance.about.established} />

<section id="hm-next" className="hm-sec hm-start" aria-labelledby="hm-start-h">
<h2 id="hm-start-h">Start here</h2>
<ul>{startHere.map(item => <li key={item.href}><Link href={item.href}><b>{item.title}</b><span>{item.text}</span></Link></li>)}</ul>
</section>

<section className="hm-sec hm-programme hm-fests" aria-labelledby="hm-fests-h">
<div className="hm-fests-head"><h2 id="hm-fests-h">Three festivals each year</h2><p>{fests.description}</p></div>
<ul>{fests.items.map(fest => <li key={fest.id}>
<div className="hm-mark"><Image src={fest.image} alt={fest.imageAlt} width={960} height={640} sizes="(max-width: 900px) 90vw, 30vw" />
<span className="hm-fest-logo" style={{ background: fest.logoBg }}><Image src={fest.logo} alt={`${fest.title} logo`} width={160} height={160} sizes="80px" /></span></div>
<h3>{fest.title}</h3><p className="hm-fest-date">{fest.date}</p><p>{fest.description}</p>
<a href={fest.href} rel="noopener noreferrer">{fest.linkLabel}<ExternalIcon className="hm-ext" /></a>
</li>)}</ul>
</section>

<section className="hm-sec hm-gallery" aria-labelledby="hm-gallery-h">
<div className="hm-gallery-head"><h2 id="hm-gallery-h">Life at IITK</h2><p>Photographs of festivals, halls and playing fields.</p></div>
<div className="campus-page hm-slider-host"><GallerySlider items={slider.items as SliderPhoto[]} label="Life at IITK photographs" /></div>
</section>

<section className="hm-sec hm-bodies" aria-labelledby="hm-bodies-h">
<div className="hm-bodies-head"><h2 id="hm-bodies-h">Four councils run student activities</h2><p>Pick the one that matches what you like to do, then ask about its clubs and teams.</p></div>
<ul>{councils.map(council => {
  const slug = council.href.replace("/", "");
  const photo = themeFor(slug)?.hero;
  const examples = (councilExamples[slug] ?? []).map(id => clubFor(slug, id)?.name).filter(Boolean);
  return <li key={council.id} style={{ "--tone": council.tone } as React.CSSProperties}>
    {photo && <Image className="hm-council-bg" src={photo.src} alt="" fill sizes="(max-width: 900px) 100vw, 40vw" />}
    <Link href={council.href}>
      <span className="hm-council-count"><b>{clubsOf(slug).length}</b> clubs, societies, teams and wings</span>
      <b>{council.title}</b>
      <span className="hm-council-desc">{council.description}</span>
      <span className="hm-council-eg"><small>Includes</small>{examples.map(name => <i key={name}>{name}</i>)}</span>
      <em>Explore council<span className="sr-only"> {council.title}</span><ArrowIcon /></em>
    </Link>
  </li>;
})}</ul>
</section>


<section className="hm-sec hm-president" aria-labelledby="hm-president-h">
<Avatar id={homeContent.presidentId} name={homeContent.presidentName} shape="portrait" />
<div><h2 id="hm-president-h">A message from the president</h2>
<blockquote><p>“{homeContent.presidentQuote}”</p><p>{homeContent.presidentBody}</p></blockquote>
<p className="hm-sample">Sample text. The president’s own words will replace it.</p>
<Link className="hm-more" href="/presidents-office">Visit the President’s Office</Link></div>
</section>

<section className="hm-sec hm-first" aria-labelledby="hm-first-h">
<div className="hm-first-head"><h2 id="hm-first-h">Your first weeks</h2><p>Four things to do before and after you arrive.</p></div>
<ol>{guide.checklist.map(step => {
  const external = step.href.startsWith("http");
  return <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p>
  {external ? <a href={step.href} rel="noopener noreferrer">{step.label}<ExternalIcon className="hm-ext" /></a> : <Link href={step.href}>{step.label}</Link>}</li>;
})}</ol>
</section>

<section className="hm-sec hm-give" aria-labelledby="hm-give-h">
<div className="hm-give-head"><h2 id="hm-give-h">Give time, or ask for support</h2><p>Programmes run by students and by the institute.</p></div>
<ul>{initiatives.items.map(item => <li key={item.id}><span>{item.status}</span><h3>{item.title}</h3><p>{item.description}</p></li>)}</ul>
<Link className="hm-more" href="/initiatives">All initiatives and sources</Link>
</section>

<section className="hm-sec hm-links" aria-label="Everyday links">
<div className="hm-everyday"><h3>Everyday links</h3><ul>{everyday.map(({ href, title, text, Icon }) => <li key={href}><a href={href} rel="noopener noreferrer"><Icon /><span><b>{title}</b>{text}</span><ExternalIcon className="hm-ext" /></a></li>)}</ul></div>
</section>
</main>
<SiteFooter note={<>Demo theme · Sample president’s message · <a href="https://www.iitk.ac.in/data/media/service-library.jpg" rel="noopener noreferrer">Library photograph courtesy of IIT Kanpur</a></>} />
</div>);
}
