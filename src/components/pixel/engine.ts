/* Small pixel toolkit: one canvas pixel is one 4px cell, scaled up by CSS. */
export type RGB = [number, number, number];
export const rgb = (h: string): RGB => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
export const ramp = (s: string) => s.split(" ").map(rgb);

export const CELL = 4;

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
export const bayer = (x: number, y: number) => BAYER[(y & 3) * 4 + (x & 3)];

export const hash = (x: number, y: number, s: number) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
export function noise(x: number, y: number, s: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const u = (x - xi) ** 2 * (3 - 2 * (x - xi)), v = (y - yi) ** 2 * (3 - 2 * (y - yi));
  const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

/** Height profile of a range of hills, 0 to 1. */
export const ridge = (x: number, s: number, freq: number, sharp: boolean) => {
  let v = 0, a = 0.6, f = freq;
  for (let o = 0; o < 4; o++) { const n = noise(x * f, o * 7.3, s); v += a * (sharp ? 1 - Math.abs(n * 2 - 1) : n); a *= 0.45; f *= 2.3; }
  return v / 1.03;
};

/** Runs `draw` at a fixed rate, and only while the element is on screen. */
export function animate(el: HTMLElement, fps: number, draw: (t: number) => void) {
  let on = false, raf = 0, last = 0;
  const loop = (t: number) => {
    raf = requestAnimationFrame(loop);
    if (t - last < 1000 / fps - 2) return;
    last = t;
    draw(t / 1000);
  };
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting === on) return;
    on = entry.isIntersecting;
    if (on) raf = requestAnimationFrame(loop);
    else cancelAnimationFrame(raf);
  });
  io.observe(el);
  return () => { io.disconnect(); cancelAnimationFrame(raf); };
}
