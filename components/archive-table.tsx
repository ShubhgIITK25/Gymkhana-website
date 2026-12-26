"use client";

import { useState } from "react";

type Row = { post: string; name: string; email?: string };
export type ArchiveYear = { year: string; label: string; from: string; note?: string; people: readonly Row[] };

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

/** Pick a year, or search every year by name, post or email. The years come newest first. */
export function ArchiveTable({ years }: { years: readonly ArchiveYear[] }) {
  const [year, setYear] = useState(years[0].year);
  const [query, setQuery] = useState("");
  const words = plain(query).split(" ").filter(Boolean);
  const chosen = years.find(item => item.year === year)!;
  const rows = (words.length ? years : [chosen]).flatMap(item => item.people
    .filter(person => words.every(word => plain(`${person.name} ${person.post} ${person.email ?? ""} ${item.year}`).includes(word)))
    .map(person => ({ ...person, year: item.year, label: item.label })));
  return <div className="ld-archive">
    <div className="ld-tools">
      <div className="ld-field"><label htmlFor="archive-year">Tenure year</label>
        <select id="archive-year" value={year} onChange={event => { setYear(event.target.value); setQuery(""); }}>{years.map(item => <option key={item.year} value={item.year}>{item.label}</option>)}</select></div>
      <div className="ld-field ld-field--search"><label htmlFor="archive-search">Search</label>
        <span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
          <input id="archive-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Name, post or email" autoComplete="off" /></span></div>
    </div>
    <table className="ld-table">
      <thead><tr><th scope="col">Portfolio / Post</th><th scope="col">Name</th><th scope="col">Email</th><th scope="col">Tenure</th></tr></thead>
      <tbody>{rows.map(row => <tr key={`${row.year}-${row.post}-${row.name}`}>
        <th scope="row">{row.post}</th><td>{row.name}</td>
        <td>{row.email ? <a href={`mailto:${row.email}`}>{row.email}</a> : <span aria-label="Not on record">–</span>}</td>
        <td>{row.label}</td>
      </tr>)}
      {rows.length === 0 && <tr><td colSpan={4}>Nobody on record matches. Try a shorter word.</td></tr>}</tbody>
    </table>
    <div className="ld-foot">
      <p role="status">{words.length ? `${rows.length} ${rows.length === 1 ? "match" : "matches"} in all years` : `Records from ${years[years.length - 1].year} to the present`}</p>
      {!words.length && <p>Source: {chosen.from}</p>}
    </div>
    {!words.length && chosen.note && <p className="ld-note">{chosen.note}</p>}
  </div>;
}
