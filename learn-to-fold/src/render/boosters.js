// The desk objects taped to a plane. Sizes are centimetres in the plane's own space: nose along +x, up along +y.
// PLACEHOLDER ART: simple shapes, made to be replaced.

import * as THREE from 'three';

const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o });
const along = (m) => { m.rotation.z = -Math.PI / 2; return m; }; // cylinders stand along y; lay them along x

const MAKE = {
  spring(g, mesh) {
    mesh(along(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 5, 14), mat('#3d6fd1'))), 1.5, 0.6);
    const pts = Array.from({ length: 70 }, (_, i) => new THREE.Vector3(-i * 0.05, Math.cos(i * 0.72) * 0.5, Math.sin(i * 0.72) * 0.5));
    const coil = mesh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 140, 0.1, 5), mat('#8b94a6', { metalness: 0.5, roughness: 0.4 })), -1, 0.6);
    let out = 0;
    return (b, dt) => { out += ((b.on ? 1 : 0) - out) * Math.min(1, dt * (b.on ? 40 : 9)); coil.scale.x = 0.55 + out * 1.3; };
  },
  balloon(g, mesh) {
    const skin = mesh(new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), mat('#e5484d', { roughness: 0.35 })), 0, 0);
    const neck = mesh(along(new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.5, 12), mat('#b9323a'))), 0, 0);
    return (b) => {
      const k = Math.cbrt(Math.max(0.03, b.fuel / b.spec.fuel)), big = 0.82 + b.spec.level * 0.12, wob = b.on ? 1 + Math.sin(b.time * 60) * 0.03 : 1;
      skin.scale.set(4.6 * k * big, 2.9 * k * big * wob, 2.9 * k * big / wob); skin.position.set(1, 2.9 * k * big, 0);
      neck.position.set(1 - 4.6 * k * big - 0.3, 2.7 * k * big, 0);
    };
  },
  prop(g, mesh) {
    mesh(along(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 14, 6), mat('#f6c445'))), 1, 1);
    mesh(along(new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.2, 6), mat('#e9c9a0'))), 8.6, 1);
    mesh(along(new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 1.1, 10), mat('#f58468'))), -6.5, 1);
    const band = mesh(along(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 13, 6), mat('#e5484d'))), 1, 0.35);
    const hub = new THREE.Group(); hub.position.set(9.2, 1, 0); g.add(hub);
    for (const a of [0, Math.PI]) {
      const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(1.1, 1.6, 0.7, 4.2); s.quadraticCurveTo(-0.3, 4.6, -0.7, 4); s.quadraticCurveTo(-0.9, 1.5, 0, 0);
      const blade = new THREE.Mesh(new THREE.ShapeGeometry(s), mat('#4fa9d8', { side: THREE.DoubleSide }));
      const arm = new THREE.Group(); arm.rotation.x = a; blade.rotation.y = Math.PI / 2 - 0.5; blade.castShadow = true; arm.add(blade); hub.add(arm);
    }
    const disc = new THREE.Mesh(new THREE.CircleGeometry(4.3, 28), new THREE.MeshBasicMaterial({ color: '#bfe3f5', transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }));
    disc.rotation.y = Math.PI / 2; hub.add(disc);
    return (b, dt) => { hub.rotation.x += dt * (b.on ? 34 : 2 * (b.time ? 1 : 0)); disc.visible = b.on; band.scale.x = band.scale.z = 0.6 + 1.3 * (b.fuel / b.spec.fuel); };
  },
  duster(g, mesh) {
    mesh(along(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 7.5, 18), mat('#4fa9d8', { roughness: 0.45 }))), 2, 1.6);
    mesh(along(new THREE.Mesh(new THREE.CylinderGeometry(1.53, 1.53, 2.6, 18), mat('#fffdf8'))), 2, 1.6);
    mesh(along(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 0.7, 0.9, 18), mat('#c9d2de'))), -2.2, 1.6);
    const cap = mesh(new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.1), mat('#33303c')), -3.3, 1.7);
    mesh(along(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 4.5, 6), mat('#e5484d'))), -6, 1.9);
    return (b) => { cap.position.y = b.on ? 1.5 : 1.7; };
  },
  fizz(g, mesh) {
    mesh(along(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 4.6, 18), mat('#33303c', { roughness: 0.5 }))), 1, 1.5);
    mesh(along(new THREE.Mesh(new THREE.CylinderGeometry(1.53, 1.53, 1.7, 18), mat('#ffd23f'))), 1, 1.5);
    mesh(along(new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.2, 18), mat('#e5484d'))), 4.4, 1.5);
    const lid = mesh(along(new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.7, 18), mat('#8b94a6'))), -1.6, 1.5);
    return (b) => { lid.visible = !b.time; };
  },
};

/** What comes out of the back while it pushes. */
export const EXHAUST = {
  spring: ['#ffd23f', '#ffffff'], balloon: ['#ffffff', '#ffd8cd'], prop: null, duster: ['#ffffff', '#dff3fc', '#c6e8f7'], fizz: ['#ffffff', '#dff3fc', '#ffe27a', '#bfe3f5'],
};

/** A group to hang on a plane's root. `tick(b, dt)` keeps it in step with the simulated booster. */
export function makeBooster(id) {
  const g = new THREE.Group();
  const mesh = (m, x, y) => { m.position.set(x, y, 0); m.castShadow = true; g.add(m); return m; };
  const tick = MAKE[id]?.(g, mesh) ?? (() => {});
  return { group: g, tick, dispose() { g.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); g.removeFromParent(); } };
}

/** Two pencils and a rubber band, standing where the throw starts. In metres. */
export function makeSling() {
  const g = new THREE.Group(), band = [], posts = [[0.55, 1], [0.55, -1]];
  for (const [x, z] of posts) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.4, 6), mat('#f6c445')); p.position.set(x, -1.5, z); g.add(p);
    const t = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.32, 6), mat('#e9c9a0')); t.position.set(x, 0.36, z); g.add(t);
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 6), mat('#e5484d')); g.add(b); band.push(b);
  }
  const from = new THREE.Vector3(), to = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  /** Stretch the band to a point in the group's own space. */
  const pull = (x, y) => band.forEach((b, i) => {
    from.set(posts[i][0], 0.05, posts[i][1]); to.set(x, y, 0);
    const d = to.clone().sub(from);
    b.position.copy(from).addScaledVector(d, 0.5); b.scale.y = d.length(); b.quaternion.setFromUnitVectors(up, d.normalize());
  });
  return { group: g, pull, dispose() { g.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); g.removeFromParent(); } };
}
