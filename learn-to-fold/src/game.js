// Holds the save, the scenes and the current screen, and moves between them.

import { abilities, repairSave } from './core/economy.js';
import { rebuild } from './core/paper.js';
import { recipeOps } from './core/recipe.js';
import { buildPlane, DEFAULT_WINGS } from './core/plane.js';
import { explain, measure, rate } from './core/stats.js';
import { Sound } from './audio/sound.js';
import { FlightView } from './render/flightView.js';
import { FoldView } from './render/foldView.js';
import { PlaneModel } from './render/planeMesh.js';
import { MenuView, PlaneView } from './render/sceneViews.js';
import { Stage } from './render/stage.js';
import { SheetSkin } from './render/textures.js';
import { button, h, sheet } from './ui/dom.js';
import { paperize, wipeSheet } from './ui/paper.js';

const KEY = 'paperplanez.save'; // the game's first name. Changing this would lose everyone's progress.
const WIPES = ['#ffd23f', '#f58468', '#93d2f0', '#93d188', '#fffdf8'];

export class Game {
  constructor(data) {
    Object.assign(this, data); // tuning, papers, shop, zones, recipes
    this.save = this.read();
    this.sound = new Sound();
    this.ui = document.getElementById('ui');
    this.stage = new Stage(document.querySelector('#stage canvas'));
    this.fold = new FoldView(this.stage);
    this.planes = new PlaneView(this.stage);
    this.menu = new MenuView(this.stage);
    this.flight = new FlightView(this.stage);
    this.skins = {};
    this.models = {};
    this.screens = {};
    this.applySettings();
    addEventListener('pointerdown', () => this.sound.wake(), { capture: true });
    addEventListener('keydown', (e) => { this.sound.wake(); this.key(e); });
    addEventListener('keyup', (e) => this.screen?.keyup?.(e));
    document.addEventListener('pointerover', (e) => { if (e.target.closest?.('.btn:not(:disabled)') !== this.over) { this.over = e.target.closest?.('.btn:not(:disabled)'); if (this.over) this.sound.hover(); } });
    document.addEventListener('click', (e) => { if (e.target.closest?.('.btn, .check')) this.sound.tap(); }, { capture: true });
    document.addEventListener('visibilitychange', () => { if (document.hidden) { this.screen?.hide?.(); this.sound.ctx?.suspend(); } else this.sound.ctx?.resume(); });
  }

  // ------------------------------------------------------------------ save

  read() {
    try { return repairSave(JSON.parse(localStorage.getItem(KEY))); } catch { return repairSave(null); }
  }

  store(next = this.save) {
    this.save = next;
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private windows may refuse; the game still plays */ }
  }

  set(key, value) {
    this.save.settings[key] = value;
    this.store();
    this.applySettings();
  }

  applySettings() {
    const s = this.save.settings;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const calm = s.calm || still;
    for (const v of [this.fold, this.planes, this.menu, this.flight]) v.calm = calm;
    document.body.classList.toggle('calm', calm);
    document.body.classList.toggle('large', s.largeText);
    this.calm = calm;
    this.sound.setLevels(s);
    this.stage.setQuality(s.quality);
  }

  get can() { return abilities(this.save, this.shop); }
  paper(id) { return this.papers.find((p) => p.id === id) ?? this.papers[0]; }
  get design() { return this.save.designs.find((d) => d.id === this.save.current) ?? null; }

  // ------------------------------------------------------------------ planes

  /** Everything derived from a design. Recomputed from its folds each time; nothing is stored. */
  work(d, sheet = rebuild(d.ops)) {
    const paper = this.paper(d.paper);
    const plane = buildPlane(sheet, { ...DEFAULT_WINGS, ...d.wings });
    const stats = measure(plane, sheet, paper, { condition: d.condition, wingSharp: d.sharp, clip: d.wings.clip }, this.tuning);
    return { sheet, paper, plane, stats, rating: rate(stats, this.tuning), notes: explain(stats) };
  }

  /** Each part of the game keeps one sheet texture and one plane mesh, and reuses them. */
  skin(slot, paper) {
    const s = this.skins[slot];
    if (s?.paper === paper) return s;
    const made = new SheetSkin(paper);
    this.skins[slot] = made;
    this.models[slot]?.reskin(made);
    s?.dispose();
    return made;
  }

  model(slot, d, w = this.work(d)) {
    const skin = this.skin(slot, w.paper);
    skin.draw(w.sheet.creases, d.scars ?? [], d.condition);
    if (this.models[slot]) this.models[slot].set(w.plane);
    else this.models[slot] = new PlaneModel(w.plane, skin);
    return this.models[slot];
  }

  recipeDesign(r) {
    const ops = recipeOps(r, 0.85);
    return { id: `recipe-${r.id}`, name: r.name, paper: 'notebook', ops, scars: [], sharp: 0.85, condition: 1, wings: { ...DEFAULT_WINGS, left: { ...r.wings }, right: { ...r.wings } } };
  }

  // ------------------------------------------------------------------ screens

  add(name, make) { this.screens[name] = make; }

  async go(name, params = {}, { wipe = true } = {}) {
    if (this.moving) return;
    this.moving = true;
    const sheet = document.getElementById('wipe');
    if (wipe && !this.calm && this.screen) {
      this.sound.page();
      wipeSheet(sheet, WIPES[(this.wipes = (this.wipes ?? -1) + 1) % WIPES.length]);
      sheet.className = ''; void sheet.offsetWidth; sheet.className = 'in';
      await wait(350);
    }
    this.closeModal();
    this.screen?.leave?.();
    this.screen?.el.remove();
    this.stage.paused = false;
    this.stage.canvas.onpointerdown = this.stage.canvas.onpointermove = this.stage.canvas.onpointerup = this.stage.canvas.onpointercancel = null;
    this.stage.canvas.style.cursor = '';
    try {
      this.screen = { name, ...this.screens[name](this, params) };
      this.screen.el.classList.add('screen', 'enter');
      this.ui.append(this.screen.el);
      this.screen.enter?.();
      this.stage.setInsets(this.screen.insets?.() ?? {});
    } finally {
      if (wipe && sheet.className === 'in') {
        await wait(60);
        sheet.className = 'out';
        setTimeout(() => { if (sheet.className === 'out') sheet.className = ''; }, 420);
      }
      this.moving = false;
    }
  }

  key(e) {
    if (e.target.matches?.('input[type=text]')) return;
    if (!document.getElementById('modal').hidden) { if (e.key === 'Escape') this.closeModal(); return; }
    this.screen?.key?.(e);
  }

  /** Re-aim the camera when panels change size. */
  reframe() { this.stage.setInsets(this.screen?.insets?.() ?? {}); }

  // ------------------------------------------------------------------ messages

  toast(text, tone = '#fffdf8') {
    const t = h('div.toast', { role: 'status' }, text), box = document.getElementById('toasts');
    while (box.children.length > 1) box.firstChild.remove();
    box.append(t);
    paperize(t, { color: tone, torn: 'lr', lift: 7 });
    setTimeout(() => { t.classList.add('bye'); setTimeout(() => t.remove(), 260); }, 2800);
  }

  modal(content, { color = '#fffdf8', onclose } = {}) {
    const m = document.getElementById('modal');
    const panel = sheet('div.panel', content);
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true');
    m.replaceChildren(panel);
    m.hidden = false;
    this.onModalClose = onclose;
    paperize(panel, { color, torn: 'b', rows: 1, lift: 16 });
    panel.querySelector('button')?.focus({ preventScroll: true });
    return panel;
  }

  closeModal() {
    const m = document.getElementById('modal');
    if (m.hidden) return;
    m.hidden = true; m.replaceChildren();
    const f = this.onModalClose; this.onModalClose = null; f?.();
  }

  confirm(title, text, yes, act, tone = 'coral') {
    this.modal([h('h2', {}, title), h('p', {}, text), h('div.row', {}, button(yes, () => { this.closeModal(); act(); }, { tone }), button('Keep it as it is', () => this.closeModal()))]);
  }
}


export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
