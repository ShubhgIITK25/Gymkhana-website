import Image from "next/image";
import Link from "next/link";
import { InstagramIcon, LinkedInIcon, MailIcon, PinIcon } from "@/components/icons";
import { socials } from "@/lib/navigation";
import { term } from "@/lib/office-holders";

const columns = [
  { title: "Governance", links: [["About Gymkhana", "/about"], ["Students’ Senate", "/senate"], ["President’s Office", "/presidents-office"], ["CoSHA", "/cosha"], ["Leadership", "/office-bearers"], ["Past Office Bearers", "/archive"], ["Administration & Faculty Advisors", "/administration"], ["Constitution & Statutes", "/constitution"]] },
  { title: "Quick Links", links: [["Grievances & Feedback", "/grievances"], ["Freshers’ & Student Guide", "/guide"], ["Campus Services", "/services"], ["Clubs Directory", "/clubs"], ["Campus Events", "/events"], ["Fests & Flagships", "/fests"], ["Gymkhana Forms", "/services/gymkhana-forms"]] },
  { title: "IITK Portals & Emergency", links: [["Emergency Helplines", "/contact#emergency"], ["About IIT Kanpur", "/services/iit-kanpur"], ["Webmail", "/services/webmail"], ["Pingala", "/services/pingala"], ["Dean of Student Affairs", "/services/student-affairs"], ["P. K. Kelkar Library", "/services/library"], ["Counselling & Wellbeing", "/services/wellbeing"]] },
] as const;

const OpensAnotherSite = () => <span className="sr-only"> (opens another site)</span>;

export function SiteFooter() {
  return <footer className="site-footer">
    <Image className="site-footer-crow" src="/content/images/home/crow.webp" alt="" width={912} height={912} sizes="456px" />
    <div className="site-footer-inner">
      <div className="site-footer-grid">
        <div className="site-footer-identity">
          <Link className="site-footer-brand" href="/"><b>Students’ Gymkhana</b><span>Indian Institute of Technology Kanpur</span></Link>
          <address>
            <a href="https://maps.google.com/?q=New+SAC,+IIT+Kanpur,+Kalyanpur,+Kanpur,+Uttar+Pradesh+208016" rel="noopener noreferrer"><PinIcon /><span>New SAC, IIT Kanpur<br />Kalyanpur, Kanpur, UP 208016<OpensAnotherSite /></span></a>
            <Link href="/contact"><MailIcon /><span>Contacts &amp; helplines</span></Link>
          </address>
          <div className="site-footer-social">
            <p>Connect with us:</p>
            <ul>
              <li><a href={socials.linkedin} rel="noopener noreferrer" aria-label="LinkedIn (opens another site)"><LinkedInIcon /></a></li>
              <li><a href={socials.instagram} rel="noopener noreferrer" aria-label="Instagram (opens another site)"><InstagramIcon /></a></li>
            </ul>
          </div>
        </div>
        {columns.map(column => <nav key={column.title} aria-label={column.title}>
          <h2>{column.title}</h2>
          <ul>{column.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
        </nav>)}
      </div>
      <div className="site-footer-bar">
        <p>© {term.slice(0, 4)} Students’ Gymkhana, IIT Kanpur</p>
        <Link href="/webteam">About this website</Link>
      </div>
    </div>
  </footer>;
}
