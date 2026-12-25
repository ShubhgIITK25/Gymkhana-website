"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/components/icons";

export type Initiative = { id: string; title: string; status: string; description: string; href: string; linkLabel: string; image: string; alt: string };

/** Cards that scroll sideways. Each opens a panel with the full text and a link to the programme's page. */
export function HomeInitiatives({ items }: { items: readonly Initiative[] }) {
  const grid = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [selected, setSelected] = useState(items[0]);

  useEffect(() => {
    const el = grid.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft <= 1, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => { observer.disconnect(); el.removeEventListener("scroll", update); };
  }, []);

  const scroll = (direction: 1 | -1) => {
    const el = grid.current;
    const card = el?.firstElementChild;
    if (!el || !card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap);
    el.scrollBy({ left: direction * step, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return <section className="section section--green section--dark section--gradient-left section--initiatives" aria-labelledby="initiatives-title">
    <div className="initiatives__inner">
      <div className="initiatives__header">
        <h2 className="section__heading" id="initiatives-title">Initiatives</h2>
        <Link className="initiatives__all" href="/initiatives">All Initiatives <ArrowIcon /></Link>
      </div>
      <div className="initiatives__strip">
        <ul ref={grid} className="initiatives__grid" id="initiatives-cards">{items.map(item => <li key={item.id} className="initiatives__card">
          <div className="initiatives__image"><Image className="initiatives__photo" src={item.image} alt={item.alt} width={800} height={600} sizes="(max-width: 560px) 90vw, (max-width: 768px) 45vw, 24rem" /></div>
          <div className="initiatives__content">
            <span className="initiatives__owner">{item.status}</span>
            <h3 className="initiatives__title" id={`initiative-${item.id}`}>{item.title}</h3>
            <p className="initiatives__summary">{item.description}</p>
          </div>
          <button className="initiatives__open" type="button" aria-haspopup="dialog" aria-labelledby={`initiative-${item.id}`} onClick={() => { setSelected(item); dialog.current?.showModal(); }} />
        </li>)}</ul>
        <div className="initiatives__controls">
          <button className="initiatives__control" type="button" aria-controls="initiatives-cards" aria-label="Scroll initiatives left" aria-disabled={edge.start} onClick={() => scroll(-1)}><ChevronLeftIcon /></button>
          <button className="initiatives__control" type="button" aria-controls="initiatives-cards" aria-label="Scroll initiatives right" aria-disabled={edge.end} onClick={() => scroll(1)}><ChevronRightIcon /></button>
        </div>
      </div>
      <dialog ref={dialog} className="initiatives__dialog" aria-labelledby="initiative-details-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <button className="initiatives__close" type="button" aria-label="Close initiative details" onClick={() => dialog.current?.close()}><CloseIcon /></button>
        <div className="initiatives__scroll">
          <Image src={selected.image} alt={selected.alt} width={1152} height={720} sizes="36rem" />
          <div className="initiatives__details">
            <span className="initiatives__owner">{selected.status}</span>
            <h2 className="initiatives__title" id="initiative-details-title">{selected.title}</h2>
            <div className="initiatives__description"><p>{selected.description}</p></div>
            <Link className="initiatives__all" href={selected.href}>{selected.linkLabel} <ArrowIcon /></Link>
          </div>
        </div>
      </dialog>
    </div>
  </section>;
}
