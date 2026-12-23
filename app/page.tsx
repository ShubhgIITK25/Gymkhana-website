import Link from "next/link";
import Image from "next/image";
import localFont from "next/font/local";
import "./opening.css";
import { HomeNav } from "@/components/home-nav";
import { OpeningScenes } from "@/components/opening-scenes";
import { CouncilStage } from "@/components/council-stage";
import { PhotoReel } from "@/components/photo-reel";
import { EndCredits } from "@/components/end-credits";
import { councilExamples } from "@/components/council-blocks";
import { ArrowIcon, BookIcon, ChatIcon, ExternalIcon, MailIcon, UsersIcon } from "@/components/icons";
import councils from "@/content/councils/content.json";
import fests from "@/content/fests/content.json";
import governance from "@/content/governance/content.json";
import guide from "@/content/guide/content.json";
import homeContent from "@/content/home/content.json";
import opening from "@/content/home/opening.json";
import reel from "@/content/home/slider.json";
import initiatives from "@/content/initiatives/content.json";
import { clubFor, clubPath, clubs } from "@/lib/bodies";
import { photoById, themeFor } from "@/lib/council-themes";
import { personImage } from "@/lib/people";

const anek = localFont({ src: "./fonts/anek-latin.woff2", weight: "100 800", display: "swap", variable: "--anek", declarations: [{ prop: "font-stretch", value: "75% 125%" }] });

const everyday = [
  { href: "https://webmail.iitk.ac.in/", title: "Webmail", text: "Institute email", Icon: MailIcon },
  { href: "https://www.iitk.ac.in/pkklib/", title: "Library", text: "P. K. Kelkar Library", Icon: BookIcon },
  { href: "https://www.iitk.ac.in/counsel/", title: "Counselling", text: "Student support", Icon: ChatIcon },
  { href: "https://students.iitk.ac.in/", title: "Student portal", text: "Academic services", Icon: UsersIcon },
];

const scenes = opening.scenes.map(({ photo, ...frame }) => ({ ...photoById(photo), ...frame }));

const stage = councils.map(council => {
  const slug = council.href.replace("/", "");
  const groups = councilExamples[slug].flatMap(id => { const club = clubFor(slug, id); return club ? [{ name: club.name, href: clubPath(club) }] : []; });
  return { slug, href: council.href, title: council.title, description: council.description, photo: themeFor(slug)!.hero, groups };
});

const festivals = fests.items.map(fest => {
  const photo = (opening.festivalPhotos as Record<string, string>)[fest.id];
  return { ...fest, photo: photo ? photoById(photo) : null };
});

function Smart({ href, children }: { href: string; children: React.ReactNode }) {
  return href.startsWith("http")
    ? <a href={href} rel="noopener noreferrer">{children}<ExternalIcon /></a>
    : <Link href={href}>{children}<ArrowIcon /></Link>;
}

export default function Home() {
  const portrait = personImage(homeContent.presidentId);
  return <div className={`gk ${anek.variable}`} id="top">
    <a className="skip-link" href="#content">Skip to content</a>
    <HomeNav />

    <main id="content">
      <OpeningScenes scenes={scenes} established={governance.about.established}>
        <p>The student government of IIT Kanpur, home to its councils, festivals and the programmes that make campus life.</p>
        <div className="go-actions">
          <a className="gk-button" href="#student-life">Explore Student Life</a>
          <Link className="gk-link" href="/clubs">Discover Clubs &amp; Councils</Link>
        </div>
      </OpeningScenes>

      <section id="student-life" aria-labelledby="councils-h">
        <CouncilStage councils={stage}>
          <h2 id="councils-h">Four councils run student activities</h2>
          <p className="gc-lead">Pick the one that matches what you like to do, then ask about its clubs and teams.</p>
          <Link className="gk-link" href="/clubs">See all {clubs.length} clubs, societies, teams and wings</Link>
        </CouncilStage>
      </section>

      <section className="gf" aria-labelledby="fests-h">
        <div className="gf-head"><h2 id="fests-h">Three festivals each year</h2><p>{fests.description}</p></div>
        {festivals.map(fest => <article key={fest.id} className="gf-scene" data-logo={fest.photo ? undefined : ""}>
          <div className="gf-photo">{fest.photo
            ? <Image src={fest.photo.src} alt={fest.photo.alt} fill sizes="(max-width: 900px) 160vw, 100vw" />
            : <Image src={fest.logo} alt="" width={500} height={500} sizes="(max-width: 900px) 60vw, 30vw" />}</div>
          <div className="gf-copy">
            {fest.photo && <span className="gf-logo" style={{ background: fest.logoBg }}><Image src={fest.logo} alt="" width={160} height={160} sizes="80px" /></span>}
            <h3>{fest.title}</h3>
            <p className="gf-date">{fest.date}</p>
            <p>{fest.description}</p>
            <Smart href={fest.href}>{fest.linkLabel}</Smart>
          </div>
        </article>)}
      </section>

      <section className="gr" aria-labelledby="reel-h">
        <PhotoReel items={reel.items}>
          <div><h2 id="reel-h">Life at IITK</h2><p>Photographs of festivals, halls and campus. <Link href="/gallery">Open the gallery</Link></p></div>
        </PhotoReel>
      </section>

      <section className="gw" aria-labelledby="weeks-h">
        <div className="gw-head"><h2 id="weeks-h">Your first weeks</h2><p>Four things to do before and after you arrive.</p></div>
        <ol>{guide.checklist.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p><Smart href={step.href}>{step.label}</Smart></li>)}</ol>
      </section>

      <section className="gp" aria-labelledby="president-h" data-portrait={portrait ? "" : undefined}>
        {portrait && <div className="gp-portrait"><Image src={portrait} alt={homeContent.presidentName} fill sizes="(max-width: 900px) 60vw, 28vw" /></div>}
        <div className="gp-words">
          <h2 id="president-h">A message from the president</h2>
          <div>
            <blockquote><p>“{homeContent.presidentQuote}”</p><p>{homeContent.presidentBody}</p></blockquote>
            <p className="gp-name"><b>{homeContent.presidentName}</b>, President</p>
            <p className="gp-sample">Sample text. The president’s own words will replace it.</p>
            <Link className="gk-link" href="/presidents-office">Visit the President’s Office</Link>
          </div>
        </div>
      </section>

      <section className="gi" aria-labelledby="give-h">
        <div className="gi-head"><h2 id="give-h">Give time, or ask for support</h2><p>Programmes run by students and by the institute.</p><Link className="gk-link" href="/initiatives">All initiatives and sources</Link></div>
        <ul>{initiatives.items.map(item => <li key={item.id}><h3>{item.title}</h3><p className="gi-status">{item.status}</p><p>{item.description}</p><Smart href={item.href}>{item.linkLabel}</Smart></li>)}</ul>
      </section>

      <section className="ge" aria-labelledby="everyday-h">
        <h2 id="everyday-h">Everyday links</h2>
        <ul>{everyday.map(({ href, title, text, Icon }) => <li key={href}><a href={href} rel="noopener noreferrer"><Icon /><span><b>{title}</b>{text}</span><ExternalIcon /></a></li>)}</ul>
      </section>
    </main>

    <EndCredits />
  </div>;
}
