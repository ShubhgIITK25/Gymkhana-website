"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

const prints = [
  { id: "library", label: "P. K. Kelkar Library", src: "/content/images/campus/kelkar-library.jpg", width: 842, height: 512, alt: "The P. K. Kelkar Library: a brick building with square towers, a footbridge and a pool", href: "/guide", action: "Read the student guide", credit: "IIT Kanpur" },
  { id: "halls", label: "Halls of residence", src: "/content/images/gallery/halls.jpg", width: 842, height: 515, alt: "A hall of residence at IIT Kanpur, built in red brick with green balconies", href: "/guide", action: "Read the student guide", credit: "IIT Kanpur · Campus life" },
  { id: "sports", label: "Sports grounds", src: "/content/images/gallery/sports.jpg", width: 842, height: 515, alt: "Players in a muddy football match on a campus ground", href: "/gns", action: "See Games & Sports", credit: "IIT Kanpur · Campus life" },
] as const;

/** Three real photographs fanned from one base. The chosen print stands upright; the others tilt away. */
export function HomeOpening({ councilCount, festivalCount, clubCount, established }: { councilCount: number; festivalCount: number; clubCount: number; established: number }) {
  const [active, setActive] = useState(0);
  const [showMore, setShowMore] = useState(false);
  const current = prints[active];

  // Photographs change on their own.
  useEffect(() => {
    const timer = window.setInterval(() => setActive(index => (index + 1) % prints.length), 4000);
    return () => window.clearInterval(timer);
  }, []);

  // "Explore more" appears after a short pause.
  useEffect(() => {
    const timer = window.setTimeout(() => setShowMore(true), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  return <section className="hm-open" aria-labelledby="hm-title">
    <h1 id="hm-title" className="hm-title">Students’ Gymkhana, IIT Kanpur</h1>
    <dl className="hm-stats" aria-label="The Gymkhana at a glance">
      {[[established, "Established"], [councilCount, "Councils"], [festivalCount, "Festivals"], [clubCount, "Clubs and teams"]].map(([value, label], index) => <div key={label} style={{ "--i": index } as React.CSSProperties}><dd>{value}</dd><dt>{label}</dt></div>)}
    </dl>
    <div className="hm-open-work" role="group" aria-label="Campus photographs">
      {prints.map((print, index) => {
        const slot = (index - active + prints.length) % prints.length;
        return <Image key={print.id} className="hm-print" data-slot={slot} src={print.src} alt={slot === 0 ? print.alt : ""} aria-hidden={slot === 0 ? undefined : true} width={print.width} height={print.height} sizes="(max-width: 900px) 80vw, 40vw" priority={index === 0} />;
      })}
    </div>
    <div className="hm-open-side">
      <p className="hm-context">The student government of IIT Kanpur. {councilCount} councils, {festivalCount} festivals and the programmes that make campus life.</p>
      <p className="hm-caption" aria-live="polite"><b>{current.label}</b><br />Photograph: {current.credit}. <Link href={current.href}>{current.action}</Link></p>
      <Link className="hm-button" href="/events">Events and festivals</Link>
    </div>
    <a className="hm-more-btn" href="#hm-next" data-show={showMore || undefined} tabIndex={showMore ? 0 : -1} aria-hidden={showMore ? undefined : true}>
      <span className="hm-more-ring" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6"><circle className="hm-ring-line" cx="24" cy="24" r="22" pathLength="100" /><g className="hm-arrow"><path d="M24 15v18M16.5 26l7.5 7.5 7.5-7.5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></g></svg></span>
      <span className="hm-more-label">Explore more</span>
    </a>
  </section>;
}
