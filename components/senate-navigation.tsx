"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

const senateSections: [string, string][] = [
  ["leaders", "Leadership"],
  ["senators", "Elected Senators"],
  ["committees", "Councils & Committees"],
  ["sessions", "Sessions & Records"],
  ["documents", "Governing Documents"],
];

/** The line that slides under the highlighted link or tab. An index of -1 hides it. */
function useIndicator(index: number) {
  const strip = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const line = indicator.current;
    if (!strip.current || !line) return;
    const items = Array.from(strip.current.querySelectorAll<HTMLElement>("a, button"));
    const target = items[index];
    if (!target) {
      line.style.opacity = "0";
      return;
    }
    const position = () => {
      line.style.transform = `translateX(${target.offsetLeft}px)`;
      line.style.width = `${target.offsetWidth}px`;
      line.style.opacity = "1";
    };
    position();
    const observer = new ResizeObserver(position);
    for (const item of items) observer.observe(item);
    return () => observer.disconnect();
  }, [index]);

  return { strip, indicator };
}

/** The bar of links that stays at the top. Other pages give their own sections, listed outside the component. */
export function SenateNavigation({ sections = senateSections }: { sections?: [string, string][] }) {
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState("");
  const [focused, setFocused] = useState("");
  const highlighted = hovered || focused || active;
  const { strip, indicator } = useIndicator(sections.findIndex(([id]) => id === highlighted));

  useEffect(() => {
    const update = () => {
      const current = sections.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 160);
      setActive(current.at(-1)?.[0] ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);

  return <nav className="senate-jump" aria-label="Page sections">
    <div ref={strip} onPointerLeave={() => setHovered("")}>
      {sections.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
        onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(id); }}
        onFocus={event => setFocused(event.currentTarget.matches(":focus-visible") ? id : "")}
        onBlur={() => setFocused("")}>
        {label}
      </a>)}
      <span ref={indicator} className="senate-indicator" aria-hidden="true" />
    </div>
  </nav>;
}

/** Tabs with a line that slides under the chosen one. Give "controls" when each tab shows a panel of its own. */
export function TabStrip({ labels, active, onSelect, label, controls }: {
  labels: string[]; active: number; onSelect: (index: number) => void; label: string; controls?: string;
}) {
  const [hovered, setHovered] = useState(-1);
  const { strip, indicator } = useIndicator(hovered < 0 ? active : hovered);
  return <div ref={strip} className="committee-tabs" role="group" aria-label={label} onPointerLeave={() => setHovered(-1)}>
    {labels.map((text, index) => <button key={text} type="button" aria-pressed={index === active}
      aria-controls={controls && `${controls}-${index}`} onClick={() => onSelect(index)}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(index); }}>{text}</button>)}
    <span ref={indicator} className="senate-indicator" aria-hidden="true" />
  </div>;
}

export function SenateTabs({ labels, children }: { labels: string[]; children: ReactNode[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const panels = useRef<HTMLDivElement>(null);
  const previousHeight = useRef<number>(null);

  // After a click, the section eases from the old panel's height to the new one while the new panel fades in.
  useLayoutEffect(() => {
    const body = panels.current;
    const from = previousHeight.current;
    previousHeight.current = null;
    if (!body || from === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timing = { duration: 450, easing: "ease-in-out" };
    const resize = body.animate([{ height: `${from}px`, overflow: "clip" }, { height: `${body.offsetHeight}px`, overflow: "clip" }], timing);
    const fade = body.children[active].animate([{ opacity: 0 }, { opacity: 1 }], timing);
    return () => {
      resize.cancel();
      fade.cancel();
    };
  }, [active]);

  function select(index: number) {
    if (index === active) return;
    previousHeight.current = panels.current?.offsetHeight ?? null;
    setActive(index);
  }

  useEffect(() => {
    const showTarget = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      const panel = target?.closest<HTMLElement>("[data-panel]");
      if (!target || !panel || !root.current?.contains(panel)) return;
      setActive(Number(panel.dataset.panel));
      if (target instanceof HTMLDetailsElement) target.open = true;
      requestAnimationFrame(() => target.scrollIntoView());
    };
    showTarget();
    window.addEventListener("hashchange", showTarget);
    return () => window.removeEventListener("hashchange", showTarget);
  }, []);

  return <div ref={root}>
    <TabStrip labels={labels} active={active} onSelect={select} label="Representation" controls="senate-panel" />
    <div ref={panels}>
      {children.map((child, index) => <div key={index} id={`senate-panel-${index}`} data-panel={index} hidden={index !== active}>
        {child}
      </div>)}
    </div>
  </div>;
}
