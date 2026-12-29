import { hash, noise } from "./engine";

/*
 * Florence at dusk, from the near bank of the Arno.
 *
 * Rules of the drawing: flat planes of colour, never speckled; few ramps, shared by everything; each
 * layer hazier than the one in front; the sun is low on the right, so every right-hand face is lit.
 * `build` paints the still picture once per size. `frame` adds clouds, water, birds, smoke and lights.
 */
const c = (h: string) => (0xff000000 | (parseInt(h.slice(4, 6), 16) << 16) | (parseInt(h.slice(2, 4), 16) << 8) | parseInt(h.slice(0, 2), 16)) >>> 0;
const r = (s: string) => s.split(" ").map(c);

const SKY = r("08161c 0a1c28 0e2535 143146 1e3f57 304c68 4b5573 6b5a79 8e5f7b b26575 d37167 eb8757 faa757 ffc970 ffe59f");
/* materials: deep, shade, face, light, sunlit side, sunlit edge */
const OCHRE = r("3a2a46 5d3f54 87595c b27a60 f0a160 ffcf86");
const ROSE = r("38274a 5a3857 834e5f ad6962 ed8b5b ffba76");
const CREAM = r("41355a 685268 92757f bf9d8b fdc78a ffe6b6");
const PLUM = r("2b2445 463554 634861 876267 d8835a ffb070");
const SIENNA = r("3b2040 622e48 8c414a b3584b ef8049 ffb263");
const PAINT = [OCHRE, CREAM, ROSE, OCHRE, PLUM, CREAM, SIENNA];
const ROOF = r("4d223f 792e42 a53f43 cd5845 f4814a ffb965");
const DOME = r("4a2140 732c42 9c3b43 c25145 ec7747 ffab59");
const MARBLE = r("4c4562 74627a a38692 cdaba2 ffd59c fff0c8");
const STONE = r("2c2140 4a3047 6d454e 936052 e08e56 ffbe75");
const FAR = r("6d5174 80597a 98657c e08c6b");
const FAR_ROOF = r("93506a b25c6b d2705f f7985f");
const GREEN = r("16303a 23464a 35605a 5c7d62");
const PINK = c("a85c69");
const PANE = c("1c1835"), PANE_SKY = c("51618a");
const LIT = r("fff0bd ffd77e ffb24f");
const INK = c("0b1a22");
const WATER = r("0b1e29 102b38 173a49 22495a 3a5168 5f5a75 95667a d97b67 fdaf5c ffdf93");

/** What the river adds to a reflection: blue-violet, so the warm walls stay warm. */
const DEPTH = c("1a2f4c");

const mix = (a: number, b: number, k: number) => {
  const f = (s: number) => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * k);
  return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0;
};
const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const R = Math.round;

export type Scene = {
  W: number; H: number; bank: number; S: number; wide: boolean;
  /** Finished picture. Where `built` is 0 the sky or the water shows through. */
  base: Uint32Array; built: Uint8Array;
  sky: Uint8Array; clouds: { w: number; px: Int8Array; speed: number }[];
  line: Int16Array; lights: [number, number][]; stars: [number, number][]; smoke: [number, number][]; lamps: number[];
  sunX: number; sunR: number; seat: [number, number];
};

export function build(W: number, H: number): Scene {
  const wide = W > 450, S = wide ? clamp(W / 680, 0.8, 1.15) : W > 300 ? 0.78 : clamp(W / 250, 0.62, 0.9);
  const bank = R(H * (wide ? 0.81 : 0.845));
  const base = new Uint32Array(W * H), built = new Uint8Array(W * H), sky = new Uint8Array(W * H);
  const lights: [number, number][] = [], stars: [number, number][] = [], smoke: [number, number][] = [], lamps: number[] = [];
  const sunX = R(W * (wide ? 0.918 : 0.9)), sunR = R(29 * S), sunY = bank - R(64 * S);

  const put = (x: number, y: number, k: number) => {
    x = R(x); y = R(y);
    if (x >= 0 && x < W && y >= 0 && y < H) { base[y * W + x] = k; built[y * W + x] = 1; }
  };
  const rect = (x: number, y: number, w: number, h: number, k: number) => { x = R(x); y = R(y); w = R(w); h = R(h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, k); };
  const lamp = (x: number, y: number, k: number, s = hash(x, y, 77)) => { x = R(x); y = R(y); if (x >= 0 && x < W && y >= 0 && y < H) { put(x, y, k); lights.push([y * W + x, s * 60]); } };
  /** Short strokes of a neighbouring tone: texture in clusters, never single dots. */
  const strokes = (x: number, y: number, w: number, h: number, k: number, much: number, seed: number) => {
    for (let n = 0; n < (w * h * much) / 100; n++) { const l = 2 + Math.floor(hash(n, 3, seed) * 3), sx = x + Math.floor(hash(n, 1, seed) * (w - l)), sy = y + Math.floor(hash(n, 2, seed) * h); if (w > l) rect(sx, sy, l, 1, k); }
  };
  const ball = (cx: number, cy: number, q: number, f: (d: number, i: number, j: number) => number | null, squeeze = 1) => {
    for (let j = -Math.ceil(q); j <= q; j++) for (let i = -Math.ceil(q); i <= q; i++) { const d = Math.hypot(i / squeeze, j) / q; if (d <= 1.02) { const k = f(d, i, j); if (k !== null) put(cx + i, cy + j, k); } }
  };
  const arch = (x: number, y: number, w: number, h: number, k: number) => { x = R(x); y = R(y); w = R(w); h = R(h); for (let j = 0; j < h; j++) { const cut = j === 0 ? Math.floor(w / 3) : j === 1 && w > 5 ? 1 : 0; rect(x + cut, y - h + j, w - cut * 2, 1, k); } };

  /* ================= sky ================= */
  for (let y = 0; y < bank; y++) for (let x = 0; x < W; x++) {
    const up = y / bank, d = Math.hypot((x - sunX) * 0.82, y - sunY) / S, far = clamp(Math.abs(x - sunX) / (W * (wide ? 1 : 1.6)));
    let v = 0.4 + up ** 1.95 * (12.6 - far * 3.2) + clamp(1 - d / 165) ** 2 * 4.6;
    /* bands meet in long horizontal strokes */
    v += (noise(x * 0.018, y * 0.9, 31) - 0.5) * 0.85;
    sky[y * W + x] = clamp(Math.floor(v), 0, 14);
    if (v < 4.4 && hash(x, y, 5) > 0.9985) stars.push([y * W + x, hash(x, y, 6)]);
  }
  for (let j = -sunR; j <= sunR; j++) for (let i = -sunR; i <= sunR; i++) { const y = sunY + j, x = sunX + i, d = Math.hypot(i, j); if (d <= sunR && x >= 0 && x < W && y < bank) sky[y * W + x] = d > sunR - 1.6 * S ? 13 : 14; }

  /* Cumulus: overlapping puffs on a flat base, lit from the sun's side. A pixel stores how far it moves along the sky ramp. */
  const sheet = (seed: number, list: [x: number, y: number, w: number, h: number][], speed: number) => {
    const w = W + 160, px = new Int8Array(w * bank);
    list.forEach(([fx, fy, cw, ch], n) => {
      const x0 = fx * w, y0 = fy * bank, wd = cw * S, ht = ch * S, puffs = 15 + Math.floor(hash(n, 1, seed) * 8);
      const P = Array.from({ length: puffs }, (_, i) => { const u = (i + 0.5) / puffs + (hash(n, i, seed) - 0.5) * 0.08, tall = Math.sin(Math.PI * clamp(u * 0.94 + 0.03)) ** 0.8; return { x: x0 + (u - 0.5) * wd, r: ht * (0.16 + 0.84 * tall) * (0.42 + 0.6 * hash(i, n, seed + 1)) }; }).sort((a, b) => b.r - a.r);
      for (const p of P) for (let j = -Math.ceil(p.r); j <= 0; j++) for (let i = -Math.ceil(p.r * 1.7); i <= p.r * 1.7; i++) {
        const nx = i / (p.r * 1.7), ny = j / p.r, q = nx * nx + ny * ny; if (q > 1) continue;
        const X = ((R(p.x + i) % w) + w) % w, Y = R(y0 + j); if (Y < 0 || Y >= bank) continue;
        const l = nx * 0.8 + ny * -0.42 + (noise(X * 0.16, Y * 0.3, seed) - 0.5) * 0.45 + (j / ht) * -0.18;
        px[Y * w + X] = l > 0.86 ? 5 : l > 0.52 ? 4 : l > 0.16 ? 3 : l > -0.22 ? 2 : 1;
      }
      /* torn underside */
      for (let j = 1; j < 6 * S; j++) for (let k = 0; k < 4; k++) { const l = wd * (0.4 - j * 0.055) * hash(k, j, seed + n), sx = x0 + (hash(j, k, seed + n) - 0.62) * wd * 0.8; for (let i = 0; i < l; i++) { const X = ((R(sx + i) % w) + w) % w, Y = R(y0 + j); if (Y < bank) px[Y * w + X] = j < 3 ? 2 : 1; } }
    });
    return { w, px, speed };
  };
  const clouds = [
    sheet(11, [[0.06, 0.8, 120, 11], [0.24, 0.73, 90, 9], [0.42, 0.79, 130, 12], [0.6, 0.69, 100, 10], [0.79, 0.8, 120, 11], [0.93, 0.72, 90, 9]], 0.5),
    sheet(23, wide ? [[0.1, 0.57, 170, 21], [0.37, 0.65, 130, 17], [0.5, 0.45, 210, 30], [0.86, 0.5, 230, 34], [0.7, 0.24, 150, 13]] : [[0.12, 0.6, 110, 18], [0.55, 0.56, 130, 22], [0.85, 0.67, 110, 18]], 0.95),
  ];

  /* ================= mountains and hills ================= */
  const range = (seed: number, y0: number, amp: number, len: number, k: number[], rough: number) => {
    const f = (x: number) => (noise(x / len, 1.7, seed) * 0.62 + noise(x / (len * 0.42), 4.1, seed) * 0.28 + noise(x / (len * 0.16), 8.3, seed) * rough) * amp;
    for (let x = 0; x < W; x++) { const top = R(bank - y0 - f(x)); for (let y = top; y < bank; y++) { const d = y - top, a = f(x - 2 - d * 0.7), b = f(x + 2 + d * 0.7); put(x, y, d < 1 ? k[2] : a > b + d * 0.1 ? k[1] : k[0]); } }
    return f;
  };
  range(71, 30 * S, 46 * S, 105 * S, r("6a5a7c 8a637f b8707a"), 0.06);
  range(72, 20 * S, 38 * S, 78 * S, r("55506f 735a76 a56676"), 0.08);
  const hillBase = 11 * S, hill = range(73, hillBase, 36 * S, 90 * S, r("33425a 4d4f66 7a5a6b"), 0.05);
  const ground = (x: number) => bank - hillBase - hill(x);
  const cypress = (x: number, y: number, h: number) => { x = R(x); y = R(y); for (let j = 0; j < h; j++) { const w = Math.min(j * 0.36 + 0.3, h * 0.17, (h - j) * 0.6); for (let i = -R(w); i <= R(w); i++) put(x + i, y - h + j, i === R(w) && w >= 1 ? GREEN[3] : i <= 0 ? GREEN[0] : GREEN[1]); } };
  const bush = (x: number, y: number, q: number) => ball(x, y, q, (d, i, j) => (j > q * 0.5 ? null : (i - j) / q > 0.75 ? GREEN[3] : (i - j) / q > 0 ? GREEN[2] : GREEN[1]), 1.5);
  for (let i = 0; i < W / 13; i++) {
    const x = (i + hash(i, 1, 51)) * 13, y = ground(x) + 2 + hash(i, 9, 51) * 12 * S, k = hash(i, 2, 51);
    if (k < 0.2) { const w = 9 + Math.floor(hash(i, 3, 51) * 6); rect(x, y - 6, w, 7, c("a87b7c")); rect(x + w - 3, y - 6, 3, 7, c("ffbe80")); rect(x - 1, y - 8, w + 2, 2, c("b95f63")); rect(x, y - 9, w, 1, c("ee8b62")); rect(x + 2, y - 4, 1, 2, PANE); lamp(x + 5, y - 4, LIT[1]); lamp(x + 5, y - 3, LIT[1]); cypress(x - 3, y + 1, 13); cypress(x + w + 2, y + 2, 10); }
    else if (k < 0.6) for (let q = 0; q < 2 + k * 5; q++) cypress(x + q * 3.6, y + 2 + hash(i, q, 52) * 3, R((9 + hash(q, i, 53) * 8) * (0.7 + S * 0.3)));
    else { bush(x, y, 3 + hash(i, 4, 51) * 2); bush(x + 6, y + 2, 2.5); }
  }

  /* ================= the city behind: a sea of roofs ================= */
  const left = wide ? R(W * 0.3) : -6;
  const roofs = (by: number, lo: number, hi: number, seed: number, haze: number) => {
    const F = FAR.map((k) => mix(k, SKY[8], haze)), T = FAR_ROOF.map((k) => mix(k, SKY[9], haze));
    for (let x = left + hash(1, 1, seed) * 10, n = 0; x < W + 8; n++) {
      const w = R((10 + hash(n, 1, seed) * 13) * (0.5 + S * 0.5)), h = R((lo + hash(n, 2, seed) * (hi - lo)) * S), y = by - h, side = Math.max(2, R(w * 0.25)), X = R(x);
      rect(X, y, w - side, h, F[n % 3]); rect(X + w - side, y, side, h, F[3]);
      for (let j = 0; j < 3; j++) { rect(X - 1 + j, y - 1 - j, w - side + 1 - j, 1, T[j === 2 ? 2 : 1 - (j & 1)]); rect(X + w - side, y - 1 - j, side + 1 - j, 1, T[3]); }
      for (let i = 2; i < w - side - 2; i += 4) for (let j = 3; j < h - 3; j += 6) { const s = hash(X + i, j, seed); if (s < 0.24) lamp(X + i, y + j, LIT[1]); else rect(X + i, y + j, 1, 2, mix(PANE, F[0], 0.35 + haze)); }
      if (hash(n, 5, seed) < 0.35) { rect(X + 3, y - 6, 2, 3, F[2]); rect(X + 2, y - 7, 4, 1, T[2]); }
      x += w - 1;
    }
  };
  roofs(bank, 34, 46, 3, 0.42);

  /* ================= landmarks, in metres ================= */
  const M = 1.62 * S, g = bank - R(6 * S);
  /** A marble face: field, green frame, pink inlay. */
  const panel = (x: number, y: number, w: number, h: number, field: number, line: number, inlay?: number) => { x = R(x); y = R(y); w = R(w); h = R(h); rect(x, y, w, h, field); if (w > 4 && h > 4) { rect(x + 1, y + 1, w - 2, 1, line); rect(x + 1, y + h - 2, w - 2, 1, line); rect(x + 1, y + 1, 1, h - 2, line); rect(x + w - 2, y + 1, 1, h - 2, line); if (inlay && w > 8 && h > 8) rect(x + 3, y + 3, w - 6, h - 6, inlay); } };
  const cornice = (x: number, y: number, w: number, m: number[], lit = w) => { x = R(x); y = R(y); w = R(w); rect(x - 1, y, w + 2, 1, m[4]); rect(x, y + 1, w, 1, m[1]); for (let i = 0; i < w; i += 3) rect(x + i, y + 2, 2, 1, m[i > lit ? 4 : 3]); };

  function smallDome(cx: number, by: number, q: number, tint: number) {
    for (let y = 0; y < q * 1.05; y++) { const w = q * Math.sqrt(1 - (y / (q * 1.05)) ** 2); for (let i = -R(w); i <= R(w); i++) { const u = i / w; put(cx + i, by - y, mix(DOME[u > 0.55 ? 4 : u > -0.2 ? 3 : 2], SKY[9], tint)); } }
    rect(cx - 1, by - q * 1.05 - 4, 3, 5, mix(MARBLE[3], SKY[9], tint)); rect(cx, by - q * 1.05 - 6, 1, 2, LIT[1]);
  }

  function duomo(cx: number) {
    const drum = g - 53 * M, Q = 27 * M;
    /* nave: clerestory with round windows, tiled roof, then the lower aisle */
    const nx = R(cx - 92 * M), nw = R(78 * M), ch = R(13 * M), cy = R(g - 41 * M);
    rect(nx, cy, nw, ch, MARBLE[2]); rect(nx, cy + ch - 3, nw, 3, MARBLE[1]);
    for (let j = 0; j < R(5 * M); j++) { rect(nx - 1 + (j >> 1), cy - 1 - j, nw, 1, ROOF[j === R(5 * M) - 1 ? 4 : 2]); for (let i = j % 2; i < nw; i += 4) if (j < 5 * M - 1) put(nx + i, cy - 1 - j, ROOF[1]); }
    cornice(nx, cy, nw, MARBLE, 0);
    for (let k = 0; k < 4; k++) { const wx = nx + (10 + k * 19.4) * M; panel(wx - 6 * M, cy + 3, 12 * M, ch - 6, MARBLE[2], GREEN[2]); ball(wx, cy + ch / 2, 3.4 * M, (d) => (d > 0.72 ? MARBLE[4] : d > 0.5 ? GREEN[1] : PANE)); rect(wx - 9.7 * M, cy, 2, ch, MARBLE[3]); }
    const ay = cy + ch, ah = g - ay;
    for (let j = 0; j < 4; j++) rect(nx + j, ay + j - 1, nw, 1, ROOF[j === 0 ? 4 : j === 1 ? 3 : 2]);
    rect(nx, ay + 3, nw, ah, MARBLE[2]); cornice(nx, ay + 3, nw, MARBLE, 0);
    for (let k = 0; k < 4; k++) { const wx = nx + (10 + k * 19.4) * M; panel(wx - 7 * M, ay + 8, 14 * M, ah, MARBLE[2], GREEN[2]); arch(wx - 2, ay + 10 + 13 * M, 4, 12 * M, MARBLE[4]); arch(wx - 1, ay + 10 + 13 * M, 2, 11 * M, PANE); rect(wx - 9.7 * M, ay + 4, 2, ah, MARBLE[3]); }

    /* tribunes: three half domes gathered round the drum */
    const tribune = (dx: number, q: number, dark: number) => {
      const x = cx + dx * M, w = q * M, by = g - 31 * M, F = [[-1, -0.5, 1], [-0.5, 0.4, 2], [0.4, 1, 4]] as const;
      for (const [a, b, k] of F) { const X = R(x + a * w), Wd = R(x + b * w) - X; rect(X, by, Wd, g - by, MARBLE[Math.max(0, k - (k === 4 ? 0 : dark))]); panel(X + 1, by + 5, Wd - 2, 21 * M, MARBLE[Math.max(0, k - (k === 4 ? 0 : dark))], k === 4 ? MARBLE[3] : GREEN[2]); arch(X + Wd / 2 - 2, by + 20 * M, 4, 13 * M, k === 4 ? MARBLE[5] : MARBLE[3]); arch(X + Wd / 2 - 1, by + 20 * M, 2, 12 * M, PANE); rect(X, by, 1, g - by, MARBLE[k === 4 ? 5 : 3]); }
      cornice(x - w, by, w * 2, MARBLE, w * 1.4);
      const h = 12.5 * M;
      for (let y = 0; y < h; y++) { const e = w * 0.9 * Math.sqrt(1 - (y / h) ** 2); for (let i = -R(e); i <= R(e); i++) { const u = i / e, rib = Math.abs(u + 0.5) * e < 0.7 || Math.abs(u - 0.4) * e < 0.7; put(x + i, by - 1 - y, rib ? MARBLE[u > 0 ? 4 : 3] : DOME[clamp((u < -0.5 ? 1 : u < 0.4 ? 2 : 4) - (u < 0.4 ? dark : 0) + (y > h * 0.8 ? 1 : 0), 0, 5)]); } }
      rect(x - 1, by - h - 3, 3, 3, MARBLE[4]);
    };
    tribune(-24, 14.5, 1); tribune(27, 14.5, 0);

    /* drum: an octagon turned a little, so its four visible faces differ */
    const E = [-1, -0.877, -0.24, 0.54, 1], tones = [0, 1, 2, 4], dh = g - 30 * M - drum;
    for (let f = 0; f < 4; f++) {
      const X = R(cx + E[f] * Q), Wd = R(cx + E[f + 1] * Q) - X, k = tones[f], line = k === 4 ? c("c08a78") : GREEN[f];
      rect(X, drum, Wd, dh, MARBLE[k]);
      if (f) { panel(X + 2, drum + 5, Wd - 3, dh - 6, MARBLE[k], line, k === 2 ? mix(MARBLE[2], PINK, 0.35) : undefined); ball(X + Wd / 2, drum + 5 + (dh - 6) / 2, 5.2 * M, (d) => (d > 0.86 ? MARBLE[Math.min(5, k + 2)] : d > 0.66 ? MARBLE[Math.max(0, k - 1)] : d > 0.5 ? GREEN[0] : PANE), f === 2 ? 1 : 0.72); }
      rect(X, drum, 1, dh, MARBLE[[1, 3, 4, 5][f]]);
    }
    cornice(cx - Q, drum + dh, Q * 2, MARBLE, Q * 1.5);
    tribune(1, 17, 0);

    /* the dome itself: Brunelleschi's pointed profile, an arc of four fifths */
    const tall = Math.floor(37 * M), arc = Q * 1.62, prof = (y: number) => Math.sqrt(arc * arc - y * y) - (arc - Q);
    for (let y = 0; y <= tall; y++) {
      const e = prof(y), k = y / tall;
      for (let i = -R(e); i <= R(e); i++) {
        const u = i / e, f = u < E[1] ? 0 : u < E[2] ? 1 : u < E[3] ? 2 : 3, a = E[f], q = (u - a) / (E[f + 1] - a);
        let t = [0, 1, 2, 4][f];
        if (f === 1 && q > 0.72 - k * 0.25) t = 2;
        if (f === 2 && q > 0.6 - k * 0.3) t = 3;
        if (f === 3 && q > 0.7) t = 5;
        if (f === 3 && q < 0.16) t = 3;
        /* tile courses: broken lines that follow the curve */
        const row = (y + R(q * (1 - q) * 5)) % 5 === 0 && hash(Math.floor((i + y) / 5), y, 17) > 0.35;
        const hole = f > 0 && Math.abs(q - 0.5) * e * (E[f + 1] - a) < 1 && [0.2, 0.42, 0.62].some((z) => Math.abs(k - z) * tall < 1.1);
        put(cx + i, drum - 1 - y, hole ? PANE : DOME[clamp(row ? t - 1 : t, 0, 5)]);
      }
      const rw = Math.max(2, R((2.3 - k * 0.9) * M));
      E.forEach((u, n) => { const X = R(cx + u * e - (n === 0 ? 0 : n === 4 ? rw : rw / 2)); for (let i = 0; i < rw; i++) put(X + i, drum - 1 - y, MARBLE[n === 0 ? 2 : n === 4 ? 5 : i === rw - 1 ? (n > 2 ? 5 : 4) : n > 2 ? 3 : 2]); });
    }
    cornice(cx - Q - 1, drum - 2, Q * 2 + 2, MARBLE, Q * 1.5);
    /* gallery on the sunny face */
    for (let i = R(E[3] * Q) + 2; i < Q - 2; i += 3) rect(cx + i, drum + 3, 1, 3, MARBLE[2]);

    /* lantern with its buttresses, cone, ball and cross */
    const ty = drum - tall, lw = Math.max(5, R(7 * M)), lx = R(cx - lw / 2);
    rect(lx - 3, ty - 2, lw + 6, 2, MARBLE[3]); rect(lx + lw - 1, ty - 2, 4, 2, MARBLE[5]);
    rect(lx, ty - 11 * M, lw, 10 * M, MARBLE[2]); rect(lx + lw - 2, ty - 11 * M, 2, 10 * M, MARBLE[5]); rect(lx, ty - 11 * M, 1, 10 * M, MARBLE[1]);
    for (let i = 2; i < lw - 2; i += 3) arch(lx + i, ty - 3 * M, 2, 7 * M, PANE);
    for (const [a, k] of [[-2, 2], [lw + 1, 4]]) for (let j = 0; j < 6 * M; j++) put(lx + a + (a < 0 ? 1 : -1) * R(j * 0.12), ty - 2 - j, MARBLE[k]);
    rect(lx - 1, ty - 11 * M - 1, lw + 2, 1, MARBLE[5]);
    for (let y = 0; y < 7 * M; y++) { const e = (lw / 2 - 0.5) * (1 - y / (7 * M)); for (let i = -R(e); i <= R(e); i++) put(cx + i, ty - 11 * M - 2 - y, MARBLE[i > e * 0.3 ? 4 : i > -e * 0.4 ? 3 : 1]); }
    const by = R(ty - 18 * M - 3); rect(cx - 1, by - 2, 3, 3, LIT[2]); rect(cx, by - 2, 2, 2, LIT[0]); rect(cx, by - 8, 1, 6, LIT[1]); rect(cx - 1, by - 6, 3, 1, LIT[1]);
  }

  function campanile(cx: number) {
    const w = R(15.5 * M), x = R(cx - w / 2), h = R(82 * M), side = Math.max(3, R(w * 0.24)), fw = w - side, lv = [0, 18, 31, 44, 57, 79].map((m) => R(g - m * M));
    for (let k = 0; k < 5; k++) {
      const y = lv[k + 1], ht = lv[k] - y;
      rect(x, y, fw, ht, MARBLE[2]); rect(x + fw, y, side, ht, MARBLE[4]);
      panel(x + 2, y + 4, fw - 3, ht - 5, MARBLE[2], GREEN[2], k < 2 ? mix(MARBLE[2], PINK, 0.4) : undefined);
      if (k >= 2) {
        const n = k === 4 ? 1 : 2, aw = k === 4 ? Math.max(6, R(7.5 * M)) : Math.max(3, R(3.2 * M)), ah = ht * (k === 4 ? 0.62 : 0.66);
        for (let q = 0; q < n; q++) { const ax = R(x + (fw * (q + 0.5)) / n - aw / 2 + (n === 2 ? (q ? -1 : 1) : 0)), ay = y + ht - 4; arch(ax - 1, ay + 1, aw + 2, ah + 2, MARBLE[4]); arch(ax, ay, aw, ah, PANE); for (let z = 1; z < (k === 4 ? 3 : 2); z++) rect(ax + R((aw * z) / (k === 4 ? 3 : 2)), ay - ah + 3, 1, ah - 3, MARBLE[3]); rect(ax, ay - ah * 0.28, aw, 1, MARBLE[2]); }
        arch(x + fw + 1, y + ht - 4, Math.max(1, side - 2), ht * 0.6, c("b07a72"));
      }
      cornice(x, y, w, MARBLE, fw);
    }
    rect(x, lv[5], 2, h, MARBLE[1]); rect(x + 1, lv[5], 1, h, MARBLE[3]); rect(x + fw - 1, lv[5], 2, h, MARBLE[3]); rect(x + w - 1, lv[5], 1, h, MARBLE[5]);
    const t = lv[5]; rect(x - 2, t - 5, fw + 3, 5, MARBLE[3]); rect(x + fw + 1, t - 5, side + 1, 5, MARBLE[5]); for (let i = -1; i < fw; i += 3) rect(x + i, t - 2, 2, 2, MARBLE[1]); rect(x - 2, t - 6, w + 4, 1, MARBLE[5]); rect(x, t - 8, w, 2, ROOF[3]); rect(x + 2, t - 9, w - 4, 1, ROOF[4]);
  }

  function palazzo(cx: number) {
    const w = R(42 * M), h = R(42 * M), x = R(cx - w / 2), top = g - h, side = R(w * 0.2), fw = w - side;
    const walls = (X: number, Y: number, Fw: number, Sd: number, Ht: number, seed: number) => { X = R(X); Y = R(Y); Ht = R(Ht); rect(X, Y, Fw, Ht, STONE[2]); rect(X + Fw, Y, Sd, Ht, STONE[4]); strokes(X, Y, Fw, Ht, STONE[1], 7, seed); strokes(X, Y, Fw, Ht, STONE[3], 4, seed + 1); strokes(X + Fw, Y, Sd, Ht, c("c4744f"), 7, seed + 2); rect(X, Y, 1, Ht, STONE[1]); rect(X + Fw, Y, 1, Ht, STONE[3]); rect(X + Fw + Sd - 1, Y, 1, Ht, STONE[5]); };
    /* projecting gallery on little arches, square battlements above */
    const crown = (X: number, Y: number, Fw: number, Sd: number, Ht: number, step: number) => {
      X = R(X); Y = R(Y); rect(X, Y - Ht, Fw, Ht, STONE[3]); rect(X + Fw, Y - Ht, Sd, Ht, STONE[5]); rect(X, Y - Ht, Fw + Sd, 1, STONE[4]);
      for (let i = 0; i < Fw + Sd; i += 4) { const k = i >= Fw; rect(X + i, Y - 2, 3, 3, k ? c("a05f4c") : STONE[0]); put(X + i + 1, Y - 3, k ? c("a05f4c") : STONE[0]); if (Ht > 6 && !k) rect(X + i + 1, Y - Ht + 2, 1, 2, i % 12 === 0 ? c("c2464f") : i % 12 === 4 ? c("fff0bd") : c("3f6f7a")); }
      for (let i = 0; i < Fw + Sd - 1; i += step) { const k = i >= Fw; rect(X + i, Y - Ht - 4, step - 2, 4, k ? STONE[4] : STONE[2]); rect(X + i, Y - Ht - 4, step - 2, 1, k ? STONE[5] : STONE[4]); }
    };
    walls(x, top, fw, side, h, 301);
    for (const [m, row] of [[27, 0], [15, 1]] as const) {
      rect(x, g - m * M + 1, fw, 1, STONE[3]); rect(x + fw, g - m * M + 1, side, 1, STONE[5]);
      for (let i = 0; i < 4; i++) { const wx = R(x + (4.5 + i * 7.9) * M), wy = R(g - m * M), on = hash(i, row, 85) < 0.62; arch(wx - 1, wy + 1, 8, 7.6 * M, STONE[3]); arch(wx, wy, 6, 6.6 * M, on ? LIT[1] : PANE); if (on) { for (let j = 0; j < 5 * M; j++) for (const a of [0, 1, 4, 5]) lamp(wx + a, wy - 1 - j, LIT[j > 3 * M ? 2 : 1], hash(i, row, 86)); } rect(wx + 2.5, wy - 5 * M, 1, 5 * M, STONE[3]); }
      arch(x + fw + side / 2 - 1, g - m * M, 3, 6 * M, STONE[1]);
    }
    crown(x - 2, top + 1, fw + 2, side + 2, 7, 6);
    const tw = R(9 * M), ts = Math.max(3, R(tw * 0.28)), tx = R(x + w * 0.4), tb = top - 9, tt = R(g - 72 * M);
    walls(tx, tt, tw - ts, ts, tb - tt, 311);
    for (const m of [51, 60]) arch(tx + (tw - ts) / 2 - 1, g - m * M, 2, 4 * M, PANE);
    ball(tx + (tw - ts) / 2, tb - 6 * M, Math.max(3, 2.3 * M), (d) => (d > 0.8 ? STONE[5] : LIT[0])); put(tx + (tw - ts) / 2, tb - 6 * M - 1, STONE[0]); put(tx + (tw - ts) / 2, tb - 6 * M, STONE[0]); put(tx + (tw - ts) / 2 + 1, tb - 6 * M, STONE[0]);
    crown(tx - 3, tt + 1, tw - ts + 3, ts + 3, 6, 5);
    const bw = R(6.4 * M), bx = R(tx + (tw - bw) / 2), bb = tt - 8, bh = R(9 * M);
    rect(bx, bb - bh, bw, bh, SKY[9]); for (const i of [0, R(bw / 2) - 1, bw - 2]) { rect(bx + i, bb - bh, 2, bh, STONE[2]); rect(bx + i + 1, bb - bh, 1, bh, STONE[4]); }
    crown(bx - 1, bb - bh, bw, 2, 3, 4);
    for (let y = 0; y < 7 * M; y++) { const e = (bw / 2) * (1 - y / (7 * M)); for (let i = -R(e); i <= R(e); i++) put(bx + bw / 2 + i, bb - bh - 4 - y, ROOF[i > e * 0.2 ? 4 : 2]); }
    const fx = R(bx + bw / 2), fy = R(bb - bh - 7 * M - 4); rect(fx, fy - 6, 1, 7, LIT[1]); rect(fx + 1, fy - 6, 2, 2, LIT[2]);
  }

  function santaCroce(cx: number) {
    const w = R(8.5 * M), side = Math.max(2, R(w * 0.3)), x = R(cx - w / 2), top = R(g - 50 * M), k = (v: number) => mix(v, SKY[10], 0.18);
    rect(x, top, w - side, g - top, k(STONE[2])); rect(x + w - side, top, side, g - top, k(STONE[4]));
    for (const m of [33, 42]) { arch(x + 2, g - m * M, 2, 5 * M, PANE); arch(x + w - side - 3, g - m * M, 2, 5 * M, PANE); rect(x - 1, g - (m - 3) * M, w + 2, 1, k(STONE[4])); }
    rect(x - 1, top - 1, w + 2, 1, k(STONE[5]));
    for (let y = 0; y < 27 * M; y++) { const e = (w / 2) * (1 - y / (27 * M)); for (let i = -R(e); i <= R(e); i++) put(cx + i, top - 2 - y, k(i > e * 0.25 ? STONE[4] : STONE[2])); }
    rect(cx, top - 27 * M - 6, 1, 5, LIT[1]);
  }

  const dx = R(W * (wide ? 0.742 : W > 300 ? 0.69 : 0.62));
  if (wide) smallDome(R(W * 0.555), g - 24 * M, R(9 * M), 0.35);
  duomo(dx);
  campanile(dx - (wide ? 66 : 57) * M);
  if (wide) { palazzo(Math.max(W * 0.463, W / 2 - 55 + 38 * S)); santaCroce(dx + R(50 * M)); }
  roofs(bank, 18, 31, 12, 0.12);
  /* evening haze settles between the old town and the river */
  for (let y = bank - R(34 * S); y < bank; y++) for (let x = 0; x < W; x++) if (built[y * W + x]) { const k = (y - bank + 34 * S) / (34 * S) + (noise(x * 0.03, y * 0.6, 88) - 0.5) * 0.35; if (k > 0.3) base[y * W + x] = mix(base[y * W + x], c("c9717a"), k > 0.75 ? 0.36 : k > 0.52 ? 0.24 : 0.12); }

  /* ================= the river front ================= */
  const pane = (x: number, y: number, w: number, h: number, s: number) => {
    if (s < 0.36) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) lamp(x + i, y + j, LIT[j === 0 ? 2 : i === 0 ? 0 : 1], s);
    else { rect(x, y, w, h, PANE); rect(x + w - 1, y, 1, 2, PANE_SKY); }
  };
  function house(n: number, x: number, w: number, h: number, kind: number) {
    const m = PAINT[n % PAINT.length], by = bank - R(4 * S), top = by - h, side = R(w * 0.23), fw = w - side, seed = 500 + n * 13, h0 = hash(n, 1, 61);
    rect(x, top, fw, h, m[2]); rect(x + fw, top, side, h, m[4]);
    for (let i = 0; i < fw; i++) { const y = by - R(h * 0.3 + noise(i * 0.3, n, 62) * 4); rect(x + i, y, 1, by - y, m[1]); }
    strokes(x + 1, top + 3, fw - 2, h * 0.6, m[3], 2.4, seed); strokes(x + fw, top + 6, side, h - 6, mix(m[4], m[3], 0.5), 5, seed + 1);
    rect(x, top, w, by - top > h ? 0 : 1, m[0]); rect(x, top + 1, fw, 1, m[1]);
    rect(x, top, 1, h, m[1]); rect(x + fw, top, 1, h, m[3]); rect(x + w - 1, top, 1, h, m[5]);
    /* floors */
    const step = 12, nWin = Math.max(1, Math.floor((fw - 3) / 9)), gap = (fw - nWin * 3) / (nWin + 1), shutters = h0 < 0.7;
    let floor = 0;
    for (let y = top + 5; y < by - 13; y += step, floor++) {
      if (floor && kind !== 2) { rect(x, y - 4, fw, 1, m[3]); rect(x + fw, y - 4, side, 1, m[5]); }
      if (floor === 0 && kind === 1) { /* open loggia under the eaves */
        rect(x + 1, y - 1, fw - 2, 8, PANE); for (let i = 0; i < fw - 2; i += 5) { rect(x + 1 + i, y - 1, 1, 8, m[4]); put(x + 2 + i, y - 1, m[3]); put(x + i, y - 1, m[3]); } rect(x, y + 5, fw, 2, m[3]); if (h0 < 0.5) lamp(x + fw / 2, y + 2, LIT[1]); continue;
      }
      for (let i = 0; i < nWin; i++) {
        const wx = R(x + gap + i * (3 + gap)), s = hash(wx, y, seed);
        rect(wx - 1, y - 1, 5, 1, m[3]); pane(wx, y, 3, 5, s); rect(wx - 1, y + 5, 5, 1, m[4]);
        if (shutters) { rect(wx - 2, y, 2, 5, GREEN[1]); rect(wx - 2, y, 1, 5, GREEN[2]); rect(wx + 3, y, 2, 5, GREEN[0]); if (s > 0.8) rect(wx, y, 3, 3, GREEN[1]); }
        if (s > 0.44 && s < 0.56) { rect(wx - 1, y + 4, 5, 1, GREEN[2]); put(wx, y + 3, PINK); put(wx + 2, y + 3, c("ff8f7a")); }
      }
      if (side > 5) { rect(x + fw + R(side / 2) - 1, y, 2, 5, c("7a4152")); rect(x + fw + R(side / 2) - 1, y + 5, 2, 1, m[5]); }
      if (floor === 1 && h0 > 0.82) { /* washing on the line */ const cl = r("fff0c8 e86a5a 5fa7a0 ffc65c"); for (let i = 0; i < 4; i++) rect(x + 3 + i * 4, y + 7, 3, 2 + (i % 2), cl[(i + n) % 4]); rect(x + 2, y + 6, 17, 1, m[1]); }
    }
    /* street level */
    const sy = by - 9;
    rect(x, sy - 2, fw, 1, m[3]);
    if (kind === 3) { rect(x + 2, sy + 2, fw - 4, 6, LIT[1]); for (let i = 0; i < fw - 4; i += 5) rect(x + 2 + i, sy + 2, 1, 6, m[0]); for (let i = 0; i < fw - 2; i++) rect(x + 1 + i, sy, 1, 2 + ((i >> 1) % 2), i % 4 < 2 ? c("d9504a") : c("fff0c8")); lamps.push(R(x + fw / 2), sy + 4); }
    else for (let i = 0; i * 10 + 7 < fw; i++) { const dxx = x + 3 + i * 10; arch(dxx - 1, by, 7, 9, m[3]); arch(dxx, by, 5, 8, hash(n, i, 63) < 0.3 ? LIT[2] : PANE); }
    if (kind === 2) for (let j = top + 2; j < by; j += 5) { rect(x, j, 3, 2, m[3]); rect(x + fw - 3, j, 3, 2, m[3]); }
    /* roof */
    if (kind === 4) { /* terrace with plants and a parasol */
      rect(x - 1, top - 3, fw + 1, 3, m[3]); rect(x + fw, top - 3, side + 1, 3, m[5]); for (let i = 1; i < w - 4; i += 5) bush(x + i + 1, top - 4, 2);
      const px = x + R(w * 0.45); rect(px, top - 11, 1, 8, m[1]); for (let j = 0; j < 3; j++) for (let i = -6 + j * 2; i <= 6 - j * 2; i++) put(px + i, top - 9 - j, (i + 12) % 4 < 2 ? c("fff0c8") : c("e86a5a"));
    } else {
      const rh = 5 + (n % 3);
      rect(x - 2, top, w + 4, 1, m[0]);
      for (let j = 0; j < rh; j++) {
        const a = x - 2 + R(j * 1.1), b = x + fw + R(j * 0.2), e = x + w + 2 - R(j * 1.1), y = top - 1 - j;
        rect(a, y, b - a, 1, ROOF[j === rh - 1 ? 4 : j === 0 ? 3 : 2]); rect(b, y, e - b, 1, ROOF[j === rh - 1 ? 5 : 4]);
        if (j > 0 && j < rh - 1) for (let i = a + 1 + (j % 2) * 2; i < b - 1; i += 4) put(i, y, ROOF[1]);
      }
      for (let i = x - 2; i < x + w + 2; i += 3) put(i, top - 1, i > x + fw ? ROOF[5] : ROOF[4]);
      if (h0 > 0.3) { const px = x + R(w * (0.2 + h0 * 0.4)), y = top - rh; rect(px, y - 4, 4, 6, m[1]); rect(px + 4, y - 4, 2, 6, m[4]); rect(px - 1, y - 5, 8, 1, ROOF[4]); rect(px, y - 6, 6, 1, ROOF[2]); if (n % 4 === 1) smoke.push([px + 1, y - 7]); }
      if (h0 < 0.22) { const px = x + 5, y = top - rh; rect(px, y - 8, 1, 8, INK); rect(px - 2, y - 8, 5, 1, INK); rect(px - 1, y - 6, 3, 1, INK); }
    }
  }
  /* widths and heights chosen by hand: tall next to low, never two alike side by side */
  const PLAN: [w: number, h: number, kind: number][] = [[26, 36, 0], [34, 44, 1], [20, 33, 0], [38, 40, 2], [24, 50, 0], [30, 34, 3], [22, 43, 1], [40, 37, 2], [27, 46, 0], [21, 32, 4], [33, 42, 0], [25, 37, 3], [36, 47, 2], [23, 35, 0], [30, 41, 1], [20, 48, 0], [35, 36, 4], [28, 43, 0], [24, 33, 3], [32, 45, 1], [26, 38, 0], [37, 41, 2]];
  for (let x = left - 14, n = 0; x < W + 6; n++) { const [w, h, k] = PLAN[n % PLAN.length], f = wide ? 0.55 + S * 0.45 : 0.62 + S * 0.25, ww = R(w * f); house(n, x, ww, R(h * f * (wide ? 0.86 : 0.8)), k); x += ww; }

  /* embankment: coping, courses of stone, lamps and a flight of steps */
  const wt = bank - R(4 * S), wb = bank + R(7 * S);
  for (let x = left - 20; x < W; x++) for (let y = wt; y < wb; y++) { const j = y - wt, sun = x > W * 0.7; put(x, y, j === 0 ? STONE[sun ? 5 : 4] : j === 1 ? STONE[3] : j === 2 ? STONE[0] : (j - 3) % 4 === 3 || (x + ((j - 3) >> 2) * 5) % 10 === 0 ? STONE[1] : j > (wb - wt) * 0.72 ? c("2a2b45") : STONE[2]); }
  for (let x = wide ? R(W * 0.45) : left + 22; x < W; x += R(47 * S)) { rect(x, wt - 11, 1, 11, INK); rect(x - 1, wt - 1, 3, 1, INK); rect(x - 2, wt - 12, 5, 1, INK); rect(x - 1, wt - 15, 3, 3, LIT[0]); rect(x - 1, wt - 16, 3, 1, INK); lamps.push(x, wt - 14); }
  if (wide) { const x = R(W * 0.655); for (let i = 0; i < 9; i++) { rect(x + i * 3, wt + 2 + i, 3, 1, STONE[4]); rect(x + i * 3, wt + 3 + i, 3, wb - wt - 3 - i, STONE[1]); } }

  /* ================= Ponte Vecchio ================= */
  function bridge(x0: number, w: number) {
    const deck = bank + R(15 * S), foot = deck + R(24 * S), span = w / 3;
    for (let i = 0; i < w; i++) {
      const u = ((i % span) / span) * 2 - 1, open = Math.abs(u) < 0.84, lift = open ? Math.sqrt(1 - (u / 0.84) ** 2) * 19 * S : 0, under = foot - lift;
      for (let y = deck; y < foot; y++) {
        const j = y - deck; if (open && y > under) continue;
        const ring = open && y > under - 3, edge = open && y > under - 1;
        put(x0 + i, y, j === 0 ? STONE[5] : j === 1 ? STONE[3] : edge ? STONE[1] : ring ? (Math.floor(Math.atan2(y - foot, i % span - span / 2) * 13) % 2 ? STONE[4] : STONE[3]) : j === 2 ? STONE[0] : (j - 3) % 4 === 3 || (i + ((j - 3) >> 2) * 4) % 9 === 0 ? STONE[1] : STONE[2]);
      }
      /* the pier's pointed foot, lit on its right side */
      if (!open) for (let y = foot - R(9 * S); y < foot + 2; y++) put(x0 + i, y, u > 0.92 || u < -0.94 ? STONE[4] : u > 0 ? STONE[2] : STONE[3]);
    }
    const mid = [w * 0.435, w * 0.565], up = R(20 * S), W3 = [15, 12, 18, 13, 16, 11, 17, 14], shop = [OCHRE, SIENNA, CREAM, ROSE, OCHRE, PLUM, CREAM, SIENNA];
    for (let i = 0, k = 0; i < w; k++) {
      const X = R(x0 + i);
      if (i >= mid[0] && i < mid[1]) { /* the open middle: three arches full of sunset, and people looking out */
        const n = R(mid[1] - mid[0]), bay = Math.floor(n / 3);
        rect(X, deck - up, n + 1, up, CREAM[2]); rect(X, deck - up, n + 1, 1, CREAM[4]);
        for (let b = 0; b < 3; b++) { arch(X + b * bay + 1, deck - 1, bay - 1, up - 4, CREAM[4]); arch(X + b * bay + 2, deck - 1, bay - 3, up - 5, SKY[11]); rect(X + b * bay + 2, deck - 5, bay - 3, 4, SKY[9]); }
        rect(X, deck - 3, n + 1, 1, CREAM[4]);
        for (const p of [4, 7, bay + 6, bay * 2 + 5]) { rect(X + p, deck - 8, 3, 4, p % 2 ? c("1f5a63") : c("5a2c46")); rect(X + p + 1, deck - 10, 2, 2, STONE[0]); }
        rect(X + 2, deck - 4, n - 3, 3, CREAM[2]); rect(X + 2, deck - 4, n - 3, 1, CREAM[4]);
        i += n; continue;
      }
      let n = R(W3[k % 8] * S); if (i < mid[0] && i + n > mid[0] - 5) n = R(mid[0] - i) + 1; if (i + n > w - 6) n = w - i;
      const m = shop[k % 8], h = up - (k * 5) % 6, drop = 1 + (k * 3) % 4, s2 = 2;
      rect(X, deck - h, n - s2, h + drop, m[2]); rect(X + n - s2, deck - h, s2, h + drop, m[4]); rect(X, deck - h, 1, h + drop, m[1]); rect(X, deck + drop - 3, n - s2, 3, m[1]);
      /* the overhanging back rooms and their wooden struts */
      rect(X, deck - R(h * 0.5), n, 1, m[4]); rect(X, deck - R(h * 0.5) + 1, n, 1, m[0]);
      for (let q = 1; q < n - 1; q += 4) { put(X + q, deck + drop, STONE[0]); put(X + q, deck + drop + 1, STONE[0]); put(X + q + 1, deck + drop + 1, STONE[1]); put(X + q + 1, deck + drop + 2, STONE[0]); }
      for (let q = 2; q < n - 5; q += 6) { const s = hash(k, q, 92); pane(X + q, deck - R(h * 0.5) + 3, 3, 4, s * 0.62); rect(X + q - 1, deck - R(h * 0.5) + 7, 5, 1, m[4]); if (s > 0.4) rect(X + q - 1, deck - R(h * 0.5) + 3, 1, 4, GREEN[2]); rect(X + q, deck - h + 3, 2, 3, s > 0.6 ? LIT[2] : PANE); }
      rect(X - 1, deck - h - 1, n + 1, 1, ROOF[4]); rect(X - 1, deck - h - 2, n + 1, 1, ROOF[2]); for (let q = 0; q < n; q += 3) put(X + q, deck - h - 2, ROOF[1]);
      i += n;
    }
    /* Vasari's corridor, a plain cream gallery running over the shops */
    const ct = deck - up - R(11 * S), chh = R(10 * S);
    rect(x0, ct, w, chh, CREAM[2]); rect(x0, ct + chh - 2, w, 1, CREAM[3]); rect(x0, ct + chh - 1, w, 1, CREAM[0]); strokes(R(x0), ct + 1, w, chh - 3, CREAM[1], 2.5, 95); rect(x0 + w - 3, ct, 3, chh, CREAM[4]);
    for (let i = 7; i < w - 6; i += 13) { rect(x0 + i - 1, ct + 2, 5, 5, CREAM[3]); pane(x0 + i, ct + 3, 3, 3, hash(i, 4, 93)); }
    for (let j = 0; j < 4; j++) { rect(x0, ct - 1 - j, w + 1 - j, 1, ROOF[j === 3 ? 5 : j === 0 ? 4 : 2]); if (j === 1 || j === 2) for (let i = j * 2; i < w; i += 4) put(x0 + i, ct - 1 - j, ROOF[1]); }
  }
  if (wide) bridge(-7, R(W * 0.42));

  /* ================= our side of the river ================= */
  const seat: [number, number] = [R(W * (wide ? 0.79 : 0.6)), H - R(wide ? 34 : 30)];
  for (let x = seat[0] + 5; x < W; x++) for (let y = seat[1]; y < H; y++) { const j = y - seat[1]; put(x, y, j === 0 ? c("e8905e") : j === 1 ? c("70475a") : j === 2 ? c("3b2b45") : j === 3 ? c("150f22") : (j - 4) % 7 === 6 || (x + ((j - 4) / 7 | 0) * 8) % 17 === 0 ? c("150f22") : c("251c35")); }
  rect(seat[0] + 4, seat[1], 1, H, c("8a5560"));

  /* soft light round every lamp, in three clear steps */
  for (let n = 0; n < lamps.length; n += 2) for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const d = Math.hypot(i, j), x = lamps[n] + i, y = lamps[n + 1] + j, k = d < 2.6 ? 0 : d < 5.2 ? 0.26 : d < 8.6 ? 0.12 : 0; if (k && x >= 0 && x < W && y >= 0 && y < bank + 6 && built[y * W + x]) base[y * W + x] = mix(base[y * W + x], c("ffb45a"), k); }

  /* reflections fold where the water starts in each column */
  const line = new Int16Array(W);
  for (let x = 0; x < W; x++) { let y = Math.min(H - 1, bank + R(46 * S)); while (y > 0 && !built[y * W + x]) y--; if (x > seat[0] && y >= seat[1] - 1) y = wb - 1; line[x] = Math.max(bank, y + 1); }
  return { W, H, bank, S, wide, base, built, sky, clouds, line, lights, stars, smoke, lamps, sunX, sunR, seat };
}

/* ================= sprites ================= */
const CODER = [
  ".........hhhhh....",
  "........hhhhhhh...",
  "........hhhhhhhh..",
  ".......sshhhkkhh..",
  ".......csshhkkhR..",
  ".......csssskkhR..",
  "........cssshh....",
  "..........sjjjR...",
  ".........jjjjjjR..",
  "........tjjjjjjjR.",
  "..g....tjjjjjjjjR.",
  "..gl..tjjJjjjjjjR.",
  "..gl.sjjJjjjjjjjR.",
  "...gl.ss.jjjjjjjR.",
  "...gllllllljjjjjR.",
  "..pppppppppjjjjjR.",
  ".pppppppppppppppR.",
  ".PPPppppppppppPP..",
  ".pppp.............",
  ".pppp.............",
  ".pppp.............",
  ".pppp.............",
  "wwwww.............",
  "wwwwww............",
];
const CODER_C: Record<string, number> = { h: c("2b1c2e"), s: c("d98d72"), c: c("9fe6d6"), k: c("ffb43a"), j: c("1f5a63"), J: c("17434d"), t: c("5fc9bd"), R: c("ffb26a"), g: c("b9fff0"), l: c("7f8fa0"), p: c("2a2745"), P: c("1c1a33"), w: c("f1dcc0") };
const CAT = [
  "k..k......",
  "kkkkR.....",
  "kekkR.....",
  "kkkkR.....",
  ".kkkkR....",
  ".kkkkkR...",
  ".kkkkkR...",
  ".kkkkkkR..",
  ".kkkkkkR..",
  ".k.kkkkkkk",
];
const CAT_C: Record<string, number> = { k: c("1a1226"), R: c("ffb26a"), e: c("ffd77e") };
const BOAT = [
  "..........hh..............",
  ".........hhhh...p.........",
  "..........ss....p.........",
  ".........www...p..........",
  "........wwwwwssp..........",
  "........wwwwssp...........",
  ".........www..p...........",
  ".........dd..p............",
  "b........dd..p..........bb",
  "bb.......dd.p......l...bbb",
  "bbbbbbbbbbbbbbbbbbbbbbbbb.",
  ".rrrrrrrrrrrrrrrrrrrrrrrr.",
  "..bbbbbbbbbbbbbbbbbbbbbb..",
];
const BOAT_C: Record<string, number> = { h: c("e8b36a"), s: c("c9806c"), w: c("fff0d0"), d: c("2a2745"), p: c("8a5b52"), b: c("4a2b41"), r: c("c2514a"), l: c("fff0bd") };

/** Everything that moves. `out` is the picture as packed RGBA. */
const skies = new WeakMap<Scene, { key: string; px: Uint32Array }>();
export function frame(s: Scene, out: Uint32Array, t: number) {
  const { W, H, bank, base, built, sky, clouds, line, sunX, sunR, seat, S } = s;
  /* sky and drifting clouds */
  const off = clouds.map((k) => Math.floor(t * k.speed)), key = off.join(), held = skies.get(s);
  if (held?.key === key) out.set(held.px);
  else for (let y = 0; y < bank; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (built[i]) { out[i] = base[i]; continue; }
    let v = sky[i], d = 0;
    for (let n = 0; n < 2; n++) { const k = clouds[n], q = k.px[y * k.w + ((((x - off[n]) % k.w) + k.w) % k.w)]; if (q) d = q; }
    if (d) { const calm = x < W * 0.44 && y < bank * 0.78, high = y < bank * 0.34; v = v >= 13 ? 12 : clamp(v + (calm ? (d > 2 ? 2 : 1) : high ? (d + 1) >> 1 : d), 0, 13); }
    out[i] = SKY[v];
  }
  if (held?.key !== key) skies.set(s, { key, px: out.slice(0, bank * W) });
  for (const [i, k] of s.stars) if (!built[i] && out[i] === SKY[sky[i]] && Math.sin(t * (0.5 + k * 1.5) + k * 40) > -0.6) out[i] = k > 0.8 ? SKY[14] : k > 0.4 ? SKY[8] : SKY[6];
  for (const [i, k] of s.lights) if (Math.sin(t * 0.25 + k) < -0.96 && LIT.includes(out[i])) out[i] = PANE;

  /* smoke from a few chimneys */
  for (const [x0, y0] of s.smoke) for (let n = 0; n < 6; n++) { const q = (t * 0.16 + n / 6) % 1, x = R(x0 + q * 9 + Math.sin(q * 7 + n) * 1.5), y = R(y0 - q * 22), z = q < 0.25 ? 1 : q < 0.7 ? 2 : 1; for (let j = 0; j < z; j++) for (let i = 0; i < z + 1; i++) { const p = (y - j) * W + x + i; if (x + i < W && y - j > 0) out[p] = mix(out[p], SKY[9], 0.55 - q * 0.45); } }

  /* a few swifts */
  for (let n = 0; n < 7; n++) { const u = ((t * 0.012 + 0.35 + n * 0.018 + hash(n, 1, 9) * 0.03) % 1.2) - 0.1, x = R(W * (1 - u)), y = R(bank * (0.34 + hash(n, 2, 9) * 0.09) + Math.sin(t * 0.6 + n) * 3), f = Math.floor(t * 5 + n * 1.7) % 4; for (const [i, j] of f === 0 ? [[-2, -1], [-1, 0], [0, 0], [1, 0], [2, -1]] : f === 2 ? [[-2, 1], [-1, 0], [0, 0], [1, 0], [2, 1]] : [[-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0]]) if (x + i >= 0 && x + i < W && !built[(y + j) * W + x + i]) out[(y + j) * W + x + i] = SKY[3]; }

  /* the Arno: sky colour, the mirrored city swaying row by row, then a few long glints */
  for (let y = bank; y < H; y++) {
    const deep = (y - bank) / (H - bank), sway = Math.sin(y * 0.55 + t * 1.5) * (0.5 + deep * 1.8) + Math.sin(y * 0.23 - t * 0.8) * (0.4 + deep * 2.2);
    const len = 16 + deep * 44, drift = t * (2 + deep * 4) * ((y & 2) - 1) + hash(y, 1, 14) * 90, tick = Math.floor(t * 2.5);
    let cell = -1e9, glint = 0, from0 = 0, to0 = 0, step = -1e9, wob = 0;
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (built[i]) { out[i] = base[i]; continue; }
      const sx = clamp(x + R(sway), 0, W - 1), near = Math.abs(x - sunX) / W, from = line[x];
      let k = WATER[clamp(Math.floor(6.6 - deep * 5.2 - near * 2.4), 1, 6)];
      const my = from - 1 - R((y - from) * 1.7), m = my * W + sx;
      if (my > 0 && built[m]) k = mix(base[m], DEPTH, (from > bank + 9 * S ? 0.62 : 0.42) + deep * 0.28);
      const p = (x + drift) / len, cl = Math.floor(p);
      if (cl !== cell) { cell = cl; glint = hash(cl, y, 15); from0 = hash(cl, y, 18) * 0.5; to0 = from0 + 0.2 + hash(cl, y, 19) * 0.4; }
      if (glint > 0.74 && p - cl > from0 && p - cl < to0) k = glint > 0.95 ? mix(k, WATER[7], 0.5) : mix(k, WATER[4], 0.5);
      /* the sun's road */
      const road = Math.abs(x + sway - sunX) / (sunR * (0.55 + deep * 1.3));
      if (road < 1.15) {
        const st = Math.floor((x + drift) / (6 + deep * 12)); if (st !== step) { step = st; wob = hash(st, y * 7 + (tick >> 1), 16); }
        const e = road + wob * 0.62; if (e < 1.06) k = e < 0.5 ? WATER[9] : e < 0.8 ? WATER[8] : WATER[7];
      }
      out[i] = k;
    }
  }
  /* lamplight trembling on the water */
  for (let n = 0; n < s.lamps.length; n += 2) for (let j = 0; j < 20 * S; j += 1) { const y = line[clamp(s.lamps[n], 0, W - 1)] + 1 + j; if ((j + Math.floor(t * 3)) % 3 === 2) continue; const w = 1 + Math.floor(hash(j, Math.floor(t * 3), n) * 3), x0 = s.lamps[n] - (w >> 1) + R(Math.sin(j * 0.9 + t * 2)); for (let i = 0; i < w; i++) if (y < H && x0 + i >= 0 && x0 + i < W && !built[y * W + x0 + i]) out[y * W + x0 + i] = mix(out[y * W + x0 + i], LIT[2], 0.75 - (j / (20 * S)) * 0.6); }

  const sprite = (rows: string[], C: Record<string, number>, x0: number, y0: number) => rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const k = C[row[i]], x = x0 + i, y = y0 + j; if (k && x >= 0 && x < W && y >= 0 && y < H) out[y * W + x] = k; } });
  const span = W * 0.62, bx = R(W * (s.wide ? 0.44 : 0.02) + (Math.sin(t * 0.035 + 0.4) * 0.5 + 0.5) * span * (s.wide ? 0.45 : 0.6)), by = bank + R((H - bank) * 0.36) + (Math.sin(t * 1.3) > 0.4 ? 1 : 0);
  sprite(BOAT, BOAT_C, bx, by);
  for (let j = 0; j < 6; j++) for (let i = 2 + j; i < 24 - j; i++) if ((j * 5 + i + Math.floor(t * 2)) % 6 < 3) { const p = (by + 13 + j) * W + bx + i; if (by + 13 + j < H && !built[p]) out[p] = mix(out[p], BOAT_C.b, 0.6); }

  /* a developer on the wall, and the cat that owns it */
  sprite(CODER, CODER_C, seat[0], seat[1] - 18);
  const type = Math.floor(t * 6) % 3; if (type) out[(seat[1] - 18 + 13) * W + seat[0] + 5 + type] = CODER_C.s;
  const cx = seat[0] + 25, cy = seat[1] - 10, blink = Math.sin(t * 0.7) > 0.97;
  sprite(CAT, blink ? { ...CAT_C, e: CAT_C.k } : CAT_C, cx, cy);
  for (const [i, j] of Math.sin(t * 1.4) > 0 ? [[10, 9], [11, 8], [11, 7]] : [[10, 9], [11, 9], [12, 8]]) if (cx + i < W) out[(cy + j) * W + cx + i] = CAT_C.k;

  /* the picture breaks up into the page below */
  for (let e = 1; e < 16; e++) for (let x = 0; x < W; x++) if (hash(x >> 1, e >> 1, 21) > (e - 1) / 15) out[(H - e) * W + x] = 0;
}
