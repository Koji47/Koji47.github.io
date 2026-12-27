// The small part of Unity and .NET that the game uses, for a browser. The game itself is in game.js.
const S={copy(a,b,n){for(let i=0;i<n;i++)b[i]=a[i]},away:x=>Math.sign(x)*Math.floor(Math.abs(x)+.5),
 DateTime:class{constructor(y,m,d){this.t=Date.UTC(y||1,(m||1)-1,d||1)}static get UtcNow(){const r=new S.DateTime();r.t=Date.now();return r}get Date(){const r=new S.DateTime();r.t=Math.floor(this.t/864e5)*864e5;return r}static op_Subtraction(a,b){return{TotalDays:(a.t-b.t)/864e5}}}};
const U={};
U.MonoBehaviour=class{enabled=true;gameObject=null;GetComponent(T){return this.gameObject.GetComponent(T)}};
U.GameObject=class{C=[];GetComponent(T){return this.C.find(c=>c instanceof T)??null}AddComponent(T){const c=new T();c.gameObject=this;this.C.push(c);c.Awake?.();return c}};
U.Vector2=class V2{constructor(x=0,y=0){this.x=x;this.y=y}$c(){return new V2(this.x,this.y)}get magnitude(){return Math.hypot(this.x,this.y)}get normalized(){const m=this.magnitude;return m<1e-5?new V2():new V2(this.x/m,this.y/m)}
 static op_Addition(a,b){return new V2(a.x+b.x,a.y+b.y)}static op_Subtraction(a,b){return new V2(a.x-b.x,a.y-b.y)}static op_Multiply(a,k){return new V2(a.x*k,a.y*k)}};
U.Vector3=class V3{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z}$c(){return new V3(this.x,this.y,this.z)}static get one(){return new V3(1,1,1)}static get zero(){return new V3()}static op_UnaryNegation(a){return new V3(-a.x,-a.y,-a.z)}};
U.Quaternion=class Q{constructor(d=0){this.deg=d}$c(){return new Q(this.deg)}static get identity(){return new Q()}static Euler(x,y,z){return new Q(z)}};
U.Matrix4x4=class M{constructor(a=0,b=0,c=0,d=0,e=0,f=0){this.a=a;this.b=b;this.c=c;this.d=d;this.e=e;this.f=f}$c(){return new M(this.a,this.b,this.c,this.d,this.e,this.f)}static get identity(){return new M(1,0,0,1,0,0)}
 static TRS(p,q,s){const r=q.deg*Math.PI/180,o=Math.cos(r),i=Math.sin(r);return new M(o*s.x,i*s.x,-i*s.y,o*s.y,p.x,p.y)}
 static op_Multiply(m,n){return new M(m.a*n.a+m.c*n.b,m.b*n.a+m.d*n.b,m.a*n.c+m.c*n.d,m.b*n.c+m.d*n.d,m.a*n.e+m.c*n.f+m.e,m.b*n.e+m.d*n.f+m.f)}
 inv(p){const D=this.a*this.d-this.b*this.c,X=p.x-this.e,Y=p.y-this.f;return new U.Vector2((this.d*X-this.c*Y)/D,(this.a*Y-this.b*X)/D)}};
U.Rect=class R{constructor(x=0,y=0,w=0,h=0){this.x=x;this.y=y;this.width=w;this.height=h}$c(){return new R(this.x,this.y,this.width,this.height)}get xMax(){return this.x+this.width}get yMax(){return this.y+this.height}get center(){return new U.Vector2(this.x+this.width/2,this.y+this.height/2)}Contains(p){return p.x>=this.x&&p.x<this.xMax&&p.y>=this.y&&p.y<this.yMax}};
U.Color=class C{constructor(r=0,g=0,b=0,a=1){this.r=r;this.g=g;this.b=b;this.a=a}$c(){return new C(this.r,this.g,this.b,this.a)}static get white(){return new C(1,1,1,1)}static op_Multiply(p,q){return new C(p.r*q.r,p.g*q.g,p.b*q.b,p.a*q.a)}static Lerp(p,q,t){t=U.Mathf.Clamp01(t);const l=(a,b)=>a+(b-a)*t;return new C(l(p.r,q.r),l(p.g,q.g),l(p.b,q.b),l(p.a,q.a))}};
U.Mathf={Round:Math.round,Sqrt:Math.sqrt,Rad2Deg:180/Math.PI,Atan2:Math.atan2,MoveTowards:(a,b,d)=>Math.abs(b-a)<=d?b:a+Math.sign(b-a)*d,PI:Math.PI,Sin:Math.sin,Cos:Math.cos,Min:Math.min,Max:Math.max,Abs:Math.abs,Clamp01:a=>Math.min(1,Math.max(0,a)),Clamp:(a,b,c)=>Math.min(c,Math.max(b,a)),RoundToInt:Math.round};
U.Texture2D=class{constructor(p,w,h){this.path=p;this.width=w;this.height=h}};U.Texture2D.whiteTexture=new U.Texture2D('',4,4);
U.Font=class{constructor(p){this.path=p;this.family=p.split('/').pop()}};
U.GUIContent=class{text=''};U.GUIContent.none=new U.GUIContent();
U.GUIStyle=class{font=null;fontSize=0;alignment=0;wordWrap=false;clipping=0;normal={textColor:new U.Color()};CalcSize(c){return new U.Vector2(U.GUI.measure(c.text,this),this.fontSize*1.24)}};U.GUIStyle.none=new U.GUIStyle();
U.Event=class{type=7;button=0;delta=new U.Vector2();screen=new U.Vector2(-9999,-9999);get mousePosition(){return U.GUI.matrix.inv(this.screen)}GetTypeForControl(){return this.type}Use(){this.type=12}};U.Event.current=new U.Event();
U.GUIUtility={hotControl:0,n:0,GetControlID(){return ++this.n}};
U.GUI={color:new U.Color(1,1,1,1),matrix:U.Matrix4x4.identity,picture(){},text(){},measure:(s,st)=>s.length*st.fontSize*.5,
 DrawTexture(r,t){this.DrawTextureWithTexCoords(r,t,{width:1})},
 DrawTextureWithTexCoords(r,t,uv){if(U.Event.current.type==7)this.picture(r,t,uv.width<0,this.color,this.matrix)},
 Label(r,s,st){if(U.Event.current.type==7)this.text(r,s,st,U.Color.op_Multiply(this.color,st.normal.textColor),this.matrix)},
 // A press lights the button up, and the tap counts when the finger lifts on the same button.
 Button(r){const e=U.Event.current,at=e.mousePosition;if(e.type==1&&r.Contains(at)&&(!U.press||r.Contains(this.matrix.inv(U.press)))){e.Use();return true}return false}};
U.Time={time:0,deltaTime:0};U.Screen={width:1920,height:1080,fullScreen:false,sleepTimeout:0};U.SleepTimeout={NeverSleep:-1};U.AudioListener={volume:1};U.Application={isMobilePlatform:true,targetFrameRate:0,Quit(){}};
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const prefs={};U.PlayerPrefs={GetFloat(k,d){return this.GetInt(k,d)},GetInt(k,d){if(!(k in prefs)){const v=store.get(k);prefs[k]=v==null?null:+v}return prefs[k]??d},SetFloat(k,v){this.SetInt(k,v)},SetInt(k,v){prefs[k]=v;store.set(k,v)},GetString(k,d){return prefs[k]??(prefs[k]=store.get(k)??d)},SetString(k,v){prefs[k]=v;store.set(k,v)},Save(){}};
U.Random={Range:(a,b)=>a+Math.floor(Math.random()*(b-a))};
U.Resources={sizes:{},Load(T,p){if(T===U.Font)return new U.Font(p);const s=this.sizes[p];return s?new U.Texture2D(p,s[0],s[1]):null}};
