// The flight model. One body, four forces, a fixed time step. No rendering and no randomness,
// so the same plane, throw and steering always give the same flight.

import { boostMass, fitBoost, stepBoost } from './booster.js';
import { clamp } from './geom.js';

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function throwSpeed(power, armSpeed, massG, tune) {
  const L = tune.launch;
  const p = L.minPower + (1 - L.minPower) * clamp(power, 0, 1);
  return armSpeed * p * Math.sqrt(L.armMass / (L.armMass + massG));
}

/**
 * stats: from measure(). throwIt: { angle (degrees), power 0..1, arm (m/s) }.
 * gear: { wear (damage multiplier), tough, waterproof, boost (from boosterAt, optional) }.
 */
export function startFlight(stats, world, throwIt, gear, tune) {
  const a = (throwIt.angle * Math.PI) / 180;
  const boost = fitBoost(gear.boost);
  const v = throwSpeed(throwIt.power, throwIt.arm * (gear.boost?.arm ?? 1), stats.mass + boostMass(boost), tune);
  return {
    t: 0, x: 0, y: world.zone.start, z: 0,
    vx: Math.cos(a) * v, vy: Math.sin(a) * v,
    pitch: a, spin: 0, roll: 0, rollRate: 0,
    condition: stats.condition, wet: 0,
    phase: 'air', stillFor: 0, done: false,
    stars: new Set(), events: [],
    last: { alpha: 0, speed: v, stalled: false, flutter: 0, wind: [0, 0, null] },
    log: {
      maxY: world.zone.start, topSpeed: v, airtime: 0, riding: 0, sinking: 0, lifted: 0, stalled: 0, flutter: 0, bankLoss: 0, tail: 0,
      hits: 0, leaves: 0, rain: 0, steer: 0, looped: false, landing: null, sources: {},
    },
    stats, gear, boost,
  };
}

/** input: { pitch: -1..1, boost: true while the booster button is down } */
export function stepFlight(s, input, world, tune) {
  if (s.done) return s;
  const F = tune.flight, st = s.stats, dt = F.dt, L = s.log;
  const b = s.boost, push = b && s.phase === 'air' ? stepBoost(b, !!input.boost, dt, (kind) => s.events.push({ kind, x: s.x, y: s.y })) : 0;
  if (b && s.phase !== 'air') b.on = false;
  const m = (st.mass * (1 + s.wet * F.wetMass) + boostMass(b)) / 1000;
  const S = st.area / 10000, chord = st.mac / 100;
  const worn = 1 - s.condition;

  const wind = world.wind(s.x, s.y, s.t);
  const rx = s.vx - wind[0], ry = s.vy - wind[1];
  const V = Math.max(0.05, Math.hypot(rx, ry));
  const path = Math.atan2(ry, rx);
  const alpha = wrap(s.pitch - path);
  const q = 0.5 * F.airDensity * V * V;

  // Lift rises with angle of attack, then gives up past the stall angle.
  const past = clamp((Math.abs(alpha) - F.stallAngle) / F.stallBlend, 0, 1);
  const limp = Math.max(0, V / (st.hold * (0.6 + 0.4 * s.condition)) - 1);
  const slopeCl = st.cla * (1 - F.wornLift * worn) / (1 + limp * F.flutterLift);
  const attached = slopeCl * clamp(alpha, -F.stallAngle - F.stallBlend, F.stallAngle + F.stallBlend);
  const plate = 0.72 * Math.sin(2 * alpha);
  const cl = attached * (1 - past) + plate * past;
  const cd = (b && (b.fuel > 0 || b.spec.id !== 'balloon') ? b.spec.drag : 0) + st.cd0 * (1 + F.wornDrag * worn) * (1 + limp * F.flutterDrag) + st.k * cl * cl * (1 - past) + past * F.stallDrag * Math.sin(alpha) ** 2;

  const lift = q * S * cl * Math.cos(s.roll), drag = q * S * cd;
  const ux = rx / V, uy = ry / V;
  s.vx += ((-uy * lift - ux * drag + Math.cos(s.pitch) * push) / m) * dt;
  s.vy += ((ux * lift - uy * drag + Math.sin(s.pitch) * push) / m - F.gravity) * dt;
  // Work done by the push, as the height it would buy: the fair way to compare a kick with a long pull.
  if (push) b.gain += (push * Math.max(0, s.vx * Math.cos(s.pitch) + s.vy * Math.sin(s.pitch)) * dt) / (m * F.gravity);

  // Pitch: the further the weight sits ahead of the wings, the harder the nose pulls back to trim.
  const steer = clamp(input.pitch ?? 0, -1, 1);
  const margin = Math.max(st.margin, F.unstableFloor);
  const held = clamp(alpha, -F.stallAngle, F.stallAngle);
  const over = alpha - held;
  const cm = F.trim + st.tail * F.tailTrimPerDeg + steer * F.control - margin * st.cla * held - over * F.stallNoseDown;
  const inertia = (m * (st.length / 100) ** 2 / 12) * F.inertiaScale;
  if (s.phase === 'air') {
    s.spin += ((q * S * chord * cm) / inertia - s.spin * F.pitchDamp * clamp(V / 8, 0.35, 1.6)) * dt;
    s.spin = clamp(s.spin, -9, 9);
    s.pitch = wrap(s.pitch + s.spin * dt);
  }

  // Roll: uneven wings push it over, upswept wings bring it back.
  const fast = clamp((V / 9) ** 2, 0, 2.5);
  const gust = (world.zone.wind.gust ?? 0) * Math.sin(s.t * 1.7 + s.x * 0.11) * F.gustRoll * 0.1;
  s.rollRate += ((st.rollBias + gust - st.rollStiff * s.roll) * F.rollRate * fast - s.rollRate * F.rollDamp) * dt;
  s.roll = clamp(s.roll + s.rollRate * dt, -F.rollMax, F.rollMax);
  s.z += Math.sin(s.roll) * V * F.sideways * dt;

  s.x += s.vx * dt;
  s.y += s.vy * dt;
  s.t += dt;

  // Keep notes for the result sheet.
  if (s.phase === 'air') {
    L.airtime += dt;
    L.maxY = Math.max(L.maxY, s.y);
    L.topSpeed = Math.max(L.topSpeed, Math.hypot(s.vx, s.vy));
    L.tail += wind[0] * dt;
    if (wind[1] > 0.6) { L.riding += dt; L.lifted += wind[1] * dt; }
    if (wind[1] < -0.6) L.sinking += -wind[1] * dt;
    if (wind[2]) L.sources[wind[2]] = (L.sources[wind[2]] ?? 0) + wind[1] * dt;
    if (Math.abs(s.pitch) > 1.6 && V > 2) L.looped = true;
    if (past > 0.5) L.stalled += dt;
    if (limp > 0.02) {
      L.flutter += dt;
      wear(s, limp * F.flutterWear * dt * 10);
    }
    L.bankLoss += (1 - Math.cos(s.roll)) * dt;
    L.steer += Math.abs(steer) * dt;
  }
  s.last = { alpha, speed: V, stalled: past > 0.5, flutter: limp, wind, steer };

  collide(s, world, tune);
  land(s, world, tune);
  if (s.t > F.timeLimit) s.done = true;
  return s;
}

const wear = (s, amount) => {
  s.condition = Math.max(0.05, s.condition - (amount * s.gear.wear) / s.gear.tough);
};

function collide(s, world, tune) {
  const F = tune.flight, r = F.bodyRadius, L = s.log;
  for (const c of world.near(s.x)) {
    for (const star of c.stars) {
      if (!s.stars.has(star.id) && Math.abs(star.x - s.x) < 1 && Math.hypot(star.x - s.x, star.y - s.y) < 0.95) {
        s.stars.add(star.id);
        s.events.push({ kind: 'star', x: star.x, y: star.y, id: star.id });
      }
    }
    for (const it of c.items) {
      if (Math.abs(it.x - s.x) > 16) continue;
      const [ix, iy] = world.where(it, s.t);
      if (it.rain && Math.abs(s.x - ix) < it.air.width * 0.6 && s.y < iy && s.y > it.air.bottom && !s.gear.waterproof) {
        s.wet = Math.min(1, s.wet + 0.22 * F.dt);
        L.rain += F.dt;
        wear(s, 0.03 * F.dt);
      }
      for (const shape of it.soft ?? []) {
        const [cx, cy, cr] = shape.circle;
        if (Math.hypot(s.x - ix - cx, s.y - iy - cy) < cr) {
          const k = Math.exp(-(it.rain ? 0.4 : 1.1) * F.dt);
          s.vx *= k; s.vy *= k;
          if (!it.rain) { L.leaves += F.dt; wear(s, 0.06 * F.dt); }
          if (!it.rain) s.events.push({ kind: 'rustle', x: s.x, y: s.y, it: it.id });
        }
      }
      for (const shape of it.solids) {
        const hit = touch(s, shape, ix, iy, r);
        if (!hit) continue;
        const into = s.vx * hit.nx + s.vy * hit.ny;
        s.x += hit.nx * hit.depth; s.y += hit.ny * hit.depth;
        if (into >= 0) continue;
        const e = F.bounce;
        s.vx -= (1 + e) * into * hit.nx; s.vy -= (1 + e) * into * hit.ny;
        // Sliding along a flat top slows you like the floor does.
        if (hit.ny > 0.8) s.vx *= Math.exp(-F.groundFriction * F.dt);
        if (-into > 0.8) {
          wear(s, -into * F.hitWear * (it.tough ?? 1));
          s.spin += clamp(hit.nx * 3 + hit.ny, -4, 4);
          L.hits++;
          s.events.push({ kind: 'hit', x: s.x, y: s.y, speed: -into, what: it.kind });
        }
      }
    }
  }
  const roof = world.zone.ceiling;
  if (roof && s.y > roof - r) {
    s.y = roof - r;
    if (s.vy > 0) {
      if (s.vy > 1) { L.hits++; s.events.push({ kind: 'hit', x: s.x, y: s.y, speed: s.vy, what: 'ceiling' }); wear(s, s.vy * F.hitWear * 0.6); }
      s.vy *= -F.bounce;
      s.vx *= 0.9;
    }
  }
}

function touch(s, shape, ix, iy, r) {
  if (shape.circle) {
    const [cx, cy, cr] = shape.circle;
    const dx = s.x - ix - cx, dy = s.y - iy - cy, d = Math.hypot(dx, dy) || 0.001;
    return d < cr + r ? { nx: dx / d, ny: dy / d, depth: cr + r - d } : null;
  }
  const [x0, y0, x1, y1] = shape.box;
  const px = clamp(s.x, ix + x0, ix + x1), py = clamp(s.y, iy + y0, iy + y1);
  const dx = s.x - px, dy = s.y - py, d = Math.hypot(dx, dy);
  if (d > r) return null;
  if (d > 1e-6) return { nx: dx / d, ny: dy / d, depth: r - d };
  const up = iy + y1 - s.y, left = s.x - ix - x0;
  return up < left ? { nx: 0, ny: 1, depth: up + r } : { nx: -1, ny: 0, depth: left + r };
}

function land(s, world, tune) {
  const F = tune.flight, L = s.log;
  const g = world.ground(s.x) + 0.12;
  const speed = Math.hypot(s.vx, s.vy);
  if (s.y <= g) {
    const slope = world.slope(s.x), l = Math.hypot(1, slope);
    const nx = -slope / l, ny = 1 / l;
    const into = s.vx * nx + s.vy * ny;
    s.y = g;
    if (into < 0) {
      if (s.phase === 'air') {
        L.landing = { sink: -into, speed, pitch: s.pitch };
        s.events.push({ kind: 'land', x: s.x, y: s.y, speed: -into });
        wear(s, Math.max(0, -into - 1.6) * F.groundWear);
      }
      const e = -into > 2.5 ? F.groundBounce : 0;
      s.vx -= (1 + e) * into * nx; s.vy -= (1 + e) * into * ny;
      s.phase = 'ground';
    }
    const k = Math.exp(-F.groundFriction * F.dt);
    s.vx *= k; s.vy *= k;
    const flat = Math.atan2(slope, 1);
    s.pitch += wrap(flat - s.pitch) * Math.min(1, 9 * F.dt);
    s.roll *= Math.exp(-5 * F.dt);
    s.spin = 0;
  } else if (s.phase === 'ground' && s.y > g + 0.6 && speed > 5) s.phase = 'air';
  if (speed < 0.45) s.stillFor += F.dt; else s.stillFor = 0;
  if (s.stillFor > 0.35) s.done = true;
}

/** What helped and what hurt, in the order it mattered. */
/** What helped and what hurt. `notes` are the plane's own notes from stats.explain, used when the air and the pilot did little. */
export function debrief(s, world, notes = []) {
  const L = s.log, good = [], bad = [];
  const names = { radiator: 'the radiator', lawn: 'the warm lawn', updraft: 'the updraft', ridge: 'the windward slope', fan: 'the ceiling fan', pond: 'cold air over the pond', raincloud: 'the rain cloud', lee: 'sinking air behind the ridge' };
  const src = Object.entries(L.sources).sort((a, b) => b[1] - a[1]);
  const up = src.filter(([, v]) => v > 0.8), down = src.filter(([, v]) => v < -0.8).reverse();
  if (up[0]) good.push({ w: up[0][1], text: `Rising air from ${names[up[0][0]] ?? 'below'} gave you ${up[0][1].toFixed(0)}\u00a0m of free height.` });
  if (down[0]) bad.push({ w: -down[0][1], text: `${cap(names[down[0][0]] ?? 'sinking air')} pushed you down ${(-down[0][1]).toFixed(0)}\u00a0m.` });
  if (L.tail > 5) good.push({ w: L.tail / 6, text: `The wind behind you carried you ${L.tail.toFixed(0)}\u00a0m.` });
  if (L.tail < -5) bad.push({ w: -L.tail / 6, text: `A headwind cost you ${(-L.tail).toFixed(0)}\u00a0m.` });
  if (L.stalled > 0.5) bad.push({ w: L.stalled * 2.5, text: `The nose came up too far and the plane stalled for ${L.stalled.toFixed(1)}\u00a0s.` });
  else if (L.airtime > 4) good.push({ w: 1, text: 'It never stalled.' });
  if (L.looped) bad.push({ w: 4, text: 'It looped and threw its speed away. Push the nose down after a hard throw, or throw softer.' });
  if (L.flutter > 0.25) bad.push({ w: L.flutter * 3, text: `The wings fluttered for ${L.flutter.toFixed(1)}\u00a0s. ${pushed(s) ? 'The push' : 'That throw'} was faster than the paper can hold.` });
  if (L.bankLoss / Math.max(1, L.airtime) > 0.04) bad.push({ w: L.bankLoss * 3, text: `It leaned ${s.roll > 0 ? 'right' : 'left'} the whole way, which wasted lift. The two sides do not match.` });
  const b = s.boost;
  if (b?.gain > 0.5) good.push({ w: 1.5 + b.gain / 4, text: `The ${b.spec.name.toLowerCase()} gave you the push of ${b.gain.toFixed(0)}\u00a0m of extra height.` });
  if (b?.spec.mode === 'launch') good.push({ w: 1.7, text: `The ${b.spec.name.toLowerCase()} made the throw ${Math.round((b.spec.arm - 1) * 100)}% faster.` });
  if (b?.spec.fuel && b.fuel > b.spec.fuel * 0.25) bad.push({ w: 2.4, text: b.time ? `You landed with ${Math.round((b.fuel / b.spec.fuel) * 100)}% of the ${b.spec.name.toLowerCase()} unused.` : `You never used the ${b.spec.name.toLowerCase()}. Press Space or the button in the air.` });
  if (L.hits) bad.push({ w: 2 + L.hits, text: L.hits === 1 ? 'You hit something on the way.' : `You took ${L.hits} knocks on the way.` });
  if (L.leaves > 0.1) bad.push({ w: 2 + L.leaves * 2, text: 'You ploughed through the leaves.' });
  if (L.rain > 0.5) bad.push({ w: 2 + L.rain, text: 'Rain soaked the paper and made it heavy.' });
  if (s.stats.margin > 0.25) bad.push({ w: 2.2, text: 'A heavy nose kept pulling it down.' });
  if (s.stats.glide > 5.5) good.push({ w: 1.6, text: `It glides ${s.stats.glide.toFixed(1)}\u00a0m forward for every metre it drops.` });
  if (L.landing && L.landing.sink < 1.9) good.push({ w: 1.8, text: 'A soft landing. The paper is barely marked.' });
  const reached = s.x >= world.zone.goal;
  const fill = (list, tone) => { for (const n of notes) if (n.tone === tone && list.length < 2) list.push({ w: n.weight / 100, text: tone === 'bad' && n.fix ? `${n.text} ${n.fix}` : n.text }); };
  if (s.stats.margin <= 0.25) fill(bad, 'bad');
  fill(good, 'good');
  if (!good.length) good.push({ w: 0, text: 'You got it off the ground. That counts.' });
  if (!bad.length) bad.push({ w: 0, text: reached ? 'Nothing. That was a clean flight.' : 'It ran out of speed. Throw harder, or train a stronger arm in the shop.' });
  const order = (l) => l.sort((a, b) => b.w - a.w).slice(0, 3).map((e) => e.text);
  return { good: order(good), bad: order(bad), softLanding: !!L.landing && L.landing.sink < 1.9, goal: reached };
}
const pushed = (s) => s.boost?.time > 0;
const cap = (t) => t[0].toUpperCase() + t.slice(1);
