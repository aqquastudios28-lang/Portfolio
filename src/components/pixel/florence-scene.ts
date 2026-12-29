import { bayer, hash, noise, ramp, type RGB } from "./engine";

/*
 * Florence at dusk, seen from the river. The city is painted once per size;
 * `frame` then moves the water, the lights, the stars and the rower.
 * The sun is low on the right, so right-hand edges catch the light.
 */
const SKY = ramp("08161c 0c2230 153344 2c4159 51496a 804f6c b2575f dc6c50 f58f4d ffb95f ffdc93");
const HILL_FAR = ramp("5b4a68 7a5069 a55c62");
const HILL = ramp("1f3044 2f3850 4a4059 6d485c");
const TREE = ramp("0f2430 17303a 27414a 6b4650");
const PLASTER = [ramp("231f38 33294a 4b3450 6d4354 a55b56 e98a5b"), ramp("26243c 3a3049 57404f 7d5552 b87557 f4a663"), ramp("201d35 2f2745 452f4d 643a50 97504f dd7850")];
const PLASTER_FAR = ramp("4a3d5c 5d4660 744d62 8f5561 b86a5f f09a62");
const ROOF = ramp("4a2139 6b2c3f 913b43 b94d45 e06f49 ffa257");
const ROOF_FAR = ramp("7b4058 95495a b2575a cb6856 e88553 ffb566");
const MARBLE = ramp("37344f 554a62 7d6472 a88480 d5a88c ffd9a0");
const GREEN = ramp("1f3040 2b3f4a 3d5254 5d6a5e");
const DOME = ramp("5a2438 782f3e 9c3c41 c05042 e27146 ff9f52");
const STONE = ramp("1f1b31 2f2742 473349 694350 a05f55 ef985d");
const WATER = ramp("0a1c26 10303d 1c4351 3a4a60 6f4e64 b0605c ef8f50 ffcb7c");
const GLOW = ramp("ffe9ae ffcf72 ffab4a");
const PANE = ramp("171529 1f1b31")[0];
const SHUTTER = ramp("23444a 1a343d");

export type Scene = {
  W: number; H: number; bank: number; base: Uint8ClampedArray; built: Uint8Array;
  line: Int16Array; lights: [number, number][]; stars: [number, number][]; sunX: number; sunR: number;
};

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

export function build(W: number, H: number): Scene {
  const wide = W > 450;
  const S = wide ? clamp(W / 680, 0.8, 1.2) : W > 300 ? 0.76 : clamp(W / 270, 0.6, 0.9);
  const bank = Math.round(H * (wide ? 0.815 : 0.85));
  const base = new Uint8ClampedArray(W * H * 4), built = new Uint8Array(W * H);
  const lights: [number, number][] = [], stars: [number, number][] = [];
  const sunX = Math.round(W * (wide ? 0.915 : 0.93)), sunR = Math.round(31 * S), sunY = bank - Math.round(56 * S);

  const put = (x: number, y: number, c: RGB, solid = 1) => {
    x = Math.round(x); y = Math.round(y);
    if (x < 0 || x >= W || y < 0 || y >= H) return;
    const i = y * W + x;
    base[i * 4] = c[0]; base[i * 4 + 1] = c[1]; base[i * 4 + 2] = c[2]; base[i * 4 + 3] = 255;
    if (solid) built[i] = 1;
  };
  /* v runs 0..1 along a ramp; neighbouring steps are dithered together */
  const tone = (r: RGB[], v: number, x: number, y: number, d = 0.8) =>
    r[clamp(Math.floor(clamp(v, 0, 0.999) * r.length + (bayer(Math.round(x), Math.round(y)) - 0.5) * d), 0, r.length - 1)];
  const rect = (x: number, y: number, w: number, h: number, c: RGB) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c); };
  const light = (x: number, y: number, s: number) => {
    x = Math.round(x); y = Math.round(y);
    if (x >= 0 && x < W && y >= 0 && y < H) { put(x, y, GLOW[Math.floor(s * 3) % 3]); lights.push([y * W + x, s * 97]); }
  };

  /* ---- sky ---- */
  for (let y = 0; y < bank; y++) for (let x = 0; x < W; x++) {
    const up = y / bank, side = clamp(Math.abs(x - sunX) / (W * (wide ? 0.95 : 1.5))), d = Math.hypot(x - sunX, y - sunY);
    let v = up ** 2.1 * 0.93 * (1 - side * 0.45) + clamp(1 - (d - sunR) / (85 * S)) ** 2 * 0.3;
    /* long flat clouds, lit from below near the horizon */
    const n = noise(x * 0.011, y * 0.075, 61) * 0.62 + noise(x * 0.034, y * 0.17, 63) * 0.38, cut = 0.6 - up * 0.05;
    if (n > cut && up > 0.14) v += clamp((n - cut) * 5) * (0.05 + 0.13 * up);
    if (d < sunR) put(x, y, d > sunR - 2 ? SKY[9] : SKY[10], 0);
    else put(x, y, tone(SKY, clamp(v, 0, 0.94), x, y, 1), 0);
    if (v < 0.2 && n < cut && hash(x, y, 5) > 0.9982) stars.push([y * W + x, hash(x, y, 6)]);
  }

  /* ---- hills: far ridge, then the one with villas and cypresses ---- */
  const far = (x: number) => bank - (24 + 20 * noise(x * 0.012, 3, 41) + 5 * noise(x * 0.05, 8, 42)) * S * (wide ? 1.25 : 1);
  const near = (x: number) => bank - (16 + 22 * noise(x * 0.016 + 4, 5, 43) + 4 * noise(x * 0.07, 2, 44)) * S * (wide ? 1.15 : 1);
  for (let x = 0; x < W; x++) {
    const warm = 1 - clamp(Math.abs(x - sunX) / (W * 0.8));
    for (let y = Math.round(far(x)); y < bank; y++) put(x, y, tone(HILL_FAR, warm * 0.8 + (y - far(x) < 2 ? 0.25 : 0), x, y), 1);
    for (let y = Math.round(near(x)); y < bank; y++) put(x, y, tone(HILL, 0.1 + warm * 0.55 + (y - near(x) < 2 ? 0.2 : 0) + (noise(x * 0.12, y * 0.3, 45) - 0.5) * 0.4, x, y), 1);
  }
  const cypress = (x: number, y: number, h: number) => { for (let j = 0; j < h; j++) { const w = Math.max(0, Math.sin(Math.PI * Math.min(1, (j / h) * 0.86 + 0.06)) * h * 0.17); for (let i = -Math.round(w); i <= Math.round(w); i++) put(x + i, y - h + j, i >= w - 0.6 && w > 1 ? TREE[3] : i < 0 ? TREE[0] : TREE[1]); } };
  for (let i = 0; i < W / 15; i++) {
    const x = hash(i, 1, 51) * W, y = near(x) + 3;
    if (hash(i, 2, 51) < 0.24) { rect(x, y - 6, 11, 7, PLASTER_FAR[3]); rect(x + 9, y - 6, 2, 7, PLASTER_FAR[5]); rect(x - 1, y - 8, 13, 2, ROOF_FAR[3]); light(x + 3, y - 3, hash(i, 4, 51)); cypress(x - 4, y + 2, 13); cypress(x + 15, y + 2, 11); }
    else for (let k = 0; k < 1 + hash(i, 3, 51) * 4; k++) cypress(x + k * 4, y + 3 + hash(i, k, 52) * 3, (8 + hash(k, i, 53) * 8) * (0.7 + S * 0.3));
  }

  /* ---- houses ---- */
  function house(x: number, w: number, h: number, by: number, seed: number, hazy: boolean) {
    const P = hazy ? PLASTER_FAR : PLASTER[Math.floor(hash(seed, 1, 71) * 3)], R = hazy ? ROOF_FAR : ROOF, top = by - h;
    const side = Math.max(1, Math.round(w * 0.13));
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const up = 1 - j / h;
      put(x + i, top + j, i >= w - side ? tone(P, 0.66 + up * 0.3, x + i, top + j) : j < 1 ? P[0] : tone(P, 0.16 + up * 0.3 + (i / w) * 0.12, x + i, top + j));
    }
    /* a tiled roof seen from the eaves, wider at the bottom */
    const rh = Math.round(3 + hash(seed, 2, 71) * 3);
    for (let j = 0; j < rh; j++) { const inset = Math.round((rh - 1 - j) * 1.6) - 1; for (let i = inset; i < w - inset; i++) { const u = i / w; put(x + i, top - rh + j, j === 0 ? R[u > 0.4 ? 5 : 4] : tone(R, 0.18 + u * 0.5 + ((x + i) % 3 === 0 ? -0.14 : 0.05), x + i, top + j, 0.5)); } }
    if (hash(seed, 3, 71) < 0.4) { const cx = x + Math.round(w * (0.25 + hash(seed, 4, 71) * 0.4)); rect(cx, top - rh - 3, 3, 4, P[1]); rect(cx + 2, top - rh - 3, 1, 4, P[4]); rect(cx - 1, top - rh - 4, 5, 1, R[3]); }
    /* windows in rows, some with shutters, some lit */
    const gx = hazy ? 5 : 6, gy = hazy ? 7 : 9, n = Math.max(1, Math.floor((w - side - 3) / gx)), pad = Math.round((w - side - (n - 1) * gx - 2) / 2);
    for (let j = 4; j < h - 5; j += gy) for (let i = 0; i < n; i++) {
      const wx = x + pad + i * gx, wy = top + j, s = hash(wx, wy, seed), ht = hazy ? 2 : 4;
      if (s < 0.3) { for (let a = 0; a < 2; a++) for (let q = 0; q < ht; q++) light(wx + a, wy + q, s * 3.3); }
      else rect(wx, wy, 2, ht, PANE);
      if (!hazy) { if (s > 0.12) { rect(wx - 1, wy, 1, ht, SHUTTER[0]); rect(wx + 2, wy, 1, ht, SHUTTER[1]); } rect(wx - 1, wy + ht, 4, 1, P[4]); }
    }
  }
  function row(from: number, to: number, by: number, lo: number, hi: number, seed: number, hazy: boolean) {
    for (let x = from, k = 0; x < to; k++) {
      const w = Math.round((13 + hash(k, 1, seed) * 17) * (0.55 + S * 0.45)), h = Math.round((lo + hash(k, 2, seed) * (hi - lo)) * S);
      house(Math.round(x), w, h, by, seed * 100 + k, hazy);
      x += w - 1;
    }
  }

  /* ---- landmarks, measured in metres ---- */
  const M = 1.62 * S;
  /** Upright box: shade on the front, light on the right. */
  function shaft(x: number, y: number, w: number, h: number, r: RGB[], v = 0.3) {
    const side = Math.max(1, Math.round(w * 0.16));
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y - h + j, i >= w - side ? tone(r, 0.86, x + i, y - h + j, 0.4) : tone(r, v + (i / w) * 0.18 + (1 - j / h) * 0.1, x + i, y - h + j));
  }
  function arch(x: number, y: number, w: number, h: number, c: RGB) { x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!(j === 0 && w > 2 && (i === 0 || i === w - 1))) put(x + i, y - h + j, c); }

  function duomo(cx: number) {
    const g = bank, drum = g - 54 * M, R = 26 * M, tall = 37 * M;
    /* nave, with its lower aisle in front */
    const nl = Math.round(cx - 86 * M), nw = Math.round(72 * M);
    shaft(nl, g, nw, Math.round(41 * M), MARBLE, 0.2);
    for (let j = 0; j < 5 * M; j++) for (let i = -1; i < nw; i++) put(nl + i, g - 41 * M - j, tone(ROOF, 0.4 + (i / nw) * 0.3 + (i % 3 ? 0.05 : -0.12), i, j, 0.5));
    for (let k = 0; k < 4; k++) { const wx = nl + (9 + k * 17.5) * M, wy = g - 34 * M, r = 2.7 * M; for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i, j); if (d <= r) put(wx + i, wy + j, d > r - 1.2 ? MARBLE[4] : PANE); } }
    shaft(nl, g, nw, Math.round(26 * M), MARBLE, 0.28);
    for (let i = 0; i < nw; i++) { put(nl + i, g - 26 * M, MARBLE[4]); put(nl + i, g - 26 * M - 1, ROOF[3]); put(nl + i, g - 26 * M - 2, ROOF[2]); }
    /* tribunes: the small half domes at the foot of the big one */
    for (const [dx, r, k] of [[-25, 15, 0], [27, 15, 1], [2, 17, 2]] as const) {
      const x = cx + dx * M, w = Math.round(r * 2 * M), by = g - 31 * M;
      shaft(Math.round(x - w / 2), g, w, Math.round(31 * M), MARBLE, 0.24);
      for (let i = 0; i < w; i++) { put(x - w / 2 + i, by, MARBLE[4]); if (i % 3 === 1) put(x - w / 2 + i, by + 1, MARBLE[1]); }
      for (let a = -1; a <= 1; a++) arch(x + a * 8 * M - 1, by + 14 * M, Math.max(2, Math.round(2.4 * M)), Math.round(9 * M), PANE);
      const h = 11 * M;
      for (let y = 0; y < h; y++) { const q = r * 0.9 * M * Math.sqrt(1 - (y / h) ** 2); for (let i = -Math.round(q); i <= q; i++) { const u = i / q; put(x + i, by - 1 - y, [-0.5, 0.5].some((e) => Math.abs(i - e * q) < 0.6) ? MARBLE[u > 0 ? 4 : 3] : tone(DOME, 0.25 + (u > 0.5 ? 0.45 : u > -0.5 ? 0.2 : 0) + k * 0.02, x + i, y, 0.6)); } }
    }
    /* octagonal drum: three faces, each with its round window */
    const faces = [[-1, -0.42, 0.18], [-0.42, 0.42, 0.42], [0.42, 1, 0.78]] as const;
    for (let y = Math.round(drum); y < g - 31 * M; y++) for (let i = -Math.round(R); i <= R; i++) {
      const u = i / R, f = faces.find((q) => u <= q[1]) ?? faces[2], j = y - drum;
      put(cx + i, y, j < 2 ? MARBLE[u > 0.42 ? 5 : 4] : j < 3.5 ? MARBLE[1] : tone(MARBLE, f[2], cx + i, y, 0.6));
    }
    for (const u of [-0.42, 0.42]) for (let y = drum; y < g - 31 * M; y++) put(cx + u * R, y, MARBLE[u > 0 ? 5 : 3]);
    for (const [u, sq] of [[-0.71, 0.62], [0, 1], [0.71, 0.62]]) { const r = 4.4 * M; for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i / sq, j); if (d <= r) put(cx + u * R + i, drum + 11.5 * M + j, d > r * 0.72 ? MARBLE[u > 0 ? 5 : 4] : d > r * 0.55 ? GREEN[1] : PANE); } }
    /* the pointed dome: eight sails, four white ribs in view */
    for (let y = 0; y <= tall; y++) {
      const k = y / tall, r = R * 0.985 * Math.sqrt(1 - (k * 0.985) ** 2.15) + 1.2 * M;
      for (let i = -Math.round(r); i <= Math.round(r); i++) {
        const u = i / r, rib = [-0.985, -0.42, 0.42, 0.985].some((q) => Math.abs(i - q * r) < 0.85 * Math.max(1, S));
        const f = u < -0.42 ? 0.12 + (u + 1) * 0.2 : u < 0.42 ? 0.36 + u * 0.2 : 0.66 + (u - 0.42) * 0.34;
        const holes = Math.abs(u) < 0.045 && [0.24, 0.46, 0.66].some((q) => Math.abs(k - q) < 0.014);
        put(cx + i, drum - 1 - y, holes ? PANE : rib ? MARBLE[u > 0 ? 5 : u > -0.6 ? 4 : 2] : tone(DOME, f + k * 0.07 - (y % 4 === 0 ? 0.09 : 0), cx + i, drum - y, 0.55));
      }
    }
    /* lantern, cone, golden ball and cross */
    const ty = drum - tall, lw = Math.max(5, Math.round(7.4 * M));
    rect(Math.round(cx - lw / 2 - 1), Math.round(ty - 1), lw + 2, 2, MARBLE[5]);
    shaft(Math.round(cx - lw / 2), Math.round(ty), lw, Math.round(10 * M), MARBLE, 0.5);
    for (let i = 1; i < lw - 1; i += 3) arch(cx - lw / 2 + i, ty - 1.5 * M, 1, Math.round(6 * M), PANE);
    rect(Math.round(cx - lw / 2 - 1), Math.round(ty - 10 * M - 1), lw + 2, 1, MARBLE[5]);
    for (let y = 0; y < 7 * M; y++) { const r = (lw / 2) * (1 - y / (7 * M)); for (let i = -Math.round(r); i <= r; i++) put(cx + i, ty - 10 * M - 2 - y, tone(MARBLE, 0.5 + (i / (r + 1)) * 0.4, cx + i, y)); }
    const by = Math.round(ty - 17 * M - 3);
    rect(Math.round(cx) - 1, by - 2, 3, 3, GLOW[1]); put(cx, by - 1, GLOW[0]);
    rect(Math.round(cx), by - 7, 1, 5, GLOW[1]); rect(Math.round(cx) - 1, by - 6, 3, 1, GLOW[1]);
  }

  function campanile(cx: number) {
    const w = Math.round(15 * M), x = Math.round(cx - w / 2), h = Math.round(82 * M), levels = [0, 14, 27, 42, 57, 80];
    shaft(x, bank, w, h, MARBLE, 0.36);
    for (const i of [0, w - 1]) for (let y = 0; y < h; y++) put(x + i, bank - y, MARBLE[i ? 5 : 3]); // corner buttresses
    levels.forEach((m, k) => {
      const y = Math.round(bank - m * M);
      rect(x - 1, y - 1, w + 2, 1, MARBLE[4]); rect(x, y, w, 1, GREEN[2]);
      if (k > 4 || k < 2) return;
      const top = Math.round(bank - levels[k + 1] * M), ht = Math.round((levels[k + 1] - m) * M * 0.6);
      /* pairs of slim windows, then one wide triple window at the top */
      const at = k === 4 ? [0.5] : [0.29, 0.71];
      for (const u of at) { const aw = Math.max(2, Math.round((k === 4 ? 6.5 : 3) * M)), ax = Math.round(x + u * (w - 1) - aw / 2); arch(ax - 1, y - 3, aw + 2, ht + 1, GREEN[1]); arch(ax, y - 3, aw, ht, PANE); for (let q = 1; q < (k === 4 ? 3 : 2); q++) rect(ax + Math.round((aw * q) / (k === 4 ? 3 : 2)), y - 3 - ht + 2, 1, ht - 2, MARBLE[4]); }
      rect(x + 2, top + 3, w - 4, 1, GREEN[2]);
    });
    const t = Math.round(bank - h);
    rect(x - 2, t - 3, w + 4, 3, MARBLE[3]); rect(x + w - 1, t - 3, 3, 3, MARBLE[5]); rect(x - 2, t - 4, w + 4, 1, MARBLE[5]);
    for (let i = -2; i < w + 2; i += 2) put(x + i, t, MARBLE[1]);
    rect(x, t - 6, w, 2, ROOF[3]); rect(x + 3, t - 7, w - 6, 1, ROOF[4]);
  }

  function palazzo(cx: number) {
    const w = Math.round(44 * M), h = Math.round(41 * M), x = Math.round(cx - w / 2), top = bank - h;
    shaft(x, bank, w, h, STONE, 0.34);
    for (let y = top; y < bank; y += 3) for (let i = (y % 2) * 3; i < w - 6; i += 6) put(x + i, y, STONE[1]); // rough stone
    const merlon = (mx: number, my: number, mw: number) => {
      rect(mx, my, mw, 3, STONE[2]); rect(mx + mw - 3, my, 3, 3, STONE[5]);
      for (let i = 0; i < mw; i++) if (i % 4 < 2) { put(mx + i, my + 3, STONE[1]); put(mx + i, my + 4, STONE[0]); } else put(mx + i, my + 3, STONE[4]);
      for (let i = 0; i < mw; i += 4) { rect(mx + i, my - 3, 2, 3, STONE[i > mw * 0.7 ? 5 : 3]); }
    };
    merlon(x - 2, top - 3, w + 4);
    for (const [m, k] of [[29, 0], [17, 1]]) for (let i = 0; i < 6; i++) { const wx = x + (3.6 + i * 6.4) * M, wy = bank - m * M, aw = Math.max(3, Math.round(3 * M)), lit = hash(i, k, 81) < 0.6; arch(wx - 1, wy, aw + 2, Math.round(6.4 * M), STONE[4]); arch(wx, wy, aw, Math.round(5.4 * M), PANE); if (lit) for (let q = 0; q < 4 * M; q++) for (let a = 0; a < aw; a++) if (a !== aw >> 1) light(wx + a, wy - 1 - q, hash(i, k, 82)); }
    /* Arnolfo's tower: shaft, gallery, open belfry, spire */
    const tw = Math.round(8.4 * M), tx = Math.round(x + w * 0.52), tt = Math.round(bank - 71 * M);
    shaft(tx, top - 3, tw, top - 3 - tt, STONE, 0.4);
    for (const m of [50, 60]) arch(tx + tw / 2 - 1, bank - m * M, 2, Math.round(3.4 * M), PANE);
    const cr = 2.2 * M; for (let j = -Math.ceil(cr); j <= cr; j++) for (let i = -Math.ceil(cr); i <= cr; i++) if (Math.hypot(i, j) <= cr) put(tx + tw / 2 + i - 0.5, top - 9 * M + j, GLOW[Math.hypot(i, j) > cr - 1 ? 2 : 0]);
    merlon(tx - 3, tt - 4, tw + 6);
    const bw = Math.round(5.6 * M), bx = Math.round(tx + (tw - bw) / 2), bh = Math.round(9 * M), bt = tt - 7;
    rect(bx, bt - bh, bw, bh, PANE); for (let i = 0; i < bw; i += Math.max(2, Math.round(bw / 3))) rect(bx + i, bt - bh, 1, bh, STONE[4]); rect(bx + bw - 1, bt - bh, 1, bh, STONE[5]);
    rect(bx - 1, bt - bh - 2, bw + 2, 2, STONE[4]);
    for (let y = 0; y < 8 * M; y++) { const r = (bw / 2) * (1 - y / (8 * M)); for (let i = -Math.round(r); i <= r; i++) put(bx + bw / 2 - 0.5 + i, bt - bh - 3 - y, tone(ROOF, 0.4 + (i / (r + 1)) * 0.5, i, y)); }
    rect(Math.round(bx + bw / 2 - 0.5), Math.round(bt - bh - 8 * M - 6), 1, 4, GLOW[1]);
  }

  /** The thin spire of the Badia and other small towers that fill the skyline. */
  function spire(cx: number, h: number, w: number, tip: number) {
    const x = Math.round(cx - w / 2), top = bank - h;
    shaft(x, bank, w, h, PLASTER[1], 0.36);
    for (let k = 0; k < 2; k++) arch(cx - 1, top + 9 + k * 12, 2, 6, PANE);
    rect(x - 1, top - 1, w + 2, 1, PLASTER[1][4]);
    for (let y = 0; y < tip; y++) { const r = (w / 2) * (1 - y / tip); for (let i = -Math.round(r); i <= r; i++) put(cx + i, top - 2 - y, tone(ROOF, 0.35 + (i / (r + 1)) * 0.5, i, y)); }
  }

  /* ---- Ponte Vecchio ---- */
  function bridge(x0: number, w: number) {
    const deck = bank + Math.round(13 * S), foot = deck + Math.round(23 * S), span = w / 3;
    for (let i = 0; i < w; i++) {
      const u = ((i % span) / span) * 2 - 1, open = Math.abs(u) < 0.86, lift = open ? Math.sqrt(1 - (u / 0.86) ** 2) * 18 * S : 0;
      for (let y = deck; y < foot; y++) {
        if (open && y > foot - lift) continue;
        const ring = open && y > foot - lift - 2.5;
        put(x0 + i, y, y === deck ? STONE[4] : ring ? STONE[3] : (Math.floor((y - deck) / 3) * 3 + i) % 7 === 0 ? STONE[0] : tone(STONE, 0.24 + (u > 0.86 ? 0.4 : 0), x0 + i, y));
      }
    }
    /* shops hang over the water on wooden brackets; the middle stays open */
    const mid0 = w * 0.44, mid1 = w * 0.57, up = Math.round(19 * S);
    for (let i = 0, k = 0; i < w; k++) {
      let n = Math.round((9 + hash(k, 1, 91) * 9) * S);
      if (i < mid0 && i + n > mid0) n = Math.round(mid0 - i) || 1;
      if (i >= mid0 && i < mid1) {
        n = Math.round(mid1 - mid0);
        const bay = Math.floor(n / 3);
        for (let q = 0; q < n; q++) for (let y = 0; y < up; y++) { const v = ((q % bay) / bay) * 2 - 1; if (Math.abs(v) > 0.72 || y > up * 0.45 + Math.sqrt(Math.max(0, 1 - (v / 0.72) ** 2)) * up * 0.35) put(x0 + i + q, deck - 1 - y, tone(STONE, 0.5 + (v > 0.7 ? 0.3 : 0), q, y)); }
        i += n; continue;
      }
      const P = PLASTER[Math.floor(hash(k, 2, 91) * 3)], drop = Math.round(hash(k, 3, 91) * 4), h = up - Math.round(hash(k, 4, 91) * 4), x = Math.round(x0 + i);
      for (let y = -drop; y < h; y++) for (let q = 0; q < n; q++) put(x + q, deck - 1 - y, q === n - 1 ? P[5] : tone(P, 0.38 + (y / h) * 0.16 + (q / n) * 0.12, x + q, y));
      for (let q = 1; q < n; q += 4) { put(x + q, deck + drop, STONE[1]); put(x + q, deck + drop + 1, STONE[1]); put(x + q - 1, deck + drop + 2, STONE[0]); }
      for (let q = 2; q < n - 3; q += 5) { const s = hash(k, q, 92); for (let a = 0; a < 2; a++) for (let b = 0; b < 4; b++) if (s < 0.62) light(x + q + a, deck - 4 - b, s); else put(x + q + a, deck - 4 - b, PANE); rect(x + q - 1, deck - 3, 4, 1, P[5]); rect(x + q - 1, deck - 7, 1, 4, SHUTTER[0]); }
      for (let q = -1; q <= n; q++) for (let j = 0; j < 2; j++) put(x + q, deck - 1 - h - j, tone(ROOF, 0.45 + (q / n) * 0.3 + (q % 3 ? 0 : -0.14), q, j, 0.4));
      i += n;
    }
    /* Vasari's corridor along the top */
    const ct = deck - up - Math.round(9 * S);
    for (let i = 0; i < w; i++) {
      for (let y = 0; y < 8 * S; y++) put(x0 + i, ct + y, tone(PLASTER[1], 0.42 + (i / w) * 0.12 - (y === 0 ? 0.3 : 0), x0 + i, y));
      for (let j = 0; j < 3; j++) put(x0 + i, ct - 1 - j, j === 2 ? ROOF[4] : tone(ROOF, 0.42 + (i % 3 ? 0.06 : -0.12) + (i / w) * 0.2, i, j, 0.4));
      if (i % 11 === 5) for (let a = 0; a < 2; a++) for (let b = 0; b < 3; b++) if (hash(i, 3, 93) < 0.55) light(x0 + i + a, ct + 3 + b, hash(i, 4, 93)); else put(x0 + i + a, ct + 3 + b, PANE);
    }
    rect(x0 + w - 1, ct, 1, Math.round(8 * S), PLASTER[1][5]);
  }

  /* ---- put the city together, back to front ---- */
  const left = wide ? Math.round(W * 0.3) : -4, dx = Math.round(W * (wide ? 0.745 : W > 300 ? 0.69 : 0.6));
  row(left, W + 10, bank, 30, 46, 3, true);
  duomo(dx);
  campanile(dx - (wide ? 60 : 56) * M);
  if (wide) { palazzo(W * 0.465); spire(W * 0.955, 52 * S, Math.round(10 * S), Math.round(13 * S)); }
  row(left + 5, W + 10, bank, 22, 36, 12, true);
  row(left - 6, W + 10, bank - Math.round(3 * S), wide ? 17 : 15, wide ? 32 : 27, 7, false);
  /* the embankment, with lamps */
  const wall = Math.round(7 * S);
  for (let x = left - 8; x < W; x++) for (let y = 0; y < wall; y++) put(x, bank - wall + y, y === 0 ? STONE[4] : y === 1 ? STONE[1] : (x + (y >> 1) * 4) % 9 === 0 ? STONE[0] : tone(STONE, 0.3 + (x / W) * 0.18, x, y));
  for (let x = left + 9; x < W; x += Math.round(29 * S)) { rect(x, bank - wall - 8, 1, 8, PANE); for (let a = -1; a < 2; a++) for (let b = 0; b < 2; b++) light(x + a, bank - wall - 10 + b, 0.1); }
  if (wide) bridge(-6, Math.round(W * 0.43));

  /* where the water starts in each column: that is where reflections fold */
  const line = new Int16Array(W);
  for (let x = 0; x < W; x++) { let y = H - 1; while (y > 0 && !built[y * W + x]) y--; line[x] = Math.max(bank, y + 1); }
  return { W, H, bank, base, built, line, lights, stars, sunX, sunR };
}

const BOAT = [
  "........hh..........",
  "........hh....o.....",
  ".......wwww..o......",
  ".......wwwwoo.......",
  "........wwo.........",
  "b......bbbo......bbb",
  "bbbbbbbbbbbbbbbbbbb.",
  ".bbbbbbbbbbbbbbbbb..",
];
const HULL = ramp("8f3a44 f2c08a f4ead2 d9a066");

/** Copies the still picture and adds everything that moves. */
export function frame(s: Scene, out: Uint8ClampedArray, t: number) {
  const { W, H, bank, base, built, line, sunX, sunR } = s;
  out.set(base);
  const put = (i: number, c: RGB) => { out[i * 4] = c[0]; out[i * 4 + 1] = c[1]; out[i * 4 + 2] = c[2]; out[i * 4 + 3] = 255; };
  for (const [i, k] of s.lights) if (Math.sin(t * 0.3 + k) < -0.93) put(i, PANE);
  for (const [i, k] of s.stars) if (Math.sin(t * (0.6 + k * 1.6) + k * 40) > -0.5) put(i, k > 0.75 ? SKY[10] : HILL_FAR[1]);

  for (let y = bank; y < H; y++) {
    const deep = (y - bank) / (H - bank);
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (built[i]) continue;
      const wave = noise(x * (0.036 - deep * 0.016) + t * 0.2, y * 0.46 - t * 0.5, 13), slip = Math.round((wave - 0.5) * (2 + deep * 7));
      const mx = clamp(x + slip, 0, W - 1), from = line[x], my = from - 1 - Math.round((y - from) * 1.25), m = my * W + mx;
      const dith = (bayer(x, y) - 0.5) * 0.9, side = Math.abs(x - sunX) / W;
      let v = 2.9 - deep * 1.9 - side * 1.5 + (wave > 0.62 ? 0.8 : 0);
      const path = 1 - Math.abs(x + slip - sunX) / (sunR * (0.75 + deep * 1.5));
      if (path > 0 && wave > 0.34 + deep * 0.16) v = 4.6 + path * 3 - deep * 0.6;
      let c = WATER[clamp(Math.floor(v + dith), 0, 7)];
      /* the mirrored city shows in the calm bands between ripples */
      if (my > 0 && built[m] && wave < 0.56 && !(path > 0.35 && wave > 0.42)) {
        const r = base[m * 4], g = base[m * 4 + 1], b = base[m * 4 + 2], lit = r > 240 && g > 160 && built[m] && b < 190, q = lit ? 0.8 - deep * 0.3 : 0.52 - deep * 0.2;
        c = [r * q + 6, g * q + 12, b * q + 19];
      }
      put(i, c);
    }
  }

  const bx = Math.round(((t * 6 + W * 0.62) % (W + 60)) - 30), by = bank + Math.round((H - bank) * 0.6), pull = Math.floor(t * 1.4) % 2;
  BOAT.forEach((line_, j) => [...line_].forEach((c, k) => {
    const x = bx + k + (c === "o" ? pull : 0), y = by + j;
    if (c !== "." && x >= 0 && x < W && y < H) put(y * W + x, HULL[c === "b" ? 0 : c === "h" ? 1 : c === "w" ? 2 : 3]);
  }));

  /* the picture breaks up into the page below */
  for (let e = 1; e < 14; e++) for (let x = 0; x < W; x++) if (hash(x >> 1, e >> 1, 21) > (e - 1) / 13) out[((H - e) * W + x) * 4 + 3] = 0;
}
