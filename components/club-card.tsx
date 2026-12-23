import Link from "next/link";
import type { Ref } from "react";
import { ClubEmblem } from "@/components/club-emblem";
import { ArrowIcon, ExternalIcon, FlipIcon } from "@/components/icons";
import { clubPath, typeLabels, type DeckItem } from "@/lib/bodies";
import { directoryFor, monogram } from "@/lib/council-directories";
import type { GroupIdentity } from "@/lib/identity";

export const twoDigits = (n: number) => String(n).padStart(2, "0");

/** Two-sided club card. The deck places it and turns it over on click; this file only knows what is printed on each side. */
export function ClubCard({ club, serial, identity, active, flipped, frontRef, backRef }: {
  club: DeckItem; /** Fixed number of the club in its council, so it survives searching. */ serial: number; identity?: GroupIdentity;
  active: boolean; flipped: boolean; frontRef?: Ref<HTMLButtonElement>; backRef?: Ref<HTMLButtonElement>;
}) {
  const directory = directoryFor(club.council);
  const tag = directory?.tag ?? club.council.toUpperCase();
  const type = typeLabels[club.type];
  const logo = identity?.logo;
  const links = [
    ["Website", identity?.website], ["Instagram", identity?.instagram], ["GitHub", identity?.github],
    ["Contact", identity?.email && `mailto:${identity.email}`],
    // Clubs with no site of their own still get one outside link, named for where it goes.
    [club.ownPage === false ? "Council website" : "Institute page", identity?.website ? undefined : club.href],
  ].filter((link): link is [string, string] => Boolean(link[1]));

  return <div className="card-turn" data-flipped={flipped}>
    <button ref={frontRef} type="button" className="card-face card-front" inert={flipped} tabIndex={active ? 0 : -1}
      aria-label={active ? `${club.name}. Flip card for details` : `Show details for ${club.name}`}>
      <span className="card-row"><span>{tag}</span><span>Nº {twoDigits(serial)}</span></span>
      <ClubEmblem logo={logo} monogram={monogram(club)} size="lg" dial />
      <strong className="card-name" data-long={club.name.length > 28 || undefined}>{club.name}</strong>
      <span className="card-row"><span>{type}</span><span className="card-hint">{active ? "Flip card" : "Flip"} <FlipIcon /></span></span>
    </button>

    <div className="card-face card-back" inert={!flipped}>
      <span className="card-row"><span>{tag}</span><span>Nº {twoDigits(serial)}</span></span>
      <div className="card-title"><ClubEmblem logo={logo} monogram={monogram(club)} size="md" /><strong className="card-name" data-long={club.name.length > 28 || undefined}>{club.name}</strong></div>
      <p>{club.description}</p>
      <ul className="card-tags" aria-label="Focus">{[type, ...(directory?.focus?.[club.slug] ?? [])].map(item => <li key={item}>{item}</li>)}</ul>
      {club.placement === "inferred" && <small>Council placement inferred</small>}
      <ul className="card-links">
        {links.map(([label, href]) => <li key={label}><a href={href} rel="noopener noreferrer" draggable={false}>{label}<ExternalIcon /><span className="sr-only"> (opens another site)</span></a></li>)}
        <li><Link className="card-main-link" href={club.path ?? clubPath(club)} draggable={false}>Open {club.path ? "wing" : "club"} page<ArrowIcon /></Link></li>
      </ul>
      {/* Stretched over the whole back, under the links, so a click anywhere turns the card over. */}
      <button ref={backRef} type="button" className="card-return">Flip back <FlipIcon /></button>
    </div>
  </div>;
}
