/** Small seeded generator, so a zone is laid out the same way every time. */
export function rng(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.range = (lo, hi) => lo + (hi - lo) * next();
  next.int = (lo, hi) => Math.floor(next.range(lo, hi + 1));
  next.pick = (list) => list[Math.floor(next() * list.length)];
  next.chance = (p) => next() < p;
  return next;
}

/** Smooth 1D noise in -1..1. */
export function noise1(x, seed = 0) {
  const i = Math.floor(x), f = x - i, s = f * f * (3 - 2 * f);
  const h = (n) => {
    const v = Math.sin((n + seed * 17.13) * 127.1) * 43758.5453;
    return (v - Math.floor(v)) * 2 - 1;
  };
  return h(i) * (1 - s) + h(i + 1) * s;
}
