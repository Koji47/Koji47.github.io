// The flying scene: a paper diorama built around the world in core/world.js, seen from the side.

import * as THREE from 'three';
import { clamp } from '../core/geom.js';
import { noise1, rng } from '../core/rng.js';
import { EXHAUST, makeBooster, makeSling } from './boosters.js';
import { oneOff, shapes as S } from './cutouts.js';
import { arm, goalGate, makeItem, scenery, sign, star } from './props.js';
import { sunlight } from './stage.js';

const PLANE_SCALE = 0.082; // one centimetre of paper, in metres on screen
const TRAIL = 220;

/** Colours and backdrops for each zone. */
const LOOK = {
  classroom: { sky: '#62b8c4', bands: [], sun: '#fff6e6', strength: 2.6, fill: 1.75, trail: '#ffffff' },
  park: { sky: '#7cc8ef', bands: [['#9bd6f3', 9], ['#bfe6f6', 1], ['#e3f4f2', -7]], sun: '#fff3d4', strength: 2.9, fill: 1.7, trail: '#ffffff' },
  mountain: { sky: '#6b5fb0', bands: [['#9a78bd', 13], ['#d98bab', 6], ['#f6a987', 0], ['#fdd09a', -6]], sun: '#ffe2c0', strength: 2.9, fill: 1.6, trail: '#ffffff' },
};

export class FlightView {
  constructor(stage) {
    this.stage = stage;
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.5, 260);
    this.shake = 0;
    this.calm = false;
  }

  load(world, plane, { best = 0 } = {}) {
    this.unload();
    this.world = world;
    this.zone = world.zone;
    this.look = LOOK[this.zone.id];
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(this.look.sky);
    this.scene.fog = this.zone.id === 'classroom' ? null : new THREE.Fog(this.look.bands.at(-1)[0], 60, 190);
    this.lights = sunlight(this.scene, { extent: 30, far: 130, sun: this.look.sun, strength: this.look.strength, fill: this.look.fill });
    this.setQuality();
    this.chunks = new Map();
    this.ticking = [];
    this.stars = new Map();
    this.backdrop();

    this.plane = plane;
    plane.root.scale.setScalar(PLANE_SCALE);
    this.scene.add(plane.root);

    this.arm = arm();
    this.scene.add(this.arm);

    this.makeTrail();
    this.makeDots();
    this.makeBits();
    const gate = goalGate(`${this.zone.goal} m`);
    gate.position.set(this.zone.goal, this.ground(this.zone.goal) - 0.2, -2.2);
    this.scene.add(gate);
    if (best > 5) {
      const flag = sign(`Best ${Math.round(best)}`, { c: '#ffd23f', w: 2.3 });
      flag.position.set(best, this.ground(best), 1.3);
      this.scene.add(flag);
    }
    this.cam = new THREE.Vector3(6, this.zone.start + 2, 0);
    this.zoom = 1;
    this.time = 0;
    this.stream(0);
  }

  /** Tape a booster to the plane, over the spot where it balances. spec is null for none. */
  setBooster(spec, work) {
    this.booster?.dispose(); this.booster = null;
    this.sling?.dispose(); this.sling = null;
    if (!spec) return;
    if (spec.mode === 'launch') { this.sling = makeSling(); this.scene.add(this.sling.group); return; }
    this.booster = makeBooster(spec.id);
    this.booster.group.position.set(work.stats.com - work.plane.box.cy, work.stats.bodyDepth - 1.3, 0);
    this.booster.group.scale.setScalar(1.3); // a little larger than life, so it reads from the side
    this.plane.root.add(this.booster.group);
  }

  ground(x) { return this.world.ground(x); }

  unload() {
    if (!this.scene) return;
    this.setBooster(null);
    this.scene.traverse((o) => { if (o.userData.own) { o.geometry.dispose(); if (o.isInstancedMesh) o.material.dispose(); } });
    if (this.plane) this.scene.remove(this.plane.root);
    this.scene = null;
  }

  setQuality() {
    if (!this.lights) return;
    const s = this.lights.light.shadow;
    s.mapSize.set(this.stage.shadowSize, this.stage.shadowSize);
    s.map?.dispose(); s.map = null;
  }

  // ------------------------------------------------------------------ scenery

  backdrop() {
    this.back = new THREE.Group();
    this.scene.add(this.back);
    this.look.bands.forEach(([c, y], i) => {
      // Torn edges, each band of sky lying over the one behind.
      const m = oneOff([
        { s: S.strip(-110, 110, -60, (x) => y + 0.5 + noise1(x * 0.07, i) * 2.2 + noise1(x * 0.9, i + 9) * 0.3, 0.9), c: '#ffffff', z: 0, t: 0.02 },
        { s: S.strip(-110, 110, -60, (x) => y + noise1(x * 0.07, i) * 2.2 + noise1(x * 1.3, i + 4) * 0.25, 0.9), c, z: 0.05, t: 0.02 },
      ], { cast: false });
      m.material = m.material.clone(); m.material.fog = false;
      m.position.z = -95 + i * 0.6;
      this.back.add(m);
    });
    if (this.zone.id !== 'classroom') {
      const c = this.zone.id === 'park' ? ['#ffe27a', '#ffd23f'] : ['#ffd9a8', '#ffe9c9'];
      this.sun = oneOff([{ s: S.star(0, 0, 8, 0.78, 18), c: c[0], z: 0 }, { s: S.circle(0, 0, 5.4), c: c[1], z: 0.1 }], { cast: false });
      this.sun.material = this.sun.material.clone(); this.sun.material.fog = false;
      this.sun.position.set(-24, 15, -94);
      this.back.add(this.sun);
    } else this.sun = null;
  }

  tickable(o) { if (o.userData.tick) this.ticking.push(o); }

  buildChunk(i) {
    const { world, zone } = this, size = zone.chunk, x0 = i * size;
    const g = new THREE.Group(), r = rng(zone.seed * 31 + i * 97 + 5);
    const own = { group: g, movers: [], ticks: [] };
    const add = (o, x, y, z) => { o.position.set(x, y, z); g.add(o); if (o.userData.tick) own.ticks.push(o); return o; };
    const h = (x) => world.ground(x);

    if (zone.id === 'classroom') {
      const wide = size + 0.08;
      const wall = oneOff([
        { s: S.rect(x0, 2.9, wide, zone.ceiling - 2.9), c: '#62b8c4', z: 0, t: 0 },
        { s: S.rect(x0, 0, wide, 2.9), c: '#ef7d5c', z: 0.1, t: 0 }, { s: S.rect(x0, 2.8, wide, 0.22), c: '#ffffff', z: 0.16, t: 0 }, { s: S.rect(x0, 0, wide, 0.4), c: '#ffffff', z: 0.16, t: 0 },
        ...Array.from({ length: Math.floor(size / 2) }, (_, k) => ({ s: S.rect(x0 + k * 2 + 0.95, 0.4, 0.06, 2.4), c: '#d9654a', z: 0.14, t: 0.01, edge: '#d9654a' })),
      ], { cast: false });
      add(wall, 0, 0, -6);
      const floor = oneOff([{ s: S.rect(x0, -7, wide, 13), c: '#f4c95d', z: 0, t: 0 }, ...Array.from({ length: 6 }, (_, k) => ({ s: S.rect(x0, -7 + k * 2.1, wide, 0.07), c: '#dfae3f', z: 0.03, t: 0 }))], { cast: false });
      floor.rotation.x = -Math.PI / 2; add(floor, 0, -0.06, 0);
      add(oneOff([{ s: S.rect(x0, -16, wide, 16), c: '#b65a3c', z: 0, t: 0 }], { cast: false }), 0, -0.06, 6.9);
      const roof = oneOff([{ s: S.rect(x0, 0, wide, 8), c: '#ffffff', z: 0, t: 0 }, { s: S.rect(x0, -0.25, wide, 0.3), c: '#dfe7ee', z: 0.2, t: 0 }], { cast: false });
      add(roof, 0, zone.ceiling, -5.6);
      let x = x0 + 3.4;
      const line = ['window', 'board', 'poster', 'window', 'shelf', 'clock'];
      for (let k = i * 3; x < x0 + size - 2; k++) {
        const kind = line[((k % 6) + 6) % 6];
        if (kind === 'window') add(scenery.window(), x, 5.2, -5.8);
        if (kind === 'board') add(scenery.blackboard(k % 4 < 2 ? 0 : 1), x + 1, 4.6, -5.8);
        if (kind === 'poster') add(scenery.poster(((k / 6) | 0) % 3), x - 0.4, 5.4 + r(), -5.8).rotation.z = r.range(-0.05, 0.05);
        if (kind === 'shelf') add(scenery.shelf(), x, 6, -5.8);
        if (kind === 'clock') add(scenery.clock(), x, 9.6, -5.7);
        x += kind === 'board' ? 9 : 7.2;
      }
    } else {
      const park = zone.id === 'park';
      const layers = park
        ? [[1.6, -0.28, '#5cae57', 0.1], [-1.4, 0.05, '#74c063', 0.3], [-6, 0.9, '#8bcf70', 0.9], [-16, 3.2, '#a4db8e', 2.6], [-32, 7, '#bfe6b0', 5]]
        : [[1.6, -0.3, '#4b4a86', 0.25], [-1.4, 0.05, '#5d59a0', 0.5], [-6, 1.2, '#7a70b8', 1.6]];
      for (const [z, up, c, rough] of layers) {
        const far = z < -10;
        const top = (x) => (far ? h(x) * 0.3 : h(x)) + up + noise1(x * (far ? 0.05 : 0.12), z + 60) * rough + (far ? 0 : noise1(x * 1.4, z + 20) * 0.06);
        add(oneOff([
          { s: S.strip(x0, x0 + size + 0.08, -60, top, 1), c, z: 0, t: 0 },
          ...(park || z < 0 ? [] : [{ s: S.strip(x0, x0 + size + 0.08, -60, (x) => top(x) - 0.55 - noise1(x * 0.8, 3) * 0.3, 1), c: '#403f76', z: 0.1, t: 0 }]),
        ], { cast: z > -10 }), 0, 0, z);
      }
      if (park) {
        for (let k = 0; k < 7; k++) { const x = x0 + r() * size; add(scenery.grass(r.int(0, 1)), x, h(x) - 0.2, 1.75 + r() * 0.2); }
        for (let k = 0; k < 4; k++) { const x = x0 + r() * size; add(scenery.flower(r.int(0, 2)), x, h(x) - 0.25, 1.8); }
        for (let k = 0; k < 2; k++) { const x = x0 + r() * size; add(scenery.bush(r.int(0, 2)), x, h(x) + 0.3, -3.6); }
        for (let k = 0; k < 3; k++) { const x = x0 + r() * size; const t = makeItem({ kind: 'tree', h: r.range(6, 9), w: r.range(2, 3), variant: r.pick([0, 0, 2, 3, 1]), seed: r() }, zone); add(t, x, h(x) * 0.3 + 3.2, -16.5 + r() * 0.3); }
      } else {
        for (let k = 0; k < 6; k++) { const x = x0 + r() * size; add(makeItem({ kind: 'pine', h: r.range(3, 6.5), variant: r.int(0, 2), seed: r() }, zone), x, h(x) + 0.6, -6.3); }
        for (let k = 0; k < 2; k++) { const x = x0 + r() * size; add(scenery.rock(0), x, h(x) - 0.4, 1.9); }
        // Peaks behind, each in front of a paler one.
        for (const [z, n, H, c] of [[-26, 2, 26, '#8d80c6'], [-48, 2, 40, '#b397cf'], [-72, 1, 56, '#d8a6c2']]) for (let k = 0; k < n; k++) {
          const x = x0 + ((k + r.range(0.2, 0.8)) / n) * size, hh = H * r.range(0.7, 1.15), w = hh * r.range(0.75, 1), lean = r.range(-0.12, 0.12) * w;
          add(oneOff([
            { s: S.poly([-w, -30], [-w, -2], [-w * 0.45, hh * 0.45], [lean, hh], [w * 0.4, hh * 0.52], [w, -2], [w, -30]), c, z: 0 },
            { s: S.poly([lean, hh], [lean - w * 0.19, hh * 0.76], [lean - w * 0.07, hh * 0.8], [lean + w * 0.03, hh * 0.72], [lean + w * 0.1, hh * 0.79], [lean + w * 0.17, hh * 0.75]), c: '#ffffff', z: 0.1 },
            { s: S.poly([lean, hh * 0.72], [w * 0.4, hh * 0.52], [w, -2], [w * 0.2, -2]), c: new THREE.Color(c).multiplyScalar(0.9).getStyle(), z: 0.05 },
          ], { cast: false }), x, 0, z - r());
        }
      }
      for (let k = 0; k < 2; k++) {
        const x = x0 + r() * size, y = (park ? 15 : 30) + r() * (park ? 12 : 26), z = -r.range(9, 30);
        const c = scenery.cloud(r.int(0, 2), !park);
        const thread = scenery.string(40); thread.position.y = 1.6;
        const gr = new THREE.Group(); gr.add(c, thread);
        gr.userData.tick = (t, s) => { gr.rotation.z = Math.sin(s * 0.5 + x) * 0.02; };
        add(gr, x, y, z);
      }
    }

    for (let m = Math.ceil(x0 / 10) * 10; m < x0 + size; m += 10) if (m > 0) add(sign(String(m), { w: 1.25 }), m, h(m) - 0.35, 1.72).scale.setScalar(0.8);

    const c = world.chunk(i);
    for (const it of c.items) {
      const o = makeItem(it, zone);
      const z = it.kind === 'pond' || it.kind === 'lawn' ? 0 : it.field ? -0.3 : 0;
      add(o, it.x, it.y, z);
      if (it.move || it.sway) own.movers.push([it, o]);
    }
    for (const s of c.stars) {
      const o = star();
      add(o, s.x, s.y, 0);
      this.stars.set(s.id, o);
    }
    this.scene.add(g);
    return own;
  }

  /** Build what is coming, drop what has gone. */
  stream(x) {
    const size = this.zone.chunk, a = Math.floor((x - 62) / size), b = Math.floor((x + 66) / size);
    for (let i = a; i <= b; i++) if (!this.chunks.has(i)) { this.chunks.set(i, this.buildChunk(i)); if (x > 1) break; }
    for (const [i, c] of this.chunks) if (i < a - 1 || i > b + 1) {
      c.group.traverse((o) => { if (o.userData.own) { o.geometry.dispose(); if (o.isInstancedMesh) o.material.dispose(); } });
      this.scene.remove(c.group);
      this.chunks.delete(i);
    }
  }

  // ------------------------------------------------------------------ effects

  makeTrail() {
    const geo = new THREE.PlaneGeometry(0.42, 0.11);
    this.trail = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: this.look.trail, transparent: true, opacity: 0.95 }), TRAIL);
    this.trail.frustumCulled = false; this.trail.userData.own = true;
    this.trailAt = 0; this.trailLast = null;
    const o = new THREE.Object3D(); o.scale.setScalar(0); o.updateMatrix();
    for (let i = 0; i < TRAIL; i++) this.trail.setMatrixAt(i, o.matrix);
    this.scene.add(this.trail);
  }

  makeDots() {
    this.dots = new THREE.InstancedMesh(new THREE.CircleGeometry(0.16, 12), new THREE.MeshBasicMaterial({ color: '#ffffff' }), 26);
    this.dots.frustumCulled = false; this.dots.userData.own = true; this.dots.visible = false;
    this.scene.add(this.dots);
  }

  showAim(points) {
    this.dots.visible = !!points;
    if (!points) return;
    const o = new THREE.Object3D();
    for (let i = 0; i < 26; i++) {
      const p = points[i];
      o.position.set(p?.[0] ?? 0, p?.[1] ?? 0, 0.6);
      o.scale.setScalar(p ? 1.15 - i / 32 : 0.0001);
      o.updateMatrix(); this.dots.setMatrixAt(i, o.matrix);
    }
    this.dots.instanceMatrix.needsUpdate = true;
  }

  /** Scraps of paper on the wind. They move with the real air, so they show it. */
  makeBits() {
    const n = 46, r = rng(4);
    this.bits = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.2, 0.12), new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 1 }), n);
    this.bits.userData.own = true; this.bits.frustumCulled = false;
    const cols = ['#ffffff', '#ffd23f', '#ff9f8a', '#9bd6f3', '#ffffff'];
    this.bitAt = Array.from({ length: n }, (_, i) => { this.bits.setColorAt(i, new THREE.Color(r.pick(cols))); return { x: r.range(-20, 24), y: r.range(0, 22), z: r.range(-3.5, 2), s: r() * 9 }; });
    this.scene.add(this.bits);
    this.pops = [];
  }

  burst(x, y, colours, n = 9, speed = 5) {
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(this.popGeo ??= new THREE.PlaneGeometry(0.26, 0.18), new THREE.MeshBasicMaterial({ color: colours[i % colours.length], side: THREE.DoubleSide }));
      const a = (i / n) * 6.28 + Math.random();
      m.position.set(x, y, 0.5);
      this.scene.add(m);
      this.pops.push({ m, vx: Math.cos(a) * speed * (0.5 + Math.random()), vy: Math.sin(a) * speed * (0.5 + Math.random()) + 2, life: 0.8 });
    }
  }

  /** One scrap of paper thrown out behind the plane. */
  exhaust(s, colours) {
    const m = new THREE.Mesh(this.puffGeo ??= new THREE.CircleGeometry(0.23, 9), new THREE.MeshBasicMaterial({ color: colours[Math.floor(Math.random() * colours.length)], side: THREE.DoubleSide }));
    const a = s.pitch + Math.PI + (Math.random() - 0.5) * 0.5, p = this.plane.root.position, v = 5 + Math.random() * 4;
    m.position.set(p.x - Math.cos(s.pitch) * 0.7, p.y - Math.sin(s.pitch) * 0.7 + 0.15, 0.1);
    this.scene.add(m);
    this.pops.push({ m, vx: s.vx * 0.4 + Math.cos(a) * v, vy: s.vy * 0.4 + Math.sin(a) * v + 1, life: 0.5 });
  }

  takeStar(id, x, y) {
    const o = this.stars.get(id);
    if (o) o.visible = false;
    this.burst(x, y, ['#ffd23f', '#f39b12', '#fff1b0'], 8, 4);
  }

  knock(x, y, speed) {
    this.burst(x, y, ['#ffffff', '#e6e9ee'], Math.min(12, 4 + speed), 3 + speed * 0.3);
    if (!this.calm) this.shake = Math.min(0.5, speed * 0.05);
  }

  // ------------------------------------------------------------------ frame

  /** Put the plane where the simulation says it is. `held` is the aiming pose. */
  place(s, { held = false, angle = 0, pull = 0 } = {}) {
    const p = this.plane.root;
    const back = held ? pull * 0.9 : 0;
    const ca = Math.cos(angle), sa = Math.sin(angle);
    p.position.set(s.x - ca * back, s.y - sa * back, clamp(s.z, -2.2, 2.4));
    // Tip the wings towards the camera a little so their shape reads from the side.
    const lean = 0.74;
    p.rotation.set(0, 0, 0);
    p.rotateZ(held ? angle : s.pitch);
    p.rotateX(lean + s.roll * 0.9);
    p.rotateY(-0.3);
    const load = held ? 0 : clamp(s.last.alpha * s.last.speed * 0.0009, -0.006, 0.01);
    const flap = s.last.flutter > 0.02 ? Math.sin(s.t * 70) * Math.min(0.012, s.last.flutter * 0.03) : 0;
    this.plane.flex.value += (load + flap - this.plane.flex.value) * 0.35;

    if (this.sling) {
      if (held) { this.sling.group.position.set(s.x, s.y, 0); this.sling.pull(-ca * (back + 0.75), -sa * (back + 0.75)); } else this.sling.pull(0.55 + Math.sin(s.t * 60) * 0.25 * Math.exp(-s.t * 6), 0.05);
    }
    if (held) {
      this.arm.visible = true;
      this.arm.position.set(p.position.x - ca * 0.35, p.position.y - sa * 0.35 - 0.12, -0.25);
      this.arm.rotation.z = angle * 0.8;
      this.armGone = 0;
    }
    this.state = s;
  }

  leaveTrail(s) {
    const p = this.plane.root.position, tail = [p.x - Math.cos(s.pitch) * 0.9, p.y - Math.sin(s.pitch) * 0.9];
    if (!this.trailLast) { this.trailLast = tail; return; }
    const d = Math.hypot(tail[0] - this.trailLast[0], tail[1] - this.trailLast[1]);
    if (d < 0.75) return;
    const o = new THREE.Object3D();
    o.position.set((tail[0] + this.trailLast[0]) / 2, (tail[1] + this.trailLast[1]) / 2, -0.25);
    o.rotation.z = Math.atan2(tail[1] - this.trailLast[1], tail[0] - this.trailLast[0]);
    o.updateMatrix();
    this.trail.setMatrixAt(this.trailAt++ % TRAIL, o.matrix);
    this.trail.instanceMatrix.needsUpdate = true;
    this.trailLast = tail;
  }

  layout(free) {
    // Show about 17 m of height on a wide screen, and keep enough width on a tall one.
    const h = Math.max(17, 19 / free.aspect) / free.fy;
    this.dist = Math.min(64, h / 2 / Math.tan((this.camera.fov * Math.PI) / 360));
    this.viewW = h * this.camera.aspect;
  }

  update(dt, realDt) {
    if (!this.scene) return;
    this.onFrame?.(dt, realDt);
    const s = this.state;
    if (!s) return;
    this.time += dt;
    const t = s.t + (s.t ? 0 : this.time), step = this.calm ? 0 : Math.floor(t * 12) / 12;
    const p = this.plane.root.position;

    // Camera: look ahead of the plane, ease up and down, pull back with speed.
    const V = s.t ? s.last.speed : 0;
    const wantZoom = 1 + clamp((V - 9) / 40, 0, 0.35) + clamp((p.y - this.ground(p.x) - 12) / 70, 0, 0.35);
    this.zoom += (wantZoom - this.zoom) * (1 - Math.exp(-realDt * 1.6));
    const ahead = (this.viewW ?? 28) * 0.18;
    const low = this.ground(p.x) + 5.4 * this.zoom;
    const wantY = this.zone.ceiling ? clamp(p.y * 0.55 + 3.4, 6, 8.5) : Math.max(low, p.y + 0.4);
    const k = 1 - Math.exp(-realDt * 5);
    this.cam.x += (p.x + ahead - this.cam.x) * (s.t ? k : 1);
    this.cam.y += (wantY - this.cam.y) * (s.t ? k * 0.7 : k);
    this.shake *= Math.exp(-realDt * 9);
    const d = this.dist * this.zoom;
    this.camera.position.set(this.cam.x + Math.sin(this.time * 90) * this.shake, this.cam.y + d * 0.055 + Math.cos(this.time * 77) * this.shake, d);
    this.camera.lookAt(this.cam.x, this.cam.y, 0);

    const L = this.lights.light;
    L.position.set(this.cam.x - 22, this.cam.y + 34, 40);
    L.target.position.set(this.cam.x, this.cam.y - 2, -2);
    this.back.position.set(this.cam.x, this.cam.y * 0.9, 0);
    if (this.sun) this.sun.rotation.z = step * 0.12;

    this.stream(this.cam.x);
    for (const c of this.chunks.values()) {
      for (const o of c.ticks) o.userData.tick(t, step);
      for (const [it, o] of c.movers) {
        const [x, y] = this.world.where(it, t);
        if (o.userData.face && Math.abs(x - o.position.x) > 1e-4) o.scale.x = x > o.position.x ? 1 : -1;
        o.position.x = x; o.position.y = y;
      }
    }
    if (this.booster && s.boost) {
      this.booster.tick(s.boost, dt);
      const cols = EXHAUST[s.boost.spec.id];
      this.puffIn = (this.puffIn ?? 0) - dt;
      if (s.boost.on && cols && this.puffIn <= 0) { this.puffIn = this.calm ? 0.09 : 0.035; this.exhaust(s, cols); }
    }
    const turn = this.calm ? 1 : Math.cos(step * 3);
    for (const o of this.stars.values()) o.scale.x = Math.abs(turn) < 0.15 ? 0.15 : turn;

    if (this.arm.visible && s.t > 0) {
      this.armGone += realDt;
      this.arm.rotation.z += realDt * 0.9;
      this.arm.position.y -= realDt * 3.5;
      this.arm.position.x -= realDt * 7;
      if (this.armGone > 1.2) this.arm.visible = false;
    }

    const o = new THREE.Object3D();
    this.bitAt.forEach((b, i) => {
      const [wx, wy] = this.world.wind(b.x, b.y, t);
      b.x += wx * dt; b.y += (wy - 0.35) * dt;
      const w = (this.viewW ?? 28) * 0.75 * this.zoom;
      if (b.x < this.cam.x - w) b.x += w * 2;
      if (b.x > this.cam.x + w) b.x -= w * 2;
      const g = this.ground(b.x);
      if (b.y < g || b.y < this.cam.y - 16) b.y = this.cam.y + 13;
      if (b.y > this.cam.y + 16) b.y = Math.max(g + 0.5, this.cam.y - 12);
      const roof = this.zone.ceiling; if (roof && b.y > roof) b.y = 1;
      o.position.set(b.x, b.y, b.z);
      o.rotation.set(t * 1.7 + b.s, t * 2.1 + b.s, b.s);
      o.updateMatrix(); this.bits.setMatrixAt(i, o.matrix);
    });
    this.bits.instanceMatrix.needsUpdate = true;

    this.pops = this.pops.filter((q) => {
      q.life -= realDt; q.vy -= 9 * realDt;
      q.m.position.x += q.vx * realDt; q.m.position.y += q.vy * realDt;
      q.m.rotation.x += realDt * 9; q.m.rotation.z += realDt * 5;
      q.m.scale.setScalar(Math.max(0.01, Math.min(1, q.life * 2)));
      if (q.life > 0) return true;
      q.m.material.dispose(); this.scene.remove(q.m);
      return false;
    });
  }
}
