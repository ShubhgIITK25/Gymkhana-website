"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { BriefcaseIcon, BuildingIcon, ChevronDownIcon, CloseIcon, FooterArrow, GraduationIcon, HeartPulseIcon, LaptopIcon, SearchIcon, SignpostIcon, WalletIcon } from "@/components/icons";
import { plain } from "@/lib/plain";

export type GuideItem = {
  id: string; title: string; category: string; href: string; linkLabel: string;
  /** The line under the title in the list. */
  summary: string;
  /** More words the guide's search finds this by. */
  keywords: string;
  /** Shown in the popup. */
  description?: string;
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
const slug = (group: string) => plain(group).replaceAll(" ", "-");

const icons: Record<string, typeof SignpostIcon> = {
  "Getting Started": SignpostIcon, "Academics & Research": GraduationIcon, "Digital Services": LaptopIcon, "Careers & Opportunities": BriefcaseIcon,
  "Campus Living": BuildingIcon, "Financial Assistance": WalletIcon, "Health & Wellbeing": HeartPulseIcon,
};
const count = (number: number) => `${number} ${number === 1 ? "resource" : "resources"}`;

const RowText = ({ item }: { item: GuideItem }) => <span className="gd-row"><b>{item.title}</b><small>{item.summary}</small></span>;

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
    <button type="button" aria-haspopup="dialog" onClick={() => popup.current!.showModal()}><RowText item={item} /><FooterArrow /></button>
    <dialog ref={popup} className="gd-popup" aria-labelledby={`guide-${item.id}`} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className="gd-popup__content">
        <button type="button" className="gd-popup__close" aria-label="Close" onClick={close}><CloseIcon /></button>
        <h3 id={`guide-${item.id}`}>{item.title}</h3>
        {item.description && <p>{item.description}</p>}
        {item.facts && <dl>{item.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.text}</dd></div>)}</dl>}
        <ul className="gd-links">{links.map(link => <li key={link.href}><GuideLink href={link.href}>{link.label}</GuideLink></li>)}</ul>
      </div>
    </dialog>
  </>;
}

/** The guide as a directory of folding groups, with a search. A row with one link and no text opens the link; the others open a popup. */
export function GuideDirectory({ title, description, items }: { title: string; description: string; items: GuideItem[] }) {
  const groups = [...new Set(items.map(item => item.category))];
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(groups.slice(0, 2));
  const input = useRef<HTMLInputElement>(null);

  const words = plain(query).split(" ").filter(Boolean);
  const found = items.filter(item => {
    const text = plain([item.title, item.summary, item.keywords, item.category, ...(item.links ?? []).map(link => link.label)].join(" "));
    return words.every(word => text.includes(word));
  });
  const toggle = (group: string) => setOpen(names => names.includes(group) ? names.filter(name => name !== group) : [...names, group]);

  return <div className="gd">
    <div className="gd-hero"><div className="gd-inner">
      <h1>{title}</h1>
      <p className="gd-intro">{description}</p>
      <div className="gd-search" role="search">
        <SearchIcon />
        <input ref={input} type="text" value={query} onChange={event => setQuery(event.target.value)} aria-label="Search the student guide" placeholder="Search academic calendar, VPN, scholarships..." autoComplete="off" />
        {query && <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); input.current?.focus(); }}><CloseIcon /></button>}
      </div>
    </div></div>
    <div className="gd-inner gd-body" id="resources">
      <div className="gd-top">
        <div><h2>Browse resources</h2><p role="status">{words.length > 0 && `${count(found.length)} matching your search`}</p></div>
      </div>
      {found.length === 0 && <p className="gd-empty"><b>No matching resources</b>Try a different word.</p>}
      {groups.map(group => {
        const rows = found.filter(item => item.category === group);
        if (rows.length === 0) return null;
        const Icon = icons[group] ?? SignpostIcon;
        const isOpen = words.length > 0 || open.includes(group);
        return <section key={group} className="gd-fold" aria-labelledby={`${slug(group)}-title`}>
          <h3><button type="button" aria-expanded={isOpen} aria-controls={slug(group)} onClick={() => toggle(group)}>
            <span className="gd-icon"><Icon /></span><span id={`${slug(group)}-title`}>{group}</span><ChevronDownIcon />
          </button></h3>
          <ul id={slug(group)} className="gd-list" hidden={!isOpen}>{rows.map(item => <li key={item.id}>{item.links || item.description ? <PopupRow item={item} /> : <GuideLink href={item.href}><RowText item={item} /></GuideLink>}</li>)}</ul>
        </section>;
      })}
    </div>
  </div>;
}
