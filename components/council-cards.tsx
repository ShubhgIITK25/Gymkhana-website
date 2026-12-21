"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import councils from "@/content/councils/content.json";

export function CouncilCards() {
  const [flipped, setFlipped] = useState<string | null>(null);
  return <div className="council-grid">
    {councils.map((council) => {
      const isFlipped = flipped === council.id;
      return <article className={`council-card${isFlipped ? " is-flipped" : ""}`} style={{ "--tone": council.tone } as React.CSSProperties} key={council.id}>
        <button className="council-flip" type="button" aria-label={`${isFlipped ? "Show image for" : "Show description for"} ${council.title}`} aria-pressed={isFlipped} onClick={() => setFlipped(isFlipped ? null : council.id)}>
          <span className="council-card-inner">
            <span className="council-card-face council-card-front"><Image src={council.image} alt="" width={800} height={500} /><span className="council-card-title">{council.title}</span><span className="flip-hint">Tap to learn more</span></span>
            <span className="council-card-face council-card-back"><span className="council-card-kicker">Student council</span><strong>{council.title}</strong><span>{council.description}</span><Link href={council.href} onClick={(event) => event.stopPropagation()}>Explore council →</Link></span>
          </span>
        </button>
      </article>;
    })}
  </div>;
}
