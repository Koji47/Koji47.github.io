// Draws a folded plane from its geometry. One mesh for each face of the paper.

import * as THREE from 'three';
import { SHEET } from '../core/paper.js';
import { at } from '../core/plane.js';

const LAYER = 0.045; // cm, thicker than real paper so the layers read

const uv = (p) => [(p[0] + SHEET.w / 2) / SHEET.w, (p[1] + SHEET.h / 2) / SHEET.h];

export function planeGeometry(plane) {
  const sides = [{ p: [], n: [], u: [] }, { p: [], n: [], u: [] }];
  for (const piece of plane.pieces) {
    const pts = piece.flat.map((q) => at(piece.frame, piece.side * (q[0] - plane.keel), q[1], piece.level * LAYER));
    const n = piece.frame.n;
    for (let i = 1; i < pts.length - 1; i++) {
      const tri = [0, i, i + 1];
      const [a, b, c] = tri.map((k) => pts[k]);
      // Winding: does a-b-c already face along the top normal?
      const ab = b.map((v, k) => v - a[k]), ac = c.map((v, k) => v - a[k]);
      const cr = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]];
      const up = cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] > 0;
      for (const top of [true, false]) {
        const s = sides[top === piece.front ? 0 : 1];
        const order = top === up ? tri : [tri[0], tri[2], tri[1]];
        for (const k of order) {
          s.p.push(...pts[k]);
          s.n.push(...n.map((v) => (top ? v : -v)));
          s.u.push(...uv(piece.poly[k]));
        }
      }
    }
  }
  return sides.map((s) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(s.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(s.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(s.u, 2));
    return g;
  });
}

/** A plane the scene can move about. Its nose points along +x, and up is +y. */
export class PlaneModel {
  constructor(plane, skin) {
    this.flex = { value: 0 };
    this.root = new THREE.Group();
    this.body = new THREE.Group();
    // Geometry space has the nose along +y and up along +z.
    this.body.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(
      new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0),
    ));
    this.root.add(this.body);
    this.skin = skin;
    this.meshes = [skin.mFront, skin.mBack].map((m) => {
      const mat = m.clone();
      mat.onBeforeCompile = (sh) => {
        sh.uniforms.uFlex = this.flex;
        sh.vertexShader = `uniform float uFlex;\n${sh.vertexShader}`.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\n  transformed.z += uFlex * position.x * position.x;',
        );
      };
      const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      this.body.add(mesh);
      return mesh;
    });
    this.set(plane);
  }

  set(plane) {
    this.plane = plane;
    planeGeometry(plane).forEach((g, i) => {
      this.meshes[i].geometry.dispose();
      this.meshes[i].geometry = g;
    });
    // Turn about the middle of the plane, not the sheet.
    const cy = plane.box.cy;
    for (const m of this.meshes) m.position.set(0, -cy, -1.4);
    this.body.userData.cy = cy;
  }

  reskin(skin) {
    this.skin = skin;
    [skin.mFront, skin.mBack].forEach((m, i) => {
      for (const k of ['map', 'bumpMap', 'roughness', 'metalness']) this.meshes[i].material[k] = m[k];
      this.meshes[i].material.needsUpdate = true;
    });
  }

  dispose() {
    for (const m of this.meshes) { m.geometry.dispose(); m.material.dispose(); }
  }
}
