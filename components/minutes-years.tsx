"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

/** A row of tenures. Each opens a popup with its meetings. When there are more than fit, the row slides, with an arrow at each end. */
export function MinutesYears({ years }: { years: readonly { term: string; list: ReactNode }[] }) {
  const strip = useRef<HTMLUListElement>(null);
  const [more, setMore] = useState({ before: false, after: false });

  useEffect(() => {
    const row = strip.current!;
    const check = () => setMore({ before: row.scrollLeft > 4, after: row.scrollLeft + row.clientWidth < row.scrollWidth - 4 });
    // The observer also makes the first check.
    const observer = new ResizeObserver(check);
    observer.observe(row);
    row.addEventListener("scroll", check, { passive: true });
    return () => { observer.disconnect(); row.removeEventListener("scroll", check); };
  }, []);

  const slides = more.before || more.after;
  // Starts at the latest year, once the arrows have taken their space.
  useEffect(() => { if (slides) strip.current!.scrollTo({ left: strip.current!.scrollWidth, behavior: "instant" }); }, [slides]);

  const arrow = (step: -1 | 1) => <button type="button" className="year-arrow" aria-label={step < 0 ? "Earlier years" : "Later years"} disabled={step < 0 ? !more.before : !more.after}
    onClick={() => strip.current!.scrollBy({ left: step * strip.current!.clientWidth * .8 })}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={step < 0 ? "m14.5 6-6 6 6 6" : "m9.5 6 6 6-6 6"} /></svg>
  </button>;

  return <div className="year-row">
    {slides && arrow(-1)}
    <ul className="year-strip" ref={strip} aria-label="Tenure">{years.map(({ term, list }) => <li key={term}><Year term={term} list={list} /></li>)}</ul>
    {slides && arrow(1)}
  </div>;
}

function Year({ term, list }: { term: string; list: ReactNode }) {
  const popup = useRef<HTMLDialogElement>(null);
  const close = () => popup.current!.close();
  return <>
    <button type="button" className="year-tile" aria-haspopup="dialog" onClick={() => popup.current!.showModal()}>{term}</button>
    <dialog ref={popup} className="agenda-popup minutes-popup" aria-label={`Meeting Minutes (${term})`} onClick={(event: MouseEvent) => { if (event.target === event.currentTarget) close(); }}>
      <button type="button" className="agenda-close" aria-label="Close" onClick={close}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button>
      <div>
        <h3>Meeting Minutes ({term})</h3>
        {list}
      </div>
    </dialog>
  </>;
}
