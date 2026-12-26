"use client";

import { useState } from "react";

type Year = { year: string; label: string; from: string; note?: string; people: readonly { post: string; name: string }[] };

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

/** One year at a time, or a search through all of them by name or post. */
export function ArchiveTable({ years }: { years: readonly Year[] }) {
  const [year, setYear] = useState(years[0].year);
  const [query, setQuery] = useState("");
  const words = plain(query).split(" ").filter(Boolean);
  const chosen = years.find(item => item.year === year)!;
  const shown = words.length
    ? years.flatMap(item => item.people.filter(person => words.every(word => plain(`${person.name} ${person.post} ${item.year}`).includes(word))).map(person => ({ ...person, year: item.year })))
    : chosen.people.map(person => ({ ...person, year: chosen.year }));
  return <div className="ld-archive">
    <div className="ld-tools">
      <div><label htmlFor="archive-year">Year</label>
        <select id="archive-year" value={year} onChange={event => { setYear(event.target.value); setQuery(""); }}>{years.map(item => <option key={item.year} value={item.year}>{item.label}</option>)}</select></div>
      <div><label htmlFor="archive-search">Search all years</label>
        <input id="archive-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Name or post" autoComplete="off" /></div>
    </div>
    <p className="ld-count" role="status">{words.length ? `${shown.length} ${shown.length === 1 ? "match" : "matches"} in all years` : `${shown.length} ${shown.length === 1 ? "person" : "people"} on record for ${chosen.year}`}</p>
    {shown.length > 0
      ? <table className="ld-table">
          <thead><tr><th scope="col">Post</th><th scope="col">Name</th><th scope="col">Year</th></tr></thead>
          <tbody>{shown.map(person => <tr key={`${person.year}-${person.post}-${person.name}`}><td>{person.post}</td><th scope="row">{person.name}</th><td>{person.year}</td></tr>)}</tbody>
        </table>
      : <p className="ld-none">Nobody on record matches. Try a shorter word.</p>}
    {!words.length && <p className="ld-from">Source: {chosen.from}.{chosen.note && ` ${chosen.note}`}</p>}
  </div>;
}
