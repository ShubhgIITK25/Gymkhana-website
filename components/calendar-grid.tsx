"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { ChevronDownIcon } from "@/components/icons";
import { addDays, addMonths, barsFor, dayNumber, dayTitle, datesOf, isTimed, monthNames, timeTitle, weekdayOf, weekdays, weekOf, type Bar, type CalendarEvent } from "@/lib/calendar-dates";

/** What every view of the calendar gets. `openId` is the event whose popup is open. */
export type ViewProps = {
  events: CalendarEvent[]; now: string | null; openId?: string;
  onDay: (day: string) => void; onEvent: (event: CalendarEvent, click: MouseEvent<HTMLElement>) => void; onMore: (day: string, click: MouseEvent<HTMLElement>) => void;
};

/** Paints an event, or anything about it, in its category's colour. */
export const colored = ({ color }: { color: string }) => ({ "--cal-event": color }) as CSSProperties;

/** An event as a strip across its days, or as a dot and a time when it is a single hour of a single day. `before` and `after` give it a pointed end: it goes on outside the days shown. */
export function EventBar({ bar: { event, from, span, lane }, row, before, after, openId, onEvent }: { bar: Bar; row: number; before: boolean; after: boolean } & Pick<ViewProps, "openId" | "onEvent">) {
  return <a href={`#${event.id}`} className={isTimed(event) ? "cal-dot" : "cal-bar"} style={{ ...colored(event), gridColumn: `${from + 1} / span ${span}`, gridRow: lane + row }}
    data-before={before || undefined} data-after={after || undefined} data-open={event.id === openId || undefined} title={`${event.title}: ${datesOf(event)}`} onClick={click => onEvent(event, click)}>
    {event.time && <span>{timeTitle(event.time)} </span>}{event.title}
  </a>;
}

const lanesOf = (bars: Bar[]) => bars.reduce((most, bar) => Math.max(most, bar.lane + 1), 1);
/** How many events of a day have no room in the first `shown` rows. */
const hiddenOn = (bars: Bar[], index: number, shown: number) => bars.filter(bar => bar.lane >= shown && bar.from <= index && bar.from + bar.span > index).length;
/** A day's number; the first of a month also names the month. */
const dayLabel = (day: string) => dayNumber(day) === 1 ? `${monthNames[Number(day.slice(5, 7)) - 1].slice(0, 3)} 1` : dayNumber(day);

/** A month, Sunday to Saturday, in as many weeks as it needs. The first week carries the names of the days. A week has room for four rows: when it needs more, the last one says how many. */
export function MonthGrid({ cursor, events, now, openId, onDay, onEvent, onMore }: ViewProps & { cursor: string }) {
  const month = cursor.slice(0, 7), first = weekOf(`${month}-01`), last = addDays(addMonths(cursor, 1), -1);
  const weeks = Array.from({ length: 6 }, (_, index) => addDays(first, index * 7)).filter(week => week <= last);
  return <div className="cal-grid">
    {weeks.map((week, index) => {
      const bars = barsFor(week, 7, events), shown = lanesOf(bars) > 4 ? 3 : 4;
      return <div key={week} className="cal-week">
        {weekdays.map((name, column) => {
          const day = addDays(week, column);
          return <div key={name} className="cal-day" data-day={day} style={{ gridColumn: column + 1 }} data-outside={!day.startsWith(month) || undefined} data-today={day === now && day.startsWith(month) || undefined}>
            <button type="button" tabIndex={-1} aria-label={`Show ${dayTitle(day)}${day === now ? ", today" : ""}`} onClick={() => onDay(day)}>{index === 0 && <small>{name.slice(0, 3)}</small>}<span>{dayLabel(day)}</span></button>
          </div>;
        })}
        {bars.filter(bar => bar.lane < shown).map(bar => <EventBar key={bar.event.id} bar={bar} row={2} before={index === 0 && !bar.starts} after={index === weeks.length - 1 && !bar.ends} openId={openId} onEvent={onEvent} />)}
        {weekdays.map((name, column) => {
          const day = addDays(week, column), more = hiddenOn(bars, column, shown);
          return more > 0 && <button type="button" key={name} className="cal-rest" style={{ gridColumn: column + 1, gridRow: shown + 2 }} aria-label={`${more} more on ${dayTitle(day)}`} onClick={click => onMore(day, click)}>{more} more</button>;
        })}
      </div>;
    })}
  </div>;
}

const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const hours = Array.from({ length: 24 }, (_, hour) => hour);

/** A week (seven days) or a single day: all-day events on top, two rows of them until opened, then the hours in a box that scrolls. */
export function HoursGrid({ first, count, events, now, openId, onDay, onEvent }: ViewProps & { first: string; count: 1 | 7 }) {
  const [open, setOpen] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const days = Array.from({ length: count }, (_, index) => addDays(first, index));
  const bars = barsFor(first, count, events.filter(event => !isTimed(event)));
  const timed = events.filter(event => isTimed(event) && days.includes(event.start));
  const lanes = lanesOf(bars), folds = lanes > 3, shown = folds && !open ? 2 : lanes;

  // Opens at midnight, or an hour before the first event with a time.
  const opening = timed.length ? Math.max(0, Math.floor(Math.min(...timed.map(event => minutes(event.time!))) / 60) - 1) : 0;
  useEffect(() => { const box = scroller.current!; box.scrollTop = box.scrollHeight / 24 * opening; }, [first, count, opening]);

  return <div className="cal-grid cal-hours" data-days={count} style={{ "--days": count } as CSSProperties}>
    <div className="cal-fixed">
      <div className="cal-names"><span />{days.map(day => <span key={day} data-today={day === now || undefined}><button type="button" aria-label={`Show ${dayTitle(day)}${day === now ? ", today" : ""}`} onClick={() => onDay(day)}><small>{weekdayOf(day).slice(0, 3)}</small><span>{dayNumber(day)}</span></button></span>)}</div>
      <div className="cal-allday">
        <div className="cal-zone"><abbr title="Indian Standard Time">IST</abbr>{folds && <button type="button" aria-expanded={open} aria-label="All-day events" title={open ? "Show fewer" : "Show all"} onClick={() => setOpen(!open)}><ChevronDownIcon /></button>}</div>
        <div className="cal-allday-bars">
          {days.map((day, index) => <div key={day} className="cal-day" style={{ gridColumn: index + 1 }} />)}
          {bars.filter(bar => bar.lane < shown).map(bar => <EventBar key={bar.event.id} bar={bar} row={1} before={!bar.starts} after={!bar.ends} openId={openId} onEvent={onEvent} />)}
          {days.map((day, index) => {
            const more = hiddenOn(bars, index, shown);
            return more > 0 && <button type="button" key={day} className="cal-rest" style={{ gridColumn: index + 1, gridRow: shown + 1 }} aria-label={`${more} more on ${dayTitle(day)}`} onClick={() => setOpen(true)}>{more} more</button>;
          })}
        </div>
      </div>
    </div>
    <div className="cal-scroll" ref={scroller} tabIndex={0} role="group" aria-label="Hours">
      <div className="cal-clock">
        <div>{hours.map(hour => <span key={hour} className="cal-hour">{hour > 0 && <span>{hour % 12 || 12} {hour < 12 ? "AM" : "PM"}</span>}</span>)}</div>
        {days.map(day => {
          const own = timed.filter(event => event.start === day);
          return <div key={day} className="cal-column">
            {own.map(event => {
              // Events within the same hour share the width of the day.
              const near = own.filter(other => Math.abs(minutes(other.time!) - minutes(event.time!)) < 60);
              return <a key={event.id} href={`#${event.id}`} className="cal-block" data-open={event.id === openId || undefined} title={`${event.title}: ${datesOf(event)}`} onClick={click => onEvent(event, click)}
                style={{ ...colored(event), "--top": minutes(event.time!) / 60, "--share": near.length, "--place": near.indexOf(event) } as CSSProperties}>{event.title}<span>{timeTitle(event.time!)}</span></a>;
            })}
          </div>;
        })}
      </div>
    </div>
  </div>;
}
