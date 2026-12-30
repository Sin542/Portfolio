"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "./theme";

// Each animal's drawn size (the viewBox of public/walkers/<theme>.svg), how tall it stands
// compared with the lion, and how far its planted feet slide back in one second. Moving it
// forward at that same speed keeps the feet from skating. The owl has no walk.
const WALKERS: Record<string, { width: number; height: number; size: number; speed: number }> = {
  bear: { width: 1557, height: 1199, size: 1.1, speed: 141 },
  cat: { width: 1435, height: 790, size: 0.7, speed: 270 },
  fox: { width: 1620, height: 1135, size: 0.85, speed: 155 },
  lion: { width: 1585, height: 968, size: 1, speed: 114 },
  penguin: { width: 154, height: 216, size: 0.9, speed: 53 },
  tortoise: { width: 403, height: 212, size: 0.55, speed: 26 },
};

// Every drawing is fetched once and kept, so that a new theme's animal appears at once.
const DRAWINGS = new Map<string, Promise<string>>();

function load(id: string) {
  let drawing = DRAWINGS.get(id);
  if (!drawing) {
    drawing = fetch(`/walkers/${id}.svg`)
      .then((response) => (response.ok ? response.text() : Promise.reject()))
      .catch(() => {
        DRAWINGS.delete(id);
        return "";
      });
    DRAWINGS.set(id, drawing);
  }
  return drawing;
}

/** The theme's animal, walking to and fro along the foot of the hero. */
export function Walker() {
  const id = useTheme()?.split("/")[0];
  const walker = id ? WALKERS[id] : undefined;
  const track = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [drawing, setDrawing] = useState<{ id: string; svg: string }>();

  // The drawing goes into the page itself, as in a plain HTML file, so the legs move smoothly.
  useEffect(() => {
    if (!id || !WALKERS[id]) return;
    let current = true;
    load(id).then((svg) => current && setDrawing({ id, svg }));
    for (const other of Object.keys(WALKERS)) load(other);
    return () => {
      current = false;
    };
  }, [id]);

  useEffect(() => {
    const lane = track.current;
    const animal = body.current;
    const facing = animal?.firstElementChild as HTMLElement | null;
    if (!walker || !lane || !animal || !facing || drawing?.id !== id) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let moves: Animation[] = [];
    const start = () => {
      for (const move of moves) move.cancel();
      const distance = Math.max(0, lane.clientWidth - animal.clientWidth);
      const speed = (walker.speed * animal.clientWidth) / walker.width;
      const timing = { duration: (2000 * distance) / speed || 1, iterations: Infinity };
      moves = [
        animal.animate(
          [0, distance, 0].map((back) => ({ transform: `translateX(${distance - back}px)` })),
          timing,
        ),
        // the drawings face left, so the way back is mirrored
        facing.animate(
          [
            { transform: "scaleX(1)", easing: "step-end" },
            { transform: "scaleX(-1)", offset: 0.5, easing: "step-end" },
            { transform: "scaleX(1)" },
          ],
          timing,
        ),
      ];
    };
    const resize = new ResizeObserver(start);
    resize.observe(lane);
    return () => {
      resize.disconnect();
      for (const move of moves) move.cancel();
    };
  }, [id, walker, drawing]);

  if (!id || !walker) return null;
  return (
    <div ref={track} className="walker-track" aria-hidden="true">
      <div
        ref={body}
        className="walker"
        style={{
          height: `calc(var(--walker-height) * ${walker.size})`,
          aspectRatio: `${walker.width} / ${walker.height}`,
        }}
      >
        <div
          // our own files from public/walkers
          // biome-ignore lint/security/noDangerouslySetInnerHtml: the site's own drawings
          dangerouslySetInnerHTML={{ __html: drawing?.id === id ? drawing.svg : "" }}
        />
      </div>
    </div>
  );
}
