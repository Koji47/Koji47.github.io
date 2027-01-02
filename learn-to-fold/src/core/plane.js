// Turns a flat folded sheet into a 3D plane: a valley fold down the middle makes the body,
// then each wing is creased back out from it. Still pure geometry, in centimetres.
// Axes: x right, y towards the nose, z up.

import { apply, area, bounds, centroid, signedDist, splitByDistance } from './geom.js';
import { placed } from './paper.js';

export const DEFAULT_WINGS = {
  keel: 0,
  left: { depth: 2.4, taper: 0, angle: 8 },
  right: { depth: 2.4, taper: 0, angle: 8 },
  tip: { size: 0, angle: 70 },
  tail: 0,
  clip: 0,
};
const BODY_SPREAD = (7 * Math.PI) / 180;
const TAIL_STRIP = 1.3;
const rad = (d) => (d * Math.PI) / 180;

const v3 = {
  mix: (a, ka, b, kb) => [a[0] * ka + b[0] * kb, a[1] * ka + b[1] * kb, a[2] * ka + b[2] * kb],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
};

/**
 * A frame places flat points (u, y) in space: origin + u·eu + y·ey + lift·n.
 * hinge() returns the frame you get by creasing it along a line and bending the far side by `rad`.
 */
export const at = (f, u, y, lift = 0) => [0, 1, 2].map((i) => f.o[i] + u * f.eu[i] + y * f.ey[i] + lift * f.n[i]);
function hinge(f, p, dir, bend) {
  // Rodrigues rotation of the frame's axes about the in-plane direction `dir` through p.
  const k = v3.mix(f.eu, dir[0], f.ey, dir[1]);
  const turn = (v) => {
    const c = Math.cos(bend), s = Math.sin(bend), x = v3.cross(k, v);
    const d = (k[0] * v[0] + k[1] * v[1] + k[2] * v[2]) * (1 - c);
    return [0, 1, 2].map((i) => v[i] * c + x[i] * s + k[i] * d);
  };
  const eu = turn(f.eu), ey = turn(f.ey), n = turn(f.n), pivot = at(f, p[0], p[1]);
  return { eu, ey, n, o: pivot.map((v, i) => v - p[0] * eu[i] - p[1] * ey[i]) };
}

/**
 * pieces: [{ facet, part: 'body'|'wing'|'tip', side: -1|1, flat, poly3, n, level, front }]
 * `poly` stays in paper coordinates so a renderer can map the printed sheet onto it.
 */
export function buildPlane(sheet, wings = DEFAULT_WINGS) {
  const box = bounds(sheet.facets.map(placed));
  const keel = wings.keel ?? 0;
  const pieces = [], folds = [];

  for (const side of [-1, 1]) {
    const w = side < 0 ? wings.left : wings.right;
    const half = side < 0 ? keel - box.x0 : box.x1 - keel;
    const depth = Math.min(w.depth, Math.max(0.4, half - 1));
    const taper = rad(w.taper);
    // (u, y): u is the distance out from the keel.
    const body = {
      o: [0, 0, 0],
      eu: [side * Math.sin(BODY_SPREAD), 0, Math.cos(BODY_SPREAD)],
      ey: [0, 1, 0],
      n: [-side * Math.cos(BODY_SPREAD), 0, Math.sin(BODY_SPREAD)],
    };
    const crease = { p: [depth, box.cy], n: [Math.cos(taper), -Math.sin(taper)] };
    const along = [Math.sin(taper), Math.cos(taper)];
    const wing = hinge(body, crease.p, along, side * (Math.PI / 2 - BODY_SPREAD - rad(w.angle)));
    const tipSize = Math.min(wings.tip?.size ?? 0, Math.max(0, (half - depth) * 0.45));
    const tipLine = { p: [half - tipSize, box.cy], n: crease.n };
    const tip = tipSize > 0 ? hinge(wing, tipLine.p, along, -side * rad(wings.tip.angle)) : null;
    const tailY = box.y0 + TAIL_STRIP;
    const bendTail = (f) => (wings.tail ? hinge(f, [0, tailY], [1, 0], -side * rad(wings.tail)) : f);
    const flap = { wing: bendTail(wing), tip: tip && bendTail(tip) };

    folds.push({ kind: 'wing', side, length: box.h, depth });
    for (const f of sheet.facets) {
      const toU = (q) => [side * (q[0] - keel), q[1]];
      const cut = (poly, l) => splitByDistance(poly, poly.map((p) => signedDist(l, toU(apply(f.xf, p)))));
      const outer = cut(f.poly, { p: [0, 0], n: [1, 0] }).pos;
      if (!outer) continue;
      const put = (poly, frame, part) => {
        if (!poly) return;
        const flat = poly.map((p) => apply(f.xf, p));
        pieces.push({
          poly, part, side, flat, frame, level: f.level, order: f.order, lay: f.lay,
          front: f.xf[0] * f.xf[3] - f.xf[1] * f.xf[2] > 0,
          poly3: flat.map((q) => at(frame, ...toU(q))),
          n: frame.n,
        });
      };
      const a = cut(outer, crease);
      put(a.neg, body, 'body');
      if (!a.pos) continue;
      const b = tip ? cut(a.pos, tipLine) : { neg: a.pos, pos: null };
      for (const [poly, name] of [[b.neg, 'wing'], [b.pos, 'tip']]) {
        if (!poly) continue;
        if (!wings.tail) { put(poly, name === 'wing' ? wing : tip, name); continue; }
        const c = cut(poly, { p: [0, tailY], n: [0, -1] });
        put(c.neg, name === 'wing' ? wing : tip, name);
        put(c.pos, flap[name], name);
      }
    }
  }
  return { pieces, folds, box, keel, wings };
}

export function massAndBalance(plane, gsm, clip = 0) {
  const g = gsm / 10000; // grams per square centimetre
  let m = 0;
  const c = [0, 0, 0];
  const perSide = { '-1': 0, 1: 0 };
  for (const p of plane.pieces) {
    const w = area(p.poly) * g;
    const k = centroid(p.flat);
    const q = at(p.frame, p.side * (k[0] - plane.keel), k[1]);
    m += w;
    perSide[p.side] += w;
    for (let i = 0; i < 3; i++) c[i] += w * q[i];
  }
  if (clip) {
    m += clip;
    c[1] += clip * (plane.box.y1 - 0.6);
    c[2] += clip * 0.8;
  }
  return { mass: m, com: c.map((v) => v / m), perSide };
}
