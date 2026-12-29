"use client";

import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };
type Connector = { node: string; path: string; start: Point; end: Point };

function measureConnectors(chart: HTMLElement): Connector[] {
  const bounds = chart.getBoundingClientRect();
  const cards = Array.from(chart.querySelectorAll<HTMLElement>("[data-node]"), card => {
    const rect = card.getBoundingClientRect();
    const left = rect.left - bounds.left;
    const top = rect.top - bounds.top;
    return {
      node: card.dataset.node!,
      left, top,
      right: left + rect.width,
      bottom: top + rect.height,
      x: left + rect.width / 2,
      y: top + rect.height / 2,
    };
  });
  const hub = cards.find(card => card.node === "general");
  if (!hub) return [];

  return cards.filter(card => card !== hub).map(card => {
    const { node } = card;
    if (node === "advisory") {
      const start = { x: card.x, y: card.bottom };
      const end = { x: hub.x, y: hub.top };
      return { node, start, end, path: `M${start.x} ${start.y} L${end.x} ${end.y}` };
    }
    if (node === "senate" || node === "presidents-office") {
      const start = { x: hub.x, y: hub.bottom };
      const end = { x: card.x, y: card.top };
      const dy = (end.y - start.y) * 0.55;
      const path = `M${start.x} ${start.y} C${start.x} ${start.y + dy} ${end.x} ${end.y - dy} ${end.x} ${end.y}`;
      return { node, start, end, path };
    }
    const left = card.x < hub.x;
    const start = { x: left ? hub.left : hub.right, y: hub.y };
    const end = { x: left ? card.right : card.left, y: card.y };
    const dx = (end.x - start.x) * 0.55;
    const path = `M${start.x} ${start.y} C${start.x + dx} ${start.y} ${end.x - dx} ${end.y} ${end.x} ${end.y}`;
    return { node, start, end, path };
  });
}

export function StructureLines() {
  const svg = useRef<SVGSVGElement>(null);
  const [lines, setLines] = useState<Connector[]>([]);
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const chart = svg.current?.parentElement;
    if (!chart) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const update = () => setLines(desktop.matches ? measureConnectors(chart) : []);
    const observer = new ResizeObserver(update);
    observer.observe(chart);
    desktop.addEventListener("change", update);
    const controller = new AbortController();
    const options = { signal: controller.signal };
    for (const card of chart.querySelectorAll<HTMLElement>("[data-node]")) {
      observer.observe(card);
      const highlight = () => setActive(card.dataset.node);
      const clear = () => setActive(undefined);
      card.addEventListener("pointerenter", highlight, options);
      card.addEventListener("pointerleave", clear, options);
      card.addEventListener("focusin", highlight, options);
      card.addEventListener("focusout", clear, options);
    }
    update();
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", update);
      controller.abort();
    };
  }, []);

  return (
    <svg ref={svg} className="ab-line" aria-hidden="true">
      {lines.map(({ node, path, start, end }) => (
        <g key={node} className={active && (active === "general" || active === node ? "ab-active" : "ab-dimmed")}>
          <path className="ab-base" d={path} />
          <path className="ab-pulse" d={path} />
          <circle className={`ab-endpoint ${node === "advisory" ? "ab-card-dot" : "ab-hub-dot"}`} cx={start.x} cy={start.y} r="4.2" />
          <circle className={`ab-endpoint ${node === "advisory" ? "ab-hub-dot" : "ab-card-dot"}`} cx={end.x} cy={end.y} r="4.2" />
        </g>
      ))}
    </svg>
  );
}
