// Run flow, screens and input. The run is plain JSON, saved at every stop on the route.
const $ = id => document.getElementById(id), rand = n => Math.floor(Math.random()*n);
const KEY = 'out-at-five-run', SIDE = (i, k=run.hands.length) => (k===3 ? ['Left','Middle','Right'] : ['Left','Right'])[i];
const ROUTE_NAME = ['Duel','Stop','Duel','Stop','Duel','Stop','Duel','Stop','The Heron'], LAST = 8;
const WALL = 'out-of-hand-wall'; // the best hand from the last lost run
const STOPS = {
  smith:  {name:'Ringsmith', text:'Choose one ring of three.'},
  pedlar: {name:'Peddler', text:'Take two odds and ends to use in duels.'},
  bone:   {name:'Bonesetter', text:'Add a finger to one hand, so it closes later.'},
  mirror: {name:'Mirror room', text:'Copy a ring to the same finger of another hand.'},
  wall:   {name:'The wall of gloves', text:'One of them is yours, from the last time you lost.'},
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
const SFX = {knock(){tone(190,110,'triangle',.4,70); tone(900,30,'square',.04,300);}, close(){tone(120,520,'sawtooth',.16,38); tone(70,600,'sine',.35,30);}, click(){tone(520,40,'triangle',.07,400);}, combo(n){tone(440*Math.pow(1.26,n),220,'triangle',.14);}, big(){tone(90,420,'sawtooth',.25,28); tone(1400,90,'square',.05,200);},
  ring(){tone(880,500,'sine',.1); tone(1320,700,'sine',.06);}, candle(){tone(300,900,'sine',.12,90);}, win(){[262,311,392].forEach((f,i)=>setTimeout(()=>tone(f,900,'triangle',.12),i*140));}, lose(){[196,185,147].forEach((f,i)=>setTimeout(()=>tone(f,1000,'triangle',.15),i*220));}};
let hum = null;
function wake() { if (ac) return; try { ac = new (window.AudioContext||window.webkitAudioContext)(); hum = ac.createGain(); hum.gain.value = sound ? .035 : 0; hum.connect(ac.destination);
  [55,55.7,82.4].forEach(f=>{const o=ac.createOscillator(); o.type='triangle'; o.frequency.value=f; o.connect(hum); o.start();}); } catch(e) {} }
addEventListener('pointerdown', wake); addEventListener('keydown', wake);
$('bSound').onclick = () => { sound = !sound; if (hum) hum.gain.value = sound ? .035 : 0; $('bSound').textContent = sound ? 'Sound on' : 'Sound off'; $('bSound').setAttribute('aria-pressed', sound); };

// ---- helpers
const save = () => { try { run ? localStorage.setItem(KEY, JSON.stringify(run)) : localStorage.removeItem(KEY); } catch(e) {} };
const load = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && r.v===2 && ROUTE[r.step] && r.hands ? r : null; } catch(e) { return null; } };
const say = t => { $('say').textContent = t || ''; };
const dot = r => `<i class="dot" style="--c:${r ? RINGS[r].color : '#6b3a3e'}"></i>`;
const pause = ms => Scene.wait(ms);
function panel(html) { const p = $('panel'); p.hidden = !html; p.innerHTML = html || ''; p.scrollTop = 0; $('dock').hidden = !!html || !S; hideTip(); drawHits(); if (html && keyed) setTimeout(() => { const b = !p.hidden && !p.contains(document.activeElement) && p.querySelector('button:not(:disabled)'); if (b) b.focus(); }); }
// Shows a card with options; resolves to the chosen index.
function ask(title, text, opts, {path=false, extra=''}={}) {
  const route = path ? `<div class="path">${ROUTE_NAME.map((n,i)=>`<span class="${i===Math.min(run.step,LAST)?'now':i<run.step?'done':''}">${n}</span>`).join('')}</div>` : '';
  panel(`<div class="card">${route}<h2>${title}</h2>${text?`<p>${text}</p>`:''}${extra}<div class="opts">${opts.map((o,i)=>`<button data-i="${i}" ${o.off?'disabled':''}><b>${o.ring?dot(o.ring):''}${o.name}</b>${o.text?`<span>${o.text}</span>`:''}${o.more||''}</button>`).join('')}</div></div>`);
  return new Promise(r => $('panel').querySelectorAll('[data-i]').forEach(b => { const o = opts[b.dataset.i];
    if (o.foe) b.onpointerenter = b.onfocus = () => Scene.setFoe(o.foe);
    b.onclick = () => { SFX.click(); panel(''); r(+b.dataset.i); }; }));
}
const tableHands = () => Scene.setHands('p', run.hands.map(h=>({...h, n:1})));

// ---- rings and hands
async function placeRing(id) {
  const R = RINGS[id];
  panel(`<div class="card"><h2>${R.name}</h2><p>${R.text} It works while the finger it sits on is up. Low fingers are up more often. High ones are up alongside more rings, closer to going out.</p><div class="two">${run.hands.map((h,a)=>
    `<div><b>${SIDE(a)}${run.hands.length<3?' hand':''}</b>${Array.from({length:h.lim-1},(_,k)=>`<button data-a="${a}" data-k="${k}">${k+1} ${dot(h.rings[k])} ${h.rings[k]?(run.hands.length<3?'Replace ':'')+RINGS[h.rings[k]].name:'Empty'}</button>`).join('')}</div>`).join('')}</div></div>`);
  await new Promise(r => $('panel').querySelectorAll('button').forEach(b => b.onclick = () => { run.hands[b.dataset.a].rings[+b.dataset.k] = id; r(); }));
  SFX.ring(); panel(''); tableHands(); await pause(500);
}
async function offerRings(title, text) {
  const ids = pickN(Object.keys(RINGS), 3);
  const i = await ask(title, text, [...ids.map(r=>({name:RINGS[r].name, text:RINGS[r].text, ring:r})), {name:'Leave them', text:'Take nothing.'}]);
  if (ids[i]) await placeRing(ids[i]);
}
const charmMark = '<i class="charm-mark"></i>';
async function offerCharm(title, text) {
  const ids = pickN(Object.keys(CHARMS).filter(c => !run.charms.includes(c)), 3); if (!ids.length) return;
  const i = await ask(title, text, ids.map(c=>({name:charmMark+CHARMS[c].name, text:CHARMS[c].text}))); run.charms.push(ids[i]); SFX.ring();
}
const loadWall = () => { try { const h = JSON.parse(localStorage.getItem(WALL)); return h && h.lim>2 && Array.isArray(h.rings) ? h : null; } catch(e) { return null; } };
const saveWall = h => { try { h ? localStorage.setItem(WALL, JSON.stringify(h)) : localStorage.removeItem(WALL); } catch(e) {} };
function giveItem(id) { if (run.items.length >= 4) return false; run.items.push(id); return true; }

const STOP_DO = {
  smith: () => offerRings('The Ringsmith', '“One ring is a habit. Three on a hand is a weapon.”'),
  async pedlar() { const ids = pickN(Object.keys(ITEMS), 4);
    for (let n=2; n>0; n--) { if (run.items.length>=4) { await ask('The Peddler','Your pockets are full at four.',[{name:'Move on'}]); return; }
      const i = await ask('The Peddler', `“${n===2?'Two':'One more'}, then off with you.”`, [...ids.map(x=>({name:ITEMS[x].name, text:ITEMS[x].text})), {name:'Move on'}]);
      if (!ids[i]) return; giveItem(ids.splice(i,1)[0]); } },
  async bone() { const i = await ask('The Bonesetter', '“It was somebody’s. It will be yours by morning.”', [...run.hands.map((h,a)=>({name:SIDE(a)+' hand', text:h.lim>=6 ? 'No room for another.' : `Closes at ${h.lim+1} instead of ${h.lim}.`, off:h.lim>=6})), {name:'Keep them as they are'}]);
    if (run.hands[i]) { run.hands[i].lim++; tableHands(); SFX.ring(); await pause(700); } },
  async mirror() { const list = []; run.hands.forEach((h,a)=>h.rings.forEach((r,k)=>run.hands.forEach((g,b)=>{ if (r && a!==b && k<g.lim-1 && g.rings[k]!==r && !list.some(x=>x.b===b&&x.k===k&&x.r===r)) list.push({b,k,r}); })));
    const i = await ask('The Mirror Room', list.length ? 'Your reflection wears its rings on the other hand.' : 'The glass is dark. You have no ring it can copy.', [...list.map(x=>({name:RINGS[x.r].name, ring:x.r, text:`Copy to finger ${x.k+1} of your ${SIDE(x.b).toLowerCase()} hand${run.hands[x.b].rings[x.k]?', replacing '+RINGS[run.hands[x.b].rings[x.k]].name:''}.`})), {name:'Turn away'}]);
    const x = list[i]; if (x) { run.hands[x.b].rings[x.k] = x.r; tableHands(); SFX.ring(); await pause(700); } },
  async wall() { const h = loadWall(); if (!h) return;
    const j = await ask('The wall of gloves', `Yours is still here. ${handNotes(h)} Hang up one of your hands and take it back?`, [...run.hands.map((g,a)=>({name:`Hang up your ${SIDE(a).toLowerCase()} hand`, text:handNotes(g)})), {name:'Leave it hanging', text:'It will keep.'}]);
    if (!run.hands[j]) return; run.hands[j] = {...h, from:h.from||'you'}; saveWall(null); tableHands(); SFX.close(); SFX.ring(); say('It remembers you.'); await pause(1300); say(''); },
};

// ---- trading hands with a beaten guest
const handNotes = h => [`Closes at ${h.lim}.`, h.trait ? `${TRAITS[h.trait].name}: ${TRAITS[h.trait].text}` : '', h.rings.map((r,k)=>r && k<h.lim-1 ? `${RINGS[r].name} on finger ${k+1}` : '').filter(Boolean).join(', ')].filter(Boolean).join(' ');
async function trade({foe, rings}) {
  const theirs = foeHands(foe, rings), take = theirs.length===3, who = FOES[foe].name;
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
function drawHits() {
  const box = $('hits'); if (!S || !$('panel').hidden) { box.innerHTML = ''; $('wick').textContent = ''; $('foe').hidden = true; return; }
  $('foe').hidden = false; $('foe').innerHTML = `<h2>${FOES[S.foe].name}</h2><p>${S.foe==='heron2'&&!S.took?'A third hand and a faster candle.':FOES[S.foe].rule}</p>${S.rule?`<p class="house"><b>${HOUSE[S.rule].name}</b>${HOUSE[S.rule].text}</p>`:''}${S.e.map((h,i)=>h.rings.map((r,k)=>r?`<p data-tip="e,${i},${k}" tabindex="0">${dot(r)} ${RINGS[r].name} on ${k+1}${S.e.length>1?', '+(S.e.length===3?['left','middle','right']:['left','right'])[i]:''}</p>`:'').join('')).join('')}`;
  const keyOn = keySide(), can = moves(), tgt = mode==='split' ? [] : mode==='offer' ? canOffer(S).map(i=>'p,'+i) : mode==='offer2' ? S.e.map((h,i)=>h.n?'e,'+i:'').filter(Boolean) : mode ? itemTargets(S, mode).map(x=>x.join()) : null, out = [];
  for (const side of ['e','p']) S[side].forEach((h,i) => { let on, tag = '';
    if (tgt) on = tgt.includes([side,i].join());
    else if (side==='p') on = can.some(a=>a.t==='tap'&&a.from===i);
    else { on = sel>=0 && can.some(a=>a.t==='tap'&&a.from===sel&&a.to===i); if (on) { const p = forecast(S,sel,i); tag = `<em class="${p.kill?'kill':''}">${p.text}</em>`; } }
    if (side==='e' && S.bound===i) tag = '<em>Tied</em>' ;
    out.push(`<button class="hit ${side==='p'&&i===sel||tgt&&on?'sel':''} ${h.n?'':'shut'}" data-s="${side}" data-i="${i}" ${on?'':'disabled'} aria-label="${side==='p'?'Your '+SIDE(i,S.p.length).toLowerCase():'Their'} hand, ${h.n?h.n+' up':'closed'}"><i>${h.n||'out'}</i>${on&&side===keyOn?`<kbd>${KEYCAP[slotOf(i,S[side].length)]}</kbd>`:''}${tag}</button>`);
    const m = Scene.hands[side][i]; if (m) { m.sel = side==='p' && i===sel; m.hot = !!(tgt ? on : side==='e' && on); } });
  box.innerHTML = out.join(''); box.querySelectorAll('button').forEach(b => b.onclick = () => clickHand(b.dataset.s, +b.dataset.i));
  $('wick').className = S.clock<=1 ? 'soon' : ''; $('wick').innerHTML = `<b>${S.clock}</b>${S.clock<=1 ? S.rule==='turn' ? 'then counts swap' : S.charms.includes('wick') ? 'then theirs gain 2' : 'then hands gain 1' : 'rounds of candle'}`;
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
    return `<div class="${h.n===k+1?'on':h.n>k&&r&&!u?'lit':''} ${u?'used':''}" ${r?`data-tip="p,${i},${k}" tabindex="0"`:''}>${k+1} ${dot(r)} ${r?RINGS[r].name:'no ring'}</div>`; }).join('')+'</div>'); }); $('hands').innerHTML = out.join('');
  $('charm').innerHTML = S.charms.map(c=>`<span data-tip="charm,${c}" tabindex="0">${charmMark}${CHARMS[c].name}${c==='echo'?` ${S.strikes%3+1} of 3`:c==='wind'&&S.windUsed||c==='palm'&&!S.splitFree?' (used)':''}</span>`).join('');
  const can = moves(), splits = can.filter(a=>a.t==='split'), mine = S.turn==='p' && !busy;
  const aw = sel>=0 ? awake(S.p[sel]).map(k=>RINGS[S.p[sel].rings[k]].name) : [], left2 = S.rule==='twice' ? ` ${S.acts} ${S.acts===1?'action':'actions'} left.` : '', tr = sel>=0 && TRAITS[S.p[sel].trait];
  if (mode==='split') {
    $('tip').textContent = S.p.length===3 ? 'Move fingers between your left and right hands.' : 'Move fingers between your hands.';
    $('tip').textContent += S.charms.includes('palm') && S.splitFree ? ' Open palm: this one is free.' : S.rule==='twice' && S.acts>1 ? ' This uses one action.' : ' This uses your turn.';
    const seen = splits.map(a => { const n = S.p.map(h=>h.n); n[a.a]-=a.k; n[a.b]+=a.k; return {a, n:own(n)}; }).sort((x,y)=>x.n[0]-y.n[0]||x.n[1]-y.n[1]);
    $('acts').innerHTML = seen.map((x,i)=>`<button data-k="${i}" class="${S.home&&x.n.every(v=>v===1)?'win':''}">${x.n.join(' and ')}${S.home&&x.n.every(v=>v===1)?', wins':''}</button>`).join('')+'<button data-k="x">Cancel</button>';
    $('acts').querySelectorAll('button').forEach(b => b.onclick = () => { mode = null; b.dataset.k==='x' ? draw() : commit(seen[b.dataset.k].a); }); return;
  }
  $('tip').textContent = !mine ? (S.turn==='e' && !S.over ? 'Their move.' : '') : mode==='offer' ? 'Give up a finger for good, and one of their hands goes out. Which hand pays?' : mode==='offer2' ? 'Which of their hands goes out?' : mode ? ITEMS[mode].text+(ITEMS[mode].target==='none' ? '' : ' Choose a hand.'+(keyed && ITEMS[mode].target==='any' ? ' S switches sides.' : '')) : sel<0 ? (S.again ? 'Go again. ' : '')+(splits.length ? 'Choose a hand to strike with, or split your fingers.' : 'Choose a hand to strike with.')+left2 : `Strikes for ${power(S,'p',sel)}${aw.length?', with '+aw.join(', ')+' awake':''}. Choose one of their hands.${tr?` ${tr.name}: ${tr.text}`:''}`;
  $('acts').innerHTML = `<button id="bSplit" ${splits.length&&!mode?'':'disabled'} class="${homeSplit()?'win':''}"><kbd>${KEYCAP.down}</kbd>${homeSplit()?'Split to win':'Split'}</button>` + run.items.map((x,i)=>`<button data-it="${i}" data-tip="item,${x}" ${mine&&(!mode)&&itemTargets(S,x).length?'':'disabled'}><kbd>${i+1}</kbd>${ITEMS[x].name}</button>`).join('') + (mode ? '' : `<button id="bOffer" data-tip="offer" ${mine&&canOffer(S).length?'':'disabled'}><kbd>${KEYCAP.offer}</kbd>${S.offered?'Finger given':'Offer a finger'}</button>`) + (mode&&ITEMS[mode]&&ITEMS[mode].target==='none'?'<button id="bUse">Use it</button>':'')+(mode?'<button id="bNo">Cancel</button>':'');
  $('bSplit').onclick = () => { mode = 'split'; sel = -1; draw(); };
  if ($('bOffer')) $('bOffer').onclick = () => { SFX.click(); mode = 'offer'; sel = -1; draw(); };
  if ($('bUse')) $('bUse').onclick = () => { const id = mode; mode = null; spend(id,'n',0); };
  if ($('bNo')) $('bNo').onclick = () => { mode = null; draw(); };
  $('acts').querySelectorAll('[data-it]').forEach(b => b.onclick = () => { const id = run.items[b.dataset.it]; SFX.click(); sel = -1; mode = id; aim = 'e'; draw(); });
}
const draw = () => { drawHits(); drawDock(); if (tipEl && !tipEl.isConnected) hideTip(); };

// ---- descriptions on hover, keyboard focus or tap
let tipEl = null;
function tipHTML(key) {
  const [a,b,c] = key.split(','); if (a==='charm') return `<b>${charmMark}${CHARMS[b].name}</b>${CHARMS[b].text}<small>Charm. Lasts the whole run.</small>`; if (a==='offer') return '<b>Offer a finger</b>One of their hands goes out at once, whatever it wears. That finger is gone for the rest of the run, along with any ring on that hand’s highest slot. Needs a hand that closes at 4 or more.<small>Free to use. Once a duel.</small>'; if (a==='item') return `<b>${ITEMS[b].name}</b>${ITEMS[b].text}<small>Free to use. Works once.</small>`; if (a==='trait') return `<b>${TRAITS[b].name}</b>${TRAITS[b].text}<small>Always on for this hand.</small>`;
  const h = S ? S[a][b] : a==='p' && run && run.hands[b], r = h && h.rings[c]; if (!r) return ''; const k = +c+1;
  const state = !S ? `Works while finger ${k} is up.` : RINGS[r].once && h.used[c] ? 'Used up for this duel.' : h.n>=k ? 'Awake now.' : `Asleep. Wakes when this hand shows ${k} or more.`;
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
  if (mode==='offer') { payer = i; mode = 'offer2'; return draw(); }
  if (mode==='offer2') { mode = null; return giveFinger(payer, i); }
  if (mode) { const id = mode; mode = null; return spend(id, side, i); }
  if (side==='p') { sel = sel===i ? -1 : i; return draw(); }
  commit({t:'tap', from:sel, to:i});
}
// ---- keyboard. Change KEYS to rebind; the letters shown on screen come from KEYCAP.
const KEYS = {left:['KeyA','ArrowLeft'], middle:['KeyW','ArrowUp'], right:['KeyD','ArrowRight'], down:['KeyS','ArrowDown'], back:['Escape'], offer:['KeyF']};
const KEYCAP = {left:'A', middle:'W', right:'D', down:'S', offer:'F'};
let payer = 0;
let keyed = false, aim = 'e'; // aim: which side the hand keys choose from while an item can go on either
addEventListener('pointerdown', () => { keyed = false; });
const slotOf = (i, k) => k===3 ? ['left','middle','right'][i] : ['left','right'][i];
function keySide() { // the side the hand keys act on right now
  if (!S || busy || S.turn!=='p' || mode==='split') return null;
  if (mode==='offer') return 'p'; if (mode==='offer2') return 'e';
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
  if (!$('panel').hidden) { if (dir && dir!=='back' && dir!=='offer') nudge($('panel'), dir); return; }
  if (!S || busy || S.turn!=='p' || e.repeat) return;
  if (num) { const b = document.querySelector(`#acts [data-it="${num[2]-1}"]`); if (b && !b.disabled) { b.click(); if ($('bUse')) $('bUse').focus(); } return; }
  if (dir==='back') return goBack();
  if (dir==='offer') { const b = $('bOffer'); if (b && !b.disabled) b.click(); return; }
  if (mode==='split') { if (dir==='down') return goBack(); return nudge($('acts'), dir); }
  if (dir==='down') {
    if (ITEMS[mode] && ITEMS[mode].target==='any') { aim = aim==='e' ? 'p' : 'e'; return draw(); }
    if (mode || sel>=0) return goBack();
    if (!$('bSplit').disabled) { $('bSplit').click(); ($('acts').querySelector('.win') || $('acts').querySelector('button')).focus(); } return;
  }
  const side = keySide(); if (!side) return; const i = S[side].findIndex((_,k) => slotOf(k, S[side].length)===dir);
  const b = i>=0 && $('hits').querySelector(`[data-s="${side}"][data-i="${i}"]`); if (b && !b.disabled) b.click();
});
function commit(A) { sel = -1; const d = done; done = null; d && d(A); }
async function giveFinger(i, j) {
  busy = true; const ev = []; loseFinger(run.hands[i]); offer(S, i, j, ev); save(); drawHitsOff(); drawDock(); $('tip').textContent = '';
  say('You set it on the table. They stop smiling.'); Scene.setHands('p', S.p); Scene.dropFinger(); Scene.hurt(); SFX.close(); await pause(1100); await play(ev); busy = false;
  if (S.over) return commit(null); draw();
}
async function spend(id, side, i) {
  run.items.splice(run.items.indexOf(id),1); busy = true; const ev = []; useItem(S, id, side, i, ev); SFX.ring(); await play(ev); busy = false;
  if (S.over) return commit(null); draw();
}
function pop(side, i, text, cls='', up=0) { const w = Scene.where(side,i), d = document.createElement('div'); d.className = 'pop '+cls; d.textContent = text; d.style.left = w.at[0]+'px'; d.style.top = w.at[1]-34-up+'px'; $('stage').append(d); setTimeout(()=>d.remove(), 900); }
async function play(ev) {
  const bump = e => { Scene.show(e.side, e.i, e.n); pop(e.side, e.i, '+'+e.d+(e.wrap?' wraps':''), e.d>=5?'big':''); };
  for (let k=0; k<ev.length; k++) { const e = ev[k];
    if (e.t==='strike') { const names = [...e.rings.map(r=>RINGS[r]), ...(e.echo?[{name:'Echo', color:'#a8f5e6'}]:[])];
      for (let q=0;q<names.length;q++) { pop(e.side, e.from, names[q].name, 'fire', q*26); SFX.combo(q); await pause(names.length>1?170:60); }
      await Scene.reach(e.side, e.from, other(e.side), e.to, () => { SFX.knock(); if (e.pow>=5) { SFX.big(); Scene.slam(); } ev.filter(x=>x.why==='strike'&&x.t==='raise').forEach(x=>{ bump(x); x.done = 1; }); }); }
    else if (e.t==='raise' && !e.done) { bump(e); SFX.knock(); await pause(320); }
    else if (e.t==='close') { await pause(220); Scene.show(e.side, e.i, 0); pop(e.side, e.i, e.why==='spite' ? 'Spite' : 'Out'); SFX.close(); if (e.side==='p') Scene.hurt(); await pause(420); }
    else if (e.t==='wind') { await pause(250); Scene.show('p', 0, 1); pop('p', 0, 'Second wind'); say('Not yet.'); SFX.ring(); await pause(700); }
    else if (e.t==='sync') { ['p','e'].forEach(s => e[s].forEach((n,i) => { Scene.show(s, i, n); pop(s, i, n||'Out'); })); SFX.close(); await pause(900); }
    else if (e.t==='clap') { pop('p', 0, 'Thunderclap', 'fire'); SFX.big(); Scene.slam(); await pause(200); }
    else if (e.t==='hollow') { await pause(260); Scene.show(e.side, e.i, 1); pop(e.side, e.i, 'Open'); SFX.ring(); await pause(350); }
    else if (e.t==='shed') { Scene.show(e.side, e.i, e.n); pop(e.side, e.i, 'Sheds'); await pause(320); }
    else if (e.t==='split') await Scene.clap(e.side, e.a, e.b, () => { SFX.knock(); Scene.show(e.side, e.a, e.na); Scene.show(e.side, e.b, e.nb); });
    else if (e.t==='candle') { Scene.wick(0); say(e.turn ? 'The candle burns out and the table turns. Left and right hands swap counts.' : S.charms.includes('wick') ? 'You eat the flame. Their open hands gain two.' : S.p.some(h=>h.trait==='lamplit') ? 'The candle burns out. Open hands gain a finger, except your Lamplit one.' : 'The candle burns out. Every open hand gains a finger.'); SFX.candle(); await pause(900); }
    else if (e.t==='swift') { pop(e.side, e.i, 'Swift', 'fire'); await pause(200); }
    else if (e.t==='again') { say(e.side==='p' ? 'Go again.' : `${FOES[S.foe].name} goes again.`); await pause(450); }
    else if (e.t==='skip') { say('The bell rings. They lose the turn.'); await pause(700); }
  }
}
async function duel(T) {
  const foe = T.foe; Scene.setFoe(foe); S = newDuel(run.hands, foe, {...T, charms:run.charms}); const took = foe==='heron2' ? steal(S) : null; S.took = !!took; busy = true; sel = -1; mode = null;
  const mine = S; Scene.setHands('p', S.p); Scene.setHands('e', S.e); panel(''); draw(); say(took ? `Now I will stand up. And this ${RINGS[took.r].name} is mine.` : TALK[foe][0]); await pause(took ? 2000 : 900);
  const first = run.step===0; let turns = 0;
  while (!S.over) {
    let A;
    if (S.turn==='p') { turns++; busy = false; draw();
      if (S.again) say('Go again.'); else if (first && turns===1) say('Strike a hand to add your fingers to it. At five, it is out.'); else if (first && turns===2) say('Rings work while their finger is up. More fingers, more rings, less room.'); else if (first && turns===3) say(S.charms.includes('wick') ? 'When the candle runs out, my open hands gain two. You eat well.' : 'When the candle runs out, every open hand gains one.');
      A = await new Promise(r => done = r); if (S.over) break;
    } else { draw(); await pause(520); const f = FOES[S.foe]; A = think(S, f.depth, f.slip); say(''); if (turns===3 && !first) say(TALK[foe][1]); Scene.lean(); }
    if (S.turn==='p') say(''); // lines only stand until the next move, so none goes stale
    busy = true; if (S.turn==='p') drawDock(); const ev = []; act(S, A, ev); if (!A) say('They can’t move.'); drawHitsOff(); await play(ev); draw();
  }
  busy = true; drawDock(); const won = S.over==='p'; run.duels++; run.turns += turns; won ? SFX.win() : SFX.lose(); say(S.cameHome ? 'Back to one and one. You are home, and they are beaten.' : won ? 'All their hands are out. They are beaten.' : 'All your hands are out.'); await pause(1300);
  S = null; say(''); Scene.wick(1); return won;
}
function drawHitsOff() { Scene.hands.p.concat(Scene.hands.e).forEach(h => { h.sel = h.hot = false; }); $('hits').innerHTML = ''; }

async function payFinger() {
  run.debt++; if (run.debt>=3) return false;
  const i = await ask('The house takes a finger', `Choose the hand it comes from. ${run.debt===1 ? 'Lose twice more and you stay down here.' : 'Lose once more and you stay down here.'}`,
    run.hands.map((h,a)=>({name:SIDE(a)+' hand', off:h.lim<=2, text:h.lim<=2 ? 'Nothing left to take.' : `Will close at ${h.lim-1}.${h.rings[h.lim-2]?` You lose ${RINGS[h.rings[h.lim-2]].name} with it.`:''}`})));
  loseFinger(run.hands[i]); tableHands(); Scene.hurt(); SFX.close(); await pause(900);
  const gift = Object.keys(ITEMS)[rand(5)], got = giveItem(gift); save();
  await ask('Something is left in its place', got ? `${ITEMS[gift].name}. ${ITEMS[gift].text}` : 'Your pockets are too full to take it.', [{name:'Sit down again'}]);
  return true;
}

// ---- run
function stops() {
  const wall = loadWall(), pool = Object.keys(STOPS).filter(x => x!=='wall');
  if (run.step===1 && wall) return ['wall', pickN(pool.filter(x=>x!=='bone'),1)[0]];
  return run.hands.some(h=>h.lim<5) ? ['bone', pickN(pool.filter(x=>x!=='bone'),1)[0]] : pickN(pool,2);
}
async function go() {
  tableHands();
  if (!run.charms.length) { Scene.setFoe(null); await offerCharm('What did you bring down with you?', 'One charm came in your coat pocket. It changes how you play, and lasts the whole run.'); save(); }
  while (run.step < ROUTE.length) {
    const kind = ROUTE[run.step]; run.opts ||= kind==='stop' ? stops() : tables(run.step, run.met); save();
    if (kind==='stop') { Scene.setFoe(null); say(''); const c = run.opts[await ask('Choose where to stop', '', run.opts.map(x=>STOPS[x]), {path:true})]; await STOP_DO[c](); }
    else {
      let c = run.opts[0];
      if (run.step<9) { Scene.setFoe(c.foe); c = run.opts[await ask(run.opts.length>1 ? 'Choose a table' : kind==='boss' ? 'The last table' : 'Someone is waiting', run.step===0 ? TALK.house[0] : '',
        run.opts.map(x=>({name:FOES[x.foe].name, foe:x.foe, text:FOES[x.foe].rule + (x.rings && x.rings.flat().some(Boolean) ? ` Wears ${x.rings.flat().filter(Boolean).map(r=>RINGS[r].name).join(' and ')}.` : ''),
          more:x.rule ? `<span class="house"><b>House rule: ${HOUSE[x.rule].name}</b>${HOUSE[x.rule].text}</span><span class="pays">Pays a ring and a charm</span>` : kind==='duel' ? '<span class="pays">Pays a ring</span>' : ''})), {path:true})]; }
      run.opts = [c]; save();
      while (!await duel(c)) if (!await payFinger()) return end(false);
      if (!run.met.includes(c.foe)) run.met.push(c.foe);
      if (run.step<9 && run.traded!==run.step) { await trade(c); run.traded = run.step; }
      if (kind==='duel') await offerRings('Take a ring', 'They slide three across the table.');
      if (c.rule) await offerCharm('The house pays its debts', 'You sat at their table and played by their rule. Choose a charm.');
    }
    run.step++; run.opts = null; save();
  }
  end(true);
}
async function end(won) {
  const r = run; if (!won) saveWall(r.hands.slice().sort((a,b)=>b.rings.filter(Boolean).length-a.rings.filter(Boolean).length||b.lim-a.lim)[0]); run = null; save(); S = null;
  await ask(won ? 'You climb back up' : 'You stay down here', won ? 'The Heron folds its hands and looks at the door until you use it.' : 'They hang your best hand on the wall. Next time you come down, it will be waiting.',
    [{name:'Play again'}], {extra:`<p>${r.duels} duels, ${r.turns} turns, ${r.debt===1?'1 loss':r.debt+' losses'}. Reached ${ROUTE_NAME[Math.min(r.step,LAST)].toLowerCase().replace('the heron','the Heron')}${r.step<LAST?' '+(Math.floor(r.step/2)+1):''}.</p>`});
  begin();
}
const fresh = () => ({v:2, step:0, charms:[], met:[], hands:[{lim:5,rings:[]},{lim:5,rings:[]}], items:['salt'], debt:0, duels:0, turns:0, opts:null});
function title() {
  const old = load(); Scene.setFoe('heron'); Scene.setHands('p',[{lim:5,rings:[],n:2},{lim:5,rings:[],n:3}]);
  panel(`<div class="title"><h1>Out of Hand</h1><p>You know this game. Two hands each, one finger up. Strike a hand to add your count to it, and at five it is out. Down here they play it for fingers.</p><div class="row" style="margin-top:16px">${old?'<button id="bOld">Continue your run</button>':''}<button id="bNew">${old?'Start a new run':'Sit down'}</button></div></div>`);
  if (old) $('bOld').onclick = () => { run = old; panel(''); go(); }; $('bNew').onclick = begin;
}
function begin() { run = fresh(); panel(''); go(); }
$('bRules').onclick = () => {
  let d = $('rules'); if (d) return d.remove();
  d = document.createElement('div'); d.id = 'rules'; d.style.cssText = 'position:absolute;inset:0;z-index:5;overflow:auto;padding:64px 12px 12px;background:#12060cd0;display:grid;justify-items:center;align-items:start';
  d.innerHTML = `<div class="card"><h2>How to play</h2><ul class="rules"><li>On your turn, strike with one hand or split. Striking adds your hand’s count to theirs. Yours stays the same.</li><li>A hand is out when it reaches its limit, usually five. Put out every hand across the table to win.</li><li>Rings work while the finger they sit on is up, and they stack. A hand with more fingers up fires more rings, but is closer to going out.</li><li>Charms change your rules for the whole run. You start with one. Tables with a house rule pay another.</li><li>Once a duel you can offer a finger. One of their hands goes out at once, and your finger is gone for good unless the Bonesetter adds one back.</li><li>Splitting moves fingers between your hands. It can reopen a hand that is out. A third hand can’t split, for you or for them, and the Homecoming charm ignores it.</li><li>Beat a guest and you can trade one of your hands for one of theirs, or take one if they have three. A traded hand keeps its limit, rings and quirk.</li><li>Hover over a ring, charm or item, or tap it, to see what it does.</li><li>When the candle runs out, every open hand gains a finger, unless a charm, quirk or house rule says otherwise. If that puts out both sides, you win.</li><li>Keyboard: A, W and D, or the left, up and right arrows, pick your left, middle and right hand. Press again to pick which of theirs to strike. S or down splits, or goes back. 1 to 4 use items. F offers a finger. In menus, move with the same keys and press Enter.</li><li>Items are free to use and don’t end your turn.</li><li>Each loss costs a finger. The third ends the run, and your best hand waits on the wall for the next one.</li></ul><h2>Rings</h2><div class="opts" style="text-align:left">${Object.values(RINGS).map(r=>`<div><b><i class="dot" style="--c:${r.color}"></i>${r.name}</b><span>${r.text}</span></div>`).join('')}</div><h2 style="margin-top:18px">Charms</h2><div class="opts" style="text-align:left">${Object.values(CHARMS).map(c=>`<div><b>${charmMark}${c.name}</b><span>${c.text}</span></div>`).join('')}</div><p><button id="bShut">Close</button></p></div>`;
  $('stage').append(d); $('bShut').onclick = () => d.remove(); $('bShut').focus({preventScroll:true});
};
$('load').hidden = true; title();
