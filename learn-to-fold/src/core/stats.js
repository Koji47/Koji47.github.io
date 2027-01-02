// Reads flight stats off a folded plane's geometry, and says in plain words where they came from.

import { clamp } from './geom.js';
import { creaseLength } from './paper.js';
import { massAndBalance } from './plane.js';

/** Look straight down at the wings and record, cell by cell, how many layers of paper are there. */
function scanWings(plane, res) {
  const wings = plane.pieces.filter((p) => p.part !== 'body');
  const cells = new Map();
  for (const p of wings) {
    const pts = p.poly3;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const edges = pts.map((a, i) => {
      const b = pts[(i + 1) % pts.length];
      return [a[0], a[1], b[0] - a[0], b[1] - a[1]];
    });
    for (let i = Math.floor(x0 / res); i <= x1 / res; i++) {
      for (let j = Math.floor(y0 / res); j <= y1 / res; j++) {
        const x = (i + 0.5) * res, y = (j + 0.5) * res;
        let sign = 0, inside = true;
        for (const [ax, ay, ex, ey] of edges) {
          const c = ex * (y - ay) - ey * (x - ax);
          if (!c) continue;
          if (sign && c * sign < 0) { inside = false; break; }
          sign = Math.sign(c);
        }
        if (!inside) continue;
        if (!cells.has(i)) cells.set(i, new Map());
        const col = cells.get(i);
        col.set(j, (col.get(j) ?? 0) + 1);
      }
    }
  }
  return cells;
}

export function measure(plane, sheet, paper, { condition = 1, wingSharp = 0.55, clip = 0 } = {}, tune) {
  const T = tune.stats, res = T.gridCm;
  const { mass, com, perSide } = massAndBalance(plane, paper.gsm, clip);
  const cells = scanWings(plane, res);

  let areaL = 0, areaR = 0, armL = 0, armR = 0, sumC = 0, sumC2 = 0, sumNp = 0;
  let stepSum = 0, leadSum = 0, layerSum = 0, count = 0, reachL = 0, reachR = 0;
  for (const [i, col] of cells) {
    const x = (i + 0.5) * res;
    const ys = [...col.keys()].sort((a, b) => b - a);
    const chord = ys.length * res, lead = (ys[0] + 1) * res;
    sumC += chord; sumC2 += chord * chord;
    sumNp += chord * (lead - T.neutralPointChord * (ys[0] - ys.at(-1) + 1) * res);
    const a = chord * res;
    if (x < 0) { areaL += a; armL += a * -x; reachL = Math.max(reachL, -x + res / 2); }
    else { areaR += a; armR += a * x; reachR = Math.max(reachR, x + res / 2); }
    const front = ys.slice(0, 3);
    leadSum += front.reduce((s, j) => s + col.get(j), 0) / front.length;
    for (let k = 1; k < ys.length; k++) stepSum += Math.abs(col.get(ys[k]) - col.get(ys[k - 1]));
    for (const j of ys) { layerSum += col.get(j); count++; }
  }
  const S = areaL + areaR || 1, columns = cells.size || 1;
  const span = reachL + reachR || 1;
  const mac = sumC2 / (sumC || 1);
  const np = sumNp / (sumC || 1);
  const aspect = (span * span) / S;

  const wingPieces = plane.pieces.filter((p) => p.part !== 'body');
  const layArea = (lay) => wingPieces.filter((p) => p.lay === lay).reduce((s, p) => s + polyArea(p.flat), 0);
  const top = layArea('v'), under = layArea('m');
  const underShare = top + under ? under / (top + under) : 0;

  let sharp = 0, length = 0;
  for (const c of sheet.creases) { const l = creaseLength(c); sharp += l * c.sharp; length += l; }
  sharp += plane.box.h * 3 * wingSharp;
  length += plane.box.h * 3;
  sharp /= length;

  const frame = (side) => wingPieces.find((p) => p.side === side && p.part === 'wing')?.frame;
  const twist = (side) => Math.asin(clamp(frame(side)?.ey[2] ?? 0, -1, 1));
  const angle = (plane.wings.left.angle + plane.wings.right.angle) / 2;
  const bodyDepth = (plane.folds[0].depth + plane.folds[1].depth) / 2;
  const tip = plane.wings.tip?.size ? Math.sin((plane.wings.tip.angle * Math.PI) / 180) * Math.min(1, plane.wings.tip.size / T.tipFullCm) : 0;

  const areaSkew = (armR - armL) / (armR + armL || 1);
  const massSkew = (perSide[1] - perSide[-1]) / (perSide[1] + perSide[-1] || 1);
  const twistSkew = twist(1) - twist(-1);
  // Positive rolls right. A bigger right wing lifts that side, so the plane rolls and drifts left.
  const rollBias = -areaSkew * T.roll.area + massSkew * T.roll.mass - twistSkew * T.roll.twist;
  const rollStiff = T.roll.stiffBase + Math.sin((angle * Math.PI) / 180) * T.roll.stiffDihedral + bodyDepth * T.roll.stiffBody + tip * T.roll.stiffTip;

  const D = T.drag, avgLayers = count ? layerSum / count : 1;
  const leadLayers = leadSum / columns, steps = stepSum / columns;
  const stepDrag = D.perStep * steps * (1 - underShare * (1 - D.undersideStepShare));
  const dragParts = {
    skin: D.base * paper.smooth,
    nose: D.perLeadingLayer * Math.max(0, leadLayers - 1),
    edges: stepDrag,
    loose: D.looseCrease * (1 - sharp),
    body: D.bodyPerCm * bodyDepth + (clip ? D.clip : 0),
  };
  const cd0 = Object.values(dragParts).reduce((a, b) => a + b, 0);
  const k = (1 / (Math.PI * T.oswald * aspect)) * (1 - T.tipDragSaving * tip);
  const cla = (2 * Math.PI * aspect) / (2 + Math.sqrt(aspect * aspect + 4)) * Math.cos((angle * Math.PI) / 180) ** 2;

  const H = T.hold;
  const hold = H.base * Math.sqrt(paper.stiff) * (H.softCrease + (1 - H.softCrease) * sharp)
    * (1 + H.perLayer * (avgLayers - 1)) * (1 - H.underside * underShare)
    * (H.wornFloor + (1 - H.wornFloor) * condition) * Math.sqrt(H.spanCm / Math.max(4, span / 2));

  return {
    mass, area: S, span, mac, aspect, com: com[1], np, angle, sharp, avgLayers, leadLayers, steps, underShare, condition,
    margin: (com[1] - np) / mac,
    bodyDepth, length: plane.box.h, tip, tail: plane.wings.tail ?? 0,
    areaSkew, massSkew, twistSkew, rollBias, rollStiff,
    cla, cd0, k, dragParts, hold,
    glide: 1 / (2 * Math.sqrt(cd0 * k)),
  };
}

const polyArea = (p) => {
  let s = 0;
  for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; }
  return Math.abs(s) / 2;
};

const scaleTo = (v, lo, hi) => Math.round(clamp((v - lo) / (hi - lo), 0, 1) * 100);

/** Turn the measurements into the five bars on the plane card. Higher is always better. */
export function rate(m, tune) {
  const F = tune.flight;
  const slow = Math.sqrt((2 * (m.mass / 1000) * F.gravity) / (F.airDensity * (m.area / 10000) * m.cla * 0.24));
  const offBalance = m.margin < 0.1 ? (0.1 - m.margin) / 0.16 : (m.margin - 0.1) / 0.34;
  const roll = Math.abs(m.rollBias / m.rollStiff);
  return {
    lift: scaleTo(-slow, -17, -6.5),
    sleek: scaleTo(-(m.cd0 + m.k * 0.16), -0.14, -0.045),
    stability: Math.round(clamp(1 - offBalance, 0, 1) * 70 + clamp(m.rollStiff / 0.7, 0, 1) * 30),
    straight: scaleTo(-roll, -0.9, 0),
    strength: scaleTo(m.hold, 10, 36),
    cruise: slow,
  };
}

const pct = (v) => `${Math.round(Math.abs(v) * 100)}%`;
const side = (v) => (v > 0 ? 'right' : 'left');

/**
 * The notes on the plane card. Each one names the cause in the paper and what it does in the air.
 * tone: 'good' | 'bad' | 'note'. weight orders them.
 */
export function explain(m) {
  const out = [];
  const say = (stat, tone, weight, text, fix) => out.push({ stat, tone, weight, text, fix });
  const drift = m.rollBias / m.rollStiff;

  if (Math.abs(m.areaSkew) > 0.03) {
    say('straight', 'bad', 3 + Math.abs(m.areaSkew) * 8, `The ${side(m.areaSkew)} wing catches ${pct(m.areaSkew * 2)} more air, causing drift ${side(-m.areaSkew)}.`, 'Mirror your folds.');
  }
  if (Math.abs(m.massSkew) > 0.03) {
    say('straight', 'bad', 2 + Math.abs(m.massSkew) * 6, `More paper is folded into the ${side(m.massSkew)} side, so it hangs low on that side.`, 'Mirror your folds.');
  }
  if (Math.abs(m.twistSkew) > 0.02) {
    say('straight', 'bad', 3 + Math.abs(m.twistSkew) * 20, `The wing creases run at different angles, so the plane twists ${side(-m.twistSkew)}.`, 'Match the two wing creases.');
  }
  if (Math.abs(drift) < 0.04) say('straight', 'good', 1, 'Both halves match, so it flies straight.');

  if (m.margin < 0) say('stability', 'bad', 5, 'The weight sits behind the wings. The nose will rear up and stall.', 'Fold more layers into the nose.');
  else if (m.margin < 0.05) say('stability', 'bad', 3, 'Only just balanced. It will feel twitchy and may stall.', 'Move a little weight forward.');
  else if (m.margin > 0.3) say('stability', 'bad', 3.5, `Very nose-heavy, with layers packed at the front. It will dive.`, 'Use fewer nose folds, or bend the tail up.');
  else if (m.margin > 0.2) say('stability', 'note', 2, 'Nose-heavy. Fast and steady, but it gives up height.', 'Bend the tail up a touch.');
  else say('stability', 'good', 2.5, 'The weight sits just ahead of the wings, so it finds its own glide.');

  if (m.angle < 1) say('stability', 'bad', 2.6, 'Flat or drooping wings cannot level themselves.', 'Angle both wings up a little.');
  else if (m.angle > 24) say('lift', 'note', 1.8, `Wings angled up ${Math.round(m.angle)}° are very steady but waste lift.`, 'Flatten the wings a little.');
  else if (m.angle >= 5) say('stability', 'good', 1, `Wings angled up ${Math.round(m.angle)}° help it roll back level.`);

  if (m.aspect > 2.1) say('lift', 'good', 2, `A wide ${Math.round(m.span)} cm span glides efficiently.`);
  else if (m.aspect < 1.1) say('lift', 'note', 1.9, `Short ${Math.round(m.span)} cm wings. Quick, but it sinks fast when slow.`, 'Make the body shallower for more wing.');

  const parts = Object.entries(m.dragParts).filter(([k]) => k !== 'skin').sort((a, b) => b[1] - a[1]);
  const [worst, size] = parts[0];
  if (size > 0.0045) {
    const why = {
      nose: [`The front edge is ${m.leadLayers.toFixed(1)} layers thick, which pushes more air.`, 'Spread the folds out.'],
      edges: ['Loose paper edges on the wings trip the air and add drag.', 'Try mountain folds, which tuck edges underneath.'],
      loose: ['Soft creases let the folds gape open and drag.', 'Rub along each crease after folding.'],
      body: [`A ${m.bodyDepth.toFixed(1)} cm deep body adds drag.`, 'Fold the wings closer to the spine.'],
    }[worst];
    say('sleek', 'bad', 1.5 + size * 120, ...why);
  } else say('sleek', 'good', 1.2, 'Crisp, flat folds keep the drag low.');

  if (m.hold < 17) say('strength', 'bad', 2.4, `The wings start to flutter above ${Math.round(m.hold)} m/s.`, 'Throw softer, sharpen creases, or use stiffer paper.');
  else if (m.hold > 26) say('strength', 'good', 1.4, `Stiff enough to throw hard, up to ${Math.round(m.hold)} m/s.`);
  if (m.underShare > 0.5) say('strength', 'note', 1.1, 'Folds tucked underneath are smoother, but hold their shape less well.');
  if (m.condition < 0.75) say('strength', 'bad', 2 + (1 - m.condition) * 2, `The paper is worn to ${pct(m.condition)}. It drags more and bends sooner.`, 'Fold a fresh copy.');
  return out.sort((a, b) => b.weight - a.weight);
}
