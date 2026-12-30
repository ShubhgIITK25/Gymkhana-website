"use client";

import Image from "next/image";
import { useRef, useSyncExternalStore, type CSSProperties, type MouseEvent, type PointerEvent, type RefObject } from "react";
import { MailIcon, PhoneLineIcon } from "@/components/icons";
import { telHref } from "@/components/rich-text";
import type { HallPlate } from "@/lib/cosha";

/** The visitor's hall is kept in this browser only. */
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

/** The halls as a round of cards: the picked one in front, its neighbours smaller at the sides. */
export function HallCarousel({ halls }: { halls: readonly HallPlate[] }) {
  const id = useSyncExternalStore(subscribe, read, () => "");
  const mine = halls.findIndex(hall => hall.id === id);
  const at = Math.max(mine, 0);
  const start = useRef<number | null>(null);
  const popup = useRef<HTMLDialogElement>(null);
  const move = (step: number) => pick(halls[(at + step + halls.length) % halls.length].id);
  /** How far a card is from the front, the short way round. */
  const placeOf = (index: number) => {
    const ahead = (index - at + halls.length) % halls.length;
    return ahead > halls.length / 2 ? ahead - halls.length : ahead;
  };
  /** A click beside the front card. In the middle, it was meant for the front card while this one was still sliding away. */
  const comeForward = (event: MouseEvent<HTMLLIElement>, hall: string) => {
    const round = event.currentTarget.parentElement!.getBoundingClientRect();
    if (Math.abs(event.clientX - (round.left + round.width / 2)) > event.currentTarget.offsetWidth / 2) pick(hall);
  };
  const swiped = (event: PointerEvent) => {
    if (start.current === null) return;
    const distance = event.clientX - start.current;
    start.current = null;
    if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1);
  };

  return <>
    <p className="sr-only" role="status">{mine >= 0 ? `Showing ${halls[at].name}` : ""}</p>
    <div className="hall-round" role="group" aria-roledescription="carousel" aria-label="Hall details"
      onPointerDown={event => { start.current = event.pointerType === "mouse" ? null : event.clientX; }} onPointerUp={swiped} onPointerCancel={() => { start.current = null; }}>
      <ul>
        {halls.map((hall, index) => {
          const place = placeOf(index);
          const near = Math.abs(place) <= 1;
          return <li key={hall.id} data-place={near ? place : "away"} style={{ "--place": Math.max(-2, Math.min(2, place)) } as CSSProperties} aria-hidden={place !== 0 || undefined}
            onClick={place !== 0 && near ? event => comeForward(event, hall.id) : undefined}>
            <HallCard hall={hall} front={place === 0} load={Math.abs(place) <= 2} open={() => { popup.current!.showModal(); popup.current!.lastElementChild!.scrollTop = 0; }} />
          </li>;
        })}
      </ul>
      <button type="button" className="hall-arrow" aria-label="Previous hall" onClick={() => move(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6" /></svg></button>
      <button type="button" className="hall-arrow" aria-label="Next hall" onClick={() => move(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6" /></svg></button>
    </div>
    <HallPopup hall={halls[at]} popup={popup} />
  </>;
}

/** Everything about the hall in front: its office, wardens and committee. */
function HallPopup({ hall, popup }: { hall: HallPlate; popup: RefObject<HTMLDialogElement | null> }) {
  const close = () => popup.current!.close();
  return <dialog ref={popup} className="agenda-popup hall-popup" aria-labelledby="hall-popup-title" onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <button type="button" className="agenda-close" aria-label="Close" onClick={close}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button>
    <header>
      <h3 id="hall-popup-title">{hall.name}</h3>
      {(hall.office.length > 0 || hall.officeEmail || hall.website) && <div className="hall-reach">
        {hall.office.map((phone, index) => <a key={phone} href={telHref(phone)} aria-label={`Call the hall office, ${phone}`}><PhoneLineIcon />{index === 0 && "Hall office "}{phone}</a>)}
        {hall.officeEmail && <a href={`mailto:${hall.officeEmail}`} aria-label={`Email the hall office, ${hall.officeEmail}`}><MailIcon />{hall.office.length === 0 && "Hall office "}{hall.officeEmail}</a>}
        {hall.website && <a href={hall.website} target="_blank" rel="noopener">Hall website<svg viewBox="0 0 16 16" aria-hidden="true"><use href="#gymkhana-footer-external-arrow" /></svg></a>}
      </div>}
    </header>
    <div>
      <h4>Wardens</h4>
      <ul className="hall-people">{hall.wardens.map(warden => <HallPerson key={hall.id + warden.email} {...warden} role={warden.post} />)}</ul>
      <h4>Hall Executive Committee <span>{hall.term}</span></h4>
      {hall.committee.length > 0
        ? <ul className="hall-people">{hall.committee.map(person => <HallPerson key={hall.id + person.role + person.name} {...person} />)}</ul>
        : <p className="hall-none">This hall’s committee has not been listed yet.</p>}
    </div>
  </dialog>;
}

/** One line of the list. The number and address are behind the icons. */
function HallPerson({ name, role, phone, email }: { name: string; role: string; phone?: string; email?: string }) {
  return <li>
    <p><small>{role}</small><b>{name}</b></p>
    <div className="hall-contact">
      {phone ? <a href={telHref(phone)} aria-label={`Call ${name}`} title={phone}><PhoneLineIcon /></a> : <span role="img" aria-label="Phone number unavailable" title="Phone number unavailable"><PhoneLineIcon /></span>}
      {email ? <a href={`mailto:${email}`} aria-label={`Email ${name}`} title={email}><MailIcon /></a> : <span role="img" aria-label="Email unavailable" title="Email unavailable"><MailIcon /></span>}
    </div>
  </li>;
}

/** Only the front card can be used. The photographs load as their card comes near. */
function HallCard({ hall, front, load, open }: { hall: HallPlate; front: boolean; load: boolean; open: () => void }) {
  const { photo } = hall;
  const president = hall.committee.find(person => person.role === "President");
  const [warden] = hall.wardens;
  return <article className="hall-card" inert={!front}>
    <div className="hall-view">
      {photo
        ? load && <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 480px) 90vw, 30rem" style={{ objectPosition: photo.focus }} draggable={false} />
        : <p className="hall-sign" aria-hidden="true">{hall.plate}</p>}
    </div>
    <div className="hall-info">
      <h3>{hall.name}</h3>
      <dl>
        <div><dt>{warden.post}</dt><dd>{warden.name}</dd></div>
        {president && <div><dt>President</dt><dd>{president.name}</dd></div>}
      </dl>
    </div>
    <button type="button" className="hall-open" aria-haspopup="dialog" aria-label={`View details of ${hall.name}`} onClick={open}><svg viewBox="0 0 16 16" aria-hidden="true"><use href="#gymkhana-footer-external-arrow" /></svg></button>
  </article>;
}
