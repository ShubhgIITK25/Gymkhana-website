"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CampusMedia } from "@/components/campus-media";
import { ArrowIcon, ExternalIcon } from "@/components/icons";
import gallery from "@/content/gallery/content.json";

type Slide = (typeof gallery.items)[number] & { imageFit?: "cover" | "contain" };

const INTERVAL = 5000;
// Photographs first; logo-style festival artwork follows.
const slides = [...(gallery.items as Slide[])].sort((a, b) => Number(a.imageFit === "contain") - Number(b.imageFit === "contain"));

export function HomeSlideshow() {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const paused = hovering || userPaused || reduced;
  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % slides.length), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  const go = (target: number) => setIndex((target + slides.length) % slides.length);
  const current = slides[index];

  return <div className="hx-slideshow" role="region" aria-roledescription="carousel" aria-label="Campus photographs"
    onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}
    onFocus={() => setHovering(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setHovering(false); }}
    onKeyDown={event => { if (event.key === "ArrowRight") go(index + 1); if (event.key === "ArrowLeft") go(index - 1); }}>
    <div className="hx-stage">
      <div className="hx-track" style={{ transform: `translateX(-${index * 100}%)` }} aria-live={paused ? "polite" : "off"}>
        {slides.map((slide, position) => <div key={slide.id} className="hx-slide" role="group" aria-roledescription="slide" aria-label={`${position + 1} of ${slides.length}: ${slide.title}`} inert={position !== index}>
          <CampusMedia src={slide.image} alt={slide.alt} fit={slide.imageFit} sizes="(max-width: 900px) 100vw, 1200px" priority={position === 0} label={slide.title} />
          <div className="hx-slide-copy">
            <span>{slide.category}</span>
            <h3>{slide.title}</h3>
            <p>{slide.caption}</p>
            <a href={slide.album} rel="noopener noreferrer">{slide.albumLabel}<ExternalIcon /></a>
          </div>
        </div>)}
      </div>
      <button type="button" className="hx-nav hx-prev" onClick={() => go(index - 1)} aria-label="Previous photograph"><ArrowIcon style={{ transform: "scaleX(-1)" }} /></button>
      <button type="button" className="hx-nav hx-next" onClick={() => go(index + 1)} aria-label="Next photograph"><ArrowIcon /></button>
      <span className="hx-counter" aria-hidden="true">{String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
    </div>
    <div className="hx-controls">
      <div className="hx-tabs" role="group" aria-label="Choose a photograph">
        {slides.map((slide, position) => <button key={slide.id} type="button" aria-current={position === index ? "true" : undefined} onClick={() => go(position)}>
          <span className="hx-tab-bar" aria-hidden="true">{position === index && !reduced && <i key={`${index}-${paused}`} style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: paused ? "paused" : "running" }} />}</span>
          <small>{String(position + 1).padStart(2, "0")}</small><b>{slide.title}</b>
        </button>)}
      </div>
      <div className="hx-actions">
        {!reduced && <button type="button" className="hx-pause" onClick={() => setUserPaused(value => !value)} aria-pressed={userPaused}>{userPaused ? "▶ Play" : "❚❚ Pause"}</button>}
        <Link className="hx-link" href="/gallery">Open the gallery<ArrowIcon /></Link>
      </div>
    </div>
    <p className="visually-hidden" aria-live="polite">{paused ? `Showing ${current.title}` : ""}</p>
  </div>;
}
