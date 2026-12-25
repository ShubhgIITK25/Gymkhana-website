import Image from "next/image";
import { CampusMedia } from "@/components/campus-media";
import { brandLogo } from "@/lib/brand";

/** The shape of the photograph window in a page banner. Pages without a photograph always get the seal and logo. */
export type HeroMotif = "arch" | "circle" | "ticket" | "leaf" | "stack" | "film" | "seal";

const rings = [14, 24, 34, 44, 54, 64, 74, 84, 94];

/**
 * Right-hand side of a page banner: ripple rings, a photograph in a shaped window with an offset shadow shape,
 * and a slowly turning seal of text. Colours come from CSS (the peach theme, or the council colour on council pages).
 */
export function HeroArt({ council, image, alt = "", fit, focus, motif = "arch", seal = "Students’ Gymkhana · IIT Kanpur", sizes = "(max-width: 900px) 70vw, 30vw" }: {
  council?: string; image?: string; alt?: string; fit?: "cover" | "contain"; focus?: string; motif?: HeroMotif; seal?: string; sizes?: string;
}) {
  const shape = image ? motif : "seal";
  // A long title goes round once, so its letters do not run into each other.
  const ring = seal.length > 38 ? `${seal} · IIT Kanpur · ` : `${seal} · ${seal} · `;
  return <div className="hero-art" data-motif={shape}>
    <svg className="hero-rings" viewBox="0 0 200 200" aria-hidden="true">{rings.map(r => <circle key={r} cx="100" cy="100" r={r} />)}</svg>
    {image && <div className="hero-frame">
      <span className="hero-back" aria-hidden="true" />
      <div className="hero-window"><div className="hero-photo"><CampusMedia src={image} alt={alt} fit={fit} focus={focus} sizes={sizes} priority /></div></div>
    </div>}
    <svg className="hero-dial" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="97" pathLength="120" strokeDasharray=".3 .7" strokeDashoffset=".15" /><circle cx="100" cy="100" r="96" pathLength="120" strokeDasharray=".5 9.5" strokeDashoffset=".25" strokeWidth="3" /></svg>
    <div className="hero-seal">
      <svg className="hero-seal-ring" viewBox="0 0 200 200" aria-hidden="true">
        <defs><path id="hero-seal-path" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0" /></defs>
        <text><textPath href="#hero-seal-path" textLength="498" lengthAdjust="spacing">{ring}</textPath></text>
      </svg>
      {shape !== "circle" && <span className="hero-emblem" aria-hidden="true"><Image src={brandLogo(council)} alt="" width={240} height={240} sizes="160px" /></span>}
    </div>
  </div>;
}
