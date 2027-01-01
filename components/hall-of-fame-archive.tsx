"use client";
/* eslint-disable @next/next/no-img-element -- plain images, as on the home page */

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Meet, Pool, Season } from "@/lib/hall-of-fame";

type Props = {
  awards: { label: string; content: ReactNode }[];
  meets: Meet[];
  seasons: Season[];
  pools: Pool[];
  events: string[];
  /** Academic years with an Inter IIT result, newest first, and the year both pickers open on. */
  sessions: string[];
  start: string;
};

const tabs = [["awards", "Awards & Honours"], ["general-championship", "General Championship"], ["inter-iit", "Inter IIT"]] as const;
type Tab = (typeof tabs)[number][0];
const meetKinds = ["Technology", "Cultural", "Sports"];

const overall = (place: string) => ({ "1st": "Gold", "2nd": "Silver", "3rd": "Bronze" })[place];
const MedalChip = ({ name }: { name: string }) => name && <span className="hf-chip" data-medal={(overall(name) ?? name).toLowerCase()}>{name}</span>;
const Emblem = ({ pool }: { pool: Pool }) => <span className="hf-emblem">{pool.logo && <img src={pool.logo} alt="" width={56} height={56} loading="lazy" />}</span>;

const Heading = ({ title }: { title: string }) => <div className="hf-heading"><h2>{title}</h2></div>;

function Pills({ label, values, active, onPick }: { label: string; values: string[]; active: string; onPick: (value: string) => void }) {
  return <div className="hf-pills" role="group" aria-label={label}>{values.map(value => <button key={value} type="button" aria-pressed={value === active} onClick={() => onPick(value)}>{value}</button>)}</div>;
}

/** One meet: its name and IIT Kanpur's overall place in a band, with the results joined below. Either may be missing. A long list opens with its first ten rows. */
function MeetResult({ meet }: { meet: Meet }) {
  const [more, setMore] = useState(false);
  const rows = more ? meet.results : meet.results.slice(0, 10);
  return <article><div className="hf-meet">
    <div className="hf-meet__band"><h3>{meet.title}</h3>{meet.place && <p><strong>{meet.place}</strong> place overall</p>}</div>
    {rows.length > 0 && <div className="hf-table-wrap"><table className="hf-table hf-table--results">
      <caption className="u-hidden">IIT Kanpur’s results at {meet.title}</caption>
      <thead><tr><th scope="col">{meet.kind === "Technology" ? "Problem statement" : meet.kind === "Cultural" ? "Cup or event" : "Sport"}</th><th scope="col">Result</th></tr></thead>
      <tbody>{rows.map(row => <tr key={`${row.medal}-${row.event}-${row.by}`}><th scope="row">{row.event || row.by}{row.event && row.by && <small>{row.by}</small>}</th><td><MedalChip name={row.medal} /></td></tr>)}</tbody>
    </table></div>}
  </div>
  {meet.results.length > 10 && <button className="button hf-more" type="button" aria-expanded={more} aria-label={`${more ? "Show fewer" : "Show more"} results, ${meet.title}`} onClick={() => setMore(!more)}>{more ? "Show fewer" : "Show more"}</button>}</article>;
}

function Championship({ season, session, pools, events }: { season?: Season; session: string; pools: Pool[]; events: Props["events"] }) {
  const [picked, setPicked] = useState("");
  const names = ["Overall", ...events];
  const standing = (name: string) => season?.standings.find(row => row.event === name)?.pools ?? [];
  // Opens on the first competition with a result, until the visitor picks one.
  const current = picked || names.find(name => standing(name).length > 0) || "Overall";
  const ranked = standing(current);
  // Without a result the pools that take part are listed with _ for a rank.
  const entrants = pools.filter(pool => !pool.only || pool.only === current);
  return <>
    <Heading title="General Championship" />
    <Pills label="Competition" values={names} active={current} onPick={setPicked} />
    <div className="hf-meet">
      <div className="hf-meet__band"><h3>{current}</h3></div>
      <div className="hf-table-wrap"><table className="hf-table hf-table--pools">
        <caption className="u-hidden">{current} {ranked.length ? "standings" : "pools"}, {session}</caption>
        <thead><tr><th scope="col">Rank</th><th scope="col">Pool</th></tr></thead>
        <tbody>{(ranked.length ? ranked : entrants).map((pool, index) => <tr key={pool.name}><td>{ranked.length ? index + 1 : "_"}</td><th scope="row"><span className="hf-pool"><Emblem pool={pool} />{pool.name}</span></th></tr>)}</tbody>
      </table></div>
    </div>
  </>;
}

/** The Hall of Fame's records in three tabs, with an academic year picker on the General Championship and Inter IIT tabs. The address keeps the open tab (#awards, #inter-iit, #general-championship). */
export function HallOfFameArchive({ awards, meets, seasons, pools, events, sessions, start }: Props) {
  const [tab, setTab] = useState<Tab>("awards");
  const [year, setYear] = useState(start);
  const [gcYear, setGcYear] = useState(start);
  const [award, setAward] = useState(awards[0].label);
  const [kind, setKind] = useState(meetKinds[0]);
  const root = useRef<HTMLDivElement>(null);

  // Inter IIT always opens on the starting year's Technology meet, whatever was picked there before.
  const open = useCallback((next: Tab) => {
    setTab(next);
    if (next === "inter-iit") { setYear(start); setKind(meetKinds[0]); }
  }, [start]);

  useEffect(() => {
    const follow = () => {
      const target = tabs.find(([id]) => id === window.location.hash.slice(1));
      if (!target) return;
      open(target[0]);
      requestAnimationFrame(() => root.current?.scrollIntoView());
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [open]);

  // On a phone the tabs scroll sideways: keep the open one in view.
  useEffect(() => {
    const button = document.getElementById(`hf-tab-${tab}`), strip = button?.parentElement;
    if (button && strip) strip.scrollLeft = button.offsetLeft - strip.offsetLeft - (strip.clientWidth - button.offsetWidth) / 2;
  }, [tab]);

  // A year without the open kind of meet moves to one it has.
  const pickYear = (next: string) => {
    setYear(next);
    const held = meets.filter(meet => meet.session === next).map(meet => meet.kind as string);
    if (!held.includes(kind)) setKind(meetKinds.find(value => held.includes(value)) ?? kind);
  };
  const show = (next: Tab) => {
    if (next !== tab) open(next);
    window.history.replaceState(null, "", `#${next}`);
  };
  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const at = tabs.findIndex(([id]) => id === tab), last = tabs.length - 1;
    const next = { ArrowRight: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    show(tabs[next][0]);
    document.getElementById(`hf-tab-${tabs[next][0]}`)?.focus();
  };

  const championship = tab === "general-championship";
  const found = meets.filter(meet => meet.session === year && meet.kind === kind);

  const panels: Record<Tab, ReactNode> = {
    awards: <>
      <Heading title="Awards & Honours" />
      <Pills label="Kind of award" values={awards.map(item => item.label)} active={award} onPick={setAward} />
      {awards.map(item => <div key={item.label} hidden={item.label !== award}>{item.content}</div>)}
    </>,
    "general-championship": <Championship season={seasons.find(item => item.year === gcYear)} session={gcYear} pools={pools} events={events} />,
    "inter-iit": <>
      <Heading title="Inter IIT achievements" />
      <Pills label="Kind of meet" values={meetKinds} active={kind} onPick={setKind} />
      {found.length === 0 && <p className="hf-none">No information available right now. Check back soon or try a different filter.</p>}
      {found.length > 0 && <div className="hf-meets">{found.map(meet => <MeetResult key={meet.id} meet={meet} />)}</div>}
    </>,
  };

  return <div className="hf-archive" ref={root}>
    <div className="hf-bar"><div className="container">
      <div className="hf-tabs" role="tablist" aria-label="Hall of Fame" onKeyDown={move}>{tabs.map(([id, label]) => <button key={id} type="button" role="tab" id={`hf-tab-${id}`} aria-selected={id === tab} aria-controls={`hf-panel-${id}`} tabIndex={id === tab ? 0 : -1} onClick={() => show(id)}>{label}</button>)}</div>
      {/* The awards carry their own dates and have no year to pick. */}
      {tab !== "awards" && <label className="hf-year"><span>Academic year</span><select autoComplete="off" value={championship ? gcYear : year} onChange={event => (championship ? setGcYear : pickYear)(event.target.value)}>
        {(championship ? seasons.map(item => item.year) : sessions).map(item => <option key={item}>{item}</option>)}
      </select></label>}
    </div></div>
    <div className="container hf-panels">{tabs.map(([id]) => <div key={id} role="tabpanel" id={`hf-panel-${id}`} aria-labelledby={`hf-tab-${id}`} hidden={id !== tab}>{panels[id]}</div>)}</div>
  </div>;
}
