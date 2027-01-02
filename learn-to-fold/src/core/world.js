// Lays out a zone: ground, wind, things to hit and things to ride. Pure data, built chunk by
// chunk from the zone's seed, so every throw in a zone meets the same world.

import { noise1, rng } from './rng.js';
import { clamp } from './geom.js';

/** Shapes used for collisions, relative to the item's x and y. Soft shapes slow you, solid ones knock you. */
const KINDS = {
  desk: (r) => ({ w: 4.2, h: 2.3, solids: [{ box: [-2.1, 1.95, 2.1, 2.3] }], variant: r.int(0, 2) }),
  books: (r) => ({ n: r.int(3, 6), solids: [], stack: true }),
  globe: () => ({ solids: [{ circle: [0, 1.15, 0.85] }] }),
  planet: (r, z) => ({ hang: true, y: z.ceiling - r.range(3, 7), sway: r.range(0.2, 0.5), variant: r.int(0, 3), solids: [{ circle: [0, 0, 0.8] }] }),
  radiator: () => ({ solids: [], field: true }),
  fan: (r, z) => ({ hang: true, y: z.ceiling - 0.8, solids: [{ box: [-1.5, -0.3, 1.5, 0.1] }], field: true }),
  paperball: (r) => ({ move: { kind: 'lob', period: r.range(3.2, 4.6), height: r.range(7, 10), reach: 5, phase: r() }, solids: [{ circle: [0, 0, 0.45] }], tough: 0.5 }),
  tree: (r) => {
    const h = r.range(5.5, 10), w = r.range(2, 3.1);
    return { h, w, variant: r.int(0, 3), solids: [{ box: [-0.28, 0, 0.28, h - w * 0.6] }], soft: [{ circle: [0, h, w * 0.9] }] };
  },
  lamp: () => ({ solids: [{ box: [-0.1, 0, 0.1, 5.2] }, { circle: [0, 5.6, 0.45] }] }),
  bench: () => ({ solids: [{ box: [-1.3, 0.7, 1.3, 1.0] }] }),
  kite: (r) => ({ y: r.range(9, 17), move: { kind: 'bob', period: r.range(3, 5), height: 1.6, reach: 1.2, phase: r() }, variant: r.int(0, 2), solids: [{ circle: [0, 0, 0.9] }], tough: 0.5 }),
  crane: (r) => ({ y: r.range(7, 20), move: { kind: 'bob', period: r.range(5, 8), height: 1.4, reach: 5, phase: r() }, variant: r.int(0, 2), solids: [{ circle: [0, 0, 0.6] }], tough: 0.6 }),
  lawn: () => ({ solids: [], field: true }),
  pond: () => ({ solids: [], field: true, wet: true }),
  pine: (r) => {
    const h = r.range(4, 8.5);
    return { h, variant: r.int(0, 2), solids: [], soft: [{ circle: [0, h * 0.4, h * 0.26] }, { circle: [0, h * 0.72, h * 0.15] }] };
  },
  eagle: (r) => ({ lift0: r.range(10, 26), move: { kind: 'bob', period: r.range(6, 9), height: 2.4, reach: 9, phase: r() }, solids: [{ circle: [0, 0, 0.9] }] }),
  raincloud: (r) => ({ lift0: r.range(17, 27), rain: true, solids: [], soft: [{ circle: [-1.6, 0, 1.3] }, { circle: [0, 0.4, 1.7] }, { circle: [1.7, 0, 1.3] }], field: true }),
  cablecar: (r) => ({ lift0: r.range(13, 19), move: { kind: 'bob', period: 11, height: 0.3, reach: 12, phase: r() }, solids: [{ box: [-1.3, -1.2, 1.3, 0.9] }] }),
  updraft: () => ({ solids: [], field: true }),
};

export function makeWorld(zone) {
  const chunks = new Map();
  const T = zone.terrain;

  const ground = (x) => {
    if (T.kind === 'rolling') return T.height * (Math.sin(x / T.length * 2 * Math.PI) * 0.5 + 0.5) * clamp(x / 30, 0, 1);
    if (T.kind === 'ridges') {
      const ridge = Math.abs(noise1(x / T.length, 3)) * T.height + Math.abs(noise1(x / (T.length * 0.37), 9)) * T.height * 0.35;
      const cliff = T.cliff * (1 - smooth(x / 26));
      return Math.max(cliff, ridge * smooth((x - 20) / 60));
    }
    return 0;
  };
  const slope = (x) => (ground(x + 0.5) - ground(x - 0.5));

  function chunk(i) {
    if (chunks.has(i)) return chunks.get(i);
    const r = rng(zone.seed * 7919 + i * 104729);
    const items = [], stars = [];
    const size = zone.chunk, x0 = i * size;
    const takenBy = [];
    for (const s of zone.spawn) {
      const n = Math.floor(s.per) + (r.chance(s.per % 1) ? 1 : 0);
      for (let k = 0; k < n; k++) {
        const x = x0 + r.range(1, size - 1);
        const seedless = r();
        if (x < (['tree', 'kite', 'pine', 'planet'].includes(s.kind) ? 30 : 15)) continue;
        if (s.kind === 'stars') { addStars(stars, x, r, zone, ground); continue; }
        if (s.gap && takenBy.some((t) => Math.abs(t - x) < s.gap)) continue;
        const it = { kind: s.kind, x, id: `${i}:${items.length}`, seed: seedless, ...KINDS[s.kind](r, zone) };
        if (s.gap) takenBy.push(x);
        const g = ground(x);
        it.y = it.lift0 !== undefined ? g + it.lift0 : it.y ?? g;
        if (it.stack) {
          const h = it.n * 0.36, onDesk = items.find((d) => d.kind === 'desk' && Math.abs(d.x - x) < 1.2);
          if (onDesk) it.y = 2.3;
          it.solids = [{ box: [-0.75, 0, 0.75, h] }];
        }
        if (it.field) it.air = { lift: s.lift, width: s.width, top: (s.top ?? 0) + g, bottom: g };
        if (it.rain) it.air = { lift: s.lift, width: s.width, top: it.y, bottom: g };
        items.push(it);
      }
    }
    const out = { i, x0, size, items, stars };
    chunks.set(i, out);
    return out;
  }

  /** Where a moving item is at time t. */
  const where = (it, t) => {
    const m = it.move;
    if (!m) return [it.x + (it.sway ? Math.sin(t * 1.3 + it.seed * 6) * it.sway : 0), it.y];
    const a = (t / m.period + m.phase) * Math.PI * 2;
    if (m.kind === 'lob') {
      const u = (t / m.period + m.phase) % 1;
      return [it.x - m.reach / 2 + u * m.reach, 0.5 + 4 * u * (1 - u) * m.height];
    }
    return [it.x + Math.sin(a) * m.reach, it.y + Math.sin(a * 2 + 1) * m.height * 0.5];
  };

  const near = (x, reach = 1) => {
    const c = Math.floor(x / zone.chunk), out = [];
    for (let i = c - reach; i <= c + reach; i++) if (i >= 0) out.push(chunk(i));
    return out;
  };

  /** Air movement at a point. Returns [wx, wy, source], where source names what is moving the air. */
  function wind(x, y, t) {
    const W = zone.wind;
    const high = clamp((y - ground(x)) / 10, 0.25, 1);
    let wx = (W.x + noise1(x / W.gustLength + t * 0.13, zone.seed) * W.gust) * high;
    let wy = noise1(x / (W.gustLength * 0.6) - t * 0.21, zone.seed + 5) * W.gust * 0.35;
    let source = null;
    if (T.kind === 'ridges') {
      const lift = wx * slope(x) * 3.4 * Math.exp(-(y - ground(x)) / 22);
      wy += clamp(lift, -1.6, 5.5);
      if (lift > 0.8) source = 'ridge';
      if (lift < -0.8) source = 'lee';
    }
    for (const c of near(x)) for (const it of c.items) {
      const a = it.air;
      if (!a) continue;
      const d = Math.abs(x - it.x) / a.width;
      if (d > 1.6 || y > a.top + 2 || y < a.bottom - 1) continue;
      const fade = clamp((a.top + 2 - y) / 3, 0, 1);
      const v = a.lift * Math.exp(-d * d * 1.8) * fade;
      wy += v;
      if (Math.abs(v) > 0.6) source = it.kind;
    }
    return [wx, wy, source];
  }

  return { zone, ground, slope, chunk, near, where, wind };
}

const smooth = (t) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

function addStars(stars, x, r, zone, ground) {
  const n = r.int(4, 7), arc = r.range(-2, 3);
  const roof = zone.ceiling ? zone.ceiling - 2 : ground(x) + 20;
  const y0 = r.range(ground(x) + 3.5, roof - 1);
  for (let k = 0; k < n; k++) {
    const u = k / (n - 1);
    const sx = x + k * 1.7;
    stars.push({ x: sx, y: clamp(y0 + Math.sin(u * Math.PI) * arc, ground(sx) + 1.6, roof), id: `${x.toFixed(1)}:${k}` });
  }
}
