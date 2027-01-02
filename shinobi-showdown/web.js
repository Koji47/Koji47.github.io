// Runs the game on a phone screen: drawing, touch, saving. Held upright, the game is drawn sideways to use the whole screen.
{
const canvas=document.getElementById('game'),g=canvas.getContext('2d',{alpha:false}),front=document.getElementById('front'),bar=document.getElementById('bar'),go=document.getElementById('go');
const pics={},tinted=new Map(),TINTS=90;
U.Resources.sizes=ART;
let base=[1,0,0,1,0,0],ratio=1,zoom={k:1,x:0,y:0};

// ---- screen ----
function fit(){
 const w=innerWidth,h=innerHeight;ratio=Math.min(devicePixelRatio||1,2.5);
 const up=h>w;canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
 U.Screen.width=up?canvas.height:canvas.width;U.Screen.height=up?canvas.width:canvas.height;
 base=up?[0,1,-1,0,canvas.width,0]:[1,0,0,1,0,0];hold();dirty=1;
}
/** Keeps a zoomed picture from being dragged off the screen. */
function hold(){const W=U.Screen.width,H=U.Screen.height;zoom.k=Math.min(3,Math.max(1,zoom.k));zoom.x=Math.min(0,Math.max(W-W*zoom.k,zoom.x));zoom.y=Math.min(0,Math.max(H-H*zoom.k,zoom.y))}
/** Finger position to the game's own screen pixels, before zoom. */
function flat(e){const x=e.clientX*ratio,y=e.clientY*ratio;return base[0]?[x,y]:[y,canvas.width-x]}
const real=p=>new U.Vector2((p[0]-zoom.x)/zoom.k,(p[1]-zoom.y)/zoom.k);

// ---- drawing ----
function place(m){g.setTransform(1,0,0,1,0,0);g.transform(...base);g.transform(zoom.k,0,0,zoom.k,zoom.x,zoom.y);g.transform(m.a,m.b,m.c,m.d,m.e,m.f)}
const byte=v=>Math.round(Math.min(1,Math.max(0,v))*255);
function paint(path,r,gr,b){
 const q=path.startsWith('Art/Units')?v=>Math.round(v/24)*24:v=>v;   // fewer steps for the hurt flash, so the store stays small
 const key=path+','+q(r)+','+q(gr)+','+q(b);let c=tinted.get(key);
 if(c){tinted.delete(key);tinted.set(key,c);return c}
 const i=pics[path];c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');
 x.drawImage(i,0,0);x.globalCompositeOperation='multiply';x.fillStyle=`rgb(${q(r)},${q(gr)},${q(b)})`;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-in';x.drawImage(i,0,0);
 tinted.set(key,c);if(tinted.size>TINTS){const old=tinted.keys().next().value;const o=tinted.get(old);o.width=o.height=0;tinted.delete(old)}
 return c}
U.GUI.picture=(r,t,flip,c,m)=>{
 const a=Math.min(1,c.a);if(a<=.003||r.width<=0||r.height<=0)return;
 place(m);g.globalAlpha=a;const R=byte(c.r),G=byte(c.g),B=byte(c.b);
 if(!t.path){g.fillStyle=`rgb(${R},${G},${B})`;g.fillRect(r.x,r.y,r.width,r.height);return}
 const i=R+G+B>=762?pics[t.path]:paint(t.path,R,G,B);if(!i)return;
 if(flip){g.translate(r.x+r.width,r.y);g.scale(-1,1);g.drawImage(i,0,0,r.width,r.height)}else g.drawImage(i,r.x,r.y,r.width,r.height)};
// Same bend as HeroMotion.cs, in two passes on spare canvases: rows slide sideways, then columns stretch up and down.
const spare=new Map();
let slow=0,lastDraw=0;   // frame time in ms, averaged. Struggling phones get coarser pieces.
HeroMotion.Draw=(r,t,c,flip,p)=>{
 if(!t||U.Event.current.type!=7)return;const q=U.Color.op_Multiply(U.GUI.color,c),R=byte(q.r),G=byte(q.g),B=byte(q.b),i=R+G+B>=762?pics[t.path]:paint(t.path,R,G,B);if(!i||q.a<=.003)return;
 const m=U.GUI.matrix,k=Math.hypot(m.a,m.b)*zoom.k,w=Math.max(8,Math.round(r.width*k)),h=Math.max(8,Math.round(r.height*k)),pad=Math.ceil(k*(Math.abs(p.Lean)+Math.abs(p.Sway)+p.Flutter+4)),W=w+pad*2,H=h+pad*2;
 let s=spare.get(t.path+flip);if(!s){s=[0,1].map(()=>{const c=document.createElement('canvas');c.x=c.getContext('2d');return c});spare.set(t.path+flip,s);if(spare.size>34){const o=spare.keys().next().value;spare.get(o).forEach(c=>c.width=c.height=0);spare.delete(o)}}
 for(const c of s)if(c.width<W||c.height<H){c.width=Math.max(c.width,Math.ceil(W*1.15));c.height=Math.max(c.height,Math.ceil(H*1.1))}
 const[A,D]=s,a=A.x,d=D.x,ky=i.height/h,kx=i.width/w,now=performance.now(),low=slow>40,row=low?10:5,col=low?14:7;
 if(now-lastDraw>12){if(now-lastDraw<200)slow+=(now-lastDraw-slow)*.02;lastDraw=now}
 a.setTransform(1,0,0,1,0,0);a.clearRect(0,0,A.width,A.height);if(flip)a.setTransform(-1,0,0,1,W,0);
 for(let y=0;y<h;y+=row){const n=Math.min(row,h-y),x=HeroMotion.Across(p,1-(y+n/2)/h)*k;a.drawImage(i,0,y*ky,i.width,n*ky,pad+(flip?-x:x),pad+y,w,n)}
 d.clearRect(0,0,D.width,D.height);
 // The lift is not the same all the way up, so each column is drawn in four pieces.
 const U4=[1,.7,.45,.2,0];
 for(let x=0;x<W;x+=col){const n=Math.min(col,W-x),v=Math.max(-1.2,Math.min(1.2,2*(x+n/2-pad)/w-1));let y0=pad-HeroMotion.Up(p,1,v)*k;d.drawImage(A,x,0,n,pad+1,x,Math.round(y0)-pad,n,pad+1);
  for(let j=0;j<4;j++){const s0=pad+(1-U4[j])*h,s1=pad+(1-U4[j+1])*h,y1=pad+(1-U4[j+1])*h-HeroMotion.Up(p,U4[j+1],v)*k,a0=Math.round(y0),a1=Math.round(y1);if(a1>a0)d.drawImage(A,x,s0,n,s1-s0,x,a0,n,a1-a0);y0=y1}}
 place(m);g.globalAlpha=Math.min(1,q.a);g.drawImage(D,0,0,W,H,r.x-pad/k,r.y-pad/k,W/k,H/k)};
const up={};   // letter height above the line, per font, for size 1
const wide=new Map();
function measure(s,font){const k=font+s;let w=wide.get(k);if(w===undefined){g.font=font;w=g.measureText(s).width;if(wide.size>4000)wide.clear();wide.set(k,w)}return w}
U.GUI.measure=(s,st)=>measure(s,st.fontSize+'px '+st.font.family);
U.GUI.text=(r,s,st,c,m)=>{
 const a=Math.min(1,c.a);if(a<=.003||!s)return;
 const size=st.fontSize,fam=st.font.family,font=size+'px '+fam,line=size*1.24;place(m);g.globalAlpha=a;g.font=font;g.fillStyle=`rgb(${byte(c.r)},${byte(c.g)},${byte(c.b)})`;
 up[fam]??=(()=>{g.font='100px '+fam;const v=g.measureText('H').fontBoundingBoxAscent/100;g.font=font;return v})();
 const paint=[];   // where the colour changes, from <color=#...> tags
 if(s.includes('<color'))s=s.split(/(<color=#\w+>|<\/color>)/).reduce((o,t)=>{if(t.startsWith('<color=')){paint.push([o.length,t.slice(7,-1)]);return o}if(t=='</color>'){paint.push([o.length,null]);return o}return o+t},'');
 const plain=g.fillStyle;let rows=s.split('\n');
 if(st.wordWrap)rows=rows.flatMap(p=>{const o=[];let cur='';for(const w of p.split(' ')){const t=cur?cur+' '+w:w;if(cur&&measure(t,font)>r.width){o.push(cur);cur=w}else cur=t}o.push(cur);return o});
 g.font=font;const col=st.alignment%3,row=Math.floor(st.alignment/3),all=rows.length*line,top=r.y+(r.height-all)*row/2;
 let at=0;
 rows.forEach((t,i)=>{const w=col?measure(t,font):0,y=top+i*line+up[fam]*size;let x=r.x+(r.width-w)*col/2;g.font=font;
  if(!paint.length){g.fillText(t,x,y);return}
  const end=at+t.length,cuts=[at,...paint.map(q=>q[0]).filter(q=>q>at&&q<end),end];   // a row break always stands for one letter, so 'at' keeps count
  for(let k=0;k+1<cuts.length;k++){const part=s.slice(cuts[k],cuts[k+1]),now=paint.filter(q=>q[0]<=cuts[k]).pop();g.font=font;g.fillStyle=now?.[1]??plain;g.fillText(part,x,y);x+=measure(part,font)}
  at=end+1})};

// ---- the game loop ----
let root,flow,shop,dirty=0,last=0,wake=0,seen=null;
const ev=U.Event.current,started=new Set();
const live=()=>root.C.filter(c=>c.enabled);
function gui(type){ev.type=type;for(const c of live()){U.GUI.matrix=U.Matrix4x4.identity;U.GUI.color=new U.Color(1,1,1,1);c.OnGUI?.()}}
function frame(now){
 requestAnimationFrame(frame);
 const dt=Math.min(.1,(now-last)/1000);
 const busy=!shop.enabled||shop.viewer?.enabled||now<wake||dirty;
 if(!busy&&now-last<120||document.hidden)return;   // the shop hardly moves: save the battery
 last=now;dirty=0;U.Time.deltaTime=dt;U.Time.time+=dt;
 for(const c of live())if(!started.has(c)){started.add(c);c.Start?.()}
 for(const c of live())c.Update?.();
 const page=shop.enabled?(shop.viewer?.enabled?'fight':'shop'):'menu';if(page!=seen){seen=page;zoom={k:1,x:0,y:0}}
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#14111c';g.fillRect(0,0,canvas.width,canvas.height);gui(7);
}

// ---- touch: tap to press, two fingers to zoom, drag to look around while zoomed ----
const fingers=new Map();let from=null,mode='';
const send=(type,p)=>{ev.screen=p;gui(type);dirty=1};
for(const n of['pointerdown','pointermove'])canvas.addEventListener(n,e=>{InkUi.Touch=e.pointerType!='mouse'});   // the shop asks a finger to press twice, and a mouse once
canvas.addEventListener('pointerdown',e=>{e.preventDefault();try{canvas.setPointerCapture(e.pointerId)}catch{}wake=performance.now()+700;fingers.set(e.pointerId,flat(e));
 if(fingers.size==1){from=flat(e);mode='tap';U.press=real(from);U.GUIUtility.hotControl=-1;send(0,U.press)}
 else if(fingers.size==2){drop();mode='zoom'}});
canvas.addEventListener('pointermove',e=>{if(!fingers.has(e.pointerId)){return}wake=performance.now()+700;const was=fingers.get(e.pointerId),p=flat(e);
 if(mode=='zoom'&&fingers.size==2){const o=[...fingers].find(f=>f[0]!=e.pointerId)[1],d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),mid=a=>[(a[0]+o[0])/2,(a[1]+o[1])/2],k0=zoom.k,m0=mid(was),m1=mid(p);
  zoom.k=Math.min(3,Math.max(1,zoom.k*d(p,o)/Math.max(1,d(was,o))));const f=zoom.k/k0;zoom.x=m1[0]-(m0[0]-zoom.x)*f;zoom.y=m1[1]-(m0[1]-zoom.y)*f;hold();dirty=1}
 fingers.set(e.pointerId,p);
 if(mode=='tap'){if(U.GUIUtility.hotControl>0)send(3,real(p));else if(zoom.k>1.02&&Math.hypot(p[0]-from[0],p[1]-from[1])>12*ratio){drop();mode='pan'}else{ev.screen=real(p);dirty=1}}
 else if(mode=='pan'){zoom.x+=p[0]-was[0];zoom.y+=p[1]-was[1];hold();dirty=1}});
function drop(){U.GUIUtility.hotControl=0;U.press=null;ev.screen=new U.Vector2(-9999,-9999)}
function lift(e){if(!fingers.delete(e.pointerId))return;if(mode=='tap'){if(e.type=='pointerup'){const p=real(flat(e));send(1,p);U.GUIUtility.hotControl=0;U.press=null}else drop()}if(!fingers.size)mode='';else if(mode=='zoom')mode='rest';wake=performance.now()+700;dirty=1}
canvas.addEventListener('pointerup',lift);canvas.addEventListener('pointercancel',lift);
for(const n of['touchstart','touchmove','gesturestart','contextmenu','dblclick'])canvas.addEventListener(n,e=>e.preventDefault(),{passive:false});
canvas.addEventListener('pointermove',e=>{if(e.pointerType=='mouse'&&!fingers.size){ev.screen=real(flat(e));wake=performance.now()+300}});

canvas.addEventListener('wheel',e=>{e.preventDefault();ev.delta=new U.Vector2(0,Math.max(-12,Math.min(12,e.deltaY/(e.deltaMode?1:33))));send(6,real(flat(e)))},{passive:false});

// ---- saving: a run is its seed plus every choice made, so it can be played back to the same point ----
const KEY='ss_run',ACTS=['PickHero','SellUnit','Swap','JoinFaction','StayWithFaction','Reroll','BuyItem','TakeReward','EndDay','ChooseEvent','LearnGift','SeeFinalBoss','CallFaction'];
let save=null,quiet=false;
ACTS.forEach((n,i)=>{const f=RunState.prototype[n];RunState.prototype[n]=function(...a){const r=f.apply(this,a);if(!quiet&&save&&this===shop.run&&(r==null||r.Ok!==false)){save.acts.push([i,...a]);keep()}return r}});
const keep=()=>store.set(KEY,shop.run&&shop.run.Status==0?JSON.stringify(save):'');
const begin=ShopScreen.prototype.NewRun;ShopScreen.prototype.NewRun=function(){begin.call(this);save={v:RULES,seed:String(this.seed),mode:this.mode,rating:this.startRating,twist:this.twist?.Name??null,acts:[]};keep()};
function restore(){try{const s=JSON.parse(store.get(KEY)||'null');if(!s||s.v!=RULES)return;
 const tw=s.twist?Twists.All().find(t=>t.Name==s.twist):null;
  quiet=true;const run=new RunState(BigInt(s.seed),s.mode==1?Ranked.ModsFor(s.rating):tw.Mods);for(const[i,...a]of s.acts){const r=run[ACTS[i]](...a);if(r&&r.Ok===false){quiet=false;return}}   // no longer fits the rules, so start fresh
  if(run.Status!=0)return;Object.assign(shop,{run,mode:s.mode,twist:tw,startRating:s.rating,seed:BigInt(s.seed),message:'Welcome back! Your team is ready.'});save=s}catch(e){console.warn('No saved run',e)}finally{quiet=false}}

// ---- start ----
const STAMP=new URL(document.querySelector('script[src^="web.js"]').src).search||'?v=0';
async function load(){
 const files=[...new Set(Object.values(ART).map(a=>a[2]))];let done=0;
 const one=async f=>{const i=new Image(),src='art/'+f+'.webp'+STAMP;i.src=src;for(let t=0;;t++){try{await i.decode();break}catch(e){if(t>2)throw new Error('Could not load '+f);await new Promise(r=>setTimeout(r,600*(t+1)));i.src=src+'&try='+t}}
  for(const n in ART){const[,,s,x,y,w,h]=ART[n];if(s!=f)continue;if(f.startsWith('sheet')){const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,x,y,w,h,0,0,w,h);pics[n]=c}else pics[n]=i}
  bar.style.width=100*++done/files.length+'%'};
 await Promise.all(files.map(one).concat(['ShowdownBrush','ShowdownNumbers','ShowdownText','ShowdownTextBold'].map(f=>document.fonts.load('20px '+f))));
}
function start(){front.remove();last=performance.now();requestAnimationFrame(frame)}
fit();addEventListener('resize',fit);
root=new U.GameObject();flow=root.AddComponent(GameFlow);shop=flow.shop;restore();
window.game={root,flow,shop,zoom:()=>zoom};
load().then(()=>{go.disabled=false;go.textContent='Tap to play';go.onclick=start;document.body.classList.add('ready')},e=>{go.textContent='Could not load. Check your connection and reopen.'});
}
