// Two smaller scenes: the main menu's sky, and the turntable used to look a finished plane over.

import * as THREE from 'three';
import { noise1 } from '../core/rng.js';
import { oneOff, shapes as S } from './cutouts.js';
import { makeItem, scenery } from './props.js';
import { sunlight } from './stage.js';

export class MenuView {
  constructor(stage) {
    this.stage = stage;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#6fc3ec');
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.5, 260);
    this.lights = sunlight(this.scene, { extent: 30, strength: 2.9, fill: 1.7, sun: 0xfff3d4 });
    this.lights.light.position.set(-20, 34, 40);
    this.ticks = [];
    this.time = 0;
    const add = (o, x, y, z, k = 1) => { o.position.set(x, y, z); o.scale.multiplyScalar(k); this.scene.add(o); if (o.userData.tick) this.ticks.push(o); return o; };
    [['#92d3f2', 7], ['#b9e4f6', 1], ['#def2f4', -4]].forEach(([c, y], i) => {
      add(oneOff([
        { s: S.strip(-90, 90, -60, (x) => y + 0.5 + noise1(x * 0.07, i + 2) * 2.4 + noise1(x * 0.9, i + 9) * 0.3, 0.9), c: '#ffffff', z: 0, t: 0.02 },
        { s: S.strip(-90, 90, -60, (x) => y + noise1(x * 0.07, i + 2) * 2.4 + noise1(x * 1.3, i + 4) * 0.25, 0.9), c, z: 0.05, t: 0.02 },
      ], { cast: false }), 0, 0, -60 + i * 1.2);
    });
    this.sun = add(oneOff([{ s: S.star(0, 0, 5.2, 0.78, 18), c: '#ffe27a', z: 0 }, { s: S.circle(0, 0, 3.5), c: '#ffd23f', z: 0.1 }]), 20, 13, -52);
    const hills = [[-34, -1.5, '#c5ebb4', 3.4], [-22, -4, '#a4db8e', 2.6], [-10, -6.2, '#84cb6c', 1.5], [-2, -8, '#62b25b', 0.8]];
    hills.forEach(([z, y, c, rough], i) => add(oneOff([{ s: S.strip(-60, 60, -40, (x) => y + noise1(x * 0.06, i + 30) * rough * 1.6 + noise1(x * 0.4, i + 8) * 0.25, 0.8), c, z: 0, t: 0.1 }]), 0, 0, z));
    const at = (i, x) => hills[i][1] + noise1(x * 0.06, i + 30) * hills[i][3] * 1.6;
    for (const [i, x, v, h, w] of [[1, 20, 0, 6, 2.4], [1, 26, 3, 7.5, 2.8], [1, 3, 2, 6, 2.2], [1, -19, 1, 6.5, 2.6], [2, 14, 1, 6, 2.2], [2, 9.5, 0, 7.6, 2.5], [2, -8, 0, 5.5, 2]]) {
      add(makeItem({ kind: 'tree', h, w, variant: v, seed: x }), x, at(i, x) - 0.5, hills[i][0] + 0.5);
    }
    for (let k = 0; k < 12; k++) { const x = -15 + k * 3.1; add(k % 3 ? scenery.grass(k % 2) : scenery.flower(k % 3 ? 0 : (k / 3) % 3 | 0), x, at(3, x) - 0.15, -1.75, 1.25); }
    this.clouds = [[-10, 11, -24, 1.3], [13, 7.4, -16, 0.9], [27, 12, -30, 1.3], [3, 14, -38, 1.5]].map(([x, y, z, k], i) => {
      const g = new THREE.Group(), line = scenery.string(40);
      line.position.y = 1.5;
      g.add(scenery.cloud(i % 3, false), line);
      g.userData.home = x;
      return add(g, x, y, z, k);
    });
    this.dashes = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.5, 0.13), new THREE.MeshBasicMaterial({ color: '#ffffff' }), 60);
    this.dashes.frustumCulled = false;
    this.scene.add(this.dashes);
  }

  setPlane(model) {
    if (this.plane) this.scene.remove(this.plane.root);
    this.plane = model;
    model.root.scale.setScalar(0.15);
    this.scene.add(model.root);
  }

  /** A lazy loop-the-loop across the sky. */
  path(t) {
    const a = t * 0.62, wide = this.wide ?? 1;
    return [this.cx + Math.sin(a) * 7.4 * wide + Math.sin(a * 2.0) * 1.2, 2.4 + this.cy + Math.sin(a * 2 + 0.5) * 2.7 + Math.cos(a) * 1.1];
  }

  layout(free) {
    const wide = free.aspect > 1;
    this.cx = wide ? 7 : 0; this.cy = wide ? -0.4 : 0.9; this.wide = wide ? 1 : 0.5;
    this.camera.position.set(0, 2, wide ? 38 : 46);
    this.camera.lookAt(0, 1.6, 0);
  }

  update(dt) {
    this.time += dt;
    const t = this.time, step = this.calm ? 0 : Math.floor(t * 12) / 12;
    for (const o of this.ticks) o.userData.tick(step, step);
    this.sun.rotation.z = step * 0.1;
    this.clouds.forEach((c, i) => { c.position.x = c.userData.home + Math.sin(step * 0.13 + i) * 2; c.rotation.z = Math.sin(step * 0.5 + i * 2) * 0.025; });
    if (!this.plane) return;
    const T = this.calm ? 2.2 : t, p = this.path(T), q = this.path(T + 0.02), b = this.path(T + 0.5);
    const ang = Math.atan2(q[1] - p[1], q[0] - p[0]), turn = Math.sin(Math.atan2(b[1] - q[1], b[0] - q[0]) - ang);
    const r = this.plane.root;
    r.position.set(p[0], p[1], 2);
    r.rotation.set(0, 0, 0);
    r.rotateZ(ang); r.rotateX(0.75 + turn * 0.6 + (Math.cos(ang) < 0 ? Math.PI : 0) * 0); r.rotateY(-0.3);
    const o = new THREE.Object3D();
    for (let i = 0; i < 60; i++) {
      const u = T - 0.24 - i * 0.11 - (T % 0.11), a = this.path(u), c = this.path(u + 0.03);
      o.position.set(a[0], a[1], 1.6);
      o.rotation.z = Math.atan2(c[1] - a[1], c[0] - a[0]);
      o.scale.setScalar(Math.max(0.0001, 1 - i / 60));
      o.updateMatrix(); this.dashes.setMatrixAt(i, o.matrix);
    }
    this.dashes.instanceMatrix.needsUpdate = true;
  }
}

export class PlaneView {
  constructor(stage) {
    this.stage = stage;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#f08a6c');
    this.camera = new THREE.PerspectiveCamera(26, 1, 1, 400);
    this.lights = sunlight(this.scene, { extent: 26, far: 140, strength: 2.9, fill: 1.75 });
    this.lights.light.position.set(-24, 52, 34);
    this.lights.light.shadow.autoUpdate = false; // the plane stands still here, so its shadow is drawn only when it changes
    const rays = oneOff([{ s: S.circle(0, 0, 200), c: '#f08a6c', z: -0.4 }, { s: S.star(0, 0, 190, 0.14, 14), c: '#f5a184', z: -0.3 }, { s: S.circle(0, 0, 21), c: '#ffffff', z: 0, t: 0.1, seg: 40 }, { s: S.circle(0, 0, 19.8), c: '#ffd23f', z: 0.12, t: 0.1, seg: 40 }], { cast: false });
    rays.rotation.x = -Math.PI / 2;
    rays.position.y = -8;
    this.scene.add(rays);
    this.rays = rays;
    this.yaw = -0.75; this.tilt = 0.55; this.spin = 0; this.auto = true;
    const pin = (c) => {
      const m = new THREE.Group();
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.75, 20, 14), new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 }));
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 5), new THREE.MeshStandardMaterial({ color: '#d5dae6' }));
      head.position.y = 5; rod.position.y = 2.5; head.castShadow = true;
      m.add(head, rod); m.visible = false; this.scene.add(m);
      return m;
    };
    this.pins = { weight: pin('#e5484d'), lift: pin('#3d8fd6') };
  }

  setPlane(model) {
    if (this.plane && this.plane !== model) this.scene.remove(this.plane.root);
    this.plane = model;
    model.root.scale.setScalar(1);
    model.root.position.set(0, 0, 0);
    model.root.rotation.set(0, 0, 0);
    model.flex.value = 0;
    this.scene.add(model.root);
    this.lights.light.shadow.needsUpdate = true;
  }

  /** Show where the weight and the lift act, measured from the geometry. */
  mark(stats) {
    for (const p of Object.values(this.pins)) p.visible = !!stats;
    this.lights.light.shadow.needsUpdate = true;
    if (!stats) return;
    const cy = this.plane.plane.box.cy, top = stats.bodyDepth - 1.4;
    this.pins.weight.position.set(stats.com - cy, top, 0);
    this.pins.lift.position.set(stats.np - cy, top, 0);
  }

  drag(dx, dy) {
    this.auto = false;
    this.yaw += dx * 0.009;
    this.tilt = Math.max(-0.5, Math.min(1.45, this.tilt + dy * 0.007));
  }

  layout(free) {
    const h = Math.max(33, 35 / free.aspect) / free.fy;
    this.reach = h / 2 / Math.tan((this.camera.fov * Math.PI) / 360);
  }

  update(dt) {
    if (this.auto && !this.calm) this.yaw += dt * 0.28;
    const r = this.reach ?? 90, c = Math.cos(this.tilt);
    this.camera.position.set(Math.sin(this.yaw) * c * r, Math.sin(this.tilt) * r, Math.cos(this.yaw) * c * r);
    this.camera.lookAt(0, -0.5, 0);
    if (!this.calm) this.rays.rotation.z += dt * 0.02;
  }

  /** A small picture of a plane on a clear ground, for cards. */
  thumb(model, w = 360, h = 220) {
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, w / h, 1, 200);
    sunlight(scene, { size: 1024, extent: 18, strength: 2.9, fill: 1.8 }).light.position.set(-20, 46, 26);
    model.root.scale.setScalar(1); model.root.position.set(0, 0, 0); model.root.rotation.set(0, 0, 0);
    const home = model.root.parent;
    scene.add(model.root);
    cam.position.set(30, 40, 46); cam.lookAt(0, 0, 0);
    const c = this.stage.snapshot(scene, cam, w, h);
    scene.remove(model.root);
    home?.add(model.root);
    return c;
  }
}
