// Duel rules, opponents and AI. No drawing in here, so it can be ported to any engine or run in Node.
// A hand is {n, lim, rings, used}: n fingers up (0 = closed), it closes on reaching lim.
// rings[k] sits on the finger that goes up at count k+1. Only the ring at the current count is live.
const RINGS = {
  hammer: {name:'Hammer', color:'#e0562f', text:'Strikes for 2 more.'},
  fork:   {name:'Fork',   color:'#e7c94b', text:'Strikes every open hand across the table.'},
  leech:  {name:'Leech',  color:'#b04a8f', text:'After striking, this hand sheds 2 fingers, down to 1.'},
  swift:  {name:'Swift',  color:'#f2f0e6', text:'Once a duel: after striking, go again.', once:true},
  ward:   {name:'Ward',   color:'#5fb4d8', text:'Anything that strikes this hand counts as 1.'},
  thorn:  {name:'Thorn',  color:'#8fae4a', text:'Whoever strikes this hand gains 2 fingers.'},
  spite:  {name:'Spite',  color:'#7d6bd6', text:'If this hand is struck closed, the striking hand closes too.'},
  hollow: {name:'Hollow', color:'#c9a98a', text:'Once a duel: when this hand should close, it returns to 1.', once:true},
};
const ITEMS = {
  pin:    {name:'Bone pin',   text:'Add 1 finger to any open hand.', target:'any'},
  salt:   {name:'Salt',       text:'Take 2 fingers off one of your hands, down to 1.', target:'own'},
  thread: {name:'Red thread', text:'Tie an opposing hand. It cannot strike on their next turn.', target:'foe'},
  bell:   {name:'Cracked bell', text:'They lose their next turn.', target:'none'},
  wax:    {name:'Wax finger', text:'Reopen one of your closed hands at 1.', target:'closed'},
};
// Traits belong to a whole hand and travel with it when hands are traded.
const TRAITS = {
  lamplit: {name:'Lamplit', text:'The candle passes over this hand.'},
  nettle:  {name:'Nettled', text:'Whoever strikes this hand gains 1 finger.'},
  hasty:   {name:'Hasty',   text:'Every third strike from this hand, go again.'},
};
const FOES = {
  moth:   {name:'The Lamplighter', rule:'Plays it straight, and not very well.', hands:[1,1], gives:'lamplit', depth:1, slip:.75},
  mason:  {name:'The Mason', rule:'Six fingers on each hand, so his close at 6.', hands:[1,1], lim:6, depth:1, slip:.45},
  hare:   {name:'The Hare', rule:'Takes two turns in a row every third turn.', hands:[1,1], hasty:3, gives:'hasty', depth:1, slip:.3},
  nun:    {name:'The Nettle Nun', rule:'Striking her stings: your hand gains 1.', hands:[1,1], trait:'nettle', depth:1, slip:.35},
  eel:    {name:'The Eel-Wife', rule:'Three hands, but they close at 4.', hands:[1,1,1], lim:4, depth:3, slip:.05},
  magpie: {name:'The Magpie', rule:'Wears stolen rings.', hands:[1,1], depth:2, slip:.2, rings:[['hammer',null,'ward'],[null,'leech','hollow']]},
  heron:  {name:'The Heron', rule:'Keeps the house. Wears two rings.', hands:[1,1], depth:2, slip:.25, rings:[['ward',null,null,'spite'],[]]},
  heron2: {name:'The Heron, standing', rule:'A third hand. The candle burns faster.', hands:[1,1,1], depth:2, slip:.3, clock:4, rings:[[],['hammer'],[]]},
};
const CLOCK = 6;
const mkHand = (n, lim, rings, trait, from) => ({n, lim, rings:(rings||[]).slice(), trait, from, used:{}});
// The hands a guest can trade away, as the player would own them.
const foeHands = foe => { const f = FOES[foe]; return f.hands.map((_,i) => ({lim:f.lim||5, rings:((f.rings&&f.rings[i])||[]).slice(), trait:f.trait||f.gives, from:foe})); };
// home: the player wins by returning every hand to 1 after their fingers have changed.
function newDuel(pHands, foe, home=true) {
  const f = FOES[foe];
  return {foe, p:pHands.map(h => mkHand(1, h.lim, h.rings, h.trait, h.from)), home, moved:false,
    e:f.hands.map((n,i) => mkHand(n, f.lim||5, f.rings && f.rings[i], f.trait)),
    turn:'p', clock:f.clock||CLOCK, clockMax:f.clock||CLOCK, eTurns:0, again:false, skip:false, bound:-1, over:null};
}
const clone = S => { const c = h => ({n:h.n, lim:h.lim, rings:h.rings, trait:h.trait, from:h.from, used:{...h.used}});
  return {...S, p:S.p.map(c), e:S.e.map(c)}; };
const live = h => { const r = h.n>0 && h.n<h.lim && h.rings[h.n-1]; return r && !(RINGS[r].once && h.used[h.n-1]) ? r : null; };
const other = s => s==='p' ? 'e' : 'p';
// With three hands, the middle one is the extra: it strikes and is struck, but never splits and doesn't count for homecoming.
const isThird = (hs, i) => hs.length===3 && i===1;
const own = hs => hs.filter((_,i) => !isThird(hs,i));
const open = hs => hs.some(h => h.n>0);

// Add d fingers and settle a closing hand. Returns true when it really closed.
function raise(S, side, i, d, ev, why) {
  const h = S[side][i], r = live(h), slot = h.n-1;
  if (!h.n) return false;
  h.n += d;
  ev.push({t:'raise', side, i, d, n:Math.min(h.n,h.lim), why});
  if (h.n < h.lim) return false;
  if (r==='hollow') { h.used[slot] = 1; h.n = 1; ev.push({t:'hollow', side, i}); return false; }
  h.n = 0; ev.push({t:'close', side, i, why}); return true;
}
function strike(S, side, from, to, ev) {
  const foe = other(side), a = S[side][from], ring = live(a), pow = a.n + (ring==='hammer' ? 2 : 0);
  ev.push({t:'strike', side, from, to, ring});
  if (ring==='swift') { a.used[a.n-1] = 1; S.again = true; }
  if (a.trait==='hasty') { a.used.strikes = ((a.used.strikes||0)+1)%3; if (!a.used.strikes) S.again = true; }
  const targets = ring==='fork' ? S[foe].map((h,i)=>i).filter(i=>S[foe][i].n) : [to];
  let back = 0, spite = false;
  for (const i of targets) {
    const d = live(S[foe][i]);
    const shut = raise(S, foe, i, d==='ward' ? 1 : pow, ev, 'strike');
    if (d==='thorn') back += 2;
    if (d==='spite' && shut) spite = true;
    if (S[foe][i].trait==='nettle') back += 1;
  }
  if (ring==='leech' && a.n>1) { a.n = Math.max(1, a.n-2); ev.push({t:'shed', side, i:from, n:a.n}); }
  if (spite) { a.n = 0; ev.push({t:'close', side, i:from, why:'spite'}); }
  else if (back) raise(S, side, from, back, ev, 'sting');
}
function actions(S) {
  const side = S.turn, me = S[side], foe = S[other(side)], out = [];
  me.forEach((h,i) => { if (h.n && !(side==='e' && S.bound===i)) foe.forEach((g,j) => { if (g.n) out.push({t:'tap', from:i, to:j}); }); });
  me.forEach((a,i) => me.forEach((b,j) => { if (i!==j && !isThird(me,i) && !isThird(me,j)) for (let k=1; k<a.n && b.n+k<b.lim; k++) out.push({t:'split', a:i, b:j, k}); }));
  return out;
}
function settle(S) {
  if (S.over) return S.over;
  S.over = !open(S.e) ? 'p' : !open(S.p) ? 'e' : null;
  if (!S.over) { if (own(S.p).some(h => h.n!==1)) S.moved = true; else if (S.home && S.moved) { S.over = 'p'; S.cameHome = true; } }
  return S.over;
}
function act(S, A, ev=[]) {
  const side = S.turn;
  S.again = false;
  if (A && A.t==='tap') strike(S, side, A.from, A.to, ev);
  if (A && A.t==='split') { S[side][A.a].n -= A.k; S[side][A.b].n += A.k; ev.push({t:'split', side, a:A.a, b:A.b, na:S[side][A.a].n, nb:S[side][A.b].n}); }
  if (settle(S)) return ev;
  if (S.again) { ev.push({t:'again', side}); return ev; }
  if (side==='p') {
    S.turn = 'e';
    if (S.skip) { S.skip = false; ev.push({t:'skip'}); endRound(S, ev); }
  } else {
    S.eTurns++;
    const f = FOES[S.foe];
    if (f.hasty && S.eTurns % (f.hasty+1) === f.hasty) { ev.push({t:'again', side}); return ev; }
    endRound(S, ev);
  }
  return ev;
}
function endRound(S, ev) {
  S.turn = 'p'; S.bound = -1;
  if (--S.clock > 0) return;
  S.clock = S.clockMax; ev.push({t:'candle'});
  S.e.forEach((h,i) => h.trait!=='lamplit' && raise(S,'e',i,1,ev,'candle'));
  if (settle(S)) return;
  S.p.forEach((h,i) => h.trait!=='lamplit' && raise(S,'p',i,1,ev,'candle'));
  settle(S);
}
function itemTargets(S, id) {
  const own = S.p.map((h,i)=>['p',i,h]), foe = S.e.map((h,i)=>['e',i,h]);
  return {any:[...own,...foe].filter(x=>x[2].n), own:own.filter(x=>x[2].n>1), foe:foe.filter(x=>x[2].n),
    closed:own.filter(x=>!x[2].n), none:[['n',0]]}[ITEMS[id].target].map(x=>[x[0],x[1]]);
}
function useItem(S, id, side, i, ev=[]) {
  const h = S[side] && S[side][i];
  if (id==='pin') raise(S, side, i, 1, ev, 'pin');
  if (id==='salt') { h.n = Math.max(1, h.n-2); ev.push({t:'shed', side, i, n:h.n}); }
  if (id==='thread') S.bound = i;
  if (id==='bell') S.skip = true;
  if (id==='wax') { h.n = 1; ev.push({t:'hollow', side, i}); }
  settle(S); return ev;
}
// Score for the side 'who'. Plain look-ahead; slip is the chance of a careless move.
function score(S, who) {
  const v = hs => hs.reduce((a,h) => a + (h.n ? 10 - 2.2*h.n*5/h.lim + (h.lim-5) : 0), 0);
  return (v(S.e)-v(S.p)) * (who==='e' ? 1 : -1);
}
function look(S, who, d) {
  if (S.over) return S.over===who ? 1000+d : -1000-d;
  if (!d) return score(S, who);
  const as = actions(S), mine = S.turn===who; let best = mine ? -1e9 : 1e9;
  for (const A of as.length ? as : [null]) { const T = clone(S); act(T, A); const v = look(T, who, d-1); best = mine ? Math.max(best,v) : Math.min(best,v); }
  return best;
}
function think(S, depth, slip, rnd=Math.random) {
  const as = actions(S); if (!as.length) return null;
  if (rnd() < slip) return as[Math.floor(rnd()*as.length)];
  let best = -1e9, pick = [];
  for (const A of as) { const T = clone(S); act(T, A); const v = look(T, S.turn, depth-1); if (v>best+1e-9) { best=v; pick=[A]; } else if (Math.abs(v-best)<1e-9) pick.push(A); }
  return pick[Math.floor(rnd()*pick.length)];
}
if (typeof module!=='undefined') module.exports = {foeHands,RINGS,ITEMS,FOES,newDuel,clone,live,actions,act,useItem,itemTargets,think};
