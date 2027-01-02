// A tiny kit for building things out of cut paper. Each prop is a stack of flat shapes with a
// little depth, merged into one mesh. Shapes cast shadows on the ones behind them.

import * as THREE from 'three';
import { mergeGeometries } from '../../vendor/three/BufferGeometryUtils.js';
import { rng } from '../core/rng.js';
import { cutPaperMaterial } from './textures.js';

const THICK = 0.05;

export const shapes = {
  poly: (...pts) => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))),
  rect: (x, y, w, h) => shapes.poly([x, y], [x + w, y], [x + w, y + h], [x, y + h]),
  round(x, y, w, h, r) {
    const s = new THREE.Shape();
    r = Math.min(r, w / 2, h / 2);
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
    s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
    s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
    s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
    return s;
  },
  circle(x, y, r, ry = r) {
    const s = new THREE.Shape();
    s.absellipse(x, y, r, ry, 0, Math.PI * 2);
    return s;
  },
  /** A lumpy round shape, as if cut with scissors in a hurry. */
  blob(x, y, r, { lumps = 7, rough = 0.16, seed = 1, squash = 1 } = {}) {
    const q = rng(seed * 97 + 5), pts = [];
    for (let i = 0; i < lumps; i++) {
      const a = (i / lumps) * Math.PI * 2, k = r * (1 + q.range(-rough, rough));
      pts.push(new THREE.Vector2(x + Math.cos(a) * k, y + Math.sin(a) * k * squash));
    }
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p.x, p.y, 0)), true);
    return new THREE.Shape(curve.getPoints(lumps * 6).map((p) => new THREE.Vector2(p.x, p.y)));
  },
  /** Scalloped cloud: bumps along the top, flat below. */
  cloud(x, y, w, h, seed = 1) {
    const q = rng(seed * 31 + 7), s = new THREE.Shape(), n = Math.max(3, Math.round(w / h * 1.9));
    s.moveTo(x - w / 2, y);
    let px = x - w / 2, py = y;
    for (let i = 1; i <= n; i++) {
      const u = i / n, nx = x - w / 2 + u * w, ny = y + Math.sin(u * Math.PI) * h * q.range(0.55, 0.9);
      const ty = i === n ? y : ny, mx = (px + nx) / 2, my = (py + ty) / 2, bulge = w / n * q.range(0.7, 0.95);
      const dx = nx - px, dy = ty - py, l = Math.hypot(dx, dy) || 1;
      s.quadraticCurveTo(mx - (dy / l) * bulge, my + (dx / l) * bulge, nx, ty);
      px = nx; py = ty;
    }
    s.closePath();
    return s;
  },
  star(x, y, r, inner = 0.45, n = 5, turn = Math.PI / 2) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const a = turn + (i * Math.PI) / n, k = i % 2 ? r * inner : r;
      pts.push([x + Math.cos(a) * k, y + Math.sin(a) * k]);
    }
    return shapes.poly(...pts);
  },
  /** A strip whose top edge follows fn(x). Used for hills and torn edges. */
  strip(x0, x1, base, fn, step = 1) {
    const s = new THREE.Shape();
    s.moveTo(x0, base);
    for (let x = x0; x < x1; x += step) s.lineTo(x, fn(x));
    s.lineTo(x1, fn(x1));
    s.lineTo(x1, base);
    s.closePath();
    return s;
  },
  hole(shape, ...holes) { for (const h of holes) shape.holes.push(h); return shape; },
};

/**
 * part: { s: Shape, c: '#colour', z: depth, edge?: '#colour', t?: thickness, r?: rotation about [x, y] }
 * Returns one geometry with colours baked in and the cut edge left pale, like card.
 */
export function build(parts) {
  const geos = parts.map((p) => {
    const flat = p.t === 0; // no cut edge: for walls and hills that run on past the next piece
    const g = flat ? new THREE.ShapeGeometry(p.s, p.seg ?? 10).toNonIndexed() : new THREE.ExtrudeGeometry(p.s, { depth: p.t ?? THICK, bevelEnabled: false, curveSegments: p.seg ?? 10 });
    const n = g.attributes.normal, face = new THREE.Color(p.c), edge = new THREE.Color(p.edge ?? p.c).lerp(new THREE.Color('#ffffff'), p.edge ? 0 : 0.55);
    const col = new Float32Array(n.count * 3);
    for (let i = 0; i < n.count; i++) {
      const c = Math.abs(n.getZ(i)) > 0.5 ? face : edge;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) * 0.22 + p.z * 0.37, pos.getY(i) * 0.22 + p.z * 0.71);
    if (p.r) g.translate(-p.at[0], -p.at[1], 0).rotateZ(p.r).translate(p.at[0], p.at[1], 0);
    g.translate(0, 0, p.z);
    return g;
  });
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  return merged;
}

const cache = new Map();
/** Build once, reuse for every copy. */
export function prop(key, make, { cast = true, receive = true } = {}) {
  if (!cache.has(key)) cache.set(key, build(make()));
  const m = new THREE.Mesh(cache.get(key), cutPaperMaterial());
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}

export const oneOff = (parts, { cast = true, receive = true } = {}) => {
  const m = new THREE.Mesh(build(parts), cutPaperMaterial());
  m.castShadow = cast; m.receiveShadow = receive;
  m.userData.own = true;
  return m;
};
