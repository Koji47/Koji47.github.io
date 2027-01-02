// Aim, fly, land, and read the flight report.

import { canBoost } from '../../core/booster.js';
import { bank, fitted, reward, zoneOpen } from '../../core/economy.js';
import { debrief, startFlight, stepFlight } from '../../core/flight.js';
import { clamp } from '../../core/geom.js';
import { makeWorld } from '../../core/world.js';
import { button, h, icon, metres, money, sheet } from '../dom.js';
import { paperize } from '../paper.js';
import { settingsForm } from './settings.js';

const GRADES = [[1, 'A+'], [0.8, 'A'], [0.6, 'B'], [0.4, 'C'], [0.2, 'D'], [0, 'E']];

export function fly(game, { zone: zoneId }) {
  const zone = game.zones.find((z) => z.id === zoneId), view = game.flight, canvas = game.stage.canvas, T = game.tuning, U = game.save.settings.units;
  const world = makeWorld(zone);
  let design, work, gear, s, phase = 'aim', left = 0, over = false;
  const aim = { angle: 12, power: 0.7, drag: null, keys: new Set(), charge: null };
  const held = { up: false, down: false, boost: false, let: false };
  let starRun = 0, starAt = 0, said = {}, rustleAt = 0, airLeft = 0;

  // ------------------------------------------------------------------ HUD
  const far = h('span.far', {}, '0'), speed = h('span'), height = h('span'), wind = h('span');
  const ticket = h('div.ticket', {}, far, h('div.mini', {}, speed, height));
  const mark = h('i', {}, icon('plane', 26)), bestMark = h('u', { hidden: true });
  const route = h('div.route', {}, h('div.line', {}, bestMark, mark), h('div', {}, h('span', {}, zone.name), h('span', {}, `Goal ${metres(zone.goal, U)}`)));
  const wearBar = h('i'), wearText = h('b'), starText = h('b', {}, '0');
  const wear = h('div.wear', {}, h('div.row', { style: 'justify-content:space-between;flex-wrap:nowrap' }, h('span', { style: 'white-space:nowrap' }, 'Paper ', wearText), h('span.row', { style: 'gap:4px;flex-wrap:nowrap' }, icon('star', 19), starText)), h('div.track', {}, wearBar), h('small', {}, wind));
  const bubble = h('div.bubble', { hidden: true, role: 'status' }), sayBox = h('div.say', {}, bubble);
  const press = (k) => (e) => { e.preventDefault(); held[k] = true; }, free = (k) => () => { held[k] = false; };
  const pad = (k, label, ic) => { const b = button(label, () => {}, { ic }); b.addEventListener('pointerdown', press(k)); for (const t of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(t, free(k)); return b; };
  const steer = h('div.steer', {}, pad('down', 'Nose down', 'down'), pad('up', 'Nose up', 'up'));
  // The booster: one button. A press that starts and ends between two frames still counts.
  const fuel = h('i'), fuelText = h('span'), fireBtn = button('Boost', () => {}, { tone: 'coral', id: 'boost' });
  const boostBox = h('div.boost', { hidden: true }, fireBtn, h('div.track', {}, fuel), h('div.line', {}, fuelText, h('small', {}, matchMedia('(pointer: coarse)').matches ? '' : 'Space')));
  const fire = (on) => { if (on) { held.boost = true; held.let = false; } else held.let = true; };
  fireBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); fire(true); });
  for (const t of ['pointerup', 'pointercancel', 'pointerleave']) fireBtn.addEventListener(t, () => fire(false));
  const fitRow = h('div.fit', { role: 'group', 'aria-label': 'Booster' });
  const showFit = () => {
    const mine = game.shop.boosters.filter((b) => game.save.boosters[b.id]);
    fitRow.classList.toggle('many', mine.length > 0);
    fitRow.hidden = !mine.length && !game.save.flights;
    const pick = (id) => { game.store({ ...game.save, fitted: id }); game.sound.tap(); fitUp(); showAim(); };
    fitRow.replaceChildren(...(mine.length
      ? [h('small', {}, 'Booster'), ...[null, ...mine].map((b) => button(b?.name ?? 'None', () => pick(b?.id ?? null), { small: true, pressed: (b?.id ?? null) === game.save.fitted, tone: (b?.id ?? null) === game.save.fitted ? 'sky' : 'white' }))]
      : [h('small', {}, 'Want to go farther? Tape something from the desk to your plane.'), button('See the boosters', () => game.go('shop', { tab: 'boosters' }), { small: true, tone: 'leaf' })]));
  };
  const fitUp = () => { gear.boost = fitted(game.save, game.shop); view.setBooster(gear.boost, work); showFit(); };
  const powBar = h('i'), powText = h('b'), angText = h('b'), lim = h('u', { hidden: true });
  const aimBox = h('div.panel.aim', {}, h('div.top', {}, h('h3', {}, 'Pull back and let go'), h('span.stat-row', {}, h('span', {}, 'Angle ', angText), h('span', {}, 'Power ', powText))), h('div.pow', {}, powBar, lim), h('div.row', { style: 'justify-content:space-between' }, h('small', { class: 'grow' }, matchMedia('(pointer: coarse)').matches ? 'Drag anywhere on the scene to aim.' : 'Or use the arrow keys, then press Space.'), button('Throw', () => launch(), { small: true, tone: 'sun', ic: 'plane' })), fitRow);
  const pauseBtn = button('', () => pause(), { ic: 'pause', title: 'Pause' });
  const el = h('div.hud', {}, h('div.topline', {}, ticket, route, pauseBtn), sayBox, h('div.readout', {}, wear, h('div.controls', {}, boostBox, steer)), aimBox);

  let sayTimer;
  const say = (text, once, ms = 2100) => {
    if (once) { if (said[once]) return; said[once] = 1; }
    bubble.textContent = text; bubble.hidden = false;
    paperize(bubble, { color: '#fff3b8', torn: 'lr', lift: 7, seed: 9 });
    clearTimeout(sayTimer); sayTimer = setTimeout(() => { bubble.hidden = true; }, ms);
  };

  // ------------------------------------------------------------------ set up a throw
  const ready = () => {
    design = game.design; work = game.work(design);
    gear = { wear: game.can.wear, tough: work.paper.tough, waterproof: work.paper.waterproof };
    phase = 'aim'; over = false; left = 0; airLeft = 0; said = {}; starRun = 0; held.up = held.down = held.boost = held.let = false;
    aim.drag = null; boostBox.hidden = true;
    const rec = game.save.zones[zone.id];
    view.load(world, game.model('fly', design, work), { best: rec?.best ?? 0 });
    fitUp();
    game.stage.show(view); game.stage.frame();
    s = throwNow();
    bestMark.hidden = !rec?.best; if (rec?.best) bestMark.style.left = `${clamp(rec.best / zone.goal, 0, 1) * 100}%`;
    const limit = work.stats.hold / (game.can.speed * Math.sqrt(T.launch.armMass / (T.launch.armMass + work.stats.mass)));
    lim.hidden = limit > 1; lim.style.left = `${clamp((limit - T.launch.minPower) / (1 - T.launch.minPower), 0, 1) * 100}%`; lim.title = 'Faster than this and the wings flutter';
    aimBox.hidden = false; steer.style.visibility = 'hidden';
    showAim(); hud(true);
    if (!game.save.flights) say('Pull back, aim a little above level, and let go.', null, 6000);
  };
  const throwNow = () => startFlight(work.stats, world, { angle: aim.angle, power: aim.power, arm: game.can.speed }, gear, T);

  const showAim = () => {
    powBar.style.width = `${aim.power * 100}%`; powText.textContent = `${Math.round(aim.power * 100)}%`; angText.textContent = `${Math.round(aim.angle)}°`;
    s = throwNow();
    view.place(s, { held: true, angle: (aim.angle * Math.PI) / 180, pull: aim.power });
    if (!game.save.settings.aim) { view.showAim(null); return; }
    const probe = throwNow(), pts = [];
    probe.stars = new Set();
    for (let i = 0; i < 26 * 7; i++) { stepFlight(probe, { pitch: 0 }, world, T); if (i % 7 === 6) pts.push([probe.x, probe.y]); }
    view.showAim(pts.slice(2));
  };

  const launch = () => {
    if (phase !== 'aim' || game.stage.paused) return;
    s = throwNow();
    phase = 'fly'; view.showAim(null); aimBox.hidden = true; steer.style.visibility = '';
    game.sound.launch(aim.power); game.sound.play('flight');
    bubble.hidden = true;
    if (gear.boost && gear.boost.mode !== 'launch') {
      boostBox.hidden = false; boostBox.classList.remove('out');
      fireBtn.querySelector('.face span').textContent = gear.boost.verb;
      if (!game.save.seen[`boost-${gear.boost.id}`]) { game.save.seen[`boost-${gear.boost.id}`] = 1; const key = matchMedia('(pointer: coarse)').matches ? 'the red button' : 'Space or the red button'; say({ tap: `Press ${key} for a kick.`, once: `Press ${key} once to set it off.`, hold: `Hold ${key} to spray.` }[gear.boost.mode], null, 4200); }
      else if (game.save.flights < 3) say('Up and down tilt the nose. Ease up as it slows, never haul.', null, 4200);
    } else if (game.save.flights < 3) say('Up and down tilt the nose. Ease up as it slows, never haul.', null, 4200);
  };

  // ------------------------------------------------------------------ every frame
  const frame = (dt) => {
    if (phase === 'aim') {
      const K = aim.keys;
      if (K.size) {
        const d = dt || 0;
        aim.angle = clamp(aim.angle + ((K.has('ArrowUp') ? 1 : 0) - (K.has('ArrowDown') ? 1 : 0)) * 42 * d, T.launch.minAngle, T.launch.maxAngle);
        aim.power = clamp(aim.power + ((K.has('ArrowRight') ? 1 : 0) - (K.has('ArrowLeft') ? 1 : 0)) * 0.6 * d, 0, 1);
        showAim();
      }
      return;
    }
    if (phase !== 'fly') return;
    left = Math.min(left + dt, 0.1);
    const pitch = (held.up ? 1 : 0) - (held.down ? 1 : 0);
    while (left >= T.flight.dt && !s.done) {
      stepFlight(s, { pitch, boost: held.boost }, world, T);
      left -= T.flight.dt;
      if (held.let) held.boost = held.let = false;
      if (s.events.length) { s.events.forEach(event); s.events.length = 0; }
    }
    view.place(s);
    if (s.phase === 'air') view.leaveTrail(s);
    game.sound.air(s.phase === 'air' ? s.last.speed : 0, s.last.flutter);
    game.sound.thrust(s.boost?.on ? s.boost.spec.id : null);
    hud();
    if (s.phase === 'air') {
      if (s.pitch > 0.95 && s.last.speed > 4) say('Too steep. Push the nose down.', `steep${Math.floor(s.t / 5)}`);
      else if (s.last.stalled) say('Stall. Push the nose down.', `stall${Math.floor(s.t / 5)}`);
      else if (s.last.flutter > 0.08) say('The wings are fluttering.', 'flutter');
      else if (s.last.wind[2] && s.last.wind[1] > 1.6) say('Rising air. Stay in it.', `up${Math.floor(s.x / 40)}`, 1500);
      else if (s.x > zone.goal) { if (!said.goal) game.sound.fanfare(); say(`You reached ${zone.goalName}.`, 'goal', 3000); }
      else if (s.condition < 0.3) say('The paper is falling apart.', 'worn');
    }
    if (s.done && !over) finish();
  };

  const event = (e) => {
    if (e.kind === 'star') { view.takeStar(e.id, e.x, e.y); starRun = s.t - starAt < 1.2 ? starRun + 1 : 0; starAt = s.t; game.sound.star(starRun); }
    if (e.kind === 'boost') { game.sound.boost(s.boost.spec.id); if (s.boost.spec.id === 'fizz') view.knock(e.x, e.y, 9); }
    if (e.kind === 'spent') game.sound.spent(s.boost.spec.id);
    if (e.kind === 'hit') { view.knock(e.x, e.y, e.speed); game.sound.hit(e.speed); }
    if (e.kind === 'rustle' && s.t - rustleAt > 0.12) { rustleAt = s.t; game.sound.leaves(); view.burst(e.x, e.y, ['#6fc06a', '#96d67c', '#f9bd62'], 2, 2); }
    if (e.kind === 'land') { game.sound.land(e.speed); view.knock(e.x, e.y, e.speed * 0.5); }
  };

  const hud = (all) => {
    airLeft++;
    if (!all && airLeft % 3) return;
    far.textContent = metres(Math.max(0, s.x), U);
    speed.textContent = `${s.t ? Math.hypot(s.vx, s.vy).toFixed(0) : 0} m/s`;
    height.textContent = `${metres(Math.max(0, s.y - world.ground(s.x)), U)} up`;
    const [wx, wy] = world.wind(s.x, s.y, s.t), bits = [];
    if (Math.abs(wx) > 0.4) bits.push(`${Math.abs(wx).toFixed(0) === '0' ? 'Light' : `${Math.abs(wx).toFixed(0)} m/s`} ${wx > 0 ? 'tailwind' : 'headwind'}`);
    if (wy > 0.6) bits.push('air rising'); if (wy < -0.6) bits.push('air sinking');
    wind.textContent = bits.join(', ') || 'Still air';
    if (!boostBox.hidden) {
      const b = s.boost, k = b.fuel / b.spec.fuel;
      fuel.style.transform = `scaleX(${k})`;
      fuelText.textContent = b.spec.mode === 'tap' ? `${Math.ceil(b.fuel / b.spec.burn - 0.01)} left` : k ? `${b.fuel.toFixed(1)} s` : 'Empty';
      boostBox.classList.toggle('out', !canBoost(b));
    }
    mark.style.left = `${clamp(s.x / zone.goal, 0, 1) * 100}%`;
    wearBar.style.width = `${s.condition * 100}%`; wearBar.className = s.condition > 0.6 ? 'leaf' : s.condition > 0.3 ? 'sun' : '';
    wearText.textContent = `${Math.round(s.condition * 100)}%`; starText.textContent = String(s.stars.size);
  };

  // ------------------------------------------------------------------ the report
  const finish = () => {
    over = true; phase = 'done';
    game.sound.air(0); game.sound.thrust(null); game.sound.play('menu'); boostBox.hidden = true;
    const was = game.save.zones[zone.id], note = debrief(s, world, work.notes);
    s.softLanding = note.softLanding;
    const opens = game.zones.find((z) => z.unlock === zone.id && !zoneOpen(game.save, z));
    const pay = reward(s, zone, was, T), d = Math.max(0, s.x);
    const best = d > (was?.best ?? 0);
    game.store(bank(game.save, design, zone, s, pay));
    const grade = GRADES.find(([k]) => d / zone.goal >= k)[1];
    const list = (items, tone, ic) => h('ul.notes', {}, items.map((t) => h(`li.${tone}`, {}, icon(ic, 20), h('span', {}, t))));
    const worn = game.design.condition, cost = work.paper.refold;
    const report = sheet('div.panel.report',
      h('h3', {}, `Flight report: ${design.name}`),
      h('div.row', {}, h('span.huge', {}, metres(d, U)), best && was?.best && h('span.sticker', {}, 'New best')),
      h('div.grade', { 'aria-label': `Grade ${grade}` }, grade),
      h('div.stat-row', {}, h('span', {}, h('b', {}, s.log.airtime.toFixed(1)), ' s in the air'), h('span', {}, 'Peak ', h('b', {}, metres(s.log.maxY, U))), h('span', {}, 'Top speed ', h('b', {}, s.log.topSpeed.toFixed(0)), ' m/s'), h('span', {}, 'Paper now ', h('b', {}, `${Math.round(s.condition * 100)}%`))),
      opens && d >= zone.goal && h('div.sticker', {}, `${opens.name} is open.`),
      h('div.cols', {}, h('div', {}, h('h3', {}, 'What helped'), list(note.good, 'good', 'tick')), h('div', {}, h('h3', {}, 'What held it back'), list(note.bad, 'bad', 'cross'))),
      h('div.pay', {}, pay.lines.map((l) => h('div', {}, h('span', {}, l.label), h('b', {}, `+${l.amount}`))), h('div.sum', {}, h('span', {}, 'Stamps earned'), money(pay.total))));
    report.append(h('div.row.pinned', {},
        button('Throw again', () => again(), { tone: 'sun', big: true, ic: 'plane' }),
        worn < 0.6 && button('Fresh copy', () => {
          if (game.save.stamps < cost) { game.toast(`A new sheet costs ${cost} stamps.`, '#ffd8cd'); return; }
          game.store({ ...game.save, stamps: game.save.stamps - cost, designs: game.save.designs.map((x) => (x.id === design.id ? { ...x, condition: 1, scars: [] } : x)) });
          game.sound.crease(1); again();
        }, { ic: 'sheet', side: cost ? `${cost} stamps` : 'free' }),
        opens && d >= zone.goal && button(`Go to ${opens.name.toLowerCase()}`, () => game.go('fly', { zone: opens.id }), { tone: 'leaf' }),
        button('Shop', () => game.go('shop'), { tone: 'leaf', ic: 'stamp' }),
        button('My planes', () => game.go('hangar'), { tone: 'sky' }),
        button('Menu', () => game.go('menu'))));
    const box = h('div.screen.center.enter', { style: 'position:absolute;inset:0;padding:16px' }, report);
    setTimeout(() => {
      if (!el.isConnected) return;
      el.append(box); wear.style.visibility = 'hidden'; steer.style.visibility = 'hidden';
      paperize(report, { rule: 92, holes: true, torn: 'l', rows: 1, lift: 16 });
      game.sound.stamp(); setTimeout(() => game.sound.cash(), 350);
      report.querySelector('.btn').focus({ preventScroll: true });
    }, 650);
    const again = () => { box.remove(); wear.style.visibility = ''; game.sound.page(); ready(); };
  };

  const pause = () => {
    if (phase === 'done' || game.stage.paused) return;
    game.stage.paused = true; game.sound.air(0); game.sound.thrust(null); held.boost = held.let = false;
    game.modal([h('h2', {}, 'Paused'),
      h('div.row', {}, button('Keep flying', () => game.closeModal(), { tone: 'sun', ic: 'play' }), phase === 'fly' && button('Throw again', () => { game.closeModal(); ready(); }, { ic: 'undo' }), button('Leave', () => { game.closeModal(); game.go('map'); }, { ic: 'back' })),
      settingsForm(game)], { onclose: () => { game.stage.paused = false; } });
  };

  // ------------------------------------------------------------------ input
  const down = (e) => {
    if (game.stage.paused) return;
    canvas.setPointerCapture(e.pointerId);
    if (phase === 'aim') { aim.drag = [e.clientX, e.clientY]; canvas.style.cursor = 'grabbing'; } else if (phase === 'fly') { held[e.clientY < innerHeight / 2 ? 'up' : 'down'] = true; }
  };
  const move = (e) => {
    if (phase === 'aim' && aim.drag) {
      const dx = aim.drag[0] - e.clientX, dy = e.clientY - aim.drag[1], l = Math.hypot(dx, dy);
      if (l < 8) return;
      aim.angle = clamp((Math.atan2(dy, Math.max(1, dx)) * 180) / Math.PI, T.launch.minAngle, T.launch.maxAngle);
      aim.power = clamp(l / Math.min(260, innerWidth * 0.3), 0, 1);
      aim.moved = true;
      showAim();
    }
  };
  const up = () => {
    canvas.style.cursor = '';
    held.up = held.down = false;
    if (phase === 'aim' && aim.drag) { const go = aim.moved; aim.drag = null; aim.moved = false; if (go) launch(); }
  };

  return {
    el,
    enter() {
      paperize(ticket, { perf: true, lift: 8 }); paperize(route, { color: '#fffdf8', torn: 'b', lift: 7 }); paperize(wear, { color: '#fffdf8', torn: 't', lift: 7 }); paperize(aimBox, { torn: 't', rows: 1, lift: 12 }); paperize(boostBox, { color: '#fffdf8', torn: 't', lift: 7 });
      view.onFrame = frame;
      ready();
      game.sound.play('flight');
      canvas.onpointerdown = down; canvas.onpointermove = move; canvas.onpointerup = canvas.onpointercancel = up;
    },
    leave() { view.onFrame = null; game.sound.air(0); game.sound.thrust(null); clearTimeout(sayTimer); game.stage.show(null); view.unload(); },
    hide() { if (phase === 'fly') pause(); },
    key(e) {
      const flip = game.save.settings.invert;
      if (e.key === 'Escape' || e.key === 'p') { pause(); return; }
      if (phase === 'aim') {
        if (e.key.startsWith('Arrow')) { aim.keys.add(e.key); e.preventDefault(); }
        if (e.key === ' ' && !e.repeat) { e.preventDefault(); launch(); }
        return;
      }
      if (e.key === ' ') { e.preventDefault(); if (!e.repeat) fire(true); return; }
      if (['ArrowUp', 'w', 'W'].includes(e.key)) { held[flip ? 'down' : 'up'] = true; e.preventDefault(); }
      if (['ArrowDown', 's', 'S'].includes(e.key)) { held[flip ? 'up' : 'down'] = true; e.preventDefault(); }
    },
    keyup(e) {
      aim.keys.delete(e.key);
      if (e.key === ' ') fire(false);
      if (['ArrowUp', 'ArrowDown', 'w', 'W', 's', 'S'].includes(e.key)) held.up = held.down = false;
    },
    debug: () => ({ s, phase, world, tuning: T }),
  };
}
