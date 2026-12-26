"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowIcon } from "@/components/icons";
import data from "@/content/events/interhall.json";

type Contest = (typeof data.events)[number];

/** Leans the card towards a mouse pointer, as the club cards do. */
function tilt(event: PointerEvent<HTMLLIElement>) {
  if (event.pointerType !== "mouse") return;
  const card = event.currentTarget, box = card.getBoundingClientRect();
  card.toggleAttribute("data-tilting", true);
  card.style.setProperty("--tilt-x", String((event.clientX - box.left) / box.width - 0.5));
  card.style.setProperty("--tilt-y", String((event.clientY - box.top) / box.height - 0.5));
}

function settle(event: PointerEvent<HTMLLIElement>) {
  const card = event.currentTarget;
  card.removeAttribute("data-tilting");
  card.style.setProperty("--tilt-x", "0");
  card.style.setProperty("--tilt-y", "0");
}

/** One contest card, with the club cards' hover lean and flip. */
function ContestCard({ event, full }: { event: Contest; full: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const front = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const flip = (next: boolean) => {
    setFlipped(next);
    // Keep keyboard users on the side that is now showing.
    requestAnimationFrame(() => (next ? back : front).current?.focus({ preventScroll: true }));
  };
  const words = <>
    <span className={event.image ? "ih-photo" : "ih-photo ih-photo-open"}>{event.image && <Image src={event.image} alt="" fill sizes="(max-width: 1000px) 26rem, 32vw" style={{ objectPosition: event.focus }} />}</span>
    <b>{event.name}</b><span className="ih-field">{event.field}</span><span>{event.text}</span>
  </>;
  return <li id={full ? event.id : undefined} data-flipped={flipped || undefined} style={{ "--pool": event.colour } as CSSProperties} onPointerMove={tilt} onPointerLeave={settle}>
    <div className="ih-tilt">
      {/* A placeholder has nothing on its back yet, so it does not turn over. */}
      {!event.about ? <div className="ih-card"><div className="ih-face ih-front ih-open">{words}</div></div> : <div className="ih-card">
        <button ref={front} type="button" className="ih-face ih-front" inert={flipped} onClick={() => flip(true)}>
          {words}
          <em>Flip for details<ArrowIcon /></em>
        </button>
        <div className="ih-face ih-back" inert={!flipped}>
          <h3>{event.name}</h3>
          <p>{event.about}</p>
          {(!full || event.href) && <Link href={full ? event.href : `/events/interhall#${event.id}`}>{full ? event.link : `More on ${event.name}`}<ArrowIcon /></Link>}
          <button ref={back} type="button" onClick={() => flip(false)}>Flip back</button>
        </div>
      </div>}
    </div>
  </li>;
}

/** Takneek, Galaxy, Inferno and the two placeholders. `full` links to the councils (the Interhall page). */
export function InterhallEvents({ full = false }: { full?: boolean }) {
  return <ul className="ih-events">{data.events.map(event => <ContestCard key={event.id} event={event} full={full} />)}</ul>;
}
