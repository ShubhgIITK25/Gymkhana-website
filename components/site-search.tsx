"use client";

import Form from "next/form";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, FooterArrow, SearchIcon } from "@/components/icons";
import { popularSearches } from "@/lib/navigation";
import { plain } from "@/lib/plain";
import type { SearchEntry } from "@/lib/search-index";

/** Entries that contain every word, with matches in the title first. */
export function search(entries: readonly SearchEntry[], query: string) {
  const needle = plain(query);
  if (!needle) return [];
  const words = needle.split(" ");
  return entries.map(entry => {
    const title = plain(entry.title);
    const all = `${title} ${plain(entry.kind)} ${plain(entry.text)}`;
    if (!words.every(word => all.includes(word))) return { entry, score: 0 };
    const score = title === needle ? 5 : title.startsWith(needle) ? 4 : words.every(word => title.includes(word)) ? 3 : words.some(word => title.includes(word)) ? 2 : 1;
    return { entry, score };
  }).filter(result => result.score > 0).sort((a, b) => b.score - a.score).map(result => result.entry);
}

/** The title with the searched words marked, where they start a word. */
function Marked({ text, query }: { text: string; query: string }) {
  const words = query.split(/[^\p{L}\p{N}]+/u).filter(Boolean).sort((a, b) => b.length - a.length);
  if (words.length === 0) return text;
  // split() with a group keeps the matches, at the odd places
  return text.split(new RegExp(`(?<![\\p{L}\\p{N}])(${words.join("|")})`, "giu")).map((part, i) => i % 2 ? <mark key={i}>{part}</mark> : part);
}

/** A description cut to the lines it is given in app/search.css, after a whole word. CSS alone would cut inside one. */
function Summary({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const span = ref.current;
    if (!span) return;
    const words = text.split(" ");
    const fits = () => span.scrollHeight <= span.clientHeight + 1;
    const fit = () => {
      span.textContent = text;
      if (fits()) return;
      let low = 1;
      let high = words.length - 1;
      const show = (count: number) => { span.textContent = `${words.slice(0, count).join(" ").replace(/[\s,;:.]+$/, "")}…`; };
      while (low < high) {
        const middle = Math.ceil((low + high) / 2);
        show(middle);
        if (fits()) low = middle; else high = middle - 1;
      }
      show(low);
    };
    let width = 0;
    const observer = new ResizeObserver(() => { if (span.clientWidth !== width) { width = span.clientWidth; fit(); } });
    observer.observe(span);
    fit();
    let shown = true;
    document.fonts.ready.then(() => { if (shown) fit(); });
    return () => { shown = false; observer.disconnect(); };
  }, [text]);
  return <span ref={ref}>{text}</span>;
}

const perPage = 12;

/** The matches: their order, and twelve to a page. */
function Results({ query, results }: { query: string; results: readonly SearchEntry[] }) {
  const [byTitle, setByTitle] = useState(false);
  const [turned, setTurned] = useState({ query, page: 1 });
  // A new search starts again from its first page
  const page = turned.query === query ? turned.page : 1;
  const setPage = (next: number) => setTurned({ query, page: next });
  const top = useRef<HTMLDivElement>(null);

  const shown = byTitle ? [...results].sort((a, b) => a.title.localeCompare(b.title)) : results;
  const pages = Math.ceil(shown.length / perPage);
  const from = (page - 1) * perPage;
  const open = (next: number) => { setPage(next); top.current?.scrollIntoView({ block: "start" }); };

  return <div className="sp-results" ref={top}>
    <div className="sp-bar">
      <h2>Results for “{query}”</h2>
      <p className="sr-only" role="status">{shown.length} {shown.length === 1 ? "result" : "results"}{pages > 1 && ` · showing ${from + 1}–${Math.min(from + perPage, shown.length)}`}</p>
      <label>Sort <select value={byTitle ? "title" : "relevance"} onChange={event => { setByTitle(event.target.value === "title"); setPage(1); }}><option value="relevance">Relevance</option><option value="title">Title A–Z</option></select></label>
    </div>
    <ul className="sp-list" role="list">{shown.slice(from, from + perPage).map(entry => <li key={`${entry.kind}${entry.title}${entry.href}`}><Link href={entry.href}><b><Marked text={entry.title} query={query} /></b><Summary text={entry.text} /><FooterArrow /></Link></li>)}</ul>
    {pages > 1 && <nav className="sp-pages" aria-label="Pages of results">
      <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => open(page - 1)}><ChevronLeftIcon /></button>
      {Array.from({ length: pages }, (_, i) => i + 1).map(number => <button key={number} type="button" aria-label={`Page ${number}`} aria-current={page === number ? "page" : undefined} onClick={() => open(number)}>{number}</button>)}
      <button type="button" aria-label="Next page" disabled={page === pages} onClick={() => open(page + 1)}><ChevronRightIcon /></button>
    </nav>}
  </div>;
}

/** The results follow what is typed. The address follows a moment later, so that a search can be shared and Back returns to it. */
export function SiteSearch({ entries }: { entries: readonly SearchEntry[] }) {
  const address = (useSearchParams().get("q") ?? "").trim();
  const [text, setText] = useState(address);
  const [seen, setSeen] = useState(address);
  const [written, setWritten] = useState(address);
  // The address changed, and not to what this box wrote there: the search in the menu, or Back
  if (address !== seen) {
    setSeen(address);
    if (address !== written) { setWritten(address); setText(address); }
  }
  const query = text.trim();
  const results = search(entries, query);
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const type = (next: string) => {
    setText(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const q = next.trim();
      setWritten(q);
      window.history.replaceState(null, "", q ? `?q=${encodeURIComponent(q)}` : window.location.pathname);
    }, 300);
  };
  return <>
    <Form className="sp-form" action="/search" role="search" onSubmit={() => clearTimeout(timer.current)}>
      <button type="submit" aria-label="Search"><SearchIcon /></button>
      <label className="sr-only" htmlFor="search-page-input">Search this site</label>
      <input ref={input} id="search-page-input" type="search" name="q" maxLength={100} value={text} onChange={event => type(event.target.value)} placeholder="What are you looking for?" autoComplete="off" />
      <button type="button" className="sp-clear" aria-label="Clear the search box" onClick={() => { type(""); input.current?.focus(); }}><CloseIcon /></button>
    </Form>
    {results.length > 0 ? <Results query={query} results={results} /> : <div className="sp-results">
      {query && <p role="status">Nothing matches <b>“{query}”</b>. Try a shorter word, or open one of these pages.</p>}
      <ul className="sp-list" role="list">{popularSearches.map(([label, href]) => <li key={href}><Link href={href}><b>{label}</b><FooterArrow /></Link></li>)}</ul>
    </div>}
  </>;
}
