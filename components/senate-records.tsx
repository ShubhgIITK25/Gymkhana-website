"use client";

import { useState } from "react";
import { DownloadIcon, SearchIcon } from "@/components/icons";
import { longDate, type SenateRecord } from "@/lib/senate";

// A plain download link does not get the GitHub Pages folder added by Next, so it is added here.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const types = ["All", "Agenda", "Minutes", "Resolution"];

/** Agendas, minutes and resolutions, filtered by Senate session, type and words in the title. */
export function SenateRecords({ records }: { records: readonly SenateRecord[] }) {
  const sessions = ["All", ...Array.from(new Set(records.map(record => record.session))).sort().reverse()];
  const [session, setSession] = useState("All");
  const [type, setType] = useState("All");
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matched = records.filter(record => (type === "All" || record.type === type) && record.title.toLowerCase().includes(term));
  const inSession = (value: string) => matched.filter(record => value === "All" || record.session === value);
  const shown = [...inSession(session)].sort((a, b) => b.date.localeCompare(a.date));
  const reset = () => { setSession("All"); setType("All"); setQuery(""); };

  return <div>
    <div className="campus-toolbar">
      <div className="campus-search">
        <label htmlFor="record-search">Search records</label>
        <div className="campus-input"><SearchIcon />
          <input id="record-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by title…" />
        </div>
      </div>
      <div className="campus-select">
        <label htmlFor="record-type">Type</label>
        <select id="record-type" value={type} onChange={event => setType(event.target.value)}>{types.map(value => <option key={value}>{value}</option>)}</select>
      </div>
    </div>
    <div className="campus-filter-row">
      <div className="campus-filters" role="group" aria-label="Show records by Senate session">{sessions.map(value =>
        <button key={value} type="button" aria-pressed={session === value} onClick={() => setSession(value)}>{value}<small>{inSession(value).length}</small></button>)}</div>
      <p className="campus-result-count" role="status">{shown.length} {shown.length === 1 ? "record" : "records"}</p>
    </div>
    <ul className="senate-records">{shown.map(record => <li key={record.id}>
      <div><b>{record.title}</b><span>{[record.type, longDate(record.date), record.status].filter(Boolean).join(" · ")}</span></div>
      {record.file
        ? <a href={`${base}${record.file}`} download>PDF<DownloadIcon /><span className="sr-only"> of {record.title}</span></a>
        : <span>Not uploaded yet</span>}
    </li>)}</ul>
    {shown.length === 0 && <div className="campus-empty"><h3>No records found</h3><p>Try another session, type or search term.</p><button type="button" onClick={reset}>Clear filters</button></div>}
  </div>;
}
