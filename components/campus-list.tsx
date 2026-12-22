"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { CampusMedia, StatusBadge, toneFor } from "@/components/campus-media";
import { ArrowIcon, CalendarIcon, ExternalIcon, PinIcon, SearchIcon } from "@/components/icons";

export type CampusEntry = {
  id: string; title: string; category: string; description: string;
  status: string; date?: string; venue?: string; image?: string; imageAlt?: string; imageFit?: "cover" | "contain";
  logo?: string; logoBg?: string; credit?: string; creditHref?: string;
  href: string; linkLabel: string; source: string; sourceLabel: string;
};

type Kind = "cards" | "events" | "feature";

const isExternal = (href: string) => /^https?:/.test(href);

function Cta({ item }: { item: CampusEntry }) {
  return <a className="campus-action" href={item.href} {...(isExternal(item.href) ? { rel: "noopener noreferrer" } : {})}>{item.linkLabel}{isExternal(item.href) ? <ExternalIcon /> : <ArrowIcon />}</a>;
}

function Meta({ item }: { item: CampusEntry }) {
  if (!item.date && !item.venue) return null;
  return <ul className="campus-meta">
    {item.date && <li><CalendarIcon /><span><b>When</b>{item.date}</span></li>}
    {item.venue && <li><PinIcon /><span><b>Where</b>{item.venue}</span></li>}
  </ul>;
}

function Entry({ item, kind, index }: { item: CampusEntry; kind: Kind; index: number }) {
  const sizes = kind === "cards" ? "(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 30vw" : kind === "events" ? "(max-width: 760px) 90vw, 280px" : "(max-width: 900px) 90vw, 560px";
  const media = <div className="campus-card-image"><CampusMedia src={item.image} alt={item.imageAlt ?? item.title} fit={item.imageFit} sizes={sizes} label={item.title} />
    {item.logo && <span className="campus-fest-logo" style={{ background: item.logoBg }}><Image src={item.logo} alt={`${item.title} logo`} width={160} height={160} sizes="96px" /></span>}
    {item.credit && <small className="campus-photo-credit">{item.creditHref ? <a href={item.creditHref} rel="noopener noreferrer">{item.credit}</a> : item.credit}</small>}
  </div>;
  const head = <div className="campus-card-meta"><span className="campus-category">{item.category}</span><StatusBadge status={item.status} /></div>;
  const source = null;

  if (kind === "events") {
    return <article className="campus-event">{media}
      <div className="campus-event-body">{head}<h3>{item.title}</h3><p>{item.description}</p><Meta item={item} /></div>
      <div className="campus-event-side"><Cta item={item} />{source}</div>
    </article>;
  }
  if (kind === "feature") {
    return <article className="campus-feature" data-flip={index % 2 === 1 || undefined}>{media}
      <div className="campus-feature-body"><span className="campus-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{head}<h3>{item.title}</h3><p>{item.description}</p><Meta item={item} /><Cta item={item} />{source}</div>
    </article>;
  }
  if (!item.image) {
    return <article className="campus-card campus-card-plain" style={{ "--tone": toneFor(item.title) } as React.CSSProperties}>
      <div className="campus-card-body"><span className="campus-card-chip" aria-hidden="true">{item.title.charAt(0)}</span>{head}<h3>{item.title}</h3><p>{item.description}</p><Cta item={item} />{source}</div>
    </article>;
  }
  return <article className="campus-card">{media}
    <div className="campus-card-body">{head}<h3>{item.title}</h3><p>{item.description}</p><Meta item={item} /><Cta item={item} />{source}</div>
  </article>;
}

export function CampusList({ items, kind = "cards", searchLabel = "Search campus activities", showStatusFilter = false, id, columns }: {
  items: CampusEntry[]; kind?: Kind; searchLabel?: string; showStatusFilter?: boolean; id?: string; columns?: 2 | 3;
}) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const inputId = useId();
  const categories = ["All", ...new Set(items.map(item => item.category))];
  const statuses = [...new Set(items.map(item => item.status))];
  const needle = query.trim().toLowerCase();
  const visible = items.filter(item => (category === "All" || item.category === category) && (status === "All" || item.status === status) && `${item.title} ${item.description} ${item.venue ?? ""} ${item.category}`.toLowerCase().includes(needle));
  const filtered = category !== "All" || status !== "All" || needle !== "";
  const countFor = (value: string) => value === "All" ? items.length : items.filter(item => item.category === value).length;
  const reset = () => { setQuery(""); setCategory("All"); setStatus("All"); };

  return <div id={id} className="campus-list" data-cols={columns}>
    <div className="campus-toolbar">
      <div className="campus-search">
        <label htmlFor={inputId}>{searchLabel}</label>
        <div className="campus-input"><SearchIcon />
          <input id={inputId} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by name or interest…" />
        </div>
      </div>
      {showStatusFilter && <div className="campus-select">
        <label htmlFor={`${inputId}-status`}>Show</label>
        <select id={`${inputId}-status`} value={status} onChange={event => setStatus(event.target.value)}><option>All</option>{statuses.map(value => <option key={value}>{value}</option>)}</select>
      </div>}
    </div>
    <div className="campus-filter-row">
      <div className="campus-filters" role="group" aria-label="Filter by category">{categories.map(value => <button type="button" key={value} aria-pressed={category === value} onClick={() => setCategory(value)}>{value}<small>{countFor(value)}</small></button>)}</div>
      <p className="campus-result-count" role="status">{visible.length} {visible.length === 1 ? "result" : "results"}{filtered && <> · <button type="button" onClick={reset}>Clear filters</button></>}</p>
    </div>
    <div className={`campus-results campus-results-${kind}`}>{visible.map((item, index) => <Entry key={item.id} item={item} kind={kind} index={index} />)}</div>
    {visible.length === 0 && <div className="campus-empty"><h3>No matches just yet</h3><p>Try a different interest or search term.</p><button type="button" onClick={reset}>Clear filters</button></div>}
  </div>;
}
