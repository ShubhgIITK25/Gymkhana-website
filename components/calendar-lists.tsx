import { colored, type ViewProps } from "@/components/calendar-grid";
import { MonthDays } from "@/components/calendar-parts";
import { addDays, addMonths, dayNumber, dayTitle, daysBetween, eventsOn, monthNames, timeTitle, weekdayOf } from "@/lib/calendar-dates";

/** The last day of a schedule: a whole month from the 1st, otherwise 31 days. */
export const scheduleEnd = (first: string) => addDays(first.endsWith("-01") ? addMonths(first, 1) : addDays(first, 31), -1);

/** Every day that has events, one after the other, with its events in rows. */
export function Schedule({ cursor, events, now, openId, onDay, onEvent }: ViewProps & { cursor: string }) {
  const days = Array.from({ length: daysBetween(cursor, scheduleEnd(cursor)) + 1 }, (_, index) => addDays(cursor, index)).map(day => ({ day, own: eventsOn(events, day) })).filter(({ own }) => own.length > 0);
  // A new starting day starts at the top again.
  return <div className="cal-grid cal-scroll" key={cursor} tabIndex={0} role="group" aria-label="Schedule">
    {days.length === 0 && <p className="cal-empty">No events in these weeks.</p>}
    {days.map(({ day, own }) => <section key={day} className="cal-agenda" data-today={day === now || undefined}>
      <button type="button" aria-label={`Show ${dayTitle(day)}${day === now ? ", today" : ""}`} onClick={() => onDay(day)}><b>{dayNumber(day)}</b><small>{monthNames[Number(day.slice(5, 7)) - 1].slice(0, 3)}, {weekdayOf(day).slice(0, 3)}</small></button>
      <ul>{own.map(event => <li key={event.id}><a href={`#${event.id}`} style={colored(event)} data-open={event.id === openId || undefined} onClick={click => onEvent(event, click)}>
        <span>{event.time ? timeTitle(event.time) : "All day"}</span>
        <b>{event.title}{event.start !== event.end && ` (Day ${daysBetween(event.start, day) + 1}/${daysBetween(event.start, event.end) + 1})`}</b>
      </a></li>)}</ul>
    </section>)}
  </div>;
}

/** The twelve months of a year. A month's name opens the month, a day shows its events. */
export function Year({ cursor, now, onMonth, onMore }: Pick<ViewProps, "now" | "onMore"> & { cursor: string; onMonth: (day: string) => void }) {
  return <div className="cal-grid cal-year">{monthNames.map((name, index) => {
    const month = addMonths(`${cursor.slice(0, 4)}-01-01`, index);
    return <section key={name}><h4><button type="button" onClick={() => onMonth(month)}>{name}</button></h4><MonthDays month={month} now={now} onPick={onMore} /></section>;
  })}</div>;
}
