"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { clubPath, type Club } from "@/lib/bodies";

const initials: Record<string, string> = {
  "robotics-club": "RC", "electronics-club": "EC", "astronomy-club": "AC",
  "aeromodelling-club": "AM", financeclub: "FA", pclub: "PC", "speedcubing-club": "SC",
  "brain-and-cognitive-society": "BCS", descon: "DS", "game-development-society": "GDS",
  "iitk-consulting-group": "ICG", "science-coffee-house": "SCH", "aerial-robotics": "AR",
  auv: "AUV", era: "ERA", humanoid: "TH", motorsports: "IM", "team-vision": "TV",
  "outreach-and-connect-wing": "OCW", web: "W",
};

const number = (n: number) => String(n).padStart(2, "0");

export function ClubCarousel({ items }: { items: Club[] }) {
  const [active, setActive] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef<[number, number] | null>(null);
  const count = items.length;
  const move = useCallback((steps: number) => {
    setFlipped(false);
    setActive(index => (index + steps + count) % count);
  }, [count]);

  useEffect(() => {
    const element = stage.current;
    if (!element || count < 2) return;
    let total = 0, last = 0, lastMove = 0, turns = 0;
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || !element) return;
      const rect = element.getBoundingClientRect();
      const vertical = Math.abs(event.deltaY) >= Math.abs(event.deltaX);
      // Let the page scroll into view and continue after one full revolution.
      if (vertical && (rect.top < 0 || rect.bottom > window.innerHeight)) return;
      const delta = (vertical ? event.deltaY : event.deltaX) * (event.deltaMode ? 40 : 1);
      const now = performance.now();
      if (vertical && turns * Math.sign(delta) >= count && now - lastMove > 450) return;
      event.preventDefault();
      if (now - last > 160 || total * delta < 0) total = 0;
      last = now;
      if (now - lastMove < 420) return;
      total += delta;
      if (Math.abs(total) < 34) return;
      const direction = Math.sign(total);
      if (vertical) turns = Math.sign(turns) === direction ? turns + direction : direction;
      move(direction);
      lastMove = now;
      total = 0;
    }
    function reset() { turns = total = 0; }
    element.addEventListener("wheel", wheel, { passive: false });
    element.addEventListener("pointerleave", reset);
    return () => {
      element.removeEventListener("wheel", wheel);
      element.removeEventListener("pointerleave", reset);
    };
  }, [count, move]);

  return <div className="club-carousel" role="region" aria-label="Science and Technology clubs"
    aria-roledescription="carousel" onKeyDown={event => {
      if (event.key === "Escape") setFlipped(false);
      if (count > 1 && ["ArrowRight", "ArrowLeft"].includes(event.key)) {
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
        stage.current?.focus({ preventScroll: true });
      }
    }}>
    {count > 1 && <p className="club-scroll-tip">Scroll or swipe to browse</p>}
    <div className="club-stage" ref={stage} tabIndex={-1}
      onTouchStart={event => {
        const point = event.touches[0];
        touch.current = [point.clientX, point.clientY];
      }}
      onTouchEnd={event => {
        if (!touch.current || count < 2) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - touch.current[0];
        const dy = point.clientY - touch.current[1];
        if (Math.abs(dx) > Math.max(35, Math.abs(dy))) move(dx < 0 ? 1 : -1);
        touch.current = null;
      }}>
      {items.map((club, i) => {
        const offset = (i - active + count) % count;
        const position = offset > count / 2 ? offset - count : offset;
        const distance = Math.abs(position);
        const back = !distance && flipped;
        return <div key={club.id} className="club-slot" data-distance={distance}
          aria-hidden={distance !== 0} style={{
            "--position": position, "--depth": distance, zIndex: count - distance,
          } as CSSProperties}>
          <div className="club-turn" data-flipped={back}>
            <button className="club-face club-front" type="button" inert={back}
              tabIndex={distance ? -1 : 0} aria-label={distance ? club.name : `Flip ${club.name} for details`}
              onClick={event => {
                if (distance) move(position);
                else {
                  const backButton = event.currentTarget.nextElementSibling?.querySelector("button");
                  setFlipped(true);
                  requestAnimationFrame(() => backButton?.focus({ preventScroll: true }));
                }
              }}>
              <span className="club-index">S&amp;T <span>№ {number(i + 1)}</span></span>
              <span className="club-seal" aria-hidden="true">{initials[club.slug] ?? club.name[0]}</span>
              <strong>{club.name}</strong>
              <span className="club-hint">{distance ? "View club" : "Flip card"} <span aria-hidden="true">↻</span></span>
            </button>
            <div className="club-face club-back" inert={!back}>
              <button type="button" onClick={event => {
                const front = event.currentTarget.parentElement?.previousElementSibling;
                setFlipped(false);
                if (front instanceof HTMLElement) requestAnimationFrame(() => front.focus({ preventScroll: true }));
              }}>↶ Flip back</button>
              <strong>{club.name}</strong>
              <p>{club.description}</p>
              {club.placement === "inferred" && <small>Council placement inferred</small>}
              <Link href={clubPath(club)}>Explore club →</Link>
            </div>
          </div>
        </div>;
      })}
    </div>
    {count > 1 && <div className="club-controls">
      <button type="button" aria-label="Previous club" onClick={() => move(-1)}>←</button>
      <span role="status" aria-atomic="true"><span className="sr-only">{items[active].name} </span>{number(active + 1)} / {number(count)}</span>
      <button type="button" aria-label="Next club" onClick={() => move(1)}>→</button>
    </div>}
  </div>;
}
