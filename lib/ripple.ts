import type { PointerEvent } from "react";

/** Buttons that show a round number: the ripple stays inside the circle. */
const circles = ".cal-day, .cal-names, .cal-agenda, .cal-popup-day";

/**
 * Google's press effect: a soft circle that grows from the pointer over the pressed button, and fades once it is let go.
 * For `onPointerDown` of an element that holds the buttons. Its looks are under "Ripple" in app/calendar.css.
 */
export function ripple(event: PointerEvent<HTMLElement>) {
  const button = (event.target as Element).closest("button");
  if (!button || event.button !== 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const host = button.closest(circles) ? button.querySelector("span, b") ?? button : button;
  const { left, top, width, height } = host.getBoundingClientRect();
  const size = Math.max(width, height) * .2, reach = (Math.hypot(width, height) + 10) / size;
  const x = Math.max(0, Math.min(width, event.clientX - left)), y = Math.max(0, Math.min(height, event.clientY - top));

  const layer = document.createElement("i"), wave = document.createElement("i");
  layer.className = "cal-ripple";
  layer.ariaHidden = "true";
  wave.style.cssText = `width: ${size}px; height: ${size}px`;
  layer.append(wave);
  host.append(layer);

  wave.animate({ opacity: [0, .12] }, { duration: 105, fill: "forwards" });
  const grow = wave.animate({ transform: [`translate(${x - size / 2}px, ${y - size / 2}px) scale(1)`, `translate(${(width - size) / 2}px, ${(height - size) / 2}px) scale(${reach})`] },
    { duration: 450, easing: "cubic-bezier(.2, 0, 0, 1)", fill: "forwards" });

  // A quick tap still shows for a moment before it fades.
  const ends = new AbortController();
  const release = () => {
    ends.abort();
    const wait = Math.max(0, 225 - Number(grow.currentTime ?? 225));
    layer.animate({ opacity: [1, 0] }, { duration: 375, delay: wait, fill: "forwards" }).onfinish = () => layer.remove();
  };
  for (const name of ["pointerup", "pointercancel", "dragend"]) window.addEventListener(name, release, { signal: ends.signal });
}
