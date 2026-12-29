"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useDaysToGo } from "@/components/fest-countdown";
import type { Fest } from "@/lib/fests";

/** A pass on a lanyard. It hangs like a pendulum: a passing pointer pushes it, and it swings until it settles. */
function Pass({ fest, index }: { fest: Fest; index: number }) {
  const pass = useRef<HTMLAnchorElement>(null);
  const push = useRef<(speed: number) => void>(() => {});
  const days = useDaysToGo(fest.start, fest.end);

  useEffect(() => {
    const element = pass.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let angle = 0, speed = 0, frame = 0, last = 0;
    const swing = (time: number) => {
      const step = Math.min((time - last) / 1000, 1 / 30);
      last = time;
      speed += (-26 * angle - 1.5 * speed) * step;
      angle += speed * step;
      const still = Math.abs(angle) < 0.05 && Math.abs(speed) < 0.3;
      if (still) angle = speed = frame = 0;
      else frame = requestAnimationFrame(swing);
      element.style.rotate = `${angle.toFixed(3)}deg`;
    };
    push.current = change => {
      speed = Math.max(-110, Math.min(110, speed + change));
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(swing); }
    };
    // Someone has just hung them up.
    const hung = setTimeout(() => push.current([62, -48, 70][index % 3]), 250 + index * 130);
    return () => { clearTimeout(hung); cancelAnimationFrame(frame); push.current = () => {}; };
  }, [index]);

  return <li>
    <a ref={pass} className="fest-pass" data-fest={fest.id} href={`#${fest.id}`} draggable={false} onPointerMove={event => push.current(event.movementX * 2.2)} onFocus={() => push.current(36)}>
      <span className="fest-strap" aria-hidden="true" />
      <span className="fest-badge">
        <span className="fest-badge-photo"><Image src={fest.photos[0].src} alt="" fill sizes="(max-width: 900px) 30vw, 15rem" priority style={{ objectPosition: fest.photos[0].focus }} /></span>
        <span className="fest-badge-logo" style={{ background: fest.logoBg }}><Image src={fest.logo} alt="" width={96} height={96} /></span>
        <b>{fest.title}</b>
        <span>{fest.category}</span>
        <span className="fest-badge-date">{fest.short}</span>
      </span>
      {days !== null && days >= 0 && <span className="fest-sticker">{days === 0 ? "On now" : <><b>{days}</b> {days === 1 ? "day" : "days"} to go</>}</span>}
    </a>
  </li>;
}

const bulbs = [0.1, 0.26, 0.42, 0.58, 0.74, 0.9];
/** The string of lights sags between the knots the passes hang from. */
function Lights() {
  return <span className="fest-lights" aria-hidden="true">
    {[-5, -4, -3, -2, -1, 0, 1, 2, 3].map(swag => <span key={swag} style={{ "--swag": swag } as React.CSSProperties}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0Q50 100 100 0" /></svg>
      {bulbs.map((at, index) => <i key={at} style={{ left: `${at * 100}%`, top: `${200 * at * (1 - at)}%`, "--order": (swag + 5) * bulbs.length + index } as React.CSSProperties} />)}
    </span>)}
  </span>;
}

export function FestPasses({ fests }: { fests: Fest[] }) {
  return <div className="fest-rail">
    <Lights />
    <ul className="fest-passes">{fests.map((fest, index) => <Pass key={fest.id} fest={fest} index={index} />)}</ul>
  </div>;
}
