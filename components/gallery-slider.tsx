"use client";

import { useEffect, useRef, useState } from "react";
import { CampusMedia } from "@/components/campus-media";

export type SliderPhoto = { id: string; title: string; category: string; credit: string; source: string; image: string; alt: string; imageFit?: "cover" | "contain" };

/** One photo in front, the next waiting on the right, the last one on the left, both tucked behind the front photo. */
export function GallerySlider({ items, label = "Featured photographs" }: { items: readonly SliderPhoto[]; label?: string }) {
  // Photographs first; logo-style artwork follows. Up to 8.
  const slides = [...items].sort((a, b) => Number(a.imageFit === "contain") - Number(b.imageFit === "contain")).slice(0, 8);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touch = useRef<number | null>(null);
  const count = slides.length;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update(); query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % count), 4500);
    return () => window.clearTimeout(timer);
  }, [index, paused, reduced, count]);

  const go = (target: number) => setIndex(((target % count) + count) % count);
  const position = (i: number) => { let d = (i - index + count) % count; if (d > count / 2) d -= count; return d; };
  const current = slides[index];

  return <section className="gslider" aria-roledescription="carousel" aria-label={label}
    onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
    onKeyDown={event => { if (event.key === "ArrowRight") go(index + 1); if (event.key === "ArrowLeft") go(index - 1); }}
    onTouchStart={event => { touch.current = event.touches[0].clientX; }}
    onTouchEnd={event => { if (touch.current === null) return; const dx = event.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1)); touch.current = null; }}>
    <div className="gslider-stage">
      {slides.map((slide, i) => {
        const d = position(i);
        const place = Math.abs(d) > 1 ? "hidden" : String(d);
        return <figure key={slide.id} className="gslide" data-place={place} data-side={d < 0 ? "left" : d > 0 ? "right" : undefined} aria-hidden={d === 0 ? undefined : true}>
          {d === 0 || Math.abs(d) === 1
            ? <button type="button" className="gslide-frame" tabIndex={d === 0 ? -1 : 0} aria-label={d === 0 ? slide.title : `Show ${slide.title}`} onClick={() => go(i)}>
                <CampusMedia src={slide.image} alt={d === 0 ? slide.alt : ""} fit={slide.imageFit} sizes="(max-width: 900px) 80vw, 46rem" label={slide.title} />
              </button>
            : <div className="gslide-frame" />}
        </figure>;
      })}
      <button type="button" className="gslider-arrow" data-dir="prev" onClick={() => go(index - 1)} aria-label="Previous photograph"><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 4l-6 6 6 6" /></svg></button>
      <button type="button" className="gslider-arrow" data-dir="next" onClick={() => go(index + 1)} aria-label="Next photograph"><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 4l6 6-6 6" /></svg></button>
    </div>
    <div className="gslider-caption" aria-live="polite"><b>{current.title}</b><span>{current.category} · {current.credit}</span></div>
    <div className="gslider-dots" role="group" aria-label="Choose a photograph">{slides.map((slide, i) => <button key={slide.id} type="button" aria-label={`Photograph ${i + 1}: ${slide.title}`} aria-current={i === index ? "true" : undefined} onClick={() => go(i)} />)}</div>
  </section>;
}
