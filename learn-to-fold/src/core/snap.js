// Turns a rough drag into the fold a careful hand would make.
//
// The player grabs the paper at P and drags it to Q. The raw fold is the bisector of P and Q.
// We also collect every "nice" fold (edge onto edge, corner onto corner, a mirror of an earlier
// fold, a line through two landmarks) and take the one whose result lands closest to the cursor.

import { apply, bisector, dist, dot, line, reflectPoint, scale, signedDist, sub, unit, add, cross, len } from './geom.js';
import { placed } from './paper.js';

const key = (p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`;

/** Corners, crease ends and the sheet's centre line, in folded coordinates. */
export function landmarks(sheet) {
  const points = new Map(), lines = [];
  const addLine = (a, b, kind) => {
    if (dist(a, b) < 0.5) return;
    const n = unit([-(b[1] - a[1]), b[0] - a[0]]);
    const c = dot(a, n);
    const same = lines.find((l) => Math.abs(Math.abs(dot(l.n, n)) - 1) < 1e-4 && Math.abs(Math.abs(l.c) - Math.abs(c)) < 0.02
      && Math.sign(l.c * dot(l.n, n) || 1) === Math.sign(c || 1));
    if (same) { same.segs.push([a, b]); return; }
    lines.push({ a, b, n, c, kind, segs: [[a, b]] });
  };
  let top = -Infinity, bottom = Infinity;
  for (const f of sheet.facets) {
    const w = placed(f);
    w.forEach((p, i) => {
      points.set(key(p), p);
      addLine(p, w[(i + 1) % w.length], 'edge');
      top = Math.max(top, p[1]); bottom = Math.min(bottom, p[1]);
    });
  }
  const axis = { a: [0, bottom], b: [0, top], n: [1, 0], c: 0, kind: 'centre', segs: [[[0, bottom], [0, top]]] };
  const pts = [...points.values()];
  for (const p of [[0, top], [0, bottom]]) if (!points.has(key(p))) pts.push(p);
  return { points: pts, lines: [axis, ...lines.filter((l) => !(Math.abs(Math.abs(l.n[0]) - 1) < 1e-4 && Math.abs(l.c) < 0.02))], axis };
}

/** Old creases that have been opened up again still guide new folds. Each scar is [a, b] on the paper. */
export function scarLines(sheet, scars) {
  const out = [];
  for (const s of scars) {
    for (const f of sheet.facets) {
      const a = apply(f.xf, s.a), b = apply(f.xf, s.b);
      if (dist(a, b) > 1) out.push({ a, b, n: unit([-(b[1] - a[1]), b[0] - a[0]]), c: 0, kind: 'crease', segs: [[a, b]] });
      break;
    }
  }
  return out;
}

const facing = (l, p) => (signedDist(l, p) < 0 ? { p: l.p, n: scale(l.n, -1) } : l);

/** Lines that fold line u onto line v. Two when they cross, one when they are parallel. */
function lineOntoLine(u, v) {
  const du = unit(sub(u.b, u.a)), dv = unit(sub(v.b, v.a));
  const k = cross(du, dv);
  if (Math.abs(k) < 1e-4) {
    const m = scale(add(u.a, reflectOnto(u.a, v)), 0.5);
    return [line(m, u.n)];
  }
  const t = cross(sub(v.a, u.a), dv) / k;
  const x = add(u.a, scale(du, t));
  return [line(x, sub(du, dv)), line(x, add(du, dv))];
}
const reflectOnto = (p, v) => {
  const d = dot(sub(p, v.a), v.n);
  return sub(p, scale(v.n, d));
};

/**
 * grab: where the paper was picked up. to: where the cursor is now.
 * Returns { p, n, snap } where snap names the match, or null for a free fold.
 */
export function snapFold(sheet, grab, to, { radius = 0.9, scars = [] } = {}) {
  const raw = bisector(grab, to);
  if (radius <= 0) return { ...raw, snap: null };
  const marks = landmarks(sheet);
  const lines = [...marks.lines, ...scarLines(sheet, scars)];
  let best = null;
  const consider = (l, snap, weight = 1) => {
    const f = facing(l, grab);
    if (Math.abs(signedDist(f, grab)) < 0.3) return;
    const miss = dist(reflectPoint(f, grab), to) * weight;
    if (miss < radius && (!best || miss < best.miss - 1e-6)) best = { p: f.p, n: f.n, snap, miss };
  };

  // A mirror of an earlier fold: how a symmetric plane gets made.
  for (const op of sheet.ops) {
    if (op.t === 'fold') consider(line([-op.p[0], op.p[1]], [-op.n[0], op.n[1]]), 'mirrors the other side', 0.55);
  }
  // Edge onto edge, edge onto centre line, edge onto crease.
  const held = lines.filter((l) => l.segs.some(([a, b]) => pointToSegment(grab, a, b) < 0.25));
  for (const u of held) for (const v of lines) {
    if (u === v) continue;
    const name = v.kind === 'centre' ? 'edge to centre' : v.kind === 'crease' ? 'edge to crease' : 'edge to edge';
    for (const l of lineOntoLine(u, v)) consider(l, name, v.kind === 'centre' ? 0.6 : 0.85);
  }
  // Corner onto corner.
  for (const q of marks.points) if (dist(q, grab) > 0.5) consider(bisector(grab, q), 'corner to corner', 0.7);
  // Straight up, down or across.
  const d = sub(grab, to);
  if (len(d) > 1) {
    if (Math.abs(d[0]) < radius) consider(bisector(grab, [grab[0], to[1]]), 'straight', 1.2);
    if (Math.abs(d[1]) < radius) consider(bisector(grab, [to[0], grab[1]]), 'straight', 1.2);
  }
  // Re-fold an old crease.
  for (const l of lines) if (l.kind === 'crease') consider(line(l.a, l.n), 'old crease', 0.6);
  return best ?? { ...raw, snap: null };
}

export function pointToSegment(q, a, b) {
  const ab = sub(b, a), t = Math.max(0, Math.min(1, dot(sub(q, a), ab) / (dot(ab, ab) || 1)));
  return dist(q, add(a, scale(ab, t)));
}

/** Pull a grab onto the nearest corner, then the nearest edge, so folds start where paper does. */
export function snapGrab(sheet, q, reach = 1.1) {
  const marks = landmarks(sheet);
  let best = null;
  for (const p of marks.points) {
    if (p[0] === 0 && !sheet.facets.some((f) => placed(f).some((v) => dist(v, p) < 0.01))) continue;
    const d = dist(p, q);
    if (d < reach * 1.5 && (!best || d < best.d)) best = { d, p };
  }
  if (best) return best.p;
  for (const l of marks.lines) if (l.kind === 'edge') for (const [a, b] of l.segs) {
    const d = pointToSegment(q, a, b);
    if (d < reach && (!best || d < best.d)) {
      const ab = sub(b, a);
      best = { d, p: add(a, scale(ab, dot(sub(q, a), ab) / dot(ab, ab))) };
    }
  }
  return best ? best.p : q;
}
