import { InstagramIcon, LinkedInIcon } from "@/components/icons";
import Link from "next/link";

/**
 * The footer, converted by script from usf_homepage.html. Its links to the institute's site lead to pages here instead.
 */
export function OriginalFooter() {
  return <footer className="footer--crow gymkhana-footer">
<div className="gymkhana-footer__inner">
<div className="gymkhana-footer__grid">
<div className="gymkhana-footer__identity">
<Link className="gymkhana-footer__brand" href="/">
<span className="gymkhana-footer__name">Students&apos; Gymkhana</span>{" "}<span className="gymkhana-footer__institute">Indian Institute of Technology Kanpur</span>
</Link>
<address className="gymkhana-footer__address">
<a href="https://maps.google.com/?q=New+SAC,+IIT+Kanpur,+Kalyanpur,+Kanpur,+Uttar+Pradesh+208016" target="_blank" rel="noopener noreferrer">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" />
</svg>
<span>New SAC, IIT Kanpur<br />Kalyanpur, Kanpur, UP 208016</span>
</a>{" "}<a href="mailto:presidentsg@iitk.ac.in">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<rect x="3" y="5" width={18} height={14} rx="2" /><path d="m3 7 9 6 9-6" />
</svg>
<span>presidentsg@iitk.ac.in</span>
</a>
</address>
<div className="gymkhana-footer__social">
<p>Connect with us:</p>
<ul className="footer__social-list" role="list">
<li>
<a href="#" aria-label="Facebook">
<span className="footer__social-icon u-icon">
<svg viewBox="0 0 640 640" aria-hidden="true">
<path fill="currentColor" d="M576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 440 146.7 540.8 258.2 568.5L258.2 398.2L205.4 398.2L205.4 320L258.2 320L258.2 286.3C258.2 199.2 297.6 158.8 383.2 158.8C399.4 158.8 427.4 162 438.9 165.2L438.9 236C432.9 235.4 422.4 235 409.3 235C367.3 235 351.1 250.9 351.1 292.2L351.1 320L434.7 320L420.3 398.2L351 398.2L351 574.1C477.8 558.8 576 450.9 576 320z" />
</svg>
</span>
</a>
</li>
<li>
<a href="#" aria-label="X">
<span className="footer__social-icon u-icon">
<svg viewBox="0 0 640 640" aria-hidden="true">
<path fill="currentColor" d="M453.2 112L523.8 112L369.6 288.2L551 528L409 528L297.7 382.6L170.5 528L99.8 528L264.7 339.5L90.8 112L236.4 112L336.9 244.9L453.2 112zM428.4 485.8L467.5 485.8L215.1 152L173.1 152L428.4 485.8z" />
</svg>
</span>
</a>
</li>
<li>
<a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
<span className="footer__social-icon u-icon">
<svg viewBox="0 0 640 640" aria-hidden="true">
<path fill="currentColor" d="M581.7 188.1C575.5 164.4 556.9 145.8 533.4 139.5C490.9 128 320.1 128 320.1 128C320.1 128 149.3 128 106.7 139.5C83.2 145.8 64.7 164.4 58.4 188.1C47 231 47 320.4 47 320.4C47 320.4 47 409.8 58.4 452.7C64.7 476.3 83.2 494.2 106.7 500.5C149.3 512 320.1 512 320.1 512C320.1 512 490.9 512 533.5 500.5C557 494.2 575.5 476.3 581.8 452.7C593.2 409.8 593.2 320.4 593.2 320.4C593.2 320.4 593.2 231 581.8 188.1zM264.2 401.6L264.2 239.2L406.9 320.4L264.2 401.6z" />
</svg>
</span>
</a>
</li>
<li>
<a href="https://www.linkedin.com/company/students-gymkhana-iit-kanpur/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
<span className="footer__social-icon u-icon">
<LinkedInIcon />
</span>
</a>
</li>
<li>
<a href="https://www.instagram.com/studentsgymkhana_iitk/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
<span className="footer__social-icon u-icon">
<InstagramIcon />
</span>
</a>
</li>
</ul>
</div>
</div>
<nav aria-label="Governance">
<h3 className="gymkhana-footer__title">Governance</h3>
<ul className="gymkhana-footer__links" role="list">
<li><Link href="/about">About Gymkhana</Link></li>
<li><Link href="/senate">Students&apos; Senate &amp; MoMs</Link></li>
<li><Link href="/presidents-office">President&apos;s Office</Link></li>
<li><Link href="/cosha">CoSHA</Link></li>
<li><Link href="/office-bearers">Leadership &amp; Archive</Link></li>
<li><Link href="/administration">Administration &amp; Faculty Advisors</Link></li>
<li><Link href="/senate#documents">Constitution &amp; Manuals</Link></li>
</ul>
</nav>
<nav aria-label="Quick Links">
<h3 className="gymkhana-footer__title">Quick Links</h3>
<ul className="gymkhana-footer__links" role="list">
<li><Link href="/grievances">File a Grievance / Feedback</Link></li>
<li><Link href="/guide">Freshers&apos; &amp; Student Guide</Link></li>
<li><Link href="/guide">Campus Map</Link></li>
<li><Link href="/clubs">Clubs Directory</Link></li>
<li><Link href="/events">Campus Events</Link></li>
<li><Link href="/fests">Fests &amp; Flagships</Link></li>
</ul>
</nav>
<nav aria-label="IITK Portals &amp; Emergency">
<h3 className="gymkhana-footer__title">IITK Portals &amp; Emergency</h3>
<ul className="gymkhana-footer__links" role="list">
<li><Link href="/grievances#emergency">Emergency Helplines</Link></li>
<li><a href="https://www.iitk.ac.in/" rel="noopener noreferrer">IIT Kanpur Main{" "}<span className="gymkhana-footer__link-tail">Site<svg className="gymkhana-footer__external" viewBox="0 0 16 16" aria-hidden="true"><path id="gymkhana-footer-external-arrow" d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" /></svg></span></a></li>
<li><a href="https://webmail.iitk.ac.in/" rel="noopener noreferrer">IITK{" "}<span className="gymkhana-footer__link-tail">Webmail<svg className="gymkhana-footer__external" viewBox="0 0 16 16" aria-hidden="true"><use href="#gymkhana-footer-external-arrow" /></svg></span></a></li>
<li><a href="https://pingala.iitk.ac.in/" rel="noopener noreferrer"><span className="gymkhana-footer__link-tail">Pingala<svg className="gymkhana-footer__external" viewBox="0 0 16 16" aria-hidden="true"><use href="#gymkhana-footer-external-arrow" /></svg></span></a></li>
<li><a href="https://www.iitk.ac.in/dosa/" rel="noopener noreferrer">Office of{" "}<span className="gymkhana-footer__link-tail">DoSA<svg className="gymkhana-footer__external" viewBox="0 0 16 16" aria-hidden="true"><use href="#gymkhana-footer-external-arrow" /></svg></span></a></li>
<li><a href="https://pkklib.iitk.ac.in/" rel="noopener noreferrer">P.K. Kelkar{" "}<span className="gymkhana-footer__link-tail">Library<svg className="gymkhana-footer__external" viewBox="0 0 16 16" aria-hidden="true"><use href="#gymkhana-footer-external-arrow" /></svg></span></a></li>
<li><a href="https://iitk.ac.in/cmhw/" rel="noopener noreferrer">Counselling Service{" "}<span className="gymkhana-footer__link-tail">(CMHW)<svg className="gymkhana-footer__external" viewBox="0 0 16 16" aria-hidden="true"><use href="#gymkhana-footer-external-arrow" /></svg></span></a></li>
</ul>
</nav>
</div>
<div className="gymkhana-footer__utilities">
<p>©{" "}<span data-footer-year="" suppressHydrationWarning>2026</span>{" "}Students&apos; Gymkhana, IIT Kanpur</p>
<div className="gymkhana-footer__utility-links">
<Link href="/webteam">Report a Bug / Outdated Info</Link>{" "}<Link href="/webteam">Developers / Web Team</Link>
</div>
</div>
</div>
</footer>;
}

/** The footer on its own, for every page except the home page. */
export function SiteFooter() {
  return <div className="original"><OriginalFooter /></div>;
}
