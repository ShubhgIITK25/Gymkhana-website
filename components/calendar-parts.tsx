"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CalendarIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, InfoIcon, UsersIcon } from "@/components/icons";
import { addDays, addMonths, dayNumber, dayTitle, datesOf, monthNames, weekdays, weekOf, type CalendarEvent, type CalendarGroup, type CalendarType } from "@/lib/calendar-dates";
import { saveCalendar } from "@/lib/calendar-file";

/** A filter's button with its panel. It closes on Escape and on a click elsewhere. */
export function Dropdown({ label, active, children }: { label: string; active: boolean; children: (close: () => void) => ReactNode }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const trigger = button.current;
    const outside = (event: PointerEvent) => { if (!box.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      // The panel took the focus with it: give it back to the button.
      if (document.activeElement === document.body) trigger?.focus({ preventScroll: true });
    };
  }, [open]);
  const close = () => setOpen(false);
  return <div ref={box} className="cal-drop" data-open={open || undefined} onKeyDown={event => { if (event.key === "Escape" && open) close(); }}>
    <button ref={button} type="button" className="cal-drop-button" aria-expanded={open} data-active={active || undefined} onClick={() => setOpen(!open)}><ChevronDownIcon />{label}</button>
    {open && <div className="cal-drop-panel">{children(close)}</div>}
  </div>;
}

/** The choices inside a filter. The first one clears it. */
export function Choices({ all, items, value, onPick }: { all: string; items: { id: string; label: string }[]; value: string | null; onPick: (id: string | null) => void }) {
  return <ul className="cal-choices">{[{ id: null, label: all }, ...items].map(item => <li key={item.id ?? "all"}><button type="button" aria-pressed={value === item.id} onClick={() => onPick(item.id)}>{item.label}</button></li>)}</ul>;
}

/** A small month to pick a day from. */
export function DayPicker({ value, start, now, onPick, onCancel }: { value: string | null; start: string; now: string | null; onPick: (day: string | null) => void; onCancel: () => void }) {
  const [day, setDay] = useState(value ?? start);
  const [month, setMonth] = useState(addMonths(value ?? start, 0));
  const first = weekOf(month);
  return <div className="cal-picker">
    <div className="cal-picker-head">
      <button type="button" aria-label="Previous month" onClick={() => setMonth(addMonths(month, -1))}><ChevronLeftIcon /></button>
      <b aria-live="polite">{monthNames[Number(month.slice(5, 7)) - 1]}</b><b>{month.slice(0, 4)}</b>
      <button type="button" aria-label="Next month" onClick={() => setMonth(addMonths(month, 1))}><ChevronRightIcon /></button>
    </div>
    <div className="cal-picker-days">
      {weekdays.map(name => <span key={name} aria-hidden="true">{name.slice(0, 2)}</span>)}
      {Array.from({ length: 42 }, (_, index) => addDays(first, index)).map(date => <button type="button" key={date} aria-label={dayTitle(date)} aria-pressed={date === day}
        data-outside={date.slice(0, 7) !== month.slice(0, 7) || undefined} data-today={date === now || undefined} onClick={() => setDay(date)}>{dayNumber(date)}</button>)}
    </div>
    <div className="cal-picker-foot">
      <button type="button" onClick={() => onPick(null)}>Clear</button><span />
      <button type="button" onClick={onCancel}>Cancel</button><button type="button" onClick={() => onPick(day)}>OK</button>
    </div>
  </div>;
}

/** The events as cards. */
export function EventCards({ events, groupOf }: { events: CalendarEvent[]; groupOf: (event: CalendarEvent) => CalendarGroup }) {
  return <ul className="cal-cards">{events.map(event => <li key={event.id}><a href={`#${event.id}`} className="cal-card">
    <span className="cal-card-mark" aria-hidden="true"><CalendarIcon /></span>
    <span className="cal-card-copy">
      <span className="cal-label">{groupOf(event).label}</span>
      <b>{event.title}</b>
      <span className="cal-fact"><CalendarIcon />{datesOf(event)}</span>
      <span className="cal-fact"><UsersIcon />{event.by}</span>
    </span>
  </a></li>)}</ul>;
}

/** One event, in place of the calendar. */
export function EventDetails({ event, group, type, onBack, onGroup, onType }: { event: CalendarEvent; group: CalendarGroup; type?: CalendarType; onBack: () => void; onGroup: () => void; onType: () => void }) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => { title.current?.focus({ preventScroll: true }); }, [event]);
  return <article className="cal-detail">
    <div className="cal-detail-side">
      <div className="cal-fact"><CalendarIcon /><div>{datesOf(event)}<button type="button" onClick={() => saveCalendar([event], event.id)}>Add to my calendar</button></div></div>
      <div className="cal-fact"><UsersIcon /><div><Link href={event.href}>{event.by}</Link></div></div>
      <span className="cal-detail-mark" aria-hidden="true"><InfoIcon /></span>
    </div>
    <div className="cal-detail-copy">
      <span className="cal-label">{group.label}</span>
      <h2 ref={title} tabIndex={-1}>{event.title}</h2>
      <p>Organised by {event.by}</p>
      <p className="cal-detail-note">{event.note ?? "The organisers have not shared more details yet."}</p>
      <div className="cal-related"><span>Related</span><button type="button" onClick={onGroup}>{group.label}</button>{type && <button type="button" onClick={onType}>{type.label}</button>}</div>
      <button type="button" className="cal-return" onClick={onBack}><ChevronLeftIcon />Back to the calendar</button>
    </div>
  </article>;
}
