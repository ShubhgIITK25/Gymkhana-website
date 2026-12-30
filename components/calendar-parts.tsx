"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { CalendarIcon, CaretIcon, ChevronLeftIcon, ChevronRightIcon, PlusIcon, UsersIcon } from "@/components/icons";
import { colored } from "@/components/calendar-grid";
import { addDays, addMonths, dayNumber, dayTitle, datesOf, monthTitle, weekdays, weekOf, type CalendarEvent, type CalendarGroup } from "@/lib/calendar-dates";

/** A button with its panel, one of the calendar's menus (`look` is its class; `name` when its label is only an icon; `active` when it filters). It closes on Escape and on a click elsewhere. */
export function Dropdown({ label, active = false, look, name, children }: { label: ReactNode; active?: boolean; look: string; name?: string; children: (close: () => void) => ReactNode }) {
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
  return <div ref={box} className={`cal-drop ${look}`} data-open={open || undefined} onKeyDown={event => { if (event.key === "Escape" && open) close(); }}>
    <button ref={button} type="button" className="cal-menu-button" aria-expanded={open} aria-label={name} title={name} data-active={active || undefined} onClick={() => setOpen(!open)}>{label}{!name && <CaretIcon />}</button>
    {open && <div className="cal-drop-panel">{children(close)}</div>}
  </div>;
}

/** The days of a month in six weeks, to pick one from. */
export function MonthDays({ month, value, now, onPick }: { month: string; value?: string; now: string | null; onPick: (day: string, click: MouseEvent<HTMLElement>) => void }) {
  const first = weekOf(month);
  return <div className="cal-picker-days">
    {weekdays.map(name => <span key={name} aria-hidden="true">{name[0]}</span>)}
    {Array.from({ length: 42 }, (_, index) => addDays(first, index)).map(date => <button type="button" key={date} aria-label={dayTitle(date)} aria-pressed={date === value && date.slice(0, 7) === month.slice(0, 7) || undefined}
      data-outside={date.slice(0, 7) !== month.slice(0, 7) || undefined} data-today={date === now && date.slice(0, 7) === month.slice(0, 7) || undefined} onClick={click => onPick(date, click)}>{dayNumber(date)}</button>)}
  </div>;
}

/** A small month to pick a day from: a click picks it. With `onClear` a picked day can be let go again. */
export function DayPicker({ value, start, now, onPick, onClear }: { value: string | null; start: string; now: string | null; onPick: (day: string) => void; onClear?: () => void }) {
  const [month, setMonth] = useState(addMonths(value ?? start, 0));
  return <div className="cal-picker">
    <div className="cal-picker-head">
      <b aria-live="polite">{monthTitle(month)}</b>
      <button type="button" aria-label="Previous month" onClick={() => setMonth(addMonths(month, -1))}><ChevronLeftIcon /></button>
      <button type="button" aria-label="Next month" onClick={() => setMonth(addMonths(month, 1))}><ChevronRightIcon /></button>
    </div>
    <MonthDays month={month} value={value ?? undefined} now={now} onPick={onPick} />
    {value && onClear && <button type="button" className="cal-picker-clear" onClick={onClear}>Clear date</button>}
  </div>;
}

/** Adds the whole calendar to the visitor's own, which then follows every change (app/events/calendar.ics). */
export function Subscribe() {
  return <Dropdown look="cal-subscribe" name="Subscribe" label={<><PlusIcon />Subscribe</>}>{close => {
    // The calendar services fetch the file themselves, so they need its full address.
    const file = `${location.host}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/events/calendar.ics`;
    const services = [
      ["Google Calendar", `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(`webcal://${file}`)}`],
      ["Apple Calendar", `webcal://${file}`],
      ["Outlook", `https://outlook.live.com/calendar/0/addfromweb?url=${encodeURIComponent(`https://${file}`)}&name=${encodeURIComponent("Students’ Gymkhana, IIT Kanpur")}`],
    ];
    return <>
      <ul>{services.map(([name, href]) => <li key={name}><a href={href} {...(href.startsWith("https") && { target: "_blank", rel: "noopener noreferrer" })} onClick={close}>{name}</a></li>)}</ul>
      <p>New events and changes show up in your calendar by themselves.</p>
    </>;
  }}</Dropdown>;
}

/** The events as cards, to read: they open nothing. */
export function EventCards({ events, groupOf }: { events: CalendarEvent[]; groupOf: (event: CalendarEvent) => CalendarGroup }) {
  return <ul className="cal-cards">{events.map(event => <li key={event.id} className="cal-card" style={colored(event)}>
    <span className="cal-card-mark" aria-hidden="true"><CalendarIcon /></span>
    <span className="cal-card-copy">
      <span className="cal-label">{groupOf(event).label}</span>
      <b>{event.title}</b>
      <span className="cal-fact"><CalendarIcon />{datesOf(event)}</span>
      <span className="cal-fact"><UsersIcon />{event.by}</span>
    </span>
  </li>)}</ul>;
}
