import type { CSSProperties } from "react";
import { addDays, addMonths, barsFor, dayNumber, dayTitle, datesOf, isLong, isTimed, monthTitle, shortDay, timeTitle, weekdayOf, weekdays, weekOf, type Bar, type CalendarEvent } from "@/lib/calendar-dates";

type GridProps = { events: CalendarEvent[]; now: string | null; onDay: (day: string) => void };

/** An event as a green strip across its days, or as a dot and a time when it is a single hour of a single day. */
function EventBar({ bar: { event, from, span, lane, starts, ends }, row }: { bar: Bar; row: number }) {
  const timed = isTimed(event);
  return <a href={`#${event.id}`} className={timed ? "cal-dot" : "cal-bar"} style={{ gridColumn: `${from + 1} / span ${span}`, gridRow: lane + row, "--span": span } as CSSProperties}
    data-single={span === 1 || undefined} data-from={starts || undefined} data-to={ends || undefined} title={`${event.title}: ${datesOf(event)}`}>
    <b>{event.time && <span>{timeTitle(event.time)} </span>}{event.title}</b>
  </a>;
}

const lanesOf = (bars: Bar[]) => bars.reduce((most, bar) => Math.max(most, bar.lane + 1), 1);
/** A weekday's name, cut to three letters on small screens. */
const Weekday = ({ name }: { name: string }) => <>{name.slice(0, 3)}<span className="cal-rest-of-name">{name.slice(3)}</span></>;

/** The events that run through the days shown, once each. */
function Running({ events, first, last, words }: { events: CalendarEvent[]; first: string; last: string; words: string }) {
  const own = events.filter(event => isLong(event) && event.start <= last && event.end >= first);
  return own.length > 0 && <div className="cal-running">
    <h4>{words}</h4>
    <ul>{own.map(event => <li key={event.id}><a href={`#${event.id}`} title={datesOf(event)}><b>{event.title}</b> <span>{shortDay(event.start)} to {shortDay(event.end)}</span></a></li>)}</ul>
  </div>;
}

/** A month, Sunday to Saturday. Each day is a box with its date on top. */
export function MonthGrid({ cursor, events, now, onDay }: GridProps & { cursor: string }) {
  const month = cursor.slice(0, 7), first = weekOf(`${month}-01`), last = addDays(addMonths(cursor, 1), -1);
  const weeks = Array.from({ length: 6 }, (_, index) => addDays(first, index * 7)).filter(week => week <= last);
  return <div className="cal-grid">
    <div className="cal-names" aria-hidden="true">{weekdays.map(day => <span key={day}><Weekday name={day} /></span>)}</div>
    {weeks.map(week => {
      const bars = barsFor(week, 7, events.filter(event => !isLong(event)));
      return <div key={week} className="cal-week" style={{ "--lanes": lanesOf(bars) } as CSSProperties}>
        {weekdays.map((name, index) => {
          const day = addDays(week, index);
          return <div key={name} className="cal-day" style={{ gridColumn: index + 1 }} data-outside={!day.startsWith(month) || undefined} data-today={day === now || undefined}>
            <button type="button" tabIndex={-1} aria-label={`Show ${dayTitle(day)}${day === now ? ", today" : ""}`} onClick={() => onDay(day)}>{day.endsWith("-01") || (day === first && !day.startsWith(month)) ? shortDay(day) : dayNumber(day)}</button>
          </div>;
        })}
        {bars.map(bar => <EventBar key={bar.event.id} bar={bar} row={3} />)}
      </div>;
    })}
    <Running events={events} first={`${month}-01`} last={last} words={`Running through ${monthTitle(cursor).slice(0, -5)}`} />
  </div>;
}

const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const hourLabel = (hour: number) => timeTitle(`${String(hour).padStart(2, "0")}:00`);

/** A week (seven days) or a single day: all-day events on top, then the hours. */
export function HoursGrid({ first, count, events, now, onDay }: GridProps & { first: string; count: 1 | 7 }) {
  const days = Array.from({ length: count }, (_, index) => addDays(first, index));
  const bars = barsFor(first, count, events.filter(event => !isTimed(event) && !isLong(event)));
  const timed = events.filter(event => isTimed(event) && days.includes(event.start));
  const opening = Math.min(6, ...timed.map(event => Math.floor(minutes(event.time!) / 60)));
  const hours = Array.from({ length: 24 - opening }, (_, index) => opening + index);
  return <div className="cal-grid cal-hours" style={{ "--days": count } as CSSProperties}>
    <div className="cal-names"><span />{days.map(day => <span key={day} data-today={day === now || undefined}>{count === 1 ? weekdayOf(day) : <button type="button" aria-label={`Show ${dayTitle(day)}`} onClick={() => onDay(day)}><Weekday name={weekdayOf(day)} /> {dayNumber(day)}</button>}</span>)}</div>
    <div className="cal-allday"><span className="cal-hour">All-day</span>
      <div className="cal-allday-bars" style={{ "--lanes": lanesOf(bars) } as CSSProperties}>
        {days.map((day, index) => <div key={day} className="cal-day" style={{ gridColumn: index + 1 }} data-today={day === now || undefined} />)}
        {bars.map(bar => <EventBar key={bar.event.id} bar={bar} row={1} />)}
      </div>
    </div>
    <div className="cal-clock">
      <div>{hours.map(hour => <span key={hour} className="cal-hour">{hourLabel(hour)}</span>)}</div>
      {days.map(day => {
        const own = timed.filter(event => event.start === day);
        return <div key={day} className="cal-column" data-today={day === now || undefined}>
          {own.map(event => {
            // Events within the same hour share the width of the day.
            const near = own.filter(other => Math.abs(minutes(other.time!) - minutes(event.time!)) < 60);
            return <a key={event.id} href={`#${event.id}`} className="cal-block" title={`${event.title}: ${datesOf(event)}`}
              style={{ "--top": minutes(event.time!) / 60 - opening, "--share": near.length, "--place": near.indexOf(event) } as CSSProperties}><span>{timeTitle(event.time!)} </span>{event.title}</a>;
          })}
        </div>;
      })}
    </div>
    <Running events={events} first={first} last={days[count - 1]} words={count === 1 ? "Also running on this day" : "Running through this week"} />
  </div>;
}
