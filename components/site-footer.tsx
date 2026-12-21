import Link from "next/link";

const columns = [
  { title: "Campus life", links: [["Events", "/events"], ["Fests & flagships", "/fests"], ["Initiatives", "/initiatives"], ["Student guide", "/guide"], ["Gallery", "/gallery"]] },
  { title: "The Gymkhana", links: [["About", "/about"], ["Councils", "/councils"], ["Students’ Senate", "/senate"], ["Office bearers", "/office-bearers"], ["Constitution", "/constitution"]] },
  { title: "Support", links: [["Grievances & feedback", "/grievances"], ["Contact & helplines", "/contact"], ["Web team", "/webteam"]] },
] as const;

export function SiteFooter({ note }: { note?: React.ReactNode }) {
  return <footer id="contact" className="site-footer">
    <div className="site-footer-inner">
      <div className="site-footer-top">
        <div className="site-footer-id">
          <Link className="site-footer-brand" href="/"><svg viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="28" cy="28" r="26" /><path d="M10 23L28 13 46 23H10ZM13 40H43M16 36H40M18 25V36M25 25V36M31 25V36M38 25V36" /></svg><span>Students’ Gymkhana<small>IIT Kanpur</small></span></Link>
          <p className="site-footer-tagline">The student government of IIT Kanpur.</p>
        </div>
        <div className="site-footer-about">
          <p>Indian Institute of Technology Kanpur<br />Kalyanpur, Kanpur, Uttar Pradesh 208016</p>
          <a className="site-footer-ext" href="https://www.iitk.ac.in/" rel="noopener noreferrer">Visit the institute website ↗</a>
        </div>
      </div>
      <div className="site-footer-grid">
        {columns.map(column => <nav key={column.title} className="site-footer-col" aria-label={column.title}>
          <h3>{column.title}</h3>
          <ul>{column.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
        </nav>)}
      </div>
      <div className="site-footer-bar"><small>{note ?? "Students’ Gymkhana, IIT Kanpur."}</small><a href="#top">Back to top ↑</a></div>
    </div>
  </footer>;
}
