// Run flow, screens and input. The run is plain JSON, saved at every stop on the route.
const $ = id => document.getElementById(id), rand = n => Math.floor(Math.random()*n);
const pickN = (a,n) => a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).slice(0,n).map(x=>x[1]);
const KEY = 'out-at-five-run', SIDE = (i, k=run.hands.length) => (k===3 ? ['Left','Middle','Right'] : ['Left','Right'])[i];
const ROUTE = ['duel','stop','duel','stop','duel','stop','boss','boss'];
const ROUTE_NAME = ['Duel','Stop','Duel','Stop','Duel','Stop','The Heron'];
const STOPS = {
  smith:  {name:'Ringsmith', text:'Choose one ring of three.'},
  pedlar: {name:'Peddler', text:'Take two odds and ends to use in duels.'},
  bone:   {name:'Bonesetter', text:'Add a finger to one hand, so it closes later.'},
  mirror: {name:'Mirror room', text:'Copy a ring to the same finger of another hand.'},
};
const TALK = {
  house:['Sit. Everyone who comes down here sits.','Count aloud if it steadies you.','The candle is not on your side. It is not on mine either.'],
  moth:['I keep the lights. I am not very good at this.','Is that five? I lose track.'],
  mason:['Six. I checked them this morning.','Take your time. Stone does.'],
  hare:['Quick, quick, your go, my go, my go.','You blinked.'],
  nun:['Touch me gently, or do not.','It only stings because you are warm.'],
  eel:['I have a hand for you, and a hand for you, and a hand.','The water was lower last year.'],
  magpie:['Lovely rings. Were they expensive?','I found these. Finding is allowed.'],
  heron:['You have come a long way down with so many fingers.','Patience is only hunger standing still.'],
  heron2:['Now I will stand up.','Three hands, and the night is short.'],
};
let run = null, S = null, busy = false, sel = -1, mode = null, done = null, sound = true;

// ---- sound
let ac = null;
function tone(f, ms, type='sine', vol=.15, to=f) { if (!sound || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
  o.type = type; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(to, t+ms/1000); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.0008, t+ms/1000); o.connect(g).connect(ac.destination); o.start(); o.stop(t+ms/1000); }
const SFX = {knock(){tone(190,110,'triangle',.4,70); tone(900,30,'square',.04,300);}, close(){tone(120,520,'sawtooth',.16,38); tone(70,600,'sine',.35,30);}, click(){tone(520,40,'triangle',.07,400);},
  ring(){tone(880,500,'sine',.1); tone(1320,700,'sine',.06);}, candle(){tone(300,900,'sine',.12,90);}, win(){[262,311,392].forEach((f,i)=>setTimeout(()=>tone(f,900,'triangle',.12),i*140));}, lose(){[196,185,147].forEach((f,i)=>setTimeout(()=>tone(f,1000,'triangle',.15),i*220));}};
let hum = null;
function wake() { if (ac) return; try { ac = new (window.AudioContext||window.webkitAudioContext)(); hum = ac.createGain(); hum.gain.value = sound ? .035 : 0; hum.connect(ac.destination);
  [55,55.7,82.4].forEach(f=>{const o=ac.createOscillator(); o.type='triangle'; o.frequency.value=f; o.connect(hum); o.start();}); } catch(e) {} }
addEventListener('pointerdown', wake); addEventListener('keydown', wake);
$('bSound').onclick = () => { sound = !sound; if (hum) hum.gain.value = sound ? .035 : 0; $('bSound').textContent = sound ? 'Sound on' : 'Sound off'; $('bSound').setAttribute('aria-pressed', sound); };

// ---- helpers
const save = () => { try { run ? localStorage.setItem(KEY, JSON.stringify(run)) : localStorage.removeItem(KEY); } catch(e) {} };
const load = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && ROUTE[r.step] && r.hands ? r : null; } catch(e) { return null; } };
const say = t => { $('say').textContent = t || ''; };
const dot = r => `<i class="dot" style="--c:${r ? RINGS[r].color : '#6b3a3e'}"></i>`;
const pause = ms => Scene.wait(ms);
function panel(html) { const p = $('panel'); p.hidden = !html; p.innerHTML = html || ''; p.scrollTop = 0; $('dock').hidden = !!html || !S; hideTip(); drawHits(); if (html && keyed) setTimeout(() => { const b = !p.hidden && !p.contains(document.activeElement) && p.querySelector('button:not(:disabled)'); if (b) b.focus(); }); }
// Shows a card with options; resolves to the chosen index.
function ask(title, text, opts, {path=false, extra=''}={}) {
  const route = path ? `<div class="path">${ROUTE_NAME.map((n,i)=>`<span class="${i===Math.min(run.step,6)?'now':i<run.step?'done':''}">${n}</span>`).join('')}</div>` : '';
  panel(`<div class="card">${route}<h2>${title}</h2>${text?`<p>${text}</p>`:''}${extra}<div class="opts">${opts.map((o,i)=>`<button data-i="${i}" ${o.off?'disabled':''}><b>${o.ring?dot(o.ring):''}${o.name}</b>${o.text?`<span>${o.text}</span>`:''}</button>`).join('')}</div></div>`);
  return new Promise(r => $('panel').querySelectorAll('[data-i]').forEach(b => { const o = opts[b.dataset.i];
    if (o.foe) b.onpointerenter = b.onfocus = () => Scene.setFoe(o.foe);
    b.onclick = () => { SFX.click(); panel(''); r(+b.dataset.i); }; }));
}
const tableHands = () => Scene.setHands('p', run.hands.map(h=>({...h, n:1})));

// ---- rings and hands
async function placeRing(id) {
  const R = RINGS[id];
  panel(`<div class="card"><h2>${R.name}</h2><p>${R.text} It only works while your count is the number you place it on.</p><div class="two">${run.hands.map((h,a)=>
    `<div><b>${SIDE(a)}${run.hands.length<3?' hand':''}</b>${Array.from({length:h.lim-1},(_,k)=>`<button data-a="${a}" data-k="${k}">${k+1} ${dot(h.rings[k])} ${h.rings[k]?(run.hands.length<3?'Replace ':'')+RINGS[h.rings[k]].name:'Empty'}</button>`).join('')}</div>`).join('')}</div></div>`);
  await new Promise(r => $('panel').querySelectorAll('button').forEach(b => b.onclick = () => { run.hands[b.dataset.a].rings[+b.dataset.k] = id; r(); }));
  SFX.ring(); panel(''); tableHands(); await pause(500);
}
async function offerRings(title, text) {
  const ids = pickN(Object.keys(RINGS), 3);
  const i = await ask(title, text, [...ids.map(r=>({name:RINGS[r].name, text:RINGS[r].text, ring:r})), {name:'Leave them', text:'Take nothing.'}]);
  if (ids[i]) await placeRing(ids[i]);
}
function giveItem(id) { if (run.items.length >= 4) return false; run.items.push(id); return true; }

const STOP_DO = {
  smith: () => offerRings('The Ringsmith', '“Each one wakes at a single count. Mind where you wear it.”'),
  async pedlar() { const ids = pickN(Object.keys(ITEMS), 4);
    for (let n=2; n>0; n--) { if (run.items.length>=4) { await ask('The Peddler','Your pockets are full at four.',[{name:'Move on'}]); return; }
      const i = await ask('The Peddler', `“${n===2?'Two':'One more'}, then off with you.”`, [...ids.map(x=>({name:ITEMS[x].name, text:ITEMS[x].text})), {name:'Move on'}]);
      if (!ids[i]) return; giveItem(ids.splice(i,1)[0]); } },
  async bone() { const i = await ask('The Bonesetter', '“It was somebody’s. It will be yours by morning.”', [...run.hands.map((h,a)=>({name:SIDE(a)+' hand', text:h.lim>=6 ? 'No room for another.' : `Closes at ${h.lim+1} instead of ${h.lim}.`, off:h.lim>=6})), {name:'Keep them as they are'}]);
    if (run.hands[i]) { run.hands[i].lim++; tableHands(); SFX.ring(); await pause(700); } },
  async mirror() { const list = []; run.hands.forEach((h,a)=>h.rings.forEach((r,k)=>run.hands.forEach((g,b)=>{ if (r && a!==b && k<g.lim-1 && g.rings[k]!==r && !list.some(x=>x.b===b&&x.k===k&&x.r===r)) list.push({b,k,r}); })));
    const i = await ask('The Mirror Room', list.length ? 'Your reflection wears its rings on the other hand.' : 'The glass is dark. You have no ring it can copy.', [...list.map(x=>({name:RINGS[x.r].name, ring:x.r, text:`Copy to ${x.k+1} on your ${SIDE(x.b).toLowerCase()} hand${run.hands[x.b].rings[x.k]?', replacing '+RINGS[run.hands[x.b].rings[x.k]].name:''}.`})), {name:'Turn away'}]);
    const x = list[i]; if (x) { run.hands[x.b].rings[x.k] = x.r; tableHands(); SFX.ring(); await pause(700); } },
};

// ---- trading hands with a beaten guest
const handNotes = h => [`Closes at ${h.lim}.`, h.trait ? `${TRAITS[h.trait].name}: ${TRAITS[h.trait].text}` : '', h.rings.map((r,k)=>r && k<h.lim-1 ? `${RINGS[r].name} at ${k+1}` : '').filter(Boolean).join(', ')].filter(Boolean).join(' ');
async function trade(foe) {
  const theirs = foeHands(foe), take = theirs.length===3, who = FOES[foe].name;
  const same = theirs.every(h => JSON.stringify(h)===JSON.stringify(theirs[0])), show = same ? [theirs[0]] : theirs;
  if (take && run.hands.length>=3) return;
  const i = await ask(take ? 'Take a hand?' : 'Trade hands?', take ? `${who} has one more than anyone needs. Take it and you play with three. It strikes and can be struck, but you can’t split with it, and homecoming ignores it.` : `${who} holds out a hand and looks at yours. A trade lasts for the rest of the run.`,
    [...show.map((h,k)=>({name:take ? 'Take a third hand' : same ? 'Trade for their hand' : `Trade for their ${SIDE(k,2).toLowerCase()} hand`, text:handNotes(h)})), {name:'Keep your own', text:take ? 'Stay with two.' : 'Change nothing.'}]);
  const got = show[i]; if (!got) return;
  const left = theirs.map(h=>({...h, n:1}));
  if (take) { run.hands.splice(1, 0, got); left.splice(1, 1); }
  else { const j = await ask('Which hand do you give?', 'Its rings go with it.', [...run.hands.map((h,a)=>({name:SIDE(a)+' hand', text:handNotes(h)})), {name:'Keep your own', text:'Call off the trade.'}]);
    const old = run.hands[j]; if (!old) return; run.hands[j] = got; left[i] = {...old, n:1, from:old.from||'you'}; }
  Scene.setHands('e', left); tableHands(); SFX.close(); SFX.ring(); say(take ? 'It settles between your own two, as if it had always been there.' : 'It is still warm.'); await pause(1500); say('');
}

// ---- duel
const moves = () => S && S.turn==='p' && !S.over && !busy ? actions(S) : [];
function preview(i, j) { const T = clone(S), ev = []; strike(T, 'p', i, j, ev); const g = T.e[j], a = T.p[i], w = []; w.push(!g.n ? 'Closes' : 'Becomes '+g.n);
  if (!a.n) w.push('closes yours'); else if (a.n>S.p[i].n) w.push(`yours to ${a.n}`); return {text:w.join(', '), kill:!g.n && !!a.n}; }
function drawHits() {
  const box = $('hits'); if (!S || !$('panel').hidden) { box.innerHTML = ''; $('wick').textContent = ''; $('foe').hidden = true; return; }
  $('foe').hidden = false; $('foe').innerHTML = `<h2>${FOES[S.foe].name}</h2><p>${FOES[S.foe].rule}</p>${S.e.map((h,i)=>h.rings.map((r,k)=>r?`<p data-tip="e,${i},${k}" tabindex="0">${dot(r)} ${RINGS[r].name} at ${k+1}${S.e.length>1?', '+(S.e.length===3?['left','middle','right']:['left','right'])[i]:''}</p>`:'').join('')).join('')}`;
  const keyOn = keySide(), can = moves(), tgt = mode==='split' ? [] : mode ? itemTargets(S, mode).map(x=>x.join()) : null, out = [];
  for (const side of ['e','p']) S[side].forEach((h,i) => { let on, tag = '';
    if (tgt) on = tgt.includes([side,i].join());
    else if (side==='p') on = can.some(a=>a.t==='tap'&&a.from===i);
    else { on = sel>=0 && can.some(a=>a.t==='tap'&&a.from===sel&&a.to===i); if (on) { const p = preview(sel,i); tag = `<em class="${p.kill?'kill':''}">${p.text}</em>`; } }
    if (side==='e' && S.bound===i) tag = '<em>Tied</em>' ;
    out.push(`<button class="hit ${side==='p'&&i===sel||tgt&&on?'sel':''} ${h.n?'':'shut'}" data-s="${side}" data-i="${i}" ${on?'':'disabled'} aria-label="${side==='p'?'Your '+SIDE(i,S.p.length).toLowerCase():'Their'} hand, ${h.n?h.n+' up':'closed'}"><i>${h.n||'out'}</i>${on&&side===keyOn?`<kbd>${KEYCAP[slotOf(i,S[side].length)]}</kbd>`:''}${tag}</button>`);
    const m = Scene.hands[side][i]; if (m) { m.sel = side==='p' && i===sel; m.hot = !!(tgt ? on : side==='e' && on); } });
  box.innerHTML = out.join(''); box.querySelectorAll('button').forEach(b => b.onclick = () => clickHand(b.dataset.s, +b.dataset.i));
  $('wick').className = S.clock<=1 ? 'soon' : ''; $('wick').innerHTML = `<b>${S.clock}</b>${S.clock<=1 ? 'then hands gain 1' : 'rounds of candle'}`;
  Scene.wick((S.clock-1)/(S.clockMax-1)); place();
}
function place() {
  if (!S || !$('panel').hidden) return;
  $('hits').querySelectorAll('button').forEach(b => { const h = Scene.hands[b.dataset.s][b.dataset.i]; if (!h) return; const w = Scene.where(b.dataset.s, +b.dataset.i);
    const x0 = Math.min(w.a[0],w.b[0]), x1 = Math.max(w.a[0],w.b[0]), y0 = Math.min(w.a[1],w.b[1]), y1 = Math.max(w.a[1],w.b[1]);
    Object.assign(b.style, {left:x0+'px', top:y0+'px', width:x1-x0+'px', height:Math.max(44,y1-y0)+'px'}); const t = [w.at[0]-x0, (b.dataset.s==='p' ? y1-y0-14 : w.at[1]-y0)];
    b.querySelectorAll('i,em,kbd').forEach(e => { e.style.left = t[0]+'px'; e.style.top = t[1]+'px'; }); });
  const c = Scene.project(-3.25,0,.35); $('wick').style.left = Math.max(54,c[0])+'px'; $('wick').style.top = c[1]+'px';
}
Scene.frame(place);
const homeSplit = () => S.home && S.moved && moves().some(a => a.t==='split' && S.p.every((h,i) => isThird(S.p,i) || h.n + (i===a.b?a.k:0) - (i===a.a?a.k:0) === 1));
function drawDock() {
  if (!S) return;
  const out = []; S.p.forEach((h,i) => { out.push(`<div class="slots"><b>${SIDE(i,S.p.length)}${S.p.length<3?' hand':''}, closes at ${h.lim}</b>${h.trait?`<small data-tip="trait,${h.trait}" tabindex="0">${TRAITS[h.trait].name}${h.trait==='hasty'?`, strike ${(h.used.strikes||0)+1} of 3`:''}</small>`:''}${isThird(S.p,i)?'<small>Can’t split</small>':''}` + Array.from({length:h.lim-1},(_,k)=>{ const r = h.rings[k], u = r && RINGS[r].once && h.used[k];
    return `<div class="${h.n===k+1?'on':''} ${u?'used':''}" ${r?`data-tip="p,${i},${k}" tabindex="0"`:''}>${k+1} ${dot(r)} ${r?RINGS[r].name:'no ring'}</div>`; }).join('')+'</div>'); }); $('hands').innerHTML = out.join('');
  $('charm').textContent = S.home ? homeSplit() ? 'You can split back to 1 and 1 and win now.' : `Homecoming: bring your left and right hands back to 1 to win.` : '';
  const can = moves(), splits = can.filter(a=>a.t==='split'), mine = S.turn==='p' && !busy;
  const r = sel>=0 && live(S.p[sel]), tr = sel>=0 && TRAITS[S.p[sel].trait];
  if (mode==='split') {
    $('tip').textContent = S.p.length===3 ? 'Move fingers between your left and right hands. This uses your turn.' : 'Move fingers between your hands. This uses your turn.';
    const seen = splits.map(a => { const n = S.p.map(h=>h.n); n[a.a]-=a.k; n[a.b]+=a.k; return {a, n:own(n)}; }).sort((x,y)=>x.n[0]-y.n[0]||x.n[1]-y.n[1]);
    $('acts').innerHTML = seen.map((x,i)=>`<button data-k="${i}" class="${S.home&&x.n.every(v=>v===1)?'win':''}">${x.n.join(' and ')}${S.home&&x.n.every(v=>v===1)?', wins':''}</button>`).join('')+'<button data-k="x">Cancel</button>';
    $('acts').querySelectorAll('button').forEach(b => b.onclick = () => { mode = null; b.dataset.k==='x' ? draw() : commit(seen[b.dataset.k].a); }); return;
  }
  $('tip').textContent = !mine ? (S.over ? '' : 'Their move.') : mode ? ITEMS[mode].text+(ITEMS[mode].target==='none' ? '' : ' Choose a hand.'+(keyed && ITEMS[mode].target==='any' ? ' S switches sides.' : '')) : sel<0 ? 'Choose a hand to strike with, or split your fingers.' : r ? `${RINGS[r].name} is awake: ${RINGS[r].text.toLowerCase()}` : (tr ? `${tr.name}: ${tr.text} ` : '')+'Choose one of their hands to strike.';
  $('acts').innerHTML = `<button id="bSplit" ${splits.length&&!mode?'':'disabled'} class="${homeSplit()?'win':''}"><kbd>${KEYCAP.down}</kbd>${homeSplit()?'Split to win':'Split'}</button>` + run.items.map((x,i)=>`<button data-it="${i}" data-tip="item,${x}" ${mine&&(!mode)&&itemTargets(S,x).length?'':'disabled'}><kbd>${i+1}</kbd>${ITEMS[x].name}</button>`).join('') + (mode&&ITEMS[mode].target==='none'?'<button id="bUse">Use it</button>':'')+(mode?'<button id="bNo">Cancel</button>':'');
  $('bSplit').onclick = () => { mode = 'split'; sel = -1; draw(); };
  if ($('bUse')) $('bUse').onclick = () => { const id = mode; mode = null; spend(id,'n',0); };
  if ($('bNo')) $('bNo').onclick = () => { mode = null; draw(); };
  $('acts').querySelectorAll('[data-it]').forEach(b => b.onclick = () => { const id = run.items[b.dataset.it]; SFX.click(); sel = -1; mode = id; aim = 'e'; draw(); });
}
const draw = () => { drawHits(); drawDock(); if (tipEl && !tipEl.isConnected) hideTip(); };

// ---- descriptions on hover, keyboard focus or tap
let tipEl = null;
function tipHTML(key) {
  const [a,b,c] = key.split(','); if (a==='item') return `<b>${ITEMS[b].name}</b>${ITEMS[b].text}<small>Free to use. Works once.</small>`; if (a==='trait') return `<b>${TRAITS[b].name}</b>${TRAITS[b].text}<small>Always on for this hand.</small>`;
  const h = S ? S[a][b] : a==='p' && run && run.hands[b], r = h && h.rings[c]; if (!r) return ''; const k = +c+1;
  const state = !S ? `Works when this hand shows ${k}.` : RINGS[r].once && h.used[c] ? 'Used up for this duel.' : h.n===k ? 'Awake now.' : `Asleep. Wakes when this hand shows ${k}.`;
  return `<b>${dot(r)}${RINGS[r].name}</b>${RINGS[r].text}<small>${state}</small>`;
}
function showTip(key, x, top, bottom) { const d = $('info'), html = tipHTML(key); if (!html) return hideTip(); d.innerHTML = html; d.hidden = false; const w = d.offsetWidth, h = d.offsetHeight;
  d.style.left = Math.max(10, Math.min(innerWidth-w-10, x-w/2))+'px'; d.style.top = (top-h-8 > 6 ? top-h-8 : bottom+8)+'px'; }
function hideTip() { tipEl = null; $('info').hidden = true; }
function tipFor(el) { tipEl = el; const r = el.getBoundingClientRect(); showTip(el.dataset.tip, r.left+Math.min(r.width/2,90), r.top, r.bottom); }
function hoverTip(e) {
  const el = e.target.closest && e.target.closest('[data-tip]'); if (el) return tipFor(el);
  if (e.target.closest && e.target.closest('#stage') && $('panel').hidden && !$('rules')) { const s = $('stage').getBoundingClientRect(), q = Scene.ringAt(e.clientX-s.left, e.clientY-s.top); if (q) { tipEl = null; return showTip([q.side,q.i,q.k].join(), q.x+s.left, q.y+s.top-14, q.y+s.top+14); } }
  hideTip();
}
addEventListener('pointermove', hoverTip); addEventListener('pointerdown', hoverTip); document.addEventListener('pointerleave', hideTip);
addEventListener('focusin', e => { if (e.target.matches('[data-tip]:focus-visible')) tipFor(e.target); }); addEventListener('focusout', hideTip);
function clickHand(side, i) {
  if (busy) return; SFX.click();
  if (mode) { const id = mode; mode = null; return spend(id, side, i); }
  if (side==='p') { sel = sel===i ? -1 : i; return draw(); }
  commit({t:'tap', from:sel, to:i});
}
// ---- keyboard. Change KEYS to rebind; the letters shown on screen come from KEYCAP.
const KEYS = {left:['KeyA','ArrowLeft'], middle:['KeyW','ArrowUp'], right:['KeyD','ArrowRight'], down:['KeyS','ArrowDown'], back:['Escape']};
const KEYCAP = {left:'A', middle:'W', right:'D', down:'S'};
let keyed = false, aim = 'e'; // aim: which side the hand keys choose from while an item can go on either
addEventListener('pointerdown', () => { keyed = false; });
const slotOf = (i, k) => k===3 ? ['left','middle','right'][i] : ['left','right'][i];
function keySide() { // the side the hand keys act on right now
  if (!S || busy || S.turn!=='p' || mode==='split') return null;
  if (mode) return {own:'p', closed:'p', foe:'e', any:aim}[ITEMS[mode].target] || null;
  return sel>=0 ? 'e' : 'p';
}
function goBack() { mode = null; sel = -1; draw(); }
function nudge(root, dir) { // move focus to the nearest button that way
  const all = [...root.querySelectorAll('button:not(:disabled)')], now = document.activeElement; if (!all.length) return;
  if (!all.includes(now)) return all[0].focus();
  const c = b => { const r = b.getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; }, [x,y] = c(now), flat = dir==='left'||dir==='right', sign = dir==='left'||dir==='middle' ? -1 : 1;
  let best = null, bd = 1e9; for (const b of all) { const [u,v] = c(b), along = (flat ? u-x : v-y)*sign, off = Math.abs(flat ? v-y : u-x); if (along<4 || along+off*3>=bd) continue; bd = along+off*3; best = b; }
  if (!best && root.id==='panel') best = all[(all.indexOf(now)+sign+all.length)%all.length];
  if (best) best.focus();
}
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const dir = Object.keys(KEYS).find(k => KEYS[k].includes(e.code)), num = /^(Digit|Numpad)([1-4])$/.exec(e.code); if (!dir && !num) { if (e.key==='Enter'||e.key===' ') { keyed = true; if (e.repeat) e.preventDefault(); } return; }
  keyed = true; if (dir) e.preventDefault(); if (dir==='back') hideTip();
  const rules = $('rules'); if (rules) { if (dir==='back') rules.remove(); else if (dir==='down'||dir==='middle') rules.scrollBy(0, dir==='down' ? 90 : -90); return; }
  if (!$('panel').hidden) { if (dir && dir!=='back') nudge($('panel'), dir); return; }
  if (!S || busy || S.turn!=='p' || e.repeat) return;
  if (num) { const b = document.querySelector(`#acts [data-it="${num[2]-1}"]`); if (b && !b.disabled) { b.click(); if ($('bUse')) $('bUse').focus(); } return; }
  if (dir==='back') return goBack();
  if (mode==='split') { if (dir==='down') return goBack(); return nudge($('acts'), dir); }
  if (dir==='down') {
    if (mode && ITEMS[mode].target==='any') { aim = aim==='e' ? 'p' : 'e'; return draw(); }
    if (mode || sel>=0) return goBack();
    if (!$('bSplit').disabled) { $('bSplit').click(); ($('acts').querySelector('.win') || $('acts').querySelector('button')).focus(); } return;
  }
  const side = keySide(); if (!side) return; const i = S[side].findIndex((_,k) => slotOf(k, S[side].length)===dir);
  const b = i>=0 && $('hits').querySelector(`[data-s="${side}"][data-i="${i}"]`); if (b && !b.disabled) b.click();
});
function commit(A) { sel = -1; const d = done; done = null; d && d(A); }
async function spend(id, side, i) {
  run.items.splice(run.items.indexOf(id),1); busy = true; const ev = []; useItem(S, id, side, i, ev); SFX.ring(); await play(ev); busy = false;
  if (S.over) return commit(null); draw();
}
function pop(side, i, text) { const w = Scene.where(side,i), d = document.createElement('div'); d.className = 'pop'; d.textContent = text; d.style.left = w.at[0]+'px'; d.style.top = w.at[1]-34+'px'; $('stage').append(d); setTimeout(()=>d.remove(), 900); }
async function play(ev) {
  const bump = e => { Scene.show(e.side, e.i, e.n); pop(e.side, e.i, '+'+e.d); };
  for (let k=0; k<ev.length; k++) { const e = ev[k];
    if (e.t==='strike') { if (e.ring) pop(e.side, e.from, RINGS[e.ring].name);
      await Scene.reach(e.side, e.from, other(e.side), e.to, () => { SFX.knock(); ev.filter(x=>x.why==='strike'&&x.t==='raise').forEach(x=>{ bump(x); x.done = 1; }); }); }
    else if (e.t==='raise' && !e.done) { bump(e); SFX.knock(); await pause(320); }
    else if (e.t==='close') { await pause(220); Scene.show(e.side, e.i, 0); pop(e.side, e.i, e.why==='spite' ? 'Spite' : 'Out'); SFX.close(); if (e.side==='p') Scene.hurt(); await pause(420); }
    else if (e.t==='hollow') { await pause(260); Scene.show(e.side, e.i, 1); pop(e.side, e.i, 'Open'); SFX.ring(); await pause(350); }
    else if (e.t==='shed') { Scene.show(e.side, e.i, e.n); pop(e.side, e.i, 'Sheds'); await pause(320); }
    else if (e.t==='split') await Scene.clap(e.side, e.a, e.b, () => { SFX.knock(); Scene.show(e.side, e.a, e.na); Scene.show(e.side, e.b, e.nb); });
    else if (e.t==='candle') { Scene.wick(0); say('The candle burns out. Every open hand gains a finger.'); SFX.candle(); await pause(900); }
    else if (e.t==='again') { say(e.side==='p' ? 'Go again.' : `${FOES[S.foe].name} goes again.`); await pause(450); }
    else if (e.t==='skip') { say('The bell rings. They lose the turn.'); await pause(700); }
  }
}
async function duel(foe) {
  Scene.setFoe(foe); S = newDuel(run.hands, foe); busy = true; sel = -1; mode = null;
  const mine = S; Scene.setHands('p', S.p); Scene.setHands('e', S.e); panel(''); draw(); say(TALK[foe][0]); await pause(900);
  const first = run.step===0; let turns = 0;
  while (!S.over) {
    let A;
    if (S.turn==='p') { turns++; busy = false; draw();
      if (first && turns===1) say('Strike a hand to add your fingers to it. At five, it is out.'); else if (first && turns===2) say('If you lose a hand and the other shows two, split them. Back to one and one, you win.'); else if (first && turns===3) say('When the candle runs out, your open hands gain one.');
      A = await new Promise(r => done = r); if (S.over) break;
    } else { draw(); await pause(520); const f = FOES[S.foe]; A = think(S, f.depth, f.slip); if (turns===3 && !first) say(TALK[foe][1]); Scene.lean(); }
    busy = true; const ev = []; act(S, A, ev); drawHitsOff(); await play(ev); draw();
  }
  busy = true; drawDock(); const won = S.over==='p'; run.duels++; run.turns += turns; won ? SFX.win() : SFX.lose(); say(S.cameHome ? 'Back to one and one. You are home, and they are beaten.' : won ? 'All their hands are out. They are beaten.' : 'All your hands are out.'); await pause(1300);
  S = null; say(''); Scene.wick(1); return won;
}
function drawHitsOff() { Scene.hands.p.concat(Scene.hands.e).forEach(h => { h.sel = h.hot = false; }); $('hits').innerHTML = ''; }

async function payFinger() {
  run.debt++; if (run.debt>=3) return false;
  const i = await ask('The house takes a finger', `Choose the hand it comes from. ${run.debt===1 ? 'Lose twice more and you stay down here.' : 'Lose once more and you stay down here.'}`,
    run.hands.map((h,a)=>({name:SIDE(a)+' hand', off:h.lim<=2, text:h.lim<=2 ? 'Nothing left to take.' : `Will close at ${h.lim-1}.${h.rings[h.lim-2]?` You lose ${RINGS[h.rings[h.lim-2]].name} with it.`:''}`})));
  const h = run.hands[i]; h.lim--; h.rings.length = Math.min(h.rings.length, h.lim-1); tableHands(); Scene.hurt(); SFX.close(); await pause(900);
  const gift = Object.keys(ITEMS)[rand(5)], got = giveItem(gift); save();
  await ask('Something is left in its place', got ? `${ITEMS[gift].name}. ${ITEMS[gift].text}` : 'Your pockets are too full to take it.', [{name:'Sit down again'}]);
  return true;
}

// ---- run
function options(step) {
  if (step===0) return ['moth']; if (step===2) return pickN(['mason','hare','nun'],2); if (step===4) return ['eel','magpie'];
  if (step===6) return ['heron']; if (step===7) return ['heron2'];
  const hurt = run.hands.some(h=>h.lim<5); return hurt ? ['bone', pickN(['smith','pedlar','mirror'],1)[0]] : pickN(Object.keys(STOPS),2);
}
async function go() {
  tableHands();
  while (run.step < ROUTE.length) {
    const kind = ROUTE[run.step]; if (run.opts && run.opts.some(x=>!STOPS[x]&&!FOES[x])) run.opts = null; run.opts ||= options(run.step); save(); let c = run.opts[0];
    if (kind==='stop') { Scene.setFoe(null); say(''); c = run.opts[await ask('Choose where to stop', '', run.opts.map(x=>STOPS[x]), {path:true})]; await STOP_DO[c](); }
    else {
      if (run.step<7) { Scene.setFoe(c); c = run.opts[await ask(run.opts.length>1 ? 'Choose who to face' : kind==='boss' ? 'The last table' : 'Someone is waiting', run.step===0 ? TALK.house[0] : '', run.opts.map(x=>({name:FOES[x].name, text:FOES[x].rule, foe:x})), {path:true})]; }
      run.opts = [c]; save();
      while (!await duel(c)) if (!await payFinger()) return end(false);
      if (c!=='heron2' && run.traded!==run.step) { await trade(c); run.traded = run.step; }
      if (kind==='duel') await offerRings('Take a ring', 'They slide three across the table.');
    }
    run.step++; run.opts = null; save();
  }
  end(true);
}
async function end(won) {
  const r = run; run = null; save(); S = null;
  await ask(won ? 'You climb back up' : 'You stay down here', won ? 'The Heron folds its hands and looks at the door until you use it.' : 'There is always room at the table for one more pair of hands.',
    [{name:'Play again'}], {extra:`<p>${r.duels} duels, ${r.turns} turns, ${r.debt===1?'1 loss':r.debt+' losses'}. Reached ${ROUTE_NAME[Math.min(r.step,6)].toLowerCase().replace('the heron','the Heron')}${r.step<6?' '+(Math.floor(r.step/2)+1):''}.</p>`});
  begin();
}
const fresh = () => ({v:1, step:0, hands:[{lim:5,rings:[]},{lim:5,rings:[]}], items:['salt'], debt:0, duels:0, turns:0, opts:null});
function title() {
  const old = load(); Scene.setFoe('heron'); Scene.setHands('p',[{lim:5,rings:[],n:2},{lim:5,rings:[],n:3}]);
  panel(`<div class="title"><h1>Out of Hand</h1><p>You know this game. Two hands each, one finger up. Strike a hand to add your count to it, and at five it is out. Get back to one finger on each hand and you win. Down here they play it for fingers.</p><div class="row" style="margin-top:16px">${old?'<button id="bOld">Continue your run</button>':''}<button id="bNew">${old?'Start a new run':'Sit down'}</button></div></div>`);
  if (old) $('bOld').onclick = () => { run = old; panel(''); go(); }; $('bNew').onclick = begin;
}
function begin() { run = fresh(); panel(''); go(); }
$('bRules').onclick = () => {
  let d = $('rules'); if (d) return d.remove();
  d = document.createElement('div'); d.id = 'rules'; d.style.cssText = 'position:absolute;inset:0;z-index:5;overflow:auto;padding:64px 12px 12px;background:#12060cd0;display:grid;justify-items:center;align-items:start';
  d.innerHTML = `<div class="card"><h2>How to play</h2><ul class="rules"><li>On your turn, strike with one hand or split. Striking adds your hand’s count to theirs. Yours stays the same.</li><li>A hand is out when it reaches its limit, usually five. Put out every hand across the table to win.</li><li>You also win by homecoming: once your fingers have changed, bring your left and right hands back to 1. If one hand is out and the other shows 2, split them and you win. Guests can’t do this.</li><li>Splitting moves fingers between your hands. It can reopen a hand that is out. A third hand can’t split, for you or for them, and homecoming ignores it.</li><li>Beat a guest and you can trade one of your hands for one of theirs, or take one if they have three. A traded hand keeps its limit, rings and quirk.</li><li>Hover over a ring, or tap it, to see what it does. A ring sits on one count. It works only while that hand shows exactly that count.</li><li>When the candle runs out, every open hand gains a finger. If that puts out both sides, you win.</li><li>Keyboard: A, W and D, or the left, up and right arrows, pick your left, middle and right hand. Press again to pick which of theirs to strike. S or down splits, or goes back. 1 to 4 use items. In menus, move with the same keys and press Enter.</li><li>Items are free to use and don’t end your turn.</li><li>Each loss costs a finger. The third ends the run.</li></ul><h2>Rings</h2><div class="opts" style="text-align:left">${Object.values(RINGS).map(r=>`<div><b><i class="dot" style="--c:${r.color}"></i>${r.name}</b><span>${r.text}</span></div>`).join('')}</div><p><button id="bShut">Close</button></p></div>`;
  $('stage').append(d); $('bShut').onclick = () => d.remove(); $('bShut').focus({preventScroll:true});
};
$('load').hidden = true; title();
