"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { colored, EventBar, type ViewProps } from "@/components/calendar-grid";
import { CalendarIcon, CloseIcon, TextIcon } from "@/components/icons";
import { barsFor, dayNumber, dayTitle, googleDates, weekdayOf, type CalendarEvent, type CalendarGroup } from "@/lib/calendar-dates";

/** Where a popup was asked for, in the window: what was clicked, its edges, and the pointer's place along it. */
export type Spot = { from: HTMLElement; x: number; top: number; bottom: number };
export function spotOf(click: MouseEvent<HTMLElement>): Spot {
  const spot = spotAt(click.currentTarget);
  return click.detail ? { ...spot, x: click.clientX } : spot;
}
export function spotAt(from: HTMLElement): Spot {
  const { left, width, top, bottom } = from.getBoundingClientRect();
  return { from, x: left + Math.min(width, 300) / 2, top, bottom };
}

/** A small window over the calendar, by the thing that was clicked (`over` puts it on top of it). It closes on Escape and on a click elsewhere. */
function Popup({ at, label, over, onClose, children }: { at: Spot; label: string; over?: boolean; onClose: () => void; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const own = box.current!, board = own.offsetParent!.getBoundingClientRect();
    const height = own.offsetHeight, header = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
    // It ends with the calendar, so that it never covers the footer.
    const grid = own.offsetParent!.querySelector(".cal-board")!.getBoundingClientRect(), end = grid.bottom - height - 8;
    const lowest = Math.min(window.innerHeight - height - 8, end), highest = Math.max(8, header + 8);
    const wanted = over ? at.top - height / 2 : at.bottom + 6 <= lowest ? at.bottom + 6 : at.top - height - 6 >= highest ? at.top - height - 6 : lowest;
    const top = Math.min(end, Math.max(highest, Math.min(lowest, wanted)));
    own.style.top = `${top - board.top}px`;
    // With only the end of the calendar in the window, the page moves down enough to show all of it.
    if (top < highest) window.scrollBy({ top: top - highest });
    // Sideways too, or on a phone, where that is too narrow, within the panel.
    const sheet = grid.width >= own.offsetWidth + 16 ? grid : board;
    own.style.left = `${Math.max(sheet.left + 8, Math.min(sheet.right - own.offsetWidth - 8, at.x - own.offsetWidth / 2)) - board.left}px`;
    own.focus({ preventScroll: true });
  }, [at, over]);
  useEffect(() => {
    const outside = (event: PointerEvent) => { if (!box.current?.contains(event.target as Node)) onClose(); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [onClose]);
  const leave = () => { onClose(); at.from.focus({ preventScroll: true }); };
  return <div ref={box} className="cal-popup" data-over={over || undefined} role="dialog" aria-label={label} tabIndex={-1} onKeyDown={event => { if (event.key === "Escape") leave(); }}>
    {children}
    <button type="button" className="cal-popup-close" aria-label="Close" onClick={leave}><CloseIcon /></button>
  </div>;
}

/** One event. */
export function EventPopup({ event, group, at, onClose }: { event: CalendarEvent; group: CalendarGroup; at: Spot; onClose: () => void }) {
  return <Popup at={at} label={event.title} onClose={onClose}>
    <div className="cal-popup-rows">
      <i style={colored(event)} /><div><h4>{event.title}</h4><p>{googleDates(event)}</p></div>
      <TextIcon /><p>{event.note && `${event.note} `}Organised by <Link href={event.href}>{event.by}</Link>.</p>
      <CalendarIcon /><p>{group.name}</p>
    </div>
  </Popup>;
}

/** All the events of one day. */
export function DayPopup({ day, events, at, onDay, onEvent, onClose }: { day: string; at: Spot; onClose: () => void } & Pick<ViewProps, "events" | "onDay" | "onEvent">) {
  const bars = barsFor(day, 1, events);
  return <Popup at={at} label={dayTitle(day)} over onClose={onClose}>
    <button type="button" className="cal-popup-day" aria-label={`Show ${dayTitle(day)}`} onClick={() => onDay(day)}><small>{weekdayOf(day).slice(0, 3)}</small><span>{dayNumber(day)}</span></button>
    {bars.length ? <div className="cal-popup-bars">{bars.map(bar => <EventBar key={bar.event.id} bar={bar} row={1} before={!bar.starts} after={!bar.ends} onEvent={onEvent} />)}</div> : <p>No events on this day.</p>}
  </Popup>;
}
