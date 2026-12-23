"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "@/components/icons";

export type ReelPhoto = { id: string; title: string; credit: string; image: string; alt: string };

/** Whole photographs side by side, like frames on a strip. It scrolls by touch, wheel, keyboard or the two buttons. */
export function PhotoReel({ items, children }: { items: readonly ReelPhoto[]; children: React.ReactNode }) {
  const strip = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState<"start" | "end" | null>("start");

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const update = () => setEdge(el.scrollLeft < 8 ? "start" : el.scrollLeft + el.clientWidth > el.scrollWidth - 8 ? "end" : null);
    el.addEventListener("scroll", update, { passive: true });
    return () => el.removeEventListener("scroll", update);
  }, []);

  const move = (direction: 1 | -1) => {
    const el = strip.current;
    if (!el) return;
    const frames = [...el.children] as HTMLElement[];
    const inset = frames[0].offsetLeft;
    const target = direction === 1
      ? frames.find(frame => frame.offsetLeft - inset > el.scrollLeft + 8)
      : frames.findLast(frame => frame.offsetLeft - inset < el.scrollLeft - 8);
    if (target) el.scrollTo({ left: target.offsetLeft - inset, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return <>
    <div className="gr-head">{children}
      <div className="gr-buttons">
        <button type="button" aria-label="Previous photograph" disabled={edge === "start"} onClick={() => move(-1)}><ArrowIcon /></button>
        <button type="button" aria-label="Next photograph" disabled={edge === "end"} onClick={() => move(1)}><ArrowIcon /></button>
      </div>
    </div>
    <ul ref={strip} className="gr-strip" tabIndex={0} aria-label="Life at IITK photographs">
      {items.map(item => <li key={item.id}><figure>
        <Image src={item.image} alt={item.alt} width={1200} height={800} sizes="(max-width: 700px) 85vw, 60vw" />
        <figcaption><b>{item.title}</b></figcaption>
      </figure></li>)}
    </ul>
  </>;
}
