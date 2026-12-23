"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowIcon } from "@/components/icons";

export type StageCouncil = { slug: string; href: string; title: string; description: string; photo: { src: string; alt: string }; groups: { name: string; href: string }[] };

/** The four councils. Pointing at one, or tabbing to it, shows its photograph beside the list; small screens show each photograph above its council. */
export function CouncilStage({ councils, children }: { councils: readonly StageCouncil[]; children: React.ReactNode }) {
  const [lit, setLit] = useState(councils[0].slug);
  return <div className="gc">
    <div className="gc-stage" aria-hidden="true">
      {councils.map(council => <div key={council.slug} data-lit={council.slug === lit || undefined} data-council={council.slug}><Image src={council.photo.src} alt="" fill sizes="(max-width: 1000px) 1px, 90vw" /></div>)}
    </div>
    <div className="gc-copy">
      {children}
      <ul>{councils.map(council => <li key={council.slug} data-lit={council.slug === lit || undefined}
        onPointerEnter={event => { if (event.pointerType === "mouse") setLit(council.slug); }} onFocus={() => setLit(council.slug)}>
        <div className="gc-photo"><Image src={council.photo.src} alt={council.photo.alt} fill sizes="(max-width: 1000px) 100vw, 1px" /></div>
        <h3><Link href={council.href}>{council.title}<ArrowIcon /></Link></h3>
        <p>{council.description}</p>
        <p className="gc-groups">Includes {council.groups.map((group, i) => <span key={group.href}>{i > 0 && (i === council.groups.length - 1 ? " and " : ", ")}<Link href={group.href}>{group.name}</Link></span>)}</p>
      </li>)}</ul>
    </div>
  </div>;
}
