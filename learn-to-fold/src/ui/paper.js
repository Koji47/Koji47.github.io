// Gives HTML elements a body made of paper. Each panel gets its own canvas with torn or cut edges,
// fibres, folds and a shadow, drawn once and redrawn only when the panel changes size.

import { noise1, rng } from '../core/rng.js';
import { paleFibres } from '../render/textures.js';

const PAD = 26;
let count = 0;

/**
 * opts: color, torn ('' or any of 'tblr'), rows/cols (fold lines left by unfolding), rule (ruled lines),
 * grid, holes (punched margin), tape (array of corners), perf (ticket edge), lift (shadow size), seed
 */
export function paperize(el, opts = {}) {
  const o = { color: '#fffdf8', torn: '', rows: 0, cols: 0, lift: 10, seed: ++count, ...opts };
  el.classList.add('papered');
  let c = el.querySelector(':scope > canvas.paper-bg');
  if (!c) {
    c = document.createElement('canvas');
    c.className = 'paper-bg';
    c.setAttribute('aria-hidden', 'true');
    el.prepend(c);
  }
  const draw = () => {
    const w = el.offsetWidth, h = el.offsetHeight;
    if (!w || !h) return;
    const k = Math.min(2, devicePixelRatio || 1);
    c.width = (w + PAD * 2) * k; c.height = (h + PAD * 2) * k;
    c.style.width = `${w + PAD * 2}px`; c.style.height = `${h + PAD * 2}px`;
    const g = c.getContext('2d');
    g.scale(k, k); g.translate(PAD, PAD);
    paint(g, w, h, o);
  };
  el._paper?.disconnect();
  let last = '';
  el._paper = new ResizeObserver(() => {
    const now = `${el.offsetWidth}x${el.offsetHeight}`;
    if (now !== last) { last = now; draw(); }
  });
  el._paper.observe(el);
  draw();
  return el;
}

/** Outline with each side either cut nearly straight or torn. inset pushes torn sides in, to show the core. */
function outline(w, h, o, inset) {
  const p = new Path2D(), pts = [], s = o.seed * 13;
  const side = (key, len, at) => {
    const torn = o.torn.includes(key), n = Math.max(2, Math.round(len / (torn ? 5 : 46)));
    for (let i = 0; i < n; i++) {
      const u = i / n, x = u * len;
      const rough = torn ? noise1(x * 0.045, s + key.charCodeAt(0)) * 4.5 + noise1(x * 0.31, s + 3) * 1.7 + inset * (2.6 + noise1(x * 0.12, s + 7) * 2.2) : noise1(x * 0.02, s + key.charCodeAt(0)) * 0.9;
      pts.push(at(x, torn && (i === 0) ? rough * 0.4 : rough));
    }
  };
  side('t', w, (x, d) => [x, d]);
  side('r', h, (x, d) => [w - d, x]);
  side('b', w, (x, d) => [w - x, h - d]);
  side('l', h, (x, d) => [d, h - x]);
  pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
  p.closePath();
  return p;
}

function ticket(w, h) {
  const p = new Path2D(), r = 4.2, step = 13;
  p.moveTo(0, 0); p.lineTo(w, 0);
  const n = Math.max(1, Math.floor(h / step)), gap = h / n;
  for (let i = 0; i < n; i++) p.arc(w, gap * (i + 0.5), r, -Math.PI / 2, Math.PI / 2, true);
  p.lineTo(w, h); p.lineTo(0, h);
  for (let i = n - 1; i >= 0; i--) p.arc(0, gap * (i + 0.5), r, Math.PI / 2, -Math.PI / 2, true);
  p.closePath();
  return p;
}

function paint(g, w, h, o) {
  const r = rng(o.seed * 101 + 3);
  const shape = o.perf ? ticket(w, h) : outline(w, h, o, 0);
  g.save();
  g.shadowColor = 'rgba(38,26,48,.34)'; g.shadowBlur = o.lift * 1.5 * 1.3; g.shadowOffsetX = o.lift * 0.35 * 2; g.shadowOffsetY = o.lift * 0.6 * 2;
  g.fillStyle = o.torn ? '#fffefb' : o.color;
  g.fill(shape);
  g.restore();
  // A tight contact shadow keeps it looking thin.
  g.save(); g.fillStyle = '#fffefb'; g.shadowColor = 'rgba(38,26,48,.35)'; g.shadowBlur = 2; g.shadowOffsetY = 1.4; g.fill(shape); g.restore();

  g.save();
  g.clip(shape);
  g.fillStyle = o.torn ? '#fffefb' : o.color;
  g.fillRect(0, 0, w, h);
  const face = o.torn ? outline(w, h, o, 1) : shape;
  g.clip(face);
  g.fillStyle = o.color;
  g.fillRect(-4, -4, w + 8, h + 8);

  if (o.rule) {
    g.strokeStyle = 'rgba(92,150,205,.38)'; g.lineWidth = 1;
    for (let y = o.rule; y < h; y += 28) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(w, y + 0.5); g.stroke(); }
    g.strokeStyle = 'rgba(224,90,80,.55)';
    g.beginPath(); g.moveTo(40.5, 0); g.lineTo(40.5, h); g.stroke();
  }
  if (o.grid) {
    g.strokeStyle = 'rgba(70,130,150,.16)'; g.lineWidth = 1;
    for (let x = 0; x < w; x += 18) { g.beginPath(); g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, h); g.stroke(); }
    for (let y = 0; y < h; y += 18) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(w, y + 0.5); g.stroke(); }
  }

  // Each panel between folds catches the light a little differently.
  const xs = [0, ...Array.from({ length: o.cols }, (_, i) => (w * (i + 1)) / (o.cols + 1) + r.range(-3, 3)), w];
  const ys = [0, ...Array.from({ length: o.rows }, (_, i) => (h * (i + 1)) / (o.rows + 1) + r.range(-3, 3)), h];
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) {
    const x0 = xs[i], x1 = xs[i + 1], y0 = ys[j], y1 = ys[j + 1], up = (i + j) % 2 === 0;
    const gr = g.createLinearGradient(x0, y0, o.cols ? x1 : x0, y1);
    gr.addColorStop(0, up ? 'rgba(255,255,255,.4)' : 'rgba(60,40,70,.04)');
    gr.addColorStop(1, up ? 'rgba(60,40,70,.035)' : 'rgba(255,255,255,.3)');
    g.fillStyle = gr;
    g.fillRect(x0, y0, x1 - x0, y1 - y0);
  }
  const fold = (x0, y0, x1, y1) => {
    const v = x0 === x1, d = v ? [1, 0] : [0, 1];
    for (const [off, c, lw] of [[0, 'rgba(60,40,70,.17)', 1.2], [1.3, 'rgba(255,255,255,.85)', 1.3], [-3, 'rgba(60,40,70,.035)', 5]]) {
      g.strokeStyle = c; g.lineWidth = lw;
      g.beginPath(); g.moveTo(x0 + d[0] * off, y0 + d[1] * off); g.lineTo(x1 + d[0] * off, y1 + d[1] * off); g.stroke();
    }
  };
  xs.slice(1, -1).forEach((x) => fold(x, 0, x, h));
  ys.slice(1, -1).forEach((y) => fold(0, y, w, y));

  g.globalCompositeOperation = 'multiply';
  g.globalAlpha = 0.9;
  g.fillStyle = g.createPattern(paleFibres(), 'repeat');
  g.translate(-r() * 200, -r() * 200);
  g.fillRect(0, 0, w + 400, h + 400);
  g.restore();

  // The cut edge catches light on top and shade below.
  g.save();
  g.clip(shape);
  g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.55)'; g.translate(0, 1); g.stroke(shape);
  g.translate(0, -2); g.strokeStyle = 'rgba(50,30,60,.13)'; g.stroke(shape);
  g.restore();

  if (o.holes) {
    for (let y = 34; y < h - 20; y += Math.max(70, (h - 68) / Math.max(1, Math.round((h - 68) / 130)))) {
      g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(19, y, 7, 0, 7); g.fill(); g.restore();
      g.strokeStyle = 'rgba(50,30,60,.25)'; g.lineWidth = 1.2; g.beginPath(); g.arc(19, y, 7, Math.PI, Math.PI * 1.9); g.stroke();
    }
  }
  for (const t of o.tape ?? []) {
    const [x, y, a] = { tl: [8, 6, -0.7], tr: [w - 8, 6, 0.7], bl: [8, h - 6, 0.7], br: [w - 8, h - 6, -0.7], t: [w / 2, 1, 0.04] }[t];
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = 'rgba(255,226,140,.82)'; g.shadowColor = 'rgba(40,20,50,.2)'; g.shadowBlur = 3; g.shadowOffsetY = 1;
    const L = t === 't' ? 42 : 27;
    g.beginPath(); g.moveTo(-L, -10);
    for (let i = 0; i <= 6; i++) g.lineTo(L + (i % 2 ? 2.5 : 0), -10 + i * 3.4);
    for (let i = 6; i >= 0; i--) g.lineTo(-L - (i % 2 ? 2.5 : 0), -10 + i * 3.4);
    g.fill();
    g.shadowColor = 'transparent'; g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(-L, -7, L * 2, 4);
    g.restore();
  }
}

/** Publish the fibre tile to CSS so buttons can wear it too. */
export function fibreForCss() {
  return new Promise((done) => paleFibres().toBlob((b) => {
    document.documentElement.style.setProperty('--fibre', `url(${URL.createObjectURL(b)})`);
    done();
  }));
}

/** The full-screen sheet that sweeps across between screens. */
export function wipeSheet(canvas, color) {
  const w = innerWidth * 1.25, h = innerHeight;
  canvas.width = w; canvas.height = h;
  paint(canvas.getContext('2d'), w, h, { color, torn: 'lr', rows: 1, cols: 3, lift: 16, seed: 4 });
}
