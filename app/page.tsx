import type { CSSProperties } from "react";
import Link from "next/link";
import { Navigation, NewsStrip } from "@/components/home-interactions";

export default function Home() {
 return (<>
<a className="skip-link" href="#content">Skip to content</a>

<header>
<Link className="brand" href="/"><svg viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="28" cy="28" r="26"/><path d="M10 23L28 13 46 23H10ZM13 40H43M16 36H40M18 25V36M25 25V36M31 25V36M38 25V36"/></svg><span>Students’ Gymkhana<small>IIT Kanpur</small></span></Link>
<div><span className="tag">Students’ Gymkhana</span><h1>Welcome to <em>IITK</em></h1></div>
<div className="row"><a href="#news"><span className="down">↓</span> Scroll to explore</a><span> <svg className="pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13Z"/><circle cx="12" cy="9" r="3"/></svg> P. K. Kelkar Library</span></div>
</header>
<Navigation />
<NewsStrip />
<div className="quick-actions" aria-label="Quick actions"><Link href="/grievances">File a grievance / feedback</Link><Link href="/guide">Student guide</Link><Link href="/events">Campus calendar</Link><Link href="/contact">Contact &amp; helplines</Link></div>

<main id="content" className="home-content"><section id="message"><div><span className="tag">From the president</span><h2>President’s<br />message</h2></div>
<blockquote>“My first step into campus life was walking into a club meeting where I knew nobody. I hope you’ll give yourself that chance, too.”<p>Bring a question to an open meeting, try a sport, or tell us what would make life in your hall better. The Gymkhana is where we work on those ideas together.</p><cite>President, Students’ Gymkhana</cite><br /><Link className="section-link" href="/presidents-office">Read full message →</Link></blockquote></section>
<section id="councils"><span className="tag">Student bodies</span><h2>Explore our councils</h2><Link className="section-link" href="/councils">View all councils →</Link>
<div className="council-grid">
<details id="science" style={{ "--tone": "#226073" } as CSSProperties}><summary><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="24" cy="24" rx="22" ry="9" transform="rotate(45 24 24)"/><ellipse cx="24" cy="24" rx="22" ry="9" transform="rotate(-45 24 24)"/><circle cx="24" cy="24" r="3"/></svg><h3>Science &amp; Technology</h3></summary><p>Build robots, write code and find teammates for technical projects.</p><Link className="council-link" href="/snt">Explore council →</Link></details>
<details id="culture" style={{ "--tone": "#a04428" } as CSSProperties}><summary><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 34V11L40 5V28M16 18L40 12"/><ellipse cx="10" cy="35" rx="6" ry="5"/><ellipse cx="34" cy="29" rx="6" ry="5"/></svg><h3>Media &amp; Culture</h3></summary><p>Find a stage for music, dance and theatre or tell campus stories through film and photography.</p><Link className="council-link" href="/mnc">Explore council →</Link></details>
<details id="sports" style={{ "--tone": "#346753" } as CSSProperties}><summary><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="24" cy="24" r="21"/><path d="M3 24H45M24 3V45M10 9Q25 24 10 39M38 9Q23 24 38 39"/></svg><h3>Games &amp; Sports</h3></summary><p>Try a new sport, join practice sessions and represent your hall in competitions.</p><Link className="council-link" href="/gns">Explore council →</Link></details>
<details id="anc" style={{ "--tone": "#815d25" } as CSSProperties}><summary><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 17L24 6 46 17 24 28ZM10 21V34Q24 44 38 34V21M45 18V36"/></svg><h3>Academics &amp; Career</h3></summary><p>Explore peer mentoring, research opportunities and career guidance.</p><Link className="council-link" href="/anc">Explore council →</Link></details>
</div></section>
<section id="events"><span className="tag">Campus calendar</span><h2>What’s on</h2>
<details><summary><b>12 JAN · 6 PM</b>Club orientation evening<small>Students’ Activity Centre</small></summary><p>Meet club teams, watch demonstrations and sign up for an introductory session.</p></details>
<details><summary><b>16 JAN · 5 PM</b>Open house with the Gymkhana<small>Senate Hall</small></summary><p>Bring your questions about campus facilities, hall life and student initiatives.</p></details>
<details><summary><b>20 JAN · 4 PM</b>Inter-hall sports sign-ups<small>Sports Complex</small></summary><p>Meet your hall captains and find a team for the upcoming fixtures.</p></details>
<Link className="section-link" href="/events">View all events →</Link><div className="shortcuts"><a href="https://webmail.iitk.ac.in/">Webmail ↗</a><a href="https://www.iitk.ac.in/pkklib/">Library ↗</a><a href="https://www.iitk.ac.in/counsel/">Counselling ↗</a><a href="https://students.iitk.ac.in/">Student portal ↗</a></div></section>
</main><footer id="contact"><div className="row"><Link className="brand" href="/">Students’ Gymkhana</Link><a href="#news">News</a><a href="#councils">Councils</a><a href="https://www.iitk.ac.in/">IIT Kanpur ↗</a><Link href="/">Back to top ↑</Link></div><div className="footer-links"><Link href="/about">About</Link><Link href="/constitution">Constitution</Link><Link href="/senate">Students’ Senate</Link><Link href="/office-bearers">Office bearers</Link><Link href="/initiatives">Initiatives</Link><Link href="/gallery">Gallery</Link><Link href="/guide">Campus map &amp; resources</Link><Link href="/contact">Contact &amp; report an issue</Link></div><small>Students’ Gymkhana, IIT Kanpur, Kanpur 208016, Uttar Pradesh, India<br />Demo theme · Sample events, announcements and president’s message · <a href="https://www.iitk.ac.in/data/media/service-library.jpg">Library photograph courtesy of IIT Kanpur</a></small></footer>

</>);
}
