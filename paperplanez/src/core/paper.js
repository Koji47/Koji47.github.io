// The sheet of paper as data.
//
// A sheet is a list of convex facets. Each facet knows:
//   poly   its outline on the original, unfolded paper (cm)
//   xf     the flat transform that carries it to where it sits now
//   order  its place in the stack (higher is nearer the viewer)
//   level  how many layers lie under it at its thickest point, for drawing
//   lay    'v' or 'm': the kind of fold that last moved it, or null
//   hinge  the fold it can still spring open about, or null once something has pressed it flat
//
// The list of operations is the source of truth. Undo, replay, saving and the plane's history
// all rebuild a sheet from that list, so nothing here knows about rendering or input.

import {
  IDENTITY, apply, area, centroid, compose, contains, determinant, dist, invert, overlaps,
  reflection, rotation, shareEdge, signedDist, splitByDistance,
} from './geom.js';

export const SHEET = { w: 21, h: 29.7 };

export function newSheet({ w, h } = SHEET) {
  const x = w / 2, y = h / 2;
  return {
    w, h,
    ops: [],
    creases: [],
    facets: [{ poly: [[-x, -y], [x, -y], [x, y], [-x, y]], xf: IDENTITY, order: 0, level: 0, lay: null, hinge: null }],
  };
}

/** Where a facet sits in the folded, flat plane. */
export const placed = (facet) => facet.poly.map((p) => apply(facet.xf, p));
export const frontUp = (facet) => determinant(facet.xf) > 0;
export const foldCount = (sheet) => sheet.ops.filter((o) => o.t === 'fold' || o.t === 'collapse').length;

/**
 * Work out which pieces a fold would move, without moving them.
 * pick 'all' takes everything past the line. pick [x, y] takes only the flap under that point,
 * plus whatever paper is joined to it or trapped against it, so a fold can never tear the sheet.
 */
export function planFold(sheet, op) {
  const pieces = sheet.facets.map((f) => {
    const world = placed(f);
    const d = world.map((q) => signedDist(op, q));
    const s = splitByDistance(f.poly, d);
    return { f, ...s, posWorld: s.pos && s.pos.map((p) => apply(f.xf, p)) };
  });
  const candidates = pieces.filter((p) => p.pos);
  if (op.pick === 'all' || !Array.isArray(op.pick)) return { pieces, moving: new Set(candidates) };

  const under = candidates
    .filter((p) => contains(p.posWorld, op.pick, 0.05))
    .sort((a, b) => (op.dir === 'v' ? b.f.order - a.f.order : a.f.order - b.f.order));
  const moving = new Set();
  const queue = under.slice(0, 1);
  while (queue.length) {
    const p = queue.pop();
    if (moving.has(p)) continue;
    moving.add(p);
    for (const q of candidates) {
      if (moving.has(q)) continue;
      const joined = shareEdge(p.pos, q.pos);
      const inTheWay = (op.dir === 'v' ? q.f.order > p.f.order : q.f.order < p.f.order) && overlaps(p.posWorld, q.posWorld);
      if (joined || inTheWay) queue.push(q);
    }
  }
  return { pieces, moving };
}

/** Null when the fold is allowed, otherwise a sentence that says why not. */
export function refuseFold(sheet, op, limits = {}) {
  const { pieces, moving } = planFold(sheet, op);
  const moved = [...moving].reduce((s, p) => s + area(p.pos), 0);
  if (moved < 0.6) return 'That fold barely catches the paper. Drag further in.';
  const still = pieces.reduce((s, p) => s + area(p.f.poly), 0) - moved;
  if (still < 0.6) return 'That would turn the whole sheet over. Leave some paper behind the crease.';
  const thick = Math.max(0, ...[...moving].filter((p) => p.cut).map((p) => layersAt(sheet, apply(p.f.xf, mid(p.cut)))));
  if (limits.maxLayers && thick > limits.maxLayers) {
    return `${thick} layers is too thick to crease with this paper. It can take ${limits.maxLayers}.`;
  }
  return null;
}

const mid = (seg) => [(seg[0][0] + seg[1][0]) / 2, (seg[0][1] + seg[1][1]) / 2];
export const layersAt = (sheet, q) => sheet.facets.filter((f) => contains(placed(f), q, 1e-4)).length;

export function applyOp(sheet, op) {
  const index = sheet.ops.length;
  const ops = [...sheet.ops, op];

  if (op.t === 'flip' || op.t === 'turn') {
    const m = op.t === 'flip' ? [-1, 0, 0, 1, 0, 0] : rotation((-(op.deg ?? 90) * Math.PI) / 180);
    const flip = op.t === 'flip';
    return settle({
      ...sheet, ops,
      facets: sheet.facets.map((f) => ({
        ...f,
        xf: compose(m, f.xf),
        order: flip ? -f.order : f.order,
        lay: flip && f.lay ? (f.lay === 'v' ? 'm' : 'v') : f.lay,
        hinge: f.hinge && flip ? { ...f.hinge, up: !f.hinge.up } : f.hinge,
      })),
    });
  }

  if (op.t === 'collapse') return collapse(sheet, op, index, ops);

  const { pieces, moving } = planFold(sheet, op);
  const mirror = reflection(op);
  const orders = [...moving].map((p) => p.f.order);
  const lo = Math.min(...orders), hi = Math.max(...orders);
  const top = Math.max(...sheet.facets.map((f) => f.order));
  const bottom = Math.min(...sheet.facets.map((f) => f.order));
  const facets = [], creases = [...sheet.creases];
  const pressed = new Set();

  for (const p of pieces) {
    if (!moving.has(p)) {
      facets.push(p.f);
      continue;
    }
    if (p.f.hinge) pressed.add(p.f.hinge.op);
    if (p.neg) facets.push({ ...p.f, poly: p.neg });
    const edge = p.cut ?? null;
    if (edge) creases.push({ a: edge[0], b: edge[1], op: index, sharp: op.sharp ?? 0.6, dir: op.dir });
    facets.push({
      poly: p.pos,
      xf: compose(mirror, p.f.xf),
      order: op.dir === 'v' ? top + 1 + (hi - p.f.order) : bottom - 1 - (p.f.order - lo),
      level: 0,
      lay: op.dir,
      hinge: { op: index, up: op.dir === 'v', line: localLine(op, p.f.xf) },
    });
  }
  return settle({
    ...sheet, ops, creases,
    facets: facets.map((f) => (f.hinge && pressed.has(f.hinge.op) ? { ...f, hinge: null } : f)),
  });
}

/**
 * The collapse that makes a triangle base: with an X and a line across it already creased, the two
 * sides swing in and the top comes down over them. All five creases move together, so it is one
 * operation. op.p is where the creases cross. It only works on a sheet that is still open.
 *
 * Regions: 0 stays put, 1 is a lower side, 2 is an upper side, 3 is the top. That is also their
 * order in the finished stack, counted from the table up.
 */
export function collapseRegions(sheet, op) {
  const [ax, ay] = op.p, r = Math.SQRT1_2;
  const out = [];
  for (const f of sheet.facets) {
    for (const side of [-1, 1]) {
      const cut = (poly, l) => (poly ? splitByDistance(poly, poly.map((q) => signedDist(l, apply(f.xf, q)))) : {});
      const half = cut(f.poly, { p: [ax, ay], n: [side, 0] }).pos;
      const low = cut(half, { p: [ax, ay], n: [0, -1] });
      const a = cut(low.pos, { p: [ax, ay], n: [side * r, r] }), b = cut(low.neg, { p: [ax, ay], n: [side * r, -r] });
      for (const [poly, region] of [[a.neg, 0], [a.pos, 1], [b.pos, 2], [b.neg, 3]]) if (poly) out.push({ f, poly, region, side });
    }
  }
  return out;
}

export const canCollapse = (sheet) => sheet.facets.every((f) => f.level === 0);

function collapse(sheet, op, index, ops) {
  if (!canCollapse(sheet)) return { ...sheet, ops };
  const [ax, ay] = op.p, r = Math.SQRT1_2, sharp = op.sharp ?? 0.6;
  const down = reflection({ p: [ax, ay], n: [0, 1] });
  const tuck = (side) => reflection({ p: [ax, ay], n: [side * r, r] });
  const regions = collapseRegions(sheet, op);
  const facets = regions.map(({ f, poly, region, side }) => ({
    poly, hinge: null, level: 0,
    lay: region ? 'v' : f.lay,
    order: region * 10 + (side > 0 ? 1 : 0),
    xf: region === 0 ? f.xf : region === 1 ? compose(tuck(side), f.xf) : region === 2 ? compose(tuck(side), compose(down, f.xf)) : compose(down, f.xf),
  }));
  const creases = [...sheet.creases];
  for (const g of regions) {
    // The creases are the edges that leave the crossing point, read off regions 1 and 2.
    if (g.region !== 1 && g.region !== 2) continue;
    const inv = invert(g.f.xf), c = apply(inv, op.p);
    for (let i = 0; i < g.poly.length; i++) {
      const a = g.poly[i], b = g.poly[(i + 1) % g.poly.length];
      if (dist(a, c) < 1e-3 || dist(b, c) < 1e-3) creases.push({ a, b, op: index, sharp, dir: 'v' });
    }
  }
  return settle({ ...sheet, ops, creases, facets });
}

/** The fold line, in the paper's own coordinates, so it travels with the facet. */
const localLine = (op, xf) => {
  const inv = invert(xf);
  const p = apply(inv, op.p), q = apply(inv, [op.p[0] - op.n[1], op.p[1] + op.n[0]]);
  return [p, q];
};

/** Renumber the stack and work out how high each facet really sits. */
function settle(sheet) {
  const sorted = [...sheet.facets].sort((a, b) => a.order - b.order);
  const worlds = sorted.map(placed);
  const levels = [];
  sorted.forEach((f, i) => {
    let level = 0;
    for (let j = 0; j < i; j++) if (levels[j] >= level && overlaps(worlds[i], worlds[j])) level = levels[j] + 1;
    levels.push(level);
  });
  const facets = sorted.map((f, i) => ({ ...f, order: i, level: levels[i] }));
  return { ...sheet, facets };
}

export const rebuild = (ops, size = SHEET) => ops.reduce(applyOp, newSheet(size));

/** Every intermediate sheet, for replaying how a plane was made. */
export function steps(ops, size = SHEET) {
  const out = [newSheet(size)];
  for (const op of ops) out.push(applyOp(out.at(-1), op));
  return out;
}

export const paperArea = (sheet) => sheet.facets.reduce((s, f) => s + area(f.poly), 0);

export function balancePoint(sheet) {
  let m = 0, x = 0, y = 0;
  for (const f of sheet.facets) {
    const w = placed(f), a = area(w), c = centroid(w);
    m += a; x += a * c[0]; y += a * c[1];
  }
  return [x / m, y / m];
}

export const creaseLength = (c) => dist(c.a, c.b);
