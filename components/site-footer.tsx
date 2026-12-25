import Link from "next/link";
import { ExternalIcon } from "@/components/icons";

const columns = [
  { title: "Campus life", links: [["Events", "/events"], ["Fests & flagships", "/fests"], ["Initiatives", "/initiatives"], ["Student guide", "/guide"], ["Gallery", "/gallery"]] },
  { title: "The Gymkhana", links: [["About", "/about"], ["Councils", "/councils"], ["Students’ Senate", "/senate"], ["Office bearers", "/office-bearers"], ["Rulebooks", "/constitution"]] },
  { title: "Support", links: [["Campus services", "/services"], ["Grievances & feedback", "/grievances"], ["Contact & helplines", "/contact"], ["Web team", "/webteam"]] },
  { title: "Everyday links", links: [["Webmail", "https://webmail.iitk.ac.in/"], ["Library", "/services/library"], ["Counselling", "/services/wellbeing"], ["Academics", "/services/academic-affairs"]] },
] as const;

export function SiteFooter({ note }: { note?: React.ReactNode }) {
  return <footer id="contact" className="site-footer">
    <div className="site-footer-grid">
      <div className="site-footer-about">
        <Link className="site-footer-brand" href="/"><svg viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="28" cy="28" r="26" /><path d="M10 23L28 13 46 23H10ZM13 40H43M16 36H40M18 25V36M25 25V36M31 25V36M38 25V36" /></svg><span>Students’ Gymkhana<small>IIT Kanpur</small></span></Link>
        <p>Indian Institute of Technology Kanpur<br />Kalyanpur, Kanpur, Uttar Pradesh 208016</p>
        <Link className="site-footer-ext" href="/services/iit-kanpur">About IIT Kanpur</Link>
      </div>
      {columns.map(column => <nav key={column.title} className="site-footer-col" aria-label={column.title}>
        <h2>{column.title}</h2>
        <ul>{column.links.map(([label, href]) => <li key={href}>{href.startsWith("/")
          ? <Link href={href}>{label}</Link>
          : <a href={href} rel="noopener noreferrer">{label}<ExternalIcon /><span className="sr-only"> (opens another site)</span></a>}</li>)}</ul>
      </nav>)}
    </div>
    <div className="site-footer-bar"><small>{note ?? "Explore, participate, and make campus your own."}</small><a href="#top">Back to top ↑</a></div>
  </footer>;
}
