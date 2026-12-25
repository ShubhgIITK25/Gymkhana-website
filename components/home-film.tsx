"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/components/icons";

type Photo = { image: string; alt: string };

/** A strip of film that rolls past. A frame opens the photographs full screen. */
export function HomeFilm({ photos }: { photos: readonly Photo[] }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const show = (index: number) => setActive((index + photos.length) % photos.length);
  const open = (index: number) => { show(index); viewer.current?.showModal(); };

  const frames = (copy: boolean) => <div className="film-gallery__frames" aria-hidden={copy || undefined}>{photos.map((photo, index) =>
    <button key={photo.image} type="button" className="film-gallery__frame" tabIndex={copy ? -1 : undefined} aria-haspopup="dialog" onClick={() => open(index)}>
      <Image src={photo.image} alt={photo.alt} width={768} height={512} sizes="(max-width: 1100px) 16rem, 24vw" />
    </button>)}</div>;

  return <section className="section section--sand section--top-desc-solid section--bottom-desc-solid film-gallery" aria-label="Campus filmstrip">
    <div className="film-gallery__edge">
      <div className="film-gallery__reel"><div className="film-gallery__track">{frames(false)}{frames(true)}</div></div>
    </div>
    <dialog ref={viewer} className="film-gallery__viewer" aria-label="Campus photographs" onKeyDown={event => {
      if (event.key === "ArrowRight") show(active + 1);
      if (event.key === "ArrowLeft") show(active - 1);
    }}>
      <div className="film-gallery__stage" onClick={event => { if (event.target === event.currentTarget) viewer.current?.close(); }}>
        <Image className="film-gallery__photo" src={photos[active].image} alt={photos[active].alt} width={1600} height={1000} sizes="90vw" />
      </div>
      <button type="button" className="film-gallery__viewer-button film-gallery__viewer-close" aria-label="Close" onClick={() => viewer.current?.close()}><CloseIcon /></button>
      <button type="button" className="film-gallery__viewer-button film-gallery__viewer-prev" aria-label="Previous photograph" onClick={() => show(active - 1)}><ChevronLeftIcon /></button>
      <button type="button" className="film-gallery__viewer-button film-gallery__viewer-next" aria-label="Next photograph" onClick={() => show(active + 1)}><ChevronRightIcon /></button>
      <div className="film-gallery__thumbnails"><div className="film-gallery__thumb-list" role="group" aria-label="Choose a photograph">{photos.map((photo, index) =>
        <button key={photo.image} type="button" aria-label={`Photograph ${index + 1}: ${photo.alt}`} aria-current={index === active || undefined} onClick={() => show(index)}><Image src={photo.image} alt="" width={128} height={88} sizes="64px" /></button>)}</div></div>
    </dialog>
  </section>;
}
