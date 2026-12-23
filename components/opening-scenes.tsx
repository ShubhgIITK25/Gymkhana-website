"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

export type Scene = { id: string; src: string; alt: string; title: string; credit: string; href: string; left: number; focus: string; focusSmall: string };

const query = "(prefers-reduced-motion: reduce)";
const subscribe = (notify: () => void) => { const media = window.matchMedia(query); media.addEventListener("change", notify); return () => media.removeEventListener("change", notify); };

/**
 * The opening: one still photograph at a time beside the title, dissolving slowly into the next.
 * The bar under the current scene's name is the clock, so pausing it stops the sequence.
 */
export function OpeningScenes({ scenes, established, children }: { scenes: readonly Scene[]; established: number; children: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState<readonly number[]>([0]);
  const [warm, setWarm] = useState(false);
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  const playing = !paused && !reduced;
  const next = (index + 1) % scenes.length;

  // The second photograph starts loading once the first has had the network to itself.
  useEffect(() => { const timer = window.setTimeout(() => setWarm(true), 1500); return () => window.clearTimeout(timer); }, []);

  const show = (target: number) => {
    setIndex(target);
    setSeen(list => list.includes(target) ? list : [...list, target]);
  };

  return <section className="go" aria-labelledby="go-title" data-playing={playing || undefined}>
    <div className="go-scenes">
      {scenes.map((scene, i) => (seen.includes(i) || (warm && i === next)) &&
        <div key={scene.id} className="go-scene" data-active={i === index || undefined} aria-hidden={i === index ? undefined : true}
          style={{ "--left": `${scene.left}vw`, "--focus-at": scene.focus, "--focus-small": scene.focusSmall } as React.CSSProperties}>
          <Image src={scene.src} alt={i === index ? scene.alt : ""} fill sizes="(max-width: 900px) 160vw, 100vw" {...(i === 0 ? { preload: true, fetchPriority: "high" as const } : { loading: "eager" as const })} />
        </div>)}
    </div>
    <div className="go-copy">
      <h1 id="go-title">Students’ <span>Gymkhana</span></h1>
      <p className="go-place">IIT Kanpur, since {established}</p>
      {children}
    </div>
    <div className="go-foot">
      <div className="go-reel" role="group" aria-label="Opening photographs">
        <button type="button" className="go-pause" disabled={reduced} onClick={() => setPaused(!paused)} aria-label={playing ? "Pause the photographs" : "Play the photographs"}>
          <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true">{playing ? <path d="M5 3h3.5v14H5zM11.5 3H15v14h-3.5z" /> : <path d="M5.5 3 17 10 5.5 17z" />}</svg>
        </button>
        {scenes.map((scene, i) => <button key={scene.id} type="button" className="go-mark" aria-label={`Show ${scene.title}`} aria-current={i === index ? "true" : undefined}
          onClick={() => { show(i); setPaused(true); }}>
          <i onAnimationEnd={i === index ? () => show(next) : undefined} /><span>{scene.title}</span>
        </button>)}
      </div>
    </div>
  </section>;
}
