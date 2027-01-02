// Every object in the three zones, cut from card. Each function returns a THREE.Object3D whose
// userData.tick(t, step) animates it. `t` is flight time; `step` is the same time at 12 frames a
// second, so decorations move like stop-motion while anything you can hit moves smoothly.

import * as THREE from 'three';
import { rng } from '../core/rng.js';
import { oneOff, prop, shapes as S } from './cutouts.js';
import { printed } from './textures.js';

const group = (...kids) => { const g = new THREE.Group(); g.add(...kids.filter(Boolean)); return g; };
const TAU = Math.PI * 2;

// ---------------------------------------------------------------- shared

const starGeo = () => prop('star', () => [
  { s: S.star(0, 0, 0.62, 0.52), c: '#f39b12', z: -0.05, t: 0.06 },
  { s: S.star(0, 0, 0.52, 0.5), c: '#ffd23f', z: 0.02, t: 0.06 },
  { s: S.star(0, 0, 0.22, 0.5), c: '#fff1b0', z: 0.09, t: 0.03 },
]);
export const star = () => starGeo();

const labels = new Map();
export function sign(text, { c = '#ffffff', ink = '#33303c', w = 1.9 } = {}) {
  const k = text + c;
  if (!labels.has(k)) {
    const tex = printed(256, 128, (g, W, H) => {
      g.fillStyle = c; g.fillRect(0, 0, W, H);
      g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle';
      let px = 84; g.font = `900 ${px}px "Londrina Solid", sans-serif`;
      while (g.measureText(text).width > W - 24 && px > 20) { px -= 4; g.font = `900 ${px}px "Londrina Solid", sans-serif`; }
      g.fillText(text, W / 2, H / 2 + 4);
    });
    labels.set(k, new THREE.MeshStandardMaterial({ map: tex, roughness: 1 }));
  }
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), labels.get(k));
  face.receiveShadow = true; face.castShadow = true;
  face.position.set(0, 1.55, 0.08);
  const post = prop('signpost', () => [{ s: S.rect(-0.06, 0, 0.12, 1.5), c: '#c98d4f', z: 0 }]);
  return group(post, face);
}

/** Strips of paper carried up or down, showing where the air is moving. */
export function airColumn({ width, height, lift, colour, rain = false }) {
  const n = Math.round(Math.min(34, 8 + height * 1.1));
  const shape = rain ? S.rect(-0.035, -0.3, 0.07, 0.6) : S.poly([-0.42, -0.2], [0, 0.16], [0.42, -0.2], [0.42, 0.04], [0, 0.42], [-0.42, 0.04]);
  const mat = new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity: rain ? 0.85 : 0.62, side: THREE.DoubleSide, depthWrite: false });
  const m = new THREE.InstancedMesh(new THREE.ShapeGeometry(shape), mat, n);
  m.frustumCulled = false;
  const r = rng(Math.round(width * 100 + height * 7)), seeds = Array.from({ length: n }, () => [r.range(-1, 1), r(), r.range(0.7, 1.3), r.range(-1.4, 0.8)]);
  const o = new THREE.Object3D();
  const speed = rain ? -9 : lift * 0.9;
  m.userData.tick = (t) => {
    seeds.forEach(([x, ph, k, z], i) => {
      const u = ((ph + (t * speed * k) / height) % 1 + 1) % 1;
      const fade = Math.min(1, u * 6, (1 - u) * 5);
      o.position.set(x * width * 0.75 + (rain ? 0 : Math.sin(u * 9 + i) * 0.25), u * height, z);
      o.rotation.z = (rain ? 0.05 : Math.sin(u * 9 + i) * 0.25) + (lift < 0 && !rain ? Math.PI : 0);
      o.scale.setScalar(Math.max(0.001, fade * k * (rain ? 1 : 0.8)));
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  };
  m.userData.own = true;
  m.userData.tick(0);
  return m;
}
const WARM = '#fff3c4', COLD = '#3d7fc4';

// ---------------------------------------------------------------- classroom

const DESKS = [['#f2b25c', '#d98f35'], ['#e98a6b', '#c9684a'], ['#8fc7a8', '#66a585']];
const desk = (v) => prop(`desk${v}`, () => {
  const [top, dark] = DESKS[v];
  return [
    { s: S.rect(-1.9, 0, 0.16, 2), c: '#56607a', z: -1.3 }, { s: S.rect(1.74, 0, 0.16, 2), c: '#56607a', z: -1.3 },
    { s: S.rect(-1.8, 0, 0.2, 2), c: '#6f7b98', z: 0.9 }, { s: S.rect(1.6, 0, 0.2, 2), c: '#6f7b98', z: 0.9 },
    { s: S.rect(-1.7, 1.35, 3.4, 0.6), c: dark, z: 0.6 },
    { s: S.rect(-1.5, 1.45, 1.2, 0.32), c: '#fff6e0', z: 0.68 },
    { s: S.round(-2.1, 1.95, 4.2, 0.35, 0.08), c: top, z: -1.5, t: 2.7 },
  ];
});

const BOOKS = ['#e5484d', '#3d6fd1', '#f6c445', '#45a17a', '#8a62c4', '#ef8a4c'];
const books = (it) => prop(`books${it.n}-${Math.floor(it.seed * 4)}`, () => {
  const r = rng(it.n * 10 + Math.floor(it.seed * 4));
  return Array.from({ length: it.n }, (_, i) => {
    const w = r.range(1.2, 1.5), x = r.range(-0.1, 0.1), c = BOOKS[(i + Math.floor(it.seed * 4)) % 6];
    return [
      { s: S.round(-w / 2 + x, i * 0.36, w, 0.34, 0.05), c, z: -0.6, t: 1.1 },
      { s: S.rect(-w / 2 + x + 0.1, i * 0.36 + 0.07, w - 0.05, 0.2), c: '#fffaf0', z: 0.46, t: 0.06, edge: '#fffaf0' },
    ];
  }).flat();
});

const globe = () => {
  const stand = prop('globe', () => [
    { s: S.round(-0.55, 0, 1.1, 0.14, 0.05), c: '#a8693a', z: -0.3, t: 0.6 }, { s: S.rect(-0.07, 0.1, 0.14, 0.35), c: '#a8693a', z: 0 },
    { s: S.hole(S.circle(0, 1.15, 0.98), new THREE.Path(S.circle(0, 1.15, 0.86).getPoints(30))), c: '#c98d4f', z: -0.02 },
    { s: S.circle(0, 1.15, 0.82), c: '#4d9fd6', z: 0.04 },
  ]);
  const land = prop('globeland', () => [
    { s: S.blob(-0.25, 0.22, 0.34, { seed: 3, squash: 0.8 }), c: '#7cc35a', z: 0 }, { s: S.blob(0.28, -0.12, 0.28, { seed: 5 }), c: '#7cc35a', z: 0 }, { s: S.blob(-0.2, -0.42, 0.16, { seed: 9 }), c: '#7cc35a', z: 0 },
  ]);
  land.position.set(0, 1.15, 0.12);
  const g = group(stand, land);
  g.userData.tick = (t, s) => { land.rotation.z = Math.sin(s * 0.7) * 0.25; };
  return g;
};

const string = (l, c = '#ffffff') => {
  const m = prop('string' + c, () => [{ s: S.rect(-0.02, 0, 0.04, 1), c, z: 0, t: 0.02, edge: c }], { cast: false });
  m.scale.y = l;
  return m;
};

const PLANETS = [['#f39b5a', '#ffd9a0'], ['#d65f8e', '#f6b3cc'], ['#7c8fe0', '#c3cdfa'], ['#f6c445', '#fff0bd']];
const planet = (it, zone) => {
  const [a, b] = PLANETS[it.variant];
  const body = prop(`planet${it.variant}`, () => [
    it.variant % 2 ? { s: S.circle(0, 0, 1.35, 0.3), c: b, z: -0.08 } : null,
    { s: S.circle(0, 0, 0.8), c: a, z: 0 }, { s: S.circle(-0.2, 0.22, 0.5, 0.42), c: b, z: 0.07 }, { s: S.circle(0.3, -0.28, 0.16), c: b, z: 0.07 },
    it.variant % 2 ? { s: S.strip(-1.3, 1.3, -0.12, (x) => 0.02 - 0.2 * Math.sqrt(Math.max(0, 1 - (x / 1.32) ** 2)), 0.1), c: b, z: 0.14 } : null,
  ].filter(Boolean));
  const line = string(zone.ceiling - it.y + 2);
  line.position.y = 0.75;
  const g = group(body, line);
  g.userData.tick = (t, s) => { body.rotation.z = Math.sin(s * 0.9 + it.seed * 5) * 0.16; };
  return g;
};

const radiator = (it) => {
  const r = prop('radiator', () => [
    ...Array.from({ length: 9 }, (_, i) => ({ s: S.round(-2.2 + i * 0.5, 0.25, 0.38, 2, 0.16), c: '#f4f6fa', z: 0, t: 0.12 })),
    { s: S.rect(-2.3, 0.5, 4.7, 0.16), c: '#d5dae6', z: -0.06 }, { s: S.rect(-2.3, 1.85, 4.7, 0.16), c: '#d5dae6', z: -0.06 }, { s: S.circle(2.55, 0.58, 0.2), c: '#e5484d', z: 0.05 },
  ]);
  r.position.z = -3.4;
  const air = airColumn({ width: it.air.width, height: it.air.top, lift: it.air.lift, colour: WARM });
  air.position.y = 0.6;
  const g = group(r, air);
  g.userData.tick = (t) => air.userData.tick(t);
  return g;
};

const fan = (it, zone) => {
  const rod = prop('fanrod', () => [{ s: S.rect(-0.08, 0, 0.16, 2.2), c: '#7a6a5d', z: 0 }, { s: S.round(-0.4, -0.35, 0.8, 0.42, 0.12), c: '#5b4d43', z: -0.1, t: 0.4 }]);
  const blades = prop('fanblade', () => [{ s: S.round(-2.3, -0.12, 4.6, 0.24, 0.1), c: '#c98d4f', z: -0.2, t: 0.34 }]);
  blades.position.y = -0.1;
  const air = airColumn({ width: it.air.width, height: zone.ceiling - 1.5, lift: it.air.lift, colour: COLD });
  air.position.y = -(zone.ceiling - 1.5);
  const g = group(rod, blades, air);
  g.userData.tick = (t) => { blades.scale.x = Math.cos(t * 7); air.userData.tick(t); };
  return g;
};

const paperball = () => {
  const b = prop('ball', () => [
    { s: S.blob(0, 0, 0.5, { lumps: 9, rough: 0.2, seed: 2 }), c: '#ffffff', z: 0 }, { s: S.blob(-0.08, 0.08, 0.32, { lumps: 6, rough: 0.3, seed: 6 }), c: '#e6e9ee', z: 0.06 }, { s: S.blob(0.1, 0.1, 0.16, { lumps: 5, rough: 0.35, seed: 8 }), c: '#ffffff', z: 0.11 },
  ]);
  const g = group(b);
  g.userData.tick = (t, s) => { b.rotation.z = -s * 3; };
  return g;
};

// ---------------------------------------------------------------- park

const LEAVES = [['#4fa35a', '#6fc06a', '#96d67c'], ['#e07b3f', '#f29a4a', '#f9bd62'], ['#3c8f6d', '#55ad83', '#82cba0'], ['#d9608a', '#ef86a8', '#f9b3c8']];
const tree = (it) => {
  const k = `tree${it.variant}-${Math.round(it.h)}-${Math.round(it.w * 2)}`;
  const c = LEAVES[it.variant], h = Math.round(it.h), w = Math.round(it.w * 2) / 2;
  const trunk = prop(`${k}t`, () => [
    { s: S.poly([-0.34, 0], [0.34, 0], [0.2, h - w * 0.3], [-0.2, h - w * 0.3]), c: '#9a6238', z: -0.1 },
    { s: S.poly([0.02, 0], [0.34, 0], [0.2, h - w * 0.3], [0.05, h - w * 0.3]), c: '#7f4d29', z: -0.03 },
    { s: S.poly([0, h * 0.45], [0.16, h * 0.45], [1, h * 0.68], [0.86, h * 0.72]), c: '#9a6238', z: -0.12 },
  ]);
  const crown = prop(`${k}c`, () => [
    { s: S.blob(0, 0, w, { seed: 2, lumps: 9 }), c: c[0], z: -0.2 }, { s: S.blob(-w * 0.12, w * 0.12, w * 0.76, { seed: 4, lumps: 8 }), c: c[1], z: 0.05 }, { s: S.blob(-w * 0.26, w * 0.28, w * 0.45, { seed: 7 }), c: c[2], z: 0.3 },
  ]);
  crown.position.y = h;
  const g = group(trunk, crown);
  g.scale.y = it.h / h;
  g.userData.tick = (t, s) => { crown.rotation.z = Math.sin(s * 1.1 + it.seed * 9) * 0.035; };
  return g;
};
const lamp = () => prop('lamp', () => [
  { s: S.rect(-0.08, 0, 0.16, 5.2), c: '#3a4763', z: 0 }, { s: S.round(-0.3, 0, 0.6, 0.3, 0.06), c: '#3a4763', z: -0.1, t: 0.3 },
  { s: S.circle(0, 5.62, 0.44), c: '#fff1b0', z: -0.02 }, { s: S.poly([-0.5, 5.95], [0.5, 5.95], [0.2, 6.3], [-0.2, 6.3]), c: '#3a4763', z: 0.05 }, { s: S.round(-0.3, 5.1, 0.6, 0.16, 0.05), c: '#3a4763', z: 0.05 },
]);
const bench = () => prop('bench', () => [
  { s: S.rect(-1.1, 0, 0.14, 0.75), c: '#3a4763', z: 0.2 }, { s: S.rect(0.96, 0, 0.14, 0.75), c: '#3a4763', z: 0.2 },
  { s: S.round(-1.35, 0.72, 2.7, 0.2, 0.05), c: '#d98f4a', z: -0.5, t: 0.9 }, { s: S.round(-1.3, 1.15, 2.6, 0.2, 0.05), c: '#e6a25c', z: -0.6 }, { s: S.round(-1.3, 1.5, 2.6, 0.2, 0.05), c: '#e6a25c', z: -0.6 },
]);
const KITES = [['#e5484d', '#ffd23f'], ['#8a62c4', '#7fe0d0'], ['#2f8fd6', '#ff9f6b']];
const kite = (it) => {
  const [a, b] = KITES[it.variant];
  const body = prop(`kite${it.variant}`, () => [
    { s: S.poly([0, 1.15], [0.85, 0.2], [0, -1.25], [-0.85, 0.2]), c: a, z: 0 }, { s: S.poly([0, 1.15], [0.85, 0.2], [0, 0.2]), c: b, z: 0.06 }, { s: S.poly([0, 0.2], [0, -1.25], [-0.85, 0.2]), c: b, z: 0.06 },
  ]);
  const tail = group(...Array.from({ length: 5 }, (_, i) => {
    const m = prop(`bow${it.variant}`, () => [{ s: S.poly([-0.22, 0.13], [0.22, -0.13], [0.22, 0.13], [-0.22, -0.13]), c: b, z: 0 }]);
    m.position.set(0, -1.5 - i * 0.5, 0); return m;
  }));
  const line = string(26);
  line.rotation.z = Math.PI - 0.5; line.position.set(0, 0, -0.1);
  const g = group(body, tail, line);
  g.userData.tick = (t, s) => {
    body.rotation.z = -0.35 + Math.sin(s * 1.6 + it.seed * 9) * 0.14;
    tail.children.forEach((m, i) => { m.position.x = Math.sin(s * 3 - i * 0.8) * 0.12 * (i + 1) - 0.12 * i; });
  };
  return g;
};
const CRANES = [['#ffffff', '#dfe6ef'], ['#ffb3c1', '#ee8fa3'], ['#bfe3ff', '#93c6ee']];
const crane = (it) => {
  const [a, b] = CRANES[it.variant];
  const body = prop(`crane${it.variant}`, () => [
    { s: S.poly([-1.15, 0.5], [-0.25, -0.1], [0.3, -0.3], [0.1, 0.18]), c: b, z: 0 }, { s: S.poly([0.2, -0.28], [0.05, 0.14], [0.95, 0.72], [1.02, 0.6]), c: a, z: 0.04 }, { s: S.poly([0.93, 0.74], [1.4, 0.5], [1, 0.58]), c: '#f39b12', z: 0.05 }, { s: S.poly([-0.35, 0], [0, -0.42], [0.4, -0.2], [0.1, 0.2]), c: a, z: 0.06 },
  ]);
  const wing = prop(`cranew${it.variant}`, () => [{ s: S.poly([-0.28, 0], [0.3, 0], [-0.1, 1.35]), c: a, z: 0 }]);
  const wing2 = prop(`cranew2${it.variant}`, () => [{ s: S.poly([-0.2, 0], [0.34, 0], [0.25, 1.25]), c: b, z: 0 }]);
  wing.position.set(0, 0.05, 0.16); wing2.position.set(0, 0.05, -0.16);
  const g = group(body, wing, wing2);
  g.userData.tick = (t, s) => { const f = Math.sin(s * 5 + it.seed * 9); wing.scale.y = 0.35 + 0.65 * f; wing2.scale.y = 0.35 + 0.65 * f; };
  g.userData.face = true;
  return g;
};
const lawn = (it) => {
  const sun = prop('lawn', () => [{ s: S.star(0, 0, 3.2, 0.8, 16), c: '#ffe27a', z: 0, t: 0.03 }, { s: S.circle(0, 0, 2.3), c: '#fff0ad', z: 0.04, t: 0.03 }], { cast: false });
  sun.rotation.x = -Math.PI / 2 + 0.12; sun.position.set(0, 0.16, 0.2); sun.scale.set(1.2, 0.6, 1);
  const air = airColumn({ width: it.air.width, height: it.air.top - it.air.bottom, lift: it.air.lift, colour: WARM });
  const g = group(sun, air);
  g.userData.tick = (t, s) => { air.userData.tick(t); sun.rotation.z = s * 0.15; };
  return g;
};
const pond = (it) => {
  const w = prop('pond', () => [
    { s: S.blob(0, 0, 5, { seed: 8, squash: 0.36 }), c: '#e7d9a8', z: -0.02, t: 0.04 }, { s: S.blob(0, 0, 4.6, { seed: 8, squash: 0.34 }), c: '#4d9fd6', z: 0.03, t: 0.04 }, { s: S.blob(-0.6, 0.1, 2.9, { seed: 4, squash: 0.28 }), c: '#7cc0ea', z: 0.08, t: 0.03 },
    { s: S.circle(1.9, -0.5, 0.5, 0.24), c: '#5fb36a', z: 0.12, t: 0.03 }, { s: S.circle(-2.4, 0.5, 0.4, 0.2), c: '#5fb36a', z: 0.12, t: 0.03 },
  ], { cast: false });
  w.rotation.x = -Math.PI / 2 + 0.3; w.position.set(0, 0.2, 0.6);
  const air = airColumn({ width: it.air.width, height: it.air.top - it.air.bottom, lift: it.air.lift, colour: COLD });
  const g = group(w, air);
  g.userData.tick = (t) => air.userData.tick(t);
  return g;
};

// ---------------------------------------------------------------- mountain

const PINES = [['#1f5f63', '#2c7c7a', '#48a093'], ['#274f74', '#356a93', '#5390b5'], ['#2b6a4f', '#3c8a65', '#62b085']];
const pine = (it) => {
  const c = PINES[it.variant];
  const m = prop(`pine${it.variant}`, () => [
    { s: S.rect(-0.05, 0, 0.1, 0.25), c: '#7d5134', z: -0.1 },
    ...[0, 1, 2].map((i) => ({ s: S.poly([-0.3 + i * 0.07, 0.14 + i * 0.24], [0.3 - i * 0.07, 0.14 + i * 0.24], [0, 0.58 + i * 0.21]), c: c[i], z: i * 0.04 })),
    { s: S.poly([-0.07, 0.86], [0.07, 0.86], [0, 1]), c: '#ffffff', z: 0.14 },
  ]);
  m.scale.set(it.h, it.h, 1);
  const g = group(m);
  g.userData.tick = (t, s) => { m.rotation.z = Math.sin(s * 1.4 + it.seed * 9) * 0.03; };
  return g;
};
const eagle = (it) => {
  const body = prop('eagle', () => [
    { s: S.poly([-1.2, 0.1], [0.5, -0.24], [1, 0.1], [0.3, 0.28]), c: '#7a4a2c', z: 0 }, { s: S.poly([0.55, 0.24], [0.6, -0.16], [1.25, 0.06]), c: '#ffffff', z: 0.05 }, { s: S.poly([1.12, 0.1], [1.5, -0.06], [1.12, -0.06]), c: '#f6a623', z: 0.06 }, { s: S.poly([-1.1, 0.1], [-1.75, 0.34], [-1.6, -0.12]), c: '#ffffff', z: 0.03 },
  ]);
  const w = (c, z) => { const m = prop('eaglew' + c, () => [{ s: S.poly([-0.5, 0], [0.45, 0], [0.2, 1.2], [-0.1, 1.9], [-0.55, 1.5], [-0.75, 1.7], [-0.85, 1.1]), c, z: 0 }]); m.position.set(0, 0.08, z); return m; };
  const a = w('#93603a', 0.14), b = w('#5d3720', -0.14);
  const g = group(body, a, b);
  g.userData.face = true;
  g.userData.tick = (t, s) => { const f = Math.sin(s * 2.6 + it.seed * 9); a.scale.y = 0.45 + 0.55 * f; b.scale.y = 0.45 + 0.55 * f; };
  return g;
};
const raincloud = (it) => {
  const c = prop('raincloud', () => [
    { s: S.cloud(0, -0.9, 6.4, 3.4, 3), c: '#56618a', z: -0.2 }, { s: S.cloud(-0.2, -0.9, 5.2, 2.5, 5), c: '#6d79a6', z: 0.05 }, { s: S.cloud(0.5, -0.9, 3.6, 1.6, 8), c: '#8b96c0', z: 0.3 },
  ]);
  const rain = airColumn({ width: 3.2, height: it.air.top - it.air.bottom, lift: -1, colour: '#bcd9ff', rain: true });
  rain.position.y = -(it.air.top - it.air.bottom);
  const g = group(c, rain);
  g.userData.tick = (t, s) => { rain.userData.tick(t); c.position.x = Math.sin(s * 0.6) * 0.15; };
  return g;
};
const cablecar = () => {
  const car = prop('cablecar', () => [
    { s: S.rect(-0.06, 0.9, 0.12, 1.2), c: '#3a4763', z: -0.02 }, { s: S.round(-1.3, -1.2, 2.6, 2.1, 0.3), c: '#e5484d', z: -0.4, t: 0.8 },
    { s: S.round(-1.1, -0.2, 0.95, 0.85, 0.1), c: '#cfeaff', z: 0.42 }, { s: S.round(0.15, -0.2, 0.95, 0.85, 0.1), c: '#cfeaff', z: 0.42 }, { s: S.rect(-1.3, -0.62, 2.6, 0.2), c: '#ffffff', z: 0.42 },
  ]);
  const wire = prop('wire', () => [{ s: S.rect(-40, 2.05, 80, 0.06), c: '#3a4763', z: -0.1, t: 0.03, edge: '#3a4763' }], { cast: false });
  return group(car, wire);
};
const updraft = (it) => {
  const air = airColumn({ width: it.air.width, height: it.air.top - it.air.bottom, lift: it.air.lift, colour: '#fff0dc' });
  const g = group(air);
  g.userData.tick = (t) => air.userData.tick(t);
  return g;
};

const MAKERS = { desk: (it) => desk(it.variant), books, globe, planet, radiator, fan, paperball, tree, lamp, bench, kite, crane, lawn, pond, pine, eagle, raincloud, cablecar, updraft };
export const makeItem = (it, zone) => MAKERS[it.kind](it, zone);

// ---------------------------------------------------------------- scenery you cannot hit

const window_ = () => prop('window', () => [
  { s: S.rect(-2.2, -0.2, 4.4, 5), c: '#ffffff', z: 0 }, { s: S.rect(-1.95, 0.05, 1.85, 2.2), c: '#a9dcf5', z: 0.06 }, { s: S.rect(0.1, 0.05, 1.85, 2.2), c: '#a9dcf5', z: 0.06 }, { s: S.rect(-1.95, 2.4, 1.85, 2.15), c: '#bfe6f8', z: 0.06 }, { s: S.rect(0.1, 2.4, 1.85, 2.15), c: '#bfe6f8', z: 0.06 },
  { s: S.cloud(-1, 2.9, 1.5, 0.8, 4), c: '#ffffff', z: 0.11 }, { s: S.cloud(1, 1, 1.4, 0.7, 7), c: '#ffffff', z: 0.11 }, { s: S.rect(-2.5, -0.4, 5, 0.25), c: '#ffffff', z: 0, t: 0.5 },
]);
const blackboard = (v) => prop(`board${v}`, () => {
  const chalk = (s) => ({ s, c: '#eef5ee', z: 0.16, t: 0.02, edge: '#eef5ee' });
  const art = [
    [S.poly([-2.6, 0.9], [-0.9, 1.5], [-2.2, 1.9], [-1.9, 1.45]), S.rect(0, 2.2, 2.4, 0.08), S.rect(0, 1.8, 1.8, 0.08), S.rect(0, 1.4, 2.1, 0.08), S.rect(0, 1, 1.2, 0.08)],
    [S.rect(-2.5, 0.8, 2.2, 0.07), S.rect(-2.5, 0.8, 0.07, 1.6), S.poly([-2.4, 0.95], [-1.3, 1.5], [-0.5, 2.3], [-0.5, 2.42], [-1.35, 1.62], [-2.4, 1.05]), S.star(1.6, 1.7, 0.6), S.rect(0.9, 0.8, 1.5, 0.07)],
  ][v];
  return [{ s: S.rect(-3.4, 0, 6.8, 3.2), c: '#c98d4f', z: 0 }, { s: S.rect(-3.15, 0.25, 6.3, 2.7), c: '#2f5d4c', z: 0.08 }, { s: S.rect(-3.4, -0.1, 6.8, 0.2), c: '#dba563', z: 0, t: 0.4 }, { s: S.rect(-1, 0.1, 0.6, 0.1), c: '#ffffff', z: 0.3 }, ...art.map(chalk)];
});
const poster = (v) => prop(`poster${v}`, () => {
  const c = ['#ffffff', '#fbe08a', '#ffc9c0'][v];
  const art = [
    [{ s: S.circle(0, 1.5, 0.62), c: '#f6c445', z: 0.06 }, { s: S.star(0, 1.5, 0.95, 0.72, 12), c: '#f39b12', z: 0.03 }, { s: S.rect(-0.7, 0.35, 1.4, 0.12), c: '#56607a', z: 0.03 }],
    [{ s: S.poly([-0.75, 0.9], [0.8, 1.6], [-0.3, 1.95], [-0.1, 1.5]), c: '#3d6fd1', z: 0.05 }, { s: S.rect(-0.6, 0.35, 1.2, 0.12), c: '#56607a', z: 0.03 }],
    [{ s: S.blob(-0.1, 1.45, 0.55, { seed: 4 }), c: '#45a17a', z: 0.05 }, { s: S.rect(-0.08, 0.5, 0.16, 0.6), c: '#9a6238', z: 0.03 }],
  ][v];
  return [{ s: S.rect(-1.05, 0, 2.1, 2.7), c, z: 0 }, ...art, { s: S.rect(-0.3, 2.55, 0.6, 0.24), c: '#ffe9a8', z: 0.07, t: 0.01 }];
});
const clock = () => {
  const face = prop('clock', () => [{ s: S.circle(0, 0, 0.95), c: '#e5484d', z: 0 }, { s: S.circle(0, 0, 0.8), c: '#ffffff', z: 0.07 }, ...[0, 1, 2, 3].map((i) => ({ s: S.circle(Math.cos(i * TAU / 4) * 0.62, Math.sin(i * TAU / 4) * 0.62, 0.06), c: '#33303c', z: 0.13 }))]);
  const hand = prop('hand', () => [{ s: S.round(-0.04, -0.1, 0.08, 0.66, 0.03), c: '#33303c', z: 0 }]);
  hand.position.z = 0.16;
  const h2 = hand.clone(); h2.scale.y = 0.66; h2.rotation.z = -1.9;
  const g = group(face, hand, h2);
  g.userData.tick = (t, s) => { hand.rotation.z = -Math.floor(s) * (TAU / 60) * 3; };
  return g;
};
const shelf = () => prop('shelf', () => {
  const r = rng(12), out = [{ s: S.rect(-2.4, 0, 4.8, 0.2), c: '#c98d4f', z: 0, t: 0.6 }];
  for (let x = -2.2; x < 1.9;) {
    const w = r.range(0.25, 0.5), h = r.range(1, 1.7);
    out.push({ s: S.rect(x, 0.2, w - 0.04, h), c: r.pick(BOOKS), z: 0.05, t: 0.45 });
    x += w;
  }
  return out;
});
const cloudProp = (v, tone) => prop(`cloud${v}${tone}`, () => [
  { s: S.cloud(0, 0, 7.5, 3, v + 1), c: tone ? '#ffe3cf' : '#eaf6ff', z: -0.1 }, { s: S.cloud(0.4, 0, 5.4, 2, v + 6), c: '#ffffff', z: 0.15 },
]);
const bush = (v) => prop(`bush${v}`, () => [{ s: S.cloud(0, 0, 4.2, 2, v + 20), c: '#4f9f58', z: 0 }, { s: S.cloud(0.3, 0, 2.9, 1.3, v + 30), c: '#74bd63', z: 0.14 }]);
const flower = (v) => prop(`flower${v}`, () => [{ s: S.rect(-0.03, 0, 0.06, 0.6), c: '#3f8a4b', z: 0 }, { s: S.star(0, 0.7, 0.3, 0.6, 6), c: ['#ffffff', '#ffd23f', '#ff8fab'][v], z: 0.05 }, { s: S.circle(0, 0.7, 0.1), c: '#f39b12', z: 0.11 }]);
const grass = (v) => prop(`grass${v}`, () => [{ s: S.poly([-0.5, 0], [-0.42, 0.62], [-0.28, 0], [-0.1, 0.9], [0.06, 0], [0.3, 0.68], [0.42, 0]), c: ['#3f8f4f', '#5fae58'][v], z: 0 }]);
const rock = (v) => prop(`rock${v}`, () => [{ s: S.poly([-1, 0], [-0.7, 0.8], [0.1, 1.1], [0.9, 0.5], [1.1, 0]), c: '#8f83b8', z: 0 }, { s: S.poly([-0.7, 0.8], [0.1, 1.1], [0.2, 0.4], [-0.5, 0.3]), c: '#b3a8d6', z: 0.06 }]);

export const scenery = { window: window_, blackboard, poster, clock, shelf, cloud: cloudProp, bush, flower, grass, rock, string };

/** The gate at a zone's goal: a paper banner on two poles. */
export function goalGate(text, c = '#e5484d') {
  const poles = prop('goal' + c, () => [
    { s: S.rect(-2.9, 0, 0.22, 11), c: '#ffffff', z: 0 }, { s: S.rect(2.7, 0, 0.22, 11), c: '#ffffff', z: 0 },
    ...Array.from({ length: 11 }, (_, i) => [{ s: S.rect(-2.9, i, 0.22, 0.5), c, z: 0.06 }, { s: S.rect(2.7, i, 0.22, 0.5), c, z: 0.06 }]).flat(),
    ...Array.from({ length: 7 }, (_, i) => ({ s: S.poly([-2.7 + i * 0.78, 9.4 - Math.sin((i + 0.5) / 7 * Math.PI) * 0.5], [-2 + i * 0.78, 9.4 - Math.sin((i + 0.5) / 7 * Math.PI) * 0.5], [-2.35 + i * 0.78, 8.5 - Math.sin((i + 0.5) / 7 * Math.PI) * 0.5]), c: BOOKS[i % 6], z: 0.05 })),
  ]);
  const s = sign(text, { c: '#ffffff', w: 5.6 });
  s.children[0].visible = false;
  s.position.set(0, 9.9, 0);
  s.children[1].scale.y = 0.6;
  return group(poles, s);
}

/** The thrower's arm. Swings when the plane is let go. */
export function arm() {
  const a = prop('arm', () => [
    { s: S.poly([-22, -6.6], [-1.6, -0.55], [-1.3, 0.35], [-22, -4.2]), c: '#3d6fd1', z: 0, t: 0.3 }, { s: S.poly([-1.9, -0.72], [-1.3, -0.56], [-1.02, 0.42], [-1.6, 0.38]), c: '#ffffff', z: -0.02, t: 0.4 },
    { s: S.round(-1.35, -0.46, 1.25, 0.72, 0.3), c: '#c98660', z: 0.02, t: 0.26 }, { s: S.round(-0.72, -0.1, 0.95, 0.26, 0.13), c: '#d99a74', z: 0.3, t: 0.06 }, { s: S.round(-0.72, -0.4, 0.85, 0.26, 0.13), c: '#d99a74', z: 0.3, t: 0.06 },
  ]);
  const g = group(a);
  return g;
}
export { oneOff };
