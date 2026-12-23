"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ClubCard, twoDigits } from "@/components/club-card";
import { ArrowIcon } from "@/components/icons";
import type { DeckItem } from "@/lib/bodies";
import type { GroupIdentity } from "@/lib/identity";

/** Cards this far from the front are hidden. One more than is visible, so a drag never uncovers a gap. */
const REACH = 3;

/** A press that wanders less than this many pixels is still a click: hands and trackpads are not perfectly still. */
const SLOP = 24;

type Drag = { id: number; x: number; y: number; time: number; step: number; moving: boolean; travel: number; target: Element };

/**
 * The 3D deck of club cards. Browse by dragging, swiping, sideways scrolling, the arrow keys,
 * the two buttons, or by picking a side card.
 * Clicking any card turns it over; a side card comes to the front as it turns. Enter and Space flip the front card.
 */
export function ClubDeck({ items, serials, label, identities }: { items: DeckItem[]; serials: Record<string, number>; label: string; identities: Record<string, GroupIdentity> }) {
  const count = items.length;
  const [active, setActive] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const region = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const drag = useRef<Drag | null>(null);
  const dragged = useRef(false);
  const refocus = useRef(false);

  const move = useCallback((steps: number) => {
    if (!steps) return;
    setFlipped(false);
    setActive(index => (((index + steps) % count) + count) % count);
  }, [count]);

  const flip = useCallback((next: boolean) => { refocus.current = true; setFlipped(next); }, []);

  // Every click in the deck ends up here. A card that is mid-turn cannot be hit itself (it is edge-on), so the
  // click lands on the stage and the front card is matched by position instead.
  function press(target: Element, x: number, y: number) {
    let card = target.closest<HTMLElement>(".deck-slot");
    if (!card) {
      const front = stage.current?.querySelector<HTMLElement>('.deck-slot[data-distance="0"]');
      const box = front?.getBoundingClientRect();
      if (front && box && x >= box.left && x <= box.right && y >= box.top && y <= box.bottom) card = front;
    }
    if (!card) { if (flipped) flip(false); return; } // empty space around the cards
    const position = Number(card.dataset.position);
    move(position);
    flip(position !== 0 || !flipped);
  }

  // After a flip or a key press, focus follows to the side of the card now facing the reader.
  useEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    (flipped ? back : front).current?.focus({ preventScroll: true });
  }, [active, flipped]);

  // Arrow keys work as soon as the deck is on screen, without having to click it first.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const area = region.current;
      if (!area || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const target = event.target as Element;
      const inside = area.contains(target);
      if (!inside && target !== document.body) return;
      if (event.key === "Escape" && inside) return flip(false);
      if (count < 2 || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return;
      if (!inside) {
        const { top, bottom } = area.getBoundingClientRect();
        const middle = (top + bottom) / 2;
        if (middle < 0 || middle > window.innerHeight) return;
      }
      event.preventDefault();
      refocus.current = true;
      move(event.key === "ArrowRight" ? 1 : -1);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [count, flip, move]);

  // Sideways scrolling (trackpad, tilt wheel or Shift + wheel) browses. Vertical scrolling is left to the page.
  useEffect(() => {
    const element = stage.current;
    if (!element || count < 2) return;
    let total = 0, lastEvent = 0, lastMove = 0;
    function onWheel(event: WheelEvent) {
      if (event.ctrlKey) return;
      const sideways = event.shiftKey ? event.deltaX || event.deltaY : event.deltaX;
      if (!sideways || (!event.shiftKey && Math.abs(event.deltaX) <= Math.abs(event.deltaY))) return;
      event.preventDefault(); // also stops the browser's swipe-to-go-back
      const now = performance.now();
      if (now - lastEvent > 160 || total * sideways < 0) total = 0;
      lastEvent = now;
      if (now - lastMove < 220) return;
      total += sideways * (event.deltaMode ? 40 : 1);
      if (Math.abs(total) < 50) return;
      move(Math.sign(total));
      lastMove = now;
      total = 0;
    }
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [count, move]);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    dragged.current = false;
    if (event.button !== 0 || count < 2) return;
    const card = event.currentTarget.querySelector<HTMLElement>(".deck-slot");
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, step: (card?.offsetWidth ?? 320) * 0.85, moving: false, travel: 0, target: event.target as Element };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const element = event.currentTarget;
    const start = drag.current;
    if (start && start.id === event.pointerId) {
      const dx = event.clientX - start.x;
      start.travel = Math.max(start.travel, Math.abs(dx));
      if (!start.moving) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(event.clientY - start.y)) return;
        start.moving = dragged.current = true;
        element.setPointerCapture(event.pointerId);
        element.dataset.dragging = "";
      }
      element.style.setProperty("--drag", String(Math.max(-REACH + 1, Math.min(REACH - 1, dx / start.step))));
      return;
    }
    // Hover: lean the front card towards the pointer and move the sheen with it.
    if (event.pointerType !== "mouse") return;
    const card = element.querySelector<HTMLElement>('.deck-slot[data-distance="0"]');
    if (!card) return;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
    const over = x >= 0 && x <= 1 && y >= 0 && y <= 1;
    card.toggleAttribute("data-tilting", over);
    card.style.setProperty("--tilt-x", over ? String(x - 0.5) : "0");
    card.style.setProperty("--tilt-y", over ? String(y - 0.5) : "0");
  }

  function release(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const start = drag.current;
    drag.current = null;
    if (!start?.moving) return;
    const dx = event.clientX - start.x;
    const flick = Math.abs(dx) > SLOP && Math.abs(dx) / Math.max(1, event.timeStamp - start.time) > 0.45;
    const steps = Math.round(-dx / start.step) || (flick ? -Math.sign(dx) : 0);
    delete event.currentTarget.dataset.dragging;
    event.currentTarget.style.removeProperty("--drag");
    if (cancelled) return;
    if (steps) return move(Math.max(-REACH + 1, Math.min(REACH - 1, steps)));
    // Barely moved: it was a click after all. The browser now aims that click at the stage, so pass it to what was pressed.
    if (start.travel <= SLOP) {
      dragged.current = false;
      const link = start.target.closest<HTMLElement>("a");
      if (link) link.click(); else press(start.target, start.x, start.y);
      dragged.current = true; // the browser's own click still follows; skip it
    }
  }

  function clearTilt() {
    const card = stage.current?.querySelector<HTMLElement>("[data-tilting]");
    card?.removeAttribute("data-tilting");
    card?.style.setProperty("--tilt-x", "0");
    card?.style.setProperty("--tilt-y", "0");
  }

  return <div ref={region} className="deck" role="region" aria-roledescription="carousel" aria-label={label}>
    {count > 1 && <p className="deck-tip">Drag, swipe or use the arrow keys to browse. Click a card to flip it.</p>}
    <div ref={stage} className="deck-stage"
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={release} onPointerCancel={event => release(event, true)} onPointerLeave={clearTilt}
      onDragStart={event => event.preventDefault()}
      // The click that ends a drag must not flip a card or follow a link.
      onClickCapture={event => { if (dragged.current) { dragged.current = false; event.preventDefault(); event.stopPropagation(); } }}
      onClick={event => { const target = event.target as Element; if (!target.closest("a")) press(target, event.clientX, event.clientY); }}>
      {items.map((club, i) => {
        const offset = (i - active + count) % count;
        const position = offset > count / 2 ? offset - count : offset;
        const distance = Math.abs(position);
        return <div key={club.id} className="deck-slot" data-position={position} data-distance={distance} data-far={distance > REACH || undefined}
          aria-hidden={distance !== 0} style={{ "--position": position, zIndex: count - distance } as CSSProperties}>
          <div className="deck-tilt">
            <ClubCard club={club} serial={serials[club.id]} identity={identities[club.slug]} active={!distance} flipped={!distance && flipped}
              frontRef={distance ? undefined : front} backRef={distance ? undefined : back} />
          </div>
        </div>;
      })}
    </div>
    {count > 1 && <div className="deck-controls">
      <button type="button" aria-label="Previous card" onClick={() => move(-1)}><ArrowIcon style={{ transform: "scaleX(-1)" }} /></button>
      <p role="status" aria-atomic="true"><span className="sr-only">{items[active].name}, </span><b>{twoDigits(active + 1)}</b> / {twoDigits(count)}</p>
      <button type="button" aria-label="Next card" onClick={() => move(1)}><ArrowIcon /></button>
    </div>}
  </div>;
}
