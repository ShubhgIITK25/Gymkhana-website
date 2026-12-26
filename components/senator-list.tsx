"use client";

import { useState } from "react";
import { SearchIcon } from "@/components/icons";
import type { Batch, Senator } from "@/lib/office-holders";

/** Senators by batch. Search by name, pick a programme, or pick a batch year; all three come from people.json. */
export function SenatorList({ batches, senators }: { batches: readonly Batch[]; senators: readonly Senator[] }) {
  const years = ["All", ...Array.from(new Set(batches.map(batch => batch.filter))).sort().reverse()];
  const programmes = ["All", ...Array.from(new Set(batches.flatMap(batch => batch.programmes)))];
  const [year, setYear] = useState("All");
  const [programme, setProgramme] = useState("All");
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();

  // Name and programme narrow the list first, so each year tab shows how many it would leave.
  const matched = senators.filter(senator => {
    const batch = batches.find(item => item.id === senator.batch);
    return batch && (programme === "All" || batch.programmes.includes(programme)) && senator.name.toLowerCase().includes(term);
  });
  const inYear = (value: string) => matched.filter(senator => value === "All" || batches.find(batch => batch.id === senator.batch)?.filter === value);
  const shown = inYear(year);
  const filtered = year !== "All" || programme !== "All" || query !== "";
  const reset = () => { setYear("All"); setProgramme("All"); setQuery(""); };

  return <div className="senators">
    <div className="campus-toolbar">
      <div className="campus-search">
        <label htmlFor="senator-search">Search senators</label>
        <div className="campus-input"><SearchIcon />
          <input id="senator-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by name…" />
        </div>
      </div>
      <div className="campus-select">
        <label htmlFor="senator-programme">Programme</label>
        <select id="senator-programme" value={programme} onChange={event => setProgramme(event.target.value)}>{programmes.map(value => <option key={value}>{value}</option>)}</select>
      </div>
    </div>
    <div className="campus-filter-row">
      <div className="campus-filters" role="group" aria-label="Show senators by batch year">{years.map(value =>
        <button key={value} type="button" aria-pressed={year === value} onClick={() => setYear(value)}>{value}<small>{inYear(value).length}</small></button>)}</div>
      <p className="campus-result-count" role="status">{shown.length} {shown.length === 1 ? "senator" : "senators"}{filtered && <> · <button type="button" onClick={reset}>Clear filters</button></>}</p>
    </div>
    <div className="senator-groups">{batches.map(batch => {
      const members = shown.filter(senator => senator.batch === batch.id);
      return members.length > 0 && <section key={batch.id} className="senator-group" aria-labelledby={`sg-${batch.id}`}>
        <h3 id={`sg-${batch.id}`}>{batch.full}<small>{members.length}</small></h3>
        <ul>{members.map(senator => <li key={senator.id}>{senator.name}</li>)}</ul>
      </section>;
    })}</div>
    {shown.length === 0 && <div className="campus-empty"><h3>No senators match</h3><p>Try another name, programme or year.</p><button type="button" onClick={reset}>Clear filters</button></div>}
  </div>;
}
