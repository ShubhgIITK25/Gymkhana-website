"use client";

import Image from "next/image";
import { useState } from "react";
import type { FestPhoto } from "@/lib/fests";

const tilts = [-3, 4, -6, 2.5, -1.5, 5];

/** A pile of prints. Press the top one and it goes to the bottom. */
export function FestPhotos({ photos, title }: { photos: FestPhoto[]; title: string }) {
  const [top, setTop] = useState(0);
  const [tossed, setTossed] = useState(-1);
  const count = photos.length;
  const next = () => { setTossed(top); setTop((top + 1) % count); };
  const shown = photos[top];

  return <div className="fest-photos">
    <button type="button" className="fest-pile" onClick={next} aria-label={`Next photo of ${title}. Showing ${top + 1} of ${count}: ${shown.alt}`}>
      {photos.map((photo, index) => {
        const depth = (index - top + count) % count;
        return <span key={photo.src} className="fest-print" data-tossed={index === tossed || undefined} data-top={depth === 0 || undefined}
          style={{ "--depth": depth, "--tilt": `${tilts[index % tilts.length]}deg`, zIndex: count - depth } as React.CSSProperties} onAnimationEnd={() => setTossed(-1)}>
          <span className="fest-print-photo"><Image src={photo.src} alt="" fill sizes="(max-width: 900px) 88vw, 34rem" style={{ objectPosition: photo.focus }} /></span>
          <span className="fest-print-caption">{photo.caption}</span>
        </span>;
      })}
    </button>
    <p className="fest-photo-note"><span>Photo {top + 1} of {count}. Press the pile for the next one.</span>{shown.credit && <span>Photo: {shown.creditHref ? <a href={shown.creditHref} rel="noopener">{shown.credit}</a> : shown.credit}</span>}</p>
  </div>;
}
