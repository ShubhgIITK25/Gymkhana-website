"use client";

import { useRef } from "react";
import { ArrowIcon, CloseIcon } from "@/components/icons";

const mark = "M29 0C20 8 16 15 16 23c0 5 3 8 8 10l8 4c6 3 8 7 8 12 0 9-8 15-17 15C9 64 0 54 0 40 0 23 9 10 20 0z";

/** The president's message, with the full letter in a panel. `portrait` comes from the server, which looks for a photograph. */
export function HomePresident({ name, role, quote, letter, note, portrait }: { name: string; role: string; quote: string; letter: readonly string[]; note: string; portrait: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <section className="section section--white president" aria-labelledby="president-heading">
    <div className="president__inner">
      <div className="president__header">
        <h2 className="section__heading president__heading" id="president-heading">From the President</h2>
        <button className="arrow-link" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><span>Read full letter</span><ArrowIcon /></button>
      </div>
      <article className="president__banner">
        <svg className="president__watermark" viewBox="0 0 90 64" fill="currentColor" aria-hidden="true"><path d={mark} /><path d={mark} transform="translate(49)" /></svg>
        <div className="president__portrait"><div className="president__portrait-frame">{portrait}</div></div>
        <div className="president__copy">
          <span className="president__badge">FOR STUDENTS &amp; ALUMNI</span>
          <blockquote className="president__quote">“{quote}”</blockquote>
          <div className="president__attribution">
            <p className="president__name">{name}</p>
            <p className="president__role">{role}</p>
            {note && <p className="president__note">{note}</p>}
          </div>
        </div>
      </article>
    </div>
    <dialog ref={dialog} className="president__letter" aria-labelledby="president-letter-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="president__letter-scroll">
        <div className="president__letter-header">
          <div><h3 className="president__letter-title" id="president-letter-title">Message from the President</h3>{note && <p className="president__letter-date">{note}</p>}</div>
          <button className="president__close" type="button" aria-label="Close letter" onClick={() => dialog.current?.close()}><CloseIcon width={20} height={20} /></button>
        </div>
        <div className="president__letter-body">{letter.map(text => <p key={text}>{text}</p>)}</div>
      </div>
    </dialog>
  </section>;
}
