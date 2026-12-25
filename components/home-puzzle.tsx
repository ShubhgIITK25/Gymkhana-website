"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { socials } from "@/lib/navigation";

const SIZE = 3;
const BLANK = SIZE * SIZE - 1;
const solvedLayout = Array.from({ length: SIZE * SIZE }, (_, index) => index);
// A CSS background does not get the GitHub Pages folder added by Next, so it is added here.
const folder = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/content/images/home/puzzle`;

const adjacent = (a: number, b: number) => a >= 0 && a <= BLANK && b >= 0 && b <= BLANK
  && Math.abs(a % SIZE - b % SIZE) + Math.abs(Math.floor(a / SIZE) - Math.floor(b / SIZE)) === 1;
const isSolved = (layout: readonly number[]) => layout.every((tile, index) => tile === index);
const place = (position: number) => `translate(${position % SIZE * 100}%, ${Math.floor(position / SIZE) * 100}%)`;

/** Slides the gap around at random from the solved picture, so every shuffle can be solved. */
function shuffled(seed: number): number[] {
  const layout = [...solvedLayout];
  let gap = BLANK, previous = -1;
  for (let i = 0; i < SIZE * SIZE * 3; i++) {
    const choices = [gap - 1, gap + 1, gap - SIZE, gap + SIZE].filter(position => adjacent(position, gap) && position !== previous);
    seed = seed * 16807 % 2147483647;
    const position = choices[seed % choices.length];
    [layout[position], layout[gap]] = [layout[gap], layout[position]];
    previous = gap;
    gap = position;
  }
  return isSolved(layout) ? shuffled(seed) : layout;
}

export function HomePuzzle({ photos }: { photos: readonly (readonly string[])[] }) {
  const [photo, setPhoto] = useState(0);
  const [layout, setLayout] = useState(() => shuffled(3423));
  const [moves, setMoves] = useState(0);
  const [peeking, setPeeking] = useState(false);
  const [mixing, setMixing] = useState(false);
  const board = useRef<HTMLDivElement>(null);
  const before = useRef<string[] | null>(null);
  const drag = useRef<{ x: number; y: number; tile: number } | null>(null);
  const swiped = useRef(false);
  const solved = isSolved(layout);
  const gap = layout.indexOf(BLANK);

  // After a shuffle, each tile lifts, crosses to its new place and settles.
  useLayoutEffect(() => {
    const from = before.current;
    before.current = null;
    if (!from || !board.current) return;
    const tiles = [...board.current.querySelectorAll<HTMLElement>("[data-tile]")];
    const running = tiles.map((tile, index) => {
      const start = from[Number(tile.dataset.tile)], end = tile.style.transform, tilt = index % 2 ? 2 : -2;
      return tile.animate([
        { transform: `${start} scale(1) rotate(0deg)`, easing: "ease-out" },
        { transform: `${start} scale(.89) rotate(${tilt}deg)`, offset: .2, easing: "cubic-bezier(.45, 0, .23, 1)" },
        { transform: `${end} scale(.89) rotate(${-tilt}deg)`, offset: .8, easing: "ease-out" },
        { transform: `${end} scale(1) rotate(0deg)` },
      ], { duration: 690, delay: index % 5 * 32, fill: "backwards" });
    });
    Promise.allSettled(running.map(animation => animation.finished)).then(() => setMixing(false));
  }, [layout]);

  const move = (position: number) => {
    if (mixing || peeking || solved || !adjacent(position, gap)) return;
    const next = [...layout];
    [next[position], next[gap]] = [next[gap], next[position]];
    setLayout(next);
    setMoves(moves + 1);
  };
  const shuffle = () => {
    if (mixing) return;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const positions: string[] = [];
      layout.forEach((tile, position) => { positions[tile] = place(position); });
      before.current = positions;
      setMixing(true);
    }
    setLayout(shuffled(Math.floor(Math.random() * 2147483646) + 1));
    setMoves(0);
  };
  const next = () => {
    if (mixing) return;
    setPhoto((photo + 1) % photos.length);
    shuffle();
  };

  return <section className="section section--evergreen section--dark section--top-desc-tint campus-puzzle" aria-labelledby="puzzle-title">
    <div className="campus-puzzle__inner">
      <div className="campus-puzzle__shell">
        <div ref={board} className="campus-puzzle__board" id="campus-puzzle-board" role="group" tabIndex={0}
          aria-label={`Sliding photo puzzle: ${photos[photo][0]}. Use the arrow keys to slide a tile into the gap.`}
          style={{ "--puzzle-size": SIZE, "--puzzle-photo": `url("${folder}/${photos[photo][1]}.webp")` } as React.CSSProperties}
          data-solved={solved || undefined} data-peeking={peeking || undefined}
          onKeyDown={event => {
            const offset = { ArrowLeft: 1, ArrowRight: -1, ArrowUp: SIZE, ArrowDown: -SIZE }[event.key];
            if (!offset) return;
            event.preventDefault();
            move(gap + offset);
          }}
          onPointerDown={event => {
            const tile = (event.target as Element).closest<HTMLElement>("[data-tile]");
            swiped.current = false;
            drag.current = tile && event.isPrimary && event.button === 0 ? { x: event.clientX, y: event.clientY, tile: Number(tile.dataset.tile) } : null;
          }}
          onPointerUp={event => {
            const start = drag.current;
            drag.current = null;
            if (!start) return;
            const x = event.clientX - start.x, y = event.clientY - start.y;
            if (Math.max(Math.abs(x), Math.abs(y)) < 12) return;
            swiped.current = true;
            const position = layout.indexOf(start.tile);
            if (position + (Math.abs(x) > Math.abs(y) ? Math.sign(x) : SIZE * Math.sign(y)) === gap) move(position);
          }}
          onPointerCancel={() => { drag.current = null; }} onPointerLeave={() => { drag.current = null; }}>
          {solvedLayout.filter(tile => tile !== BLANK || solved).map(tile => {
            const position = layout.indexOf(tile);
            return <button key={tile} type="button" className="campus-puzzle__tile" tabIndex={-1} data-tile={tile} aria-label={`Tile ${tile + 1}`} data-movable={(!solved && adjacent(position, gap)) || undefined}
              style={{ transform: place(position), backgroundPosition: `${tile % SIZE * 100 / (SIZE - 1)}% ${Math.floor(tile / SIZE) * 100 / (SIZE - 1)}%` }}
              onClick={() => { if (!swiped.current) move(position); }} />;
          })}
        </div>
      </div>
      <div className="campus-puzzle__text">
        <h2 className="section__heading section__heading--puzzle" id="puzzle-title">Piece together IITK</h2>
        <p className="campus-puzzle__intro">Think you know the campus? Put the pieces together to rediscover familiar sights of IIT Kanpur, and stay connected with everything happening here.</p>
        <div className="campus-puzzle__controls" role="group" aria-label="Puzzle controls">
          <div className="campus-puzzle__moves">Moves: <output aria-label="Moves">{moves}</output></div>
          <button type="button" data-puzzle-peek aria-pressed={peeking} onContextMenu={event => event.preventDefault()}
            onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); setPeeking(true); }}
            onPointerUp={() => setPeeking(false)} onPointerCancel={() => setPeeking(false)} onBlur={() => setPeeking(false)}
            onKeyDown={event => { if (event.key === " " || event.key === "Enter") { event.preventDefault(); setPeeking(true); } }}
            onKeyUp={event => { if (event.key === " " || event.key === "Enter") { event.preventDefault(); setPeeking(false); } }}>Hold to Peek</button>
          <button type="button" aria-disabled={mixing} onClick={shuffle}>Shuffle</button>
          <button type="button" aria-disabled={mixing} onClick={next}>Next Photo</button>
        </div>
        <p className="campus-puzzle__status" role="status">{solved ? "Puzzle solved!" : ""}</p>
        <h3 className="campus-puzzle__social-heading">Connect with us</h3>
        <ul className="campus-puzzle__links">
          <li><a href={socials.instagram} rel="noopener noreferrer">Instagram<span className="sr-only"> (opens another site)</span></a></li>
          <li><a href={socials.linkedin} rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens another site)</span></a></li>
        </ul>
      </div>
    </div>
  </section>;
}
