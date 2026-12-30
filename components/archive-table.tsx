"use client";

import { useState } from "react";

type Row = { post: string; name: string };
export type ArchiveYear = { year: string; people: readonly Row[] };

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

/** Pick a year, or search every year by name or post. The years come newest first; it opens on the newest one with a President on record, so not on a year that is mostly missing. */
export function ArchiveTable({ years }: { years: readonly ArchiveYear[] }) {
  const [year, setYear] = useState((years.find(item => item.people.some(person => person.post.startsWith("President"))) ?? years[0]).year);
  const [query, setQuery] = useState("");
  const words = plain(query).split(" ").filter(Boolean);
  const chosen = years.find(item => item.year === year)!;
  const rows = (words.length ? years : [chosen]).flatMap(item => item.people
    .filter(person => words.every(word => plain(`${person.name} ${person.post} ${item.year}`).includes(word)))
    .map(person => ({ ...person, year: item.year })));
  return <div className="ld-archive">
    <div className="ld-tools">
      <div className="ld-field"><label htmlFor="archive-year">Tenure year</label>
        <span className="ld-select"><select id="archive-year" value={year} onChange={event => { setYear(event.target.value); setQuery(""); }}>{years.map(item => <option key={item.year} value={item.year}>{item.year}</option>)}</select>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></span></div>
      <div className="ld-field ld-field--search"><label htmlFor="archive-search">Search</label>
        <span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
          <input id="archive-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Name or post" autoComplete="off" /></span></div>
    </div>
    <table className="ld-table">
      <thead><tr><th scope="col">Post</th><th scope="col">Name</th>{words.length > 0 && <th scope="col">Year</th>}</tr></thead>
      <tbody>{rows.map(row => <tr key={`${row.year}-${row.post}-${row.name}`}>
        <th scope="row">{row.post}</th><td>{row.name}</td>
        {words.length > 0 && <td>{row.year}</td>}
      </tr>)}
      {rows.length === 0 && <tr><td colSpan={3}>Nobody on record matches. Try a shorter word.</td></tr>}</tbody>
    </table>
    <p className="ld-foot" role="status">{words.length > 0 && `${rows.length} ${rows.length === 1 ? "match" : "matches"} in all years`}</p>
  </div>;
}
