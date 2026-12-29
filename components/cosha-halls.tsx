"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";
import { telHref } from "@/components/rich-text";
import type { HallPerson, HallPlate, HallRole } from "@/lib/cosha";
import { seatAt } from "@/lib/seats";

/** The visitor's hall is kept in this browser only, and shared by the three parts of the page that use it. */
const key = "gymkhana-hall";
let picked = "";
const read = () => {
  if (picked) return picked;
  try { return window.localStorage.getItem(key) ?? ""; } catch { return ""; }
};
const subscribe = (changed: () => void) => {
  window.addEventListener(key, changed);
  return () => window.removeEventListener(key, changed);
};
function pick(id: string) {
  picked = id;
  try { window.localStorage.setItem(key, id); } catch { /* storage is off: the choice lasts until the page closes */ }
  window.dispatchEvent(new Event(key));
}
const usePicked = (halls: readonly HallPlate[]) => {
  const id = useSyncExternalStore(subscribe, read, () => "");
  return halls.find(hall => hall.id === id);
};

function People({ label, people }: { label: string; people: readonly HallPerson[] }) {
  return <div>
    <dt>{label}</dt>
    {people.length === 0 && <dd className="hall-none">To be updated</dd>}
    {people.map(person => <dd key={person.role + person.name}>
      {person.name}
      {person.email && <a href={`mailto:${person.email}`}>{person.email}</a>}
    </dd>)}
  </div>;
}

export function HallBoard({ halls }: { halls: readonly HallPlate[] }) {
  const mine = usePicked(halls);
  const hall = mine ?? halls.find(item => item.members > 0)!;
  const panel = useRef<HTMLDivElement>(null);

  function choose(id: string) {
    pick(id);
    // On a phone the details can open below the screen, so bring them into view.
    requestAnimationFrame(() => {
      const box = panel.current?.getBoundingClientRect();
      if (box && box.top > window.innerHeight - 220) panel.current!.scrollIntoView({ block: "start" });
    });
  }

  return <>
    <ul className="hall-board" aria-label="Halls of Residence">
      {halls.map(item => <li key={item.id}>
        <button type="button" className="hall-plate" aria-pressed={item === hall} aria-label={item.name} data-long={item.plate.length > 2 || undefined} onClick={() => choose(item.id)}>
          <span>{item.over}</span><b>{item.plate}</b>
        </button>
      </li>)}
    </ul>
    <p className="sr-only" role="status">{mine ? `Showing ${mine.name}` : ""}</p>
    <div className="hall-card" ref={panel} key={hall.id}>
      <div className="hall-view" data-photo={hall.photo ? "" : undefined}>
        {hall.photo && <Image src={hall.photo.src} alt={hall.photo.alt} fill sizes="(max-width: 900px) 95vw, 32rem" style={{ objectPosition: hall.photo.focus }} />}
        <p className="hall-sign" aria-hidden="true" data-long={hall.plate.length > 2 || undefined}><span>{hall.over}</span><b>{hall.plate}</b></p>
      </div>
      <div className="hall-info">
        <h3>{hall.name}</h3>
        <dl className="hall-reach">
          {hall.office.length > 0 && <div><dt>Hall office</dt>{hall.office.map(phone => <dd key={phone}><a className="hall-phone" href={telHref(phone)}>{phone}</a></dd>)}</div>}
          <div><dt>Warden in charge</dt><dd>{hall.warden.name}<span>{hall.warden.department}</span>
            <a href={telHref(hall.warden.phone)}>{hall.warden.phone}</a><a href={`mailto:${hall.warden.email}`}>{hall.warden.email}</a></dd></div>
        </dl>
        <h4>Hall Executive Committee</h4>
        {hall.members > 0
          ? <><dl className="hall-hec">
              <People label="President" people={hall.people.president} />
              <People label="Mess" people={hall.people.mess} />
              <People label="Maintenance" people={hall.people.maintenance} />
            </dl>
            <Link className="campus-button" href={`/cosha/halls/${hall.id}`}>See all {hall.members} members</Link></>
          : <><p>The names for {hall.name} have not been added yet. {hall.office.length > 0 ? "The hall office can tell you who is on the committee." : "The warden in charge can tell you who to speak to."}</p>
            <Link className="campus-button" href={`/cosha/halls/${hall.id}`}>Open the {hall.name} page</Link></>}
      </div>
    </div>
  </>;
}

/** Who handles what, with the names from the visitor's own hall once they have picked it. */
export function HallMatters({ halls, matters }: { halls: readonly HallPlate[]; matters: readonly { matter: string; role: string; who: string; text: string }[] }) {
  const mine = usePicked(halls);
  return <>
    <ul className="matter-list">
      {matters.map(item => {
        const people = mine?.people[item.role as HallRole] ?? [];
        return <li key={item.role}>
          <h4>{item.matter}</h4>
          <p className="matter-who"><b>{item.who}</b>{people.map(person => <span key={person.name}>{person.name}</span>)}</p>
          <p className="matter-text">{item.text}</p>
        </li>;
      })}
    </ul>
    <p className="matter-hint">{!mine ? <><a href="#halls">Pick your hall</a> to see their names here.</>
      : mine.members > 0 ? <>Names are for {mine.name}. <a href="#halls">Change hall</a></>
      : <>The names for {mine.name} have not been added yet. <a href="#halls">Change hall</a></>}</p>
  </>;
}

export function HallPresidents({ halls }: { halls: readonly HallPlate[] }) {
  const mine = usePicked(halls);
  return <ul className="president-roll">
    {halls.map((hall, index) => <li key={hall.id} data-mine={hall === mine || undefined} {...seatAt(index, halls.length)}>
      <Link href={`/cosha/halls/${hall.id}`}>
        <span aria-hidden="true">{hall.plate}</span>
        <b><span className="sr-only">{hall.name}: </span>{hall.people.president[0]?.name ?? <em>To be updated</em>}</b>
        {hall === mine && <small>Your hall</small>}
      </Link>
    </li>)}
  </ul>;
}
