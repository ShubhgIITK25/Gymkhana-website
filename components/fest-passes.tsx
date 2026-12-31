"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Fest } from "@/lib/fests";

/** A pass on a fabric strap. It hangs like a pendulum: a passing pointer pushes it, and it swings until it settles. */
function Pass({ fest, index }: { fest: Fest; index: number }) {
  const pass = useRef<HTMLAnchorElement>(null);
  const push = useRef<(speed: number) => void>(() => {});

  useEffect(() => {
    const element = pass.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let angle = 0, speed = 0, frame = 0, last = 0;
    const swing = (time: number) => {
      const step = Math.min((time - last) / 1000, 1 / 30);
      last = time;
      speed += (-26 * angle - 2.4 * speed) * step;
      angle += speed * step;
      const still = Math.abs(angle) < 0.05 && Math.abs(speed) < 0.3;
      if (still) angle = speed = frame = 0;
      else frame = requestAnimationFrame(swing);
      element.style.rotate = `${angle.toFixed(3)}deg`;
    };
    push.current = change => {
      speed = Math.max(-8.5, Math.min(8.5, speed + change));
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(swing); }
    };
    // Someone has just hung them up.
    const hung = setTimeout(() => push.current([6, -5, 5.5][index % 3]), 250 + index * 130);
    return () => { clearTimeout(hung); cancelAnimationFrame(frame); push.current = () => {}; };
  }, [index]);

  return <li>
    <a ref={pass} className="fest-pass" data-fest={fest.id} href={`#${fest.id}`} draggable={false} onPointerMove={event => push.current(event.movementX * 0.2)} onFocus={() => push.current(6)}>
      <span className="fest-strap" aria-hidden="true"><i /><i /></span>
      <span className="fest-badge">
        <span className="fest-slot" aria-hidden="true" />
        <span className="fest-badge-photo"><Image src={fest.photos[0].src} alt="" fill sizes="(max-width: 900px) 50vw, 26rem" priority style={{ objectPosition: fest.photos[0].focus }} /></span>
        <span className="fest-badge-logo"><Image src={fest.badge} alt="" width={192} height={192} /></span>
        <b>{fest.title}</b>
      </span>
    </a>
  </li>;
}

export function FestPasses({ fests }: { fests: Fest[] }) {
  return <ul className="fest-passes">{fests.map((fest, index) => <Pass key={fest.id} fest={fest} index={index} />)}</ul>;
}
