"use client";

import { useEffect, useRef } from "react";
import { animate, bayer, CELL, hash, noise, ramp, type RGB } from "./engine";

const NIGHT = ramp("08161c 0a1d25 0d2831 11343f 153f4b");
const SPARKS = ramp("3fd0bd ff7355 ffc04a f7a1b5 f3e3b8");

export function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!;
    const pack = (c: RGB) => (255 << 24) | (c[2] << 16) | (c[1] << 8) | c[0];
    const night = NIGHT.map(pack);
    let W = 0, H = 0, cell = CELL, img: ImageData, px: Uint32Array;
    const mouse = { x: -99, y: -99, gx: -99, gy: -99 };
    const size = () => {
      cell = innerWidth * innerHeight > 2.6e6 ? 8 : 4;
      W = Math.max(1, Math.ceil(innerWidth / cell)); H = Math.max(1, Math.ceil(innerHeight / cell));
      cv.width = W; cv.height = H;
      cv.style.width = `${W * cell}px`; cv.style.height = `${H * cell}px`;
      img = ctx.createImageData(W, H);
      px = new Uint32Array(img.data.buffer);
    };
    size();
    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    addEventListener("resize", size);
    addEventListener("pointermove", move, { passive: true });
    const stop = animate(cv, 12, (t) => {
      const block = 32 / cell, bw = Math.ceil(W / block), row = new Float32Array(bw);
      mouse.gx += (mouse.x - mouse.gx) * 0.25; mouse.gy += (mouse.y - mouse.gy) * 0.25;
      for (let y = 0; y < H; y++) {
        if (y % block === 0) {
          const by = y / block;
          for (let b = 0; b < bw; b++) {
            const w = noise(b * 0.09, by * 0.12 + t * 0.05, 31) * 3;
            const near = Math.hypot(b * 32 + 16 - mouse.gx, by * 32 + 16 - mouse.gy) / 260;
            row[b] = noise(b * 0.12 + w + t * 0.04, by * 0.16 - t * 0.06, 17) * 5.4 - 1.3 + Math.max(0, 1 - near) * 1.7;
          }
        }
        for (let x = 0; x < W; x++) px[y * W + x] = night[Math.max(0, Math.min(4, Math.floor(row[(x / block) | 0] + bayer(x, y))))];
      }
      // Embers that climb slowly
      const n = Math.round((W * H) / 1500);
      for (let i = 0; i < n; i++) {
        const life = (t * (0.05 + hash(i, 1, 2) * 0.08) + hash(i, 2, 2)) % 1, lap = Math.floor(t * (0.05 + hash(i, 1, 2) * 0.08) + hash(i, 2, 2));
        const x = Math.floor(hash(i, lap, 3) * W), y = Math.floor((hash(i, lap, 4) * 1.1 - life * 0.12) * H);
        if (y < 0 || y >= H || Math.sin(life * 3.14) < bayer(x, y)) continue;
        const c = SPARKS[i % 5];
        px[y * W + x] = pack([c[0] * 0.55 + 6, c[1] * 0.55 + 12, c[2] * 0.55 + 14].map(Math.round) as RGB);
      }
      ctx.putImageData(img, 0, 0);
    });
    return () => { stop(); removeEventListener("resize", size); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} className="px backdrop" aria-hidden="true" />;
}
