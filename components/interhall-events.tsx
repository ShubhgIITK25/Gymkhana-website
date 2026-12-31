"use client";

import Image from "next/image";
import type { CSSProperties, PointerEvent } from "react";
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

/** One contest card, with the club cards' hover lean. */
function ContestCard({ event }: { event: Contest }) {
  return <li id={event.id} style={{ "--pool": event.colour } as CSSProperties} onPointerMove={tilt} onPointerLeave={settle}>
    <div className="ih-card">
      <span className={event.image ? "ih-photo" : "ih-photo ih-photo-open"}>{event.image && <Image src={event.image} alt="" fill sizes="(max-width: 1000px) 26rem, 32vw" style={{ objectPosition: event.focus }} />}</span>
      <h3>{event.name}</h3>
      <p className="ih-field">{event.field}</p>
      <p>{event.text}</p>
    </div>
  </li>;
}

/** Takneek, Galaxy, Inferno, Anveshan and Riwayat. */
export function InterhallEvents() {
  return <ul className="ih-events">{data.events.map(event => <ContestCard key={event.id} event={event} />)}</ul>;
}
