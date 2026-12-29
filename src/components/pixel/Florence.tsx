"use client";

import { useEffect, useRef } from "react";
import { animate, bayer, CELL, hash, noise, ramp, ridge } from "./engine";

/* Night to sunset, one ramp for the whole picture. */
const SKY = ramp("08161c 0d2a33 164350 5a3d52 a8434f e85f48 ff9a48 ffd987");
const NONE = 255;
const WINDOW = 100;
const BOAT = ["....o......", "...oo..o...", "...oo.o....", "bbbbbbbbbbb", ".bbbbbbbbb."];

/**
 * Florence at dusk, drawn in code: the cathedral dome and its bell tower, the
 * tower of Palazzo Vecchio, the old bridge and a rower on the Arno. The city
 * is painted once per size; sky, water, windows and boat move.
 */
export function Florence() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!, box = cv.parentElement!;
    let W = 0, H = 0, bank = 0, wide = false, img: ImageData, city = new Uint8Array(0);

    const set = (x: number, y: number, k: number) => {
      x = Math.round(x);
      y = Math.round(y);
      if (x >= 0 && x < W && y >= 0 && y < H) city[y * W + x] = k;
    };
    const block = (x: number, y: number, w: number, h: number, k: number) => {
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(x + i, y - j, k);
    };
    /* A wall: dark body, a lit edge on the sun side. */
    const wall = (x: number, w: number, h: number, k = 1, base = bank) => {
      block(x, base, w, h, k);
      block(x + w - 1, base, 1, h, k + 2);
    };

    function houses(from: number, to: number, tall: number, seed: number) {
      for (let x = from; x < to; ) {
        const w = 5 + Math.floor(hash(x, 1, seed) * 7), h = 4 + Math.floor(hash(x, 2, seed) * tall);
        wall(x, w, h, hash(x, 3, seed) < 0.5 ? 0 : 1);
        /* tiled roof, one row wider than the wall */
        block(x - 1, bank - h, w + 2, 1, 3);
        if (hash(x, 4, seed) < 0.4) block(x + 1, bank - h - 1, w - 2, 1, 3);
        for (let j = 2; j < h - 1; j += 3)
          for (let i = 1; i < w - 1; i += 2)
            if (hash(x + i, j, seed) > 0.62) set(x + i, bank - j, WINDOW + Math.floor(hash(x + i, j, 9) * 90));
        x += w + (hash(x, 5, seed) < 0.15 ? 1 : 0);
      }
    }

    function cathedral(cx: number) {
      wall(cx - 38, 40, 17); // nave
      block(cx - 39, bank - 17, 42, 1, 3);
      for (let i = 0; i < 5; i++) block(cx - 34 + i * 7, bank - 9, 2, 4, 0);
      wall(cx - 19, 38, 14, 1); // tribunes
      for (const s of [-1, 1])
        for (let y = 0; y < 7; y++) {
          const r = Math.sqrt(1 - (y / 7) ** 2) * 9;
          for (let i = -r; i <= r; i++) set(cx + s * 14 + i, bank - 14 - y, i * s > r * 0.4 ? 4 : 3);
        }
      wall(cx - 15, 30, 25, 1); // drum with round windows
      for (const i of [-10, 0, 10]) block(cx + i - 1, bank - 19, 3, 3, 0);
      block(cx - 16, bank - 25, 32, 1, 2);
      const tall = 27; // the pointed dome, ribs in light stone
      for (let y = 0; y <= tall; y++) {
        const r = 15.5 * Math.sqrt(Math.max(0, 1 - (y / tall) ** 1.75));
        for (let i = -Math.round(r); i <= Math.round(r); i++) {
          const u = r ? i / r : 0;
          const rib = [-0.98, -0.62, -0.12, 0.42, 0.98].some((q) => Math.abs(i - q * r) < 0.6);
          const shade = 3.1 + u * 1.5 - (bayer(cx + i, y) - 0.5) * 0.9;
          set(cx + i, bank - 26 - y, rib ? (u > 0 ? 7 : 5) : Math.max(3, Math.min(5, Math.floor(shade))));
        }
      }
      const top = bank - 26 - tall; // lantern, ball, cross
      block(cx - 2, top, 5, 1, 6);
      block(cx - 1, top - 1, 3, 5, 5);
      block(cx, top - 2, 1, 2, 1);
      block(cx - 1, top - 6, 3, 1, 5);
      block(cx, top - 7, 1, 3, 7);
      const bx = cx - 50; // bell tower
      wall(bx, 9, 46, 1);
      block(bx - 1, bank - 46, 11, 2, 4);
      for (const y of [12, 22, 32]) {
        block(bx, bank - y, 9, 1, 3);
        block(bx + 2, bank - y - 3, 1, 5, 0);
        block(bx + 5, bank - y - 3, 1, 5, 0);
      }
      block(bx + 3, bank - 37, 3, 7, 0);
    }

    function palace(x: number) {
      wall(x, 28, 22, 0);
      block(x - 1, bank - 22, 30, 3, 1);
      for (let i = -1; i < 29; i += 3) block(x + i, bank - 25, 2, 2, 2);
      for (let j = 6; j < 20; j += 6) for (let i = 3; i < 26; i += 5) set(x + i, bank - j, WINDOW + ((i * 7 + j) % 90));
      wall(x + 9, 6, 45, 1);
      block(x + 7, bank - 45, 10, 4, 2);
      for (let i = 0; i < 10; i += 3) block(x + 7 + i, bank - 49, 2, 2, 3);
      wall(x + 10, 4, 6, 1, bank - 49);
      for (let y = 0; y < 4; y++) block(x + 10 + (y >> 1), bank - 55 - y, 4 - 2 * (y >> 1), 1, 4);
      block(x + 11, bank - 59, 1, 2, 6);
      block(x + 11, bank - 40, 2, 1, WINDOW + 20);
    }

    /* Three low arches with the jewellers' shops hanging over the water. */
    function bridge(x: number, w: number) {
      const deck = bank + 7;
      for (let i = 0; i < w; i++) {
        const u = ((i % (w / 3)) / (w / 3)) * 2 - 1;
        const lift = Math.sqrt(Math.max(0, 1 - (u * 1.12) ** 2)) * 9;
        for (let y = 0; y < 13; y++) if (Math.abs(u) > 0.89 || y < 12 - lift) set(x + i, deck + y, y === 0 ? 3 : 0);
      }
      for (let i = 0; i < w; ) {
        const n = Math.min(6 + Math.floor(hash(i, 1, 44) * 6), w - i), h = 6 + Math.floor(hash(i, 2, 44) * 5);
        if (i > w * 0.42 && i < w * 0.56) {
          for (let k = 0; k < n; k++) if ((i + k) % 5 === 0) block(x + i + k, deck - 1, 1, 10, 1);
        } else {
          block(x + i, deck - 1, n, h, hash(i, 3, 44) < 0.5 ? 1 : 2);
          block(x + i, deck - 1 - h, n, 1, 4);
          block(x + i + n - 1, deck - 1, 1, h, 3);
          for (let k = 1; k < n - 1; k += 2)
            if (hash(i + k, 5, 44) > 0.35) set(x + i + k, deck - 4, WINDOW + Math.floor(hash(i + k, 6, 44) * 90));
        }
        i += n;
      }
      /* the corridor that runs along the top */
      block(x, deck - 12, w, 3, 1);
      block(x, deck - 15, w, 1, 4);
      for (let i = 3; i < w; i += 5) set(x + i, deck - 13, WINDOW + ((i * 13) % 90));
    }

    const size = () => {
      const r = box.getBoundingClientRect();
      const w = Math.max(1, Math.ceil(r.width / CELL)), h = Math.max(1, Math.ceil(r.height / CELL));
      if (w === W && h === H) return;
      W = w;
      H = h;
      wide = r.width > 900;
      bank = Math.round(H * (wide ? 0.8 : 0.84));
      cv.width = W;
      cv.height = H;
      img = ctx.createImageData(W, H);
      city = new Uint8Array(W * H).fill(NONE);
      houses(wide ? Math.round(W * 0.36) : 0, W, wide ? 9 : 7, 3);
      if (wide) palace(Math.round(W * 0.5));
      cathedral(Math.round(W * (wide ? 0.78 : 0.66)));
      houses(wide ? Math.round(W * 0.44) : 0, W, 5, 12);
      if (wide) bridge(-2, Math.round(W * 0.4));
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(box);

    const stop = animate(cv, 16, (t) => {
      const d = img.data;
      const sunX = Math.round(W * (wide ? 0.905 : 0.9)), sunR = wide ? 17 : 12, sunY = bank - Math.round(sunR * 0.9);
      const put = (p: number, k: number) => {
        const c = SKY[k < 0 ? 0 : k > 7 ? 7 : k];
        d[p] = c[0];
        d[p + 1] = c[1];
        d[p + 2] = c[2];
        d[p + 3] = 255;
      };

      for (let x = 0; x < W; x++) {
        const hill = bank - Math.round(ridge(x, 41, 0.011, false) * (wide ? 30 : 20) - 4);
        const side = Math.min(1, Math.abs(x - sunX) / (W * 0.8));
        for (let y = 0; y < H; y++) {
          const p = (y * W + x) * 4, dith = bayer(x, y), edge = H - y;
          /* the picture breaks up into the page below */
          if (edge < 7 && hash(x >> 1, y >> 1, 21) > (edge - 1) / 6) {
            d[p + 3] = 0;
            continue;
          }
          const built = city[y * W + x];
          if (built !== NONE) {
            put(p, built < WINDOW ? built : Math.sin(t * 0.35 + built) > -0.75 ? 7 : 2);
            continue;
          }
          if (y < bank) {
            if (y > hill) {
              put(p, Math.floor(1.2 + (1 - side) * 1.6 + dith * 0.8));
              continue;
            }
            const sun = Math.hypot(x - sunX, y - sunY);
            if (sun < sunR) {
              put(p, 7);
              continue;
            }
            const up = y / bank;
            const cloud = noise(x * 0.024 + t * 0.08, y * 0.16, 61) * 0.7 + noise(x * 0.08 + t * 0.14, y * 0.3, 63) * 0.3;
            const v = up ** 2.6 * 6.4 * (1 - side * 0.66) + Math.max(0, 1 - (sun - sunR) / 40) * 1.4 + (cloud > 0.64 && up > 0.2 ? 0.9 : 0);
            put(p, Math.min(6, Math.floor(v - 0.1 + dith * 0.95)));
            if (v < 1.4 && hash(x, y, 5) > 0.9965 && Math.sin(t * (1 + hash(x, y, 6) * 2) + x) > -0.4)
              put(p, hash(x, y, 7) > 0.7 ? 7 : 3);
          } else {
            const deep = (y - bank) / (H - bank), wave = noise(x * 0.05 + t * 0.3, y * 0.6 - t * 0.35, 13);
            /* the city, upside down and broken by the current */
            const my = bank - Math.round((y - bank) * 1.6) - 1, mx = x + Math.round((wave - 0.5) * 6);
            const above = my >= 0 && mx >= 0 && mx < W ? city[my * W + mx] : NONE;
            const path = Math.max(0, 1 - Math.abs(x - sunX + (wave - 0.5) * 14) / (sunR * (0.8 + deep * 1.6)));
            let v = 2.7 - deep * 1.2 - side * 0.9 + (wave > 0.63 ? 0.7 : 0);
            if (path > 0 && wave > 0.36 + deep * 0.14) v += 2.2 + path * 2.6;
            if (above !== NONE && wave < 0.6) v = above >= WINDOW ? 5.4 : Math.min(v, 0.5 + above * 0.55);
            put(p, Math.floor(v - 0.2 + dith * 0.9));
          }
        }
      }

      const boatX = Math.round(((t * 5) % (W + 60)) - 30), boatY = bank + Math.round((H - bank) * 0.62), stroke = Math.floor(t * 2) % 2;
      BOAT.forEach((row, j) =>
        [...row].forEach((c, i) => {
          const x = boatX + i + (c === "o" ? stroke : 0), y = boatY + j;
          if (c !== "." && x >= 0 && x < W && y < H) put((y * W + x) * 4, c === "b" ? 0 : 6);
        }),
      );
      ctx.putImageData(img, 0, 0);
    });
    return () => {
      stop();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="px absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />;
}
