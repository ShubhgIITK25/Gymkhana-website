"use client";

import Link from "next/link";
import { useRef } from "react";
import { CloseIcon, ExternalIcon } from "@/components/icons";

export type GuideItem = {
  id: string; title: string; category: string; href: string; linkLabel: string;
  /** Only what the links do not already say. */
  description?: string;
  /** A short note beside the title: who it is for, or when it is open. */
  status?: string;
  /** Several links in place of the single one. */
  links?: { label: string; href: string }[];
  /** Short labelled lines under the description, such as bus routes. */
  facts?: { label: string; text: string }[];
  /** Shows the title alone in the list and opens the text and links in a popup. */
  popup?: boolean;
};

/** Starts a call or an email, so it needs no new tab. */
const isContact = (href: string) => /^(tel|mailto):/.test(href);
/** A PDF kept on this site, which needs the GitHub Pages folder in front. */
const isFile = (href: string) => href.startsWith("/documents/");
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const slug = (group: string) => group.toLowerCase().replace(/\W+/g, "-");

function GuideLink({ href, label }: { href: string; label: string }) {
  if (isContact(href)) return <a href={href}>{label}</a>;
  const text = <>{label}<ExternalIcon /><span className="sr-only"> (opens in a new tab)</span></>;
  return href.startsWith("/") && !isFile(href)
    ? <Link href={href} target="_blank">{text}</Link>
    : <a href={isFile(href) ? `${base}${href}` : href} target="_blank" rel="noopener noreferrer">{text}</a>;
}

function Links({ item }: { item: GuideItem }) {
  return <ul className="gd-links">{(item.links ?? [{ label: item.linkLabel, href: item.href }]).map(link => <li key={link.href}><GuideLink {...link} /></li>)}</ul>;
}

function Row({ item }: { item: GuideItem }) {
  return <li className="gd-row">
    <div className="gd-about"><h3>{item.title}{item.status && <small>{item.status}</small>}</h3>{item.description && <p>{item.description}</p>}</div>
    <Links item={item} />
  </li>;
}

/** The whole row opens the popup. */
function PopupRow({ item }: { item: GuideItem }) {
  const popup = useRef<HTMLDialogElement>(null);
  const close = () => popup.current!.close();
  return <li className="gd-row gd-row--popup">
    <div className="gd-about"><h3 id={`guide-${item.id}`}>{item.title}{item.status && <small>{item.status}</small>}</h3></div>
    <button type="button" className="gd-open" aria-haspopup="dialog" aria-describedby={`guide-${item.id}`} onClick={() => popup.current!.showModal()}>View details</button>
    <dialog ref={popup} className="gd-popup" aria-labelledby={`guide-popup-${item.id}`} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className="gd-popup__content">
        <button type="button" className="gd-popup__close" aria-label="Close" onClick={close}><CloseIcon /></button>
        <h2 id={`guide-popup-${item.id}`}>{item.title}</h2>
        {item.status && <p className="gd-popup__status">{item.status}</p>}
        {item.description && <p>{item.description}</p>}
        {item.facts && <dl>{item.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.text}</dd></div>)}</dl>}
        <Links item={item} />
      </div>
    </dialog>
  </li>;
}

/** The guide's resources in groups: a heading, then a list. */
export function GuideList({ items }: { items: GuideItem[] }) {
  const groups = [...new Set(items.map(item => item.category))];
  return <div id="resources" className="gd">
    <nav className="gd-jump" aria-label="Sections of this guide">{groups.map(group => <a key={group} href={`#${slug(group)}`}>{group}</a>)}</nav>
    {groups.map(group => <section key={group} id={slug(group)} className="gd-group" aria-labelledby={`${slug(group)}-title`}>
      <h2 id={`${slug(group)}-title`}>{group}</h2>
      <ul className="gd-list">{items.filter(item => item.category === group).map(item => item.popup ? <PopupRow key={item.id} item={item} /> : <Row key={item.id} item={item} />)}</ul>
    </section>)}
  </div>;
}
