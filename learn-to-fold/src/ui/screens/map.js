import { zoneOpen } from '../../core/economy.js';
import { makeWorld } from '../../core/world.js';
import { button, h, icon, metres } from '../dom.js';
import { paperize } from '../paper.js';
import { startFlight } from '../../core/flight.js';

const pictures = new Map();
const SPOT = { classroom: 36, park: 58, mountain: 64 };

/** A real picture of the zone, taken with the game's own camera. */
function picture(game, zone, w) {
  if (pictures.has(zone.id)) return pictures.get(zone.id);
  const world = makeWorld(zone), v = game.flight, model = game.model('menu', game.design);
  v.load(world, model);
  const s = startFlight(w.stats, world, { angle: 8, power: 0.6, arm: 15 }, { wear: 1, tough: 1 }, game.tuning);
  s.x = SPOT[zone.id]; s.y = Math.max(7, world.ground(s.x) + 9); s.t = 0.01;
  for (let i = 0; i < 8; i++) v.stream(s.x);
  v.place(s); v.cam.set(s.x, s.y, 0); v.zoom = 1; v.dist = 34; v.viewW = 29;
  v.update(0, 0.016);
  v.camera.clearViewOffset();
  const c = game.stage.snapshot(v.scene, v.camera, 560, 350);
  pictures.set(zone.id, c);
  v.unload();
  return c;
}

export function map(game) {
  if (!game.design) return game.screens.hangar(game, {});
  const w = game.work(game.design), U = game.save.settings.units;
  const worn = game.design.condition;
  const cards = game.zones.map((z) => {
    const open = zoneOpen(game.save, z), rec = game.save.zones[z.id], before = game.zones.find((q) => q.id === z.unlock);
    const view = h('canvas.view', { width: 560, height: 350, 'aria-hidden': 'true' });
    return h('article.zone', { class: open ? '' : 'shut', 'data-zone': z.id }, view,
      h('div.row', { style: 'justify-content:space-between' }, h('h2', {}, z.name), rec?.goal && h('span.owned', {}, icon('star', 22), 'Goal reached')),
      h('p', {}, open ? z.blurb : `Reach ${before.goalName} in ${before.name.toLowerCase()} to open this.`),
      h('div.stat-row', {}, h('span', {}, 'Your best ', h('b', {}, rec?.best ? metres(rec.best, U) : 'not flown yet')), h('span', {}, 'Goal ', h('b', {}, metres(z.goal, U))), h('span', {}, h('b', {}, z.rate.toFixed(1)), ' stamps a metre')),
      h('div', {}, button(open ? 'Fly here' : 'Locked', () => game.go('fly', { zone: z.id }), { tone: open ? 'sun' : 'white', ic: open ? 'plane' : 'lock', disabled: !open })));
  });
  const el = h('div.page', { style: '--bg:#8fc4ec' },
    h('div.top', { style: 'flex-wrap:wrap' }, h('div.row', {}, button('', () => game.go('menu'), { ic: 'back', title: 'Back to the menu' }), h('h1', {}, 'Where to?')),
      h('div.row', {}, h('span', {}, 'Flying ', h('b', {}, game.design.name), worn < 0.8 ? `, worn to ${Math.round(worn * 100)}%` : ''), button('Change plane', () => game.go('hangar'), { small: true, ic: 'copy' }))),
    h('div.scroll', {}, h('div.map', {}, cards)));
  let timer;
  return {
    el,
    enter() {
      cards.forEach((c, i) => paperize(c, { seed: 40 + i, tape: ['t'], cols: 1, lift: 12 }));
      game.stage.show(null);
      game.sound.play('menu');
      let i = 0;
      const next = () => {
        const z = game.zones[i], c = cards[i]?.querySelector('canvas.view');
        if (!z || !el.isConnected) return;
        try { c.getContext('2d').drawImage(picture(game, z, w), 0, 0); } catch (e) { console.warn('No picture for', z.id, e); }
        i++; timer = setTimeout(next, 30);
      };
      timer = setTimeout(next, pictures.size ? 0 : 420);
    },
    leave() { clearTimeout(timer); },
    key(e) { if (e.key === 'Escape') game.go('menu'); },
  };
}
