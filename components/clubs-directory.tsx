"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ClubCarousel } from "@/components/club-carousel";
import { clubs, councils, typeLabels, typePlurals, clubBlurb, clubPath } from "@/lib/bodies";
import { directoryFor } from "@/lib/council-directories";

const typeKeys = Object.keys(typeLabels);
/** How many cards the carousel shows before the full list takes over. */
const featuredCount = 6;

export function ClubsDirectory({ lockCouncil, logos = {} }: { lockCouncil?: string; logos?: Record<string, string> }) {
  const params = useSearchParams();
  const initialType = params.get("type");
  const initialCouncil = params.get("council");
  const [type, setType] = useState(initialType && typeKeys.includes(initialType) ? initialType : "all");
  const [council, setCouncil] = useState(lockCouncil ?? (initialCouncil && councils.some(c => c.slug === initialCouncil) ? initialCouncil : "all"));
  const [query, setQuery] = useState("");
  const id = useId();
  const needle = query.trim().toLowerCase();
  const pool = lockCouncil ? clubs.filter(club => club.council === lockCouncil) : clubs;
  const visible = pool.filter(club => (type === "all" || club.type === type) && (council === "all" || club.council === council) && `${club.name} ${club.description}`.toLowerCase().includes(needle));
  const reset = () => { setType("all"); setQuery(""); if (!lockCouncil) setCouncil("all"); };
  const filtered = type !== "all" || needle !== "" || (!lockCouncil && council !== "all");
  const countType = (key: string) => pool.filter(club => (key === "all" || club.type === key) && (council === "all" || club.council === council)).length;
  const owners = lockCouncil ? councils.filter(owner => owner.slug === lockCouncil) : councils;
  // A council page opens with a few rolling cards for browsing; the full list stays below for lookup.
  const carousel = Boolean(lockCouncil && directoryFor(lockCouncil));
  const featured = carousel ? visible.slice(0, featuredCount) : [];
  const singleType = Boolean(lockCouncil) && pool.length > 0 && pool.every(club => club.type === pool[0].type);

  return <div className="campus-list bodies-directory" data-carousel={carousel || undefined} data-toned={(carousel && directoryFor(lockCouncil)?.toned) || undefined}>
    <div className="campus-toolbar">
      <div className="campus-search"><label htmlFor={id}>Search clubs and teams</label>
        <div className="campus-input"><input id={id} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={directoryFor(lockCouncil)?.placeholder ?? "Try robotics, music or chess"} style={{ paddingLeft: 16 }} /></div></div>
      {!lockCouncil && <div className="campus-select"><label htmlFor={`${id}-c`}>Council</label>
        <select id={`${id}-c`} value={council} onChange={event => setCouncil(event.target.value)}><option value="all">All councils</option>{councils.map(c => <option key={c.slug} value={c.slug}>{c.short}</option>)}</select></div>}
    </div>
    <div className="campus-filter-row">
      {!singleType && <div className="campus-filters" role="group" aria-label="Filter by type">
        {["all", ...typeKeys].map(key => <button type="button" key={key} aria-pressed={type === key} onClick={() => setType(key)}>{key === "all" ? "All" : typePlurals[key]}<small>{countType(key)}</small></button>)}
      </div>}
      <p className="campus-result-count" role="status">{visible.length} {visible.length === 1 ? "group" : "groups"}{filtered && <> · <button type="button" onClick={reset}>Clear filters</button></>}</p>
    </div>
    {carousel && featured.length > 0 && <section className="bodies-carousel" aria-label="Featured groups">
      <ClubCarousel key={featured.map(club => club.id).join(",")} items={featured} council={lockCouncil!} logos={logos} />
    </section>}
    {carousel && visible.length > 0 && <h3 className="bodies-subhead">All {visible.length === 1 ? "group" : `${visible.length} groups`}</h3>}
    {owners.map(owner => {
      const group = visible.filter(club => club.council === owner.slug).sort((a, b) => a.name.localeCompare(b.name));
      if (group.length === 0) return null;
      return <section key={owner.slug} className="bodies-group" style={{ "--tone": owner.tone } as React.CSSProperties} aria-labelledby={`group-${owner.slug}`}>
        {!lockCouncil && <div className="bodies-group-head"><h2 id={`group-${owner.slug}`}><Link href={`/${owner.slug}`}>{owner.name}</Link></h2><span>{group.length} {group.length === 1 ? "group" : "groups"}</span></div>}
        <ul className="bodies-rows">{group.map(club => {
          return <li key={club.id}>
        <Link href={clubPath(club)} className="bodies-row">
          <b>{club.name}</b>
          <span className="bodies-row-text">{clubBlurb(club)}</span>
          <span className="bodies-row-type">{typeLabels[club.type]}</span>
        </Link>
      </li>
        })}</ul>
      </section>;
    })}
    {visible.length === 0 && <div className="campus-empty"><h3>No matches</h3><p>{lockCouncil && pool.length === 0 ? "No clubs are listed for this council yet." : "Try another word or type."}</p>{filtered && <button type="button" onClick={reset}>Clear filters</button>}</div>}
  </div>;
}