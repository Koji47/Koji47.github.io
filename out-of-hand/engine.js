// Duel rules, opponents and AI. No drawing in here, so it can be ported to any engine or run in Node.
// A hand is {n, lim, rings, trait, used}: n fingers up (0 = out), it goes out on reaching lim.
// rings[k] sits on the finger that goes up at count k+1, and is awake while that finger is up. Rings stack.
const RINGS = {
  hammer: {name:'Hammer', color:'#e0562f', text:'Strikes for 1 more.'},
  ember:  {name:'Ember',  color:'#ff9d3c', text:'Strikes for 1 more for every other ring awake on this hand.'},
  fork:   {name:'Fork',   color:'#e7c94b', text:'Striking also adds 1 to each of their other open hands.'},
  chain:  {name:'Chain',  color:'#9fb4c4', text:'When a strike from this hand puts a hand out, go again.'},
  swift:  {name:'Swift',  color:'#f2f0e6', text:'Once a duel: after striking, go again.', once:true},
  leech:  {name:'Leech',  color:'#b04a8f', text:'After striking, this hand sheds 1 finger, down to 1.'},
  ward:   {name:'Ward',   color:'#5fb4d8', text:'Strikes on this hand land for 1 less, but for at least 1.'},
  thorn:  {name:'Thorn',  color:'#8fae4a', text:'Whoever strikes this hand gains 1 finger.'},
  spite:  {name:'Spite',  color:'#7d6bd6', text:'Once a duel: if this hand is struck out, the striking hand goes out too.', once:true},
  hollow: {name:'Hollow', color:'#c9a98a', text:'Once a duel: when this hand should go out, it returns to 1.', once:true},
};
const ITEMS = {
  pin:    {name:'Bone pin',   text:'Add 1 finger to any open hand.', target:'any'},
  salt:   {name:'Salt',       text:'Take 2 fingers off one of your hands, down to 1.', target:'own'},
  thread: {name:'Red thread', text:'Tie an opposing hand. It cannot strike on their next turn.', target:'foe'},
  bell:   {name:'Cracked bell', text:'They lose their next turn.', target:'none'},
  wax:    {name:'Wax finger', text:'Reopen one of your hands that is out, at 1.', target:'closed'},
};
// Traits belong to a whole hand and travel with it when hands are traded.
const TRAITS = {
  lamplit: {name:'Lamplit', text:'The candle passes over this hand.'},
  nettle:  {name:'Nettled', text:'Whoever strikes this hand gains 1 finger.'},
  hasty:   {name:'Hasty',   text:'Every third strike from this hand, go again.'},
};
// Charms are the player's only, and last the whole run.
const CHARMS = {
  hound: {name:'Bloodhound',  text:'When your strike puts a hand out, go again.'},
  clap:  {name:'Thunderclap', text:'Splitting also adds 1 finger to every open hand of theirs.'},
  palm:  {name:'Open palm',   text:'Your first split each round doesn’t use your turn.'},
  echo:  {name:'Echo',        text:'Every third strike you make counts double.'},
  left:  {name:'Sinister',    text:'Your left hand strikes for 1 more.'},
  wick:  {name:'Candle-eater', text:'When the candle adds fingers, it skips your hands and adds 2 to theirs.'},
  wind:  {name:'Second wind', text:'Once a duel: when all your hands are out, your left hand reopens at 1.'},
  home:  {name:'Homecoming',  text:'Once your fingers have changed, bring your left and right hands back to 1 to win the duel.'},
};
// House rules bend the game for both sides. Sitting at such a table pays a charm.
const HOUSE = {
  wrap:  {name:'Round and round', text:'Only an exact hit puts a hand out. Go over, and the count wraps round.'},
  heavy: {name:'Heavy hands', text:'Every strike lands for 1 more.'},
  short: {name:'Short wick', text:'The candle burns out every 2 rounds.'},
  twice: {name:'Double deal', text:'Everyone takes two actions a turn.'},
  blood: {name:'Blood price', text:'A strike that puts a hand out adds 1 finger to the hand that struck.'},
  deep:  {name:'Deep end', text:'Every hand starts on 2.'},
  turn:  {name:'Turntable', text:'A burnt-out candle adds no fingers. Left and right hands swap counts across the table instead.'},
};
const FOES = {
  moth:   {name:'The Lamplighter', rule:'Plays it straight, and not very well.', hands:[1,1], gives:'lamplit', depth:1, slip:.75},
  mason:  {name:'The Mason', rule:'Six fingers on each hand, so his close at 6.', hands:[1,1], lim:6, depth:1, slip:.3},
  hare:   {name:'The Hare', rule:'Takes two turns in a row every third turn.', hands:[1,1], hasty:3, gives:'hasty', depth:2, slip:.3},
  nun:    {name:'The Nettle Nun', rule:'Striking her stings: your hand gains 1.', hands:[1,1], trait:'nettle', depth:2, slip:.25},
  eel:    {name:'The Eel-Wife', rule:'Three hands, but they close at 4.', hands:[1,1,1], lim:4, depth:2, slip:.1},
  magpie: {name:'The Magpie', rule:'Wears stolen rings.', hands:[1,1], depth:2, slip:.1, rings:[['hammer',null,'ward'],['thorn','leech','hollow']]},
  heron:  {name:'The Heron', rule:'Keeps the house.', hands:[1,1], depth:2, slip:.1, rings:[['ward',null,null,'spite'],['hammer']]},
  heron2: {name:'The Heron, standing', rule:'A third hand, a faster candle, and a ring of yours.', hands:[1,1,1], depth:2, slip:.1, clock:4, rings:[['ward'],['hammer','chain'],['thorn']]},
};
const CLOCK = 6;
const mkHand = (n, lim, rings, trait, from) => ({n, lim, rings:(rings||[]).slice(), trait, from, used:{}});
// The hands a guest can trade away, as the player would own them. extra: rings dealt to this guest for this run.
const foeHands = (foe, extra) => { const f = FOES[foe], R = extra || f.rings; return f.hands.map((_,i) => ({lim:f.lim||5, rings:((R&&R[i])||[]).slice(), trait:f.trait||f.gives, from:foe})); };
function newDuel(pHands, foe, {charms=[], rule=null, rings=null}={}) {
  const f = FOES[foe], R = rings || f.rings, n0 = rule==='deep' ? 2 : 1, clock = rule==='short' ? 2 : f.clock||CLOCK;
  return {foe, rule, charms, home:charms.includes('home'), moved:n0!==1, p:pHands.map(h => mkHand(n0, h.lim, h.rings, h.trait, h.from)),
    e:f.hands.map((_,i) => mkHand(n0, f.lim||5, R && R[i], f.trait)),
    turn:'p', clock, clockMax:clock, eTurns:0, again:false, acts:1, strikes:0, splitFree:true, windUsed:false, offered:false, skip:false, bound:-1, over:null};
}
const clone = S => { const c = h => ({n:h.n, lim:h.lim, rings:h.rings, trait:h.trait, from:h.from, used:{...h.used}});
  return {...S, p:S.p.map(c), e:S.e.map(c)}; };
// Finger slots of the rings awake on a hand.
const awake = h => h.n>0 && h.n<h.lim ? h.rings.map((r,k) => k).filter(k => h.rings[k] && k<h.n && !(RINGS[h.rings[k]].once && h.used[k])) : [];
const count = (h, r) => awake(h).filter(k => h.rings[k]===r).length;
const spend1 = (h, r) => { const k = awake(h).find(k => h.rings[k]===r); if (k===undefined) return false; h.used[k] = 1; return true; };
const other = s => s==='p' ? 'e' : 'p';
// With three hands, the middle one is the extra: it strikes and is struck, but never splits and doesn't count for homecoming.
const isThird = (hs, i) => hs.length===3 && i===1;
const own = hs => hs.filter((_,i) => !isThird(hs,i));
const open = hs => hs.some(h => h.n>0);

// Add d fingers and settle a hand that fills up. Returns true when it really went out.
function raise(S, side, i, d, ev, why) {
  const h = S[side][i]; if (!h.n) return false;
  const before = clone({p:[h],e:[]}).p[0], sum = h.n+d; let out = sum >= h.lim;
  h.n = sum;
  if (S.rule==='wrap' && sum > h.lim) { h.n = sum % h.lim; out = h.n===0; if (out) h.n = h.lim; }
  ev.push({t:'raise', side, i, d, n:Math.min(h.n,h.lim), why, wrap:!out && sum>h.lim});
  if (!out) return false;
  if (spend1(before,'hollow')) { h.used = before.used; h.n = 1; ev.push({t:'hollow', side, i}); return false; }
  h.n = 0; ev.push({t:'close', side, i, why}); return true;
}
// What a strike from this hand is worth, before the other hand's ward.
function power(S, side, from) {
  const a = S[side][from], aw = awake(a); let p = a.n + count(a,'hammer') + count(a,'ember')*(aw.length-1) + (S.rule==='heavy'?1:0);
  if (side==='p') { if (from===0 && S.charms.includes('left')) p++; if (S.charms.includes('echo') && S.strikes%3===2) p *= 2; }
  return p;
}
function strike(S, side, from, to, ev) {
  const foe = other(side), a = S[side][from], pow = power(S, side, from), fork = count(a,'fork'), chain = count(a,'chain'), leech = count(a,'leech');
  const fired = awake(a).map(k => a.rings[k]).filter(r => ['hammer','ember','fork','leech'].includes(r));
  ev.push({t:'strike', side, from, to, pow, rings:fired, echo:side==='p' && S.charms.includes('echo') && S.strikes%3===2});
  if (side==='p') S.strikes++;
  const swift = awake(a).find(k => a.rings[k]==='swift'); // as the strike lands, before the count changes
  let back = 0, spite = false, outs = 0;
  const hit = (i, d, full) => {
    const h = S[foe][i], was = clone({p:[h],e:[]}).p[0];
    const shut = raise(S, foe, i, full ? Math.max(1, d-count(was,'ward')) : d, ev, 'strike');
    if (full) back += count(was,'thorn') + (was.trait==='nettle' ? 1 : 0); // a Fork's extra finger is not a strike on that hand
    if (shut) { outs++; if (full && count(was,'spite')) { spend1(h,'spite'); spite = true; } }
  };
  hit(to, pow, true);
  if (fork) S[foe].forEach((h,i) => { if (i!==to && h.n) hit(i, fork, false); });
  if (outs) { if (chain || side==='p' && S.charms.includes('hound')) S.again = true; if (S.rule==='blood') back++; }
  // One extra turn at a time: a ready Hasty hand or Swift ring waits if something else already gave this one.
  if (a.trait==='hasty') { const n = (a.used.strikes||0)+1; if (n<3) a.used.strikes = n; else if (!S.again) { S.again = true; a.used.strikes = 0; } }
  if (swift!==undefined && !S.again) { a.used[swift] = 1; S.again = true; ev.push({t:'swift', side, i:from}); }
  if (leech && a.n>1) { a.n = Math.max(1, a.n-leech); ev.push({t:'shed', side, i:from, n:a.n}); }
  if (spite) { if (spend1(a,'hollow')) { a.n = 1; ev.push({t:'hollow', side, i:from}); } else { a.n = 0; ev.push({t:'close', side, i:from, why:'spite'}); } }
  else if (back) raise(S, side, from, back, ev, 'sting');
}
// What the player's strike will really do, in words. Uses the rules themselves, so it can't drift from them.
function forecast(S, from, to) {
  const T = clone(S); T.again = false; strike(T, 'p', from, to, []); const wind = T.windUsed; settle(T, []);
  const g = T.e[to], a = T.p[from], w = [g.n ? 'Becomes '+g.n : 'Out'], more = T.e.filter((h,k) => k!==to && !h.n && S.e[k].n).length;
  if (more) w.push(more>1 ? 'others out too' : 'other out too');
  if (T.windUsed!==wind) w.push('second wind'); else if (!a.n) w.push('yours out'); else if (a.n!==S.p[from].n) w.push(`yours to ${a.n}`);
  if (T.over) w.push(T.over==='p' ? 'you win' : 'you lose'); else if (T.again) w.push('go again');
  return {text:w.join(', '), kill:!g.n && T.over!=='e', again:!T.over && T.again, over:T.over, n:g.n, mine:a.n};
}
function actions(S) {
  const side = S.turn, me = S[side], foe = S[other(side)], out = [];
  me.forEach((h,i) => { if (h.n && !(side==='e' && S.bound===i)) foe.forEach((g,j) => { if (g.n) out.push({t:'tap', from:i, to:j}); }); });
  me.forEach((a,i) => me.forEach((b,j) => { if (i!==j && !isThird(me,i) && !isThird(me,j)) for (let k=1; k<a.n && b.n+k<b.lim; k++) out.push({t:'split', a:i, b:j, k}); }));
  return out;
}
function settle(S, ev=[]) {
  if (S.over) return S.over;
  if (open(S.e) && !open(S.p) && S.charms.includes('wind') && !S.windUsed) { S.windUsed = true; S.p[0].n = 1; ev.push({t:'wind', side:'p', i:0}); }
  S.over = !open(S.e) ? 'p' : !open(S.p) ? 'e' : null;
  if (!S.over) { if (own(S.p).some(h => h.n!==1)) S.moved = true; else if (S.home && S.moved) { S.over = 'p'; S.cameHome = true; } }
  return S.over;
}
function act(S, A, ev=[]) {
  const side = S.turn;
  S.again = false;
  if (A && A.t==='tap') strike(S, side, A.from, A.to, ev);
  if (A && A.t==='split') {
    S[side][A.a].n -= A.k; S[side][A.b].n += A.k; ev.push({t:'split', side, a:A.a, b:A.b, na:S[side][A.a].n, nb:S[side][A.b].n});
    if (side==='p' && S.charms.includes('clap')) { ev.push({t:'clap'}); S.e.forEach((h,i) => raise(S,'e',i,1,ev,'clap')); }
    if (side==='p' && S.charms.includes('palm') && S.splitFree) { S.splitFree = false; S.again = true; }
  }
  if (settle(S, ev)) return ev;
  if (S.again) { ev.push({t:'again', side}); return ev; }
  if (--S.acts > 0) return ev;
  const deal = S.rule==='twice' ? 2 : 1;
  if (side==='p') {
    S.turn = 'e'; S.acts = deal;
    if (S.skip) { S.skip = false; ev.push({t:'skip'}); endRound(S, ev); }
  } else {
    S.eTurns++;
    const f = FOES[S.foe];
    if (f.hasty && S.eTurns % (f.hasty+1) === f.hasty) { S.acts = deal; ev.push({t:'again', side}); return ev; }
    endRound(S, ev);
  }
  return ev;
}
function endRound(S, ev) {
  S.turn = 'p'; S.acts = S.rule==='twice' ? 2 : 1; S.bound = -1; S.splitFree = true;
  if (--S.clock > 0) return;
  S.clock = S.clockMax; ev.push({t:'candle', turn:S.rule==='turn'});
  if (S.rule==='turn') {
    const P = own(S.p), E = own(S.e);
    P.forEach((h,i) => { const g = E[i], a = h.n, b = g.n; h.n = Math.min(b, h.lim-1); g.n = Math.min(a, g.lim-1); });
    ev.push({t:'sync', p:S.p.map(h=>h.n), e:S.e.map(h=>h.n)}); settle(S, ev); return;
  }
  const eats = S.charms.includes('wick');
  S.e.forEach((h,i) => h.trait!=='lamplit' && raise(S,'e',i,eats?2:1,ev,'candle'));
  if (settle(S, ev)) return;
  if (!eats) S.p.forEach((h,i) => h.trait!=='lamplit' && raise(S,'p',i,1,ev,'candle'));
  settle(S, ev);
}
// Once a duel, the player can give up a finger for good: one of their hands goes out at once, whatever it wears.
const canOffer = S => S.offered ? [] : S.p.map((h,i) => i).filter(i => S.p[i].lim>3);
function loseFinger(h) { h.lim--; h.rings = h.rings.slice(0, h.lim-1); }
function offer(S, i, j, ev=[]) {
  S.offered = true; const h = S.p[i]; loseFinger(h); if (h.n>=h.lim) h.n = h.lim-1;
  S.e[j].n = 0; ev.push({t:'close', side:'e', i:j, why:'offer'}); settle(S, ev); return ev;
}
function itemTargets(S, id) {
  const mine = S.p.map((h,i)=>['p',i,h]), foe = S.e.map((h,i)=>['e',i,h]);
  return {any:[...mine,...foe].filter(x=>x[2].n), own:mine.filter(x=>x[2].n>1), foe:foe.filter(x=>x[2].n),
    closed:mine.filter(x=>!x[2].n), none:[['n',0]]}[ITEMS[id].target].map(x=>[x[0],x[1]]);
}
function useItem(S, id, side, i, ev=[]) {
  const h = S[side] && S[side][i];
  if (id==='pin') raise(S, side, i, 1, ev, 'pin');
  if (id==='salt') { h.n = Math.max(1, h.n-2); ev.push({t:'shed', side, i, n:h.n}); }
  if (id==='thread') S.bound = i;
  if (id==='bell') S.skip = true;
  if (id==='wax') { h.n = 1; ev.push({t:'hollow', side, i}); }
  settle(S, ev); return ev;
}

// ---- the run: which tables are on offer
const ROUTE = ['duel','stop','duel','stop','duel','stop','duel','stop','boss','boss'];
const pickN = (a,n) => a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).slice(0,n).map(x=>x[1]);
// Two tables each time: a plain one, and one with a house rule that also pays a charm.
function tables(step, met=[]) {
  if (step===0) return [{foe:'moth'}]; if (step===8) return [{foe:'heron'}]; if (step===9) return [{foe:'heron2'}];
  const pool = (step===2 ? ['mason','hare','nun'] : ['mason','hare','nun','eel','magpie']).filter(f => !met.includes(f)), foes = pickN(pool, 2), rings = Object.keys(RINGS);
  return foes.map((foe,i) => { const t = {foe, rule:i ? pickN(Object.keys(HOUSE),1)[0] : null}, k = step/2-1; // later guests arrive wearing rings
    if (k && foe!=='magpie') { const R = FOES[foe].hands.map(() => []); pickN(R.map((_,x)=>x), k).forEach((x,n) => { R[x][n%2] = pickN(rings,1)[0]; for (let y=0;y<R[x].length;y++) R[x][y] = R[x][y]||null; }); t.rings = R; } return t; });
}
// The standing Heron puts on one of the player's rings for the last duel.
function steal(S, ev=[]) {
  const all = []; S.p.forEach((h,i) => h.rings.forEach((r,k) => r && all.push([i,k,r]))); if (!all.length) return null;
  const [i,k,r] = pickN(all,1)[0]; S.p[i].rings[k] = null; const g = S.e[2].rings; g[1] = r; return {i,k,r};
}

// Score for the side 'who'. Plain look-ahead; slip is the chance of a careless move.
function score(S, who) {
  const v = hs => hs.reduce((a,h) => a + (h.n ? 10 - 2.2*h.n*5/h.lim + (h.lim-5) + awake(h).length*.6 : 0), 0);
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
if (typeof module!=='undefined') module.exports = {foeHands,RINGS,ITEMS,FOES,CHARMS,HOUSE,ROUTE,TRAITS,newDuel,clone,awake,actions,act,useItem,itemTargets,think,offer,canOffer,loseFinger,tables,steal,strike,forecast,power,HOUSE,CLOCK};
