"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type Print = { id: string; caption: string; image: string; focus?: string; alt: string; href: string };

/** The wait before the line is pulled along by one print, and how long the pull takes. */
const WAIT = 4200, PULL = 1400;
/** How many prints pass while the opening scrolls out of view. */
const PAGE_SCROLL = 1.6;

const easeInOut = (t: number) => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
const easeOut = (t: number) => 1 - (1 - t) ** 3;
/** Which place on the string a print has: 0 is the middle, 1 the next to the right. Prints that leave on the left come back on the right. */
const placeOf = (index: number, moved: number, count: number) => {
  const place = index - 1 - moved;
  return place - count * Math.floor(place / count + .5);
};

/**
 * Captioned prints pegged to a string that is pulled along, so new photographs keep coming in from the right.
 * It moves by itself, with the page as it scrolls, and when dragged, swiped or scrolled sideways. The prints swing from the pull.
 * The script only says how far the line has moved (--moved, --place) and how far the prints swing (--sway); the styles place everything.
 */
export function PrintLine({ prints, label }: { prints: readonly Print[]; label: string }) {
  const line = useRef<HTMLDivElement>(null);
  const [stopped, setStopped] = useState(false);
  const stoppedNow = useRef(false);
  const count = prints.length;

  useEffect(() => { stoppedNow.current = stopped; }, [stopped]);

  useEffect(() => {
    const root = line.current; if (!root) return;
    // Read afresh each time: a print whose content changes is a new element, and must not be left standing still
    const all = () => [...root.querySelectorAll<HTMLElement>("li")];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let base = 0, page = 0, sway = 0, swaySpeed = 0, lastMoved = 0, lastSpeed = 0;
    let pull: { from: number; to: number; start: number; time: number; ease: (t: number) => number } | null = null;
    let drag: { id: number; x: number; from: number; active: boolean; at: number; speed: number } | null = null;
    let frame = 0, before = 0, timer = 0, wheelTimer = 0, seen = true, over = false, dragged = false;

    const pitch = () => root.querySelector<HTMLElement>("li")!.offsetWidth;
    const pageTarget = () => calm.matches ? 0 : Math.min(1, Math.max(0, window.scrollY / window.innerHeight)) * PAGE_SCROLL;

    const paint = (moved: number) => {
      root.style.setProperty("--moved", moved.toFixed(4));
      root.style.setProperty("--sway", sway.toFixed(3));
      all().forEach((item, index) => item.style.setProperty("--place", placeOf(index, moved, count).toFixed(4)));
    };
    const step = (now: number) => {
      const dt = Math.min(.033, Math.max(.001, (now - before) / 1000)); before = now;
      if (pull) {
        const t = Math.min(1, (now - pull.start) / pull.time);
        base = pull.from + (pull.to - pull.from) * pull.ease(t);
        if (t === 1) pull = null;
      }
      const target = pageTarget();
      page += (target - page) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - page) < .0005) page = target;

      const moved = base + page, speed = (moved - lastMoved) / dt, push = (speed - lastSpeed) / dt;
      lastMoved = moved; lastSpeed = speed;
      // Each print is a weight on a peg: it lags when the line is pulled, then rocks to rest
      swaySpeed += (-34 * sway - 1.9 * swaySpeed - 19 * Math.max(-14, Math.min(14, push))) * dt;
      sway = calm.matches ? 0 : Math.max(-11, Math.min(11, sway + swaySpeed * dt));
      const moving = pull || drag?.active || page !== target || Math.abs(sway) > .03 || Math.abs(swaySpeed) > .15;
      if (!moving) { sway = 0; swaySpeed = 0; }
      paint(moved);
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const wake = () => { if (!frame) { before = performance.now(); lastSpeed = 0; frame = requestAnimationFrame(step); } };
    const go = (to: number, time: number, ease: (t: number) => number) => {
      if (calm.matches) { base = to; pull = null; } else pull = { from: base, to, start: performance.now(), time, ease };
      wake();
    };
    const wait = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const busy = over || drag || pull || !seen || document.hidden || stoppedNow.current || calm.matches || root.contains(document.activeElement);
        if (!busy) go(Math.round(base) + 1, PULL, easeInOut);
        wait();
      }, WAIT);
    };

    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      dragged = false; pull = null;
      drag = { id: event.pointerId, x: event.clientX, from: base, active: false, at: base, speed: 0 };
    };
    const move = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const far = event.clientX - drag.x;
      if (!drag.active) {
        if (Math.abs(far) < 7) return;
        drag.active = true; dragged = true; root.setPointerCapture(drag.id); root.dataset.dragging = "";
      }
      base = drag.from - far / pitch();
      drag.speed = drag.speed * .7 + (base - drag.at) * .3; drag.at = base;
      wake();
    };
    const up = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const { active, speed, from } = drag; drag = null; delete root.dataset.dragging;
      if (active) {
        let to = Math.round(base + Math.max(-1, Math.min(1, speed * 9)));
        if (to === Math.round(from) && Math.abs(base - from) > .12) to += Math.sign(base - from); // a short flick is enough
        go(to, 750, easeOut);
      } else go(Math.round(base), 500, easeOut);
      wait();
    };
    // A drag that ends on a print must not open its link
    const click = (event: MouseEvent) => { if (dragged) { event.preventDefault(); event.stopPropagation(); dragged = false; } };
    const wheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault(); pull = null; base += event.deltaX / pitch(); wake();
      window.clearTimeout(wheelTimer); wheelTimer = window.setTimeout(() => go(Math.round(base), 450, easeOut), 130); wait();
    };
    // With the keyboard, the print that has focus comes to the middle
    const focus = (event: FocusEvent) => {
      const item = (event.target as HTMLElement).closest("li");
      if (!item || !(event.target as HTMLElement).matches(":focus-visible")) return;
      go(Math.round(base) + Math.round(placeOf(all().indexOf(item), Math.round(base), count)), 650, easeOut);
    };
    const enter = (event: PointerEvent) => { over = event.pointerType === "mouse" && !!(event.target as HTMLElement).closest(".hm-print"); };
    const leave = () => { over = false; };
    const noDrag = (event: DragEvent) => event.preventDefault();

    const observer = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }, { threshold: .35 });
    observer.observe(root);
    root.addEventListener("pointerdown", down); root.addEventListener("pointermove", move);
    root.addEventListener("pointerup", up); root.addEventListener("pointercancel", up);
    root.addEventListener("click", click, true); root.addEventListener("wheel", wheel, { passive: false });
    root.addEventListener("focusin", focus); root.addEventListener("pointerover", enter); root.addEventListener("pointerleave", leave);
    root.addEventListener("dragstart", noDrag); window.addEventListener("scroll", wake, { passive: true });
    page = pageTarget(); lastMoved = base + page; paint(lastMoved); wait();
    return () => {
      cancelAnimationFrame(frame); window.clearTimeout(timer); window.clearTimeout(wheelTimer); observer.disconnect();
      root.removeEventListener("pointerdown", down); root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerup", up); root.removeEventListener("pointercancel", up);
      root.removeEventListener("click", click, true); root.removeEventListener("wheel", wheel);
      root.removeEventListener("focusin", focus); root.removeEventListener("pointerover", enter); root.removeEventListener("pointerleave", leave);
      root.removeEventListener("dragstart", noDrag); window.removeEventListener("scroll", wake);
    };
  }, [count]);

  return <div className="hm-line" ref={line}>
    <svg className="hm-string" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0Q50 200 100 0" /><path className="hm-string-twist" d="M0 0Q50 200 100 0" /></svg>
    <ul className="hm-prints" aria-label={label}>
      {prints.map((print, index) => <li key={print.id} style={{ "--place": placeOf(index, 0, count) } as React.CSSProperties}>
        <span className="hm-hang"><Link className="hm-print" href={print.href} draggable={false}>
          <span className="hm-print-photo"><Image src={print.image} alt={print.alt} fill sizes="(max-width: 500px) 78vw, 34vw" style={{ objectPosition: print.focus }} draggable={false} {...(index < 3 ? { priority: true } : { loading: "eager" as const, fetchPriority: "low" as const })} /></span>
          <span className="hm-print-caption">{print.caption}</span>
        </Link></span>
        <svg className="hm-peg" viewBox="0 0 16 48" aria-hidden="true"><path fill="#c68a4e" d="M4 1h8l1.6 19L12.4 47H3.6L2.4 20z" /><path fill="#e3b27a" d="M4 1h3L6 20l.8 27H3.6L2.4 20z" /><path fill="#8a5426" d="M12 1l1.6 19-1.2 27h-1.5l1-27L10.6 1z" /><path fill="#6f6a63" d="M1 16.5h14V22H1z" /><path fill="#c9c4bb" d="M1 17.3h14v1.2H1zM1 20h14v.9H1z" /></svg>
      </li>)}
    </ul>
    <button type="button" className="hm-line-pause" onClick={() => setStopped(value => !value)}>{stopped ? "Let the photographs move" : "Stop the moving photographs"}</button>
  </div>;
}
