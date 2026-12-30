"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { colored, HoursGrid, MonthGrid } from "@/components/calendar-grid";
import { Schedule, scheduleEnd, Year } from "@/components/calendar-lists";
import { DayPicker, Dropdown, EventCards, Subscribe } from "@/components/calendar-parts";
import { DayPopup, EventPopup, spotAt, spotOf, type Spot } from "@/components/calendar-popups";
import { CampusMedia } from "@/components/campus-media";
import { CardsIcon, ChevronLeftIcon, ChevronRightIcon, DatesIcon, GridIcon, SearchIcon } from "@/components/icons";
import { addDays, addMonths, dayTitle, googleDay, isLong, monthsTitle, monthTitle, rangeTitle, weekdayOf, weekOf, type CalendarEvent, type CalendarGroup } from "@/lib/calendar-dates";
import { ripple } from "@/lib/ripple";
import { whileMounted } from "@/lib/while-mounted";

/** Today in Kanpur, as 2027-01-09. Unknown while the page is being built, so the built page never holds a stale "today". */
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
const never = () => () => {};
const page = 10;
/** The calendar's views, each with the key that opens it. */
const spans = [["day", "Day", "D"], ["week", "Week", "W"], ["month", "Month", "M"], ["year", "Year", "Y"], ["schedule", "Schedule", "A"]] as const;
type Span = (typeof spans)[number][0];

/**
 * The Gymkhana's calendar: its banner with the search box, and the panel below it. The page follows usf.edu/calendar, the calendar itself Google Calendar.
 * An address such as /events#takneek opens that event's popup in its month. Phones get the cards below the calendar as well.
 */
export function EventsCalendar({ title, description, photo, events, groups, opens }: {
  title: string; description: string; photo: { src: string; focus?: string }; events: CalendarEvent[]; groups: CalendarGroup[]; opens: string;
}) {
  const now = useSyncExternalStore(never, today, () => null);
  const [query, setQuery] = useState("");
  const [hidden, setHidden] = useState<string[]>([]);
  const [date, setDate] = useState<string | null>(null);
  const [view, setView] = useState<"grid" | "cards">("grid");
  const [span, setSpan] = useState<Span>("month");
  const [moved, setMoved] = useState<string | null>(null);
  const [limit, setLimit] = useState(page);
  const [popup, setPopup] = useState<{ at: Spot; event?: CalendarEvent; day?: string } | null>(null);
  const closePopup = useCallback(() => setPopup(null), []);
  const top = useRef<HTMLDivElement>(null);

  // A link to one event shows its month and opens its popup there. The address then loses the event again, so the same link works twice.
  useEffect(() => whileMounted(signal => {
    const follow = () => {
      const event = events.find(item => `#${item.id}` === location.hash), day = today();
      if (!event) return;
      history.replaceState(history.state, "", location.pathname + location.search);
      flushSync(() => { setQuery(""); setHidden([]); setDate(null); setView("grid"); setSpan("month"); setMoved(event.start <= day && event.end >= day ? null : event.start); setPopup(null); });
      const grid = top.current!.querySelector(".cal-grid")!;
      const from = grid.querySelector<HTMLElement>(`a[href="#${event.id}"]`) ?? grid.querySelector<HTMLElement>(`[data-day="${event.start <= day && event.end >= day ? day : event.start}"] button`)!;
      from.scrollIntoView({ behavior: "instant", block: "center" });
      setPopup({ at: spotAt(from), event });
    };
    follow();
    window.addEventListener("hashchange", follow, { signal });
  }), [events]);

  // Google Calendar's keys: D, W, M, Y and A change the view.
  const showCards = view === "cards" || query.trim() !== "";
  useEffect(() => !showCards ? whileMounted(signal => window.addEventListener("keydown", event => {
    const next = spans.find(item => item[2].toLowerCase() === event.key.toLowerCase());
    if (!next || event.ctrlKey || event.metaKey || event.altKey || (event.target as Element).closest?.("input, textarea, select, [contenteditable]")) return;
    setSpan(next[0]); setDate(null); setPopup(null);
  }, { signal })) : undefined, [showCards]);

  // The categories shown: the calendar icon's list switches each on and off.
  const shown = groups.filter(item => !hidden.includes(item.id));
  const group = shown.length === 1 && groups.length > 1 ? shown[0].id : null;

  const ref = now ?? `${opens}-01`;
  const cursor = moved ?? ref;
  const groupOf = (event: CalendarEvent) => groups.find(item => item.id === event.group)!;
  const needle = query.trim().toLowerCase();
  const matches = events.filter(event => !hidden.includes(event.group)
    && (!needle || `${event.title} ${event.by} ${groupOf(event).name} ${event.note ?? ""}`.toLowerCase().includes(needle)));

  // The cards start from today, or show one picked day, with long-running events after the rest. A search also looks through past events.
  const datedFirst = (list: CalendarEvent[], under = (event: CalendarEvent) => isLong(event)) => [...list.filter(event => !under(event)), ...list.filter(event => under(event))];
  const past = matches.filter(event => event.end < ref).reverse(), coming = datedFirst(matches.filter(event => event.end >= ref), event => isLong(event) && event.start < ref);
  const cards = date ? datedFirst(matches.filter(event => event.start <= date && event.end >= date)) : needle ? [...coming, ...past] : coming.length ? coming : past;
  const onlyPast = !date && coming.length === 0 && past.length > 0;

  const heading = [needle && `Results for “${query.trim()}”`, date && `${weekdayOf(date)}, ${dayTitle(date)}`, group && groups.find(item => item.id === group)!.label].filter(Boolean).join(" · ") || "All Events";
  const step = (count: number) => {
    // The schedule goes back to the start of its own month first.
    const back = span === "schedule" && count < 0 && !cursor.endsWith("-01");
    const next = span === "week" || span === "day" ? addDays(cursor, count * (span === "week" ? 7 : 1)) : addMonths(cursor, back ? 0 : span === "year" ? count * 12 : count);
    // Back in this month, the other views open at today again.
    setMoved((span === "month" || span === "year") && next.slice(0, 7) === ref.slice(0, 7) ? null : next);
    setDate(null); setPopup(null);
  };
  const showSpan = (next: Span) => { setSpan(next); setDate(null); setPopup(null); };
  const showDay = (day: string) => { setMoved(day); showSpan("day"); };
  const showEvent = (event: CalendarEvent, click: MouseEvent<HTMLElement>) => {
    if (click.ctrlKey || click.metaKey || click.shiftKey) return;
    click.preventDefault();
    // From a day's popup, which now closes, the way back is what opened that one.
    setPopup({ at: popup?.day ? { ...spotOf(click), from: popup.at.from } : spotOf(click), event });
  };
  const showMore = (day: string, click: MouseEvent<HTMLElement>) => setPopup({ at: spotOf(click), day });

  // The days in view
  const first = span === "month" ? addMonths(cursor, 0) : span === "week" ? weekOf(cursor) : cursor;
  const last = span === "month" ? addDays(addMonths(cursor, 1), -1) : span === "week" ? addDays(first, 6) : span === "schedule" ? scheduleEnd(first) : cursor;
  const gridTitle = span === "year" ? cursor.slice(0, 4) : span === "month" ? monthTitle(cursor) : span === "day" ? googleDay(cursor) : monthsTitle(first, last);
  const views = { events: matches, now, openId: popup?.event?.id, onDay: showDay, onEvent: showEvent, onMore: showMore };

  const pickDate = (day: string | null) => { setDate(day); setMoved(day); setLimit(page); setPopup(null); };
  const dateFilter = <Dropdown look="cal-when cal-date" label="Date" active={date !== null}>{close => <DayPicker value={date} start={cursor} now={now} onPick={day => { pickDate(day); close(); }} onClear={() => { pickDate(null); close(); }} />}</Dropdown>;
  const categories = <Dropdown look="cal-lists" name="Categories" label={<DatesIcon />}>{() => <ul>{groups.map(item => <li key={item.id}><label style={colored(item)}><input type="checkbox" checked={!hidden.includes(item.id)} onChange={() => { setHidden(hidden.includes(item.id) ? hidden.filter(id => id !== item.id) : [...hidden, item.id]); setLimit(page); }} />{item.label}</label></li>)}</ul>}</Dropdown>;

  // On a phone the calendar's names are cut short, so the cards of the days it shows follow below it.
  const inView = datedFirst(matches.filter(event => event.start <= last && event.end >= first));
  const listOf = (cards: CalendarEvent[]) => <>
    {onlyPast && cards.length > 0 && <p className="cal-note">Nothing is coming up here. These have passed.</p>}
    {cards.length === 0 && <p className="cal-note" role="status">No events found. Try another date, category or search.</p>}
    <EventCards events={cards.slice(0, limit)} groupOf={groupOf} />
    {cards.length > limit && <button type="button" className="campus-button cal-more" onClick={() => setLimit(limit + page)}>Load More Events</button>}
  </>;

  return <div className="cal" id="calendar" ref={top} onPointerDown={ripple}>
    <div className="cal-hero">
      <div className="cal-hero-photo"><CampusMedia src={photo.src} focus={photo.focus} sizes="100vw" priority /></div>
      <form className="cal-search" role="search" onSubmit={event => event.preventDefault()}>
        <input type="search" aria-label="Search for events" placeholder="Search for events" value={query} onChange={event => { setQuery(event.target.value); setLimit(page); setPopup(null); }} /><SearchIcon />
      </form>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>

    <div className="cal-panel">
      <div className="cal-head">
        <h2>{heading}</h2>
        {showCards && <>{dateFilter}{categories}</>}
          <Subscribe />
        <div className="cal-views" role="group" aria-label="Show as">
          <button type="button" aria-label="Cards" title="Cards" aria-pressed={showCards} onClick={() => setView("cards")}><CardsIcon /></button>
          <button type="button" aria-label="Calendar" title="Calendar" aria-pressed={!showCards} onClick={() => { setView("grid"); setQuery(""); setDate(null); }}><GridIcon /></button>
        </div>
      </div>
      {showCards ? listOf(cards) : <>
        <div className="cal-board">
          <div className="cal-toolbar">
            <h3 className="sr-only" aria-live="polite">{span === "week" || span === "schedule" ? rangeTitle(first, last) : gridTitle}</h3>
            <button type="button" className="cal-today" onClick={() => { setMoved(null); setDate(null); }}>Today</button>
            <div className="cal-steps"><button type="button" aria-label={`Previous ${span}`} title={`Previous ${span}`} onClick={() => step(-1)}><ChevronLeftIcon /></button><button type="button" aria-label={`Next ${span}`} title={`Next ${span}`} onClick={() => step(1)}><ChevronRightIcon /></button></div>
            <Dropdown look="cal-when" label={gridTitle}>{close => <DayPicker value={cursor} start={cursor} now={now} onPick={day => { setMoved(day); setDate(null); close(); }} />}</Dropdown>
            <div className="cal-steps cal-tools">
              {categories}
            </div>
            <Dropdown look="cal-span" label={spans.find(([value]) => value === span)![1]}>{close => <ul className="cal-choices">{spans.map(([value, label, key]) => <li key={value}><button type="button" aria-pressed={span === value} aria-keyshortcuts={key} onClick={() => { showSpan(value); close(); }}>{label}<kbd aria-hidden="true">{key}</kbd></button></li>)}</ul>}</Dropdown>
          </div>
          {span === "month" ? <MonthGrid cursor={cursor} {...views} />
            : span === "year" ? <Year cursor={cursor} {...views} onMonth={day => { setMoved(day); showSpan("month"); }} />
            : span === "schedule" ? <Schedule cursor={cursor} {...views} />
            : <HoursGrid first={first} count={span === "week" ? 7 : 1} {...views} />}
        </div>
        {span !== "year" && span !== "schedule" && <div className="cal-phone">
          {listOf(span === "month" && !moved ? cards : inView)}
        </div>}
      </>}
      {popup?.event && <EventPopup key={popup.event.id} event={popup.event} group={groupOf(popup.event)} at={popup.at} onClose={closePopup} />}
      {popup?.day && <DayPopup day={popup.day} at={popup.at} events={matches} onDay={showDay} onEvent={showEvent} onClose={closePopup} />}
    </div>
  </div>;
}
