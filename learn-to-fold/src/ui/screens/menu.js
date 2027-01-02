import { button, h, money } from '../dom.js';
import { paperize } from '../paper.js';

const COLOURS = ['#e5484d', '#f39b12', '#2f9e63', '#3d6fd1', '#8a62c4', '#ef6f5a', '#1e9a91'];

const title = () => {
  const letters = (word, off) => [...word].map((c, i) => h('b', { style: `--k:${COLOURS[(i + off) % 7]};--r:${[-5, 3, -2, 5, -4, 2, 4][i % 7]}deg;--y:${[2, -3, 3, -1, 4, -2, 1][i % 7]}px`, 'aria-hidden': 'true' }, c));
  return h('h1.title', { 'aria-label': 'Learn to Fold' }, letters('Learn', 0), h('span.brk'), letters('to', 5), h('span.gap'), letters('Fold', 0));
};

export function menu(game) {
  const { save } = game;
  const shown = game.design ?? game.recipeDesign(game.recipes[0]);
  const fresh = !save.designs.length;
  const el = h('div.menu', {},
    title(),
    h('nav', { 'aria-label': 'Main menu' },
      fresh ? button('Fold your first plane', () => game.go('bench', { guide: 'dart' }), { tone: 'sun', big: true, ic: 'plane' })
        : button('Fly', () => game.go('map'), { tone: 'sun', big: true, ic: 'plane' }),
      button(save.draft?.ops?.length ? 'Carry on folding' : fresh ? 'Fold without a guide' : 'Fold a plane', () => game.go('bench', save.draft?.ops?.length ? { resume: true } : {}), { tone: 'coral', big: true, ic: 'sheet' }),
      !fresh && button('My planes', () => game.go('hangar'), { tone: 'sky', big: true, ic: 'copy', side: String(save.designs.length) }),
      button('Paper shop', () => game.go('shop'), { tone: 'leaf', big: true, ic: 'stamp' }),
      button('Settings', () => game.go('settings', { from: 'menu' }), { tone: 'kraft', big: true, ic: 'gear' })),
    h('div.corner', {}, h('div.tag', { title: 'Your stamps' }, money(save.stamps))));
  return {
    el,
    enter() {
      el.querySelectorAll('.tag').forEach((t) => paperize(t, { color: '#fffdf8', perf: true, lift: 6 }));
      game.menu.setPlane(game.model('menu', shown));
      game.stage.show(game.menu);
      game.sound.play('menu');
    },
  };
}
