"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

type Panel = { label: string; content: ReactNode };

/** One panel at a time, picked from a bar of tabs. Arrow keys move between the tabs. */
export function Tabs({ label, panels }: { label: string; panels: Panel[] }) {
  const [current, setCurrent] = useState(0);
  const id = useId();
  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    const next = step ? (current + step + panels.length) % panels.length : event.key === "Home" ? 0 : event.key === "End" ? panels.length - 1 : null;
    if (next === null) return;
    event.preventDefault(); setCurrent(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };
  return <div>
    <div className="hf-tabs" role="tablist" aria-label={label} onKeyDown={move}>{panels.map((panel, index) => <button key={panel.label} type="button" role="tab" id={`${id}-tab-${index}`}
      aria-selected={index === current} aria-controls={`${id}-panel-${index}`} tabIndex={index === current ? 0 : -1} onClick={() => setCurrent(index)}>{panel.label}</button>)}</div>
    {panels.map((panel, index) => <div key={panel.label} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={index !== current} className="hf-panel">{panel.content}</div>)}
  </div>;
}

/** One panel at a time, picked from a list (the years). */
export function Picker({ label, panels, start = 0 }: { label: string; panels: Panel[]; start?: number }) {
  const [current, setCurrent] = useState(start);
  const id = useId();
  return <div>
    <div className="ld-field hf-picker"><label htmlFor={id}>{label}</label>
      <select id={id} value={current} onChange={event => setCurrent(Number(event.target.value))}>{panels.map((panel, index) => <option key={panel.label} value={index}>{panel.label}</option>)}</select></div>
    {panels.map((panel, index) => <div key={panel.label} hidden={index !== current}>{panel.content}</div>)}
  </div>;
}

/** Shows the rest of a long list on request. */
export function More({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <>
    <div hidden={!open}>{children}</div>
    <button className="button hf-more" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Show fewer" : label}</button>
  </>;
}

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** A table of names with a search box. It opens with the first ten rows. */
export function Register({ columns, rows, search, missing }: { columns: string[]; rows: string[][]; search: string; missing?: string }) {
  const [query, setQuery] = useState("");
  const [all, setAll] = useState(false);
  const id = useId();
  const needle = plain(query.trim());
  const found = needle ? rows.filter(row => plain(row.join(" ")).includes(needle)) : rows;
  const shown = needle || all ? found : found.slice(0, 10);
  return <div>
    <div className="ld-field ld-field--search hf-picker"><label htmlFor={id}>{search}</label>
      <span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
        <input id={id} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Name or year" autoComplete="off" /></span></div>
    <table className="hf-table">
      <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>
        {missing && !needle && <tr><th scope="row">{missing}</th><td colSpan={columns.length - 1}><span className="hf-open">Names to be added</span></td></tr>}
        {shown.map(([first, ...rest]) => <tr key={`${first}-${rest[0]}`}><th scope="row">{first}</th>{rest.map((cell, index) => <td key={columns[index + 1]} data-label={columns[index + 1]}>{cell || <span className="hf-open">To be added</span>}</td>)}</tr>)}
        {found.length === 0 && <tr><td colSpan={columns.length}>Nobody on record matches. Try a shorter word.</td></tr>}
      </tbody>
    </table>
    <p className="hf-count" role="status">{needle ? `${found.length} ${found.length === 1 ? "match" : "matches"}` : `Showing ${shown.length} of ${rows.length}`}</p>
    {!needle && rows.length > 10 && <button className="button hf-more" type="button" aria-expanded={all} onClick={() => setAll(!all)}>{all ? "Show fewer" : `Show all ${rows.length}`}</button>}
  </div>;
}
