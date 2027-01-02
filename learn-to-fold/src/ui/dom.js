// A little help for building HTML without a framework.

export function h(tag, props = {}, ...kids) {
  const [name, ...cls] = tag.split('.');
  const el = document.createElement(name || 'div');
  if (cls.length) el.className = cls.join(' ');
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') { if (v) el.className = `${el.className} ${v}`.trim(); } else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style') el.style.cssText = v;
    else if (k === 'html') el.innerHTML = v; // only ever used with this game's own icons
    else if (k in el && k !== 'list' && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(3)) if (c !== null && c !== undefined && c !== false) el.append(c);
  return el;
}

/** A panel whose paper stays put while what is written on it scrolls. Put content in `.inner`. */
export function sheet(sel, ...kids) {
  const inner = h('div.inner.stack.scroll', {}, kids), el = h(sel, {}, inner);
  el.inner = inner;
  return el;
}

const P = {
  stamp: '<path d="M3 3h18v18H3z" fill="#e5484d" stroke="#fff" stroke-width="2.4" stroke-dasharray="2.2 1.7"/><path d="M6 15l12-7-5 9-2-3z" fill="#fff"/>',
  star: '<path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" fill="#ffd23f" stroke="#d88a06" stroke-width="1.3"/>',
  back: '<path d="M14 4L6 12l8 8M6 12h14" />',
  gear: '<path d="M12 8.2a3.8 3.8 0 100 7.6 3.8 3.8 0 000-7.6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  undo: '<path d="M8 5L3 10l5 5M3 10h11a6 6 0 010 12h-3"/>',
  flip: '<path d="M12 3v18M9 6L3 18h6zM15 6l6 12h-6z"/>',
  turn: '<path d="M20 11a8 8 0 10-2.3 6M20 4v7h-7"/>',
  sheet: '<path d="M6 3h9l4 4v14H6zM15 3v4h4"/>',
  lock: '<path d="M6 11h12v10H6zM8.5 11V8a3.5 3.5 0 017 0v3"/>',
  tick: '<path d="M4 13l5 5L20 6"/>',
  cross: '<path d="M6 6l12 12M18 6L6 18"/>',
  plane: '<path d="M2 12L22 3l-7 18-4-7z M11 14L22 3"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  help: '<path d="M8.5 9a3.5 3.5 0 117 0c0 2.5-3.5 2.7-3.5 5M12 18.5v.5"/>',
  valley: '<path d="M3 7l9 10 9-10"/>',
  mountain: '<path d="M3 17l9-10 9 10"/>',
  up: '<path d="M12 20V5M5 12l7-7 7 7"/>',
  down: '<path d="M12 4v15M5 12l7 7 7-7"/>',
  bin: '<path d="M5 7h14M9 7V4h6v3M7 7l1 14h8l1-14"/>',
  copy: '<path d="M8 8h12v13H8zM4 16V3h12"/>',
  next: '<path d="M10 4l8 8-8 8M18 12H4"/>',
};
export const icon = (name, size = 22) => h('span.icon', { html: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name]}</svg>` });

/** A card-stock button. tone picks the paper; the corner folds up when you point at it. */
export function button(label, onclick, { tone = 'white', ic, big, small, title, disabled, pressed, id, side } = {}) {
  const b = h(`button.btn.${tone}`, { type: 'button', onclick, title, disabled, id, 'aria-label': label ? null : title, 'aria-pressed': pressed === undefined ? null : String(pressed) },
    h('span.face', {}, ic && icon(ic, big ? 28 : 21), label && h('span', {}, label), side && h('small', {}, side)));
  if (big) b.classList.add('big');
  if (small) b.classList.add('small');
  return b;
}

export const money = (n) => h('span.money', {}, icon('stamp', 20), h('b', {}, String(n)));

/** A paper slider: a strip with a printed scale and a card tab to pull. */
export function slider(label, { min, max, step = 1, value, unit = '', oninput, hint, id, format }) {
  const out = h('output', {}, '');
  const show = (v) => { out.textContent = format ? format(v) : `${Number(v).toFixed(step < 1 ? 1 : 0)}${unit}`; };
  const input = h('input', { type: 'range', min: String(min), max: String(max), step: String(step), id, 'aria-label': label });
  input.value = String(value);
  input.addEventListener('input', () => { show(+input.value); oninput(+input.value); });
  show(value);
  const row = h('label.slide', {}, h('span.slide-top', {}, h('span', {}, label), out), input, hint && h('small', {}, hint));
  row.set = (v) => { input.value = String(v); show(v); };
  return row;
}

export function toggle(label, value, onchange, hint, id) {
  const i = h('input', { type: 'checkbox', id, onchange: () => onchange(i.checked) });
  i.checked = value;
  return h('label.check', {}, i, h('span.tick', {}, icon('tick', 18)), h('span.check-text', {}, label, hint && h('small', {}, hint)));
}

/** A stat drawn as a strip of coloured paper laid along a printed scale. */
export function bar(label, value, tone = '') {
  const fill = h('i', { class: tone });
  const num = h('b', {}, '');
  const el = h('div.bar', {}, h('span', {}, label), h('div.track', {}, fill), num);
  el.set = (v) => { fill.style.transform = `translateX(${Math.max(3, v) - 100}%)`; num.textContent = String(v); };
  el.set(value);
  return el;
}

export const metres = (m, units = 'm') => (units === 'ft' ? `${Math.round(m * 3.281)} ft` : `${Math.round(m)} m`);
