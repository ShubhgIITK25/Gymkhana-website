"use client";

import { useEffect, useRef } from "react";

/** One light, drawn once: a white-hot centre, a warm bloom close to it and a wide faint halo. */
function drawLight() {
  const picture = document.createElement("canvas");
  picture.width = picture.height = 128;
  const context = picture.getContext("2d")!;
  const glow = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [at, colour] of [[0, "255 253 244 / 1"], [0.055, "255 246 220 / 1"], [0.1, "255 220 145 / .8"], [0.19, "255 196 98 / .42"], [0.38, "255 178 74 / .17"], [0.68, "255 168 62 / .05"], [1, "255 160 55 / 0"]] as const) glow.addColorStop(at, `rgb(${colour})`);
  context.fillStyle = glow;
  context.fillRect(0, 0, 128, 128);
  return picture;
}

/** Fairy lights that drift and fade behind whatever they are placed in. On wide screens a quarter of them keep to the left half, behind the words, and the rest to the right. They stand still off screen, and are hidden for people who ask for less motion. */
export function FairyLights({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0, height = 0, frame = 0, last = 0;
    const between = (from: number, to: number) => from + Math.random() * (to - from);
    const picture = drawLight();
    const startX = Math.random(), startY = Math.random();
    // A place is a share of the light's own part of the picture. These two steps fill any shape evenly, without rows or clumps.
    const lights = Array.from({ length: 36 }, (_, index) => {
      const left = index % 4 === 0, turn = left ? 40 + index / 4 : index - Math.ceil(index / 4);
      return {
        left, x: (startX + turn * 0.7548777) % 1, y: (startY + turn * 0.5698403) % 1,
        // Few large and many small, as if some hang nearer than others.
        size: 34 + 62 * Math.random() ** 1.7, strength: between(0.85, 1),
        phase: between(0, Math.PI * 2), speed: between(0.9, 2.4), driftX: between(-7.5, 7.5), driftY: between(-7.5, 7.5),
      };
    });

    const draw = (time: number) => {
      const step = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      if (!width || !height) { frame = requestAnimationFrame(draw); return; }
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";
      const stacked = width < 900;
      for (const light of width < 600 ? lights.slice(0, 24) : lights) {
        const from = stacked || light.left ? 0 : width * 0.48, across = stacked ? width : light.left ? width * 0.48 : width * 0.52;
        light.phase += light.speed * step;
        light.x += light.driftX * step / across;
        light.y += light.driftY * step / height;
        // At an edge of its part a light turns back.
        if (light.x < 0 || light.x > 1) { light.driftX *= -1; light.x = Math.min(1, Math.max(0, light.x)); }
        if (light.y < 0 || light.y > 1) { light.driftY *= -1; light.y = Math.min(1, Math.max(0, light.y)); }
        context.globalAlpha = light.strength * (0.25 + 0.75 * (0.5 + 0.5 * Math.sin(light.phase)));
        context.drawImage(picture, from + light.x * across - light.size / 2, light.y * height - light.size / 2, light.size, light.size);
      }
      frame = requestAnimationFrame(draw);
    };

    const size = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    });
    const seen = new IntersectionObserver(entries => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entries[entries.length - 1].isIntersecting) frame = requestAnimationFrame(draw);
    });
    size.observe(canvas);
    seen.observe(canvas);
    return () => { size.disconnect(); seen.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
