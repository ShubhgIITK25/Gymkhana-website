import Link from "next/link";
import Image from "next/image";
import { ExternalIcon } from "@/components/icons";
import { footerColumns } from "@/components/site-footer";

/** The home page closes like a film: with the site's links. */
export function EndCredits() {
  return <div className="gz" role="contentinfo">
    <div className="gz-links">
      <div className="gz-about">
        <Image src="/content/images/brand/gymkhana.png" alt="" width={176} height={176} />
        <p><b>Students’ Gymkhana</b><br />Indian Institute of Technology Kanpur<br />Kalyanpur, Kanpur, Uttar Pradesh 208016</p>
        <a href="https://www.iitk.ac.in/" rel="noopener noreferrer">Visit the institute website<ExternalIcon /></a>
      </div>
      {footerColumns.map(column => <div key={column.title} role="navigation" aria-label={column.title}>
        <h2>{column.title}</h2>
        <ul>{column.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
      </div>)}
    </div>
    <div className="gz-end"><p>Demo theme · Sample president’s message</p><a href="#top">Back to top</a></div>
  </div>;
}
