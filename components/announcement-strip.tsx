"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Announcement = { text: string; linkLabel: string; href: string };

export function AnnouncementStrip({ items }: { items: Announcement[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);

  useEffect(() => {
    if (paused || interacting || items.length < 2) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % items.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused, interacting, items.length]);

  if (!items.length) return null;
  const item = items[index % items.length];

  return <aside className="hm-announcement" aria-label="Announcements" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocus={() => setInteracting(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
    <span className="hm-announcement-label">Latest</span>
    <div className="hm-announcement-item" key={index}>
      <span className="hm-announcement-text">{item.text}</span>
      <Link href={item.href} className="hm-announcement-link">{item.linkLabel} <span aria-hidden="true">↗</span></Link>
    </div>
    {items.length > 1 && <button type="button" className="hm-announcement-pause" onClick={() => setPaused(current => !current)} aria-label={paused ? "Resume announcements" : "Pause announcements"}>{paused ? "▶" : "Ⅱ"}</button>}
  </aside>;
}
