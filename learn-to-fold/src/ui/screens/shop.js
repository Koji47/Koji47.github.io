import { boostFact, boosterAt } from '../../core/booster.js';
import { buy, hasRecipe, nextArm } from '../../core/economy.js';
import { button, h, icon, money } from '../dom.js';
import { paperize } from '../paper.js';

const ART = {
  bone: '<path d="M14 70C40 58 76 30 98 14c8-5 14 2 8 9C90 42 58 74 26 86c-10 3-18-10-12-16z" fill="#fff6e3" stroke="#d8c29a" stroke-width="2"/>',
  ruler: '<g transform="rotate(-14 60 50)"><rect x="4" y="36" width="112" height="30" fill="#c9d2de"/><path d="M12 36v12M22 36v8M32 36v12M42 36v8M52 36v12M62 36v8M72 36v12M82 36v8M92 36v12M102 36v8" stroke="#4c5670" stroke-width="2"/></g>',
  clip: '<path d="M36 72V32a16 16 0 0132 0v44a10 10 0 01-20 0V38" fill="none" stroke="#3d6fd1" stroke-width="6" stroke-linecap="round" transform="rotate(18 60 50)"/>',
  tape: '<circle cx="56" cy="50" r="34" fill="#f6c445"/><circle cx="56" cy="50" r="18" fill="#fffdf8" stroke="#d99a10" stroke-width="3"/><path d="M56 84h48l-4-6 4-6H78" fill="#fbe08a"/>',
  flap: '<path d="M22 14h76v72H22z" fill="#eef2f4"/><path d="M22 14h76v72H22z" fill="none" stroke="#c6ccd6" stroke-width="2"/><path d="M98 14v40L58 14z" fill="#f58468"/><path d="M58 14l0 40h40z" fill="#ffd8cd"/>',
  folds1: '<path d="M10 78L34 22l24 56 24-56 24 56" fill="none" stroke="#2f9e63" stroke-width="9" stroke-linejoin="bevel"/>',
  folds2: '<path d="M6 78l14-56 14 56 14-56 14 56 14-56 14 56 14-56" fill="none" stroke="#8a62c4" stroke-width="7" stroke-linejoin="bevel"/>',
  tail: '<path d="M8 60l92-34-34 44z" fill="#fff" stroke="#b9b2c4" stroke-width="2"/><path d="M8 60l10-22 14 13z" fill="#f0745a"/>',
  tip: '<path d="M10 62h84l-18-16H30z" fill="#fff" stroke="#b9b2c4" stroke-width="2"/><path d="M94 62l10-34-28 18zM10 62L2 30l28 16z" fill="#4fa9d8"/>',
  spring: '<g transform="rotate(-24 60 50)"><rect x="6" y="40" width="58" height="20" rx="9" fill="#3d6fd1"/><rect x="48" y="40" width="16" height="20" fill="#2c54a8"/><path d="M64 50l5-12 6 24 6-24 6 24 6-24 6 24 5-12" fill="none" stroke="#8b94a6" stroke-width="4" stroke-linejoin="round"/></g>',
  band: '<path d="M26 92l8-70 10 2-8 70zM94 92l-8-70-10 2 8 70z" fill="#f6c445"/><path d="M34 22l10 2 1-10z" fill="#e9c9a0"/><path d="M86 22l-10 2-1-10z" fill="#e9c9a0"/><path d="M38 34Q60 88 82 34" fill="none" stroke="#e5484d" stroke-width="5"/>',
  balloon: '<ellipse cx="68" cy="44" rx="42" ry="32" fill="#e5484d"/><path d="M30 56l-16 14 20 2z" fill="#b9323a"/><path d="M80 24q16 6 18 20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".75"/><path d="M12 76l-8 4M16 82l-5 7" stroke="#8b94a6" stroke-width="3" stroke-linecap="round"/>',
  prop: '<rect x="8" y="46" width="78" height="10" fill="#f6c445"/><rect x="8" y="46" width="10" height="10" fill="#f58468"/><path d="M86 46l14 5-14 5z" fill="#e9c9a0"/><path d="M16 64Q50 76 84 62" fill="none" stroke="#e5484d" stroke-width="4"/><path d="M94 50C84 30 92 12 102 8c6 14 2 32-8 42zM96 52c10 18 6 36-6 42-6-14-2-32 6-42z" fill="#4fa9d8"/><circle cx="95" cy="51" r="5" fill="#33303c"/>',
  duster: '<rect x="38" y="30" width="44" height="64" fill="#4fa9d8"/><rect x="38" y="48" width="44" height="22" fill="#fffdf8"/><path d="M44 30q16-12 32 0z" fill="#c9d2de"/><rect x="52" y="10" width="20" height="14" fill="#33303c"/><path d="M52 15H8" stroke="#e5484d" stroke-width="4"/>',
  fizz: '<path d="M40 26h44v56H40z" fill="#33303c"/><path d="M36 14h52v14H36z" fill="#8b94a6"/><path d="M40 44h44v20H40z" fill="#ffd23f"/><circle cx="46" cy="90" r="8" fill="#dff3fc"/><circle cx="62" cy="94" r="6" fill="#dff3fc"/><circle cx="76" cy="89" r="9" fill="#dff3fc"/><circle cx="20" cy="72" r="13" fill="#fff" stroke="#c6ccd6" stroke-width="2"/>',
  arm: '<path d="M4 92l46-34 16 16-40 26z" fill="#3d6fd1"/><path d="M50 58l12-8 16 16-10 10z" fill="#fff"/><path d="M62 50l16-14 18 4-6 18-14 10z" fill="#d99a74"/><path d="M76 34l40-18-20 30z" fill="#fff" stroke="#b9b2c4" stroke-width="2"/>',
};
const art = (k) => h('div.pic', { html: `<svg viewBox="0 0 120 100" height="106" aria-hidden="true" style="filter:drop-shadow(2px 4px 3px rgba(50,30,60,.3))">${ART[k]}</svg>` });

export function shop(game, { tab = 'papers' } = {}) {
  const TABS = [['papers', 'Paper'], ['recipes', 'Recipes'], ['boosters', 'Boosters'], ['tools', 'Tools'], ['techniques', 'Techniques'], ['arm', 'Throwing']];
  const purse = h('div.tag'), list = h('div.cards'), body = h('div.scroll', {}, list);
  let at = tab;

  const take = (kind, item) => {
    const r = buy(game.save, kind, item, game.shop);
    if (r.error) { game.sound.nope(); game.toast(r.error, '#ffd8cd'); return; }
    game.store(r.save);
    game.sound.cash();
    game.toast(kind === 'arm' ? `${game.shop.arm[game.save.arm - 1].name}: you can throw at ${game.can.speed} m/s now.` : kind === 'recipes' ? `${item.name} is yours. Press Fold it to start.` : kind === 'boosters' ? (game.save.boosters[item.id] > 1 ? `${item.name}: ${boostFact(boosterAt(item, game.save.boosters[item.id]))} now.` : `${item.name} is yours, and taped to your plane.`) : `${item.name} is yours.`, '#dff4da');
    draw();
  };
  const foot = (kind, item, owned) => h('div.foot', {}, owned ? h('span.owned', {}, icon('tick', 20), 'Yours') : [money(item.price), button('Buy', () => take(kind, item), { small: true, tone: game.save.stamps >= item.price ? 'sun' : 'white' })]);
  const make = (pic, name, blurb, facts, footer) => h('article.card', {}, pic, h('h3', {}, name), h('div.stack', { style: 'gap:7px' }, h('p', {}, blurb), facts), footer);

  const draw = () => {
    purse.replaceChildren(money(game.save.stamps)); paperize(purse, { perf: true, lift: 6 });
    let cards;
    const photos = [];
    if (at === 'papers') cards = game.papers.map((p) => {
      const sw = h('div.swatch', { style: `--k:${p.back}` });
      sw.style.backgroundImage = `url(${swatch(game, p)})`;
      return make(h('div.pic', {}, sw), p.name, p.blurb, h('div.stat-row', {}, h('span', {}, h('b', {}, `${p.gsm}`), ' g/m²'), h('span', {}, 'Folds through ', h('b', {}, String(p.maxLayers)), ' layers'), p.waterproof && h('span', {}, 'Waterproof')), foot('papers', p, game.save.owned.papers.includes(p.id)));
    });
    else if (at === 'recipes') {
      cards = game.recipes.map((r) => {
        const own = hasRecipe(game.save, r), known = game.save.learned[r.id], pic = h('canvas.thumb', { width: 360, height: 220, 'aria-hidden': 'true' });
        const d = game.recipeDesign(r), w = game.work(d), learns = r.steps.filter((s) => s.learn).map((s) => s.learn);
        const c = make(pic, r.name, r.blurb, [
          h('div.stat-row', {}, h('span', {}, h('b', {}, r.level)), h('span', {}, h('b', {}, String(r.steps.length)), ' steps'), h('span', {}, 'Glides ', h('b', {}, w.stats.glide.toFixed(1)), ' to 1')),
          learns.length > 0 && h('small', {}, `You learn: ${learns.map((t) => t.charAt(0).toLowerCase() + t.slice(1)).join(', ')}.`),
        ], own ? h('div.foot', {}, h('span.owned', {}, icon(known ? 'star' : 'tick', 20), known ? 'By heart' : r.price ? 'Yours' : 'Free'), button('Fold it', () => game.go('bench', { guide: r.id }), { small: true, tone: 'sun', ic: 'sheet' })) : foot('recipes', r, false));
        c.dataset.recipe = r.id;
        photos.push(() => { if (c.isConnected) pic.getContext('2d').drawImage(photo(game, r, d, w), 0, 0); });
        return c;
      });
    } else if (at === 'boosters') {
      cards = game.shop.boosters.map((b) => {
        const level = game.save.boosters[b.id] ?? 0, next = b.levels[level], on = game.save.fitted === b.id;
        const now = level && boosterAt(b, level), then = next && boosterAt(b, level + 1);
        const c = make(art(b.id), b.name, b.blurb, h('div.stat-row', {},
          h('span', {}, level ? [h('b', {}, boostFact(now)), then && ` next ${boostFact(then)}`] : h('b', {}, boostFact(then))),
          h('span', {}, b.mass ? ['Adds ', h('b', {}, `${b.mass} g`)] : 'Adds no weight'),
          level > 0 && h('span.pips', { 'aria-label': `Level ${level} of ${b.levels.length}` }, b.levels.map((_, i) => h(`i${i < level ? '.on' : ''}`)))),
        h('div.foot', {}, next ? money(next.price) : h('span.owned', {}, icon('tick', 20), 'Best'), h('div.row', { style: 'gap:8px;flex-wrap:nowrap' },
          level > 0 && button(on ? 'Fitted' : 'Fit it', () => { game.store({ ...game.save, fitted: on ? null : b.id }); game.sound.tap(); draw(); }, { small: true, tone: on ? 'sky' : 'white', pressed: on, title: on ? `Take the ${b.name.toLowerCase()} off` : `Tape the ${b.name.toLowerCase()} to your plane` }),
          next && button(level ? 'Upgrade' : 'Buy', () => take('boosters', b), { small: true, tone: game.save.stamps >= next.price ? 'sun' : 'white' }))));
        c.dataset.booster = b.id;
        return c;
      });
    } else if (at === 'arm') {
      const n = nextArm(game.save, game.shop), now = game.shop.arm[game.save.arm - 1];
      cards = game.shop.arm.map((l) => make(art('arm'), l.name, l.level === 1 ? 'Where everyone starts.' : 'A faster throw goes further, if your plane can hold its shape.', h('div.stat-row', {}, h('span', {}, 'Up to ', h('b', {}, String(l.speed)), ' m/s')),
        l.level <= now.level ? foot('arm', l, true) : l === n ? foot('arm', l, false) : h('div.foot', {}, money(l.price), h('small', {}, `After ${game.shop.arm[l.level - 2].name.toLowerCase()}`))));
    } else cards = game.shop[at].map((t) => make(art(t.id), t.name, t.blurb, null, foot(at, t, game.save.owned[at].includes(t.id))));
    list.replaceChildren(...cards);
    // One picture a frame, so a shelf of planes does not hold up the page.
    const shoot = () => { photos.shift()?.(); if (photos.length) requestAnimationFrame(shoot); };
    requestAnimationFrame(shoot);
    cards.forEach((c, i) => paperize(c, { seed: i + 3, rows: i % 2, tape: i % 3 === 0 ? ['t'] : [], lift: 9 }));
  };
  const tabs = h('div.seg', { role: 'tablist' }, TABS.map(([k, label]) => button(label, () => { at = k; [...tabs.children].forEach((b, i) => b.setAttribute('aria-pressed', String(TABS[i][0] === k))); body.scrollTop = 0; draw(); }, { small: true, pressed: k === at })));
  const el = h('div.page', { style: '--bg:#93d188' },
    h('div.top', { style: 'flex-wrap:wrap' }, h('div.row', {}, button('', () => game.go('menu'), { ic: 'back', title: 'Back to the menu' }), h('h1', {}, 'Paper shop')), tabs, h('div.row', {}, purse, game.design && button('Fly', () => game.go('map'), { tone: 'sun', ic: 'plane' }))), body);
  return { el, enter() { draw(); game.stage.show(null); game.sound.play('menu'); }, key(e) { if (e.key === 'Escape') game.go('menu'); } };
}

const shots = new Map();
function photo(game, r, d, w) {
  if (!shots.has(r.id)) shots.set(r.id, game.planes.thumb(game.model('thumb', d, w)));
  return shots.get(r.id);
}

const made = new Map();
function swatch(game, p) {
  if (!made.has(p.id)) {
    const s = game.skin(`swatch`, p), c = document.createElement('canvas');
    c.width = 148; c.height = 196;
    c.getContext('2d').drawImage(s.cFront, 0, 0, 1008, 1335, 0, 0, 148, 196);
    made.set(p.id, c.toDataURL('image/jpeg', 0.85));
  }
  return made.get(p.id);
}
