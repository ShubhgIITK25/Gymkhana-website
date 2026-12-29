"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const sections = [
  ["leaders", "Leadership"],
  ["senators", "Elected Senators"],
  ["committees", "Councils & Committees"],
  ["sessions", "Sessions & Records"],
  ["documents", "Governing Documents"],
];

export function SenateNavigation() {
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState("");
  const [focused, setFocused] = useState("");
  const strip = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const highlighted = hovered || focused || active;

  useEffect(() => {
    const links = strip.current;
    const line = indicator.current;
    if (!links || !line) return;
    const target = Array.from(links.querySelectorAll("a")).find(link => link.hash === `#${highlighted}`);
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
    for (const link of links.querySelectorAll("a")) observer.observe(link);
    return () => observer.disconnect();
  }, [highlighted]);

  useEffect(() => {
    const update = () => {
      const current = sections.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 160);
      setActive(current.at(-1)?.[0] ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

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

export function SenateTabs({ labels, children }: { labels: string[]; children: ReactNode[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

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
    <div className="senate-chips" role="group" aria-label="Representation">
      {labels.map((label, index) => <button key={label} type="button" aria-pressed={index === active}
        aria-controls={`senate-panel-${index}`} onClick={() => setActive(index)}>{label}</button>)}
    </div>
    {children.map((child, index) => <div key={index} id={`senate-panel-${index}`} data-panel={index} hidden={index !== active}>
      {child}
    </div>)}
  </div>;
}
