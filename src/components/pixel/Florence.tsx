"use client";

import { useEffect, useRef } from "react";
import { animate } from "./engine";
import { build, frame, type Scene } from "./florence-scene";

/** One drawn pixel is two screen pixels: fine enough for windows and roof tiles. */
const CELL = 2;

/** Florence at dusk behind the headline. The drawing lives in florence-scene.ts. */
export function Florence() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!, box = cv.parentElement!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene: Scene | undefined, img: ImageData, px: Uint32Array;

    const draw = (t: number) => {
      if (!scene) return;
      frame(scene, px, t);
      ctx.putImageData(img, 0, 0);
    };
    const size = () => {
      const r = box.getBoundingClientRect();
      const W = Math.max(1, Math.ceil(r.width / CELL)), H = Math.max(1, Math.ceil(r.height / CELL));
      if (scene?.W === W && scene.H === H) return;
      cv.width = W;
      cv.height = H;
      img = ctx.createImageData(W, H);
      px = new Uint32Array(img.data.buffer);
      scene = build(W, H);
      draw(3);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(box);
    const stop = calm ? undefined : animate(cv, 12, draw);
    return () => {
      stop?.();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="px absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />;
}
