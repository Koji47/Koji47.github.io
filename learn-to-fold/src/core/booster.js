// Things from the desk that push a plane along. A booster adds weight, then gives a force along the nose while it burns.
// mode: 'tap' (a short kick for each press), 'once' (one press, runs until empty), 'hold' (pushes while held),
// 'launch' (only makes the throw harder). Force is in newtons, mass in grams, fuel and burn in seconds.

/** One booster at one level, with everything the flight needs in a single flat object. */
export function boosterAt(item, level) {
  const { levels, ...base } = item, spec = { fade: 0, arm: 1, ...base, ...levels[level - 1], level };
  if (spec.mode === 'tap') spec.fuel = spec.uses * spec.burn;
  if (spec.mode === 'once') spec.burn = spec.fuel;
  return spec;
}

/** What a level does, in a few words. */
export const boostFact = (s) => (s.mode === 'tap' ? `${s.uses} kicks` : s.mode === 'launch' ? `${Math.round((s.arm - 1) * 100)}% faster throw` : `${s.fuel} s of push`);

export const fitBoost = (spec) => (spec ? { spec, fuel: spec.fuel ?? 0, left: 0, was: false, on: false, time: 0, gain: 0 } : null);

export const canBoost = (b) => !!b && b.spec.mode !== 'launch' && b.fuel > 1e-6;

/** Grams on board now: it gets lighter as it empties. */
export const boostMass = (b) => (b ? b.spec.spent + (b.spec.mass - b.spec.spent) * (b.spec.fuel ? b.fuel / b.spec.fuel : 0) : 0);

/** Advance one step. Returns the push in newtons. */
export function stepBoost(b, pressed, dt, say) {
  if (!canBoost(b)) { if (b) { b.on = false; b.was = pressed; } return 0; }
  const { spec } = b, fresh = pressed && !b.was;
  b.was = pressed;
  if (spec.mode === 'hold') b.left = pressed ? b.fuel : 0;
  else if (fresh && b.left <= 0) b.left = Math.min(spec.burn, b.fuel);
  const on = b.left > 1e-6;
  if (on && !b.on) say('boost');
  b.on = on;
  if (!on) return 0;
  const full = b.fuel / spec.fuel;
  b.left -= dt; b.fuel = Math.max(0, b.fuel - dt); b.time += dt;
  if (b.fuel <= 1e-6) { b.fuel = 0; b.on = false; say('spent'); }
  return spec.force * (1 - spec.fade * (1 - full));
}
