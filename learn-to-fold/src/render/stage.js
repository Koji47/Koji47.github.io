// Owns the one WebGL canvas and decides which scene is on it.

import * as THREE from 'three';

export class Stage {
  constructor(canvas) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.canvas = canvas;
    this.view = null;
    this.insets = { left: 0, right: 0, top: 0, bottom: 0 };
    this.quality = 'high';
    this.clock = new THREE.Clock();
    this.paused = false;
    addEventListener('resize', () => this.resize());
    new ResizeObserver(() => this.resize()).observe(canvas.parentElement);
    this.resize();
    const loop = () => {
      requestAnimationFrame(loop);
      const dt = Math.min(0.05, this.clock.getDelta());
      if (!this.view) return;
      this.view.update?.(this.paused ? 0 : dt, dt);
      this.renderer.render(this.view.scene, this.view.camera);
    };
    requestAnimationFrame(loop);
  }

  setQuality(q) {
    this.quality = q;
    this.resize();
    this.view?.setQuality?.(q);
  }

  get shadowSize() { return { low: 1024, medium: 2048, high: 2048 }[this.quality]; }

  resize() {
    const box = this.canvas.parentElement.getBoundingClientRect();
    const w = Math.max(1, box.width), h = Math.max(1, box.height);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, { low: 1, medium: 1.5, high: 2 }[this.quality]));
    this.renderer.setSize(w, h, false);
    this.w = w; this.h = h;
    this.frame();
  }

  /** Keep the subject centred in the part of the screen that panels do not cover. */
  setInsets(i) {
    this.insets = { left: 0, right: 0, top: 0, bottom: 0, ...i };
    this.frame();
  }

  frame() {
    const v = this.view;
    if (!v) return;
    const { left, right, top, bottom } = this.insets, { w, h } = this;
    const fw = Math.max(80, w - left - right), fh = Math.max(80, h - top - bottom);
    v.camera.aspect = w / h;
    v.camera.setViewOffset(w, h, (right - left) / 2, (bottom - top) / 2, w, h);
    v.free = { w: fw, h: fh, aspect: fw / fh, fx: fw / w, fy: fh / h };
    v.layout?.(v.free);
    v.camera.updateProjectionMatrix();
  }

  show(view) {
    if (this.view === view) return;
    this.view?.leave?.();
    this.view = view;
    view?.enter?.();
    view?.setQuality?.(this.quality);
    this.frame();
  }

  /** Draw a scene once at a small size and hand back a picture of it. */
  snapshot(scene, camera, w, h) {
    const r = this.renderer, ratio = r.getPixelRatio();
    r.setPixelRatio(1);
    r.setSize(w, h, false);
    const clear = r.getClearAlpha();
    r.setClearAlpha(0);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    r.render(scene, camera);
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.getContext('2d').drawImage(r.domElement, 0, 0);
    r.setClearAlpha(clear);
    r.setPixelRatio(ratio);
    r.setSize(this.w, this.h, false);
    return c;
  }
}

/** The same sun everywhere: high, from the left and towards the viewer, with soft shadows. */
export function sunlight(scene, { size = 2048, extent = 24, far = 120, sky = 0xffffff, ground = 0xe6dccf, sun = 0xfff8ec, strength = 2.1, fill = 1.45 } = {}) {
  const hemi = new THREE.HemisphereLight(sky, ground, fill);
  const light = new THREE.DirectionalLight(sun, strength);
  light.castShadow = true;
  light.shadow.mapSize.set(size, size);
  const c = light.shadow.camera;
  c.left = -extent; c.right = extent; c.top = extent; c.bottom = -extent; c.near = 1; c.far = far;
  light.shadow.radius = 5;
  light.shadow.bias = -0.0012;
  light.shadow.normalBias = 0.05;
  scene.add(hemi, light, light.target);
  return { hemi, light };
}
