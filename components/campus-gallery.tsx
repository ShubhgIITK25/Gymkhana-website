"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CampusMedia } from "@/components/campus-media";
import { ArrowIcon, ExternalIcon } from "@/components/icons";
import gallery from "@/content/gallery/content.json";

type Photo = (typeof gallery.items)[number] & { imageFit?: "cover" | "contain"; focus?: string; tall?: boolean; album?: string; albumLabel?: string };

export function CampusGallery() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const items = gallery.items as Photo[];
  const categories = ["All", ...new Set(items.map(item => item.category))];
  const visible = items.filter(item => category === "All" || item.category === category);
  const current = visible[selected] ?? visible[0];
  const move = (step: number) => setSelected(index => (index + step + visible.length) % visible.length);
  const countFor = (value: string) => value === "All" ? items.length : items.filter(item => item.category === value).length;
  return <>
    <div className="campus-filter-row">
      <div className="campus-filters" role="group" aria-label="Filter photographs">{categories.map(value => <button key={value} type="button" aria-pressed={category === value} onClick={() => { setCategory(value); setSelected(0); }}>{value}<small>{countFor(value)}</small></button>)}</div>
      <p className="campus-result-count" role="status">{visible.length} {visible.length === 1 ? "photograph" : "photographs"} · select one to enlarge</p>
    </div>
    <div className="campus-gallery-grid" data-count={visible.length}>{visible.map((item, index) => <figure key={item.id} data-tall={item.tall || undefined}>
      <button type="button" className="campus-photo" aria-label={`Enlarge ${item.title}`} onClick={() => { setSelected(index); dialog.current?.showModal(); }}>
        <CampusMedia src={item.image} alt={item.alt} fit={item.imageFit} focus={item.focus} sizes={index === 0 ? "(max-width: 760px) 90vw, 66vw" : "(max-width: 760px) 90vw, 33vw"} label={item.title} />
        <span className="campus-photo-caption"><small>{item.category}</small><b>{item.title}</b></span>
        <span className="campus-photo-zoom" aria-hidden="true">+</span>
      </button>
    </figure>)}</div>
    {current && <dialog ref={dialog} className="campus-lightbox" aria-labelledby="photo-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} onKeyDown={event => { if (event.key === "ArrowRight") { event.preventDefault(); move(1); } if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } }}>
      <div className="campus-lightbox-top"><span>{current.category} · {selected + 1} / {visible.length}</span><button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Close photograph">Close ×</button></div>
      <div className="campus-lightbox-image"><CampusMedia src={current.image} alt={current.alt} fit="contain" sizes="90vw" /></div>
      <div className="campus-lightbox-copy"><h2 id="photo-title">{current.title}</h2><p>{current.caption}</p></div>
      <div className="campus-lightbox-controls">
        <button type="button" onClick={() => move(-1)}><ArrowIcon style={{ transform: "scaleX(-1)" }} />Previous</button>
        {current.album && (current.album.startsWith("/")
          ? <Link className="campus-button" href={current.album}>{current.albumLabel}</Link>
          : <a className="campus-button" href={current.album} rel="noopener noreferrer">{current.albumLabel}<ExternalIcon /></a>)}
        <button type="button" onClick={() => move(1)}>Next<ArrowIcon /></button>
      </div>
    </dialog>}
  </>;
}
