import { repairSave } from '../../core/economy.js';
import { button, h, icon, sheet, slider, toggle } from '../dom.js';
import { paperize } from '../paper.js';

/** The settings sheet, shared by the settings screen and the pause menu. */
export function settingsForm(game) {
  const s = game.save.settings, pc = (v) => `${Math.round(v * 100)}%`;
  const choose = (key, options) => {
    const seg = h('div.seg', { role: 'group' }, options.map(([v, label]) => button(label, () => {
      game.set(key, v);
      [...seg.children].forEach((b, i) => b.setAttribute('aria-pressed', String(options[i][0] === v)));
    }, { small: true, pressed: s[key] === v })));
    return seg;
  };
  return h('div.stack', {},
    h('h3', {}, 'Sound'),
    slider('Everything', { id: 'set-master', min: 0, max: 1, step: 0.05, value: s.master, format: pc, oninput: (v) => game.set('master', v) }),
    slider('Music', { id: 'set-music', min: 0, max: 1, step: 0.05, value: s.music, format: pc, oninput: (v) => game.set('music', v) }),
    slider('Paper and flight', { id: 'set-sfx', min: 0, max: 1, step: 0.05, value: s.sfx, format: pc, oninput: (v) => { game.set('sfx', v); game.sound.rustle(); } }),
    h('h3', {}, 'Folding'),
    slider('Snapping', { id: 'set-snap', min: 0, max: 1.6, step: 0.1, value: s.snap, format: (v) => (v < 0.05 ? 'Off' : v < 0.7 ? 'Light' : v < 1.2 ? 'Normal' : 'Strong'), oninput: (v) => game.set('snap', v), hint: 'How strongly a fold is pulled onto edges, corners and creases.' }),
    h('h3', {}, 'Flying'),
    toggle('Show the throw path', s.aim, (v) => game.set('aim', v), 'Dots that show where the first second of a throw will go.', 'set-aim'),
    toggle('Flip the up and down keys', s.invert, (v) => game.set('invert', v), 'Down raises the nose, like a flight stick.', 'set-invert'),
    h('div.row', {}, h('b.grow', {}, 'Distances in'), choose('units', [['m', 'Metres'], ['ft', 'Feet']])),
    h('h3', {}, 'Display'),
    h('div.row', {}, h('b.grow', {}, 'Picture quality'), choose('quality', [['low', 'Low'], ['medium', 'Medium'], ['high', 'High']])),
    toggle('Larger text', s.largeText, (v) => { game.set('largeText', v); game.reframe(); }, null, 'set-large'),
    toggle('Less movement', s.calm, (v) => game.set('calm', v), 'Stops the page wipes, swaying props and camera shake.', 'set-calm'));
}

export function settings(game, { from = 'menu' } = {}) {
  const back = () => game.go(from);
  const panel = sheet('div.panel',
    h('div.top', {}, h('h1', {}, 'Settings'), button('Back', back, { ic: 'back' })),
    settingsForm(game),
    h('h3', {}, 'Controls'),
    h('ul.notes', {}, [
      ['sheet', 'Folding: drag any corner or edge. Rub along a new crease to sharpen it. Z unfolds, M swaps valley and mountain.'],
      ['plane', 'Throwing: pull back and let go, or use the arrow keys and press Space.'],
      ['up', 'Flying: up and down arrows, W and S, or press the top or bottom half of the screen. Esc pauses.'],
    ].map(([i, t]) => h('li', {}, icon(i), h('span', {}, t)))),
    h('h3', {}, 'Start over'),
    h('p', {}, 'Your progress is kept in this browser only.'),
    h('div', {}, button('Tear up my save', () => game.confirm('Tear up your save?', 'This removes your planes, stamps and everything you have bought. It cannot be taped back together.', 'Tear it up', () => {
      const keep = game.save.settings;
      game.store({ ...repairSave(null), settings: keep });
      game.sound.crease(1);
      game.go('menu');
    }), { tone: 'coral', ic: 'bin' })));
  const el = h('div.center', {}, panel);
  return {
    el,
    enter() {
      paperize(panel, { torn: 'b', rows: 2, cols: 1, lift: 16, grid: true });
      game.stage.show(game.menu);
      if (!game.menu.plane) game.menu.setPlane(game.model('menu', game.design ?? game.recipeDesign(game.recipes[0])));
      game.sound.play('menu');
    },
    key(e) { if (e.key === 'Escape') back(); },
  };
}
