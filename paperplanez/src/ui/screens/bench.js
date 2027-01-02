// The folding desk. Turns drags into folds, and keeps the list of folds that is the plane.

import { apply, bisector, bounds, dist, lerp, reflectPoint, signedDist } from '../../core/geom.js';
import { hasRecipe, learn } from '../../core/economy.js';
import { missBy, mirrored, stepOp } from '../../core/recipe.js';
import { applyOp, foldCount, newSheet, placed, planFold, rebuild, refuseFold } from '../../core/paper.js';
import { pointToSegment, snapFold, snapGrab } from '../../core/snap.js';
import { creaseOnSheet } from '../../render/foldView.js';
import { DEFAULT_WINGS } from '../../core/plane.js';
import { button, h, icon } from '../dom.js';
import { paperize } from '../paper.js';
import { noteList, statBlock } from '../stats.js';
import { wait } from '../../game.js';

export function bench(game, { guide = null, memory: byHeart = false, resume = false, paper = null, from = null } = {}) {
  const view = game.fold, { save, can } = game;
  const start = resume && save.draft ? save.draft : from ? { ops: from.ops, scars: from.scars ?? [], condition: 1, paper: from.paper } : null;
  let ops = [...(start?.ops ?? [])], scars = [...(start?.scars ?? [])], condition = start?.condition ?? 1;
  let sheetOf = game.paper(paper ?? start?.paper ?? game.design?.paper ?? 'notebook');
  if (!save.owned.papers.includes(sheetOf.id)) sheetOf = game.papers[0];
  let sheet = rebuild(ops);
  let dir = 'v', flap = false, held = null, rub = null, hover = null, gone = false, quiet = false, maybe = null;
  // The recipe being followed. plan is its steps, in the order this player is folding them.
  let recipe = null, plan = [], step = 0, memory = false, hints = 0, shown = true, heart = '';
  let lazy = false; // the desk is folding the whole plane by itself

  // ------------------------------------------------------------------ panels
  const stats = statBlock(), notes = h('div.more');
  const tools = h('div.tools'), coach = h('div.panel.guide', { hidden: true });
  const float = h('div.float', { hidden: true });
  const folds = h('span', {}, '');
  const side = h('aside.panel.side.stack', { 'aria-label': 'What this shape will do' },
    h('div.top', {}, h('h3', {}, 'How it will fly'), folds), stats, notes,
    button('Make the wings', () => finish(), { tone: 'sun', ic: 'next', id: 'make-wings' }));
  const swapBtn = button('', () => swapDir(), { title: 'Fold direction' });
  const flapBtn = can.flap && button('Top flap only', () => { flap = !flap; flapBtn.setAttribute('aria-pressed', String(flap)); }, { pressed: flap });
  const undoBtn = button('Unfold', () => unfold(), { ic: 'undo', title: 'Unfold the last fold. The crease stays.' });
  const act = { flip: button('Flip over', () => turnOp({ t: 'flip' }), { ic: 'flip' }), turn: button('Turn', () => turnOp({ t: 'turn' }), { ic: 'turn' }) };
  tools.append(swapBtn, ...(flapBtn ? [flapBtn] : []), undoBtn, act.flip, act.turn, button('New sheet', () => fresh(), { ic: 'sheet' }));
  const el = h('div.bench', {},
    h('div.top', {},
      h('div.row', {}, button('', () => game.go('menu'), { ic: 'back', title: 'Back to the menu' }), h('h2', {}, 'Folding desk')),
      h('div.row', {}, button('Recipes', () => pickGuide(), { small: true, ic: 'help' }), button(sheetOf.name, () => pickPaper(), { small: true, ic: 'sheet', id: 'paper-btn' }))),
    side, tools, coach, float);

  const swapLabel = () => {
    swapBtn.querySelector('.face').replaceChildren(icon(dir === 'v' ? 'valley' : 'mountain', 21), h('span', {}, dir === 'v' ? 'Valley fold' : 'Mountain fold'));
    swapBtn.title = dir === 'v' ? 'Valley: folds towards you. Holds its shape best.' : 'Mountain: folds away underneath. Smoother, but looser.';
  };
  const swapDir = () => { dir = dir === 'v' ? 'm' : 'v'; swapLabel(); game.toast(dir === 'v' ? 'Valley: the paper folds towards you, on top.' : 'Mountain: the paper folds away, underneath.'); };

  /** A recipe may ask for more folds than the player could plan alone. */
  const limit = () => Math.max(can.folds, recipe ? plan.filter((s) => !s.undo && !s.do).length + 1 : 0);
  const refresh = () => {
    const n = foldCount(sheet);
    folds.replaceChildren(h('b', {}, `${n}`), ` of ${limit()} folds`);
    undoBtn.disabled = !ops.length;
    const d = current();
    const w = game.work(d);
    stats.set(w);
    notes.replaceChildren(n ? noteList(w.notes.filter((c) => c.tone !== 'good').concat(w.notes.filter((c) => c.tone === 'good')), 2) : h('p', {}, 'Grab a corner or an edge and drag it over. Folding paper towards the top makes the nose heavier.'));
    el.querySelector('#make-wings').disabled = !n;
    game.store({ ...game.save, draft: ops.length || scars.length ? { ops, scars, condition, paper: sheetOf.id } : null });
  };
  const keelFor = () => { const b = bounds(sheet.facets.map(placed)); return Math.abs(b.cx) < 0.6 ? 0 : b.cx; };
  const current = () => ({ ops, scars, condition, paper: sheetOf.id, sharp: can.sharp, wings: { ...DEFAULT_WINGS, keel: keelFor(), ...(recipe ? { left: recipe.wings, right: recipe.wings } : {}) } });
  const rest = (jump = false) => { view.setSheet(sheet, { scars, condition, jump }); refresh(); };

  // ------------------------------------------------------------------ changing the paper
  const fresh = () => {
    const go = () => {
      ops = []; scars = []; condition = 1; sheet = newSheet(); rub = null;
      if (recipe) begin(recipe, memory);
      game.sound.turn(); rest(); tell();
    };
    if (ops.length > 1) game.confirm('Start a new sheet?', 'The one on the desk goes in the bin.', 'New sheet', go); else go();
  };

  const commit = (op, from0 = 0, done) => {
    rub = null; quiet = true;
    view.clearGuides();
    game.sound.lift();
    view.playFold(op, {
      from: from0, time: lazy ? 0.42 : 0.34 + 0.3 * (1 - from0), loose: view.drag?.loose ?? 0.8,
      onLand: () => game.sound.crease(0.6 + op.sharp * 0.5),
      done: () => {
        if (gone) return;
        ops = [...ops, op];
        const layers = Math.max(...sheet.facets.map((f) => f.level)) + 1;
        sheet = applyOp(sheet, op);
        if (layers > sheetOf.maxLayers * 0.7) condition = Math.max(0.3, condition - 0.02);
        quiet = false;
        rest();
        startRub();
        done?.();
      },
    });
  };

  const unfold = (cb) => {
    if (!ops.length || view.busy) return;
    const op = ops.at(-1);
    quiet = true; rub = null; view.clearGuides();
    const end = () => { if (gone) return; quiet = false; rest(); if (typeof cb === 'function') cb(); else if (recipe) { step = Math.max(0, firstUnmet()); shown = !memory; tell(); } };
    if (op.t !== 'fold') {
      ops = ops.slice(0, -1);
      if (op.t === 'flip') { game.sound.turn(); view.playTurn({ t: 'flip' }, { done: () => { sheet = rebuild(ops); end(); } }); } else { game.sound.turn(); view.playTurn({ t: 'turn', deg: -90 }, { done: () => { sheet = rebuild(ops); end(); } }); }
      return;
    }
    if (op.t === 'collapse') {
      ops = ops.slice(0, -1); sheet = rebuild(ops); game.sound.unfold();
      view.skin.draw(sheet.creases, scars, condition);
      view.playUnfold(op, sheet, { time: 0.9, done: end });
      return;
    }
    const made = sheet.creases.filter((c) => c.op === ops.length - 1).map((c) => ({ a: c.a, b: c.b, sharp: c.sharp }));
    ops = ops.slice(0, -1);
    scars = [...scars, ...made].slice(-40);
    sheet = rebuild(ops);
    if (typeof cb !== 'function') condition = Math.max(0.3, condition - game.tuning.economy.undoWear);
    view.skin.draw(sheet.creases, scars, condition);
    game.sound.unfold();
    view.playUnfold(op, sheet, { done: end });
  };

  const turnOp = (op) => {
    if (view.busy) return;
    quiet = true; rub = null; view.clearGuides(); game.sound.turn();
    view.playTurn(op, { done: () => { if (gone) return; ops = [...ops, op]; sheet = applyOp(sheet, op); quiet = false; rest(); if (!recipe || !plan[step]) { tell(); return; } if (plan[step].do === op.t) advance(); else putBack(memory ? 'That is not the next step. Have another think.' : 'Not yet. Follow the red arrow first.'); } });
  };

  /** The one move that is not a single fold: five creases closing together. */
  const collapse = (op, from0) => {
    rub = null; quiet = true; view.clearGuides(); game.sound.lift();
    view.playFold(op, {
      from: from0, time: lazy ? 1 : 0.5 + 1.1 * (1 - from0), onLand: () => game.sound.crease(1.2),
      done: () => { if (gone) return; ops = [...ops, op]; sheet = applyOp(sheet, op); quiet = false; rest(); if (recipe && plan[step]) advance(); else tell(); },
    });
  };

  // ------------------------------------------------------------------ rubbing a crease sharp
  const startRub = () => {
    const op = ops.at(-1);
    if (!op || op.t !== 'fold' || op.sharp > 0.93) { if (!recipe) view.clearGuides(); return; }
    const seg = creaseOnSheet(sheet, ops.length - 1);
    if (!seg || dist(...seg) < 1.5) return;
    rub = { seg, base: op.sharp, bins: new Array(12).fill(0), at: null };
    view.dashed(...seg, { color: '#ffd23f', width: 0.3, z: 1.1 });
    if (!lazy && (game.save.seen.rub ?? 0) < 3) { game.save.seen.rub = (game.save.seen.rub ?? 0) + 1; game.toast('Rub along the yellow line to sharpen the crease.'); }
  };
  const doRub = (q) => {
    const [a, b] = rub.seg, L = dist(a, b);
    if (pointToSegment(q, a, b) > 2) { rub.at = null; return; }
    const u = Math.max(0, Math.min(0.999, ((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / (L * L)));
    const was = rub.at ?? u;
    rub.at = u;
    const from1 = Math.floor(Math.min(was, u) * 12), to1 = Math.floor(Math.max(was, u) * 12);
    for (let i = from1; i <= to1; i++) rub.bins[i] = Math.min(1, rub.bins[i] + Math.abs(u - was) * 2.2 * can.rub + (was === u ? 0 : 0.18 * can.rub));
    if (Math.abs(u - was) > 0.01) game.sound.rub(0.8);
    const cover = rub.bins.reduce((x, y) => x + y, 0) / 12;
    view.clearGuides();
    view.dashed(a, b, { color: '#ffd23f', width: 0.3, z: 1.1 });
    for (let i = 0; i < 12; i++) if (rub.bins[i] > 0.6) view.dashed(lerp(a, b, i / 12), lerp(a, b, (i + 1) / 12), { color: '#2f9e63', width: 0.34, dash: L / 12, gap: 0.001, z: 1.15 });
    rub.cover = cover;
    if (cover > 0.94) endRub(true);
  };
  const endRub = (full) => {
    if (!rub?.cover) return;
    const sharp = Math.min(1, rub.base + (1 - rub.base) * (full ? 1 : rub.cover));
    const last = ops.length - 1;
    ops = ops.map((o, i) => (i === last ? { ...o, sharp } : o));
    sheet = rebuild(ops);
    if (full) { rub = null; view.clearGuides(); game.sound.crease(1.1); if (!quiet) game.toast('Sharp as a ruler.', '#dff4da'); }
    rest();
    if (!full && rub) view.dashed(...rub.seg, { color: '#ffd23f', width: 0.3, z: 1.1 });
    if (recipe) tell();
  };

  /** Rub the newest crease from end to end, as a finger would. */
  const autoRub = async () => {
    if (!rub) return;
    quiet = true;
    const [a, b] = rub.seg, n = 7;
    for (let i = 1; i <= n; i++) {
      view.clearGuides();
      view.dashed(a, b, { color: '#ffd23f', width: 0.3, z: 1.1 });
      view.dashed(a, lerp(a, b, i / n), { color: '#2f9e63', width: 0.34, dash: (dist(a, b) * i * 0.99) / n, gap: 0.001, z: 1.15 });
      if (i % 2) game.sound.rub(0.8);
      await wait(lazy ? 28 : 45);
      if (gone) return;
    }
    rub.cover = 1;
    endRub(true);
    quiet = false;
  };

  // ------------------------------------------------------------------ dragging
  const onPaper = (q, slack = 0.4) => sheet.facets.some((f) => { const w = placed(f); let s = 0; return w.every((a, i) => { const b = w[(i + 1) % w.length], c = ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) / (dist(a, b) || 1); if (Math.abs(c) < slack) return true; if (!s) s = Math.sign(c); return Math.sign(c) === s; }); });

  const proposal = (q) => {
    let l = snapFold(sheet, held.p, q, { radius: game.save.settings.snap, scars }), pick = flap ? held.p : 'all', best = 2.4;
    for (const i of recipe ? allowed() : []) {
      const t = plan[i];
      if (t.do) continue;
      const want = bisector(t.from, t.to), miss = dist(reflectPoint(want, held.p), q);
      if (signedDist(want, held.p) > 0.2 && miss < best) { best = miss; l = { ...want, snap: memory ? l.snap : 'just right', right: true }; pick = t.pick ?? 'all'; }
    }
    return { t: 'fold', p: l.p, n: l.n, dir, pick, sharp: can.sharp, snap: l.snap, right: l.right };
  };

  const moveDrag = (q, e) => {
    const d = dist(held.p, q);
    held.q = q;
    view.clearGuides();
    if (d < 0.9) { view.setSheet(sheet, { scars, condition }); float.hidden = true; held.op = null; return; }
    const s = recipe && plan[step];
    if (s?.do === 'collapse') {
      // The drag closes the whole base, in proportion to how far the top edge has come.
      const way = [s.to[0] - s.from[0], s.to[1] - s.from[1]], L = way[0] ** 2 + way[1] ** 2;
      const k = Math.max(0, Math.min(0.97, ((q[0] - held.p[0]) * way[0] + (q[1] - held.p[1]) * way[1]) / L));
      held.op = stepOp(s, can.sharp); held.bad = null; held.amount = k;
      view.showFold(held.op, k);
      return;
    }
    const op = proposal(q);
    held.op = op;
    const bad = foldCount(sheet) >= limit() ? `That is all ${limit()} folds you can manage for now.` : refuseFold(sheet, op, { maxLayers: sheetOf.maxLayers });
    held.bad = bad;
    const reach = signedDist(op, held.p) * 2;
    view.showFold(op, Math.min(0.97, reach / 3.2), Math.min(0.85, reach * 0.17));
    held.amount = Math.min(0.97, reach / 3.2);
    const ends = [...planFold(sheet, op).moving].filter((p) => p.cut).flatMap((p) => p.cut.map((c) => apply(p.f.xf, c)));
    if (ends.length >= 2) {
      let pair = [ends[0], ends[1]];
      for (const a of ends) for (const b of ends) if (dist(a, b) > dist(...pair)) pair = [a, b];
      view.dashed(...pair, { color: bad ? '#c93036' : op.snap ? '#2f9e63' : '#ffffff', width: 0.2, z: 2.4 });
    }
    if (op.snap && op.snap !== held.snap) game.sound.tap();
    held.snap = op.snap;
    const text = bad ? 'Too thick or too small' : op.snap;
    float.hidden = !text;
    if (text) { float.textContent = bad ? shortBad(bad) : text; float.className = `float${bad ? ' bad' : ''}`; float.style.transform = `translate(${Math.min(innerWidth - 190, e.clientX + 18)}px, ${Math.max(8, e.clientY - 42)}px)`; }
  };
  const shortBad = (t) => (t.includes('thick') ? 'too thick' : t.includes('all ') ? 'no folds left' : 'not enough paper');

  const drop = () => {
    float.hidden = true;
    const { op, bad, amount } = held;
    held = null;
    if (!op) { rest(); tell(); return; }
    if (op.t === 'collapse') {
      if (amount > 0.4) collapse(op, amount);
      else { quiet = true; view.playUnfold(op, sheet, { time: 0.4, done: () => { quiet = false; rest(); tell(); } }); view.anim.start = amount; }
      return;
    }
    if (bad) {
      game.toast(bad, '#ffd8cd'); game.sound.nope();
      quiet = true; view.clearGuides();
      view.playUnfold(op, sheet, { time: 0.3, done: () => { quiet = false; rest(); tell(); } });
      return;
    }
    const { snap, right, ...clean } = op;
    void snap;
    commit(clean, amount, () => afterFold(right, clean));
  };

  const canvas = game.stage.canvas;
  const down = (e) => {
    if (view.busy || quiet || held || lazy || e.button > 0) return;
    canvas.setPointerCapture(e.pointerId);
    const q = view.pick(e.clientX, e.clientY);
    const p = snapGrab(sheet, q, e.pointerType === 'touch' ? 1.9 : 1.1);
    if (rub && pointToSegment(q, ...rub.seg) < 1.5) {
      // A press on a fresh crease could mean rubbing it or picking the paper up. The first movement tells which.
      if (onPaper(p)) { maybe = { q, p, end: Math.min(dist(p, rub.seg[0]), dist(p, rub.seg[1])) < 1.2 }; return; }
      rub.on = true; rub.at = null; doRub(q); return;
    }
    if (!onPaper(p)) return;
    if (rub) rub = null;
    view.clearGuides();
    held = { p, q };
    game.sound.lift();
    canvas.style.cursor = 'grabbing';
  };
  const move = (e) => {
    const q = view.pick(e.clientX, e.clientY);
    if (maybe) {
      const d = [q[0] - maybe.q[0], q[1] - maybe.q[1]], l = Math.hypot(...d);
      if (l < 0.5) return;
      const [a, b] = rub.seg, along = Math.abs(d[0] * (b[0] - a[0]) + d[1] * (b[1] - a[1])) / (l * dist(a, b));
      const { p, end } = maybe;
      // When the next step starts here, its direction counts too: some folds run close to the last crease.
      const next = (recipe ? allowed() : []).map((i) => plan[i]).filter((t) => t.from && dist(t.from, p) < 1.5)
        .map((t) => (d[0] * (t.to[0] - t.from[0]) + d[1] * (t.to[1] - t.from[1])) / (l * dist(t.from, t.to)));
      maybe = null;
      if (along > (end ? 0.94 : 0.75) && along >= Math.max(...next, 0)) { rub.on = true; rub.at = null; } else { rub = null; view.clearGuides(); held = { p, q }; game.sound.lift(); canvas.style.cursor = 'grabbing'; }
    }
    if (rub?.on) { doRub(q); return; }
    if (held) { moveDrag(q, e); return; }
    if (view.busy || quiet || e.pointerType === 'touch') return;
    const p = snapGrab(sheet, q), near = onPaper(p);
    canvas.style.cursor = rub && pointToSegment(q, ...rub.seg) < 1.5 ? 'ew-resize' : near ? 'grab' : '';
    const at = near && dist(p, q) > 0 ? p : null;
    if ((at && !hover) || (!at && hover) || (at && hover && dist(at, hover.p) > 0.05)) {
      if (hover) { view.guides.remove(hover.m); hover = null; }
      if (at) hover = { p: at, m: view.dot(at, { color: '#ffffff', r: 0.62, ring: true, z: 1.4 }) };
    }
  };
  const up = () => {
    canvas.style.cursor = '';
    maybe = null;
    if (rub?.on) { rub.on = false; endRub(false); return; }
    if (held) drop();
  };

  // ------------------------------------------------------------------ guided folds
  const firstUnmet = () => {
    // Steps already on the sheet, ignoring the ones that are opened up again.
    const real = plan.map((s, i) => [s, i]).filter(([s]) => !s.undo);
    const i = real[ops.length]?.[1] ?? plan.length;
    return i > 0 && plan[i - 1]?.undo && !scars.length ? i - 1 : i;
  };

  /** Steps that would be right just now: the next one, its mirror image, or the fold that a skipped crease leads up to. */
  const allowed = () => {
    const out = plan[step] ? [step] : [];
    if (mirrored(plan[step], plan[step + 1])) out.push(step + 1);
    if (memory) { let i = step; while (plan[i]?.undo) i++; if (i > step && plan[i]) { out.push(i); if (mirrored(plan[i], plan[i + 1])) out.push(i + 1); } }
    return out;
  };
  const begin = (r, byHeart = false) => {
    setLazy(false);
    recipe = r; plan = [...r.steps]; step = 0; memory = byHeart; hints = 0; shown = !byHeart;
    ops = []; scars = []; condition = 1; sheet = newSheet(); dir = 'v'; flap = false; rub = null;
    if (flapBtn) flapBtn.setAttribute('aria-pressed', 'false');
    if (r.layers > sheetOf.maxLayers) {
      game.toast(`${r.name} gets ${r.layers} layers thick. ${sheetOf.name} can only take ${sheetOf.maxLayers}, so here is some notebook paper.`);
      sheetOf = game.papers[0]; view.setSkin(game.skin('bench', sheetOf));
      el.querySelector('#paper-btn span:last-child').textContent = sheetOf.name;
    }
    swapLabel();
  };
  const setLazy = (v) => { lazy = v; tools.inert = side.inert = v; };
  const leaveGuide = () => { setLazy(false); recipe = null; memory = false; view.clearGuides(); tell(); };

  const WHERE = { flip: 'flip', turn: 'turn' };
  const tell = () => {
    for (const k of ['flip', 'turn']) act[k].classList.toggle('next', false);
    if (!recipe) { coach.hidden = true; game.reframe(); return; }
    const s = plan[step];
    coach.hidden = false;
    view.clearGuides();
    if (rub) view.dashed(...rub.seg, { color: '#ffd23f', width: 0.3, z: 1.1 });
    const dots = h('div.steps', { 'aria-hidden': 'true' }, plan.map((_, i) => h(`i${i < step ? '.on' : i === step ? '.now' : ''}`)));
    const secret = s && memory && !shown;
    const words = !s ? (memory ? heart : 'That is the folding done. Now crease the wings and see what you have made.')
      : secret ? `Step ${step + 1} of ${plan.length}. What comes next?` : s.text;
    coach.replaceChildren(...[
      h('div.row', {}, h('h3', {}, recipe.name), dots),
      s?.learn && !secret && h('div.learn', {}, 'New: ', s.learn.charAt(0).toLowerCase() + s.learn.slice(1)),
      h('p', { 'aria-live': 'polite' }, words),
      h('div.row', {},
        !s ? button('Make the wings', () => finish(), { small: true, tone: 'sun', ic: 'next' })
          : secret ? button('Show me', () => { shown = true; hints++; tell(); }, { small: true, ic: 'help' })
            : lazy ? button('Stop here', () => { setLazy(false); tell(); }, { small: true, ic: 'pause' })
              : !memory && button('Do it for me', () => autoAll(), { small: true, tone: 'sun', ic: 'play', title: 'Folds and creases the whole plane, wings and all' }),
        s && !secret && !lazy && button('Just this step', () => auto(), { small: true }),
        !s && !memory && !game.save.learned[recipe.id] && button('Fold it from memory', () => { begin(recipe, true); rest(); tell(); }, { small: true, side: `${recipe.reward} stamps` }),
        !lazy && button('Leave the guide', leaveGuide, { small: true })),
    ].filter(Boolean));
    game.reframe();
    paperize(coach, { color: memory ? '#dcefff' : '#fff3b8', torn: 'b', tape: ['t'], lift: 9, seed: 21 });
    if (!s || secret || lazy) return;
    if (WHERE[s.do]) { act[s.do].classList.add('next'); return; }
    if (s.do === 'collapse') {
      const [x, y] = s.p, r = 10.5;
      for (const [p, q] of [[[x - r, y], [x + r, y]], [[x, y], [x - r, y - r]], [[x, y], [x + r, y - r]]]) view.dashed(p, q, { color: '#e5484d', width: 0.18 });
    } else {
      if (!memory && dir !== s.dir) { dir = s.dir; swapLabel(); }
      const ends = [...planFold(sheet, stepOp(s)).moving].filter((p) => p.cut).flatMap((p) => p.cut.map((c) => apply(p.f.xf, c)));
      let pair = [ends[0], ends[1]];
      for (const a of ends) for (const b of ends) if (dist(a, b) > dist(...pair)) pair = [a, b];
      if (pair[1]) view.dashed(...pair, { color: '#e5484d', width: 0.18 });
    }
    view.arrow(s.from, s.to);
    view.dot(s.from, { color: '#e5484d', r: 0.55 });
    view.dot(s.to, { color: '#e5484d', r: 0.7, ring: true });
  };

  /** Called when a step is finished, by hand or by the guide. */
  const advance = (i = step) => {
    if (i === step + 1 && mirrored(plan[step], plan[i])) { [plan[step], plan[i]] = [plan[i], plan[step]]; i = step; } // did the other side first
    step = i + 1; shown = !memory;
    if (!plan[step]) finale();
    tell();
    if (lazy) onward();
  };
  const finale = () => {
    if (!memory) { game.sound.cash(); return; }
    if (hints) { heart = `Done, with ${hints === 1 ? 'one hint' : `${hints} hints`}. Fold it again without any to know it by heart.`; game.sound.cash(); return; }
    const { save: next, paid } = learn(game.save, recipe);
    heart = paid ? `From memory, without a single hint. You know this plane by heart. ${paid} stamps are yours.` : 'From memory again. You really do know this one.';
    game.store(next);
    game.sound.fanfare();
  };
  /** Put back something that was not the next step. */
  const putBack = (why) => {
    game.toast(why, '#ffd8cd');
    wait(500).then(() => { if (!gone && recipe) { const keep = scars; unfold(() => { scars = keep; rest(); tell(); }); } });
  };
  const ASK = { flip: 'Turn the sheet over first.', turn: 'Turn the sheet sideways first.', collapse: 'The sheet wants to collapse first. Draw the top edge down.' };
  const afterFold = (right, op) => {
    if (!recipe || !plan[step]) { if (recipe) tell(); return; }
    const fits = allowed().filter((i) => missBy(plan[i], op) < (right ? 2.5 : 0.4)).sort((x, y) => missBy(plan[x], op) - missBy(plan[y], op));
    const i = fits[0];
    if (i === undefined) { putBack(memory ? (shown && ASK[plan[step].do]) || 'That is not the next fold. Have another think.' : ASK[plan[step].do] ?? 'Close, but not on the line. Open it and try again.'); return; }
    const s = plan[i];
    if (op.dir !== s.dir) { putBack(s.dir === 'm' ? 'Right line, but it folds away from you. Switch to a mountain fold.' : 'Right line, but it folds towards you. Switch to a valley fold.'); return; }
    if (!!s.pick !== Array.isArray(op.pick)) { putBack(s.pick ? 'Only the top flap folds here.' : 'All the layers fold together here.'); return; }
    if (s.undo) {
      if (!lazy) game.toast(s.after);
      rub = null; view.clearGuides();
      wait(lazy ? 120 : 900).then(() => { if (!gone && recipe) unfold(() => advance(i)); });
      return;
    }
    advance(i);
  };
  const auto = () => {
    const s = recipe && plan[step];
    if (!s || view.busy || quiet) return;
    if (WHERE[s.do]) { turnOp({ t: s.do }); return; }
    const op = stepOp(s, can.sharp);
    if (s.do === 'collapse') collapse(op, 0); else commit(op, 0, async () => { await autoRub(); if (!gone) afterFold(true, op); });
  };
  /** For players who just want the plane: every fold and crease from here, then the wings. */
  const autoAll = () => { if (view.busy || quiet) return; setLazy(true); tell(); auto(); };
  const onward = async () => {
    await wait(70);
    while (!gone && lazy && (view.busy || quiet)) await wait(30);
    if (gone || !lazy) return;
    if (plan[step]) auto(); else finish();
  };

  const pickGuide = () => {
    if (lazy) { setLazy(false); tell(); }
    const mine = game.recipes.filter((r) => hasRecipe(game.save, r)), more = game.recipes.length - mine.length;
    const start = (r, heart) => { game.closeModal(); begin(r, heart); rest(); tell(); };
    game.modal([h('h2', {}, 'Follow a recipe'), h('p', {}, 'Each one starts with a new sheet. They all work with a real sheet of A4, so fold along at your desk.'),
      ...mine.map((r) => h('div.row', { style: 'flex-wrap:nowrap' },
        h('div.grow', {}, h('h3', {}, r.name), h('small', {}, `${r.level}, ${r.steps.length} steps. ${game.save.learned[r.id] ? 'You know this by heart.' : r.blurb}`)),
        button('By heart', () => start(r, true), { small: true, title: `Fold ${r.name} from memory` }), button('Guide', () => start(r, false), { small: true, tone: 'sun', title: `Follow the guide for ${r.name}` }))),
      h('div.row', {}, more > 0 && button(`${more} more in the shop`, () => { game.closeModal(); game.go('shop', { tab: 'recipes' }); }, { tone: 'leaf', ic: 'stamp' }), button('Close', () => game.closeModal()))]);
  };

  const pickPaper = () => !lazy && game.modal([h('h2', {}, 'Choose your paper'),
    ...game.papers.filter((p) => game.save.owned.papers.includes(p.id)).map((p) => h('div.row', { style: 'flex-wrap:nowrap' }, h('div.grow', {}, h('h3', {}, p.name), h('small', {}, `${p.gsm} g/m². ${p.blurb}`)), button(p === sheetOf ? 'In use' : 'Use this', () => {
      const thick = Math.max(0, ...sheet.facets.map((f) => f.level)) + 1;
      if (thick > p.maxLayers) { game.toast(`These folds are ${thick} layers thick. ${p.name} can only take ${p.maxLayers}.`, '#ffd8cd'); return; }
      sheetOf = p; game.closeModal(); view.setSkin(game.skin('bench', p)); el.querySelector('#paper-btn span:last-child').textContent = p.name; game.sound.turn(); rest(); tell();
    }, { small: true, tone: p === sheetOf ? 'white' : 'sun', disabled: p === sheetOf }))),
    h('div.row', {}, button('Paper shop', () => { game.closeModal(); game.go('shop'); }, { tone: 'leaf' }), button('Close', () => game.closeModal()))]);

  const finish = () => {
    if (view.busy || !foldCount(sheet)) return;
    const b = bounds(sheet.facets.map(placed));
    if (b.w < 6 || b.h < 4) { game.toast('There is not enough width left for wings. Open a fold.', '#ffd8cd'); return; }
    const d = current();
    game.go('card', { design: { ...d, wings: { ...d.wings, left: { ...d.wings.left }, right: { ...d.wings.right } }, name: recipe && !plan[step] ? recipe.name : suggestName(game.save.designs.length) }, fresh: true, auto: lazy });
  };

  return {
    el,
    insets() {
      const small = innerWidth <= 640, s = side.getBoundingClientRect(), t = tools.getBoundingClientRect();
      return small ? { top: coach.hidden ? 54 : coach.offsetTop + coach.offsetHeight, bottom: innerHeight - t.top } 
        : { left: coach.hidden || innerWidth <= 860 ? 0 : coach.offsetLeft + coach.offsetWidth - 10, right: innerWidth - s.left, bottom: innerHeight - t.top, top: 50 };
    },
    enter() {
      paperize(side, { torn: 'l', grid: true, rows: 1, lift: 12 });
      swapLabel();
      view.setSkin(game.skin('bench', sheetOf));
      rest(true);
      game.stage.show(view);
      game.sound.play('bench');
      canvas.onpointerdown = down; canvas.onpointermove = move; canvas.onpointerup = up; canvas.onpointercancel = () => { if (held) { held = null; float.hidden = true; rest(); tell(); } if (rub) rub.on = false; };
      const r = guide && game.recipes.find((q) => q.id === guide && hasRecipe(save, q));
      if (r) { begin(r, byHeart); rest(true); tell(); }
    },
    leave() { gone = true; view.clearGuides(); view.anim = null; view.drag = null; },
    key(e) {
      const k = e.key.toLowerCase();
      if (k === 'escape') { if (held) { held = null; float.hidden = true; rest(); tell(); } else game.go('menu'); }
      if (lazy) return;
      if (k === 'z') unfold();
      if (k === 'm') swapDir();
      if (k === 'f') turnOp({ t: 'flip' });
      if (k === 'r') turnOp({ t: 'turn' });
      if (k === 'enter' && e.target === document.body) { if (recipe && plan[step]) { if (!memory || shown) auto(); } else finish(); }
    },
  };
}

const NAMES = ['Desk Hopper', 'Homework', 'The Late Note', 'Paper Cut', 'Tuesday', 'Sharp Corner', 'Margin Runner', 'Second Draft', 'Double Spaced', 'Recess', 'Carbon Copy', 'Fine Print'];
const suggestName = (n) => NAMES[n % NAMES.length];
