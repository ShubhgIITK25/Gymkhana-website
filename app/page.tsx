import Link from "next/link";
import Image from "next/image";
import { Avatar } from "@/components/avatar";
import { Navigation } from "@/components/home-interactions";
import { Intro } from "@/components/intro";
import { HomeOpening } from "@/components/home-opening";
import { HangingPhotos, type HangingPhoto } from "@/components/hanging-photos";
import gallery from "@/content/gallery/content.json";
import slider from "@/content/home/slider.json";
import { SiteFooter } from "@/components/site-footer";
import { ExternalIcon } from "@/components/icons";
import homeContent from "@/content/home/content.json";
import governance from "@/content/governance/content.json";
import { CouncilBlocks } from "@/components/council-blocks";

import fests from "@/content/fests/content.json";
import announcement from "@/content/home/announcement.json";
import { AnnouncementStrip } from "@/components/announcement-strip";

export default function Home() {
  return (<div className="hm">
<a className="skip-link" href="#content">Skip to content</a>
<Navigation />
<Intro />

<main id="content">
<HomeOpening established={governance.about.established} />

<AnnouncementStrip items={announcement.items} />

<section id="hm-next" className="hm-sec hm-gallery" aria-labelledby="hm-gallery-h">
<div className="hm-gallery-head"><h2 id="hm-gallery-h">Life at IITK</h2><p>Photographs of campus, its halls and its festivals.</p></div>
<HangingPhotos items={slider.items as HangingPhoto[]} more={{ label: `See all ${gallery.items.length} photographs`, href: "/gallery" }} />
</section>

<section className="hm-sec hm-bodies" aria-labelledby="hm-bodies-h">
<div className="hm-bodies-head"><h2 id="hm-bodies-h">Four councils run student activities</h2><p>Pick the one that matches what you like to do, then ask about its clubs and teams.</p></div>
<CouncilBlocks />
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

<section className="hm-sec hm-president" aria-labelledby="hm-president-h">
<Avatar id={homeContent.presidentId} name={homeContent.presidentName} shape="portrait" />
<div><h2 id="hm-president-h">A message from the president</h2>
<blockquote><p>“{homeContent.presidentQuote}”</p><p>{homeContent.presidentBody}</p></blockquote>
<p className="hm-sample">Sample text. The president’s own words will replace it.</p>
<Link className="hm-more" href="/presidents-office">Visit the President’s Office</Link></div>
</section>
</main>
<SiteFooter note={<>Demo theme · Sample president’s message</>} />
</div>);
}
