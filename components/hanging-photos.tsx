"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type HangingPhoto = { id: string; title: string; shape: "wide" | "tall"; image: string; alt: string; focus?: string };

/** How long one print takes to spin round and settle, and the wait between one print and the next. */
const SPIN = 1900, WAIT = 2600;
/** The prints spin in this order, so two neighbours are never the last two to move. */
const order = [0, 2, 1, 3];

/** A bow tied over the top edge of a print. */
function Bow() {
  const loops = "M36 15C27-1 7-2 6 10s20 12 30 5C46-1 65-2 66 10s-20 12-30 5", tails = "M36 15c-3 10-12 15-15 27M36 15c4 9 11 14 13 24";
  return <svg className="hp-bow" viewBox="0 0 72 46" aria-hidden="true"><path d={tails} /><path d={loops} /><path className="hp-twist" d={tails} /><path className="hp-twist" d={loops} /><ellipse cx="36" cy="14.500" rx="5.500" ry="5" /></svg>;
}

function Face({ photo, side, hidden }: { photo: HangingPhoto; side: "front" | "back"; hidden: boolean }) {
  return <span className="hp-face" data-side={side} aria-hidden={hidden || undefined}>
    <Bow />
    <span className="hp-photo"><Image src={photo.image} alt={hidden ? "" : photo.alt} fill sizes="(max-width: 1000px) 18rem, 30vw" style={{ objectPosition: photo.focus }} /></span>
    <span className="hp-caption"><b>{photo.title}</b></span>
  </span>;
}

/** One print on its thread. It has two sides: the one you see, and the next photograph waiting behind it. */
function Print({ photos, turn, onTurn }: { photos: HangingPhoto[]; turn: number; onTurn: () => void }) {
  // The turn that has finished. The side facing away gets its next photograph only then, so it never changes in view.
  const [settled, setSettled] = useState(0);
  useEffect(() => {
    if (settled === turn) return;
    const timer = window.setTimeout(() => setSettled(turn), SPIN);
    return () => window.clearTimeout(timer);
  }, [settled, turn]);

  const at = (count: number) => photos[count % photos.length];
  const front = settled % 2 === 0 ? settled : settled + 1, back = settled % 2 === 0 ? settled + 1 : settled;
  return <span className="hp-swing" data-swing={turn === 0 ? undefined : turn % 2 ? "a" : "b"}>
    <span className="hp-thread" aria-hidden="true" />
    <button type="button" className="hp-print" style={{ "--turn": turn } as React.CSSProperties} aria-label={`${at(turn).title}. Turn to the next photograph`} onClick={onTurn}>
      <Face photo={at(front)} side="front" hidden={turn % 2 === 1} />
      <Face photo={at(back)} side="back" hidden={turn % 2 === 0} />
    </button>
  </span>;
}

/** "Life at IITK": prints tied to a red string. One after another they spin on their threads and show the next photograph. */
export function HangingPhotos({ items, more }: { items: readonly HangingPhoto[]; more: { label: string; href: string } }) {
  const wide = items.filter(item => item.shape === "wide"), tall = items.filter(item => item.shape === "tall");
  const every = (list: HangingPhoto[], start: number) => list.filter((_, index) => index % 2 === start);
  const spots = [every(wide, 0), every(tall, 0), every(wide, 1), every(tall, 1)];

  const [turns, setTurns] = useState([0, 0, 0, 0]);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const held = useRef(-1); // the print under the pointer or keyboard focus stays still
  const next = useRef(0);
  const last = useRef([0, 0, 0, 0]);

  const turn = (spot: number) => {
    const now = Date.now();
    if (now - last.current[spot] < SPIN + 100) return; // still spinning
    last.current[spot] = now;
    setTurns(current => current.map((value, index) => index === spot ? value + 1 : value));
  };

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update(); query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: .25 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || reduced || !seen) return;
    const timer = window.setInterval(() => {
      if (order[next.current % order.length] === held.current) next.current += 1;
      turn(order[next.current % order.length]);
      next.current += 1;
    }, WAIT);
    return () => window.clearInterval(timer);
  }, [paused, reduced, seen]);

  return <div className="hp" ref={root}>
    <div className="hp-scroll">
      <div className="hp-row">
        {/* The string dips where each print pulls on it; the numbers match the widths and --dip in the styles */}
        <svg className="hp-string" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-12 -30L13.700 62L39.500 88L65.300 80L91.100 48L112 -20" /><path className="hp-twist" d="M-12 -30L13.700 62L39.500 88L65.300 80L91.100 48L112 -20" />
        </svg>
        <ul>{spots.map((photos, spot) => <li key={spot} data-shape={photos[0].shape}
          onPointerEnter={event => { if (event.pointerType === "mouse") held.current = spot; }} onPointerLeave={() => { held.current = -1; }}
          onFocus={event => { if (event.target.matches(":focus-visible")) held.current = spot; }} onBlur={() => { held.current = -1; }}>
          <Print photos={photos} turn={turns[spot]} onTurn={() => turn(spot)} />
        </li>)}</ul>
      </div>
    </div>
    <div className="hp-foot">
      <p>Select a photograph to spin it round.</p>
      {!reduced && <button type="button" className="hp-pause" onClick={() => setPaused(value => !value)}>
        <svg viewBox="0 0 20 20" aria-hidden="true">{paused ? <path d="M6 3.500v13l11-6.500z" /> : <path d="M5 3.500h3.500v13H5zM11.500 3.500H15v13h-3.500z" />}</svg>{paused ? "Play" : "Pause"}
      </button>}
      <Link href={more.href}>{more.label}</Link>
    </div>
  </div>;
}
