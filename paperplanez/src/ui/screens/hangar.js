import { steps } from '../../core/paper.js';
import { button, h, icon, metres, money } from '../dom.js';
import { paperize } from '../paper.js';

const binButton = (act, name) => { const b = button('', act, { small: true, ic: 'bin', title: `Bin ${name}` }); b.classList.add('bin'); return b; };

/** Every plane the player has kept. */
export function hangar(game) {
  const list = h('div.cards');
  const U = game.save.settings.units;
  const draw = () => {
    const { save } = game;
    const cards = save.designs.map((d) => {
      const w = game.work(d), thumb = h('canvas.thumb', { width: 360, height: 220, 'aria-hidden': 'true' });
      const best = Object.entries(d.best ?? {}).sort((a, b) => b[1] - a[1])[0];
      const now = d.id === save.current, cost = w.paper.refold, worn = Math.round(d.condition * 100);
      const c = h('article.card', {}, thumb,
        h('div.row', { style: 'justify-content:space-between' }, h('h3', {}, d.name), now && h('span.owned', {}, icon('tick', 18), 'In hand')),
        h('div.stat-row', {}, h('span', {}, w.paper.name), h('span', {}, 'Condition ', h('b', {}, `${worn}%`)), h('span', {}, 'Glides ', h('b', {}, w.stats.glide.toFixed(1)), ' to 1'), h('span', {}, 'Best ', h('b', {}, best ? metres(best[1], U) : 'none yet')), best && h('span', {}, game.zones.find((z) => z.id === best[0])?.name)),
        h('div.foot', {},
          button('Fly', () => { game.store({ ...game.save, current: d.id }); game.go('map'); }, { small: true, tone: 'sun', ic: 'plane' }),
          button('Look', () => game.go('card', { design: d }), { small: true }),
          button('Folds', () => game.go('replay', { design: d }), { small: true, ic: 'play' }),
          binButton(() => game.confirm(`Bin ${d.name}?`, 'The plane and its record go in the bin.', 'Bin it', () => { const left = game.save.designs.filter((x) => x.id !== d.id); game.store({ ...game.save, designs: left, current: game.save.current === d.id ? left[0]?.id ?? null : game.save.current }); game.sound.crease(1); draw(); }), d.name),
          worn < 97 && button('Fresh copy', () => {
            if (game.save.stamps < cost) { game.sound.nope(); game.toast(`A sheet of ${w.paper.name.toLowerCase()} costs ${cost} stamps.`, '#ffd8cd'); return; }
            game.store({ ...game.save, stamps: game.save.stamps - cost, designs: game.save.designs.map((x) => (x.id === d.id ? { ...x, condition: 1, scars: [] } : x)) });
            game.sound.crease(1); game.toast(`${d.name} is good as new.`, '#dff4da'); draw();
          }, { small: true, ic: 'sheet', side: cost ? `${cost} stamps` : 'free' })));
      requestAnimationFrame(() => { if (c.isConnected) thumb.getContext('2d').drawImage(game.planes.thumb(game.model('thumb', d, w)), 0, 0); });
      return c;
    });
    const empty = h('article.card', {}, h('h3', {}, 'No planes yet'), h('p', {}, 'Fold one and it will be kept here, with its record and the folds that made it.'), h('span'), h('div.foot', {}, button('Fold a plane', () => game.go('bench', { guide: 'dart' }), { tone: 'sun', ic: 'plane' })));
    list.replaceChildren(...(cards.length ? cards : [empty]));
    [...list.children].forEach((c, i) => paperize(c, { seed: i + 60, grid: true, tape: ['t'], lift: 9 }));
  };
  const purse = h('div.tag', {}, money(game.save.stamps));
  const el = h('div.page', { style: '--bg:#f5a184' },
    h('div.top', { style: 'flex-wrap:wrap' }, h('div.row', {}, button('', () => game.go('menu'), { ic: 'back', title: 'Back to the menu' }), h('h1', {}, 'My planes')), h('div.row', {}, purse, button('Fold another', () => game.go('bench'), { tone: 'sun', ic: 'sheet' }))),
    h('div.scroll', {}, list));
  return { el, enter() { paperize(purse, { perf: true, lift: 6 }); draw(); game.stage.show(null); game.sound.play('menu'); }, key(e) { if (e.key === 'Escape') game.go('menu'); } };
}

/** Plays a plane's folds back, one at a time. */
export function replay(game, { design: d }) {
  const view = game.fold, all = steps(d.ops);
  let at = 0, playing = true, timer, gone = false;
  const words = h('p', { 'aria-live': 'polite' }), dots = h('div.steps');
  const playBtn = button('Pause', () => { playing = !playing; label(); if (playing) { if (at >= d.ops.length) show(0); next(); } }, { tone: 'sun', ic: 'pause' });
  const panel = h('div.panel.aim', {}, h('div.top', {}, h('h3', {}, `How ${d.name} was folded`), dots), words,
    h('div.row', {}, button('Back a fold', () => hop(-1), { small: true, ic: 'back' }), playBtn, button('Next fold', () => hop(1), { small: true, ic: 'next' }), button('Fold a copy to change', () => game.go('bench', { from: d }), { small: true, ic: 'copy' })));
  const label = () => { playBtn.querySelector('.face span:last-child').textContent = playing ? 'Pause' : 'Play'; playBtn.querySelector('svg')?.replaceWith(icon(playing ? 'pause' : 'play', 22)); };
  const say = () => {
    dots.replaceChildren(...d.ops.map((_, i) => h(`i${i < at ? '.on' : ''}`)));
    const op = d.ops[at - 1];
    words.textContent = !op ? 'A flat sheet.' : op.t === 'flip' ? `Step ${at}: flip the sheet over.` : op.t === 'turn' ? `Step ${at}: turn the sheet.` : op.t === 'collapse' ? `Step ${at}: collapse the sheet along its creases.` : `Step ${at}: ${op.dir === 'v' ? 'valley' : 'mountain'} fold, creased ${Math.round(op.sharp * 100)}% sharp${Array.isArray(op.pick) ? ', top flap only' : ''}.`;
  };
  const show = (i) => { at = i; view.anim = null; view.spin = null; view.setSheet(all[i], { scars: [], condition: d.condition }); say(); };
  const forward = (then) => {
    const op = d.ops[at];
    if (!op) { playing = false; label(); return; }
    const end = () => { if (gone) return; show(at + 1); then?.(); };
    if (op.t === 'fold' || op.t === 'collapse') view.playFold(op, { time: op.t === 'fold' ? 0.75 : 1.5, onLand: () => game.sound.crease(0.8), done: end }); else { game.sound.turn(); view.playTurn(op, { done: end }); }
  };
  const next = () => { clearTimeout(timer); timer = setTimeout(() => { if (playing && !gone && !view.busy) forward(next); }, 650); };
  const hop = (n) => { playing = false; label(); clearTimeout(timer); if (view.busy) return; if (n < 0) { game.sound.unfold(); show(Math.max(0, at - 1)); } else forward(); };
  const el = h('div', {}, h('div.top', {}, h('div.row', {}, button('', () => game.go('hangar'), { ic: 'back', title: 'Back to my planes' }), h('h2', {}, 'Fold by fold'))), panel);
  return {
    el,
    insets() { return { bottom: innerHeight - panel.getBoundingClientRect().top, top: 56 }; },
    enter() { paperize(panel, { torn: 't', rows: 1, lift: 12 }); view.setSkin(game.skin('bench', game.paper(d.paper))); show(0); view.aim(true); game.stage.show(view); game.sound.play('bench'); next(); },
    leave() { gone = true; clearTimeout(timer); view.anim = null; view.spin = null; },
    key(e) { if (e.key === 'Escape') game.go('hangar'); if (e.key === 'ArrowRight') hop(1); if (e.key === 'ArrowLeft') hop(-1); },
  };
}
