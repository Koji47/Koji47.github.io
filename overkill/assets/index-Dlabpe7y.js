(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,ee=1029,k=1030,te=1031,ne=1033,re=33776,A=33777,ie=33778,j=33779,ae=35840,oe=35841,se=35842,ce=35843,le=36196,ue=37492,de=37496,fe=37488,pe=37489,me=37490,he=37491,ge=37808,_e=37809,ve=37810,ye=37811,be=37812,xe=37813,Se=37814,Ce=37815,we=37816,Te=37817,Ee=37818,et=37819,tt=37820,nt=37821,rt=36492,it=36494,at=36495,ot=36283,st=36284,ct=36285,lt=36286,ut=2300,M=2301,dt=2302,ft=2303,pt=2400,N=2401,mt=2402,P=2500,ht=3200,gt=`srgb`,_t=`srgb-linear`,vt=`linear`,yt=`srgb`,bt=7680,xt=35044,St=35048,Ct=`300 es`,wt=2e3;function Tt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function en(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function tn(){let e=en(`canvas`);return e.style.display=`block`,e}var nn={};function rn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function an(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function F(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function I(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function on(...e){let t=e.join(` `);t in nn||(nn[t]=!0,F(...e))}function sn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var cn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},un=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),dn=1234567,fn=Math.PI/180,pn=180/Math.PI;function mn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(un[e&255]+un[e>>8&255]+un[e>>16&255]+un[e>>24&255]+`-`+un[t&255]+un[t>>8&255]+`-`+un[t>>16&15|64]+un[t>>24&255]+`-`+un[n&63|128]+un[n>>8&255]+`-`+un[n>>16&255]+un[n>>24&255]+un[r&255]+un[r>>8&255]+un[r>>16&255]+un[r>>24&255]).toLowerCase()}function L(e,t,n){return Math.max(t,Math.min(n,e))}function hn(e,t){return(e%t+t)%t}function gn(e,t,n){return(1-n)*e+n*t}function _n(e){return 2**Math.floor(Math.log2(e))}function vn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function yn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function bn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var xn={DEG2RAD:fn,RAD2DEG:pn,generateUUID:mn,clamp:L,euclideanModulo:hn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:gn,damp:function(e,t,n,r){return gn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(hn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(dn=e);let t=dn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*fn},radToDeg:function(e){return e*pn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:_n,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:F(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:bn,denormalize:yn},R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:F(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(L(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cn.copy(this).projectOnVector(e),this.sub(Cn)}reflect(e){return this.sub(Cn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cn=new z,wn=new Sn,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return on(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Tn.makeScale(e,t)),this}rotate(e){return on(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Tn.makeRotation(-e)),this}translate(e,t){return on(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Tn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tn=new B,En=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),er=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),tr=function(){let e={enabled:!0,workingColorSpace:_t,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=rr(e.r),e.g=rr(e.g),e.b=rr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?vt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[_t]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:En,fromXYZ:er,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:En,fromXYZ:er,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function nr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function rr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ir,ar=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=en(`canvas`)),ir.width=e.width,ir.height=e.height;let t=ir.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=en(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=nr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(nr(t[e]/255)*255):t[e]=nr(t[e]);return{data:t,width:e.width,height:e.height}}return F(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},or=0,sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(cr(r[t].image)):e.push(cr(r[t]))}else e=cr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function cr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ar.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(F(`Texture: Unable to serialize Texture.`),{})}var lr=0,ur=new z,dr=class e extends ln{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=mn(),this.name=``,this.source=new sr(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ur).x}get height(){return this.source.getSize(ur).y}get depth(){return this.source.getSize(ur).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){F(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dr.DEFAULT_IMAGE=null,dr.DEFAULT_MAPPING=300,dr.DEFAULT_ANISOTROPY=1;var fr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=L(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this.w=L(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this.w=L(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pr=class extends ln{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fr(0,0,e,t),this.scissorTest=!1,this.viewport=new fr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new dr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},mr=class extends pr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hr=class extends dr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gr=class extends dr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},V=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_r.setFromMatrixColumn(e,0).length(),i=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yr,e,br)}lookAt(e,t,n){let r=this.elements;return Cr.subVectors(e,t),Cr.lengthSq()===0&&(Cr.z=1),Cr.normalize(),xr.crossVectors(n,Cr),xr.lengthSq()===0&&(Math.abs(n.z)===1?Cr.x+=1e-4:Cr.z+=1e-4,Cr.normalize(),xr.crossVectors(n,Cr)),xr.normalize(),Sr.crossVectors(Cr,xr),r[0]=xr.x,r[4]=Sr.x,r[8]=Cr.x,r[1]=xr.y,r[5]=Sr.y,r[9]=Cr.y,r[2]=xr.z,r[6]=Sr.z,r[10]=Cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],j=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*O+s*ne+c*j,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*O+d*ne+f*j,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*O+h*ne+g*j,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*O+y*ne+b*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_r.set(r[0],r[1],r[2]).length(),o=_r.set(r[4],r[5],r[6]).length(),s=_r.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vr.copy(this);let c=1/a,l=1/o,u=1/s;return vr.elements[0]*=c,vr.elements[1]*=c,vr.elements[2]*=c,vr.elements[4]*=l,vr.elements[5]*=l,vr.elements[6]*=l,vr.elements[8]*=u,vr.elements[9]*=u,vr.elements[10]*=u,t.setFromRotationMatrix(vr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new z,vr=new V,yr=new z(0,0,0),br=new z(1,1,1),xr=new z,Sr=new z,Cr=new z,wr=new V,Tr=new Sn,Er=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(L(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-L(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(L(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-L(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(L(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-L(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:F(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tr.setFromEuler(this),this.setFromQuaternion(Tr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Er.DEFAULT_ORDER=`XYZ`;var ei=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ti=0,ni=new z,ri=new Sn,ii=new V,ai=new z,oi=new z,si=new z,ci=new Sn,li=new z(1,0,0),ui=new z(0,1,0),di=new z(0,0,1),fi={type:`added`},pi={type:`removed`},mi={type:`childadded`,child:null},hi={type:`childremoved`,child:null},gi=!0,_i=!0,vi=class e extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=mn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new Er,r=new Sn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new B}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=gi,this.matrixWorldAutoUpdate=_i,this.matrixWorldNeedsUpdate=!1,this.layers=new ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.multiply(ri),this}rotateOnWorldAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.premultiply(ri),this}rotateX(e){return this.rotateOnAxis(li,e)}rotateY(e){return this.rotateOnAxis(ui,e)}rotateZ(e){return this.rotateOnAxis(di,e)}translateOnAxis(e,t){return ni.copy(e).applyQuaternion(this.quaternion),this.position.add(ni.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(li,e)}translateY(e){return this.translateOnAxis(ui,e)}translateZ(e){return this.translateOnAxis(di,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ai.copy(e):ai.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(oi,ai,this.up):ii.lookAt(ai,oi,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),ri.setFromRotationMatrix(ii),this.quaternion.premultiply(ri.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(I(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null):I(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,e,si),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,ci,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_i}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_i=e}};vi.DEFAULT_UP=new z(0,1,0);var yi=class extends vi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},bi={type:`move`},xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Si={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ci={h:0,s:0,l:0},wi={h:0,s:0,l:0};function Ti(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tr.workingColorSpace){return this.r=e,this.g=t,this.b=n,tr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tr.workingColorSpace){if(e=hn(e,1),t=L(t,0,1),n=L(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ti(i,r,e+1/3),this.g=Ti(i,r,e),this.b=Ti(i,r,e-1/3)}return tr.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&F(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:F(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);F(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=Si[e.toLowerCase()];return n===void 0?F(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return tr.workingToColorSpace(Ei.copy(this),e),Math.round(L(Ei.r*255,0,255))*65536+Math.round(L(Ei.g*255,0,255))*256+Math.round(L(Ei.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tr.workingColorSpace){tr.workingToColorSpace(Ei.copy(this),t);let n=Ei.r,r=Ei.g,i=Ei.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=tr.workingColorSpace){return tr.workingToColorSpace(Ei.copy(this),t),e.r=Ei.r,e.g=Ei.g,e.b=Ei.b,e}getStyle(e=gt){tr.workingToColorSpace(Ei.copy(this),e);let t=Ei.r,n=Ei.g,r=Ei.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(wi),Ci.s===0&&(Ci.h=wi.h),wi.s===0&&(wi.h=Ci.h);let n=gn(Ci.h,wi.h,t),r=gn(Ci.s,wi.s,t),i=gn(Ci.l,wi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new H;H.NAMES=Si;var ea=class extends vi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Er,this.environmentIntensity=1,this.environmentRotation=new Er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ta=new z,na=new z,ra=new z,ia=new z,aa=new z,oa=new z,sa=new z,ca=new z,la=new z,ua=new z,da=new fr,fa=new fr,pa=new fr,ma=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ta.subVectors(e,t),r.cross(ta);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ta.subVectors(r,t),na.subVectors(n,t),ra.subVectors(e,t);let a=ta.dot(ta),o=ta.dot(na),s=ta.dot(ra),c=na.dot(na),l=na.dot(ra),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ia)!==null&&ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ia)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ia.x),s.addScaledVector(a,ia.y),s.addScaledVector(o,ia.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,n),pa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(da,i.x),a.addScaledVector(fa,i.y),a.addScaledVector(pa,i.z),a}static isFrontFacing(e,t,n,r){return ta.subVectors(n,t),na.subVectors(e,t),ta.cross(na).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ta.subVectors(this.c,this.b),na.subVectors(this.a,this.b),ta.cross(na).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;aa.subVectors(r,n),oa.subVectors(i,n),ca.subVectors(e,n);let s=aa.dot(ca),c=oa.dot(ca);if(s<=0&&c<=0)return t.copy(n);la.subVectors(e,r);let l=aa.dot(la),u=oa.dot(la);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(aa,a);ua.subVectors(e,i);let f=aa.dot(ua),p=oa.dot(ua);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(aa,a).addScaledVector(oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ha=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_a.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_a.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_a.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_a):_a.fromBufferAttribute(r,t),_a.applyMatrix4(e.matrixWorld),this.expandByPoint(_a);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_a),_a.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ta),Ea.subVectors(this.max,Ta),ya.subVectors(e.a,Ta),ba.subVectors(e.b,Ta),xa.subVectors(e.c,Ta),!ro(no,ya,ba,xa,Ea)))return!1;Sa.subVectors(ba,ya),Ca.subVectors(xa,ba),wa.subVectors(ya,xa);let t=[0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,0,-wa.z,wa.y,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,wa.z,0,-wa.x,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0,-wa.y,wa.x,0];return ro(t,ya,ba,xa,Ea)?(eo.crossVectors(Sa,Ca),t=[eo.x,eo.y,eo.z],ro(t,ya,ba,xa,Ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_a).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_a).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ga=[new z,new z,new z,new z,new z,new z,new z,new z],_a=new z,va=new ha,ya=new z,ba=new z,xa=new z,Sa=new z,Ca=new z,wa=new z,Ta=new z,Ea=new z,eo=new z,to=new z,no=[1,0,0,0,1,0,0,0,1];function ro(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){to.fromArray(e,a);let o=i.x*Math.abs(to.x)+i.y*Math.abs(to.y)+i.z*Math.abs(to.z),s=t.dot(to),c=n.dot(to),l=r.dot(to);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var io=new z,ao=new R,oo=0,so=class extends ln{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=xt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:vn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix4(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyNormalMatrix(e),this.setXYZ(t,io.x,io.y,io.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.transformDirection(e),this.setXYZ(t,io.x,io.y,io.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.array):Math.round(e*t)}},co=class extends so{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lo=class extends so{constructor(e,t,n){super(new Uint32Array(e),t,n)}},uo=class extends so{constructor(e,t,n){super(new Float32Array(e),t,n)}},fo=new ha,po=new z,mo=new z,ho=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(po,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(mo)),this.expandByPoint(po.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},go=0,_o=new V,vo=new vi,yo=new z,bo=new ha,xo=new ha,So=new z,Co=new z,wo=new z,To=class e extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=mn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Tt(e)?lo:co)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _o.makeRotationFromQuaternion(e),this.applyMatrix4(_o),this}rotateX(e){return _o.makeRotationX(e),this.applyMatrix4(_o),this}rotateY(e){return _o.makeRotationY(e),this.applyMatrix4(_o),this}rotateZ(e){return _o.makeRotationZ(e),this.applyMatrix4(_o),this}translate(e,t,n){return _o.makeTranslation(e,t,n),this.applyMatrix4(_o),this}scale(e,t,n){return _o.makeScale(e,t,n),this.applyMatrix4(_o),this}lookAt(e){return vo.lookAt(e),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new uo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&F(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ha);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,bo.min),wo.addVectors(this.boundingBox.max,bo.max),this.boundingBox.expandByPoint(Co),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(bo.min),this.boundingBox.expandByPoint(bo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&I(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ho);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(bo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(bo.min,xo.min),wo.addVectors(bo.max,xo.max),bo.expandByPoint(Co),bo.expandByPoint(wo)):(bo.expandByPoint(xo.min),bo.expandByPoint(xo.max))}bo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)So.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(So));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)So.fromBufferAttribute(a,t),o&&(yo.fromBufferAttribute(e,t),So.add(yo)),r=Math.max(r,n.distanceToSquared(So))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&I(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){I(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new so(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new so(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)So.fromBufferAttribute(e,t),So.normalize(),e.setXYZ(t,So.x,So.y,So.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new so(a,r,i)}if(this.index===null)return F(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Eo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=xt,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function es(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=mn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ts=new z,ns=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:vn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix4(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyNormalMatrix(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.transformDirection(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){rn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new so(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){rn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.data.array):Math.round(e*t)}},rs=new z,is=new z,as=new B,os=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rs.subVectors(n,t).cross(is.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||as.getNormalMatrix(e),r=this.coplanarPoint(rs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ss=0,cs=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ss++}),this.uuid=mn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bt,this.stencilZFail=bt,this.stencilZPass=bt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){F(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new os().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ls=new z,us=new z,ds=new z,fs=new z,ps=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){us.copy(e).add(t).multiplyScalar(.5),ds.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(us);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ds),o=fs.dot(this.direction),s=-fs.dot(ds),c=fs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(us).addScaledVector(ds,d),f}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),r=ls.dot(ls)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,j=1/w,ae=T-A*D,oe=E-ie*D,se=O-A*k,ce=ee-ie*k,le=te-A*re,ue=ne-ie*re,de=le*ce-ue*se,fe=ae*ue-oe*le,pe=se*oe-ce*ae;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=j*(de*D+fe*k+pe*re);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ms=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hs=new V,gs=new ps,_s=new ho,vs=new z,ys=new z,bs=new z,xs=new z,Ss=new z,Cs=new z,ws=new z,Ts=new R,Es=new R,ec=new R,tc=new fr,nc=new fr,rc=new z,ic=new z,ac=class extends vi{constructor(e=new To,t=new ms){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){nc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(tc.fromBufferAttribute(a[e],t),o?nc.addScaledVector(tc,r):nc.addScaledVector(tc.sub(n),r))}n.add(nc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_s.copy(n.boundingSphere),_s.applyMatrix4(i),gs.copy(e.ray).recast(e.near),_s.containsPoint(gs.origin)===!1&&(gs.intersectSphere(_s,vs)===null||gs.origin.distanceToSquared(vs)>(e.far-e.near)**2)||(hs.copy(i).invert(),gs.copy(e.ray).applyMatrix4(hs),(n.boundingBox===null||gs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=sc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=sc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=sc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=sc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function oc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ic.copy(s),ic.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ic);return c<n.near||c>n.far?null:{distance:c,point:ic.clone(),object:e}}function sc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ys),e.getVertexAttribute(`position`,c,bs),e.getVertexAttribute(`position`,l,xs);let u=oc(e,t,n,r,ys,bs,xs,rc);if(u){let t=new z;ma.getBarycoord(rc,ys,bs,xs,t),i&&(e.getVertexAttribute(`uv`,s,Ts),e.getVertexAttribute(`uv`,c,Es),e.getVertexAttribute(`uv`,l,ec),u.uv=new R().addScaledVector(Ts,t.x).addScaledVector(Es,t.y).addScaledVector(ec,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ts),e.getVertexAttribute(`uv1`,c,Es),e.getVertexAttribute(`uv1`,l,ec),u.uv1=new R().addScaledVector(Ts,t.x).addScaledVector(Es,t.y).addScaledVector(ec,t.z)),o&&(e.getVertexAttribute(`normal`,s,Ss),e.getVertexAttribute(`normal`,c,Cs),e.getVertexAttribute(`normal`,l,ws),u.normal=new z().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};ma.getNormal(ys,bs,xs,n.normal),u.face=n,u.barycoord=t}return u}var cc=new fr,lc=new fr,uc=new fr,dc=new fr,fc=new fr,pc=new z,mc=new ho,hc=new V,gc=new ps,_c=class extends ac{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new V,this.bindMatrixInverse=new V,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ha),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pc),this.boundingBox.expandByPoint(pc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ho),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pc),this.boundingSphere.expandByPoint(pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(r),e.ray.intersectsSphere(mc)!==!1&&(hc.copy(r).invert(),gc.copy(e.ray).applyMatrix4(hc),this.boundingBox===null||gc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,gc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(fc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,fc),n.x=fc.x,n.y=fc.y,n.z=fc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new fr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():F(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;lc.fromBufferAttribute(r.attributes.skinIndex,e),uc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(cc.copy(t),t.set(0,0,0,0)):(cc.set(t.x,t.y,t.z,1),t.set(0,0,0)),cc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=uc.getComponent(e);if(r!==0){let i=lc.getComponent(e);dc.copy(cc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(dc,r)}}return t.isVector4&&(t.w=cc.w),t.applyMatrix4(this.bindMatrixInverse)}},vc=class extends vi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},yc=class extends dr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bc=new V,xc=new V,Sc=class e{constructor(e=[],t=[]){this.uuid=mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){F(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new V)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new V;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:xc;bc.multiplyMatrices(i,t[r]),bc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(F(`Skeleton: No bone found with UUID:`,r),i=new vc),this.bones.push(i),this.boneInverses.push(new V().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Cc=class extends so{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wc=new V,Tc=new V,Ec=[],el=new ha,tl=new V,nl=new ac,rl=new ho,il=class extends ac{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ha),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wc),el.copy(e.boundingBox).applyMatrix4(wc),this.boundingBox.union(el)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ho),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wc),rl.copy(e.boundingSphere).applyMatrix4(wc),this.boundingSphere.union(rl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nl.geometry=this.geometry,nl.material=this.material,nl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(n),e.ray.intersectsSphere(rl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,wc),Tc.multiplyMatrices(n,wc),nl.matrixWorld=Tc,nl.raycast(e,Ec);for(let e=0,n=Ec.length;e<n;e++){let n=Ec[e];n.instanceId=i,n.object=this,t.push(n)}Ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},al=new ho,ol=new R(.5,.5),sl=new z,cl=class{constructor(e=new os,t=new os,n=new os,r=new os,i=new os,a=new os){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),al.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),al.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(al)}intersectsSprite(e){return al.center.set(0,0,0),al.radius=.7071067811865476+ol.distanceTo(e.center),al.applyMatrix4(e.matrixWorld),this.intersectsSphere(al)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sl.x=r.normal.x>0?e.max.x:e.min.x,sl.y=r.normal.y>0?e.max.y:e.min.y,sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ll=new V,ul=class e{constructor(){this.coordinateSystem=wt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ll.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cl),n[e].setFromProjectionMatrix(ll,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},dl=class extends cs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fl=new z,pl=new z,ml=new V,hl=new ps,gl=new ho,_l=new z,vl=new z,yl=class extends vi{constructor(e=new To,t=new dl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)fl.fromBufferAttribute(t,e-1),pl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=fl.distanceTo(pl);e.setAttribute(`lineDistance`,new uo(n,1))}else F(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(r),gl.radius+=i,e.ray.intersectsSphere(gl)===!1)return;ml.copy(r).invert(),hl.copy(e.ray).applyMatrix4(ml);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=bl(this,e,hl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=bl(this,e,hl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=bl(this,e,hl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=bl(this,e,hl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(fl.fromBufferAttribute(s,i),pl.fromBufferAttribute(s,a),n.distanceSqToSegment(fl,pl,_l,vl)>r)return;_l.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(_l);if(!(c<t.near||c>t.far))return{distance:c,point:vl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var xl=new z,Sl=new z,Cl=class extends yl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)xl.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+xl.distanceTo(Sl);e.setAttribute(`lineDistance`,new uo(n,1))}else F(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},wl=class extends yl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Tl=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},El=new V,eu=new ps,tu=new ho,nu=new z,ru=class extends vi{constructor(e=new To,t=new Tl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(r),tu.radius+=i,e.ray.intersectsSphere(tu)===!1)return;El.copy(r).invert(),eu.copy(e.ray).applyMatrix4(El);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);nu.fromBufferAttribute(l,n),iu(nu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)nu.fromBufferAttribute(l,a),iu(nu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function iu(e,t,n,r,i,a,o){let s=eu.distanceSqToPoint(e);if(s<n){let n=new z;eu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var au=class extends dr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ou=class extends dr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},su=class extends dr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cu=class extends su{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lu=class extends dr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},uu=class e extends To{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new uo(c,3)),this.setAttribute(`normal`,new uo(l,3)),this.setAttribute(`uv`,new uo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},du=class e extends To{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new uo(u,3)),this.setAttribute(`normal`,new uo(d,3)),this.setAttribute(`uv`,new uo(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fu=class e extends To{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new uo(p,3)),this.setAttribute(`normal`,new uo(m,3)),this.setAttribute(`uv`,new uo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},pu=class e extends To{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new uo(p,3)),this.setAttribute(`normal`,new uo(m,3)),this.setAttribute(`uv`,new uo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function mu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(gu(i))i.isRenderTargetTexture?(F(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(gu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function hu(e){let t={};for(let n=0;n<e.length;n++){let r=mu(e[n]);for(let e in r)t[e]=r[e]}return t}function gu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _u(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:tr.workingColorSpace}var yu={clone:mu,merge:hu},bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Su=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bu,this.fragmentShader=xu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mu(e.uniforms),this.uniformsGroups=_u(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new V().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cu=class extends Su{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},wu=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tu=class extends wu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new R(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new H(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new H(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new H(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return L(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return on(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){on(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Eu=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ht,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ed=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function td(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function nd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function rd(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function id(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function ad(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var od=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sd=class extends od{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pt,endingEnd:pt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case N:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case N:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cd=class extends od{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ld=class extends od{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ud=class extends od{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pd(n,t,g,y,r);i[p]=dd(x,o,_,b,m)}return i}};function dd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=dd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var md=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=td(t,this.TimeBufferType),this.values=td(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:td(e.times,Array),values:td(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),nd(e.settings)&&(n.settings={inTangents:td(e.settings.inTangents,Array),outTangents:td(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ld(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ud(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ut:t=this.InterpolantFactoryMethodDiscrete;break;case M:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case ft:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return F(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ut;case this.InterpolantFactoryMethodLinear:return M;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return ft}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;nd(this.settings)&&(hd(this.settings.inTangents,e),hd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;nd(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(I(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(I(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){I(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){I(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){I(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,nd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}md.prototype.ValueTypeName=``,md.prototype.TimeBufferType=Float32Array,md.prototype.ValueBufferType=Float32Array,md.prototype.DefaultInterpolation=M;var _d=class extends md{constructor(e,t,n){super(e,t,n)}};_d.prototype.ValueTypeName=`bool`,_d.prototype.ValueBufferType=Array,_d.prototype.DefaultInterpolation=ut,_d.prototype.InterpolantFactoryMethodLinear=void 0,_d.prototype.InterpolantFactoryMethodSmooth=void 0;var vd=class extends md{constructor(e,t,n,r){super(e,t,n,r)}};vd.prototype.ValueTypeName=`color`;var yd=class extends md{constructor(e,t,n,r){super(e,t,n,r)}};yd.prototype.ValueTypeName=`number`;var bd=class extends od{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Sn.slerpFlat(i,0,a,c-o,a,c,s);return i}},xd=class extends md{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bd(this.times,this.values,this.getValueSize(),e)}};xd.prototype.ValueTypeName=`quaternion`,xd.prototype.InterpolantFactoryMethodSmooth=void 0;var Sd=class extends md{constructor(e,t,n){super(e,t,n)}};Sd.prototype.ValueTypeName=`string`,Sd.prototype.ValueBufferType=Array,Sd.prototype.DefaultInterpolation=ut,Sd.prototype.InterpolantFactoryMethodLinear=void 0,Sd.prototype.InterpolantFactoryMethodSmooth=void 0;var Cd=class extends md{constructor(e,t,n,r){super(e,t,n,r)}};Cd.prototype.ValueTypeName=`vector`;var wd=class{constructor(e=``,t=-1,n=[],r=P){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=mn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Ed(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(md.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=rd(o);o=id(o,1,c),s=id(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new yd(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Td(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return yd;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Cd;case`color`:return vd;case`quaternion`:return xd;case`bool`:case`boolean`:return _d;case`string`:return Sd}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Ed(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Td(e.type),n;if(e.times===void 0){let t=[],n=[];ad(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),nd(e.settings)&&(n.settings={inTangents:td(e.settings.inTangents,Float32Array),outTangents:td(e.settings.outTangents,Float32Array)}),n}var ef={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(tf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!tf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function tf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var nf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},rf=class{constructor(e){this.manager=e===void 0?nf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var af={},of=class extends Error{constructor(e,t){super(e),this.response=t}},sf=class extends rf{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=ef.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(af[e]!==void 0){af[e].push({onLoad:t,onProgress:n,onError:r});return}af[e]=[],af[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&F(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=af[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new of(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{ef.add(`file:${e}`,t);let n=af[e];delete af[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=af[e];if(n===void 0)throw this.manager.itemError(e),t;delete af[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},cf=new WeakMap,lf=class extends rf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ef.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=cf.get(a);e===void 0&&(e=[],cf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=en(`img`);function s(){l(),t&&t(this);let n=cf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}cf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ef.remove(`image:${e}`);let n=cf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}cf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ef.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},uf=class extends rf{constructor(e){super(e)}load(e,t,n,r){let i=new dr,a=new lf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},df=class extends vi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ff=new V,pf=new z,mf=new z,hf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new V,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new fr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pf.setFromMatrixPosition(e.matrixWorld),t.position.copy(pf),mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ff.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ff,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ff)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gf=new z,_f=new Sn,vf=new z,yf=class extends vi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new V,this.projectionMatrix=new V,this.projectionMatrixInverse=new V,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gf,_f,vf),vf.x===1&&vf.y===1&&vf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gf,_f,vf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(gf,_f,vf),vf.x===1&&vf.y===1&&vf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gf,_f,vf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},bf=new z,xf=new R,Sf=new R,Cf=class extends yf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pn*2*Math.atan(Math.tan(fn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bf.x,bf.y).multiplyScalar(-e/bf.z),bf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bf.x,bf.y).multiplyScalar(-e/bf.z)}getViewSize(e,t){return this.getViewBounds(e,xf,Sf),t.subVectors(Sf,xf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wf=class extends hf{constructor(){super(new Cf(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=pn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Tf=class extends df{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new wf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ef=class extends hf{constructor(){super(new Cf(90,1,.5,500)),this.isPointLightShadow=!0}},ep=class extends df{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ef}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},tp=class extends yf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},np=class extends hf{constructor(){super(new tp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rp=class extends df{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.shadow=new np}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ip=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ap=class extends To{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},op=new WeakMap,sp=class extends rf{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&F(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&F(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ef.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{op.has(a)===!0?(r&&r(op.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return ef.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),op.set(s,t),ef.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});ef.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},cp=-90,lp=1,up=class extends vi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cf(cp,lp,e,t);r.layers=this.layers,this.add(r);let i=new Cf(cp,lp,e,t);i.layers=this.layers,this.add(i);let a=new Cf(cp,lp,e,t);a.layers=this.layers,this.add(a);let o=new Cf(cp,lp,e,t);o.layers=this.layers,this.add(o);let s=new Cf(cp,lp,e,t);s.layers=this.layers,this.add(s);let c=new Cf(cp,lp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dp=class extends Cf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fp=RegExp(`[\\[\\]\\.:\\/]`,`g`),pp=`[^\\[\\]\\.:\\/]`,mp=`((?:WC+[\\/:])*)`.replace(`WC`,pp),hp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,pp),gp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,pp),_p=RegExp(`^`+mp+`([^\\[\\]:\\/]+)?`+hp+gp+`$`),vp=[`material`,`materials`,`bones`,`map`],yp=[`__proto__`,`constructor`,`prototype`],bp=class{constructor(e,t,n){let r=n||xp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(fp,``)}static parseTrackName(e){let t=_p.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);vp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(yp.includes(r)||yp.includes(n.objectIndex)||yp.includes(i)||yp.includes(a)){I(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){I(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){I(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){I(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){I(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){I(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){I(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){I(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xp.Composite=bp,xp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xp.prototype.GetterByBindingType=[xp.prototype._getValue_direct,xp.prototype._getValue_array,xp.prototype._getValue_arrayElement,xp.prototype._getValue_toArray],xp.prototype.SetterByBindingTypeAndVersioning=[[xp.prototype._setValue_direct,xp.prototype._setValue_direct_setNeedsUpdate,xp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xp.prototype._setValue_array,xp.prototype._setValue_array_setNeedsUpdate,xp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xp.prototype._setValue_arrayElement,xp.prototype._setValue_arrayElement_setNeedsUpdate,xp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xp.prototype._setValue_fromArray,xp.prototype._setValue_fromArray_setNeedsUpdate,xp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Sp(e,t,n,r){let i=Cp(r);switch(n){case C:return e*t;case O:case ee:return e*t/i.components*i.byteLength;case k:case te:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ne:return e*t*4/i.components*i.byteLength;case re:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case ce:return Math.max(e,16)*Math.max(t,8)/4;case ae:case se:return Math.max(e,8)*Math.max(t,8)/2;case le:case ue:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case me:case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case rt:case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Cp(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?F(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function wp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Tp(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Ep=class extends mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new au(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new uu(5,5,5),i=new Su({name:`CubemapFromEquirect`,uniforms:mu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ac(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new up(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},em=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new up(1,10,null),this._boxMesh=new ac(new uu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=im(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=im(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tm(e,t,n){return new Ep(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:_t,depthBuffer:n})}function nm(e,t,n){return new Su({name:e,uniforms:t,vertexShader:U.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function rm(e){return nm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function im(e){return nm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var am=256,om=256,sm=512,cm=class{constructor(e){this._cubeMapGenerator=new em(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(_n(6/i),16),am),o=Math.min(2*a,om),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tm(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lm());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_n(n),om),sm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function lm(){return nm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var W={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},um={basic:{uniforms:hu([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:hu([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:hu([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:hu([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:hu([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new H(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:hu([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:hu([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:hu([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:hu([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:hu([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:hu([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distance:{uniforms:hu([W.common,W.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distance_vert,fragmentShader:U.distance_frag},shadow:{uniforms:hu([W.lights,W.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};um.physical={uniforms:hu([um.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var dm={r:0,b:0,g:0},fm=new V,pm=new B;pm.set(-1,0,0,0,1,0,0,0,1);function mm(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new cm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(dm,vu(e)),n.buffers.color.setClear(dm.r,dm.g,dm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ac(new uu(1,1,1),new Su({name:`BackgroundCubeMaterial`,uniforms:mu(um.backgroundCube.uniforms),vertexShader:um.backgroundCube.vertexShader,fragmentShader:um.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pm),l.material.toneMapped=tr.getTransfer(i.colorSpace)!==yt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ac(new fu(2,2),new Su({name:`BackgroundMaterial`,uniforms:mu(um.background.uniforms),vertexShader:um.background.vertexShader,fragmentShader:um.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=tr.getTransfer(i.colorSpace)!==yt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function hm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function gm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _m(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(F(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&F(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function vm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new os,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ym=256,bm=3,xm=20,Sm=256,Cm=16,wm=3,Tm=new z,Em=new H,eh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new em(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Tm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Em));let h=new up(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ym,_n(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ym:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tm(e,!1,!1),n=Math.log2(e)-bm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=th(),this._integrationMaterial=nh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Cm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-wm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Sm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rh());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function th(){return nm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nh(){return nm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rh(){return nm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ih(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Ep(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new eh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new eh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ah(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&on(`WebGLRenderer: `+e+` extension not supported.`),t}}}function oh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?lo:co)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function sh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ch(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}}}function lh(e,t,n){let r=new WeakMap,i=new fr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new hr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new R(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function uh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var dh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function fh(e,t,n,r,i,a){let o=new mr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new To;u.setAttribute(`position`,new uo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new uo([0,2,0,0,2,0],2));let d=new Cu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ac(u,d),p=new tp(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new mr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new mr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new su(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},tr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=dh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ph=new dr,mh=new su(1,1),hh=new cu(1),gh=new hr,_h=new gr,vh=new au,yh=[],bh=[],xh=new Float32Array(16),Sh=new Float32Array(9),Ch=new Float32Array(4);function wh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=yh[i];if(a===void 0&&(a=new Float32Array(i),yh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Th(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Eh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function eg(e,t){let n=bh[t];n===void 0&&(n=new Int32Array(t),bh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function tg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Th(n,t))return;e.uniform2fv(this.addr,t),Eh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Th(n,t))return;e.uniform3fv(this.addr,t),Eh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Th(n,t))return;e.uniform4fv(this.addr,t),Eh(n,t)}}function ag(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Th(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Eh(n,t)}else{if(Th(n,r))return;Ch.set(r),e.uniformMatrix2fv(this.addr,!1,Ch),Eh(n,r)}}function og(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Th(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Eh(n,t)}else{if(Th(n,r))return;Sh.set(r),e.uniformMatrix3fv(this.addr,!1,Sh),Eh(n,r)}}function sg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Th(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Eh(n,t)}else{if(Th(n,r))return;xh.set(r),e.uniformMatrix4fv(this.addr,!1,xh),Eh(n,r)}}function cg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Th(n,t))return;e.uniform2iv(this.addr,t),Eh(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Th(n,t))return;e.uniform3iv(this.addr,t),Eh(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Th(n,t))return;e.uniform4iv(this.addr,t),Eh(n,t)}}function fg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Th(n,t))return;e.uniform2uiv(this.addr,t),Eh(n,t)}}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Th(n,t))return;e.uniform3uiv(this.addr,t),Eh(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Th(n,t))return;e.uniform4uiv(this.addr,t),Eh(n,t)}}function gg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _g(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?gg(mh):ph,n.setTexture2D(t||a,i)}function vg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||_h,i)}function yg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?gg(hh):vh,n.setTextureCube(t||a,i)}function bg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||gh,i)}function xg(e){switch(e){case 5126:return tg;case 35664:return ng;case 35665:return rg;case 35666:return ig;case 35674:return ag;case 35675:return og;case 35676:return sg;case 5124:case 35670:return cg;case 35667:case 35671:return lg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return bg}}function Sg(e,t){e.uniform1fv(this.addr,t)}function Cg(e,t){let n=wh(t,this.size,2);e.uniform2fv(this.addr,n)}function wg(e,t){let n=wh(t,this.size,3);e.uniform3fv(this.addr,n)}function Tg(e,t){let n=wh(t,this.size,4);e.uniform4fv(this.addr,n)}function Eg(e,t){let n=wh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function e_(e,t){let n=wh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function t_(e,t){let n=wh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function n_(e,t){e.uniform1iv(this.addr,t)}function r_(e,t){e.uniform2iv(this.addr,t)}function i_(e,t){e.uniform3iv(this.addr,t)}function a_(e,t){e.uniform4iv(this.addr,t)}function o_(e,t){e.uniform1uiv(this.addr,t)}function s_(e,t){e.uniform2uiv(this.addr,t)}function c_(e,t){e.uniform3uiv(this.addr,t)}function l_(e,t){e.uniform4uiv(this.addr,t)}function u_(e,t,n){let r=this.cache,i=t.length,a=eg(n,i),o;Th(r,a)||(e.uniform1iv(this.addr,a),Eh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?gg(mh):ph;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function d_(e,t,n){let r=this.cache,i=t.length,a=eg(n,i);Th(r,a)||(e.uniform1iv(this.addr,a),Eh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||_h,a[e])}function f_(e,t,n){let r=this.cache,i=t.length,a=eg(n,i),o;Th(r,a)||(e.uniform1iv(this.addr,a),Eh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?gg(hh):vh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function p_(e,t,n){let r=this.cache,i=t.length,a=eg(n,i);Th(r,a)||(e.uniform1iv(this.addr,a),Eh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||gh,a[e])}function m_(e){switch(e){case 5126:return Sg;case 35664:return Cg;case 35665:return wg;case 35666:return Tg;case 35674:return Eg;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return r_;case 35668:case 35672:return i_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return s_;case 36295:return c_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}var h_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xg(t.type)}},g_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m_(t.type)}},__=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},v_=/(\w+)(\])?(\[|\.)?/g;function y_(e,t){e.seq.push(t),e.map[t.id]=t}function b_(e,t,n){let r=e.name,i=r.length;for(v_.lastIndex=0;;){let a=v_.exec(r),o=v_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){y_(n,l===void 0?new h_(s,e,t):new g_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new __(s),y_(n,e)),n=e}}}var x_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);b_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function S_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var C_=37297,w_=0;function T_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var E_=new B;function e1(e){tr._getMatrix(E_,tr.workingColorSpace,e);let t=`mat3( ${E_.elements.map(e=>e.toFixed(4))} )`;switch(tr.getTransfer(e)){case vt:return[t,`LinearTransferOETF`];case yt:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function t1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+T_(e.getShaderSource(t),r)}return i}var n1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},r1=new z;function i1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function a1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function o1(e){return e!==``}function s1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function c1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l1=/^[ \t]*#include +<([\w\d./]+)>/gm;function u1(e){return e.replace(l1,d1)}function d1(e,t){let n=U[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return u1(n)}var f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p1(e){return e.replace(f1,m1)}function m1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function h1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var g1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},_1={302:`ENVMAP_MODE_REFRACTION`},v1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function y1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return g1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:_1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:v1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(o1).join(`
`),p=i1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(o1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(o1).join(`
`)).length>0&&(g+=`
`)):(h=[h1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(o1).join(`
`),g=[h1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=n1[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,function(e,t){let n=e1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(tr.getLuminanceCoefficients(r1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${r1.x.toFixed(4)}, ${r1.y.toFixed(4)}, ${r1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(o1).join(`
`)),o=u1(o),o=s1(o,n),o=c1(o,n),s=u1(s),s=s1(s,n),s=c1(s,n),o=p1(o),s=p1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=S_(i,i.VERTEX_SHADER,v),x=S_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=t1(i,b,`vertex`),n=t1(i,x,`fragment`);I(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new x_(i,m),w=a1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,C_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=w_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var b1=0,x1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new S1(e),t.set(e,n)),n}},S1=class{constructor(e){this.id=b1++,this.code=e,this.usedTimes=0}};function C1(e,t,n,r,i,a){let o=new ei,s=new x1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=um[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,j=!!i.matcap,ae=!!x,oe=ae&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,et=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=Se&&!!i.transmissionMap,lt=Se&&!!i.thicknessMap,ut=!!i.gradientMap,M=!!i.alphaMap,dt=i.alphaTest>0,ft=!!i.alphaHash,pt=!!i.extensions,N=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(N=e.toneMapping);let mt=oe?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,P={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:tr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:j,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:oe,envMapMaxLod:oe?mt.length-1:null,envMapSize:oe?mt[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:M,alphaTest:dt,alphaHash:ft,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:M&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||M),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:N,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&tr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&tr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return P.vertexUv1s=c.has(1),P.vertexUv2s=c.has(2),P.vertexUv3s=c.has(3),c.clear(),P},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=um[t];n=yu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new y1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function w1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function T1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||T1),r.length>1&&r.sort(t||E1),i.length>1&&i.sort(t||E1)}}}function t0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new e0,e.set(t,[i])):n>=r.length?(i=new e0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function n0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new H};break;case`SpotLight`:n={position:new z,direction:new z,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function r0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var i0=0;function a0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function o0(e){let t=new n0,n=r0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new V,o=new V;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(a0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=i0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function s0(e){let t=new o0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function c0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new s0(e),t.set(n,[a])):r>=i.length?(a=new s0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var l0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,d0=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],f0=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],p0=new V,m0=new z,h0=new z;function g0(e,t,n){let r=new cl,a=new R,o=new R,c=new fr,l=new Eu,u=new ed,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Su({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:l0,fragmentShader:u0}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new To;y.setAttribute(`position`,new so(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ac(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){F(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new mr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new su(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Ep(a.x),p.map.depthTexture=new cu(a.x,h)):(p.map=new mr(a.x,a.y),p.map.depthTexture=new su(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),m0.setFromMatrixPosition(d.matrixWorld),e.position.copy(m0),h0.copy(e.position),h0.add(d0[t]),e.up.copy(f0[t]),e.lookAt(h0),e.updateMatrixWorld(),n.makeTranslation(-m0.x,-m0.y,-m0.z),p0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(p0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new mr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _0(e,t){let n=new function(){let t=!1,n=new fr,r=null,i=new fr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=cn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let re=null,A={},ie=e.getParameter(e.SCISSOR_BOX),j=e.getParameter(e.VIEWPORT),ae=new fr().fromArray(ie),oe=new fr().fromArray(j);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function v0(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new R,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):en(`canvas`)}function O(e,t,n){let r=1,i=ot(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ee(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function te(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ne(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?vt:tr.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return ee(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function j(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ae(e){se(e.target)}function oe(e){ce(e.target)}function se(e){e.removeEventListener(`dispose`,ae),j(e),le(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ce(e){e.removeEventListener(`dispose`,oe),j(e),de(e)}function le(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ue(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ue(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function de(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&se(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let fe=0;function pe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function me(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ce(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function he(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?we(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ge={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},_e={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ve={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ye(t,n){let r=n.magFilter,o=n.minFilter;if(n.type===1015&&n.format!==1026&&n.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((r!==1003||o!==1003&&o!==1004)&&on(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),r=i,o=o!==1003&&o!==1006&&n.mipmaps.length>0?a:i),e.texParameteri(t,e.TEXTURE_WRAP_S,ge[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,ge[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,ge[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,_e[r]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,_e[o]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ve[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function be(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ae),ie(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=pe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ue(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function xe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Se(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=xe(r.start,n.width,4),c=xe(t.start,n.width,4);r.start<=i+1&&s===c&&xe(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function Ce(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=be(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=tr.getPrimaries(tr.workingColorSpace),r=n.colorSpace===``?null:tr.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=O(n.image,!1,p.maxTextureSize);c=at(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=ne(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);ye(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=A(n,c);if(n.isDepthTexture)f=re(n.format===D,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&Se(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=Sp(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=Sp(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=ot(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=ot(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);ee(n)&&n.mipmapsAutoUpdate===!0&&k(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function we(t,n,r){if(n.image.length!==6)return;let i=be(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=tr.getPrimaries(tr.workingColorSpace),s=n.colorSpace===``?null:tr.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=at(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ne(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=A(n,h),C;if(ye(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=re(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=ot(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}ee(n)&&n.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Te(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ne(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),it(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,rt(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;it(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ne(a.internalFormat,o,s,a.normalized,a.colorSpace);it(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function et(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?he(n.depthTexture,0):me(n.depthTexture,0);let s=a.__webglTexture,c=rt(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)it(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)it(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function tt(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)et(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?et(n.__webglFramebuffer[0],t,0):et(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Ee(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Ee(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let nt=[];function rt(e){return Math.min(p.maxSamples,e.samples)}function it(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function at(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(tr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=fe;return e>=p.maxTextures&&F(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),fe+=1,e},this.resetTextureUnits=function(){fe=0},this.getTextureUnits=function(){return fe},this.setTextureUnits=function(e){fe=e},this.setTexture2D=me,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Ce(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Ce(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=he,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Te(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&tt(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,oe),ie(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&it(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ne(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=rt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Ee(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ye(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Te(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Te(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);ee(n)?k(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ye(s,i),Te(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),ee(i)&&k(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ye(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Te(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Te(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);ee(n)?k(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&tt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(ee(r)&&r.mipmapsAutoUpdate===!0){let t=te(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(it(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(nt.length=0,nt.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&nt.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,nt))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=it,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ce(t):se(t))}C.clear(),b.clear()}}function y0(e,t){return{convert:function(n,r=``){let i,a=tr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var b0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,S0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Su({vertexShader:b0,fragmentShader:x0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ac(new fu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},C0=class extends ln{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new S0,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new R,ee=null,k=null,te=new Cf;te.viewport=new fr;let ne=new Cf;ne.viewport=new fr;let re=[te,ne],A=new dp,ie=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new xi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new xi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new xi,C[e]=t),t.getHandSpace()};function ae(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ie=null,j=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new mr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new su(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new mr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(ie!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,j=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),le(e,A,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let ue=null,de=new wp;de.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new Cf,o.layers.enable(n),o.viewport=new fr,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new lu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},w0=new V,T0=new B;T0.set(-1,0,0,0,1,0,0,0,1);function E0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(w0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(T0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,vu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function ev(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nv=null;function rv(){return nv===null&&(nv=new yc(tv,16,16,k,_),nv.name=`DFG_LUT`,nv.minFilter=s,nv.magFilter=s,nv.wrapS=n,nv.wrapT=n,nv.generateMipmaps=!1,nv.needsUpdate=!0),nv}var iv=class{constructor(e={}){let{canvas:t=tn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([ne,te,ee]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,re=[],A=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=gt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new fr,ge=new fr,_e=null,ve=new H(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new fr(0,0,be,xe),Ee=new fr(0,0,be,xe),et=!1,tt=new cl,nt=new ul,rt=!1,it=!1,at=new V,ot=new z,st=new fr,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let M=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,N,mt,P,ht,_t,vt,yt,bt,xt,St,Ct,Tt,Et,en,nn,an,on,cn,ln,un,dn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mn,!1),t.addEventListener(`webglcontextrestored`,L,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),M===null){let t=`webgl2`;if((M=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}fn()}catch(e){throw t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,L,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),I(`WebGLRenderer: `+e.message),e}function fn(){ft=new ah(M),ft.init(),ln=new y0(M,ft),pt=new _m(M,ft,e,ln),N=new _0(M,ft),pt.reversedDepthBuffer&&m&&N.buffers.depth.setReversed(!0),se=M.createFramebuffer(),ce=M.createFramebuffer(),le=M.createFramebuffer(),mt=new ch(M),P=new w1,ht=new v0(M,ft,N,P,pt,ln,mt),_t=new ih(j),vt=new Tp(M),un=new hm(M,vt),yt=new oh(M,vt,mt,un),bt=new uh(M,yt,vt,un,mt),an=new lh(M,pt,ht),Et=new vm(P),xt=new C1(j,_t,ft,pt,un,Et),St=new E0(j,P),Ct=new t0,Tt=new c0(ft),nn=new mm(j,_t,N,bt,x,s),en=new g0(j,bt,pt),dn=new ev(M,mt,pt,N),on=new gm(M,ft,mt),cn=new sh(M,ft,mt),mt.programs=xt.programs,j.capabilities=pt,j.extensions=ft,j.properties=P,j.renderLists=Ct,j.shadowMap=en,j.state=N,j.info=mt}S!==1009&&(ie=new fh(S,t.width,t.height,o,r,i));let pn=new C0(j,M);this.xr=pn,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){pn.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)I(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),N.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),N.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){N.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=C.has(t)}if(e){let e=fe.texture.type,t=w.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,M.clearBufferuiv(M.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,M.clearBufferiv(M.COLOR,0,E))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,L,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),ie!==null&&ie.dispose(),nn.dispose(),Ct.dispose(),Tt.dispose(),ht.dispose(),P.dispose(),_t.dispose(),bt.dispose(),yt.dispose(),un.dispose(),dn.dispose(),xt.dispose(),pn.dispose(),pn.removeEventListener(`sessionstart`,yn),pn.removeEventListener(`sessionend`,bn),xn.stop()};function mn(e){e.preventDefault(),rn(`WebGLRenderer: Context Lost.`),ae=!0}function L(){rn(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;fn(),mt.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function hn(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=P.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),P.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ir(e,t,n,r,i);N.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=yt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;un.setup(i,r,s,n,c);let h,g=on;if(c!==null&&(h=vt.get(c),(g=cn).setIndex(h)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*ut()),g.setMode(M.LINES)):g.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*ut()),i.isLineSegments?g.setMode(M.LINES):i.isLineLoop?g.setMode(M.LINE_LOOP):g.setMode(M.LINE_STRIP)}else i.isPoints?g.setMode(M.POINTS):i.isSprite&&g.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?vt.get(c).bytesPerElement:1,o=P.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _n(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&Et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),k=Tt.get(n),k.init(t),A.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),oe!==null&&oe.updateLights(k.state.lightsArray),it=this.localClippingEnabled,(rt=Et.init(this.clippingPlanes,it))===!0&&Et.setGlobalState(this.clippingPlanes,t),oe!==null&&en.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),k=A.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=P.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){xn.stop()}function bn(){xn.start()}let xn=new wp;xn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){vn=e,pn.setAnimationLoop(e),e===null?xn.stop():xn.start()},pn.addEventListener(`sessionstart`,yn),pn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=pn.enabled===!0&&pn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(j,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pn.enabled===!0&&pn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(pn.cameraAutoUpdate===!0&&pn.updateCamera(t),t=pn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,fe),k=Tt.get(e,A.length),k.init(t),k.state.textureUnits=ht.getTextureUnits(),A.push(k),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,wt,t.reversedDepth),it=this.localClippingEnabled,rt=Et.init(this.clippingPlanes,it),O=Ct.get(e,re.length),O.init(),re.push(O),this.info.render.frame++,pn.enabled===!0&&pn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&R(e,t,-1/0,j.sortObjects)}R(e,t,0,j.sortObjects),O.finish(),oe!==null&&oe.updateLights(k.state.lightsArray),j.sortObjects===!0&&O.sort(Ce,we),(lt=pn.enabled===!1||pn.isPresenting===!1||pn.hasDepthSensing()===!1)&&nn.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&Et.beginShadows();let i=k.state.shadowsArray;if(en.render(i,e,t),rt===!0&&Et.endShadows(),(r&&ie.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);lt&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(O,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),lt&&nn.render(e),Sn(O,e,t)}fe!==null&&de===0&&(ht.updateMultisampleRenderTarget(fe),ht.updateRenderTargetMipmap(fe)),r&&ie.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),un.resetDefaultState(),pe=-1,me=null,A.pop(),A.length>0?(k=A[A.length-1],ht.setTextureUnits(k.state.textureUnits),rt===!0&&Et.setGlobalState(j.clippingPlanes,k.state.camera)):k=null,re.pop(),O=re.length>0?re[re.length-1]:null,oe!==null&&oe.renderEnd()};function R(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=bt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,st.z,s,t)}}else a.visible&&O.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)R(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),rt===!0&&Et.setGlobalState(j.clippingPlanes,n),r&&N.viewport(he.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new mr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tr.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),d=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(ve),(ye=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),lt&&nn.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),rt===!0&&Et.setGlobalState(j.clippingPlanes,r),wn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,B(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,d),j.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),j.toneMapping=f}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&B(o,t,n,s,l,c)}}function B(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=ct);let r=P.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=xt.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,j),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Et.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e,t,n,r,i){let a=P.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=x_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=P.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e,t,n,r,i){t.isScene!==!0&&(t=ct),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=fe===null?j.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:tr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=_t.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=P.get(r),y=k.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;Et.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Et.numPlanes||v.numIntersection!==Et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tn(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?er(r,t,i,s,h):En(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(N.useProgram(S.program)&&(T=w=C=!0),r.id!==pe&&(pe=r.id,w=!0),C||me!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(M,`projectionMatrix`,e.projectionMatrix),E.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(M,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&E.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(M,`sunShadowMap`,y.state.sunShadowMap,ht),y.state.directionalShadowMap.length>0&&E.setValue(M,`directionalShadowMap`,y.state.directionalShadowMap,ht),y.state.spotShadowMap.length>0&&E.setValue(M,`spotShadowMap`,y.state.spotShadowMap,ht),y.state.pointShadowMap.length>0&&E.setValue(M,`pointShadowMap`,y.state.pointShadowMap,ht)),i.isSkinnedMesh){E.setOptional(M,i,`bindMatrix`),E.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(M,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(E.setOptional(M,i,`batchingTexture`),E.setValue(M,`batchingTexture`,i._matricesTexture,ht),E.setOptional(M,i,`batchingIdTexture`),E.setValue(M,`batchingIdTexture`,i._indirectTexture,ht),E.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(M,`batchingColorTexture`,i._colorsTexture,ht));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&an.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=rv()),w){if(E.setValue(M,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&ar(O,T),a&&r.fog===!0&&St.refreshFogUniforms(O,a),St.refreshMaterialUniforms(O,r,Se,xe,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}x_.upload(M,nr(v),O,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(x_.upload(M,nr(v),O,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(M,`center`,i.center),E.setValue(M,`modelViewMatrix`,i.modelViewMatrix),E.setValue(M,`normalMatrix`,i.normalMatrix),E.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dn.update(n,S),dn.bind(n,S)}}return S}function ar(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=P.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),P.get(e.texture).__webglTexture=t,P.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=P.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=P.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,N.viewport(he),N.scissor(ge),N.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,P.get(e.texture).__webglTexture,P.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&P.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=P.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?P.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(he),N.scissor(ge),N.setScissorTest(_e),i){let r=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=P.get(e.textures[t]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}pe=-1};function or(e){let t=P.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a)}finally{N.bindFramebuffer(M.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let f=or(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,ln.convert(u),ln.convert(d),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(M.READ_FRAMEBUFFER,o);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await sn(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(p),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),N.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=P.get(e),r=P.get(t),h=P.get(n.__renderTarget),g=P.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||P.has(e)){let n=P.get(e),r=P.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,ce),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){P.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,N.reset(),un.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tr._getDrawingBufferColorSpace(e),t.unpackColorSpace=tr._getUnpackColorSpace()}},av={Common:`#f4efe2`,Uncommon:`#58d15e`,Rare:`#ff4a36`},ov=[{name:`Spare Capacitor`,effect:`+1 dash charge`,rarity:`Common`,color:`#58d8ff`},{name:`Quick Coil`,effect:`-15% dash recharge time`,rarity:`Common`,color:`#7fb6ff`},{name:`Spring Soles`,effect:`+12% jump height`,rarity:`Common`,color:`#9cff80`},{name:`Magnet Rig`,effect:`+3 m scrap pickup radius`,rarity:`Common`,color:`#d8d8e6`},{name:`Scrap Sifter`,effect:`+10% scrap from kills`,rarity:`Common`,color:`#ffb440`},{name:`Patch Kit`,effect:`Heal 3 HP on kill`,rarity:`Common`,color:`#66ff74`},{name:`Plating`,effect:`+25 max HP`,rarity:`Common`,color:`#9a9eae`},{name:`Overclock Chip`,effect:`+8% fire rate`,rarity:`Common`,color:`#ffd91a`,price:75},{name:`Extra Spring`,effect:`+1 air jump`,rarity:`Uncommon`,color:`#80ffb4`},{name:`Bubble Shield`,effect:`Shield of 10% max HP, recharges after 4 s out of combat`,rarity:`Uncommon`,color:`#66ccff`,price:125},{name:`Momentum Converter`,effect:`+2% damage per 1 m/s above run speed`,rarity:`Uncommon`,color:`#ff8033`,price:125},{name:`Slide Spurs`,effect:`+10% slide boost`,rarity:`Uncommon`,color:`#e69a4c`},{name:`Wall Grippers`,effect:`+0.4 s wall-run time`,rarity:`Uncommon`,color:`#b380e6`},{name:`Lucky Coin`,effect:`Chance for crates to offer an extra card`,rarity:`Uncommon`,color:`#ffe666`,price:125},{name:`Adrenal Pump`,effect:`+15% move speed for 3 s after a kill`,rarity:`Uncommon`,color:`#ff4d59`,price:125},{name:`Recycler`,effect:`10% chance on kill to refund a dash charge`,rarity:`Uncommon`,color:`#59e699`,price:125},{name:`Afterburner`,effect:`Dashing leaves a burning trail`,rarity:`Rare`,color:`#ff660d`},{name:`Kinetic Hoop`,effect:`Landing faster than 15 m/s sends out a shockwave`,rarity:`Rare`,color:`#e633e6`,price:200},{name:`Second Wind`,effect:`Survive a lethal hit once at 50% HP (consumed)`,rarity:`Rare`,color:`#ffffff`,price:200},{name:`Hard Light Wings`,effect:`Hold jump in the air to glide`,rarity:`Rare`,color:`#99ffff`,price:200}],sv=e=>ov.findIndex(t=>t.name===e),cv=e=>`icons/T_Mod_${e.replace(/[ -]/g,``)}.png`,G=Math.PI*2,lv=Math.PI/180,K=(e,t,n)=>e<t?t:e>n?n:e,uv=(e,t,n)=>e+(t-e)*n,dv=e=>{let t=K(e,0,1);return t*t*(3-2*t)},fv=(e,t,n,r)=>e+(t-e)*K(n*r,0,1),pv=e=>((e=(e+Math.PI)%G)<0?e+G:e)-Math.PI,q=(e,t)=>e+Math.random()*(t-e),mv=(e,t)=>Math.floor(q(e,t+1)),hv=e=>e[Math.floor(Math.random()*e.length)],gv=class{s;constructor(e){this.s=e>>>0}next(){this.s=this.s+0x6d2b79f5>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+this.next()*(t-e)}int(e,t){return Math.floor(this.range(e,t+1))}bool(){return this.next()<.5}},_v=(e=0,t=0,n=0)=>({x:e,y:t,z:n}),vv=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),yv=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),bv=(e,t)=>({x:Math.cos(e)*Math.cos(t),y:Math.sin(t),z:Math.sin(e)*Math.cos(t)});function xv(e,t){if(t<=0)return e;let n=uv(1,Math.cos(t),Math.random()),r=Math.sqrt(1-n*n),i=Math.random()*G,a=Math.abs(e.y)<.9?{x:e.z,y:0,z:-e.x}:{x:0,y:-e.z,z:e.y},o=Math.hypot(a.x,a.y,a.z),s=a.x/o,c=a.y/o,l=a.z/o,u=e.y*l-e.z*c,d=e.z*s-e.x*l,f=e.x*c-e.y*s,p=Math.cos(i)*r,m=Math.sin(i)*r;return{x:e.x*n+s*p+u*m,y:e.y*n+c*p+d*m,z:e.z*n+l*p+f*m}}var Sv={p:{x:0,y:0,z:0},q:[0,0,0,1]};function Cv(e,t){return[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]]}function wv(e,t){let n=2*(e[1]*t.z-e[2]*t.y),r=2*(e[2]*t.x-e[0]*t.z),i=2*(e[0]*t.y-e[1]*t.x);return{x:t.x+e[3]*n+e[1]*i-e[2]*r,y:t.y+e[3]*r+e[2]*n-e[0]*i,z:t.z+e[3]*i+e[0]*r-e[1]*n}}var Tv=(e,t,n,r)=>{let i=Math.sin(r/2);return[e*i,t*i,n*i,Math.cos(r/2)]},Ev=(e,t,n=0)=>Cv(Cv(Tv(0,1,0,-t),Tv(0,0,1,e)),Tv(1,0,0,n)),ey=(e,t)=>{let n=wv(e.q,t);return{x:n.x+e.p.x,y:n.y+e.p.y,z:n.z+e.p.z}},ty=(e,t)=>({p:ey(e,t.p),q:Cv(e.q,t.q)});function ny(e,t,n){let r=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3],i=r<0?-1:1;r*=i;let a=1-n,o=n*i;if(r<.9995){let e=Math.acos(r),t=Math.sin(e);a=Math.sin((1-n)*e)/t,o=Math.sin(n*e)/t*i}let s=[e[0]*a+t[0]*o,e[1]*a+t[1]*o,e[2]*a+t[2]*o,e[3]*a+t[3]*o],c=Math.hypot(...s);return[s[0]/c,s[1]/c,s[2]/c,s[3]/c]}var ry=[`Barrel`,`Optic`,`Underbarrel`,`Magazine`,`Stock`,`Rail`,`Receiver`],iy=[`Scattergun`,`Autorifle`,`Longshot`],ay={Precision:{color:`#e8e4d8`,adjective:`Precise`,bonus:`+15% crit chance`},Auto:{color:`#ffc21a`,adjective:`Rapid`,bonus:`+20% fire rate`},Split:{color:`#46c45a`,adjective:`Splitting`,bonus:`Shots split into 2 on hit`},Bounce:{color:`#ff6fb1`,adjective:`Bouncy`,bonus:`+1 ricochet`},Junk:{color:`#a07a52`,adjective:`Janky`},Fire:{color:`#ff7a1a`,adjective:`Blazing`,bonus:`Hits ignite for 3 s`},Boom:{color:`#e2402a`,adjective:`Explosive`,bonus:`Blasts get bigger`},Shock:{color:`#3fd6e8`,adjective:`Shocking`,bonus:`Hits arc to 1 more enemy`}},oy=Object.keys(ay),sy=[{name:`LIGHT`,bulk:0,speed:1,aim:.15,note:``},{name:`HEAVY`,bulk:25,speed:.92,aim:.25,note:`Slower, but sturdier`},{name:`MONSTROUS`,bulk:60,speed:.84,aim:.4,note:`Even slower. It's getting silly`},{name:`OVERKILL`,bulk:100,speed:.75,aim:.6,note:`+25% damage. Fire mid-air to recoil jump`}],cy=e=>e>=100?3:e>=60?2:+(e>=25),ly={damage:10,fireRate:3,magSize:18,reloadTime:1.2,spread:1,projSpeed:150,critChance:.05,ricochets:0,splits:0,zoom:1.2,aimTime:.15,pellets:1,pierce:0,recoil:1,critMult:2,headshotMult:1,adsSpreadMult:.4,shellReload:!1,falloffStart:0,bulk:0,tier:0,barrels:1,damageMult:1,routeParts:0,routeSet:!1,chain:0,blastRadius:0},uy={Pistol:{},Scattergun:{damage:8,fireRate:1.2,magSize:8,reloadTime:.4,spread:8,projSpeed:120,pellets:8,shellReload:!0,adsSpreadMult:.75,falloffStart:25,recoil:1.6},Autorifle:{damage:9,fireRate:10,magSize:30,reloadTime:1.6,spread:2,projSpeed:180,adsSpreadMult:.35,recoil:.4},Longshot:{damage:90,fireRate:.8,magSize:5,reloadTime:2,spread:4,projSpeed:300,pierce:2,headshotMult:3,adsSpreadMult:0,recoil:3,zoom:2.2}},dy=e=>({...ly,...uy[e],route:e,flags:new Set}),fy={Pistol:``,Scattergun:`+2 pellets`,Autorifle:`+15% fire rate`,Longshot:`headshots refund the round`},py={Pistol:`SM_Pistol_Grip`,Scattergun:`SM_Grip_Scattergun`,Autorifle:`SM_Grip_Autorifle`,Longshot:`SM_Grip_Longshot`},my=`SM_Pistol_Base`,hy=(e,t,n)=>({x:e/100,y:n/100,z:t/100}),gy=(e,t,n=0,r=0,i=0)=>({type:e,at:{p:t,q:n||r||i?Ev(n*lv,r*lv,i*lv):Sv.q}}),_y={Barrel:hy(15,0,2),Optic:hy(0,0,4.5),Underbarrel:hy(5,0,-4.5),Magazine:hy(-8,0,-15.5),Stock:hy(-13,0,0),Rail:hy(3,2.5,.5),Receiver:hy(0,0,0)},vy={Pistol:hy(17,0,2),Scattergun:hy(31,0,2),Autorifle:hy(28,0,2),Longshot:hy(46,0,2)},yy=(e,t,n,r,i,a,o={})=>({name:e,mesh:`SM_${t}`,slot:n,tags:r,bulk:i,desc:a,mods:[],children:[],flags:[],...o}),by=(e,t)=>({stat:e,flat:t}),xy=(e,t)=>({stat:e,pct:t}),J=[yy(`Long Barrel`,`Barrel_Long`,`Barrel`,[`Precision`],4,`+25% damage, +30% projectile speed`,{mods:[xy(`damage`,.25),xy(`projSpeed`,.3)],muzzle:hy(31,0,0)}),yy(`Sawn Stub`,`Barrel_SawnStub`,`Barrel`,[`Auto`],2,`+30% fire rate, +40% spread`,{mods:[xy(`fireRate`,.3),xy(`spread`,.4)],muzzle:hy(8,0,0)}),yy(`Barrel Splitter`,`Barrel_Splitter`,`Barrel`,[`Split`],8,`-10% damage. Adds 2 barrel sockets; empty ones fire too`,{mods:[xy(`damage`,-.1)],children:[gy(`Barrel`,hy(7,-4.5,0),0,-9),gy(`Barrel`,hy(7,4.5,0),0,9)],muzzle:hy(6,0,0)}),yy(`Rubber Liner`,`Barrel_RubberLiner`,`Barrel`,[`Bounce`],3,`Shots ricochet once`,{mods:[by(`ricochets`,1)],muzzle:hy(18,0,0)}),yy(`Red Dot`,`Optic_RedDot`,`Optic`,[`Precision`],2,`+10% crit, faster aim, a little zoom`,{mods:[by(`critChance`,.1),by(`aimTime`,-.05),by(`zoom`,.3)]}),yy(`Piggyback Mount`,`Optic_PiggybackMount`,`Optic`,[`Junk`],3,`+5% crit, zoom. Adds an optic socket on top`,{mods:[by(`critChance`,.05),by(`zoom`,.5)],children:[gy(`Optic`,hy(.5,0,6.5),-4,0,7)],price:50}),yy(`Drum Mag`,`Magazine_Drum`,`Magazine`,[`Auto`],8,`+40 rounds, +0.4 s reload`,{mods:[by(`magSize`,40),by(`reloadTime`,.4)]}),yy(`Mag Coupler`,`Magazine_Coupler`,`Magazine`,[`Junk`],4,`+10 rounds. Adds a magazine socket`,{mods:[by(`magSize`,10)],children:[gy(`Magazine`,hy(5,0,-9),12)]}),yy(`Incendiary Rounds`,`Magazine_Incendiary`,`Magazine`,[`Fire`],3,`Hits ignite enemies for 3 s`,{flags:[`ignite`]}),yy(`Grenade Tube`,`Underbarrel_GrenadeTube`,`Underbarrel`,[`Boom`],9,`Alt-fire (Q / middle mouse) lobs a grenade, 6 s cooldown`,{flags:[`grenade`],muzzle:hy(20,0,-3),price:100}),yy(`Rail Adapter`,`Rail_Adapter`,`Rail`,[`Junk`],3,`Adds 2 rail sockets`,{children:[gy(`Rail`,hy(-3.5,2.5,1.5),0,0,-10),gy(`Rail`,hy(3.5,2.5,-1.5),0,8,10)]}),yy(`Bouncy Ball Hopper`,`Rail_BouncyBallHopper`,`Rail`,[`Bounce`,`Junk`],6,`+1 ricochet`,{mods:[by(`ricochets`,1)],price:75}),yy(`Scattergun Kit`,`Receiver_ScattergunKit`,`Receiver`,[`Split`],6,`A pump SCATTERGUN: 8 pellets, 8 shells loaded one at a time. Close kills refund a shell. Shoot straight down mid-air to shot-jump.`,{route:`Scattergun`,convertTo:`Scattergun`,children:[gy(`Underbarrel`,hy(20,0,-5.5))]}),yy(`Autorifle Kit`,`Receiver_AutorifleKit`,`Receiver`,[`Auto`],8,`A full-auto AUTORIFLE: 10 shots a second, 30 rounds. Every hit in a row adds +2% damage, up to +30%.`,{route:`Autorifle`,convertTo:`Autorifle`,children:[gy(`Magazine`,hy(4,0,-12.5),-8)]}),yy(`Longshot Kit`,`Receiver_LongshotKit`,`Receiver`,[`Precision`],10,`A bolt-action LONGSHOT: 90 damage, 3x headshots, pierces 2. Shots fired mid-air or mid-slide are perfect and deal +50%.`,{route:`Longshot`,convertTo:`Longshot`,children:[gy(`Optic`,hy(12,0,4.5))]}),yy(`Choke`,`Barrel_Choke`,`Barrel`,[`Precision`],3,`-40% spread, +20% pellet damage`,{route:`Scattergun`,mods:[xy(`spread`,-.4),xy(`damage`,.2)],muzzle:hy(9,0,0)}),yy(`Dragon Shells`,`Magazine_DragonShells`,`Magazine`,[`Fire`],4,`Pellets set enemies on fire`,{route:`Scattergun`,flags:[`ignite`],price:150}),yy(`Double Pump`,`Underbarrel_DoublePump`,`Underbarrel`,[`Auto`],8,`Every pull fires twice for one shell`,{route:`Scattergun`,flags:[`doublePump`],price:200}),yy(`Heavy Barrel`,`Barrel_Heavy`,`Barrel`,[`Precision`],6,`+20% damage, -30% spread`,{route:`Autorifle`,mods:[xy(`damage`,.2),xy(`spread`,-.3)],muzzle:hy(24,0,0)}),yy(`Belt Feed`,`Magazine_BeltFeed`,`Magazine`,[`Auto`],12,`A 120-round belt with no reload. Empty it and the gun overheats for 3 s`,{route:`Autorifle`,flags:[`beltFeed`],price:200}),yy(`Gyro Grip`,`Underbarrel_GyroGrip`,`Underbarrel`,[`Precision`],4,`Full accuracy while hopping or sliding`,{route:`Autorifle`,flags:[`gyro`],price:150}),yy(`Anti-Material Barrel`,`Barrel_AntiMaterial`,`Barrel`,[`Boom`],12,`+100% damage. The recoil shoves you backwards`,{route:`Longshot`,flags:[`antiMaterial`],mods:[xy(`damage`,1)],muzzle:hy(38,0,0),price:200}),yy(`Penetrator Rounds`,`Magazine_Penetrator`,`Magazine`,[`Precision`],3,`Shots pierce every enemy and punch through thin cover`,{route:`Longshot`,flags:[`penetrator`],price:175}),yy(`Quickscope Stock`,`Stock_Quickscope`,`Stock`,[`Precision`],2,`Aim down sights 50% faster`,{route:`Longshot`,mods:[xy(`aimTime`,-.5)]}),yy(`Padded Stock`,`Stock_Padded`,`Stock`,[`Junk`],3,`-25% recoil`,{mods:[xy(`recoil`,-.25)]}),yy(`Carbon Weave Stock`,`Stock_CarbonWeave`,`Stock`,[`Precision`],-15,`-15 Bulk. Featherweight`),yy(`Second Gun`,`Stock_SecondGun`,`Stock`,[`Junk`,`Split`],6,`A whole second gun bolted on backwards. Its barrel socket fires behind you`,{children:[gy(`Barrel`,hy(-17,0,1),0,180)],price:150}),yy(`Bipod Stock`,`Stock_Bipod`,`Stock`,[`Precision`],4,`+50% damage while crouched or sliding`,{flags:[`crouchDamage`],price:75}),yy(`Long Glass`,`Optic_LongGlass`,`Optic`,[`Precision`],4,`Big zoom, +20% crit damage. Adds an optic socket on top`,{mods:[by(`zoom`,1.5),xy(`critMult`,.2)],children:[gy(`Optic`,hy(1,0,6.2))],price:100}),yy(`Holo Sight`,`Optic_Holo`,`Optic`,[`Auto`],2,`+10% crit, faster aim, a touch of zoom`,{mods:[by(`critChance`,.1),by(`aimTime`,-.05),by(`zoom`,.15)]}),yy(`Capacitor Cell`,`Magazine_Capacitor`,`Magazine`,[`Shock`],5,`Hits arc to 1 nearby enemy for 40% damage`,{flags:[`chain`],price:125}),yy(`Toaster`,`Underbarrel_Toaster`,`Underbarrel`,[`Fire`,`Junk`],7,`Every reload launches a slice of burning toast`,{flags:[`toaster`],muzzle:hy(4,0,-1),price:100}),yy(`Taser Prongs`,`Underbarrel_TaserProngs`,`Underbarrel`,[`Shock`],3,`Hits within 6 m stun enemies for 0.5 s`,{flags:[`stun`]}),yy(`Foregrip`,`Underbarrel_Foregrip`,`Underbarrel`,[`Precision`],2,`-30% recoil. Adds a rail socket`,{mods:[xy(`recoil`,-.3)],children:[gy(`Rail`,hy(0,2,-3))]}),yy(`Laser Sight`,`Rail_LaserSight`,`Rail`,[`Precision`],1,`-30% spread`,{mods:[xy(`spread`,-.3)]}),yy(`Blast Plate`,`Rail_BlastPlate`,`Rail`,[`Boom`],5,`Hits set off a small blast (30% damage)`,{flags:[`blast`],price:125})],Sy=e=>J.findIndex(t=>t.name===e),Cy=e=>J.findIndex(t=>t.convertTo===e),wy=new Map;function Ty(){for(let e of J){let t=wy.get(e.mesh)?.sockets;t&&(e.muzzle&&t.Muzzle&&(e.muzzle=t.Muzzle),e.children.forEach((e,n)=>{let r=t[`${e.type}_${n}`];r&&(e.at.p=r)}))}}function Ey(e,t){try{return{...t,...JSON.parse(localStorage.getItem(e)??`{}`)}}catch{return{...t}}}function e2(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var t2={sensitivity:1.6,zoomRatio:1,fov:95,invertY:!1,touchLook:1,autoFire:!0,aimAssist:!0,master:.8,music:.55,sfx:.9,quality:`auto`,outline:1,halftone:.6,shake:1,minimap:!0,damageNumbers:!0,showFps:!1},n2=Ey(`overkill.settings`,t2),r2=()=>e2(`overkill.settings`,n2),i2={credit:0,unlocked:[],seen:[],milestones:[],runs:0,wins:0,kills:0,mostKills:0,bestStage:0,bestTime:0,heatCleared:-1,frame:`Pistol`,build:[{part:`Barrel Splitter`,parent:-1,slot:0},{part:`Red Dot`,parent:-1,slot:1},{part:`Padded Stock`,parent:-1,slot:4}],blueprint:``,heat:0,tutorial:!1},a2=()=>structuredClone(i2),Y=Ey(`overkill.profile`,a2()),o2=()=>e2(`overkill.profile`,Y);function s2(){Y=a2(),o2()}var c2=e=>Y.unlocked.includes(e),l2=e=>!e.price||c2(`Part:${e.name}`),u2=e=>!e.price||c2(`Mod:${e.name}`);function d2(e){Y.seen.includes(e)||(Y.seen.push(e),o2())}var f2=[{route:`Scattergun`,cost:300,color:`#ff9a40`},{route:`Autorifle`,cost:450,color:`#99e64d`},{route:`Longshot`,cost:600,color:`#73b3ff`}];function p2(e){switch(e){case`Parts`:return J.filter(e=>e.price).map(e=>({key:`Part:${e.name}`,name:e.name,desc:e.desc,cost:e.price,color:ay[e.tags[0]].color}));case`Rig Mods`:return ov.filter(e=>e.price).map(e=>({key:`Mod:${e.name}`,name:e.name,desc:e.effect,cost:e.price,color:av[e.rarity]}));case`Frames`:return f2.map(e=>({key:`Frame:${e.route}`,name:`${e.route} Frame`,desc:`Start the run already converted to a ${e.route}`,cost:e.cost,color:e.color}));case`Blueprints`:return[...J.filter(e=>e.slot!==`Receiver`&&l2(e)).map(e=>({key:`Blueprint:Part:${e.name}`,name:e.name,desc:`Guaranteed in your first crate`,cost:100,color:ay[e.tags[0]].color})),...ov.filter(u2).map(e=>({key:`Blueprint:Mod:${e.name}`,name:e.name,desc:`Guaranteed from your first locker`,cost:100,color:av[e.rarity]}))]}}function m2(e){return c2(e.key)||Y.credit<e.cost?!1:(Y.credit-=e.cost,Y.unlocked.push(e.key),o2(),!0)}var h2=[`Standard test conditions`,`+20% enemy HP`,`Test Intensity climbs 30% faster`,`Crates and lockers cost 25% more`,`A third fewer Equipment Lockers`,`Elites appear from NORMAL`],g2=()=>Math.min(5,Math.max(0,Y.heatCleared+1));function _2(e,t){return!Y.milestones.includes(e)&&(Y.milestones.push(e),Y.unlocked.includes(t)||Y.unlocked.push(t),o2(),!0)}function v2(e){let t=[[`25% of held scrap (${e.scrap})`,Math.floor(e.scrap/4)],[`Certification Tests passed x${e.tests}`,50*e.tests],[`Kills ${e.kills} / 10`,Math.floor(e.kills/10)]],n=t.reduce((e,t)=>e+t[1],0);Y.credit+=n,Y.runs++,Y.kills+=e.kills,Y.mostKills=Math.max(Y.mostKills,e.kills),Y.bestStage=Math.max(Y.bestStage,e.stage),Y.bestTime=Math.max(Y.bestTime,e.time);let r=0;return e.won&&(Y.wins++,e.heat>Y.heatCleared&&(Y.heatCleared=e.heat,e.heat<5&&(r=e.heat+1))),o2(),{total:n,lines:t,heatUnlocked:r}}var y2=class e{ctx=null;sfx;music;master;duck;noise;drive;last=new Map;listener={x:0,z:0,yaw:0};voices=0;unlock(){if(this.ctx)this.ctx.state===`suspended`&&this.ctx.resume();else try{let e=this.ctx=new AudioContext({latencyHint:`interactive`}),t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=8,t.attack.value=.002,t.release.value=.12,this.master=e.createGain(),this.sfx=e.createGain(),this.music=e.createGain(),this.duck=e.createGain(),this.sfx.connect(t),this.music.connect(this.duck).connect(t),t.connect(this.master).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.drive=new Float32Array(256);for(let e=0;e<256;e++){let t=e/128-1;this.drive[e]=Math.tanh(t*3.2)}this.volumes(),this.nextBeat=e.currentTime+.1}catch{this.ctx=null}}volumes(){if(!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(n2.master,e,.02),this.sfx.gain.setTargetAtTime(n2.sfx,e,.02),this.music.gain.setTargetAtTime(n2.music*.55,e,.05)}suspend(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}listen(e,t,n){this.listener={x:e,z:t,yaw:n}}out(e,t){let n=this.ctx,r=n.createGain(),i=t,a=0;if(e){let t=e.x-this.listener.x,n=e.z-this.listener.z,r=Math.hypot(t,n);if((i*=1/(1+(r/11)**1.6))<.012)return null;a=r>1?(-t*Math.sin(this.listener.yaw)+n*Math.cos(this.listener.yaw))/r*.75:0}if(r.gain.value=i,a){let e=n.createStereoPanner();e.pan.value=a,r.connect(e).connect(this.sfx)}else r.connect(this.sfx);return r}env(e,t){let n=this.ctx.createGain(),r=this.ctx.currentTime+(t.at??0),i=t.attack??.002;return n.gain.setValueAtTime(1e-4,r),n.gain.exponentialRampToValueAtTime(t.peak,r+i),n.gain.exponentialRampToValueAtTime(1e-4,r+i+t.decay),n.connect(e),n}track(e,t,n){this.voices++,e.onended=()=>{this.voices--},e.start(t),e.stop(n)}hiss(e,t,n,r,i,a=.8){let o=this.ctx,s=o.currentTime+(t.at??0),c=o.createBufferSource(),l=o.createBiquadFilter(),u=(t.attack??.002)+t.decay;c.buffer=this.noise,c.loop=!0,l.type=n,l.Q.value=a,l.frequency.setValueAtTime(r,s),l.frequency.exponentialRampToValueAtTime(Math.max(20,i),s+u),c.connect(l).connect(this.env(e,t)),c.loopStart=0,c.loopEnd=2,this.voices++,c.onended=()=>{this.voices--},c.start(s,Math.random()*1.8),c.stop(s+u+.02)}tone(e,t,n,r,i=r,a=!1){let o=this.ctx,s=o.currentTime+(t.at??0),c=o.createOscillator(),l=(t.attack??.002)+t.decay;c.type=n,c.frequency.setValueAtTime(r,s),c.frequency.exponentialRampToValueAtTime(Math.max(18,i),s+l);let u=this.env(e,t);if(a){let e=o.createWaveShaper();e.curve=this.drive,c.connect(e).connect(u)}else c.connect(u);this.track(c,s,s+l+.02)}shot(e,t,n,r,i){this.hiss(e,{peak:.9,decay:.05},`highpass`,r*t,r*.5*t),this.hiss(e,{peak:.8,decay:i},`lowpass`,3800*t,260),this.tone(e,{peak:.95,decay:.12+i*.4},`triangle`,n*t,n*.28,!0)}play(e,t,n=1,r=1){let i=this.ctx;if(!i||i.state!==`running`||this.voices>90)return;let a=e===`hit`||e===`scrap`||e===`ricochet`||e===`arc`?.035:.02;if(i.currentTime-(this.last.get(e)??-1)<a)return;this.last.set(e,i.currentTime);let o=this.out(t,n),s=r;if(!o)return;let c=(e,t,n,r,i)=>this.hiss(o,e,t,n*s,r*s,i),l=(e,t,n,r,i)=>this.tone(o,e,t,n*s,(r??n)*s,i);switch(e){case`pistol`:this.shot(o,s,210,2600,.16);break;case`rifle`:this.shot(o,s,250,3200,.09);break;case`shotgun`:this.shot(o,s,130,1500,.34),l({at:.24,peak:.12,decay:.05},`square`,420,260),l({at:.34,peak:.12,decay:.05},`square`,520,340);break;case`sniper`:this.shot(o,s,105,1900,.55),c({at:.05,peak:.2,decay:.7},`bandpass`,900,300,.6);break;case`empty`:l({peak:.15,decay:.03},`square`,900,500);break;case`reload`:l({peak:.13,decay:.04},`square`,620,300),c({at:.03,peak:.2,decay:.06},`bandpass`,2600,1200,2);break;case`reloadDone`:l({peak:.16,decay:.05},`square`,380,700),c({at:.05,peak:.3,decay:.05},`bandpass`,3400,1800,2);break;case`shell`:l({peak:.14,decay:.05},`square`,480,620),c({peak:.16,decay:.05},`bandpass`,2200,1500,2);break;case`hit`:c({peak:.26,decay:.045},`bandpass`,1900,900,1.4),l({peak:.16,decay:.05},`triangle`,520,260);break;case`crit`:l({peak:.22,decay:.14},`square`,1320,1760),c({peak:.32,decay:.07},`bandpass`,3200,1400,1.4);break;case`kill`:c({peak:.55,decay:.22},`lowpass`,3e3,200),l({peak:.4,decay:.2},`sawtooth`,240,50,!0),l({at:.03,peak:.16,decay:.24},`triangle`,720,960);break;case`ricochet`:l({peak:.14,decay:.2},`sine`,2400,900);break;case`blast`:c({peak:1,decay:.5},`lowpass`,2400,70),l({peak:1,decay:.42},`sine`,150,32,!0);break;case`grenade`:l({peak:.6,decay:.16},`sine`,320,90,!0),c({peak:.3,decay:.12},`bandpass`,900,300);break;case`toast`:l({peak:.22,decay:.5},`triangle`,1560),l({at:.01,peak:.12,decay:.4},`sine`,3120);break;case`jump`:c({peak:.16,decay:.12},`bandpass`,500,1300),l({peak:.12,decay:.1},`sine`,190,330);break;case`double`:c({peak:.24,decay:.2},`bandpass`,700,2600),l({peak:.14,decay:.16},`sine`,300,620);break;case`dash`:c({peak:.55,attack:.02,decay:.26},`bandpass`,420,2400,.9),l({peak:.22,decay:.2},`sawtooth`,90,210,!0);break;case`pad`:l({peak:.4,decay:.32},`square`,150,620,!0),l({at:.03,peak:.3,decay:.4},`sine`,300,1250),c({peak:.45,decay:.3},`bandpass`,600,3200,.8);break;case`slide`:c({peak:.3,attack:.03,decay:.55},`bandpass`,1900,600,.7);break;case`land`:l({peak:.45,decay:.12},`sine`,120,45),c({peak:.2,decay:.08},`lowpass`,900,200);break;case`step`:c({peak:.16,decay:.05},`lowpass`,700,180),l({peak:.12,decay:.05},`sine`,100,60);break;case`wallrun`:c({peak:.22,attack:.03,decay:.35},`bandpass`,1100,2200,1.2);break;case`mantle`:c({peak:.2,decay:.12},`lowpass`,900,400),l({at:.1,peak:.2,decay:.08},`sine`,130,70);break;case`hurt`:l({peak:.5,decay:.2},`sawtooth`,170,70,!0),c({peak:.45,decay:.12},`lowpass`,1800,300);break;case`shield`:l({peak:.25,decay:.2},`sine`,900,1500);break;case`heal`:l({peak:.14,decay:.14},`sine`,660,880),l({at:.08,peak:.14,decay:.2},`sine`,990,1320);break;case`scrap`:l({peak:.09,decay:.07},`triangle`,1500+Math.random()*500,2300);break;case`crate`:c({peak:.5,decay:.16},`lowpass`,2200,300),l({peak:.3,decay:.16},`sawtooth`,110,170,!0),[523,659,784].forEach((e,t)=>l({at:.09+t*.07,peak:.13,decay:.2},`square`,e));break;case`pick`:l({peak:.16,decay:.08},`square`,520,780);break;case`bolt`:for(let e=0;e<4;e++)c({at:e*.055,peak:.4,decay:.04},`bandpass`,1500,900,2),l({at:e*.055,peak:.2,decay:.04},`square`,190+e*40,150);l({at:.25,peak:.6,decay:.2},`triangle`,160,60,!0),l({at:.25,peak:.15,decay:.5},`sine`,1180);break;case`deny`:l({peak:.18,decay:.12},`square`,180,150),l({at:.12,peak:.18,decay:.16},`square`,140,110);break;case`mod`:[440,554,659,880].forEach((e,t)=>l({at:t*.07,peak:.16,decay:.3},`triangle`,e));break;case`cache`:c({peak:.5,decay:.25},`bandpass`,2600,900,1.2),l({peak:.3,decay:.2},`triangle`,200,80,!0);break;case`enemyShot`:l({peak:.4,decay:.2},`square`,520,130,!0),c({peak:.24,decay:.1},`bandpass`,1200,400);break;case`charge`:l({peak:.22,attack:.38,decay:.08},`sawtooth`,240,760);break;case`swoop`:l({peak:.26,attack:.3,decay:.35},`sawtooth`,480,1100);break;case`slam`:l({peak:1,decay:.45},`sine`,110,28,!0),c({peak:.8,decay:.3},`lowpass`,1400,90);break;case`roar`:l({peak:.5,attack:.08,decay:.7},`sawtooth`,95,52,!0),l({peak:.35,attack:.1,decay:.6},`square`,63,44,!0),c({peak:.3,attack:.1,decay:.6},`bandpass`,600,260,1.4);break;case`arc`:c({peak:.3,decay:.09},`highpass`,4200,2600),l({peak:.1,decay:.08},`sawtooth`,1800,500);break;case`ui`:l({peak:.08,decay:.05},`square`,640,720);break;case`lift`:l({peak:.5,attack:.1,decay:.8},`sawtooth`,65,98,!0),[196,294,392].forEach((e,t)=>l({at:.1+t*.16,peak:.18,decay:.5},`square`,e));break;case`certified`:[392,523,659,784,1047].forEach((e,t)=>l({at:t*.1,peak:.2,decay:.55},`square`,e)),c({peak:.4,decay:.5},`highpass`,5e3,2500);break;case`death`:[330,262,208,131].forEach((e,t)=>l({at:t*.2,peak:.3,decay:.5},`sawtooth`,e,e*.96,!0))}(e===`blast`||e===`slam`||e===`sniper`||e===`shotgun`)&&this.duckMusic()}duckMusic(){let e=this.duck.gain,t=this.ctx.currentTime;e.cancelScheduledValues(t),e.setValueAtTime(.55,t),e.linearRampToValueAtTime(1,t+.35)}nextBeat=0;stepNo=0;energy=0;static BASS=[28,28,0,28,31,0,28,0,28,28,0,33,31,0,26,0];static CHORDS=[[52,55,59],[52,55,59],[48,52,55],[50,54,57]];tick(e,t){let n=this.ctx;if(!n||n.state!==`running`)return;this.energy+=(e-this.energy)*Math.min(1,t*(e>this.energy?1.2:.25));let r=60/118/4;for(this.nextBeat<n.currentTime-.3&&(this.nextBeat=n.currentTime+.05);this.nextBeat<n.currentTime+.12;)n2.music>.01&&this.beat(this.stepNo,this.nextBeat-n.currentTime,r),this.stepNo++,this.nextBeat+=r}beat(t,n,r){let i=t%16,a=Math.floor(t/16),o=this.energy,s=this.music,c=e=>440*2**((e-69)/12),l=e.CHORDS[a%4],u=e.BASS[i];if((i===0||i===8||o>.35&&(i===4||i===12)||o>.7&&i===10)&&this.tone(s,{at:n,peak:.85,decay:.16},`sine`,130,42,!0),(i%4==2||o>.45&&i%2==0)&&this.hiss(s,{at:n,peak:.1+.08*o,decay:.035},`highpass`,8e3,6500),u&&(o>.15||i%4==0)&&this.tone(s,{at:n,peak:.26+.1*o,decay:r*1.6},`sawtooth`,c(u+(a%4==2?-4:a%4==3?-2:0)+12),void 0,!0),o>.25&&(i===4||i===12)&&(this.hiss(s,{at:n,peak:.34,decay:.13},`bandpass`,2400,1200,.7),this.tone(s,{at:n,peak:.24,decay:.09},`triangle`,210,120)),o>.5&&(i===3||i===6||i===11||i===14))for(let e of l)this.tone(s,{at:n,peak:.055,decay:.11},`square`,c(e+12));if(o>.75&&i%2==0&&this.tone(s,{at:n,peak:.05,decay:.1},`sawtooth`,c([76,79,83,79,76,74,71,74][(i/2+a)%8])),o<.3&&i===0)for(let e of l)this.tone(s,{at:n,peak:.05,attack:.4,decay:r*15},`triangle`,c(e))}},b2={KeyW:`forward`,ArrowUp:`forward`,KeyS:`back`,ArrowDown:`back`,KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,Space:`jump`,ShiftLeft:`dash`,KeyC:`crouch`,KeyR:`reload`,KeyQ:`alt`,KeyF:`interact`,KeyE:`interact`,KeyG:`inspect`},x2={0:`fire`,1:`alt`,2:`aim`},S2=class{el;held=new Set;onPress=()=>{};onRelease=()=>{};onDigit=()=>{};onLockLost=()=>{};enabled=!1;locked=!1;fallback=!1;touch=matchMedia(`(pointer: coarse)`).matches&&!matchMedia(`(any-pointer: fine)`).matches;dx=0;dy=0;sx=0;sy=0;mouse={x:0,y:0};wantLock=!1;ctrlSafe=!1;constructor(e){this.el=e;let t=e=>{this.touch=e,document.body.classList.toggle(`touching`,e)};t(this.touch),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`!==this.touch&&e.pointerType!==`pen`&&t(e.pointerType===`touch`)},!0),addEventListener(`keydown`,e=>{if(/^Digit[1-9]$/.test(e.code)&&this.onDigit(Number(e.code.slice(5))),!this.enabled)return;let t=e.code===`ControlLeft`&&this.ctrlSafe?`crouch`:b2[e.code];t&&(e.preventDefault(),e.repeat||this.press(t))}),addEventListener(`keyup`,e=>{let t=e.code===`ControlLeft`?`crouch`:b2[e.code];t&&this.release(t)}),e.addEventListener(`mousedown`,e=>{if(!this.enabled||this.touch)return;if(e.preventDefault(),!this.locked&&!this.fallback){this.lock();return}let t=x2[e.button];t&&this.press(t)}),addEventListener(`mouseup`,e=>{let t=x2[e.button];t&&this.release(t)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`mousemove`,e=>{this.mouse={x:e.clientX/innerWidth,y:e.clientY/innerHeight},this.enabled&&(this.locked||this.fallback)&&(Math.abs(e.movementX)>600||Math.abs(e.movementY)>600||(this.dx+=e.movementX,this.dy+=e.movementY))}),addEventListener(`blur`,()=>this.clear()),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===this.el,this.locked||(this.clear(),this.wantLock&&(this.wantLock=!1,this.onLockLost()))})}press(e){this.held.has(e)||(this.held.add(e),this.onPress(e))}release(e){this.held.delete(e)&&this.onRelease(e)}clear(){for(let e of[...this.held])this.release(e);this.dx=this.dy=this.sx=this.sy=0}swipe(e,t){this.sx+=e,this.sy+=t}async lock(){if(this.touch)return!0;if(this.locked)return this.wantLock=!0,!0;try{try{await this.el.requestPointerLock({unadjustedMovement:!0})}catch(e){if(e.name!==`NotSupportedError`)throw e;await this.el.requestPointerLock()}return this.wantLock=!0,this.fallback=!1,!0}catch(e){return(e.name===`SecurityError`||e.name===`WrongDocumentError`)&&(this.fallback=!0),this.fallback}}unlock(){this.wantLock=!1,document.pointerLockElement&&document.exitPointerLock()}look(e,t,n){let r=.022*n2.sensitivity*(Math.PI/180)*(1+(n2.zoomRatio/Math.max(1,t)-1)*e),i=this.dx*r,a=-this.dy*r*(n2.invertY?-1:1);if(this.dx=this.dy=0,this.touch){let n=3.6/Math.max(innerWidth,innerHeight)*n2.touchLook*(1+(1/Math.max(1,t)-1)*e),r=this.sx*n,i=this.sy*n*(n2.invertY?1:-1);return this.sx=this.sy=0,{yaw:r,pitch:i}}if(this.fallback&&!this.locked&&this.enabled){let e=this.mouse.x<.06?-1:+(this.mouse.x>.94);i+=e*n*2.6}return{yaw:i,pitch:a}}async immerse(e){try{document.fullscreenElement||await e.requestFullscreen({navigationUI:`hide`}),await screen.orientation.lock?.(`landscape`)}catch{}}async fullscreen(e){let t=navigator.keyboard;try{if(document.fullscreenElement){await document.exitFullscreen(),this.ctrlSafe=!1;return}await e.requestFullscreen(),t&&(await t.lock([`ControlLeft`,`KeyW`,`KeyS`,`KeyD`,`KeyR`,`KeyF`,`KeyC`]),this.ctrlSafe=!0)}catch{}}},C2={Dummy:{hp:30,radius:.36,height:1.8,scale:1,scrap:5},BigDummy:{hp:600,radius:.64,height:3.6,scale:2,scrap:30},Plinker:{hp:40,radius:.5,height:1.4,scale:1,scrap:8},Drone:{hp:8,radius:.42,height:.6,scale:1,scrap:2}},w2=9.8,T2=class{g;kind;pos;vel=_v();radius;height;scale;grounded=!1;groundNx=0;groundNy=1;groundNz=0;climbs=!0;yaw=Math.random()*G;hp;maxHp;elite=!1;boss=!1;dead=!1;damageMult=1;burn=0;stun=0;flash=0;sinceHit=99;id=Math.random();style;phase=0;phaseTime=0;stride=Math.random()*9;moving=0;spawnAge=0;sinceAttack=9;speed;time=q(0,10);attackCd=0;leapCd=0;chargeCd=2;slamCd=0;flank=Math.random()<.5?1:-1;stuck=0;lock=_v();goal=_v();volleys=0;volleysToMove=mv(2,3);orbit=q(0,G);orbitR=q(6,10);orbitH=q(1.4,4);wish=_v();maxSpeed=0;accel=20.48;enraged=!1;burnShown=0;constructor(e,t,n){this.g=e,this.kind=t;let r=C2[t];this.pos={...n},this.hp=this.maxHp=r.hp,this.radius=r.radius,this.height=r.height,this.scale=r.scale,this.style=t===`BigDummy`?`Brute`:t===`Plinker`?`Turret`:t===`Drone`?`Swarm`:[`Rusher`,`Flanker`,`ZigZag`,`Circler`][mv(0,3)],this.speed=t===`Dummy`?q(3.8,4.8):t===`BigDummy`?3.3:t===`Drone`?q(5.5,7):0,t===`Plinker`&&(this.attackCd=q(1.5,3)),t===`Drone`&&(this.phaseTime=-q(0,3))}get center(){return{x:this.pos.x,y:this.pos.y+this.height/2,z:this.pos.z}}get flying(){return this.kind===`Drone`}get scrapValue(){return C2[this.kind].scrap}get threatening(){switch(this.style){case`Rusher`:return this.phase>=1;case`Circler`:case`Turret`:return this.phase===1;case`Swarm`:case`Brute`:return this.phase===1||this.phase===2;default:return!1}}difficulty(e,t,n){this.maxHp*=e*(n?2.5:1),this.damageMult=t*(n?1.4:1),this.elite=n,n&&(this.speed*=1.2,this.scale*=1.12,this.radius*=1.12,this.height*=1.12),this.hp=this.maxHp}hit(e,t,n,r){if(!this.dead){if(this.flash=.07,this.sinceHit=0,this.g.damageDealt+=Math.min(e,this.hp),this.g.out.number(n,e,t),!this.boss&&this.kind!==`BigDummy`){let t=Math.min(2.5,e*.03);this.vel.x+=r.x*t,this.vel.z+=r.z*t}this.lose(e,r)}}lose(e,t={x:0,y:1,z:0}){this.hp-=e,this.hp<=0&&!this.dead&&(this.dead=!0,this.g.enemyDied(this,t))}setPhase(e){this.phase=e,this.phaseTime=0}update(e){if(this.spawnAge+=e,this.sinceHit+=e,this.sinceAttack+=e,this.flash=Math.max(0,this.flash-e),this.burn>0&&(this.burn-=e,this.burnShown+=5*e,this.burnShown>2.5&&(this.g.out.number(this.center,this.burnShown,`burn`),this.burnShown=0,this.g.out.fx(`fire`,this.center,{size:.5*this.scale})),this.lose(5*e),this.dead))return;let t=this.wish;if(t.x=t.y=t.z=0,this.stun>0)this.stun-=e,this.vel.x=this.vel.z=0,this.flying&&(this.vel.y=0);else if(this.time+=e,this.phaseTime+=e,this.attackCd-=e,this.leapCd-=e,this.chargeCd-=e,this.slamCd-=e,this.maxSpeed=this.speed,this.style===`Brute`?this.brute(e):this.style===`Turret`?this.plinker(e):this.style===`Swarm`?this.drone(e):this.dummy(e),this.dead)return;this.flying?this.fly(e):this.walk(e),this.moving=fv(this.moving,K(Math.hypot(this.vel.x,this.vel.z)/4.5,0,1.6),e,10),this.stride+=e*(this.flying?3:4+8*Math.min(1.3,this.moving))/Math.sqrt(this.scale)}walk(e){let t=this.wish,n=this.vel;if(this.grounded){let r=Math.hypot(n.x,n.z),i=Math.hypot(t.x,t.z);if(i>.01){let a=Math.min(1,8*e),o=t.x/i,s=t.z/i;n.x-=(n.x-o*r)*a,n.z-=(n.z-s*r)*a,n.x+=o*this.accel*e,n.z+=s*this.accel*e;let c=Math.hypot(n.x,n.z),l=Math.max(this.maxSpeed,r-20*e);c>l&&(n.x*=l/c,n.z*=l/c),this.yaw+=K(pv(Math.atan2(n.z,n.x)-this.yaw),-9.4*e,9.4*e)}else if(r>0){let t=Math.max(0,r-(8*r+20)*e);n.x*=t/r,n.z*=t/r}}else n.y-=w2*e;this.g.world.move(this,e,.45,!0),this.grounded&&(n.y=Math.min(0,n.y)),this.pos.y<-40&&(this.dead=!0)}fly(e){let t=this.wish,n=this.vel,r=Math.hypot(t.x,t.y,t.z),i=Math.min(1,3.2*e),a=r?t.x/r*this.maxSpeed:0,o=r?t.y/r*this.maxSpeed:0,s=r?t.z/r*this.maxSpeed:0;n.x+=(a-n.x)*i,n.y+=(o-n.y)*i,n.z+=(s-n.z)*i;let c=this.g.world;this.grounded=!1,c.move(this,e,0,!1);let l=c.groundAt(this.pos.x,this.pos.z,this.pos.y+.5)+.4;this.pos.y<l&&(this.pos.y=l,n.y=Math.max(n.y,1.5)),this.grounded=!1;let u=this.g.player.pos;this.yaw+=K(pv(Math.atan2(u.z-this.pos.z,u.x-this.pos.x)-this.yaw),-8*e,8*e)}jump(e=5.2){this.grounded&&=(this.vel.y=e,!1)}steer(e,t,n){let r=Math.hypot(e,t);if(r<.001)return;e/=r,t/=r;let i=0,a=0,o=1.7*Math.max(1,this.scale*.8);for(let e of this.g.enemies.list){if(e===this||e.dead||e.flying)continue;let t=this.pos.x-e.pos.x,n=this.pos.z-e.pos.z,r=Math.hypot(t,n);r<o&&r>.01&&(i+=t/r*(1-r/o),a+=n/r*(1-r/o))}e+=i*1.2,t+=a*1.2,r=Math.hypot(e,t)||1,e/=r,t/=r;let s=this.g.world,c={x:this.pos.x,y:this.pos.y+.7,z:this.pos.z},l=1.7+this.radius,u=s.raycast(c,{x:e,y:0,z:t},l);if(u?.solid&&u.ny<.6){let r=n=>({x:e*Math.cos(n)-t*Math.sin(n),y:0,z:e*Math.sin(n)+t*Math.cos(n)}),i=r(-.96),a=r(.96),o=!!s.raycast(c,i,l),d=!!s.raycast(c,a,l);this.grounded&&Math.random()<2.4*n&&!s.raycast({...c,y:c.y+1.2},{x:e,y:0,z:t},l)&&this.jump(6);let f=!o||!d?!o&&(d||this.flank<0)?i:a:{x:-u.nz*this.flank,y:0,z:u.nx*this.flank};e=f.x,t=f.z}this.grounded&&Math.hypot(this.vel.x,this.vel.z)<.4?(this.stuck+=n,this.stuck>.6&&(this.jump(6),this.flank=-this.flank,this.stuck=0)):this.stuck=0,this.wish.x=e,this.wish.z=t}chase(){let e=this.g.player.pos;if(e.y-this.g.world.floorAt(e.x,e.z)<2)return e;let t=null,n=25;for(let r of this.g.stage.ramps){let i=vv(r.top,e);i<n&&(n=i,t=r)}return t?this.pos.y>t.bottom.y+.6||vv(this.pos,t.bottom)<1.6?t.top:t.bottom:e}melee(){let e=this.kind===`BigDummy`,t=e?2.4:1.45,n=this.g.player;this.attackCd>0||vv(this.pos,n.pos)>t||Math.abs(n.pos.y-this.pos.y)>(e?3:1.6)||(this.attackCd=e?1.4:1,this.sinceAttack=0,n.damage((e?22:8)*this.damageMult,this.pos))}dummy(e){let t=this.g,n=t.player,r=this.chase(),i=r.x-this.pos.x,a=r.z-this.pos.z,o=Math.hypot(i,a)||.01,s={x:i/o,z:a/o},c={x:-s.z,z:s.x},l=n.forward;switch(this.style){case`Rusher`:if(this.phase===0)this.maxSpeed=this.speed*1.15,this.steer(s.x,s.z,e),o<6.5&&o>2.5&&this.leapCd<=0&&this.grounded&&(this.setPhase(1),t.out.sound(`charge`,this.pos,.6,1.4));else if(this.phase===1){if(this.yaw=Math.atan2(s.z,s.x),this.phaseTime>.45){let e=Math.min(o*1.4,10);this.vel={x:s.x*e,y:4.2,z:s.z*e},this.grounded=!1,this.setPhase(2)}}else this.phaseTime>.3&&this.grounded&&(this.leapCd=2.5,this.setPhase(0));break;case`Flanker`:{let t=n.pos.x+(-l.x-l.z*this.flank)*.707*4.5-this.pos.x,r=n.pos.z+(-l.z+l.x*this.flank)*.707*4.5-this.pos.z,i=Math.hypot(t,r)||.01;this.phase===0?(this.maxSpeed=this.speed*1.2,this.steer(t/i+c.x*this.flank*.5,r/i+c.z*this.flank*.5,e),(i<2||o<3||this.phaseTime>8)&&this.setPhase(1)):(this.steer(s.x,s.z,e),o>14&&this.setPhase(0));break}case`ZigZag`:{let t=Math.sin(this.time*3.2)*.9;this.steer(s.x+c.x*t,s.z+c.z*t,e);break}default:{let n=-(l.x*s.x+l.z*s.z)<.3;if(this.phase===0){if(o>11.5)this.steer(s.x,s.z,e);else{let t=K((o-9)/3,-1,1);this.steer(c.x*this.flank+s.x*t,c.z*this.flank+s.z*t,e)}this.time%4<e&&(this.flank=-this.flank),(t.weapon.reloading||n)&&o<12&&this.phaseTime>1&&this.setPhase(1)}else this.maxSpeed=this.speed*1.35,this.steer(s.x,s.z,e),this.phaseTime>3&&this.setPhase(0)}}n.pos.y-this.pos.y>1.8&&o<3.5&&Math.random()<1.8*e&&this.jump(6),this.melee()}brute(e){let t=this.g,n=t.player,r=this.chase(),i=r.x-this.pos.x,a=r.z-this.pos.z,o=Math.hypot(i,a)||.01,s={x:i/o,y:0,z:a/o};switch(this.boss&&!this.enraged&&this.hp<this.maxHp*.5&&(this.enraged=!0,this.speed*=1.25,t.out.banner(`INSPECTOR: "I am escalating this."`,`#ff5a3a`,3),t.out.sound(`roar`,this.pos,1,.8),t.spawnNear(this.pos,`Drone`,5)),this.phase){case 0:if(this.steer(s.x,s.z,e),this.chargeCd<=0&&o>4&&o<24){let e=Math.random();this.setPhase(this.boss&&e<.35?4:this.boss&&e<.65?6:1),t.out.sound(`roar`,this.pos)}break;case 1:this.yaw=Math.atan2(s.z,s.x),this.lock=s,this.phaseTime>.8&&this.setPhase(2);break;case 2:this.maxSpeed=15,this.accel=60,this.wish.x=this.lock.x,this.wish.z=this.lock.z,(this.phaseTime>.35&&Math.hypot(this.vel.x,this.vel.z)<2||this.phaseTime>1.4)&&(t.out.sound(`slam`,this.pos,.7),t.out.shake(.4),this.setPhase(3));break;case 4:if(this.yaw=Math.atan2(s.z,s.x),this.phaseTime>.7){let e=Math.min(o/1.1,16);this.vel={x:s.x*e,y:9.8*.55,z:s.z*e},this.grounded=!1,this.setPhase(5)}break;case 5:this.phaseTime>.3&&this.grounded&&(this.slam(7,28),this.setPhase(3));break;case 6:{if(this.yaw=Math.atan2(s.z,s.x),this.phaseTime<.7)break;let e=this.enraged?28:20,n=Math.random();for(let r=0;r<e;r++){let i=(r+n)/e*G;t.shots.fire({from:{x:this.pos.x,y:this.pos.y+.75,z:this.pos.z},dir:{x:Math.cos(i),y:0,z:Math.sin(i)},speed:10,damage:12*this.damageMult,color:`#ff3a20`,size:.24,enemy:!0})}t.out.sound(`enemyShot`,this.pos,1,.6),this.sinceAttack=0,this.setPhase(3);break}default:this.accel=20.48,this.maxSpeed=this.speed*.5,this.phaseTime>(this.enraged?.6:1)&&(this.chargeCd=this.boss?q(1.5,3):q(4,6),this.setPhase(0))}o<3.4&&this.slamCd<=0&&this.phase!==1&&this.phase<4&&Math.abs(n.pos.y-this.pos.y)<2.5&&(this.slamCd=4,this.slam(4.2,20)),this.melee()}slam(e,t){this.sinceAttack=0;let n=this.g,r=n.player,i=vv(r.pos,this.pos);n.out.fx(`ring`,this.pos,{color:`#ffb03a`,size:e}),n.out.fx(`dust`,this.pos,{size:3}),n.out.sound(`slam`,this.pos),n.out.shake(K(1.2-i/20,0,.9)),i<e&&r.pos.y-this.pos.y<1.2&&(r.damage(t*this.damageMult,this.pos),r.launch((r.pos.x-this.pos.x)/(i||1)*5,4.5,(r.pos.z-this.pos.z)/(i||1)*5))}plinker(e){let t=this.g,n=t.player,r=n.pos.x-this.pos.x,i=n.pos.z-this.pos.z;if(this.phase!==2&&(this.yaw+=pv(Math.atan2(i,r)-this.yaw)*Math.min(1,4*e),this.maxSpeed=0),this.phase===0)this.attackCd<=0&&vv(this.pos,n.pos)<60&&(this.setPhase(1),t.out.sound(`charge`,this.pos,.7));else if(this.phase===1){if(this.phaseTime<.45)return;let e={x:this.pos.x+Math.cos(this.yaw)*.8,y:this.pos.y+.96,z:this.pos.z+Math.sin(this.yaw)*.8},r=n.center,i=yv(e,r)/14*.5;if(t.shots.fire({from:e,dir:{x:r.x+n.vel.x*i-e.x,y:r.y+n.vel.y*i*.5-e.y,z:r.z+n.vel.z*i-e.z},speed:14,damage:8*this.damageMult,color:`#ff3a20`,size:.2,enemy:!0}),t.out.sound(`enemyShot`,this.pos),this.attackCd=q(2,2.8),this.sinceAttack=0,++this.volleys<this.volleysToMove){this.setPhase(0);return}this.goal={...this.pos};for(let e=0;e<10;e++){let e={x:this.pos.x+q(-8,8),y:this.pos.y,z:this.pos.z+q(-8,8)};if(!(vv(e,this.pos)<3||!t.stage.inside(e.x,e.z,3)||t.world.overlaps(e,.6,1.4))&&t.world.clear3({...e,y:e.y+1},n.center)){this.goal=e;break}}this.volleys=0,this.volleysToMove=mv(2,3),this.jump(),this.setPhase(2)}else{let t=this.goal.x-this.pos.x,n=this.goal.z-this.pos.z;this.maxSpeed=3.8,Math.hypot(t,n)<.7||this.phaseTime>2.5?this.setPhase(0):this.steer(t,n,e)}}drone(e){let t=this.g,n=t.player,r=n.center,i=yv(this.center,r),a=this.wish,o=t.enemies;switch(this.phase){case 0:{this.orbit+=e*this.speed*.6/this.orbitR;let n=r.x+Math.cos(this.orbit)*this.orbitR-this.pos.x,s=r.y+this.orbitH+.6*Math.sin(this.time*1.3)-this.pos.y,c=r.z+Math.sin(this.orbit)*this.orbitR-this.pos.z,l=Math.hypot(n,s,c)||1;a.x=n/l+Math.sin(this.time*3)*.3,a.y=s/l,a.z=c/l+Math.cos(this.time*2)*.3,i>25&&(this.maxSpeed=this.speed*2),this.phaseTime>2.5&&i<16&&!o.diving&&Math.random()<e*.8&&(o.diving=this,this.setPhase(1),t.out.sound(`swoop`,this.pos,.8));break}case 1:this.maxSpeed=this.speed*.3,a.x=Math.sin(this.phaseTime*40),a.z=Math.cos(this.phaseTime*37),a.y=.2,this.phaseTime>.45&&(this.lock={x:r.x+n.vel.x*.2-this.pos.x,y:r.y+n.vel.y*.2-this.pos.y,z:r.z+n.vel.z*.2-this.pos.z},this.setPhase(2));break;case 2:this.maxSpeed=this.speed*1.9,a.x=this.lock.x,a.y=this.lock.y,a.z=this.lock.z,this.phaseTime>1.3&&this.setPhase(3);break;default:{let e=Math.hypot(this.lock.x,this.lock.y,this.lock.z)||1;a.x=this.lock.x/e*.4,a.y=1,a.z=this.lock.z/e*.4,this.phaseTime>.8&&(o.diving===this&&(o.diving=null),this.orbit=Math.atan2(this.pos.z-r.z,this.pos.x-r.x),this.setPhase(0))}}i<1.15&&(n.damage(6*this.damageMult,this.pos),this.dead=!0,t.enemyDied(this,{x:0,y:1,z:0},!1))}},E2=class{g;list=[];diving=null;constructor(e){this.g=e}spawn(e,t){let n=new T2(this.g,e,t);return this.list.push(n),n}clear(){this.list=[],this.diving=null}update(e){for(let t of[...this.list])t.dead||t.update(e);this.diving?.dead&&(this.diving=null),this.list=this.list.filter(e=>!e.dead)}raycast(e,t,n,r,i){let a=null;for(let o of this.list){if(o.dead||i?.has(o))continue;let s=e4(e,t,a?a.t:n,o.pos,o.radius+r,o.pos.y-r,o.pos.y+o.height+r);s!==null&&(a={t:s,enemy:o})}return a}};function e4(e,t,n,r,i,a,o){let s=e.x-r.x,c=e.z-r.z,l=t.x*t.x+t.z*t.z,u=s*t.x+c*t.z,d=s*s+c*c-i*i,f=0,p=n;if(l<1e-9){if(d>0)return null}else{let e=u*u-l*d;if(e<0)return null;let t=Math.sqrt(e);f=Math.max(f,(-u-t)/l),p=Math.min(p,(-u+t)/l)}if(Math.abs(t.y)<1e-9){if(e.y<a||e.y>o)return null}else{let n=(a-e.y)/t.y,r=(o-e.y)/t.y;f=Math.max(f,Math.min(n,r)),p=Math.min(p,Math.max(n,r))}return f<=p?f:null}var t4=class{parts=[];stats=dy(`Pistol`);tagCounts={};name=`Test Frame`;firingSquad=!1;daisyChain=!1;ricochetStorm=!1;version=0;onAnnounce=()=>{};announced=new Set;constructor(){this.recompute()}def(e){return J[this.parts[e].def]}occupied(e,t){return this.parts.some(n=>n.parent===e&&n.slot===t)}path(e,t){if(e<0)return ry[t];let n=this.parts[e],r=this.def(e);return`${this.path(n.parent,n.slot)} > ${r.name}${r.children.length>1?` > slot ${t+1}`:``}`}freeSlots(e){if(this.parts.length>=40)return[];let t=[],n=ry.indexOf(e);return this.occupied(-1,n)||t.push({parent:-1,index:n,type:e,path:this.path(-1,n)}),this.parts.forEach((n,r)=>this.def(r).children.forEach((n,i)=>{n.type===e&&!this.occupied(r,i)&&t.push({parent:r,index:i,type:e,path:this.path(r,i)})})),t}socketLocal(e,t){if(e>=0)return this.def(e).children[t].at;let n=ry[t];if(n===`Barrel`){let e=vy[this.stats.route];return{p:{...e,x:e.x-.02},q:Sv.q}}return{p:_y[n],q:Sv.q}}partXf(e){let{parent:t,slot:n}=this.parts[e],r=this.socketLocal(t,n);return t<0?r:ty(this.partXf(t),r)}socketXf(e){let t=this.socketLocal(e.parent,e.index);return e.parent<0?t:ty(this.partXf(e.parent),t)}install(e,t){let n=J[e];return!n||this.parts.length>=40||this.occupied(t.parent,t.index)||(t.parent<0?ry[t.index]:this.def(t.parent)?.children[t.index]?.type)!==n.slot?!1:(this.parts.push({def:e,parent:t.parent,slot:t.index}),this.recompute(),!0)}add(e){let t=this.freeSlots(J[e].slot)[0];return!!t&&this.install(e,t)}remove(e){let t=new Set([e]);for(let e=!0;e;)e=!1,this.parts.forEach((n,r)=>{!t.has(r)&&t.has(n.parent)&&(t.add(r),e=!0)});let n=new Map,r=this.parts.filter((e,r)=>!t.has(r)&&(n.set(r,n.size),!0));this.parts=r.map(e=>({...e,parent:e.parent<0?-1:n.get(e.parent)})),this.recompute()}swap(e,t){this.parts[e]={...this.parts[e],def:t};let n=J[t].children;for(let t=this.parts.length-1;t>=0;t--){let r=this.parts[t];r?.parent===e&&n[r.slot]?.type!==this.def(t).slot&&this.remove(t)}this.recompute()}setRoute(e){let t=this.parts.findIndex(e=>e.parent===-1&&ry[e.slot]===`Receiver`);t>=0&&this.remove(t),e!==`Pistol`&&this.add(Cy(e))}muzzles(){let e=[];return this.occupied(-1,ry.indexOf(`Barrel`))||e.push({p:vy[this.stats.route],dir:{x:1,y:0,z:0}}),this.parts.forEach((t,n)=>{let r=this.def(n),i=r.slot===`Barrel`;if(!i&&!r.children.some(e=>e.type===`Barrel`))return;let a=this.partXf(n),o=t=>{let n=ty(a,t);e.push({p:n.p,dir:wv(n.q,{x:1,y:0,z:0})})};i&&o({p:r.muzzle,q:Sv.q}),r.children.forEach((e,t)=>{e.type===`Barrel`&&!this.occupied(n,t)&&o(e.at)})}),e}launchers(e){return this.parts.flatMap((t,n)=>{let r=this.def(n);return r.flags.includes(e)&&r.muzzle?[ey(this.partXf(n),r.muzzle)]:[]})}recompute(){let e={},t={},n=(e,t,n)=>{e[t]=(e[t]??0)+n};for(let e of oy)this.tagCounts[e]=0;let r=this.tagCounts,i=this.parts.reduce((e,t,n)=>this.def(n).convertTo??e,`Pistol`),a=dy(i),o=this.stats.tier,s=this.stats.route,c=new Map,l=0;this.parts.forEach((o,s)=>{let u=this.def(s),d=c.get(o.def)??0,f=Math.max(.2,1-.2*d);c.set(o.def,d+1);for(let r of u.mods)r.flat&&n(e,r.stat,r.flat),r.pct&&n(t,r.stat,r.pct*f);for(let e of u.flags)a.flags.add(e);for(let e of u.tags)r[e]++;a.bulk+=u.bulk,i!==`Pistol`&&u.route===i&&u.slot!==`Receiver`&&a.routeParts++,u.slot===`Magazine`&&l++}),r.Bounce>=2&&n(e,`ricochets`,1),r.Split>=2&&n(e,`splits`,1),r.Fire>=2&&a.flags.add(`ignite`),r.Precision>=2&&n(e,`critChance`,.15),r.Auto>=2&&n(t,`fireRate`,.2),a.chain=a.flags.has(`chain`)?r.Shock>=2?2:1:0,a.blastRadius=a.flags.has(`blast`)?r.Boom>=2?2.8:1.6:0,a.routeSet=a.routeParts>=2,a.routeSet&&i===`Scattergun`&&n(e,`pellets`,2),a.routeSet&&i===`Autorifle`&&n(t,`fireRate`,.15);let u=(n,r=a[n])=>(r+(e[n]??0))*Math.max(.1,1+(t[n]??0));for(let e of[`damage`,`fireRate`,`reloadTime`,`spread`,`projSpeed`,`zoom`,`recoil`,`critMult`])a[e]=u(e);for(let e of[`ricochets`,`splits`,`pierce`])a[e]=Math.round(u(e));a.magSize=Math.max(1,Math.round(u(`magSize`))),a.pellets=Math.max(1,Math.round(u(`pellets`))),a.critChance=Math.min(1,Math.max(0,u(`critChance`))),a.flags.has(`penetrator`)&&(a.pierce=99),a.flags.has(`beltFeed`)&&(a.magSize=120,a.reloadTime=3,a.shellReload=!1),a.bulk=Math.max(0,a.bulk),a.tier=cy(a.bulk),a.aimTime=Math.max(.05,(sy[a.tier].aim+(e.aimTime??0))*Math.max(.1,1+(t.aimTime??0))),a.damageMult=a.tier===3?1.25:1,this.stats=a,a.barrels=this.muzzles().length,this.firingSquad=a.barrels>=4,this.daisyChain=l>=2,this.ricochetStorm=r.Bounce>=2&&r.Split>=2;let d=`#ffd23a`;i!==s&&i!==`Pistol`&&this.announce(`route:${i}`,`CONVERTED: ${i}. Its own parts now show up in crates`,d),a.routeSet&&this.announce(`routeset:${i}`,`${i} SET: ${fy[i]}`,d);for(let e of oy)r[e]>=2&&ay[e].bonus&&this.announce(`set:${e}`,`${e} x2: ${ay[e].bonus}`,ay[e].color);this.firingSquad&&this.announce(`FiringSquad`,`FIRING SQUAD! Barrels fire in sequence`,`#5dff7a`),this.daisyChain&&this.announce(`DaisyChain`,`DAISY CHAIN! Empty every mag, then one reload refills all and fires a free volley`,d),this.ricochetStorm&&this.announce(`RicochetStorm`,`RICOCHET STORM! Split fragments bounce too`,`#ff7ad0`),a.tier!==o&&a.tier>0&&this.announce(`tier:${a.tier}`,`BULK TIER: ${sy[a.tier].name} - ${sy[a.tier].note}`,`#ff8a2a`),this.name=this.buildName(),this.version++}announce(e,t,n){this.announced.has(e)||(this.announced.add(e),this.onAnnounce(e,t,n))}buildName(){if(!this.parts.length)return`Test Frame`;let{route:e,tier:t,barrels:n}=this.stats,r=null;if(this.parts.forEach((e,t)=>{let n=this.def(t);n.slot!==`Receiver`&&(!r||n.bulk>r.bulk)&&(r=n)}),!r)return e;let i=oy.reduce((e,t)=>this.tagCounts[t]>this.tagCounts[e]?t:e),a=[`Pistol`,`Gun`,`Cannon`,`Monstrosity`][t],o=[``,``,`Double`,`Triple`,`Quad`,`Quint`,`Sext`][n]??`${n}`,s=[ay[i].adjective];return n>=2&&s.push(`${o}-Barreled`),s.push(r.name,e===`Pistol`?a:e),e!==`Pistol`&&t>=2&&s.push(a),s.join(` `)}meshes(){return[{mesh:my,xf:Sv,part:-1},{mesh:py[this.stats.route],xf:Sv,part:-1},...this.parts.map((e,t)=>({mesh:this.def(t).mesh,xf:this.partXf(t),part:t}))]}bounds(){let e={x:-.15,y:-.17,z:-.03},t={x:.17,y:.06,z:.03};for(let{mesh:n,xf:r}of this.meshes()){let i=wy.get(n);if(i)for(let n=0;n<8;n++){let a=ey(r,{x:n&1?i.max.x:i.min.x,y:n&2?i.max.y:i.min.y,z:n&4?i.max.z:i.min.z});e.x=Math.min(e.x,a.x),e.y=Math.min(e.y,a.y),e.z=Math.min(e.z,a.z),t.x=Math.max(t.x,a.x),t.y=Math.max(t.y,a.y),t.z=Math.max(t.z,a.z)}}return{min:e,max:t}}rootOptic(){return this.parts.findIndex(e=>e.parent===-1&&ry[e.slot]===`Optic`)}sightPoint(){let e=this.rootOptic();if(e<0)return{x:0,y:.053,z:0};let t=wy.get(this.def(e).mesh),n=this.def(e).name;return t?.lens&&(n===`Red Dot`||n===`Holo Sight`)?{x:0,y:_y.Optic.y+t.lens.y,z:t.lens.z}:{x:0,y:_y.Optic.y+(wy.get(this.def(e).mesh)?.max.y??.05)+.004,z:0}}},n4=-1,r4=-2,i4={start:5,perRun:2,perWin:2,max:30,frame:2},a4=.025,o4={"Red Dot":1,"Holo Sight":1,"Rail Adapter":1,"Padded Stock":1,Foregrip:1,"Laser Sight":1,"Quickscope Stock":1,"Barrel Splitter":3,"Grenade Tube":3,"Penetrator Rounds":3,"Second Gun":3,"Capacitor Cell":3,"Blast Plate":3,"Double Pump":4,"Belt Feed":4,"Anti-Material Barrel":4},s4=e=>e.slot===`Receiver`?i4.frame:o4[e.name]??2,c4=()=>Math.min(i4.max,i4.start+i4.perRun*Y.runs+i4.perWin*Y.wins),l4=e=>e.parts.reduce((e,t)=>e+s4(J[t.def]),0),u4=new Set([`Long Barrel`,`Sawn Stub`,`Barrel Splitter`,`Rubber Liner`,`Red Dot`,`Drum Mag`,`Rail Adapter`,`Padded Stock`,`Foregrip`,`Laser Sight`]),d4=e=>u4.has(e.name)||e.price&&c2(`Part:${e.name}`)?`yes`:l2(e)?Y.seen.includes(`Part:${e.name}`)?`yes`:`find`:`workshop`,f4=e=>e===`Pistol`||c2(`Frame:${e}`),p4=(e,t)=>e.def(t).slot===`Receiver`;function m4(e=Y.build,t=Y.frame,n=c4()){let r=new t4;t!==`Pistol`&&f4(t)&&r.setRoute(t);let i=r.parts.length-1,a=new Map;return e.forEach((e,t)=>{let o=Sy(e.part),s=J[o],c=e.parent===n4?-1:e.parent===r4?i:a.get(e.parent)??NaN;!s||Number.isNaN(c)||e.parent===r4&&i<0||d4(s)!==`yes`||s.route&&s.route!==r.stats.route||l4(r)+s4(s)>n||r.install(o,{parent:c,index:e.slot})&&a.set(t,r.parts.length-1)}),r}function h4(e){let t=e.parts.findIndex((t,n)=>p4(e,n)),n=e.parts.map((e,t)=>t).filter(e=>e!==t);Y.frame=e.stats.route,Y.build=n.map(r=>{let i=e.parts[r];return{part:J[i.def].name,parent:i.parent<0?n4:i.parent===t?r4:n.indexOf(i.parent),slot:i.slot}}),o2()}function g4(e){let t=[],n=(r,i,a)=>{let o=r<0?ry[i]:e.def(r).children[i].type,s=e.parts.findIndex(e=>e.parent===r&&e.slot===i);o===`Receiver`?s>=0&&e.def(s).children.forEach((e,t)=>n(s,t,a)):(t.push({parent:r,index:i,type:o,path:``,depth:a,part:s}),s>=0&&e.def(s).children.forEach((e,t)=>n(s,t,a+1)))};return ry.forEach((e,t)=>n(-1,t,0)),t}function _4(e,t=c4()){for(let n=0;n<60;n++){let n=J.map((e,t)=>t).filter(n=>{let r=J[n];return r.slot!==`Receiver`&&d4(r)===`yes`&&(!r.route||r.route===e.stats.route)&&l4(e)+s4(r)<=t&&e.freeSlots(r.slot).length});if(!n.length)return;let r=n[Math.floor(Math.random()*n.length)],i=e.freeSlots(J[r].slot);e.install(r,i[Math.floor(Math.random()*i.length)])}}var v4=8,y4=1e-6;function b4(e,t,n,r,i,a,o,s=0,c={}){let l=Math.cos(s),u=Math.sin(s),d=Math.abs(l)*r+Math.abs(u)*i,f=Math.abs(u)*r+Math.abs(l)*i;return{kind:e,cx:t,cz:n,hx:r,hz:i,cos:l,sin:u,y0:a,y1:o,wall:!1,stamp:0,thin:e===`box`&&Math.min(r,i)<=1.5&&o-a<=5,x0:t-d,x1:t+d,z0:n-f,z1:n+f,...c}}function x4(e,t,n){if(e.kind===`box`)return e.y1;if(e.kind===`ramp`)return e.y0+(e.y1-e.y0)*Math.min(1,Math.max(0,(t+e.hx)/(2*e.hx)));let r=e.field,i=r.n,a=Math.min(1,Math.max(0,(t+e.hx)/(2*e.hx)))*(i-1),o=Math.min(1,Math.max(0,(n+e.hz)/(2*e.hz)))*(i-1),s=Math.min(i-2,Math.floor(a)),c=Math.min(i-2,Math.floor(o)),l=a-s,u=o-c,d=c*i+s;return e.y0+(r.h[d]*(1-l)+r.h[d+1]*l)*(1-u)+(r.h[d+i]*(1-l)+r.h[d+i+1]*l)*u}var S4=class{solids=[];terrain=null;cells=new Map;stamp=0;clear(){this.solids=[],this.cells.clear(),this.terrain=null}floorAt(e,t){return this.terrain?this.terrain.at(e,t):0}add(e){return this.solids.push(e),this.eachCell(e,t=>{let n=this.cells.get(t);n?n.push(e):this.cells.set(t,[e])}),e}remove(e){this.solids=this.solids.filter(t=>t!==e),this.eachCell(e,t=>{let n=this.cells.get(t);n&&this.cells.set(t,n.filter(t=>t!==e))})}eachCell(e,t){for(let n=Math.floor(e.x0/v4);n<=Math.floor(e.x1/v4);n++)for(let r=Math.floor(e.z0/v4);r<=Math.floor(e.z1/v4);r++)t(n*4096+r)}near(e,t,n,r,i){let a=++this.stamp;for(let o=Math.floor(e/v4);o<=Math.floor(n/v4);o++)for(let s=Math.floor(t/v4);s<=Math.floor(r/v4);s++){let c=this.cells.get(o*4096+s);if(c)for(let o of c)o.stamp===a||o.x1<e||o.x0>n||o.z1<t||o.z0>r||(o.stamp=a,i(o))}}groundAt(e,t,n=1e9,r=0){let i=this.floorAt(e,t);return this.near(e-r,t-r,e+r,t+r,a=>{let o=e-a.cx,s=t-a.cz,c=o*a.cos+s*a.sin,l=-o*a.sin+s*a.cos,u=a.kind===`box`?r:0;if(Math.abs(c)>a.hx+u||Math.abs(l)>a.hz+u)return;let d=x4(a,c,l);d<=n&&d>i&&(i=d)}),i}raycast(e,t,n,r){let i=n,a=0,o=0,s=0,c=null,l=!1;if(this.terrain){let n=this.terrain.raycast(e,t,i);if(n>=0){let[r,c]=this.terrain.slope(e.x+t.x*n,e.z+t.z*n),u=Math.hypot(r,1,c);i=n,a=-r/u,o=1/u,s=-c/u,l=!0}}else if(t.y<-1e-6&&e.y>=0){let n=-e.y/t.y;n<i&&(i=n,o=1,a=s=0,l=!0)}let u=++this.stamp,d=Math.floor(e.x/v4),f=Math.floor(e.z/v4),p=t.x>0?1:-1,m=t.z>0?1:-1,h=Math.abs(t.x)>y4?v4/Math.abs(t.x):1/0,g=Math.abs(t.z)>y4?v4/Math.abs(t.z):1/0,_=Math.abs(t.x)>y4?((p>0?d+1:d)*v4-e.x)/t.x:1/0,v=Math.abs(t.z)>y4?((m>0?f+1:f)*v4-e.z)/t.z:1/0;for(let n=0;n<200;n++){let n=this.cells.get(d*4096+f);if(n)for(let d of n){if(d.stamp===u||(d.stamp=u,r&&r(d)))continue;let n=C4(d,e,t,i);n&&(i=n.t,a=n.nx,o=n.ny,s=n.nz,c=d,l=!0)}if(Math.min(_,v)>i||(_<v?(d+=p,_+=h):(f+=m,v+=g),Math.abs(d)>40||Math.abs(f)>40))break}return l?{t:i,nx:a,ny:o,nz:s,solid:c}:null}clear3(e,t){let n=t.x-e.x,r=t.y-e.y,i=t.z-e.z,a=Math.hypot(n,r,i);return a<.01||!this.raycast(e,{x:n/a,y:r/a,z:i/a},a-.02)}overlaps(e,t,n,r=0){let i=!1;return this.near(e.x-t,e.z-t,e.x+t,e.z+t,a=>{if(i||e.y+n<=a.y0)return;let o=e.x-a.cx,s=e.z-a.cz,c=o*a.cos+s*a.sin,l=-o*a.sin+s*a.cos,u=Math.min(a.hx,Math.max(-a.hx,c)),d=Math.min(a.hz,Math.max(-a.hz,l));(c-u)**2+(l-d)**2>=t*t||x4(a,u,d)>e.y+r+.01&&(i=!0)}),i}move(e,t,n,r){let i={hitWall:!1,landed:!1},a=Math.hypot(e.vel.x,e.vel.y,e.vel.z)*t,o=Math.max(1,Math.ceil(a/(e.radius*.6))),s=t/o;for(let t=0;t<o;t++){e.pos.x+=e.vel.x*s,e.pos.z+=e.vel.z*s;let t=e.grounded?n:.12;for(let n=0;n<3&&this.pushOut(e,t,i);n++);this.terrain&&!e.climbs&&this.cliff(e,i);let a=e.grounded;(!a||e.vel.y>0)&&(e.pos.y+=e.vel.y*s),e.vel.y>0&&(this.ceiling(e),e.pos.y=Math.max(e.pos.y,this.floorAt(e.pos.x,e.pos.z)));let o=this.groundAt(e.pos.x,e.pos.z,e.pos.y+(a?n:Math.max(.12,-e.vel.y*s+.02)),e.radius*.5);if(e.vel.y<=0&&e.pos.y<=o+.001){if(e.pos.y=o,!a)return i.landed=!0,e.grounded=!0,this.groundNormal(e),i}else a&&e.vel.y<=0?r&&e.pos.y-o<=n?e.pos.y=o:e.grounded=!1:e.vel.y>0&&(e.grounded=!1)}return e.grounded&&this.groundNormal(e),i}cliff(e,t){let n=this.terrain,r=n.at(e.pos.x,e.pos.z)-e.pos.y;if(r<.02)return;let[i,a]=n.slope(e.pos.x,e.pos.z),o=Math.hypot(i,a);if(o<1.3)return;let s=-i/o,c=-a/o,l=Math.min(.5,r/o),u=e.vel.x*s+e.vel.z*c;e.pos.x+=s*l,e.pos.z+=c*l,u<0&&(e.vel.x-=s*u,e.vel.z-=c*u),t.hitWall=!0}groundNormal(e){let t=.15,n=e.pos.y+.3,r=(this.groundAt(e.pos.x+t,e.pos.z,n)-this.groundAt(e.pos.x-t,e.pos.z,n))/(2*t),i=(this.groundAt(e.pos.x,e.pos.z+t,n)-this.groundAt(e.pos.x,e.pos.z-t,n))/(2*t);if(Math.hypot(r,i)>1.3){e.groundNx=0,e.groundNy=1,e.groundNz=0;return}let a=Math.hypot(r,1,i);e.groundNx=-r/a,e.groundNy=1/a,e.groundNz=-i/a}ceiling(e){this.near(e.pos.x-e.radius,e.pos.z-e.radius,e.pos.x+e.radius,e.pos.z+e.radius,t=>{e.pos.y>=t.y0||e.pos.y+e.height<=t.y0||(e.pos.y=t.y0-e.height,e.vel.y=0)})}pushOut(e,t,n){let r=!1,i=e.pos,a=e.radius;return this.near(i.x-a,i.z-a,i.x+a,i.z+a,o=>{if(i.y+e.height<=o.y0||i.y+t>=o.y1)return;let s=i.x-o.cx,c=i.z-o.cz,l=s*o.cos+c*o.sin,u=-s*o.sin+c*o.cos,d=Math.min(o.hx,Math.max(-o.hx,l)),f=Math.min(o.hz,Math.max(-o.hz,u)),p=l-d,m=u-f,h=p*p+m*m,g;if(h>=a*a||x4(o,d,f)<=i.y+t)return;if(h>y4){let e=Math.sqrt(h);g=a-e,p/=e,m/=e}else{let e=o.hx-Math.abs(l),t=o.hz-Math.abs(u);e<t?(p=l<0?-1:1,m=0,g=e+a):(p=0,m=u<0?-1:1,g=t+a)}let _=p*o.cos-m*o.sin,v=p*o.sin+m*o.cos;i.x+=_*(g+1e-4),i.z+=v*(g+1e-4);let y=e.vel.x*_+e.vel.z*v;y<0&&(e.vel.x-=_*y,e.vel.z-=v*y),r=n.hitWall=!0}),r}};function C4(e,t,n,r){let i=t.x-e.cx,a=t.z-e.cz,o=i*e.cos+a*e.sin,s=-i*e.sin+a*e.cos,c=n.x*e.cos+n.z*e.sin,l=-n.x*e.sin+n.z*e.cos,u=0,d=r,f=-1,p=0,m=(e,t,n,r,i)=>{if(Math.abs(t)<y4)return e>=n&&e<=r;let a=(n-e)/t,o=(r-e)/t,s=-1;if(a>o){let e=a;a=o,o=e,s=1}return a>u&&(u=a,f=i,p=s),o<d&&(d=o),u<=d};if(!m(o,c,-e.hx,e.hx,0)||!m(s,l,-e.hz,e.hz,2)||!m(t.y,n.y,e.y0,e.y1,1))return null;let h=(t,n,r,i)=>({t,nx:n*e.cos-i*e.sin,ny:r,nz:n*e.sin+i*e.cos}),g=()=>h(u,f===0?p:0,f===1?p:0,f===2?p:0);if(e.kind===`box`)return f<0?null:g();let _=r=>t.y+n.y*r-x4(e,o+c*r,s+l*r);if(_(u)<=.001)return f<0||f===1?null:g();let v=e.kind===`ramp`?1:Math.max(4,Math.ceil((d-u)/.25)),y=u;for(let t=1;t<=v;t++){let n=u+(d-u)*t/v;if(_(n)<=0){let t=y,r=n;for(let e=0;e<10;e++){let e=(t+r)/2;_(e)>0?t=e:r=e}let i=o+c*r,a=s+l*r,u=.1,d=(x4(e,i+u,a)-x4(e,i-u,a))/(2*u),f=(x4(e,i,a+u)-x4(e,i,a-u))/(2*u),p=Math.hypot(d,1,f);return h(r,-d/p,1/p,-f/p)}y=n}return null}var w4={SM_Arena_Cover_Container:{boxes:[[-3.03,0,-1.22,3.03,2.59,1.22]]},SM_Arena_Cover_ContainerHalf:{boxes:[[-1.5,0,-1.22,1.5,2.59,1.22]]},SM_Arena_Cover_DrumPallet:{boxes:[[-.9,0,-.9,.9,2.08,.9]]},SM_Arena_Cover_ScrapBale:{boxes:[[-1.02,0,-.83,1.02,3,.83]]},SM_Arena_FloorTile:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_FloorTile_Cracked:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_FloorTile_Drain:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_FloorTile_OilStain:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_FloorTile_RustPlate:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_FloorTile_SteelPatch:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_FloorTile_TyreTracks:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_Pillar:{boxes:[[-.8,0,-.8,.8,8,.8]]},SM_Arena_WallPanel:{boxes:[[-.22,0,-2.5,-.02,11,2.5]]},SM_Arena_WallPost:{boxes:[[-.1,0,-.12,.12,11,.12]]},SM_Hub_EquipmentLocker:{boxes:[[-.42,0,-.52,.42,2.22,.52]]},SM_Hub_Floor:{boxes:[[-4,-.1,-4,4,0,4]]},SM_Hub_Turntable:{boxes:[[-.6,0,-.6,.6,.9,.6]]},SM_Hub_Wall:{boxes:[[-.2,0,-4,0,4,4]]},SM_Hub_Workbench:{boxes:[[-.46,0,-1.11,.46,.96,1.11]]},SM_Stage_ScrapMound_A:{height:{x0:-3,z0:-3,x1:3,z1:3,n:28,h:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.004,.01,.014,.013,.012,.01,.008,.007,.008,.004,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.004,.017,.026,.041,.038,.036,.033,.036,.033,.035,.039,.03,.017,.004,0,0,0,0,0,0,0,0,0,0,0,0,0,.016,.029,.039,.054,.086,.086,.09,.101,.105,.102,.099,.093,.067,.041,.022,.01,0,0,0,0,0,0,0,0,0,0,0,.017,.039,.053,.064,.09,.126,.149,.16,.192,.215,.204,.193,.166,.12,.094,.067,.031,.01,0,0,0,0,0,0,0,0,0,.017,.042,.068,.078,.094,.179,.204,.227,.277,.304,.302,.298,.293,.251,.204,.157,.109,.065,.024,.011,0,0,0,0,0,0,0,.015,.046,.081,.094,.122,.23,.272,.311,.358,.377,.377,.374,.368,.358,.303,.248,.2,.147,.097,.056,.024,.011,0,0,0,0,0,.001,.019,.072,.121,.159,.23,.299,.396,.426,.458,.489,.476,.457,.447,.431,.376,.323,.242,.186,.133,.087,.045,.019,.003,0,0,0,0,.005,.024,.08,.167,.236,.291,.369,.467,.496,.555,.594,.566,.565,.569,.532,.478,.409,.316,.225,.17,.113,.072,.031,.011,0,0,0,.001,.009,.032,.087,.199,.29,.349,.431,.524,.572,.637,.697,.707,.695,.658,.619,.578,.492,.408,.308,.205,.142,.095,.056,.024,.003,0,0,.004,.012,.04,.095,.234,.344,.404,.483,.583,.652,.718,.778,.785,.762,.752,.721,.661,.598,.495,.376,.273,.184,.115,.077,.032,.011,0,0,.005,.013,.06,.111,.274,.398,.459,.528,.632,.728,.78,.851,.851,.855,.852,.806,.749,.663,.553,.437,.332,.238,.15,.07,.023,.015,0,0,.006,.014,.08,.134,.268,.401,.485,.564,.672,.77,.841,.887,.915,.913,.863,.835,.778,.717,.595,.482,.361,.257,.188,.068,.014,.014,0,0,.008,.025,.096,.156,.25,.395,.484,.574,.699,.782,.868,.914,.931,.93,.902,.876,.813,.724,.612,.507,.401,.281,.207,.138,.005,.005,0,0,.01,.027,.098,.17,.231,.379,.48,.574,.699,.793,.854,.895,.945,.94,.905,.863,.809,.714,.604,.498,.4,.293,.204,.138,.006,0,0,0,.013,.022,.086,.166,.234,.319,.458,.569,.684,.756,.825,.884,.892,.892,.886,.848,.765,.686,.578,.468,.372,.278,.18,.118,.036,0,0,0,.01,.024,.073,.153,.239,.318,.411,.538,.645,.734,.796,.85,.875,.86,.85,.801,.753,.611,.521,.434,.343,.256,.159,.101,.059,0,0,0,.008,.025,.066,.135,.215,.302,.383,.496,.6,.683,.753,.797,.8,.796,.768,.73,.675,.536,.47,.385,.286,.21,.136,.084,.043,.003,0,0,.004,.021,.044,.097,.187,.269,.362,.434,.496,.563,.639,.713,.71,.697,.677,.634,.591,.472,.417,.33,.229,.177,.105,.06,.021,.003,0,0,0,.017,.034,.068,.145,.234,.303,.369,.433,.485,.529,.564,.578,.574,.565,.53,.486,.416,.364,.271,.193,.144,.081,.037,.011,0,0,0,0,.004,.03,.058,.094,.169,.243,.309,.368,.406,.446,.466,.485,.498,.467,.407,.374,.355,.314,.206,.145,.106,.058,.019,.003,0,0,0,0,0,.017,.041,.072,.1,.167,.251,.289,.326,.363,.395,.424,.42,.35,.311,.286,.276,.263,.135,.096,.053,.023,.011,0,0,0,0,0,0,0,.019,.044,.076,.107,.139,.19,.243,.278,.307,.326,.3,.26,.223,.2,.182,.136,.085,.036,.014,.011,0,0,0,0,0,0,0,0,0,.021,.047,.075,.096,.118,.164,.192,.207,.222,.212,.177,.132,.097,.09,.084,.029,.006,.009,0,0,0,0,0,0,0,0,0,0,0,.019,.028,.046,.072,.097,.114,.127,.141,.13,.091,.073,.08,.074,.034,.002,.001,0,0,0,0,0,0,0,0,0,0,0,0,0,.003,.011,.02,.027,.029,.048,.067,.059,.042,.051,.06,.04,.001,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.003,.007,.007,.007,.008,.013,.024,.033,.025,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},SM_Stage_ScrapMound_B:{height:{x0:-4.5,z0:-3.5,x1:4.5,z1:3.5,n:28,h:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.006,.022,.03,.03,.026,.022,.018,.014,.011,.004,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.005,.023,.05,.065,.06,.055,.051,.05,.045,.043,.041,.03,.017,.004,0,0,0,0,0,0,0,0,0,0,0,0,0,.022,.041,.079,.103,.098,.093,.098,.102,.103,.106,.111,.115,.09,.065,.042,.027,0,0,0,0,0,0,0,0,0,0,0,.019,.048,.112,.141,.141,.154,.163,.169,.191,.211,.216,.221,.198,.14,.115,.09,.053,.029,0,0,0,0,0,0,0,0,0,.015,.043,.072,.177,.203,.215,.23,.242,.272,.311,.33,.335,.339,.291,.231,.17,.119,.073,.035,.019,0,0,0,0,0,0,0,.014,.037,.063,.109,.222,.275,.31,.348,.396,.434,.446,.447,.441,.431,.368,.305,.242,.166,.099,.049,.024,.009,0,0,0,0,0,.004,.026,.059,.084,.16,.266,.357,.471,.505,.533,.554,.562,.559,.548,.512,.446,.383,.324,.254,.153,.088,.031,.016,.002,0,0,0,0,.016,.046,.08,.105,.224,.336,.447,.562,.609,.644,.672,.676,.678,.65,.602,.547,.479,.411,.349,.277,.147,.086,.034,.009,0,0,0,.004,.028,.066,.102,.157,.289,.415,.535,.637,.711,.759,.792,.829,.845,.812,.757,.693,.614,.532,.442,.338,.255,.143,.086,.037,.002,0,0,.016,.045,.086,.124,.221,.348,.474,.602,.723,.804,.875,.904,.959,.974,.92,.85,.789,.732,.63,.505,.389,.285,.215,.142,.07,.022,0,0,.028,.063,.108,.159,.272,.407,.529,.652,.78,.894,.944,1.013,1.037,1.04,1.028,.96,.874,.797,.714,.578,.452,.324,.222,.14,.061,.03,0,0,.04,.08,.13,.189,.291,.435,.568,.683,.822,.924,1.001,1.084,1.078,1.143,1.053,1.011,.9,.819,.742,.614,.46,.335,.214,.131,.051,.029,0,0,.048,.097,.152,.22,.312,.462,.595,.711,.823,.958,1.025,1.097,1.141,1.133,1.14,1.072,.967,.829,.738,.614,.453,.342,.223,.123,.042,.022,0,0,.041,.096,.151,.236,.315,.452,.598,.73,.838,.96,1.051,1.097,1.143,1.135,1.082,1.074,.985,.85,.722,.603,.447,.338,.225,.118,.036,.017,0,0,.019,.076,.132,.23,.314,.406,.571,.712,.841,.942,1.032,1.097,1.104,1.117,1.091,1.014,.951,.858,.675,.569,.436,.335,.22,.113,.035,.014,0,0,.011,.051,.112,.21,.314,.402,.495,.646,.774,.895,.974,1.042,1.055,1.056,1.032,.948,.879,.768,.633,.524,.423,.329,.216,.108,.033,.011,0,0,.008,.027,.091,.167,.256,.349,.434,.552,.679,.789,.886,.933,.967,.964,.933,.872,.804,.679,.591,.489,.357,.279,.19,.101,.031,.008,0,0,.003,.02,.071,.134,.193,.269,.365,.471,.59,.706,.764,.811,.853,.859,.83,.78,.733,.597,.531,.422,.291,.225,.131,.076,.016,.002,0,0,0,.011,.028,.116,.176,.234,.286,.4,.512,.596,.647,.694,.742,.751,.738,.701,.625,.515,.431,.294,.238,.171,.104,.051,.009,0,0,0,0,.003,.02,.049,.154,.201,.248,.307,.413,.466,.515,.568,.61,.594,.58,.551,.481,.416,.287,.252,.191,.121,.08,.027,.002,0,0,0,0,0,.011,.029,.06,.134,.191,.245,.288,.341,.395,.4,.401,.408,.42,.432,.389,.279,.241,.211,.145,.08,.046,.018,0,0,0,0,0,0,0,.024,.043,.079,.127,.167,.21,.253,.285,.288,.29,.299,.315,.33,.28,.219,.195,.17,.085,.04,.019,0,0,0,0,0,0,0,0,0,.027,.056,.087,.104,.121,.154,.173,.18,.188,.2,.215,.231,.212,.173,.148,.102,.034,.017,0,0,0,0,0,0,0,0,0,0,0,.024,.029,.036,.054,.072,.08,.088,.096,.111,.125,.14,.15,.12,.08,.026,.013,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.001,.001,.003,.01,.024,.038,.052,.065,.074,.084,.057,.015,.003,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.002,.004,.005,.007,.013,.024,.035,.027,.004,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},SM_Stage_ScrapMound_C:{height:{x0:-6,z0:-4,x1:6,z1:4,n:28,h:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.001,.006,.008,.017,.027,.029,.024,.019,.014,.005,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.001,.002,.01,.044,.048,.053,.059,.061,.057,.053,.049,.036,.02,.005,0,0,0,0,0,0,0,0,0,0,0,0,0,.002,.004,.01,.08,.12,.133,.16,.181,.182,.146,.122,.099,.079,.06,.044,.028,0,0,0,0,0,0,0,0,0,0,0,.002,.005,.013,.102,.148,.208,.234,.256,.306,.312,.268,.224,.178,.141,.121,.101,.068,.031,0,0,0,0,0,0,0,0,0,.002,.005,.023,.104,.192,.267,.3,.331,.392,.438,.422,.38,.352,.299,.25,.2,.153,.111,.068,.031,0,0,0,0,0,0,0,.002,.007,.039,.071,.187,.31,.368,.433,.491,.536,.546,.553,.545,.524,.458,.391,.327,.228,.151,.109,.067,.028,0,0,0,0,0,.001,.005,.051,.087,.153,.273,.398,.544,.592,.627,.649,.67,.68,.664,.628,.568,.503,.392,.296,.223,.149,.097,.037,.007,0,0,0,0,.003,.007,.088,.128,.238,.361,.491,.633,.695,.733,.771,.802,.82,.781,.735,.689,.6,.464,.334,.254,.179,.112,.053,.02,0,0,0,.001,.006,.032,.126,.209,.323,.45,.583,.698,.811,.871,.909,.972,.968,.907,.869,.817,.703,.565,.426,.29,.206,.133,.069,.011,.005,0,0,.008,.01,.078,.195,.291,.409,.537,.661,.778,.922,1.014,1.052,1.095,1.051,1.045,.998,.902,.802,.665,.498,.377,.259,.159,.091,.026,.001,0,0,.014,.02,.08,.236,.356,.495,.626,.75,.864,1.008,1.063,1.186,1.184,1.192,1.139,1.061,.981,.865,.742,.563,.431,.316,.2,.109,.044,.002,0,0,.018,.031,.089,.246,.37,.508,.664,.823,.953,1.068,1.128,1.203,1.285,1.276,1.218,1.126,1.024,.917,.796,.642,.465,.34,.223,.124,.062,.013,0,0,.021,.041,.113,.246,.383,.517,.67,.829,.979,1.076,1.173,1.264,1.272,1.283,1.23,1.17,1.098,.993,.819,.691,.545,.37,.246,.138,.079,.029,0,0,.024,.048,.118,.236,.378,.51,.658,.813,.973,1.094,1.185,1.274,1.282,1.28,1.26,1.174,1.1,1.016,.849,.673,.541,.398,.25,.133,.074,.034,0,0,.024,.049,.101,.213,.359,.486,.628,.779,.934,1.07,1.187,1.211,1.257,1.237,1.194,1.143,1.047,.974,.817,.623,.488,.376,.234,.116,.05,.028,0,0,.022,.051,.099,.185,.339,.464,.59,.728,.874,1.017,1.077,1.147,1.21,1.198,1.164,1.064,.957,.903,.763,.574,.441,.34,.217,.099,.036,.022,0,0,.016,.052,.099,.145,.289,.418,.539,.674,.801,.916,1.022,1.079,1.105,1.096,1.036,.971,.846,.809,.689,.506,.41,.304,.175,.082,.026,.012,0,0,.007,.04,.084,.127,.228,.365,.49,.593,.685,.784,.86,.937,.95,.941,.93,.866,.737,.714,.598,.472,.379,.194,.113,.051,.018,.003,0,0,0,.026,.065,.112,.183,.309,.39,.463,.546,.64,.731,.791,.804,.807,.825,.734,.644,.629,.505,.416,.346,.12,.096,.039,.01,0,0,0,0,.006,.046,.091,.135,.215,.307,.385,.454,.519,.609,.652,.673,.696,.681,.557,.549,.536,.435,.354,.131,.101,.08,.031,.002,0,0,0,0,0,.026,.063,.101,.139,.21,.305,.361,.424,.487,.532,.56,.552,.457,.463,.456,.417,.364,.14,.096,.076,.058,.024,0,0,0,0,0,0,0,.031,.066,.104,.143,.174,.214,.255,.291,.315,.34,.354,.36,.367,.348,.312,.146,.095,.069,.051,.027,0,0,0,0,0,0,0,0,0,.033,.069,.099,.115,.132,.155,.186,.202,.217,.23,.241,.261,.259,.151,.091,.068,.043,.026,0,0,0,0,0,0,0,0,0,0,0,.03,.045,.06,.076,.092,.103,.112,.118,.13,.146,.162,.17,.093,.062,.039,.017,0,0,0,0,0,0,0,0,0,0,0,0,0,.004,.019,.034,.046,.045,.045,.048,.06,.07,.08,.09,.057,.023,.004,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.005,.011,.012,.016,.019,.024,.032,.037,.027,.006,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},SM_Stage_ConversionBench:{boxes:[[-.62,0,-1.27,.62,1.1,1.27]]},SM_Stage_CrateBig:{boxes:[[-.66,-.67,-.66,.66,.67,.66]]},SM_Stage_ExitLift:{boxes:[[-4,0,-4,4,.4,4],[-.35,.4,-.45,.35,1.5,.45]]},SM_Stage_Landmark_Crane:{boxes:[[-3.8,0,-2.8,3.8,2.8,2.8]]},SM_Stage_Platform_200:{boxes:[[-2,0,-2,2,2,2]]},SM_Stage_Platform_240:{boxes:[[-2,0,-2,2,2.4,2]]},SM_Stage_Platform_360:{boxes:[[-2,0,-2,2,3.6,2]]},SM_Stage_Platform_520:{boxes:[[-2,0,-2,2,5.2,2]]},SM_Stage_Ramp_360x600:{ramps:[[0,0,-2,6,3.6,2]]},SM_Stage_Ramp_520x800:{ramps:[[0,0,-2,8,5.2,2]]},SM_Stage_RerollTerminal:{boxes:[[-.43,0,-.63,.43,2.06,.63]]},SM_Stage_CurveWall:{boxes:[[11.901,-1.5,-3.882,12.861,.6,-3.642,-16.9],[11.912,.6,-3.812,12.392,2.4,-3.572,-16.9],[12.46,-1.5,-.12,13.42,.6,.12],[12.46,.6,-.12,12.94,2.4,.12],[11.901,-1.5,3.642,12.861,.6,3.882,16.9],[11.912,.6,3.572,12.392,2.4,3.812,16.9],[11.463,-1.5,-4.787,11.983,5,-2.325,-16.88],[11.931,-1.5,-2.432,12.451,5,.031,-5.62],[11.931,-1.5,-.031,12.451,5,2.432,5.62],[11.463,-1.5,2.325,11.983,5,4.787,16.88]]},SM_Stage_Pipe:{boxes:[[-5.9,-1.5,-1.65,5.9,.14,1.65],[-6,-1.5,-2.04,6,3,-1.68],[-6,3,-1.83,6,3.56,-1.13],[-6,-1.5,1.68,6,3,2.04],[-6,3,1.13,6,3.56,1.83],[-6,3.66,-1.18,6,3.9,1.18]]},SM_Stage_Catwalk:{boxes:[[-4,-.24,-1.3,4,0,1.3],[-3.41,-6,-1.72,-3.19,-.3,-1.12],[-3.41,-6,1.12,-3.19,-.3,1.72],[3.19,-6,-1.72,3.41,-.3,-1.12],[3.19,-6,1.12,3.41,-.3,1.72]]},SM_Stage_CatwalkCurve:{boxes:[[10.073,-.24,-4.737,12.653,0,-2.977,-18.75],[10.479,-.24,-3.221,13.059,0,-1.461,-11.25],[10.684,-.24,-1.665,13.264,0,.095,-3.75],[10.684,-.24,-.095,13.264,0,1.665,3.75],[10.479,-.24,1.461,13.059,0,3.221,11.25],[10.073,-.24,2.977,12.653,0,4.737,18.75],[9.818,-6,-3.203,10.418,-.3,-2.983,-17],[12.534,-6,-4.034,13.134,-.3,-3.814,-17],[9.818,-6,2.983,10.418,-.3,3.203,17],[12.534,-6,3.814,13.134,-.3,4.034,17]]},SM_Stage_TankLow:{boxes:[[-4.385,-1.5,-1.18,4.385,3.4,1.18],[-4.385,-1.5,-1.18,4.385,3.4,1.18,30],[-4.385,-1.5,-1.18,4.385,3.4,1.18,60],[-4.385,-1.5,-1.18,4.385,3.4,1.18,90],[-4.385,-1.5,-1.18,4.385,3.4,1.18,120],[-4.385,-1.5,-1.18,4.385,3.4,1.18,150]]},SM_Stage_TankTall:{boxes:[[-2.962,-1.5,-.594,2.962,7,.594],[-2.962,-1.5,-.594,2.962,7,.594,22.5],[-2.962,-1.5,-.594,2.962,7,.594,45],[-2.962,-1.5,-.594,2.962,7,.594,67.5],[-2.962,-1.5,-.594,2.962,7,.594,90],[-2.962,-1.5,-.594,2.962,7,.594,112.5],[-2.962,-1.5,-.594,2.962,7,.594,135],[-2.962,-1.5,-.594,2.962,7,.594,157.5]]},SM_Stage_JumpPad:{boxes:[[-1.41,-1.5,-.383,1.41,.4,.383],[-1.41,-1.5,-.383,1.41,.4,.383,30],[-1.41,-1.5,-.383,1.41,.4,.383,60],[-1.41,-1.5,-.383,1.41,.4,.383,90],[-1.41,-1.5,-.383,1.41,.4,.383,120],[-1.41,-1.5,-.383,1.41,.4,.383,150]]},SM_Stage_ShipBow:{boxes:[[-15,-1.5,-5.76,-12,-.3,5.76],[-12,-1.5,-5.76,-9,.83,5.76],[-9,-1.5,-5.76,-6,1.96,5.76],[-8.86,1.96,-6.12,-5.86,3.225,-5.88],[-8.86,1.96,5.88,-5.86,3.225,6.12],[-6,-1.5,-5.752,-3,3.09,5.752],[-5.86,3.09,-6.112,-2.86,4.449,-5.872,.31],[-5.86,3.09,5.872,-2.86,4.449,6.112,-.31],[-3,-1.5,-5.653,0,4.22,5.653],[-2.863,4.22,-6.009,.143,5.876,-5.769,3.61],[-2.863,4.22,5.769,.143,5.876,6.009,-3.61],[0,-1.203,-5.341,3,5.35,5.341],[.122,5.35,-5.684,3.158,7.374,-5.444,8.73],[.122,5.35,5.444,3.158,7.374,5.684,-8.73],[3,.503,-3.461,6,6.48,3.461],[3.09,6.48,-5.064,6.19,8.921,-4.824,14.55],[3.09,6.48,4.824,6.19,8.921,5.064,-14.55],[6,2.711,-2.793,9,7.61,2.793],[6.037,7.61,-4.11,9.243,10.505,-3.87,20.65],[6.037,7.61,3.87,9.243,10.505,4.11,-20.65],[9,5.395,-1.869,12,8.74,1.869],[8.961,8.74,-2.789,12.319,12.121,-2.549,26.73],[8.961,8.74,2.549,12.319,12.121,2.789,-26.73],[12,8.539,-.67,15,9.87,.67],[11.861,9.87,-1.077,15.419,13.764,-.837,32.54],[11.861,9.87,.837,15.419,13.764,1.077,-32.54],[2.28,6.397,-.3,2.88,11.397,.3],[-3.361,4.105,-1.6,-.061,5.545,1.6]],ramps:[[-15,-.3,-6,-12,.83,6],[-12,.83,-6,-9,1.96,6],[-9,1.96,-6,-6,3.09,6],[-6,3.09,-5.992,-3,4.22,5.992],[-3,4.22,-5.889,0,5.35,5.889],[0,5.35,-5.564,3,6.48,5.564],[3,6.48,-4.944,6,7.61,4.944],[6,7.61,-3.99,9,8.74,3.99],[9,8.74,-2.669,12,9.87,2.669],[12,9.87,-.957,15,11,.957]]},SM_Stage_Smelter:{boxes:[[-5.796,-1.5,-1.558,5.796,3.3,1.558],[-5.796,-1.5,-1.558,5.796,3.3,1.558,30],[-5.796,-1.5,-1.558,5.796,3.3,1.558,60],[-5.796,-1.5,-1.558,5.796,3.3,1.558,90],[-5.796,-1.5,-1.558,5.796,3.3,1.558,120],[-5.796,-1.5,-1.558,5.796,3.3,1.558,150],[-4.694,3.3,-1.263,4.694,5.72,1.263],[-4.694,3.3,-1.263,4.694,5.72,1.263,30],[-4.694,3.3,-1.263,4.694,5.72,1.263,60],[-4.694,3.3,-1.263,4.694,5.72,1.263,90],[-4.694,3.3,-1.263,4.694,5.72,1.263,120],[-4.694,3.3,-1.263,4.694,5.72,1.263,150],[-6.767,5.72,-1.351,6.767,6,1.351],[-6.767,5.72,-1.351,6.767,6,1.351,22.5],[-6.767,5.72,-1.351,6.767,6,1.351,45],[-6.767,5.72,-1.351,6.767,6,1.351,67.5],[-6.767,5.72,-1.351,6.767,6,1.351,90],[-6.767,5.72,-1.351,6.767,6,1.351,112.5],[-6.767,5.72,-1.351,6.767,6,1.351,135],[-6.767,5.72,-1.351,6.767,6,1.351,157.5],[-4.54,6,-1.221,4.54,11.6,1.221],[-4.54,6,-1.221,4.54,11.6,1.221,30],[-4.54,6,-1.221,4.54,11.6,1.221,60],[-4.54,6,-1.221,4.54,11.6,1.221,90],[-4.54,6,-1.221,4.54,11.6,1.221,120],[-4.54,6,-1.221,4.54,11.6,1.221,150],[-3.696,11.6,-1.536,3.696,21.5,1.536],[-3.696,11.6,-1.536,3.696,21.5,1.536,45],[-3.696,11.6,-1.536,3.696,21.5,1.536,90],[-3.696,11.6,-1.536,3.696,21.5,1.536,135],[-7.52,-1.5,-.62,-6.28,17,.62],[-1.351,-1.5,7.735,1.351,.34,9.305],[-1.351,-1.5,7.735,1.351,.34,9.305,60],[-1.351,-1.5,7.735,1.351,.34,9.305,120],[-8.73,-1.5,-5.045,-6.028,.34,-3.475],[-8.73,-1.5,-5.045,-6.028,.34,-3.475,60],[-8.73,-1.5,-5.045,-6.028,.34,-3.475,120],[6.028,-1.5,-5.045,8.73,.34,-3.475],[6.028,-1.5,-5.045,8.73,.34,-3.475,60],[6.028,-1.5,-5.045,8.73,.34,-3.475,120]]},SM_Stage_DiggerWheel:{boxes:[[-7.35,-1.5,-6.15,-5.45,.7,-4.25],[-5.973,.7,-5.208,-3.964,4.2,-3.785],[-4.704,4.2,-4.585,-2.369,8.6,-3.001],[-3.109,8.6,-3.801,-.774,13,-2.217],[5.45,-1.5,-6.15,7.35,.7,-4.25],[3.964,.7,-5.208,5.973,4.2,-3.785],[2.369,4.2,-4.585,4.704,8.6,-3.001],[.774,8.6,-3.801,3.109,13,-2.217],[-7.35,-1.5,4.25,-5.45,.7,6.15],[-5.973,.7,3.785,-3.964,4.2,5.208],[-4.704,4.2,3.001,-2.369,8.6,4.585],[-3.109,8.6,2.217,-.774,13,3.801],[5.45,-1.5,4.25,7.35,.7,6.15],[3.964,.7,3.785,5.973,4.2,5.208],[2.369,4.2,3.001,4.704,8.6,4.585],[.774,8.6,2.217,3.109,13,3.801],[-4.556,4.5,-1.3,4.556,7,1.3],[-8.07,7,-1.3,8.07,11,1.3],[-9.6,11,-1.3,9.6,17.4,1.3],[-8.07,17.4,-1.3,8.07,21.4,1.3],[-4.462,21.4,-1.3,4.462,24,1.3]]},SM_Stage_HullRib:{boxes:[[-.85,-1.5,-8.5,.85,2.7,-7.6],[-.85,2.7,-8.15,.85,5.2,-7.05],[-.85,5.2,-7.45,.85,7.6,-5.75],[-.85,7.6,-6.1,.85,9.6,-2.9],[-.85,-1.5,7.6,.85,2.7,8.5],[-.85,2.7,7.05,.85,5.2,8.15],[-.85,5.2,5.75,.85,7.6,7.45],[-.85,7.6,2.9,.85,9.6,6.1],[-.85,9.4,-3.1,.85,10.36,3.1]]},SM_Stage_SlagSpire_A:{boxes:[[-1.461,-1.5,-.879,1.567,.125,.879],[-1.461,-1.5,-.879,1.567,.125,.879,60],[-1.461,-1.5,-.879,1.567,.125,.879,120],[-.95,.125,-.712,1.501,1.75,.712],[-.95,.125,-.712,1.501,1.75,.712,60],[-.95,.125,-.712,1.501,1.75,.712,120],[-.325,1.75,-.535,1.511,3.375,.535],[-.325,1.75,-.535,1.511,3.375,.535,60],[-.325,1.75,-.535,1.511,3.375,.535,120],[.401,3.375,-.341,1.564,5,.341],[.401,3.375,-.341,1.564,5,.341,60],[.401,3.375,-.341,1.564,5,.341,120]]},SM_Stage_SlagSpire_B:{boxes:[[.709,-1.5,.441,2.51,.1,1.491],[.709,-1.5,.441,2.51,.1,1.491,60],[.709,-1.5,.441,2.51,.1,1.491,120],[1.333,.1,.81,2.69,1.7,1.604],[1.333,.1,.81,2.69,1.7,1.604,60],[1.333,.1,.81,2.69,1.7,1.604,120],[2.109,1.7,1.27,2.983,3.3,1.785],[2.109,1.7,1.27,2.983,3.3,1.785,60],[2.109,1.7,1.27,2.983,3.3,1.785,120],[-2.12,-1.5,-1.171,1.917,.875,1.171],[-2.12,-1.5,-1.171,1.917,.875,1.171,60],[-2.12,-1.5,-1.171,1.917,.875,1.171,120],[-2.162,.875,-.948,1.105,3.25,.948],[-2.162,.875,-.948,1.105,3.25,.948,60],[-2.162,.875,-.948,1.105,3.25,.948,120],[-2.36,3.25,-.712,.087,5.625,.712],[-2.36,3.25,-.712,.087,5.625,.712,60],[-2.36,3.25,-.712,.087,5.625,.712,120],[-2.658,5.625,-.453,-1.107,8,.453],[-2.658,5.625,-.453,-1.107,8,.453,60],[-2.658,5.625,-.453,-1.107,8,.453,120]]},SM_Stage_SlagSpire_C:{boxes:[[-3.39,-1.5,.503,-.688,1.067,2.073],[-3.39,-1.5,.503,-.688,1.067,2.073,60],[-3.39,-1.5,.503,-.688,1.067,2.073,120],[-3.566,1.067,1.016,-1.53,3.633,2.202],[-3.566,1.067,1.016,-1.53,3.633,2.202,60],[-3.566,1.067,1.016,-1.53,3.633,2.202,120],[-3.88,3.633,1.653,-2.57,6.2,2.42],[-3.88,3.633,1.653,-2.57,6.2,2.42,60],[-3.88,3.633,1.653,-2.57,6.2,2.42,120],[-2.636,-1.5,-1.596,2.876,1.2,1.596],[-2.636,-1.5,-1.596,2.876,1.2,1.596,60],[-2.636,-1.5,-1.596,2.876,1.2,1.596,120],[-1.719,1.2,-1.358,2.968,3.9,1.358],[-1.719,1.2,-1.358,2.968,3.9,1.358,60],[-1.719,1.2,-1.358,2.968,3.9,1.358,120],[-.568,3.9,-1.109,3.255,6.6,1.109],[-.568,3.9,-1.109,3.255,6.6,1.109,60],[-.568,3.9,-1.109,3.255,6.6,1.109,120],[.772,6.6,-.844,3.679,9.3,.844],[.772,6.6,-.844,3.679,9.3,.844,60],[.772,6.6,-.844,3.679,9.3,.844,120],[2.289,9.3,-.557,4.2,12,.557],[2.289,9.3,-.557,4.2,12,.557,60],[2.289,9.3,-.557,4.2,12,.557,120]]},SM_Stage_SlagRock_A:{height:{x0:-5.4,z0:-5.4,x1:5.4,z1:5.4,n:17,h:[-1.5,-1.5,-1.5,-1.5,-1.346,-1.184,-1.133,-1.207,-1.408,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.124,-.811,-.599,-.55,-.576,-.744,-1.073,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.138,-.684,-.424,-.223,-.097,-.081,-.211,-.48,-.874,-1.386,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.387,-.817,-.413,-.086,.189,.387,.467,.377,.088,-.333,-.766,-1.279,-1.5,-1.5,-1.5,-1.5,-1.5,-1.193,-.586,-.172,.236,.584,.848,.989,.945,.671,.227,-.248,-.643,-1.138,-1.5,-1.5,-1.5,-1.5,-1.078,-.481,.022,.514,.937,1.257,1.439,1.427,1.174,.76,.306,-.145,-.551,-1.045,-1.5,-1.5,-1.5,-1.044,-.429,.143,.717,1.214,1.581,1.781,1.78,1.548,1.207,.815,.366,-.115,-.56,-1.115,-1.5,-1.5,-1.082,-.443,.172,.813,1.374,1.778,1.984,1.983,1.788,1.523,1.173,.744,.254,-.261,-.751,-1.375,-1.5,-1.179,-.509,.115,.795,1.396,1.824,2.034,2.03,1.875,1.627,1.309,.922,.461,-.057,-.56,-1.162,-1.5,-1.316,-.597,-.006,.684,1.305,1.748,1.956,1.925,1.762,1.535,1.254,.912,.493,-.001,-.508,-1.081,-1.5,-1.488,-.775,-.183,.48,1.087,1.519,1.708,1.675,1.519,1.313,1.061,.751,.365,-.093,-.56,-1.128,-1.5,-1.5,-1.008,-.411,.174,.723,1.118,1.302,1.296,1.172,.989,.758,.466,.107,-.305,-.731,-1.291,-1.5,-1.5,-1.301,-.667,-.205,.252,.597,.781,.81,.726,.571,.357,.085,-.239,-.573,-1.037,-1.5,-1.5,-1.5,-1.5,-1.075,-.575,-.247,.031,.2,.25,.199,.071,-.119,-.354,-.596,-.988,-1.428,-1.5,-1.5,-1.5,-1.5,-1.5,-1.076,-.697,-.491,-.368,-.324,-.36,-.458,-.59,-.83,-1.135,-1.488,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.309,-1.073,-.936,-.894,-.937,-1.05,-1.22,-1.443,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5]}},SM_Stage_SlagRock_B:{height:{x0:-5.76,z0:-5.76,x1:5.76,z1:5.76,n:17,h:[-1.5,-1.5,-1.5,-1.5,-1.5,-1.442,-1.225,-1.11,-1.111,-1.237,-1.488,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.217,-.88,-.63,-.522,-.516,-.62,-.897,-1.302,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.156,-.712,-.366,-.065,.116,.136,-.023,-.349,-.767,-1.326,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.244,-.72,-.269,.21,.616,.87,.911,.709,.28,-.293,-.872,-1.5,-1.5,-1.5,-1.5,-1.5,-1.461,-.881,-.369,.2,.787,1.301,1.637,1.704,1.456,.919,.212,-.487,-1.146,-1.5,-1.5,-1.5,-1.5,-1.175,-.581,-.028,.626,1.3,1.904,2.314,2.408,2.122,1.491,.682,-.113,-.762,-1.461,-1.5,-1.5,-1.5,-.949,-.372,.268,.982,1.709,2.357,2.804,2.923,2.622,1.944,1.108,.29,-.421,-1.063,-1.5,-1.5,-1.46,-.802,-.204,.494,1.243,1.981,2.617,3.048,3.178,2.896,2.285,1.529,.733,-.029,-.672,-1.373,-1.5,-1.417,-.752,-.128,.607,1.363,2.072,2.657,3.038,3.157,2.985,2.544,1.906,1.155,.367,-.379,-1.043,-1.5,-1.474,-.817,-.186,.552,1.281,1.923,2.419,2.731,2.869,2.829,2.559,2.077,1.421,.653,-.136,-.812,-1.5,-1.5,-1.001,-.4,.29,.96,1.514,1.912,2.172,2.363,2.437,2.317,1.988,1.451,.745,-.032,-.706,-1.38,-1.5,-1.302,-.721,-.165,.419,.895,1.237,1.495,1.728,1.882,1.875,1.666,1.236,.614,-.101,-.728,-1.363,-1.5,-1.5,-1.173,-.678,-.245,.165,.493,.771,1.028,1.221,1.278,1.147,.804,.279,-.328,-.87,-1.455,-1.5,-1.5,-1.5,-1.262,-.863,-.533,-.24,.042,.302,.498,.576,.489,.222,-.19,-.627,-1.113,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.195,-.889,-.604,-.405,-.234,-.159,-.214,-.398,-.656,-1.017,-1.441,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.311,-1.068,-.892,-.807,-.827,-.952,-1.171,-1.471,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.492,-1.479,-1.5,-1.5,-1.5,-1.5,-1.5]}},SM_Stage_TyreStack:{boxes:[[-.942,-1.5,-.395,.942,1.9,.395],[-.942,-1.5,-.395,.942,1.9,.395,45],[-.942,-1.5,-.395,.942,1.9,.395,90],[-.942,-1.5,-.395,.942,1.9,.395,135]]},SM_Stage_CableSpool:{boxes:[[-1.449,-1.5,-.393,1.449,.24,.393],[-1.449,-1.5,-.393,1.449,.24,.393,30],[-1.449,-1.5,-.393,1.449,.24,.393,60],[-1.449,-1.5,-.393,1.449,.24,.393,90],[-1.449,-1.5,-.393,1.449,.24,.393,120],[-1.449,-1.5,-.393,1.449,.24,.393,150],[-.961,.24,-.403,.961,1.68,.403],[-.961,.24,-.403,.961,1.68,.403,45],[-.961,.24,-.403,.961,1.68,.403,90],[-.961,.24,-.403,.961,1.68,.403,135],[-1.449,1.68,-.393,1.449,2,.393],[-1.449,1.68,-.393,1.449,2,.393,30],[-1.449,1.68,-.393,1.449,2,.393,60],[-1.449,1.68,-.393,1.449,2,.393,90],[-1.449,1.68,-.393,1.449,2,.393,120],[-1.449,1.68,-.393,1.449,2,.393,150]]},SM_Stage_Fuselage:{boxes:[[-5.55,-1.5,-1.5,5.55,.16,1.5],[-5.6,-1.5,-2.04,5.6,2.84,-1.72],[-5.6,2.84,-1.84,5.6,3.4,-1.16],[-5.6,-1.5,1.72,5.6,2.84,2.04],[-5.6,2.84,1.16,5.6,3.4,1.84],[-5.6,3.5,-1.18,5.6,3.76,1.18],[-1.1,-1.5,1.85,1.3,1.16,4.75]]}},T4=1.6,E4=class{n=Math.round(208/T4)+1;h=new Float32Array(this.n*this.n);max=-1/0;min=1/0;constructor(e){for(let t=0;t<this.n;t++)for(let n=0;n<this.n;n++){let r=e(n*T4-104,t*T4-104);this.h[t*this.n+n]=r,r>this.max&&(this.max=r),r<this.min&&(this.min=r)}}at(e,t){let n=this.n,r=Math.min(n-1.001,Math.max(0,(e+104)/T4)),i=Math.min(n-1.001,Math.max(0,(t+104)/T4)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*n+a,u=this.h,d=u[l+1],f=u[l+n];return s+c<=1?u[l]+s*(d-u[l])+c*(f-u[l]):u[l+n+1]+(1-s)*(f-u[l+n+1])+(1-c)*(d-u[l+n+1])}slope(e,t,n=.4){return[(this.at(e+n,t)-this.at(e-n,t))/(2*n),(this.at(e,t+n)-this.at(e,t-n))/(2*n)]}raycast(e,t,n){let r=0;if(e.y>this.max){if(t.y>=0)return-1;r=(this.max-e.y)/t.y}let i=e.y+t.y*r-this.at(e.x+t.x*r,e.z+t.z*r);if(i<-.05)return-1;let a=Math.hypot(t.x,t.z);for(;r<n;){let o=Math.max(.35,i*.95/Math.max(.05,3*a-t.y)),s=Math.min(n,r+o),c=e.y+t.y*s;if(t.y>=0&&c>this.max)return-1;let l=c-this.at(e.x+t.x*s,e.z+t.z*s);if(l<=0){let n=r,i=s;for(let r=0;r<9;r++){let r=(n+i)/2;e.y+t.y*r>this.at(e.x+t.x*r,e.z+t.z*r)?n=r:i=r}return n}r=s,i=l}return-1}};function e3(e){let t=e.int(1,1e6),n=(e,n)=>{let r=Math.imul(e*374761393+n*668265263+t,0x4bf19f61);return r^=r>>>13,(((r=Math.imul(r,0x71ef7dcd))^r>>>16)>>>0)/4294967296};return(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=dv(e-r),o=dv(t-i);return uv(uv(n(r,i),n(r+1,i),a),uv(n(r,i+1),n(r+1,i+1),a),o)}}function t3(e,t,n,r,i){let a=e.range(0,G),o=e.range(0,G);return e=>{let s=Math.cos(e-t)/n,c=Math.sin(e-t)/r;return 1/Math.hypot(s,c)+i*Math.sin(3*e+a)+i*.5*Math.sin(5*e+o)}}var n3=(e,t)=>({x:Math.cos(e)*t,z:Math.sin(e)*t}),r3=(e,t)=>{let n=e3(e);return(e,r)=>dv((n(e/13,r/13)*.75+n(e/4.5+9,r/4.5)*.25-t)/.07)},i3=()=>!0;function a3(e,t,n,r){let i={x:t+Math.cos(r)*3.3,z:n+Math.sin(r)*3.3},a={x:t-Math.cos(r)*3.9,z:n-Math.sin(r)*3.9},o=e.flatten(t,n,8,5,r,4);return e.put(`Stage_TankTall`,i.x,i.z,r,o),e.put(`Stage_TankLow`,a.x,a.z,r,o),e.nook(i.x,i.z,1e9,!0),e.nook(a.x,a.z),e.claim(i.x,i.z,4),e.claim(a.x,a.z,5.5),{x:i.x,y:o+7,z:i.z}}function o3(e,t,n,r){let i=n*3.03,a=e.spot(i+1,3,r);if(!a)return;let o=t.range(.12,.28)*(t.bool()?1:-1),s=t.range(0,G),c=a.x-Math.cos(s+o*(n-1)/2)*(i-3.03),l=a.z-Math.sin(s+o*(n-1)/2)*(i-3.03),u=t.int(0,n-1);for(let r=0;r<n;r++){let n=e.flatten(c,l,3.1,1.3,s,3);if(e.put(`Arena_Cover_Container`,c,l,s,n),r===u){let r=t.range(-.5,.5);e.put(`Arena_Cover_Container`,c,l,s+r,n+2.59)}else e.nook(c,l);e.claim(c,l,3.6),c+=Math.cos(s)*3.1,l+=Math.sin(s)*3.1,s+=o,c+=Math.cos(s)*3.1,l+=Math.sin(s)*3.1}}function s3(e,t,n){let r=e.spot(8,3,n);if(!r)return;let i=t.range(0,G),a=t.int(1,2);for(let t=0;t<=a;t++){let n=t%2?1:-1,o=(t-a/2)*9.2,s=r.x+Math.cos(i)*o,c=r.z+Math.sin(i)*o,l=s-Math.sin(i)*12.3*n,u=c+Math.cos(i)*12.3*n,d=Math.atan2(c-u,s-l);e.put(`Stage_CurveWall`,l,u,d,e.low(s,c,4.5)),e.claim(s,c,5)}}function c3(e,t,n,r,i=`Stage_Pipe`){let a=e.flatten(t,n,7.5,2.2,r,4);e.put(i,t,n,r,a),e.nook(t,n,a+1),e.claimLine(t,n,r,7,2.6)}function l3(e,t,n,r=i3,i=`Stage_Pipe`){for(let a=0;a<n;a++){let n=e.spot(8,2,r);n&&c3(e,n.x,n.z,t.range(0,G),i)}}function u3(e,t,n,r=i3){for(let i=0;i<n;i++){let n=e.spot(5,2,r);n&&(e.put(`Stage_SlagRock_${`AB`[t.int(0,1)]}`,n.x,n.z,t.range(0,G),e.low(n.x,n.z,3)-.1,t.range(.85,1.25)),e.claim(n.x,n.z,5))}}function d3(e,t,n,r=i3){for(let i=0;i<n;i++){let n=e.spot(6,2,r);n&&(e.put(`Stage_ScrapMound_${`ABC`[t.int(0,2)]}`,n.x,n.z,t.range(0,G),e.low(n.x,n.z,4)-.1),e.claim(n.x,n.z,6))}}function f3(e,t,n,r=i3){for(let i=0;i<n;i++){let n=e.spot(4,2.5,r);if(!n)continue;let i=t.range(0,G),a=t.range(0,G);[`C`,`B`,`A`].slice(t.int(0,1)).forEach((r,o)=>{let s=n3(i+o*2.2,o?3.1:.4);e.put(`Stage_SlagSpire_${r}`,n.x+s.x,n.z+s.z,a+t.range(-.5,.5),e.low(n.x+s.x,n.z+s.z,1.4),t.range(.85,1.15))}),e.claim(n.x,n.z,4.5)}}function p3(e,t,n){for(let r=0;r<n;r++){let n=e.spot(1,0,i3);n&&e.put(`Stage_PennantLine`,n.x,n.z,t.range(0,G),e.low(n.x,n.z,5),1,!1)}}var m3=[{name:`The Pit`,cover:[`Arena_Cover_DrumPallet`,`Stage_TyreStack`,`Stage_CableSpool`,`Arena_Cover_ScrapBale`],plan(e,t){let n=t.range(0,G),r=e3(t),i=t.range(0,G);e.radius=t3(t,n,86,72,2.4),e.shape=(t,n)=>{let a=Math.hypot(t,n),o=Math.atan2(n,t);return-6.2*dv((31-a)/18)+2.6*Math.exp(-(((a-37)/5)**2))*(.4+.6*Math.sin(3*o+i))+(r(t/21,n/21)-.42)*9*dv((a-38)/14)*dv(e.edge(t,n)/12)+2.4*dv(1-e.edge(t,n)/13)};let a=n3(n+Math.PI,e.radius(n+Math.PI)-10),o=n+t.range(-.5,.5),s=n3(o,e.radius(o)-19);e.flatten(a.x,a.z,5,5,0,7),e.claim(a.x,a.z,10),e.flatten(s.x,s.z,6,6,0,9),e.claim(s.x,s.z,11),e.put(`Stage_DiggerWheel`,0,0,t.range(0,G),-6.2),e.nook(0,0,-4.7,!0);let c=t.int(0,7),l=[1,4,6].map(e=>(c+e)%8),u=t.range(0,G);for(let t=0;t<8;t++){let n=u+t*G/8;if(t!==c&&t!==(c+5)%8&&e.put(`Stage_CatwalkCurve`,0,0,n,0),!l.includes(t))continue;for(let t of[17.3,25.3]){let r=n3(n,t);e.put(`Stage_Catwalk`,r.x,r.z,n,.02),e.claim(r.x,r.z,4)}let r=n3(n,31);e.flatten(r.x,r.z,1.8,1.8,n,2.5,0)}let d=n3(u+(c+3)%8*G/8,12);e.nook(d.x,d.z,1,!0),e.claim(0,0,14);for(let t of[2,7]){let n=u+(c+t)%8*G/8,r=n3(n,18.5),i=n3(n,42);e.free(r.x,r.z,1.6,.4)&&e.jumpPad(r.x,r.z,{x:i.x,y:e.h(i.x,i.z),z:i.z})}let f=(e,t)=>Math.hypot(e,t)>42;for(let r=0,i=0;r<40&&i<3;r++){let r=n3(n+t.range(.6,G-.6),t.range(47,56));if(!e.free(r.x,r.z,8,3))continue;let a=a3(e,r.x,r.z,t.range(0,G));if(i++===0){let t=e.spot(2,1,(e,t)=>{let n=Math.hypot(e-a.x,t-a.z);return n>13&&n<24});t&&e.jumpPad(t.x,t.z,a)}}for(let n=0;n<4;n++)s3(e,t,f);return o3(e,t,3,f),o3(e,t,2,f),o3(e,t,3,f),l3(e,t,3,f),d3(e,t,5,f),u3(e,t,6,f),f3(e,t,3,(t,n)=>f(t,n)&&e.edge(t,n)<14),p3(e,t,6),{start:{...a,y:0},startYaw:n,lift:{...s,y:0},soil:r3(t,.42)}}},{name:`Breaker's Canyon`,cover:[`Stage_CableSpool`,`Arena_Cover_ScrapBale`,`Stage_TyreStack`,`Arena_Cover_ContainerHalf`],plan(e,t){let n=t.range(0,G),r=e3(t),i=t.range(0,G),a=t.range(0,G),o=Math.cos(n),s=Math.sin(n),c=(e,t)=>({x:e*o-t*s,z:e*s+t*o}),l=e=>9*Math.sin(e/24+i),u=e=>n+Math.atan(.375*Math.cos(e/24+i));e.radius=t3(t,n,90,64,1.8),e.shape=(t,i)=>{let c=t*o+i*s,d=-t*s+i*o,f=Math.abs(d-l(c))*Math.cos(u(c)-n),p=14.5+3*Math.sin(c/8+a);return-6.4*dv((76-Math.abs(c))/24)*(1-dv((f-5.5)/(p-5.5)))+(r(t/22,i/22)-.4)*8*dv((f-15)/12)*dv(e.edge(t,i)/12)+2*dv(1-e.edge(t,i)/12)};let d=n3(n+Math.PI,e.radius(n+Math.PI)-9),f=n3(n,e.radius(n)-18);e.flatten(d.x,d.z,4,4,0,7),e.claim(d.x,d.z,9),e.flatten(f.x,f.z,6,6,0,9),e.claim(f.x,f.z,11);let p=t.int(0,2);[-30,2,33].forEach((n,r)=>{let i=n+t.range(-3,3),a=u(i)+Math.PI/2,o=c(i,l(i));for(let t of[-1,1]){let n=n3(a,17.6*t);e.flatten(o.x+n.x,o.z+n.z,2,2,a,4,0)}for(let t=0;t<4;t++){let n=n3(a,-12+8*t);(r!==p||t!==1)&&e.put(`Stage_Catwalk`,o.x+n.x,o.z+n.z,a,.05)}let s=n3(a,4);e.nook(o.x+s.x,o.z+s.z,1,r===p),e.claimLine(o.x,o.z,a,17,3)});for(let t of[-19,-11,13,21]){let n=c(t,l(t));e.put(`Stage_HullRib`,n.x,n.z,u(t),-5.5)}for(let t of[-46,47]){let n=c(t,l(t));c3(e,n.x,n.z,u(t))}for(let t of[-15,17]){let n=c(t,l(t));e.nook(n.x,n.z,-4.4),e.claim(n.x,n.z,7)}for(let[t,n]of[[-38,1],[25,-1]]){let r=c(t,l(t)+n*2.5),i=c(t+6,l(t)+n*21);e.free(r.x,r.z,1.6,0)&&e.jumpPad(r.x,r.z,{x:i.x,y:e.h(i.x,i.z),z:i.z})}let m=t.bool()?1:-1,h=(e,t)=>(-e*s+t*o-l(e*o+t*s))*m,g=c(t.range(-8,8),m*39),_=n+t.range(-.2,.2)+(t.bool()?Math.PI:0),v=e.flatten(g.x,g.z,15,6,_,5);e.put(`Stage_ShipBow`,g.x,g.z,_,v),e.nook(g.x+Math.cos(_)*6,g.z+Math.sin(_)*6,1e9,!0),e.claimLine(g.x,g.z,_,15,7);let y=(e,t)=>h(e,t)>17,b=(e,t)=>h(e,t)<-17,x=(e,t)=>Math.abs(h(e,t))>17;for(let n=0,r=0;n<60&&r<1;n++){let n=e.spot(8,2,b);n&&(a3(e,n.x,n.z,t.range(0,G)),r++)}return o3(e,t,4,b),o3(e,t,3,b),o3(e,t,3,x),l3(e,t,1,y,`Stage_Fuselage`),l3(e,t,1,b,`Stage_Fuselage`),s3(e,t,x),s3(e,t,x),d3(e,t,5,x),u3(e,t,5,x),f3(e,t,2,(t,n)=>x(t,n)&&e.edge(t,n)<14),p3(e,t,7),{start:{...d,y:0},startYaw:n,lift:{...f,y:0},soil:r3(t,.36)}}},{name:`Slag Hill`,cover:[`Stage_TyreStack`,`Arena_Cover_DrumPallet`,`Arena_Cover_ScrapBale`,`Stage_CableSpool`],plan(e,t){let n=t.range(0,G),r=e3(t),i=t.bool()?1:-1,a=t.range(0,G),o=3.7,s=3*o;e.radius=t3(t,n,84,76,3);let c=n+(t.bool()?1:-1)*t.range(1.1,1.9),l=e=>c+.16*Math.sin(e/9),u=n3(l(61),61);e.molten=(e,t)=>{let n=Math.hypot(e,t),r=Math.atan2(t,e)-l(n),i=Math.abs(Math.atan2(Math.sin(r),Math.cos(r)))*n,a=6+.7*Math.sin(Math.atan2(t-u.z,e-u.x)*4);return Math.max(n>7&&n<61?1.5+.35*Math.sin(n*.6)-i:-99,a-Math.hypot(e-u.x,t-u.z))},e.shape=(t,n)=>{let c=Math.hypot(t,n),l=((Math.atan2(n,t)-a)*i%G+G)%G/G,d=(1-(c-16)/34)*3+l,f=Math.floor(d),p=(f+dv((d-f-.7)/.3)-l)*o,m=uv(Math.max(0,c>56?0:p),s,dv((19.5-c)/3.5))+(r(t/19,n/19)-.4)*7.5*dv((c-54)/8)*dv(e.edge(t,n)/12)+2.4*dv(1-e.edge(t,n)/13),h=e.molten(t,n);return uv(m,0,Math.hypot(t-u.x,n-u.z)<14?dv((h+4)/4):0)-.55*dv((h+.9)/1.4)};let d=n3(n+Math.PI,e.radius(n+Math.PI)-10),f=n+t.range(-.3,.3),p=n3(f,e.radius(f)-16);e.flatten(d.x,d.z,5,5,0,6),e.claim(d.x,d.z,9),e.flatten(p.x,p.z,5,5,0,7),e.claim(p.x,p.z,10),e.put(`Stage_Smelter`,0,0,c,s);let m=n3(c+Math.PI,11.5);e.nook(m.x,m.z,1e9,!0);let h=n3(n+Math.PI+.55,57),g=n3(n+Math.PI+.55,12.5);e.free(h.x,h.z,1.6,0)&&e.jumpPad(h.x,h.z,{x:g.x,y:s,z:g.z});let _=n3(f,13),v=n3(f,48);e.jumpPad(_.x,_.z,{x:v.x,y:e.h(v.x,v.z),z:v.z}),e.claim(0,0,10);let y=(t,n)=>{let r=Math.hypot(t,n);return r>21&&r<50&&Math.abs(e.h(t+1.5,n)-e.h(t-1.5,n))+Math.abs(e.h(t,n+1.5)-e.h(t,n-1.5))<.9};for(let n=0;n<5;n++){let r=e.spot(1.5,6,y);r&&(n<3?e.nook(r.x,r.z):e.put(`Stage_TyreStack`,r.x,r.z,t.range(0,G),e.low(r.x,r.z,1)),e.claim(r.x,r.z,1.5))}let b=(e,t)=>Math.hypot(e,t)>58;for(let n=0,r=0;n<60&&r<2;n++){let n=n3(t.range(0,G),t.range(62,68));e.free(n.x,n.z,8,2)&&(a3(e,n.x,n.z,Math.atan2(n.z,n.x)+Math.PI/2+t.range(-.3,.3)),r++)}for(let n=0;n<3;n++)s3(e,t,b);return o3(e,t,2,b),o3(e,t,2,b),l3(e,t,3,b),f3(e,t,6,b),u3(e,t,4,b),d3(e,t,2,b),p3(e,t,5),{start:{...d,y:0},startYaw:n,lift:{...p,y:0},soil:r3(t,.3)}}}],h3=w4,g3=Math.PI/2;function _3(e,t){let n=h3[t.mesh];if(!n)return;let r=Math.cos(t.yaw),i=Math.sin(t.yaw),a=t.scale,o=(e,n)=>({x:t.x+(e*r-n*i)*a,z:t.z+(e*i+n*r)*a});if(n.height){let r=n.height,i=o((r.x0+r.x1)/2,(r.z0+r.z1)/2);e.add(b4(`height`,i.x,i.z,(r.x1-r.x0)/2*a,(r.z1-r.z0)/2*a,t.y,t.y+Math.max(...r.h)*a,t.yaw,{field:r}))}let s=(n,[r,i,s,c,l,u,d=0])=>{let f=o((r+c)/2,(s+u)/2);e.add(b4(n,f.x,f.z,(c-r)/2*a,(u-s)/2*a,t.y+i*a,t.y+l*a,t.yaw+d*Math.PI/180))};for(let e of n.boxes??[])s(`box`,e);for(let e of n.ramps??[])s(`ramp`,e)}var v3=class{r;world;pieces=[];pads=[];nooks=[];flats=[];used=[];shape=()=>0;radius=()=>80;molten=()=>-99;constructor(e,t){this.r=e,this.world=t}edge(e,t){return this.radius(Math.atan2(t,e))-Math.hypot(e,t)}h(e,t){let n=this.shape(e,t);for(let r of this.flats){let i=e-r.x,a=t-r.z,o=Math.max(0,Math.abs(i*r.cos+a*r.sin)-r.hx),s=Math.max(0,Math.abs(-i*r.sin+a*r.cos)-r.hz),c=Math.hypot(o,s);c<r.blend&&(n=uv(r.y,n,dv(c/r.blend)))}return n}flatten(e,t,n,r=n,i=0,a=4,o=this.h(e,t)){return this.flats.push({x:e,z:t,hx:n,hz:r,cos:Math.cos(i),sin:Math.sin(i),blend:a,y:o}),o}low(e,t,n){let r=this.h(e,t);for(let i=0;i<6;i++)r=Math.min(r,this.h(e+n*Math.cos(i*G/6),t+n*Math.sin(i*G/6)));return r}put(e,t,n,r=0,i=this.h(t,n),a=1,o=!0){let s={mesh:`SM_${e}`,x:t,y:i,z:n,yaw:r,scale:a};return this.pieces.push(s),o&&_3(this.world,s),s}claim(e,t,n){this.used.push([e,t,n])}claimLine(e,t,n,r,i){for(let a=-r;a<=r+.01;a+=Math.max(1,i))this.claim(e+Math.cos(n)*a,t+Math.sin(n)*a,i)}free(e,t,n,r){return this.edge(e,t)>n+2.5&&this.molten(e,t)<-n-.5&&this.used.every(i=>Math.hypot(e-i[0],t-i[1])>n+i[2]+r)}spot(e,t,n=()=>!0,r=60){for(let i=0;i<r;i++){let r=this.r.range(0,G),i=this.radius(r)*Math.sqrt(this.r.next()),a=Math.cos(r)*i,o=Math.sin(r)*i;if(this.free(a,o,e,t)&&n(a,o))return{x:a,z:o}}return null}nook(e,t,n=1e9,r=!1){this.nooks.push({x:e,z:t,y:n,good:r})}jumpPad(e,t,n){let r=this.flatten(e,t,1.6,1.6,0,2.5),i=13.72,a=Math.max(n.y,r)+2.4,o=Math.sqrt(2*i*(a-r)),s=o/i+Math.sqrt(2*(a-n.y)/i);this.put(`Stage_JumpPad`,e,t,Math.atan2(n.z-t,n.x-e),r),this.pads.push({pos:{x:e,y:r+.4,z:t},v:{x:(n.x-e)/s,y:o,z:(n.z-t)/s}}),this.claim(e,t,2)}};function y3(e,t,n){let r=new gv(t),i=n.theme%m3.length,a=m3[i];e.clear();let o=new v3(r,e),s=a.plan(o,r),c=[],l=0,u=Array.from({length:721},(e,t)=>{let n=t/720*G,r=o.radius(n);return{x:Math.cos(n)*r,z:Math.sin(n)*r}});for(let e=0;e<720;e++)l+=Math.hypot(u[e+1].x-u[e].x,u[e+1].z-u[e].z);let d=Math.round(l/4.96),f=l/d;for(let e=0,t=0;e<720&&c.length<d;e++){let n=u[e],r=u[e+1],i=Math.hypot(r.x-n.x,r.z-n.z);for(;t<i&&c.length<d;)c.push({x:uv(n.x,r.x,t/i),z:uv(n.z,r.z,t/i)}),t+=f;t-=i}c.forEach((t,n)=>{let i=c[(n+1)%c.length],a=(t.x+i.x)/2,s=(t.z+i.z)/2,l=Math.atan2(i.z-t.z,i.x-t.x)+g3,u=Math.min(o.h(t.x,t.z),o.h(i.x,i.z),o.h(a,s))-.15;o.put(`Arena_WallPanel${[``,``,`_B`,`_C`][r.int(0,3)]}`,a,s,l,u,1,!1),n%2==0&&o.put(`Arena_LightStrip`,a+Math.cos(l)*.06,s+Math.sin(l)*.06,l,u+10.4,1,!1),o.put(`Arena_WallPost`,t.x,t.z,l,u,1,!1),e.add(b4(`box`,a-Math.cos(l)*.6,s-Math.sin(l)*.6,.6,f/2+.35,u-20,u+60,l,{wall:!0,thin:!1}))});let p=a.cover;for(let e=0;e<17;e++){let e=o.spot(6,3);if(!e)continue;let t=r.range(3.2,5),n=r.range(0,G),i=r.int(2,4);for(let a=0;a<i;a++){let i=n+a*r.range(.75,1.1),s=e.x+Math.cos(i)*t,c=e.z+Math.sin(i)*t;o.edge(s,c)<4||o.molten(s,c)>-1.5||o.put(p[r.int(0,p.length-1)],s,c,i+r.range(-.4,.4),o.low(s,c,1))}o.claim(e.x,e.z,5.5),r.next()<.5&&o.nook(e.x,e.z)}e.terrain=new E4((e,t)=>{let n=o.edge(e,t),r=o.h(e,t);return n>-4?r:r*dv(1-(-n-4)/9)});let m=[],h=[],{start:g,lift:_,startYaw:v}=s;g.y=e.floorAt(g.x,g.z),_.y=e.floorAt(_.x,_.z),m.push({kind:`Lift`,pos:{..._},yaw:0});let y=(t,n,i,a=1e9,o=!1,s=r.range(0,G))=>{let c={x:n,y:e.groundAt(n,i,a),z:i};m.push({kind:t,pos:c,yaw:s,free:o}),h.push(c)};if(n.first){let e=g.x+Math.cos(v)*9,t=g.z+Math.sin(v)*9;y(`Crate`,e,t,1e9,!0,v+.4),o.claim(e,t,1.5)}let b=(t,n,r,i)=>{let a={x:t,y:e.groundAt(t,n,r),z:n},s=e.terrain.slope(t,n);return(a.y>e.floorAt(t,n)+.5||Math.hypot(...s)<.35)&&!e.overlaps({...a,y:a.y+.05},1,1.6,.3)&&o.molten(t,n)<-2&&h.every(e=>Math.hypot(e.x-t,e.z-n)>i)&&Math.hypot(t-_.x,n-_.z)>9},x=o.nooks.map(e=>({...e,order:r.next()+ +!e.good})).sort((e,t)=>e.order-t.order),S=(e,t)=>{for(let n=0;n<t;n++)for(let t=17;t>5;t-=3){let n=x.findIndex(e=>b(e.x,e.z,e.y,t));if(n>=0){let[t]=x.splice(n,1);y(e,t.x,t.z,t.y);break}let r=o.spot(1.5,1,(e,n)=>b(e,n,1e9,t),40);if(r){y(e,r.x,r.z);break}}};if(S(`BigCrate`,1),n.bench){let e=null,t=1/0;for(let n=0;n<40;n++){let n=o.spot(2,1.5,(e,t)=>b(e,t,1e9,10),10);if(!n)continue;let r=Math.abs(Math.hypot(n.x-g.x,n.z-g.z)-34);r<t&&(t=r,e=n)}e&&y(`Bench`,e.x,e.z)}S(`Crate`,b3.crates),S(`Locker`,n.lockers),S(`Terminal`,b3.terminals),S(`Cache`,b3.caches);let C=new Uint8Array(2500);for(let e=0;e<C.length;e++)C[e]=(r.next()<.6?0:r.int(1,6))*4+r.int(0,3);return{seed:t,theme:i,name:a.name,pieces:o.pieces,ramps:s.ramps??[],placements:m,pads:o.pads,terrain:e.terrain,tiles:C,tilesPerSide:50,soil:s.soil,molten:o.molten,inside:(e,t,n)=>o.edge(e,t)>n,start:g,startYaw:v,lift:_}}var b3={crates:8,lockers:3,terminals:1,caches:2},X={run:8,jump:5.6,gravity:13.72,radius:.4,stand:1.84,crouch:1,eyeStand:1.56,eyeCrouch:.9,crouchFrac:.375,step:.45,friction:8,brakeFriction:5,brake:18,accel:45,slide:{minFrac:.8,dashWindow:.3,boost:3.5,burst:1.5,maxStart:16,time:.9,jump:1.05,peakWindow:.15,cooldown:.4,boostCooldown:1.5,friction:.3,brake:2,steer:6},coyote:.12,buffer:.1,airJumpScale:.9,airJumpSteer:.25,cap:48,capBleed:2,hopWindow:.1,hopGain:.05,air:{accel:6,wishCap:1,control:.85,back:.35},dash:{ground:7,air:6,recharge:1.5,falloffAt:30,blend:.7,glide:.45,glideFriction:.4,glideBrake:2.5},wall:{min:5,time:1.5,gravity:1.96,boost:1.05,reach:.9,height:.6,jumpMul:1.1,out:2.5,lookOut:2,up:.85,relatch:.2,kick:5.5},mantle:{reach:1.2,time:.25,keep:.8}},x3=7,S3=class{g;pos=_v();vel=_v();radius=X.radius;height=X.stand;grounded=!1;groundNx=0;groundNy=1;groundNz=0;yaw=0;pitch=0;intent={forward:0,right:0,jump:!1,crouch:!1,aim:!1,fire:!1};health=100;maxHealth=100;shield=0;god=!1;mods=ov.map(()=>0);dashes=1;dashCharge=0;sliding=!1;crouched=!1;wallRunning=!1;mantling=!1;wallSide=1;wallTotal=0;aim=0;aimTime=.15;zoom=1.2;tier=0;eye=X.eyeStand;roll=0;landDip=0;fovKick=0;bob=0;bobAmount=0;slideAlpha=0;slideSign=1;wallAlpha=0;speedKick=0;airJumps=1;jumpedThisAir=!1;strafed=!1;kicked=!1;coyote=0;buffer=0;sinceLanded=9;landVel=_v();sinceDash=9;sinceSlideEnd=9;sinceWallJump=9;sinceHurt=9;slideTime=0;slideCd=0;slideBoostCd=0;peak=0;peakAge=9;wallTime=0;wallN=_v();wallSpeed=0;lastWall=null;lastWallN=_v();mantleT=0;from=_v();to=_v();mantleSpeed=0;climb=0;prevYaw=0;adrenaline=0;burn=0;burnTick=0;stepDist=0;constructor(e){this.g=e}stacks(e){return this.mods[sv(e)]}get speed(){return Math.hypot(this.vel.x,this.vel.z)}get runSpeed(){let e=this.adrenaline>0?1+Math.min(.6,.15*this.stacks(`Adrenal Pump`)):1;return X.run*sy[this.tier].speed*(1-.3*this.aim)*e}get maxDashes(){return 1+this.stacks(`Spare Capacitor`)}get maxShield(){return this.maxHealth*.1*this.stacks(`Bubble Shield`)}get magnet(){return 6+3*this.stacks(`Magnet Rig`)}get eyePos(){return{x:this.pos.x,y:this.pos.y+this.eye-this.landDip,z:this.pos.z}}get center(){return{x:this.pos.x,y:this.pos.y+this.height/2,z:this.pos.z}}get forward(){return{x:Math.cos(this.yaw),y:0,z:Math.sin(this.yaw)}}get right(){return{x:-Math.sin(this.yaw),y:0,z:Math.cos(this.yaw)}}get jumpSpeed(){return X.jump*(1+.12*this.stacks(`Spring Soles`))}get maxAirJumps(){return 1+this.stacks(`Extra Spring`)}wish(){let{forward:e,right:t}=this.intent,n=this.forward,r=this.right,i=n.x*e+r.x*t,a=n.z*e+r.z*t,o=Math.hypot(i,a);return o>.01?{x:i/o,y:0,z:a/o}:_v()}spawn(e,t){this.pos={...e},this.vel=_v(),this.yaw=this.prevYaw=t,this.pitch=0,this.grounded=!1,this.sliding=this.wallRunning=this.mantling=!1}launch(e,t,n,r=!1){r?this.vel={x:e,y:t,z:n}:(this.vel.x+=e,this.vel.y+=t,this.vel.z+=n),this.vel.y>0&&(this.grounded=!1)}dash(){if(this.dashes<=0||this.sinceDash<.15)return;this.wallRunning&&this.endWallRun(!1);let e=this.wish();!e.x&&!e.z&&(e=this.forward);let t=this.speed,n=this.runSpeed;if(t>n*.8){let n=X.dash.blend,r=this.vel.x/t*n+e.x*(1-n),i=this.vel.z/t*n+e.z*(1-n),a=Math.hypot(r,i)||1;e={x:r/a,y:0,z:i/a}}let r=(this.grounded?X.dash.ground:X.dash.air)*uv(1,.5,K((t-n)/Math.max(.01,X.dash.falloffAt-n),0,1));this.vel.x+=e.x*r,this.vel.z+=e.z*r,this.grounded&&=(this.vel.y=.8,!1),this.dashes--,this.lastWall=null,this.sinceWallJump=9,this.sinceDash=0,this.stacks(`Afterburner`)&&(this.burn=.5),this.g.out.sound(`dash`),this.g.out.fx(`dust`,this.pos,{size:1.2,dir:{x:-e.x,y:.2,z:-e.z}})}jumpPressed(){if(this.mantling)return;if(this.wallRunning){this.endWallRun(!0);return}if(this.grounded||this.coyote>0&&!this.jumpedThisAir){this.jump();return}if(this.wallKick())return;let e=Math.max(0,-this.vel.y);if(this.vel.y<0&&this.pos.y-this.g.world.groundAt(this.pos.x,this.pos.z,this.pos.y+.1)<.4+e*X.buffer||this.airJumps<=0){this.buffer=X.buffer;return}let t=this.wish(),n=this.speed;if(t.x||t.z){let e=Math.max(n,this.runSpeed*.5)*X.airJumpSteer,r=this.vel.x+t.x*e,i=this.vel.z+t.z*e,a=Math.hypot(r,i)||1,o=Math.max(n,Math.min(a,this.runSpeed*.5));this.vel.x=r/a*o,this.vel.z=i/a*o}this.vel.y=this.jumpSpeed*X.airJumpScale,this.airJumps--,this.jumpedThisAir=!0,this.g.out.sound(`double`),this.g.out.fx(`ring`,this.pos,{color:`#a8e4ff`,size:1.3})}jump(){let{x:e,z:t}=this.vel,n=this.sinceLanded<=X.hopWindow;n&&Math.hypot(this.landVel.x,this.landVel.z)>Math.hypot(e,t)&&(e=this.landVel.x,t=this.landVel.z);let r=Math.hypot(e,t);if(n&&this.strafed&&r>.01&&r<X.cap){let n=Math.min(1+X.hopGain,X.cap/r);e*=n,t*=n,r*=n}if(this.sliding||this.sinceSlideEnd<.1){let n=Math.max(r,this.peakAge<=X.slide.peakWindow?this.peak:0),i=Math.min(n*X.slide.jump,Math.max(n,X.cap)),a=r>.01?{x:e/r,z:t/r}:this.forward;e=a.x*i,t=a.z*i}this.sliding=!1,this.vel={x:e,y:this.jumpSpeed,z:t},this.grounded=!1,this.jumpedThisAir=!0,this.strafed=!1,this.coyote=this.buffer=0,this.sinceLanded=9,this.g.out.sound(`jump`)}crouchPressed(){this.grounded&&this.startSlide(!1)}crouchReleased(){this.sliding&&this.endSlide()}startSlide(e){if(this.sliding||!e&&this.slideCd>0)return;let t=this.speed,n=this.runSpeed,r=X.slide;if(t<n*r.minFrac&&this.sinceDash>r.dashWindow||t<1)return;let i=t;if(this.slideBoostCd<=0){let e=Math.max(t+r.boost*(1+.1*this.stacks(`Slide Spurs`))*sy[this.tier].speed,n*r.burst);i=Math.max(t,Math.min(e,r.maxStart)),this.slideBoostCd=r.boostCooldown}this.vel.x*=i/t,this.vel.z*=i/t,this.peak=i,this.peakAge=0,this.sliding=!0,this.slideTime=r.time*(1+.1*this.tier),this.slideSign=this.intent.right<-.1?-1:1,this.g.out.sound(`slide`)}endSlide(){this.sliding=!1,this.slideCd=X.slide.cooldown,this.sinceSlideEnd=0}heal(e){this.health=Math.min(this.maxHealth,this.health+e)}damage(e,t){if(!(this.god||this.health<=0||e<=0)){if(this.sinceHurt=0,this.shield>0){let t=Math.min(this.shield,e);this.shield-=t,e-=t,this.g.out.sound(`shield`)}this.health-=e,e>0&&this.g.out.sound(`hurt`),this.g.out.hurt(t),this.g.out.shake(.35+e*.02),this.health<=0&&this.stacks(`Second Wind`)&&(this.addMod(sv(`Second Wind`),-1),this.health=this.maxHealth*.5,this.g.out.banner(`SECOND WIND!`,`#ffffff`,2),this.g.out.fx(`ring`,this.pos,{color:`#ffffff`,size:4})),this.health<=0&&(this.health=0,this.g.endRun(!1))}}addMod(e,t=1){this.mods[e]=Math.max(0,this.mods[e]+t);let n=ov[e].name;n===`Spare Capacitor`&&t>0&&(this.dashes+=t),n===`Extra Spring`&&t>0&&(this.airJumps+=t),n===`Bubble Shield`&&(this.shield=this.maxShield);let r=100+25*this.stacks(`Plating`);r>this.maxHealth&&(this.health+=r-this.maxHealth),this.maxHealth=r,this.health=Math.min(this.health,r)}onKill(){let e=this.stacks(`Patch Kit`);e&&this.heal(3*e),this.stacks(`Adrenal Pump`)&&(this.adrenaline=3),this.dashes<this.maxDashes&&Math.random()<.1*this.stacks(`Recycler`)&&this.dashes++}look(e,t){this.yaw+=e,this.pitch=K(this.pitch+t,-89*lv,89*lv),t<0&&(this.climb=Math.max(0,this.climb+t/lv))}recoil(e){let t=e*(1-.4*this.aim)*Math.max(0,1-this.climb/x3);this.climb+=t,this.pitch=K(this.pitch+t*lv,-89*lv,89*lv),this.yaw+=(Math.random()*.6-.3)*Math.min(e,2)*lv,this.g.out.shake(Math.min(.4,.05+e*.09),!0)}update(e){let t=this.g.world,n=this.intent;this.timers(e);let r=this.climb*Math.min(1,e*4.5);if(this.climb-=r,this.pitch-=r*lv,this.grounded&&(this.coyote=X.coyote,this.jumpedThisAir=!1),this.mantling){this.tickMantle(e),this.camera(e);return}if(n.crouch||this.sliding?this.crouched=!0:this.crouched&&!t.overlaps(this.pos,this.radius*.95,X.stand,.1)&&(this.crouched=!1),this.height=this.crouched?X.crouch:X.stand,this.wallRunning?this.tickWallRun(e):this.grounded?(this.prevYaw=this.yaw,this.groundMove(e)):this.tryMantle()||(this.tryWallRun(),this.wallRunning||this.airStrafe(e)),this.mantling){this.camera(e);return}if(this.speed>X.cap&&this.sinceDash>.3){let t=1-(this.speed-X.cap)/this.speed*Math.min(1,X.capBleed*e);this.vel.x*=t,this.vel.z*=t}if(!this.grounded){this.vel.y-=(this.wallRunning?X.wall.gravity:X.gravity)*e;let t=this.stacks(`Hard Light Wings`);t&&n.jump&&!this.wallRunning&&(this.vel.y=Math.max(this.vel.y,-2.2/t))}let i={...this.vel},a=this.grounded;t.move(this,e,X.step,!0).landed?this.landed(i):this.grounded&&(this.vel.y=0),a&&!this.grounded&&this.sliding&&(this.sliding=!1),this.sliding&&this.tickSlide(e),this.pos.y<-10&&this.spawn({...this.g.stage.start,y:1},this.yaw),this.camera(e)}timers(e){this.dashes<this.maxDashes?(this.dashCharge+=e/(X.dash.recharge*(this.tier===0?1:1.2)*.85**this.stacks(`Quick Coil`)),this.dashCharge>=1&&(this.dashes++,this.dashCharge=0)):this.dashCharge=0;let t=t=>Math.max(0,t-e);this.slideCd=t(this.slideCd),this.slideBoostCd=t(this.slideBoostCd),this.buffer=t(this.buffer),this.adrenaline=t(this.adrenaline),this.coyote=t(this.coyote),this.sinceDash+=e,this.sinceLanded+=e,this.sinceSlideEnd+=e,this.sinceWallJump+=e,this.sinceHurt+=e,this.sinceHurt>4&&this.shield<this.maxShield&&(this.shield=Math.min(this.maxShield,this.shield+this.maxShield*.5*e)),this.burn>0&&(this.burn-=e,this.burnTick-=e,this.burnTick<=0&&(this.burnTick=.06,this.g.blast(this.pos,1.6,6*this.stacks(`Afterburner`),!0),this.g.out.fx(`fire`,this.pos,{size:.9}))),this.sliding&&(this.speed>=this.peak||this.peakAge>X.slide.peakWindow)?(this.peak=this.speed,this.peakAge=0):this.peakAge+=e,this.aim=K(this.aim+(this.intent.aim?e:-e)/Math.max(.05,this.aimTime),0,1)}groundMove(e){let t=X.slide,n=this.sinceDash<X.dash.glide&&!this.sliding,r=this.sliding?t.friction:n?X.dash.glideFriction:X.friction,i=this.sliding?t.friction:n?X.dash.glideFriction:X.brakeFriction,a=this.sliding?t.brake:n?X.dash.glideBrake:X.brake,o=this.sliding?t.steer:X.accel,s=this.crouched&&!this.sliding||this.sliding?this.runSpeed*X.crouchFrac:this.runSpeed,c=this.wish(),l=!!(c.x||c.z),u=this.speed,d=u>s*1.01;if(!l||d){let t=this.vel.x,n=this.vel.z;if(u>0){let r=Math.max(0,u-(i*u+a)*e);this.vel.x*=r/u,this.vel.z*=r/u,d&&r<s&&c.x*t+c.z*n>0&&(this.vel.x=t/u*s,this.vel.z=n/u*s)}}else{let t=Math.min(1,r*e);this.vel.x-=(this.vel.x-c.x*u)*t,this.vel.z-=(this.vel.z-c.z*u)*t}if(l){let t=Math.max(s,this.speed);this.vel.x+=c.x*o*e,this.vel.z+=c.z*o*e;let n=this.speed;n>t&&(this.vel.x*=t/n,this.vel.z*=t/n)}!this.sliding&&this.speed>2&&(this.stepDist+=this.speed*e,this.stepDist>2.6&&(this.stepDist=0,this.g.out.sound(`step`,void 0,.35+this.tier*.15,1-this.tier*.12)))}tickSlide(e){let t=this.groundNx*this.groundNy*X.gravity,n=this.groundNz*this.groundNy*X.gravity;this.vel.x+=t*e,this.vel.z+=n*e,Math.hypot(t,n)>.5&&t*this.vel.x+n*this.vel.z>0||(this.slideTime-=e),this.slideTime<=0||this.speed<this.runSpeed*X.crouchFrac+.5?this.endSlide():Math.random()<e*30&&this.g.out.fx(`dust`,this.pos,{size:.5,dir:{x:-this.vel.x*.1,y:.5,z:-this.vel.z*.1}})}airStrafe(e){Math.abs(this.intent.right)>.3&&Math.abs(pv(this.yaw-this.prevYaw))>.001&&(this.strafed=!0),this.prevYaw=this.yaw;let t=this.wish();if(!t.x&&!t.z)return;let n=this.speed,r=this.runSpeed,i=r*X.air.control,a=this.vel.x*t.x+this.vel.z*t.z,o=n>i?X.air.wishCap-a:Math.max(X.air.wishCap-a,i-a);if(o<=0)return;let s=Math.min(X.air.accel*r*e*(a<0?X.air.back:1),o),c=this.vel.x+t.x*s,l=this.vel.z+t.z*s,u=Math.hypot(c,l),d=Math.max(n,i);u>d&&(c*=d/u,l*=d/u),this.vel.x=c,this.vel.z=l}landed(e){this.landDip=Math.min(.09,Math.max(0,-e.y-3)/14*.09),this.landVel=e,this.sinceLanded=0,this.vel.y=0;let t=Math.hypot(e.x,e.z);this.g.out.sound(`land`,void 0,K(-e.y/14,.15,1)),e.y<-7&&this.g.out.fx(`dust`,this.pos,{size:1.4});let n=this.stacks(`Kinetic Hoop`);n&&t>15&&(this.g.blast(this.pos,4.5,40*n,!0),this.g.out.fx(`ring`,this.pos,{color:`#e64dff`,size:4.5}),this.g.out.sound(`blast`)),this.jumpedThisAir=this.kicked=!1,this.airJumps=this.maxAirJumps,this.lastWall=null,this.wallRunning&&this.endWallRun(!1),this.buffer>0||this.intent.jump?this.jump():this.intent.crouch&&this.startSlide(!0),this.strafed=!1}probe(e,t){let n=this.g.world.raycast({x:this.pos.x,y:this.pos.y+.92,z:this.pos.z},e,t);return n&&n.solid&&Math.abs(n.ny)<.3?n:null}tryWallRun(){let e=X.wall;if(this.crouched||this.sinceWallJump<e.relatch)return;let t=this.speed;if(t<Math.min(e.min,this.runSpeed*.8)||this.pos.y-this.g.world.groundAt(this.pos.x,this.pos.z,this.pos.y+.1)<e.height)return;let n=this.right,r=this.forward,i=null;for(let t of[1,-1])for(let a of[0,.6,-.6]){let o=Math.hypot(1,a),s=this.probe({x:(n.x*t+r.x*a)/o,y:0,z:(n.z*t+r.z*a)/o},this.radius+e.reach);s&&(!i||s.t<i.t)&&(i=s)}if(!i)return;let a={x:i.nx,y:0,z:i.nz},o=this.vel.x*a.x+this.vel.z*a.z,s=this.vel.x-a.x*o,c=this.vel.z-a.z*o,l=Math.hypot(s,c);l<t*.3||o>t*.5||this.lastWall===i.solid&&a.x*this.lastWallN.x+a.z*this.lastWallN.z>.8||(this.wallRunning=!0,this.wallTime=0,this.wallN=a,this.lastWall=i.solid,this.lastWallN=a,this.wallSide=a.x*n.x+a.z*n.z<0?1:-1,this.wallSpeed=Math.max(t,Math.min(t*e.boost,X.cap)),this.kicked=this.jumpedThisAir=!1,this.airJumps=this.maxAirJumps,this.vel={x:s/l*this.wallSpeed,y:K(this.vel.y,0,2.5),z:c/l*this.wallSpeed},this.g.out.sound(`wallrun`))}tickWallRun(e){let t=X.wall;if(this.wallTime+=e,this.wallTotal+=e,this.wallTime>t.time+.4*this.stacks(`Wall Grippers`)||this.grounded||this.intent.forward<-.3){this.endWallRun(!1);return}let n=this.probe({x:-this.wallN.x,y:0,z:-this.wallN.z},this.radius+t.reach);if(!n){this.endWallRun(!1);return}let r=this.wallN={x:n.nx,y:0,z:n.nz};this.wallSpeed=Math.max(this.wallSpeed,this.speed);let i=this.vel.x*r.x+this.vel.z*r.z,a=this.vel.x-r.x*i,o=this.vel.z-r.z*i,s=Math.hypot(a,o);s<.01?this.endWallRun(!1):(a/=s,o/=s,this.vel.x=a*this.wallSpeed-r.x*.6,this.vel.z=o*this.wallSpeed-r.z*.6,this.vel.y=Math.max(this.vel.y,-3.5),Math.random()<e*14&&this.g.out.fx(`spark`,{x:this.pos.x-r.x*.4,y:this.pos.y+.1,z:this.pos.z-r.z*.4},{dir:r}))}endWallRun(e){if(!this.wallRunning||(this.wallRunning=!1,!e))return;let t=X.wall,n=this.wallN,r=this.forward,i=Math.max(this.speed,this.wallSpeed),a=this.vel.x*n.x+this.vel.z*n.z,o=this.vel.x-n.x*a,s=this.vel.z-n.z*a,c=Math.hypot(o,s)||1,l=t.out+t.lookOut*K(r.x*n.x+r.z*n.z,0,1);this.vel={x:o/c*i*t.jumpMul+n.x*l,y:this.jumpSpeed*t.up,z:s/c*i*t.jumpMul+n.z*l},this.sinceWallJump=0,this.dashes=Math.min(this.maxDashes,this.dashes+1),this.airJumps=this.maxAirJumps,this.jumpedThisAir=!0,this.buffer=0,this.g.out.sound(`jump`,void 0,1,1.2)}wallKick(){if(this.kicked)return!1;let e=this.forward,t=this.right;for(let[n,r]of[[e,1],[e,-1],[t,1],[t,-1]]){let e=this.probe({x:n.x*r,y:0,z:n.z*r},this.radius+.4);if(!e)continue;let t=Math.min(0,this.vel.x*e.nx+this.vel.z*e.nz);return this.vel={x:this.vel.x+e.nx*(X.wall.kick-t),y:this.jumpSpeed*.9,z:this.vel.z+e.nz*(X.wall.kick-t)},this.kicked=this.jumpedThisAir=!0,this.g.out.sound(`jump`,void 0,1,1.15),!0}return!1}tryMantle(){if(this.intent.forward<.5)return!1;let e=this.g.world,t=this.forward,n=this.radius,r={x:this.pos.x,y:this.pos.y+1.2,z:this.pos.z},i=e.raycast(r,t,n+.4);if(!i?.solid||Math.abs(i.ny)>.3||i.solid.wall)return!1;let a=r.x+t.x*i.t,o=r.z+t.z*i.t,s=e.raycast({x:a+t.x*.3,y:r.y+X.mantle.reach,z:o+t.z*.3},{x:0,y:-1,z:0},X.mantle.reach+.9);if(!s||s.ny<.7)return!1;let c=r.y+X.mantle.reach-s.t;if(c<this.pos.y+.45)return!1;let l={x:a+t.x*(n+.05),y:c+.02,z:o+t.z*(n+.05)};return!e.overlaps(l,n,X.stand)&&(this.mantling=!0,this.mantleT=0,this.from={...this.pos},this.to=l,this.mantleSpeed=Math.max(this.speed*X.mantle.keep,this.runSpeed*.6),this.vel=_v(),this.g.out.sound(`mantle`),!0)}tickMantle(e){this.mantleT+=e;let t=K(this.mantleT/X.mantle.time,0,1),n=1-(1-Math.min(1,t*1.5))**2,r=dv(t);if(this.pos={x:uv(this.from.x,this.to.x,r),y:uv(this.from.y,this.to.y,n),z:uv(this.from.z,this.to.z,r)},t<1)return;let i=this.forward;this.mantling=!1,this.grounded=!0,this.vel={x:i.x*this.mantleSpeed,y:0,z:i.z*this.mantleSpeed},this.landVel={...this.vel},this.sinceLanded=0,this.kicked=!1,this.airJumps=this.maxAirJumps,this.lastWall=null}camera(e){this.slideAlpha=fv(this.slideAlpha,+!!this.sliding,e,10),this.wallAlpha=fv(this.wallAlpha,+!!this.wallRunning,e,8),this.roll=(4*this.slideAlpha*this.slideSign-10*this.wallAlpha*this.wallSide)*lv,this.landDip=fv(this.landDip,0,e,7),this.eye=fv(this.eye,this.crouched?X.eyeCrouch:X.eyeStand,e,14);let t=this.runSpeed;this.speedKick=fv(this.speedKick,12*K((this.speed-t)/Math.max(.01,30-t),0,1),e,5),this.fovKick=(3*this.slideAlpha+this.speedKick)*(1-this.aim);let n=this.grounded&&!this.sliding?K(this.speed/X.run,0,1.2):0;this.bobAmount=fv(this.bobAmount,n,e,8),this.bob+=e*(3+7*n)}},C3=9.8,w3=class{g;list=[];constructor(e){this.g=e}fire(e){if(this.list.length>900)return;let t=Math.hypot(e.dir.x,e.dir.y,e.dir.z)||1,n=e.speed/t;this.list.push({...e,pos:{...e.from},vel:{x:e.dir.x*n,y:e.dir.y*n,z:e.dir.z*n},age:0,travel:0,passed:new Set(e.ignore?[e.ignore]:[]),dead:!1,punched:0})}update(e){for(let t of this.list)this.step(t,e);this.list=this.list.filter(e=>!e.dead)}step(e,t){if(e.age+=t,e.age>(e.enemy?5:3)){e.dead=!0;return}e.lob&&(e.vel.y-=C3*t);let n=t;for(let t=0;t<8&&n>1e-6&&!e.dead;t++){let t=Math.hypot(e.vel.x,e.vel.y,e.vel.z),r={x:e.vel.x/t,y:e.vel.y/t,z:e.vel.z/t},i=t*n,a=this.g.world.raycast(e.pos,r,i,t=>e.passed.has(t));a&&(i=a.t);let o=e.enemy?this.g.hitPlayer(e.pos,r,i,e.size):this.g.enemies.raycast(e.pos,r,i,.06,e.passed),s=o?o.t:i;if(e.pos={x:e.pos.x+r.x*s,y:e.pos.y+r.y*s,z:e.pos.z+r.z*s},e.travel+=s,n-=s/t,o&&e.enemy)this.g.player.damage(e.damage,e.from),e.dead=!0;else if(o&&`enemy`in o)this.hitEnemy(e,o.enemy,r);else if(a)this.hitWorld(e,a,r);else break}}hitWorld(e,t,n){let r=this.g,i={x:t.nx,y:t.ny,z:t.nz};if(e.lob===`grenade`)this.explode(e);else if(e.punch&&t.solid?.thin&&e.punched<3)e.punched++,e.passed.add(t.solid),r.out.fx(`spark`,e.pos,{color:`#c8f6ff`,dir:i});else if((e.bounces??0)>0){e.bounces--;let t=2*(n.x*i.x+n.y*i.y+n.z*i.z),a=Math.hypot(e.vel.x,e.vel.y,e.vel.z);e.vel={x:(n.x-i.x*t)*a,y:(n.y-i.y*t)*a,z:(n.z-i.z*t)*a},e.pos={x:e.pos.x+i.x*.01,y:e.pos.y+i.y*.01,z:e.pos.z+i.z*.01},r.out.fx(`spark`,e.pos,{color:`#ff7ac4`,dir:i}),r.out.sound(`ricochet`,e.pos,.5)}else e.streak&&r.weapon.onShotResult(!1),r.out.fx(`spark`,e.pos,{dir:i,color:e.enemy?`#ff5a3a`:e.color}),e.lob===`toast`&&r.out.fx(`fire`,e.pos,{size:.8}),e.dead=!0}hitEnemy(e,t,n){let r=this.g;if(e.lob===`grenade`){this.explode(e);return}let i=e.damage;e.falloff&&e.travel>e.falloff&&(i*=uv(1,.3,K((e.travel-e.falloff)/e.falloff,0,1)));let a=(e.headMult??1)>1&&e.pos.y>t.pos.y+t.height*.77,o=Math.random()<(e.crit??0);o&&(i*=e.critMult??2),a&&(i*=e.headMult);let s=yv(r.player.center,t.center);if(t.hit(i,a?`head`:o?`crit`:`hit`,e.pos,n),e.ignite&&(t.burn=Math.max(t.burn,3)),e.stun&&s<6&&(t.stun=.5),r.hitMarker=.15,r.hitCrit=o||a,r.out.fx(o||a?`crit`:`hit`,e.pos,{dir:{x:-n.x,y:-n.y,z:-n.z},color:a?`#ff5a4a`:o?`#ffe84a`:`#fff4d8`}),e.chain){let a=r.enemies.list.filter(e=>e!==t&&!e.dead&&yv(e.center,t.center)<7).sort((e,n)=>yv(e.center,t.center)-yv(n.center,t.center));for(let o of a.slice(0,e.chain))o.hit(i*.4,`hit`,o.center,n),r.out.fx(`arc`,t.center,{to:o.center,color:`#58e8ff`}),r.out.sound(`arc`,o.pos,.5)}e.blast&&(r.blast(e.pos,e.blast,e.damage*.3),r.out.fx(`blast`,e.pos,{size:e.blast*.6})),e.streak&&=(r.weapon.onShotResult(!0),!1),a&&e.headRefund&&r.weapon.refund(),e.shellRefund&&t.dead&&s<5&&r.weapon.refund(),e.splits&&this.split(e,t,n),(e.pierce??0)>0?(e.pierce--,e.passed.add(t)):e.dead=!0}split(e,t,n){for(let r of[-1,1]){let i=r*(20+Math.random()*25)*G/360,a=Math.cos(i),o=Math.sin(i);this.fire({...e,from:e.pos,dir:{x:n.x*a-n.z*o,y:n.y,z:n.x*o+n.z*a},damage:e.damage*.5,speed:e.speed*.7,size:e.size*.7,color:`#5de070`,splits:0,pierce:0,streak:!1,shellRefund:!1,chain:0,blast:0,bounces:e.fragBounce?Math.max(1,e.bounces??0):0,ignore:t})}}explode(e){this.g.blast(e.pos,3.5,e.damage),this.g.out.fx(`blast`,e.pos,{size:3.5}),this.g.out.sound(`blast`,e.pos);let t=this.g.player.eyePos;this.g.out.shake(K(.5-Math.hypot(e.pos.x-t.x,e.pos.y-t.y,e.pos.z-t.z)/40,0,.45),!0),e.dead=!0}},T3={x:.44,y:-.165,z:.17},E3={x:.62,y:-.03,z:0},e6=.24,t6=6,n6=class{g;gun=new t4;ammo=18;reloading=!1;reloadLeft=0;grenadeCd=0;streak=0;spread=0;shotsFired=0;trigger=!1;inspecting=!1;presenting=!1;heat=0;loc={...T3};scale=1;rot=Sv.q;center={x:0,y:0,z:0};kick=0;calm=1;hideStack=!1;fit=1;spin=0;version=-1;cooldown=0;volley=-1;squad=0;pellets=1;shotMult=1;constructor(e){this.g=e}get scoped(){let e=this.gun.rootOptic();return this.g.player.aim>.92&&!this.reloading&&!this.inspecting&&!this.presenting&&e>=0&&this.gun.def(e).name===`Long Glass`}get reloadProgress(){return this.reloading?1-K(this.reloadLeft/this.gun.stats.reloadTime,0,1):0}refresh(e=this.gun.stats.magSize){let t=this.gun.stats,n=this.g.player;t.magSize>e&&(this.ammo+=t.magSize-e),this.ammo=Math.min(this.ammo,t.magSize),n.tier=t.tier,n.aimTime=t.aimTime,n.zoom=t.zoom;let r=this.gun.bounds();this.center={x:(r.min.x+r.max.x)/2,y:(r.min.y+r.max.y)/2,z:(r.min.z+r.max.z)/2};let i=Math.max(r.max.x-r.min.x,r.max.y-r.min.y,r.max.z-r.min.z);this.fit=Math.min(1,(.36+Math.max(0,i-.36)*.3)/i),this.version=this.gun.version}frameToWorld(e){let t={x:(e.x-this.center.x)*this.scale,y:(e.y-this.center.y)*this.scale,z:(e.z-this.center.z)*this.scale};return this.g.camToWorld(this.toCam(wv(this.rot,t)))}toCam(e){return{x:this.loc.x+e.x-this.kick,y:this.loc.y+e.y,z:this.loc.z+e.z}}fireMuzzle(e,t,n){let r=this.g,i=this.gun.stats,a=r.player.eyePos,o=this.frameToWorld(e.p),s=r.camDirToWorld(wv(this.rot,e.dir)),c=e.dir.x<-.5;!c&&!r.world.clear3(a,o)&&(o=a);let l=c?s:{x:t.x-o.x,y:t.y-o.y,z:t.z-o.z},u=Math.hypot(l.x,l.y,l.z)||1;l={x:l.x/u,y:l.y/u,z:l.z/u};let d=i.flags.has(`ignite`)?`#ff8a24`:i.ricochets>0?`#ff7ac4`:i.route===`Longshot`?`#c8f6ff`:`#ffe27a`;for(let e=0;e<this.pellets;e++)r.shots.fire({from:o,dir:xv(l,n*lv),speed:i.projSpeed,damage:i.damage*i.damageMult*this.shotMult,color:d,size:i.route===`Longshot`?.07:i.route===`Scattergun`?.035:.045,crit:i.critChance,critMult:i.critMult,headMult:i.headshotMult,headRefund:i.route===`Longshot`&&i.routeSet,bounces:i.ricochets,splits:i.splits,pierce:i.pierce,ignite:i.flags.has(`ignite`),fragBounce:this.gun.ricochetStorm,falloff:i.falloffStart,stun:i.flags.has(`stun`),chain:i.chain,blast:i.blastRadius,punch:i.flags.has(`penetrator`),streak:i.route===`Autorifle`,shellRefund:i.route===`Scattergun`});r.out.fx(`muzzle`,o,{dir:l,size:(this.pellets>1?.5:.34)*(.6+.4*this.scale)*(.55+.45*this.calm),color:d})}aimPoint(){let e=this.g.player,t=e.eyePos,n=bv(e.yaw,e.pitch),r=this.g.aimDistance(t,n,200);return{x:t.x+n.x*r,y:t.y+n.y*r,z:t.z+n.z*r}}shoot(){let e=this.g,t=e.player,n=this.gun.stats;if(this.ammo<=0){this.reload();return}this.reloading=!1;let r=this.gun.muzzles(),i=this.aimPoint(),a=!t.grounded||t.sliding,o=n.spread*uv(1,n.adsSpreadMult,t.aim)*(t.crouched&&!t.sliding?.75:1);this.shotMult=1,n.route===`Longshot`&&a&&(o=0,this.shotMult*=1.5),n.flags.has(`gyro`)&&a&&(o=0),n.flags.has(`crouchDamage`)&&(t.crouched||t.sliding)&&(this.shotMult*=1.5),n.route===`Autorifle`&&(this.shotMult*=1+Math.min(.3,.02*this.streak)),this.shotMult*=1+.02*t.stacks(`Momentum Converter`)*Math.max(0,t.speed-8);let s=n.fireRate*(1+.08*t.stacks(`Overclock Chip`));this.pellets=n.pellets<=1?1:K(n.pellets,1,Math.max(1,Math.floor(40/r.length))),this.spread=o;let c=Math.min(1,t6/(s*(this.gun.firingSquad?r.length:1)));if(this.calm=this.gun.firingSquad?Math.min(.35,c):c,this.gun.firingSquad)this.fireMuzzle(r[this.squad%r.length],i,o),++this.squad>=r.length&&(this.squad=0,this.ammo--),this.cooldown+=1/(s*r.length);else{for(let e of r)this.fireMuzzle(e,i,o);this.ammo--,this.cooldown+=1/s}n.flags.has(`doublePump`)&&(this.volley=.1),this.shotsFired++,this.heat=Math.min(1,this.heat+.08);let l=(.35+.012*n.bulk)*n.recoil*this.calm;t.recoil(l),this.kick=Math.min(this.kick+(.02+.012*n.recoil)*c,.08);let u=n.route===`Scattergun`?`shotgun`:n.route===`Autorifle`?`rifle`:n.route===`Longshot`?`sniper`:`pistol`;e.out.sound(u,void 0,this.gun.firingSquad?.7:1,1-.09*n.tier+Math.random()*.06),this.gun.firingSquad&&this.squad!==0||e.out.fx(`casing`,this.frameToWorld({x:-.02,y:.03,z:.04}),{dir:t.right});let d=bv(t.yaw,t.pitch);if(n.tier===3&&!t.grounded){let e=4.5*this.calm;t.launch(-d.x*e,-d.y*e,-d.z*e)}if(n.route===`Scattergun`&&!t.grounded&&d.y<-.7&&(t.vel.y=9.5),n.flags.has(`antiMaterial`)){let e=Math.hypot(d.x,d.z)||1,n=6*this.calm;t.launch(-d.x/e*n,t.grounded?1.2*this.calm:0,-d.z/e*n)}this.ammo<=0&&this.reload()}reload(){let e=this.gun.stats;if(this.reloading||this.ammo>=e.magSize||this.gun.daisyChain&&this.ammo>0||(this.reloading=!0,this.reloadLeft=e.reloadTime,this.squad=this.streak=0,this.g.out.sound(`reload`),!e.flags.has(`toaster`)))return;let t=this.g.player,n=bv(t.yaw,t.pitch);for(let t of this.gun.launchers(`toaster`))this.g.shots.fire({from:this.frameToWorld(t),dir:{x:n.x,y:n.y+.35,z:n.z},speed:22,damage:25*e.damageMult,ignite:!0,lob:`toast`,color:`#8a5024`,size:.11}),this.g.out.sound(`toast`)}altFire(){let e=this.gun.stats;if(!e.flags.has(`grenade`)||this.grenadeCd>0)return;let t=this.aimPoint();for(let n of this.gun.launchers(`grenade`)){let r=this.frameToWorld(n),i=Math.hypot(t.x-r.x,t.y-r.y,t.z-r.z)||1;this.g.shots.fire({from:r,dir:{x:(t.x-r.x)/i,y:(t.y-r.y)/i+.12,z:(t.z-r.z)/i},speed:24,damage:60*e.damageMult,lob:`grenade`,color:`#e2402a`,size:.12})}this.g.out.sound(`grenade`),this.kick=.06,this.grenadeCd=6}refund(){this.ammo=Math.min(this.gun.stats.magSize,this.ammo+1)}onShotResult(e){this.streak=e?this.streak+1:0}update(e){let t=this.gun.stats,n=this.g.player;if(this.version!==this.gun.version&&this.refresh(),this.grenadeCd=Math.max(0,this.grenadeCd-e),this.heat=Math.max(0,this.heat-e*.35),this.reloading&&(this.reloadLeft-=e)<=0){if(t.shellReload)this.ammo++,this.g.out.sound(`shell`),this.ammo>=t.magSize?this.reloading=!1:this.reloadLeft+=t.reloadTime;else if(this.reloading=!1,this.ammo=t.magSize,this.g.out.sound(`reloadDone`),this.gun.daisyChain){let e=this.aimPoint();this.pellets=Math.max(1,Math.min(t.pellets,8));for(let n of this.gun.muzzles())this.fireMuzzle(n,e,t.spread*2);this.g.out.sound(`shotgun`)}}if(this.volley>=0&&(this.volley-=e)<0){let e=this.aimPoint();for(let t of this.gun.muzzles())this.fireMuzzle(t,e,this.spread);n.recoil((.35+.012*t.bulk)*t.recoil*.6*this.calm),this.g.out.sound(`shotgun`,void 0,.8,1.15)}this.cooldown=Math.max(this.cooldown-e,this.trigger?-.05:0);for(let e=0;e<8&&this.trigger&&(!this.reloading||t.shellReload&&this.ammo>0)&&this.cooldown<=0&&!this.inspecting;e++)this.shoot()}animate(e,t){let n=this.g.player.aim,r=this.gun.sightPoint(),i=this.fit,a=this.center,o={x:T3.x+a.x*i,y:T3.y+a.y*i,z:T3.z+a.z*i},s={x:e6-(r.x-a.x)*i,y:-(r.y-a.y)*i,z:-(r.z-a.z)*i},c={x:uv(o.x,s.x,n),y:uv(o.y,s.y,n),z:uv(o.z,s.z,n)},l=Sv.q,u=i;if(this.hideStack=n>.5&&!this.inspecting&&!this.presenting,this.presenting)c={...E3,z:E3.z+.17},l=Ev(10*lv,(60+15*Math.sin(t))*lv),u=i*1.15;else if(this.inspecting)this.spin+=90*lv*e,c=E3,l=Ev(15*lv,this.spin),u=i*1.1;else if(this.spin=0,this.reloading){let e=this.gun.stats.shellReload?.6:Math.sin(K(this.reloadProgress,0,1)*Math.PI);l=Ev(-14*lv*e,-10*lv*e,-32*lv*e),c={x:c.x,y:c.y-.05*e,z:c.z}}this.kick=fv(this.kick,0,e,12);let d=K(e*12,0,1);this.loc={x:uv(this.loc.x,c.x,d),y:uv(this.loc.y,c.y,d),z:uv(this.loc.z,c.z,d)},this.scale=fv(this.scale,u,e,6),this.rot=ny(this.rot,l,K(e*10,0,1))}},r6={base:25,perStage:.25,perMinute:.05,big:2.5,terminal:.6,reroll:.4,another:1.1,anotherGrows:1.35},i6={credits:1,perIntensity:.45,perStage:.3,burst:[8,18],maxAlive:40,dist:[25,45],minutesPerLevel:2.5,perStageLevel:.6,hp:.15,damage:.08},a6={radius:25,time:75,discover:40},o6=2,s6=.2,c6=1/90,l6=[`EASY`,`NORMAL`,`HARD`,`SEVERE`,`EXTREME`,`OVERKILL`],u6={Crate:{name:`Supply Crate`,color:`#5dff7a`,beacon:12},BigCrate:{name:`Big Crate`,color:`#d2ff4d`,beacon:16},Bench:{name:`Conversion Bench`,color:`#c58aff`,beacon:22},Terminal:{name:`Reroll Terminal`,color:`#58e8ff`,beacon:0},Cache:{name:`Scrap Cache`,color:`#e0a060`,beacon:0},Locker:{name:`Equipment Locker`,color:`#ff6a5a`,beacon:10},Lift:{name:`Exit Lift`,color:`#ffc21a`,beacon:70},Final:{name:`Final Assembly`,color:`#ff5a3a`,beacon:30}},d6={Crate:{mesh:`SM_Crate`,scale:1,y:.47,size:[.45,.94,.45]},BigCrate:{mesh:`SM_Stage_CrateBig`,scale:1,y:.67,size:[.66,1.33,.66]},Bench:{mesh:`SM_Stage_ConversionBench`,scale:1,y:0,size:[.62,1.1,1.27]},Terminal:{mesh:`SM_Stage_RerollTerminal`,scale:1,y:0,size:[.43,2.06,.63]},Cache:{mesh:`SM_Arena_Cover_DrumPallet`,scale:.6,y:0,size:[.54,1.2,.54]},Locker:{mesh:`SM_Hub_EquipmentLocker`,scale:1,y:0,size:[.42,2.22,.52]},Final:{mesh:`SM_Hub_Turntable`,scale:1.3,y:0,size:[.78,1.17,.78]}},f6=class{out;world=new S4;stage;player=new S3(this);weapon=new n6(this);shots=new w3(this);enemies=new E2(this);things=[];scraps=[];state=`play`;time=0;stageNum=1;kills=0;scrap=0;rerolls=0;tests=0;damageDealt=0;heat=0;showcase=!1;cards=[];fork=!1;bigCrate=!1;picks=0;sockets=[];picked=-1;hoverSocket=-1;focus=null;lift=`idle`;liftCharge=0;liftFound=!1;boss=null;summary=null;hitMarker=0;hitCrit=!1;stageVersion=0;themeShift=0;startParts=0;headStart=0;quiet=!1;credits=0;nextBurst=6;routeChosen=!1;blueprint=``;blueprintUsed=!1;constructor(e){this.out=e,this.weapon.gun.onAnnounce=(e,t,n)=>{/^(set|routeset|FiringSquad|DaisyChain|RicochetStorm)/.test(e)&&d2(`Synergy:${e}`),this.quiet||this.out.banner(t,n,3.5)}}start(e={}){this.showcase=!!e.showcase,this.themeShift=this.showcase?mv(0,2):0,this.heat=this.showcase?0:Y.heat,this.blueprint=!this.showcase&&c2(`Blueprint:${Y.blueprint}`)?Y.blueprint:``;let t=this.weapon.gun;if(this.quiet=!0,this.showcase)t.setRoute(hv(iy));else{let e=m4();t.parts=e.parts,t.recompute(),this.headStart=a4*l4(e)}if(this.routeChosen=t.stats.route!==`Pistol`,this.startParts=t.parts.length,this.showcase){this.monster(24);for(let e of[`Spare Capacitor`,`Spare Capacitor`,`Plating`,`Plating`,`Patch Kit`,`Extra Spring`,`Magnet Rig`])this.player.addMod(sv(e));this.scrap=120}this.quiet=!1,this.weapon.refresh(),this.weapon.ammo=t.stats.magSize,this.enterStage(e.seed),this.out.banner(this.showcase?`OVERKILL MODE - ${t.parts.length} parts, ${t.stats.bulk} bulk. Good luck`:`STAGE 1 - ${this.stage.name}`,`#ffc21a`,3.5),this.heat&&this.out.banner(`HEAT ${this.heat}`,`#ff5a3a`,3)}enterStage(e=Math.floor(Math.random()*2**31)){this.enemies.clear(),this.shots.list=[],this.scraps=[],this.things=[],this.lift=`idle`,this.liftCharge=0,this.liftFound=!1,this.boss=null,this.focus=null,this.stage=y3(this.world,e,{theme:this.stageNum-1+this.themeShift,first:this.stageNum===1&&!this.showcase,bench:!this.routeChosen,lockers:b3.lockers-+(this.heat>=4)});for(let e of this.stage.placements)this.place(e.kind,e.pos,e.yaw,e.free);this.player.spawn({...this.stage.start,y:this.stage.start.y+.1},this.stage.startYaw),this.credits=0,this.nextBurst=this.stageNum===1&&!this.showcase?9:4,this.stageVersion++}place(e,t,n,r=!1){let i=d6[e],a=i?this.world.add(b4(`box`,t.x,t.z,i.size[0],i.size[2],t.y,t.y+i.size[1],n,{thin:!1})):void 0;this.things.push({kind:e,pos:t,yaw:n,used:!1,usedAge:0,free:r,mesh:i?.mesh,meshY:i?.y??0,scale:i?.scale??1,solid:a})}nextStage(){this.stageNum++,this.stageNum>=3&&this.milestone(`ReachStage3`,`Reach stage 3`,`Mod:Lucky Coin`),this.enterStage(),this.out.sound(`lift`),this.out.banner(`STAGE ${this.stageNum} - ${this.stage.name}`,`#ffc21a`,3.5)}endRun(e){if(this.state===`ended`)return;this.state=`ended`,this.weapon.trigger=!1,this.weapon.presenting=!0,this.out.sound(e?`certified`:`death`);let t={won:e,showcase:this.showcase},n=c4();this.summary=this.showcase?{...t,points:0,total:0,lines:[],heatUnlocked:0}:{...t,points:0,...v2({scrap:this.scrap,tests:this.tests,kills:this.kills,stage:this.stageNum,time:this.time,won:e,heat:this.heat})},this.summary.points=c4()-n}update(e){if(this.state===`ended`)return;let t=Math.max(1,Math.ceil(e/c6)),n=e/t;for(let e=0;e<t&&!this.summary;e++)this.step(n)}step(e){this.time+=e,this.player.update(e),this.weapon.update(e),this.enemies.update(e),this.shots.update(e),this.updateScrap(e),this.updateFocus(),this.director(e),this.updateLift(e),this.ground(e),this.hitMarker=Math.max(0,this.hitMarker-e);for(let t of this.things)t.used&&(t.usedAge+=e);this.kills>=500&&this.milestone(`Kills500`,`500 kills in one run`,`Mod:Second Wind`),this.player.wallTotal>=10&&this.milestone(`WallRun10`,`Wall-run for 10 s in one run`,`Mod:Hard Light Wings`)}ground(e){let t=this.player,n=this.stage;if(this.padCd-=e,this.padCd<=0){for(let e of n.pads)if(!(vv(e.pos,t.pos)>1.7||Math.abs(t.pos.y-e.pos.y)>.7)){this.padCd=.6,t.launch(e.v.x,e.v.y,e.v.z,!0),this.out.sound(`pad`,e.pos),this.out.fx(`ring`,e.pos,{color:`#5dffd0`,size:2.4});break}}t.grounded&&n.molten(t.pos.x,t.pos.z)>.15&&t.pos.y<this.world.floorAt(t.pos.x,t.pos.z)+.1?(this.burnTick-=e,this.burnTick<=0&&(this.burnTick=.5,t.damage(7,null),this.out.fx(`fire`,t.pos,{size:1}))):this.burnTick=Math.min(this.burnTick,.15)}padCd=0;burnTick=0;milestone(e,t,n){!this.showcase&&_2(e,n)&&this.out.banner(`MILESTONE: ${t} - unlocked ${n.slice(4)}`,`#ffd23a`,5)}camDirToWorld(e){let{yaw:t,pitch:n}=this.player,r=bv(t,n),i=Math.cos(t),a=Math.sin(t),o=Math.sin(n),s=Math.cos(n);return{x:r.x*e.x-i*o*e.y-a*e.z,y:r.y*e.x+s*e.y,z:r.z*e.x-a*o*e.y+i*e.z}}camToWorld(e){let t=this.camDirToWorld(e),n=this.player.eyePos;return{x:n.x+t.x,y:n.y+t.y,z:n.z+t.z}}aimDistance(e,t,n){let r=this.world.raycast(e,t,n),i=r?r.t:n,a=this.enemies.raycast(e,t,i,0);return Math.max(1.2,a?a.t:i)}hitPlayer(e,t,n,r){let i=this.player,a=e4(e,t,n,i.pos,i.radius+r*.5,i.pos.y,i.pos.y+i.height);return a===null?null:{t:a}}blast(e,t,n,r=!1){for(let i of this.enemies.list){if(i.dead)continue;let a=Math.max(0,yv(e,{x:i.pos.x,y:Math.min(Math.max(e.y,i.pos.y),i.pos.y+i.height),z:i.pos.z})-i.radius);a<t&&i.hit(n*(r?1:1-a/t*.6),`hit`,i.center,{x:(i.pos.x-e.x)/(a+1),y:0,z:(i.pos.z-e.z)/(a+1)})}}get intensity(){return this.time/60/i6.minutesPerLevel*(this.heat>=2?1.3:1)+(this.stageNum-1)*i6.perStageLevel+(this.showcase?1.2:this.headStart)}scaled(e,t=!1,n=1){let r=this.intensity,i=Math.floor(r),a=this.heat>=5?1:2,o=t||i>=a&&Math.random()<.05+.05*(i-a+1);return e.difficulty((1+i6.hp*r)*n*(this.heat>=1?1.2:1)*(this.showcase?2.2:1),(1+i6.damage*r)*(this.showcase?.6:this.heat===0?.75:1),o),e}hiddenSpot(){let e=this.player,t=e.eyePos,n=e.forward;for(let r=0;r<24;r++){let i=q(0,G),a=q(i6.dist[0],i6.dist[1]),o=e.pos.x+Math.cos(i)*a,s=e.pos.z+Math.sin(i)*a;if(!this.stage.inside(o,s,4)||this.stage.molten(o,s)>-1)continue;let c={x:o,y:this.world.groundAt(o,s),z:s};if(Math.cos(i)*n.x+Math.sin(i)*n.z<.3||r>=18||!this.world.clear3(t,{...c,y:c.y+1}))return c}return null}spawnNear(e,t,n){for(let r=0;r<n&&this.enemies.list.length<i6.maxAlive;r++){let n={x:e.x+q(-3,3),y:0,z:e.z+q(-3,3)};n.y=this.world.groundAt(n.x,n.z)+(t===`Drone`?q(3.5,7):.3),this.scaled(this.enemies.spawn(t,n))}}director(e){let t=i6,n=this.intensity,r=this.lift===`charging`;if(this.credits+=t.credits*(1+t.perIntensity*n)*(1+t.perStage*(this.stageNum-1))*(r?2:1)*(this.showcase?2.5:1)*e,!((this.nextBurst-=e)>0)){this.nextBurst=q(t.burst[0],t.burst[1])*(r||this.showcase?.6:1);for(let e=0;e<3&&this.credits>=3&&this.enemies.list.length<t.maxAlive;e++){let e=this.hiddenSpot();if(!e)return;let t=[`Dummy`,`Dummy`,`Drone`];this.credits>=6&&t.push(`Plinker`),n>=1.5&&this.credits>=30&&Math.random()<.3&&t.push(`BigDummy`);let r=hv(t),i=this.credits,a=Math.floor,[o,s]=r===`Dummy`?[Math.min(5,Math.max(2,a(i/3))),3]:r===`Plinker`?[i>=12?2:1,6]:r===`Drone`?[Math.min(8,Math.max(4,a(i/1.5))),1.5]:[1,35];this.spawnNear(e,r,o),this.credits-=o*s}}}enemyDied(e,t,n=!0){if(this.out.fx(`kill`,e.center,{size:e.scale,dir:t,color:e.kind===`Drone`?`#a86ad8`:e.kind===`Plinker`?`#c0c4cc`:`#ffc21a`}),this.out.sound(`kill`,e.pos,e.boss?1.4:.8,e.scale>1.5?.6:1),!n)return;this.kills++,this.player.onKill();let r=Math.round(e.scrapValue*(1+.1*this.intensity)*(e.elite?2:1)*(1+.1*this.player.stacks(`Scrap Sifter`)));if(e.boss){this.out.shake(1),this.out.fx(`word`,e.center,{text:`REJECTED!`,size:2,color:`#ffc21a`});let t=this.rollMod(`Rare`);t>=0&&this.giveMod(t)}let i=Math.min(e.boss?14:5,Math.max(1,Math.floor(r/3)));for(let t=0;t<i;t++)this.drop(e.center,Math.max(1,Math.round(r/i)),!1);Math.random()<.12&&this.drop(e.center,1,!0)}drop(e,t,n){this.scraps.push({pos:{...e},vel:_v(q(-2.5,2.5),q(3.5,5.5),q(-2.5,2.5)),value:t,heal:n,age:0})}updateScrap(e){let t=this.player.center,n=this.player.magnet;for(let r of this.scraps){r.age+=e;let i=yv(r.pos,t),a=r.age>1.4&&i<n+26;if(r.age>.35&&(i<n||a)){let o=9+25*Math.max(0,1-i/n)+(a?14:0),s=Math.min(1,e*8);r.vel.x+=((t.x-r.pos.x)/i*o-r.vel.x)*s,r.vel.y+=((t.y-r.pos.y)/i*o-r.vel.y)*s,r.vel.z+=((t.z-r.pos.z)/i*o-r.vel.z)*s,r.pos.x+=r.vel.x*e,r.pos.y+=r.vel.y*e,r.pos.z+=r.vel.z*e,i<.9&&(r.age=999,this.scrap+=r.value,this.out.sound(r.heal?`heal`:`scrap`,void 0,.6,1+Math.random()*.2),r.heal&&this.player.heal(6));continue}if(!r.vel.x&&!r.vel.y&&!r.vel.z)continue;r.vel.y-=18*e,r.pos.x+=r.vel.x*e,r.pos.z+=r.vel.z*e;let o=this.world.groundAt(r.pos.x,r.pos.z,r.pos.y+.3)+.25;r.pos.y+=r.vel.y*e,r.pos.y<=o&&r.vel.y<0&&(r.pos.y=o,r.vel=_v())}this.scraps=this.scraps.filter(e=>e.age<60)}cost(e){if(e.free)return 0;let t=r6.base*(1+r6.perStage*(this.stageNum-1))*(1+r6.perMinute*this.time/60)*(this.heat>=3?1.25:1);switch(e.kind){case`Crate`:case`Bench`:case`Locker`:return Math.round(t);case`BigCrate`:return Math.round(t*r6.big);case`Terminal`:return Math.round(t*r6.terminal);default:return 0}}get anotherCost(){return this.picks?Math.round(this.cost({kind:`Crate`})*r6.another*r6.anotherGrows**(this.picks-1)):0}get rerollCost(){return Math.round(this.cost({kind:`Crate`})*r6.reroll)}updateFocus(){let e=this.player,t=bv(e.yaw,e.pitch);this.focus=null;let n=1/0;for(let r of this.things){if(r.used)continue;let i=vv(e.pos,r.pos);if(i>(r.kind===`Lift`?5:2.8)||Math.abs(r.pos.y-e.pos.y)>2.2)continue;let a=i*(1.5-.5*(((r.pos.x-e.pos.x)*t.x+(r.pos.z-e.pos.z)*t.z)/(i||1)));a<n&&(n=a,this.focus=r)}}prompt(){let e=this.focus;if(!e||this.state!==`play`)return null;let t=this.cost(e),n=e=>({text:e,cost:t,afford:this.scrap>=t});switch(e.kind){case`Lift`:return this.lift===`idle`?n(`Start the Certification Test`):this.lift===`ready`?{...n(`Step onto the lift to leave`),cost:-1}:null;case`Final`:return n(`Final Assembly: end the run here and win`);case`Cache`:return n(`Crack open the Scrap Cache`);case`Terminal`:return n(`Buy a reroll`);default:return n(`Open ${u6[e.kind].name}`)}}interact(){let e=this.focus;if(!e||e.used||this.state!==`play`)return;let t=this.cost(e);if(e.kind===`Lift`)this.lift===`idle`&&this.startTest();else if(this.scrap<t)this.out.banner(`Need ${t} scrap (you have ${this.scrap})`,`#ff6a4a`,1.5),this.out.sound(`deny`);else switch(this.scrap-=t,e.used=!0,this.out.fx(`puff`,{...e.pos,y:e.pos.y+.8},{color:u6[e.kind].color,size:1}),e.kind){case`Final`:this.endRun(!0);return;case`Cache`:this.out.sound(`cache`);for(let t=0;t<6;t++)this.drop({...e.pos,y:e.pos.y+1.2},Math.round(3*(1+.25*(this.stageNum-1))),t===0);return;case`Terminal`:this.rerolls++,this.out.sound(`pick`),this.out.banner(`+1 reroll`,`#58e8ff`,1.5);return;case`Locker`:{let e=-1;!this.blueprintUsed&&this.blueprint.startsWith(`Mod:`)&&(e=sv(this.blueprint.slice(4)),this.blueprintUsed=!0),this.giveMod(e>=0?e:this.rollMod());return}default:this.openCrate(e.kind)}}giveMod(e){let t=ov[e];this.player.addMod(e),d2(`Mod:${t.name}`),this.out.sound(`mod`),this.out.banner(`RIG MOD: ${t.name} - ${t.effect}${this.player.mods[e]>1?` (x${this.player.mods[e]})`:``}`,av[t.rarity],3.5)}rollMod(e){let t=Math.random(),n=e??(t<.03?`Rare`:t<.25?`Uncommon`:`Common`),r=ov.map((e,t)=>t).filter(e=>u2(ov[e])),i=r.filter(e=>ov[e].rarity===n);return i.length?hv(i):e?-1:hv(r)}rollCards(e){let t=this.weapon.gun,n=t.stats.route,r=J.map((e,t)=>t).filter(e=>J[e].slot!==`Receiver`&&(this.showcase||l2(J[e]))&&t.freeSlots(J[e].slot).length>0),i=r.filter(e=>!J[e].route),a=r.filter(e=>J[e].route===n),o=e=>e.length?e.splice(mv(0,e.length-1),1)[0]:-1,s=[];for(let t=0;t<e;t++){let e=n!==`Pistol`&&t%2==0,r=o(e?a:i);if(r<0&&(r=o(e?i:a)),r<0)break;s.push({type:`part`,def:r})}return s}openCrate(e){let t=this.weapon.gun,n=t.stats.route===`Pistol`;if(this.bigCrate=e===`BigCrate`,this.picks=0,this.fork=e===`Bench`,this.fork)this.cards=[...iy.map(e=>({type:`part`,def:Cy(e)})),{type:`skip`}];else{let e=.05*this.player.stacks(`Lucky Coin`),r=3+ +!!this.bigCrate+ +!!n+ +(Math.random()<e/(1+e));if(this.cards=this.rollCards(Math.min(4,r)),!this.blueprintUsed&&this.blueprint.startsWith(`Part:`)){this.blueprintUsed=!0;let e=Sy(this.blueprint.slice(5));t.freeSlots(J[e].slot).length&&!this.cards.some(t=>t.type===`part`&&t.def===e)&&(this.cards[0]={type:`part`,def:e})}this.cards.length>1&&Math.random()<s6&&(this.cards[this.cards.length-1]={type:`mod`,mod:this.rollMod()})}if(!this.cards.length)this.out.banner(`LOT: No free sockets. Impressive. Concerning.`,`#f4efe2`,3);else{for(let e of this.cards)e.type===`part`&&d2(`Part:${J[e.def].name}`);this.state=`crate`,this.weapon.trigger=!1,this.out.sound(`crate`)}}reroll(){if(this.state!==`crate`||this.fork||this.picks)return!1;let e=this.rerolls>0;if(!e&&this.scrap<this.rerollCost)return this.out.sound(`deny`),!1;let t=JSON.stringify(this.cards);for(let e=0;e<6;e++){let e=this.rollCards(this.cards.length);if(e.length&&(this.cards=e),JSON.stringify(this.cards)!==t)break}return e?this.rerolls--:this.scrap-=this.rerollCost,this.out.sound(`crate`),!0}chooseCard(e){let t=this.cards[e];this.state!==`crate`||!t||this.scrap<this.anotherCost||(this.scrap-=this.anotherCost,this.cards=this.cards.filter((t,n)=>n!==e),this.picks++,this.fork&&(this.routeChosen=!0),t.type===`skip`?(this.out.banner(`Kept the pistol: every crate shows an extra card.`,`#ffd23a`,3),this.finishPick()):t.type===`mod`?(this.giveMod(t.mod),this.finishPick()):(this.picked=t.def,this.sockets=this.weapon.gun.freeSlots(J[t.def].slot),this.state=`socket`,this.weapon.presenting=!0,this.out.sound(`pick`),this.sockets.length===1&&this.chooseSocket(0)))}chooseSocket(e){let t=this.sockets[e];if(this.state!==`socket`||!t)return;let n=this.weapon.gun.stats.magSize;this.weapon.gun.install(this.picked,t),this.weapon.refresh(n),this.out.sound(`bolt`),this.out.banner(`Bolted on: ${J[this.picked].name}`,`#f4efe2`,2.5),this.finishPick()}finishPick(){this.state=`play`,this.hoverSocket=-1,this.weapon.presenting=!1,this.cards=this.cards.filter(e=>e.type===`mod`||e.type===`part`&&this.weapon.gun.freeSlots(J[e.def].slot).length>0),!this.fork&&this.cards.length&&this.scrap>=this.anotherCost&&(this.state=`crate`)}leaveCrate(){this.state===`crate`&&this.picks&&(this.cards=[],this.finishPick())}randomParts(e){let t=this.weapon.gun;for(let n=0;n<e*20&&t.parts.length<e;n++){let e=mv(0,J.length-1),n=J[e];if(n.slot===`Receiver`||n.route&&n.route!==t.stats.route)continue;let r=t.freeSlots(n.slot);r.length&&t.install(e,hv(r))}}monster(e){let t=this.weapon.gun,n=e=>J[e].slot!==`Receiver`&&(!J[e].route||J[e].route===t.stats.route)&&t.freeSlots(J[e].slot).length>0;for(;t.parts.length<e;){let r=J.map((e,t)=>t).filter(n),i=r.filter(e=>J[e].children.length);if(!r.length)break;let a=hv(i.length&&t.parts.length<e*.45?i:r);t.install(a,hv(t.freeSlots(J[a].slot)))}}startTest(){this.lift=`charging`,this.liftFound=!0,this.out.sound(`lift`),this.out.banner(`CERTIFICATION TEST: stay in the zone while the lift charges, and get past the Inspector.`,`#ff9a2a`,5);let e=this.stage.lift,t=this.player.pos,n={...e};for(let r=0;r<20;r++){let r=q(0,G),i=q(12,20),a={x:e.x+Math.cos(r)*i,y:0,z:e.z+Math.sin(r)*i};if(!(!this.stage.inside(a.x,a.z,4)||vv(a,t)<9)&&(a.y=this.world.groundAt(a.x,a.z),!this.world.overlaps(a,1,3.6,.1))){n=a;break}}this.boss=this.scaled(this.enemies.spawn(`BigDummy`,{...n,y:n.y+6}),!0,o6),this.boss.boss=!0,this.out.sound(`roar`,n),this.nextBurst=3,this.credits+=14}updateLift(e){let t=this.player,n=vv(t.pos,this.stage.lift);if(!this.liftFound&&n<a6.discover&&(this.liftFound=!0,this.out.banner(`Exit Lift found`,`#ffc21a`,2.5)),this.lift===`charging`){if(n<a6.radius&&(this.liftCharge=Math.min(1,this.liftCharge+e/a6.time)),this.liftCharge<1||this.boss&&!this.boss.dead)return;if(this.lift=`ready`,this.tests++,this.milestone(`FirstCertification`,`Pass a Certification Test`,`Mod:Kinetic Hoop`),t.heal(t.maxHealth*.5),this.out.sound(`certified`),this.out.banner(`CERTIFIED. The lift is unlocked: step onto it.`,`#5dff7a`,5),this.stageNum>=3){let e=this.stage.lift.x+6,t=this.stage.lift.z;this.place(`Final`,{x:e,y:this.world.groundAt(e,t),z:t},0),this.out.banner(`FINAL ASSEMBLY: end the run here, or ride on for score.`,`#ff6a4a`,6)}}else this.lift===`ready`&&n<2.3&&Math.abs(t.pos.y-this.stage.lift.y)<2.5&&this.state===`play`&&this.nextStage()}};new Int32Array(new Float64Array(1).buffer);function p6(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function m6(e){let t=new Map,n=new Map,r=e.clone();return h6(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function h6(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)h6(e.children[r],t.children[r],n)}var g6=class extends rf{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new S6(e)}),this.register(function(e){return new C6(e)}),this.register(function(e){return new w6(e)}),this.register(function(e){return new ob(e)}),this.register(function(e){return new sb(e)}),this.register(function(e){return new cb(e)}),this.register(function(e){return new E6(e)}),this.register(function(e){return new eb(e)}),this.register(function(e){return new tb(e)}),this.register(function(e){return new nb(e)}),this.register(function(e){return new x6(e)}),this.register(function(e){return new rb(e)}),this.register(function(e){return new T6(e)}),this.register(function(e){return new ab(e)}),this.register(function(e){return new ib(e)}),this.register(function(e){return new y6(e)}),this.register(function(e){return new lb(e,Z.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new lb(e,Z.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new ub(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=ip.extractUrlBase(e);a=ip.resolveURL(t,this.path)}else a=ip.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new sf(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===db){try{a[Z.KHR_BINARY_GLTF]=new mb(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Z.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new p8(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Z.KHR_MATERIALS_UNLIT:a[t]=new b6;break;case Z.KHR_DRACO_MESH_COMPRESSION:a[t]=new hb(i,this.dracoLoader);break;case Z.KHR_TEXTURE_TRANSFORM:a[t]=new gb;break;case Z.KHR_MESH_QUANTIZATION:a[t]=new _b;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function _6(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function v6(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Z={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},y6=class{constructor(e){this.parser=e,this.name=Z.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new H(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],_t);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new rp(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new ep(s),o.distance=c;break;case`spot`:o=new Tf(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),a8(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},b6=class{constructor(){this.name=Z.KHR_MATERIALS_UNLIT}getMaterialType(){return ms}extendParams(e,t,n){let r=[];e.color=new H(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],_t),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,gt))}return Promise.all(r)}},x6=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=v6(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},S6=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return v6(this.parser,e,this.name)===null?null:Tu}extendMaterialParams(e,t){let n=v6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new R(e,e)}return Promise.all(r)}},C6=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return v6(this.parser,e,this.name)===null?null:Tu}extendMaterialParams(e,t){let n=v6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},w6=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_DISPERSION}getMaterialType(e){return v6(this.parser,e,this.name)===null?null:Tu}extendMaterialParams(e,t){let n=v6(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},T6=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return v6(this.parser,e,this.name)===null?null:Tu}extendMaterialParams(e,t){let n=v6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},E6=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SHEEN}getMaterialType(e){return v6(this.parser,e,this.name)===null?null:Tu}extendMaterialParams(e,t){let n=v6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new H(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],_t)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,gt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},eb=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return v6(this.parser,e,this.name)===null?null:Tu}extendMaterialParams(e,t){let n=v6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},tb=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_VOLUME}getMaterialType(e){return v6(this.parser,e,this.name)===null?null:Tu}extendMaterialParams(e,t){let n=v6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new H().setRGB(i[0],i[1],i[2],_t),Promise.all(r)}},nb=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IOR}getMaterialType(e){return v6(this.parser,e,this.name)===null?null:Tu}extendMaterialParams(e,t){let n=v6(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},rb=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SPECULAR}getMaterialType(e){return v6(this.parser,e,this.name)===null?null:Tu}extendMaterialParams(e,t){let n=v6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new H().setRGB(i[0],i[1],i[2],_t),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,gt)),Promise.all(r)}},ib=class{constructor(e){this.parser=e,this.name=Z.EXT_MATERIALS_BUMP}getMaterialType(e){return v6(this.parser,e,this.name)===null?null:Tu}extendMaterialParams(e,t){let n=v6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},ab=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return v6(this.parser,e,this.name)===null?null:Tu}extendMaterialParams(e,t){let n=v6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},ob=class{constructor(e){this.parser=e,this.name=Z.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},sb=class{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},cb=class{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},lb=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},ub=class{constructor(e){this.name=Z.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==xb.TRIANGLES&&e.mode!==xb.TRIANGLE_STRIP&&e.mode!==xb.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new V,n=new z,a=new Sn,s=new z(1,1,1),c=new il(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Cc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new To,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Cc(t.array,t.itemSize,t.normalized))}vi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},db=`glTF`,fb=12,pb={JSON:0x4e4f534a,BIN:5130562},mb=class{constructor(e){this.name=Z.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,fb),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==db)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-fb,i=new DataView(e,fb),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===pb.JSON){let r=new Uint8Array(e,fb+a,t);this.content=n.decode(r)}else if(r===pb.BIN){let n=fb+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},hb=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Z.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Eb[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Eb[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Sb[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,_t,n)})})}},gb=class{constructor(){this.name=Z.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},_b=class{constructor(){this.name=Z.KHR_MESH_QUANTIZATION}},vb=class extends od{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},yb=new Sn,bb=class extends vb{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return yb.fromArray(i).normalize().toArray(i),i}},xb={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Sb={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cb={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},wb={33071:n,33648:r,10497:t},Tb={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Eb={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},e8={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},t8={CUBICSPLINE:void 0,LINEAR:M,STEP:ut},n8={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function r8(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new wu({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function i8(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function a8(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function o8(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function s8(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function c8(e){let t,n=e.extensions&&e.extensions[Z.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+l8(n.attributes):e.indices+`:`+l8(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+l8(e.targets[n]);return t}function l8(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function u8(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function d8(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var f8=new V,p8=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _6,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new uf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new sp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new sf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return i8(i,a,r),a8(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Z.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(ip.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Tb[r.type],t=Sb[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new so(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Tb[r.type],o=Sb[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Eo(f,u/s),t.cache.add(n,c)),p=new ns(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new so(f,a,d);if(r.sparse!==void 0){let t=Tb.SCALAR,n=Sb[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new so(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Cb[n.magFilter]||1006,t.minFilter=Cb[n.minFilter]||1008,t.wrapS=wb[n.wrapS]||1e3,t.wrapT=wb[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new dr(e);t.needsUpdate=!0,n(t)}),t.load(ip.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),a8(e,a),e.userData.mimeType=a.mimeType||d8(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Z.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Z.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Z.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Tl,cs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new dl,cs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return wu}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Z.KHR_MATERIALS_UNLIT]){let e=r[Z.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new H(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],_t),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,gt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||n8.OPAQUE;if(l===n8.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===n8.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ms&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new R(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ms&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ms){let e=i.emissiveFactor;o.emissive=new H().setRGB(e[0],e[1],e[2],_t)}return i.emissiveTexture!==void 0&&a!==ms&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,gt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),a8(n,i),t.associations.set(n,{materials:e}),i.extensions&&i8(r,n,i),n})}createUniqueName(e){let t=xp.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Z.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return h8(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=c8(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Z.KHR_DRACO_MESH_COMPRESSION]?i(o):h8(new To,o,t),o.mode===xb.TRIANGLE_STRIP?e=e.then(e=>p6(e,1)):o.mode===xb.TRIANGLE_FAN&&(e=e.then(e=>p6(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?r8(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===xb.TRIANGLES||u.mode===xb.TRIANGLE_STRIP||u.mode===xb.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new _c(l,f):new ac(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===xb.LINES)d=new Cl(l,f);else if(u.mode===xb.LINE_STRIP)d=new yl(l,f);else if(u.mode===xb.LINE_LOOP)d=new wl(l,f);else if(u.mode===xb.POINTS)d=new ru(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&s8(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),a8(d,i),u.extensions&&i8(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&i8(r,c[0],i),c[0];let l=new yi;i.extensions&&i8(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Cf(xn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new tp(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),a8(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new V;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Sc(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new wd(i,void 0,l);return a8(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,f8)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new z().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new vc:t.length>1?new yi:t.length===1?t[0]:new vi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),a8(o,i),i.extensions&&i8(n,o,i),i.matrix!==void 0){let e=new V;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new yi;n.name&&(i.name=r.createUniqueName(n.name)),a8(i,n),n.extensions&&i8(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(m6(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof cs||e instanceof dr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(e8[i.path]===e8.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),e8[i.path]){case e8.weights:c=yd;break;case e8.rotation:c=xd;break;case e8.translation:case e8.scale:c=Cd;break;default:c=n.itemSize===1?yd:Cd}let u=r.interpolation===void 0?M:t8[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+e8[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=u8(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof xd?bb:vb)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function m8(e,t,n){let r=t.attributes,i=new ha;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new z(t[0],t[1],t[2]),new z(a[0],a[1],a[2])),e.normalized){let t=u8(Sb[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new z,t=new z;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=u8(Sb[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ho;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function h8(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Eb[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return tr.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tr.workingColorSpace}" not supported.`),a8(e,t),m8(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:o8(e,t.targets,n)})}var g8={fps:30,bones:16,rows:713,clips:{SK_Enemy_BigDummy:{Idle:[0,73,2.4],Run:[73,28,.9],Charge:[101,16,.5],Attack:[117,28,.9],Hit:[145,11,.35],Death:[156,46,1.5]},SK_Enemy_Drone:{Idle:[202,49,1.6],Run:[251,31,1],Telegraph:[282,19,.6],Attack:[301,25,.8],Hit:[326,11,.35],Death:[337,34,1.1]},SK_Enemy_Dummy:{Idle:[371,61,2],Run:[432,22,.7],Attack:[454,24,.75],Hit:[478,11,.35],Death:[489,37,1.2]},SK_Enemy_Plinker:{Idle:[526,73,2.4],Run:[599,22,.7],Charge:[621,25,.8],Attack:[646,19,.6],Hit:[665,11,.35],Death:[676,37,1.2]}}},_8=new Map,v8=g8.clips,y8;async function b8(e,t){let n=await fetch(e);if(!n.ok||!n.body)throw Error(`Could not load ${e} (${n.status})`);let r=new TransformStream({transform(e,n){t(e.length),n.enqueue(e)}}),i=await new Response(n.body.pipeThrough(r)).arrayBuffer(),a=new Uint8Array(i,0,2);return a[0]!==31||a[1]!==139?i:new Response(new Response(i).body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()}async function x8(e,t,n){let r=0,i=e=>{r+=e,n(Math.min(1,r/t))},[a,o]=await Promise.all([b8(`${e}art.glb.gz`,i),b8(`${e}anim.bin.gz`,i)]);y8=new yc(new Uint16Array(o),g8.bones*3,g8.rows,T,_),y8.needsUpdate=!0,(await new g6().parseAsync(a,``)).scene.traverse(e=>{if(!(e instanceof ac))return;let t=e.geometry,n=t.getAttribute(`position`),[r,i,a,o]=e.userData.box,s=new Float32Array(n.count*3);for(let e=0;e<n.count;e++)s[e*3]=n.getX(e)*o+r,s[e*3+1]=n.getY(e)*o+i,s[e*3+2]=n.getZ(e)*o+a;t.setAttribute(`position`,new so(s,3)),t.setAttribute(`aNormal`,t.getAttribute(`_n`)),t.setAttribute(`aColor`,t.getAttribute(`_c`)),t.deleteAttribute(`_n`),t.deleteAttribute(`_c`),t.computeBoundingBox(),t.computeBoundingSphere(),_8.set(e.name,t);let c={};for(let[t,n]of Object.entries(e.userData.sockets??{}))c[t]={x:n.p[0],y:n.p[1],z:n.p[2]};let l=t.getAttribute(`aColor`),u=t.getAttribute(`position`),d=new z(1/0,1/0,1/0),f=d.clone().negate(),p=new z;for(let e=0;e<l.count;e++)Math.abs(l.getW(e)-.667)<.05&&(p.fromBufferAttribute(u,e),d.min(p),f.max(p));let m=f.x>d.x?{x:(d.x+f.x)/2,y:(d.y+f.y)/2,z:(d.z+f.z)/2}:void 0,h=t.boundingBox;wy.set(e.name,{min:{...h.min},max:{...h.max},sockets:c,lens:m})}),Ty()}function S8(e){let t=_8.get(e);if(!t)throw Error(`Missing mesh ${e}`);return t}var C8=class{max;mesh;n=0;tint;misc;anim=null;constructor(e,t,n,r=!1){this.max=n;let i=e.clone();for(let t of Object.keys(e.attributes))i.setAttribute(t,e.attributes[t]);i.setIndex(e.index),this.tint=new Cc(new Float32Array(n*4),4).setUsage(St),this.misc=new Cc(new Float32Array(n*4),4).setUsage(St),i.setAttribute(`iTint`,this.tint),i.setAttribute(`iMisc`,this.misc),r&&i.setAttribute(`iAnim`,this.anim=new Cc(new Float32Array(n*2),2).setUsage(St)),this.mesh=new il(i,t,n),this.mesh.instanceMatrix.setUsage(St),this.mesh.frustumCulled=!1,this.mesh.count=0}begin(){this.n=0}push(e,t,n=0,r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0){let d=this.n;if(d>=this.max)return;this.mesh.instanceMatrix.array.set(e,d*16);let f=this.tint.array,p=this.misc.array,m=d*4;f[m]=n,f[m+1]=r,f[m+2]=i,f[m+3]=a,p[m]=t,p[m+1]=o,p[m+2]=s,p[m+3]=c,this.anim&&(this.anim.array[d*2]=l,this.anim.array[d*2+1]=u),this.n++}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n){for(let[e,t]of[[this.mesh.instanceMatrix,16],[this.tint,4],[this.misc,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0;this.anim&&(this.anim.clearUpdateRanges(),this.anim.addUpdateRange(0,this.n*2),this.anim.needsUpdate=!0)}}};new V;function w8(e,t,n,r,i=1,a=new V){let o=Math.cos(r)*i,s=Math.sin(r)*i;return a.set(o,0,-s,e,0,i,0,t,s,0,o,n,0,0,0,1)}var Q={uTime:{value:0},uSun:{value:new z(.45,.78,.44).normalize()},uSunTint:{value:new H(1.06,1,.9)},uShade:{value:new H(.44,.47,.62)},uFog:{value:new H(.87,.5,.16)},uFogRange:{value:new R(25,210)},uEye:{value:new z},uHalftone:{value:.6},uPx:{value:1},uShadow:{value:null},uShadowMat:{value:new V},uShadowOn:{value:0},uShadowTexel:{value:1/4096}},T8=`
uniform vec3 uSun, uSunTint, uShade, uFog, uEye;
uniform vec2 uFogRange;
uniform float uHalftone, uPx, uShadowOn, uShadowTexel, uTime;
uniform highp sampler2DShadow uShadow;
uniform mat4 uShadowMat;

vec3 toSun; // light direction for this surface
float sunlight(vec3 p, vec3 n) {
  if (uShadowOn < 0.5) return 1.0;
  vec3 s = (uShadowMat * vec4(p + n * 0.07, 1.0)).xyz * 0.5 + 0.5;
  if (any(greaterThan(abs(s.xy - 0.5), vec2(0.499)))) return 1.0;
  float r = uShadowTexel * 0.7, z = s.z - 0.0004;
  return 0.25 * (texture(uShadow, vec3(s.xy + vec2(-r, -r), z)) + texture(uShadow, vec3(s.xy + vec2(r, -r), z))
               + texture(uShadow, vec3(s.xy + vec2(-r, r), z)) + texture(uShadow, vec3(s.xy + vec2(r, r), z)));
}
// Two flat tones, with printed dots where the shade is deepest.
vec3 cel(vec3 albedo, vec3 n, float sun, vec3 v, float metal) {
  float d = dot(n, toSun), lit = smoothstep(0.10, 0.15, d) * smoothstep(0.35, 0.65, sun);
  vec3 shade = albedo * uShade * (1.0 + 0.22 * n.y);
  vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (5.0 * uPx);
  float dots = smoothstep(0.02, -0.12, length(fract(q) - 0.5) - 0.40 * clamp(0.62 - d * 0.55 - n.y * 0.25, 0.0, 0.8));
  shade *= 1.0 - 0.30 * uHalftone * dots;
  vec3 light = albedo * uSunTint * (0.94 + 0.12 * smoothstep(0.62, 0.66, d));
  vec3 c = mix(shade, light, lit);
  float spec = dot(reflect(-toSun, n), v);
  c += metal * lit * (0.30 * smoothstep(0.80, 0.83, spec) + 0.25 * smoothstep(0.95, 0.96, spec));
  return c;
}
vec3 encode(vec3 c) { return pow(clamp(c, 0.0, 1.0), vec3(0.4545)); }
float haze(float dist) { return 0.72 * pow(clamp((dist - uFogRange.x) / (uFogRange.y - uFogRange.x), 0.0, 1.0), 0.7); }
`,E8=`
in vec4 aNormal, aColor;
#ifdef USE_INSTANCING
in vec4 iTint; // colour to mix in, and how much
in vec4 iMisc; // id, extra glow, clip blend, rim light
#endif
#ifdef RIGGED
in vec2 iAnim; // rows of the animation table: the current clip, and the one being faded out
uniform highp sampler2D uAnim;
mat3x4 bone(int b, int row) { return mat3x4(texelFetch(uAnim, ivec2(b, row), 0), texelFetch(uAnim, ivec2(b + 1, row), 0), texelFetch(uAnim, ivec2(b + 2, row), 0)); }
#endif
uniform vec4 uTint, uMisc;
uniform mat4 uHandProj;
uniform mat3 uHandWorld;
out vec3 vWorld, vNormal;
out vec4 vColor;
flat out vec4 vTint, vMisc;
void main() {
  vec3 p = position, n = aNormal.xyz;
  mat4 m = modelMatrix;
  vTint = uTint; vMisc = uMisc;
#ifdef USE_INSTANCING
  m = m * instanceMatrix; vTint = iTint; vMisc = iMisc;
#endif
#ifdef RIGGED
  int b = int(aNormal.w * 127.0 + 0.5) * 3, row = int(iAnim.x);
  float f = iAnim.x - float(row);
  mat3x4 k = bone(b, row);
  if (f > 0.0) k = k * (1.0 - f) + bone(b, row + 1) * f;
  if (vMisc.z > 0.0) k = k * (1.0 - vMisc.z) + bone(b, int(iAnim.y + 0.5)) * vMisc.z;
  p = vec4(p, 1.0) * k;
  n = vec4(n, 0.0) * k;
#endif
  vColor = vec4(aColor.rgb * aColor.rgb, aColor.a);
  mat3 r = mat3(m);
#ifdef HAND
  // The held gun has its own field of view and always sits in front of the world.
  vec4 v = m * vec4(p, 1.0);
  vWorld = uEye0 + uHandWorld * v.xyz;
  vNormal = uHandWorld * r * n;
  gl_Position = uHandProj * v;
  gl_Position.z = gl_Position.z * 0.02 - 0.97 * gl_Position.w;
#else
  vec4 w = m * vec4(p, 1.0);
  vWorld = w.xyz;
  vNormal = r * n;
  gl_Position = projectionMatrix * viewMatrix * w;
#endif
}`,ex=`
layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outInfo;
`,tx=`
precision highp float;
${ex}
in vec3 vWorld, vNormal;
in vec4 vColor;
flat in vec4 vTint, vMisc;
${T8}
void main() {
  vec3 n = normalize(vNormal), toEye = uEye - vWorld, v = normalize(toEye);
  float dist = length(toEye), glow = step(0.9, vColor.a), lens = step(0.55, vColor.a) - glow, metal = step(0.2, vColor.a) - glow;
  vec3 albedo = mix(vColor.rgb, vTint.rgb, vTint.a * (1.0 - glow));
#ifdef HAND
  // Lit partly from over your shoulder, so the gun reads well whichever way you face.
  toSun = normalize(uSun * 0.45 + uHandWorld * vec3(-0.45, 0.85, 0.6));
  float sun = 1.0;
  if (lens > 0.5 && uClear > 0.5) discard;
#else
  toSun = uSun;
  float sun = sunlight(vWorld, n);
#endif
  vec3 c = cel(albedo, n, sun, v, metal + lens);
  c += vMisc.w * vec3(1.0, 0.72, 0.12) * smoothstep(0.62, 0.70, 1.0 - max(0.0, dot(n, v)));
  c = mix(c, vColor.rgb * (1.15 + vMisc.y) + 0.12 * vMisc.y, glow);
#ifndef HAND
  c = mix(c, uFog, haze(dist) * (1.0 - 0.6 * glow));
#endif
  outColor = vec4(encode(c), glow * (0.55 + 0.45 * vMisc.y));
#ifdef HAND
  outInfo = vec4(n.xz, 1.0 / max(0.05, -(uHandZ * vec4(vWorld, 1.0)).z), vMisc.x + 0.3);
#else
  outInfo = vec4((viewMatrix * vec4(n, 0.0)).xy, 1.0 / max(0.05, -(viewMatrix * vec4(vWorld, 1.0)).z), vMisc.x);
#endif
}`;function nx(e={}){let t=!!e.hand;return new Su({glslVersion:Ct,defines:{...t&&{HAND:1},...e.anim&&{RIGGED:1}},uniforms:{...Q,uTint:{value:[0,0,0,0]},uMisc:{value:[.5,0,0,0]},uHandProj:{value:new V},uHandWorld:{value:new B},uEye0:{value:new z},uHandZ:{value:new V},uClear:{value:0},uAnim:{value:e.anim??null}},vertexShader:(t?`uniform vec3 uEye0;
`:``)+E8,fragmentShader:tx.replace(`void main()`,`${t?`uniform mat4 uHandZ; uniform mat3 uHandWorld; uniform float uClear;
`:``}void main()`),side:2})}var rx=new Su({glslVersion:Ct,side:2,vertexShader:`void main() { mat4 m = modelMatrix;
#ifdef USE_INSTANCING
  m = m * instanceMatrix;
#endif
  gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.0); }`,fragmentShader:`precision mediump float; out vec4 o; void main() { o = vec4(1.0); }`}),ix=[[`#a87b4a`,`#8a5f36`,`#6d4a33`],[`#7f8a72`,`#647360`,`#4c5a58`],[`#6a5660`,`#53424f`,`#3f3340`]];function ax(e,t,n,r,i,a){let[o,s,c]=ix[a%ix.length].map(e=>new H(e));return new Su({glslVersion:Ct,uniforms:{...Q,uTiles:{value:e},uMap:{value:t},uGrid:{value:new R(n,n*2)},uMask:{value:r},uMaskHalf:{value:i},uSoilA:{value:o},uSoilB:{value:s},uRock:{value:c}},vertexShader:`out vec3 vWorld, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
precision highp float; precision highp sampler2DArray;
${ex}
in vec3 vWorld, vN;
uniform sampler2DArray uTiles;
uniform sampler2D uMap, uMask;
uniform vec2 uGrid;
uniform float uMaskHalf;
uniform vec3 uSoilA, uSoilB, uRock;
${T8}
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
void main() {
  vec2 g = (vWorld.xz + uGrid.y) * 0.25, cell = floor(g), uv = g - cell;
  vec2 dx = dFdx(g), dy = dFdy(g);
  float dist = length(uEye - vWorld), far = smoothstep(30.0, 90.0, dist);
  vec3 n = normalize(vN), v = normalize(uEye - vWorld);
  vec2 mask = texture(uMask, vWorld.xz / (2.0 * uMaskHalf) + 0.5).rg;
  bool inside = all(lessThan(abs(vWorld.xz), vec2(uMaskHalf)));
  float rough = noise(vWorld.xz * 0.9) * 0.6 + noise(vWorld.xz * 3.1) * 0.4;
  float soil = inside ? mask.r + (rough - 0.5) * 0.35 : 1.0, steep = smoothstep(0.80, 0.76, n.y + (rough - 0.5) * 0.08);

  // Bare ground: two flat tones, pebbles, and a darker cut face with layers in it.
  float patch2 = noise(vWorld.xz * 0.23) * 0.65 + rough * 0.35;
  vec3 dirt = mix(uSoilA, uSoilB, smoothstep(0.50, 0.53, patch2));
  float stone = hash(floor(vWorld.xz * 2.3));
  vec2 sp = fract(vWorld.xz * 2.3) - 0.5 - (vec2(hash(floor(vWorld.xz * 2.3) + 3.0), hash(floor(vWorld.xz * 2.3) + 7.0)) - 0.5) * 0.5;
  dirt *= 1.0 - (1.0 - far) * 0.45 * step(0.80, stone) * smoothstep(0.16, 0.12, length(sp * vec2(1.0, 1.5)));
  float layer = vWorld.y * 1.25 + (noise(vWorld.xz * 0.35) - 0.5) * 1.6;
  vec3 cut = mix(uRock, uSoilB, step(0.55, fract(layer)) * 0.55) * (1.0 - 0.45 * (1.0 - far) * smoothstep(0.07, 0.03, abs(fract(layer) - 0.55)));
  vec3 albedo = mix(dirt, cut, steep);

  if (soil < 0.5 && steep < 0.5 && all(greaterThanEqual(cell, vec2(0.0))) && all(lessThan(cell, vec2(uGrid.x)))) {
    int k = int(texelFetch(uMap, ivec2(cell), 0).r * 255.0 + 0.5), turn = k & 3;
    for (int i = 0; i < turn; i++) { uv = vec2(uv.y, 1.0 - uv.x); dx = vec2(dx.y, -dx.x); dy = vec2(dy.y, -dy.x); }
    vec4 t = textureGrad(uTiles, vec3(uv, float(k >> 2)), dx, dy);
    albedo = t.rgb * t.rgb;
  }
  // Slopes get a flat darker tone and low ground a cooler one, so the shape of the land reads from afar.
  albedo *= 1.0 - 0.20 * smoothstep(0.965, 0.955, n.y + (rough - 0.5) * 0.02) * (1.0 - steep);
  albedo *= mix(vec3(0.72, 0.74, 0.84), vec3(1.0), smoothstep(-4.6, -1.2, vWorld.y + (rough - 0.5) * 1.2));
  float edge = abs(soil - 0.5);
  albedo *= 1.0 - 0.7 * (1.0 - far) * (1.0 - steep) * smoothstep(0.035, 0.015, edge);

  toSun = uSun;
  vec3 c = cel(albedo, n, sunlight(vWorld, n), v, 0.0);
  // Molten slag, flowing outward from the hill, with a cooling crust along its banks.
  float m = inside ? mask.g * 8.0 - 4.0 + (rough - 0.5) * 0.5 : -4.0, glow = 0.0;
  if (m > -0.75) {
    vec2 flow = normalize(vWorld.xz + 0.001) * uTime * -0.9;
    float melt = noise(vWorld.xz * 0.8 + flow) * 0.6 + noise(vWorld.xz * 2.2 + flow * 1.7) * 0.4, hot = step(0.0, m);
    vec3 lava = melt > 0.56 ? vec3(1.0, 0.72, 0.16) : melt > 0.40 ? vec3(1.0, 0.36, 0.04) : vec3(0.70, 0.12, 0.02);
    vec3 crust = vec3(0.045, 0.03, 0.03) + vec3(0.9, 0.2, 0.0) * smoothstep(-0.35, 0.0, m) * 0.4;
    c = mix(crust, lava, hot);
    glow = hot * (melt > 0.40 ? 0.75 : 0.35);
  }
  c = mix(c, uFog, haze(dist) * (1.0 - 0.6 * step(0.01, glow)));
  outColor = vec4(encode(c), glow);
  outInfo = vec4((viewMatrix * vec4(n, 0.0)).xy, 1.0 / max(0.05, -(viewMatrix * vec4(vWorld, 1.0)).z), 0.04);
}`})}var ox=new Su({glslVersion:Ct,side:2,vertexShader:`in vec4 aNormal, aColor; out vec3 vN; out vec3 vC; void main() { vN = aNormal.xyz; vC = aColor.rgb; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`precision highp float; in vec3 vN; in vec3 vC; out vec4 o;
void main() { float up = smoothstep(0.55, 0.95, abs(normalize(vN).y)); o = vec4(vC * mix(0.55, 1.0, up), 1.0); }`}),sx=new Su({glslVersion:Ct,depthWrite:!1,depthTest:!1,uniforms:{...Q,uTop:{value:new H(.42,.2,.1)},uInv:{value:new V}},vertexShader:`uniform mat4 uInv; out vec3 vDir; void main() { gl_Position = vec4(position.xy, 1.0, 1.0); vec4 a = uInv * vec4(position.xy, 1.0, 1.0); vDir = a.xyz / a.w - cameraPosition; }`,fragmentShader:`
precision highp float;
${ex}
in vec3 vDir;
uniform vec3 uTop;
${T8}
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
void main() {
  vec3 d = normalize(vDir);
  float h = max(0.0, d.y);
  // Flat bands of smog, printed like a cheap comic.
  float bands = pow(h, 0.55) * 1.15;
  vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (9.0 * uPx);
  bands += 0.10 * uHalftone * (0.35 - length(fract(q) - 0.5));
  float step5 = floor(bands * 7.0) / 7.0;
  vec3 c = mix(uFog * 1.08, uTop, clamp(mix(bands, step5, 0.75), 0.0, 1.0));
  // Smoke clouds, two flat tones with an ink edge.
  vec2 u = d.xz / (h + 0.16) * 1.1 + uTime * 0.006;
  float n = noise(u) * 0.55 + noise(u * 2.1 + 7.0) * 0.3 + noise(u * 4.7) * 0.15, w = smoothstep(0.02, 0.12, h);
  float cloud = smoothstep(0.54, 0.55, n) * w, dark = smoothstep(0.60, 0.61, n + 0.05 * d.x) * w;
  c = mix(c, mix(uFog * 1.35, uTop, 0.15 + 0.4 * h), cloud * 0.75);
  c = mix(c, mix(uFog, uTop, 0.55), dark * 0.55);
  float s = dot(d, uSun);
  c = mix(c, vec3(1.0, 0.86, 0.5), smoothstep(0.985, 0.986, s) * 0.45);
  c = mix(c, vec3(1.0, 0.97, 0.82), smoothstep(0.992, 0.9925, s));
  outColor = vec4(encode(c), smoothstep(0.992, 0.9925, s) * 0.7);
  outInfo = vec4(0.0);
}`}),cx={transparent:!0,depthWrite:!1,blending:5,premultipliedAlpha:!0,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:205},lx=`${ex}void emit(vec3 c, float a) { outColor = vec4(c * a, a); outInfo = vec4(0.0); }
`,ux=new V,dx=new V,fx=new H(`#ffb300`),px=new H(`#ff2a10`),mx=new H(`#ff7a10`),hx=new H(`#3fd6ff`),gx=new H(`#d23a22`),_x={Dummy:.9,BigDummy:.9,Plinker:.7,Drone:.3},vx=.12,yx=class{scene;ink=nx();rig=nx({anim:y8});b=new Map;poses=new Map;corpses=[];constructor(e){this.scene=e}get(e,t=64){let n=this.b.get(e);if(!n){let r=e.startsWith(`SK_`);n=new C8(S8(e),r?this.rig:this.ink,t,r),this.b.set(e,n),this.scene.add(n.mesh),n.begin()}return n}update(e,t,n,r){for(let e of this.b.values())e.begin();this.bodies(e,t,r);for(let t of e.scraps)t.age>900||(w8(t.pos.x,t.pos.y+.05*Math.sin(n*4+t.value),t.pos.z,t.age*3,t.heal?1.5:1.1+Math.min(.6,t.value*.04),ux),ux.multiply(dx.makeRotationX(t.heal?0:.6)),t.heal?this.get(`SM_Magazine_Capacitor`,40).push(ux.elements,.77,.1,1,.3,.75,1,0,.6):this.get(`SM_Rail_Adapter`,260).push(ux.elements,.71,1,.62,.05,.75,0,0,.7));for(let t of e.shots.list)t.lob&&(w8(t.pos.x,t.pos.y,t.pos.z,Math.atan2(t.vel.z,t.vel.x),1.3,ux).multiply(dx.makeRotationZ(-t.age*9)),this.get(t.lob===`toast`?`SM_Toast`:`SM_Grenade`,24).push(ux.elements,.66));for(let e of this.b.values())e.end()}clear(){this.poses.clear(),this.corpses=[]}bodies(e,t,n){let r=new Set(e.enemies.list);for(let[e,t]of this.poses)r.has(e)||(this.poses.delete(e),!e.dead||this.corpses.length>24||(this.start(t,e,`Death`),this.corpses.push({e,pose:t,age:0,y:e.pos.y,vy:Math.max(0,e.vel.y*.3)})));for(let r of e.enemies.list){let e=this.poses.get(r);e||this.poses.set(r,e={clip:`Idle`,t:Math.random()*2,from:0,fade:0,lean:0}),this.animate(r,e,t),this.draw(r,e,r.pos.y,Math.min(1,.3+r.spawnAge*3),n)}this.corpses=this.corpses.filter(r=>{r.age+=t,r.pose.t+=t,r.pose.fade=Math.max(0,r.pose.fade-t/vx);let i=e.world.groundAt(r.e.pos.x,r.e.pos.z,r.y+.5),a=Math.max(0,r.age-(r.e.boss?3:1.8));return r.vy-=14*t,r.y+=r.vy*t,r.y<i&&(r.y=i,r.vy=0),this.draw(r.e,r.pose,r.y-a*1.2*r.e.scale,1,n),a<.6})}start(e,t,n){e.from=this.row(t,e),e.fade=1,e.clip=n,e.t=0}animate(e,t,n){let r=`Idle`,i=1,a=Math.min(1.6,e.moving);(a>.12||!e.grounded)&&(r=`Run`,i=Math.max(.5,a)/Math.sqrt(e.scale)),e.kind===`Drone`?(r=e.phase===1?`Telegraph`:e.phase===2?`Attack`:`Run`,i=1):e.kind===`Plinker`&&e.phase===1?(r=`Charge`,i=.8/.45):e.style===`Brute`&&e.phase===2&&(r=`Charge`,i=1),e.sinceAttack<.45?(r=`Attack`,i=1):e.sinceHit<.2&&!e.threatening&&e.kind!==`BigDummy`&&!(r===`Run`&&a>.9)&&(r=`Hit`),e.stun>0&&(i=0),r!==t.clip&&(this.start(t,e,r),r===`Attack`&&e.kind!==`Drone`&&e.kind!==`Plinker`&&(t.t=.24)),t.t+=n*i,t.fade=Math.max(0,t.fade-n/vx),t.lean=fv(t.lean,e.style===`Rusher`&&e.phase===1?-.3:e.phase===4?-.35:e.style===`Brute`&&(e.phase===1||e.phase===6)?.18:0,n,12)}row(e,t){let n=v8[`SK_Enemy_${e.kind}`],[r,i,a]=n[t.clip]??n.Idle,o=t.clip===`Idle`||t.clip===`Run`||t.clip===`Charge`&&e.kind===`BigDummy`?t.t%a:Math.min(t.t,a);return r+Math.min(i-1.001,o/a*(i-1))}draw(e,t,n,r,i){let a=e.boss?gx:e.elite?fx:null,o=e.scale,s=a?.r??0,c=a?.g??0,l=a?.b??0,u=e.boss?.45:e.elite?.5:0,d=(e,t)=>{s=e.r,c=e.g,l=e.b,u=t};e.dead||(e.burn>0&&d(mx,.55+.2*Math.sin(e.stride*9)),e.stun>0&&d(hx,.65),e.style===`Brute`&&(e.phase===1||e.phase===4||e.phase===6)&&d(px,.4+.4*Math.abs(Math.sin(e.phaseTime*18))),e.flash>0&&d({r:1,g:1,b:1},.9));let f=e.threatening&&!e.dead,p=Math.hypot(e.pos.x-i.x,e.pos.z-i.z)>(e.dead?8:15)*o;w8(e.pos.x,n+_x[e.kind]*o+(t.lean<0?t.lean*.45*o:0),e.pos.z,e.yaw,o*r,ux),t.lean&&ux.multiply(dx.makeRotationZ(t.lean)),this.get(`SK_Enemy_${e.kind}${p?`_LOD`:``}`).push(ux.elements,.1+e.id*.8,s,c,l,u,e.dead?0:f?1.2:.3,t.fade,f?1:e.dead?0:.55,this.row(e,t),Math.round(t.from))}},bx=3e3,xx=`0123456789!`,Sx=96,Cx=[`BAM!`,`KRAK!`,`POW!`,`CLANG!`,`WHAM!`,`SCRAP!`,`REJECTED!`],wx=new H,Tx=class{mesh;a=[0,1,2].map(()=>new Cc(new Float32Array(bx*4),4).setUsage(St));g=new ap;n=0;constructor(e,t){let n=new fu(2,2);this.g.index=n.index,this.g.setAttribute(`position`,n.attributes.position),[`iA`,`iB`,`iC`].forEach((e,t)=>this.g.setAttribute(e,this.a[t])),this.mesh=new ac(this.g,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t}begin(){this.n=0}push(e,t,n,r,i,a,o,s,c,l,u,d){if(this.n>=bx)return;let f=this.n++*4,[p,m,h]=this.a.map(e=>e.array);p[f]=e,p[f+1]=t,p[f+2]=n,p[f+3]=r,m[f]=i,m[f+1]=a,m[f+2]=o,m[f+3]=s,h[f]=c,h[f+1]=l,h[f+2]=u,h[f+3]=d}end(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}},Ex=`precision highp float;
${lx}
in vec2 vP; flat in vec4 vB, vC;
float hash(float n) { return fract(sin(n * 127.1) * 43758.5); }
void main() {
  int s = int(vC.x + 0.5); float t = vC.z, r = length(vP), a = atan(vP.y, vP.x), alpha = vB.a;
  vec3 ink = vec3(0.082, 0.074, 0.059), c = vB.rgb;
  if (s == 0) { // muzzle and impact star
    float k = 0.55 + 0.45 * abs(cos(a * 3.5 + vC.w * 6.0)) * (0.7 + 0.3 * hash(floor(a * 3.0) + vC.w));
    if (r > k) discard;
    c = r < k * 0.45 ? vec3(1.0, 0.98, 0.88) : r < k * 0.84 ? c : ink;
  } else if (s == 1) { // shock ring
    float w = 0.16 * (1.0 - t); if (r > 1.0 || r < 1.0 - w - 0.05) discard;
    c = r > 0.97 || r < 1.0 - w ? ink : c;
  } else if (s == 2) { // smoke puff made of three lobes
    float d = min(r - 0.62, min(length(vP - 0.45 * vec2(cos(vC.w * 6.3), sin(vC.w * 6.3))) - 0.5, length(vP + 0.42 * vec2(sin(vC.w * 5.0), cos(vC.w * 5.0))) - 0.46));
    d += t * 0.35; if (d > 0.0) discard;
    c = d > -0.09 ? ink : mix(c * 0.72, c, step(0.0, vP.y + 0.25 * vP.x + 0.1));
  } else if (s == 3) { // tracer
    float w = abs(vP.y) * (1.6 - 0.6 * vP.x); if (w > 0.95) discard;
    c = w < 0.38 ? vec3(1.0, 0.99, 0.92) : c; alpha *= smoothstep(-1.0, 0.1, vP.x);
  } else if (s == 4) { if (r > 1.0) discard; } // blob shadow
  else if (s == 5) { if (r > 1.0) discard; c = r < 0.45 ? vec3(1.0, 0.95, 0.8) : r < 0.8 ? c : ink; } // enemy shot
  else if (s == 6) { // flame
    vec2 q = vec2(vP.x * (1.25 + 0.5 * vP.y), vP.y); float d = length(q) + 0.14 * sin(vP.y * 9.0 + vC.w * 20.0 + t * 12.0) * step(0.0, vP.y); if (d > 0.9 - t * 0.3) discard;
    c = d < 0.36 ? vec3(1.0, 0.95, 0.55) : d < 0.72 ? c : ink;
  } else { if (abs(vP.x) + abs(vP.y) * 1.7 > 1.0) discard; c = abs(vP.x) + abs(vP.y) * 1.7 > 0.68 ? ink : c; } // shard
  emit(c, alpha);
}`,e5=class{ground;list=[];quads;text;labels=[];arcs=[];flashes=0;constructor(e,t){this.ground=t;let n=`
in vec4 iA, iB, iC; out vec2 vP; flat out vec4 vB, vC;
void main() {
  vP = position.xy; vB = iB; vC = iC; vec3 p = iA.xyz; float s = iA.w; int k = int(iC.x + 0.5);
  if (k == 4) { gl_Position = projectionMatrix * viewMatrix * vec4(p + vec3(position.x * s, 0.0, position.y * s), 1.0); return; }
  if (k == 1 && iC.y > 50.0) { gl_Position = projectionMatrix * viewMatrix * vec4(p + vec3(position.x * s, 0.0, position.y * s), 1.0); return; }
  float c = cos(iC.y), n = sin(iC.y);
  vec4 v = viewMatrix * vec4(p, 1.0); v.xy += mat2(c, n, -n, c) * position.xy * s; gl_Position = projectionMatrix * v;
}`;this.quads=new Tx(new Su({glslVersion:Ct,...cx,vertexShader:n,fragmentShader:Ex}),2);let r=n.replace(/void main[\s\S]*/,`void main() {
  // iA start+width, iC end+age: a ribbon facing the camera.
  vP = position.xy; vB = iB; vC = vec4(3.0, 0.0, iC.w, 0.0); vec4 a = viewMatrix * vec4(iC.xyz, 1.0), b = viewMatrix * vec4(iA.xyz, 1.0);
  vec4 v = position.x > 0.0 ? b : a; vec2 d = normalize(b.xy / max(0.1, -b.z) - a.xy / max(0.1, -a.z) + 1e-5); v.xy += vec2(-d.y, d.x) * position.y * max(iA.w * clamp(-v.z * 0.25, 0.08, 1.0), -v.z * 0.0016); gl_Position = projectionMatrix * v;
}`);this.streaks=new Tx(new Su({glslVersion:Ct,...cx,vertexShader:r,fragmentShader:Ex}),3),this.text=new Tx(new Su({glslVersion:Ct,...cx,depthTest:!1,uniforms:{uAtlas:{value:t5()}},vertexShader:`in vec4 iA, iB, iC; out vec2 vUv; flat out vec4 vB;
void main() { vB = iB; vUv = vec2(mix(iC.z, iC.w, position.x * 0.5 + 0.5), (position.y * 0.5 + 0.5) * 0.5 + (iC.z < 0.0 ? 0.0 : 0.5));
  if (iC.z < 0.0) { float w = -iC.z - 1.0; vUv.x = mix(w, w + 1.0, position.x * 0.5 + 0.5) / 7.0; }
  vec4 c = projectionMatrix * viewMatrix * vec4(iA.xyz, 1.0); float s = iA.w * c.w; gl_Position = c + vec4((iC.x + position.x * iC.y) * s * projectionMatrix[0][0] / projectionMatrix[1][1], position.y * s, 0.0, 0.0); }`,fragmentShader:`precision highp float;
${lx}in vec2 vUv; flat in vec4 vB; uniform sampler2D uAtlas;
void main() { vec4 t = texture(uAtlas, vUv); if (t.a < 0.02) discard; emit(mix(vec3(0.082, 0.074, 0.059), vB.rgb, t.r), t.a * vB.a); }`}),5),e.add(this.quads.mesh,this.streaks.mesh,this.text.mesh)}streaks;add(e,t,n,r,i,a={}){this.list.length>2500||(wx.setStyle(n,``),this.list.push({shape:e,x:t.x,y:t.y,z:t.z,vx:0,vy:0,vz:0,g:0,size:r,grow:0,life:i,age:0,r:wx.r,gr:wx.g,b:wx.b,rot:q(0,6.3),spin:0,floor:-1e9,...a}))}spray(e,t,n,r,i,a,o,s,c={}){for(let l=0;l<n;l++){let n={x:q(-1,1),y:q(-1,1),z:q(-1,1)},l=s??{x:0,y:.6,z:0},u=a*q(.4,1);this.add(e,t,r,i*q(.6,1.2),o*q(.6,1.1),{vx:(n.x*.7+l.x)*u,vy:(n.y*.7+l.y)*u,vz:(n.z*.7+l.z)*u,spin:q(-9,9),...c})}}spawn(e,t,n={}){let r=n.size??1,i=n.color??`#ffe27a`;switch(e){case`muzzle`:this.flashes++<6&&this.add(0,t,i,r*.2*q(.8,1.2),.05);break;case`spark`:this.spray(7,t,3,i,.05,4,.22,n.dir,{g:12}),this.add(0,t,i,.14,.06);break;case`hit`:this.add(0,t,i,.2,.07),this.spray(7,t,3,`#ffc21a`,.06,5,.3,n.dir,{g:14});break;case`crit`:this.add(0,t,i,.42,.1),this.spray(7,t,7,i,.08,8,.35,n.dir,{g:14});break;case`kill`:{let e=n.dir??{x:0,y:1,z:0},a={x:e.x*.7,y:.9,z:e.z*.7};this.add(0,t,`#ffd23a`,1.1*r,.1),this.add(1,t,`#fff4d8`,.5*r,.22,{grow:7*r}),this.spray(7,t,14,i,.17*r,9,.8,a,{g:18}),this.spray(7,t,6,`#3a3d44`,.14*r,8,.8,a,{g:18}),this.spray(2,t,4,`#d9cdb4`,.4*r,2.4,.5,a),(Math.random()<.3||r>1.5)&&this.word(t,Cx[Math.floor(Math.random()*6)],i,.75+.3*Math.min(2,r));break}case`blast`:this.add(0,t,`#ff8a24`,r*.75,.12),this.add(1,t,`#ffb03a`,r*.3,.28,{grow:r*3}),this.spray(2,t,Math.min(9,3+Math.round(r*2)),`#ff9a3a`,r*.28,r*2.2,.4),this.spray(2,t,Math.round(r*1.5),`#5a5048`,r*.3,r*1.4,.7);break;case`ring`:this.add(1,{...t,y:t.y+.12},i,r*.25,.4,{grow:r*2.4,rot:99});break;case`dust`:this.spray(2,{...t,y:t.y+.1},Math.ceil(3*r),`#cdb694`,.22*r,2,.4,n.dir??{x:0,y:.35,z:0});break;case`puff`:this.spray(2,t,7,i,.32*r,3,.5),this.add(1,t,i,.3,.3,{grow:5});break;case`fire`:this.spray(6,t,3,`#ff8a1a`,.26*r,1.4,.4,{x:0,y:1,z:0},{rot:0,spin:0});break;case`casing`:{let e=n.dir??{x:0,y:0,z:1};this.add(7,t,`#e0a83a`,.014,.7,{vx:e.x*2.2+q(-.4,.4),vy:q(1.6,2.6),vz:e.z*2.2+q(-.4,.4),g:12,spin:q(-20,20)});break}case`arc`:n.to&&this.arcs.push({a:{...t},b:{...n.to},age:0});break;case`word`:this.word(t,n.text??`POW!`,i,r)}}word(e,t,n,r){this.labels.push({x:e.x,y:e.y+1,z:e.z,vx:0,vy:.9,age:0,life:.75,size:.068*r,text:``,color:new H().setStyle(n,``),word:Cx.indexOf(t)})}number(e,t,n){this.labels.length>90&&this.labels.shift();let r=n===`crit`||n===`head`,i=n===`head`?`#ff5a3a`:n===`crit`?`#ffd23a`:n===`burn`?`#ff9a3a`:`#fffaf0`;this.labels.push({x:e.x+q(-.2,.2),y:e.y+.3,z:e.z+q(-.2,.2),vx:q(-.7,.7),vy:q(1.4,2.2),age:0,life:r?.8:.55,size:(r?.032:.021)*(1+Math.min(.5,t/250)),text:`${Math.max(1,Math.round(t))}${r?`!`:``}`,color:new H().setStyle(i,``),word:-1})}update(e,t){this.flashes=0;let n=this.quads,r=this.streaks;n.begin(),r.begin();for(let e of t.enemies.list){let t=this.ground(e.pos.x,e.pos.z,e.pos.y+.3),r=e.pos.y-t;n.push(e.pos.x,t+.03,e.pos.z,e.radius*1.25*Math.max(.4,1-r*.05),.05,.045,.05,.5*Math.max(.15,1-r*.09),4,0,0,0)}this.list=this.list.filter(t=>(t.age+=e)<t.life);for(let t of this.list){if(t.vy-=t.g*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.g&&t.y<.04&&(t.y=.04,t.vy*=-.4,t.vx*=.6,t.vz*=.6,t.spin*=.5),t.shape===2){let n=1-Math.min(1,e*4);t.vx*=n,t.vy*=n,t.vz*=n}t.rot+=t.spin*e,t.size+=t.grow*e*(1-t.age/t.life);let r=t.age/t.life,i=t.shape===7?1-r*r:1;n.push(t.x,t.y,t.z,t.size*i,t.r,t.gr,t.b,t.shape===1||t.shape===0?1:.95,t.shape,t.rot,r,t.rot%1)}for(let e of t.shots.list){if(e.lob)continue;wx.setStyle(e.color,``),e.enemy&&n.push(e.pos.x,e.pos.y,e.pos.z,e.size*(1.15+.15*Math.sin(e.age*30)),wx.r,wx.g,wx.b,1,5,0,0,0);let t=Math.hypot(e.vel.x,e.vel.y,e.vel.z),i=Math.min(e.travel,e.enemy?.9:Math.min(7,t*.03))/t;i>0&&r.push(e.pos.x,e.pos.y,e.pos.z,e.enemy?e.size*.7:e.size,wx.r,wx.g,wx.b,e.enemy?.6:1,e.pos.x-e.vel.x*i,e.pos.y-e.vel.y*i,e.pos.z-e.vel.z*i,0)}this.arcs=this.arcs.filter(t=>(t.age+=e)<.14);for(let{a:e,b:t}of this.arcs){let n=e;for(let i=1;i<=6;i++){let a=i/6,o=i<6?.35:0,s={x:e.x+(t.x-e.x)*a+q(-o,o),y:e.y+(t.y-e.y)*a+q(-o,o),z:e.z+(t.z-e.z)*a+q(-o,o)};r.push(s.x,s.y,s.z,.06,.3,.9,1,1,n.x,n.y,n.z,0),n=s}}n.end(),r.end();let i=this.text;i.begin(),this.labels=this.labels.filter(t=>(t.age+=e)<t.life);for(let t of this.labels){t.x+=t.vx*e,t.y+=t.vy*e,t.vy*=1-Math.min(1,e*3);let n=t.age/t.life,r=t.size*(n<.12?.5+n*6:1.22-Math.min(.22,(n-.12)*2)),a=n>.7?(1-n)/.3:1;if(t.word>=0){i.push(t.x,t.y,t.z,r,t.color.r,t.color.g,t.color.b,a,0,2,-(t.word+1),0);continue}let o=t.text.length;for(let e=0;e<o;e++){let n=xx.indexOf(t.text[e]);i.push(t.x,t.y,t.z,r,t.color.r,t.color.g,t.color.b,a,(e-(o-1)/2)*.62*2,1,n/12,(n+1)/12)}}i.end()}clear(){this.list=[],this.labels=[],this.arcs=[]}};function t5(){let e=document.createElement(`canvas`);e.width=2304,e.height=384;let t=e.getContext(`2d`);t.textAlign=`center`,t.textBaseline=`middle`,t.lineJoin=`round`;let n=(e,n,r,i,a,o,s=0)=>{t.save(),t.translate(n,r),t.rotate(s),t.font=`${i}px "${a}"`,t.strokeStyle=`#000`,t.lineWidth=o,t.strokeText(e,0,0),t.fillStyle=`#f00`,t.fillText(e,0,0),t.restore()};[...xx].forEach((e,t)=>n(e,(t+.5)*Sx*2,102,170,`Saira Stencil One`,24));let r=e.width/Cx.length;Cx.forEach((e,t)=>n(e,(t+.5)*r,292,e.length>7?66:104,`Saira Stencil One`,16,-.08));let i=new ou(e);return i.minFilter=s,i.generateMipmaps=!1,i}var n5=(e,t,n=1)=>{e.position.set(t.p.x,t.p.y,t.p.z),e.quaternion.set(...t.q),e.scale.setScalar(n)},r5=class{gun;material;group=new yi;version=-1;built=[];seen=0;marker;constructor(e,t){this.gun=e,this.material=t;let n=new pu(.02,12,9),r=n.attributes.position.count,i=new Float32Array(r*4),a=new Float32Array(r*4);for(let e=0;e<r;e++){for(let t=0;t<3;t++)i[e*4+t]=n.attributes.normal.getComponent(e,t);a.set([.35,1,.4,1],e*4)}n.setAttribute(`aNormal`,new so(i,4)),n.setAttribute(`aColor`,new so(a,4)),this.marker=new ac(n,t),this.marker.visible=!1,this.marker.frustumCulled=!1,this.group.add(this.marker)}setGun(e){this.gun=e,this.version=-1,this.seen=1e9}update(e,t={}){let n=this.gun;if(this.version!==n.version){for(let e of this.built)this.group.remove(e.mesh);this.built=n.meshes().map(({mesh:e,xf:t,part:n})=>{let r=new ac(S8(e),this.material);return r.frustumCulled=!1,n5(r,t),this.group.add(r),{mesh:r,part:n,pop:n>=this.seen?.3:0}}),this.seen=n.parts.length,this.version=n.version}let r=n.rootOptic();for(let i of this.built)i.pop>0&&(i.pop=Math.max(0,i.pop-e),i.mesh.scale.setScalar(1+1.6*i.pop)),i.mesh.visible=!(t.hideStack&&i.part>=0&&i.part!==r&&n.def(i.part).slot===`Optic`);this.marker.visible=!!t.socket,t.socket&&n5(this.marker,n.socketXf(t.socket),1.2+.5*Math.sin((t.time??0)*9))}},i5=new V().set(0,0,1,0,0,1,0,0,-1,0,0,0,0,0,0,1);new Sn().setFromRotationMatrix(i5);var a5=class{scene=new ea;ink=nx();gun=new t4;view=new r5(this.gun,this.ink);top;age=0;socket=null;offset=.55;shift=.55;constructor(){let e=Math.PI/2,t=(e,t,n,r,i=0)=>{let a=new ac(S8(`SM_Hub_${e}`),this.ink);return a.position.set(t,n,r),a.rotation.y=-i,a.frustumCulled=!1,this.scene.add(a),a};t(`Floor`,0,0,0),t(`Wall`,-4,0,0),t(`Wall`,0,0,-4,e),t(`Workbench`,-3.3,0,1.7),t(`EquipmentLocker`,-3.4,0,-2.3),t(`WallShelf`,-3.95,2.5,2.3),t(`ToolRack`,1.2,1.2,-3.95,e),t(`FloorMat`,0,.01,0),t(`HangingLamp`,0,4,0),t(`WallScreen`,-3.98,2.3,-.2),t(`Turntable`,0,0,0),this.top=t(`TurntableTop`,0,.9,0);for(let[e,t,n,r,i,a]of[[`SM_Crate`,2.4,.47,-3.1,.3,1],[`SM_Crate`,3.2,.47,-2.9,-.2,1],[`SM_Stage_CrateBig`,-1.6,.67,-3.1,.1,1],[`SM_Arena_Cover_DrumPallet`,-3,0,3.6,.2,.7]]){let o=new ac(S8(e),this.ink);o.position.set(t,n,r),o.rotation.y=-i,o.scale.setScalar(a),o.frustumCulled=!1,this.scene.add(o)}this.scene.add(this.view.group)}show(e){e!==this.gun&&(this.gun=e,this.view.setGun(e))}render(e,t,n){this.age+=n,Q.uShadowOn.value=0,Q.uFogRange.value.set(400,900);let r=Q.uSun.value.clone(),i=Q.uSunTint.value.clone(),a=Q.uShade.value.clone();Q.uSun.value.set(.52,.72,.36).normalize(),Q.uSunTint.value.set(1.12,.98,.78),Q.uShade.value.set(.4,.38,.48);let o=this.age*.45,s=this.gun.bounds(),c=Math.max(.5,s.max.x-s.min.x),l=Math.min(3.1,2.1/c);this.top.rotation.y=-o;let u=wy.get(`SM_Hub_TurntableTop`)?.sockets.GunMount?.y??.2,d=this.view.group;d.rotation.y=-o,d.scale.setScalar(l);let f=(s.min.x+s.max.x)/2*l;d.position.set(-Math.cos(o)*f,.9+u-s.min.y*l+.06+.03*Math.sin(this.age*1.3),-Math.sin(o)*f),this.view.update(n,{socket:this.socket,time:this.age});let p=Math.PI/4+.32*Math.sin(this.age*.15);this.shift+=(this.offset-this.shift)*Math.min(1,n*5),t.fov=46,t.updateProjectionMatrix(),t.position.set(Math.cos(p)*3.9,2.15,Math.sin(p)*3.9);let m=new z(Math.sin(p),0,-Math.cos(p)),h=this.shift*Math.min(1,t.aspect/1.6);t.up.set(0,1,0),t.lookAt(-m.x*h*1.5,1.42,-m.z*h*1.5),t.updateMatrixWorld(),Q.uEye.value.copy(t.position),e.render(this.scene,t),Q.uSun.value.copy(r),Q.uSunTint.value.copy(i),Q.uShade.value.copy(a),Q.uShadowOn.value=+!!Q.uShadow.value,Q.uFogRange.value.set(25,210)}},o5=`out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,s5=class{target;bloom;scene=new ea;cam=new tp(-1,1,1,-1,0,1);quad=new ac(new fu(2,2));blur=new Su({glslVersion:Ct,depthTest:!1,depthWrite:!1,vertexShader:o5,uniforms:{uTex:{value:null},uDir:{value:new R},uFirst:{value:0}},fragmentShader:`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uTex; uniform vec2 uDir; uniform float uFirst;
vec3 s(vec2 p) { vec4 t = texture(uTex, p); return uFirst > 0.5 ? t.rgb * t.a : t.rgb; }
void main() { vec3 c = s(vUv) * 0.227; c += (s(vUv + uDir * 1.385) + s(vUv - uDir * 1.385)) * 0.316; c += (s(vUv + uDir * 3.231) + s(vUv - uDir * 3.231)) * 0.0703; o = vec4(c, 1.0); }`});final=new Su({glslVersion:Ct,depthTest:!1,depthWrite:!1,vertexShader:o5,uniforms:{uColor:{value:null},uInfo:{value:null},uBloom:{value:null},uTexel:{value:new R},uWidth:{value:1.5},uTime:{value:0},uSpeed:{value:0},uHurt:{value:new fr},uLow:{value:0},uSlow:{value:0},uAspect:{value:1.7}},fragmentShader:`
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uColor, uInfo, uBloom;
uniform vec2 uTexel; uniform float uWidth, uTime, uSpeed, uLow, uSlow, uAspect; uniform vec4 uHurt;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 nrm(vec4 g) { return vec3(g.xy, sqrt(max(0.0, 1.0 - dot(g.xy, g.xy)))); }
float edge(vec2 uv, float r, vec4 c, out float near) {
  vec2 e = uTexel * r; vec3 n = nrm(c); float line = 0.0, soft = 0.0; near = c.z;
  for (int i = 0; i < 4; i++) {
    vec2 d = i == 0 ? vec2(1, 0) : i == 1 ? vec2(0, 1) : i == 2 ? vec2(0.7, 0.7) : vec2(0.7, -0.7);
    vec4 a = texture(uInfo, uv + d * e), b = texture(uInfo, uv - d * e);
    float m = max(c.z, max(a.z, b.z)); near = max(near, m);
    // Inverse depth is a straight line across any flat surface, so its bend only shows real edges.
    line = max(line, smoothstep(0.035, 0.09, abs(a.z + b.z - 2.0 * c.z) / (m + 1e-4)));
    line = max(line, step(0.004, max(abs(a.w - c.w), abs(b.w - c.w))) * step(0.003, m));
    soft = max(soft, max(1.0 - dot(nrm(a), n), 1.0 - dot(nrm(b), n)));
  }
  float dist = 1.0 / max(near, 1e-3);
  line *= mix(1.0, 0.25, smoothstep(35.0, 150.0, dist));
  return max(line, smoothstep(0.06, 0.55, soft) * (1.0 - smoothstep(7.0, 34.0, dist)));
}
void main() {
  vec4 c = texture(uColor, vUv), g = texture(uInfo, vUv);
  float dist = 1.0 / max(g.z, 1e-3), near;
  float r = uWidth * mix(1.35, 0.7, smoothstep(3.0, 45.0, dist));
  float line = edge(vUv, r, g, near);
  vec3 col = mix(c.rgb, vec3(0.082, 0.074, 0.059), line * (1.0 - 0.5 * c.a));
  col += texture(uBloom, vUv).rgb * 0.75;

  vec2 p = vUv - 0.5, q = p * vec2(uAspect, 1.0);
  float rad = length(q), ang = atan(q.y, q.x);
  if (uSpeed > 0.01) { // speed lines, redrawn 14 times a second like animation frames
    float k = floor((ang + 3.1416) * 28.0), f = fract((ang + 3.1416) * 28.0), t = floor(uTime * 14.0);
    float h = hash(vec2(k, t)), start = mix(0.95, 0.52, uSpeed) + 0.28 * hash(vec2(k + 9.0, t));
    col = mix(col, vec3(0.98, 0.95, 0.86), step(0.55, h) * smoothstep(start, start + 0.35, rad) * smoothstep(0.5, 0.25, abs(f - 0.5)) * 0.65 * uSpeed);
  }
  // Hurt: red ink creeps in from the side the hit came from.
  float side = uHurt.w > 0.5 ? 0.45 + 0.55 * dot(normalize(q + 1e-4), uHurt.xy) : 0.8;
  float hurt = uHurt.z * smoothstep(0.35, 0.95, rad) * max(0.0, side) + uLow * smoothstep(0.55, 1.05, rad) * 0.55;
  col = mix(col, vec3(0.78, 0.10, 0.07), clamp(hurt, 0.0, 0.85));
  col = mix(col, vec3(dot(col, vec3(0.3, 0.55, 0.15))) * vec3(0.95, 0.9, 0.8), uSlow * 0.55);
  col *= 1.0 - 0.32 * smoothstep(0.45, 1.15, rad);
  col *= 0.975 + 0.04 * hash(floor(gl_FragCoord.xy) + 0.5);
  o = vec4(col, 1.0);
}`});smooth=new Su({glslVersion:Ct,depthTest:!1,depthWrite:!1,vertexShader:o5,uniforms:{uTex:{value:null},uTexel:{value:new R}},fragmentShader:`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uTex; uniform vec2 uTexel;
float l(vec2 d) { return dot(texture(uTex, vUv + d * uTexel).rgb, vec3(0.299, 0.587, 0.114)); }
void main() {
  vec3 m = texture(uTex, vUv).rgb; float c = dot(m, vec3(0.299, 0.587, 0.114));
  float nw = l(vec2(-1, 1)), ne = l(vec2(1, 1)), sw = l(vec2(-1, -1)), se = l(vec2(1, -1));
  float lo = min(c, min(min(nw, ne), min(sw, se))), hi = max(c, max(max(nw, ne), max(sw, se)));
  if (hi - lo < max(0.05, hi * 0.12)) { o = vec4(m, 1.0); return; }
  vec2 d = vec2(sw + se - nw - ne, sw + nw - se - ne);
  float k = max((nw + ne + sw + se) * 0.03, 0.008);
  d = clamp(d / (min(abs(d.x), abs(d.y)) + k), -8.0, 8.0) * uTexel;
  vec3 a = 0.5 * (texture(uTex, vUv - d / 6.0).rgb + texture(uTex, vUv + d / 6.0).rgb);
  vec3 b = 0.5 * a + 0.25 * (texture(uTex, vUv - d * 0.5).rgb + texture(uTex, vUv + d * 0.5).rgb);
  float lb = dot(b, vec3(0.299, 0.587, 0.114));
  o = vec4(lb < lo || lb > hi ? a : b, 1.0);
}`});flat=new mr(4,4,{depthBuffer:!1});constructor(e){this.target=new mr(4,4,{count:2,samples:e,depthBuffer:!0,format:T,type:u,minFilter:s,magFilter:s}),this.target.textures[1].type=_,this.target.textures[1].minFilter=this.target.textures[1].magFilter=i,this.bloom=[0,1].map(()=>new mr(4,4,{depthBuffer:!1})),this.scene.add(this.quad),this.quad.frustumCulled=!1}resize(e,t){this.target.setSize(e,t),this.flat.setSize(e,t),this.smooth.uniforms.uTexel.value.set(1/e,1/t);for(let n of this.bloom)n.setSize(Math.max(1,e>>2),Math.max(1,t>>2));this.final.uniforms.uTexel.value.set(1/e,1/t),this.final.uniforms.uAspect.value=e/t}pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.scene,this.cam)}render(e,t=null){let n=this.blur.uniforms,[r,i]=this.bloom,a=r.width,o=r.height;for(let t=0;t<2;t++){let s=t?2.2:1;n.uTex.value=t?r.texture:this.target.textures[0],n.uFirst.value=+!t,n.uDir.value.set(s/a,0),this.pass(e,this.blur,i),n.uTex.value=i.texture,n.uFirst.value=0,n.uDir.value.set(0,s/o),this.pass(e,this.blur,r)}let s=this.final.uniforms;s.uColor.value=this.target.textures[0],s.uInfo.value=this.target.textures[1],s.uBloom.value=r.texture,this.pass(e,this.final,this.flat),this.smooth.uniforms.uTex.value=this.flat.texture,this.pass(e,this.smooth,t)}dispose(){this.target.dispose(),this.flat.dispose(),this.bloom.forEach(e=>e.dispose())}},c5=[``,`_Cracked`,`_OilStain`,`_Drain`,`_SteelPatch`,`_TyreTracks`,`_RustPlate`].map(e=>`SM_Arena_FloorTile${e}`),l5=[`#d8571c`,`#2a8a80`,`#c9a227`,`#7c3a2c`,`#4b5a6a`,`#6f7d3c`].map(e=>new H(e)),u5=class{r;scene=new ea;ink=nx();batches=new Map;statics=[];floor=null;tiles;shadow;frustum=new cl;pv=new V;beams=[];ring;built=null;constructor(e,t){this.r=e,this.tiles=this.bakeFloor(),this.shadow=new mr(t,t,{depthTexture:new su(t,t,h)}),this.shadow.depthTexture.compareFunction=515,this.shadow.depthTexture.minFilter=this.shadow.depthTexture.magFilter=s,this.ring=new ac(new du(a6.radius,a6.radius,1.6,96,1,!0),new Su({glslVersion:Ct,side:2,...cx,uniforms:{uTime:Q.uTime,uCharge:{value:0}},vertexShader:`out vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`precision highp float;
${lx}in vec2 vUv; uniform float uTime, uCharge;
void main() { float s = step(0.5, fract(vUv.x * 80.0 + vUv.y * 0.8 - uTime * 0.5)); vec3 c = mix(vec3(0.08, 0.07, 0.06), vec3(1.0, 0.76, 0.1), s);
  float a = vUv.y < 0.42 ? 0.85 : 0.28 * (1.0 - vUv.y); emit(vUv.y < 0.42 ? c : vec3(1.0, 0.7, 0.1), a); }`})),this.ring.visible=!1,this.ring.position.y=.8,this.scene.add(this.ring)}bakeFloor(){let e=new tp(-2,2,2,-2,.1,10),n=new mr(512,512),r=new ea,i=new Uint8Array(1048576*c5.length);e.position.set(0,5,0),e.up.set(0,0,1),e.lookAt(0,0,0),e.updateMatrixWorld(),c5.forEach((t,a)=>{let o=new ac(S8(t),ox);o.frustumCulled=!1,r.clear(),r.add(o),this.r.setRenderTarget(n),this.r.clear(),this.r.render(r,e),this.r.readRenderTargetPixels(n,0,0,512,512,i.subarray(a*512*512*4,(a+1)*512*512*4))}),this.r.setRenderTarget(null),n.dispose();let a=new hr(i,512,512,c5.length);return a.format=T,a.type=u,a.wrapS=a.wrapT=t,a.minFilter=l,a.magFilter=s,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}batch(e,t){let n=this.batches.get(e);return(!n||n.max<t)&&(n&&(this.scene.remove(n.mesh),n.mesh.dispose()),n=new C8(S8(e),this.ink,Math.ceil(t*1.3)+4),this.batches.set(e,n),this.scene.add(n.mesh)),n}build(e){this.built=e.stage;let t=new gv(e.stage.seed^20907),n=[...e.stage.pieces,...v5(t)],r=new Map;for(let e of n)r.set(e.mesh,(r.get(e.mesh)??0)+1);this.statics=n.map((e,n)=>{let i=w8(e.x,e.y,e.z,e.yaw,e.scale),a=S8(e.mesh),o=_8.has(`${e.mesh}_LOD`)?`${e.mesh}_LOD`:``,s=e.mesh.includes(`Container`)?l5[t.int(0,l5.length-1)]:null;return{m:i,s:a.boundingSphere.clone().applyMatrix4(i),id:.05+n*.6180339%.9,tint:s?[s.r,s.g,s.b,.72]:[0,0,0,0],near:this.batch(e.mesh,r.get(e.mesh)),far:o?this.batch(o,r.get(e.mesh)):null}});let a=e.stage.tilesPerSide,o=new yc(e.stage.tiles,a,a,O,u);o.minFilter=o.magFilter=i,o.unpackAlignment=1,o.needsUpdate=!0,this.floor&&(this.scene.remove(this.floor),this.floor.geometry.dispose()),this.floor=new ac(d5(e.stage),ax(this.tiles,o,a,f5(e.stage),104,e.stage.theme)),this.floor.frustumCulled=!1,this.scene.add(this.floor);for(let e of this.beams)this.scene.remove(e);this.beams=e.things.map(e=>{let t=u6[e.kind],n=e.kind===`Lift`,r=new ac(h5,_5(t.color,n?.55:.4));return r.visible=t.beacon>0,r.position.set(e.pos.x,e.pos.y,e.pos.z),r.scale.set(n?.5:.13,Math.max(1,t.beacon),n?.5:.13),this.scene.add(r),r}),this.ring.position.set(e.stage.lift.x,e.stage.lift.y+.8,e.stage.lift.z),this.drawShadow(e)}drawShadow(e){let t=96*1.12,n=new tp(-107.52000000000001,t,t,-107.52000000000001,1,400);n.position.copy(Q.uSun.value).multiplyScalar(200),n.lookAt(0,0,0),n.updateMatrixWorld(),this.fill(e,null,new z),this.floor&&(this.floor.visible=!1),this.beams.forEach(e=>{e.visible=!1});let r=this.ring.visible;this.ring.visible=!1,this.scene.overrideMaterial=rx,this.r.setRenderTarget(this.shadow),this.r.clear(),this.r.render(this.scene,n),this.r.setRenderTarget(null),this.scene.overrideMaterial=null,this.floor&&(this.floor.visible=!0),this.ring.visible=r,Q.uShadow.value=this.shadow.depthTexture,Q.uShadowTexel.value=1/this.shadow.width,Q.uShadowMat.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Q.uShadowOn.value=1}fill(e,t,n){for(let e of this.batches.values())e.begin();for(let e of this.statics){if(t&&!t.intersectsSphere(e.s))continue;let r=e.s.center.distanceTo(n)-e.s.radius;(e.far&&r>9+e.s.radius*4?e.far:e.near).push(e.m.elements,e.id,...e.tint)}let r=Q.uTime.value;e.things.forEach((t,i)=>{if(!t.mesh&&t.kind!==`Lift`)return;let a=t.pos.x,o=t.pos.z,s=.1+i*.377%.8;if(t.kind===`Lift`){this.lazy(`SM_Stage_ExitLift_Lamps`).push(w8(a,t.pos.y,o,0,1,p5).elements,.42,0,0,0,0,e.lift===`charging`?.8*Math.abs(Math.sin(r*4)):e.lift===`ready`?1:.1);return}let c=Math.hypot(a-n.x,o-n.z)<26,l=e.focus===t,u=t.used?Math.min(1,t.usedAge*4):0,d=l?.03*Math.sin(r*6):0;w8(a,t.pos.y+t.meshY*t.scale-.35*u+d,o,t.yaw,t.scale*(1+(l?.03:0)),p5),u&&p5.multiply(m5.makeRotationX(.14*u));let f=c||!_8.has(`${t.mesh}_LOD`)?t.mesh:`${t.mesh}_LOD`;this.lazy(f).push(p5.elements,s,.12,.11,.1,u*.55,t.used?0:.4+.4*Math.sin(r*3+i),0,l?.8:0)});for(let e of this.batches.values())e.end()}lazy(e){let t=this.batches.get(e);if(t&&t.max>60)return t;let n=this.batch(e,60);return t||n.begin(),n}update(e,t){for(this.built!==e.stage&&this.build(e),this.frustum.setFromProjectionMatrix(this.pv.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.fill(e,this.frustum,t.position);this.beams.length<e.things.length;){let t=e.things[this.beams.length],n=new ac(h5,_5(u6[t.kind].color,.6));n.position.set(t.pos.x,t.pos.y,t.pos.z),n.scale.set(.3,u6[t.kind].beacon,.3),this.scene.add(n),this.beams.push(n)}e.things.forEach((e,n)=>{this.beams[n].visible=!e.used&&u6[e.kind].beacon>0&&Math.hypot(e.pos.x-t.position.x,e.pos.z-t.position.z)>1.5}),this.ring.visible=e.lift===`charging`}dispose(){this.shadow.dispose(),this.tiles.dispose()}};function d5(e){let{n:t,h:n}=e.terrain,r=t*t,i=new Float32Array((r+8)*3),a=new Float32Array((r+8)*3),o=[];for(let e=0,r=0;e<t;e++)for(let s=0;s<t;s++,r++){i.set([s*T4-104,n[r],e*T4-104],r*3);let c=n[r+ +(s<t-1)]-n[r-+!!s],l=n[r+(e<t-1?t:0)]-n[r-(e?t:0)],u=Math.hypot(c,2*T4,l);a.set([-c/u,2*T4/u,-l/u],r*3),s<t-1&&e<t-1&&o.push(r,r+t,r+1,r+1,r+t,r+t+1)}[103.5,450].forEach((e,t)=>[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([n,o],s)=>{i.set([n*e,-.15,o*e],(r+t*4+s)*3),a.set([0,1,0],(r+t*4+s)*3)}));for(let e=0;e<4;e++){let t=r+e,n=r+(e+1)%4;o.push(t,n,t+4,n,n+4,t+4)}return new To().setAttribute(`position`,new so(i,3)).setAttribute(`normal`,new so(a,3)).setIndex(o)}function f5(e){let t=new Uint8Array(131072);for(let n=0,r=0;n<256;n++)for(let i=0;i<256;i++){let a=((i+.5)/256-.5)*2*104,o=((n+.5)/256-.5)*2*104;t[r++]=255*e.soil(a,o),t[r++]=255*Math.min(1,Math.max(0,(e.molten(a,o)+4)/8))}let n=new yc(t,256,256,k,u);return n.minFilter=n.magFilter=s,n.unpackAlignment=2,n.needsUpdate=!0,n}var p5=new V,m5=new V,h5=new du(1,1,1,10,1,!0).translate(0,.5,0),g5=new Map;function _5(e,t){let n=e+t,r=g5.get(n);return r||(r=new Su({glslVersion:Ct,...cx,side:2,uniforms:{uTime:Q.uTime,uC:{value:new H().setStyle(e,``)},uA:{value:t}},vertexShader:`out float vY; out float vF; void main() { vY = uv.y; vec4 w = modelMatrix * vec4(position, 1.0); vec3 n = normalize(vec3(position.x, 0.0, position.z)); vF = abs(dot(n, normalize(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float;
${lx}in float vY; in float vF; uniform vec3 uC; uniform float uA, uTime;
void main() { float core = smoothstep(0.55, 0.6, vF); emit(mix(uC, vec3(1.0, 0.98, 0.9), core * 0.6), uA * (0.35 + 0.65 * core) * pow(1.0 - vY, 1.2)); }`}),g5.set(n,r)),r}function v5(e){let t=[],n=(e,n,r,i,a,o=1)=>t.push({mesh:`SM_${e}`,x:n,y:r,z:i,yaw:a,scale:o}),r=[`peaks`,`crane`,`tanks`,`backdrop`,`boxes`,`peaks`,`smelter`,`backdrop`,`tanks`,`crane`,`peaks`,`boxes`];for(let t=0;t<54;t++){let i=t/54*Math.PI*2+e.range(-.04,.04),a=96+e.range(18,82),o=Math.cos(i)*a,s=Math.sin(i)*a,c=(t,n)=>[o+e.range(-t,t),s+e.range(-n,n)];switch(r[t%r.length]){case`crane`:n(`Stage_Landmark_Crane`,o,0,s,e.range(0,6.3),e.range(1.3,2.1));break;case`smelter`:n(`Stage_Smelter`,o,0,s,e.range(0,6.3),e.range(1.1,1.7));break;case`backdrop`:n(`Stage_Backdrop_${e.bool()?`A`:`B`}`,o,0,s,i+Math.PI+e.range(-.4,.4),e.range(1,1.5));break;case`tanks`:for(let t=0;t<3;t++){let[t,r]=c(12,12);n(`Stage_TankTall`,t,0,r,e.range(0,6.3),e.range(1.6,3.2))}break;case`peaks`:for(let t=0;t<3;t++){let[r,i]=c(14,14);n(`Stage_SlagSpire_${`BCC`[t]}`,r,0,i,e.range(0,6.3),e.range(1.8,3.2))}break;default:{let t=e.range(0,6.3),r=e.range(1.6,2.2);for(let i=0,a=e.int(2,4);i<a;i++)n(`Arena_Cover_Container`,o+e.range(-.8,.8),2.59*r*i,s+e.range(-.8,.8),t+e.range(-.15,.15),r)}}}return t}var y5=52,b5={low:{samples:0,shadow:2048,ratio:.8},medium:{samples:4,shadow:4096,ratio:1},high:{samples:4,shadow:4096,ratio:1.25}},x5=matchMedia(`(pointer: coarse)`).matches?`low`:`medium`,S5=Math.min(screen.width,screen.height)<600?1.9:1,C5=[{fog:`#e89a3c`,top:`#8c4a24`,sun:`#fff2d6`,shade:`#6a6f8c`},{fog:`#8fb0a0`,top:`#2c5c66`,sun:`#f4f2da`,shade:`#5c6c8c`},{fog:`#d8603a`,top:`#4a1c28`,sun:`#ffd8a8`,shade:`#6c5a86`},{fog:`#c9b27a`,top:`#5a6470`,sun:`#ffffff`,shade:`#70748c`}],w5=class{canvas;gl;camera=new Cf(60,1,.08,700);fx;hub;post;stage;actors;handMat=nx({hand:!0});gunView;handCam=new Cf(y5,1,.02,10);game=null;level;scale=1;samples;times=[];window=0;shakeAmount=0;buzz=0;tired=0;hurtAmount=0;hurtDir=null;slow=0;speed=0;sway={x:0,y:0,yaw:0,pitch:0};mood=-1;constructor(e,t){this.canvas=e,this.gl=new iv({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1}),this.gl.autoClear=!1,this.gl.info.autoReset=!1,this.level=n2.quality===`auto`?x5:n2.quality;let n=b5[this.level];this.samples=n.samples,this.post=new s5(n.samples),this.stage=new u5(this.gl,n.shadow),this.actors=new yx(this.stage.scene),this.fx=new e5(this.stage.scene,(e,t,n)=>this.game?.world.groundAt(e,t,n)??0),this.hub=new a5;let r=new ac(new To().setAttribute(`position`,new uo([-1,-1,0,3,-1,0,-1,3,0],3)),sx);r.frustumCulled=!1,r.renderOrder=-10,this.stage.scene.add(r),this.gunView=new r5(t,this.handMat),this.gunView.group.matrixAutoUpdate=!1,this.stage.scene.add(this.gunView.group),this.resize()}setGame(e){this.game=e,this.gunView.setGun(e.weapon.gun),this.fx.clear(),this.actors.clear(),this.mood=-1,this.hurtAmount=0}applyQuality(){let e=n2.quality===`auto`?x5:n2.quality;e!==this.level&&(this.level=e,this.scale=1,this.setSamples(b5[e].samples))}setSamples(e){this.samples=e,this.post.dispose(),this.post=new s5(e),this.resize()}resize(){let e=this.canvas.clientWidth||innerWidth,t=this.canvas.clientHeight||innerHeight,n=Math.min(devicePixelRatio,b5[this.level].ratio*S5)*this.scale;this.gl.setPixelRatio(1);let r=Math.max(320,Math.round(e*n)),i=Math.max(180,Math.round(t*n));this.gl.setSize(r,i,!1),this.post.resize(r,i),this.camera.aspect=this.handCam.aspect=e/t,this.handCam.updateProjectionMatrix(),Q.uPx.value=Math.max(.75,i/1080),this.post.final.uniforms.uWidth.value=Math.max(.8,i/1080*1.55*n2.outline)}shake(e,t=!1){t?(this.buzz=Math.max(this.buzz,Math.min(.45,e/(1+this.tired))),this.tired=Math.min(6,this.tired+e)):this.shakeAmount=Math.max(this.shakeAmount,Math.min(1,e))}hurt(e){this.hurtAmount=1;let t=this.game?.player;if(!e||!t){this.hurtDir=null;return}let n=e.x-t.pos.x,r=e.z-t.pos.z,i=Math.hypot(n,r)||1,a=t.forward,o=t.right;this.hurtDir=[(n*o.x+r*o.z)/i,(n*a.x+r*a.z)/i]}tune(e){if(n2.quality!==`auto`||document.hidden||e>1e3||(this.times.push(e),this.window+=e,this.times.length<50&&!(this.window>1500&&this.times.length>4)))return;let t=this.times.sort((e,t)=>e-t)[this.times.length>>1];if(this.window=0,this.times=[],t>21&&this.samples){this.setSamples(0);return}let n=t>21?Math.max(.45,this.scale*(t>45?.6:.85)):t<17.5&&this.scale<1?Math.min(1,this.scale*1.06):this.scale;Math.abs(n-this.scale)>.01&&(this.scale=n,this.resize())}render(e,t,n){this.gl.info.reset(),Q.uTime.value=t,Q.uHalftone.value=n2.halftone;let r=this.post.final.uniforms;r.uTime.value=t,r.uWidth.value=Math.max(.8,1.55*Q.uPx.value*n2.outline),this.hurtAmount=Math.max(0,this.hurtAmount-e*2.4);let i=this.game;if(n===`hub`||!i){r.uSpeed.value=r.uLow.value=r.uSlow.value=0,r.uHurt.value.set(0,0,0,0),this.gl.setRenderTarget(this.post.target),this.gl.setClearColor(854793,0),this.gl.clear(),this.hub.render(this.gl,this.camera,e),this.post.render(this.gl);return}this.setMood((i.stageNum-1)%C5.length);let a=i.player,o=a.eyePos;this.shakeAmount=Math.max(0,this.shakeAmount-e*2.6),this.buzz=Math.max(0,this.buzz-e*2.6),this.tired*=Math.exp(-e*1.2);let s=Math.max(this.shakeAmount,this.buzz)**2*.06*n2.shake,c=e=>(Math.sin(t*(61+e*7)+e*2.1)+Math.sin(t*(97-e*5)+e*4.7))*.5*s;this.camera.position.set(o.x+c(1)*.4,o.y+c(2)*.4+Math.sin(a.bob*2)*.018*a.bobAmount,o.z+c(3)*.4),this.camera.rotation.set(a.pitch+c(4)*.5,-a.yaw-Math.PI/2+c(5)*.5,a.roll+c(6),`YXZ`);let l=Math.tan(n2.fov*Math.PI/360)/(16/9),u=Math.atan(l)*360/Math.PI,d=Math.atan(l/a.zoom)*360/Math.PI;this.camera.fov=uv(u,d,a.aim)+a.fovKick*.8,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),Q.uEye.value.copy(this.camera.position),sx.uniforms.uInv.value.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse),this.stage.update(i,this.camera),this.actors.update(i,e,t,this.camera.position),this.fx.update(e,i),this.poseHand(i,e,t),this.slow=fv(this.slow,+(i.state===`crate`||i.state===`socket`),e,9),this.speed=fv(this.speed,K((a.speed-10.5)/14,0,1)*(1-a.aim),e,6),r.uSpeed.value=this.speed,r.uSlow.value=this.slow,r.uLow.value=a.health<a.maxHealth*.3?(.55+.45*Math.sin(t*5))*(1-a.health/(a.maxHealth*.3)):0,r.uHurt.value.set(this.hurtDir?.[0]??0,this.hurtDir?.[1]??0,this.hurtAmount*.8,+!!this.hurtDir),this.gl.setRenderTarget(this.post.target),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(this.stage.scene,this.camera),this.post.render(this.gl)}poseHand(e,t,n){let r=e.weapon,i=e.player,a=this.sway,o=Math.min(1,t*10),s=1+i.tier*.5,c=i.yaw-a.yaw;c=Math.atan2(Math.sin(c),Math.cos(c)),a.x+=(K(c*.5,-.06,.06)*s-a.x)*o,a.y+=(K((i.pitch-a.pitch)*.5,-.05,.05)*s-a.y)*o,a.yaw=i.yaw,a.pitch=i.pitch;let l=1-i.aim*.85,u=i.bobAmount*l*.012*s,d=r.loc.x-r.kick,f=r.loc.y+Math.sin(i.bob*2)*u-i.landDip*.4-a.y*l,p=r.loc.z+Math.sin(i.bob)*u-a.x*l,m=this.gunView.group;T5.makeTranslation(d,f,p).multiply(E5.makeRotationFromQuaternion(e7.set(...r.rot))),T5.multiply(E5.makeRotationZ(r.kick*1.6)).multiply(E5.makeScale(r.scale,r.scale,r.scale)).multiply(E5.makeTranslation(-r.center.x,-r.center.y,-r.center.z)),m.matrix.multiplyMatrices(i5,T5),m.visible=!r.scoped&&(e.state!==`ended`||!e.summary),this.gunView.update(t,{hideStack:r.hideStack,socket:e.state===`socket`?e.sockets[e.hoverSocket]??null:null,time:n});let h=this.handMat.uniforms;h.uClear.value=+(i.aim>.6&&!r.inspecting),h.uHandProj.value.copy(this.handCam.projectionMatrix),h.uHandWorld.value.setFromMatrix4(this.camera.matrixWorld),h.uEye0.value.copy(this.camera.position),h.uHandZ.value.copy(this.camera.matrixWorldInverse)}fromHand(e){let t=this.at.set(e.x,e.y,e.z).applyMatrix4(this.camera.matrixWorldInverse),n=Math.tan(this.camera.fov*Math.PI/360)/Math.tan(y5*Math.PI/360);return t.z>-.3?null:(t.x*=n,t.y*=n,t.applyMatrix4(this.camera.matrixWorld))}at=new z;setMood(e){if(this.mood===e)return;this.mood=e;let t=C5[e];Q.uFog.value.set(t.fog),sx.uniforms.uTop.value.set(t.top),Q.uSunTint.value.set(t.sun).multiplyScalar(1.08),Q.uShade.value.set(t.shade).multiplyScalar(2.6)}},T5=new V,E5=new V,e7=new Sn,t7=400,n7=260,r7=class{gl;post=null;out;scene=new ea;cam=new Cf(24,t7/n7,.01,20);mesh=new ac(void 0,nx());cache=new Map;constructor(e){this.gl=e;let t=new ac(new To().setAttribute(`position`,new uo([-1,-1,0,3,-1,0,-1,3,0],3)),new Su({glslVersion:Ct,depthTest:!1,depthWrite:!1,vertexShader:`void main() { gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:`precision highp float; layout(location = 0) out vec4 a; layout(location = 1) out vec4 b; void main() { vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / 11.0; float d = step(length(fract(q) - 0.5), 0.34 * (1.0 - gl_FragCoord.y / 330.0)); a = vec4(mix(vec3(0.30, 0.33, 0.36), vec3(0.24, 0.265, 0.29), d), 0.0); b = vec4(0.0); }`}));t.frustumCulled=this.mesh.frustumCulled=!1,t.renderOrder=-1,this.scene.add(t,this.mesh)}get(e){let t=this.cache.get(e);if(t)return t;this.post||(this.post=new s5(4),this.post.resize(t7,n7),this.post.final.uniforms.uWidth.value=1.5,this.out=new mr(t7,n7,{depthBuffer:!1}));let n=S8(e),r=n.boundingBox,i=r.getCenter(new z),a=r.getSize(new z).length()/2/Math.sin(this.cam.fov*Math.PI/360)*.92;this.mesh.geometry=n,this.cam.position.set(i.x+a*.42,i.y+a*.34,i.z+a*.84),this.cam.lookAt(i),this.cam.updateMatrixWorld();let o={on:Q.uShadowOn.value,px:Q.uPx.value,fog:Q.uFogRange.value.clone(),eye:Q.uEye.value.clone(),sun:Q.uSun.value.clone(),tint:Q.uSunTint.value.clone(),shade:Q.uShade.value.clone()};Q.uShadowOn.value=0,Q.uPx.value=.8,Q.uFogRange.value.set(400,900),Q.uEye.value.copy(this.cam.position),Q.uSun.value.set(.25,.75,.6).normalize(),Q.uSunTint.value.set(1.12,1.05,.95),Q.uShade.value.set(.5,.5,.62),this.gl.setRenderTarget(this.post.target),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(this.scene,this.cam),this.post.render(this.gl,this.out);let s=new Uint8Array(t7*n7*4),c=document.createElement(`canvas`),l=c.getContext(`2d`),u=l.createImageData(t7,n7);this.gl.readRenderTargetPixels(this.out,0,0,t7,n7,s),this.gl.setRenderTarget(null);for(let e=0;e<n7;e++)u.data.set(s.subarray((259-e)*t7*4,(n7-e)*t7*4),e*t7*4);c.width=t7,c.height=n7,l.putImageData(u,0,0),Q.uShadowOn.value=o.on,Q.uPx.value=o.px,Q.uFogRange.value.copy(o.fog),Q.uEye.value.copy(o.eye),Q.uSun.value.copy(o.sun),Q.uSunTint.value.copy(o.tint),Q.uShade.value.copy(o.shade);let d=c.toDataURL(`image/jpeg`,.88);return this.cache.set(e,d),d}};function $(e,t,...n){let[r,...i]=e.split(`.`),a=document.createElement(r);if(i.length&&(a.className=i.join(` `)),t instanceof Node||typeof t!=`object`||!t)n.unshift(t);else for(let[e,n]of Object.entries(t))e===`class`?a.className+=` ${n}`:e.startsWith(`on`)?a.addEventListener(e.slice(2),n):n!==void 0&&n!==!1&&a.setAttribute(e,n===!0?``:String(n));for(let e of n)e!=null&&e!==!1&&a.append(typeof e==`number`?String(e):e);return a}var i7=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,a7=[{keys:[`W`,`A`,`S`,`D`],text:`Move. Hold a direction and look around with the mouse.`,touch:`Drag on the left to move, and on the right to look around.`,done:e=>Math.hypot(e.player.pos.x-e.stage.start.x,e.player.pos.z-e.stage.start.z)>5},{keys:[`F`],text:`Open the green Supply Crate ahead. The first one is free.`,touch:`Walk up to the Supply Crate ahead and tap Open. The first one is free.`,done:e=>e.weapon.gun.parts.length>e.startParts||e.kills>8},{keys:[`Left click`],text:`Shoot whatever comes at you. Heads hurt more. Right click aims.`,touch:`Point at whatever comes at you. The gun fires by itself when it is on target.`,done:e=>e.kills>=3},{keys:[`Shift`],text:`Dash. It recharges by itself.`,touch:`Tap Dash to dodge. It recharges by itself.`,done:e=>e.player.dashes<e.player.maxDashes,skipAfter:25},{keys:[`Space`,`Space`],text:`Jump, then jump again in the air.`,touch:`Tap Jump, then tap it again in the air.`,done:e=>!e.player.grounded&&e.player.pos.y>e.world.floorAt(e.player.pos.x,e.player.pos.z)+1.7,skipAfter:25},{keys:[`C`],text:`Slide at speed. Jump out of a slide to keep the speed.`,touch:`Hold Slide while running. Slopes make you faster.`,done:e=>e.player.sliding,skipAfter:25},{keys:[],text:`Enemies drop scrap. Spend it at the green beams to bolt on more parts.`,done:e=>e.weapon.gun.parts.length>=e.startParts+2||e.lift!==`idle`},{keys:[],text:`Run along the curved walls to wall-run. Space kicks off.`,touch:`Jump at a curved wall and keep moving to run along it. Jump again to kick off.`,done:e=>e.player.wallTotal>.4,skipAfter:30},{keys:[],text:`Test Intensity climbs with time. When the gun feels ready, find the tall yellow beam and start the test.`,done:e=>e.lift!==`idle`}],o7=class{root=$(`div.note.off`);i=0;age=0;pause=0;active=!1;reset(e){this.active=e,this.i=0,this.age=0,this.pause=1,this.root.classList.add(`off`)}update(e,t){if(!this.active||e.showcase||e.state!==`play`){this.root.classList.add(`off`);return}if(this.pause>0){(this.pause-=t)<=0&&this.render();return}this.root.classList.remove(`off`);let n=a7[this.i];this.age+=t,(n.done(e,this.age)||n.skipAfter&&this.age>n.skipAfter)&&(this.i++,this.age=0,this.pause=.7,this.root.classList.add(`off`),this.i>=a7.length&&(this.active=!1,Y.tutorial=!0,o2()))}render(){let e=a7[this.i],t=document.body.classList.contains(`touching`);this.root.replaceChildren(...t?[]:e.keys.map(e=>$(`kbd`,e)),$(`span`,t?e.touch??e.text:e.text))}},s7=`#15130f`,c7=176,l7=46,u7=4,d7=class{set;last;constructor(e){this.set=e}to(e){e!==this.last&&(this.last=e,this.set(e))}},f7=e=>new d7(t=>{e.textContent=t}),p7=e=>new d7(t=>{e.style.transform=`scaleX(${t})`}),m7=e=>new d7(t=>{e.classList.toggle(`off`,!t)}),h7=class{root=$(`div.hud`);tutorial=new o7;canvas=$(`canvas.overlay`);map=$(`canvas.map`,{width:352,height:352});mapStatic=document.createElement(`canvas`);mapVersion=-1;mapAge=9;f={};banners=$(`div.banners`);queue=[];live=[];tags=$(`div.tags`);mods=$(`div.rigmods`);dashes=$(`div.dashes`);segs=[];constructor(){let e=this.f,t=(t,n,r)=>{let i=$(t);return i.className=n,e[r]=f7(i),i},n=$(`i.needle`);e.needle=new d7(e=>{n.style.left=`${e*100}%`}),this.segs=l6.map(e=>$(`span`,e));let r=$(`i`),i=$(`div.test.off`,t(`div`,`test-title`,`testTitle`),$(`div.bar.lift`,r),t(`div`,`warn`,`testWarn`));e.test=p7(r),e.testOn=m7(i);let a=$(`i`),o=$(`div.boss.off`,$(`div.boss-name`,`THE INSPECTOR`),$(`div.bar.bossbar`,a));e.boss=p7(a),e.bossOn=m7(o);let s=$(`div.top`,$(`div.plate`,t(`span`,``,`stage`),t(`b`,`clock`,`time`),t(`span`,``,`kills`)),$(`div.gauge`,{title:`Test Intensity`},...this.segs,n),i,o,this.banners),c=$(`div.left`,$(`div.scrap`,t(`b`,``,`scrap`),$(`span`,`SCRAP`)),t(`div`,`tokens`,`tokens`),t(`div`,`goal`,`goal`)),l=$(`div.mapbox`,this.map);e.map=m7(l);let u=$(`div.right`,l,this.mods),d=$(`i`),f=$(`i.lag`),p=$(`i.shield`);e.hp=p7(d),e.lag=p7(f),e.shield=p7(p);let m=$(`div.you`,this.tags,this.dashes,$(`div.bar.hp`,f,d,p,t(`b`,``,`hpText`)),t(`div`,`speed`,`speed`)),h=$(`i`);e.bulk=p7(h);let g=t(`span`,`gren`,`grenade`),_=$(`div.gun`,t(`div`,`gunname`,`name`),$(`div.ammo`,t(`b`,``,`ammo`),t(`span`,``,`mag`)),t(`div`,`gunstats`,`stats`),g,$(`div.bulk`,$(`div.bar.bulkbar`,h),t(`span`,``,`tier`)));e.reload=new d7(e=>{_.classList.toggle(`reloading`,e)});let v=$(`div.prompt.off`,$(`kbd`,`F`),t(`span`,``,`prompt`),t(`b`,``,`cost`));e.promptOn=m7(v),e.afford=new d7(e=>{v.classList.toggle(`poor`,!e)}),e.picking=new d7(e=>{this.root.classList.toggle(`picking`,e)});let y=$(`div.fps`);e.fps=f7(y),this.root.append(this.canvas,s,c,u,m,_,v,this.tutorial.root,y),this.dashes.append($(`i`))}resize(){let e=Math.min(devicePixelRatio,1.5);this.canvas.width=innerWidth*e,this.canvas.height=innerHeight*e}reset(){this.queue=[];for(let e of this.live)e.e.remove();this.live=[],this.mapVersion=-1,this.tutorial.reset(!Y.tutorial)}banner(e,t=`#f4efe2`,n=2.5){this.queue.some(t=>t.text===e)||this.live.some(t=>t.e.textContent===e&&t.left>n*.5)||(this.queue.push({text:e,color:t,time:n}),this.queue.length>5&&this.queue.shift())}lagHp=1;lastTags=``;lastMods=``;lastDash=``;update(e,t,n,r){let i=this.f,a=e.player,o=e.weapon,s=o.gun.stats;i.stage.to(e.showcase?`OVERKILL MODE ${e.stageNum}`:`STAGE ${e.stageNum}`),i.time.to(i7(e.time)),i.kills.to(`${e.kills} KILL${e.kills===1?``:`S`}`);let c=e.intensity;i.needle.to(Math.round(K(c/6,0,.995)*1e3)/1e3),this.segs.forEach((e,t)=>e.classList.toggle(`on`,Math.min(5,Math.floor(c))===t)),i.scrap.to(String(e.scrap)),i.tokens.to(e.rerolls?`${e.rerolls} reroll${e.rerolls>1?`s`:``}`:``);let l=e.stage.lift,u=Math.hypot(l.x-a.pos.x,l.z-a.pos.z);i.goal.to(e.lift===`charging`?`Hold the zone. ${e.boss&&!e.boss.dead?`Beat the Inspector.`:``}`:e.lift===`ready`?e.stageNum>=3?`Final Assembly, or ride on`:`Step onto the Exit Lift`:`Exit Lift ${Math.round(u)} m`),i.testOn.to(e.lift!==`idle`),i.test.to(Math.round(e.liftCharge*200)/200),i.testTitle.to(e.lift===`ready`?`CERTIFIED`:`CERTIFICATION TEST ${Math.floor(e.liftCharge*100)}%`),i.testWarn.to(e.lift===`charging`&&u>a6.radius?`Outside the zone: the lift stopped charging`:e.lift===`charging`&&e.liftCharge>=1?`Beat the Inspector to unlock the lift`:``),i.bossOn.to(!!e.boss&&!e.boss.dead),e.boss&&i.boss.to(Math.max(0,Math.round(e.boss.hp/e.boss.maxHp*200)/200));let d=K(a.health/a.maxHealth,0,1);this.lagHp=d>this.lagHp?d:Math.max(d,this.lagHp-t*.5),i.hp.to(Math.round(d*200)/200),i.lag.to(Math.round(this.lagHp*200)/200),i.shield.to(Math.round(K(a.shield/a.maxHealth,0,1)*200)/200),i.hpText.to(`${Math.max(0,Math.ceil(a.health))}${a.shield>=1?` +${Math.round(a.shield)}`:``}`),i.speed.to(`${a.speed.toFixed(0)} m/s`);let f=`${a.dashes}/${a.maxDashes}/${Math.round(a.dashCharge*20)}`;if(f!==this.lastDash){for(this.lastDash=f;this.dashes.children.length<a.maxDashes;)this.dashes.append($(`i`));[...this.dashes.children].forEach((e,t)=>e.style.setProperty(`--v`,String(t<a.dashes?1:t===a.dashes?a.dashCharge:0)))}let p=o.reloading&&s.flags.has(`beltFeed`);i.ammo.to(p?`HOT`:String(o.ammo)),i.mag.to(p?``:`/ ${s.magSize}`),i.reload.to(o.reloading),i.name.to(o.gun.name),i.stats.to([`${(s.damage*s.damageMult).toFixed(0)}${s.pellets>1?` x${s.pellets}`:``} dmg`,`${s.fireRate.toFixed(1)}/s`,s.barrels>1&&`${s.barrels} barrels`,`${Math.round(s.critChance*100)}% crit`,s.ricochets&&`${s.ricochets} bounce`,s.splits&&`${s.splits} split`,o.streak>1&&s.route===`Autorifle`&&`streak +${Math.min(30,o.streak*2)}%`].filter(Boolean).join(`  `)),i.grenade.to(s.flags.has(`grenade`)?o.grenadeCd>0?`Grenade ${Math.ceil(o.grenadeCd)}`:`Grenade: Q`:``),i.bulk.to(Math.round(K(s.bulk/100,0,1)*100)/100),i.tier.to(`${sy[s.tier].name}  ${s.bulk} bulk`);let m=e.prompt();i.promptOn.to(!!m),m&&(i.prompt.to(m.text),i.cost.to(m.cost>0?`${m.cost} scrap`:m.cost===0&&e.focus?.free?`free`:``),i.afford.to(m.afford)),i.fps.to(n2.showFps?`${r.toFixed(0)} fps`:``),i.picking.to(e.state!==`play`),this.updateTags(e),this.updateMods(e),this.updateBanners(t),this.tutorial.update(e,t),this.draw(e,n),i.map.to(n2.minimap),n2.minimap&&(this.mapAge+=t)>.033&&(this.mapAge=0,this.drawMap(e))}updateTags(e){let t=e.weapon.gun,n=`${t.version}`;if(n===this.lastTags)return;this.lastTags=n;let r=oy.filter(e=>t.tagCounts[e]>=2&&ay[e].bonus).map(e=>$(`div.tag.lit`,{style:`--c:${ay[e].color}`},$(`b`,`${e} ${t.tagCounts[e]}`),$(`span`,ay[e].bonus))),i=oy.filter(e=>t.tagCounts[e]===1&&ay[e].bonus);i.length&&r.push($(`div.singles`,...i.map(e=>$(`div.tag`,{style:`--c:${ay[e].color}`},`${e} 1`))));let a=t.stats;a.routeSet&&r.unshift($(`div.tag.lit`,{style:`--c:#ffc21a`},$(`b`,`${a.route} set`),$(`span`,fy[a.route])));for(let[e,n,i]of[[t.firingSquad,`Firing Squad`,`barrels fire in sequence`],[t.daisyChain,`Daisy Chain`,`empty every mag, then reload`],[t.ricochetStorm,`Ricochet Storm`,`fragments bounce`]])e&&r.unshift($(`div.tag.lit`,{style:`--c:#5dff7a`},$(`b`,n),$(`span`,i)));this.tags.replaceChildren(...r)}updateMods(e){let t=e.player.mods.join();t!==this.lastMods&&(this.lastMods=t,this.mods.replaceChildren(...ov.flatMap((t,n)=>e.player.mods[n]?[$(`div.mod`,{title:`${t.name}: ${t.effect}`,style:`--c:${av[t.rarity]}`},$(`img`,{src:cv(t.name),alt:t.name}),e.player.mods[n]>1&&$(`b`,`${e.player.mods[n]}`))]:[])))}updateBanners(e){for(let t of this.live)t.left-=e,t.left<.25&&t.e.classList.add(`out`),t.left<0&&t.e.remove();if(this.live=this.live.filter(e=>e.left>0),this.live.length<2&&this.queue.length){let e=this.queue.shift(),[t,...n]=e.text.split(/: | - /),r=$(`div.banner`,{style:`--c:${e.color}`},$(`b`,t),n.length>0&&$(`span`,n.join(`: `)));this.banners.append(r),this.live.push({e:r,left:e.time})}}draw(e,t){let n=this.canvas,r=n.getContext(`2d`),i=n.width/innerWidth,a=innerWidth,o=innerHeight,s=a/2,c=o/2,l=e.player,u=e.weapon;if(r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,a,o),e.state===`ended`)return;r.lineCap=`butt`;let d=(e,t,n=2,i=3)=>{r.beginPath(),e(),r.strokeStyle=s7,r.lineWidth=n+i,r.stroke(),r.strokeStyle=t,r.lineWidth=n,r.stroke()};for(let n of e.enemies.list){let e=Math.hypot(n.pos.x-l.pos.x,n.pos.z-l.pos.z);if(!n.boss&&e<60&&(n.sinceHit<3||n.elite)&&n.hp<n.maxHp+ +!!n.elite){let i=t(n.pos.x,n.pos.y+n.height+.35,n.pos.z);if(i.front){let t=K(n.scale*520/e,26,90),a=K(60/e,4,7);r.fillStyle=s7,r.fillRect(i.x-t/2-2,i.y-a-2,t+4,a+4),r.fillStyle=n.elite?`#ffb300`:`#d23a22`,r.fillRect(i.x-t/2,i.y-a,t*K(n.hp/n.maxHp,0,1),a),n.elite&&e<30&&(r.font=`700 13px "Barlow Condensed"`,r.textAlign=`center`,r.lineWidth=3,r.strokeStyle=s7,r.strokeText(`ELITE`,i.x,i.y-a-6),r.fillText(`ELITE`,i.x,i.y-a-6))}}if(n.threatening&&e<45){let e=t(n.pos.x,n.pos.y+n.height/2,n.pos.z);if(!e.front||e.x<0||e.x>a||e.y<0||e.y>o){let e=l.forward,t=l.right,i=n.pos.x-l.pos.x,u=n.pos.z-l.pos.z,d=Math.atan2(i*t.x+u*t.z,i*e.x+u*e.z),f=Math.min(a,o)*.32;r.save(),r.translate(s+Math.sin(d)*f,c-Math.cos(d)*f),r.rotate(d),r.beginPath(),r.moveTo(0,-13),r.lineTo(11,9),r.lineTo(0,3),r.lineTo(-11,9),r.closePath(),r.fillStyle=`#ff4a26`,r.strokeStyle=s7,r.lineWidth=3,r.stroke(),r.fill(),r.restore()}}}if(e.liftFound||e.time>60){let n=e.stage.lift,i=t(n.x,n.y+4,n.z);if(i.front&&i.x>0&&i.x<a){let e=K(i.y,90,o-60);r.save(),r.translate(i.x,e),r.rotate(Math.PI/4),r.fillStyle=`#ffc21a`,r.strokeStyle=s7,r.lineWidth=3,r.strokeRect(-6,-6,12,12),r.fillRect(-6,-6,12,12),r.restore()}}if(e.state!==`play`)return;if(u.scoped){let e=o*.43;r.fillStyle=s7,r.beginPath(),r.rect(0,0,a,o),r.arc(s,c,e,0,Math.PI*2,!0),r.fill(),r.lineWidth=10,r.strokeStyle=`#4d535b`,r.beginPath(),r.arc(s,c,e+5,0,7),r.stroke(),r.lineWidth=2,r.strokeStyle=s7,r.beginPath();for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]])r.moveTo(s+t*14,c+n*14),r.lineTo(s+t*e,c+n*e);for(let t=1;t<6;t++)r.moveTo(s-8,c+t*e*.14),r.lineTo(s+8,c+t*e*.14);r.stroke()}let f=Math.tan(n2.fov*Math.PI/360)/(16/9),p=4+K(Math.tan(u.spread*Math.PI/180)/f*(o/2)*(1+l.aim*(l.zoom-1)),0,120),m=l.aim;if(m<.7)for(let[e,t]of[[1,0],[-1,0],[0,1],[0,-1]])d(()=>{r.moveTo(s+e*p,c+t*p),r.lineTo(s+e*(p+8),c+t*(p+8))},`#fffaf0`,2.5);if(r.beginPath(),r.arc(s,c,2.6,0,7),r.fillStyle=s7,r.fill(),r.beginPath(),r.arc(s,c,1.6,0,7),r.fillStyle=m>.7?`#ff3a1a`:`#fffaf0`,r.fill(),u.reloading?d(()=>r.arc(s,c,24,-Math.PI/2,-Math.PI/2+Math.PI*2*K(u.reloadProgress,0,1)),`#ffc21a`,3):u.ammo===0&&(r.font=`700 18px "Barlow Condensed"`,r.textAlign=`center`,r.fillStyle=`#ff6a4a`,r.strokeStyle=s7,r.lineWidth=4,r.strokeText(`R to reload`,s,c+48),r.fillText(`R to reload`,s,c+48)),e.hitMarker>0){let t=9+e.hitMarker*40,n=t+8;for(let[i,a]of[[1,1],[-1,1],[1,-1],[-1,-1]])d(()=>{r.moveTo(s+i*t,c+a*t),r.lineTo(s+i*n,c+a*n)},e.hitCrit?`#ff5a3a`:`#ffffff`,e.hitCrit?4:2.5)}}drawMap(e){if(this.mapVersion!==e.stageVersion){this.mapVersion=e.stageVersion;let t=this.mapStatic,n=208*u7,r=e.stage;t.width=t.height=n+40;let i=t.getContext(`2d`);i.fillStyle=s7,i.fillRect(0,0,n+40,n+40);let a=document.createElement(`canvas`),o=a.getContext(`2d`),s=o.createImageData(104,104);a.width=a.height=104;for(let e=0,t=0;e<104;e++)for(let n=0;n<104;n++,t+=4){let i=n*2-104+1,a=e*2-104+1;if(!r.inside(i,a,0))continue;let o=74+7*Math.round(r.terrain.at(i,a)/1.4),c=r.molten(i,a)>0;s.data.set(c?[255,120,20,255]:[o,o*.92,o*.78,255],t)}o.putImageData(s,0,0),i.drawImage(a,20,20,n,n);for(let t of[...e.world.solids].filter(t=>!t.wall&&t.y1>e.world.floorAt(t.cx,t.cz)+.4).sort((e,t)=>e.y1-t.y1)){i.save(),i.translate((t.cx+104)*u7+20,(t.cz+104)*u7+20),i.rotate(Math.atan2(t.sin,t.cos));let n=Math.min(1,(t.y1-e.world.floorAt(t.cx,t.cz))/9);i.fillStyle=t.kind===`ramp`?`#d0a030`:`hsl(38 ${20+n*20}% ${42+n*34}%)`,i.fillRect(-t.hx*u7,-t.hz*u7,t.hx*2*u7,t.hz*2*u7),i.restore()}}let t=this.map.getContext(`2d`),n=e.player,r=c7,i=r/l7;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,352,352),t.save(),t.beginPath(),t.arc(r,r,171,0,7),t.fillStyle=s7,t.fill(),t.clip(),t.translate(r,r),t.rotate(-n.yaw-Math.PI/2),t.scale(i,i),t.drawImage(this.mapStatic,-104-n.pos.x-20/u7,-104-n.pos.z-20/u7,this.mapStatic.width/u7,this.mapStatic.height/u7),e.lift===`charging`&&(t.beginPath(),t.arc(e.stage.lift.x-n.pos.x,e.stage.lift.z-n.pos.z,a6.radius,0,7),t.strokeStyle=`#ffc21a`,t.lineWidth=.8,t.stroke());let a=(e,n,r,i,a=!1)=>{let o=Math.hypot(e,n),s=l7*.9;if(o>s){if(!a)return;e*=s/o,n*=s/o}t.beginPath(),t.arc(e,n,r+.5,0,7),t.fillStyle=s7,t.fill(),t.beginPath(),t.arc(e,n,r,0,7),t.fillStyle=i,t.fill()};for(let t of e.things)!t.used&&t.kind!==`Lift`&&a(t.pos.x-n.pos.x,t.pos.z-n.pos.z,1.5,u6[t.kind].color,t.free||t.kind===`Final`);for(let t of e.enemies.list)a(t.pos.x-n.pos.x,t.pos.z-n.pos.z,t.boss?2.6:t.elite?1.9:1.3,t.elite?`#ffb300`:`#ff3a1e`,t.boss);a(e.stage.lift.x-n.pos.x,e.stage.lift.z-n.pos.z,2.4,`#ffc21a`,!0),t.restore(),t.beginPath(),t.moveTo(r,163),t.lineTo(185,185),t.lineTo(r,180),t.lineTo(167,185),t.closePath(),t.lineWidth=5,t.strokeStyle=s7,t.stroke(),t.fillStyle=`#fffaf0`,t.fill(),t.beginPath(),t.arc(r,r,171,0,7),t.lineWidth=8,t.strokeStyle=s7,t.stroke()}},g7=[`Bulk is a feature. Collapse is also a feature.`,`Please do not bolt the toaster to the toaster.`,`Reminder: the gun is not a hat. Please stop testing whether the gun is a hat.`,`Scrap is currency. Currency is scrap. Accounting is on fire.`,`Test subjects who return all parts receive a sticker. No test subject has received a sticker.`,`The Inspector is not angry. The Inspector is disappointed. And armed.`],_7=[[`W A S D`,`Move`],[`Mouse`,`Look`],[`Left click`,`Fire`],[`Right click`,`Aim`],[`R`,`Reload`],[`Space`,`Jump, again in the air, or off a wall`],[`Shift`,`Dash`],[`C`,`Crouch, or slide at speed`],[`F`,`Open and use things`],[`Q or middle click`,`Alt-fire (grenades)`],[`Hold G`,`Look at your gun`],[`Esc`,`Pause`]],v7=[[`Left thumb`,`Move`],[`Right thumb`,`Look`],[`Fire`,`Shoot, and drag to keep aiming. The gun also fires by itself when it is on target.`],[`Aim`,`Aim down the sights, tap again to stop`],[`Jump`,`Jump, again in the air, or off a wall`],[`Dash`,`Dash`],[`Slide`,`Hold to crouch, or to slide at speed`],[`Open`,`Appears next to things you can use`],[`Grenade`,`Appears once you have a grenade tube`]],y7=()=>document.body.classList.contains(`touching`),b7=[...oy.filter(e=>ay[e].bonus).map(e=>({key:`set:${e}`,name:`${e} x2`,desc:ay[e].bonus,hint:`Fit two ${e} parts`,color:ay[e].color})),...iy.map(e=>({key:`routeset:${e}`,name:`${e} set`,desc:fy[e],hint:`Fit two ${e} parts`,color:`#ffc21a`})),{key:`FiringSquad`,name:`Firing Squad`,desc:`Many barrels fire in sequence`,hint:`Too many barrels`,color:`#5dff7a`},{key:`DaisyChain`,name:`Daisy Chain`,desc:`Empty every mag, then one reload refills all and fires a free volley`,hint:`Magazines on magazines`,color:`#ffc21a`},{key:`RicochetStorm`,name:`Ricochet Storm`,desc:`Split fragments bounce too`,hint:`Splitting meets bouncing`,color:`#ff7ad0`}],x7=class{host;thumbs;root=$(`div.menus`);open=null;lot=0;constructor(e,t){this.host=e,this.thumbs=t}show(e,...t){this.open=e,this.root.className=`menus open ${e}`,this.root.replaceChildren(...t)}close(){this.open=null,this.root.className=`menus`,this.root.replaceChildren()}button(e,t,n=``){return $(`button`,{class:n,onclick:()=>{this.host.click(),t()}},e)}title(){this.host.offset(.55);let e=this.host,t=Y.blueprint.split(`:`).pop(),n=m4(),r=()=>this.bench();e.build(n,null);let i=[Y.heat?`Heat ${Y.heat}`:``,t?`Blueprint: ${t}`:``].filter(Boolean).join(`  /  `);this.show(`title`,$(`div.brand`,$(`h1`,`OVERKILL`),$(`p.strap`,`Start with a bare gun. Bolt on far too much.`)),$(`nav.main`,this.button(`Start run`,()=>e.play(!1),`go`),this.button(`Overkill mode`,()=>e.play(!0),`hot`),$(`p.hint`,`Overkill mode hands you a finished monster right away. No Parts Credit.`),$(`div.row`,this.button(`Starting build`,r),this.button(`Workshop`,()=>this.workshop())),$(`div.row`,this.button(`How to play`,()=>this.help(()=>this.title())),this.button(`Settings`,()=>this.settings(()=>this.title()))),$(`div.row.links`,this.button(`Catalog`,()=>this.catalog(),`plain`),this.button(`Records`,()=>this.stats(),`plain`),$(`span.wallet`,$(`b`,`${Y.credit}`),` credit`))),$(`p.lot`,`LOT: ${g7[this.lot++%g7.length]}`),$(`section.mybuild`,$(`h2`,`You start with`),$(`p.gunname`,n.name),$(`div.kit`,...n.parts.map(e=>{let t=J[e.def];return $(`figure`,{title:t.desc,style:`--c:${ay[t.tags[0]].color}`},$(`img`,{src:this.thumbs.get(t.mesh),alt:``}),$(`figcaption`,t.name))}),n.parts.length?null:$(`p`,`A bare pistol. Every crate shows an extra card while you keep it.`)),this.gunLine(n),i?$(`p.about`,i):null,$(`div.row`,this.button(`Change it (${c4()-l4(n)} of ${c4()} points free)`,r))))}panel(e,t,...n){this.host.offset(.95),this.show(`panelled`,$(`section.panel`,$(`header`,$(`h2`,e),this.button(`Back`,t,`back`)),...n.filter(e=>!!e)))}reframe(){let e=m4();h4(e),this.host.build(e,null)}gunLine(e){let t=e.stats;return $(`p.facts`,...[`${(t.damage*t.damageMult).toFixed(0)}${t.pellets>1?` x${t.pellets}`:``} damage`,`${t.fireRate.toFixed(1)} shots/s`,`${t.flags.has(`beltFeed`)?120:t.magSize} rounds`,t.barrels>1?`${t.barrels} barrels`:``,t.ricochets?`${t.ricochets} bounce`:``,`${Math.round(t.critChance*100)}% crit`,`${t.bulk} bulk`].filter(Boolean).map(e=>$(`span`,e)))}bench(e=m4(),t=0){let n=c4(),r=l4(e),i=$(`div.list.sockets`),a=t=>{t(),h4(e),this.bench(e,i.scrollTop)};this.host.build(e,null);for(let t of g4(e)){let n=`--d:${t.depth}`,r={onmouseenter:()=>this.host.build(e,t.part<0?t:null),onmouseleave:()=>this.host.build(e,null)};if(t.part<0){i.append($(`button.slot.empty`,{...r,style:n,onclick:()=>{this.host.click(),this.pickPart(e,t)}},$(`span.type`,t.type),$(`b`,`Add a part`)));continue}let o=e.def(t.part);i.append($(`div.slot`,{...r,style:`${n};--c:${ay[o.tags[0]].color}`},$(`img`,{src:this.thumbs.get(o.mesh),alt:``}),$(`div`,$(`span.type`,t.type),$(`b`,o.name),$(`p`,o.desc)),$(`span.pts`,`${s4(o)}`),this.button(`Swap`,()=>this.pickPart(e,t)),this.button(`Remove`,()=>a(()=>e.remove(t.part)))))}let o=[`Pistol`,...iy].map(t=>{let i=e.stats.route===t,o=f4(t),s=t!==`Pistol`&&e.stats.route===`Pistol`&&r+i4.frame>n;return $(`button`,{class:`tab ${i?`on`:``}`,disabled:!o||s&&!i,title:o?``:`Unlock it in the Workshop`,onclick:()=>{this.host.click(),a(()=>{for(let n=e.parts.length-1;n>=0;n--)e.parts[n]&&e.def(n).slot!==`Receiver`&&e.def(n).route&&e.def(n).route!==t&&e.remove(n);e.setRoute(t)})}},t===`Pistol`?`Pistol`:t,o?t===`Pistol`?null:$(`small`,` ${i4.frame} pts`):$(`small`,` ${f2.find(e=>e.route===t).cost} credit`))});this.panel(`Starting build`,()=>this.title(),$(`p.gunname`,e.name),$(`div.points`,$(`div.pips`,...Array.from({length:n},(e,t)=>$(`i`,{class:t<r?`on`:``}))),$(`b`,`${n-r}`),$(`span`,`of ${n} build points free`)),this.gunLine(e),$(`div.tabs`,...o),i,$(`p.about`,`Finish a run for ${i4.perRun} more points, or win one for ${i4.perRun+i4.perWin}, up to ${i4.max}. A bigger start makes the yard tougher from the first second: Test Intensity begins at ${(r*a4*100).toFixed(0)}% of a level.`),$(`div.row`,this.button(`Start run`,()=>this.host.play(!1),`go`),this.button(`Surprise me`,()=>a(()=>{for(;e.parts.length&&e.def(e.parts.length-1).slot!==`Receiver`;)e.remove(e.parts.length-1);_4(e)})),this.button(`Strip it`,()=>a(()=>{for(let t=e.parts.length-1;t>=0;t--)e.parts[t]&&e.def(t).slot!==`Receiver`&&e.remove(t)})))),i.scrollTop=t}pickPart(e,t){let n=c4()-l4(e)+(t.part>=0?s4(e.def(t.part)):0),r=$(`div.grid.choose`);this.host.build(e,t.part<0?t:null);let i=J.map((e,t)=>({d:e,i:t})).filter(({d:n})=>n.slot===t.type&&(!n.route||n.route===e.stats.route)),a={yes:0,find:1,workshop:2};for(let{d:o,i:s}of i.sort((e,t)=>a[d4(e.d)]-a[d4(t.d)]||s4(e.d)-s4(t.d))){let i=d4(o),a=s4(o),c=a>n,l=t.part>=0&&e.parts[t.part].def===s;r.append($(`button.tile`,{class:`${i===`yes`?``:`unknown`} ${l?`here`:``}`,disabled:i!==`yes`||c||l,style:`--c:${ay[o.tags[0]].color}`,onclick:()=>{this.host.click(),t.part>=0?e.swap(t.part,s):e.install(s,t),h4(e),this.bench(e)}},$(`img`,{src:this.thumbs.get(o.mesh),alt:``}),$(`b`,o.name),$(`p`,i===`find`?`Find it in a run first`:i===`workshop`?`Unlock it in the Workshop for ${o.price} credit`:l?`Fitted now`:o.desc),$(`span.pts`,{class:c&&i===`yes`?`over`:``},`${a} point${a>1?`s`:``}`)))}this.panel(`${t.type} part`,()=>this.bench(e),$(`p.about`,`${n} point${n===1?``:`s`} to spend here.`),r)}workshop(e=`Parts`,t=0){let n=[`Parts`,`Rig Mods`,`Frames`,`Blueprints`,`Heat`].map(t=>this.button(t,()=>this.workshop(t),t===e?`tab on`:`tab`)),r={Parts:`Unlocked parts join every supply crate from your next run on.`,"Rig Mods":`Unlocked Rig Mods can drop from lockers and crates.`,Frames:`Begin a run already converted. Pick one as your starting frame.`,Blueprints:`A blueprint is guaranteed in your first crate or locker. Pick one to bring.`,Heat:`Harder rules, one on top of the other. Win at your highest Heat to open the next.`}[e],i=$(`div.list`),a=()=>this.workshop(e,i.scrollTop);if(e===`Heat`)for(let e=0;e<=5;e++){let t=e>g2();i.append($(`div.item`,{class:`${t?`locked`:``} ${Y.heat===e?`on`:``}`,style:`--c:#ff5a3a`},$(`div`,$(`b`,`Heat ${e}`),$(`p`,t?`Win a run at Heat ${e-1} to unlock`:h2[e])),t?null:this.button(Y.heat===e?`Selected`:`Select`,()=>{Y.heat=e,o2(),a()},Y.heat===e?`on`:``)))}else{let t=t=>{if(e===`Frames`){let e=t.key.slice(6),n=Y.frame===e;return this.button(n?`Equipped`:`Equip`,()=>{Y.frame=n?`Pistol`:e,this.reframe(),a()},n?`on`:``)}if(e===`Blueprints`){let e=t.key.slice(10),n=Y.blueprint===e;return this.button(n?`Packed`:`Pack`,()=>{Y.blueprint=n?``:e,o2(),a()},n?`on`:``)}return $(`span.owned`,`Unlocked`)};e===`Frames`&&i.append($(`div.item`,{style:`--c:#f4efe2`,class:Y.frame===`Pistol`?`on`:``},$(`div`,$(`b`,`Test Frame`),$(`p`,`The bare pistol. Every crate shows an extra card while you keep it.`)),this.button(Y.frame===`Pistol`?`Equipped`:`Equip`,()=>{Y.frame=`Pistol`,this.reframe(),a()},Y.frame===`Pistol`?`on`:``)));for(let n of p2(e)){let e=c2(n.key),r=Y.credit<n.cost,o=J.find(e=>e.name===n.name),s=ov.find(e=>e.name===n.name),c=o?this.thumbs.get(o.mesh):s?cv(s.name):null;i.append($(`div.item`,{style:`--c:${n.color}`,class:e?`own`:``},c&&$(`img`,{src:c,alt:``,class:s?`icon`:``}),$(`div`,$(`b`,n.name),$(`p`,n.desc)),e?t(n):$(`button`,{class:r?`poor`:`buy`,disabled:r,onclick:()=>{m2(n)&&(this.host.click(),a())}},`${n.cost}`)))}}this.panel(`Workshop`,()=>this.title(),$(`div.credit`,$(`b`,`${Y.credit}`),$(`span`,`Parts Credit`)),$(`div.tabs`,...n),$(`p.about`,r),i),i.scrollTop=t}catalog(e=`Parts`){let t=[`Parts`,`Rig Mods`,`Synergies`].map(t=>this.button(t,()=>this.catalog(t),t===e?`tab on`:`tab`)),n=e=>Y.seen.includes(e),r=$(`div.grid`),i=0,a=0,o=(e,t,n,o,s,c=!1)=>{a++,e&&i++,r.append($(`div.tile`,{class:e?``:`unknown`,style:`--c:${o}`},s&&$(`img`,{src:s,alt:``,class:c?`icon`:``}),$(`b`,e?t:`???`),$(`p`,n)))};if(e===`Parts`)for(let e of J){let t=n(`Part:${e.name}`);o(t,e.name,t?e.desc:l2(e)?`Not found yet`:`Unlock it in the Workshop`,ay[e.tags[0]].color,this.thumbs.get(e.mesh))}if(e===`Rig Mods`)for(let e of ov){let t=n(`Mod:${e.name}`);o(t,e.name,t?e.effect:u2(e)?`Not found yet`:`Unlock it in the Workshop`,av[e.rarity],cv(e.name),!0)}if(e===`Synergies`)for(let e of b7){let t=n(`Synergy:${e.key}`);o(t,e.name,t?e.desc:e.hint,e.color)}this.panel(`Catalog`,()=>this.title(),$(`div.tabs`,...t,$(`span.count`,`${i} of ${a} found`)),r)}stats(){let e=[[`Runs`,`${Y.runs}`],[`Wins`,`${Y.wins}`],[`Best stage`,`${Y.bestStage}`],[`Longest run`,i7(Y.bestTime)],[`Kills`,`${Y.kills}`],[`Most kills in a run`,`${Y.mostKills}`],[`Highest Heat won`,Y.heatCleared<0?`none`:`${Y.heatCleared}`]],t=[[`FirstCertification`,`Pass a Certification Test`,`Kinetic Hoop`],[`ReachStage3`,`Reach stage 3`,`Lucky Coin`],[`WallRun10`,`Wall-run for 10 s in one run`,`Hard Light Wings`],[`Kills500`,`500 kills in one run`,`Second Wind`]],n=this.button(`Erase progress`,()=>{n.replaceWith($(`span.sure`,`Erase all credit, unlocks and records? `,this.button(`Erase`,()=>{s2(),this.host.build(m4(),null),this.stats()},`danger`),this.button(`Keep`,()=>this.stats())))},`plain`);this.panel(`Records`,()=>this.title(),$(`dl.stats`,...e.flatMap(([e,t])=>[$(`dt`,e),$(`dd`,t)])),$(`h3`,`Milestones`),$(`div.list.short`,...t.map(([e,t,n])=>$(`div.item`,{class:Y.milestones.includes(e)?`own`:``,style:`--c:#ffc21a`},$(`div`,$(`b`,t),$(`p`,`Unlocks ${n}`)),$(`span.owned`,Y.milestones.includes(e)?`Done`:``)))),$(`p`,n))}help(e){this.panel(`How to play`,e,$(`p.lead`,`Open crates, bolt parts onto your gun, then bolt parts onto those parts. Find the Exit Lift, survive the Certification Test, and ride on to a harder yard. After three stages you can finish at Final Assembly and win.`),$(`dl.keys`,...(y7()?v7:_7).flatMap(([e,t])=>[$(`dt`,$(`kbd`,e)),$(`dd`,t)])),$(`p`,`Two parts with the same tag switch on a bonus. Bulk makes you slower, but at 100 the gun hits harder and its recoil can throw you into the air.`),this.button(`Show the introduction again next run`,()=>{Y.tutorial=!1,o2(),e()},`plain`))}settings(e){let t=n2,n=()=>{r2(),this.host.settingsChanged()},r=(e,r,i,a,o,s,c=``)=>{let l=$(`output`,s(t[r])),u=$(`input`,{type:`range`,min:i,max:a,step:o,value:t[r],"aria-label":e,oninput:()=>{t[r]=Number(u.value),l.textContent=s(t[r]),n()}});return $(`label.set`,$(`span`,e,c?$(`small`,c):null),u,l)},i=(e,r)=>{let i=$(`input`,{type:`checkbox`,onchange:()=>{t[r]=i.checked,n()}});return i.checked=t[r],$(`label.set`,$(`span`,e),i)},a=e=>`${Math.round(e*100)}%`,o=e=>e.toFixed(2),s=$(`select`,{onchange:()=>{t.quality=s.value,n()}},...[`auto`,`low`,`medium`,`high`].map(e=>$(`option`,{value:e,selected:t.quality===e},e[0].toUpperCase()+e.slice(1))));this.panel(`Settings`,e,$(`div.sets`,...y7()?[r(`Look speed`,`touchLook`,.4,2.5,.05,o),i(`Fire by itself when on target`,`autoFire`),i(`Aim assist`,`aimAssist`),i(`Invert look`,`invertY`)]:[r(`Mouse sensitivity`,`sensitivity`,.1,6,.05,o,`Same scale as Counter-Strike and Apex`),r(`Aiming sensitivity`,`zoomRatio`,.3,2,.05,o),i(`Invert mouse`,`invertY`)],r(`Field of view`,`fov`,75,115,1,e=>`${e}°`),r(`Volume`,`master`,0,1,.05,a),r(`Music`,`music`,0,1,.05,a),r(`Effects`,`sfx`,0,1,.05,a),$(`label.set`,$(`span`,`Picture quality`,$(`small`,`Auto adjusts to your computer`)),s),r(`Ink outlines`,`outline`,.4,2,.1,a),r(`Halftone dots`,`halftone`,0,1,.1,a),r(`Screen shake`,`shake`,0,1,.1,a),i(`Minimap`,`minimap`),i(`Damage numbers`,`damageNumbers`),i(`Show frame rate`,`showFps`)),$(`div.row`,this.button(`Full screen`,()=>this.host.fullscreen()),this.button(`Reset to defaults`,()=>{Object.assign(t,t2),n(),this.settings(e)},`plain`)))}pause(e){let t=e.weapon.gun.stats;this.show(`paused`,$(`section.sheet`,$(`h2`,`Paused`),$(`p.gunname`,e.weapon.gun.name),$(`p`,`${e.weapon.gun.parts.length} parts, ${t.bulk} bulk, ${sy[t.tier].name.toLowerCase()}`),this.button(`Resume`,()=>this.host.resume(),`go`),this.button(`How to play`,()=>this.help(()=>this.pause(e))),this.button(`Settings`,()=>this.settings(()=>this.pause(e))),this.button(`Full screen`,()=>this.host.fullscreen()),this.button(`Quit to the workshop`,()=>this.host.quit(),`plain`)))}clickToPlay(){this.show(`resume`,$(`button.big`,{onclick:()=>this.host.resume()},y7()?`Tap to play`:`Click to play`,y7()?null:$(`small`,`The mouse aims. Esc lets it go.`)))}crate(e,t,n,r){let i=e.cards.map((n,r)=>this.card(e,n,r,t)),a=e.rerolls>0,o=a||e.scrap>=e.rerollCost;this.show(`crate`,$(`div.pick-head`,$(`h2`,e.fork?`Conversion Bench`:e.bigCrate?`Big Crate`:`Supply Crate`),$(`p`,e.fork?`Turn the pistol into something else, or keep it.`:e.picks?`Take another for ${e.anotherCost} scrap, or leave it. You have ${e.scrap}.`:`Bolt on one part.`)),$(`div.cards`,...i),$(`div.pick-foot`,$(`span`,y7()?`Tap a card. The yard keeps moving, slowly.`:`Click a card, or press its number. The yard keeps moving, slowly.`),e.picks?$(`button.go`,{onclick:r},$(`kbd`,`F`),`Leave the rest`):e.fork?null:$(`button`,{class:o?``:`poor`,disabled:!o,onclick:n},$(`kbd`,`R`),a?`Reroll (${e.rerolls} left)`:`Reroll for ${e.rerollCost} scrap`)))}card(e,t,n,r){let i={onclick:()=>r(n)},a=$(`kbd`,`${n+1}`);if(t.type===`skip`)return $(`button.card`,{...i,style:`--c:#f4efe2`},a,$(`div.art`,$(`img`,{src:this.thumbs.get(`SM_Pistol_Base`),alt:``})),$(`h3`,`Keep the pistol`),$(`p`,`Stay with the Test Frame. Every crate from now on offers an extra card.`));if(t.type===`mod`){let n=ov[t.mod],r=e.player.mods[t.mod];return $(`button.card.modcard`,{...i,style:`--c:${av[n.rarity]}`},a,$(`div.art`,$(`img`,{src:cv(n.name),alt:``})),$(`h3`,n.name),$(`p.kind`,`${n.rarity} Rig Mod`),$(`p`,n.effect),$(`p.foot`,r?`You have ${r}. They stack.`:`Worn by you, not the gun. Stacks.`))}let o=J[t.def],s=e.weapon.gun,c=s.freeSlots(o.slot).length,l=o.tags.filter(e=>s.tagCounts[e]===1&&ay[e].bonus).map(e=>$(`p.combo`,{style:`--c:${ay[e].color}`},`Completes ${e} x2: ${ay[e].bonus}`));return $(`button.card`,{...i,style:`--c:${ay[o.tags[0]].color}`},a,$(`div.art`,$(`img`,{src:this.thumbs.get(o.mesh),alt:``})),$(`h3`,o.name),$(`p.kind`,o.convertTo?`Converts the gun to ${o.convertTo}`:`${o.slot}${o.route?`, ${o.route} only`:``}`),$(`p`,o.desc),$(`div.chips`,...o.tags.map(e=>$(`span`,{style:`--c:${ay[e].color}`},e)),$(`span.bulk`,`${o.bulk>0?`+`:``}${o.bulk} bulk`)),...l,$(`p.foot`,o.convertTo?``:`${c} free socket${c===1?``:`s`}`))}sockets(e,t,n){let r=J[e.picked];this.show(`socket`,$(`section.sheet`,$(`h2`,`Bolt ${r.name} onto`),$(`p`,y7()?`Tap a socket.`:`Point at a socket to see it glow on the gun.`),$(`div.list`,...e.sockets.map((e,r)=>$(`button`,{onclick:()=>t(r),onmouseenter:()=>n(r)},r<9?$(`kbd`,`${r+1}`):null,e.path)))))}end(e){let t=e.summary,n=e.weapon,r=n.gun.stats,i=$(`p.finalname`,n.gun.name);this.show(`ended`,$(`section.sheet`,{class:t.won?`won`:`lost`},$(`h2`,t.won?`Test complete`:`Test subject terminated`),$(`p.lot`,t.won?`LOT: Configuration not approved. Proceeding anyway.`:`LOT: Please return your gun to the nearest bin.`),i,$(`dl.stats`,...[[`Stage`,`${e.stageNum}`],[`Time`,i7(e.time)],[`Kills`,`${e.kills}`],[`Damage`,Math.round(e.damageDealt).toLocaleString(`en`)],[`Parts`,`${n.gun.parts.length}`],[`Bulk`,`${r.bulk} (${sy[r.tier].name.toLowerCase()})`]].flatMap(([e,t])=>[$(`dt`,e),$(`dd`,t)])),t.showcase?$(`p`,`Overkill mode does not earn Parts Credit. A normal run does.`):$(`div.earned`,...t.lines.map(([e,t])=>$(`p`,$(`span`,e),$(`b`,`+${t}`))),$(`p.total`,$(`span`,`Parts Credit`),$(`b`,`+${t.total}`))),t.showcase?null:$(`p.combo`,{style:`--c:#5dff7a`},t.points?`+${t.points} build points for your starting build: ${c4()} in all`:`Your starting build has all ${c4()} points`),t.heatUnlocked?$(`p.combo`,{style:`--c:#ff5a3a`},`Heat ${t.heatUnlocked} unlocked`):null,$(`div.row`,this.button(`Again`,()=>this.host.play(t.showcase),`go`),t.showcase?null:this.button(`Change your start`,()=>{this.host.quit(),this.bench()}),this.button(t.showcase?`Main menu`:`Workshop`,()=>{this.host.quit(),t.showcase||this.workshop()}))))}},S7=58,C7=class{input;root=$(`div.touch.off`);move={x:0,y:0};onPause=()=>{};stick=$(`i.stick`,$(`i`));knob=this.stick.firstElementChild;stickId=-1;origin={x:0,y:0};use;nade;aim;constructor(e){this.input=e;let t=$(`div.zone.left-zone`,this.stick),n=$(`div.zone.right-zone`);t.addEventListener(`pointerdown`,e=>{this.stickId>=0||(e.preventDefault(),t.setPointerCapture(e.pointerId),this.stickId=e.pointerId,this.origin={x:e.clientX,y:e.clientY},this.stick.style.left=`${e.clientX}px`,this.stick.style.top=`${e.clientY}px`,this.stick.classList.add(`on`))}),t.addEventListener(`pointermove`,e=>{if(e.pointerId!==this.stickId)return;let t=e.clientX-this.origin.x,n=e.clientY-this.origin.y,r=Math.hypot(t,n);r>S7&&(this.origin.x+=t*(1-S7/r),this.origin.y+=n*(1-S7/r),this.stick.style.left=`${this.origin.x}px`,this.stick.style.top=`${this.origin.y}px`,t*=S7/r,n*=S7/r),this.knob.style.transform=`translate(${t}px, ${n}px)`,this.move=r<9?{x:0,y:0}:{x:t/S7,y:-n/S7}});let r=e=>{e.pointerId===this.stickId&&this.letGo()};t.addEventListener(`pointerup`,r),t.addEventListener(`pointercancel`,r),this.looks(n);let i=(t,n,r,i=!1)=>{let a=$(`button`,{class:`tb ${t}`,"aria-label":n},n);this.looks(a),a.addEventListener(`pointerdown`,()=>{a.classList.add(`down`),e.press(r),i||e.release(r)});for(let t of[`pointerup`,`pointercancel`])a.addEventListener(t,()=>{a.classList.remove(`down`),i&&e.release(r)});return a};this.aim=$(`button`,{class:`tb aim`,"aria-label":`Aim`},`Aim`),this.looks(this.aim),this.aim.addEventListener(`pointerdown`,()=>{e.held.has(`aim`)?e.release(`aim`):e.press(`aim`)}),this.use=i(`use off`,`Open`,`interact`),this.nade=i(`nade off`,`Grenade`,`alt`);let a=$(`button`,{class:`tb pause`,"aria-label":`Pause`},`II`);a.addEventListener(`click`,()=>this.onPause()),this.root.append(t,n,i(`fire`,`Fire`,`fire`,!0),i(`jump`,`Jump`,`jump`,!0),i(`dash`,`Dash`,`dash`),i(`slide`,`Slide`,`crouch`,!0),i(`reload`,`Reload`,`reload`),this.aim,this.nade,this.use,a),this.root.addEventListener(`contextmenu`,e=>e.preventDefault()),this.root.addEventListener(`touchstart`,e=>{e.cancelable&&!e.target.classList.contains(`pause`)&&e.preventDefault()},{passive:!1})}looks(e){let t=-1,n=0,r=0;e.addEventListener(`pointerdown`,i=>{t>=0||(i.preventDefault(),e.setPointerCapture(i.pointerId),t=i.pointerId,n=i.clientX,r=i.clientY)}),e.addEventListener(`pointermove`,e=>{e.pointerId===t&&(this.input.swipe(e.clientX-n,e.clientY-r),n=e.clientX,r=e.clientY)});let i=e=>{e.pointerId===t&&(t=-1)};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i)}letGo(){this.stickId=-1,this.move={x:0,y:0},this.knob.style.transform=``,this.stick.classList.remove(`on`)}update(e,t){let n=this.input.touch&&t&&!!e;this.root.classList.toggle(`off`,!n),!n||!e?this.stickId>=0&&this.letGo():(this.use.classList.toggle(`off`,!e.focus||!e.prompt()),this.nade.classList.toggle(`off`,!e.weapon.gun.stats.flags.has(`grenade`)),this.aim.classList.toggle(`down`,this.input.held.has(`aim`)))}},w7=e=>document.getElementById(e),T7=class{input;audio=new y2;hud=new h7;menus;touch;renderer;game=null;paused=!1;time=0;last=0;shown=`play`;endDelay=0;fps=60;hitStop=0;lastStop=-1;v=new z;out={sound:(e,t,n,r)=>{this.audio.play(e,t,n,r),e===`kill`&&this.game&&this.time-this.lastStop>.25&&(this.hitStop=Math.max(this.hitStop,.018),this.lastStop=this.time)},fx:(e,t,n)=>{let r=e===`muzzle`||e===`casing`?this.renderer.fromHand(t):t;r&&this.renderer.fx.spawn(e,r,n)},number:(e,t,n)=>{n2.damageNumbers&&this.renderer.fx.number(e,t,n)},banner:(e,t,n)=>this.hud.banner(e,t,n),shake:(e,t)=>{this.renderer.shake(e,t),e>=.9&&!t&&(this.hitStop=.09)},hurt:e=>this.renderer.hurt(e)};constructor(){let e=w7(`view`),t=new f6({...this.out});this.renderer=new w5(e,t.weapon.gun),this.input=new S2(e),this.menus=new x7({play:e=>this.play(e),resume:()=>this.resume(),quit:()=>this.quit(),click:()=>{this.audio.unlock(),this.audio.play(`ui`)},settingsChanged:()=>{this.audio.volumes(),this.renderer.applyQuality()},fullscreen:()=>{this.input.fullscreen(document.documentElement)},build:(e,t)=>{this.renderer.hub.show(e),this.renderer.hub.socket=t},offset:e=>{this.renderer.hub.offset=e}},new r7(this.renderer.gl)),this.touch=new C7(this.input),this.touch.onPause=()=>this.pause(),document.body.append(this.hud.root,this.touch.root,$(`div.turn`,`Turn your phone sideways for the full view`),this.menus.root),this.hud.root.classList.add(`off`),this.input.onPress=e=>this.press(e),this.input.onRelease=e=>{let t=this.game;t&&(e===`fire`&&(t.weapon.trigger=!1),e===`inspect`&&(t.weapon.inspecting=!1))},this.input.onDigit=e=>{this.game?.state===`crate`?this.choose(e-1):this.game?.state===`socket`&&this.chooseSocket(e-1)},this.input.onLockLost=()=>{this.game?.state===`play`&&this.pause()},addEventListener(`keydown`,e=>{let t=this.game;e.code===`KeyR`&&t?.state===`crate`&&!this.paused&&this.reroll(),e.code===`KeyF`&&t?.state===`crate`&&t.picks&&(t.leaveCrate(),this.sync(!0)),t&&t.state===`play`&&!e.repeat&&(e.code===`KeyP`||e.code===`Tab`||e.code===`Escape`&&!this.input.locked)&&(e.preventDefault(),this.paused?this.resume():this.pause())}),addEventListener(`resize`,()=>{this.renderer.resize(),this.hud.resize()}),document.addEventListener(`visibilitychange`,()=>{this.audio.suspend(document.hidden),document.hidden&&this.game?.state===`play`&&this.pause()}),this.hud.resize(),this.menus.title()}play(e){this.audio.unlock(),this.input.touch&&this.input.immerse(document.documentElement);let t=this.game=new f6(this.out);this.hud.reset(),this.hud.root.classList.remove(`off`),t.start({showcase:e}),this.renderer.setGame(t),this.shown=`play`,this.endDelay=0,this.menus.close(),this.resume()}pause(){!this.paused&&this.game&&(this.paused=!0,this.input.enabled=!1,this.input.clear(),this.input.unlock(),this.menus.pause(this.game))}resume(){this.paused=!1,this.menus.close(),this.audio.unlock(),this.input.enabled=!0,w7(`view`).focus(),this.input.lock().then(e=>{!e&&this.game?.state===`play`&&(this.paused=!0,this.input.enabled=!1,this.menus.clickToPlay())})}quit(){this.game=null,this.paused=!1,this.input.enabled=!1,this.input.unlock(),this.hud.root.classList.add(`off`),this.menus.title()}press(e){let t=this.game;if(t&&t.state===`play`&&!this.paused)switch(e){case`fire`:t.weapon.trigger=!0;break;case`jump`:t.player.jumpPressed();break;case`dash`:t.player.dash();break;case`reload`:t.weapon.reload();break;case`alt`:t.weapon.altFire();break;case`interact`:t.interact();break;case`inspect`:t.weapon.inspecting=!0}}choose(e){this.game?.chooseCard(e),this.sync(!0)}chooseSocket(e){this.game?.chooseSocket(e),this.sync(!0)}reroll(){this.game?.reroll()&&this.sync(!0)}sync(e=!1){let t=this.game;if(!t||t.state===this.shown&&!e)return;let n=this.shown;this.shown=t.state,t.state===`play`?n!==`play`&&this.resume():(this.input.enabled=!1,this.input.clear(),this.input.unlock(),t.state===`crate`?this.menus.crate(t,e=>this.choose(e),()=>this.reroll(),()=>{t.leaveCrate(),this.sync(!0)}):t.state===`socket`?this.menus.sockets(t,e=>this.chooseSocket(e),e=>{t.hoverSocket=e}):this.endDelay=t.summary?.won?.6:1.3)}frame=e=>{requestAnimationFrame(this.frame);let t=e-this.last;this.last=e,t>0&&(this.fps+=(1e3/t-this.fps)*.05),this.step(K(t/1e3,0,.1)),this.renderer.tune(t)};step(e){let t=this.game;if(this.time+=e,this.touch.update(t,!!t&&t.state===`play`&&!this.paused),!t)this.audio.tick(0,e),this.renderer.render(e,this.time,`hub`);else if(this.paused)this.renderer.render(0,this.time,`game`);else{let n=t.player,r=this.input,i=t.state===`play`,a=e=>i&&r.held.has(e),o=r.look(n.aim,n.zoom,e);i&&n.look(o.yaw,o.pitch);let s=this.touch.move;r.touch&&i&&this.assist(t,e),n.intent={forward:K(+a(`forward`)-a(`back`)+s.y,-1,1),right:K(+a(`right`)-a(`left`)+s.x,-1,1),jump:a(`jump`),crouch:a(`crouch`),aim:a(`aim`)&&!t.weapon.inspecting,fire:a(`fire`)};let c=t.state===`crate`||t.state===`socket`?.2:1;this.hitStop>0&&(this.hitStop-=e,c*=.15),t.update(e*c),this.sync(),this.endDelay>0&&(this.endDelay-=e)<=0&&this.menus.end(t),t.weapon.animate(e,this.time),this.audio.listen(n.pos.x,n.pos.z,n.yaw);let l=t.enemies.list.filter(e=>Math.hypot(e.pos.x-n.pos.x,e.pos.z-n.pos.z)<30).length;this.audio.tick(t.state===`ended`?.05:K(.2+l*.09+(t.lift===`charging`?.45:0),0,1),e),this.renderer.render(e*(t.state===`play`?c:.35),this.time,`game`),this.hud.update(t,e,this.project,this.fps)}}assist(e,t){let n=e.player,r=n.eyePos,i=bv(n.yaw,n.pitch),a=n2.aimAssist?.12:0,o=null,s=!1;for(let t of e.enemies.list){let c=t.center,l=c.x-r.x,u=c.y-r.y,d=c.z-r.z,f=Math.hypot(l,d),p=Math.hypot(f,u);if(p>55||p<.5)continue;let m=pv(Math.atan2(d,l)-n.yaw),h=Math.atan2(u,f)-n.pitch,g=Math.hypot(m*Math.cos(n.pitch),h);g-Math.atan(t.radius/p)>Math.max(a,.02)||!e.world.clear3(r,c)||(e4(r,i,60,t.pos,t.radius+.15,t.pos.y-.1,t.pos.y+t.height+.1)!==null&&(s=!0),n2.aimAssist&&g<a&&(a=g,o={yaw:m,pitch:h}))}if(o){let e=Math.min(1,t*3.2);n.yaw+=o.yaw*e,n.pitch+=o.pitch*e*.6}this.autoHold=s?.18:this.autoHold-t,n2.autoFire&&(e.weapon.trigger=this.autoHold>0||this.input.held.has(`fire`))}autoHold=0;project=(e,t,n)=>{let r=this.v.set(e,t,n).applyMatrix4(this.renderer.camera.matrixWorldInverse),i=r.z<-.1;return r.applyMatrix4(this.renderer.camera.projectionMatrix),{x:(r.x*.5+.5)*innerWidth,y:(.5-r.y*.5)*innerHeight,front:i}}};(async function(){let e=e=>{w7(`bootText`).textContent=e};try{let e=[`400 40px "Saira Stencil One"`,`700 20px "Barlow Condensed"`,`500 20px "Barlow Condensed"`,`400 20px "Permanent Marker"`].map(e=>document.fonts.load(e).catch(()=>null));await Promise.all([x8(`./`,3005894,e=>{w7(`load`).style.transform=`scaleX(${e})`}),...e]);let t=new T7;/^#(test|dev)$/.test(location.hash)&&Object.assign(window,{app:t,PARTS:J,PROFILE:()=>Y}),location.hash===`#test`?Object.assign(window,{ready:!0}):requestAnimationFrame(t.frame),w7(`boot`).classList.add(`done`),setTimeout(()=>w7(`boot`).remove(),500)}catch(t){console.error(t),w7(`boot`).querySelector(`.load`)?.remove(),e(document.createElement(`canvas`).getContext(`webgl2`)?`Something went wrong while loading. Reload the page to try again.`:`This browser cannot run WebGL 2, which the game needs. Try a current version of Chrome, Edge, Firefox or Safari, with hardware acceleration switched on.`)}})();