"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { FooterArrow } from "@/components/icons";
import content from "@/content/initiatives/content.json";

type Photo = { src: string; alt: string; width: number; height: number; credit?: string; creditHref?: string };
type Card = { id: string; title: string; owner: string; summary: string; image: Photo; details?: string[]; pointsTitle?: string; points?: string[]; more?: Photo[]; links?: { label: string; href: string }[] };

const items: Card[] = content.items;

/** One card: a heading level, and what to do when it is opened. */
function InitiativeCard({ item, heading: Heading, onOpen }: { item: Card; heading: "h2" | "h3"; onOpen: (item: Card) => void }) {
  return <li className="initiatives__card">
    <div className="initiatives__image"><Image className="initiatives__photo" src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} sizes="(min-width: 768px) 27rem, (min-width: 560px) 45vw, 90vw" /></div>
    <div className="initiatives__content">
      <span className="initiatives__owner">{item.owner}</span>
      <Heading className="initiatives__title" id={`initiative-${item.id}`}>{item.title}</Heading>
      <p className="initiatives__summary">{item.summary}</p>
    </div>
    <button className="initiatives__open" type="button" aria-haspopup="dialog" aria-labelledby={`initiative-${item.id}`} onClick={() => onOpen(item)} />
  </li>;
}

/** Every initiative in one grid under one heading, with the home page's "Recent Initiatives" cards and popup. */
export function InitiativeGrid() {
  const [card, setCard] = useState<Card | null>(null);
  return <div className="original in-band"><section className="section section--white section--initiatives" aria-labelledby="initiatives-title">
    <div className="initiatives__inner">
      <div className="initiatives__header"><h1 className="section__heading" id="initiatives-title">{content.title}</h1></div>
      <ul className="in-grid">{items.map(item => <InitiativeCard key={item.id} item={item} heading="h2" onOpen={setCard} />)}</ul>
    </div>
    {card && <Details key={card.id} card={card} onClose={() => setCard(null)} />}
  </section></div>;
}

/** The strip on the home page and the President's Office page: the same cards and popups, chosen by id. */
export function InitiativeStrip({ ids }: { ids: readonly string[] }) {
  const [card, setCard] = useState<Card | null>(null);
  return <>
    <ul className="initiatives__grid" id="initiatives-cards">{ids.map(id => <InitiativeCard key={id} item={items.find(item => item.id === id)!} heading="h3" onOpen={setCard} />)}</ul>
    {card && <Details key={card.id} card={card} onClose={() => setCard(null)} />}
  </>;
}

function Details({ card, onClose }: { card: Card; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState({ scrollable: false, below: false, progress: 0 });
  const measure = useCallback(() => {
    const el = scroller.current!;
    const max = el.scrollHeight - el.clientHeight;
    const scrollable = max > 8;
    setScroll({ scrollable, below: scrollable && max - el.scrollTop > 12, progress: scrollable ? Math.min(100, Math.max(8, el.scrollTop / max * 100)) : 0 });
  }, []);
  useEffect(() => {
    dialog.current!.showModal();
    const observer = new ResizeObserver(measure);
    observer.observe(scroller.current!);
    observer.observe(scroller.current!.firstElementChild!);
    return () => observer.disconnect();
  }, [measure]);
  const close = () => dialog.current!.close();

  return <dialog ref={dialog} className="initiatives__dialog" aria-labelledby="initiative-details-title" onClose={onClose} onClick={event => { if (event.target === event.currentTarget) close(); }}
    data-scrollable={scroll.scrollable || undefined} data-more-below={scroll.below || undefined} style={{ "--scroll-progress": `${scroll.progress}%` } as CSSProperties}>
    <div className="initiatives__progress" aria-hidden="true"><span /></div>
    <button className="initiatives__close" type="button" aria-label="Close initiative details" onClick={close}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>
    <div className="initiatives__scroll" ref={scroller} onScroll={measure} tabIndex={0} role="region" aria-label="Initiative details">
      <div className="initiatives__dialog-content">
        <Image src={card.image.src} alt={card.image.alt} width={card.image.width} height={card.image.height} sizes="50rem" />
        <div className="initiatives__details">
          <span className="initiatives__owner">{card.owner}</span>
          <h2 className="initiatives__title" id="initiative-details-title">{card.title}</h2>
          <div className="initiatives__description">
            <p>{card.summary}</p>
            {card.details?.map(text => <p key={text}>{text}</p>)}
            {card.pointsTitle && <h3>{card.pointsTitle}</h3>}
            {card.points && <ul>{card.points.map(point => <li key={point}>{point}</li>)}</ul>}
            {card.image.credit && <p className="in-credit">Photo: <a href={card.image.creditHref} target="_blank" rel="noopener noreferrer">{card.image.credit}</a></p>}
          </div>
          {card.links && <div className="in-links">{card.links.map(link => /^https?:/.test(link.href)
            ? <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<FooterArrow /></a>
            : <Link key={link.href} href={link.href}>{link.label}<FooterArrow /></Link>)}</div>}
          {card.more && <div className="in-more">{card.more.map(photo => <figure key={photo.src}>
            <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="36rem" />
          </figure>)}</div>}
        </div>
      </div>
    </div>
    <div className="initiatives__fade" aria-hidden="true" />
  </dialog>;
}
