// Small 2D geometry kit. Points are [x, y]; transforms are [a, b, c, d, e, f] with
// x' = a·x + c·y + e and y' = b·x + d·y + f. Every function returns new data.

export const EPS = 1e-6;
export const IDENTITY = [1, 0, 0, 1, 0, 0];

export const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
export const scale = (a, k) => [a[0] * k, a[1] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
export const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
export const len = (a) => Math.hypot(a[0], a[1]);
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const unit = (a) => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l];
};

export const apply = (m, p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]];
export const determinant = (m) => m[0] * m[3] - m[1] * m[2];

/** m ∘ n: run n first, then m. */
export const compose = (m, n) => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];

export const invert = (m) => {
  const d = determinant(m);
  const a = m[3] / d, b = -m[1] / d, c = -m[2] / d, e = m[0] / d;
  return [a, b, c, e, -(a * m[4] + c * m[5]), -(b * m[4] + e * m[5])];
};

/** A line is { p, n }: a point on it and a unit normal pointing at the side that moves. */
export const line = (p, n) => ({ p, n: unit(n) });
export const signedDist = (l, q) => dot(sub(q, l.p), l.n);
export const reflectPoint = (l, q) => {
  const d = signedDist(l, q);
  return [q[0] - 2 * d * l.n[0], q[1] - 2 * d * l.n[1]];
};
export const reflection = (l) => {
  const [x, y] = l.n;
  const k = 2 * dot(l.p, l.n);
  return [1 - 2 * x * x, -2 * x * y, -2 * x * y, 1 - 2 * y * y, k * x, k * y];
};
export const rotation = (rad) => [Math.cos(rad), Math.sin(rad), -Math.sin(rad), Math.cos(rad), 0, 0];

/** The fold that carries a onto b is their perpendicular bisector, with a on the moving side. */
export const bisector = (a, b) => line(lerp(a, b, 0.5), sub(a, b));

export const area = (poly) => {
  let s = 0;
  for (let i = 0; i < poly.length; i++) s += cross(poly[i], poly[(i + 1) % poly.length]);
  return Math.abs(s) / 2;
};

export const centroid = (poly) => {
  let s = 0, x = 0, y = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const c = cross(a, b);
    s += c;
    x += (a[0] + b[0]) * c;
    y += (a[1] + b[1]) * c;
  }
  return Math.abs(s) < EPS ? poly[0] : [x / (3 * s), y / (3 * s)];
};

/**
 * Cut a convex polygon using one signed distance per vertex.
 * Returns the two sides, plus the cut segment when the line really crosses it.
 */
export function splitByDistance(poly, d) {
  const neg = [], pos = [], cut = [];
  for (let i = 0; i < poly.length; i++) {
    const j = (i + 1) % poly.length;
    const a = poly[i], da = Math.abs(d[i]) < 1e-5 ? 0 : d[i];
    const db = Math.abs(d[j]) < 1e-5 ? 0 : d[j];
    if (da <= 0) neg.push(a);
    if (da >= 0) pos.push(a);
    if (da === 0) cut.push(a);
    if ((da < 0 && db > 0) || (da > 0 && db < 0)) {
      const m = lerp(a, poly[j], da / (da - db));
      neg.push(m);
      pos.push(m);
      cut.push(m);
    }
  }
  const ok = (p) => p.length >= 3 && area(p) > 1e-4;
  return { neg: ok(neg) ? neg : null, pos: ok(pos) ? pos : null, cut: cut.length === 2 ? cut : null };
}

export const contains = (poly, q, slack = 1e-6) => {
  let sign = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const c = cross(sub(b, a), sub(q, a)) / (dist(a, b) || 1);
    if (Math.abs(c) <= slack) continue;
    if (sign && Math.sign(c) !== sign) return false;
    sign = Math.sign(c);
  }
  return true;
};

/** Separating-axis test for convex polygons. Touching edges do not count as overlap. */
export function overlaps(a, b, slack = 0.01) {
  for (const [p, q] of [[a, b], [b, a]]) {
    for (let i = 0; i < p.length; i++) {
      const e = sub(p[(i + 1) % p.length], p[i]);
      if (len(e) < EPS) continue;
      const n = unit([-e[1], e[0]]);
      let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
      for (const v of p) { const k = dot(v, n); a0 = Math.min(a0, k); a1 = Math.max(a1, k); }
      for (const v of q) { const k = dot(v, n); b0 = Math.min(b0, k); b1 = Math.max(b1, k); }
      if (a1 <= b0 + slack || b1 <= a0 + slack) return false;
    }
  }
  return true;
}

/** Do two polygons share a stretch of edge? Copes with one long edge meeting several short ones. */
export function shareEdge(a, b) {
  for (let i = 0; i < a.length; i++) {
    const p = a[i], q = a[(i + 1) % a.length];
    const l = dist(p, q);
    if (l < EPS) continue;
    const u = unit(sub(q, p));
    for (let j = 0; j < b.length; j++) {
      const r = b[j], s = b[(j + 1) % b.length];
      if (Math.abs(cross(u, sub(r, p))) > 1e-4 || Math.abs(cross(u, sub(s, p))) > 1e-4) continue;
      const t0 = dot(u, sub(r, p)), t1 = dot(u, sub(s, p));
      if (Math.min(l, Math.max(t0, t1)) - Math.max(0, Math.min(t0, t1)) > 0.05) return true; // shorter is rounding at a shared corner
    }
  }
  return false;
}

export const bounds = (polys) => {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const poly of polys) for (const [x, y] of poly) {
    x0 = Math.min(x0, x); x1 = Math.max(x1, x);
    y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
};
