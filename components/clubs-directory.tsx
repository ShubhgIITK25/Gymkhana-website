"use client";

import { ClubEmblem } from "@/components/club-emblem";
import Link from "next/link";
import { useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ClubDeck } from "@/components/club-deck";
import { ArrowIcon, SearchIcon } from "@/components/icons";
import { clubs, councils, typeLabels, typePlurals, clubPath } from "@/lib/bodies";
import { directoryFor, monogram } from "@/lib/council-directories";
import type { GroupIdentity } from "@/lib/identity";

const typeKeys = Object.keys(typeLabels);

export function ClubsDirectory({ lockCouncil, logos = {}, identities = {} }: { lockCouncil?: string; logos?: Record<string, string>; identities?: Record<string, GroupIdentity> }) {
  const params = useSearchParams();
  const initialType = params.get("type");
  const initialCouncil = params.get("council");
  const [type, setType] = useState(initialType && typeKeys.includes(initialType) ? initialType : "all");
  const [council, setCouncil] = useState(lockCouncil ?? (initialCouncil && councils.some(c => c.slug === initialCouncil) ? initialCouncil : "all"));
  const [query, setQuery] = useState("");
  const id = useId();
  const needle = query.trim().toLowerCase();
  const pool = lockCouncil ? clubs.filter(club => club.council === lockCouncil) : clubs;
  const countType = (key: string) => pool.filter(club => (key === "all" || club.type === key) && (council === "all" || club.council === council)).length;
  // A type with no groups under the current council is not offered; if the chosen type vanishes, fall back to All.
  const shownTypes = typeKeys.filter(key => countType(key) > 0);
  const activeType = shownTypes.includes(type) ? type : "all";
  const visible = pool.filter(club => (activeType === "all" || club.type === activeType) && (council === "all" || club.council === council) && `${club.name} ${club.description}`.toLowerCase().includes(needle));
  const reset = () => { setType("all"); setQuery(""); if (!lockCouncil) setCouncil("all"); };
  const filtered = activeType !== "all" || needle !== "" || (!lockCouncil && council !== "all");

  // Councils with carousel settings get the 3D card deck; the all-councils directory keeps the grid.
  const settings = directoryFor(lockCouncil);
  const carousel = Boolean(settings) && pool.length > 0;
  const singleType = carousel && pool.every(club => club.type === pool[0].type);

  return <div className="campus-list bodies-directory" data-carousel={carousel || undefined} data-toned={(carousel && settings?.toned) || undefined}>
    <div className="campus-toolbar">
      <div className="campus-search"><label htmlFor={id}>Search clubs and teams</label>
        <div className="campus-input"><SearchIcon width={20} height={20} /><input id={id} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={settings?.placeholder ?? "Try robotics, music or chess"} /></div></div>
      {!lockCouncil && <div className="campus-select"><label htmlFor={`${id}-c`}>Council</label>
        <select id={`${id}-c`} value={council} onChange={event => setCouncil(event.target.value)}><option value="all">All councils</option>{councils.map(c => <option key={c.slug} value={c.slug}>{c.short}</option>)}</select></div>}
    </div>
    <div className="campus-filter-row">
      {!singleType && shownTypes.length > 1 && <div className="campus-filters" role="group" aria-label="Filter by type">
        {["all", ...shownTypes].map(key => <button type="button" key={key} aria-pressed={activeType === key} onClick={() => setType(key)}>{key === "all" ? "All" : typePlurals[key]}<small>{countType(key)}</small></button>)}
      </div>}
      <p className="campus-result-count" role="status">{visible.length} {visible.length === 1 ? "result" : "results"}{filtered && <> · <button type="button" onClick={reset}>Clear filters</button></>}</p>
    </div>
    {carousel && lockCouncil ? (
      visible.length > 0 && <ClubDeck key={visible.map(club => club.id).join(",")} items={visible} serials={Object.fromEntries(pool.map((club, i) => [club.id, i + 1]))} label={settings!.label} identities={identities} />
    ) : (lockCouncil ? [councils.find(c => c.slug === lockCouncil)!] : councils).map(owner => {
      const group = visible.filter(club => club.council === owner.slug);
      if (group.length === 0) return null;
      return <section key={owner.slug} className="bodies-group tile-section" style={{ "--tone": owner.tone } as React.CSSProperties} aria-labelledby={`group-${owner.slug}`}>
        {!lockCouncil && <div className="tiles-head"><h2 id={`group-${owner.slug}`}><Link href={`/${owner.slug}`}>{owner.name}</Link></h2><p><b>{group.length}</b> {group.length === 1 ? "group" : "groups"}</p></div>}
        <ul className="tile-grid">{group.map(club => <li key={club.id} className="tile-item" style={{ "--tone": owner.tone } as React.CSSProperties}>
          <Link href={clubPath(club)} className="tile" data-note={club.placement === "inferred" || undefined}>
            <span className="tile-plate" aria-hidden="true" />
            <span className="tile-top">{typeLabels[club.type]}</span>
            <span className="tile-emblem"><ClubEmblem logo={logos[club.slug]} monogram={monogram(club)} size="lg" dial /></span>
            <b className="tile-name" data-long={club.name.length > 26 || undefined}>{club.name}</b>
            <span className="tile-text">{club.description}</span>
            <span className="tile-cue" aria-hidden="true">More</span>
            <span className="tile-go"><span>Open club page</span><ArrowIcon /></span>
            {club.placement === "inferred" && <small className="tile-note">Council placement inferred</small>}
          </Link>
        </li>)}</ul>
      </section>;
    })}
    {visible.length === 0 && <div className="campus-empty"><h3>No matches</h3><p>{lockCouncil && pool.length === 0 ? "No clubs are listed for this council yet." : "Try another word or type."}</p>{filtered && <button type="button" onClick={reset}>Clear filters</button>}</div>}
  </div>;
}
