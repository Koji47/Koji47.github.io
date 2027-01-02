// Finds the wing settings that carry a folded sheet farthest, by test-flying them with the game's own flight model.

import { startFlight, stepFlight } from './flight.js';
import { buildPlane, DEFAULT_WINGS } from './plane.js';
import { measure, rate } from './stats.js';

/** Open air over flat ground with a light gust, so a plane that cannot level itself pays for it. */
const FIELD = { zone: { start: 1.7, wind: { gust: 0.5 } }, wind: () => [0, 0, null], near: () => [], ground: () => 0, slope: () => 0 };
const THROWS = [[12, 0.75], [25, 0.95], [40, 0.95]];

/** Steering of a patient player: trade extra speed for height, and height for speed when slow. */
export function steady(s, cruise) {
  const path = Math.atan2(s.vy, s.vx), want = Math.max(-0.5, Math.min(0.45, (s.last.speed - cruise * 1.12) * 0.07 - 0.14));
  return s.t > 0.25 ? Math.max(-1, Math.min(1, (want - path) * 2.5 - s.spin * 0.25)) : 0;
}

/** Average distance over a few throws, each flown once hands-off and once with steady steering. */
export function testFly(stats, { arm, tough = 1 }, tune) {
  const { cruise } = rate(stats, tune);
  let sum = 0;
  for (const [angle, power] of THROWS) for (const pilot of [false, true]) {
    const s = startFlight(stats, FIELD, { angle, power, arm }, { wear: 1, tough, waterproof: false }, tune);
    while (!s.done && s.phase === 'air') { stepFlight(s, { pitch: pilot ? steady(s, cruise) : 0 }, FIELD, tune); s.events.length = 0; }
    sum += s.x;
  }
  return sum / (THROWS.length * 2);
}

const KNOBS = [
  { key: 'depth', min: 0.8, max: 5, step: 0.1, jumps: [1, 0.4, 0.1] },
  { key: 'angle', min: -8, max: 35, step: 1, jumps: [6, 2, 1] },
  { key: 'taper', min: -7, max: 7, step: 0.5, jumps: [3, 1, 0.5] },
  { key: 'tip', needs: 'tip', min: 0, max: 3, step: 0.1, jumps: [1, 0.4, 0.1] },
  { key: 'tail', needs: 'tail', min: 0, max: 25, step: 1, jumps: [6, 2, 1] },
  { key: 'clip', needs: 'clip', min: 0, max: 1.5, step: 0.1, jumps: [0.5, 0.2, 0.1] },
];

/**
 * Best wings for a folded sheet, both sides alike. Walks each setting up and down in shrinking jumps and keeps what flies farther.
 * can: which extras the player owns ({ tip, tail, clip }). Returns { wings, distance, before, same }; `same` means the current wings are already as good.
 */
export function recommendWings(sheet, paper, wings, { can = {}, arm, condition = 1, wingSharp = 0.55 }, tune) {
  const from = { ...DEFAULT_WINGS, ...wings }, tried = new Map();
  const make = (v) => {
    const side = { depth: v.depth, angle: v.angle, taper: v.taper };
    return { ...from, left: { ...side }, right: { ...side }, tip: { ...from.tip, size: v.tip }, tail: v.tail, clip: v.clip };
  };
  // Distance decides, but a plane that wobbles loses a little: real zones are rougher than the test field.
  const fly = (w) => {
    const stats = measure(buildPlane(sheet, w), sheet, paper, { condition, wingSharp, clip: w.clip }, tune);
    const metres = testFly(stats, { arm, tough: paper.tough }, tune);
    return { metres, worth: metres * (0.75 + 0.0025 * rate(stats, tune).stability) };
  };
  const score = (v) => {
    const k = Object.values(v).join();
    if (!tried.has(k)) tried.set(k, fly(make(v)));
    return tried.get(k).worth;
  };
  const plain = KNOBS.filter((k) => !k.needs), extras = KNOBS.filter((k) => !k.needs || can[k.needs]);
  const climb = (start, knobs = plain) => {
    let v = start, best = score(v);
    for (let level = 0; level < 3; level++) {
      for (let round = 0, moved = true; moved && round < 6; round++) {
        moved = false;
        for (const { key, min, max, jumps } of knobs) for (const way of [1, -1]) for (;;) {
          const next = { ...v, [key]: +Math.min(max, Math.max(min, v[key] + way * jumps[level])).toFixed(2) };
          if (next[key] === v[key] || score(next) <= best + 0.01) break;
          v = next; best = score(v); moved = true;
        }
      }
    }
    return { v, best };
  };
  const none = { tip: 0, tail: 0, clip: 0 };
  // A coarse look over the whole range first, then climb from the three most promising spots.
  const spots = [];
  for (const depth of [1, 2, 3.4]) for (const angle of [5, 13, 22]) for (const taper of [-4, 0, 5]) spots.push({ depth, angle, taper, ...none });
  const runs = spots.sort((a, b) => score(b) - score(a)).slice(0, 3).map((v) => climb(v));
  let top = runs.sort((a, b) => b.best - a.best)[0];
  if (extras.length > plain.length) top = climb(top.v, extras); // extras are added on top, so owning more never makes it worse
  const now = fly(from), same = now.worth >= top.best * 0.995;
  return { wings: make(top.v), distance: tried.get(Object.values(top.v).join()).metres, before: now.metres, same };
}
