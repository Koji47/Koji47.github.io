// A recipe is a list of steps. This turns steps into the same fold operations a player makes by hand.
// A step is a fold { from, to, dir, pick? }, which may be opened again (undo), or an act { do: 'flip' | 'turn' | 'collapse' }.

import { bisector, dist, reflectPoint, signedDist } from './geom.js';

export const stepOp = (s, sharp = 0.8) => {
  if (s.do === 'collapse') return { t: 'collapse', p: s.p, sharp };
  if (s.do) return { t: s.do };
  return { t: 'fold', ...bisector(s.from, s.to), dir: s.dir, pick: s.pick ?? 'all', sharp };
};

/** The folds left in the finished plane. Steps that are opened again only leave a crease. */
export const recipeOps = (r, sharp) => r.steps.filter((s) => !s.undo).map((s) => stepOp(s, sharp));

/** How far a fold lands from where a step wants it, in cm. */
export const missBy = (s, op) => {
  if (s.do || op.t !== 'fold') return Infinity;
  if (!s.undo && signedDist(op, s.from) < 0) return Infinity; // right line, but the wrong side of the sheet moved
  return dist(reflectPoint(op, s.from), s.to);
};

/** Two steps that are the same fold on opposite sides can be made in either order. */
export const mirrored = (a, b) => !!a && !!b && !a.do && !b.do && !a.undo === !b.undo && a.dir === b.dir
  && dist([-a.from[0], a.from[1]], b.from) < 0.01 && dist([-a.to[0], a.to[1]], b.to) < 0.01;
