import { Game } from './game.js';
import { fibreForCss } from './ui/paper.js';
import { bench } from './ui/screens/bench.js';
import { fly } from './ui/screens/fly.js';
import { hangar, replay } from './ui/screens/hangar.js';
import { menu } from './ui/screens/menu.js';
import { card } from './ui/screens/card.js';
import { shop } from './ui/screens/shop.js';
import { settings } from './ui/screens/settings.js';
import { map } from './ui/screens/map.js';

const load = async (name) => {
  const r = await fetch(new URL(`../data/${name}.json`, import.meta.url));
  if (!r.ok) throw new Error(`data/${name}.json did not load (${r.status})`);
  return r.json();
};

async function start() {
  const names = ['tuning', 'papers', 'shop', 'zones', 'recipes'];
  const files = await Promise.all(names.map(load));
  await Promise.all(['900 40px "Londrina Solid"', '400 20px "Londrina Solid"', '400 16px "Andika"', '700 16px "Andika"'].map((f) => document.fonts.load(f))).catch(() => {});
  await fibreForCss();
  const game = new Game(Object.fromEntries(names.map((n, i) => [n, files[i]])));
  for (const [name, make] of Object.entries({ menu, bench, card, hangar, replay, shop, settings, map, fly })) game.add(name, make);
  await game.go('menu', {}, { wipe: false });
  document.getElementById('loading').remove();
  window.learnToFold = game; // handy in the console
}

start().catch((e) => {
  console.error(e);
  const p = document.querySelector('#loading p');
  const gl = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
  if (p) p.textContent = gl ? `Something tore while unpacking the game. Reload to try again. (${e.message})` : 'This game needs WebGL 2, and this browser has it turned off.';
});
