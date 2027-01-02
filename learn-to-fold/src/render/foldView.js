// The folding desk: a sheet on a cutting mat, bent in real time from the geometry in core/paper.js.

import * as THREE from 'three';
import { apply, bounds, centroid, contains, determinant, dot, signedDist, splitByDistance, sub } from '../core/geom.js';
import { applyOp, collapseRegions, placed, planFold, SHEET } from '../core/paper.js';
import { sunlight } from './stage.js';
import { printed } from './textures.js';
import { oneOff, shapes } from './cutouts.js';

const LAYER = 0.1;
const TIGHT = 0.035;
const uv = (p) => [(p[0] + SHEET.w / 2) / SHEET.w, (p[1] + SHEET.h / 2) / SHEET.h];

/** Roll paper round the crease: d is the distance past the fold line, turn is how far it has gone. */
function curl(d, r, turn) {
  const arc = r * turn;
  if (d <= 0) return [d, 0, 0];
  if (d < arc) { const a = d / r; return [r * Math.sin(a), r * (1 - Math.cos(a)), a]; }
  return [r * Math.sin(turn) + (d - arc) * Math.cos(turn), r * (1 - Math.cos(turn)) + (d - arc) * Math.sin(turn), turn];
}

/**
 * Where the paper is part way through a collapse. Every panel stays flat and the creases stay joined,
 * so one angle g sets the whole shape: the lower sides turn about the slanted creases, and the upper half is
 * the mirror image of the lower half in the plane that holds the two folded edges.
 */
function collapseFrame(op, g) {
  const [ax, ay] = op.p, r = Math.SQRT1_2, c = Math.cos(g), s = Math.sin(g);
  const b = -(1 - c) / 2, h = s * r, l = Math.hypot(b, h);
  const N = l < 1e-6 ? [0, 1, 0] : [0, h / l, -b / l];
  const mirror = (v) => { const k = 2 * (v[1] * N[1] + v[2] * N[2]); return [v[0], v[1] - k * N[1], v[2] - k * N[2]]; };
  const swing = (v, side) => { // turn about the slanted crease on this side
    const k = [side * r, -r, 0], d = (k[0] * v[0] + k[1] * v[1]) * (1 - c), q = side * s;
    return [v[0] * c + (k[1] * v[2] - k[2] * v[1]) * q + k[0] * d, v[1] * c + (k[2] * v[0] - k[0] * v[2]) * q + k[1] * d, v[2] * c + (k[0] * v[1] - k[1] * v[0]) * q + k[2] * d];
  };
  const go = (v, region, side) => {
    if (region === 0) return v;
    if (region === 1) return swing(v, side);
    const low = [v[0], -v[1], v[2]];
    return mirror(region === 2 ? swing(low, side) : low);
  };
  return (region, side) => {
    const n = go([0, 0, 1], region, side), lift = region * LAYER * (g / Math.PI);
    return (q) => { const v = go([q[0] - ax, q[1] - ay, 0], region, side); return { x: v[0] + ax, y: v[1] + ay, z: v[2] + lift, nx: n[0], ny: n[1], nz: n[2] }; };
  };
}

export class FoldView {
  constructor(stage) {
    this.stage = stage;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#e8a63a');
    this.camera = new THREE.PerspectiveCamera(28, 1, 1, 300);
    this.lights = sunlight(this.scene, { extent: 24, far: 110, strength: 3.1, fill: 1.7 });
    this.lights.light.position.set(-30, 24, 28);
    this.furnish();
    this.meshes = [0, 1].map(() => {
      const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial());
      m.castShadow = m.receiveShadow = true;
      m.frustumCulled = false;
      this.scene.add(m);
      return m;
    });
    this.springs = new Map();
    this.focus = new THREE.Vector3();
    this.goal = new THREE.Vector3();
    this.anim = null;
    this.drag = null;
    this.guides = new THREE.Group();
    this.scene.add(this.guides);
    this.ray = new THREE.Raycaster();
    this.zoom = 1;
  }

  furnish() {
    const mat = printed(1500, 1180, (g, w, h) => {
      g.fillStyle = '#1e7f78'; g.fillRect(0, 0, w, h);
      const m = 50, cell = (w - 2 * m) / 46;
      for (let i = 0; i <= 46; i++) {
        g.strokeStyle = i % 5 ? 'rgba(214,244,235,.13)' : 'rgba(214,244,235,.42)'; g.lineWidth = i % 5 ? 1.4 : 2.2;
        g.beginPath(); g.moveTo(m + i * cell, m); g.lineTo(m + i * cell, h - m); g.stroke();
      }
      const rows = Math.floor((h - 2 * m) / cell);
      for (let i = 0; i <= rows; i++) {
        g.strokeStyle = i % 5 ? 'rgba(214,244,235,.13)' : 'rgba(214,244,235,.42)'; g.lineWidth = i % 5 ? 1.4 : 2.2;
        g.beginPath(); g.moveTo(m, m + i * cell); g.lineTo(w - m, m + i * cell); g.stroke();
      }
      g.strokeStyle = 'rgba(214,244,235,.3)'; g.lineWidth = 2;
      for (const a of [45, 60]) {
        const t = Math.tan((a * Math.PI) / 180), x = (rows * cell) / t;
        g.beginPath(); g.moveTo(m, m + rows * cell); g.lineTo(m + x, m); g.stroke();
      }
      g.fillStyle = 'rgba(224,248,240,.75)'; g.font = '400 22px "Andika", sans-serif'; g.textAlign = 'center';
      for (let i = 0; i <= 45; i += 5) g.fillText(String(i), m + i * cell, h - 18);
    }, { fibre: 0.35 });
    const board = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shapes.round(-25, -19.7, 50, 39.4, 1.6), { depth: 0.35, bevelEnabled: false }),
      [new THREE.MeshStandardMaterial({ map: mat, roughness: 0.95 }), new THREE.MeshStandardMaterial({ color: '#155c57', roughness: 1 })],
    );
    const pos = board.geometry.attributes.position, tex = board.geometry.attributes.uv;
    for (let i = 0; i < tex.count; i++) tex.setXY(i, (pos.getX(i) + 25) / 50, (pos.getY(i) + 19.7) / 39.4);
    board.position.z = -0.42;
    board.receiveShadow = board.castShadow = true;
    this.scene.add(board);

    const desk = oneOff([{ s: shapes.rect(-140, -140, 280, 280), c: '#f0b043', z: -0.6, t: 0.1 }], { cast: false });
    this.scene.add(desk);
    const P = shapes;
    const pencil = oneOff([
      { s: P.rect(0, 0, 15, 1.1), c: '#e5484d', z: 0, t: 0.5 }, { s: P.rect(0, 0.72, 15, 0.38), c: '#f37c79', z: 0.45, t: 0.1 },
      { s: P.poly([15, 0], [17.2, 0.55], [15, 1.1]), c: '#f3d6a4', z: 0, t: 0.5 }, { s: P.poly([16.5, 0.37], [17.25, 0.55], [16.5, 0.73]), c: '#3a3440', z: 0.1, t: 0.5 },
      { s: P.rect(-0.9, -0.03, 0.95, 1.16), c: '#c6ccd6', z: 0, t: 0.55 }, { s: P.round(-2.1, 0, 1.3, 1.1, 0.4), c: '#f6a5b8', z: 0, t: 0.5 },
    ]);
    pencil.position.set(-36, -12, -0.4); pencil.rotation.z = 1.15;
    const ruler = oneOff([
      { s: P.round(0, 0, 32, 3, 0.25), c: '#fbe08a', z: 0, t: 0.2 },
      ...Array.from({ length: 61 }, (_, i) => ({ s: P.rect(0.9 + i * 0.5, 3 - (i % 10 ? (i % 2 ? 0.45 : 0.7) : 1.2), 0.07, i % 10 ? (i % 2 ? 0.45 : 0.7) : 1.2), c: '#6a5636', z: 0.2, t: 0.02, edge: '#6a5636' })),
    ]);
    ruler.position.set(29.5, 15, -0.45); ruler.rotation.z = -1.5;
    const eraser = oneOff([{ s: P.round(0, 0, 5, 2.6, 0.4), c: '#ffffff', z: 0, t: 1 }, { s: P.rect(1.6, -0.06, 3.1, 2.72), c: '#3d6fd1', z: 0, t: 1.08 }]);
    eraser.position.set(-34, 15, -0.4); eraser.rotation.z = -0.35;
    const scrap = (x, y, r, c) => {
      const m = oneOff([{ s: P.poly([0, 0], [3.4, 0.3], [2.5, 2.9]), c, z: 0, t: 0.06 }]);
      m.position.set(x, y, -0.42); m.rotation.z = r; return m;
    };
    this.props = [pencil, ruler, eraser, scrap(27, -19, 0.4, '#e5484d'), scrap(-29, -21, 2, '#ffffff'), scrap(31, -15, 1.1, '#ffffff'), scrap(-30, 5, 4, '#4d8fe0')];
    this.scene.add(...this.props);
  }

  // ------------------------------------------------------------------ state

  setSkin(skin) {
    this.skin = skin;
    this.meshes[0].material = skin.mFront;
    this.meshes[1].material = skin.mBack;
  }

  /** Show a sheet at rest. Loose flaps ease open by an amount set by how soft their crease is. */
  setSheet(sheet, { scars = [], condition = 1, jump = false } = {}) {
    this.sheet = sheet;
    this.drag = this.anim = null;
    this.skin.draw(sheet.creases, scars, condition);
    this.sharp = new Map(sheet.ops.map((o, i) => [i, o.sharp ?? 0.6]));
    for (const k of this.springs.keys()) if (!sheet.facets.some((f) => f.hinge?.op === k)) this.springs.delete(k);
    this.aim(jump);
    this.dirty = true;
  }

  aim(jump) {
    const b = bounds(this.sheet.facets.map(placed));
    this.box = b;
    this.goal.set(b.cx * 0.9, b.cy * 0.9, 0);
    if (jump) this.focus.copy(this.goal);
  }

  /** Show a fold part way through. amount 0..1; near 1 it is almost flat. */
  showFold(op, amount, loose = 0.8) {
    this.drag = { op, amount, loose };
    this.dirty = true;
  }

  /** Finish a fold (or play one from flat) and call back when the paper has settled. */
  playFold(op, { from = 0, time = 0.5, loose = 0.8, done, onLand } = {}) {
    this.anim = { kind: 'fold', op, t: 0, from, time, loose, done, onLand, landed: false };
  }

  playUnfold(op, before, { time = 0.45, done } = {}) {
    this.sheet = before;
    this.anim = { kind: 'unfold', op, t: 0, time, loose: 1.1, done };
  }

  /** Turning the sheet over or round. */
  playTurn(op, { done } = {}) {
    this.anim = { kind: op.t, deg: op.deg ?? 90, t: 0, time: 0.45, done };
  }

  get busy() { return !!this.anim; }

  // ------------------------------------------------------------------ input helpers

  /** Screen point to folded-paper coordinates (cm). */
  pick(x, y) {
    const r = this.stage.canvas.getBoundingClientRect();
    this.ray.setFromCamera(new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2), this.camera);
    const o = this.ray.ray.origin, d = this.ray.ray.direction;
    const t = (0.1 - o.z) / d.z;
    return [o.x + d.x * t, o.y + d.y * t];
  }

  toScreen(p, z = 0.1) {
    const v = new THREE.Vector3(p[0], p[1], z).project(this.camera);
    const r = this.stage.canvas.getBoundingClientRect();
    return [r.left + ((v.x + 1) / 2) * r.width, r.top + ((1 - v.y) / 2) * r.height];
  }

  // ------------------------------------------------------------------ mesh

  rebuild() {
    const sheet = this.sheet;
    if (!sheet) return;
    const out = [{ p: [], n: [], u: [] }, { p: [], n: [], u: [] }];
    let low = 0;
    const put = (poly, xf, place) => {
      const front = determinant(xf) > 0;
      const pts = poly.map((q) => place(apply(xf, q)));
      for (const p of pts) low = Math.min(low, p.z);
      // Paper coordinates wind one way; a mirrored facet winds the other once placed.
      for (let i = 1; i < pts.length - 1; i++) {
        const tri = ccw(poly) === front ? [0, i, i + 1] : [0, i + 1, i];
        for (const top of [true, false]) {
          const s = out[top === front ? 0 : 1];
          for (const k of top ? tri : [tri[0], tri[2], tri[1]]) {
            const p = pts[k], g = top ? 1 : -1;
            s.p.push(p.x, p.y, p.z); s.n.push(p.nx * g, p.ny * g, p.nz * g); s.u.push(...uv(poly[k]));
          }
        }
      }
    };

    const d = this.drag;
    const rest = (f) => {
      const spring = f.hinge ? this.springs.get(f.hinge.op) ?? 0 : 0;
      if (!f.hinge || !f.hinge.up || spring < 0.002) return (q) => ({ x: q[0], y: q[1], z: f.level * LAYER, nx: 0, ny: 0, nz: 1 });
      const [a, b] = f.hinge.line.map((p) => apply(f.xf, p));
      const c = centroid(placed(f));
      let n = [-(b[1] - a[1]), b[0] - a[0]];
      if (dot(sub(c, a), n) < 0) n = [-n[0], -n[1]];
      const l = Math.hypot(...n); n = [n[0] / l, n[1] / l];
      const cs = Math.cos(spring), sn = Math.sin(spring);
      return (q) => {
        const k = dot(sub(q, a), n), lift = Math.max(0, k);
        return { x: q[0] - n[0] * lift * (1 - cs), y: q[1] - n[1] * lift * (1 - cs), z: f.level * LAYER + lift * sn, nx: -n[0] * sn, ny: -n[1] * sn, nz: cs };
      };
    };

    if (!d) {
      const spin = this.spin;
      for (const f of sheet.facets) {
        const place = rest(f);
        put(f.poly, f.xf, spin ? (q) => spin(place(q)) : place);
      }
    } else if (d.op.t === 'collapse') {
      const frame = collapseFrame(d.op, Math.PI * Math.min(1, d.amount));
      for (const g of collapseRegions(sheet, d.op)) put(g.poly, g.f.xf, frame(g.region, g.side));
    } else {
      const { op, amount, loose } = d;
      const turn = Math.PI * Math.min(1, amount);
      const r = Math.max(TIGHT, loose);
      // Roll the line back a little so the held corner stays under the cursor while the bend is loose.
      const back = (r * Math.PI / 2) * Math.min(1, amount);
      const l = { p: [op.p[0] - op.n[0] * back, op.p[1] - op.n[1] * back], n: op.n };
      const { pieces, moving } = planFold(sheet, { ...op, p: l.p });
      const after = this.levelsAfter(op);
      const up = op.dir === 'v' ? 1 : -1;
      for (const p of pieces) {
        if (!moving.has(p)) { put(p.f.poly, p.f.xf, rest(p.f)); continue; }
        if (p.neg) put(p.neg, p.f.xf, rest(p.f));
        const end = after(p, l, op);
        // Thin strips near the bend keep it round.
        let left = p.pos;
        const cuts = Math.ceil((r * turn) / 0.28);
        for (let i = 1; i <= Math.min(14, cuts) + 1 && left; i++) {
          const at = i > Math.min(14, cuts) ? Infinity : (r * turn * i) / Math.min(14, cuts);
          const dist = left.map((q) => signedDist(l, apply(p.f.xf, q)) - at);
          const s = at === Infinity ? { neg: left, pos: null } : splitByDistance(left, dist);
          if (s.neg) put(s.neg, p.f.xf, (q) => {
            const k = signedDist(l, q), [out1, h, a] = curl(k, r, turn);
            const foot = [q[0] - l.n[0] * k, q[1] - l.n[1] * k];
            const g = a / Math.PI, lv = p.f.level * LAYER;
            const nx = -Math.sin(a) * up, nz = Math.cos(a);
            return {
              x: foot[0] + l.n[0] * (out1 + nx * lv * (1 - g)), y: foot[1] + l.n[1] * (out1 + nx * lv * (1 - g)),
              z: h * up + lv * (1 - g) * nz * (nz > 0 ? 1 : 0) + end * LAYER * g * (1 - Math.min(1, r)),
              nx: l.n[0] * nx, ny: l.n[1] * nx, nz,
            };
          });
          left = s.pos;
        }
      }
    }

    // Folding under the sheet lifts the whole thing off the mat, as your hand would.
    const lift = low < 0 ? -low + 0.05 : 0;
    this.lift = lift;
    out.forEach((s, i) => {
      const g = this.meshes[i].geometry;
      g.dispose();
      const n = new THREE.BufferGeometry();
      n.setAttribute('position', new THREE.Float32BufferAttribute(s.p, 3));
      n.setAttribute('normal', new THREE.Float32BufferAttribute(s.n, 3));
      n.setAttribute('uv', new THREE.Float32BufferAttribute(s.u, 2));
      this.meshes[i].geometry = n;
      this.meshes[i].position.z = lift;
    });
  }

  /** How high each moving piece will end up, so layers slide into place instead of popping. */
  levelsAfter(op) {
    if (this.afterFor !== op) {
      const next = applyOp(this.sheet, op);
      this.after = next.facets.filter((f) => f.hinge?.op === this.sheet.ops.length);
      this.afterFor = op;
    }
    if (op.dir !== 'v') return () => 0;
    return (p) => {
      const c = centroid(p.pos);
      return (this.after.find((f) => contains(f.poly, c, 0.05)) ?? this.after.at(-1))?.level ?? 1;
    };
  }

  // ------------------------------------------------------------------ guides

  clearGuides() {
    for (const c of [...this.guides.children]) { c.geometry?.dispose(); c.material?.dispose?.(); this.guides.remove(c); }
  }

  /** A dashed line made of thin paper strips, lying on the sheet. */
  dashed(a, b, { color = '#e5484d', width = 0.16, dash = 0.7, gap = 0.45, z = 0.9, progress = 1 } = {}) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.floor(L / (dash + gap));
    const geo = new THREE.PlaneGeometry(dash, width), mat = new THREE.MeshBasicMaterial({ color, depthTest: false, transparent: true });
    const m = new THREE.InstancedMesh(geo, mat, Math.max(1, n)), q = new THREE.Object3D();
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.5) * (dash + gap)) / L;
      q.position.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, z);
      q.rotation.z = ang;
      q.scale.setScalar(u <= progress ? 1 : 0.0001);
      q.updateMatrix(); m.setMatrixAt(i, q.matrix);
    }
    m.renderOrder = 10;
    this.guides.add(m);
    return m;
  }

  dot(p, { color = '#e5484d', r = 0.5, z = 1, ring = false } = {}) {
    const m = new THREE.Mesh(ring ? new THREE.RingGeometry(r * 0.68, r, 28) : new THREE.CircleGeometry(r, 24), new THREE.MeshBasicMaterial({ color, depthTest: false, transparent: true }));
    m.position.set(p[0], p[1], z);
    m.renderOrder = 11;
    this.guides.add(m);
    return m;
  }

  /** A curved paper arrow from a to b, for the tutorial. */
  arrow(a, b, color = '#e5484d') {
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L], bow = Math.min(4, L * 0.28);
    const c = new THREE.QuadraticBezierCurve(new THREE.Vector2(...a), new THREE.Vector2(mid[0] + n[0] * bow, mid[1] + n[1] * bow), new THREE.Vector2(...b));
    const pts = c.getPoints(24), w = 0.28, left = [], right = [];
    pts.slice(0, 22).forEach((p, i) => {
      const t = c.getTangent(i / 24);
      left.push([p.x - t.y * w, p.y + t.x * w]); right.unshift([p.x + t.y * w, p.y - t.x * w]);
    });
    const e = pts[21], t = c.getTangent(1);
    const head = [[e.x - t.y * 1, e.y + t.x * 1], [b[0], b[1]], [e.x + t.y * 1, e.y - t.x * 1]];
    const m = new THREE.Mesh(new THREE.ShapeGeometry(shapes.poly(...left, ...head, ...right)), new THREE.MeshBasicMaterial({ color, depthTest: false, transparent: true, opacity: 0.92 }));
    m.position.z = 1.2;
    m.renderOrder = 12;
    this.guides.add(m);
    return m;
  }

  // ------------------------------------------------------------------ frame

  layout(free) {
    // Fit a comfortable area around the sheet into the free part of the screen.
    const h = Math.max(36, 27 / free.aspect) / free.fy;
    this.reach = h / 2 / Math.tan((this.camera.fov * Math.PI) / 360);
  }

  setQuality() {
    this.lights.light.shadow.mapSize.set(this.stage.shadowSize, this.stage.shadowSize);
    this.lights.light.shadow.map?.dispose();
    this.lights.light.shadow.map = null;
  }

  update(dt) {
    this.focus.lerp(this.goal, 1 - Math.exp(-dt * 4));
    const d = (this.reach ?? 70) * this.zoom;
    this.camera.position.set(this.focus.x, this.focus.y - d * 0.2, d * 0.98);
    this.camera.lookAt(this.focus.x, this.focus.y, 0);

    const a = this.anim;
    if (a) {
      a.t = Math.min(1, a.t + dt / a.time);
      const ease = 1 - (1 - a.t) ** 3;
      if (a.kind === 'fold') {
        const amount = a.from + (1 - a.from) * ease;
        this.showFold(a.op, amount, a.loose + (TIGHT - a.loose) * ease);
        if (!a.landed && a.t > 0.62) { a.landed = true; a.onLand?.(); }
      } else if (a.kind === 'unfold') {
        this.showFold(a.op, (a.start ?? 1) * (1 - ease), TIGHT + (a.loose - TIGHT) * Math.sin(Math.min(1, a.t * 1.5) * Math.PI / 2));
      } else if (a.kind === 'flip') {
        const g = Math.PI * ease, c = Math.cos(g), s = Math.sin(g);
        this.spin = (p) => ({ ...p, x: p.x * c + p.z * s, z: -p.x * s + p.z * c, nx: p.nx * c + p.nz * s, nz: -p.nx * s + p.nz * c });
        this.dirty = true;
      } else if (a.kind === 'turn') {
        const g = -((a.deg * Math.PI) / 180) * ease, c = Math.cos(g), s = Math.sin(g), h = Math.sin(ease * Math.PI) * 1.5;
        this.spin = (p) => ({ ...p, x: p.x * c - p.y * s, y: p.x * s + p.y * c, z: p.z + h });
        this.dirty = true;
      }
      if (a.t >= 1) {
        this.anim = null;
        this.spin = null;
        a.done?.();
      }
    }
    // Loose flaps breathe open, then rest.
    if (this.sheet && !this.drag) {
      for (const f of this.sheet.facets) {
        if (!f.hinge) continue;
        const want = (1 - (this.sharp?.get(f.hinge.op) ?? 0.6)) * 0.34 + 0.03;
        const now = this.springs.get(f.hinge.op) ?? 0;
        const next = now + (want - now) * (1 - Math.exp(-dt * 7)) ;
        if (Math.abs(next - now) > 1e-4) { this.springs.set(f.hinge.op, next); this.dirty = true; }
      }
    }
    if (this.dirty) { this.dirty = false; this.rebuild(); }
  }
}

const ccw = (poly) => {
  let s = 0;
  for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; s += a[0] * b[1] - b[0] * a[1]; }
  return s > 0;
};

/** The stretch of a fold line that lies on the paper, for guides and rubbing. */
export function creaseOnSheet(sheet, opIndex) {
  const segs = sheet.creases.filter((c) => c.op === opIndex);
  if (!segs.length) return null;
  // Creases live on the flat paper; find a facet touching each and carry it to where it lies now.
  const pts = [];
  for (const s of segs) {
    const f = sheet.facets.find((q) => q.poly.some((p) => Math.hypot(p[0] - s.a[0], p[1] - s.a[1]) < 0.01) && q.poly.some((p) => Math.hypot(p[0] - s.b[0], p[1] - s.b[1]) < 0.01));
    if (f) pts.push(apply(f.xf, s.a), apply(f.xf, s.b));
  }
  if (pts.length < 2) return null;
  let best = [pts[0], pts[1]], far = 0;
  for (const a of pts) for (const b of pts) { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d > far) { far = d; best = [a, b]; } }
  return best;
}
