// The table, hands and opponents, all built from simple shapes in three.js.
// Drawn small, then dithered to a few shades and scaled up, for the grainy look.
const Scene = (() => {
  const T = THREE; T.ColorManagement.enabled = true;
  const V = (x,y,z) => new T.Vector3(x,y,z);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('view');
  const renderer = new T.WebGLRenderer({canvas, antialias:false, powerPreference:'high-performance'});
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.BasicShadowMap;
  const scene = new T.Scene(); scene.background = new T.Color('#12060c'); scene.fog = new T.Fog('#12060c', 9, 19);
  const cam = new T.PerspectiveCamera(45, 1, .1, 60);
  const mat = (c, o={}) => new T.MeshStandardMaterial({color:c, roughness:.8, flatShading:true, ...o});
  const mesh = (g, m, x=0, y=0, z=0) => { const o = new T.Mesh(g, m); o.position.set(x,y,z); o.castShadow = o.receiveShadow = true; return o; };

  // post pass: gamma, ordered dither, vignette
  let rt = new T.WebGLRenderTarget(4,4,{minFilter:T.NearestFilter, magFilter:T.NearestFilter, type:T.HalfFloatType});
  const post = new T.Mesh(new T.PlaneGeometry(2,2), new T.ShaderMaterial({depthTest:false, uniforms:{t:{value:null}, hurt:{value:0}},
    vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`uniform sampler2D t;uniform float hurt;varying vec2 u;
      float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}
      float b8(vec2 a){return (b2(a*.25)*.25+b2(a*.5))*.25+b2(a);}
      void main(){vec3 c=texture2D(t,u).rgb;c*=.62;c=c/(1.+dot(c,vec3(.3,.5,.2))*.75);c=pow(max(c,0.),vec3(1./2.2));
      vec2 q=u-.5;c*=1.-dot(q,q)*.9;c=mix(c,vec3(.75,.05,.08),hurt*dot(q,q)*1.6);
      c=floor(c*14.+b8(gl_FragCoord.xy))/14.;gl_FragColor=vec4(c,1.);}`}));
  const postScene = new T.Scene(); postScene.add(post); const postCam = new T.OrthographicCamera(-1,1,1,-1,0,1);
  post.frustumCulled = false;

  // room
  scene.add(new T.HemisphereLight('#8a6a9a', '#3a0d12', .3));
  const rim = new T.DirectionalLight('#ff8a6a', .35); rim.position.set(-4,5,-7); scene.add(rim);
  const fill = new T.PointLight('#ffd9c0', .42, 12); fill.position.set(0,4.2,4.5); scene.add(fill);
  const table = new T.Group(); scene.add(table);
  for (let i=0;i<7;i++) table.add(mesh(new T.BoxGeometry(11,.3,1.02), mat(['#8c1f24','#7d1a20','#94262a'][i%3], {roughness:.45}), 0, -.16-(i%2)*.012, -3.1+i*1.04));
  table.add(mesh(new T.BoxGeometry(11.2,.5,.2), mat('#5c1016'), 0,-.2,3.75), mesh(new T.BoxGeometry(11.2,.5,.2), mat('#5c1016'), 0,-.2,-3.7));
  const ringLine = mesh(new T.RingGeometry(1.05,1.12,40), mat('#d8a890'),0,.004,.15); ringLine.rotation.x=-Math.PI/2; ringLine.castShadow=false; scene.add(ringLine);
  for (let i=0;i<9;i++) { const p = mesh(new T.BoxGeometry(.5,9,.4), mat('#2b1020'), -8+i*2, 3, -8.5-(i%2)*.6); scene.add(p); }

  // candle
  const candle = new T.Group(); candle.position.set(-3.25,0,-.55); scene.add(candle);
  const stick = mesh(new T.CylinderGeometry(.27,.32,1,9), mat('#e9dfd0', {emissive:'#1c3b3a'}));
  const dish = mesh(new T.CylinderGeometry(.62,.45,.12,12), mat('#3a2a30',{metalness:.5}),0,.06,0);
  const flame = new T.Mesh(new T.ConeGeometry(.13,.46,7), new T.MeshBasicMaterial({color:new T.Color('#8ff5e2').multiplyScalar(4)}));
  const glow = new T.PointLight('#a8f5e6', 2.4, 15, 1.7); glow.castShadow = true; glow.shadow.mapSize.set(512,512); glow.shadow.bias=-.004; glow.shadow.camera.near=.3;
  candle.add(stick, dish, flame, glow);
  let wick = 1, wickTo = 1;

  // ---- set dressing. Everything sits clear of the hands; the room pieces cast no shadows, to stay cheap.
  const put = (o,x,y,z,ry=0) => { o.position.set(x,y,z); o.rotation.y = ry; scene.add(o); return o; };
  const grp = (...k) => { const g = new T.Group(); g.add(...k); return g; };
  const lathe = (pts, m, n=10) => mesh(new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), n), m);
  const brass = mat('#a8763a', {metalness:.45, roughness:.4}), clay = mat('#35505a', {roughness:.35}), bone = mat('#d9ccb4'), wood = mat('#3d1a1c'), iron = mat('#2a2228', {metalness:.4, roughness:.5});
  { // teapot and cups
    const pot = grp(lathe([[0,0],[.34,0],[.5,.2],[.5,.38],[.34,.6],[.14,.66],[0,.68]], clay), mesh(new T.SphereGeometry(.07,6,5), brass,0,.74,0));
    const spout = mesh(new T.CylinderGeometry(.05,.1,.48,6), clay, -.56,.42,0); spout.rotation.z = .75; const grip = mesh(new T.TorusGeometry(.3,.035,5,12,Math.PI), brass, 0,.58,0); pot.add(spout, grip);
    put(pot, 3.35,0,-1.5,.5);
    const cup = () => grp(lathe([[0,0],[.13,0],[.21,.26],[.18,.26],[.11,.06],[0,.06]], clay, 9), mesh(new T.CylinderGeometry(.16,.16,.02,9), mat('#5a2a1a',{roughness:.2}), 0,.19,0));
    put(cup(), 2.75,0,-.75); const c2 = put(cup(), 4.15,.18,-.7,.4); c2.rotation.z = Math.PI/2;
  }
  { // ledger with a quill, and a dish of rings already won
    const book = grp(mesh(new T.BoxGeometry(1.15,.1,.85), wood,0,.05,0), mesh(new T.BoxGeometry(.52,.07,.78), bone,-.27,.13,0), mesh(new T.BoxGeometry(.52,.07,.78), bone,.27,.13,0));
    for (let i=0;i<5;i++) for (const s of [-.27,.27]) for (let k=0;k<4;k++) if ((i*3+k+(s>0?1:0))%5) book.add(mesh(new T.BoxGeometry(.02,.01,.09), iron, s-.15+k*.08, .17, -.28+i*.14));
    const q = mesh(new T.ConeGeometry(.06,.85,4), mat('#d8dfe2'), .5,.36,-.1); q.rotation.set(.5,0,-1); book.add(q); put(book, 3.75,0,.75,-.28);
    const dishR = grp(lathe([[0,0],[.3,0],[.42,.12],[.38,.12],[.27,.04],[0,.04]], brass));
    ['#e0562f','#5fb4d8','#e7c94b','#8fae4a','#7d6bd6'].forEach((c,i) => { const t = mesh(new T.TorusGeometry(.1,.032,5,10), mat(c,{emissive:c,emissiveIntensity:.15}), Math.cos(i*2.5)*.15, .08+i*.022, Math.sin(i*2.5)*.15); t.rotation.set(Math.PI/2+.25*(i%3-1), .2*(i%2), 0); dishR.add(t); });
    put(dishR, -4.55,0,-1.75);
  }
  for (let i=0;i<6;i++) { const b = mesh(new T.CylinderGeometry(.025,.045,.42,5), bone, -4.35+(i%3)*.17, .05+(i>2?.07:0), .85+(i%2)*.1); b.rotation.set(Math.PI/2, 0, .5-(i*.37)); scene.add(b); } // finger bones
  for (let i=0;i<4;i++) { const c = mesh(new T.CylinderGeometry(.16,.16,.05,9), brass, -2.5+(i===3?.42:0), .03+(i===3?0:i*.052), -2.55+(i%2)*.03); scene.add(c); }
  [[-2.35,2.9],[2.5,2.95]].forEach(([x,z]) => { for (let i=0;i<5;i++) { const t = mesh(new T.BoxGeometry(.03,.012,.34), mat('#3a0a10'), i<4 ? x+i*.1 : x+.15, .003, z); if (i===4) t.rotation.y = .95; t.castShadow = false; scene.add(t); } }); // tally marks cut in the table

  const room = new T.Group(), sway = []; scene.add(room);
  for (let i=0;i<15;i++) room.add(mesh(new T.BoxGeometry(1.5,11,.2), mat(['#2a1220','#331726','#241019'][i%3]), -10.5+i*1.5, 2.5, -9.6));
  room.add(mesh(new T.BoxGeometry(22,.45,.5), mat('#3a1a26'), 0,5.1,-8.2));
  [[-5.1,3.05],[-5.1,1.45],[5.1,3.05],[5.1,1.45]].forEach(([x,y],r) => { // shelves of jars, each keeping a finger
    room.add(mesh(new T.BoxGeometry(3.3,.12,.75), wood, x,y,-7.6)); for (const s of [-1.45,1.45]) room.add(mesh(new T.BoxGeometry(.1,.4,.6), wood, x+s,y-.25,-7.6));
    for (let i=0;i<5;i++) { const h = .5+((i*7+r*3)%4)*.11, X = x-1.25+i*.62; if ((i+r*2)%6===4) { for (let k=0;k<3;k++) room.add(mesh(new T.BoxGeometry(.13,.55-k*.06,.4), mat(['#6a2f3a','#2f4a52','#7a5a30'][k]), X-.14+k*.14, y+.34-k*.03, -7.6)); continue; }
      const glass = ['#3f7f78','#5a7f4a','#7a4a5e'][(i+r)%3]; room.add(mesh(new T.CylinderGeometry(.2,.2,h,8), mat(glass,{emissive:glass,emissiveIntensity:.55,transparent:true,opacity:.62}), X,y+.06+h/2,-7.6), mesh(new T.CylinderGeometry(.17,.17,.09,8), brass, X,y+.1+h,-7.6), mesh(new T.CapsuleGeometry(.055,h*.45,2,6), mat('#e8c9ae',{emissive:'#e8c9ae',emissiveIntensity:.35}), X,y+.1+h*.4,-7.55)); } });
  const hang = (x, z, len, o) => { const g = new T.Group(); g.position.set(x,5,z); g.add(mesh(new T.CylinderGeometry(.018,.018,len,4), iron, 0,-len/2,0)); o.position.y = -len; g.add(o); room.add(g); sway.push(g); return g; };
  const lantern = () => grp(mesh(new T.CylinderGeometry(.1,.3,.16,6), iron,0,-.06,0), mesh(new T.CylinderGeometry(.2,.24,.44,6), new T.MeshBasicMaterial({color:new T.Color('#ff8a3a').multiplyScalar(3)}),0,-.36,0), mesh(new T.CylinderGeometry(.28,.22,.1,6), iron,0,-.62,0), ...[0,1,2].map(i => mesh(new T.BoxGeometry(.04,.46,.04), iron, Math.sin(i*2.1)*.25,-.36,Math.cos(i*2.1)*.25)));
  hang(-2.95,-6.4,2.35,lantern()); hang(2.95,-6.8,1.9,lantern());
  const warm = new T.PointLight('#ff8a4a', 1.5, 7, 1.6); warm.position.set(-2.95,2.3,-6); const warm2 = warm.clone(); warm2.position.set(2.95,2.7,-6.3); room.add(warm, warm2);
  const glove = c => { const m = mat(c), g = grp(mesh(new T.BoxGeometry(.34,.4,.12), m,0,-.5,0), mesh(new T.CylinderGeometry(.13,.2,.34,7), m,0,-.16,0)); for (let i=0;i<4;i++) g.add(mesh(new T.CapsuleGeometry(.038,.24-(i===3?.08:0),2,5), m, -.13+i*.087,-.82,0)); return g; };
  [[-4,1.5,'#8a3a48'],[-1.85,1.6,'#66756a'],[1.8,1.7,'#7d664f'],[4,1.3,'#56647a']].forEach(([x,l,c]) => hang(x,-6.9,l,glove(c)));
  room.traverse(o => { o.castShadow = o.receiveShadow = false; });
  const N = 70, motes = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({color:'#bff5ea', size:.035, transparent:true, opacity:.55})), mp = new Float32Array(N*3);
  for (let i=0;i<N;i++) { mp[i*3] = (Math.random()-.5)*10; mp[i*3+1] = .3+Math.random()*4; mp[i*3+2] = -5+Math.random()*7; }
  motes.geometry.setAttribute('position', new T.BufferAttribute(mp,3)); motes.frustumCulled = false; scene.add(motes);
  function drift(t, dt) { if (calm) return; sway.forEach((g,i) => { g.rotation.z = Math.sin(t*.7+i*1.9)*.045; }); warm.intensity = 1.5+.2*Math.sin(t*7)+.1*Math.sin(t*17);
    for (let i=0;i<N;i++) { mp[i*3] += Math.sin(t*.4+i)*.0025; mp[i*3+1] += dt*.05; if (mp[i*3+1]>4.4) mp[i*3+1] = .3; } motes.geometry.attributes.position.needsUpdate = true; }

  // ---- hands
  const caps = {}; const cap = (r,l) => caps[r+'_'+l] ||= new T.CapsuleGeometry(r, l, 3, 7);
  const palmShape = new T.Shape(); { const s=palmShape,w=.46,h=.5,r=.2; s.moveTo(-w+r,-h); s.lineTo(w-r,-h); s.quadraticCurveTo(w,-h,w,-h+r); s.lineTo(w+.03,h-r); s.quadraticCurveTo(w,h,w-r,h); s.lineTo(-w+r,h); s.quadraticCurveTo(-w,h,-w-.03,h-r); s.lineTo(-w,-h+r); s.quadraticCurveTo(-w,-h,-w+r,-h); }
  const palmGeo = new T.ExtrudeGeometry(palmShape, {depth:.16, bevelEnabled:true, bevelSize:.07, bevelThickness:.08, bevelSegments:2}); palmGeo.rotateX(-Math.PI/2); palmGeo.translate(0,-.1,-.42);
  const SETS = {2:['index'], 3:['index','middle'], 4:['index','middle','ring'], 5:['index','middle','ring','pinky'], 6:['index','middle','ring','pinky','sixth']};
  const LEN = {index:.86, middle:.98, ring:.9, pinky:.68, sixth:.56};
  // m = +1 when the index finger is on the -x side. Fingers point to -z.
  function makeHand(lim, rings, skin, sleeve, m, reach) {
    const g = new T.Group(), body = new T.Group(); g.add(body);
    const sm = mat(skin), nail = mat(new T.Color(skin).lerp(new T.Color('#fff'),.35)), fingers = [];
    body.add(mesh(palmGeo, sm));
    const finger = (name, x, L, r, th) => {
      const k = new T.Group(); k.position.set(x, 0, th ? -.38 : -.94); body.add(k);
      if (th) k.rotation.y = m*.85; else k.rotation.y = -x*.16;
      const js = []; let par = k;
      [.44,.32,.24].forEach((f,i) => { const j = new T.Group(); if (i) j.position.z = -L*[.44,.32][i-1]; par.add(j);
        const s = mesh(cap(r*(1-i*.1), L*f*.72), sm, 0,0,-L*f/2); s.rotation.x = Math.PI/2; j.add(s);
        if (i===2) { const n = mesh(new T.BoxGeometry(r*1.1,.03,r*1.3), nail, 0, r*.78, -L*f*.8); j.add(n); }
        js.push(j); par = j; });
      return {k, js, c:1, to:1, th, m};
    };
    const names = SETS[lim], n6 = lim===6, xs = n6 ? [-.4,-.2,0,.2,.4] : [-.36,-.12,.12,.35];
    names.forEach((nm,i) => { const f = finger(nm, m*xs[i], LEN[nm], n6?.1:.125); fingers.push(f);
      const r = rings[i]; if (r) { const t = new T.Mesh(new T.TorusGeometry(n6?.125:.15,.05,6,12), mat(RINGS[r].color,{emissive:RINGS[r].color, emissiveIntensity:.35, metalness:.3, roughness:.4})); t.position.z=-LEN[nm]*.2; f.js[0].add(t); f.ring=t; } });
    for (let i=names.length;i<4;i++) body.add(mesh(new T.CylinderGeometry(.11,.13,.14,7).rotateX(Math.PI/2), mat('#6e1620'), m*xs[i],0,-.98));
    const th = finger('thumb', -m*.44, .74, .135, true); fingers.push(th);
    const fore = new T.Group(); fore.position.z = .1; g.add(fore); // forearm bends at the wrist
    const arm = mesh(new T.CylinderGeometry(.26,.34,1,9), sm, 0,0,.32); arm.rotation.x = Math.PI/2; fore.add(arm);
    const slv = mesh(new T.CylinderGeometry(.42,.42+reach*.115,reach,9), mat(sleeve), 0,-.02,.6+reach/2); slv.rotation.x = Math.PI/2; fore.add(slv);
    const cuff = mesh(new T.TorusGeometry(.42,.07,5,12), mat(new T.Color(sleeve).lerp(new T.Color('#fff'),.25)), 0,-.02,.62); fore.add(cuff);
    return {g, body, fore, fingers, sm, base:new T.Color(skin), lim, n:1, dead:0, home:V(0,0,0), off:V(0,0,0), pick:0, roll:0};
  }
  function show(h, n) { h.n = n; h.fingers.forEach((f,i) => { f.to = i < n ? 0 : 1; }); h.deadTo = n ? 0 : 1; }

  const hands = {p:[], e:[]}; let skinE = '#b9a8c9', sleeveE = '#333';
  function clear(side) { hands[side].forEach(h => scene.remove(h.g)); hands[side] = []; }
  function setHands(side, list) {
    clear(side);
    list.forEach((d,i) => { const k = list.length, x = k===3 ? (i-1)*1.95 : (i ? 1.4 : -1.4);
      const facing = side==='p' ? 1 : -1, m = (x>0||(k===3&&i===1) ? 1 : -1) * facing;
      const own = d.from ? d.from==='you' ? null : LOOK[d.from] : side==='e' ? {skin:skinE, robe:sleeveE} : null; // a traded hand keeps its old skin and sleeve
      const h = makeHand(d.lim, d.rings, own ? own.skin : '#e8c3a4', own ? own.robe : '#2d4a52', m, side==='p' ? 5.2 : 3.2);
      h.home.set(x, side==='p' ? .5 : 1.05, side==='p' ? 2.25 : -2.35 + (k===3&&i===1 ? -.25:0)); h.g.position.copy(h.home);
      h.g.rotation.y = side==='p' ? x*.1 : Math.PI - x*.1; h.ry = h.g.rotation.y; h.tilt = side==='p' ? .1 : .42;
      scene.add(h.g); hands[side].push(h); show(h, d.n); h.fingers.forEach(f=>f.c=f.to); });
  }

  // ---- opponents
  const foe = new T.Group(); foe.position.set(0,0,-4.5); scene.add(foe); let head = null;
  const eyeM = c => new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(2.2)});
  const sph = (r,m,x,y,z,sx=1,sy=1,sz=1,d=9) => { const o = mesh(new T.SphereGeometry(r,d,d-2), m, x,y,z); o.scale.set(sx,sy,sz); return o; };
  const cone = (r,h,m,x,y,z,rx=0,rz=0,n=7) => { const o = mesh(new T.ConeGeometry(r,h,n), m, x,y,z); o.rotation.set(rx,0,rz); return o; };
  const pair = f => [-1,1].map(f);
  const LOOK = {
    moth: {skin:'#b7a58f', robe:'#5b4a3a', make(H){ const m=mat('#a8947a'); H.add(sph(.72,m,0,0,0,1,.95,.85), sph(.55,mat('#d8c9ac'),0,-.72,.15,1.5,.6,1.1));
      pair(s=>{ H.add(sph(.33,mat('#1a0d12',{roughness:.2}),s*.42,.08,.5), sph(.07,eyeM('#d8fff6'),s*.36,.17,.8)); const a=new T.Group(); a.position.set(s*.25,.6,.1); a.rotation.z=-s*.55; H.add(a);
        a.add(mesh(new T.CylinderGeometry(.03,.05,1.1,5),m,0,.5,0)); for(let i=0;i<5;i++) a.add(mesh(new T.BoxGeometry(.62-i*.09,.05,.05),m,0,.25+i*.2,0)); }); }},
    mason:{skin:'#8f9a86', robe:'#4d4a50', make(H){ const m=mat('#7f8b75'); H.add(sph(.95,m,0,-.15,0,1.25,.72,.9), sph(.7,mat('#b5b596'),0,-.5,.2,1.35,.5,1));
      pair(s=>H.add(sph(.3,m,s*.62,.5,.15), sph(.2,eyeM('#f2d36b'),s*.62,.53,.33), mesh(new T.BoxGeometry(.24,.07,.05),eyeM('#150a0c'),s*.62,.53,.53)));
      H.add(mesh(new T.BoxGeometry(1.5,.05,.05),mat('#2b2622'),0,-.33,.93)); H.add(mesh(new T.CylinderGeometry(.55,.62,.35,8),mat('#6b3a2a'),0,.72,-.15)); }},
    hare: {skin:'#cbb3a4', robe:'#6a2f3a', make(H){ const m=mat('#bda08c'); H.add(sph(.6,m,0,0,0,.95,1.1,1), sph(.34,mat('#dcc9b8'),0,-.28,.48,1,.8,1));
      pair(s=>{ const e=mesh(new T.CapsuleGeometry(.17,1.15,3,7),m,s*.34,1.2,-.1); e.rotation.z=-s*(s>0?.5:.14); e.scale.z=.5; const i=mesh(new T.CapsuleGeometry(.09,.9,3,6),mat('#7d3b40'),0,0,.11); e.add(i); H.add(e, sph(.17,eyeM('#ff6a52'),s*.42,.14,.42)); });
      H.add(mesh(new T.BoxGeometry(.2,.28,.06),mat('#f5efe0'),0,-.55,.72)); }},
    nun:  {skin:'#9db087', robe:'#26362c', make(H){ const m=mat('#33483a'); H.add(cone(.95,2.1,m,0,.35,-.15,0,0,8), sph(.5,mat('#0d0a0b'),0,-.1,.35,1,1.2,.8));
      pair(s=>H.add(sph(.09,eyeM('#dfffb0'),s*.2,0,.76,1,.55,1))); for(let i=0;i<14;i++){ const a=i*2.4,y=-.5+i*.13,r=.95*(1-(y+.7)/2.1); H.add(cone(.05,.4,mat('#a8c070'),Math.sin(a)*r,y,Math.cos(a)*r*.9-.1,Math.cos(a)*1.3,-Math.sin(a)*1.3,4)); } }},
    eel:  {skin:'#7f9fa8', robe:'#1f3d4a', make(H){ const m=mat('#54798a',{roughness:.3}); H.add(mesh(new T.CylinderGeometry(.42,.55,1.3,9),m,0,-.7,-.2)); const j=sph(.55,m,0,.1,.25,.85,.75,1.7); H.add(j, sph(.42,mat('#a9c0b8',{roughness:.3}),0,-.18,.35,.85,.5,1.9));
      pair(s=>H.add(sph(.12,eyeM('#fff3b8'),s*.38,.3,.72))); for(let i=0;i<6;i++) H.add(cone(.045,.2,mat('#fff'),-.25+i*.1,-.06,1.13,Math.PI,0,4)); for(let i=0;i<5;i++) H.add(cone(.12,.5,mat('#c2485a'),0,.65-i*.2,-.35-i*.12,-.5,0,4)); }},
    magpie:{skin:'#6b6f8c', robe:'#15131f', make(H){ const m=mat('#1d1b2c',{roughness:.35}); H.add(sph(.62,m,0,.05,0,1,1,1.05), sph(.6,mat('#ece8e4'),0,-.75,.05,1.3,.7,1)); const b=cone(.2,1.05,mat('#2c2a30',{roughness:.3}),0,-.08,.95,Math.PI/2+.2,0,6); H.add(b);
      pair(s=>H.add(sph(.13,eyeM('#f5f2ff'),s*.34,.2,.46), sph(.06,eyeM('#111'),s*.35,.2,.58))); ['#e0562f','#e7c94b','#5fb4d8'].forEach((c,i)=>{ const t=mesh(new T.TorusGeometry(.17,.045,5,12),mat(c,{emissive:c,emissiveIntensity:.3}),-.3+i*.3,-.72-(i%2)*.14,.66); H.add(t); }); }},
    heron:{skin:'#cfd6dc', robe:'#39424f', make(H){ const m=mat('#dde2e4'); [[0,-.95,-.25],[0,-.55,-.05],[0,-.15,-.12]].forEach((p,i)=>H.add(sph(.34-i*.03,m,...p,1,1.25,1))); H.add(sph(.44,m,0,.35,.05,1,.9,1.15)); const b=cone(.16,1.75,mat('#d98a3d',{roughness:.4}),0,.18,1.1,Math.PI/2+.25,0,5); H.add(b);
      pair(s=>{ H.add(sph(.11,eyeM('#ffe14d'),s*.3,.45,.38), sph(.045,eyeM('#100'),s*.33,.45,.48)); const c=cone(.07,1.3,mat('#20242e'),s*.16,.72,-.6,-1.15,0,4); H.add(c); H.add(cone(.05,1,m,s*.25,-1.1,.35,Math.PI,0,4)); }); }},
  };
  LOOK.heron2 = LOOK.heron; let foeId = null;
  const given = []; // fingers the player has offered lie on the table until the guest changes
  function dropFinger() { const f = new T.Group(), s = mat('#e8c3a4'); f.add(mesh(cap(.1,.42), s).rotateX(Math.PI/2), mesh(new T.CylinderGeometry(.1,.1,.03,7), mat('#8e1622'),0,0,.32).rotateX(Math.PI/2)); f.position.set(-.3+given.length*.3, .11, .1); f.rotation.y = .9; scene.add(f); given.push(f); tween(260, k => { f.position.y = .11+1.4*(1-k)*(1-k); }); }
  function setFoe(id) {
    if (foeId===id) return; foeId = id; given.splice(0).forEach(f => scene.remove(f));
    while (foe.children.length) foe.remove(foe.children[0]);
    if (!id) { head = null; clear('e'); return; }
    const L = LOOK[id], tall = id==='heron2'; skinE = L.skin; sleeveE = L.robe; const r = mat(L.robe);
    foe.add(cone(1.9,3.4,r,0,.7,-.5,0,0,9), sph(1.15,r,0,1.05,-.4,1.35,.7,.8));
    head = new T.Group(); head.position.set(0, tall?2.7:2.2, 0); head.scale.setScalar(tall?1.15:1.1); L.make(head); foe.add(head); head.y0 = head.position.y;
    foe.position.z = -7; foe.to = -4.5; clear('e');
  }

  // ---- motion
  const tweens = []; let shake = 0, lean = 0;
  const tween = (ms, f) => new Promise(r => tweens.push({t:0, ms:calm ? Math.min(ms,120) : ms, f, r}));
  const wait = ms => tween(ms, ()=>{});
  const ease = x => x<.5 ? 2*x*x : 1-Math.pow(-2*x+2,2)/2;
  async function reach(side, i, tSide, j, hit) {
    const h = hands[side][i], g = hands[tSide][j], d = g.home.clone().sub(h.home); d.z -= Math.sign(d.z)*1.95;
    await tween(260, k => { const e = ease(k); h.off.copy(d).multiplyScalar(e); h.off.y = .55*Math.sin(Math.PI*.5*e); });
    await tween(90, k => { h.off.y = .55*(1-k); }); hit && hit();
    g.kick = 1; shake = calm ? 0 : .12;
    await tween(280, k => h.off.copy(d).multiplyScalar(1-ease(k)));
  }
  async function clap(side, a, b, hit) {
    const A = hands[side][a], B = hands[side][b], mid = (B.home.x-A.home.x)/2;
    const s = Math.sign(mid), m = Math.abs(mid)-.52;
    await tween(200, k => { A.off.x = s*m*ease(k); B.off.x = -s*m*ease(k); }); hit && hit();
    await tween(240, k => { A.off.x = s*m*(1-ease(k)); B.off.x = -s*m*(1-ease(k)); });
  }
  let low = 1, W = 0, H = 0;
  function size() {
    const r = canvas.parentElement.getBoundingClientRect(); if (!r.width || !r.height) return; W = r.width; H = r.height;
    low = Math.max(1.6, Math.min(W,H)/360); const w = Math.round(W/low), h = Math.round(H/low);
    renderer.setPixelRatio(1); renderer.setSize(w, h, false); rt.setSize(w, h);
    cam.aspect = W/H; const need = 2*Math.atan(Math.tan(23.5*Math.PI/180)*1.18/Math.min(1.18, cam.aspect)); cam.fov = need*180/Math.PI; cam.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(size); ro.observe(canvas.parentElement); size();

  let last = 0, hurt = 0; const col = new T.Color(), dark = new T.Color('#3b2026'), sel = new T.Color('#8ff0dd');
  let onFrame = null;
  function frame(now) {
    requestAnimationFrame(frame); if (document.hidden) return;
    const dt = Math.min(.25, (now-last)/1000||0); last = now; const t = now/1000, k = 1-Math.exp(-dt*11);
    for (const w of tweens.slice()) { w.t += dt*1000; const x = Math.min(1, w.t/w.ms); w.f(x); if (x>=1) { tweens.splice(tweens.indexOf(w),1); w.r(); } }
    for (const side of ['p','e']) hands[side].forEach((h,i) => {
      h.fingers.forEach(f => { f.c += (f.to-f.c)*k; const c = f.c;
        if (f.th) { f.k.rotation.y = f.m*(.85-c*1.25); f.js[1].rotation.x = -c*.5; f.js[2].rotation.x = -c*.5; f.k.rotation.x = -c*.35; }
        else { f.js[0].rotation.x = -c*1.5; f.js[1].rotation.x = -c*1.65; f.js[2].rotation.x = -c*.9; } });
      h.dead += ((h.deadTo||0)-h.dead)*k*.6; h.kick = (h.kick||0)*Math.exp(-dt*9); h.pick += ((h.sel?1:0)-h.pick)*k;
      const bob = calm ? 0 : Math.sin(t*1.3+i*1.7+(side==='e'?2:0))*.035*(1-h.dead);
      h.g.position.copy(h.home).add(h.off); h.g.position.y += bob + h.pick*.28 - h.dead*.3 - h.kick*.18; h.g.position.z += (side==='p'?1:-1)*(h.kick*.25+h.dead*.55) - (side==='p'?h.pick*.15:0);
      h.g.rotation.x = h.tilt*(1-h.dead); if (side==='e') h.fore.rotation.x = h.g.rotation.x + .06; h.body.rotation.z = h.dead*.55*(i?1:-1);
      h.sm.color.copy(h.base).lerp(dark, h.dead*.75); h.sm.emissive.copy(h.hot ? sel : col.set(0)).multiplyScalar(h.hot ? .22+.08*Math.sin(t*5) : 0);
      h.fingers.forEach((f,j) => { if (f.ring) f.ring.material.emissiveIntensity = (j<h.n && h.n<h.lim) ? 1.1+.4*Math.sin(t*4) : .12; });
    });
    wick += (wickTo-wick)*k*.5; const ch = .25+wick*1.35; stick.scale.y = ch; stick.position.y = ch/2+.1;
    const fl = calm ? 1 : 1+.1*Math.sin(t*13)+.07*Math.sin(t*29.3); flame.position.y = ch+.34; flame.scale.set(1,fl*1.15,1); glow.position.y = ch+.75; glow.intensity = 2.5*fl*(wickTo<.25 ? .75 : 1);
    if (head) { foe.position.z += ((foe.to)-foe.position.z)*k*.35; const b = calm ? 0 : Math.sin(t*.9); head.position.y = head.y0+b*.05; head.rotation.y = calm ? 0 : Math.sin(t*.43)*.16; head.rotation.x = .22+b*.03+lean*.2; head.position.z = lean*.5; lean *= Math.exp(-dt*1.2); }
    drift(t, dt); shake *= Math.exp(-dt*8); hurt *= Math.exp(-dt*1.1); post.material.uniforms.hurt.value = hurt;
    cam.position.set((Math.random()-.5)*shake, 5.5+(Math.random()-.5)*shake, 6.9); cam.lookAt(0,.5+Math.max(0,Math.min(1.5,(1.18-cam.aspect)*4.5)),-1.05);
    renderer.setRenderTarget(rt); renderer.render(scene, cam); renderer.setRenderTarget(null); post.material.uniforms.t.value = rt.texture; renderer.render(postScene, postCam);
    onFrame && onFrame();
  }
  requestAnimationFrame(frame);
  const v = V(0,0,0);
  const project = (x,y,z) => { v.set(x,y,z).project(cam); return [(v.x+1)/2*W, (1-v.y)/2*H]; };
  const where = (side,i) => { const h = hands[side][i], s = side==='p'?-1:1; return {at:side==='p' ? project(h.home.x,.4,h.home.z-.75) : project(h.home.x,1.4,h.home.z-.2), a:project(h.home.x-.85,.4,h.home.z+s*1.9), b:project(h.home.x+.85,.4,h.home.z-s*.3)}; };
  // The ring nearest a point on the canvas, for tooltips.
  const rw = V(0,0,0);
  function ringAt(x, y) { let best = null, bd = 24; for (const side of ['p','e']) hands[side].forEach((h,i) => h.fingers.forEach((f,k) => { if (!f.ring) return; f.ring.getWorldPosition(rw); const q = project(rw.x,rw.y,rw.z), d = Math.hypot(q[0]-x,q[1]-y); if (d<bd) { bd = d; best = {side,i,k,x:q[0],y:q[1]}; } })); return best; }
  return {ringAt, setHands, setFoe, show:(s,i,n)=>show(hands[s][i],n), reach, clap, wait, where, project, hands,
    wick:x=>{wickTo=x}, hurt:()=>{hurt=1; shake=calm?0:.3}, slam:()=>{shake=calm?0:.32}, dropFinger, lean:()=>{lean=1}, frame:f=>{onFrame=f}};
})();
