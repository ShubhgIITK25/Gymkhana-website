"use client";

import Link from "next/link";
import { useRef } from "react";
import { CloseIcon, FooterArrow } from "@/components/icons";

export type GuideItem = {
  id: string; title: string; category: string; href: string; linkLabel: string;
  /** Shown in the popup. */
  description?: string;
  /** A short note under the popup's title: who it is for, or when it is open. */
  status?: string;
  /** Several links in place of the single one. */
  links?: { label: string; href: string }[];
  /** Short labelled lines under the description, such as bus routes. */
  facts?: { label: string; text: string }[];
};

/** Starts a call or an email, so it needs no new tab. */
const isContact = (href: string) => /^(tel|mailto):/.test(href);
/** A PDF kept on this site, which needs the GitHub Pages folder in front. */
const isFile = (href: string) => href.startsWith("/documents/");
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const slug = (group: string) => group.toLowerCase().replace(/\W+/g, "-");

function GuideLink({ href, children }: { href: string; children: React.ReactNode }) {
  if (isContact(href)) return <a href={href}>{children}</a>;
  const text = <>{children}<FooterArrow /><span className="sr-only"> (opens in a new tab)</span></>;
  return href.startsWith("/") && !isFile(href)
    ? <Link href={href} target="_blank">{text}</Link>
    : <a href={isFile(href) ? `${base}${href}` : href} target="_blank" rel="noopener noreferrer">{text}</a>;
}

/** Opens the item's text and links in a popup. */
function PopupRow({ item }: { item: GuideItem }) {
  const popup = useRef<HTMLDialogElement>(null);
  const close = () => popup.current!.close();
  const links = item.links ?? [{ label: item.linkLabel, href: item.href }];
  return <>
    <button type="button" aria-haspopup="dialog" onClick={() => popup.current!.showModal()}><span>{item.title}</span><FooterArrow /></button>
    <dialog ref={popup} className="gd-popup" aria-labelledby={`guide-${item.id}`} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className="gd-popup__content">
        <button type="button" className="gd-popup__close" aria-label="Close" onClick={close}><CloseIcon /></button>
        <h3 id={`guide-${item.id}`}>{item.title}</h3>
        {item.status && <p className="gd-popup__status">{item.status}</p>}
        {item.description && <p>{item.description}</p>}
        {item.facts && <dl>{item.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.text}</dd></div>)}</dl>}
        <ul className="gd-links">{links.map(link => <li key={link.href}><GuideLink href={link.href}>{link.label}</GuideLink></li>)}</ul>
      </div>
    </dialog>
  </>;
}

/** The guide's resources in groups, as the Senate page lists its nominees. A row with one link and no text opens the link; the others open a popup. */
export function GuideList({ items }: { items: GuideItem[] }) {
  const groups = [...new Set(items.map(item => item.category))];
  return <div id="resources" className="gd">
    <nav className="gd-jump" aria-label="Sections of this guide">{groups.map(group => <a key={group} href={`#${slug(group)}`}>{group}</a>)}</nav>
    <div className="gd-groups">{groups.map(group => <section key={group} id={slug(group)} className="gd-group" aria-labelledby={`${slug(group)}-title`}>
      <h2 id={`${slug(group)}-title`}>{group}</h2>
      <ul className="gd-list">{items.filter(item => item.category === group).map(item => <li key={item.id}>{item.links || item.description ? <PopupRow item={item} /> : <GuideLink href={item.href}><span>{item.title}</span></GuideLink>}</li>)}</ul>
    </section>)}</div>
  </div>;
}
