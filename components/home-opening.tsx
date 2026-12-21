"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const prints = [
  { id: "library", label: "P. K. Kelkar Library", src: "/images/kelkar-library.jpg", width: 842, height: 512, alt: "The P. K. Kelkar Library: a brick building with square towers, a footbridge and a pool", href: "/guide", action: "Read the student guide", credit: "IIT Kanpur" },
  { id: "halls", label: "Halls of residence", src: "/content/gallery/images/halls.jpg", width: 842, height: 515, alt: "A hall of residence at IIT Kanpur, built in red brick with green balconies", href: "/guide", action: "Read the student guide", credit: "IIT Kanpur · Campus life" },
  { id: "sports", label: "Sports grounds", src: "/content/gallery/images/sports.jpg", width: 842, height: 515, alt: "Players in a muddy football match on a campus ground", href: "/gns", action: "See Games & Sports", credit: "IIT Kanpur · Campus life" },
] as const;

/** Three real photographs fanned from one base. The chosen print stands upright; the others tilt away. */
export function HomeOpening({ councilCount, festivalCount }: { councilCount: number; festivalCount: number }) {
  const [active, setActive] = useState(0);
  const current = prints[active];

  return <section className="hm-open" aria-labelledby="hm-title">
    <h1 id="hm-title" className="hm-title">Students’ Gymkhana, IIT Kanpur</h1>
    <div className="hm-open-work" role="group" aria-label="Campus photographs">
      {prints.map((print, index) => {
        const slot = (index - active + prints.length) % prints.length;
        return <Image key={print.id} className="hm-print" data-slot={slot} src={print.src} alt={slot === 0 ? print.alt : ""} aria-hidden={slot === 0 ? undefined : true} width={print.width} height={print.height} sizes="(max-width: 900px) 80vw, 40vw" priority={index === 0} />;
      })}
    </div>
    <div className="hm-open-other" role="group" aria-label="Choose a photograph">
      {prints.map((print, index) => <button key={print.id} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
        <Image src={print.src} alt="" width={96} height={60} sizes="96px" /><span>{print.label}</span>
      </button>)}
    </div>
    <div className="hm-open-side">
      <p className="hm-context">The student government of IIT Kanpur. {councilCount} councils, {festivalCount} festivals and the programmes that make campus life.</p>
      <p className="hm-caption" aria-live="polite"><b>{current.label}</b><br />Photograph: {current.credit}. <Link href={current.href}>{current.action}</Link></p>
      <Link className="hm-button" href="/events">Explore campus life</Link>
    </div>
  </section>;
}
