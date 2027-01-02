import { clamp } from '../core/geom.js';
import { bar, h, icon } from './dom.js';

/** The live stat block: five strips and the balance gauge. Call set() with the result of game.work(). */
export function statBlock() {
  const bars = { lift: bar('Lift', 0, 'sky'), sleek: bar('Low drag', 0, 'leaf'), stability: bar('Stability', 0, 'sun'), straight: bar('Straight', 0, 'plum'), strength: bar('Strength', 0) };
  const pin = h('i'), facts = h('div.stat-row');
  const el = h('div.stack', { style: 'gap:8px' }, Object.values(bars),
    h('div.balance.more', {}, h('div.strip', {}, pin), h('div', {}, h('span', {}, 'Tail-heavy'), h('span', {}, 'Balanced'), h('span', {}, 'Nose-heavy'))), facts);
  el.set = (w) => {
    for (const [k, b] of Object.entries(bars)) b.set(w.rating[k]);
    // The green part of the strip covers margins from 0.02 to about 0.2.
    pin.style.transform = `translateX(${clamp(0.2 + w.stats.margin * 2.1, 0.02, 0.98) * 100}%)`;
    facts.replaceChildren(
      h('span', {}, h('b', {}, w.stats.mass.toFixed(1)), ' g'), h('span', {}, h('b', {}, w.stats.span.toFixed(0)), ' cm span'),
      h('span', {}, 'Glides ', h('b', {}, w.stats.glide.toFixed(1)), ' to 1'));
  };
  return el;
}

const MARK = { good: 'tick', bad: 'cross', note: 'help' };
export const noteList = (notes, n = 9) => h('ul.notes', {}, notes.slice(0, n).map((c) => h(`li.${c.tone}`, {}, icon(MARK[c.tone], 20), h('span', {}, c.text, c.fix && c.tone !== 'good' && h('small', {}, c.fix)))));
