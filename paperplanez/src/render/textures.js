// Everything printed on or made of paper is drawn here with a 2D canvas: no image files.

import * as THREE from 'three';
import { rng } from '../core/rng.js';
import { SHEET } from '../core/paper.js';

const canvas = (w, h) => {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
};

/** A tile of paper fibres, mid-grey, that repeats without a seam. */
function fibreCanvas(size, { seed = 1, fibres = 900, grain = 16, base = 236, soft = 0.5 } = {}) {
  const c = canvas(size, size), g = c.getContext('2d'), r = rng(seed);
  g.fillStyle = `rgb(${base},${base},${base})`;
  g.fillRect(0, 0, size, size);
  // Cloudy unevenness, as when paper is held up to light.
  for (let i = 0; i < 60; i++) {
    const x = r() * size, y = r() * size, rad = r.range(size * 0.06, size * 0.22);
    const tone = r.chance(0.5) ? 255 : 190;
    for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) {
      const grd = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad);
      grd.addColorStop(0, `rgba(${tone},${tone},${tone},${0.1 * soft})`);
      grd.addColorStop(1, `rgba(${tone},${tone},${tone},0)`);
      g.fillStyle = grd;
      g.fillRect(x + dx - rad, y + dy - rad, rad * 2, rad * 2);
    }
  }
  g.lineCap = 'round';
  for (let i = 0; i < fibres; i++) {
    const x = r() * size, y = r() * size, a = r() * Math.PI * 2, l = r.range(4, 22), bend = r.range(-7, 7);
    const light = r.chance(0.55);
    g.strokeStyle = light ? `rgba(255,255,255,${r.range(0.12, 0.4)})` : `rgba(120,112,100,${r.range(0.05, 0.17)})`;
    g.lineWidth = r.range(0.4, 1.1);
    for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) {
      if (x + dx < -30 || x + dx > size + 30 || y + dy < -30 || y + dy > size + 30) continue;
      g.beginPath();
      g.moveTo(x + dx, y + dy);
      g.quadraticCurveTo(x + dx + Math.cos(a) * l * 0.5 + bend, y + dy + Math.sin(a) * l * 0.5 - bend, x + dx + Math.cos(a) * l, y + dy + Math.sin(a) * l);
      g.stroke();
    }
  }
  const img = g.getImageData(0, 0, size, size), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (r() - 0.5) * grain;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  return c;
}

let fibreTile;
export const fibres = () => (fibreTile ??= fibreCanvas(512));
let paleTile;
/** The same paper, paler: for panels and buttons, where text has to read. */
export const paleFibres = () => (paleTile ??= fibreCanvas(512, { seed: 3, base: 250, grain: 9, soft: 0.16, fibres: 620 }));

const asTexture = (c, { srgb = true, repeat = false } = {}) => {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
};

let cutMat;
/** One material for every cut-paper prop. Colour comes from the vertices. */
export function cutPaperMaterial() {
  if (cutMat) return cutMat;
  const map = asTexture(fibreCanvas(512, { base: 247, grain: 11, soft: 0.28 }), { repeat: true });
  const bump = asTexture(fibres(), { srgb: false, repeat: true });
  cutMat = new THREE.MeshStandardMaterial({ vertexColors: true, map, bumpMap: bump, bumpScale: 0.8, roughness: 1, metalness: 0 });
  return cutMat;
}

// ---------------------------------------------------------------- the player's sheet

const PX = 48; // pixels per centimetre
const W = Math.round(SHEET.w * PX), H = Math.round(SHEET.h * PX);
const toPx = (p) => [(p[0] + SHEET.w / 2) * PX, (SHEET.h / 2 - p[1]) * PX];

const PATTERNS = {
  plain: () => {},
  ruled(g, paper, back) {
    g.strokeStyle = paper.ink;
    g.globalAlpha = back ? 0.28 : 0.75;
    g.lineWidth = 1.6;
    for (let y = 3.1 * PX; y < H; y += 0.82 * PX) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.strokeStyle = '#e0685f';
    g.lineWidth = 2;
    const x = back ? W - 2.6 * PX : 2.6 * PX;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke();
  },
  news(g, paper, back) {
    g.fillStyle = paper.ink;
    g.globalAlpha = 0.85;
    g.textAlign = 'center';
    g.font = `900 ${1.9 * PX}px "Londrina Solid", sans-serif`;
    g.fillText(back ? 'Sport and weather' : 'The Daily Fold', W / 2, 2.5 * PX);
    g.fillRect(PX, 3 * PX, W - 2 * PX, 3);
    g.font = `400 ${1.1 * PX}px "Londrina Solid", sans-serif`;
    g.fillText(back ? 'Breezy, with warm spells' : 'Local plane goes further than expected', W / 2, 4.3 * PX);
    const r = rng(back ? 8 : 4);
    g.globalAlpha = 0.42;
    for (let col = 0; col < 4; col++) {
      const x = PX + col * 4.8 * PX;
      for (let y = 5.2 * PX; y < H - PX; y += 0.34 * PX) {
        if (col === 1 && !back && y > 9 * PX && y < 16 * PX) continue;
        g.fillRect(x, y, (r.chance(0.12) ? r.range(1.2, 3) : 4.3) * PX, 0.13 * PX);
      }
    }
    if (!back) {
      g.globalAlpha = 0.3;
      g.fillRect(5.8 * PX, 9 * PX, 4.3 * PX, 6.6 * PX);
    }
  },
  waves(g, paper, back) {
    if (back) return;
    g.fillStyle = '#e8483f';
    g.fillRect(0, 0, W, H);
    const s = 1.5 * PX;
    for (let j = H / (s * 0.5) + 1; j >= 0; j--) for (let i = -1; i < W / (s * 2) + 1; i++) {
      const x = i * s * 2 + (j % 2 < 1 ? 0 : s), y = H - j * s * 0.5 + s * 0.5;
      for (const [k, c] of [[1, '#ffd9d2'], [0.86, '#e8483f'], [0.66, '#ffd9d2'], [0.52, '#e8483f'], [0.3, '#ffd9d2']]) {
        g.fillStyle = c;
        g.beginPath(); g.arc(x, y, s * k, 0, Math.PI * 2); g.fill();
      }
    }
  },
  dots(g, paper) {
    g.fillStyle = paper.ink;
    g.globalAlpha = 0.6;
    for (let y = 0.6, k = 0; y < SHEET.h; y += 0.9, k++) for (let x = k % 2 ? 0.6 : 1.1; x < SHEET.w; x += 1) {
      g.beginPath(); g.arc(x * PX, y * PX, 0.12 * PX, 0, 7); g.fill();
    }
  },
  stars(g, paper, back) {
    g.fillStyle = back ? '#8795b8' : paper.ink;
    g.globalAlpha = back ? 0.5 : 0.8;
    const r = rng(5);
    for (let i = 0; i < 150; i++) {
      const x = r() * W, y = r() * H, s = r.range(0.1, 0.34) * PX, a = r() * 6;
      g.beginPath();
      for (let k = 0; k < 10; k++) {
        const q = k % 2 ? s * 0.45 : s, t = a + (k * Math.PI) / 5;
        g.lineTo(x + Math.cos(t) * q, y + Math.sin(t) * q);
      }
      g.fill();
    }
  },
};

/**
 * Textures for one sheet: printed front, printed back and a height map.
 * Creases are drawn on all three, so every fold leaves its mark for good.
 */
export class SheetSkin {
  constructor(paper) {
    this.paper = paper;
    this.front = this.print(false);
    this.back = this.print(true);
    this.cFront = canvas(W, H); this.cBack = canvas(W, H); this.cBump = canvas(W / 2, H / 2);
    this.tFront = asTexture(this.cFront); this.tBack = asTexture(this.cBack);
    this.tBump = asTexture(this.cBump, { srgb: false });
    const shiny = paper.id === 'foil', waxy = paper.id === 'wax';
    const mat = (map, foil) => new THREE.MeshStandardMaterial({
      map, bumpMap: this.tBump, bumpScale: 2.2, side: THREE.FrontSide, shadowSide: THREE.DoubleSide,
      roughness: foil ? 0.42 : waxy ? 0.55 : 0.96, metalness: foil ? 0.35 : 0,
    });
    this.mFront = mat(this.tFront, false);
    this.mBack = mat(this.tBack, shiny);
    this.draw([], [], 1);
  }

  print(back) {
    const c = canvas(W, H), g = c.getContext('2d');
    g.fillStyle = back ? this.paper.back : this.paper.front;
    g.fillRect(0, 0, W, H);
    g.save();
    PATTERNS[this.paper.pattern]?.(g, this.paper, back);
    g.restore();
    g.globalCompositeOperation = 'multiply';
    g.globalAlpha = 0.42;
    g.fillStyle = g.createPattern(fibres(), 'repeat');
    g.fillRect(0, 0, W, H);
    return c;
  }

  /** creases: from the sheet. scars: creases that were opened up again. */
  draw(creases, scars, condition) {
    // Repainting and re-uploading the sheet is the dearest thing the game does, so only do it when the paper changed.
    const key = JSON.stringify([creases.map((c) => [c.a, c.b, c.sharp]), scars.map((c) => [c.a, c.b, c.sharp]), condition]);
    if (key === this.drawn) return;
    this.drawn = key;
    const g = this.cFront.getContext('2d'), b = this.cBack.getContext('2d'), h = this.cBump.getContext('2d');
    g.globalCompositeOperation = b.globalCompositeOperation = 'source-over';
    g.drawImage(this.front, 0, 0);
    b.save(); b.translate(W, 0); b.scale(-1, 1); b.drawImage(this.back, 0, 0); b.restore();
    h.globalAlpha = 1;
    h.fillStyle = '#808080';
    h.fillRect(0, 0, W / 2, H / 2);
    h.globalAlpha = 0.35;
    h.fillStyle = h.createPattern(fibres(), 'repeat');
    h.fillRect(0, 0, W / 2, H / 2);
    h.globalAlpha = 1;
    this.crumple(g, b, h, 1 - condition);
    for (const s of scars) this.crease(g, b, h, s, 0.5 + 0.3 * (s.sharp ?? 0.5), true);
    for (const c of creases) this.crease(g, b, h, c, 0.55 + 0.45 * c.sharp, false);
    this.tFront.needsUpdate = this.tBack.needsUpdate = this.tBump.needsUpdate = true;
  }

  crease(g, b, h, c, strength, open) {
    const [x0, y0] = toPx(c.a), [x1, y1] = toPx(c.b);
    const l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l;
    const stroke = (q, off, style, w, k = 1) => {
      q.strokeStyle = style; q.lineWidth = w; q.lineCap = 'round';
      q.beginPath(); q.moveTo((x0 + nx * off) * k, (y0 + ny * off) * k); q.lineTo((x1 + nx * off) * k, (y1 + ny * off) * k); q.stroke();
    };
    const soft = (1 - (c.sharp ?? 0.5)) * 7;
    for (const q of [g, b]) {
      stroke(q, 0, `rgba(70,60,60,${0.1 * strength})`, 9 + soft);
      stroke(q, 1.6, `rgba(60,50,50,${0.34 * strength})`, 1.8);
      stroke(q, -1.4, `rgba(255,255,255,${0.75 * strength})`, 2.2);
    }
    stroke(h, 0, `rgba(${open ? 20 : 30},30,30,${0.8 * strength})`, 3, 0.5);
    stroke(h, 5, `rgba(235,235,235,${0.5 * strength})`, 3, 0.5);
  }

  /** Worn paper: a web of random facets that deepens as condition drops. */
  crumple(g, b, h, worn) {
    if (worn < 0.04) return;
    const r = rng(77), n = Math.round(10 + worn * 90);
    for (let i = 0; i < n; i++) {
      const x = r() * W, y = r() * H, a = r() * Math.PI, l = r.range(1, 5) * PX;
      const dx = Math.cos(a) * l, dy = Math.sin(a) * l;
      const k = 0.35 + worn * 0.6;
      for (const q of [g, b]) {
        q.lineWidth = 1.5;
        q.strokeStyle = `rgba(80,70,66,${0.2 * k})`;
        q.beginPath(); q.moveTo(x, y); q.lineTo(x + dx, y + dy); q.stroke();
        q.strokeStyle = `rgba(255,255,255,${0.5 * k})`;
        q.beginPath(); q.moveTo(x + 2, y + 2); q.lineTo(x + dx + 2, y + dy + 2); q.stroke();
      }
      const px = -dy * 0.35, py = dx * 0.35;
      const grd = h.createLinearGradient(x / 2, y / 2, (x + px) / 2, (y + py) / 2);
      grd.addColorStop(0, `rgba(20,20,20,${0.55 * k})`);
      grd.addColorStop(1, 'rgba(128,128,128,0)');
      h.fillStyle = grd;
      h.beginPath(); h.moveTo(x / 2, y / 2); h.lineTo((x + dx) / 2, (y + dy) / 2); h.lineTo((x + dx * 0.5 + px) / 2, (y + dy * 0.5 + py) / 2); h.fill();
    }
    if (worn > 0.45) {
      for (const q of [g, b]) {
        q.fillStyle = `rgba(150,128,96,${(worn - 0.45) * 0.28})`;
        q.fillRect(0, 0, W, H);
      }
    }
  }

  dispose() {
    for (const t of [this.tFront, this.tBack, this.tBump, this.mFront, this.mBack]) t.dispose();
  }
}

/** Texture from a drawing function, for printed signs, mats and the like. */
export function printed(w, h, draw, { fibre = 0.5 } = {}) {
  const c = canvas(w, h), g = c.getContext('2d');
  draw(g, w, h);
  g.globalCompositeOperation = 'multiply';
  g.globalAlpha = fibre;
  g.fillStyle = g.createPattern(fibres(), 'repeat');
  g.fillRect(0, 0, w, h);
  return asTexture(c);
}
