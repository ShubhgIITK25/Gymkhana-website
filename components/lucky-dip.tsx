"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Tiger } from "@/components/cosha-tiger";
import { Elephant } from "@/components/fest-elephant";
import { useDaysToGo } from "@/components/fest-countdown";
import type { FestDraw } from "@/lib/fests";

const moods = [["", "Anything"], ["techkriti", "Build something"], ["udghosh", "Play something"], ["antaragni", "Perform something"]] as const;
const colours = ["#fcac12", "#fc5412", "#d51252", "#811c71", "#45b635", "#aece2d", "#068593", "#fdcf71"];
const spinFor = 1700;
type Scrap = { x: number; y: number; turn: number; size: number; colour: string };

const any = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];
const scraps = (): Scrap[] => Array.from({ length: 34 }, (_, index) => ({
  x: (index % 2 ? 1 : -1) * (60 + Math.random() * 420), y: -(40 + Math.random() * 220), turn: Math.random() * 900 - 450, size: 10 + Math.random() * 14, colour: any(colours),
}));

function Result({ draw }: { draw: FestDraw }) {
  const over = useDaysToGo(draw.end, draw.end) === -1;
  return <><b>{draw.name}</b><span>{draw.text}</span><a href={`#${draw.fest}`}>{over ? `It was at ${draw.title} ${draw.edition}` : `It’s at ${draw.title} ${draw.edition}, ${draw.when}`}</a></>;
}

/** Draws a real competition from one of the festivals. */
export function LuckyDip({ draws }: { draws: FestDraw[] }) {
  const [mood, setMood] = useState("");
  const [result, setResult] = useState(draws[0]);
  const [reel, setReel] = useState([draws.at(-1)!, draws[0], draws[1]]);
  const [spinning, setSpinning] = useState(false);
  const [party, setParty] = useState<{ id: number; scraps: Scrap[] }>({ id: 0, scraps: [] });
  const strip = useRef<HTMLUListElement>(null);

  function spin() {
    if (spinning) return;
    const pool = draws.filter(draw => (!mood || draw.fest === mood) && draw.name !== result.name);
    const chosen = any(pool);
    const finish = () => { setResult(chosen); setReel([any(pool), chosen, any(pool)]); setSpinning(false); };
    if (!strip.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    const names = [...reel, ...Array.from({ length: 17 }, () => any(pool)), chosen, any(pool)];
    setReel(names);
    setSpinning(true);
    requestAnimationFrame(() => {
      const row = strip.current!.firstElementChild!.getBoundingClientRect().height;
      strip.current!.animate([{ transform: "none" }, { transform: `translateY(${-row * (names.length - 3)}px)` }], { duration: spinFor, easing: "cubic-bezier(.16, .84, .24, 1)", fill: "forwards" })
        .finished.then(animation => { finish(); animation.cancel(); setParty(({ id }) => ({ id: id + 1, scraps: scraps() })); }).catch(() => {});
    });
  }

  return <div className="dip" data-spinning={spinning || undefined}>
    <div className="dip-parade" data-cheer={spinning ? undefined : party.id ? result.fest : undefined} aria-hidden="true">
      <span data-fest="techkriti"><Elephant /></span>
      <span data-fest="antaragni"><Image src="/content/images/about/peacock.png" alt="" width={1563} height={1006} sizes="18rem" /></span>
      <span data-fest="udghosh"><Tiger /></span>
    </div>
    <div className="dip-machine">
      <fieldset className="dip-moods"><legend>I want to</legend>
        {moods.map(([value, label]) => <label key={label}><input type="radio" name="mood" value={value} checked={mood === value} onChange={() => setMood(value)} disabled={spinning} /><span>{label.toLowerCase().replace("anything", "do anything")}</span></label>)}
      </fieldset>
      <div className="dip-window" aria-hidden="true"><ul ref={strip}>{reel.map((draw, index) => <li key={index}>{draw.name}</li>)}</ul></div>
      <button type="button" className="dip-button" onClick={spin} aria-disabled={spinning}>{spinning ? "Picking…" : party.id ? "Pick again" : "Pick for me"}</button>
      <p className="dip-result" aria-live="polite">{!spinning && <Result draw={result} />}</p>
      <span className="dip-scraps" key={party.id} aria-hidden="true">{party.scraps.map((scrap, index) => <i key={index} style={{ "--x": `${scrap.x}px`, "--y": `${scrap.y}px`, "--turn": `${scrap.turn}deg`, width: scrap.size, height: scrap.size, background: scrap.colour } as React.CSSProperties} />)}</span>
    </div>
  </div>;
}
