import { boosterAt } from './booster.js';

// Money, unlocks and the save file. Pure functions over a plain save object.

export const SAVE_VERSION = 1;

export const newSave = () => ({
  v: SAVE_VERSION,
  stamps: 0,
  earned: 0,
  owned: { papers: ['notebook'], tools: [], techniques: [], recipes: [] },
  learned: {},
  boosters: {}, // id: level
  fitted: null, // the booster taped to the plane
  arm: 1,
  zones: {},
  designs: [],
  current: null,
  draft: null,
  seen: {},
  flights: 0,
  settings: {
    master: 0.8, music: 0.5, sfx: 0.9, quality: 'high', calm: false, invert: false, snap: 0.9, units: 'm', largeText: false, aim: true,
  },
});

/** Old or damaged saves are filled in, never thrown away. */
export function repairSave(raw) {
  const base = newSave();
  if (!raw || typeof raw !== 'object') return base;
  const s = { ...base, ...raw, v: SAVE_VERSION };
  s.settings = { ...base.settings, ...raw.settings };
  s.owned = { ...base.owned, ...raw.owned };
  if (!s.owned.papers.includes('notebook')) s.owned.papers = ['notebook', ...s.owned.papers];
  s.designs = Array.isArray(raw.designs) ? raw.designs.filter((d) => Array.isArray(d?.ops) && d.wings) : [];
  s.boosters = { ...raw.boosters };
  if (!s.boosters[s.fitted]) s.fitted = null;
  if (!s.designs.some((d) => d.id === s.current)) s.current = s.designs[0]?.id ?? null;
  return s;
}

/** Everything the player's purchases currently allow, in one place. */
export function abilities(save, shop) {
  const a = { ...shop.base, clip: false, flap: false, tail: false, tip: false };
  for (const it of [...shop.tools, ...shop.techniques]) {
    if (!save.owned.tools.includes(it.id) && !save.owned.techniques.includes(it.id)) continue;
    for (const [k, v] of Object.entries(it.effect)) {
      a[k] = typeof v === 'number' ? (k === 'wear' ? Math.min(a[k], v) : Math.max(a[k], v)) : v;
    }
  }
  a.speed = shop.arm.find((l) => l.level === save.arm).speed;
  return a;
}

export const nextArm = (save, shop) => shop.arm.find((l) => l.level === save.arm + 1) ?? null;

/** The booster on the plane, ready for startFlight, or null. */
export const fitted = (save, shop) => {
  const item = save.fitted && shop.boosters.find((b) => b.id === save.fitted), level = save.boosters[save.fitted];
  return item && level ? boosterAt(item, Math.min(level, item.levels.length)) : null;
};

/** kind: 'papers' | 'tools' | 'techniques' | 'recipes' | 'boosters' | 'arm'. Returns { save } or { error }. */
export function buy(save, kind, item, shop) {
  if (kind === 'arm') {
    const n = nextArm(save, shop);
    if (!n) return { error: 'You already throw as hard as anyone can.' };
    if (save.stamps < n.price) return { error: `You need ${n.price - save.stamps} more stamps.` };
    return { save: { ...save, stamps: save.stamps - n.price, arm: n.level } };
  }
  if (kind === 'boosters') {
    const level = save.boosters[item.id] ?? 0, next = item.levels[level];
    if (!next) return { error: 'This is as good as it gets.' };
    if (save.stamps < next.price) return { error: `You need ${next.price - save.stamps} more stamps.` };
    return { save: { ...save, stamps: save.stamps - next.price, boosters: { ...save.boosters, [item.id]: level + 1 }, fitted: level ? save.fitted : item.id } };
  }
  if (save.owned[kind].includes(item.id)) return { error: 'You already own this.' };
  if (item.needs && !save.owned[kind].includes(item.needs)) return { error: `You need ${shop[kind].find((i) => i.id === item.needs).name.toLowerCase()} first.` };
  if (save.stamps < item.price) return { error: `You need ${item.price - save.stamps} more stamps.` };
  return { save: { ...save, stamps: save.stamps - item.price, owned: { ...save.owned, [kind]: [...save.owned[kind], item.id] } } };
}

/** Recipes without a price are free from the start. */
export const hasRecipe = (save, r) => !r.price || save.owned.recipes.includes(r.id);

/** Folding a recipe from memory, without a hint, pays once. Returns { save, paid }. */
export function learn(save, r) {
  if (save.learned?.[r.id]) return { save, paid: 0 };
  return { save: { ...save, stamps: save.stamps + r.reward, earned: save.earned + r.reward, learned: { ...save.learned, [r.id]: true } }, paid: r.reward };
}

export const zoneOpen = (save, zone) => !zone.unlock || !!save.zones[zone.unlock]?.goal;

/** What a flight earned, line by line, so the result sheet can show its working. */
export function reward(flight, zone, record, tune) {
  const E = tune.economy, lines = [];
  const distance = Math.max(0, flight.x);
  lines.push({ label: `${distance.toFixed(0)} m flown`, amount: Math.max(E.minReward, Math.round(distance * zone.rate)) });
  if (flight.stars.size) lines.push({ label: `${flight.stars.size} foil star${flight.stars.size > 1 ? 's' : ''}`, amount: flight.stars.size * E.star });
  if (flight.softLanding) lines.push({ label: 'Soft landing', amount: E.softLanding });
  if (distance > (record?.best ?? 0) && record?.best) lines.push({ label: 'New personal best', amount: E.record });
  if (distance >= zone.goal && !record?.goal) lines.push({ label: `Reached ${zone.goalName}`, amount: Math.round(E.goal * zone.rate) });
  return { lines, total: lines.reduce((s, l) => s + l.amount, 0) };
}

/** Fold a finished flight into the save. */
export function bank(save, design, zone, flight, pay) {
  const was = save.zones[zone.id] ?? { best: 0, goal: false, flights: 0 };
  const d = Math.max(0, flight.x);
  return {
    ...save,
    stamps: save.stamps + pay.total,
    earned: save.earned + pay.total,
    flights: save.flights + 1,
    zones: { ...save.zones, [zone.id]: { best: Math.max(was.best, d), goal: was.goal || d >= zone.goal, flights: was.flights + 1 } },
    designs: save.designs.map((x) => (x.id !== design.id ? x : {
      ...x, condition: flight.condition, flights: (x.flights ?? 0) + 1,
      best: { ...x.best, [zone.id]: Math.max(x.best?.[zone.id] ?? 0, d) },
    })),
  };
}
