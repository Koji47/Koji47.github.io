// Shape the wings, then read the plane's card.

import { rebuild } from '../../core/paper.js';
import { recommendWings } from '../../core/recommend.js';
import { button, h, sheet, slider, toggle } from '../dom.js';
import { paperize } from '../paper.js';
import { noteList, statBlock } from '../stats.js';

const MAX_PLANES = 24;

export function card(game, { design, fresh = false, auto = false, back = 'hangar' }) {
  const d = { ...structuredClone(design), condition: design.condition ?? 1 };
  const view = game.planes, can = game.can, canvas = game.stage.canvas;
  const folded = rebuild(d.ops); // shaping the wings never changes the folded sheet
  let mirror = JSON.stringify(d.wings.left) === JSON.stringify(d.wings.right), work = game.work(d, folded), due = 0;
  const panel = sheet('div.panel'), foot = h('div.row.pinned');
  panel.append(foot);
  const el = h('div.split', {}, h('div.over.row', {}, button('', () => leave(), { ic: 'back', title: 'Back' }), h('h2', {}, fresh ? 'Crease the wings' : d.name)), panel);
  const stats = statBlock();

  const leave = () => (fresh ? game.go('bench', { resume: true }) : game.go(back));
  const redo = () => {
    due = 0;
    work = game.work(d, folded);
    view.setPlane(game.model('turn', d, work));
    view.mark(work.stats);
    stats.set(work);
  };
  /** A mouse can report many moves between two frames. Work the plane out once for each frame. */
  const soon = () => { due ||= requestAnimationFrame(() => { if (due) redo(); }); };
  const both = (key, side) => (v) => {
    clearTimeout(testing); testing = 0;
    if (mirror) { d.wings.left[key] = v; d.wings.right[key] = v; } else d.wings[side][key] = v;
    byHand();
  };
  const byHand = () => { if (advice) { advice = null; tip.replaceChildren(...words()); } soon(); };

  // ------------------------------------------------------------------ recommended wings
  const PLAIN = 'Test-throws the plane and sets the wings that carry it farthest.';
  let advice = null; // { text, old } after pressing the button, until a wing is changed by hand
  const words = () => [h('small', {}, advice?.text ?? PLAIN), advice?.old && button('Put mine back', () => { d.wings = advice.old; mirror = advice.mirror; advice = null; game.sound.tap(); shape(); }, { small: true, ic: 'undo' })].filter(Boolean);
  const tip = h('div.advice-words', { role: 'status' });
  let testing = 0;
  const recommend = () => {
    if (testing) return;
    tip.replaceChildren(h('small', {}, 'Test-throwing…'));
    testing = setTimeout(() => { testing = 0; choose(); }, 40); // lets the note appear before the work starts
  };
  const choose = () => {
    const was = structuredClone(d.wings);
    const best = recommendWings(folded, work.paper, was, { can, arm: can.speed, condition: d.condition, wingSharp: d.sharp }, game.tuning);
    if (best.same) { advice = { text: 'Tested. Your wings are already about as good as this plane gets.' }; game.sound.tap(); tip.replaceChildren(...words()); return; }
    const more = Math.round((best.distance / best.before - 1) * 100);
    advice = { old: was, mirror, text: more >= 1 ? `Set. It flew about ${more}% farther in the test throws.` : 'Set. About the same distance, but steadier in the air.' };
    d.wings = best.wings; mirror = true;
    game.sound.crease(0.7);
    shape();
  };

  const shape = () => {
    tip.replaceChildren(...words());
    const sides = mirror ? [['left', '']] : [['left', 'Left '], ['right', 'Right ']];
    const label = (pre, t) => (pre ? pre + t.toLowerCase() : t);
    panel.inner.replaceChildren(
      h('h2', {}, 'Shape the wings'),
      h('div.advice', {}, button('Recommended', recommend, { tone: 'sky', small: true, ic: 'star', id: 'w-best' }), tip),
      ...sides.flatMap(([s, pre]) => [
        slider(label(pre, 'Body depth'), { id: `w-${s}-depth`, min: 0.8, max: 5, step: 0.1, value: d.wings[s].depth, unit: ' cm', oninput: both('depth', s), hint: pre ? null : 'A deeper body is steadier. A shallow one leaves more wing.' }),
        slider(label(pre, 'Wing angle'), { id: `w-${s}-angle`, min: -8, max: 35, value: d.wings[s].angle, unit: '°', oninput: both('angle', s), hint: pre ? null : 'Angled up, the plane rolls itself level. Too much wastes lift.' }),
        slider(label(pre, 'Crease slant'), { id: `w-${s}-taper`, min: -7, max: 7, step: 0.5, value: d.wings[s].taper, unit: '°', oninput: both('taper', s), hint: pre ? null : 'Tips the wing crease towards the nose or the tail.' }),
      ]),
      toggle('Keep both wings the same', mirror, (v) => { mirror = v; advice = null; if (v) d.wings.right = { ...d.wings.left }; redo(); shape(); }, null, 'w-mirror'),
      ...(can.tip ? [slider('Winglets', { id: 'w-tip', min: 0, max: 3, step: 0.1, value: d.wings.tip.size, unit: ' cm', oninput: (v) => { d.wings.tip = { ...d.wings.tip, size: v }; byHand(); } })] : []),
      ...(can.tail ? [slider('Tail flaps up', { id: 'w-tail', min: 0, max: 25, value: d.wings.tail, unit: '°', oninput: (v) => { d.wings.tail = v; byHand(); } })] : []),
      ...(can.clip ? [slider('Paper clip', { id: 'w-clip', min: 0, max: 1.5, step: 0.1, value: d.wings.clip, unit: ' g', oninput: (v) => { d.wings.clip = v; byHand(); } })] : []),
      stats,
      h('small', {}, h('span', { style: 'color:#c93036' }, '●'), ' Red pin: where the weight sits. ', h('span', { style: 'color:#2a6fa8' }, '●'), ' Blue pin: where the wings lift. Red should be just ahead.'));
    foot.replaceChildren(button('Crease and finish', () => { game.sound.crease(1); clearTimeout(testing); testing = 0; d.id ? keep() : null; done(); }, { tone: 'sun', big: true, ic: 'tick' }));
    panel.inner.scrollTop = 0;
    redo();
  };

  const keep = () => {
    const s = game.save, clean = { ...d };
    const has = s.designs.some((x) => x.id === d.id);
    game.store({ ...s, designs: has ? s.designs.map((x) => (x.id === d.id ? clean : x)) : [clean, ...s.designs].slice(0, MAX_PLANES), current: d.id, draft: has ? s.draft : null });
  };

  const done = () => {
    if (!d.id) { d.id = `p${Date.now().toString(36)}`; d.flights = 0; d.best = {}; keep(); }
    fresh = false;
    redo();
    view.auto = true;
    el.querySelector('.over h2').textContent = 'Your plane';
    const name = h('input', { type: 'text', id: 'plane-name', maxlength: '22', 'aria-label': 'Name of this plane' });
    name.value = d.name;
    name.addEventListener('input', () => { d.name = name.value.trim() || 'Untitled'; keep(); });
    name.addEventListener('keydown', (e) => { if (e.key === 'Enter') name.blur(); });
    const cond = Math.round(d.condition * 100);
    panel.inner.replaceChildren(
      name,
      h('div.stat-row', {}, h('span', {}, work.paper.name), h('span', {}, 'Condition ', h('b', {}, `${cond}%`)), d.flights > 0 && h('span', {}, h('b', {}, String(d.flights)), d.flights === 1 ? ' flight' : ' flights')),
      stats,
      h('h3', {}, 'Why it flies this way'),
      noteList(work.notes, 6));
    foot.replaceChildren(button('Fly it', () => game.go('map'), { tone: 'sun', big: true, ic: 'plane' }), button('Adjust the wings', () => { shape(); }, { ic: 'undo' }));
    stats.set(work);
    panel.inner.scrollTop = 0;
  };

  let last = null;
  return {
    el,
    insets() {
      const r = panel.getBoundingClientRect();
      return innerWidth <= 860 ? { bottom: innerHeight - r.top, top: 50 } : { right: innerWidth - r.left };
    },
    enter() {
      view.yaw = -0.75; view.tilt = 0.6; view.auto = true;
      if (fresh) shape(); else done();
      if (auto) testing = setTimeout(() => { choose(); testing = setTimeout(() => { testing = 0; game.sound.crease(1); done(); }, 1100); }, 500);
      paperize(panel, { torn: 'l', rows: 2, lift: 14, holes: false, grid: true });
      game.stage.show(view);
      game.sound.play('bench');
      canvas.style.cursor = 'grab';
      canvas.onpointerdown = (e) => { last = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); };
      canvas.onpointermove = (e) => { if (last) { view.drag(e.clientX - last[0], e.clientY - last[1]); last = [e.clientX, e.clientY]; } };
      canvas.onpointerup = canvas.onpointercancel = () => { last = null; };
    },
    leave() { clearTimeout(testing); cancelAnimationFrame(due); due = 0; view.mark(null); },
    key(e) { if (e.key === 'Escape') leave(); },
  };
}
