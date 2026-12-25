"use client";

import Form from "next/form";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SearchIcon } from "@/components/icons";
import { popularSearches } from "@/lib/navigation";
import type { SearchEntry } from "@/lib/search-index";

/** Lower case, without accents, and with every kind of punctuation read as a space ("Students’ Senate" matches "students senate"). */
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/['’]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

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

export function SiteSearch({ entries }: { entries: readonly SearchEntry[] }) {
  const query = (useSearchParams().get("q") ?? "").trim();
  const results = search(entries, query);
  return <div className="search-page">
    <Form className="site-search-form" action="/search" role="search">
      <label className="sr-only" htmlFor="search-page-input">Search this site</label>
      <input key={query} id="search-page-input" type="search" name="q" maxLength={100} defaultValue={query} placeholder="What are you looking for?" autoComplete="off" />
      <button type="submit" aria-label="Search"><SearchIcon /></button>
    </Form>
    <p className="search-count" role="status">{query
      ? <>{results.length === 0 ? "Nothing matches" : `${results.length} ${results.length === 1 ? "result" : "results"} for`} <b>“{query}”</b></>
      : "Type a word above, or start with one of these pages."}</p>
    {results.length > 0
      ? <ul className="search-results">{results.map(entry => <li key={`${entry.kind}${entry.title}${entry.href}`}><Link href={entry.href}><small>{entry.kind}</small><b>{entry.title}</b><span>{entry.text}</span></Link></li>)}</ul>
      : <>{query && <p>Try a shorter word, or open one of these pages.</p>}<ul className="search-results">{popularSearches.map(([label, href]) => <li key={href}><Link href={href}><b>{label}</b></Link></li>)}</ul></>}
  </div>;
}
