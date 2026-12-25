import Link from "next/link";
import Image from "next/image";
import { ExternalIcon } from "@/components/icons";
import { PrintLine } from "@/components/print-line";
import opening from "@/content/home/opening.json";

/** The name, the year, a string of captioned prints that moves along, and one row of links. Photographs and captions live in content/home/opening.json. */
export function HomeOpening({ established }: { established: number }) {
  return <section className="hm-open" aria-labelledby="hm-title">
    <h1 id="hm-title" className="hm-title">Students’ Gymkhana, <em>IIT Kanpur</em></h1>
    <p className="hm-since">
      <Image className="hm-since-logo" src="/content/images/brand/gymkhana.png" alt="Students’ Gymkhana logo" width={176} height={176} priority />
      <span><span className="hm-since-word">Since</span> <b>{established}</b></span>
    </p>
    <PrintLine prints={opening.prints} label="Campus photographs" />
    <div className="hm-open-foot">
      <a className="hm-more-btn" href="#hm-next">
        <span className="hm-more-ring" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6"><circle className="hm-ring-line" cx="24" cy="24" r="22" pathLength="100" /><path className="hm-arrow" d="M24 14v20M17 27l7 7 7-7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        <span className="hm-more-label">Explore more</span>
      </a>
      <p className="hm-context">{opening.text}</p>
      <Link className="hm-button" href="/events">Explore campus life<ExternalIcon /></Link>
    </div>
  </section>;
}
