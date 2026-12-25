"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type Phrase = { lang: string; text: string };

/** Types each phrase letter by letter, holds it, then rubs it out. Yields how long to wait before the next step. */
function* typing(phrases: readonly Phrase[], output: HTMLElement) {
  const segmenter = new Intl.Segmenter("sa", { granularity: "grapheme" });
  while (true) {
    for (const { lang, text } of phrases) {
      const letters = Array.from(segmenter.segment(text), item => item.segment);
      output.lang = lang;
      for (let length = 1; length <= letters.length; length++) {
        output.textContent = letters.slice(0, length).join("");
        yield lang === "sa" ? 80 : 65;
      }
      yield 1500;
      for (let length = letters.length - 1; length > 0; length--) {
        output.textContent = letters.slice(0, length).join("");
        yield 40;
      }
      output.textContent = "";
      yield 250;
    }
  }
}

export function HomeHero({ motto }: { motto: readonly Phrase[] }) {
  const hero = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLParagraphElement>(null);
  const output = useRef<HTMLSpanElement>(null);

  // The words drift up more slowly than the photograph while the page scrolls.
  useEffect(() => {
    const el = hero.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      el.style.setProperty("--hero-scroll-offset", `${Math.min(Math.max(-top, 0), height)}px`);
    };
    const schedule = () => { frame ||= requestAnimationFrame(update); };
    addEventListener("scroll", schedule, { passive: true });
    return () => { removeEventListener("scroll", schedule); cancelAnimationFrame(frame); };
  }, []);

  // The motto types itself while it is on screen. Without motion, both phrases simply stand side by side.
  useEffect(() => {
    if (!line.current || !output.current || typeof Intl.Segmenter !== "function" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = line.current;
    const steps = typing(motto, output.current);
    let timer = 0;
    let seen = false;
    const step = () => { timer = window.setTimeout(step, steps.next().value ?? 0); };
    const sync = () => {
      clearTimeout(timer);
      if (seen && !document.hidden) timer = window.setTimeout(step, document.querySelector("#splash[data-play]") ? 2000 : 0);
    };
    const observer = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; sync(); });
    el.dataset.typing = "";
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); clearTimeout(timer); delete el.dataset.typing; };
  }, [motto]);

  return <div ref={hero} className="hero">
    <Image className="hero__photo" src="/content/images/home/hero.webp" alt="" fill sizes="100vw" priority />
    <div className="hero__content">
      <h1 className="hero__heading">Students’ Gymkhana <span className="hero__institution">IIT Kanpur</span></h1>
      <div className="hero__divider" aria-hidden="true"><span className="hero__divider-mark" /></div>
      <p ref={line} className="hero__motto">
        <span className="hero__motto-static">{motto.map(phrase => <span key={phrase.lang} lang={phrase.lang}>{phrase.text}</span>)}</span>
        <span ref={output} className="hero__motto-output" aria-hidden="true" />
      </p>
    </div>
  </div>;
}
