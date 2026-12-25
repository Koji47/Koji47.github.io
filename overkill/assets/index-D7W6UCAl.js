(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,ee=1027,D=1028,te=1029,O=1030,ne=1031,re=1033,ie=33776,k=33777,ae=33778,A=33779,oe=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,lt=36285,ut=36286,dt=2300,j=2301,ft=2302,pt=2303,mt=2400,M=2401,ht=2402,N=2500,gt=3200,_t=`srgb`,vt=`srgb-linear`,yt=`linear`,bt=`srgb`,xt=7680,St=35044,Ct=35048,wt=`300 es`,Tt=2e3;function Et(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function en(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function nn(){let e=tn(`canvas`);return e.style.display=`block`,e}var rn={};function an(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function on(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function P(...e){e=on(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function F(...e){e=on(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function sn(...e){let t=e.join(` `);t in rn||(rn[t]=!0,P(...e))}function cn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ln={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},dn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fn=1234567,pn=Math.PI/180,mn=180/Math.PI;function hn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+`-`+dn[t&255]+dn[t>>8&255]+`-`+dn[t>>16&15|64]+dn[t>>24&255]+`-`+dn[n&63|128]+dn[n>>8&255]+`-`+dn[n>>16&255]+dn[n>>24&255]+dn[r&255]+dn[r>>8&255]+dn[r>>16&255]+dn[r>>24&255]).toLowerCase()}function I(e,t,n){return Math.max(t,Math.min(n,e))}function gn(e,t){return(e%t+t)%t}function _n(e,t,n){return(1-n)*e+n*t}function vn(e){return 2**Math.floor(Math.log2(e))}function yn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function bn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function xn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Sn={DEG2RAD:pn,RAD2DEG:mn,generateUUID:hn,clamp:I,euclideanModulo:gn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:_n,damp:function(e,t,n,r){return _n(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(gn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(fn=e);let t=fn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*pn},radToDeg:function(e){return e*mn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:vn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:P(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:xn,denormalize:bn},L=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:P(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(I(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wn.copy(this).projectOnVector(e),this.sub(wn)}reflect(e){return this.sub(wn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wn=new R,Tn=new Cn,z=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return sn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(En.makeScale(e,t)),this}rotate(e){return sn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(En.makeRotation(-e)),this}translate(e,t){return sn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(En.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},En=new z,er=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tr=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),nr=function(){let e={enabled:!0,workingColorSpace:vt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=rr(e.r),e.g=rr(e.g),e.b=rr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ir(e.r),e.g=ir(e.g),e.b=ir(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:er,fromXYZ:tr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:er,fromXYZ:tr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),e}();function rr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ir(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ar,or=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=tn(`canvas`)),ar.width=e.width,ar.height=e.height;let t=ar.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=rr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(rr(t[e]/255)*255):t[e]=rr(t[e]);return{data:t,width:e.width,height:e.height}}return P(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},sr=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(lr(r[t].image)):e.push(lr(r[t]))}else e=lr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function lr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?or.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(P(`Texture: Unable to serialize Texture.`),{})}var ur=0,dr=new R,fr=class e extends un{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ur++}),this.uuid=hn(),this.name=``,this.source=new cr(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dr).x}get height(){return this.source.getSize(dr).y}get depth(){return this.source.getSize(dr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){P(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fr.DEFAULT_IMAGE=null,fr.DEFAULT_MAPPING=300,fr.DEFAULT_ANISOTROPY=1;var pr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=I(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this.w=I(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this.w=I(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mr=class extends un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pr(0,0,e,t),this.scissorTest=!1,this.viewport=new pr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new fr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},hr=class extends mr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends fr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_r=class extends fr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},B=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),i=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(br,e,xr)}lookAt(e,t,n){let r=this.elements;return wr.subVectors(e,t),wr.lengthSq()===0&&(wr.z=1),wr.normalize(),Sr.crossVectors(n,wr),Sr.lengthSq()===0&&(Math.abs(n.z)===1?wr.x+=1e-4:wr.z+=1e-4,wr.normalize(),Sr.crossVectors(n,wr)),Sr.normalize(),Cr.crossVectors(wr,Sr),r[0]=Sr.x,r[4]=Cr.x,r[8]=wr.x,r[1]=Sr.y,r[5]=Cr.y,r[9]=wr.y,r[2]=Sr.z,r[6]=Cr.z,r[10]=wr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],ee=r[9],D=r[13],te=r[2],O=r[6],ne=r[10],re=r[14],ie=r[3],k=r[7],ae=r[11],A=r[15];return i[0]=a*x+o*T+s*te+c*ie,i[4]=a*S+o*E+s*O+c*k,i[8]=a*C+o*ee+s*ne+c*ae,i[12]=a*w+o*D+s*re+c*A,i[1]=l*x+u*T+d*te+f*ie,i[5]=l*S+u*E+d*O+f*k,i[9]=l*C+u*ee+d*ne+f*ae,i[13]=l*w+u*D+d*re+f*A,i[2]=p*x+m*T+h*te+g*ie,i[6]=p*S+m*E+h*O+g*k,i[10]=p*C+m*ee+h*ne+g*ae,i[14]=p*w+m*D+h*re+g*A,i[3]=_*x+v*T+y*te+b*ie,i[7]=_*S+v*E+y*O+b*k,i[11]=_*C+v*ee+y*ne+b*ae,i[15]=_*w+v*D+y*re+b*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,ee=u*g-f*m,D=d*g-f*h,te=_*D-v*ee+y*E+b*T-x*w+S*C;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/te;return e[0]=(o*D-s*ee+c*E)*O,e[1]=(r*ee-n*D-i*E)*O,e[2]=(m*S-h*x+g*b)*O,e[3]=(d*x-u*S-f*b)*O,e[4]=(s*T-a*D-c*w)*O,e[5]=(t*D-r*T+i*w)*O,e[6]=(h*y-p*S-g*v)*O,e[7]=(l*S-d*y+f*v)*O,e[8]=(a*ee-o*T+c*C)*O,e[9]=(n*T-t*ee-i*C)*O,e[10]=(p*x-m*y+g*_)*O,e[11]=(u*y-l*x-f*_)*O,e[12]=(o*w-a*E-s*C)*O,e[13]=(t*E-n*w+r*C)*O,e[14]=(m*v-p*b-h*_)*O,e[15]=(l*b-u*v+d*_)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=vr.set(r[0],r[1],r[2]).length(),o=vr.set(r[4],r[5],r[6]).length(),s=vr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),yr.copy(this);let c=1/a,l=1/o,u=1/s;return yr.elements[0]*=c,yr.elements[1]*=c,yr.elements[2]*=c,yr.elements[4]*=l,yr.elements[5]*=l,yr.elements[6]*=l,yr.elements[8]*=u,yr.elements[9]*=u,yr.elements[10]*=u,t.setFromRotationMatrix(yr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new R,yr=new B,br=new R(0,0,0),xr=new R(1,1,1),Sr=new R,Cr=new R,wr=new R,Tr=new B,Er=new Cn,ei=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(I(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-I(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(I(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-I(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(I(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-I(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:P(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Er.setFromEuler(this),this.setFromQuaternion(Er,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER=`XYZ`;var ti=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ni=0,ri=new R,ii=new Cn,ai=new B,oi=new R,si=new R,ci=new R,li=new Cn,ui=new R(1,0,0),di=new R(0,1,0),fi=new R(0,0,1),pi={type:`added`},mi={type:`removed`},hi={type:`childadded`,child:null},gi={type:`childremoved`,child:null},_i=!0,vi=!0,yi=class e extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=hn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new ei,r=new Cn,i=new R(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new B},normalMatrix:{value:new z}}),this.matrix=new B,this.matrixWorld=new B,this.matrixAutoUpdate=_i,this.matrixWorldAutoUpdate=vi,this.matrixWorldNeedsUpdate=!1,this.layers=new ti,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(ui,e)}rotateY(e){return this.rotateOnAxis(di,e)}rotateZ(e){return this.rotateOnAxis(fi,e)}translateOnAxis(e,t){return ri.copy(e).applyQuaternion(this.quaternion),this.position.add(ri.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ui,e)}translateY(e){return this.translateOnAxis(di,e)}translateZ(e){return this.translateOnAxis(fi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oi.copy(e):oi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),si.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(si,oi,this.up):ai.lookAt(oi,si,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),ii.setFromRotationMatrix(ai),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(F(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null):F(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mi),gi.child=e,this.dispatchEvent(gi),gi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,e,ci),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,li,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return sn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_i}static set DEFAULT_MATRIX_AUTO_UPDATE(e){sn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_i=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return sn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){sn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vi=e}};yi.DEFAULT_UP=new R(0,1,0);var bi=class extends yi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xi={type:`move`},Si=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ci={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wi={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Ei(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nr.workingColorSpace){return this.r=e,this.g=t,this.b=n,nr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nr.workingColorSpace){if(e=gn(e,1),t=I(t,0,1),n=I(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ei(i,r,e+1/3),this.g=Ei(i,r,e),this.b=Ei(i,r,e-1/3)}return nr.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(t){t!==void 0&&parseFloat(t)<1&&P(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:P(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);P(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Ci[e.toLowerCase()];return n===void 0?P(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return nr.workingToColorSpace(ea.copy(this),e),Math.round(I(ea.r*255,0,255))*65536+Math.round(I(ea.g*255,0,255))*256+Math.round(I(ea.b*255,0,255))}getHexString(e=_t){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nr.workingColorSpace){nr.workingToColorSpace(ea.copy(this),t);let n=ea.r,r=ea.g,i=ea.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=nr.workingColorSpace){return nr.workingToColorSpace(ea.copy(this),t),e.r=ea.r,e.g=ea.g,e.b=ea.b,e}getStyle(e=_t){nr.workingToColorSpace(ea.copy(this),e);let t=ea.r,n=ea.g,r=ea.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Ti),wi.s===0&&(wi.h=Ti.h),Ti.s===0&&(Ti.h=wi.h);let n=_n(wi.h,Ti.h,t),r=_n(wi.s,Ti.s,t),i=_n(wi.l,Ti.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ea=new V;V.NAMES=Ci;var ta=class extends yi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},na=new R,ra=new R,ia=new R,aa=new R,oa=new R,sa=new R,ca=new R,la=new R,ua=new R,da=new R,fa=new pr,pa=new pr,ma=new pr,ha=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),na.subVectors(e,t),r.cross(na);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){na.subVectors(r,t),ra.subVectors(n,t),ia.subVectors(e,t);let a=na.dot(na),o=na.dot(ra),s=na.dot(ia),c=ra.dot(ra),l=ra.dot(ia),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,aa)!==null&&aa.x>=0&&aa.y>=0&&aa.x+aa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,aa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,aa.x),s.addScaledVector(a,aa.y),s.addScaledVector(o,aa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,n),ma.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fa,i.x),a.addScaledVector(pa,i.y),a.addScaledVector(ma,i.z),a}static isFrontFacing(e,t,n,r){return na.subVectors(n,t),ra.subVectors(e,t),na.cross(ra).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return na.subVectors(this.c,this.b),ra.subVectors(this.a,this.b),na.cross(ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;oa.subVectors(r,n),sa.subVectors(i,n),la.subVectors(e,n);let s=oa.dot(la),c=sa.dot(la);if(s<=0&&c<=0)return t.copy(n);ua.subVectors(e,r);let l=oa.dot(ua),u=sa.dot(ua);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(oa,a);da.subVectors(e,i);let f=oa.dot(da),p=sa.dot(da);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(sa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ca.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ca,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(oa,a).addScaledVector(sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ga=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(va.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(va.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=va.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,va):va.fromBufferAttribute(r,t),va.applyMatrix4(e.matrixWorld),this.expandByPoint(va);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,va),va.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ea),eo.subVectors(this.max,Ea),ba.subVectors(e.a,Ea),xa.subVectors(e.b,Ea),Sa.subVectors(e.c,Ea),!io(ro,ba,xa,Sa,eo)))return!1;Ca.subVectors(xa,ba),wa.subVectors(Sa,xa),Ta.subVectors(ba,Sa);let t=[0,-Ca.z,Ca.y,0,-wa.z,wa.y,0,-Ta.z,Ta.y,Ca.z,0,-Ca.x,wa.z,0,-wa.x,Ta.z,0,-Ta.x,-Ca.y,Ca.x,0,-wa.y,wa.x,0,-Ta.y,Ta.x,0];return io(t,ba,xa,Sa,eo)?(to.crossVectors(Ca,wa),t=[to.x,to.y,to.z],io(t,ba,xa,Sa,eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,va).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(va).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_a=[new R,new R,new R,new R,new R,new R,new R,new R],va=new R,ya=new ga,ba=new R,xa=new R,Sa=new R,Ca=new R,wa=new R,Ta=new R,Ea=new R,eo=new R,to=new R,no=new R,ro=[1,0,0,0,1,0,0,0,1];function io(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){no.fromArray(e,a);let o=i.x*Math.abs(no.x)+i.y*Math.abs(no.y)+i.z*Math.abs(no.z),s=t.dot(no),c=n.dot(no),l=r.dot(no);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ao=new R,oo=new L,so=0,co=class extends un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:so++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=St,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:yn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix4(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyNormalMatrix(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.transformDirection(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.array):Math.round(e*t)}},lo=class extends co{constructor(e,t,n){super(new Uint16Array(e),t,n)}},uo=class extends co{constructor(e,t,n){super(new Uint32Array(e),t,n)}},fo=class extends co{constructor(e,t,n){super(new Float32Array(e),t,n)}},po=new ga,mo=new R,ho=new R,go=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?po.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(mo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(ho)),this.expandByPoint(mo.copy(e.center).sub(ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_o=0,vo=new B,yo=new yi,bo=new R,xo=new ga,So=new ga,Co=new R,wo=new R,To=new R,Eo=class e extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_o++}),this.uuid=hn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Et(e)?uo:lo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vo.makeRotationFromQuaternion(e),this.applyMatrix4(vo),this}rotateX(e){return vo.makeRotationX(e),this.applyMatrix4(vo),this}rotateY(e){return vo.makeRotationY(e),this.applyMatrix4(vo),this}rotateZ(e){return vo.makeRotationZ(e),this.applyMatrix4(vo),this}translate(e,t,n){return vo.makeTranslation(e,t,n),this.applyMatrix4(vo),this}scale(e,t,n){return vo.makeScale(e,t,n),this.applyMatrix4(vo),this}lookAt(e){return yo.lookAt(e),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new fo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&P(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ga);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xo.setFromBufferAttribute(n),this.morphTargetsRelative?(wo.addVectors(this.boundingBox.min,xo.min),To.addVectors(this.boundingBox.max,xo.max),this.boundingBox.expandByPoint(wo),this.boundingBox.expandByPoint(To)):(this.boundingBox.expandByPoint(xo.min),this.boundingBox.expandByPoint(xo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&F(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(xo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];So.setFromBufferAttribute(n),this.morphTargetsRelative?(wo.addVectors(xo.min,So.min),To.addVectors(xo.max,So.max),xo.expandByPoint(wo),xo.expandByPoint(To)):(xo.expandByPoint(So.min),xo.expandByPoint(So.max))}xo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Co.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Co));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Co.fromBufferAttribute(a,t),o&&(bo.fromBufferAttribute(e,t),Co.add(bo)),r=Math.max(r,n.distanceToSquared(Co))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&F(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){F(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new co(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let l=new R,u=new R,d=new R,f=new L,p=new L,m=new L,h=new R,g=new R;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new R,b=new R,x=new R,S=new R;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new co(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Co.fromBufferAttribute(e,t),Co.normalize(),e.setXYZ(t,Co.x,Co.y,Co.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new co(a,r,i)}if(this.index===null)return P(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},es=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=St,this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ts(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ts(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ts(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=hn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ns=new R,rs=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:yn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyMatrix4(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyNormalMatrix(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.transformDirection(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){an(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new co(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){an(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.data.array):Math.round(e*t)}},is=new R,as=new R,os=new z,ss=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=is.subVectors(n,t).cross(as.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(is),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||os.getNormalMatrix(e),r=this.coplanarPoint(is).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cs=0,ls=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cs++}),this.uuid=hn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xt,this.stencilZFail=xt,this.stencilZPass=xt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){P(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ss().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new L().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new L().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},us=new R,ds=new R,fs=new R,ps=new R,ms=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ds.copy(e).add(t).multiplyScalar(.5),fs.copy(t).sub(e).normalize(),ps.copy(this.origin).sub(ds);let i=e.distanceTo(t)*.5,a=-this.direction.dot(fs),o=ps.dot(this.direction),s=-ps.dot(fs),c=ps.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ds).addScaledVector(fs,d),f}intersectSphere(e,t){if(e.radius<0)return null;us.subVectors(e.center,this.origin);let n=us.dot(this.direction),r=us.dot(us)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,ee,D,te,O,ne,re,ie;if(y>=b&&y>=x?(w=s,ee=u,O=p,ie=g,s>=0?(S=c,C=l,T=d,E=f,D=m,te=h,ne=_,re=v):(S=l,C=c,T=f,E=d,D=h,te=m,ne=v,re=_)):b>=x?(w=c,ee=d,O=m,ie=_,c>=0?(S=l,C=s,T=f,E=u,D=h,te=p,ne=v,re=g):(S=s,C=l,T=u,E=f,D=p,te=h,ne=g,re=v)):(w=l,ee=f,O=h,ie=v,l>=0?(S=s,C=c,T=u,E=d,D=p,te=m,ne=g,re=_):(S=c,C=s,T=d,E=u,D=m,te=p,ne=_,re=g)),w===0)return null;let k=S/w,ae=C/w,A=1/w,oe=T-k*ee,se=E-ae*ee,ce=D-k*O,le=te-ae*O,ue=ne-k*ie,de=re-ae*ie,fe=ue*le-de*ce,pe=oe*de-se*ue,me=ce*se-le*oe;if(r){if(fe<0||pe<0||me<0)return null}else if((fe<0||pe<0||me<0)&&(fe>0||pe>0||me>0))return null;let he=fe+pe+me;if(he===0)return null;let ge=A*(fe*ee+pe*O+me*ie);return(he>0?ge<0:ge>0)?null:this.at(ge/he,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hs=class extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gs=new B,_s=new ms,vs=new go,ys=new R,bs=new R,xs=new R,Ss=new R,Cs=new R,ws=new R,Ts=new R,Es=new L,ec=new L,tc=new L,nc=new pr,rc=new pr,ic=new R,ac=new R,oc=class extends yi{constructor(e=new Eo,t=new hs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){rc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(nc.fromBufferAttribute(a[e],t),o?rc.addScaledVector(nc,r):rc.addScaledVector(nc.sub(n),r))}n.add(rc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere),vs.applyMatrix4(i),_s.copy(e.ray).recast(e.near),vs.containsPoint(_s.origin)===!1&&(_s.intersectSphere(vs,ys)===null||_s.origin.distanceToSquared(ys)>(e.far-e.near)**2)||(gs.copy(i).invert(),_s.copy(e.ray).applyMatrix4(gs),(n.boundingBox===null||_s.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=cc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=cc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=cc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=cc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function sc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ac.copy(s),ac.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ac);return c<n.near||c>n.far?null:{distance:c,point:ac.clone(),object:e}}function cc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,bs),e.getVertexAttribute(`position`,c,xs),e.getVertexAttribute(`position`,l,Ss);let u=sc(e,t,n,r,bs,xs,Ss,ic);if(u){let t=new R;ha.getBarycoord(ic,bs,xs,Ss,t),i&&(e.getVertexAttribute(`uv`,s,Es),e.getVertexAttribute(`uv`,c,ec),e.getVertexAttribute(`uv`,l,tc),u.uv=new L().addScaledVector(Es,t.x).addScaledVector(ec,t.y).addScaledVector(tc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Es),e.getVertexAttribute(`uv1`,c,ec),e.getVertexAttribute(`uv1`,l,tc),u.uv1=new L().addScaledVector(Es,t.x).addScaledVector(ec,t.y).addScaledVector(tc,t.z)),o&&(e.getVertexAttribute(`normal`,s,Cs),e.getVertexAttribute(`normal`,c,ws),e.getVertexAttribute(`normal`,l,Ts),u.normal=new R().addScaledVector(Cs,t.x).addScaledVector(ws,t.y).addScaledVector(Ts,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new R,materialIndex:0};ha.getNormal(bs,xs,Ss,n.normal),u.face=n,u.barycoord=t}return u}var lc=new pr,uc=new pr,dc=new pr,fc=new pr,pc=new pr,mc=new R,hc=new go,gc=new B,_c=new ms,vc=class extends oc{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new B,this.bindMatrixInverse=new B,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ga),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,mc),this.boundingBox.expandByPoint(mc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new go),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,mc),this.boundingSphere.expandByPoint(mc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(r),e.ray.intersectsSphere(hc)!==!1&&(gc.copy(r).invert(),_c.copy(e.ray).applyMatrix4(gc),this.boundingBox===null||_c.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,_c))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(pc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,pc),n.x=pc.x,n.y=pc.y,n.z=pc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():P(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;uc.fromBufferAttribute(r.attributes.skinIndex,e),dc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(lc.copy(t),t.set(0,0,0,0)):(lc.set(t.x,t.y,t.z,1),t.set(0,0,0)),lc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=dc.getComponent(e);if(r!==0){let i=uc.getComponent(e);fc.copy(lc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(fc,r)}}return t.isVector4&&(t.w=lc.w),t.applyMatrix4(this.bindMatrixInverse)}},yc=class extends yi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},bc=class extends fr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xc=new B,Sc=new B,Cc=class e{constructor(e=[],t=[]){this.uuid=hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){P(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new B)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new B;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Sc;xc.multiplyMatrices(i,t[r]),xc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(P(`Skeleton: No bone found with UUID:`,r),i=new yc),this.bones.push(i),this.boneInverses.push(new B().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},wc=class extends co{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tc=new B,Ec=new B,el=[],tl=new ga,nl=new B,rl=new oc,il=new go,al=class extends oc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,nl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ga),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tc),tl.copy(e.boundingBox).applyMatrix4(Tc),this.boundingBox.union(tl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new go),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tc),il.copy(e.boundingSphere).applyMatrix4(Tc),this.boundingSphere.union(il)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(rl.geometry=this.geometry,rl.material=this.material,rl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(n),e.ray.intersectsSphere(il)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Tc),Ec.multiplyMatrices(n,Tc),rl.matrixWorld=Ec,rl.raycast(e,el);for(let e=0,n=el.length;e<n;e++){let n=el[e];n.instanceId=i,n.object=this,t.push(n)}el.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new bc(new Float32Array(r*this.count),r,this.count,D,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ol=new go,sl=new L(.5,.5),cl=new R,ll=class{constructor(e=new ss,t=new ss,n=new ss,r=new ss,i=new ss,a=new ss){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ol.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ol.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ol)}intersectsSprite(e){return ol.center.set(0,0,0),ol.radius=.7071067811865476+sl.distanceTo(e.center),ol.applyMatrix4(e.matrixWorld),this.intersectsSphere(ol)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cl.x=r.normal.x>0?e.max.x:e.min.x,cl.y=r.normal.y>0?e.max.y:e.min.y,cl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ul=new B,dl=class e{constructor(){this.coordinateSystem=Tt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ul.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ll),n[e].setFromProjectionMatrix(ul,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ll),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fl=class extends ls{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pl=new R,ml=new R,hl=new B,gl=new ms,_l=new go,vl=new R,yl=new R,bl=class extends yi{constructor(e=new Eo,t=new fl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)pl.fromBufferAttribute(t,e-1),ml.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=pl.distanceTo(ml);e.setAttribute(`lineDistance`,new fo(n,1))}else P(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(r),_l.radius+=i,e.ray.intersectsSphere(_l)===!1)return;hl.copy(r).invert(),gl.copy(e.ray).applyMatrix4(hl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=xl(this,e,gl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=xl(this,e,gl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=xl(this,e,gl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=xl(this,e,gl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(pl.fromBufferAttribute(s,i),ml.fromBufferAttribute(s,a),n.distanceSqToSegment(pl,ml,vl,yl)>r)return;vl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(vl);if(!(c<t.near||c>t.far))return{distance:c,point:yl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Sl=new R,Cl=new R,wl=class extends bl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Sl.fromBufferAttribute(t,e),Cl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Sl.distanceTo(Cl);e.setAttribute(`lineDistance`,new fo(n,1))}else P(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Tl=class extends bl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},El=class extends ls{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eu=new B,tu=new ms,nu=new go,ru=new R,iu=class extends yi{constructor(e=new Eo,t=new El){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nu.copy(n.boundingSphere),nu.applyMatrix4(r),nu.radius+=i,e.ray.intersectsSphere(nu)===!1)return;eu.copy(r).invert(),tu.copy(e.ray).applyMatrix4(eu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ru.fromBufferAttribute(l,n),au(ru,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ru.fromBufferAttribute(l,a),au(ru,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function au(e,t,n,r,i,a,o){let s=tu.distanceSqToPoint(e);if(s<n){let n=new R;tu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ou=class extends fr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},su=class extends fr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cu=class extends fr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lu=class extends cu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},uu=class extends fr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},du=class e extends Eo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new fo(c,3)),this.setAttribute(`normal`,new fo(l,3)),this.setAttribute(`uv`,new fo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,ee=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)ee[e]=(s*v-b)*r,ee[t]=o*i,ee[n]=S,c.push(ee.x,ee.y,ee.z),ee[e]=0,ee[t]=0,ee[n]=m>0?1:-1,l.push(ee.x,ee.y,ee.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fu=class e extends Eo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new R,_=new R,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new fo(u,3)),this.setAttribute(`normal`,new fo(d,3)),this.setAttribute(`uv`,new fo(f,2));function _(n){let i=p,a=new L,m=new R,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pu=class e extends Eo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new fo(p,3)),this.setAttribute(`normal`,new fo(m,3)),this.setAttribute(`uv`,new fo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},mu=class e extends Eo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new R,d=new R,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new fo(p,3)),this.setAttribute(`normal`,new fo(m,3)),this.setAttribute(`uv`,new fo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function hu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_u(i))i.isRenderTargetTexture?(P(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_u(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function gu(e){let t={};for(let n=0;n<e.length;n++){let r=hu(e[n]);for(let e in r)t[e]=r[e]}return t}function _u(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:nr.workingColorSpace}var bu={clone:hu,merge:gu},xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cu=class extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xu,this.fragmentShader=Su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hu(e.uniforms),this.uniformsGroups=vu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new pr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new B().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wu=class extends Cu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Tu=class extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eu=class extends Tu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new L(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new V(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new V(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new V(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return I(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return sn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){sn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ed=class extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},td=class extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function id(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function ad(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function od(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var sd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cd=class extends sd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case M:i=e,o=2*t-n;break;case ht:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case M:a=e,s=2*n-t;break;case ht:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ld=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ud=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dd=class extends sd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=md(n,t,g,y,r);i[p]=fd(x,o,_,b,m)}return i}};function fd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function md(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=nd(t,this.TimeBufferType),this.values=nd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nd(e.times,Array),values:nd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rd(e.settings)&&(n.settings={inTangents:nd(e.settings.inTangents,Array),outTangents:nd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ld(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case j:t=this.InterpolantFactoryMethodLinear;break;case ft:t=this.InterpolantFactoryMethodSmooth;break;case pt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return P(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return j;case this.InterpolantFactoryMethodSmooth:return ft;case this.InterpolantFactoryMethodBezier:return pt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rd(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rd(this.settings)&&(_d(this.settings.inTangents,e),_d(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(F(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(F(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){F(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){F(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&en(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){F(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ft,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _d(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hd.prototype.ValueTypeName=``,hd.prototype.TimeBufferType=Float32Array,hd.prototype.ValueBufferType=Float32Array,hd.prototype.DefaultInterpolation=j;var vd=class extends hd{constructor(e,t,n){super(e,t,n)}};vd.prototype.ValueTypeName=`bool`,vd.prototype.ValueBufferType=Array,vd.prototype.DefaultInterpolation=dt,vd.prototype.InterpolantFactoryMethodLinear=void 0,vd.prototype.InterpolantFactoryMethodSmooth=void 0;var yd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}};yd.prototype.ValueTypeName=`color`;var bd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}};bd.prototype.ValueTypeName=`number`;var xd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Cn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xd(this.times,this.values,this.getValueSize(),e)}};Sd.prototype.ValueTypeName=`quaternion`,Sd.prototype.InterpolantFactoryMethodSmooth=void 0;var Cd=class extends hd{constructor(e,t,n){super(e,t,n)}};Cd.prototype.ValueTypeName=`string`,Cd.prototype.ValueBufferType=Array,Cd.prototype.DefaultInterpolation=dt,Cd.prototype.InterpolantFactoryMethodLinear=void 0,Cd.prototype.InterpolantFactoryMethodSmooth=void 0;var wd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}};wd.prototype.ValueTypeName=`vector`;var Td=class{constructor(e=``,t=-1,n=[],r=N){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=hn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(ef(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(hd.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=id(o);o=ad(o,1,c),s=ad(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new bd(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ed(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return bd;case`vector`:case`vector2`:case`vector3`:case`vector4`:return wd;case`color`:return yd;case`quaternion`:return Sd;case`bool`:case`boolean`:return vd;case`string`:return Cd}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function ef(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Ed(e.type),n;if(e.times===void 0){let t=[],n=[];od(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),rd(e.settings)&&(n.settings={inTangents:nd(e.settings.inTangents,Float32Array),outTangents:nd(e.settings.outTangents,Float32Array)}),n}var tf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(nf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!nf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function nf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var rf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},af=class{constructor(e){this.manager=e===void 0?rf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};af.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var of={},sf=class extends Error{constructor(e,t){super(e),this.response=t}},cf=class extends af{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=tf.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(of[e]!==void 0){of[e].push({onLoad:t,onProgress:n,onError:r});return}of[e]=[],of[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&P(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=of[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new sf(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{tf.add(`file:${e}`,t);let n=of[e];delete of[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=of[e];if(n===void 0)throw this.manager.itemError(e),t;delete of[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},lf=new WeakMap,uf=class extends af{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=tf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=lf.get(a);e===void 0&&(e=[],lf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=tn(`img`);function s(){l(),t&&t(this);let n=lf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}lf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),tf.remove(`image:${e}`);let n=lf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}lf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),tf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},df=class extends af{constructor(e){super(e)}load(e,t,n,r){let i=new fr,a=new uf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ff=class extends yi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pf=new B,mf=new R,hf=new R,gf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new B,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new L(1,1),this._viewportCount=1,this._viewports=[new pr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){pf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_f=new R,vf=new Cn,yf=new R,bf=class extends yi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new B,this.projectionMatrix=new B,this.projectionMatrixInverse=new B,this.coordinateSystem=Tt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_f,vf,yf),yf.x===1&&yf.y===1&&yf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_f,vf,yf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_f,vf,yf),yf.x===1&&yf.y===1&&yf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_f,vf,yf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xf=new R,Sf=new L,Cf=new L,wf=class extends bf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mn*2*Math.atan(Math.tan(pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xf.x,xf.y).multiplyScalar(-e/xf.z),xf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xf.x,xf.y).multiplyScalar(-e/xf.z)}getViewSize(e,t){return this.getViewBounds(e,Sf,Cf),t.subVectors(Cf,Sf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tf=class extends gf{constructor(){super(new wf(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=mn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ef=class extends ff{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Tf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ep=class extends gf{constructor(){super(new wf(90,1,.5,500)),this.isPointLightShadow=!0}},tp=class extends ff{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},np=class extends bf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rp=class extends gf{constructor(){super(new np(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ip=class extends ff{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.shadow=new rp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ap=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},op=class extends Eo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},sp=new WeakMap,cp=class extends af{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&P(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&P(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=tf.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{sp.has(a)===!0?(r&&r(sp.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return tf.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),sp.set(s,t),tf.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});tf.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},lp=-90,up=1,dp=class extends yi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wf(lp,up,e,t);r.layers=this.layers,this.add(r);let i=new wf(lp,up,e,t);i.layers=this.layers,this.add(i);let a=new wf(lp,up,e,t);a.layers=this.layers,this.add(a);let o=new wf(lp,up,e,t);o.layers=this.layers,this.add(o);let s=new wf(lp,up,e,t);s.layers=this.layers,this.add(s);let c=new wf(lp,up,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fp=class extends wf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pp=RegExp(`[\\[\\]\\.:\\/]`,`g`),mp=`[^\\[\\]\\.:\\/]`,hp=`((?:WC+[\\/:])*)`.replace(`WC`,mp),gp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,mp),_p=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,mp),vp=RegExp(`^`+hp+`([^\\[\\]:\\/]+)?`+gp+_p+`$`),yp=[`material`,`materials`,`bones`,`map`],bp=[`__proto__`,`constructor`,`prototype`],xp=class{constructor(e,t,n){let r=n||Sp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Sp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pp,``)}static parseTrackName(e){let t=vp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);yp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){P(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(bp.includes(r)||bp.includes(n.objectIndex)||bp.includes(i)||bp.includes(a)){F(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){F(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){F(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){F(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){F(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){F(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){F(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){F(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sp.Composite=xp,Sp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Sp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Sp.prototype.GetterByBindingType=[Sp.prototype._getValue_direct,Sp.prototype._getValue_array,Sp.prototype._getValue_arrayElement,Sp.prototype._getValue_toArray],Sp.prototype.SetterByBindingTypeAndVersioning=[[Sp.prototype._setValue_direct,Sp.prototype._setValue_direct_setNeedsUpdate,Sp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sp.prototype._setValue_array,Sp.prototype._setValue_array_setNeedsUpdate,Sp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sp.prototype._setValue_arrayElement,Sp.prototype._setValue_arrayElement_setNeedsUpdate,Sp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sp.prototype._setValue_fromArray,Sp.prototype._setValue_fromArray_setNeedsUpdate,Sp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Cp(e,t,n,r){let i=wp(r);switch(n){case C:return e*t;case D:case te:return e*t/i.components*i.byteLength;case O:case ne:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case re:return e*t*4/i.components*i.byteLength;case ie:case k:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case oe:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function wp(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?P(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Tp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ep(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var H={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},em=class extends hr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ou(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new du(5,5,5),i=new Cu({name:`CubemapFromEquirect`,uniforms:hu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new oc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new dp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new dp(1,10,null),this._boxMesh=new oc(new du(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=am(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=im(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nm(e,t,n){return new em(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:vt,depthBuffer:n})}function rm(e,t,n){return new Cu({name:e,uniforms:t,vertexShader:H.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function im(e){return rm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function am(e){return rm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var om=256,sm=256,cm=512,lm=class{constructor(e){this._cubeMapGenerator=new tm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(vn(6/i),16),om),o=Math.min(2*a,sm),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nm(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=um());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vn(n),sm),cm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function um(){return rm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var U={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},dm={basic:{uniforms:gu([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:H.meshbasic_vert,fragmentShader:H.meshbasic_frag},lambert:{uniforms:gu([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:H.meshlambert_vert,fragmentShader:H.meshlambert_frag},phong:{uniforms:gu([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:H.meshphong_vert,fragmentShader:H.meshphong_frag},standard:{uniforms:gu([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag},toon:{uniforms:gu([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new V(0)}}]),vertexShader:H.meshtoon_vert,fragmentShader:H.meshtoon_frag},matcap:{uniforms:gu([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:H.meshmatcap_vert,fragmentShader:H.meshmatcap_frag},points:{uniforms:gu([U.points,U.fog]),vertexShader:H.points_vert,fragmentShader:H.points_frag},dashed:{uniforms:gu([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:H.linedashed_vert,fragmentShader:H.linedashed_frag},depth:{uniforms:gu([U.common,U.displacementmap]),vertexShader:H.depth_vert,fragmentShader:H.depth_frag},normal:{uniforms:gu([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:H.meshnormal_vert,fragmentShader:H.meshnormal_frag},sprite:{uniforms:gu([U.sprite,U.fog]),vertexShader:H.sprite_vert,fragmentShader:H.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:H.background_vert,fragmentShader:H.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:H.backgroundCube_vert,fragmentShader:H.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:H.cube_vert,fragmentShader:H.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:H.equirect_vert,fragmentShader:H.equirect_frag},distance:{uniforms:gu([U.common,U.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:H.distance_vert,fragmentShader:H.distance_frag},shadow:{uniforms:gu([U.lights,U.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:H.shadow_vert,fragmentShader:H.shadow_frag}};dm.physical={uniforms:gu([dm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag};var fm={r:0,b:0,g:0},pm=new B,mm=new z;mm.set(-1,0,0,0,1,0,0,0,1);function hm(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new lm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(fm,yu(e)),n.buffers.color.setClear(fm.r,fm.g,fm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new oc(new du(1,1,1),new Cu({name:`BackgroundCubeMaterial`,uniforms:hu(dm.backgroundCube.uniforms),vertexShader:dm.backgroundCube.vertexShader,fragmentShader:dm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mm),l.material.toneMapped=nr.getTransfer(i.colorSpace)!==bt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new oc(new pu(2,2),new Cu({name:`BackgroundMaterial`,uniforms:hu(dm.background.uniforms),vertexShader:dm.background.vertexShader,fragmentShader:dm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=nr.getTransfer(i.colorSpace)!==bt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function gm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function _m(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(P(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&P(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&P(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ym(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ss,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bm=256,xm=3,Sm=20,Cm=256,wm=16,Tm=3,Em=new R,eh=new V,th=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Em}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(eh));let h=new dp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bm,vn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nm(e,!1,!1),n=Math.log2(e)-xm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nh(),this._integrationMaterial=rh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Tm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Cm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ih());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function nh(){return rm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cm}u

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
	`)}function rh(){return rm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`)}function ih(){return rm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sm}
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
	`)}function ah(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new em(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new th(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new th(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function oh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&sn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?uo:lo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ch(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function lh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:F(`WebGLInfo: Unknown draw mode:`,r)}}}}function uh(e,t,n){let r=new WeakMap,i=new pr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new gr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new L(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function dh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var fh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ph(e,t,n,r,i,a){let o=new hr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Eo;u.setAttribute(`position`,new fo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new fo([0,2,0,0,2,0],2));let d=new wu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oc(u,d),p=new np(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new hr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new hr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new cu(t,n),a===!0&&(l.format=ee,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},nr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var mh=new fr,hh=new cu(1,1),gh=new lu(1),_h=new gr,vh=new _r,yh=new ou,bh=[],xh=[],Sh=new Float32Array(16),Ch=new Float32Array(9),wh=new Float32Array(4);function Th(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bh[i];if(a===void 0&&(a=new Float32Array(i),bh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Eh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function eg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tg(e,t){let n=xh[t];n===void 0&&(n=new Int32Array(t),xh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ng(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eh(n,t))return;e.uniform2fv(this.addr,t),eg(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Eh(n,t))return;e.uniform3fv(this.addr,t),eg(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eh(n,t))return;e.uniform4fv(this.addr,t),eg(n,t)}}function og(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),eg(n,t)}else{if(Eh(n,r))return;wh.set(r),e.uniformMatrix2fv(this.addr,!1,wh),eg(n,r)}}function sg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),eg(n,t)}else{if(Eh(n,r))return;Ch.set(r),e.uniformMatrix3fv(this.addr,!1,Ch),eg(n,r)}}function cg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),eg(n,t)}else{if(Eh(n,r))return;Sh.set(r),e.uniformMatrix4fv(this.addr,!1,Sh),eg(n,r)}}function lg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eh(n,t))return;e.uniform2iv(this.addr,t),eg(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Eh(n,t))return;e.uniform3iv(this.addr,t),eg(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eh(n,t))return;e.uniform4iv(this.addr,t),eg(n,t)}}function pg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eh(n,t))return;e.uniform2uiv(this.addr,t),eg(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Eh(n,t))return;e.uniform3uiv(this.addr,t),eg(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eh(n,t))return;e.uniform4uiv(this.addr,t),eg(n,t)}}function _g(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function vg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_g(hh):mh,n.setTexture2D(t||a,i)}function yg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vh,i)}function bg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_g(gh):yh,n.setTextureCube(t||a,i)}function xg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_h,i)}function Sg(e){switch(e){case 5126:return ng;case 35664:return rg;case 35665:return ig;case 35666:return ag;case 35674:return og;case 35675:return sg;case 35676:return cg;case 5124:case 35670:return lg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return hg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return xg}}function Cg(e,t){e.uniform1fv(this.addr,t)}function wg(e,t){let n=Th(t,this.size,2);e.uniform2fv(this.addr,n)}function Tg(e,t){let n=Th(t,this.size,3);e.uniform3fv(this.addr,n)}function Eg(e,t){let n=Th(t,this.size,4);e.uniform4fv(this.addr,n)}function e_(e,t){let n=Th(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function t_(e,t){let n=Th(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function n_(e,t){let n=Th(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function r_(e,t){e.uniform1iv(this.addr,t)}function i_(e,t){e.uniform2iv(this.addr,t)}function a_(e,t){e.uniform3iv(this.addr,t)}function o_(e,t){e.uniform4iv(this.addr,t)}function s_(e,t){e.uniform1uiv(this.addr,t)}function c_(e,t){e.uniform2uiv(this.addr,t)}function l_(e,t){e.uniform3uiv(this.addr,t)}function u_(e,t){e.uniform4uiv(this.addr,t)}function d_(e,t,n){let r=this.cache,i=t.length,a=tg(n,i),o;Eh(r,a)||(e.uniform1iv(this.addr,a),eg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_g(hh):mh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function f_(e,t,n){let r=this.cache,i=t.length,a=tg(n,i);Eh(r,a)||(e.uniform1iv(this.addr,a),eg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vh,a[e])}function p_(e,t,n){let r=this.cache,i=t.length,a=tg(n,i),o;Eh(r,a)||(e.uniform1iv(this.addr,a),eg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_g(gh):yh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function m_(e,t,n){let r=this.cache,i=t.length,a=tg(n,i);Eh(r,a)||(e.uniform1iv(this.addr,a),eg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_h,a[e])}function h_(e){switch(e){case 5126:return Cg;case 35664:return wg;case 35665:return Tg;case 35666:return Eg;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return r_;case 35667:case 35671:return i_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return s_;case 36294:return c_;case 36295:return l_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var g_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sg(t.type)}},__=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h_(t.type)}},v_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},y_=/(\w+)(\])?(\[|\.)?/g;function b_(e,t){e.seq.push(t),e.map[t.id]=t}function x_(e,t,n){let r=e.name,i=r.length;for(y_.lastIndex=0;;){let a=y_.exec(r),o=y_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){b_(n,l===void 0?new g_(s,e,t):new __(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new v_(s),b_(n,e)),n=e}}}var S_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);x_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function C_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var w_=37297,T_=0;function E_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var e1=new z;function t1(e){nr._getMatrix(e1,nr.workingColorSpace,e);let t=`mat3( ${e1.elements.map(e=>e.toFixed(4))} )`;switch(nr.getTransfer(e)){case yt:return[t,`LinearTransferOETF`];case bt:return[t,`sRGBTransferOETF`];default:return P(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function n1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+E_(e.getShaderSource(t),r)}return i}var r1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i1=new R;function a1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function o1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function s1(e){return e!==``}function c1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function l1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function d1(e){return e.replace(u1,f1)}function f1(e,t){let n=H[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return d1(n)}var p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m1(e){return e.replace(p1,h1)}function h1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function g1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var _1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},v1={302:`ENVMAP_MODE_REFRACTION`},y1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function b1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return _1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:v1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:y1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(s1).join(`
`),p=a1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s1).join(`
`)).length>0&&(g+=`
`)):(h=[g1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(s1).join(`
`),g=[g1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:H.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r1[t];return n===void 0?(P(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,H.colorspace_pars_fragment,function(e,t){let n=t1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(nr.getLuminanceCoefficients(i1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i1.x.toFixed(4)}, ${i1.y.toFixed(4)}, ${i1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(s1).join(`
`)),o=d1(o),o=c1(o,n),o=l1(o,n),s=d1(s),s=c1(s,n),s=l1(s,n),o=m1(o),s=m1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=C_(i,i.VERTEX_SHADER,v),x=C_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n1(i,b,`vertex`),n=n1(i,x,`fragment`);F(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):P(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new S_(i,m),w=o1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,w_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var x1=0,S1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new C1(e),t.set(e,n)),n}},C1=class{constructor(e){this.id=x1++,this.code=e,this.usedTimes=0}};function w1(e,t,n,r,i,a){let o=new ti,s=new S1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&P(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,ee,D,te,O;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=dm[S];ee=e.vertexShader,D=e.fragmentShader}else{ee=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),te=e.id,O=t.id}let ne=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),ie=m.isInstancedMesh===!0,k=m.isBatchedMesh===!0,ae=!!i.map,A=!!i.matcap,oe=!!x,se=oe&&x.isPMREMTexture===!0,ce=!!i.aoMap,le=!!i.lightMap,ue=!!i.bumpMap&&i.wireframe===!1,de=!!i.normalMap,fe=!!i.displacementMap,pe=!!i.emissiveMap,me=!!i.metalnessMap,he=!!i.roughnessMap,ge=i.anisotropy>0,_e=i.clearcoat>0,ve=i.diffuseRoughness>0,ye=i.dispersion>0,be=i.retroreflectivity>0,xe=i.iridescence>0,Se=i.sheen>0,Ce=i.transmission>0,we=ge&&!!i.anisotropyMap,Te=_e&&!!i.clearcoatMap,Ee=_e&&!!i.clearcoatNormalMap,et=_e&&!!i.clearcoatRoughnessMap,tt=ve&&!!i.diffuseRoughnessMap,nt=xe&&!!i.iridescenceMap,rt=xe&&!!i.iridescenceThicknessMap,it=Se&&!!i.sheenColorMap,at=Se&&!!i.sheenRoughnessMap,ot=!!i.specularMap,st=!!i.specularColorMap,ct=!!i.specularIntensityMap,lt=Ce&&!!i.transmissionMap,ut=Ce&&!!i.thicknessMap,dt=!!i.gradientMap,j=!!i.alphaMap,ft=i.alphaTest>0,pt=!!i.alphaHash,mt=!!i.extensions,M=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(M=e.toneMapping);let ht=se?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,N={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:ee,fragmentShader:D,defines:i.defines,customVertexShaderID:te,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:k,batchingColor:k&&m._colorsTexture!==null,instancing:ie,instancingColor:ie&&m.instanceColor!==null,instancingMorph:ie&&m.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:nr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ae,matcap:A,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:se,envMapMaxLod:se?ht.length-1:null,envMapSize:se?ht[0].width:null,aoMap:ce,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:fe,emissiveMap:pe,normalMapObjectSpace:de&&i.normalMapType===1,normalMapTangentSpace:de&&i.normalMapType===0,packedNormalMap:de&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:me,roughnessMap:he,anisotropy:ge,anisotropyMap:we,clearcoat:_e,clearcoatMap:Te,clearcoatNormalMap:Ee,clearcoatRoughnessMap:et,diffuseRoughness:ve,diffuseRoughnessMap:tt,dispersion:ye,retroreflection:be,iridescence:xe,iridescenceMap:nt,iridescenceThicknessMap:rt,sheen:Se,sheenColorMap:it,sheenRoughnessMap:at,specularMap:ot,specularColorMap:st,specularIntensityMap:ct,transmission:Ce,transmissionMap:lt,thicknessMap:ut,gradientMap:dt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:j,alphaTest:ft,alphaHash:pt,combine:i.combine,mapUv:ae&&p(i.map.channel),aoMapUv:ce&&p(i.aoMap.channel),lightMapUv:le&&p(i.lightMap.channel),bumpMapUv:ue&&p(i.bumpMap.channel),normalMapUv:de&&p(i.normalMap.channel),displacementMapUv:fe&&p(i.displacementMap.channel),emissiveMapUv:pe&&p(i.emissiveMap.channel),metalnessMapUv:me&&p(i.metalnessMap.channel),roughnessMapUv:he&&p(i.roughnessMap.channel),anisotropyMapUv:we&&p(i.anisotropyMap.channel),clearcoatMapUv:Te&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:it&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:at&&p(i.sheenRoughnessMap.channel),specularMapUv:ot&&p(i.specularMap.channel),specularColorMapUv:st&&p(i.specularColorMap.channel),specularIntensityMapUv:ct&&p(i.specularIntensityMap.channel),transmissionMapUv:lt&&p(i.transmissionMap.channel),thicknessMapUv:ut&&p(i.thicknessMap.channel),alphaMapUv:j&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(de||ge),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ae||j),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&de===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:M,decodeVideoTexture:ae&&i.map.isVideoTexture===!0&&nr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:pe&&i.emissiveMap.isVideoTexture===!0&&nr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:mt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&i.extensions.multiDraw===!0||k)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return N.vertexUv1s=c.has(1),N.vertexUv2s=c.has(2),N.vertexUv3s=c.has(3),c.clear(),N},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=dm[t];n=bu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new b1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function T1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function E1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||E1),r.length>1&&r.sort(t||e0),i.length>1&&i.sort(t||e0)}}}function n0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new t0,e.set(t,[i])):n>=r.length?(i=new t0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function r0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new V};break;case`SpotLight`:n={position:new R,direction:new R,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}function i0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var a0=0;function o0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function s0(e){let t=new r0,n=i0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new R,a=new B,o=new B;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(o0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=a0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function c0(e){let t=new s0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function l0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new c0(e),t.set(n,[a])):r>=i.length?(a=new c0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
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
}`,f0=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],p0=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],m0=new B,h0=new R,g0=new R;function _0(e,t,n){let r=new ll,a=new L,o=new L,c=new pr,l=new ed,u=new td,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Cu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:u0,fragmentShader:d0}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new Eo;y.setAttribute(`position`,new co(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new oc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(P(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){P(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){P(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new hr(a.x,a.y,{format:O,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new cu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new em(a.x),p.map.depthTexture=new lu(a.x,h)):(p.map=new hr(a.x,a.y),p.map.depthTexture=new cu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),h0.setFromMatrixPosition(d.matrixWorld),e.position.copy(h0),g0.copy(e.position),g0.add(f0[t]),e.up.copy(p0[t]),e.lookAt(g0),e.updateMatrixWorld(),n.makeTranslation(-h0.x,-h0.y,-h0.z),m0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(m0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new hr(a.x,a.y,{format:O,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,ee)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function ee(e){e.target.removeEventListener(`dispose`,ee);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function v0(e,t){let n=new function(){let t=!1,n=new pr,r=null,i=new pr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ln[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,ee=null,D=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),O=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),O=ne>=1);let ie=null,k={},ae=e.getParameter(e.SCISSOR_BOX),A=e.getParameter(e.VIEWPORT),oe=new pr().fromArray(ae),se=new pr().fromArray(A);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ue(e.DEPTH_TEST),r.setFunc(3),he(!1),ge(1),ue(e.CULL_FACE),me(0);function ue(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function de(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(de(e.BLEND),p=!1);else if(p===!1&&(ue(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:F(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:F(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:F(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:F(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(fe[n],fe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function he(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ge(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function _e(t,n,i){t?(ue(e.POLYGON_OFFSET_FILL),(ee!==n||D!==i)&&(ee=n,D=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):de(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ue,disable:de,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:me,setMaterial:function(t,a){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let o=t.side===1;a&&(o=!o),he(o),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:he,setCullFace:ge,setLineWidth:function(t){t!==E&&(O&&e.lineWidth(t),E=t)},setPolygonOffset:_e,setScissorTest:function(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+te-1),ie!==t&&(e.activeTexture(t),ie=t)},bindTexture:function(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+te-1:ie);let i=k[r];i===void 0&&(i={type:void 0,texture:void 0},k[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=k[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ie=null,k={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,ee=null,D=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function y0(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new L,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):tn(`canvas`)}function D(e,t,n){let r=1,i=st(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),P(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&P(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function te(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function O(t){e.generateMipmap(t)}function ne(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function re(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];P(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||P(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?yt:nr.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function ie(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,P(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return te(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ae(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function A(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function oe(e){ce(e.target)}function se(e){le(e.target)}function ce(e){e.removeEventListener(`dispose`,oe),A(e),ue(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function le(e){e.removeEventListener(`dispose`,se),A(e),fe(e)}function ue(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&de(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function de(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function fe(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ce(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let pe=0;function me(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function he(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)P(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)P(`WebGLRenderer: Texture marked for update but image is incomplete`);else{we(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function ge(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?Te(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let _e={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},ve={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ye={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function be(t,n){let r=n.magFilter,o=n.minFilter;if(n.type===1015&&n.format!==1026&&n.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((r!==1003||o!==1003&&o!==1004)&&sn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),r=i,o=o!==1003&&o!==1006&&n.mipmaps.length>0?a:i),e.texParameteri(t,e.TEXTURE_WRAP_S,_e[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,_e[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,_e[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ve[r]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ve[o]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ye[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function xe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,oe),ae(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=me(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&de(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function Se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ce(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=Se(r.start,n.width,4),c=Se(t.start,n.width,4);r.start<=i+1&&s===c&&Se(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function we(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=xe(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=nr.getPrimaries(nr.workingColorSpace),r=n.colorSpace===``?null:nr.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=D(n.image,!1,p.maxTextureSize);c=ot(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=re(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);be(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=k(n,c);if(n.isDepthTexture)f=ie(n.format===ee,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&Ce(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=Cp(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=Cp(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=st(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=st(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);te(n)&&n.mipmapsAutoUpdate===!0&&O(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Te(t,n,r){if(n.image.length!==6)return;let i=xe(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=nr.getPrimaries(nr.workingColorSpace),s=n.colorSpace===``?null:nr.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=D(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=ot(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=re(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=k(n,h),C;if(be(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=ie(n.format===ee,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=st(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}te(n)&&n.mipmapsAutoUpdate===!0&&O(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ee(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=re(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),at(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,it(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function et(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ie(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;at(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=re(a.internalFormat,o,s,a.normalized,a.colorSpace);at(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function tt(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?ge(n.depthTexture,0):he(n.depthTexture,0);let s=a.__webglTexture,c=it(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)at(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)at(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function nt(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)tt(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?tt(n.__webglFramebuffer[0],t,0):tt(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),et(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),et(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let rt=[];function it(e){return Math.min(p.maxSamples,e.samples)}function at(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ot(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(nr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&P(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):F(`WebGLTextures: Unsupported texture color space:`,n)),t}function st(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=pe;return e>=p.maxTextures&&P(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),pe+=1,e},this.resetTextureUnits=function(){pe=0},this.getTextureUnits=function(){return pe},this.setTextureUnits=function(e){pe=e},this.setTexture2D=he,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?we(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?we(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=ge,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Ee(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&nt(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,se),ae(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&at(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=re(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=it(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),et(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),be(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Ee(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Ee(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);te(n)?O(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),be(s,i),Ee(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),te(i)&&O(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),be(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Ee(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Ee(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);te(n)?O(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&nt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(te(r)&&r.mipmapsAutoUpdate===!0){let t=ne(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),O(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(at(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(rt.length=0,rt.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&rt.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,rt))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=at,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?le(t):ce(t))}C.clear(),b.clear()}}function b0(e,t){return{convert:function(n,r=``){let i,a=nr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var x0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S0=`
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

}`,C0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cu({vertexShader:x0,fragmentShader:S0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oc(new pu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w0=class extends un{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new C0,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],D=new L,te=null,O=null,ne=new wf;ne.viewport=new pr;let re=new wf;re.viewport=new pr;let ie=[ne,re],k=new fp,ae=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Si,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Si,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Si,C[e]=t),t.getHandSpace()};function oe(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ae=null,A=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(te),e.setSize(D.width,D.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),te=e.getPixelRatio(),e.getSize(D),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?ee:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new hr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new cu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new hr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),k.near=re.near=ne.near=t,k.far=re.far=ne.far=n,(ae!==k.near||A!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ae=k.near,A=k.far),k.layers.mask=e.layers.mask|6,ne.layers.mask=k.layers.mask&-5,re.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;le(k,i);for(let e=0;e<a.length;e++)le(a[e],i);k.projectionMatrix.copy(ne.projectionMatrix),k.projectionMatrixInverse.copy(ne.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),ue(e,k,i)};function ue(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(k)},this.getCameraTexture=function(e){return v[e]};let de=null,fe=new Tp;fe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ie[n];o===void 0&&(o=new wf,o.layers.enable(n),o.viewport=new pr,ie[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new uu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}de&&de(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){de=e},this.dispose=function(){}}},T0=new B,E0=new z;E0.set(-1,0,0,0,1,0,0,0,1);function ev(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(T0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(E0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function tv(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?P(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):P(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rv=null;function iv(){return rv===null&&(rv=new bc(nv,16,16,O,_),rv.name=`DFG_LUT`,rv.minFilter=s,rv.magFilter=s,rv.wrapS=n,rv.wrapT=n,rv.generateMipmaps=!1,rv.needsUpdate=!0),rv}var av=class{constructor(e={}){let{canvas:t=nn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([re,ne,te]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,O=null,ie=[],k=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=_t;let de=0,fe=0,pe=null,me=-1,he=null,ge=new pr,_e=new pr,ve=null,ye=new V(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new pr(0,0,xe,Se),et=new pr(0,0,xe,Se),tt=!1,nt=new ll,rt=new dl,it=!1,at=!1,ot=new B,st=new R,ct=new pr,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return pe===null?Ce:1}let j=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,M,ht,N,gt,vt,yt,bt,xt,St,Ct,wt,Et,en,tn,rn,on,sn,ln,un,dn,fn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,hn,!1),t.addEventListener(`webglcontextrestored`,I,!1),t.addEventListener(`webglcontextcreationerror`,gn,!1),j===null){let t=`webgl2`;if((j=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}pn()}catch(e){throw t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,I,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),F(`WebGLRenderer: `+e.message),e}function pn(){pt=new oh(j),pt.init(),un=new b0(j,pt),mt=new vm(j,pt,e,un),M=new v0(j,pt),mt.reversedDepthBuffer&&m&&M.buffers.depth.setReversed(!0),ce=j.createFramebuffer(),le=j.createFramebuffer(),ue=j.createFramebuffer(),ht=new lh(j),N=new T1,gt=new y0(j,pt,M,N,mt,un,ht),vt=new ah(A),yt=new Ep(j),dn=new gm(j,yt),bt=new sh(j,yt,ht,dn),xt=new dh(j,bt,yt,dn,ht),on=new uh(j,mt,gt),en=new ym(N),St=new w1(A,vt,pt,mt,dn,en),Ct=new ev(A,N),wt=new n0,Et=new l0(pt),rn=new hm(A,vt,M,xt,x,s),tn=new _0(A,xt,mt),fn=new tv(j,ht,mt,M),sn=new _m(j,pt,ht),ln=new ch(j,pt,ht),ht.programs=St.programs,A.capabilities=mt,A.extensions=pt,A.properties=N,A.renderLists=wt,A.shadowMap=tn,A.state=M,A.info=ht}S!==1009&&(ae=new ph(S,t.width,t.height,o,r,i));let mn=new w0(A,j);this.xr=mn,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&e!==Ce&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){mn.isPresenting?P(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)F(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){P(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),M.viewport(ge.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),M.scissor(_e.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){M.setScissorTest(tt=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=C.has(t)}if(e){let e=pe.texture.type,t=w.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,j.clearBufferuiv(j.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,j.clearBufferiv(j.COLOR,0,E))}else r|=j.COLOR_BUFFER_BIT}t&&(r|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&j.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,I,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),ae!==null&&ae.dispose(),rn.dispose(),wt.dispose(),Et.dispose(),gt.dispose(),N.dispose(),vt.dispose(),xt.dispose(),bt.dispose(),dn.dispose(),fn.dispose(),St.dispose(),mn.dispose(),mn.removeEventListener(`sessionstart`,bn),mn.removeEventListener(`sessionend`,xn),Sn.stop()};function hn(e){e.preventDefault(),an(`WebGLRenderer: Context Lost.`),oe=!0}function I(){an(`WebGLRenderer: Context Restored.`),oe=!1;let e=ht.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;pn(),ht.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function gn(e){F(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _n(e){let t=e.target;t.removeEventListener(`dispose`,_n),function(e){(function(e){let t=N.get(e).programs;t!==void 0&&(t.forEach(function(e){St.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&St.releaseShaderCache(e)})(e),N.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ar(e,t,n,r,i);M.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=bt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dn.setup(i,r,s,n,c);let h,g=sn;if(c!==null&&(h=yt.get(c),(g=ln).setIndex(h)),i.isMesh)r.wireframe===!0?(M.setLineWidth(r.wireframeLinewidth*dt()),g.setMode(j.LINES)):g.setMode(j.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),M.setLineWidth(e*dt()),i.isLineSegments?g.setMode(j.LINES):i.isLineLoop?g.setMode(j.LINE_LOOP):g.setMode(j.LINE_STRIP)}else i.isPoints?g.setMode(j.POINTS):i.isSprite&&g.setMode(j.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?yt.get(c).bytesPerElement:1,o=N.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(j,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function vn(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),it===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),O=Et.get(n),O.init(t),k.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),se!==null&&se.updateLights(O.state.lightsArray),at=this.localClippingEnabled,(it=en.init(this.clippingPlanes,at))===!0&&en.setGlobalState(this.clippingPlanes,t),se!==null&&tn.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vn(o,n,t,e),r.add(o)}else vn(i,n,t,e),r.add(i)}}),O=k.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=N.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yn=null;function bn(){Sn.stop()}function xn(){Sn.start()}let Sn=new Tp;Sn.setAnimationLoop(function(e){yn&&yn(e)}),typeof self<`u`&&Sn.setContext(self),this.setAnimationLoop=function(e){yn=e,mn.setAnimationLoop(e),e===null?Sn.stop():Sn.start()},mn.addEventListener(`sessionstart`,bn),mn.addEventListener(`sessionend`,xn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){F(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=mn.enabled===!0&&mn.isPresenting===!0,r=ae!==null&&(pe===null||n)&&ae.begin(A,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mn.enabled===!0&&mn.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(mn.cameraAutoUpdate===!0&&mn.updateCamera(t),t=mn.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,pe),O=Et.get(e,k.length),O.init(t),O.state.textureUnits=gt.getTextureUnits(),k.push(O),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(ot,Tt,t.reversedDepth),at=this.localClippingEnabled,it=en.init(this.clippingPlanes,at),D=wt.get(e,ie.length),D.init(),ie.push(D),this.info.render.frame++,mn.enabled===!0&&mn.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&L(e,t,-1/0,A.sortObjects)}L(e,t,0,A.sortObjects),D.finish(),se!==null&&se.updateLights(O.state.lightsArray),A.sortObjects===!0&&D.sort(we,Te),(ut=mn.enabled===!1||mn.isPresenting===!1||mn.hasDepthSensing()===!1)&&rn.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&en.beginShadows();let i=O.state.shadowsArray;if(tn.render(i,e,t),it===!0&&en.endShadows(),(r&&ae.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);ut&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Cn(D,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),ut&&rn.render(e),Cn(D,e,t)}pe!==null&&fe===0&&(gt.updateMultisampleRenderTarget(pe),gt.updateRenderTargetMipmap(pe)),r&&ae.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),dn.resetDefaultState(),me=-1,he=null,k.pop(),k.length>0?(O=k[k.length-1],gt.setTextureUnits(O.state.textureUnits),it===!0&&en.setGlobalState(A.clippingPlanes,O.state.camera)):O=null,ie.pop(),D=ie.length>0?ie[ie.length-1]:null,se!==null&&se.renderEnd()};function L(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=xt.update(e),a=e.material;a.visible&&D.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=xt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,ct.z,s,t)}}else a.visible&&D.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)L(i[e],t,n,r)}function Cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),it===!0&&en.setGlobalState(A.clippingPlanes,n),r&&M.viewport(ge.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new hr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nr.workingColorSpace})}let a=O.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),d=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(ye),(be=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),ut&&rn.render(n);let f=A.toneMapping;A.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),it===!0&&en.setGlobalState(A.clippingPlanes,r),Tn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,z(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,d),A.setClearColor(ye,be),p!==void 0&&(r.viewport=p),A.toneMapping=f}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&z(o,t,n,s,l,c)}}function z(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=lt);let r=N.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=St.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=St.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=vt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_n),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ir(e,s),d}else s.uniforms=St.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,A),d=St.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),ir(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(O.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e,t,n,r,i){let a=N.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function rr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=S_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=N.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ar(e,t,n,r,i){t.isScene!==!0&&(t=lt),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=pe===null?A.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:nr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=vt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=N.get(r),y=O.state.lights;if(it===!0&&(at===!0||e!==he)){let t=e===he&&r.id===me;en.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==en.numPlanes||v.numIntersection!==en.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===En(O.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?tr(r,t,i,s,h):er(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(M.useProgram(S.program)&&(T=w=C=!0),r.id!==me&&(me=r.id,w=!0),C||he!==e){M.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(j,`projectionMatrix`,e.projectionMatrix),E.setValue(j,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(j,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&E.setValue(j,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(j,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(j,`sunShadowMap`,y.state.sunShadowMap,gt),y.state.directionalShadowMap.length>0&&E.setValue(j,`directionalShadowMap`,y.state.directionalShadowMap,gt),y.state.spotShadowMap.length>0&&E.setValue(j,`spotShadowMap`,y.state.spotShadowMap,gt),y.state.pointShadowMap.length>0&&E.setValue(j,`pointShadowMap`,y.state.pointShadowMap,gt)),i.isSkinnedMesh){E.setOptional(j,i,`bindMatrix`),E.setOptional(j,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(j,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(E.setOptional(j,i,`batchingTexture`),E.setValue(j,`batchingTexture`,i._matricesTexture,gt),E.setOptional(j,i,`batchingIdTexture`),E.setValue(j,`batchingIdTexture`,i._indirectTexture,gt),E.setOptional(j,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(j,`batchingColorTexture`,i._colorsTexture,gt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&on.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(j,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=iv()),w){if(E.setValue(j,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&or(D,T),a&&r.fog===!0&&Ct.refreshFogUniforms(D,a),Ct.refreshMaterialUniforms(D,r,Ce,Se,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ee,t=0;for(let n of O.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}S_.upload(j,rr(v),D,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(S_.upload(j,rr(v),D,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(j,`center`,i.center),E.setValue(j,`modelViewMatrix`,i.modelViewMatrix),E.setValue(j,`normalMatrix`,i.normalMatrix),E.setValue(j,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];fn.update(n,S),fn.bind(n,S)}}return S}function or(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=N.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),N.get(e.texture).__webglTexture=t,N.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=N.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=N.get(e);if(o.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(j.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,M.viewport(ge),M.scissor(_e),M.setScissorTest(ve),me=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,N.get(e.texture).__webglTexture,N.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&N.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=N.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?N.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(Ee).multiplyScalar(Ce).round(),_e.copy(et).multiplyScalar(Ce).round(),ve=tt;if(n!==0&&(r=ce),M.bindFramebuffer(j.FRAMEBUFFER,r)&&M.drawBuffers(e,r),M.viewport(ge),M.scissor(_e),M.setScissorTest(ve),i){let r=N.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=N.get(e.textures[t]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=N.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,t.__webglTexture,n)}me=-1};function sr(e){let t=N.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=N.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=M.getBoundFramebuffer(j.READ_FRAMEBUFFER);M.bindFramebuffer(j.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let u=sr(o);if(u.__formatReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&j.readPixels(t,n,r,i,un.convert(c),un.convert(l),a)}finally{M.bindFramebuffer(j.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=N.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=M.getBoundFramebuffer(j.READ_FRAMEBUFFER);M.bindFramebuffer(j.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let f=sr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,p),j.bufferData(j.PIXEL_PACK_BUFFER,a.byteLength,j.STREAM_READ),j.readPixels(t,n,r,i,un.convert(u),un.convert(d),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),M.bindFramebuffer(j.READ_FRAMEBUFFER,o);let m=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await cn(j,m,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,p),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,a),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(p),j.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),M.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,n,0,0,o,s,i,a),M.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=un.convert(t.format),_=un.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=j.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=j.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=j.TEXTURE_2D),M.activeTexture(j.TEXTURE0),M.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,t.flipY),M.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),M.pixelStorei(j.UNPACK_ALIGNMENT,t.unpackAlignment);let y=M.getParameter(j.UNPACK_ROW_LENGTH),b=M.getParameter(j.UNPACK_IMAGE_HEIGHT),x=M.getParameter(j.UNPACK_SKIP_PIXELS),S=M.getParameter(j.UNPACK_SKIP_ROWS),C=M.getParameter(j.UNPACK_SKIP_IMAGES);M.pixelStorei(j.UNPACK_ROW_LENGTH,h.width),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,h.height),M.pixelStorei(j.UNPACK_SKIP_PIXELS,l),M.pixelStorei(j.UNPACK_SKIP_ROWS,u),M.pixelStorei(j.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=N.get(e),r=N.get(t),h=N.get(n.__renderTarget),g=N.get(r.__renderTarget);M.bindFramebuffer(j.READ_FRAMEBUFFER,h.__webglFramebuffer),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,N.get(e).__webglTexture,i,d+n),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,N.get(t).__webglTexture,a,m+n)),j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.DEPTH_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||N.has(e)){let n=N.get(e),r=N.get(t);M.bindFramebuffer(j.READ_FRAMEBUFFER,le),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,n.__webglTexture,i),T?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,r.__webglTexture,a),i===0?T?j.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):j.copyTexSubImage2D(v,a,f,p,l,u,o,s):j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.COLOR_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?j.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h);M.pixelStorei(j.UNPACK_ROW_LENGTH,y),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,b),M.pixelStorei(j.UNPACK_SKIP_PIXELS,x),M.pixelStorei(j.UNPACK_SKIP_ROWS,S),M.pixelStorei(j.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&j.generateMipmap(v),M.unbindTexture()},this.initRenderTarget=function(e){N.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),M.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,M.reset(),dn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Tt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nr._getDrawingBufferColorSpace(e),t.unpackColorSpace=nr._getUnpackColorSpace()}},ov={Common:`#f4efe2`,Uncommon:`#58d15e`,Rare:`#ff4a36`},sv=[{name:`Spare Capacitor`,effect:`+1 dash charge`,rarity:`Common`,color:`#58d8ff`},{name:`Quick Coil`,effect:`-15% dash recharge time`,rarity:`Common`,color:`#7fb6ff`},{name:`Spring Soles`,effect:`+12% jump height`,rarity:`Common`,color:`#9cff80`},{name:`Magnet Rig`,effect:`+3 m scrap pickup radius`,rarity:`Common`,color:`#d8d8e6`},{name:`Scrap Sifter`,effect:`+10% scrap from kills`,rarity:`Common`,color:`#ffb440`},{name:`Patch Kit`,effect:`Heal 3 HP on kill`,rarity:`Common`,color:`#66ff74`},{name:`Plating`,effect:`+25 max HP`,rarity:`Common`,color:`#9a9eae`},{name:`Overclock Chip`,effect:`+8% fire rate`,rarity:`Common`,color:`#ffd91a`,price:75},{name:`Extra Spring`,effect:`+1 air jump`,rarity:`Uncommon`,color:`#80ffb4`},{name:`Bubble Shield`,effect:`Shield of 10% max HP, recharges after 4 s out of combat`,rarity:`Uncommon`,color:`#66ccff`,price:125},{name:`Momentum Converter`,effect:`+2% damage per 1 m/s above run speed`,rarity:`Uncommon`,color:`#ff8033`,price:125},{name:`Slide Spurs`,effect:`+10% slide boost`,rarity:`Uncommon`,color:`#e69a4c`},{name:`Wall Grippers`,effect:`+0.4 s wall-run time`,rarity:`Uncommon`,color:`#b380e6`},{name:`Lucky Coin`,effect:`Chance for crates to offer an extra card`,rarity:`Uncommon`,color:`#ffe666`,price:125},{name:`Adrenal Pump`,effect:`+15% move speed for 3 s after a kill`,rarity:`Uncommon`,color:`#ff4d59`,price:125},{name:`Recycler`,effect:`10% chance on kill to refund a dash charge`,rarity:`Uncommon`,color:`#59e699`,price:125},{name:`Afterburner`,effect:`Dashing leaves a burning trail`,rarity:`Rare`,color:`#ff660d`},{name:`Kinetic Hoop`,effect:`Landing faster than 15 m/s sends out a shockwave`,rarity:`Rare`,color:`#e633e6`,price:200},{name:`Second Wind`,effect:`Survive a lethal hit once at 50% HP (consumed)`,rarity:`Rare`,color:`#ffffff`,price:200},{name:`Hard Light Wings`,effect:`Hold jump in the air to glide`,rarity:`Rare`,color:`#99ffff`,price:200},{name:`Loaded Dice`,effect:`+6% crit chance`,rarity:`Common`,color:`#e8e4d8`,tag:`Precision`},{name:`Speed Loader`,effect:`+15% reload speed`,rarity:`Common`,color:`#ffc21a`,tag:`Auto`},{name:`Nail Bag`,effect:`+20% damage from fragments, darts and turrets`,rarity:`Common`,color:`#46c45a`,tag:`Split`},{name:`Billiard Chalk`,effect:`+15% damage for every ricochet`,rarity:`Uncommon`,color:`#ff6fb1`,tag:`Bounce`},{name:`Packrat`,effect:`+0.25% damage per Bulk`,rarity:`Uncommon`,color:`#a07a52`,tag:`Junk`},{name:`Pilot Light`,effect:`Burns last 2 s longer`,rarity:`Common`,color:`#ff7a1a`,tag:`Fire`},{name:`Shaped Charge`,effect:`+15% blast size`,rarity:`Uncommon`,color:`#e2402a`,tag:`Boom`},{name:`Grounding Rod`,effect:`Arcs reach 2 m further and deal 15% more`,rarity:`Common`,color:`#3fd6e8`,tag:`Shock`}],cv=e=>sv.findIndex(t=>t.name===e),lv=e=>`icons/T_Mod_${e.replace(/[ -]/g,``)}.png`,W=Math.PI*2,uv=Math.PI/180,G=(e,t,n)=>e<t?t:e>n?n:e,dv=(e,t,n)=>e+(t-e)*n,fv=e=>{let t=G(e,0,1);return t*t*(3-2*t)},pv=(e,t,n,r)=>e+(t-e)*G(n*r,0,1),mv=e=>((e=(e+Math.PI)%W)<0?e+W:e)-Math.PI,K=(e,t)=>e+Math.random()*(t-e),hv=(e,t)=>Math.floor(K(e,t+1)),gv=e=>e[Math.floor(Math.random()*e.length)],_v=class{s;constructor(e){this.s=e>>>0}next(){this.s=this.s+0x6d2b79f5>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+this.next()*(t-e)}int(e,t){return Math.floor(this.range(e,t+1))}bool(){return this.next()<.5}},vv=(e=0,t=0,n=0)=>({x:e,y:t,z:n}),yv=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),bv=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),xv=(e,t)=>({x:Math.cos(e)*Math.cos(t),y:Math.sin(t),z:Math.sin(e)*Math.cos(t)});function Sv(e,t){if(t<=0)return e;let n=dv(1,Math.cos(t),Math.random()),r=Math.sqrt(1-n*n),i=Math.random()*W,a=Math.abs(e.y)<.9?{x:e.z,y:0,z:-e.x}:{x:0,y:-e.z,z:e.y},o=Math.hypot(a.x,a.y,a.z),s=a.x/o,c=a.y/o,l=a.z/o,u=e.y*l-e.z*c,d=e.z*s-e.x*l,f=e.x*c-e.y*s,p=Math.cos(i)*r,m=Math.sin(i)*r;return{x:e.x*n+s*p+u*m,y:e.y*n+c*p+d*m,z:e.z*n+l*p+f*m}}var Cv={p:{x:0,y:0,z:0},q:[0,0,0,1]};function wv(e,t){return[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]]}function Tv(e,t){let n=2*(e[1]*t.z-e[2]*t.y),r=2*(e[2]*t.x-e[0]*t.z),i=2*(e[0]*t.y-e[1]*t.x);return{x:t.x+e[3]*n+e[1]*i-e[2]*r,y:t.y+e[3]*r+e[2]*n-e[0]*i,z:t.z+e[3]*i+e[0]*r-e[1]*n}}var Ev=(e,t,n,r)=>{let i=Math.sin(r/2);return[e*i,t*i,n*i,Math.cos(r/2)]},ey=(e,t,n=0)=>wv(wv(Ev(0,1,0,-t),Ev(0,0,1,e)),Ev(1,0,0,n)),ty=(e,t)=>{let n=Tv(e.q,t);return{x:n.x+e.p.x,y:n.y+e.p.y,z:n.z+e.p.z}},ny=(e,t)=>({p:ty(e,t.p),q:wv(e.q,t.q)});function ry(e,t,n){let r=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3],i=r<0?-1:1;r*=i;let a=1-n,o=n*i;if(r<.9995){let e=Math.acos(r),t=Math.sin(e);a=Math.sin((1-n)*e)/t,o=Math.sin(n*e)/t*i}let s=[e[0]*a+t[0]*o,e[1]*a+t[1]*o,e[2]*a+t[2]*o,e[3]*a+t[3]*o],c=Math.hypot(...s);return[s[0]/c,s[1]/c,s[2]/c,s[3]/c]}var iy=[`Barrel`,`Optic`,`Underbarrel`,`Magazine`,`Stock`,`Rail`,`Receiver`],ay=[`Scattergun`,`Autorifle`,`Longshot`,`Torch`,`Arc Welder`,`Mortar`,`Ripper`,`Junk Cannon`],oy={Precision:{color:`#e8e4d8`,adjective:`Precise`},Auto:{color:`#ffc21a`,adjective:`Rapid`},Split:{color:`#46c45a`,adjective:`Splitting`},Bounce:{color:`#ff6fb1`,adjective:`Bouncy`},Junk:{color:`#a07a52`,adjective:`Janky`},Fire:{color:`#ff7a1a`,adjective:`Blazing`},Boom:{color:`#e2402a`,adjective:`Explosive`},Shock:{color:`#3fd6e8`,adjective:`Shocking`}},sy=Object.keys(oy),cy=[{name:`LIGHT`,bulk:0,speed:1,aim:.15,note:``},{name:`HEAVY`,bulk:25,speed:.92,aim:.25,note:`Slower, but sturdier`},{name:`MONSTROUS`,bulk:60,speed:.84,aim:.4,note:`Even slower. It's getting silly`},{name:`OVERKILL`,bulk:100,speed:.75,aim:.6,note:`+25% damage. Fire mid-air to recoil jump`}],ly=e=>e>=100?3:e>=60?2:+(e>=25),uy={damage:10,fireRate:3,magSize:18,reloadTime:1.2,spread:1,projSpeed:150,critChance:.05,ricochets:0,splits:0,zoom:1.2,aimTime:.15,pellets:1,pierce:0,recoil:1,critMult:2,headshotMult:1,adsSpreadMult:.4,shellReload:!1,falloffStart:0,bulk:0,tier:0,barrels:1,damageMult:1,routeParts:0,routeSet:!1,power:1,chain:0,chainDamage:.4,chainRange:7,blastRadius:0,blastDamage:.3,blastScale:1,bounceDamage:0,burnDamage:5,burnTime:3,burnStacks:1,armor:0},dy={Pistol:{},Scattergun:{damage:8,fireRate:1.2,magSize:8,reloadTime:.4,spread:8,projSpeed:120,pellets:8,shellReload:!0,adsSpreadMult:.75,falloffStart:25,recoil:1.6},Autorifle:{damage:9,fireRate:10,magSize:30,reloadTime:1.6,spread:2,projSpeed:180,adsSpreadMult:.35,recoil:.4},Longshot:{damage:90,fireRate:.8,magSize:5,reloadTime:2,spread:4,projSpeed:300,pierce:2,headshotMult:3,adsSpreadMult:0,recoil:3,zoom:2.2},Torch:{damage:4.5,fireRate:14,magSize:80,reloadTime:1.6,spread:5,projSpeed:24,pierce:99,adsSpreadMult:.5,recoil:.12,burnDamage:7},"Arc Welder":{damage:6,fireRate:10,magSize:50,reloadTime:1.5,spread:3,projSpeed:150,chain:1,recoil:.1},Mortar:{damage:60,fireRate:1.1,magSize:5,reloadTime:.5,spread:1,projSpeed:32,shellReload:!0,recoil:2,blastRadius:3},Ripper:{damage:22,fireRate:3,magSize:10,reloadTime:1.4,spread:1,projSpeed:46,ricochets:3,pierce:2,recoil:.9},"Junk Cannon":{damage:36,fireRate:1.7,magSize:6,reloadTime:1.5,spread:2,projSpeed:60,recoil:1.7}},fy=e=>({...uy,...dy[e],route:e,flags:new Map,path:{Precision:0,Auto:0,Split:0,Bounce:0,Junk:0,Fire:0,Boom:0,Shock:0}}),py={Pistol:``,Scattergun:`+2 pellets`,Autorifle:`+15% fire rate`,Longshot:`headshots refund the round`,Torch:`+30% reach`,"Arc Welder":`locks on from 40% further away`,Mortar:`+2 shells`,Ripper:`+1 ricochet`,"Junk Cannon":`+20% fire rate`},my={Pistol:`SM_Pistol_Grip`,Scattergun:`SM_Grip_Scattergun`,Autorifle:`SM_Grip_Autorifle`,Longshot:`SM_Grip_Longshot`,Torch:`SM_Grip_Autorifle`,"Arc Welder":`SM_Grip_Autorifle`,Mortar:`SM_Grip_Scattergun`,Ripper:`SM_Pistol_Grip`,"Junk Cannon":`SM_Grip_Scattergun`},hy=`SM_Pistol_Base`,q=(e,t,n)=>({x:e/100,y:n/100,z:t/100}),gy=(e,t,n=0,r=0,i=0)=>({type:e,at:{p:t,q:n||r||i?ey(n*uv,r*uv,i*uv):Cv.q}}),_y={Barrel:q(15,0,2),Optic:q(0,0,4.5),Underbarrel:q(5,0,-4.5),Magazine:q(-8,0,-15.5),Stock:q(-13,0,0),Rail:q(3,2.5,.5),Receiver:q(0,0,0)},vy={Pistol:q(17,0,2),Scattergun:q(31,0,2),Autorifle:q(28,0,2),Longshot:q(46,0,2),Torch:q(33,0,2),"Arc Welder":q(32,0,2),Mortar:q(33,0,2),Ripper:q(30,0,2),"Junk Cannon":q(34,0,2)},J=(e,t,n,r,i,a,o={})=>({name:e,mesh:`SM_${t}`,slot:n,tags:r,bulk:i,desc:a,mods:[],children:[],flags:[],up:[],...o}),yy=(e,t)=>({stat:e,flat:t}),by=(e,t)=>({stat:e,pct:t}),Y=[J(`Long Barrel`,`Barrel_Long`,`Barrel`,[`Precision`],4,`+25% damage, +30% projectile speed`,{mods:[by(`damage`,.25),by(`projSpeed`,.3)],muzzle:q(31,0,0)}),J(`Sawn Stub`,`Barrel_SawnStub`,`Barrel`,[`Auto`],2,`+30% fire rate, +40% spread`,{mods:[by(`fireRate`,.3),by(`spread`,.4)],muzzle:q(8,0,0)}),J(`Barrel Splitter`,`Barrel_Splitter`,`Barrel`,[`Split`],8,`-10% damage. Adds 2 barrel sockets; empty ones fire too`,{up:[by(`damage`,.1)],mods:[by(`damage`,-.1)],children:[gy(`Barrel`,q(7,-4.5,0),0,-9),gy(`Barrel`,q(7,4.5,0),0,9)],muzzle:q(6,0,0)}),J(`Rubber Liner`,`Barrel_RubberLiner`,`Barrel`,[`Bounce`],3,`Shots ricochet once`,{mods:[yy(`ricochets`,1)],muzzle:q(18,0,0)}),J(`Red Dot`,`Optic_RedDot`,`Optic`,[`Precision`],2,`+10% crit, faster aim, a little zoom`,{mods:[yy(`critChance`,.1),yy(`aimTime`,-.05),yy(`zoom`,.3)]}),J(`Piggyback Mount`,`Optic_PiggybackMount`,`Optic`,[`Junk`],3,`+5% crit, zoom. Adds an optic socket on top`,{mods:[yy(`critChance`,.05),yy(`zoom`,.5)],children:[gy(`Optic`,q(.5,0,6.5),-4,0,7)],price:50}),J(`Drum Mag`,`Magazine_Drum`,`Magazine`,[`Auto`],8,`+40 rounds, +0.4 s reload`,{mods:[yy(`magSize`,40),yy(`reloadTime`,.4)]}),J(`Mag Coupler`,`Magazine_Coupler`,`Magazine`,[`Junk`],4,`+10 rounds. Adds a magazine socket`,{mods:[yy(`magSize`,10)],children:[gy(`Magazine`,q(5,0,-9),12)]}),J(`Incendiary Rounds`,`Magazine_Incendiary`,`Magazine`,[`Fire`],3,`Hits ignite enemies for 3 s`,{mk:`burns 50% hotter`,flags:[`ignite`]}),J(`Grenade Tube`,`Underbarrel_GrenadeTube`,`Underbarrel`,[`Boom`],9,`Alt-fire (Q / middle mouse) lobs a grenade, 6 s cooldown`,{mk:`+50% damage, and a shorter cooldown`,flags:[`grenade`],muzzle:q(20,0,-3),price:100}),J(`Rail Adapter`,`Rail_Adapter`,`Rail`,[`Junk`],3,`Adds 2 rail sockets`,{up:[by(`damage`,.06)],children:[gy(`Rail`,q(-3.5,2.5,1.5),0,0,-10),gy(`Rail`,q(3.5,2.5,-1.5),0,8,10)]}),J(`Bouncy Ball Hopper`,`Rail_BouncyBallHopper`,`Rail`,[`Bounce`,`Junk`],6,`+1 ricochet`,{mods:[yy(`ricochets`,1)],price:75}),J(`Scattergun Kit`,`Receiver_ScattergunKit`,`Receiver`,[`Split`],6,`A pump SCATTERGUN: 8 pellets, 8 shells loaded one at a time. Close kills refund a shell. Shoot straight down mid-air to shot-jump.`,{up:[by(`damage`,.2)],route:`Scattergun`,convertTo:`Scattergun`,children:[gy(`Underbarrel`,q(20,0,-5.5))]}),J(`Autorifle Kit`,`Receiver_AutorifleKit`,`Receiver`,[`Auto`],8,`A full-auto AUTORIFLE: 10 shots a second, 30 rounds. Every hit in a row adds +2% damage, up to +30%.`,{up:[by(`damage`,.2)],route:`Autorifle`,convertTo:`Autorifle`,children:[gy(`Magazine`,q(4,0,-12.5),-8)]}),J(`Longshot Kit`,`Receiver_LongshotKit`,`Receiver`,[`Precision`],10,`A bolt-action LONGSHOT: 90 damage, 3x headshots, pierces 2. Shots fired mid-air or mid-slide are perfect and deal +50%.`,{up:[by(`damage`,.2)],route:`Longshot`,convertTo:`Longshot`,children:[gy(`Optic`,q(12,0,4.5))]}),J(`Torch Kit`,`Receiver_TorchKit`,`Receiver`,[`Fire`],8,`A TORCH that sprays burning fuel through everything within 10 m. Hold it on a crowd and walk forwards.`,{route:`Torch`,convertTo:`Torch`,children:[gy(`Rail`,q(12,2.5,3))],flags:[`ignite`],up:[by(`damage`,.2)]}),J(`Arc Welder Kit`,`Receiver_ArcWelderKit`,`Receiver`,[`Shock`],9,`An ARC WELDER: lightning that locks on within 15 m and jumps to the next enemy. It recharges by itself when you let go.`,{route:`Arc Welder`,convertTo:`Arc Welder`,children:[gy(`Magazine`,q(4,0,-12.5),-8)],up:[by(`damage`,.2)]}),J(`Mortar Kit`,`Receiver_MortarKit`,`Receiver`,[`Boom`],12,`A MORTAR that lobs shells onto your crosshair. Your own blasts never hurt you, they throw you: aim at your feet and jump.`,{route:`Mortar`,convertTo:`Mortar`,children:[gy(`Rail`,q(8,-2.5,3),0,0,180)],up:[by(`damage`,.2)]}),J(`Ripper Kit`,`Receiver_RipperKit`,`Receiver`,[`Bounce`],8,`A RIPPER that throws sawblades. They ricochet 3 times and then fly home. Catch one to get the round back.`,{route:`Ripper`,convertTo:`Ripper`,children:[gy(`Underbarrel`,q(18,0,-4.5))],up:[by(`damage`,.2)]}),J(`Junk Cannon Kit`,`Receiver_JunkCannonKit`,`Receiver`,[`Junk`],14,`A JUNK CANNON that fires whatever is in the hopper: cutlery, anvils, tyres, petrol cans, car batteries. You can see what is next.`,{route:`Junk Cannon`,convertTo:`Junk Cannon`,children:[gy(`Rail`,q(8,-2.5,1),0,0,180)],up:[by(`damage`,.2)]}),J(`Choke`,`Barrel_Choke`,`Barrel`,[`Precision`],3,`-40% spread, +20% pellet damage`,{route:`Scattergun`,mods:[by(`spread`,-.4),by(`damage`,.2)],muzzle:q(9,0,0)}),J(`Dragon Shells`,`Magazine_DragonShells`,`Magazine`,[`Fire`],4,`Pellets set enemies on fire`,{mk:`burns 50% hotter`,route:`Scattergun`,flags:[`ignite`],price:150}),J(`Double Pump`,`Underbarrel_DoublePump`,`Underbarrel`,[`Auto`],8,`Every pull fires twice for one shell`,{mk:`one more blast for the same shell`,route:`Scattergun`,flags:[`doublePump`],price:200}),J(`Heavy Barrel`,`Barrel_Heavy`,`Barrel`,[`Precision`],6,`+20% damage, -30% spread`,{route:`Autorifle`,mods:[by(`damage`,.2),by(`spread`,-.3)],muzzle:q(24,0,0)}),J(`Belt Feed`,`Magazine_BeltFeed`,`Magazine`,[`Auto`],12,`A 120-round belt with no reload. Empty it and the gun overheats for 3 s`,{mk:`+60 rounds on the belt`,route:`Autorifle`,flags:[`beltFeed`],price:200}),J(`Gyro Grip`,`Underbarrel_GyroGrip`,`Underbarrel`,[`Precision`],4,`Full accuracy while hopping or sliding`,{mk:`+15% damage while hopping or sliding`,route:`Autorifle`,flags:[`gyro`],price:150}),J(`Anti-Material Barrel`,`Barrel_AntiMaterial`,`Barrel`,[`Boom`],12,`+100% damage. The recoil shoves you backwards`,{route:`Longshot`,flags:[`antiMaterial`],mods:[by(`damage`,1)],muzzle:q(38,0,0),price:200}),J(`Penetrator Rounds`,`Magazine_Penetrator`,`Magazine`,[`Precision`],3,`Shots pierce every enemy and punch through thin cover`,{mk:`+25% damage for each enemy already pierced`,route:`Longshot`,flags:[`penetrator`],price:175}),J(`Quickscope Stock`,`Stock_Quickscope`,`Stock`,[`Precision`],2,`Aim down sights 50% faster`,{route:`Longshot`,mods:[by(`aimTime`,-.5)]}),J(`Wide Nozzle`,`Barrel_WideNozzle`,`Barrel`,[`Fire`],5,`A second tongue of flame. -30% damage each, +60% spread`,{route:`Torch`,mods:[yy(`pellets`,1),by(`damage`,-.3),by(`spread`,.6)],up:[by(`damage`,.15)],muzzle:q(12,0,0)}),J(`Pressure Tank`,`Stock_PressureTank`,`Stock`,[`Fire`,`Boom`],8,`+60 fuel, +30% reach`,{route:`Torch`,mods:[yy(`magSize`,60),by(`projSpeed`,.3)],price:175}),J(`Fork Electrode`,`Barrel_ForkElectrode`,`Barrel`,[`Shock`,`Split`],4,`Locks on to 2 enemies at once`,{route:`Arc Welder`,flags:[`fork`],mk:`locks on to 1 more`,muzzle:q(15,0,0)}),J(`Step-Up Transformer`,`Underbarrel_Transformer`,`Underbarrel`,[`Shock`],12,`+45% damage, +1 arc, -15 charge`,{route:`Arc Welder`,flags:[`chain`],mods:[by(`damage`,.45),yy(`magSize`,-15)],price:175}),J(`Cluster Shells`,`Magazine_ClusterShells`,`Magazine`,[`Boom`,`Split`],6,`Shells burst into 4 bomblets`,{route:`Mortar`,flags:[`cluster`],mk:`+2 bomblets`,price:200}),J(`Airburst Fuse`,`Optic_AirburstFuse`,`Optic`,[`Boom`,`Precision`],3,`Shells go off as they pass an enemy. +20% blast size`,{route:`Mortar`,flags:[`airburst`],mk:`+10% blast size`}),J(`Diamond Teeth`,`Magazine_DiamondTeeth`,`Magazine`,[`Bounce`,`Precision`],3,`Blades cut through 2 more enemies. +15% crit`,{route:`Ripper`,mods:[yy(`pierce`,2),yy(`critChance`,.15)]}),J(`Magnet Catcher`,`Underbarrel_MagnetCatcher`,`Underbarrel`,[`Bounce`,`Shock`],5,`Blades deal double damage on the way home, and you catch them from further away`,{route:`Ripper`,flags:[`catcher`],mk:`+50% damage on the way home`,price:175}),J(`Compactor`,`Underbarrel_Compactor`,`Underbarrel`,[`Junk`],16,`Fires 2 things at once. -15% fire rate`,{route:`Junk Cannon`,flags:[`compactor`],mods:[by(`fireRate`,-.15)],mk:`fires 1 more`,price:225}),J(`Scrap Hopper`,`Magazine_ScrapHopper`,`Magazine`,[`Junk`],9,`+4 rounds. +1% damage for every 5 scrap in your pocket, up to +40%`,{route:`Junk Cannon`,flags:[`hoarder`],mods:[yy(`magSize`,4)],mk:`up to +20% more`}),J(`Padded Stock`,`Stock_Padded`,`Stock`,[`Junk`],3,`-25% recoil`,{mods:[by(`recoil`,-.25)]}),J(`Carbon Weave Stock`,`Stock_CarbonWeave`,`Stock`,[`Precision`],-15,`-15 Bulk. Featherweight`,{mk:`lighter still`}),J(`Second Gun`,`Stock_SecondGun`,`Stock`,[`Junk`,`Split`],6,`A whole second gun bolted on backwards. Its barrel socket fires behind you`,{up:[by(`damage`,.1)],children:[gy(`Barrel`,q(-17,0,1),0,180)],price:150}),J(`Bipod Stock`,`Stock_Bipod`,`Stock`,[`Precision`],4,`+50% damage while crouched or sliding`,{mk:`+25% more damage while crouched or sliding`,flags:[`crouchDamage`],price:75}),J(`Long Glass`,`Optic_LongGlass`,`Optic`,[`Precision`],4,`Big zoom, +20% crit damage. Adds an optic socket on top`,{mods:[yy(`zoom`,1.5),by(`critMult`,.2)],children:[gy(`Optic`,q(1,0,6.2))],price:100}),J(`Holo Sight`,`Optic_Holo`,`Optic`,[`Auto`],2,`+10% crit, faster aim, a touch of zoom`,{mods:[yy(`critChance`,.1),yy(`aimTime`,-.05),yy(`zoom`,.15)]}),J(`Capacitor Cell`,`Magazine_Capacitor`,`Magazine`,[`Shock`],5,`Hits arc to 1 more enemy for 40% damage`,{mk:`+1 arc`,flags:[`chain`],price:125}),J(`Toaster`,`Underbarrel_Toaster`,`Underbarrel`,[`Fire`,`Junk`],7,`Every reload launches a slice of burning toast`,{mk:`+1 slice of toast`,flags:[`toaster`],muzzle:q(4,0,-1),price:100}),J(`Taser Prongs`,`Underbarrel_TaserProngs`,`Underbarrel`,[`Shock`],3,`Hits within 6 m stun enemies for 0.5 s`,{mk:`+3 m reach, and longer stuns`,flags:[`stun`]}),J(`Foregrip`,`Underbarrel_Foregrip`,`Underbarrel`,[`Precision`],2,`-30% recoil. Adds a rail socket`,{mods:[by(`recoil`,-.3)],children:[gy(`Rail`,q(0,2,-3))]}),J(`Laser Sight`,`Rail_LaserSight`,`Rail`,[`Precision`],1,`-30% spread`,{mods:[by(`spread`,-.3)]}),J(`Blast Plate`,`Rail_BlastPlate`,`Rail`,[`Boom`],5,`Hits set off a small blast (30% damage)`,{mk:`+15% blast damage`,flags:[`blast`],price:125}),J(`Hollow Points`,`Magazine_HollowPoints`,`Magazine`,[`Precision`],3,`+40% crit damage, +5% crit chance`,{mods:[by(`critMult`,.4),yy(`critChance`,.05)]}),J(`Flywheel`,`Stock_Flywheel`,`Stock`,[`Auto`],7,`Every kill spins it up: +6% fire rate for 5 s, 5 times over`,{flags:[`flywheel`],mk:`+3% fire rate per kill`}),J(`Little Buddy`,`Underbarrel_LittleBuddy`,`Underbarrel`,[`Auto`],8,`A tiny turret that shoots the nearest enemy for you`,{flags:[`buddy`],mk:`shoots 50% faster`,muzzle:q(13,0,-8),price:150}),J(`Flechette Box`,`Magazine_Flechette`,`Magazine`,[`Split`],4,`Every shot throws 2 extra darts for 30% damage`,{flags:[`flechette`],mk:`+1 dart`}),J(`Prism Sight`,`Optic_Prism`,`Optic`,[`Split`,`Precision`],3,`+8% crit chance, a little zoom. Crits throw 2 fragments`,{flags:[`prism`],mods:[yy(`critChance`,.08),yy(`zoom`,.3)],mk:`+1 fragment`}),J(`Twin Bracket`,`Rail_TwinBracket`,`Rail`,[`Split`],7,`-15% damage. Adds a barrel socket out on the side; it fires even when empty`,{mods:[by(`damage`,-.15)],children:[gy(`Barrel`,q(9,5,0),0,3)],up:[by(`damage`,.1)],price:200}),J(`Bank Shot Scope`,`Optic_BankShot`,`Optic`,[`Bounce`,`Precision`],3,`Ricochets always crit. A little zoom`,{flags:[`bankshot`],mods:[yy(`zoom`,.4)],up:[by(`critMult`,.15)],price:150}),J(`Pogo Stock`,`Stock_Pogo`,`Stock`,[`Bounce`],4,`Jump 20% higher. Shots fired in the air get +1 ricochet and +20% damage`,{flags:[`pogo`],mk:`+10% damage in the air`}),J(`Superball Mag`,`Magazine_Superball`,`Magazine`,[`Bounce`],4,`+1 ricochet. Every ricochet adds +25% damage`,{flags:[`superball`],mods:[yy(`ricochets`,1)],mk:`+15% damage per ricochet`}),J(`Kitchen Sink`,`Underbarrel_KitchenSink`,`Underbarrel`,[`Junk`],24,`The actual kitchen sink. Adds 2 rail sockets and a magazine socket`,{children:[gy(`Rail`,q(3,8,-4)),gy(`Rail`,q(3,-8,-4),0,0,180),gy(`Magazine`,q(3,0,-12))],up:[by(`damage`,.1)]}),J(`Blowtorch Nozzle`,`Barrel_Blowtorch`,`Barrel`,[`Fire`],4,`Hits ignite, and burning enemies take +15% damage`,{flags:[`ignite`,`scorch`],mk:`+10% damage to burning enemies`,muzzle:q(19,0,0)}),J(`Fuel Tank`,`Rail_FuelTank`,`Rail`,[`Fire`,`Boom`],7,`Enemies that die burning explode`,{flags:[`fueltank`],mk:`+50% blast damage`,price:150}),J(`Thermal Sight`,`Optic_Thermal`,`Optic`,[`Fire`],3,`+30% crit chance against burning enemies. A little zoom`,{flags:[`thermal`],mods:[yy(`zoom`,.4)],mk:`+15% crit chance against burning enemies`}),J(`Firework Barrel`,`Barrel_Firework`,`Barrel`,[`Boom`,`Split`],6,`Every 5th shot is a firework: a blast that throws 4 fragments`,{flags:[`firework`],mk:`one shot sooner`,muzzle:q(20,0,0),price:150}),J(`Powder Keg`,`Magazine_PowderKeg`,`Magazine`,[`Boom`],10,`The last round in every mag is a bomb`,{flags:[`powderkeg`],mk:`+50% bomb damage`}),J(`Rocket Stock`,`Stock_Rocket`,`Stock`,[`Boom`],7,`Dashing blows up whatever is behind you`,{flags:[`rocketstock`],mk:`+50% blast damage`}),J(`Coil Barrel`,`Barrel_Coil`,`Barrel`,[`Shock`],5,`Every 5th shot is overcharged: double damage, and it arcs to 3 more enemies`,{flags:[`coil`],mk:`one shot sooner`,muzzle:q(24,0,0)}),J(`Dynamo Stock`,`Stock_Dynamo`,`Stock`,[`Shock`],6,`Moving charges it. Every 25 m, your next hit calls down lightning`,{flags:[`dynamo`],mk:`charges 40% faster`,price:125}),J(`Jumper Cables`,`Rail_JumperCables`,`Rail`,[`Shock`,`Junk`],5,`Hits arc to 1 more enemy, and arcs stun`,{flags:[`chain`,`jumper`],mk:`+1 arc`})],xy=e=>Y.findIndex(t=>t.name===e),Sy=e=>Y.findIndex(t=>t.convertTo===e),Cy=new Map;function wy(){for(let e of Y){let t=Cy.get(e.mesh)?.sockets;t&&(e.muzzle&&t.Muzzle&&(e.muzzle=t.Muzzle),e.children.forEach((e,n)=>{let r=t[`${e.type}_${n}`];r&&(e.at.p=r)}))}}var Ty=[2,4,7],Ey=e=>e>=Ty[2]?3:e>=Ty[1]?2:+(e>=Ty[0]),e2={Precision:{weapon:`Longshot`,pitch:`Few shots, all of them in the head.`,steps:[`+15% crit chance`,`Headshots deal double with any gun`,`Crits finish off anything below a quarter health, and crit or headshot kills hand back the round and ready the next`]},Auto:{weapon:`Autorifle`,pitch:`Hold the trigger and never let go.`,steps:[`+20% fire rate`,`Holding the trigger winds up to +50% fire rate`,`Kills put a quarter of the mag back`]},Split:{weapon:`Scattergun`,pitch:`One shot becomes many.`,steps:[`Hits split into 2 fragments`,`Hits split into 4 fragments`,`Fragments split again`]},Bounce:{weapon:`Ripper`,pitch:`Miss on purpose. The walls do the aiming.`,steps:[`+1 ricochet`,`Ricochets steer at enemies and gain +20% damage each`,`+2 ricochets, and shots bounce off enemies too`]},Junk:{weapon:`Junk Cannon`,pitch:`Heavier is better. Bolt on everything.`,steps:[`+0.5% damage per Bulk`,`Bulk armours you and no longer slows you`,`Every 5th shot also throws a random appliance`]},Fire:{weapon:`Torch`,pitch:`Light one enemy and let it spread.`,steps:[`Hits ignite`,`Burns stack up to 5 times`,`Burning enemies set others alight when they die`]},Boom:{weapon:`Mortar`,pitch:`Everything explodes, then explodes again.`,steps:[`All blasts are 40% bigger`,`Kills explode`,`Every blast goes off a second time`]},Shock:{weapon:`Arc Welder`,pitch:`Lightning jumps through the whole crowd.`,steps:[`Hits arc to a nearby enemy`,`Arcs jump on to 2 more enemies and slow them`,`Every 12th hit calls down lightning`]}},t2=Object.keys(e2),n2=e=>t2.find(t=>e2[t].weapon===e)??``,r2=[{name:`Napalm`,tags:[`Fire`,`Boom`],desc:`Blasts leave the ground burning`,color:`#ff5a1a`},{name:`Plasma`,tags:[`Fire`,`Shock`],desc:`Arcs ignite, and hit burning enemies twice as hard`,color:`#ff7adf`},{name:`Dumpster Fire`,tags:[`Fire`,`Junk`],desc:`Burning enemies drop double scrap`,color:`#ffa040`},{name:`Flashpoint`,tags:[`Fire`,`Precision`],desc:`Crits set off the whole burn at once`,color:`#ffd9a0`},{name:`Cluster Bomb`,tags:[`Boom`,`Split`],desc:`Blasts throw 4 fragments`,color:`#c8d23a`},{name:`Dirty Bomb`,tags:[`Boom`,`Junk`],desc:`Blasts grow with your Bulk, up to +60%`,color:`#c06a3a`},{name:`Thunderclap`,tags:[`Boom`,`Shock`],desc:`Blasts stun everything they touch`,color:`#8fb8ff`},{name:`Ricochet Storm`,tags:[`Bounce`,`Split`],desc:`Fragments bounce too`,color:`#ff7ad0`},{name:`Trick Shot`,tags:[`Bounce`,`Precision`],desc:`Each ricochet adds +50% crit damage`,color:`#ffc4e4`},{name:`Live Wire`,tags:[`Shock`,`Auto`],desc:`Arcs load rounds back into the mag`,color:`#a8f03a`},{name:`Dead Eye`,tags:[`Precision`,`Auto`],desc:`Crits do not use up a round`,color:`#fff0a0`}];function i2(e,t){try{return{...t,...JSON.parse(localStorage.getItem(e)??`{}`)}}catch{return{...t}}}function a2(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var o2={sensitivity:1.6,zoomRatio:1,fov:95,invertY:!1,touchLook:1,autoFire:!0,aimAssist:!0,master:.8,music:.55,sfx:.9,quality:`auto`,outline:1,halftone:.6,shake:1,minimap:!0,damageNumbers:!0,showFps:!1},s2=i2(`overkill.settings`,o2),c2=()=>a2(`overkill.settings`,s2),l2={credit:0,unlocked:[],seen:[],milestones:[],runs:0,wins:0,kills:0,mostKills:0,bestStage:0,bestTime:0,heatCleared:-1,frame:`Pistol`,build:[{part:`Barrel Splitter`,parent:-1,slot:0},{part:`Red Dot`,parent:-1,slot:1},{part:`Padded Stock`,parent:-1,slot:4}],aim:``,blueprint:``,heat:0,tutorial:!1,lesson:0},u2=()=>structuredClone(l2),X=i2(`overkill.profile`,u2()),d2=()=>a2(`overkill.profile`,X);function f2(){X=u2(),d2()}var p2=e=>X.unlocked.includes(e),m2=e=>!e.price||p2(`Part:${e.name}`),h2=e=>!e.price||p2(`Mod:${e.name}`);function g2(e){X.seen.includes(e)||(X.seen.push(e),d2())}var _2=[{route:`Scattergun`,cost:300},{route:`Autorifle`,cost:450},{route:`Longshot`,cost:600},{route:`Torch`,cost:400},{route:`Ripper`,cost:450},{route:`Arc Welder`,cost:500},{route:`Mortar`,cost:550},{route:`Junk Cannon`,cost:600}];function v2(e){switch(e){case`Parts`:return Y.filter(e=>e.price).map(e=>({key:`Part:${e.name}`,name:e.name,desc:e.desc,cost:e.price,color:oy[e.tags[0]].color}));case`Rig Mods`:return sv.filter(e=>e.price).map(e=>({key:`Mod:${e.name}`,name:e.name,desc:e.effect,cost:e.price,color:ov[e.rarity]}));case`Frames`:return _2.map(e=>({key:`Frame:${e.route}`,name:`${e.route} Frame`,desc:`Start the run already converted to a ${e.route}`,cost:e.cost,color:oy[Object.keys(e2).find(t=>e2[t].weapon===e.route)].color}));case`Blueprints`:return[...Y.filter(e=>e.slot!==`Receiver`&&m2(e)).map(e=>({key:`Blueprint:Part:${e.name}`,name:e.name,desc:`Guaranteed in your first crate`,cost:100,color:oy[e.tags[0]].color})),...sv.filter(h2).map(e=>({key:`Blueprint:Mod:${e.name}`,name:e.name,desc:`Guaranteed from your first locker`,cost:100,color:ov[e.rarity]}))]}}function y2(e){return p2(e.key)||X.credit<e.cost?!1:(X.credit-=e.cost,X.unlocked.push(e.key),d2(),!0)}var b2=[`Standard test conditions`,`+20% enemy HP`,`Test Intensity climbs 30% faster`,`Crates and lockers cost 25% more`,`A third fewer Equipment Lockers`,`Elites appear from NORMAL`],x2=()=>Math.min(5,Math.max(0,X.heatCleared+1));function S2(e,t){return!X.milestones.includes(e)&&(X.milestones.push(e),X.unlocked.includes(t)||X.unlocked.push(t),d2(),!0)}function C2(e){let t=[[`25% of held scrap (${e.scrap})`,Math.floor(e.scrap/4)],[`Certification Tests passed x${e.tests}`,50*e.tests],[`Kills ${e.kills} / 10`,Math.floor(e.kills/10)]],n=t.reduce((e,t)=>e+t[1],0);X.credit+=n,X.runs++,X.kills+=e.kills,X.mostKills=Math.max(X.mostKills,e.kills),X.bestStage=Math.max(X.bestStage,e.stage),X.bestTime=Math.max(X.bestTime,e.time);let r=0;return e.won&&(X.wins++,e.heat>X.heatCleared&&(X.heatCleared=e.heat,e.heat<5&&(r=e.heat+1))),d2(),{total:n,lines:t,heatUnlocked:r}}var w2=class e{ctx=null;sfx;music;master;duck;noise;drive;last=new Map;listener={x:0,z:0,yaw:0};voices=0;unlock(){if(this.ctx)this.ctx.state===`suspended`&&this.ctx.resume();else try{let e=this.ctx=new AudioContext({latencyHint:`interactive`}),t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=8,t.attack.value=.002,t.release.value=.12,this.master=e.createGain(),this.sfx=e.createGain(),this.music=e.createGain(),this.duck=e.createGain(),this.sfx.connect(t),this.music.connect(this.duck).connect(t),t.connect(this.master).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.drive=new Float32Array(256);for(let e=0;e<256;e++){let t=e/128-1;this.drive[e]=Math.tanh(t*3.2)}this.volumes(),this.nextBeat=e.currentTime+.1}catch{this.ctx=null}}volumes(){if(!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(s2.master,e,.02),this.sfx.gain.setTargetAtTime(s2.sfx,e,.02),this.music.gain.setTargetAtTime(s2.music*.55,e,.05)}suspend(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}listen(e,t,n){this.listener={x:e,z:t,yaw:n}}out(e,t){let n=this.ctx,r=n.createGain(),i=t,a=0;if(e){let t=e.x-this.listener.x,n=e.z-this.listener.z,r=Math.hypot(t,n);if((i*=1/(1+(r/11)**1.6))<.012)return null;a=r>1?(-t*Math.sin(this.listener.yaw)+n*Math.cos(this.listener.yaw))/r*.75:0}if(r.gain.value=i,a){let e=n.createStereoPanner();e.pan.value=a,r.connect(e).connect(this.sfx)}else r.connect(this.sfx);return r}env(e,t){let n=this.ctx.createGain(),r=this.ctx.currentTime+(t.at??0),i=t.attack??.002;return n.gain.setValueAtTime(1e-4,r),n.gain.exponentialRampToValueAtTime(t.peak,r+i),n.gain.exponentialRampToValueAtTime(1e-4,r+i+t.decay),n.connect(e),n}track(e,t,n){this.voices++,e.onended=()=>{this.voices--},e.start(t),e.stop(n)}hiss(e,t,n,r,i,a=.8){let o=this.ctx,s=o.currentTime+(t.at??0),c=o.createBufferSource(),l=o.createBiquadFilter(),u=(t.attack??.002)+t.decay;c.buffer=this.noise,c.loop=!0,l.type=n,l.Q.value=a,l.frequency.setValueAtTime(r,s),l.frequency.exponentialRampToValueAtTime(Math.max(20,i),s+u),c.connect(l).connect(this.env(e,t)),c.loopStart=0,c.loopEnd=2,this.voices++,c.onended=()=>{this.voices--},c.start(s,Math.random()*1.8),c.stop(s+u+.02)}tone(e,t,n,r,i=r,a=!1){let o=this.ctx,s=o.currentTime+(t.at??0),c=o.createOscillator(),l=(t.attack??.002)+t.decay;c.type=n,c.frequency.setValueAtTime(r,s),c.frequency.exponentialRampToValueAtTime(Math.max(18,i),s+l);let u=this.env(e,t);if(a){let e=o.createWaveShaper();e.curve=this.drive,c.connect(e).connect(u)}else c.connect(u);this.track(c,s,s+l+.02)}shot(e,t,n,r,i){this.hiss(e,{peak:.9,decay:.05},`highpass`,r*t,r*.5*t),this.hiss(e,{peak:.8,decay:i},`lowpass`,3800*t,260),this.tone(e,{peak:.95,decay:.12+i*.4},`triangle`,n*t,n*.28,!0)}play(e,t,n=1,r=1){let i=this.ctx;if(!i||i.state!==`running`||this.voices>90)return;let a=e===`hit`||e===`scrap`||e===`ricochet`||e===`arc`||e===`blast`||e===`flame`||e===`zap`?.05:.02;if(i.currentTime-(this.last.get(e)??-1)<a)return;this.last.set(e,i.currentTime);let o=this.out(t,n),s=r;if(!o)return;let c=(e,t,n,r,i)=>this.hiss(o,e,t,n*s,r*s,i),l=(e,t,n,r,i)=>this.tone(o,e,t,n*s,(r??n)*s,i);switch(e){case`pistol`:this.shot(o,s,210,2600,.16);break;case`rifle`:this.shot(o,s,250,3200,.09);break;case`shotgun`:this.shot(o,s,130,1500,.34),l({at:.24,peak:.12,decay:.05},`square`,420,260),l({at:.34,peak:.12,decay:.05},`square`,520,340);break;case`sniper`:this.shot(o,s,105,1900,.55),c({at:.05,peak:.2,decay:.7},`bandpass`,900,300,.6);break;case`empty`:l({peak:.15,decay:.03},`square`,900,500);break;case`reload`:l({peak:.13,decay:.04},`square`,620,300),c({at:.03,peak:.2,decay:.06},`bandpass`,2600,1200,2);break;case`reloadDone`:l({peak:.16,decay:.05},`square`,380,700),c({at:.05,peak:.3,decay:.05},`bandpass`,3400,1800,2);break;case`shell`:l({peak:.14,decay:.05},`square`,480,620),c({peak:.16,decay:.05},`bandpass`,2200,1500,2);break;case`hit`:c({peak:.26,decay:.045},`bandpass`,1900,900,1.4),l({peak:.16,decay:.05},`triangle`,520,260);break;case`crit`:l({peak:.22,decay:.14},`square`,1320,1760),c({peak:.32,decay:.07},`bandpass`,3200,1400,1.4);break;case`kill`:c({peak:.55,decay:.22},`lowpass`,3e3,200),l({peak:.4,decay:.2},`sawtooth`,240,50,!0),l({at:.03,peak:.16,decay:.24},`triangle`,720,960);break;case`ricochet`:l({peak:.14,decay:.2},`sine`,2400,900);break;case`blast`:c({peak:1,decay:.5},`lowpass`,2400,70),l({peak:1,decay:.42},`sine`,150,32,!0);break;case`grenade`:l({peak:.6,decay:.16},`sine`,320,90,!0),c({peak:.3,decay:.12},`bandpass`,900,300);break;case`toast`:l({peak:.22,decay:.5},`triangle`,1560),l({at:.01,peak:.12,decay:.4},`sine`,3120);break;case`flame`:c({peak:.34,attack:.02,decay:.16},`bandpass`,700+Math.random()*300,380,.6),c({peak:.12,attack:.02,decay:.12},`highpass`,3600,2400);break;case`zap`:c({peak:.2,decay:.07},`highpass`,5200,3e3),l({peak:.13,decay:.09},`sawtooth`,120+Math.random()*30,95,!0),l({peak:.06,decay:.05},`square`,1900+Math.random()*900,700);break;case`mortar`:l({peak:.9,decay:.22},`sine`,190,46,!0),c({peak:.5,decay:.16},`lowpass`,1500,200),l({at:.2,peak:.1,decay:.06},`square`,340,240);break;case`saw`:c({peak:.4,attack:.01,decay:.16},`bandpass`,3200,1700,3),l({peak:.2,decay:.2},`sawtooth`,620,340,!0),l({peak:.12,decay:.3},`triangle`,2100,1700);break;case`catch`:l({peak:.2,decay:.12},`triangle`,1400,1900),c({peak:.22,decay:.05},`bandpass`,2600,1800,2);break;case`junk`:this.shot(o,s,120,1300,.24),l({at:.02,peak:.16,decay:.16},`square`,280+Math.random()*260,190);break;case`thunder`:c({peak:.9,decay:.1},`highpass`,5200,1800),c({at:.04,peak:.8,decay:.7},`lowpass`,1600,60),l({peak:.7,decay:.5},`sine`,95,30,!0);break;case`firework`:l({peak:.16,attack:.02,decay:.3},`sine`,900,2600),c({peak:.22,decay:.2},`bandpass`,1800,3600,.8);break;case`buddy`:l({peak:.16,decay:.05},`square`,880,420),c({peak:.16,decay:.04},`bandpass`,3e3,1800,1.4);break;case`upgrade`:for(let e=0;e<3;e++)c({at:e*.09,peak:.5,decay:.05},`bandpass`,2400+e*500,1200,1.6),l({at:e*.09,peak:.28,decay:.14},`triangle`,520+e*130,500+e*130);[784,988,1319].forEach((e,t)=>l({at:.28+t*.06,peak:.13,decay:.4},`triangle`,e));break;case`jump`:c({peak:.16,decay:.12},`bandpass`,500,1300),l({peak:.12,decay:.1},`sine`,190,330);break;case`double`:c({peak:.24,decay:.2},`bandpass`,700,2600),l({peak:.14,decay:.16},`sine`,300,620);break;case`dash`:c({peak:.55,attack:.02,decay:.26},`bandpass`,420,2400,.9),l({peak:.22,decay:.2},`sawtooth`,90,210,!0);break;case`pad`:l({peak:.4,decay:.32},`square`,150,620,!0),l({at:.03,peak:.3,decay:.4},`sine`,300,1250),c({peak:.45,decay:.3},`bandpass`,600,3200,.8);break;case`slide`:c({peak:.3,attack:.03,decay:.55},`bandpass`,1900,600,.7);break;case`land`:l({peak:.45,decay:.12},`sine`,120,45),c({peak:.2,decay:.08},`lowpass`,900,200);break;case`step`:c({peak:.16,decay:.05},`lowpass`,700,180),l({peak:.12,decay:.05},`sine`,100,60);break;case`wallrun`:c({peak:.22,attack:.03,decay:.35},`bandpass`,1100,2200,1.2);break;case`mantle`:c({peak:.2,decay:.12},`lowpass`,900,400),l({at:.1,peak:.2,decay:.08},`sine`,130,70);break;case`hurt`:l({peak:.5,decay:.2},`sawtooth`,170,70,!0),c({peak:.45,decay:.12},`lowpass`,1800,300);break;case`shield`:l({peak:.25,decay:.2},`sine`,900,1500);break;case`heal`:l({peak:.14,decay:.14},`sine`,660,880),l({at:.08,peak:.14,decay:.2},`sine`,990,1320);break;case`scrap`:l({peak:.09,decay:.07},`triangle`,1500+Math.random()*500,2300);break;case`crate`:c({peak:.5,decay:.16},`lowpass`,2200,300),l({peak:.3,decay:.16},`sawtooth`,110,170,!0),[523,659,784].forEach((e,t)=>l({at:.09+t*.07,peak:.13,decay:.2},`square`,e));break;case`pick`:l({peak:.16,decay:.08},`square`,520,780);break;case`bolt`:for(let e=0;e<4;e++)c({at:e*.055,peak:.4,decay:.04},`bandpass`,1500,900,2),l({at:e*.055,peak:.2,decay:.04},`square`,190+e*40,150);l({at:.25,peak:.6,decay:.2},`triangle`,160,60,!0),l({at:.25,peak:.15,decay:.5},`sine`,1180);break;case`deny`:l({peak:.18,decay:.12},`square`,180,150),l({at:.12,peak:.18,decay:.16},`square`,140,110);break;case`mod`:[440,554,659,880].forEach((e,t)=>l({at:t*.07,peak:.16,decay:.3},`triangle`,e));break;case`cache`:c({peak:.5,decay:.25},`bandpass`,2600,900,1.2),l({peak:.3,decay:.2},`triangle`,200,80,!0);break;case`enemyShot`:l({peak:.4,decay:.2},`square`,520,130,!0),c({peak:.24,decay:.1},`bandpass`,1200,400);break;case`charge`:l({peak:.22,attack:.38,decay:.08},`sawtooth`,240,760);break;case`swoop`:l({peak:.26,attack:.3,decay:.35},`sawtooth`,480,1100);break;case`slam`:l({peak:1,decay:.45},`sine`,110,28,!0),c({peak:.8,decay:.3},`lowpass`,1400,90);break;case`roar`:l({peak:.5,attack:.08,decay:.7},`sawtooth`,95,52,!0),l({peak:.35,attack:.1,decay:.6},`square`,63,44,!0),c({peak:.3,attack:.1,decay:.6},`bandpass`,600,260,1.4);break;case`arc`:c({peak:.3,decay:.09},`highpass`,4200,2600),l({peak:.1,decay:.08},`sawtooth`,1800,500);break;case`ui`:l({peak:.08,decay:.05},`square`,640,720);break;case`lift`:l({peak:.5,attack:.1,decay:.8},`sawtooth`,65,98,!0),[196,294,392].forEach((e,t)=>l({at:.1+t*.16,peak:.18,decay:.5},`square`,e));break;case`certified`:[392,523,659,784,1047].forEach((e,t)=>l({at:t*.1,peak:.2,decay:.55},`square`,e)),c({peak:.4,decay:.5},`highpass`,5e3,2500);break;case`death`:[330,262,208,131].forEach((e,t)=>l({at:t*.2,peak:.3,decay:.5},`sawtooth`,e,e*.96,!0))}(e===`blast`||e===`slam`||e===`sniper`||e===`shotgun`)&&this.duckMusic()}duckMusic(){let e=this.duck.gain,t=this.ctx.currentTime;e.cancelScheduledValues(t),e.setValueAtTime(.55,t),e.linearRampToValueAtTime(1,t+.35)}nextBeat=0;stepNo=0;energy=0;static BASS=[28,28,0,28,31,0,28,0,28,28,0,33,31,0,26,0];static CHORDS=[[52,55,59],[52,55,59],[48,52,55],[50,54,57]];tick(e,t){let n=this.ctx;if(!n||n.state!==`running`)return;this.energy+=(e-this.energy)*Math.min(1,t*(e>this.energy?1.2:.25));let r=60/118/4;for(this.nextBeat<n.currentTime-.3&&(this.nextBeat=n.currentTime+.05);this.nextBeat<n.currentTime+.12;)s2.music>.01&&this.beat(this.stepNo,this.nextBeat-n.currentTime,r),this.stepNo++,this.nextBeat+=r}beat(t,n,r){let i=t%16,a=Math.floor(t/16),o=this.energy,s=this.music,c=e=>440*2**((e-69)/12),l=e.CHORDS[a%4],u=e.BASS[i];if((i===0||i===8||o>.35&&(i===4||i===12)||o>.7&&i===10)&&this.tone(s,{at:n,peak:.85,decay:.16},`sine`,130,42,!0),(i%4==2||o>.45&&i%2==0)&&this.hiss(s,{at:n,peak:.1+.08*o,decay:.035},`highpass`,8e3,6500),u&&(o>.15||i%4==0)&&this.tone(s,{at:n,peak:.26+.1*o,decay:r*1.6},`sawtooth`,c(u+(a%4==2?-4:a%4==3?-2:0)+12),void 0,!0),o>.25&&(i===4||i===12)&&(this.hiss(s,{at:n,peak:.34,decay:.13},`bandpass`,2400,1200,.7),this.tone(s,{at:n,peak:.24,decay:.09},`triangle`,210,120)),o>.5&&(i===3||i===6||i===11||i===14))for(let e of l)this.tone(s,{at:n,peak:.055,decay:.11},`square`,c(e+12));if(o>.75&&i%2==0&&this.tone(s,{at:n,peak:.05,decay:.1},`sawtooth`,c([76,79,83,79,76,74,71,74][(i/2+a)%8])),o<.3&&i===0)for(let e of l)this.tone(s,{at:n,peak:.05,attack:.4,decay:r*15},`triangle`,c(e))}},T2={KeyW:`forward`,ArrowUp:`forward`,KeyS:`back`,ArrowDown:`back`,KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,Space:`jump`,ShiftLeft:`dash`,KeyC:`crouch`,KeyR:`reload`,KeyQ:`alt`,KeyF:`interact`,KeyE:`interact`,KeyG:`inspect`},E2={0:`fire`,1:`alt`,2:`aim`},e4=class{el;held=new Set;onPress=()=>{};onRelease=()=>{};onDigit=()=>{};onLockLost=()=>{};enabled=!1;locked=!1;fallback=!1;touch=matchMedia(`(pointer: coarse)`).matches&&!matchMedia(`(any-pointer: fine)`).matches;dx=0;dy=0;sx=0;sy=0;mouse={x:0,y:0};wantLock=!1;ctrlSafe=!1;constructor(e){this.el=e;let t=e=>{this.touch=e,document.body.classList.toggle(`touching`,e)};t(this.touch),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`!==this.touch&&e.pointerType!==`pen`&&t(e.pointerType===`touch`)},!0),addEventListener(`keydown`,e=>{if(/^Digit[1-9]$/.test(e.code)&&this.onDigit(Number(e.code.slice(5))),!this.enabled)return;let t=e.code===`ControlLeft`&&this.ctrlSafe?`crouch`:T2[e.code];t&&(e.preventDefault(),e.repeat||this.press(t))}),addEventListener(`keyup`,e=>{let t=e.code===`ControlLeft`?`crouch`:T2[e.code];t&&this.release(t)}),e.addEventListener(`mousedown`,e=>{if(!this.enabled||this.touch)return;if(e.preventDefault(),!this.locked&&!this.fallback){this.lock();return}let t=E2[e.button];t&&this.press(t)}),addEventListener(`mouseup`,e=>{let t=E2[e.button];t&&this.release(t)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`mousemove`,e=>{this.mouse={x:e.clientX/innerWidth,y:e.clientY/innerHeight},this.enabled&&(this.locked||this.fallback)&&(Math.abs(e.movementX)>600||Math.abs(e.movementY)>600||(this.dx+=e.movementX,this.dy+=e.movementY))}),addEventListener(`blur`,()=>this.clear()),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===this.el,this.locked||(this.clear(),this.wantLock&&(this.wantLock=!1,this.onLockLost()))})}press(e){this.held.has(e)||(this.held.add(e),this.onPress(e))}release(e){this.held.delete(e)&&this.onRelease(e)}clear(){for(let e of[...this.held])this.release(e);this.dx=this.dy=this.sx=this.sy=0}swipe(e,t){this.sx+=e,this.sy+=t}async lock(){if(this.touch)return!0;if(this.locked)return this.wantLock=!0,!0;try{try{await this.el.requestPointerLock({unadjustedMovement:!0})}catch(e){if(e.name!==`NotSupportedError`)throw e;await this.el.requestPointerLock()}return this.wantLock=!0,this.fallback=!1,!0}catch(e){return(e.name===`SecurityError`||e.name===`WrongDocumentError`)&&(this.fallback=!0),this.fallback}}unlock(){this.wantLock=!1,document.pointerLockElement&&document.exitPointerLock()}look(e,t,n){let r=.022*s2.sensitivity*(Math.PI/180)*(1+(s2.zoomRatio/Math.max(1,t)-1)*e),i=this.dx*r,a=-this.dy*r*(s2.invertY?-1:1);if(this.dx=this.dy=0,this.touch){let n=3.6/Math.max(innerWidth,innerHeight)*s2.touchLook*(1+(1/Math.max(1,t)-1)*e),r=this.sx*n,i=this.sy*n*(s2.invertY?1:-1);return this.sx=this.sy=0,{yaw:r,pitch:i}}if(this.fallback&&!this.locked&&this.enabled){let e=this.mouse.x<.06?-1:+(this.mouse.x>.94);i+=e*n*2.6}return{yaw:i,pitch:a}}async immerse(e){try{document.fullscreenElement||await e.requestFullscreen({navigationUI:`hide`}),await screen.orientation.lock?.(`landscape`)}catch{}}async fullscreen(e){let t=navigator.keyboard;try{if(document.fullscreenElement){await document.exitFullscreen(),this.ctrlSafe=!1;return}await e.requestFullscreen(),t&&(await t.lock([`ControlLeft`,`KeyW`,`KeyS`,`KeyD`,`KeyR`,`KeyF`,`KeyC`]),this.ctrlSafe=!0)}catch{}}},t4={Dummy:{hp:30,radius:.36,height:1.8,scale:1,scrap:5},BigDummy:{hp:600,radius:.64,height:3.6,scale:2,scrap:30},Plinker:{hp:40,radius:.5,height:1.4,scale:1,scrap:8},Drone:{hp:8,radius:.42,height:.6,scale:1,scrap:2}},n4=9.8,r4=class{g;kind;pos;vel=vv();radius;height;scale;grounded=!1;groundNx=0;groundNy=1;groundNz=0;climbs=!0;yaw=Math.random()*W;hp;maxHp;elite=!1;boss=!1;dead=!1;damageMult=1;burn=0;burnStacks=0;burnRate=5;stun=0;slow=0;flash=0;sinceHit=99;id=Math.random();style;phase=0;phaseTime=0;stride=Math.random()*9;moving=0;spawnAge=0;sinceAttack=9;speed;time=K(0,10);attackCd=0;leapCd=0;chargeCd=2;slamCd=0;flank=Math.random()<.5?1:-1;stuck=0;lock=vv();goal=vv();volleys=0;volleysToMove=hv(2,3);orbit=K(0,W);orbitR=K(6,10);orbitH=K(1.4,4);wish=vv();maxSpeed=0;accel=20.48;enraged=!1;burnShown=0;burnTick=0;constructor(e,t,n){this.g=e,this.kind=t;let r=t4[t];this.pos={...n},this.hp=this.maxHp=r.hp,this.radius=r.radius,this.height=r.height,this.scale=r.scale,this.style=t===`BigDummy`?`Brute`:t===`Plinker`?`Turret`:t===`Drone`?`Swarm`:[`Rusher`,`Flanker`,`ZigZag`,`Circler`][hv(0,3)],this.speed=t===`Dummy`?K(3.8,4.8):t===`BigDummy`?3.3:t===`Drone`?K(5.5,7):0,t===`Plinker`&&(this.attackCd=K(1.5,3)),t===`Drone`&&(this.phaseTime=-K(0,3))}get center(){return{x:this.pos.x,y:this.pos.y+this.height/2,z:this.pos.z}}get flying(){return this.kind===`Drone`}get scrapValue(){return t4[this.kind].scrap}get threatening(){switch(this.style){case`Rusher`:return this.phase>=1;case`Circler`:case`Turret`:return this.phase===1;case`Swarm`:case`Brute`:return this.phase===1||this.phase===2;default:return!1}}difficulty(e,t,n){this.maxHp*=e*(n?2.5:1),this.damageMult=t*(n?1.4:1),this.elite=n,n&&(this.speed*=1.2,this.scale*=1.12,this.radius*=1.12,this.height*=1.12),this.hp=this.maxHp}hit(e,t,n,r){if(!this.dead){if(this.flash=.07,this.sinceHit=0,this.g.damageDealt+=Math.min(e,this.hp),this.g.out.number(n,e,t),!this.boss&&this.kind!==`BigDummy`){let t=Math.min(2.5,e*.03);this.vel.x+=r.x*t,this.vel.z+=r.z*t}this.lose(e,r)}}ignite(e,t,n,r=1){this.burn<=0&&(this.burnStacks=0),this.burnStacks=Math.min(n,this.burnStacks+r),this.burnRate=Math.max(e,this.burn>0?this.burnRate:0),this.burn=Math.max(this.burn,t)}takeBurn(){let e=this.burn*this.burnRate*this.burnStacks;return this.burn=0,e}lose(e,t={x:0,y:1,z:0}){this.hp-=e,this.hp<=0&&!this.dead&&(this.dead=!0,this.g.enemyDied(this,t))}setPhase(e){this.phase=e,this.phaseTime=0}update(e){if(this.spawnAge+=e,this.sinceHit+=e,this.sinceAttack+=e,this.flash=Math.max(0,this.flash-e),this.burn>0){this.burn-=e;let t=this.burnRate*this.burnStacks*e;if(this.burnShown+=t,this.burnTick+=e,this.burnTick>.5&&(this.g.out.number(this.center,this.burnShown,`burn`),this.burnShown=this.burnTick=0,this.g.out.fx(`fire`,this.center,{size:(.45+.1*this.burnStacks)*this.scale})),this.g.damageDealt+=Math.min(t,this.hp),this.lose(t),this.dead)return}let t=this.wish;if(t.x=t.y=t.z=0,this.stun>0)this.stun-=e,this.vel.x=this.vel.z=0,this.flying&&(this.vel.y=0);else if(this.time+=e,this.phaseTime+=e,this.attackCd-=e,this.leapCd-=e,this.chargeCd-=e,this.slamCd-=e,this.maxSpeed=this.speed,this.style===`Brute`?this.brute(e):this.style===`Turret`?this.plinker(e):this.style===`Swarm`?this.drone(e):this.dummy(e),this.dead)return;this.slow>0&&(this.slow-=e,this.maxSpeed*=.55),this.flying?this.fly(e):this.walk(e),this.moving=pv(this.moving,G(Math.hypot(this.vel.x,this.vel.z)/4.5,0,1.6),e,10),this.stride+=e*(this.flying?3:4+8*Math.min(1.3,this.moving))/Math.sqrt(this.scale)}walk(e){let t=this.wish,n=this.vel;if(this.grounded){let r=Math.hypot(n.x,n.z),i=Math.hypot(t.x,t.z);if(i>.01){let a=Math.min(1,8*e),o=t.x/i,s=t.z/i;n.x-=(n.x-o*r)*a,n.z-=(n.z-s*r)*a,n.x+=o*this.accel*e,n.z+=s*this.accel*e;let c=Math.hypot(n.x,n.z),l=Math.max(this.maxSpeed,r-20*e);c>l&&(n.x*=l/c,n.z*=l/c),this.yaw+=G(mv(Math.atan2(n.z,n.x)-this.yaw),-9.4*e,9.4*e)}else if(r>0){let t=Math.max(0,r-(8*r+20)*e);n.x*=t/r,n.z*=t/r}}else n.y-=n4*e;this.g.world.move(this,e,.45,!0),this.grounded&&(n.y=Math.min(0,n.y)),this.pos.y<-40&&(this.dead=!0)}fly(e){let t=this.wish,n=this.vel,r=Math.hypot(t.x,t.y,t.z),i=Math.min(1,3.2*e),a=r?t.x/r*this.maxSpeed:0,o=r?t.y/r*this.maxSpeed:0,s=r?t.z/r*this.maxSpeed:0;n.x+=(a-n.x)*i,n.y+=(o-n.y)*i,n.z+=(s-n.z)*i;let c=this.g.world;this.grounded=!1,c.move(this,e,0,!1);let l=c.groundAt(this.pos.x,this.pos.z,this.pos.y+.5)+.4;this.pos.y<l&&(this.pos.y=l,n.y=Math.max(n.y,1.5)),this.grounded=!1;let u=this.g.player.pos;this.yaw+=G(mv(Math.atan2(u.z-this.pos.z,u.x-this.pos.x)-this.yaw),-8*e,8*e)}jump(e=5.2){this.grounded&&=(this.vel.y=e,!1)}steer(e,t,n){let r=Math.hypot(e,t);if(r<.001)return;e/=r,t/=r;let i=0,a=0,o=1.7*Math.max(1,this.scale*.8);for(let e of this.g.enemies.list){if(e===this||e.dead||e.flying)continue;let t=this.pos.x-e.pos.x,n=this.pos.z-e.pos.z,r=Math.hypot(t,n);r<o&&r>.01&&(i+=t/r*(1-r/o),a+=n/r*(1-r/o))}e+=i*1.2,t+=a*1.2,r=Math.hypot(e,t)||1,e/=r,t/=r;let s=this.g.world,c={x:this.pos.x,y:this.pos.y+.7,z:this.pos.z},l=1.7+this.radius,u=s.raycast(c,{x:e,y:0,z:t},l);if(u?.solid&&u.ny<.6){let r=n=>({x:e*Math.cos(n)-t*Math.sin(n),y:0,z:e*Math.sin(n)+t*Math.cos(n)}),i=r(-.96),a=r(.96),o=!!s.raycast(c,i,l),d=!!s.raycast(c,a,l);this.grounded&&Math.random()<2.4*n&&!s.raycast({...c,y:c.y+1.2},{x:e,y:0,z:t},l)&&this.jump(6);let f=!o||!d?!o&&(d||this.flank<0)?i:a:{x:-u.nz*this.flank,y:0,z:u.nx*this.flank};e=f.x,t=f.z}this.grounded&&Math.hypot(this.vel.x,this.vel.z)<.4?(this.stuck+=n,this.stuck>.6&&(this.jump(6),this.flank=-this.flank,this.stuck=0)):this.stuck=0,this.wish.x=e,this.wish.z=t}chase(){let e=this.g.player.pos;if(e.y-this.g.world.floorAt(e.x,e.z)<2)return e;let t=null,n=25;for(let r of this.g.stage.ramps){let i=yv(r.top,e);i<n&&(n=i,t=r)}return t?this.pos.y>t.bottom.y+.6||yv(this.pos,t.bottom)<1.6?t.top:t.bottom:e}melee(){let e=this.kind===`BigDummy`,t=e?2.4:1.45,n=this.g.player;this.attackCd>0||yv(this.pos,n.pos)>t||Math.abs(n.pos.y-this.pos.y)>(e?3:1.6)||(this.attackCd=e?1.4:1,this.sinceAttack=0,n.damage((e?22:8)*this.damageMult,this.pos))}dummy(e){let t=this.g,n=t.player,r=this.chase(),i=r.x-this.pos.x,a=r.z-this.pos.z,o=Math.hypot(i,a)||.01,s={x:i/o,z:a/o},c={x:-s.z,z:s.x},l=n.forward;switch(this.style){case`Rusher`:if(this.phase===0)this.maxSpeed=this.speed*1.15,this.steer(s.x,s.z,e),o<6.5&&o>2.5&&this.leapCd<=0&&this.grounded&&(this.setPhase(1),t.out.sound(`charge`,this.pos,.6,1.4));else if(this.phase===1){if(this.yaw=Math.atan2(s.z,s.x),this.phaseTime>.45){let e=Math.min(o*1.4,10);this.vel={x:s.x*e,y:4.2,z:s.z*e},this.grounded=!1,this.setPhase(2)}}else this.phaseTime>.3&&this.grounded&&(this.leapCd=2.5,this.setPhase(0));break;case`Flanker`:{let t=n.pos.x+(-l.x-l.z*this.flank)*.707*4.5-this.pos.x,r=n.pos.z+(-l.z+l.x*this.flank)*.707*4.5-this.pos.z,i=Math.hypot(t,r)||.01;this.phase===0?(this.maxSpeed=this.speed*1.2,this.steer(t/i+c.x*this.flank*.5,r/i+c.z*this.flank*.5,e),(i<2||o<3||this.phaseTime>8)&&this.setPhase(1)):(this.steer(s.x,s.z,e),o>14&&this.setPhase(0));break}case`ZigZag`:{let t=Math.sin(this.time*3.2)*.9;this.steer(s.x+c.x*t,s.z+c.z*t,e);break}default:{let n=-(l.x*s.x+l.z*s.z)<.3;if(this.phase===0){if(o>11.5)this.steer(s.x,s.z,e);else{let t=G((o-9)/3,-1,1);this.steer(c.x*this.flank+s.x*t,c.z*this.flank+s.z*t,e)}this.time%4<e&&(this.flank=-this.flank),(t.weapon.reloading||n)&&o<12&&this.phaseTime>1&&this.setPhase(1)}else this.maxSpeed=this.speed*1.35,this.steer(s.x,s.z,e),this.phaseTime>3&&this.setPhase(0)}}n.pos.y-this.pos.y>1.8&&o<3.5&&Math.random()<1.8*e&&this.jump(6),this.melee()}brute(e){let t=this.g,n=t.player,r=this.chase(),i=r.x-this.pos.x,a=r.z-this.pos.z,o=Math.hypot(i,a)||.01,s={x:i/o,y:0,z:a/o};switch(this.boss&&!this.enraged&&this.hp<this.maxHp*.5&&(this.enraged=!0,this.speed*=1.25,t.out.banner(`INSPECTOR: "I am escalating this."`,`#ff5a3a`,3),t.out.sound(`roar`,this.pos,1,.8),t.spawnNear(this.pos,`Drone`,5)),this.phase){case 0:if(this.steer(s.x,s.z,e),this.chargeCd<=0&&o>4&&o<24){let e=Math.random();this.setPhase(this.boss&&e<.35?4:this.boss&&e<.65?6:1),t.out.sound(`roar`,this.pos)}break;case 1:this.yaw=Math.atan2(s.z,s.x),this.lock=s,this.phaseTime>.8&&this.setPhase(2);break;case 2:this.maxSpeed=15,this.accel=60,this.wish.x=this.lock.x,this.wish.z=this.lock.z,(this.phaseTime>.35&&Math.hypot(this.vel.x,this.vel.z)<2||this.phaseTime>1.4)&&(t.out.sound(`slam`,this.pos,.7),t.out.shake(.4),this.setPhase(3));break;case 4:if(this.yaw=Math.atan2(s.z,s.x),this.phaseTime>.7){let e=Math.min(o/1.1,16);this.vel={x:s.x*e,y:9.8*.55,z:s.z*e},this.grounded=!1,this.setPhase(5)}break;case 5:this.phaseTime>.3&&this.grounded&&(this.slam(7,28),this.setPhase(3));break;case 6:{if(this.yaw=Math.atan2(s.z,s.x),this.phaseTime<.7)break;let e=this.enraged?28:20,n=Math.random();for(let r=0;r<e;r++){let i=(r+n)/e*W;t.shots.fire({from:{x:this.pos.x,y:this.pos.y+.75,z:this.pos.z},dir:{x:Math.cos(i),y:0,z:Math.sin(i)},speed:10,damage:12*this.damageMult,color:`#ff3a20`,size:.24,enemy:!0})}t.out.sound(`enemyShot`,this.pos,1,.6),this.sinceAttack=0,this.setPhase(3);break}default:this.accel=20.48,this.maxSpeed=this.speed*.5,this.phaseTime>(this.enraged?.6:1)&&(this.chargeCd=this.boss?K(1.5,3):K(4,6),this.setPhase(0))}o<3.4&&this.slamCd<=0&&this.phase!==1&&this.phase<4&&Math.abs(n.pos.y-this.pos.y)<2.5&&(this.slamCd=4,this.slam(4.2,20)),this.melee()}slam(e,t){this.sinceAttack=0;let n=this.g,r=n.player,i=yv(r.pos,this.pos);n.out.fx(`ring`,this.pos,{color:`#ffb03a`,size:e}),n.out.fx(`dust`,this.pos,{size:3}),n.out.sound(`slam`,this.pos),n.out.shake(G(1.2-i/20,0,.9)),i<e&&r.pos.y-this.pos.y<1.2&&(r.damage(t*this.damageMult,this.pos),r.launch((r.pos.x-this.pos.x)/(i||1)*5,4.5,(r.pos.z-this.pos.z)/(i||1)*5))}plinker(e){let t=this.g,n=t.player,r=n.pos.x-this.pos.x,i=n.pos.z-this.pos.z;if(this.phase!==2&&(this.yaw+=mv(Math.atan2(i,r)-this.yaw)*Math.min(1,4*e),this.maxSpeed=0),this.phase===0)this.attackCd<=0&&yv(this.pos,n.pos)<60&&(this.setPhase(1),t.out.sound(`charge`,this.pos,.7));else if(this.phase===1){if(this.phaseTime<.45)return;let e={x:this.pos.x+Math.cos(this.yaw)*.8,y:this.pos.y+.96,z:this.pos.z+Math.sin(this.yaw)*.8},r=n.center,i=bv(e,r)/14*.5;if(t.shots.fire({from:e,dir:{x:r.x+n.vel.x*i-e.x,y:r.y+n.vel.y*i*.5-e.y,z:r.z+n.vel.z*i-e.z},speed:14,damage:8*this.damageMult,color:`#ff3a20`,size:.2,enemy:!0}),t.out.sound(`enemyShot`,this.pos),this.attackCd=K(2,2.8),this.sinceAttack=0,++this.volleys<this.volleysToMove){this.setPhase(0);return}this.goal={...this.pos};for(let e=0;e<10;e++){let e={x:this.pos.x+K(-8,8),y:this.pos.y,z:this.pos.z+K(-8,8)};if(!(yv(e,this.pos)<3||!t.stage.inside(e.x,e.z,3)||t.world.overlaps(e,.6,1.4))&&t.world.clear3({...e,y:e.y+1},n.center)){this.goal=e;break}}this.volleys=0,this.volleysToMove=hv(2,3),this.jump(),this.setPhase(2)}else{let t=this.goal.x-this.pos.x,n=this.goal.z-this.pos.z;this.maxSpeed=3.8,Math.hypot(t,n)<.7||this.phaseTime>2.5?this.setPhase(0):this.steer(t,n,e)}}drone(e){let t=this.g,n=t.player,r=n.center,i=bv(this.center,r),a=this.wish,o=t.enemies;switch(this.phase){case 0:{this.orbit+=e*this.speed*.6/this.orbitR;let n=r.x+Math.cos(this.orbit)*this.orbitR-this.pos.x,s=r.y+this.orbitH+.6*Math.sin(this.time*1.3)-this.pos.y,c=r.z+Math.sin(this.orbit)*this.orbitR-this.pos.z,l=Math.hypot(n,s,c)||1;a.x=n/l+Math.sin(this.time*3)*.3,a.y=s/l,a.z=c/l+Math.cos(this.time*2)*.3,i>25&&(this.maxSpeed=this.speed*2),this.phaseTime>2.5&&i<16&&!o.diving&&Math.random()<e*.8&&(o.diving=this,this.setPhase(1),t.out.sound(`swoop`,this.pos,.8));break}case 1:this.maxSpeed=this.speed*.3,a.x=Math.sin(this.phaseTime*40),a.z=Math.cos(this.phaseTime*37),a.y=.2,this.phaseTime>.45&&(this.lock={x:r.x+n.vel.x*.2-this.pos.x,y:r.y+n.vel.y*.2-this.pos.y,z:r.z+n.vel.z*.2-this.pos.z},this.setPhase(2));break;case 2:this.maxSpeed=this.speed*1.9,a.x=this.lock.x,a.y=this.lock.y,a.z=this.lock.z,this.phaseTime>1.3&&this.setPhase(3);break;default:{let e=Math.hypot(this.lock.x,this.lock.y,this.lock.z)||1;a.x=this.lock.x/e*.4,a.y=1,a.z=this.lock.z/e*.4,this.phaseTime>.8&&(o.diving===this&&(o.diving=null),this.orbit=Math.atan2(this.pos.z-r.z,this.pos.x-r.x),this.setPhase(0))}}i<1.15&&(n.damage(6*this.damageMult,this.pos),this.dead=!0,t.enemyDied(this,{x:0,y:1,z:0},!1))}},i4=class{g;list=[];diving=null;constructor(e){this.g=e}spawn(e,t){let n=new r4(this.g,e,t);return this.list.push(n),n}clear(){this.list=[],this.diving=null}update(e){for(let t of[...this.list])t.dead||t.update(e);this.diving?.dead&&(this.diving=null),this.list=this.list.filter(e=>!e.dead)}raycast(e,t,n,r,i){let a=null;for(let o of this.list){if(o.dead||i?.has(o))continue;let s=a4(e,t,a?a.t:n,o.pos,o.radius+r,o.pos.y-r,o.pos.y+o.height+r);s!==null&&(a={t:s,enemy:o})}return a}};function a4(e,t,n,r,i,a,o){let s=e.x-r.x,c=e.z-r.z,l=t.x*t.x+t.z*t.z,u=s*t.x+c*t.z,d=s*s+c*c-i*i,f=0,p=n;if(l<1e-9){if(d>0)return null}else{let e=u*u-l*d;if(e<0)return null;let t=Math.sqrt(e);f=Math.max(f,(-u-t)/l),p=Math.min(p,(-u+t)/l)}if(Math.abs(t.y)<1e-9){if(e.y<a||e.y>o)return null}else{let n=(a-e.y)/t.y,r=(o-e.y)/t.y;f=Math.max(f,Math.min(n,r)),p=Math.min(p,Math.max(n,r))}return f<=p?f:null}var o4=`SM_Mark_Star`,s4=new Set([`Red Dot`,`Holo Sight`,`Prism Sight`,`Thermal Sight`]),c4=[``,`Mk I`,`Mk II`,`Mk III`],l4=[1,1,1.12,1.25],u4=new Set([`spread`,`reloadTime`,`recoil`,`aimTime`]),d4=(e,t)=>{let n=e.flat??e.pct??0,r=u4.has(e.stat)===n<0?1+.5*(t-1):1;return e.flat?{stat:e.stat,flat:n*r}:{stat:e.stat,pct:n*r}},f4=class{parts=[];stats=fy(`Pistol`);tagCounts={};name=`Test Frame`;firingSquad=!1;daisyChain=!1;hybrids=new Set;version=0;onAnnounce=()=>{};announced=new Set;constructor(){this.recompute()}def(e){return Y[this.parts[e].def]}occupied(e,t){return this.parts.some(n=>n.parent===e&&n.slot===t)}count(e){return this.parts.reduce((t,n)=>t+ +(n.def===e),0)}scaleOf(e){return l4[this.parts[e].mark]}path(e,t){if(e<0)return iy[t];let n=this.parts[e],r=this.def(e);return`${this.path(n.parent,n.slot)} > ${r.name}${r.children.length>1?` > slot ${t+1}`:``}`}freeSlots(e){if(this.parts.length>=40)return[];let t=[],n=iy.indexOf(e);return this.occupied(-1,n)||t.push({parent:-1,index:n,type:e,path:this.path(-1,n)}),this.parts.forEach((n,r)=>this.def(r).children.forEach((n,i)=>{n.type===e&&!this.occupied(r,i)&&t.push({parent:r,index:i,type:e,path:this.path(r,i)})})),t}replaceable(e){return this.parts.flatMap((t,n)=>this.def(n).slot===Y[e].slot&&t.def!==e&&this.def(n).slot!==`Receiver`?[n]:[])}upgradable(e){return this.parts.flatMap((t,n)=>t.mark<3&&(e===void 0||t.def===e)?[n]:[])}upgrade(e){return!this.parts[e]||this.parts[e].mark>=3?!1:(this.parts[e].mark++,this.recompute(),!0)}seat(e){let t=this.parts[e];return{parent:t.parent,index:t.slot,type:this.def(e).slot,path:this.path(t.parent,t.slot)}}fits(e){return[...this.freeSlots(Y[e].slot).map(e=>({...e,use:`free`,part:-1})),...this.upgradable(e).map(e=>({...this.seat(e),use:`mark`,part:e})),...this.replaceable(e).map(e=>({...this.seat(e),use:`replace`,part:e}))]}lost(e,t){let n=Y[t].children;return this.parts.flatMap((t,r)=>t.parent===e&&n[t.slot]?.type!==this.def(r).slot?[this.def(r).name]:[])}socketLocal(e,t){if(e>=0){let{p:n,q:r}=this.def(e).children[t].at,i=this.scaleOf(e);return{p:{x:n.x*i,y:n.y*i,z:n.z*i},q:r}}let n=iy[t];if(n===`Barrel`){let e=vy[this.stats.route];return{p:{...e,x:e.x-.02},q:Cv.q}}return{p:_y[n],q:Cv.q}}partXf(e){let{parent:t,slot:n}=this.parts[e],r=this.socketLocal(t,n);return t<0?r:ny(this.partXf(t),r)}socketXf(e){let t=this.socketLocal(e.parent,e.index);return e.parent<0?t:ny(this.partXf(e.parent),t)}install(e,t,n=1){let r=Y[e];return!r||this.parts.length>=40||this.occupied(t.parent,t.index)||(t.parent<0?iy[t.index]:this.def(t.parent)?.children[t.index]?.type)!==r.slot?!1:(this.parts.push({def:e,parent:t.parent,slot:t.index,mark:n}),this.recompute(),!0)}add(e){let t=this.freeSlots(Y[e].slot)[0];return!!t&&this.install(e,t)}remove(e){let t=new Set([e]);for(let e=!0;e;)e=!1,this.parts.forEach((n,r)=>{!t.has(r)&&t.has(n.parent)&&(t.add(r),e=!0)});let n=new Map,r=this.parts.filter((e,r)=>!t.has(r)&&(n.set(r,n.size),!0));this.parts=r.map(e=>({...e,parent:e.parent<0?-1:n.get(e.parent)})),this.recompute()}swap(e,t){let n=Y[t].children;for(let t=this.parts.length-1;t>e;t--){let r=this.parts[t];r?.parent===e&&n[r.slot]?.type!==this.def(t).slot&&this.remove(t)}this.parts[e]={...this.parts[e],def:t,mark:1},this.recompute()}setRoute(e){let t=this.parts.findIndex(e=>e.parent===-1&&iy[e.slot]===`Receiver`);t>=0&&this.remove(t),e!==`Pistol`&&this.add(Sy(e))}muzzles(){let e=[];return this.occupied(-1,iy.indexOf(`Barrel`))||e.push({p:vy[this.stats.route],dir:{x:1,y:0,z:0}}),this.parts.forEach((t,n)=>{let r=this.def(n),i=r.slot===`Barrel`;if(!i&&!r.children.some(e=>e.type===`Barrel`))return;let a=this.partXf(n),o=this.scaleOf(n),s=t=>{let n=ny(a,t);e.push({p:n.p,dir:Tv(n.q,{x:1,y:0,z:0})})};i&&s({p:{x:r.muzzle.x*o,y:r.muzzle.y*o,z:r.muzzle.z*o},q:Cv.q}),r.children.forEach((e,t)=>{e.type===`Barrel`&&!this.occupied(n,t)&&s(this.socketLocal(n,t))})}),e}launchers(e){return this.parts.flatMap((t,n)=>{let r=this.def(n);return r.flags.includes(e)&&r.muzzle?[{at:ty(this.partXf(n),r.muzzle),mark:t.mark}]:[]})}recompute(){let e={},t={},n=(e,t,n)=>{e[t]=(e[t]??0)+n},r={};for(let e of sy)r[e]=0;let i=this.parts.reduce((e,t,n)=>this.def(n).convertTo??e,`Pistol`),a=fy(i),o=a.damage,s=this.stats.tier,c=this.stats.route,l=new Map,u=0;this.parts.forEach((o,s)=>{let c=this.def(s),d=l.get(o.def)??0,f=Math.max(.2,1-.2*d);l.set(o.def,d+1);let p=(r,i=1)=>{r.flat&&n(e,r.stat,r.flat*i),r.pct&&n(t,r.stat,r.pct*i*f)};for(let e of c.mods)p(d4(e,o.mark));for(let e of c.up)p(e,o.mark-1);for(let e of c.flags)a.flags.set(e,(a.flags.get(e)??0)+o.mark);for(let e of c.tags)r[e]+=o.mark;a.bulk+=c.bulk*(1+(c.bulk>0?.35:.5)*(o.mark-1)),i!==`Pistol`&&c.route===i&&c.slot!==`Receiver`&&a.routeParts++,c.slot===`Magazine`&&u++}),a.bulk=Math.max(0,Math.round(a.bulk)),this.tagCounts=r;let d=a.path,f=e=>a.flags.get(e)??0;for(let e of sy)d[e]=Ey(r[e]);if(this.hybrids=new Set(r2.filter(e=>e.tags.every(e=>r[e]>=3)).map(e=>e.name)),d.Precision>=1&&n(e,`critChance`,.15),d.Precision>=2&&(a.headshotMult=Math.max(2,a.headshotMult+1)),d.Auto>=1&&n(t,`fireRate`,.2),d.Split>=1&&n(e,`splits`,d.Split>=2?4:2),d.Bounce>=1&&n(e,`ricochets`,d.Bounce>=3?3:1),a.bounceDamage=(d.Bounce>=2?.2:0)+(f(`superball`)?.1+.15*f(`superball`):0),d.Fire>=1&&!f(`ignite`)&&a.flags.set(`ignite`,1),a.burnDamage*=1+.5*Math.max(0,f(`ignite`)-1),d.Fire>=2&&(a.burnStacks=5),a.chain+=f(`chain`)+ +(d.Shock>=1),d.Boom>=1&&(a.blastScale+=.4),this.hybrids.has(`Dirty Bomb`)&&(a.blastScale+=Math.min(.6,a.bulk*.006)),f(`airburst`)&&(a.blastScale+=.1+.1*f(`airburst`)),f(`blast`)&&(a.blastRadius=Math.max(a.blastRadius,1.6),a.blastDamage=.15+.15*f(`blast`)),a.routeSet=a.routeParts>=2,a.routeSet)switch(i){case`Scattergun`:n(e,`pellets`,2);break;case`Autorifle`:n(t,`fireRate`,.15);break;case`Torch`:n(t,`projSpeed`,.3);break;case`Arc Welder`:n(t,`projSpeed`,.4);break;case`Mortar`:n(e,`magSize`,2);break;case`Ripper`:n(e,`ricochets`,1);break;case`Junk Cannon`:n(t,`fireRate`,.2)}let p=(n,r=a[n])=>(r+(e[n]??0))*Math.max(.1,1+(t[n]??0));for(let e of[`damage`,`fireRate`,`reloadTime`,`spread`,`projSpeed`,`zoom`,`recoil`,`critMult`])a[e]=p(e);for(let e of[`ricochets`,`splits`,`pierce`])a[e]=Math.round(p(e));a.magSize=Math.max(1,Math.round(p(`magSize`))),a.pellets=Math.max(1,Math.round(p(`pellets`))),a.critChance=Math.min(1,Math.max(0,p(`critChance`))),f(`penetrator`)&&(a.pierce=99),f(`beltFeed`)&&(a.magSize=60+60*f(`beltFeed`),a.reloadTime=3,a.shellReload=!1),a.tier=ly(a.bulk),a.aimTime=Math.max(.05,(cy[a.tier].aim+(e.aimTime??0))*Math.max(.1,1+(t.aimTime??0))),a.damageMult=(a.tier===3?1.25:1)*(d.Junk>=1?1+.005*a.bulk:1),d.Junk>=2&&(a.armor=Math.min(.4,a.bulk*.004)),a.power=a.damage/o*a.damageMult,this.stats=a,a.barrels=this.muzzles().length,this.firingSquad=a.barrels>=4,this.daisyChain=u>=2;let m=`#ffd23a`;i!==c&&i!==`Pistol`&&this.announce(`route:${i}`,`CONVERTED: ${i}. Its own parts now show up in crates`,m),a.routeSet&&this.announce(`routeset:${i}`,`${i} SET: ${py[i]}`,m);for(let e of sy)for(let t=1;t<=d[e];t++)this.announce(`set:${e}:${t}`,`${e.toUpperCase()} ${[`I`,`II`,`III`][t-1]}: ${e2[e].steps[t-1]}`,oy[e].color);for(let e of r2)this.hybrids.has(e.name)&&this.announce(`hybrid:${e.name}`,`${e.name.toUpperCase()}! ${e.desc}`,e.color);this.firingSquad&&this.announce(`FiringSquad`,`FIRING SQUAD! Barrels fire in sequence`,`#5dff7a`),this.daisyChain&&this.announce(`DaisyChain`,`DAISY CHAIN! Empty every mag, then one reload refills all and fires a free volley`,m),a.tier!==s&&a.tier>0&&this.announce(`tier:${a.tier}`,`BULK TIER: ${cy[a.tier].name} - ${d.Junk>=2?`and it does not slow you down`:cy[a.tier].note}`,`#ff8a2a`),this.name=this.buildName(),this.version++}announce(e,t,n){this.announced.has(e)||(this.announced.add(e),this.onAnnounce(e,t,n))}buildName(){if(!this.parts.length)return`Test Frame`;let{route:e,tier:t,barrels:n}=this.stats,r=null;this.parts.forEach((e,t)=>{let i=this.def(t);i.slot!==`Receiver`&&!(n>=2&&i.name===`Barrel Splitter`)&&(!r||i.bulk>r.bulk)&&(r=i)});let i=sy.reduce((e,t)=>this.tagCounts[t]>this.tagCounts[e]?t:e),a=[`Pistol`,`Gun`,`Cannon`,`Monstrosity`][t],o=[``,``,`Double`,`Triple`,`Quad`,`Quint`,`Six`][n]??`${n}`,s=[oy[i].adjective];if(n>=2&&s.push(`${o}-Barreled`),r)s.push(r.name);else if(n<2)return e;return s.push(e===`Pistol`?a:e),e!==`Pistol`&&t>=2&&s.push(a),s.join(` `)}meshes(){return[{mesh:hy,xf:Cv,part:-1,scale:1},{mesh:my[this.stats.route],xf:Cv,part:-1,scale:1},...this.parts.flatMap((e,t)=>{let n=this.def(t).mesh,r=this.partXf(t),i=this.scaleOf(t),a=Cy.get(n),o=[{mesh:n,xf:r,part:t,scale:i}];if(a)for(let n=1;n<e.mark;n++)o.push({mesh:o4,part:t,scale:1,xf:ny(r,{p:{x:(a.min.x*.65+a.max.x*.35)*i+(n-1)*.026,y:(a.min.y+a.max.y)/2*i,z:a.min.z*i},q:Cv.q})});return o})]}bounds(){let e={x:-.15,y:-.17,z:-.03},t={x:.17,y:.06,z:.03};for(let{mesh:n,xf:r,scale:i}of this.meshes()){let a=Cy.get(n);if(a)for(let n=0;n<8;n++){let o=ty(r,{x:(n&1?a.max.x:a.min.x)*i,y:(n&2?a.max.y:a.min.y)*i,z:(n&4?a.max.z:a.min.z)*i});e.x=Math.min(e.x,o.x),e.y=Math.min(e.y,o.y),e.z=Math.min(e.z,o.z),t.x=Math.max(t.x,o.x),t.y=Math.max(t.y,o.y),t.z=Math.max(t.z,o.z)}}return{min:e,max:t}}rootOptic(){return this.parts.findIndex(e=>e.parent===-1&&iy[e.slot]===`Optic`)}sightPoint(){let e=this.rootOptic();if(e<0)return{x:0,y:.053,z:0};let t=Cy.get(this.def(e).mesh),n=this.scaleOf(e);return t?.lens&&s4.has(this.def(e).name)?{x:0,y:_y.Optic.y+t.lens.y*n,z:t.lens.z*n}:{x:0,y:_y.Optic.y+(t?.max.y??.05)*n+.004,z:0}}},p4=-1,m4=-2,h4={start:5,perRun:2,perWin:2,max:30,frame:2},g4=.025,_4={"Red Dot":1,"Holo Sight":1,"Rail Adapter":1,"Padded Stock":1,Foregrip:1,"Laser Sight":1,"Quickscope Stock":1,"Barrel Splitter":3,"Grenade Tube":3,"Penetrator Rounds":3,"Second Gun":3,"Capacitor Cell":3,"Blast Plate":3,"Double Pump":4,"Belt Feed":4,"Anti-Material Barrel":4,Compactor:4,"Cluster Shells":4,"Airburst Fuse":1,"Twin Bracket":3,"Little Buddy":3,"Fuel Tank":3,"Step-Up Transformer":3,"Fork Electrode":3},v4=e=>e.slot===`Receiver`?h4.frame:_4[e.name]??2,y4=()=>Math.min(h4.max,h4.start+h4.perRun*X.runs+h4.perWin*X.wins),b4=e=>e.parts.reduce((e,t)=>e+v4(Y[t.def])*t.mark,0),x4=new Set([`Long Barrel`,`Sawn Stub`,`Barrel Splitter`,`Rubber Liner`,`Red Dot`,`Drum Mag`,`Rail Adapter`,`Padded Stock`,`Foregrip`,`Laser Sight`,`Flechette Box`,`Superball Mag`,`Incendiary Rounds`,`Blowtorch Nozzle`,`Powder Keg`,`Rocket Stock`,`Coil Barrel`,`Taser Prongs`]),S4=e=>x4.has(e.name)||e.price&&p2(`Part:${e.name}`)?`yes`:m2(e)?X.seen.includes(`Part:${e.name}`)?`yes`:`find`:`workshop`,C4=e=>e===`Pistol`||p2(`Frame:${e}`),w4=(e,t)=>e.def(t).slot===`Receiver`;function T4(e=X.build,t=X.frame,n=y4()){let r=new f4;t!==`Pistol`&&C4(t)&&r.setRoute(t);let i=r.parts.length-1,a=new Map;return e.forEach((e,t)=>{let o=xy(e.part),s=Y[o],c=e.parent===p4?-1:e.parent===m4?i:a.get(e.parent)??NaN;if(!s||Number.isNaN(c)||e.parent===m4&&i<0||S4(s)!==`yes`||s.route&&s.route!==r.stats.route||b4(r)+v4(s)>n)return;let l=Math.min(3,Math.max(1,e.mark??1));for(;l>1&&b4(r)+v4(s)*l>n;)l--;r.install(o,{parent:c,index:e.slot},l)&&a.set(t,r.parts.length-1)}),r}function E4(e){let t=e.parts.findIndex((t,n)=>w4(e,n)),n=e.parts.map((e,t)=>t).filter(e=>e!==t);X.frame=e.stats.route,X.build=n.map(r=>{let i=e.parts[r];return{part:Y[i.def].name,parent:i.parent<0?p4:i.parent===t?m4:n.indexOf(i.parent),slot:i.slot,mark:i.mark}}),d2()}function e3(e){let t=[],n=(r,i,a)=>{let o=r<0?iy[i]:e.def(r).children[i].type,s=e.parts.findIndex(e=>e.parent===r&&e.slot===i);o===`Receiver`?s>=0&&e.def(s).children.forEach((e,t)=>n(s,t,a)):(t.push({parent:r,index:i,type:o,path:``,depth:a,part:s}),s>=0&&e.def(s).children.forEach((e,t)=>n(s,t,a+1)))};return iy.forEach((e,t)=>n(-1,t,0)),t}function t3(e,t=y4()){for(let n=0;n<60;n++){let n=Y.map((e,t)=>t).filter(n=>{let r=Y[n];return r.slot!==`Receiver`&&S4(r)===`yes`&&(!r.route||r.route===e.stats.route)&&b4(e)+v4(r)<=t&&e.freeSlots(r.slot).length});if(!n.length)return;let r=n[Math.floor(Math.random()*n.length)],i=e.freeSlots(Y[r].slot);e.install(r,i[Math.floor(Math.random()*i.length)])}}function n3(e,t=y4()){let n=new f4,r=e2[e].weapon;C4(r)&&h4.frame<=t&&n.setRoute(r);let i=(e,r)=>{let i=Y[e];return i.slot!==`Receiver`&&S4(i)===`yes`&&r(i)&&(!i.route||i.route===n.stats.route)&&b4(n)+v4(i)<=t&&n.freeSlots(i.slot).length>0},a=e=>{for(let t=0;t<20;t++){let t=Y.map((e,t)=>t).filter(t=>i(t,e)&&n.count(t)<1).sort((e,t)=>v4(Y[t])-v4(Y[e]));if(!t.length)return;n.add(t[0])}};a(t=>t.tags.includes(e));for(let r=0;r<12;r++){let r=n.upgradable().find(r=>n.def(r).tags.includes(e)&&n.def(r).slot!==`Receiver`&&b4(n)+v4(n.def(r))<=t);if(r===void 0)break;n.upgrade(r)}return a(e=>e.children.length>0),a(()=>!0),n}var r3=8,i3=1e-6;function a3(e,t,n,r,i,a,o,s=0,c={}){let l=Math.cos(s),u=Math.sin(s),d=Math.abs(l)*r+Math.abs(u)*i,f=Math.abs(u)*r+Math.abs(l)*i;return{kind:e,cx:t,cz:n,hx:r,hz:i,cos:l,sin:u,y0:a,y1:o,wall:!1,sky:1/0,stamp:0,thin:e===`box`&&Math.min(r,i)<=1.5&&o-a<=5,x0:t-d,x1:t+d,z0:n-f,z1:n+f,...c}}function o3(e,t,n){if(e.kind===`box`)return e.y1;if(e.kind===`ramp`)return e.y0+(e.y1-e.y0)*Math.min(1,Math.max(0,(t+e.hx)/(2*e.hx)));let r=e.field,i=r.n,a=Math.min(1,Math.max(0,(t+e.hx)/(2*e.hx)))*(i-1),o=Math.min(1,Math.max(0,(n+e.hz)/(2*e.hz)))*(i-1),s=Math.min(i-2,Math.floor(a)),c=Math.min(i-2,Math.floor(o)),l=a-s,u=o-c,d=c*i+s;return e.y0+(r.h[d]*(1-l)+r.h[d+1]*l)*(1-u)+(r.h[d+i]*(1-l)+r.h[d+i+1]*l)*u}var s3=class{solids=[];terrain=null;cells=new Map;stamp=0;clear(){this.solids=[],this.cells.clear(),this.terrain=null}floorAt(e,t){return this.terrain?this.terrain.at(e,t):0}add(e){return this.solids.push(e),this.eachCell(e,t=>{let n=this.cells.get(t);n?n.push(e):this.cells.set(t,[e])}),e}remove(e){this.solids=this.solids.filter(t=>t!==e),this.eachCell(e,t=>{let n=this.cells.get(t);n&&this.cells.set(t,n.filter(t=>t!==e))})}eachCell(e,t){for(let n=Math.floor(e.x0/r3);n<=Math.floor(e.x1/r3);n++)for(let r=Math.floor(e.z0/r3);r<=Math.floor(e.z1/r3);r++)t(n*4096+r)}near(e,t,n,r,i){let a=++this.stamp;for(let o=Math.floor(e/r3);o<=Math.floor(n/r3);o++)for(let s=Math.floor(t/r3);s<=Math.floor(r/r3);s++){let c=this.cells.get(o*4096+s);if(c)for(let o of c)o.stamp===a||o.x1<e||o.x0>n||o.z1<t||o.z0>r||(o.stamp=a,i(o))}}groundAt(e,t,n=1e9,r=0){let i=this.floorAt(e,t);return this.near(e-r,t-r,e+r,t+r,a=>{let o=e-a.cx,s=t-a.cz,c=o*a.cos+s*a.sin,l=-o*a.sin+s*a.cos,u=a.kind===`box`?r:0;if(Math.abs(c)>a.hx+u||Math.abs(l)>a.hz+u)return;let d=o3(a,c,l);d<=n&&d>i&&(i=d)}),i}raycast(e,t,n,r){let i=n,a=0,o=0,s=0,c=null,l=!1;if(this.terrain){let n=this.terrain.raycast(e,t,i);if(n>=0){let[r,c]=this.terrain.slope(e.x+t.x*n,e.z+t.z*n),u=Math.hypot(r,1,c);i=n,a=-r/u,o=1/u,s=-c/u,l=!0}}else if(t.y<-1e-6&&e.y>=0){let n=-e.y/t.y;n<i&&(i=n,o=1,a=s=0,l=!0)}let u=++this.stamp,d=Math.floor(e.x/r3),f=Math.floor(e.z/r3),p=t.x>0?1:-1,m=t.z>0?1:-1,h=Math.abs(t.x)>i3?r3/Math.abs(t.x):1/0,g=Math.abs(t.z)>i3?r3/Math.abs(t.z):1/0,_=Math.abs(t.x)>i3?((p>0?d+1:d)*r3-e.x)/t.x:1/0,v=Math.abs(t.z)>i3?((m>0?f+1:f)*r3-e.z)/t.z:1/0;for(let n=0;n<200;n++){let n=this.cells.get(d*4096+f);if(n)for(let d of n){if(d.stamp===u||(d.stamp=u,r&&r(d)))continue;let n=c3(d,e,t,i);n&&e.y+t.y*n.t<d.sky&&(i=n.t,a=n.nx,o=n.ny,s=n.nz,c=d,l=!0)}if(Math.min(_,v)>i||(_<v?(d+=p,_+=h):(f+=m,v+=g),Math.abs(d)>40||Math.abs(f)>40))break}return l?{t:i,nx:a,ny:o,nz:s,solid:c}:null}clear3(e,t){let n=t.x-e.x,r=t.y-e.y,i=t.z-e.z,a=Math.hypot(n,r,i);return a<.01||!this.raycast(e,{x:n/a,y:r/a,z:i/a},a-.02)}overlaps(e,t,n,r=0){let i=!1;return this.near(e.x-t,e.z-t,e.x+t,e.z+t,a=>{if(i||e.y+n<=a.y0)return;let o=e.x-a.cx,s=e.z-a.cz,c=o*a.cos+s*a.sin,l=-o*a.sin+s*a.cos,u=Math.min(a.hx,Math.max(-a.hx,c)),d=Math.min(a.hz,Math.max(-a.hz,l));(c-u)**2+(l-d)**2>=t*t||o3(a,u,d)>e.y+r+.01&&(i=!0)}),i}move(e,t,n,r){let i={hitWall:!1,landed:!1},a=Math.hypot(e.vel.x,e.vel.y,e.vel.z)*t,o=Math.max(1,Math.ceil(a/(e.radius*.6))),s=t/o;for(let t=0;t<o;t++){e.pos.x+=e.vel.x*s,e.pos.z+=e.vel.z*s;let t=e.grounded?n:.12;for(let n=0;n<3&&this.pushOut(e,t,i);n++);this.terrain&&!e.climbs&&this.cliff(e,i);let a=e.grounded;(!a||e.vel.y>0)&&(e.pos.y+=e.vel.y*s),e.vel.y>0&&(this.ceiling(e),e.pos.y=Math.max(e.pos.y,this.floorAt(e.pos.x,e.pos.z)));let o=this.groundAt(e.pos.x,e.pos.z,e.pos.y+(a?n:Math.max(.12,-e.vel.y*s+.02)),e.radius*.5);if(e.vel.y<=0&&e.pos.y<=o+.001){if(e.pos.y=o,!a)return i.landed=!0,e.grounded=!0,this.groundNormal(e),i}else a&&e.vel.y<=0?r&&e.pos.y-o<=n?e.pos.y=o:e.grounded=!1:e.vel.y>0&&(e.grounded=!1)}return e.grounded&&this.groundNormal(e),i}cliff(e,t){let n=this.terrain,r=n.at(e.pos.x,e.pos.z)-e.pos.y;if(r<.02)return;let[i,a]=n.slope(e.pos.x,e.pos.z),o=Math.hypot(i,a);if(o<1.3)return;let s=-i/o,c=-a/o,l=Math.min(.5,r/o),u=e.vel.x*s+e.vel.z*c;e.pos.x+=s*l,e.pos.z+=c*l,u<0&&(e.vel.x-=s*u,e.vel.z-=c*u),t.hitWall=!0}groundNormal(e){let t=.15,n=e.pos.y+.3,r=(this.groundAt(e.pos.x+t,e.pos.z,n)-this.groundAt(e.pos.x-t,e.pos.z,n))/(2*t),i=(this.groundAt(e.pos.x,e.pos.z+t,n)-this.groundAt(e.pos.x,e.pos.z-t,n))/(2*t);if(Math.hypot(r,i)>1.3){e.groundNx=0,e.groundNy=1,e.groundNz=0;return}let a=Math.hypot(r,1,i);e.groundNx=-r/a,e.groundNy=1/a,e.groundNz=-i/a}ceiling(e){this.near(e.pos.x-e.radius,e.pos.z-e.radius,e.pos.x+e.radius,e.pos.z+e.radius,t=>{e.pos.y>=t.y0||e.pos.y+e.height<=t.y0||(e.pos.y=t.y0-e.height,e.vel.y=0)})}pushOut(e,t,n){let r=!1,i=e.pos,a=e.radius;return this.near(i.x-a,i.z-a,i.x+a,i.z+a,o=>{if(i.y+e.height<=o.y0||i.y+t>=o.y1)return;let s=i.x-o.cx,c=i.z-o.cz,l=s*o.cos+c*o.sin,u=-s*o.sin+c*o.cos,d=Math.min(o.hx,Math.max(-o.hx,l)),f=Math.min(o.hz,Math.max(-o.hz,u)),p=l-d,m=u-f,h=p*p+m*m,g;if(h>=a*a||o3(o,d,f)<=i.y+t)return;if(h>i3){let e=Math.sqrt(h);g=a-e,p/=e,m/=e}else{let e=o.hx-Math.abs(l),t=o.hz-Math.abs(u);e<t?(p=l<0?-1:1,m=0,g=e+a):(p=0,m=u<0?-1:1,g=t+a)}let _=p*o.cos-m*o.sin,v=p*o.sin+m*o.cos;i.x+=_*(g+1e-4),i.z+=v*(g+1e-4);let y=e.vel.x*_+e.vel.z*v;y<0&&(e.vel.x-=_*y,e.vel.z-=v*y),r=n.hitWall=!0}),r}};function c3(e,t,n,r){let i=t.x-e.cx,a=t.z-e.cz,o=i*e.cos+a*e.sin,s=-i*e.sin+a*e.cos,c=n.x*e.cos+n.z*e.sin,l=-n.x*e.sin+n.z*e.cos,u=0,d=r,f=-1,p=0,m=(e,t,n,r,i)=>{if(Math.abs(t)<i3)return e>=n&&e<=r;let a=(n-e)/t,o=(r-e)/t,s=-1;if(a>o){let e=a;a=o,o=e,s=1}return a>u&&(u=a,f=i,p=s),o<d&&(d=o),u<=d};if(!m(o,c,-e.hx,e.hx,0)||!m(s,l,-e.hz,e.hz,2)||!m(t.y,n.y,e.y0,e.y1,1))return null;let h=(t,n,r,i)=>({t,nx:n*e.cos-i*e.sin,ny:r,nz:n*e.sin+i*e.cos}),g=()=>h(u,f===0?p:0,f===1?p:0,f===2?p:0);if(e.kind===`box`)return f<0?null:g();let _=r=>t.y+n.y*r-o3(e,o+c*r,s+l*r);if(_(u)<=.001)return f<0||f===1?null:g();let v=e.kind===`ramp`?1:Math.max(4,Math.ceil((d-u)/.25)),y=u;for(let t=1;t<=v;t++){let n=u+(d-u)*t/v;if(_(n)<=0){let t=y,r=n;for(let e=0;e<10;e++){let e=(t+r)/2;_(e)>0?t=e:r=e}let i=o+c*r,a=s+l*r,u=.1,d=(o3(e,i+u,a)-o3(e,i-u,a))/(2*u),f=(o3(e,i,a+u)-o3(e,i,a-u))/(2*u),p=Math.hypot(d,1,f);return h(r,-d/p,1/p,-f/p)}y=n}return null}var l3={SM_Arena_Cover_Container:{boxes:[[-3.03,0,-1.22,3.03,2.59,1.22]]},SM_Arena_Cover_ContainerHalf:{boxes:[[-1.5,0,-1.22,1.5,2.59,1.22]]},SM_Arena_Cover_DrumPallet:{boxes:[[-.9,0,-.9,.9,2.08,.9]]},SM_Arena_Cover_ScrapBale:{boxes:[[-1.02,0,-.83,1.02,3,.83]]},SM_Arena_FloorTile:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_FloorTile_Cracked:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_FloorTile_Drain:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_FloorTile_OilStain:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_FloorTile_RustPlate:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_FloorTile_SteelPatch:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_FloorTile_TyreTracks:{boxes:[[-2,-.2,-2,2,0,2]]},SM_Arena_Pillar:{boxes:[[-.8,0,-.8,.8,8,.8]]},SM_Hub_EquipmentLocker:{boxes:[[-.42,0,-.52,.42,2.22,.52]]},SM_Hub_Floor:{boxes:[[-4,-.1,-4,4,0,4]]},SM_Hub_Turntable:{boxes:[[-.6,0,-.6,.6,.9,.6]]},SM_Hub_Wall:{boxes:[[-.2,0,-4,0,4,4]]},SM_Hub_Workbench:{boxes:[[-.46,0,-1.11,.46,.96,1.11]]},SM_Stage_ScrapMound_A:{height:{x0:-3,z0:-3,x1:3,z1:3,n:28,h:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.004,.01,.014,.013,.012,.01,.008,.007,.008,.004,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.004,.017,.026,.041,.038,.036,.033,.036,.033,.035,.039,.03,.017,.004,0,0,0,0,0,0,0,0,0,0,0,0,0,.016,.029,.039,.054,.086,.086,.09,.101,.105,.102,.099,.093,.067,.041,.022,.01,0,0,0,0,0,0,0,0,0,0,0,.017,.039,.053,.064,.09,.126,.149,.16,.192,.215,.204,.193,.166,.12,.094,.067,.031,.01,0,0,0,0,0,0,0,0,0,.017,.042,.068,.078,.094,.179,.204,.227,.277,.304,.302,.298,.293,.251,.204,.157,.109,.065,.024,.011,0,0,0,0,0,0,0,.015,.046,.081,.094,.122,.23,.272,.311,.358,.377,.377,.374,.368,.358,.303,.248,.2,.147,.097,.056,.024,.011,0,0,0,0,0,.001,.019,.072,.121,.159,.23,.299,.396,.426,.458,.489,.476,.457,.447,.431,.376,.323,.242,.186,.133,.087,.045,.019,.003,0,0,0,0,.005,.024,.08,.167,.236,.291,.369,.467,.496,.555,.594,.566,.565,.569,.532,.478,.409,.316,.225,.17,.113,.072,.031,.011,0,0,0,.001,.009,.032,.087,.199,.29,.349,.431,.524,.572,.637,.697,.707,.695,.658,.619,.578,.492,.408,.308,.205,.142,.095,.056,.024,.003,0,0,.004,.012,.04,.095,.234,.344,.404,.483,.583,.652,.718,.778,.785,.762,.752,.721,.661,.598,.495,.376,.273,.184,.115,.077,.032,.011,0,0,.005,.013,.06,.111,.274,.398,.459,.528,.632,.728,.78,.851,.851,.855,.852,.806,.749,.663,.553,.437,.332,.238,.15,.07,.023,.015,0,0,.006,.014,.08,.134,.268,.401,.485,.564,.672,.77,.841,.887,.915,.913,.863,.835,.778,.717,.595,.482,.361,.257,.188,.068,.014,.014,0,0,.008,.025,.096,.156,.25,.395,.484,.574,.699,.782,.868,.914,.931,.93,.902,.876,.813,.724,.612,.507,.401,.281,.207,.138,.005,.005,0,0,.01,.027,.098,.17,.231,.379,.48,.574,.699,.793,.854,.895,.945,.94,.905,.863,.809,.714,.604,.498,.4,.293,.204,.138,.006,0,0,0,.013,.022,.086,.166,.234,.319,.458,.569,.684,.756,.825,.884,.892,.892,.886,.848,.765,.686,.578,.468,.372,.278,.18,.118,.036,0,0,0,.01,.024,.073,.153,.239,.318,.411,.538,.645,.734,.796,.85,.875,.86,.85,.801,.753,.611,.521,.434,.343,.256,.159,.101,.059,0,0,0,.008,.025,.066,.135,.215,.302,.383,.496,.6,.683,.753,.797,.8,.796,.768,.73,.675,.536,.47,.385,.286,.21,.136,.084,.043,.003,0,0,.004,.021,.044,.097,.187,.269,.362,.434,.496,.563,.639,.713,.71,.697,.677,.634,.591,.472,.417,.33,.229,.177,.105,.06,.021,.003,0,0,0,.017,.034,.068,.145,.234,.303,.369,.433,.485,.529,.564,.578,.574,.565,.53,.486,.416,.364,.271,.193,.144,.081,.037,.011,0,0,0,0,.004,.03,.058,.094,.169,.243,.309,.368,.406,.446,.466,.485,.498,.467,.407,.374,.355,.314,.206,.145,.106,.058,.019,.003,0,0,0,0,0,.017,.041,.072,.1,.167,.251,.289,.326,.363,.395,.424,.42,.35,.311,.286,.276,.263,.135,.096,.053,.023,.011,0,0,0,0,0,0,0,.019,.044,.076,.107,.139,.19,.243,.278,.307,.326,.3,.26,.223,.2,.182,.136,.085,.036,.014,.011,0,0,0,0,0,0,0,0,0,.021,.047,.075,.096,.118,.164,.192,.207,.222,.212,.177,.132,.097,.09,.084,.029,.006,.009,0,0,0,0,0,0,0,0,0,0,0,.019,.028,.046,.072,.097,.114,.127,.141,.13,.091,.073,.08,.074,.034,.002,.001,0,0,0,0,0,0,0,0,0,0,0,0,0,.003,.011,.02,.027,.029,.048,.067,.059,.042,.051,.06,.04,.001,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.003,.007,.007,.007,.008,.013,.024,.033,.025,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},SM_Stage_ScrapMound_B:{height:{x0:-4.5,z0:-3.5,x1:4.5,z1:3.5,n:28,h:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.006,.022,.03,.03,.026,.022,.018,.014,.011,.004,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.005,.023,.05,.065,.06,.055,.051,.05,.045,.043,.041,.03,.017,.004,0,0,0,0,0,0,0,0,0,0,0,0,0,.022,.041,.079,.103,.098,.093,.098,.102,.103,.106,.111,.115,.09,.065,.042,.027,0,0,0,0,0,0,0,0,0,0,0,.019,.048,.112,.141,.141,.154,.163,.169,.191,.211,.216,.221,.198,.14,.115,.09,.053,.029,0,0,0,0,0,0,0,0,0,.015,.043,.072,.177,.203,.215,.23,.242,.272,.311,.33,.335,.339,.291,.231,.17,.119,.073,.035,.019,0,0,0,0,0,0,0,.014,.037,.063,.109,.222,.275,.31,.348,.396,.434,.446,.447,.441,.431,.368,.305,.242,.166,.099,.049,.024,.009,0,0,0,0,0,.004,.026,.059,.084,.16,.266,.357,.471,.505,.533,.554,.562,.559,.548,.512,.446,.383,.324,.254,.153,.088,.031,.016,.002,0,0,0,0,.016,.046,.08,.105,.224,.336,.447,.562,.609,.644,.672,.676,.678,.65,.602,.547,.479,.411,.349,.277,.147,.086,.034,.009,0,0,0,.004,.028,.066,.102,.157,.289,.415,.535,.637,.711,.759,.792,.829,.845,.812,.757,.693,.614,.532,.442,.338,.255,.143,.086,.037,.002,0,0,.016,.045,.086,.124,.221,.348,.474,.602,.723,.804,.875,.904,.959,.974,.92,.85,.789,.732,.63,.505,.389,.285,.215,.142,.07,.022,0,0,.028,.063,.108,.159,.272,.407,.529,.652,.78,.894,.944,1.013,1.037,1.04,1.028,.96,.874,.797,.714,.578,.452,.324,.222,.14,.061,.03,0,0,.04,.08,.13,.189,.291,.435,.568,.683,.822,.924,1.001,1.084,1.078,1.143,1.053,1.011,.9,.819,.742,.614,.46,.335,.214,.131,.051,.029,0,0,.048,.097,.152,.22,.312,.462,.595,.711,.823,.958,1.025,1.097,1.141,1.133,1.14,1.072,.967,.829,.738,.614,.453,.342,.223,.123,.042,.022,0,0,.041,.096,.151,.236,.315,.452,.598,.73,.838,.96,1.051,1.097,1.143,1.135,1.082,1.074,.985,.85,.722,.603,.447,.338,.225,.118,.036,.017,0,0,.019,.076,.132,.23,.314,.406,.571,.712,.841,.942,1.032,1.097,1.104,1.117,1.091,1.014,.951,.858,.675,.569,.436,.335,.22,.113,.035,.014,0,0,.011,.051,.112,.21,.314,.402,.495,.646,.774,.895,.974,1.042,1.055,1.056,1.032,.948,.879,.768,.633,.524,.423,.329,.216,.108,.033,.011,0,0,.008,.027,.091,.167,.256,.349,.434,.552,.679,.789,.886,.933,.967,.964,.933,.872,.804,.679,.591,.489,.357,.279,.19,.101,.031,.008,0,0,.003,.02,.071,.134,.193,.269,.365,.471,.59,.706,.764,.811,.853,.859,.83,.78,.733,.597,.531,.422,.291,.225,.131,.076,.016,.002,0,0,0,.011,.028,.116,.176,.234,.286,.4,.512,.596,.647,.694,.742,.751,.738,.701,.625,.515,.431,.294,.238,.171,.104,.051,.009,0,0,0,0,.003,.02,.049,.154,.201,.248,.307,.413,.466,.515,.568,.61,.594,.58,.551,.481,.416,.287,.252,.191,.121,.08,.027,.002,0,0,0,0,0,.011,.029,.06,.134,.191,.245,.288,.341,.395,.4,.401,.408,.42,.432,.389,.279,.241,.211,.145,.08,.046,.018,0,0,0,0,0,0,0,.024,.043,.079,.127,.167,.21,.253,.285,.288,.29,.299,.315,.33,.28,.219,.195,.17,.085,.04,.019,0,0,0,0,0,0,0,0,0,.027,.056,.087,.104,.121,.154,.173,.18,.188,.2,.215,.231,.212,.173,.148,.102,.034,.017,0,0,0,0,0,0,0,0,0,0,0,.024,.029,.036,.054,.072,.08,.088,.096,.111,.125,.14,.15,.12,.08,.026,.013,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.001,.001,.003,.01,.024,.038,.052,.065,.074,.084,.057,.015,.003,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.002,.004,.005,.007,.013,.024,.035,.027,.004,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},SM_Stage_ScrapMound_C:{height:{x0:-6,z0:-4,x1:6,z1:4,n:28,h:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.001,.006,.008,.017,.027,.029,.024,.019,.014,.005,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.001,.002,.01,.044,.048,.053,.059,.061,.057,.053,.049,.036,.02,.005,0,0,0,0,0,0,0,0,0,0,0,0,0,.002,.004,.01,.08,.12,.133,.16,.181,.182,.146,.122,.099,.079,.06,.044,.028,0,0,0,0,0,0,0,0,0,0,0,.002,.005,.013,.102,.148,.208,.234,.256,.306,.312,.268,.224,.178,.141,.121,.101,.068,.031,0,0,0,0,0,0,0,0,0,.002,.005,.023,.104,.192,.267,.3,.331,.392,.438,.422,.38,.352,.299,.25,.2,.153,.111,.068,.031,0,0,0,0,0,0,0,.002,.007,.039,.071,.187,.31,.368,.433,.491,.536,.546,.553,.545,.524,.458,.391,.327,.228,.151,.109,.067,.028,0,0,0,0,0,.001,.005,.051,.087,.153,.273,.398,.544,.592,.627,.649,.67,.68,.664,.628,.568,.503,.392,.296,.223,.149,.097,.037,.007,0,0,0,0,.003,.007,.088,.128,.238,.361,.491,.633,.695,.733,.771,.802,.82,.781,.735,.689,.6,.464,.334,.254,.179,.112,.053,.02,0,0,0,.001,.006,.032,.126,.209,.323,.45,.583,.698,.811,.871,.909,.972,.968,.907,.869,.817,.703,.565,.426,.29,.206,.133,.069,.011,.005,0,0,.008,.01,.078,.195,.291,.409,.537,.661,.778,.922,1.014,1.052,1.095,1.051,1.045,.998,.902,.802,.665,.498,.377,.259,.159,.091,.026,.001,0,0,.014,.02,.08,.236,.356,.495,.626,.75,.864,1.008,1.063,1.186,1.184,1.192,1.139,1.061,.981,.865,.742,.563,.431,.316,.2,.109,.044,.002,0,0,.018,.031,.089,.246,.37,.508,.664,.823,.953,1.068,1.128,1.203,1.285,1.276,1.218,1.126,1.024,.917,.796,.642,.465,.34,.223,.124,.062,.013,0,0,.021,.041,.113,.246,.383,.517,.67,.829,.979,1.076,1.173,1.264,1.272,1.283,1.23,1.17,1.098,.993,.819,.691,.545,.37,.246,.138,.079,.029,0,0,.024,.048,.118,.236,.378,.51,.658,.813,.973,1.094,1.185,1.274,1.282,1.28,1.26,1.174,1.1,1.016,.849,.673,.541,.398,.25,.133,.074,.034,0,0,.024,.049,.101,.213,.359,.486,.628,.779,.934,1.07,1.187,1.211,1.257,1.237,1.194,1.143,1.047,.974,.817,.623,.488,.376,.234,.116,.05,.028,0,0,.022,.051,.099,.185,.339,.464,.59,.728,.874,1.017,1.077,1.147,1.21,1.198,1.164,1.064,.957,.903,.763,.574,.441,.34,.217,.099,.036,.022,0,0,.016,.052,.099,.145,.289,.418,.539,.674,.801,.916,1.022,1.079,1.105,1.096,1.036,.971,.846,.809,.689,.506,.41,.304,.175,.082,.026,.012,0,0,.007,.04,.084,.127,.228,.365,.49,.593,.685,.784,.86,.937,.95,.941,.93,.866,.737,.714,.598,.472,.379,.194,.113,.051,.018,.003,0,0,0,.026,.065,.112,.183,.309,.39,.463,.546,.64,.731,.791,.804,.807,.825,.734,.644,.629,.505,.416,.346,.12,.096,.039,.01,0,0,0,0,.006,.046,.091,.135,.215,.307,.385,.454,.519,.609,.652,.673,.696,.681,.557,.549,.536,.435,.354,.131,.101,.08,.031,.002,0,0,0,0,0,.026,.063,.101,.139,.21,.305,.361,.424,.487,.532,.56,.552,.457,.463,.456,.417,.364,.14,.096,.076,.058,.024,0,0,0,0,0,0,0,.031,.066,.104,.143,.174,.214,.255,.291,.315,.34,.354,.36,.367,.348,.312,.146,.095,.069,.051,.027,0,0,0,0,0,0,0,0,0,.033,.069,.099,.115,.132,.155,.186,.202,.217,.23,.241,.261,.259,.151,.091,.068,.043,.026,0,0,0,0,0,0,0,0,0,0,0,.03,.045,.06,.076,.092,.103,.112,.118,.13,.146,.162,.17,.093,.062,.039,.017,0,0,0,0,0,0,0,0,0,0,0,0,0,.004,.019,.034,.046,.045,.045,.048,.06,.07,.08,.09,.057,.023,.004,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.005,.011,.012,.016,.019,.024,.032,.037,.027,.006,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},SM_Stage_ConversionBench:{boxes:[[-.62,0,-1.27,.62,1.1,1.27]]},SM_Stage_CrateBig:{boxes:[[-.66,-.67,-.66,.66,.67,.66]]},SM_Stage_ExitLift:{boxes:[[-4,0,-4,4,.4,4],[-.35,.4,-.45,.35,1.5,.45]]},SM_Stage_Landmark_Crane:{boxes:[[-3.8,0,-2.8,3.8,2.8,2.8]]},SM_Stage_Platform_200:{boxes:[[-2,0,-2,2,2,2]]},SM_Stage_Platform_240:{boxes:[[-2,0,-2,2,2.4,2]]},SM_Stage_Platform_360:{boxes:[[-2,0,-2,2,3.6,2]]},SM_Stage_Platform_520:{boxes:[[-2,0,-2,2,5.2,2]]},SM_Stage_Ramp_360x600:{ramps:[[0,0,-2,6,3.6,2]]},SM_Stage_Ramp_520x800:{ramps:[[0,0,-2,8,5.2,2]]},SM_Stage_RerollTerminal:{boxes:[[-.43,0,-.63,.43,2.06,.63]]},SM_Stage_CurveWall:{boxes:[[11.901,-1.5,-3.882,12.861,.6,-3.642,-16.9],[11.912,.6,-3.812,12.392,2.4,-3.572,-16.9],[12.46,-1.5,-.12,13.42,.6,.12],[12.46,.6,-.12,12.94,2.4,.12],[11.901,-1.5,3.642,12.861,.6,3.882,16.9],[11.912,.6,3.572,12.392,2.4,3.812,16.9],[11.463,-1.5,-4.787,11.983,5,-2.325,-16.88],[11.931,-1.5,-2.432,12.451,5,.031,-5.62],[11.931,-1.5,-.031,12.451,5,2.432,5.62],[11.463,-1.5,2.325,11.983,5,4.787,16.88]]},SM_Stage_Pipe:{boxes:[[-5.9,-1.5,-1.65,5.9,.14,1.65],[-6,-1.5,-2.04,6,3,-1.68],[-6,3,-1.83,6,3.56,-1.13],[-6,-1.5,1.68,6,3,2.04],[-6,3,1.13,6,3.56,1.83],[-6,3.66,-1.18,6,3.9,1.18]]},SM_Stage_Catwalk:{boxes:[[-4,-.24,-1.3,4,0,1.3],[-3.41,-6,-1.72,-3.19,-.3,-1.12],[-3.41,-6,1.12,-3.19,-.3,1.72],[3.19,-6,-1.72,3.41,-.3,-1.12],[3.19,-6,1.12,3.41,-.3,1.72]]},SM_Stage_CatwalkCurve:{boxes:[[10.073,-.24,-4.737,12.653,0,-2.977,-18.75],[10.479,-.24,-3.221,13.059,0,-1.461,-11.25],[10.684,-.24,-1.665,13.264,0,.095,-3.75],[10.684,-.24,-.095,13.264,0,1.665,3.75],[10.479,-.24,1.461,13.059,0,3.221,11.25],[10.073,-.24,2.977,12.653,0,4.737,18.75],[9.818,-6,-3.203,10.418,-.3,-2.983,-17],[12.534,-6,-4.034,13.134,-.3,-3.814,-17],[9.818,-6,2.983,10.418,-.3,3.203,17],[12.534,-6,3.814,13.134,-.3,4.034,17]]},SM_Stage_TankLow:{boxes:[[-4.385,-1.5,-1.18,4.385,3.4,1.18],[-4.385,-1.5,-1.18,4.385,3.4,1.18,30],[-4.385,-1.5,-1.18,4.385,3.4,1.18,60],[-4.385,-1.5,-1.18,4.385,3.4,1.18,90],[-4.385,-1.5,-1.18,4.385,3.4,1.18,120],[-4.385,-1.5,-1.18,4.385,3.4,1.18,150]]},SM_Stage_TankTall:{boxes:[[-2.962,-1.5,-.594,2.962,7,.594],[-2.962,-1.5,-.594,2.962,7,.594,22.5],[-2.962,-1.5,-.594,2.962,7,.594,45],[-2.962,-1.5,-.594,2.962,7,.594,67.5],[-2.962,-1.5,-.594,2.962,7,.594,90],[-2.962,-1.5,-.594,2.962,7,.594,112.5],[-2.962,-1.5,-.594,2.962,7,.594,135],[-2.962,-1.5,-.594,2.962,7,.594,157.5]]},SM_Stage_JumpPad:{boxes:[[-1.41,-1.5,-.383,1.41,.4,.383],[-1.41,-1.5,-.383,1.41,.4,.383,30],[-1.41,-1.5,-.383,1.41,.4,.383,60],[-1.41,-1.5,-.383,1.41,.4,.383,90],[-1.41,-1.5,-.383,1.41,.4,.383,120],[-1.41,-1.5,-.383,1.41,.4,.383,150]]},SM_Stage_ShipBow:{boxes:[[-15,-1.5,-5.76,-12,-.3,5.76],[-12,-1.5,-5.76,-9,.83,5.76],[-9,-1.5,-5.76,-6,1.96,5.76],[-8.86,1.96,-6.12,-5.86,3.225,-5.88],[-8.86,1.96,5.88,-5.86,3.225,6.12],[-6,-1.5,-5.752,-3,3.09,5.752],[-5.86,3.09,-6.112,-2.86,4.449,-5.872,.31],[-5.86,3.09,5.872,-2.86,4.449,6.112,-.31],[-3,-1.5,-5.653,0,4.22,5.653],[-2.863,4.22,-6.009,.143,5.876,-5.769,3.61],[-2.863,4.22,5.769,.143,5.876,6.009,-3.61],[0,-1.203,-5.341,3,5.35,5.341],[.122,5.35,-5.684,3.158,7.374,-5.444,8.73],[.122,5.35,5.444,3.158,7.374,5.684,-8.73],[3,.503,-3.461,6,6.48,3.461],[3.09,6.48,-5.064,6.19,8.921,-4.824,14.55],[3.09,6.48,4.824,6.19,8.921,5.064,-14.55],[6,2.711,-2.793,9,7.61,2.793],[6.037,7.61,-4.11,9.243,10.505,-3.87,20.65],[6.037,7.61,3.87,9.243,10.505,4.11,-20.65],[9,5.395,-1.869,12,8.74,1.869],[8.961,8.74,-2.789,12.319,12.121,-2.549,26.73],[8.961,8.74,2.549,12.319,12.121,2.789,-26.73],[12,8.539,-.67,15,9.87,.67],[11.861,9.87,-1.077,15.419,13.764,-.837,32.54],[11.861,9.87,.837,15.419,13.764,1.077,-32.54],[2.28,6.397,-.3,2.88,11.397,.3],[-3.361,4.105,-1.6,-.061,5.545,1.6]],ramps:[[-15,-.3,-6,-12,.83,6],[-12,.83,-6,-9,1.96,6],[-9,1.96,-6,-6,3.09,6],[-6,3.09,-5.992,-3,4.22,5.992],[-3,4.22,-5.889,0,5.35,5.889],[0,5.35,-5.564,3,6.48,5.564],[3,6.48,-4.944,6,7.61,4.944],[6,7.61,-3.99,9,8.74,3.99],[9,8.74,-2.669,12,9.87,2.669],[12,9.87,-.957,15,11,.957]]},SM_Stage_Smelter:{boxes:[[-5.796,-1.5,-1.558,5.796,3.3,1.558],[-5.796,-1.5,-1.558,5.796,3.3,1.558,30],[-5.796,-1.5,-1.558,5.796,3.3,1.558,60],[-5.796,-1.5,-1.558,5.796,3.3,1.558,90],[-5.796,-1.5,-1.558,5.796,3.3,1.558,120],[-5.796,-1.5,-1.558,5.796,3.3,1.558,150],[-4.694,3.3,-1.263,4.694,5.72,1.263],[-4.694,3.3,-1.263,4.694,5.72,1.263,30],[-4.694,3.3,-1.263,4.694,5.72,1.263,60],[-4.694,3.3,-1.263,4.694,5.72,1.263,90],[-4.694,3.3,-1.263,4.694,5.72,1.263,120],[-4.694,3.3,-1.263,4.694,5.72,1.263,150],[-6.767,5.72,-1.351,6.767,6,1.351],[-6.767,5.72,-1.351,6.767,6,1.351,22.5],[-6.767,5.72,-1.351,6.767,6,1.351,45],[-6.767,5.72,-1.351,6.767,6,1.351,67.5],[-6.767,5.72,-1.351,6.767,6,1.351,90],[-6.767,5.72,-1.351,6.767,6,1.351,112.5],[-6.767,5.72,-1.351,6.767,6,1.351,135],[-6.767,5.72,-1.351,6.767,6,1.351,157.5],[-4.54,6,-1.221,4.54,11.6,1.221],[-4.54,6,-1.221,4.54,11.6,1.221,30],[-4.54,6,-1.221,4.54,11.6,1.221,60],[-4.54,6,-1.221,4.54,11.6,1.221,90],[-4.54,6,-1.221,4.54,11.6,1.221,120],[-4.54,6,-1.221,4.54,11.6,1.221,150],[-3.696,11.6,-1.536,3.696,21.5,1.536],[-3.696,11.6,-1.536,3.696,21.5,1.536,45],[-3.696,11.6,-1.536,3.696,21.5,1.536,90],[-3.696,11.6,-1.536,3.696,21.5,1.536,135],[-7.52,-1.5,-.62,-6.28,17,.62],[-1.351,-1.5,7.735,1.351,.34,9.305],[-1.351,-1.5,7.735,1.351,.34,9.305,60],[-1.351,-1.5,7.735,1.351,.34,9.305,120],[-8.73,-1.5,-5.045,-6.028,.34,-3.475],[-8.73,-1.5,-5.045,-6.028,.34,-3.475,60],[-8.73,-1.5,-5.045,-6.028,.34,-3.475,120],[6.028,-1.5,-5.045,8.73,.34,-3.475],[6.028,-1.5,-5.045,8.73,.34,-3.475,60],[6.028,-1.5,-5.045,8.73,.34,-3.475,120]]},SM_Stage_DiggerWheel:{boxes:[[-7.35,-1.5,-6.15,-5.45,.7,-4.25],[-5.973,.7,-5.208,-3.964,4.2,-3.785],[-4.704,4.2,-4.585,-2.369,8.6,-3.001],[-3.109,8.6,-3.801,-.774,13,-2.217],[5.45,-1.5,-6.15,7.35,.7,-4.25],[3.964,.7,-5.208,5.973,4.2,-3.785],[2.369,4.2,-4.585,4.704,8.6,-3.001],[.774,8.6,-3.801,3.109,13,-2.217],[-7.35,-1.5,4.25,-5.45,.7,6.15],[-5.973,.7,3.785,-3.964,4.2,5.208],[-4.704,4.2,3.001,-2.369,8.6,4.585],[-3.109,8.6,2.217,-.774,13,3.801],[5.45,-1.5,4.25,7.35,.7,6.15],[3.964,.7,3.785,5.973,4.2,5.208],[2.369,4.2,3.001,4.704,8.6,4.585],[.774,8.6,2.217,3.109,13,3.801],[-4.556,4.5,-1.3,4.556,7,1.3],[-8.07,7,-1.3,8.07,11,1.3],[-9.6,11,-1.3,9.6,17.4,1.3],[-8.07,17.4,-1.3,8.07,21.4,1.3],[-4.462,21.4,-1.3,4.462,24,1.3]]},SM_Stage_HullRib:{boxes:[[-.85,-1.5,-8.5,.85,2.7,-7.6],[-.85,2.7,-8.15,.85,5.2,-7.05],[-.85,5.2,-7.45,.85,7.6,-5.75],[-.85,7.6,-6.1,.85,9.6,-2.9],[-.85,-1.5,7.6,.85,2.7,8.5],[-.85,2.7,7.05,.85,5.2,8.15],[-.85,5.2,5.75,.85,7.6,7.45],[-.85,7.6,2.9,.85,9.6,6.1],[-.85,9.4,-3.1,.85,10.36,3.1]]},SM_Stage_SlagSpire_A:{boxes:[[-1.461,-1.5,-.879,1.567,.125,.879],[-1.461,-1.5,-.879,1.567,.125,.879,60],[-1.461,-1.5,-.879,1.567,.125,.879,120],[-.95,.125,-.712,1.501,1.75,.712],[-.95,.125,-.712,1.501,1.75,.712,60],[-.95,.125,-.712,1.501,1.75,.712,120],[-.325,1.75,-.535,1.511,3.375,.535],[-.325,1.75,-.535,1.511,3.375,.535,60],[-.325,1.75,-.535,1.511,3.375,.535,120],[.401,3.375,-.341,1.564,5,.341],[.401,3.375,-.341,1.564,5,.341,60],[.401,3.375,-.341,1.564,5,.341,120]]},SM_Stage_SlagSpire_B:{boxes:[[.709,-1.5,.441,2.51,.1,1.491],[.709,-1.5,.441,2.51,.1,1.491,60],[.709,-1.5,.441,2.51,.1,1.491,120],[1.333,.1,.81,2.69,1.7,1.604],[1.333,.1,.81,2.69,1.7,1.604,60],[1.333,.1,.81,2.69,1.7,1.604,120],[2.109,1.7,1.27,2.983,3.3,1.785],[2.109,1.7,1.27,2.983,3.3,1.785,60],[2.109,1.7,1.27,2.983,3.3,1.785,120],[-2.12,-1.5,-1.171,1.917,.875,1.171],[-2.12,-1.5,-1.171,1.917,.875,1.171,60],[-2.12,-1.5,-1.171,1.917,.875,1.171,120],[-2.162,.875,-.948,1.105,3.25,.948],[-2.162,.875,-.948,1.105,3.25,.948,60],[-2.162,.875,-.948,1.105,3.25,.948,120],[-2.36,3.25,-.712,.087,5.625,.712],[-2.36,3.25,-.712,.087,5.625,.712,60],[-2.36,3.25,-.712,.087,5.625,.712,120],[-2.658,5.625,-.453,-1.107,8,.453],[-2.658,5.625,-.453,-1.107,8,.453,60],[-2.658,5.625,-.453,-1.107,8,.453,120]]},SM_Stage_SlagSpire_C:{boxes:[[-3.39,-1.5,.503,-.688,1.067,2.073],[-3.39,-1.5,.503,-.688,1.067,2.073,60],[-3.39,-1.5,.503,-.688,1.067,2.073,120],[-3.566,1.067,1.016,-1.53,3.633,2.202],[-3.566,1.067,1.016,-1.53,3.633,2.202,60],[-3.566,1.067,1.016,-1.53,3.633,2.202,120],[-3.88,3.633,1.653,-2.57,6.2,2.42],[-3.88,3.633,1.653,-2.57,6.2,2.42,60],[-3.88,3.633,1.653,-2.57,6.2,2.42,120],[-2.636,-1.5,-1.596,2.876,1.2,1.596],[-2.636,-1.5,-1.596,2.876,1.2,1.596,60],[-2.636,-1.5,-1.596,2.876,1.2,1.596,120],[-1.719,1.2,-1.358,2.968,3.9,1.358],[-1.719,1.2,-1.358,2.968,3.9,1.358,60],[-1.719,1.2,-1.358,2.968,3.9,1.358,120],[-.568,3.9,-1.109,3.255,6.6,1.109],[-.568,3.9,-1.109,3.255,6.6,1.109,60],[-.568,3.9,-1.109,3.255,6.6,1.109,120],[.772,6.6,-.844,3.679,9.3,.844],[.772,6.6,-.844,3.679,9.3,.844,60],[.772,6.6,-.844,3.679,9.3,.844,120],[2.289,9.3,-.557,4.2,12,.557],[2.289,9.3,-.557,4.2,12,.557,60],[2.289,9.3,-.557,4.2,12,.557,120]]},SM_Stage_SlagRock_A:{height:{x0:-5.4,z0:-5.4,x1:5.4,z1:5.4,n:17,h:[-1.5,-1.5,-1.5,-1.5,-1.346,-1.184,-1.133,-1.207,-1.408,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.124,-.811,-.599,-.55,-.576,-.744,-1.073,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.138,-.684,-.424,-.223,-.097,-.081,-.211,-.48,-.874,-1.386,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.387,-.817,-.413,-.086,.189,.387,.467,.377,.088,-.333,-.766,-1.279,-1.5,-1.5,-1.5,-1.5,-1.5,-1.193,-.586,-.172,.236,.584,.848,.989,.945,.671,.227,-.248,-.643,-1.138,-1.5,-1.5,-1.5,-1.5,-1.078,-.481,.022,.514,.937,1.257,1.439,1.427,1.174,.76,.306,-.145,-.551,-1.045,-1.5,-1.5,-1.5,-1.044,-.429,.143,.717,1.214,1.581,1.781,1.78,1.548,1.207,.815,.366,-.115,-.56,-1.115,-1.5,-1.5,-1.082,-.443,.172,.813,1.374,1.778,1.984,1.983,1.788,1.523,1.173,.744,.254,-.261,-.751,-1.375,-1.5,-1.179,-.509,.115,.795,1.396,1.824,2.034,2.03,1.875,1.627,1.309,.922,.461,-.057,-.56,-1.162,-1.5,-1.316,-.597,-.006,.684,1.305,1.748,1.956,1.925,1.762,1.535,1.254,.912,.493,-.001,-.508,-1.081,-1.5,-1.488,-.775,-.183,.48,1.087,1.519,1.708,1.675,1.519,1.313,1.061,.751,.365,-.093,-.56,-1.128,-1.5,-1.5,-1.008,-.411,.174,.723,1.118,1.302,1.296,1.172,.989,.758,.466,.107,-.305,-.731,-1.291,-1.5,-1.5,-1.301,-.667,-.205,.252,.597,.781,.81,.726,.571,.357,.085,-.239,-.573,-1.037,-1.5,-1.5,-1.5,-1.5,-1.075,-.575,-.247,.031,.2,.25,.199,.071,-.119,-.354,-.596,-.988,-1.428,-1.5,-1.5,-1.5,-1.5,-1.5,-1.076,-.697,-.491,-.368,-.324,-.36,-.458,-.59,-.83,-1.135,-1.488,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.309,-1.073,-.936,-.894,-.937,-1.05,-1.22,-1.443,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5]}},SM_Stage_SlagRock_B:{height:{x0:-5.76,z0:-5.76,x1:5.76,z1:5.76,n:17,h:[-1.5,-1.5,-1.5,-1.5,-1.5,-1.442,-1.225,-1.11,-1.111,-1.237,-1.488,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.217,-.88,-.63,-.522,-.516,-.62,-.897,-1.302,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.156,-.712,-.366,-.065,.116,.136,-.023,-.349,-.767,-1.326,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.244,-.72,-.269,.21,.616,.87,.911,.709,.28,-.293,-.872,-1.5,-1.5,-1.5,-1.5,-1.5,-1.461,-.881,-.369,.2,.787,1.301,1.637,1.704,1.456,.919,.212,-.487,-1.146,-1.5,-1.5,-1.5,-1.5,-1.175,-.581,-.028,.626,1.3,1.904,2.314,2.408,2.122,1.491,.682,-.113,-.762,-1.461,-1.5,-1.5,-1.5,-.949,-.372,.268,.982,1.709,2.357,2.804,2.923,2.622,1.944,1.108,.29,-.421,-1.063,-1.5,-1.5,-1.46,-.802,-.204,.494,1.243,1.981,2.617,3.048,3.178,2.896,2.285,1.529,.733,-.029,-.672,-1.373,-1.5,-1.417,-.752,-.128,.607,1.363,2.072,2.657,3.038,3.157,2.985,2.544,1.906,1.155,.367,-.379,-1.043,-1.5,-1.474,-.817,-.186,.552,1.281,1.923,2.419,2.731,2.869,2.829,2.559,2.077,1.421,.653,-.136,-.812,-1.5,-1.5,-1.001,-.4,.29,.96,1.514,1.912,2.172,2.363,2.437,2.317,1.988,1.451,.745,-.032,-.706,-1.38,-1.5,-1.302,-.721,-.165,.419,.895,1.237,1.495,1.728,1.882,1.875,1.666,1.236,.614,-.101,-.728,-1.363,-1.5,-1.5,-1.173,-.678,-.245,.165,.493,.771,1.028,1.221,1.278,1.147,.804,.279,-.328,-.87,-1.455,-1.5,-1.5,-1.5,-1.262,-.863,-.533,-.24,.042,.302,.498,.576,.489,.222,-.19,-.627,-1.113,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.195,-.889,-.604,-.405,-.234,-.159,-.214,-.398,-.656,-1.017,-1.441,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.311,-1.068,-.892,-.807,-.827,-.952,-1.171,-1.471,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.5,-1.492,-1.479,-1.5,-1.5,-1.5,-1.5,-1.5]}},SM_Stage_TyreStack:{boxes:[[-.942,-1.5,-.395,.942,1.9,.395],[-.942,-1.5,-.395,.942,1.9,.395,45],[-.942,-1.5,-.395,.942,1.9,.395,90],[-.942,-1.5,-.395,.942,1.9,.395,135]]},SM_Stage_CableSpool:{boxes:[[-1.449,-1.5,-.393,1.449,.24,.393],[-1.449,-1.5,-.393,1.449,.24,.393,30],[-1.449,-1.5,-.393,1.449,.24,.393,60],[-1.449,-1.5,-.393,1.449,.24,.393,90],[-1.449,-1.5,-.393,1.449,.24,.393,120],[-1.449,-1.5,-.393,1.449,.24,.393,150],[-.961,.24,-.403,.961,1.68,.403],[-.961,.24,-.403,.961,1.68,.403,45],[-.961,.24,-.403,.961,1.68,.403,90],[-.961,.24,-.403,.961,1.68,.403,135],[-1.449,1.68,-.393,1.449,2,.393],[-1.449,1.68,-.393,1.449,2,.393,30],[-1.449,1.68,-.393,1.449,2,.393,60],[-1.449,1.68,-.393,1.449,2,.393,90],[-1.449,1.68,-.393,1.449,2,.393,120],[-1.449,1.68,-.393,1.449,2,.393,150]]},SM_Stage_Fuselage:{boxes:[[-5.55,-1.5,-1.5,5.55,.16,1.5],[-5.6,-1.5,-2.04,5.6,2.84,-1.72],[-5.6,2.84,-1.84,5.6,3.4,-1.16],[-5.6,-1.5,1.72,5.6,2.84,2.04],[-5.6,2.84,1.16,5.6,3.4,1.84],[-5.6,3.5,-1.18,5.6,3.76,1.18],[-1.1,-1.5,1.85,1.3,1.16,4.75]]},SM_Edge_CarStack_A:{boxes:[[-2.17,-1.5,-2.5,-.07,8.653,2.5,0]]},SM_Edge_CarStack_B:{boxes:[[-2.17,-1.5,-2.5,-.07,7.434,2.5,0]]},SM_Edge_CarStack_C:{boxes:[[-2.17,-1.5,-2.5,-.07,10.752,2.5,0]]},SM_Edge_Crag_A:{boxes:[[-3.936,-1.5,-2.277,3.936,1.459,2.277,0],[-3.936,-1.5,-2.277,3.936,1.459,2.277,60],[-3.936,-1.5,-2.277,3.936,1.459,2.277,120],[-2.995,-1.5,-4.308,2.995,1.459,-.84,0],[-2.995,-1.5,-4.308,2.995,1.459,-.84,60],[-2.995,-1.5,-4.308,2.995,1.459,-.84,120],[-2.995,-1.5,.84,2.995,1.459,4.308,0],[-2.995,-1.5,.84,2.995,1.459,4.308,60],[-2.995,-1.5,.84,2.995,1.459,4.308,120],[-3.637,1.37,-2.296,3.401,3.281,1.778,0],[-3.637,1.37,-2.296,3.401,3.281,1.778,60],[-3.637,1.37,-2.296,3.401,3.281,1.778,120],[-2.795,1.37,-4.111,2.559,3.281,-1.01,0],[-2.795,1.37,-4.111,2.559,3.281,-1.01,60],[-2.795,1.37,-4.111,2.559,3.281,-1.01,120],[-2.795,1.37,.491,2.559,3.281,3.593,0],[-2.795,1.37,.491,2.559,3.281,3.593,60],[-2.795,1.37,.491,2.559,3.281,3.593,120],[-3.38,3.224,-1.848,2.714,5.238,1.68,0],[-3.38,3.224,-1.848,2.714,5.238,1.68,60],[-3.38,3.224,-1.848,2.714,5.238,1.68,120],[-2.651,3.224,-3.42,1.985,5.238,-.733,0],[-2.651,3.224,-3.42,1.985,5.238,-.733,60],[-2.651,3.224,-3.42,1.985,5.238,-.733,120],[-2.651,3.224,.565,1.985,5.238,3.252,0],[-2.651,3.224,.565,1.985,5.238,3.252,60],[-2.651,3.224,.565,1.985,5.238,3.252,120],[-2.834,5.178,-1.527,2.344,7.422,1.472,0],[-2.834,5.178,-1.527,2.344,7.422,1.472,60],[-2.834,5.178,-1.527,2.344,7.422,1.472,120],[-2.215,5.178,-2.863,1.725,7.422,-.578,0],[-2.215,5.178,-2.863,1.725,7.422,-.578,60],[-2.215,5.178,-2.863,1.725,7.422,-.578,120],[-2.215,5.178,.523,1.725,7.422,2.808,0],[-2.215,5.178,.523,1.725,7.422,2.808,60],[-2.215,5.178,.523,1.725,7.422,2.808,120],[-2.288,7.355,-.581,1.307,10.126,1.504,0],[-2.288,7.355,-.581,1.307,10.126,1.504,60],[-2.288,7.355,-.581,1.307,10.126,1.504,120],[-1.858,7.355,-1.509,.877,10.126,.08,0],[-1.858,7.355,-1.509,.877,10.126,.08,60],[-1.858,7.355,-1.509,.877,10.126,.08,120],[-1.858,7.355,.842,.877,10.126,2.431,0],[-1.858,7.355,.842,.877,10.126,2.431,60],[-1.858,7.355,.842,.877,10.126,2.431,120]]},SM_Edge_Crag_B:{boxes:[[-4.765,-1.5,-2.756,4.765,1.027,2.756,0],[-4.765,-1.5,-2.756,4.765,1.027,2.756,60],[-4.765,-1.5,-2.756,4.765,1.027,2.756,120],[-3.625,-1.5,-4.672,3.625,1.027,-.476,0],[-3.625,-1.5,-4.672,3.625,1.027,-.476,60],[-3.625,-1.5,-4.672,3.625,1.027,-.476,120],[-3.625,-1.5,.476,3.625,1.027,4.672,0],[-3.625,-1.5,.476,3.625,1.027,4.672,60],[-3.625,-1.5,.476,3.625,1.027,4.672,120],[-4.415,.951,-2,4.439,3.376,3.122,0],[-4.415,.951,-2,4.439,3.376,3.122,60],[-4.415,.951,-2,4.439,3.376,3.122,120],[-3.357,.951,-3.781,3.38,3.376,.119,0],[-3.357,.951,-3.781,3.38,3.376,.119,60],[-3.357,.951,-3.781,3.38,3.376,.119,120],[-3.357,.951,1.003,3.38,3.376,4.903,0],[-3.357,.951,1.003,3.38,3.376,4.903,60],[-3.357,.951,1.003,3.38,3.376,4.903,120],[-3.882,3.303,-1.073,3.816,5.854,3.382,0],[-3.882,3.303,-1.073,3.816,5.854,3.382,60],[-3.882,3.303,-1.073,3.816,5.854,3.382,120],[-2.961,3.303,-2.621,2.896,5.854,.771,0],[-2.961,3.303,-2.621,2.896,5.854,.771,60],[-2.961,3.303,-2.621,2.896,5.854,.771,120],[-2.961,3.303,1.538,2.896,5.854,4.93,0],[-2.961,3.303,1.538,2.896,5.854,4.93,60],[-2.961,3.303,1.538,2.896,5.854,4.93,120],[-3.347,5.777,-.33,3.341,9.246,3.541,0],[-3.347,5.777,-.33,3.341,9.246,3.541,60],[-3.347,5.777,-.33,3.341,9.246,3.541,120],[-2.548,5.777,-1.675,2.541,9.246,1.273,0],[-2.548,5.777,-1.675,2.541,9.246,1.273,60],[-2.548,5.777,-1.675,2.541,9.246,1.273,120],[-2.548,5.777,1.938,2.541,9.246,4.886,0],[-2.548,5.777,1.938,2.541,9.246,4.886,60],[-2.548,5.777,1.938,2.541,9.246,4.886,120],[-3.003,9.142,.324,2.438,11.583,3.476,0],[-3.003,9.142,.324,2.438,11.583,3.476,60],[-3.003,9.142,.324,2.438,11.583,3.476,120],[-2.352,9.142,-.77,1.788,11.583,1.631,0],[-2.352,9.142,-.77,1.788,11.583,1.631,60],[-2.352,9.142,-.77,1.788,11.583,1.631,120],[-2.352,9.142,2.17,1.788,11.583,4.57,0],[-2.352,9.142,2.17,1.788,11.583,4.57,60],[-2.352,9.142,2.17,1.788,11.583,4.57,120],[-2.595,11.51,.309,1.434,14.133,2.645,0],[-2.595,11.51,.309,1.434,14.133,2.645,60],[-2.595,11.51,.309,1.434,14.133,2.645,120],[-2.113,11.51,-.501,.952,14.133,1.279,0],[-2.113,11.51,-.501,.952,14.133,1.279,60],[-2.113,11.51,-.501,.952,14.133,1.279,120],[-2.113,11.51,1.676,.952,14.133,3.455,0],[-2.113,11.51,1.676,.952,14.133,3.455,60],[-2.113,11.51,1.676,.952,14.133,3.455,120]]},SM_Edge_Crag_C:{boxes:[[-3.625,-1.5,-2.098,3.625,1.551,2.098,0],[-3.625,-1.5,-2.098,3.625,1.551,2.098,60],[-3.625,-1.5,-2.098,3.625,1.551,2.098,120],[-2.758,-1.5,-5.926,2.758,1.551,-2.732,0],[-2.758,-1.5,-5.926,2.758,1.551,-2.732,60],[-2.758,-1.5,-5.926,2.758,1.551,-2.732,120],[-2.758,-1.5,2.732,2.758,1.551,5.926,0],[-2.758,-1.5,2.732,2.758,1.551,5.926,60],[-2.758,-1.5,2.732,2.758,1.551,5.926,120],[-3.299,1.46,-2.48,3.428,3.837,1.414,0],[-3.299,1.46,-2.48,3.428,3.837,1.414,60],[-3.299,1.46,-2.48,3.428,3.837,1.414,120],[-2.495,1.46,-6.033,2.624,3.837,-3.067,0],[-2.495,1.46,-6.033,2.624,3.837,-3.067,60],[-2.495,1.46,-6.033,2.624,3.837,-3.067,120],[-2.495,1.46,2.001,2.624,3.837,4.966,0],[-2.495,1.46,2.001,2.624,3.837,4.966,60],[-2.495,1.46,2.001,2.624,3.837,4.966,120],[-2.337,3.766,-2.303,2.117,6.918,.278,0],[-2.337,3.766,-2.303,2.117,6.918,.278,60],[-2.337,3.766,-2.303,2.117,6.918,.278,120],[-1.805,3.766,-4.655,1.584,6.918,-2.689,0],[-1.805,3.766,-4.655,1.584,6.918,-2.689,60],[-1.805,3.766,-4.655,1.584,6.918,-2.689,120],[-1.805,3.766,.663,1.584,6.918,2.63,0],[-1.805,3.766,.663,1.584,6.918,2.63,60],[-1.805,3.766,.663,1.584,6.918,2.63,120]]},SM_Edge_Freighter:{boxes:[[-2.2,-1.5,-4,-.2,4.2,6,0]]},SM_Edge_Hopper:{boxes:[[-3,0,-5.2,0,4.4,5.2,0]]},SM_Edge_Loco:{boxes:[[-3.2,0,-7.4,0,5.4,7.4,0]]},SM_Edge_Overpass:{boxes:[[-7.1,-1.5,-5.95,-4.1,9.8,-4.45,0],[-7.1,-1.5,3.45,-4.1,9.8,4.95,0]]},SM_Edge_Pipeline:{boxes:[[-4.52,-1.5,-6,0,4.52,6,0],[-6.85,0,-6,-2.33,8.712,6,0]]},SM_Edge_PipelineBurst:{boxes:[[-4.52,-1.5,-5.95,0,4.52,-2.05,0],[-4.52,-1.5,2.05,0,4.52,5.95,0],[-6.85,0,-6,-2.33,8.712,6,0]]}},u3=124.8,d3=1.6,f3=class{n=Math.round(u3*2/d3)+1;h=new Float32Array(this.n*this.n);max=-1/0;min=1/0;constructor(e){for(let t=0;t<this.n;t++)for(let n=0;n<this.n;n++){let r=e(n*d3-u3,t*d3-u3);this.h[t*this.n+n]=r,r>this.max&&(this.max=r),r<this.min&&(this.min=r)}}at(e,t){let n=this.n,r=Math.min(n-1.001,Math.max(0,(e+u3)/d3)),i=Math.min(n-1.001,Math.max(0,(t+u3)/d3)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*n+a,u=this.h,d=u[l+1],f=u[l+n];return s+c<=1?u[l]+s*(d-u[l])+c*(f-u[l]):u[l+n+1]+(1-s)*(f-u[l+n+1])+(1-c)*(d-u[l+n+1])}slope(e,t,n=.4){return[(this.at(e+n,t)-this.at(e-n,t))/(2*n),(this.at(e,t+n)-this.at(e,t-n))/(2*n)]}raycast(e,t,n){let r=0;if(e.y>this.max){if(t.y>=0)return-1;r=(this.max-e.y)/t.y}let i=e.y+t.y*r-this.at(e.x+t.x*r,e.z+t.z*r);if(i<-.05)return-1;let a=Math.hypot(t.x,t.z);for(;r<n;){let o=Math.max(.35,i*.95/Math.max(.05,3*a-t.y)),s=Math.min(n,r+o),c=e.y+t.y*s;if(t.y>=0&&c>this.max)return-1;let l=c-this.at(e.x+t.x*s,e.z+t.z*s);if(l<=0){let n=r,i=s;for(let r=0;r<9;r++){let r=(n+i)/2;e.y+t.y*r>this.at(e.x+t.x*r,e.z+t.z*r)?n=r:i=r}return n}r=s,i=l}return-1}},p3={quarry:{back:.7,rise:15.5,from:0,top:13},crags:{back:.7,rise:8,from:.5,top:10},spires:{back:.3,rise:4,from:2,top:10},train:{back:3.1,rise:2.5,from:0,top:7.5},cars:{back:.1,rise:3.8,from:.8,top:9},pipes:{back:.1,rise:2,from:9,top:8.5},road:{back:.1,rise:4.5,from:2.5,top:8},port:{back:.1,rise:2.5,from:5,top:10},ship:{back:.1,rise:0,from:0,top:13},lake:{back:14,rise:8,from:13.6,top:9}},m3={back:.4,rise:6,from:.5,top:9},h3=29,g3=15,_3=.45,v3=1,y3=class{outline;arcs=[];r;constructor(e,t,n,r){this.outline=t,this.r=new _v(e);let i=t(r)-2.5,a=n.findIndex(e=>e[0]===`ship`),o=a<0?0:2*Math.atan(h3/i),s=n.map((e,t)=>t===a?0:e[1]*this.r.range(.88,1.12)),c=s.reduce((e,t)=>e+t,0),l=s.map((e,t)=>t===a?o:e/c*(W-o)),u=r-l[0]/2;n.forEach(([e],t)=>{this.arcs.push({side:e,from:u,size:l[t],mid:u+l[t]/2,flat:i,phase:this.r.range(0,W)}),u+=l[t]})}find(e){for(let t of this.arcs){let n=((e-t.from)%W+W)%W;if(n<=t.size)return{arc:t,far:Math.min(n,t.size-n)*78}}return{arc:this.arcs[0],far:0}}radius=e=>{let t=this.outline(e);for(let n of this.arcs){let r=Math.abs(mv(e-n.mid)),i=r-n.size/2;n.side===`ship`&&i<.12?t=dv(t,n.flat/Math.cos(r),fv(1-i/.12)):i<0&&(n.side===`quarry`||n.side===`crags`||n.side===`spires`)&&(t+=2.1*Math.sin(e*9+n.phase)*fv(-i*78/12))}return t};mix(e,t){let{arc:n,far:r}=this.find(e);return dv(m3[t],p3[n.side][t],fv(r/7))}wall(e){return this.radius(e)+this.mix(e,`back`)}wet=(e,t)=>{let n=Math.hypot(e,t),r=Math.atan2(t,e);if(n<45)return-99;let{arc:i,far:a}=this.find(r);if(i.side!==`lake`)return-99;let o=n-this.radius(r)-.4+.9*Math.sin(r*23+i.phase)+.5*Math.sin(r*51);return Math.min(o,this.wall(r)-n-.3,a-4)};ground(e,t,n){let r=Math.hypot(e,t),i=Math.atan2(t,e),a=r-this.radius(i);if(a<-15)return n;let{arc:o,far:s}=this.find(i),c=p3[o.side],l=fv(s/7);o.side===`lake`&&(n=dv(dv(n,v3,fv(s/14)*fv((a+g3)/g3)),_3,fv((this.wet(e,t)+.9)/1.4)));let u=o.side===`lake`?r-this.wall(i)+.4:a-dv(m3.from,c.from,l);if(u>0){let e=o.side===`quarry`?dv(m3.rise*fv(u/3),b3(u+.5*Math.sin(i*31+o.phase)),l):dv(m3.rise,c.rise,l)*fv(u/3);n+=e*(1+.14*Math.sin(i*13+o.phase)*fv(u/6))}return n*fv(1-(a-(o.side===`lake`?26:19))/9)*fv((u3-1-Math.max(Math.abs(e),Math.abs(t)))/6)}spot(e,t){let n=.02,r=this.radius(e-n),i=this.radius(e+n),a=this.radius(e)+t;return{x:Math.cos(e)*a,z:Math.sin(e)*a,yaw:Math.atan2(Math.sin(e+n)*i-Math.sin(e-n)*r,Math.cos(e+n)*i-Math.cos(e-n)*r)+Math.PI/2}}along(e,t,n,r,i){let a=e.size/2,o=[],s=0,c=e.from,l=[0],u=e=>{let t=this.radius(e)+r;return[Math.cos(e)*t,Math.sin(e)*t]};for(let t=1;t<=200;t++){let n=e.mid-a+e.size*t/200,r=u(n),i=u(c);s+=Math.hypot(r[0]-i[0],r[1]-i[1]),l.push(s),c=n}let d=s-2*n,f=Math.max(1,Math.round(d/t));for(let t=0,r=0;t<f;t++){let i=n+d*(t+.5)/f;for(;r<200&&l[r+1]<i;)r++;o.push(e.from+e.size*(r+(i-l[r])/(l[r+1]-l[r]||1))/200)}o.forEach((e,t)=>i(this.spot(e,r),t,f,e))}build(e,t,n){let r=this.r,i=(t,n,r,i,a={})=>{let o=e.put(t,n,r,i,a.y??e.h(n,r),a.s??1,a.solid??!a.tip);return a.tip&&(o.tip=a.tip),o},a=(t,n,a,o=.6)=>i(`Edge_Crag_${n}`,t.x,t.z,t.yaw+r.range(-.35,.35)+(r.bool()?Math.PI:0),{y:e.low(t.x,t.z,2)-o,s:a});for(let t of this.arcs)switch(t.side){case`quarry`:this.quarry(e,t,i,a);break;case`crags`:if(this.along(t,7.2,5,2.4,(e,t)=>a(e,t%3==1?`B`:t%3?`C`:`A`,r.range(.9,1.2))),this.along(t,11,6,8.5,(e,t)=>a(e,t%2?`B`:`A`,r.range(1,1.3),1.5)),n===1){let n=this.spot(t.mid+r.range(-.1,.1),2.2);i(`Stage_Fuselage`,n.x,n.z,n.yaw+.25,{y:e.h(n.x,n.z)+3.4,tip:[0,-.3]})}break;case`spires`:this.along(t,5.2,4,2.6,(t,n)=>i(`Stage_SlagSpire_${n%2?`B`:`C`}`,t.x,t.z,r.range(0,W),{y:e.low(t.x,t.z,2),s:r.range(1.1,1.45)})),this.along(t,6.4,5,7,t=>i(`Stage_SlagSpire_C`,t.x,t.z,r.range(0,W),{y:e.low(t.x,t.z,3)-.5,s:r.range(1.5,2)})),this.along(t,9,5,1.6,e=>a(e,`C`,r.range(.55,.75)));break;case`train`:this.train(e,t,i,a);break;case`cars`:{let n=()=>`Edge_CarStack_${`ACACACB`[r.int(0,6)]}`;this.along(t,5.6,4.5,.1,t=>i(n(),t.x,t.z,t.yaw+r.range(-.12,.12),{y:e.low(t.x,t.z,1)-r.range(.1,1.1),s:r.range(1.08,1.25)})),this.along(t,5.9,5,3.7,t=>i(n(),t.x,t.z,t.yaw+r.range(-.2,.2),{y:e.h(t.x,t.z)-r.range(.2,1.4),s:r.range(1.1,1.3)}));let a=this.spot(t.mid+r.range(-.12,.12),11);i(`Stage_Landmark_Crane`,a.x,a.z,a.yaw+r.range(-.5,.5),{s:1.15});break}case`pipes`:{let n=-1;this.along(t,12,3.5,.2,(t,a,o)=>{n<0&&(n=Math.min(o-1,r.int(1,Math.max(1,o-2)))),i(a===n?`Edge_PipelineBurst`:`Edge_Pipeline`,t.x,t.z,t.yaw,{y:e.low(t.x,t.z,3)})});break}case`road`:this.road(e,t,i);break;case`port`:this.port(e,t,i);break;case`ship`:{let n=Math.cos(t.mid)*t.flat,o=Math.sin(t.mid)*t.flat,s=r.bool();i(`Edge_Freighter`,n,o,t.mid+Math.PI,{y:e.low(n,o,8)-.2,solid:!1,tip:[0,0]});for(let e of[-1,1])a(this.spot(t.mid+e*t.size/2-e*.035,1.2),s?`A`:`C`,r.range(.75,.9));break}case`lake`:this.lake(t,i,a,n)}for(let t of this.arcs){let o=r.bool()?`AB`:`BA`;if(a(this.spot(t.from,1.7),o[0],r.range(.85,1.05)),a(this.spot(t.from-.06,5.5),o[1],r.range(.9,1.1)),a(this.spot(t.from+.065,3.6),`C`,r.range(.8,1.05)),n===2){let n=this.spot(t.from+.05,.4);i(`Stage_SlagSpire_B`,n.x,n.z,r.range(0,W),{y:e.low(n.x,n.z,1.5),s:r.range(.8,1.05)})}}this.fence(e,t)}fence(e,t){let n=1440,r=Array.from({length:1441},(e,t)=>{let r=t/n*W,i=this.wall(r);return{x:Math.cos(r)*i,z:Math.sin(r)*i,a:r}}),i=r[0];for(let a=1;a<=n;a++){let o=r[a],s=Math.hypot(o.x-i.x,o.z-i.z);if(s<3&&a<n)continue;let c=(o.x+i.x)/2,l=(o.z+i.z)/2,u=Math.atan2(o.z-i.z,o.x-i.x)+Math.PI/2,d=e.h(c,l);t.add(a3(`box`,c-Math.cos(u)*.6,l-Math.sin(u)*.6,.6,s/2+.3,d-20,d+60,u,{wall:!0,thin:!1,sky:d+this.mix((i.a+o.a)/2,`top`)})),i=o}}quarry(e,t,n,r){let i=this.r;this.along(t,15,7,1.7,(e,t)=>r(e,t%2?`C`:`A`,i.range(.6,.85))),this.along(t,19,9,6.8,(e,t)=>r(e,t%2?`A`:`C`,i.range(.6,.85)));let a=t.mid+i.range(-.15,.15),o=this.spot(a,9.4);n(`Edge_HaulTruck`,o.x,o.z,o.yaw+i.range(-.35,.35),{y:e.h(o.x,o.z)+.2,tip:[.05,-.2]});let s=this.spot(a+(i.bool()?.24:-.24),13);n(`Stage_Landmark_Crane`,s.x,s.z,s.yaw+i.range(-.6,.6),{s:1.1}),this.along(t,24,10,4.2,t=>{i.bool()&&n(`Stage_CableSpool`,t.x,t.z,i.range(0,W),{y:e.low(t.x,t.z,1)})})}train(e,t,n,r){let i=this.r;this.along(t,12.7,3,3.2,(t,r,a)=>{let o=Math.abs(r-(a-1)/2)<1.2&&a>3,s=e.h(t.x-Math.cos(t.yaw)*1.5,t.z-Math.sin(t.yaw)*1.5)-.1;if(r===0)n(`Edge_Loco`,t.x,t.z,t.yaw+.05,{y:s});else if(!o)n(`Edge_Hopper`,t.x,t.z,t.yaw+i.range(-.05,.05),{y:s});else{let e=e=>({x:t.x-Math.cos(t.yaw)*e,z:t.z-Math.sin(t.yaw)*e}),a=e(.3),o=e(1.4);n(`Edge_Hopper`,a.x,a.z,t.yaw+i.range(.1,.22)*(r%2?1:-1),{y:s-.2,tip:[0,i.range(-.2,-.1)]}),n(`Edge_Hopper`,o.x,o.z,t.yaw+i.range(.35,.6)*(r%2?-1:1),{y:s+3.7,tip:[i.range(.12,.3)*(r%2?1:-1),i.range(.05,.2)]})}}),this.along(t,14,6,10,(e,t)=>r(e,`CA`[t%2],i.range(.8,1),.8))}road(e,t,n){let r=this.r,i=-1;this.along(t,20.5,2.5,.3,(t,a,o)=>{if(i<0&&(i=r.int(0,o-1)),a===i||o>3&&a===(i+2)%o){n(`Edge_Overpass`,t.x,t.z,t.yaw+r.range(-.05,.05),{y:e.low(t.x,t.z,3)});for(let i of[-5.2,.4,5.6])n(`Edge_RoadSlab_B`,t.x-Math.sin(t.yaw)*i-Math.cos(t.yaw)*1.4,t.z+Math.cos(t.yaw)*i-Math.sin(t.yaw)*1.4,t.yaw+r.range(-.15,.15),{y:e.low(t.x,t.z,2)-.3,tip:[r.range(-.1,.1),r.range(.15,.4)]})}else for(let i of[-6.6,0,6.6]){let a=t.x-Math.sin(t.yaw)*i,o=t.z+Math.cos(t.yaw)*i,s=i!==0||r.bool();n(`Edge_RoadSlab_${s?`A`:`B`}`,a,o,t.yaw+r.range(-.18,.18),{y:e.low(a,o,2)-.4,tip:[r.range(-.14,.14),r.range(.16,.48)]}),s||n(`Edge_RoadSlab_A`,a-Math.cos(t.yaw)*3.4,o-Math.sin(t.yaw)*3.4,t.yaw+r.range(-.1,.1),{y:e.h(a,o)+.8,tip:[r.range(-.1,.1),.2]})}}),this.along(t,8.5,4,.9,t=>n(`Edge_Rubble`,t.x,t.z,t.yaw+r.range(-.3,.3),{y:e.low(t.x,t.z,1)-.15,s:r.range(.8,1.05),solid:!1}))}port(e,t,n){let r=this.r,i=2.59;this.along(t,6.35,4.2,1.5,(a,o)=>{let s=e.low(a.x,a.z,2)-.1,c=[4,3,5,4,2][(o+Math.floor(t.phase*3))%5],l=o%4==2;for(let e=0;e<c;e++){let t=e*r.range(-.12,.12),o=r.range(-.12,.3),c=a.x-Math.sin(a.yaw)*t-Math.cos(a.yaw)*(o+(l?1.7:0)),u=a.z+Math.cos(a.yaw)*t-Math.sin(a.yaw)*(o+(l?1.7:0));if(l)for(let t of[-1.55,1.55])n(`Arena_Cover_Container`,c-Math.sin(a.yaw)*t,u+Math.cos(a.yaw)*t,a.yaw+r.range(-.06,.06),{y:s+e*i});else n(`Arena_Cover_Container`,c,u,a.yaw+Math.PI/2+r.range(-.07,.07),{y:s+e*i})}c<4&&n(`Arena_Cover_Container`,a.x-Math.cos(a.yaw)*.8,a.z-Math.sin(a.yaw)*.8,a.yaw+Math.PI/2+r.range(-.2,.2),{y:s+c*i+.9,tip:[0,r.range(.3,.42)*(r.bool()?1:-1)]})}),this.along(t,6.6,5,5.2,t=>{let a=e.low(t.x,t.z,2)-.1;for(let e=0,o=r.int(3,6);e<o;e++)n(`Arena_Cover_Container`,t.x,t.z,t.yaw+Math.PI/2+r.range(-.08,.08),{y:a+e*i})});let a=this.spot(t.mid+r.range(-.15,.15),12);n(`Stage_Landmark_Crane`,a.x,a.z,a.yaw+r.range(-.4,.4),{s:1.35})}lake(e,t,n,r){let i=this.r;this.along(e,12,7,17,(e,t)=>n(e,`CA`[t%2],i.range(.75,1),.8));let a=[[`Edge_HaulTruck`,`Stage_TankLow`,`Arena_Cover_Container`],[`Stage_HullRib`,`Arena_Cover_Container`,`Stage_HullRib`,`Stage_Fuselage`],[`Stage_SlagSpire_B`,`Edge_Hopper`,`Stage_SlagSpire_A`,`Stage_SlagSpire_C`]][r];this.along(e,(e.size*78-18)/a.length,9,7.5,(e,n)=>{let r=a[n%a.length],o=e.x+i.range(-1,1),s=e.z+i.range(-1,1);if(r.includes(`Spire`)){t(r,o,s,i.range(0,W),{y:.04999999999999999,s:i.range(.8,1.1)});return}let c=r.includes(`Rib`)?1.6:r.includes(`Tank`)?2:r.includes(`Fuselage`)?1:1.2;t(r,o,s,e.yaw+i.range(-.8,.8),{y:_3-c,tip:[i.range(-.24,.24),i.range(.14,.34)*(i.bool()?1:-1)]})})}};function b3(e){let t=0;for(let n=0;n<3;n++)t+=5.2*fv((e-n*4.6)/1.5);return t}function x3(e){let t=e.int(1,1e6),n=(e,n)=>{let r=Math.imul(e*374761393+n*668265263+t,0x4bf19f61);return r^=r>>>13,(((r=Math.imul(r,0x71ef7dcd))^r>>>16)>>>0)/4294967296};return(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=fv(e-r),o=fv(t-i);return dv(dv(n(r,i),n(r+1,i),a),dv(n(r,i+1),n(r+1,i+1),a),o)}}function S3(e,t,n,r,i){let a=e.range(0,W),o=e.range(0,W);return e=>{let s=Math.cos(e-t)/n,c=Math.sin(e-t)/r;return 1/Math.hypot(s,c)+i*Math.sin(3*e+a)+i*.5*Math.sin(5*e+o)}}var C3=(e,t)=>({x:Math.cos(e)*t,z:Math.sin(e)*t}),w3=(e,t)=>{let n=x3(e);return(e,r)=>fv((n(e/13,r/13)*.75+n(e/4.5+9,r/4.5)*.25-t)/.07)},T3=()=>!0;function E3(e,t,n,r){let i={x:t+Math.cos(r)*3.3,z:n+Math.sin(r)*3.3},a={x:t-Math.cos(r)*3.9,z:n-Math.sin(r)*3.9},o=e.flatten(t,n,8,5,r,4);return e.put(`Stage_TankTall`,i.x,i.z,r,o),e.put(`Stage_TankLow`,a.x,a.z,r,o),e.nook(i.x,i.z,1e9,!0),e.nook(a.x,a.z),e.claim(i.x,i.z,4),e.claim(a.x,a.z,5.5),{x:i.x,y:o+7,z:i.z}}function e6(e,t,n,r){let i=n*3.03,a=e.spot(i+1,3,r);if(!a)return;let o=t.range(.12,.28)*(t.bool()?1:-1),s=t.range(0,W),c=a.x-Math.cos(s+o*(n-1)/2)*(i-3.03),l=a.z-Math.sin(s+o*(n-1)/2)*(i-3.03),u=t.int(0,n-1);for(let r=0;r<n;r++){let n=e.flatten(c,l,3.1,1.3,s,3);if(e.put(`Arena_Cover_Container`,c,l,s,n),r===u){let r=t.range(-.5,.5);e.put(`Arena_Cover_Container`,c,l,s+r,n+2.59)}else e.nook(c,l);e.claim(c,l,3.6),c+=Math.cos(s)*3.1,l+=Math.sin(s)*3.1,s+=o,c+=Math.cos(s)*3.1,l+=Math.sin(s)*3.1}}function t6(e,t,n){let r=e.spot(8,3,n);if(!r)return;let i=t.range(0,W),a=t.int(1,2);for(let t=0;t<=a;t++){let n=t%2?1:-1,o=(t-a/2)*9.2,s=r.x+Math.cos(i)*o,c=r.z+Math.sin(i)*o,l=s-Math.sin(i)*12.3*n,u=c+Math.cos(i)*12.3*n,d=Math.atan2(c-u,s-l);e.put(`Stage_CurveWall`,l,u,d,e.low(s,c,4.5)),e.claim(s,c,5)}}function n6(e,t,n,r,i=`Stage_Pipe`){let a=e.flatten(t,n,7.5,2.2,r,4);e.put(i,t,n,r,a),e.nook(t,n,a+1),e.claimLine(t,n,r,7,2.6)}function r6(e,t,n,r=T3,i=`Stage_Pipe`){for(let a=0;a<n;a++){let n=e.spot(8,2,r);n&&n6(e,n.x,n.z,t.range(0,W),i)}}function i6(e,t,n,r=T3){for(let i=0;i<n;i++){let n=e.spot(5,2,r);n&&(e.put(`Stage_SlagRock_${`AB`[t.int(0,1)]}`,n.x,n.z,t.range(0,W),e.low(n.x,n.z,3)-.1,t.range(.85,1.25)),e.claim(n.x,n.z,5))}}function a6(e,t,n,r=T3){for(let i=0;i<n;i++){let n=e.spot(6,2,r);n&&(e.put(`Stage_ScrapMound_${`ABC`[t.int(0,2)]}`,n.x,n.z,t.range(0,W),e.low(n.x,n.z,4)-.1),e.claim(n.x,n.z,6))}}function o6(e,t,n,r=T3){for(let i=0;i<n;i++){let n=e.spot(4,2.5,r);if(!n)continue;let i=t.range(0,W),a=t.range(0,W);[`C`,`B`,`A`].slice(t.int(0,1)).forEach((r,o)=>{let s=C3(i+o*2.2,o?3.1:.4);e.put(`Stage_SlagSpire_${r}`,n.x+s.x,n.z+s.z,a+t.range(-.5,.5),e.low(n.x+s.x,n.z+s.z,1.4),t.range(.85,1.15))}),e.claim(n.x,n.z,4.5)}}function s6(e,t,n){for(let r=0;r<n;r++){let n=e.spot(1,0,T3);n&&e.put(`Stage_PennantLine`,n.x,n.z,t.range(0,W),e.low(n.x,n.z,5),1,!1)}}var c6=[{name:`The Pit`,cover:[`Arena_Cover_DrumPallet`,`Stage_TyreStack`,`Stage_CableSpool`,`Arena_Cover_ScrapBale`],plan(e,t){let n=t.range(0,W),r=x3(t),i=t.range(0,W);e.bound(S3(t,n,86,72,2.4),[[`quarry`,1.35],[`pipes`,.85],[`train`,1.15],[`cars`,.85],[`lake`,.95],[`crags`,.7]],n+.7),e.shape=(t,n)=>{let a=Math.hypot(t,n),o=Math.atan2(n,t);return-6.2*fv((31-a)/18)+2.6*Math.exp(-(((a-37)/5)**2))*(.4+.6*Math.sin(3*o+i))+(r(t/21,n/21)-.42)*9*fv((a-38)/14)*fv(e.edge(t,n)/12)+2.4*fv(1-e.edge(t,n)/13)};let a=C3(n+Math.PI,e.radius(n+Math.PI)-10),o=n+t.range(-.5,.5),s=C3(o,e.radius(o)-19);e.flatten(a.x,a.z,5,5,0,7),e.claim(a.x,a.z,10),e.flatten(s.x,s.z,6,6,0,9),e.claim(s.x,s.z,11),e.put(`Stage_DiggerWheel`,0,0,t.range(0,W),-6.2),e.nook(0,0,-4.7,!0);let c=t.int(0,7),l=[1,4,6].map(e=>(c+e)%8),u=t.range(0,W);for(let t=0;t<8;t++){let n=u+t*W/8;if(t!==c&&t!==(c+5)%8&&e.put(`Stage_CatwalkCurve`,0,0,n,0),!l.includes(t))continue;for(let t of[17.3,25.3]){let r=C3(n,t);e.put(`Stage_Catwalk`,r.x,r.z,n,.02),e.claim(r.x,r.z,4)}let r=C3(n,31);e.flatten(r.x,r.z,1.8,1.8,n,2.5,0)}let d=C3(u+(c+3)%8*W/8,12);e.nook(d.x,d.z,1,!0),e.claim(0,0,14);for(let t of[2,7]){let n=u+(c+t)%8*W/8,r=C3(n,18.5),i=C3(n,42);e.free(r.x,r.z,1.6,.4)&&e.jumpPad(r.x,r.z,{x:i.x,y:e.h(i.x,i.z),z:i.z})}let f=(e,t)=>Math.hypot(e,t)>42;for(let r=0,i=0;r<40&&i<3;r++){let r=C3(n+t.range(.6,W-.6),t.range(47,56));if(!e.free(r.x,r.z,8,3))continue;let a=E3(e,r.x,r.z,t.range(0,W));if(i++===0){let t=e.spot(2,1,(e,t)=>{let n=Math.hypot(e-a.x,t-a.z);return n>13&&n<24});t&&e.jumpPad(t.x,t.z,a)}}for(let n=0;n<4;n++)t6(e,t,f);return e6(e,t,3,f),e6(e,t,2,f),e6(e,t,3,f),r6(e,t,3,f),a6(e,t,5,f),i6(e,t,6,f),o6(e,t,3,(t,n)=>f(t,n)&&e.edge(t,n)<14),s6(e,t,6),{start:{...a,y:0},startYaw:n,lift:{...s,y:0},soil:w3(t,.42)}}},{name:`Breaker's Canyon`,cover:[`Stage_CableSpool`,`Arena_Cover_ScrapBale`,`Stage_TyreStack`,`Arena_Cover_ContainerHalf`],plan(e,t){let n=t.range(0,W),r=x3(t),i=t.range(0,W),a=t.range(0,W),o=Math.cos(n),s=Math.sin(n),c=(e,t)=>({x:e*o-t*s,z:e*s+t*o}),l=e=>9*Math.sin(e/24+i),u=e=>n+Math.atan(.375*Math.cos(e/24+i));e.bound(S3(t,n,90,64,1.8),[[`ship`,0],[`crags`,.9],[`road`,1],[`lake`,1.15],[`port`,1.05],[`cars`,.9]],n+Math.PI/2),e.shape=(t,i)=>{let c=t*o+i*s,d=-t*s+i*o,f=Math.abs(d-l(c))*Math.cos(u(c)-n),p=14.5+3*Math.sin(c/8+a);return-6.4*fv((76-Math.abs(c))/24)*(1-fv((f-5.5)/(p-5.5)))+(r(t/22,i/22)-.4)*8*fv((f-15)/12)*fv(e.edge(t,i)/12)+2*fv(1-e.edge(t,i)/12)};let d=C3(n+Math.PI,e.radius(n+Math.PI)-9),f=C3(n,e.radius(n)-18);e.flatten(d.x,d.z,4,4,0,7),e.claim(d.x,d.z,9),e.flatten(f.x,f.z,6,6,0,9),e.claim(f.x,f.z,11);let p=t.int(0,2);[-30,2,33].forEach((n,r)=>{let i=n+t.range(-3,3),a=u(i)+Math.PI/2,o=c(i,l(i));for(let t of[-1,1]){let n=C3(a,17.6*t);e.flatten(o.x+n.x,o.z+n.z,2,2,a,4,0)}for(let t=0;t<4;t++){let n=C3(a,-12+8*t);(r!==p||t!==1)&&e.put(`Stage_Catwalk`,o.x+n.x,o.z+n.z,a,.05)}let s=C3(a,4);e.nook(o.x+s.x,o.z+s.z,1,r===p),e.claimLine(o.x,o.z,a,17,3)});for(let t of[-19,-11,13,21]){let n=c(t,l(t));e.put(`Stage_HullRib`,n.x,n.z,u(t),-5.5)}for(let t of[-46,47]){let n=c(t,l(t));n6(e,n.x,n.z,u(t))}for(let t of[-15,17]){let n=c(t,l(t));e.nook(n.x,n.z,-4.4),e.claim(n.x,n.z,7)}for(let[t,n]of[[-38,1],[25,-1]]){let r=c(t,l(t)+n*2.5),i=c(t+6,l(t)+n*21);e.free(r.x,r.z,1.6,0)&&e.jumpPad(r.x,r.z,{x:i.x,y:e.h(i.x,i.z),z:i.z})}let m=t.bool()?1:-1,h=(e,t)=>(-e*s+t*o-l(e*o+t*s))*m,g=c(t.range(-8,8),m*39),_=n+t.range(-.2,.2)+(t.bool()?Math.PI:0),v=e.flatten(g.x,g.z,15,6,_,5);e.put(`Stage_ShipBow`,g.x,g.z,_,v),e.nook(g.x+Math.cos(_)*6,g.z+Math.sin(_)*6,1e9,!0),e.claimLine(g.x,g.z,_,15,7);let y=(e,t)=>h(e,t)>17,b=(e,t)=>h(e,t)<-17,x=(e,t)=>Math.abs(h(e,t))>17;for(let n=0,r=0;n<60&&r<1;n++){let n=e.spot(8,2,b);n&&(E3(e,n.x,n.z,t.range(0,W)),r++)}return e6(e,t,4,b),e6(e,t,3,b),e6(e,t,3,x),r6(e,t,1,y,`Stage_Fuselage`),r6(e,t,1,b,`Stage_Fuselage`),t6(e,t,x),t6(e,t,x),a6(e,t,5,x),i6(e,t,5,x),o6(e,t,2,(t,n)=>x(t,n)&&e.edge(t,n)<14),s6(e,t,7),{start:{...d,y:0},startYaw:n,lift:{...f,y:0},soil:w3(t,.36)}}},{name:`Slag Hill`,cover:[`Stage_TyreStack`,`Arena_Cover_DrumPallet`,`Arena_Cover_ScrapBale`,`Stage_CableSpool`],plan(e,t){let n=t.range(0,W),r=x3(t),i=t.bool()?1:-1,a=t.range(0,W),o=3.7,s=3*o,c=n+(t.bool()?1:-1)*t.range(1.1,1.9),l=e=>c+.16*Math.sin(e/9),u=C3(l(61),61);e.bound(S3(t,n,84,76,3),[[`lake`,1],[`spires`,1],[`pipes`,.85],[`road`,1],[`crags`,.85],[`train`,1.1]],c),e.molten=(e,t)=>{let n=Math.hypot(e,t),r=Math.atan2(t,e)-l(n),i=Math.abs(Math.atan2(Math.sin(r),Math.cos(r)))*n,a=6+.7*Math.sin(Math.atan2(t-u.z,e-u.x)*4);return Math.max(n>7&&n<61?1.5+.35*Math.sin(n*.6)-i:-99,a-Math.hypot(e-u.x,t-u.z))},e.shape=(t,n)=>{let c=Math.hypot(t,n),l=((Math.atan2(n,t)-a)*i%W+W)%W/W,d=(1-(c-16)/34)*3+l,f=Math.floor(d),p=(f+fv((d-f-.7)/.3)-l)*o,m=dv(Math.max(0,c>56?0:p),s,fv((19.5-c)/3.5))+(r(t/19,n/19)-.4)*7.5*fv((c-54)/8)*fv(e.edge(t,n)/12)+2.4*fv(1-e.edge(t,n)/13),h=e.molten(t,n);return dv(m,0,Math.hypot(t-u.x,n-u.z)<14?fv((h+4)/4):0)-.55*fv((h+.9)/1.4)};let d=C3(n+Math.PI,e.radius(n+Math.PI)-10),f=n+t.range(-.3,.3),p=C3(f,e.radius(f)-16);e.flatten(d.x,d.z,5,5,0,6),e.claim(d.x,d.z,9),e.flatten(p.x,p.z,5,5,0,7),e.claim(p.x,p.z,10),e.put(`Stage_Smelter`,0,0,c,s);let m=C3(c+Math.PI,11.5);e.nook(m.x,m.z,1e9,!0);let h=C3(n+Math.PI+.55,57),g=C3(n+Math.PI+.55,12.5);e.free(h.x,h.z,1.6,0)&&e.jumpPad(h.x,h.z,{x:g.x,y:s,z:g.z});let _=C3(f,13),v=C3(f,48);e.jumpPad(_.x,_.z,{x:v.x,y:e.h(v.x,v.z),z:v.z}),e.claim(0,0,10);let y=(t,n)=>{let r=Math.hypot(t,n);return r>21&&r<50&&Math.abs(e.h(t+1.5,n)-e.h(t-1.5,n))+Math.abs(e.h(t,n+1.5)-e.h(t,n-1.5))<.9};for(let n=0;n<5;n++){let r=e.spot(1.5,6,y);r&&(n<3?e.nook(r.x,r.z):e.put(`Stage_TyreStack`,r.x,r.z,t.range(0,W),e.low(r.x,r.z,1)),e.claim(r.x,r.z,1.5))}let b=(e,t)=>Math.hypot(e,t)>58;for(let n=0,r=0;n<60&&r<2;n++){let n=C3(t.range(0,W),t.range(62,68));e.free(n.x,n.z,8,2)&&(E3(e,n.x,n.z,Math.atan2(n.z,n.x)+Math.PI/2+t.range(-.3,.3)),r++)}for(let n=0;n<3;n++)t6(e,t,b);return e6(e,t,2,b),e6(e,t,2,b),r6(e,t,3,b),o6(e,t,6,b),i6(e,t,4,b),a6(e,t,2,b),s6(e,t,5),{start:{...d,y:0},startYaw:n,lift:{...p,y:0},soil:w3(t,.3)}}}],l6=l3;function u6(e,t){let n=l6[t.mesh];if(!n)return;let r=Math.cos(t.yaw),i=Math.sin(t.yaw),a=t.scale,o=(e,n)=>({x:t.x+(e*r-n*i)*a,z:t.z+(e*i+n*r)*a});if(n.height){let r=n.height,i=o((r.x0+r.x1)/2,(r.z0+r.z1)/2);e.add(a3(`height`,i.x,i.z,(r.x1-r.x0)/2*a,(r.z1-r.z0)/2*a,t.y,t.y+Math.max(...r.h)*a,t.yaw,{field:r}))}let s=(n,[r,i,s,c,l,u,d=0])=>{let f=o((r+c)/2,(s+u)/2);e.add(a3(n,f.x,f.z,(c-r)/2*a,(u-s)/2*a,t.y+i*a,t.y+l*a,t.yaw+d*Math.PI/180))};for(let e of n.boxes??[])s(`box`,e);for(let e of n.ramps??[])s(`ramp`,e)}var d6=class{r;world;pieces=[];pads=[];nooks=[];flats=[];used=[];shape=()=>0;radius=()=>80;molten=()=>-99;border=null;constructor(e,t){this.r=e,this.world=t}bound(e,t,n){this.border=new y3(this.r.int(1,1e9),e,t,n),this.radius=this.border.radius}wet(e,t){return Math.max(this.molten(e,t),this.border?.wet(e,t)??-99)}edge(e,t){return this.radius(Math.atan2(t,e))-Math.hypot(e,t)}h(e,t){let n=this.shape(e,t);for(let r of this.flats){let i=e-r.x,a=t-r.z,o=Math.max(0,Math.abs(i*r.cos+a*r.sin)-r.hx),s=Math.max(0,Math.abs(-i*r.sin+a*r.cos)-r.hz),c=Math.hypot(o,s);c<r.blend&&(n=dv(r.y,n,fv(c/r.blend)))}return this.border?this.border.ground(e,t,n):n}flatten(e,t,n,r=n,i=0,a=4,o=this.h(e,t)){return this.flats.push({x:e,z:t,hx:n,hz:r,cos:Math.cos(i),sin:Math.sin(i),blend:a,y:o}),o}low(e,t,n){let r=this.h(e,t);for(let i=0;i<6;i++)r=Math.min(r,this.h(e+n*Math.cos(i*W/6),t+n*Math.sin(i*W/6)));return r}put(e,t,n,r=0,i=this.h(t,n),a=1,o=!0){let s={mesh:`SM_${e}`,x:t,y:i,z:n,yaw:r,scale:a};return this.pieces.push(s),o&&u6(this.world,s),s}claim(e,t,n){this.used.push([e,t,n])}claimLine(e,t,n,r,i){for(let a=-r;a<=r+.01;a+=Math.max(1,i))this.claim(e+Math.cos(n)*a,t+Math.sin(n)*a,i)}free(e,t,n,r){return this.edge(e,t)>n+2.5&&this.wet(e,t)<-n-.5&&this.used.every(i=>Math.hypot(e-i[0],t-i[1])>n+i[2]+r)}spot(e,t,n=()=>!0,r=60){for(let i=0;i<r;i++){let r=this.r.range(0,W),i=this.radius(r)*Math.sqrt(this.r.next()),a=Math.cos(r)*i,o=Math.sin(r)*i;if(this.free(a,o,e,t)&&n(a,o))return{x:a,z:o}}return null}nook(e,t,n=1e9,r=!1){this.nooks.push({x:e,z:t,y:n,good:r})}jumpPad(e,t,n){let r=this.flatten(e,t,1.6,1.6,0,2.5),i=13.72,a=Math.max(n.y,r)+2.4,o=Math.sqrt(2*i*(a-r)),s=o/i+Math.sqrt(2*(a-n.y)/i);this.put(`Stage_JumpPad`,e,t,Math.atan2(n.z-t,n.x-e),r),this.pads.push({pos:{x:e,y:r+.4,z:t},v:{x:(n.x-e)/s,y:o,z:(n.z-t)/s}}),this.claim(e,t,2)}};function f6(e,t,n){let r=new _v(t),i=n.theme%c6.length,a=c6[i];e.clear();let o=new d6(r,e),s=a.plan(o,r);o.border?.build(o,e,i);let c=a.cover;for(let e=0;e<17;e++){let e=o.spot(6,3);if(!e)continue;let t=r.range(3.2,5),n=r.range(0,W),i=r.int(2,4);for(let a=0;a<i;a++){let i=n+a*r.range(.75,1.1),s=e.x+Math.cos(i)*t,l=e.z+Math.sin(i)*t;o.edge(s,l)<4||o.wet(s,l)>-1.5||o.put(c[r.int(0,c.length-1)],s,l,i+r.range(-.4,.4),o.low(s,l,1))}o.claim(e.x,e.z,5.5),r.next()<.5&&o.nook(e.x,e.z)}e.terrain=new f3((e,t)=>o.h(e,t));let l=[],u=[],{start:d,lift:f,startYaw:p}=s;d.y=e.floorAt(d.x,d.z),f.y=e.floorAt(f.x,f.z),l.push({kind:`Lift`,pos:{...f},yaw:0});let m=(t,n,i,a=1e9,o=!1,s=r.range(0,W))=>{let c={x:n,y:e.groundAt(n,i,a),z:i};l.push({kind:t,pos:c,yaw:s,free:o}),u.push(c)};if(n.first){let e=d.x+Math.cos(p)*9,t=d.z+Math.sin(p)*9;m(`Crate`,e,t,1e9,!0,p+.4),o.claim(e,t,1.5)}let h=(t,n,r,i)=>{let a={x:t,y:e.groundAt(t,n,r),z:n},s=e.terrain.slope(t,n);return(a.y>e.floorAt(t,n)+.5||Math.hypot(...s)<.35)&&!e.overlaps({...a,y:a.y+.05},1,1.6,.3)&&o.wet(t,n)<-2&&u.every(e=>Math.hypot(e.x-t,e.z-n)>i)&&Math.hypot(t-f.x,n-f.z)>9},g=o.nooks.map(e=>({...e,order:r.next()+ +!e.good})).sort((e,t)=>e.order-t.order),_=(e,t)=>{for(let n=0;n<t;n++)for(let t=17;t>5;t-=3){let n=g.findIndex(e=>h(e.x,e.z,e.y,t));if(n>=0){let[t]=g.splice(n,1);m(e,t.x,t.z,t.y);break}let r=o.spot(1.5,1,(e,n)=>h(e,n,1e9,t),40);if(r){m(e,r.x,r.z);break}}};if(_(`BigCrate`,1),n.bench){let e=null,t=1/0;for(let n=0;n<40;n++){let n=o.spot(2,1.5,(e,t)=>h(e,t,1e9,10),10);if(!n)continue;let r=Math.abs(Math.hypot(n.x-d.x,n.z-d.z)-34);r<t&&(t=r,e=n)}e&&m(`Bench`,e.x,e.z)}n.forge&&_(`Forge`,1),_(`Crate`,p6.crates),_(`Locker`,n.lockers),_(`Terminal`,p6.terminals),_(`Cache`,p6.caches);let v=new Uint8Array(2500);for(let e=0;e<v.length;e++)v[e]=(r.next()<.6?0:r.int(1,6))*4+r.int(0,3);return{seed:t,theme:i,name:a.name,pieces:o.pieces,ramps:s.ramps??[],placements:l,pads:o.pads,terrain:e.terrain,tiles:v,tilesPerSide:50,soil:(e,t)=>o.edge(e,t)<.5?1:s.soil(e,t),molten:(e,t)=>o.wet(e,t),inside:(e,t,n)=>o.edge(e,t)>n,start:d,startYaw:p,lift:f,sides:(o.border?.arcs??[]).map(e=>({side:e.side,angle:e.mid}))}}var p6={crates:8,lockers:3,terminals:1,caches:2},m6=2.5,h6=class{g;spin=0;spinLeft=0;charge=0;fires=[];pending=[];hits=0;fireTick=0;budget=12;constructor(e){this.g=e}get gun(){return this.g.weapon.gun}get s(){return this.gun.stats}lv(e){return this.s.flags.get(e)??0}spend(e=1){return this.budget<e?!1:(this.budget-=e,!0)}clear(){this.fires=[],this.pending=[]}strike(e,t){let n=this.g,r=this.s,i=n.player,a=r.flags,o=r.path,s=e.burn>0,c=t.bounced??0,l=t.damage*(1+Math.min(m6,c*(r.bounceDamage+.15*i.stacks(`Billiard Chalk`))));t.minor&&(l*=1+.2*i.stacks(`Nail Bag`)),s&&a.has(`scorch`)&&(l*=1.05+.1*a.get(`scorch`)),t.pierced&&a.has(`penetrator`)&&(l*=1+.25*t.pierced*(a.get(`penetrator`)-1));let u=r.critChance+.06*i.stacks(`Loaded Dice`);s&&a.has(`thermal`)&&(u+=.15+.15*a.get(`thermal`));let d=c>0&&a.has(`bankshot`)||Math.random()<u,f=!!t.head&&r.headshotMult>1;d&&(l*=r.critMult+(this.gun.hybrids.has(`Trick Shot`)?.5*c:0)),f&&(l*=r.headshotMult),d&&this.gun.hybrids.has(`Flashpoint`)&&s&&(l+=e.takeBurn()),d&&o.Precision>=3&&e.hp-l<e.maxHp*.25&&(e.hp>l&&n.out.fx(`ring`,e.center,{color:`#fff4d8`,size:1.4}),l=Math.max(l,e.hp)),e.hit(l,f?`head`:d?`crit`:`hit`,t.at,t.dir),(d||f)&&o.Precision>=3&&e.dead&&n.weapon.ready(),a.has(`ignite`)&&this.ignite(e);let p=bv(i.center,e.center);a.has(`stun`)&&p<3+3*a.get(`stun`)&&(e.stun=Math.max(e.stun,.35+.15*a.get(`stun`))),t.stun&&(e.stun=Math.max(e.stun,t.stun)),n.hitMarker=.15,n.hitCrit=d||f;let m={x:-t.dir.x,y:-t.dir.y,z:-t.dir.z};if(n.out.fx(d||f?`crit`:`hit`,t.at,{dir:m,color:f?`#ff5a4a`:d?`#ffe84a`:`#fff4d8`}),t.minor)return{crit:d,damage:l};let h=r.chain+(t.chain??0);return h&&this.arc(e,l,h),a.has(`blast`)&&this.boom(t.at,1.6,t.damage*r.blastDamage,{small:!0}),o.Shock>=3&&++this.hits>=12&&(this.hits=0,this.lightning(e)),this.charge>=1&&(this.charge=0,this.lightning(e)),{crit:d,damage:l}}ignite(e,t=1){let n=this.s;e.ignite(n.burnDamage*n.power,n.burnTime+2*this.g.player.stacks(`Pilot Light`),n.burnStacks,t)}arc(e,t,n){let r=this.g,i=this.s,a=r.player.stacks(`Grounding Rod`),o=i.chainRange+2*a,s=this.gun.hybrids.has(`Plasma`),c=new Set([e]),l=(e,t,n)=>{c.add(t),r.out.fx(`arc`,e.center,{to:t.center,color:s?`#ff9af0`:`#58e8ff`}),t.hit(n*(s&&t.burn>0?2:1),`hit`,t.center,{x:0,y:0,z:0}),s&&this.ignite(t),i.flags.has(`jumper`)&&(t.stun=Math.max(t.stun,.3)),i.path.Shock>=2&&(t.slow=1.5),this.gun.hybrids.has(`Live Wire`)&&Math.random()<.12&&r.weapon.refund()},u=e=>{let t=null,n=o;for(let i of r.enemies.list){if(i.dead||c.has(i))continue;let r=bv(i.center,e.center);r<n&&(n=r,t=i)}return t},d=t*i.chainDamage*(1+.15*a),f=null;for(let t=0;t<n;t++){let r=u(e);if(!r){e.dead||e.hit(d*.5*(n-t),`hit`,e.center,{x:0,y:0,z:0});break}l(e,r,d),f=r}for(let e=0;e<2&&f&&i.path.Shock>=2;e++){let e=u(f);if(!e)break;l(f,e,d*.8),f=e}f&&r.out.sound(`arc`,e.pos,.5)}lightning(e){let t=this.g,n={...e.pos};t.out.fx(`bolt`,n,{size:1}),t.out.sound(`thunder`,n),t.blast({...n,y:n.y+.5},2.5,45*this.s.power,!0,e=>{e.stun=Math.max(e.stun,.5)})}boom(e,t,n,r={}){let i=this.g,a=this.s,o=this.gun.hybrids,s=t*(a.blastScale+.15*i.player.stacks(`Shaped Charge`)),c=i.player.eyePos;if(r.hit){let t=[...i.enemies.list].filter(e=>!e.dead);for(let r of t){let t=i.gapTo(e,r);t<s&&this.strike(r,{damage:n*(1-t/s*.6),at:r.center,dir:{x:(r.pos.x-e.x)/(t+1),y:0,z:(r.pos.z-e.z)/(t+1)}})}}else i.blast(e,s,n);let l=e=>{r.ignite&&this.ignite(e),o.has(`Thunderclap`)&&(e.stun=Math.max(e.stun,.7))};if(r.ignite||o.has(`Thunderclap`))for(let t of i.enemies.list)!t.dead&&i.gapTo(e,t)<s&&l(t);if(i.out.fx(`blast`,e,{size:r.small?s*.6:s}),i.out.sound(`blast`,e,r.small?.35:r.echo?.7:1,r.small?1.5:1),r.small||i.out.shake(G(.45-bv(e,c)/40,0,.4),!0),r.push){let t=i.player.center,n=bv(e,t);if(n<s+1){let a=r.push*(1-.5*n/(s+1))/(n||1);i.player.launch((t.x-e.x)*a,Math.max(4,(t.y-e.y+.5)*a),(t.z-e.z)*a)}}o.has(`Napalm`)&&this.spend()&&this.burnGround(e),o.has(`Cluster Bomb`)&&this.spend(2)&&i.shots.scatter(e,4,Math.max(8*a.power,n*.3)),a.path.Boom>=3&&!r.echo&&this.spend()&&this.pending.push({at:{...e},radius:t,damage:n*.6,wait:.2,echo:!0})}boomLater(e,t,n,r=.1){this.pending.length<40&&this.pending.push({at:{...e},radius:t,damage:n,wait:r,echo:!1})}burnGround(e){let t=this.fires.find(t=>bv(t.at,e)<1.4);t?t.left=2.5:(this.fires.length>14&&this.fires.shift(),this.fires.push({at:{x:e.x,y:this.g.world.groundAt(e.x,e.z,e.y+.5),z:e.z},left:2.5}))}onKill(e){let t=this.g,n=this.s;if(n.path.Boom>=2&&this.boomLater(e.center,2.4,14*n.power+e.maxHp*.12),e.burn>0&&this.lv(`fueltank`)&&this.boomLater(e.center,3,30*n.power*(.5+.5*this.lv(`fueltank`)),.05),e.burn>0&&n.path.Fire>=3){let n=t.enemies.list.filter(t=>!t.dead&&t!==e&&bv(t.center,e.center)<6).sort((t,n)=>bv(t.center,e.center)-bv(n.center,e.center));for(let r of n.slice(0,5))this.ignite(r,e.burnStacks),t.out.fx(`fire`,r.center,{size:1})}n.path.Auto>=3&&t.weapon.refund(Math.ceil(n.magSize/4)),this.lv(`flywheel`)&&(this.spin=Math.min(5,this.spin+1),this.spinLeft=5)}get haste(){return this.spin?this.spin*(.03+.03*this.lv(`flywheel`)):0}moved(e){this.charge=this.lv(`dynamo`)?Math.min(1,this.charge+e/25*(.6+.4*this.lv(`dynamo`))):0}dashed(e){let t=this.lv(`rocketstock`);t&&this.boom({...e,y:e.y+.6},3.2,45*this.s.power*(.5+.5*t))}update(e){let t=this.g;if(this.budget=Math.min(12,this.budget+22*e),this.spin&&(this.spinLeft-=e)<=0&&(this.spin=0),this.pending.length){let t=this.pending;this.pending=[];for(let n of t)(n.wait-=e)>0?this.pending.push(n):this.boom(n.at,n.radius,n.damage,{echo:n.echo})}if(this.fires.length&&(this.fires=this.fires.filter(t=>(t.left-=e)>0),!((this.fireTick-=e)>0))){this.fireTick=.3;for(let e of this.fires)t.out.fx(`fire`,{x:e.at.x+K(-1.2,1.2),y:e.at.y+.2,z:e.at.z+K(-1.2,1.2)},{size:1.3}),t.blast({...e.at,y:e.at.y+.4},1.8,5*this.s.power,!0,e=>this.ignite(e))}}},Z={run:8,jump:5.6,gravity:13.72,radius:.4,stand:1.84,crouch:1,eyeStand:1.56,eyeCrouch:.9,crouchFrac:.375,step:.45,friction:8,brakeFriction:5,brake:18,accel:45,slide:{minFrac:.8,dashWindow:.3,boost:3.5,burst:1.5,maxStart:16,time:.9,jump:1.05,peakWindow:.15,cooldown:.4,boostCooldown:1.5,friction:.3,brake:2,steer:6},coyote:.12,buffer:.1,airJumpScale:.9,airJumpSteer:.25,cap:48,capBleed:2,hopWindow:.1,hopGain:.05,air:{accel:6,wishCap:1,control:.85,back:.35},dash:{ground:7,air:6,recharge:1.5,falloffAt:30,blend:.7,glide:.45,glideFriction:.4,glideBrake:2.5},wall:{min:5,time:1.5,gravity:1.96,boost:1.05,reach:.9,height:.6,jumpMul:1.1,out:2.5,lookOut:2,up:.85,relatch:.2,kick:5.5},mantle:{reach:1.2,time:.25,keep:.8}},g6=7,_6=class{g;pos=vv();vel=vv();radius=Z.radius;height=Z.stand;grounded=!1;groundNx=0;groundNy=1;groundNz=0;yaw=0;pitch=0;intent={forward:0,right:0,jump:!1,crouch:!1,aim:!1,fire:!1};health=100;maxHealth=100;shield=0;god=!1;mods=sv.map(()=>0);dashes=1;dashCharge=0;sliding=!1;crouched=!1;wallRunning=!1;mantling=!1;wallSide=1;wallTotal=0;aim=0;aimTime=.15;zoom=1.2;tier=0;armor=0;spring=1;eye=Z.eyeStand;roll=0;landDip=0;fovKick=0;bob=0;bobAmount=0;slideAlpha=0;slideSign=1;wallAlpha=0;speedKick=0;airJumps=1;jumpedThisAir=!1;strafed=!1;kicked=!1;coyote=0;buffer=0;sinceLanded=9;landVel=vv();sinceDash=9;sinceSlideEnd=9;sinceWallJump=9;sinceHurt=9;slideTime=0;slideCd=0;slideBoostCd=0;peak=0;peakAge=9;wallTime=0;wallN=vv();wallSpeed=0;lastWall=null;lastWallN=vv();mantleT=0;from=vv();to=vv();mantleSpeed=0;climb=0;prevYaw=0;adrenaline=0;burn=0;burnTick=0;stepDist=0;constructor(e){this.g=e}stacks(e){return this.mods[cv(e)]}get speed(){return Math.hypot(this.vel.x,this.vel.z)}get runSpeed(){let e=this.adrenaline>0?1+Math.min(.6,.15*this.stacks(`Adrenal Pump`)):1;return Z.run*cy[this.tier].speed*(1-.3*this.aim)*e}get maxDashes(){return 1+this.stacks(`Spare Capacitor`)}get maxShield(){return this.maxHealth*.1*this.stacks(`Bubble Shield`)}get magnet(){return 6+3*this.stacks(`Magnet Rig`)}get eyePos(){return{x:this.pos.x,y:this.pos.y+this.eye-this.landDip,z:this.pos.z}}get center(){return{x:this.pos.x,y:this.pos.y+this.height/2,z:this.pos.z}}get forward(){return{x:Math.cos(this.yaw),y:0,z:Math.sin(this.yaw)}}get right(){return{x:-Math.sin(this.yaw),y:0,z:Math.cos(this.yaw)}}get jumpSpeed(){return Z.jump*this.spring*(1+.12*this.stacks(`Spring Soles`))}get maxAirJumps(){return 1+this.stacks(`Extra Spring`)}wish(){let{forward:e,right:t}=this.intent,n=this.forward,r=this.right,i=n.x*e+r.x*t,a=n.z*e+r.z*t,o=Math.hypot(i,a);return o>.01?{x:i/o,y:0,z:a/o}:vv()}spawn(e,t){this.pos={...e},this.vel=vv(),this.yaw=this.prevYaw=t,this.pitch=0,this.grounded=!1,this.sliding=this.wallRunning=this.mantling=!1}launch(e,t,n,r=!1){r?this.vel={x:e,y:t,z:n}:(this.vel.x+=e,this.vel.y+=t,this.vel.z+=n),this.vel.y>0&&(this.grounded=!1)}dash(){if(this.dashes<=0||this.sinceDash<.15)return;this.wallRunning&&this.endWallRun(!1);let e=this.wish();!e.x&&!e.z&&(e=this.forward);let t=this.speed,n=this.runSpeed;if(t>n*.8){let n=Z.dash.blend,r=this.vel.x/t*n+e.x*(1-n),i=this.vel.z/t*n+e.z*(1-n),a=Math.hypot(r,i)||1;e={x:r/a,y:0,z:i/a}}let r=(this.grounded?Z.dash.ground:Z.dash.air)*dv(1,.5,G((t-n)/Math.max(.01,Z.dash.falloffAt-n),0,1));this.vel.x+=e.x*r,this.vel.z+=e.z*r,this.grounded&&=(this.vel.y=.8,!1),this.dashes--,this.lastWall=null,this.sinceWallJump=9,this.sinceDash=0,this.stacks(`Afterburner`)&&(this.burn=.5),this.g.effects.dashed(this.pos),this.g.out.sound(`dash`),this.g.out.fx(`dust`,this.pos,{size:1.2,dir:{x:-e.x,y:.2,z:-e.z}})}jumpPressed(){if(this.mantling)return;if(this.wallRunning){this.endWallRun(!0);return}if(this.grounded||this.coyote>0&&!this.jumpedThisAir){this.jump();return}if(this.wallKick())return;let e=Math.max(0,-this.vel.y);if(this.vel.y<0&&this.pos.y-this.g.world.groundAt(this.pos.x,this.pos.z,this.pos.y+.1)<.4+e*Z.buffer||this.airJumps<=0){this.buffer=Z.buffer;return}let t=this.wish(),n=this.speed;if(t.x||t.z){let e=Math.max(n,this.runSpeed*.5)*Z.airJumpSteer,r=this.vel.x+t.x*e,i=this.vel.z+t.z*e,a=Math.hypot(r,i)||1,o=Math.max(n,Math.min(a,this.runSpeed*.5));this.vel.x=r/a*o,this.vel.z=i/a*o}this.vel.y=this.jumpSpeed*Z.airJumpScale,this.airJumps--,this.jumpedThisAir=!0,this.g.out.sound(`double`),this.g.out.fx(`ring`,this.pos,{color:`#a8e4ff`,size:1.3})}jump(){let{x:e,z:t}=this.vel,n=this.sinceLanded<=Z.hopWindow;n&&Math.hypot(this.landVel.x,this.landVel.z)>Math.hypot(e,t)&&(e=this.landVel.x,t=this.landVel.z);let r=Math.hypot(e,t);if(n&&this.strafed&&r>.01&&r<Z.cap){let n=Math.min(1+Z.hopGain,Z.cap/r);e*=n,t*=n,r*=n}if(this.sliding||this.sinceSlideEnd<.1){let n=Math.max(r,this.peakAge<=Z.slide.peakWindow?this.peak:0),i=Math.min(n*Z.slide.jump,Math.max(n,Z.cap)),a=r>.01?{x:e/r,z:t/r}:this.forward;e=a.x*i,t=a.z*i}this.sliding=!1,this.vel={x:e,y:this.jumpSpeed,z:t},this.grounded=!1,this.jumpedThisAir=!0,this.strafed=!1,this.coyote=this.buffer=0,this.sinceLanded=9,this.g.out.sound(`jump`)}crouchPressed(){this.grounded&&this.startSlide(!1)}crouchReleased(){this.sliding&&this.endSlide()}startSlide(e){if(this.sliding||!e&&this.slideCd>0)return;let t=this.speed,n=this.runSpeed,r=Z.slide;if(t<n*r.minFrac&&this.sinceDash>r.dashWindow||t<1)return;let i=t;if(this.slideBoostCd<=0){let e=Math.max(t+r.boost*(1+.1*this.stacks(`Slide Spurs`))*cy[this.tier].speed,n*r.burst);i=Math.max(t,Math.min(e,r.maxStart)),this.slideBoostCd=r.boostCooldown}this.vel.x*=i/t,this.vel.z*=i/t,this.peak=i,this.peakAge=0,this.sliding=!0,this.slideTime=r.time*(1+.1*this.tier),this.slideSign=this.intent.right<-.1?-1:1,this.g.out.sound(`slide`)}endSlide(){this.sliding=!1,this.slideCd=Z.slide.cooldown,this.sinceSlideEnd=0}heal(e){this.health=Math.min(this.maxHealth,this.health+e)}damage(e,t){if(!(this.god||this.health<=0||e<=0)){if(e*=1-this.armor,this.sinceHurt=0,this.shield>0){let t=Math.min(this.shield,e);this.shield-=t,e-=t,this.g.out.sound(`shield`)}this.health-=e,e>0&&this.g.out.sound(`hurt`),this.g.out.hurt(t),this.g.out.shake(.35+e*.02),this.health<=0&&this.stacks(`Second Wind`)&&(this.addMod(cv(`Second Wind`),-1),this.health=this.maxHealth*.5,this.g.out.banner(`SECOND WIND!`,`#ffffff`,2),this.g.out.fx(`ring`,this.pos,{color:`#ffffff`,size:4})),this.health<=0&&(this.health=0,this.g.endRun(!1))}}addMod(e,t=1){this.mods[e]=Math.max(0,this.mods[e]+t);let n=sv[e].name;n===`Spare Capacitor`&&t>0&&(this.dashes+=t),n===`Extra Spring`&&t>0&&(this.airJumps+=t),n===`Bubble Shield`&&(this.shield=this.maxShield);let r=100+25*this.stacks(`Plating`);r>this.maxHealth&&(this.health+=r-this.maxHealth),this.maxHealth=r,this.health=Math.min(this.health,r)}onKill(){let e=this.stacks(`Patch Kit`);e&&this.heal(3*e),this.stacks(`Adrenal Pump`)&&(this.adrenaline=3),this.dashes<this.maxDashes&&Math.random()<.1*this.stacks(`Recycler`)&&this.dashes++}look(e,t){this.yaw+=e,this.pitch=G(this.pitch+t,-89*uv,89*uv),t<0&&(this.climb=Math.max(0,this.climb+t/uv))}recoil(e){let t=e*(1-.4*this.aim)*Math.max(0,1-this.climb/g6);this.climb+=t,this.pitch=G(this.pitch+t*uv,-89*uv,89*uv),this.yaw+=(Math.random()*.6-.3)*Math.min(e,2)*uv,this.g.out.shake(Math.min(.4,.05+e*.09),!0)}update(e){let t=this.g.world,n=this.intent;this.timers(e);let r=this.climb*Math.min(1,e*4.5);if(this.climb-=r,this.pitch-=r*uv,this.grounded&&(this.coyote=Z.coyote,this.jumpedThisAir=!1),this.mantling){this.tickMantle(e),this.camera(e);return}if(n.crouch||this.sliding?this.crouched=!0:this.crouched&&!t.overlaps(this.pos,this.radius*.95,Z.stand,.1)&&(this.crouched=!1),this.height=this.crouched?Z.crouch:Z.stand,this.wallRunning?this.tickWallRun(e):this.grounded?(this.prevYaw=this.yaw,this.groundMove(e)):this.tryMantle()||(this.tryWallRun(),this.wallRunning||this.airStrafe(e)),this.mantling){this.camera(e);return}if(this.speed>Z.cap&&this.sinceDash>.3){let t=1-(this.speed-Z.cap)/this.speed*Math.min(1,Z.capBleed*e);this.vel.x*=t,this.vel.z*=t}if(!this.grounded){this.vel.y-=(this.wallRunning?Z.wall.gravity:Z.gravity)*e;let t=this.stacks(`Hard Light Wings`);t&&n.jump&&!this.wallRunning&&(this.vel.y=Math.max(this.vel.y,-2.2/t))}let i={...this.vel},a=this.grounded,o=t.move(this,e,Z.step,!0);this.g.effects.moved(this.speed*e),o.landed?this.landed(i):this.grounded&&(this.vel.y=0),a&&!this.grounded&&this.sliding&&(this.sliding=!1),this.sliding&&this.tickSlide(e),this.pos.y<-10&&this.spawn({...this.g.stage.start,y:1},this.yaw),this.camera(e)}timers(e){this.dashes<this.maxDashes?(this.dashCharge+=e/(Z.dash.recharge*(this.tier===0?1:1.2)*.85**this.stacks(`Quick Coil`)),this.dashCharge>=1&&(this.dashes++,this.dashCharge=0)):this.dashCharge=0;let t=t=>Math.max(0,t-e);this.slideCd=t(this.slideCd),this.slideBoostCd=t(this.slideBoostCd),this.buffer=t(this.buffer),this.adrenaline=t(this.adrenaline),this.coyote=t(this.coyote),this.sinceDash+=e,this.sinceLanded+=e,this.sinceSlideEnd+=e,this.sinceWallJump+=e,this.sinceHurt+=e,this.sinceHurt>4&&this.shield<this.maxShield&&(this.shield=Math.min(this.maxShield,this.shield+this.maxShield*.5*e)),this.burn>0&&(this.burn-=e,this.burnTick-=e,this.burnTick<=0&&(this.burnTick=.06,this.g.blast(this.pos,1.6,6*this.stacks(`Afterburner`),!0),this.g.out.fx(`fire`,this.pos,{size:.9}))),this.sliding&&(this.speed>=this.peak||this.peakAge>Z.slide.peakWindow)?(this.peak=this.speed,this.peakAge=0):this.peakAge+=e,this.aim=G(this.aim+(this.intent.aim?e:-e)/Math.max(.05,this.aimTime),0,1)}groundMove(e){let t=Z.slide,n=this.sinceDash<Z.dash.glide&&!this.sliding,r=this.sliding?t.friction:n?Z.dash.glideFriction:Z.friction,i=this.sliding?t.friction:n?Z.dash.glideFriction:Z.brakeFriction,a=this.sliding?t.brake:n?Z.dash.glideBrake:Z.brake,o=this.sliding?t.steer:Z.accel,s=this.crouched&&!this.sliding||this.sliding?this.runSpeed*Z.crouchFrac:this.runSpeed,c=this.wish(),l=!!(c.x||c.z),u=this.speed,d=u>s*1.01;if(!l||d){let t=this.vel.x,n=this.vel.z;if(u>0){let r=Math.max(0,u-(i*u+a)*e);this.vel.x*=r/u,this.vel.z*=r/u,d&&r<s&&c.x*t+c.z*n>0&&(this.vel.x=t/u*s,this.vel.z=n/u*s)}}else{let t=Math.min(1,r*e);this.vel.x-=(this.vel.x-c.x*u)*t,this.vel.z-=(this.vel.z-c.z*u)*t}if(l){let t=Math.max(s,this.speed);this.vel.x+=c.x*o*e,this.vel.z+=c.z*o*e;let n=this.speed;n>t&&(this.vel.x*=t/n,this.vel.z*=t/n)}!this.sliding&&this.speed>2&&(this.stepDist+=this.speed*e,this.stepDist>2.6&&(this.stepDist=0,this.g.out.sound(`step`,void 0,.35+this.tier*.15,1-this.tier*.12)))}tickSlide(e){let t=this.groundNx*this.groundNy*Z.gravity,n=this.groundNz*this.groundNy*Z.gravity;this.vel.x+=t*e,this.vel.z+=n*e,Math.hypot(t,n)>.5&&t*this.vel.x+n*this.vel.z>0||(this.slideTime-=e),this.slideTime<=0||this.speed<this.runSpeed*Z.crouchFrac+.5?this.endSlide():Math.random()<e*30&&this.g.out.fx(`dust`,this.pos,{size:.5,dir:{x:-this.vel.x*.1,y:.5,z:-this.vel.z*.1}})}airStrafe(e){Math.abs(this.intent.right)>.3&&Math.abs(mv(this.yaw-this.prevYaw))>.001&&(this.strafed=!0),this.prevYaw=this.yaw;let t=this.wish();if(!t.x&&!t.z)return;let n=this.speed,r=this.runSpeed,i=r*Z.air.control,a=this.vel.x*t.x+this.vel.z*t.z,o=n>i?Z.air.wishCap-a:Math.max(Z.air.wishCap-a,i-a);if(o<=0)return;let s=Math.min(Z.air.accel*r*e*(a<0?Z.air.back:1),o),c=this.vel.x+t.x*s,l=this.vel.z+t.z*s,u=Math.hypot(c,l),d=Math.max(n,i);u>d&&(c*=d/u,l*=d/u),this.vel.x=c,this.vel.z=l}landed(e){this.landDip=Math.min(.09,Math.max(0,-e.y-3)/14*.09),this.landVel=e,this.sinceLanded=0,this.vel.y=0;let t=Math.hypot(e.x,e.z);this.g.out.sound(`land`,void 0,G(-e.y/14,.15,1)),e.y<-7&&this.g.out.fx(`dust`,this.pos,{size:1.4});let n=this.stacks(`Kinetic Hoop`);n&&t>15&&(this.g.blast(this.pos,4.5,40*n,!0),this.g.out.fx(`ring`,this.pos,{color:`#e64dff`,size:4.5}),this.g.out.sound(`blast`)),this.jumpedThisAir=this.kicked=!1,this.airJumps=this.maxAirJumps,this.lastWall=null,this.wallRunning&&this.endWallRun(!1),this.buffer>0||this.intent.jump?this.jump():this.intent.crouch&&this.startSlide(!0),this.strafed=!1}probe(e,t){let n=this.g.world.raycast({x:this.pos.x,y:this.pos.y+.92,z:this.pos.z},e,t);return n&&n.solid&&Math.abs(n.ny)<.3?n:null}tryWallRun(){let e=Z.wall;if(this.crouched||this.sinceWallJump<e.relatch)return;let t=this.speed;if(t<Math.min(e.min,this.runSpeed*.8)||this.pos.y-this.g.world.groundAt(this.pos.x,this.pos.z,this.pos.y+.1)<e.height)return;let n=this.right,r=this.forward,i=null;for(let t of[1,-1])for(let a of[0,.6,-.6]){let o=Math.hypot(1,a),s=this.probe({x:(n.x*t+r.x*a)/o,y:0,z:(n.z*t+r.z*a)/o},this.radius+e.reach);s&&(!i||s.t<i.t)&&(i=s)}if(!i)return;let a={x:i.nx,y:0,z:i.nz},o=this.vel.x*a.x+this.vel.z*a.z,s=this.vel.x-a.x*o,c=this.vel.z-a.z*o,l=Math.hypot(s,c);l<t*.3||o>t*.5||this.lastWall===i.solid&&a.x*this.lastWallN.x+a.z*this.lastWallN.z>.8||(this.wallRunning=!0,this.wallTime=0,this.wallN=a,this.lastWall=i.solid,this.lastWallN=a,this.wallSide=a.x*n.x+a.z*n.z<0?1:-1,this.wallSpeed=Math.max(t,Math.min(t*e.boost,Z.cap)),this.kicked=this.jumpedThisAir=!1,this.airJumps=this.maxAirJumps,this.vel={x:s/l*this.wallSpeed,y:G(this.vel.y,0,2.5),z:c/l*this.wallSpeed},this.g.out.sound(`wallrun`))}tickWallRun(e){let t=Z.wall;if(this.wallTime+=e,this.wallTotal+=e,this.wallTime>t.time+.4*this.stacks(`Wall Grippers`)||this.grounded||this.intent.forward<-.3){this.endWallRun(!1);return}let n=this.probe({x:-this.wallN.x,y:0,z:-this.wallN.z},this.radius+t.reach);if(!n){this.endWallRun(!1);return}let r=this.wallN={x:n.nx,y:0,z:n.nz};this.wallSpeed=Math.max(this.wallSpeed,this.speed);let i=this.vel.x*r.x+this.vel.z*r.z,a=this.vel.x-r.x*i,o=this.vel.z-r.z*i,s=Math.hypot(a,o);s<.01?this.endWallRun(!1):(a/=s,o/=s,this.vel.x=a*this.wallSpeed-r.x*.6,this.vel.z=o*this.wallSpeed-r.z*.6,this.vel.y=Math.max(this.vel.y,-3.5),Math.random()<e*14&&this.g.out.fx(`spark`,{x:this.pos.x-r.x*.4,y:this.pos.y+.1,z:this.pos.z-r.z*.4},{dir:r}))}endWallRun(e){if(!this.wallRunning||(this.wallRunning=!1,!e))return;let t=Z.wall,n=this.wallN,r=this.forward,i=Math.max(this.speed,this.wallSpeed),a=this.vel.x*n.x+this.vel.z*n.z,o=this.vel.x-n.x*a,s=this.vel.z-n.z*a,c=Math.hypot(o,s)||1,l=t.out+t.lookOut*G(r.x*n.x+r.z*n.z,0,1);this.vel={x:o/c*i*t.jumpMul+n.x*l,y:this.jumpSpeed*t.up,z:s/c*i*t.jumpMul+n.z*l},this.sinceWallJump=0,this.dashes=Math.min(this.maxDashes,this.dashes+1),this.airJumps=this.maxAirJumps,this.jumpedThisAir=!0,this.buffer=0,this.g.out.sound(`jump`,void 0,1,1.2)}wallKick(){if(this.kicked)return!1;let e=this.forward,t=this.right;for(let[n,r]of[[e,1],[e,-1],[t,1],[t,-1]]){let e=this.probe({x:n.x*r,y:0,z:n.z*r},this.radius+.4);if(!e)continue;let t=Math.min(0,this.vel.x*e.nx+this.vel.z*e.nz);return this.vel={x:this.vel.x+e.nx*(Z.wall.kick-t),y:this.jumpSpeed*.9,z:this.vel.z+e.nz*(Z.wall.kick-t)},this.kicked=this.jumpedThisAir=!0,this.g.out.sound(`jump`,void 0,1,1.15),!0}return!1}tryMantle(){if(this.intent.forward<.5)return!1;let e=this.g.world,t=this.forward,n=this.radius,r={x:this.pos.x,y:this.pos.y+1.2,z:this.pos.z},i=e.raycast(r,t,n+.4);if(!i?.solid||Math.abs(i.ny)>.3||i.solid.wall)return!1;let a=r.x+t.x*i.t,o=r.z+t.z*i.t,s=e.raycast({x:a+t.x*.3,y:r.y+Z.mantle.reach,z:o+t.z*.3},{x:0,y:-1,z:0},Z.mantle.reach+.9);if(!s||s.ny<.7)return!1;let c=r.y+Z.mantle.reach-s.t;if(c<this.pos.y+.45)return!1;let l={x:a+t.x*(n+.05),y:c+.02,z:o+t.z*(n+.05)};return!e.overlaps(l,n,Z.stand)&&(this.mantling=!0,this.mantleT=0,this.from={...this.pos},this.to=l,this.mantleSpeed=Math.max(this.speed*Z.mantle.keep,this.runSpeed*.6),this.vel=vv(),this.g.out.sound(`mantle`),!0)}tickMantle(e){this.mantleT+=e;let t=G(this.mantleT/Z.mantle.time,0,1),n=1-(1-Math.min(1,t*1.5))**2,r=fv(t);if(this.pos={x:dv(this.from.x,this.to.x,r),y:dv(this.from.y,this.to.y,n),z:dv(this.from.z,this.to.z,r)},t<1)return;let i=this.forward;this.mantling=!1,this.grounded=!0,this.vel={x:i.x*this.mantleSpeed,y:0,z:i.z*this.mantleSpeed},this.landVel={...this.vel},this.sinceLanded=0,this.kicked=!1,this.airJumps=this.maxAirJumps,this.lastWall=null}camera(e){this.slideAlpha=pv(this.slideAlpha,+!!this.sliding,e,10),this.wallAlpha=pv(this.wallAlpha,+!!this.wallRunning,e,8),this.roll=(4*this.slideAlpha*this.slideSign-10*this.wallAlpha*this.wallSide)*uv,this.landDip=pv(this.landDip,0,e,7),this.eye=pv(this.eye,this.crouched?Z.eyeCrouch:Z.eyeStand,e,14);let t=this.runSpeed;this.speedKick=pv(this.speedKick,12*G((this.speed-t)/Math.max(.01,30-t),0,1),e,5),this.fovKick=(3*this.slideAlpha+this.speedKick)*(1-this.aim);let n=this.grounded&&!this.sliding?G(this.speed/Z.run,0,1.2):0;this.bobAmount=pv(this.bobAmount,n,e,8),this.bob+=e*(3+7*n)}},v6=900,y6=class{g;list=[];constructor(e){this.g=e}fire(e){if(this.list.length>v6||e.minor&&this.list.length>v6*.6)return;let t=Math.hypot(e.dir.x,e.dir.y,e.dir.z)||1,n=e.speed/t;this.list.push({...e,pos:{...e.from},vel:{x:e.dir.x*n,y:e.dir.y*n,z:e.dir.z*n},age:0,travel:0,passed:new Set(e.ignore?[e.ignore]:[]),dead:!1,punched:0,bounced:e.bounced??0,pierced:0,home:!1})}update(e){for(let t of this.list)this.step(t,e);this.list=this.list.filter(e=>!e.dead)}step(e,t){if(e.age+=t,e.returns&&!e.home&&e.age>1.5&&this.turnBack(e),e.age>(e.life??(e.enemy?5:e.returns?6:3))){e.dead=!0,e.burst&&!e.flame&&this.explode(e);return}if(e.home&&this.flyHome(e,t))return;e.gravity&&(e.vel.y-=e.gravity*t);let n=e.flame?.12+e.age*1.1:e.returns?.22:e.mesh?.12:.06,r=t;for(let t=0;t<8&&r>1e-6&&!e.dead;t++){let t=Math.hypot(e.vel.x,e.vel.y,e.vel.z)||1e-6,i={x:e.vel.x/t,y:e.vel.y/t,z:e.vel.z/t},a=t*r,o=e.home?null:this.g.world.raycast(e.pos,i,a,t=>e.passed.has(t));o&&(a=o.t);let s=e.enemy?this.g.hitPlayer(e.pos,i,a,e.size):this.g.enemies.raycast(e.pos,i,a,n,e.passed),c=s?s.t:a;if(e.pos={x:e.pos.x+i.x*c,y:e.pos.y+i.y*c,z:e.pos.z+i.z*c},e.travel+=c,r-=c/t,s&&e.enemy)this.g.player.damage(e.damage,e.from),e.dead=!0;else if(s&&`enemy`in s)this.hitEnemy(e,s.enemy,i);else if(o)this.hitWorld(e,o,i);else break}e.proximity&&!e.dead&&e.travel>3&&this.g.enemies.list.some(t=>!t.dead&&this.g.gapTo(e.pos,t)<e.proximity)&&this.explode(e)}turnBack(e){e.home=!0,e.gravity=0,e.bounces=0,e.pierce=99,e.passed.clear();let t=this.g.weapon.gun.stats.flags.get(`catcher`)??0;t&&(e.damage*=1.5+.5*t)}flyHome(e,t){let n=this.g,r=n.player.center,i=bv(r,e.pos),a=34+e.age*5;if(i<(n.weapon.gun.stats.flags.has(`catcher`)?3.2:1.5))return e.dead=!0,e.minor||(n.weapon.refund(),n.out.sound(`catch`,void 0,.8,1+Math.random()*.1)),!0;let o=Math.min(1,t*(4+e.age*3));return e.vel.x+=((r.x-e.pos.x)/i*a-e.vel.x)*o,e.vel.y+=((r.y-e.pos.y)/i*a-e.vel.y)*o,e.vel.z+=((r.z-e.pos.z)/i*a-e.vel.z)*o,!1}steer(e,t,n,r){let i=null,a=r;for(let r of this.g.enemies.list){if(r.dead||e.passed.has(r))continue;let o=r.center,s=bv(o,e.pos);if(s>n||s<.1)continue;let c=((o.x-e.pos.x)*t.x+(o.y-e.pos.y)*t.y+(o.z-e.pos.z)*t.z)/s-s*.012;c>a&&this.g.world.clear3(e.pos,o)&&(a=c,i={x:(o.x-e.pos.x)/s,y:(o.y-e.pos.y)/s,z:(o.z-e.pos.z)/s})}if(!i)return!1;let o=Math.hypot(e.vel.x,e.vel.y,e.vel.z);return e.vel={x:i.x*o,y:i.y*o,z:i.z*o},!0}hitWorld(e,t,n){let r=this.g,i={x:t.nx,y:t.ny,z:t.nz};if(e.punch&&t.solid?.thin&&e.punched<3)e.punched++,e.passed.add(t.solid),r.out.fx(`spark`,e.pos,{color:`#c8f6ff`,dir:i});else if((e.bounces??0)>0){e.bounces--,e.bounced++,e.burst?.hit&&r.effects.boom(e.pos,e.burst.radius,e.burst.damage,{push:e.burst.push,ignite:e.ignite,hit:!0});let t=2*(n.x*i.x+n.y*i.y+n.z*i.z),a=Math.hypot(e.vel.x,e.vel.y,e.vel.z)*(e.gravity?.85:1),o={x:n.x-i.x*t,y:n.y-i.y*t,z:n.z-i.z*t};e.vel={x:o.x*a,y:o.y*a,z:o.z*a},e.pos={x:e.pos.x+i.x*.02,y:e.pos.y+i.y*.02,z:e.pos.z+i.z*.02};for(let t of e.passed)`hp`in t&&e.passed.delete(t);!e.enemy&&r.weapon.gun.stats.path.Bounce>=2&&this.steer(e,o,26,.1),e.flame||(r.out.fx(`spark`,e.pos,{color:`#ff7ac4`,dir:i}),r.out.sound(`ricochet`,e.pos,e.minor?.25:.5))}else e.burst?this.explode(e):e.returns&&!e.minor?(this.turnBack(e),r.out.fx(`spark`,e.pos,{color:`#ffd23a`,dir:i})):(e.streak&&r.weapon.onShotResult(!1),e.flame?Math.random()<.25&&r.out.fx(`fire`,e.pos,{size:.7}):r.out.fx(`spark`,e.pos,{dir:i,color:e.enemy?`#ff5a3a`:e.color}),e.ignite&&!e.flame&&r.out.fx(`fire`,e.pos,{size:.8}),e.dead=!0)}hitEnemy(e,t,n){let r=this.g,i=r.weapon.gun.stats;if(e.burst?.hit){this.explode(e);return}let a=e.damage;e.falloff&&e.travel>e.falloff&&(a*=dv(1,.3,G((e.travel-e.falloff)/e.falloff,0,1)));let o=!e.flame&&!e.home&&e.pos.y>t.pos.y+t.height*.77,s=r.effects.strike(t,{damage:a,at:{...e.pos},dir:n,bounced:e.bounced,pierced:e.pierced,head:o,minor:e.minor,chain:e.chain,stun:e.stun});if(e.chain=0,e.ignite&&r.effects.ignite(t),e.knock&&!t.boss&&(t.vel.x+=n.x*e.knock,t.vel.z+=n.z*e.knock),e.burst){this.explode(e);return}e.streak&&=(r.weapon.onShotResult(!0),!1),o&&e.headRefund&&i.headshotMult>1&&r.weapon.refund(),!e.minor&&(s.crit&&r.weapon.gun.hybrids.has(`Dead Eye`)||(s.crit||o)&&t.dead&&i.path.Precision>=3)&&r.weapon.refundVolley(e.volley),e.shellRefund&&t.dead&&bv(r.player.center,t.center)<5&&r.weapon.refund();let c=(e.splits??0)+(s.crit&&!e.minor&&i.flags.has(`prism`)?1+i.flags.get(`prism`):0);if(c&&(this.split(e,t,n,c),e.splits=0),e.passed.add(t),e.pierced++,(e.pierce??0)>0)e.pierce--;else{if(i.path.Bounce>=3&&!e.minor&&!e.flame&&(e.bounces??0)>0){e.bounces--,e.bounced++;for(let n of e.passed)n!==t&&`hp`in n&&e.passed.delete(n);if(this.steer(e,n,14,-1.2)){e.travel=0,r.out.sound(`ricochet`,e.pos,.4,1.3);return}}e.returns&&!e.minor?this.turnBack(e):e.dead=!0}}split(e,t,n,r){let i=this.g,a=i.weapon.gun.stats,o=a.path.Split>=3&&!e.minor;for(let s=0;s<r;s++){let c=(s%2?1:-1)*(18+14*Math.floor(s/2)+Math.random()*14)*W/360,l=Math.cos(c),u=Math.sin(c);this.fire({from:e.pos,dir:{x:n.x*l-n.z*u,y:n.y+(Math.random()-.4)*.12,z:n.x*u+n.z*l},damage:e.damage*(r>2||e.minor?.35:.5),speed:Math.max(30,e.speed*.7),size:Math.max(.025,Math.min(.05,e.size*.7)),color:`#5de070`,minor:!0,splits:o?2:0,bounces:i.weapon.gun.hybrids.has(`Ricochet Storm`)?Math.max(1,a.ricochets):0,bounced:e.bounced,life:1,ignore:t})}}scatter(e,t,n){let r=Math.random()*W,i=this.g.weapon.gun.stats;for(let a=0;a<t;a++){let o=r+a/t*W;this.fire({from:{x:e.x,y:e.y+.25,z:e.z},dir:{x:Math.cos(o),y:.12+Math.random()*.25,z:Math.sin(o)},damage:n,speed:34,size:.04,color:`#ffc23a`,minor:!0,gravity:6,bounces:this.g.weapon.gun.hybrids.has(`Ricochet Storm`)?Math.max(1,i.ricochets):0,life:.8})}}explode(e){let t=e.burst,n=this.g.effects;e.dead=!0,n.boom(e.pos,t.radius,t.damage,{push:t.push,ignite:t.ignite||e.ignite,hit:t.hit}),t.hit&&e.splits&&this.scatter(e.pos,e.splits,t.damage*.3);for(let n=0;n<(t.bomblets??0);n++){let r=n/t.bomblets*W+Math.random();this.fire({from:{...e.pos,y:e.pos.y+.3},dir:{x:Math.cos(r)*.6,y:1,z:Math.sin(r)*.6},speed:8+Math.random()*3,gravity:18,damage:t.damage*.35,color:e.color,size:.08,mesh:`SM_Grenade`,spin:12,minor:!0,burst:{radius:t.radius*.6,damage:t.damage*.35}})}}},b6=[{name:`Forks`,mesh:`SM_Shot_Fork`,color:`#c8ccd4`,size:.05,damage:.28,pieces:6,gravity:2,speed:1.4,spin:0},{name:`Anvil`,mesh:`SM_Shot_Anvil`,color:`#5a6068`,size:.22,damage:2.3,gravity:16,speed:.75,spin:2,stun:1,knock:7},{name:`Tyre`,mesh:`SM_Shot_Tyre`,color:`#ff6fb1`,size:.24,damage:.9,gravity:6,spin:14,bounces:4,pierce:3},{name:`Petrol can`,mesh:`SM_Shot_GasCan`,color:`#ff5a1a`,size:.18,damage:.4,gravity:9,speed:.8,spin:7,burst:{radius:3,damage:.9},ignite:!0},{name:`Car battery`,mesh:`SM_Shot_Battery`,color:`#3fd6e8`,size:.18,damage:.9,gravity:8,speed:.9,spin:6,chain:4,stun:.5}],x6={x:.44,y:-.165,z:.17},S6={x:.62,y:-.03,z:0},C6=.24,w6={Pistol:{sound:`pistol`,size:.045,color:`#ffe27a`},Scattergun:{sound:`shotgun`,size:.035,color:`#ffe27a`},Autorifle:{sound:`rifle`,size:.045,color:`#ffe27a`},Longshot:{sound:`sniper`,size:.07,color:`#c8f6ff`},Torch:{sound:`flame`,size:.1,color:`#ff8a1a`},"Arc Welder":{sound:`zap`,size:.05,color:`#58e8ff`},Mortar:{sound:`mortar`,size:.13,color:`#e2402a`},Ripper:{sound:`saw`,size:.2,color:`#ff7ac4`},"Junk Cannon":{sound:`junk`,size:.15,color:`#c8a070`}},T6=.42,E6={cone:Math.cos(16*uv),rest:.35},eb={gain:.5,up:.4,down:.9},tb=6,nb=class{g;gun=new f4;ammo=18;reloading=!1;reloadLeft=0;grenadeCd=0;streak=0;spread=0;shotsFired=0;trigger=!1;inspecting=!1;presenting=!1;heat=0;loc={...x6};scale=1;rot=Cv.q;center={x:0,y:0,z:0};kick=0;calm=1;hideStack=!1;fit=1;spin=0;version=-1;cooldown=0;volley=-1;volleys=0;squad=0;pellets=1;shotMult=1;wind=0;hopper=[gv(b6),gv(b6),gv(b6)];volleyId=0;refunded=-1;rested=9;trickle=0;buddyCd=[];bomb=!1;coil=!1;constructor(e){this.g=e}get scoped(){let e=this.gun.rootOptic();return this.g.player.aim>.92&&!this.reloading&&!this.inspecting&&!this.presenting&&e>=0&&this.gun.def(e).name===`Long Glass`}get reloadProgress(){return this.reloading?1-G(this.reloadLeft/this.gun.stats.reloadTime,0,1):0}refresh(e=this.gun.stats.magSize){let t=this.gun.stats,n=this.g.player;t.magSize>e&&(this.ammo+=t.magSize-e),this.ammo=Math.min(this.ammo,t.magSize),n.tier=t.path.Junk>=2?0:t.tier,n.armor=t.armor,n.spring=t.flags.has(`pogo`)?1.1:1,n.aimTime=t.aimTime,n.zoom=t.zoom;let r=this.gun.bounds();this.center={x:(r.min.x+r.max.x)/2,y:(r.min.y+r.max.y)/2,z:(r.min.z+r.max.z)/2};let i=Math.max(r.max.x-r.min.x,r.max.y-r.min.y,r.max.z-r.min.z);this.fit=Math.min(1,(.36+Math.max(0,i-.36)*.3)/i),this.version=this.gun.version}frameToWorld(e){let t={x:(e.x-this.center.x)*this.scale,y:(e.y-this.center.y)*this.scale,z:(e.z-this.center.z)*this.scale};return this.g.camToWorld(this.toCam(Tv(this.rot,t)))}toCam(e){return{x:this.loc.x+e.x-this.kick,y:this.loc.y+e.y,z:this.loc.z+e.z}}fireMuzzle(e,t,n){let r=this.g,i=this.gun.stats,a=r.player.eyePos,o=this.frameToWorld(e.p),s=r.camDirToWorld(Tv(this.rot,e.dir)),c=e.dir.x<-.5;!c&&!r.world.clear3(a,o)&&(o=a);let l=c?s:{x:t.x-o.x,y:t.y-o.y,z:t.z-o.z},u=Math.hypot(l.x,l.y,l.z)||1;l={x:l.x/u,y:l.y/u,z:l.z/u};let d=w6[i.route],f=i.route===`Pistol`||i.route===`Scattergun`||i.route===`Autorifle`,p=this.coil?`#58e8ff`:f?i.flags.has(`ignite`)?`#ff8a24`:i.ricochets>0?`#ff7ac4`:d.color:d.color,m=!r.player.grounded,h=i.damage*i.damageMult*this.shotMult*(this.coil?2:1),g={from:o,dir:l,speed:i.projSpeed,damage:h,color:p,size:d.size,volley:this.volleyId,bounces:i.ricochets+(m&&i.flags.has(`pogo`)?1:0),splits:i.splits,pierce:i.pierce,falloff:i.falloffStart,punch:i.flags.has(`penetrator`),streak:i.route===`Autorifle`,shellRefund:i.route===`Scattergun`,headRefund:i.route===`Longshot`&&i.routeSet,chain:this.coil?3:0},_=this.bomb?{radius:3,damage:55*i.power*(.5+.5*(i.flags.get(`powderkeg`)??0))}:void 0;this.bomb=!1;for(let e=0;e<this.pellets;e++){let a=Sv(l,n*uv),s=e?void 0:_;switch(i.route){case`Arc Welder`:c?r.shots.fire({...g,dir:a,burst:s}):this.weld(o,t,e,h,s);break;case`Torch`:r.shots.fire({...g,dir:a,speed:i.projSpeed*(.85+Math.random()*.3),life:T6,flame:!0,ignite:!0,burst:s});break;case`Mortar`:r.shots.fire({...g,dir:c?a:this.lob(o,t,i.projSpeed,n),gravity:9.8,life:6,mesh:`SM_Shot_Shell`,spin:0,proximity:i.flags.has(`airburst`)?1.2:0,burst:{radius:i.blastRadius+(s?1.5:0),damage:h+(s?.damage??0),push:13,hit:!0,bomblets:i.flags.has(`cluster`)?2+2*i.flags.get(`cluster`):0}});break;case`Ripper`:r.shots.fire({...g,dir:a,mesh:`SM_Shot_Saw`,spin:30,returns:!0,burst:void 0}),s&&r.shots.fire({...g,dir:a,burst:s});break;case`Junk Cannon`:this.hurl(this.hopper.shift(),g,l,n,s),this.hopper.push(gv(b6));break;default:r.shots.fire({...g,dir:a,burst:s})}}r.out.fx(`muzzle`,o,{dir:l,size:(this.pellets>1?.5:.34)*(.6+.4*this.scale)*(.55+.45*this.calm)*(i.route===`Torch`||i.route===`Arc Welder`?.5:1),color:p})}hurl(e,t,n,r,i){let a=e.pieces??1;for(let o=0;o<a;o++)this.g.shots.fire({...t,dir:Sv({x:n.x,y:n.y+e.gravity*.004,z:n.z},(r+(a>1?6:0))*uv),speed:t.speed*(e.speed??1),damage:t.damage*e.damage,color:e.color,size:e.size,mesh:e.mesh,spin:e.spin,gravity:e.gravity,life:4,bounces:(t.bounces??0)+(e.bounces??0),pierce:(t.pierce??0)+(e.pierce??0),chain:(t.chain??0)+(e.chain??0),stun:e.stun,knock:e.knock,ignite:e.ignite,burst:(o?void 0:i)??(e.burst&&{radius:e.burst.radius,damage:t.damage*e.burst.damage,ignite:e.ignite,push:8})})}lob(e,t,n,r){let i=t.x-e.x,a=t.z-e.z,o=Math.hypot(i,a)||.01,s=t.y-e.y,c=9.8,l=n*n,u=l*l-c*(c*o*o+2*s*l),d=u<0?Math.PI/4:Math.atan2(l-Math.sqrt(u),c*o);return Sv({x:i/o*Math.cos(d),y:Math.sin(d),z:a/o*Math.cos(d)},r*uv)}weld(e,t,n,r,i){let a=this.g,o=this.gun.stats,s=a.player.eyePos,c=o.projSpeed/10,l=xv(a.player.yaw,a.player.pitch),u=a.enemies.list.flatMap(e=>{if(e.dead)return[];let t=e.center,n=bv(t,s)||.01,r=((t.x-s.x)*l.x+(t.y-s.y)*l.y+(t.z-s.z)*l.z)/n;return n-e.radius<c&&r>E6.cone-e.radius/n&&a.world.clear3(s,t)?[{e,score:r-n*.01}]:[]}).sort((e,t)=>t.score-e.score),d=1+(o.flags.get(`fork`)??0);if(u.length)for(let t=0;t<Math.min(d,u.length);t++){let s=u[(t+n+this.squad)%u.length].e,c=s.center,l=bv(c,e)||1,d={x:(c.x-e.x)/l,y:(c.y-e.y)/l,z:(c.z-e.z)/l};a.out.fx(`zap`,e,{to:c,color:`#58e8ff`}),a.effects.strike(s,{damage:r,at:c,dir:d,chain:(this.coil?3:0)+Math.floor(o.splits/2)+o.ricochets}).crit&&(this.gun.hybrids.has(`Dead Eye`)||s.dead&&this.gun.stats.path.Precision>=3)&&this.refundVolley(this.volleyId),i&&!t&&a.effects.boom(c,i.radius,i.damage)}else{let n=bv(t,e)||1,r=Math.min(1,c/n),o={x:e.x+(t.x-e.x)*r,y:e.y+(t.y-e.y)*r,z:e.z+(t.z-e.z)*r};a.out.fx(`zap`,e,{to:o,color:`#58e8ff`,size:.6}),r===1&&(a.out.fx(`spark`,o,{color:`#58e8ff`}),i&&a.effects.boom(o,i.radius,i.damage))}}aimPoint(){let e=this.g.player,t=e.eyePos,n=xv(e.yaw,e.pitch),r=this.g.aimDistance(t,n,200);return{x:t.x+n.x*r,y:t.y+n.y*r,z:t.z+n.z*r}}shoot(){let e=this.g,t=e.player,n=this.gun.stats;if(this.ammo<=0){this.reload();return}this.reloading=!1;let r=this.gun.muzzles(),i=this.aimPoint(),a=e=>n.flags.get(e)??0,o=!t.grounded||t.sliding,s=n.spread*dv(1,n.adsSpreadMult,t.aim)*(t.crouched&&!t.sliding?.75:1);this.shotMult=1,n.route===`Longshot`&&o&&(s=0,this.shotMult*=1.5),a(`gyro`)&&o&&(s=0,this.shotMult*=.85+.15*a(`gyro`)),a(`pogo`)&&!t.grounded&&(this.shotMult*=1.1+.1*a(`pogo`)),a(`crouchDamage`)&&(t.crouched||t.sliding)&&(this.shotMult*=1.25+.25*a(`crouchDamage`)),a(`hoarder`)&&(this.shotMult*=1+Math.min(.2+.2*a(`hoarder`),e.scrap*.002)),n.route===`Autorifle`&&(this.shotMult*=1+Math.min(.3,.02*this.streak)),this.shotMult*=(1+.02*t.stacks(`Momentum Converter`)*Math.max(0,t.speed-8))*(1+.0025*n.bulk*t.stacks(`Packrat`));let c=this.rate,l=r.length*(n.route===`Junk Cannon`?3:1);this.pellets=n.pellets<=1?1:G(n.pellets,1,Math.max(1,Math.floor(40/l))),a(`compactor`)&&(this.pellets+=a(`compactor`)),this.spread=s;let u=Math.min(1,tb/(c*(this.gun.firingSquad?r.length:1)));this.calm=this.gun.firingSquad?Math.min(.35,u):u,this.shotsFired++,this.volleyId++,this.rested=0;let d=(e,t)=>t>0&&this.shotsFired%Math.max(2,e+1-t)===0;if(this.coil=d(5,a(`coil`)),this.bomb=a(`powderkeg`)>0&&this.ammo===1,this.gun.firingSquad)this.fireMuzzle(r[this.squad%r.length],i,s),++this.squad>=r.length&&(this.squad=0,this.ammo--),this.cooldown+=1/(c*r.length);else{for(let e of r)this.fireMuzzle(e,i,s);this.ammo--,this.cooldown+=1/c}this.extras(r[0],i,s,d),this.coil=!1,a(`doublePump`)&&(this.volley=.1,this.volleys=a(`doublePump`)),this.heat=Math.min(1,this.heat+.08);let f=(.35+.012*n.bulk)*n.recoil*this.calm;t.recoil(f),this.kick=Math.min(this.kick+(.02+.012*n.recoil)*u,.08),e.out.sound(w6[n.route].sound,void 0,this.gun.firingSquad?.7:1,1-.09*n.tier+Math.random()*.06),n.route===`Torch`||n.route===`Arc Welder`||n.route===`Ripper`||this.gun.firingSquad&&this.squad!==0||e.out.fx(`casing`,this.frameToWorld({x:-.02,y:.03,z:.04}),{dir:t.right});let p=xv(t.yaw,t.pitch);if(n.tier===3&&!t.grounded){let e=4.5*this.calm;t.launch(-p.x*e,-p.y*e,-p.z*e)}if(n.route===`Scattergun`&&!t.grounded&&p.y<-.7&&(t.vel.y=9.5),n.flags.has(`antiMaterial`)){let e=Math.hypot(p.x,p.z)||1,n=6*this.calm;t.launch(-p.x/e*n,t.grounded?1.2*this.calm:0,-p.z/e*n)}this.ammo<=0&&this.reload()}get reach(){let e=this.gun.stats;return e.route===`Torch`?e.projSpeed*T6+1:e.route===`Arc Welder`?e.projSpeed/10+1:60}get rate(){let e=this.gun.stats;return e.fireRate*(1+.08*this.g.player.stacks(`Overclock Chip`))*(1+this.g.effects.haste)*(e.path.Auto>=2?1+eb.gain*this.wind:1)}extras(e,t,n,r){let i=this.g,a=this.gun.stats,o=a.flags,s=o.get(`flechette`)??0,c=r(5,o.get(`firework`)??0),l=a.path.Junk>=3&&this.shotsFired%5==0;if(!s&&!c&&!l)return;let u=this.frameToWorld(e.p),d=bv(t,u)||1,f={x:(t.x-u.x)/d,y:(t.y-u.y)/d,z:(t.z-u.z)/d},p=a.damage*a.damageMult*this.shotMult;for(let e=0;e<s+ +!!s;e++)i.shots.fire({from:u,dir:Sv(f,(n+3)*uv),speed:170,damage:p*Math.min(8,a.pellets)*.3,color:`#5de070`,size:.03,minor:!0});c&&(i.shots.fire({from:u,dir:f,speed:48,damage:0,color:`#ff5a8a`,size:.09,mesh:`SM_Shot_Rocket`,spin:0,burst:{radius:2.5,damage:35*a.power},splits:0,life:2,minor:!0,streak:!1}),i.out.sound(`firework`)),l&&this.hurl(gv(b6),{from:u,dir:f,speed:60,damage:40*a.power,color:`#c8a070`,size:.15,volley:this.volleyId},f,n)}reload(){let e=this.gun.stats;if(this.reloading||this.ammo>=e.magSize||this.gun.daisyChain&&this.ammo>0||(this.reloading=!0,this.reloadLeft=e.reloadTime,this.squad=this.streak=0,this.g.out.sound(`reload`),!e.flags.has(`toaster`)))return;let t=this.g.player,n=xv(t.yaw,t.pitch);for(let t of this.gun.launchers(`toaster`)){for(let r=0;r<t.mark;r++)this.g.shots.fire({from:this.frameToWorld(t.at),dir:{x:n.x,y:n.y+.35+.08*r,z:n.z},speed:22+2*r,damage:25*e.power,ignite:!0,gravity:9.8,mesh:`SM_Toast`,spin:9,color:`#8a5024`,size:.11,chain:0});this.g.out.sound(`toast`)}}altFire(){let e=this.gun.stats;if(!e.flags.has(`grenade`)||this.grenadeCd>0)return;let t=this.aimPoint();for(let n of this.gun.launchers(`grenade`)){let r=this.frameToWorld(n.at),i=Math.hypot(t.x-r.x,t.y-r.y,t.z-r.z)||1;this.g.shots.fire({from:r,dir:{x:(t.x-r.x)/i,y:(t.y-r.y)/i+.12,z:(t.z-r.z)/i},speed:24,damage:0,gravity:9.8,mesh:`SM_Grenade`,spin:9,burst:{radius:3.5,damage:60*e.power*(.5+.5*n.mark)},color:`#e2402a`,size:.12,minor:!0})}this.g.out.sound(`grenade`),this.kick=.06,this.grenadeCd=this.grenadeWait}get grenadeWait(){return 6/(.8+.2*Math.max(1,...this.gun.launchers(`grenade`).map(e=>e.mark)))}refund(e=1){this.ammo=Math.min(this.gun.stats.magSize,this.ammo+e)}ready(){this.cooldown=Math.min(this.cooldown,.06)}refundVolley(e){e!==void 0&&e!==this.refunded&&(this.refunded=e,this.refund())}onShotResult(e){this.streak=e?this.streak+1:0}update(e){let t=this.gun.stats,n=this.g.player;if(this.version!==this.gun.version&&this.refresh(),this.grenadeCd=Math.max(0,this.grenadeCd-e),this.heat=Math.max(0,this.heat-e*.35),this.rested+=e,this.wind=G(this.wind+(this.trigger&&!this.reloading?eb.up:-eb.down)*e,0,1),t.route===`Arc Welder`&&!this.reloading&&this.rested>E6.rest&&this.ammo<t.magSize){this.trickle+=t.magSize/t.reloadTime*e;let n=Math.floor(this.trickle);this.trickle-=n,this.refund(n)}if(this.buddies(e),this.reloading&&(this.reloadLeft-=e*(1+.15*n.stacks(`Speed Loader`)))<=0){if(t.shellReload)this.ammo++,this.g.out.sound(`shell`),this.ammo>=t.magSize?this.reloading=!1:this.reloadLeft+=t.reloadTime;else if(this.reloading=!1,this.ammo=t.magSize,this.g.out.sound(`reloadDone`),this.gun.daisyChain){let e=this.aimPoint();this.pellets=Math.max(1,Math.min(t.pellets,8));for(let n of this.gun.muzzles())this.fireMuzzle(n,e,t.spread*2);this.g.out.sound(`shotgun`)}}if(this.volley>=0&&(this.volley-=e)<0){--this.volleys>0&&(this.volley=.1);let e=this.aimPoint();for(let t of this.gun.muzzles())this.fireMuzzle(t,e,this.spread);n.recoil((.35+.012*t.bulk)*t.recoil*.6*this.calm),this.g.out.sound(`shotgun`,void 0,.8,1.15)}this.cooldown=Math.max(this.cooldown-e,this.trigger?-.05:0);for(let e=0;e<8&&this.trigger&&(!this.reloading||t.shellReload&&this.ammo>0)&&this.cooldown<=0&&!this.inspecting;e++)this.shoot()}buddies(e){if(!this.gun.stats.flags.has(`buddy`))return;let t=this.g,n=this.gun.stats,r=t.player.eyePos;this.gun.launchers(`buddy`).forEach((i,a)=>{if(this.buddyCd[a]=(this.buddyCd[a]??0)-e,this.buddyCd[a]>0)return;this.buddyCd[a]=.1;let o=null,s=24;for(let e of t.enemies.list){let n=bv(e.center,r);!e.dead&&n<s&&t.world.clear3(r,e.center)&&(s=n,o=e.center)}if(!o)return;this.buddyCd[a]=.34/(.5+.5*i.mark);let c=this.frameToWorld(i.at);t.shots.fire({from:c,dir:{x:o.x-c.x,y:o.y-c.y,z:o.z-c.z},speed:120,damage:6*n.power,color:`#ffe27a`,size:.03,minor:!0}),t.out.sound(`buddy`,void 0,.5)})}animate(e,t){let n=this.g.player.aim,r=this.gun.sightPoint(),i=this.fit,a=this.center,o={x:x6.x+a.x*i,y:x6.y+a.y*i,z:x6.z+a.z*i},s={x:C6-(r.x-a.x)*i,y:-(r.y-a.y)*i,z:-(r.z-a.z)*i},c={x:dv(o.x,s.x,n),y:dv(o.y,s.y,n),z:dv(o.z,s.z,n)},l=Cv.q,u=i;if(this.hideStack=n>.5&&!this.inspecting&&!this.presenting,this.presenting)c={...S6,z:S6.z+.17},l=ey(10*uv,(60+15*Math.sin(t))*uv),u=i*1.15;else if(this.inspecting)this.spin+=90*uv*e,c=S6,l=ey(15*uv,this.spin),u=i*1.1;else if(this.spin=0,this.reloading){let e=this.gun.stats.shellReload?.6:Math.sin(G(this.reloadProgress,0,1)*Math.PI);l=ey(-14*uv*e,-10*uv*e,-32*uv*e),c={x:c.x,y:c.y-.05*e,z:c.z}}this.kick=pv(this.kick,0,e,12);let d=G(e*12,0,1);this.loc={x:dv(this.loc.x,c.x,d),y:dv(this.loc.y,c.y,d),z:dv(this.loc.z,c.z,d)},this.scale=pv(this.scale,u,e,6),this.rot=ry(this.rot,l,G(e*10,0,1))}},rb={base:25,forge:1.2,perStage:.25,perMinute:.05,big:2.5,terminal:.6,reroll:.4,another:1.1,anotherGrows:1.35},ib={credits:1,perIntensity:.45,perStage:.3,burst:[8,18],maxAlive:40,dist:[25,45],minutesPerLevel:2.5,perStageLevel:.6,hp:.16,hpCurve:.025,damage:.08},ab={radius:25,time:75,discover:40},ob=2,sb=.2,cb={aim:3,weapon:2.2,replace:.35,markCard:.35,twinIsMark:.6},lb=3,ub=1/90,db=[`EASY`,`NORMAL`,`HARD`,`SEVERE`,`EXTREME`,`OVERKILL`],fb={Crate:{name:`Supply Crate`,color:`#5dff7a`,beacon:12},BigCrate:{name:`Big Crate`,color:`#d2ff4d`,beacon:16},Bench:{name:`Conversion Bench`,color:`#c58aff`,beacon:22},Forge:{name:`Upgrade Bench`,color:`#ffd23a`,beacon:18},Terminal:{name:`Reroll Terminal`,color:`#58e8ff`,beacon:0},Cache:{name:`Scrap Cache`,color:`#e0a060`,beacon:0},Locker:{name:`Equipment Locker`,color:`#ff6a5a`,beacon:10},Lift:{name:`Exit Lift`,color:`#ffc21a`,beacon:70},Final:{name:`Final Assembly`,color:`#ff5a3a`,beacon:30}},pb={Crate:{mesh:`SM_Crate`,scale:1,y:.47,size:[.45,.94,.45]},BigCrate:{mesh:`SM_Stage_CrateBig`,scale:1,y:.67,size:[.66,1.33,.66]},Bench:{mesh:`SM_Stage_ConversionBench`,scale:1,y:0,size:[.62,1.1,1.27]},Forge:{mesh:`SM_Stage_UpgradeBench`,scale:1,y:0,size:[.6,1.1,1.05]},Terminal:{mesh:`SM_Stage_RerollTerminal`,scale:1,y:0,size:[.43,2.06,.63]},Cache:{mesh:`SM_Arena_Cover_DrumPallet`,scale:.6,y:0,size:[.54,1.2,.54]},Locker:{mesh:`SM_Hub_EquipmentLocker`,scale:1,y:0,size:[.42,2.22,.52]},Final:{mesh:`SM_Hub_Turntable`,scale:1.3,y:0,size:[.78,1.17,.78]}},mb=e=>e.brand?{name:`${e.brand} Crate`,color:oy[e.brand].color}:fb[e.kind],hb=class{out;world=new s3;stage;player=new _6(this);weapon=new nb(this);shots=new y6(this);effects=new h6(this);enemies=new i4(this);things=[];scraps=[];state=`play`;time=0;stageNum=1;kills=0;scrap=0;rerolls=0;tests=0;damageDealt=0;heat=0;showcase=!1;path;cards=[];fork=!1;bigCrate=!1;brand=null;picks=0;sockets=[];picked=-1;hoverSocket=-1;undo=null;focus=null;lift=`idle`;liftCharge=0;liftFound=!1;boss=null;summary=null;hitMarker=0;hitCrit=!1;stageVersion=0;themeShift=0;startParts=0;headStart=0;quiet=!1;credits=0;nextBurst=6;routeChosen=!1;blueprint=``;blueprintUsed=!1;constructor(e){this.out=e,this.weapon.gun.onAnnounce=(e,t,n)=>{/^(set|routeset|hybrid|FiringSquad|DaisyChain)/.test(e)&&g2(`Synergy:${e}`),this.quiet||this.out.banner(t,n,3.5)}}start(e={}){this.showcase=!!e.showcase,this.themeShift=this.showcase?hv(0,2):0,this.heat=this.showcase?0:X.heat,this.blueprint=!this.showcase&&p2(`Blueprint:${X.blueprint}`)?X.blueprint:``;let t=this.weapon.gun;this.quiet=!0;let n=e.path??gv(t2);if(this.path=e.path,this.showcase)t.setRoute(e2[n].weapon);else{let e=T4();t.parts=e.parts,t.recompute(),this.headStart=g4*b4(e)}if(this.routeChosen=t.stats.route!==`Pistol`,this.startParts=t.parts.length,this.showcase){this.monster(24,n);for(let e of[`Spare Capacitor`,`Spare Capacitor`,`Plating`,`Plating`,`Patch Kit`,`Extra Spring`,`Magnet Rig`])this.player.addMod(cv(e));this.scrap=120}this.quiet=!1,this.weapon.refresh(),this.weapon.ammo=t.stats.magSize,this.enterStage(e.seed),this.out.banner(this.showcase?`OVERKILL MODE - ${n} build: ${t.parts.length} parts, ${t.stats.bulk} bulk. Good luck`:`STAGE 1 - ${this.stage.name}`,`#ffc21a`,3.5),this.heat&&this.out.banner(`HEAT ${this.heat}`,`#ff5a3a`,3)}enterStage(e=Math.floor(Math.random()*2**31)){this.enemies.clear(),this.shots.list=[],this.effects.clear(),this.scraps=[],this.things=[],this.lift=`idle`,this.liftCharge=0,this.liftFound=!1,this.boss=null,this.focus=null,this.stage=f6(this.world,e,{theme:this.stageNum-1+this.themeShift,first:this.stageNum===1&&!this.showcase,bench:!this.routeChosen,forge:this.routeChosen,lockers:p6.lockers-+(this.heat>=4)});for(let e of this.stage.placements)this.place(e.kind,e.pos,e.yaw,e.free);this.brandCrates(),this.player.spawn({...this.stage.start,y:this.stage.start.y+.1},this.stage.startYaw),this.credits=0,this.nextBurst=this.stageNum===1&&!this.showcase?9:4,this.stageVersion++}get goal(){return this.showcase?n2(this.weapon.gun.stats.route):X.aim||n2(this.weapon.gun.stats.route)}aimFor(e){X.aim!==e&&(X.aim=e,d2(),this.brandCrates(),this.goal&&this.out.banner(`Aiming for ${this.goal} - crates and lockers now lean that way`,oy[this.goal].color,3))}brandCrates(){let e=this.things.filter(e=>e.kind===`Crate`&&!e.used&&!e.free),t=this.goal,n=t2.filter(e=>e!==t).sort(()=>Math.random()-.5),r=t?lb-e.filter(e=>e.brand===t).length:0,i=e.filter(e=>!t||e.brand!==t).sort(()=>Math.random()-.5);i.forEach((e,a)=>{r>0?(e.brand=t,r--):!e.brand&&a<i.length-1&&(e.brand=n[a%n.length])})}place(e,t,n,r=!1){let i=pb[e],a=i?this.world.add(a3(`box`,t.x,t.z,i.size[0],i.size[2],t.y,t.y+i.size[1],n,{thin:!1})):void 0;this.things.push({kind:e,pos:t,yaw:n,used:!1,usedAge:0,free:r,mesh:i?.mesh,meshY:i?.y??0,scale:i?.scale??1,solid:a})}nextStage(){this.stageNum++,this.stageNum>=3&&this.milestone(`ReachStage3`,`Reach stage 3`,`Mod:Lucky Coin`),this.enterStage(),this.out.sound(`lift`),this.out.banner(`STAGE ${this.stageNum} - ${this.stage.name}`,`#ffc21a`,3.5)}endRun(e){if(this.state===`ended`)return;this.state=`ended`,this.weapon.trigger=!1,this.weapon.presenting=!0,this.out.sound(e?`certified`:`death`);let t={won:e,showcase:this.showcase},n=y4();this.summary=this.showcase?{...t,points:0,total:0,lines:[],heatUnlocked:0}:{...t,points:0,...C2({scrap:this.scrap,tests:this.tests,kills:this.kills,stage:this.stageNum,time:this.time,won:e,heat:this.heat})},this.summary.points=y4()-n}update(e){if(this.state===`ended`)return;let t=Math.max(1,Math.ceil(e/ub)),n=e/t;for(let e=0;e<t&&!this.summary;e++)this.step(n)}step(e){this.time+=e,this.player.update(e),this.weapon.update(e),this.enemies.update(e),this.shots.update(e),this.effects.update(e),this.updateScrap(e),this.updateFocus(),this.director(e),this.updateLift(e),this.ground(e),this.hitMarker=Math.max(0,this.hitMarker-e);for(let t of this.things)t.used&&(t.usedAge+=e);this.kills>=500&&this.milestone(`Kills500`,`500 kills in one run`,`Mod:Second Wind`),this.player.wallTotal>=10&&this.milestone(`WallRun10`,`Wall-run for 10 s in one run`,`Mod:Hard Light Wings`)}ground(e){let t=this.player,n=this.stage;if(this.padCd-=e,this.padCd<=0){for(let e of n.pads)if(!(yv(e.pos,t.pos)>1.7||Math.abs(t.pos.y-e.pos.y)>.7)){this.padCd=.6,t.launch(e.v.x,e.v.y,e.v.z,!0),this.out.sound(`pad`,e.pos),this.out.fx(`ring`,e.pos,{color:`#5dffd0`,size:2.4});break}}t.grounded&&n.molten(t.pos.x,t.pos.z)>.15&&t.pos.y<this.world.floorAt(t.pos.x,t.pos.z)+.1?(this.burnTick-=e,this.burnTick<=0&&(this.burnTick=.5,t.damage(7,null),this.out.fx(n.theme===2?`fire`:`puff`,t.pos,{size:1,color:[`#c9d43a`,`#7fd0c0`,``][n.theme]||void 0}))):this.burnTick=Math.min(this.burnTick,.15)}padCd=0;burnTick=0;milestone(e,t,n){!this.showcase&&S2(e,n)&&this.out.banner(`MILESTONE: ${t} - unlocked ${n.slice(4)}`,`#ffd23a`,5)}camDirToWorld(e){let{yaw:t,pitch:n}=this.player,r=xv(t,n),i=Math.cos(t),a=Math.sin(t),o=Math.sin(n),s=Math.cos(n);return{x:r.x*e.x-i*o*e.y-a*e.z,y:r.y*e.x+s*e.y,z:r.z*e.x-a*o*e.y+i*e.z}}camToWorld(e){let t=this.camDirToWorld(e),n=this.player.eyePos;return{x:n.x+t.x,y:n.y+t.y,z:n.z+t.z}}aimDistance(e,t,n){let r=this.world.raycast(e,t,n),i=r?r.t:n,a=this.enemies.raycast(e,t,i,0);return Math.max(1.2,a?a.t:i)}hitPlayer(e,t,n,r){let i=this.player,a=a4(e,t,n,i.pos,i.radius+r*.5,i.pos.y,i.pos.y+i.height);return a===null?null:{t:a}}gapTo(e,t){return Math.max(0,bv(e,{x:t.pos.x,y:Math.min(Math.max(e.y,t.pos.y),t.pos.y+t.height),z:t.pos.z})-t.radius)}blast(e,t,n,r=!1,i){for(let a of[...this.enemies.list]){if(a.dead)continue;let o=this.gapTo(e,a);o>=t||(a.hit(n*(r?1:1-o/t*.6),`hit`,a.center,{x:(a.pos.x-e.x)/(o+1),y:0,z:(a.pos.z-e.z)/(o+1)}),i?.(a))}}get intensity(){return this.time/60/ib.minutesPerLevel*(this.heat>=2?1.3:1)+(this.stageNum-1)*ib.perStageLevel+(this.showcase?1.2:this.headStart)}scaled(e,t=!1,n=1){let r=this.intensity,i=Math.floor(r),a=this.heat>=5?1:2,o=t||i>=a&&Math.random()<.05+.05*(i-a+1);return e.difficulty((1+ib.hp*r+ib.hpCurve*r*r)*n*(this.heat>=1?1.2:1)*(this.showcase?2.2:1),(1+ib.damage*r)*(this.showcase?.6:this.heat===0?.75:1),o),e}hiddenSpot(){let e=this.player,t=e.eyePos,n=e.forward;for(let r=0;r<24;r++){let i=K(0,W),a=K(ib.dist[0],ib.dist[1]),o=e.pos.x+Math.cos(i)*a,s=e.pos.z+Math.sin(i)*a;if(!this.stage.inside(o,s,4)||this.stage.molten(o,s)>-1)continue;let c={x:o,y:this.world.groundAt(o,s),z:s};if(Math.cos(i)*n.x+Math.sin(i)*n.z<.3||r>=18||!this.world.clear3(t,{...c,y:c.y+1}))return c}return null}spawnNear(e,t,n){for(let r=0;r<n&&this.enemies.list.length<ib.maxAlive;r++){let n={x:e.x+K(-3,3),y:0,z:e.z+K(-3,3)};n.y=this.world.groundAt(n.x,n.z)+(t===`Drone`?K(3.5,7):.3),this.scaled(this.enemies.spawn(t,n))}}director(e){let t=ib,n=this.intensity,r=this.lift===`charging`;if(this.credits+=t.credits*(1+t.perIntensity*n)*(1+t.perStage*(this.stageNum-1))*(r?2:1)*(this.showcase?2.5:1)*e,!((this.nextBurst-=e)>0)){this.nextBurst=K(t.burst[0],t.burst[1])*(r||this.showcase?.6:1);for(let e=0;e<3&&this.credits>=3&&this.enemies.list.length<t.maxAlive;e++){let e=this.hiddenSpot();if(!e)return;let t=[`Dummy`,`Dummy`,`Drone`];this.credits>=6&&t.push(`Plinker`),n>=1.5&&this.credits>=30&&Math.random()<.3&&t.push(`BigDummy`);let r=gv(t),i=this.credits,a=Math.floor,[o,s]=r===`Dummy`?[Math.min(5,Math.max(2,a(i/3))),3]:r===`Plinker`?[i>=12?2:1,6]:r===`Drone`?[Math.min(8,Math.max(4,a(i/1.5))),1.5]:[1,35];this.spawnNear(e,r,o),this.credits-=o*s}}}enemyDied(e,t,n=!0){if(this.out.fx(`kill`,e.center,{size:e.scale,dir:t,color:e.kind===`Drone`?`#a86ad8`:e.kind===`Plinker`?`#c0c4cc`:`#ffc21a`}),this.out.sound(`kill`,e.pos,e.boss?1.4:.8,e.scale>1.5?.6:1),!n)return;this.kills++,this.player.onKill(),this.effects.onKill(e);let r=Math.round(e.scrapValue*(1+.1*this.intensity)*(e.elite?2:1)*(1+.1*this.player.stacks(`Scrap Sifter`))*(e.burn>0&&this.weapon.gun.hybrids.has(`Dumpster Fire`)?2:1));if(e.boss){this.out.shake(1),this.out.fx(`word`,e.center,{text:`REJECTED!`,size:2,color:`#ffc21a`});let t=this.rollMod(`Rare`);t>=0&&this.giveMod(t)}let i=Math.min(e.boss?14:5,Math.max(1,Math.floor(r/3)));for(let t=0;t<i;t++)this.drop(e.center,Math.max(1,Math.round(r/i)),!1);Math.random()<.12&&this.drop(e.center,1,!0)}drop(e,t,n){this.scraps.push({pos:{...e},vel:vv(K(-2.5,2.5),K(3.5,5.5),K(-2.5,2.5)),value:t,heal:n,age:0})}updateScrap(e){let t=this.player.center,n=this.player.magnet;for(let r of this.scraps){r.age+=e;let i=bv(r.pos,t),a=r.age>1.4&&i<n+26;if(r.age>.35&&(i<n||a)){let o=9+25*Math.max(0,1-i/n)+(a?14:0),s=Math.min(1,e*8);r.vel.x+=((t.x-r.pos.x)/i*o-r.vel.x)*s,r.vel.y+=((t.y-r.pos.y)/i*o-r.vel.y)*s,r.vel.z+=((t.z-r.pos.z)/i*o-r.vel.z)*s,r.pos.x+=r.vel.x*e,r.pos.y+=r.vel.y*e,r.pos.z+=r.vel.z*e,i<.9&&(r.age=999,this.scrap+=r.value,this.out.sound(r.heal?`heal`:`scrap`,void 0,.6,1+Math.random()*.2),r.heal&&this.player.heal(6));continue}if(!r.vel.x&&!r.vel.y&&!r.vel.z)continue;r.vel.y-=18*e,r.pos.x+=r.vel.x*e,r.pos.z+=r.vel.z*e;let o=this.world.groundAt(r.pos.x,r.pos.z,r.pos.y+.3)+.25;r.pos.y+=r.vel.y*e,r.pos.y<=o&&r.vel.y<0&&(r.pos.y=o,r.vel=vv())}this.scraps=this.scraps.filter(e=>e.age<60)}cost(e){if(e.free)return 0;let t=rb.base*(1+rb.perStage*(this.stageNum-1))*(1+rb.perMinute*this.time/60)*(this.heat>=3?1.25:1);switch(e.kind){case`Crate`:case`Bench`:case`Locker`:return Math.round(t);case`BigCrate`:return Math.round(t*rb.big);case`Forge`:return Math.round(t*rb.forge);case`Terminal`:return Math.round(t*rb.terminal);default:return 0}}get anotherCost(){return this.picks?Math.round(this.cost({kind:`Crate`})*rb.another*rb.anotherGrows**(this.picks-1)):0}get rerollCost(){return Math.round(this.cost({kind:`Crate`})*rb.reroll)}updateFocus(){let e=this.player,t=xv(e.yaw,e.pitch);this.focus=null;let n=1/0;for(let r of this.things){if(r.used)continue;let i=yv(e.pos,r.pos);if(i>(r.kind===`Lift`?5:2.8)||Math.abs(r.pos.y-e.pos.y)>2.2)continue;let a=i*(1.5-.5*(((r.pos.x-e.pos.x)*t.x+(r.pos.z-e.pos.z)*t.z)/(i||1)));a<n&&(n=a,this.focus=r)}}prompt(){let e=this.focus;if(!e||this.state!==`play`)return null;let t=this.cost(e),n=e=>({text:e,cost:t,afford:this.scrap>=t});switch(e.kind){case`Lift`:return this.lift===`idle`?n(`Start the Certification Test`):this.lift===`ready`?{...n(`Step onto the lift to leave`),cost:-1}:null;case`Final`:return n(`Final Assembly: end the run here and win`);case`Cache`:return n(`Crack open the Scrap Cache`);case`Terminal`:return n(`Buy a reroll`);case`Forge`:return n(`Use the Upgrade Bench`);default:return n(`Open ${mb(e).name}`)}}interact(){let e=this.focus;if(!e||e.used||this.state!==`play`)return;let t=this.cost(e);if(e.kind===`Lift`)this.lift===`idle`&&this.startTest();else if(e.kind===`Forge`&&!this.weapon.gun.upgradable().length)this.out.banner(`LOT: Nothing left to improve. Please stop.`,`#f4efe2`,2.5),this.out.sound(`deny`);else if(this.scrap<t)this.out.banner(`Need ${t} scrap (you have ${this.scrap})`,`#ff6a4a`,1.5),this.out.sound(`deny`);else switch(this.scrap-=t,e.used=!0,this.out.fx(`puff`,{...e.pos,y:e.pos.y+.8},{color:mb(e).color,size:1}),e.kind){case`Final`:this.endRun(!0);return;case`Cache`:this.out.sound(`cache`);for(let t=0;t<6;t++)this.drop({...e.pos,y:e.pos.y+1.2},Math.round(3*(1+.25*(this.stageNum-1))),t===0);return;case`Terminal`:this.rerolls++,this.out.sound(`pick`),this.out.banner(`+1 reroll`,`#58e8ff`,1.5);return;case`Locker`:{let e=-1;!this.blueprintUsed&&this.blueprint.startsWith(`Mod:`)&&(e=cv(this.blueprint.slice(4)),this.blueprintUsed=!0),this.giveMod(e>=0?e:this.rollMod());return}case`Forge`:this.openForge();return;default:this.openCrate(e.kind,e.brand)}}giveMod(e){let t=sv[e];this.player.addMod(e),g2(`Mod:${t.name}`),this.out.sound(`mod`),this.out.banner(`RIG MOD: ${t.name} - ${t.effect}${this.player.mods[e]>1?` (x${this.player.mods[e]})`:``}`,ov[t.rarity],3.5)}rollMod(e){let t=Math.random(),n=e??(t<.03?`Rare`:t<.25?`Uncommon`:`Common`),r=sv.map((e,t)=>t).filter(e=>h2(sv[e])),i=r.filter(e=>sv[e].rarity===n),a=e=>gv(e.flatMap(e=>sv[e].tag&&sv[e].tag===this.goal?[e,e,e]:[e]));return i.length?a(i):e?-1:a(r)}spare(e,t){return e-(t&&t!==this.goal?2:1)}rollCards(e,t=null){let n=this.weapon.gun,r=n.stats.route,i=this.goal,a=Y.map((e,t)=>t).filter(e=>{let t=Y[e];return t.slot!==`Receiver`&&(!t.route||t.route===r)&&(this.showcase||m2(t))&&n.fits(e).length>0}),o=e=>{let t=Y[e];return(t.route?cb.weapon:1)*(i&&t.tags.includes(i)?cb.aim:1)*(n.freeSlots(t.slot).length||n.upgradable(e).length?1:cb.replace)},s=e=>{let t=e?a.filter(t=>Y[t].tags.includes(e)):[],n=t.length?t:a,r=Math.random()*n.reduce((e,t)=>e+o(t),0),i=n.find(e=>(r-=o(e))<=0)??n[n.length-1];return i!==void 0&&a.splice(a.indexOf(i),1),i},c=[];for(let r=0;r<e;r++){let a=s(t?r<e-1?t:t===i?null:i:r===0?i:null);if(a===void 0)break;let o=n.upgradable(a).length>0;c.push({type:o&&(!n.freeSlots(Y[a].slot).length||Math.random()<cb.twinIsMark)?`mark`:`part`,def:a})}let l=[...new Set(n.upgradable().map(e=>n.parts[e].def))].filter(e=>Y[e].slot!==`Receiver`&&(!t||Y[e].tags.includes(t))&&!c.some(t=>`def`in t&&t.def===e));if(c.length>1&&l.length&&n.parts.length>3&&Math.random()<cb.markCard){let e=l.filter(e=>i&&Y[e].tags.includes(i));c[this.spare(c.length,t)]={type:`mark`,def:gv(e.length&&Math.random()<.7?e:l)}}return c}rollKits(){let e=this.goal?e2[this.goal].weapon:null,t=ay.filter(t=>t!==e).sort(()=>Math.random()-.5);return[...e?[e]:[],...t].slice(0,3).map(e=>({type:`part`,def:Sy(e)}))}openForge(){let e=this.weapon.gun,t=this.goal,n=n=>t&&e.def(n).tags.includes(t)?1:0;this.picked=-1,this.undo=null,this.picks=0,this.cards=[],this.fork=!1,this.sockets=e.upgradable().sort((e,t)=>n(t)-n(e)).map(t=>({...e.seat(t),use:`mark`,part:t})),this.state=`socket`,this.weapon.trigger=!1,this.weapon.presenting=!0,this.out.sound(`crate`)}openCrate(e,t){let n=this.weapon.gun,r=n.stats.route===`Pistol`;if(this.bigCrate=e===`BigCrate`,this.brand=t??null,this.undo=null,this.picks=0,this.fork=e===`Bench`,this.fork)this.cards=[...this.rollKits(),{type:`skip`}];else{let e=.05*this.player.stacks(`Lucky Coin`),t=3+ +!!this.bigCrate+ +!!r+ +(Math.random()<e/(1+e));if(this.cards=this.rollCards(Math.min(4,t),this.brand),!this.blueprintUsed&&this.blueprint.startsWith(`Part:`)){this.blueprintUsed=!0;let e=xy(this.blueprint.slice(5));n.fits(e).length&&!this.cards.some(t=>t.type===`part`&&t.def===e)&&(this.cards[Math.max(0,Math.min(1,this.cards.length-1))]={type:`part`,def:e})}this.cards.length>1&&Math.random()<sb&&(this.cards[this.spare(this.cards.length,this.brand)]={type:`mod`,mod:this.rollMod()})}if(!this.cards.length)this.out.banner(`LOT: Every socket is full of the best there is. Impressive. Concerning.`,`#f4efe2`,3);else{for(let e of this.cards)e.type===`part`&&g2(`Part:${Y[e.def].name}`);this.state=`crate`,this.weapon.trigger=!1,this.out.sound(`crate`)}}reroll(){if(this.state!==`crate`||this.picks)return!1;let e=this.rerolls>0;if(!e&&this.scrap<this.rerollCost)return this.out.sound(`deny`),!1;let t=JSON.stringify(this.cards);for(let e=0;e<6;e++){let e=this.fork?[...this.rollKits(),{type:`skip`}]:this.rollCards(this.cards.length,this.brand);if(e.length&&(this.cards=e),JSON.stringify(this.cards)!==t)break}return e?this.rerolls--:this.scrap-=this.rerollCost,this.out.sound(`crate`),!0}chooseCard(e){let t=this.cards[e],n=this.anotherCost;if(this.state!==`crate`||!t||this.scrap<n)return;if(this.scrap-=n,this.undo={card:t,at:e,paid:n},this.cards=this.cards.filter((t,n)=>n!==e),this.picks++,t.type===`skip`&&(this.routeChosen=!0),t.type===`skip`){this.out.banner(`Kept the pistol: every crate shows an extra card.`,`#ffd23a`,3),this.finishPick();return}if(t.type===`mod`){this.giveMod(t.mod),this.finishPick();return}this.picked=t.def;let r=this.weapon.gun.fits(t.def);this.sockets=t.type===`mark`?r.filter(e=>e.use===`mark`):r,this.sockets.length?(this.state=`socket`,this.weapon.presenting=!0,this.out.sound(`pick`),this.sockets.length===1&&this.sockets[0].use!==`replace`&&this.chooseSocket(0)):this.back()}back(){let e=this.undo;e&&(this.undo=null,this.scrap+=e.paid,this.picks--,this.cards.splice(e.at,0,e.card),this.state=`crate`,this.hoverSocket=-1,this.weapon.presenting=!1)}get canBack(){return this.state===`socket`&&!!this.undo}chooseSocket(e){let t=this.sockets[e],n=this.weapon.gun;if(this.state!==`socket`||!t)return;let r=n.stats.magSize,i=Y[t.use===`free`?this.picked:n.parts[t.part].def].name;if(t.use===`mark`)n.upgrade(t.part),this.out.sound(`upgrade`),this.out.banner(`${c4[n.parts[t.part].mark].toUpperCase()}: ${i}`,`#ffd23a`,2.5);else if(t.use===`replace`){let e=Math.round(this.cost({kind:`Crate`})*.3*n.parts[t.part].mark);n.swap(t.part,this.picked),this.scrap+=e,this.out.sound(`bolt`),this.out.banner(`Swapped: ${i} for ${Y[this.picked].name}, +${e} scrap`,`#f4efe2`,2.5)}else n.install(this.picked,t),this.out.sound(`bolt`),this.out.banner(`Bolted on: ${i}`,`#f4efe2`,2.5);this.picked>=0&&Y[this.picked].convertTo&&(this.routeChosen=!0,this.weapon.ammo=n.stats.magSize,this.brandCrates()),this.weapon.refresh(r),this.finishPick()}finishPick(){this.state=`play`,this.hoverSocket=-1,this.weapon.presenting=!1,this.undo=null;let e=this.weapon.gun;this.cards=this.cards.filter(t=>t.type===`mod`||t.type===`part`&&e.fits(t.def).length>0||t.type===`mark`&&e.upgradable(t.def).length>0),!this.fork&&this.cards.length&&this.scrap>=this.anotherCost&&(this.state=`crate`)}leaveCrate(){this.state===`crate`&&this.picks&&(this.cards=[],this.finishPick())}randomParts(e){let t=this.weapon.gun;for(let n=0;n<e*20&&t.parts.length<e;n++){let e=hv(0,Y.length-1),n=Y[e];if(n.slot===`Receiver`||n.route&&n.route!==t.stats.route)continue;let r=t.freeSlots(n.slot);r.length&&t.install(e,gv(r))}}monster(e,t){let n=this.weapon.gun,r=e=>Y[e].tags.includes(t),i=e=>Y[e].slot!==`Receiver`&&(!Y[e].route||Y[e].route===n.stats.route)&&n.freeSlots(Y[e].slot).length>0;for(;n.parts.length<e;){let t=Y.map((e,t)=>t).filter(i),a=t.filter(e=>Y[e].children.length),o=t.filter(e=>r(e)&&n.count(e)<2);if(!t.length)break;let s=gv(o.length&&Math.random()<.65?o:a.length&&n.parts.length<e*.5?a:t);n.install(s,gv(n.freeSlots(Y[s].slot)))}for(let e=0;e<6;e++){let e=n.upgradable(),t=e.filter(e=>r(n.parts[e].def));e.length&&n.upgrade(gv(t.length?t:e))}}startTest(){this.lift=`charging`,this.liftFound=!0,this.out.sound(`lift`),this.out.banner(`CERTIFICATION TEST: stay in the zone while the lift charges, and get past the Inspector.`,`#ff9a2a`,5);let e=this.stage.lift,t=this.player.pos,n={...e};for(let r=0;r<20;r++){let r=K(0,W),i=K(12,20),a={x:e.x+Math.cos(r)*i,y:0,z:e.z+Math.sin(r)*i};if(!(!this.stage.inside(a.x,a.z,4)||yv(a,t)<9)&&(a.y=this.world.groundAt(a.x,a.z),!this.world.overlaps(a,1,3.6,.1))){n=a;break}}this.boss=this.scaled(this.enemies.spawn(`BigDummy`,{...n,y:n.y+6}),!0,ob),this.boss.boss=!0,this.out.sound(`roar`,n),this.nextBurst=3,this.credits+=14}updateLift(e){let t=this.player,n=yv(t.pos,this.stage.lift);if(!this.liftFound&&n<ab.discover&&(this.liftFound=!0,this.out.banner(`Exit Lift found`,`#ffc21a`,2.5)),this.lift===`charging`){if(n<ab.radius&&(this.liftCharge=Math.min(1,this.liftCharge+e/ab.time)),this.liftCharge<1||this.boss&&!this.boss.dead)return;if(this.lift=`ready`,this.tests++,this.milestone(`FirstCertification`,`Pass a Certification Test`,`Mod:Kinetic Hoop`),t.heal(t.maxHealth*.5),this.out.sound(`certified`),this.out.banner(`CERTIFIED. The lift is unlocked: step onto it.`,`#5dff7a`,5),this.stageNum>=3){let e=this.stage.lift.x+6,t=this.stage.lift.z;this.place(`Final`,{x:e,y:this.world.groundAt(e,t),z:t},0),this.out.banner(`FINAL ASSEMBLY: end the run here, or ride on for score.`,`#ff6a4a`,6)}}else this.lift===`ready`&&n<2.3&&Math.abs(t.pos.y-this.stage.lift.y)<2.5&&this.state===`play`&&this.nextStage()}};new Int32Array(new Float64Array(1).buffer);function gb(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function _b(e){let t=new Map,n=new Map,r=e.clone();return vb(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function vb(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)vb(e.children[r],t.children[r],n)}var yb=class extends af{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Eb(e)}),this.register(function(e){return new e8(e)}),this.register(function(e){return new t8(e)}),this.register(function(e){return new u8(e)}),this.register(function(e){return new d8(e)}),this.register(function(e){return new f8(e)}),this.register(function(e){return new r8(e)}),this.register(function(e){return new i8(e)}),this.register(function(e){return new a8(e)}),this.register(function(e){return new o8(e)}),this.register(function(e){return new Tb(e)}),this.register(function(e){return new s8(e)}),this.register(function(e){return new n8(e)}),this.register(function(e){return new l8(e)}),this.register(function(e){return new c8(e)}),this.register(function(e){return new Cb(e)}),this.register(function(e){return new p8(e,Sb.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new p8(e,Sb.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new m8(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=ap.extractUrlBase(e);a=ap.resolveURL(t,this.path)}else a=ap.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new cf(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===h8){try{a[Sb.KHR_BINARY_GLTF]=new v8(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Sb.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new _x(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Sb.KHR_MATERIALS_UNLIT:a[t]=new wb;break;case Sb.KHR_DRACO_MESH_COMPRESSION:a[t]=new y8(i,this.dracoLoader);break;case Sb.KHR_TEXTURE_TRANSFORM:a[t]=new b8;break;case Sb.KHR_MESH_QUANTIZATION:a[t]=new x8;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function bb(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function xb(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Sb={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Cb=class{constructor(e){this.parser=e,this.name=Sb.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new V(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],vt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new ip(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new tp(s),o.distance=c;break;case`spot`:o=new Ef(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),lx(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},wb=class{constructor(){this.name=Sb.KHR_MATERIALS_UNLIT}getMaterialType(){return hs}extendParams(e,t,n){let r=[];e.color=new V(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],vt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,_t))}return Promise.all(r)}},Tb=class{constructor(e){this.parser=e,this.name=Sb.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=xb(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Eb=class{constructor(e){this.parser=e,this.name=Sb.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return xb(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=xb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new L(e,e)}return Promise.all(r)}},e8=class{constructor(e){this.parser=e,this.name=Sb.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return xb(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=xb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},t8=class{constructor(e){this.parser=e,this.name=Sb.KHR_MATERIALS_DISPERSION}getMaterialType(e){return xb(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=xb(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},n8=class{constructor(e){this.parser=e,this.name=Sb.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return xb(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=xb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},r8=class{constructor(e){this.parser=e,this.name=Sb.KHR_MATERIALS_SHEEN}getMaterialType(e){return xb(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=xb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new V(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],vt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,_t)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},i8=class{constructor(e){this.parser=e,this.name=Sb.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return xb(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=xb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},a8=class{constructor(e){this.parser=e,this.name=Sb.KHR_MATERIALS_VOLUME}getMaterialType(e){return xb(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=xb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new V().setRGB(i[0],i[1],i[2],vt),Promise.all(r)}},o8=class{constructor(e){this.parser=e,this.name=Sb.KHR_MATERIALS_IOR}getMaterialType(e){return xb(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=xb(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},s8=class{constructor(e){this.parser=e,this.name=Sb.KHR_MATERIALS_SPECULAR}getMaterialType(e){return xb(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=xb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new V().setRGB(i[0],i[1],i[2],vt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,_t)),Promise.all(r)}},c8=class{constructor(e){this.parser=e,this.name=Sb.EXT_MATERIALS_BUMP}getMaterialType(e){return xb(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=xb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},l8=class{constructor(e){this.parser=e,this.name=Sb.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return xb(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=xb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},u8=class{constructor(e){this.parser=e,this.name=Sb.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},d8=class{constructor(e){this.parser=e,this.name=Sb.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},f8=class{constructor(e){this.parser=e,this.name=Sb.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},p8=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},m8=class{constructor(e){this.name=Sb.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==T8.TRIANGLES&&e.mode!==T8.TRIANGLE_STRIP&&e.mode!==T8.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new B,n=new R,a=new Cn,s=new R(1,1,1),c=new al(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new wc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Eo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new wc(t.array,t.itemSize,t.normalized))}yi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},h8=`glTF`,g8=12,_8={JSON:0x4e4f534a,BIN:5130562},v8=class{constructor(e){this.name=Sb.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,g8),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==h8)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-g8,i=new DataView(e,g8),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===_8.JSON){let r=new Uint8Array(e,g8+a,t);this.content=n.decode(r)}else if(r===_8.BIN){let n=g8+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},y8=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Sb.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=rx[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=rx[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=E8[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,vt,n)})})}},b8=class{constructor(){this.name=Sb.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},x8=class{constructor(){this.name=Sb.KHR_MESH_QUANTIZATION}},S8=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},C8=new Cn,w8=class extends S8{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return C8.fromArray(i).normalize().toArray(i),i}},T8={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},E8={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ex={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},tx={33071:n,33648:r,10497:t},nx={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rx={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},ix={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},ax={CUBICSPLINE:void 0,LINEAR:j,STEP:dt},ox={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function sx(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Tu({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function cx(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function lx(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function ux(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function dx(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function fx(e){let t,n=e.extensions&&e.extensions[Sb.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+px(n.attributes):e.indices+`:`+px(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+px(e.targets[n]);return t}function px(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function mx(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function hx(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var gx=new B,_x=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new bb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new df(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new cp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return cx(i,a,r),lx(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Sb.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(ap.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=nx[r.type],t=E8[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new co(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=nx[r.type],o=E8[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new es(f,u/s),t.cache.add(n,c)),p=new rs(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new co(f,a,d);if(r.sparse!==void 0){let t=nx.SCALAR,n=E8[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new co(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=ex[n.magFilter]||1006,t.minFilter=ex[n.minFilter]||1008,t.wrapS=tx[n.wrapS]||1e3,t.wrapT=tx[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new fr(e);t.needsUpdate=!0,n(t)}),t.load(ap.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),lx(e,a),e.userData.mimeType=a.mimeType||hx(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Sb.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Sb.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Sb.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new El,ls.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new fl,ls.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Tu}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Sb.KHR_MATERIALS_UNLIT]){let e=r[Sb.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new V(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],vt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,_t)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||ox.OPAQUE;if(l===ox.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===ox.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==hs&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new L(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==hs&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==hs){let e=i.emissiveFactor;o.emissive=new V().setRGB(e[0],e[1],e[2],vt)}return i.emissiveTexture!==void 0&&a!==hs&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,_t)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),lx(n,i),t.associations.set(n,{materials:e}),i.extensions&&cx(r,n,i),n})}createUniqueName(e){let t=Sp.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Sb.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return yx(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=fx(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Sb.KHR_DRACO_MESH_COMPRESSION]?i(o):yx(new Eo,o,t),o.mode===T8.TRIANGLE_STRIP?e=e.then(e=>gb(e,1)):o.mode===T8.TRIANGLE_FAN&&(e=e.then(e=>gb(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?sx(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===T8.TRIANGLES||u.mode===T8.TRIANGLE_STRIP||u.mode===T8.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new vc(l,f):new oc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===T8.LINES)d=new wl(l,f);else if(u.mode===T8.LINE_STRIP)d=new bl(l,f);else if(u.mode===T8.LINE_LOOP)d=new Tl(l,f);else if(u.mode===T8.POINTS)d=new iu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&dx(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),lx(d,i),u.extensions&&cx(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&cx(r,c[0],i),c[0];let l=new bi;i.extensions&&cx(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new wf(Sn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new np(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),lx(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new B;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Cc(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Td(i,void 0,l);return lx(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,gx)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new R().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new yc:t.length>1?new bi:t.length===1?t[0]:new yi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),lx(o,i),i.extensions&&cx(n,o,i),i.matrix!==void 0){let e=new B;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new bi;n.name&&(i.name=r.createUniqueName(n.name)),lx(i,n),n.extensions&&cx(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(_b(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ls||e instanceof fr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(ix[i.path]===ix.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),ix[i.path]){case ix.weights:c=bd;break;case ix.rotation:c=Sd;break;case ix.translation:case ix.scale:c=wd;break;default:c=n.itemSize===1?bd:wd}let u=r.interpolation===void 0?j:ax[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+ix[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=mx(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Sd?w8:S8)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function vx(e,t,n){let r=t.attributes,i=new ga;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new R(t[0],t[1],t[2]),new R(a[0],a[1],a[2])),e.normalized){let t=mx(E8[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new R,t=new R;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=mx(E8[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new go;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function yx(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=rx[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return nr.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nr.workingColorSpace}" not supported.`),lx(e,t),vx(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:ux(e,t.targets,n)})}var bx={fps:30,bones:16,rows:713,clips:{SK_Enemy_BigDummy:{Idle:[0,73,2.4],Run:[73,28,.9],Charge:[101,16,.5],Attack:[117,28,.9],Hit:[145,11,.35],Death:[156,46,1.5]},SK_Enemy_Drone:{Idle:[202,49,1.6],Run:[251,31,1],Telegraph:[282,19,.6],Attack:[301,25,.8],Hit:[326,11,.35],Death:[337,34,1.1]},SK_Enemy_Dummy:{Idle:[371,61,2],Run:[432,22,.7],Attack:[454,24,.75],Hit:[478,11,.35],Death:[489,37,1.2]},SK_Enemy_Plinker:{Idle:[526,73,2.4],Run:[599,22,.7],Charge:[621,25,.8],Attack:[646,19,.6],Hit:[665,11,.35],Death:[676,37,1.2]}}},xx=new Map,Sx=bx.clips,Cx;async function wx(e,t){let n=await fetch(e);if(!n.ok||!n.body)throw Error(`Could not load ${e} (${n.status})`);let r=new TransformStream({transform(e,n){t(e.length),n.enqueue(e)}}),i=await new Response(n.body.pipeThrough(r)).arrayBuffer(),a=new Uint8Array(i,0,2);return a[0]!==31||a[1]!==139?i:new Response(new Response(i).body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()}async function Tx(e,t,n){let r=0,i=e=>{r+=e,n(Math.min(1,r/t))},[a,o]=await Promise.all([wx(`${e}art.glb.gz`,i),wx(`${e}anim.bin.gz`,i)]);Cx=new bc(new Uint16Array(o),bx.bones*3,bx.rows,T,_),Cx.needsUpdate=!0,(await new yb().parseAsync(a,``)).scene.traverse(e=>{if(!(e instanceof oc))return;let t=e.geometry,n=t.getAttribute(`position`),[r,i,a,o]=e.userData.box,s=new Float32Array(n.count*3);for(let e=0;e<n.count;e++)s[e*3]=n.getX(e)*o+r,s[e*3+1]=n.getY(e)*o+i,s[e*3+2]=n.getZ(e)*o+a;t.setAttribute(`position`,new co(s,3)),t.setAttribute(`aNormal`,t.getAttribute(`_n`)),t.setAttribute(`aColor`,t.getAttribute(`_c`)),t.hasAttribute(`_f`)&&t.setAttribute(`aFar`,t.getAttribute(`_f`)),t.deleteAttribute(`_n`),t.deleteAttribute(`_c`),t.deleteAttribute(`_f`),t.computeBoundingBox(),t.computeBoundingSphere(),xx.set(e.name,t);let c={};for(let[t,n]of Object.entries(e.userData.sockets??{}))c[t]={x:n.p[0],y:n.p[1],z:n.p[2]};let l=t.getAttribute(`aColor`),u=t.getAttribute(`position`),d=new R(1/0,1/0,1/0),f=d.clone().negate(),p=new R;for(let e=0;e<l.count;e++)Math.abs(l.getW(e)-.667)<.05&&(p.fromBufferAttribute(u,e),d.min(p),f.max(p));let m=f.x>d.x?{x:(d.x+f.x)/2,y:(d.y+f.y)/2,z:(d.z+f.z)/2}:void 0,h=t.boundingBox;Cy.set(e.name,{min:{...h.min},max:{...h.max},sockets:c,lens:m})}),wy()}function Ex(e){let t=xx.get(e);if(!t)throw Error(`Missing mesh ${e}`);return t}var e5=class{max;mesh;n=0;tint;misc;anim=null;constructor(e,t,n,r=!1){this.max=n;let i=e.clone();for(let t of Object.keys(e.attributes))i.setAttribute(t,e.attributes[t]);i.setIndex(e.index),this.tint=new wc(new Float32Array(n*4),4).setUsage(Ct),this.misc=new wc(new Float32Array(n*4),4).setUsage(Ct),i.setAttribute(`iTint`,this.tint),i.setAttribute(`iMisc`,this.misc),r&&i.setAttribute(`iAnim`,this.anim=new wc(new Float32Array(n*2),2).setUsage(Ct)),this.mesh=new al(i,t,n),this.mesh.instanceMatrix.setUsage(Ct),this.mesh.frustumCulled=!1,this.mesh.count=0}begin(){this.n=0}push(e,t,n=0,r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0){let d=this.n;if(d>=this.max)return;this.mesh.instanceMatrix.array.set(e,d*16);let f=this.tint.array,p=this.misc.array,m=d*4;f[m]=n,f[m+1]=r,f[m+2]=i,f[m+3]=a,p[m]=t,p[m+1]=o,p[m+2]=s,p[m+3]=c,this.anim&&(this.anim.array[d*2]=l,this.anim.array[d*2+1]=u),this.n++}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n){for(let[e,t]of[[this.mesh.instanceMatrix,16],[this.tint,4],[this.misc,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0;this.anim&&(this.anim.clearUpdateRanges(),this.anim.addUpdateRange(0,this.n*2),this.anim.needsUpdate=!0)}}};new B;function t5(e,t,n,r,i=1,a=new B){let o=Math.cos(r)*i,s=Math.sin(r)*i;return a.set(o,0,-s,e,0,i,0,t,s,0,o,n,0,0,0,1)}var Q={uTime:{value:0},uSun:{value:new R(.45,.78,.44).normalize()},uSunTint:{value:new V(1.06,1,.9)},uShade:{value:new V(.44,.47,.62)},uFog:{value:new V(.87,.5,.16)},uFogRange:{value:new L(25,210)},uEye:{value:new R},uHalftone:{value:.6},uPx:{value:1},uPixel:{value:.001},uShadow:{value:null},uShadowMat:{value:new B},uShadowOn:{value:0},uShadowTexel:{value:1/4096}},n5=`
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
`,r5=`
in vec4 aNormal, aColor;
#ifdef STRIPS
in vec4 aFar; // mean normal around a thin strip, and its width (see scripts/layers.mjs)
out vec4 vFar;
#endif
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
// Centroid: with multisampling, a thin face seen edge-on would otherwise report a depth from far outside itself.
centroid out vec3 vWorld, vNormal;
centroid out vec4 vColor;
// Surfaces that lie on one another are drawn a hair closer to the eye, layer by layer, so they cannot flicker. The step
// grows with distance, as the depth buffer's own error does. Only depth moves: nothing shifts on screen.
const float LAYER = 0.00025;
float layers() {
#ifdef RIGGED
  return 0.0; // the fourth component is a bone here
#else
  return floor(aNormal.w * 127.0 + 0.5);
#endif
}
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
  gl_Position.z += uHandProj[3][2] * LAYER * 2.0 * layers();
  gl_Position.z = gl_Position.z * 0.02 - 0.97 * gl_Position.w;
#else
  vec4 w = m * vec4(p, 1.0);
  vWorld = w.xyz;
  vNormal = r * n;
#ifdef STRIPS
  vFar = vec4(r * aFar.xyz, aFar.w > 0.99 ? 99.0 : aFar.w * 0.254 * length(r[1]));
#endif
  gl_Position = projectionMatrix * viewMatrix * w;
  // The id sets whole objects apart too, such as the roofs of two containers that overlap.
  gl_Position.z += projectionMatrix[3][2] * LAYER * (layers() + vMisc.x);
#endif
}`,i5=`
layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outInfo;
`,a5=`
precision highp float;
${i5}
centroid in vec3 vWorld, vNormal;
centroid in vec4 vColor;
flat in vec4 vTint, vMisc;
#ifdef STRIPS
in vec4 vFar;
uniform float uPixel;
#endif
${n5}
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
#ifdef STRIPS
  // Strips only a few pixels wide would get broken, crawling ink lines, so the outline pass sees their surroundings instead.
  if (vFar.w < 9.0) n = normalize(mix(normalize(vFar.xyz), n, smoothstep(4.0, 7.0, vFar.w * max(0.15, abs(dot(n, v))) / (dist * uPixel))));
#endif
  outInfo = vec4((viewMatrix * vec4(n, 0.0)).xy, 1.0 / max(0.05, -(viewMatrix * vec4(vWorld, 1.0)).z), vMisc.x);
#endif
}`;function o5(e={}){let t=!!e.hand;return new Cu({glslVersion:wt,defines:{...t&&{HAND:1},...e.anim&&{RIGGED:1},...e.strips&&{STRIPS:1}},uniforms:{...Q,uTint:{value:[0,0,0,0]},uMisc:{value:[.5,0,0,0]},uHandProj:{value:new B},uHandWorld:{value:new z},uEye0:{value:new R},uHandZ:{value:new B},uClear:{value:0},uAnim:{value:e.anim??null}},vertexShader:(t?`uniform vec3 uEye0;
`:``)+r5,fragmentShader:a5.replace(`void main()`,`${t?`uniform mat4 uHandZ; uniform mat3 uHandWorld; uniform float uClear;
`:``}void main()`),side:2})}var s5=new Cu({glslVersion:wt,side:2,vertexShader:`void main() { mat4 m = modelMatrix;
#ifdef USE_INSTANCING
  m = m * instanceMatrix;
#endif
  gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.0); }`,fragmentShader:`precision mediump float; out vec4 o; void main() { o = vec4(1.0); }`}),c5=[[`#a87b4a`,`#8a5f36`,`#6d4a33`],[`#7f8a72`,`#647360`,`#4c5a58`],[`#6a5660`,`#53424f`,`#3f3340`]],l5=[[`#c9d43a`,`#8fa22a`,`#56691f`,`#3a3d1c`,.12],[`#cfe6cf`,`#3f8f88`,`#235c62`,`#2d4644`,0],[`#ffdb70`,`#ffa239`,`#da6126`,`#3b3030`,.75]];function u5(e,t,n,r,i,a){let[o,s,c]=c5[a%c5.length].map(e=>new V(e)),l=l5[a%l5.length];return new Cu({glslVersion:wt,uniforms:{...Q,uTiles:{value:e},uMap:{value:t},uGrid:{value:new L(n,n*2)},uMask:{value:r},uMaskHalf:{value:i},uSoilA:{value:o},uSoilB:{value:s},uRock:{value:c},uMelt:{value:l.slice(0,4).map(e=>new V(e))},uMeltGlow:{value:l[4]}},vertexShader:`out vec3 vWorld, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
precision highp float; precision highp sampler2DArray;
${i5}
in vec3 vWorld, vN;
uniform sampler2DArray uTiles;
uniform sampler2D uMap, uMask;
uniform vec2 uGrid;
uniform float uMaskHalf;
uniform vec3 uSoilA, uSoilB, uRock, uMelt[4];
uniform float uMeltGlow;
${n5}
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
    vec3 lava = melt > (uMeltGlow > 0.5 ? 0.56 : 0.64) ? uMelt[0] : melt > 0.40 ? uMelt[1] : uMelt[2];
    vec3 crust = uMelt[3] + uMelt[1] * smoothstep(-0.35, 0.0, m) * 0.4;
    c = mix(crust, lava, hot);
    glow = hot * uMeltGlow * (melt > 0.40 ? 1.0 : 0.47);
  }
  c = mix(c, uFog, haze(dist) * (1.0 - 0.6 * step(0.01, glow)));
  outColor = vec4(encode(c), glow);
  outInfo = vec4((viewMatrix * vec4(n, 0.0)).xy, 1.0 / max(0.05, -(viewMatrix * vec4(vWorld, 1.0)).z), 0.04);
}`})}var d5=new Cu({glslVersion:wt,side:2,vertexShader:`in vec4 aNormal, aColor; out vec3 vN; out vec3 vC; void main() { vN = aNormal.xyz; vC = aColor.rgb; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`precision highp float; in vec3 vN; in vec3 vC; out vec4 o;
void main() { float up = smoothstep(0.55, 0.95, abs(normalize(vN).y)); o = vec4(vC * mix(0.55, 1.0, up), 1.0); }`}),f5=new Cu({glslVersion:wt,depthWrite:!1,depthTest:!1,uniforms:{...Q,uTop:{value:new V(.42,.2,.1)},uInv:{value:new B}},vertexShader:`uniform mat4 uInv; out vec3 vDir; void main() { gl_Position = vec4(position.xy, 1.0, 1.0); vec4 a = uInv * vec4(position.xy, 1.0, 1.0); vDir = a.xyz / a.w - cameraPosition; }`,fragmentShader:`
precision highp float;
${i5}
in vec3 vDir;
uniform vec3 uTop;
${n5}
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
}`}),p5={transparent:!0,depthWrite:!1,blending:5,premultipliedAlpha:!0,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:205},m5=`${i5}void emit(vec3 c, float a) { outColor = vec4(c * a, a); outInfo = vec4(0.0); }
`,h5=new B,g5=new B,_5=new V(`#ffb300`),v5=new V(`#ff2a10`),y5=new V(`#ff7a10`),b5=new V(`#3fd6ff`),x5=new V(`#d23a22`),S5={Dummy:.9,BigDummy:.9,Plinker:.7,Drone:.3},C5=.12,w5=class{scene;ink=o5();rig=o5({anim:Cx});b=new Map;poses=new Map;corpses=[];constructor(e){this.scene=e}get(e,t=64){let n=this.b.get(e);if(!n){let r=e.startsWith(`SK_`);n=new e5(Ex(e),r?this.rig:this.ink,t,r),this.b.set(e,n),this.scene.add(n.mesh),n.begin()}return n}update(e,t,n,r){for(let e of this.b.values())e.begin();this.bodies(e,t,r);for(let t of e.scraps)t.age>900||(t5(t.pos.x,t.pos.y+.05*Math.sin(n*4+t.value),t.pos.z,t.age*3,t.heal?1.5:1.1+Math.min(.6,t.value*.04),h5),h5.multiply(g5.makeRotationX(t.heal?0:.6)),t.heal?this.get(`SM_Magazine_Capacitor`,40).push(h5.elements,.77,.1,1,.3,.75,1,0,.6):this.get(`SM_Rail_Adapter`,260).push(h5.elements,.71,1,.62,.05,.75,0,0,.7));for(let t of e.shots.list){if(!t.mesh)continue;let e=Math.hypot(t.vel.x,t.vel.z);t5(t.pos.x,t.pos.y,t.pos.z,Math.atan2(t.vel.z,t.vel.x),(t.mesh===`SM_Shot_Saw`?1.45:t.mesh.startsWith(`SM_Shot_`)?1:1.3)*(t.minor&&t.mesh===`SM_Grenade`?.7:1),h5),t.mesh===`SM_Shot_Saw`?h5.multiply(g5.makeRotationZ(.75)).multiply(g5.makeRotationX(Math.PI/2-.3)).multiply(g5.makeRotationZ(-t.age*(t.spin??0))):h5.multiply(g5.makeRotationZ(t.spin?-t.age*t.spin:Math.atan2(t.vel.y,e))),this.get(t.mesh,48).push(h5.elements,.66)}for(let e of this.b.values())e.end()}clear(){this.poses.clear(),this.corpses=[]}bodies(e,t,n){let r=new Set(e.enemies.list);for(let[e,t]of this.poses)r.has(e)||(this.poses.delete(e),!e.dead||this.corpses.length>24||(this.start(t,e,`Death`),this.corpses.push({e,pose:t,age:0,y:e.pos.y,vy:Math.max(0,e.vel.y*.3)})));for(let r of e.enemies.list){let e=this.poses.get(r);e||this.poses.set(r,e={clip:`Idle`,t:Math.random()*2,from:0,fade:0,lean:0}),this.animate(r,e,t),this.draw(r,e,r.pos.y,Math.min(1,.3+r.spawnAge*3),n)}this.corpses=this.corpses.filter(r=>{r.age+=t,r.pose.t+=t,r.pose.fade=Math.max(0,r.pose.fade-t/C5);let i=e.world.groundAt(r.e.pos.x,r.e.pos.z,r.y+.5),a=Math.max(0,r.age-(r.e.boss?3:1.8));return r.vy-=14*t,r.y+=r.vy*t,r.y<i&&(r.y=i,r.vy=0),this.draw(r.e,r.pose,r.y-a*1.2*r.e.scale,1,n),a<.6})}start(e,t,n){e.from=this.row(t,e),e.fade=1,e.clip=n,e.t=0}animate(e,t,n){let r=`Idle`,i=1,a=Math.min(1.6,e.moving);(a>.12||!e.grounded)&&(r=`Run`,i=Math.max(.5,a)/Math.sqrt(e.scale)),e.kind===`Drone`?(r=e.phase===1?`Telegraph`:e.phase===2?`Attack`:`Run`,i=1):e.kind===`Plinker`&&e.phase===1?(r=`Charge`,i=.8/.45):e.style===`Brute`&&e.phase===2&&(r=`Charge`,i=1),e.sinceAttack<.45?(r=`Attack`,i=1):e.sinceHit<.2&&!e.threatening&&e.kind!==`BigDummy`&&!(r===`Run`&&a>.9)&&(r=`Hit`),e.stun>0&&(i=0),r!==t.clip&&(this.start(t,e,r),r===`Attack`&&e.kind!==`Drone`&&e.kind!==`Plinker`&&(t.t=.24)),t.t+=n*i,t.fade=Math.max(0,t.fade-n/C5),t.lean=pv(t.lean,e.style===`Rusher`&&e.phase===1?-.3:e.phase===4?-.35:e.style===`Brute`&&(e.phase===1||e.phase===6)?.18:0,n,12)}row(e,t){let n=Sx[`SK_Enemy_${e.kind}`],[r,i,a]=n[t.clip]??n.Idle,o=t.clip===`Idle`||t.clip===`Run`||t.clip===`Charge`&&e.kind===`BigDummy`?t.t%a:Math.min(t.t,a);return r+Math.min(i-1.001,o/a*(i-1))}draw(e,t,n,r,i){let a=e.boss?x5:e.elite?_5:null,o=e.scale,s=a?.r??0,c=a?.g??0,l=a?.b??0,u=e.boss?.45:e.elite?.5:0,d=(e,t)=>{s=e.r,c=e.g,l=e.b,u=t};e.dead||(e.burn>0&&d(y5,.55+.2*Math.sin(e.stride*9)),e.stun>0&&d(b5,.65),e.style===`Brute`&&(e.phase===1||e.phase===4||e.phase===6)&&d(v5,.4+.4*Math.abs(Math.sin(e.phaseTime*18))),e.flash>0&&d({r:1,g:1,b:1},.9));let f=e.threatening&&!e.dead,p=Math.hypot(e.pos.x-i.x,e.pos.z-i.z)>(e.dead?8:15)*o;t5(e.pos.x,n+S5[e.kind]*o+(t.lean<0?t.lean*.45*o:0),e.pos.z,e.yaw,o*r,h5),t.lean&&h5.multiply(g5.makeRotationZ(t.lean)),this.get(`SK_Enemy_${e.kind}${p?`_LOD`:``}`).push(h5.elements,.1+e.id*.8,s,c,l,u,e.dead?0:f?1.2:.3,t.fade,f?1:e.dead?0:.55,this.row(e,t),Math.round(t.from))}},T5=3e3,E5=`0123456789!`,e7=96,t7=[`BAM!`,`KRAK!`,`POW!`,`CLANG!`,`WHAM!`,`SCRAP!`,`REJECTED!`],n7=new V,r7=class{mesh;a=[0,1,2].map(()=>new wc(new Float32Array(T5*4),4).setUsage(Ct));g=new op;n=0;constructor(e,t){let n=new pu(2,2);this.g.index=n.index,this.g.setAttribute(`position`,n.attributes.position),[`iA`,`iB`,`iC`].forEach((e,t)=>this.g.setAttribute(e,this.a[t])),this.mesh=new oc(this.g,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t}begin(){this.n=0}push(e,t,n,r,i,a,o,s,c,l,u,d){if(this.n>=T5)return;let f=this.n++*4,[p,m,h]=this.a.map(e=>e.array);p[f]=e,p[f+1]=t,p[f+2]=n,p[f+3]=r,m[f]=i,m[f+1]=a,m[f+2]=o,m[f+3]=s,h[f]=c,h[f+1]=l,h[f+2]=u,h[f+3]=d}end(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}},i7=`precision highp float;
${m5}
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
  } else if (s == 8) { // one lick of a jet of fire, in one flat colour
    if (r > 0.82 + 0.16 * sin(a * 3.0 + vC.w * 30.0) * (0.4 + t)) discard;
  } else { if (abs(vP.x) + abs(vP.y) * 1.7 > 1.0) discard; c = abs(vP.x) + abs(vP.y) * 1.7 > 0.68 ? ink : c; } // shard
  emit(c, alpha);
}`,a7=class{ground;list=[];quads;text;labels=[];arcs=[];flashes=0;jet=[];constructor(e,t){this.ground=t;let n=`
in vec4 iA, iB, iC; out vec2 vP; flat out vec4 vB, vC;
void main() {
  vP = position.xy; vB = iB; vC = iC; vec3 p = iA.xyz; float s = iA.w; int k = int(iC.x + 0.5);
  if (k == 4) { gl_Position = projectionMatrix * viewMatrix * vec4(p + vec3(position.x * s, 0.0, position.y * s), 1.0); return; }
  if (k == 1 && iC.y > 50.0) { gl_Position = projectionMatrix * viewMatrix * vec4(p + vec3(position.x * s, 0.0, position.y * s), 1.0); return; }
  float c = cos(iC.y), n = sin(iC.y);
  vec4 v = viewMatrix * vec4(p, 1.0); v.xy += mat2(c, n, -n, c) * position.xy * s; gl_Position = projectionMatrix * v;
}`;this.quads=new r7(new Cu({glslVersion:wt,...p5,vertexShader:n,fragmentShader:i7}),2);let r=n.replace(/void main[\s\S]*/,`void main() {
  // iA start+width, iC end+age: a ribbon facing the camera.
  vP = position.xy; vB = iB; vC = vec4(3.0, 0.0, iC.w, 0.0); vec4 a = viewMatrix * vec4(iC.xyz, 1.0), b = viewMatrix * vec4(iA.xyz, 1.0);
  vec4 v = position.x > 0.0 ? b : a; vec2 d = normalize(b.xy / max(0.1, -b.z) - a.xy / max(0.1, -a.z) + 1e-5); v.xy += vec2(-d.y, d.x) * position.y * max(iA.w * clamp(-v.z * 0.25, 0.08, 1.0), -v.z * 0.0016); gl_Position = projectionMatrix * v;
}`);this.streaks=new r7(new Cu({glslVersion:wt,...p5,vertexShader:r,fragmentShader:i7}),3),this.text=new r7(new Cu({glslVersion:wt,...p5,depthTest:!1,uniforms:{uAtlas:{value:o7()}},vertexShader:`in vec4 iA, iB, iC; out vec2 vUv; flat out vec4 vB;
void main() { vB = iB; vUv = vec2(mix(iC.z, iC.w, position.x * 0.5 + 0.5), (position.y * 0.5 + 0.5) * 0.5 + (iC.z < 0.0 ? 0.0 : 0.5));
  if (iC.z < 0.0) { float w = -iC.z - 1.0; vUv.x = mix(w, w + 1.0, position.x * 0.5 + 0.5) / 7.0; }
  vec4 c = projectionMatrix * viewMatrix * vec4(iA.xyz, 1.0); float s = iA.w * c.w; gl_Position = c + vec4((iC.x + position.x * iC.y) * s * projectionMatrix[0][0] / projectionMatrix[1][1], position.y * s, 0.0, 0.0); }`,fragmentShader:`precision highp float;
${m5}in vec2 vUv; flat in vec4 vB; uniform sampler2D uAtlas;
void main() { vec4 t = texture(uAtlas, vUv); if (t.a < 0.02) discard; emit(mix(vec3(0.082, 0.074, 0.059), vB.rgb, t.r), t.a * vB.a); }`}),5),e.add(this.quads.mesh,this.streaks.mesh,this.text.mesh)}streaks;add(e,t,n,r,i,a={}){this.list.length>2500||(n7.setStyle(n,``),this.list.push({shape:e,x:t.x,y:t.y,z:t.z,vx:0,vy:0,vz:0,g:0,size:r,grow:0,life:i,age:0,r:n7.r,gr:n7.g,b:n7.b,rot:K(0,6.3),spin:0,floor:-1e9,...a}))}spray(e,t,n,r,i,a,o,s,c={}){for(let l=0;l<n;l++){let n={x:K(-1,1),y:K(-1,1),z:K(-1,1)},l=s??{x:0,y:.6,z:0},u=a*K(.4,1);this.add(e,t,r,i*K(.6,1.2),o*K(.6,1.1),{vx:(n.x*.7+l.x)*u,vy:(n.y*.7+l.y)*u,vz:(n.z*.7+l.z)*u,spin:K(-9,9),...c})}}spawn(e,t,n={}){let r=n.size??1,i=n.color??`#ffe27a`;switch(e){case`muzzle`:this.flashes++<6&&this.add(0,t,i,r*.2*K(.8,1.2),.05);break;case`spark`:this.spray(7,t,3,i,.05,4,.22,n.dir,{g:12}),this.add(0,t,i,.14,.06);break;case`hit`:this.add(0,t,i,.2,.07),this.spray(7,t,3,`#ffc21a`,.06,5,.3,n.dir,{g:14});break;case`crit`:this.add(0,t,i,.42,.1),this.spray(7,t,7,i,.08,8,.35,n.dir,{g:14});break;case`kill`:{let e=n.dir??{x:0,y:1,z:0},a={x:e.x*.7,y:.9,z:e.z*.7};this.add(0,t,`#ffd23a`,1.1*r,.1),this.add(1,t,`#fff4d8`,.5*r,.22,{grow:7*r}),this.spray(7,t,14,i,.17*r,9,.8,a,{g:18}),this.spray(7,t,6,`#3a3d44`,.14*r,8,.8,a,{g:18}),this.spray(2,t,4,`#d9cdb4`,.4*r,2.4,.5,a),(Math.random()<.3||r>1.5)&&this.word(t,t7[Math.floor(Math.random()*6)],i,.75+.3*Math.min(2,r));break}case`blast`:this.add(0,t,`#ff8a24`,r*.75,.12),this.add(1,t,`#ffb03a`,r*.3,.28,{grow:r*3}),this.spray(2,t,Math.min(9,3+Math.round(r*2)),`#ff9a3a`,r*.28,r*2.2,.4),this.spray(2,t,Math.round(r*1.5),`#5a5048`,r*.3,r*1.4,.7);break;case`ring`:this.add(1,{...t,y:t.y+.12},i,r*.25,.4,{grow:r*2.4,rot:99});break;case`dust`:this.spray(2,{...t,y:t.y+.1},Math.ceil(3*r),`#cdb694`,.22*r,2,.4,n.dir??{x:0,y:.35,z:0});break;case`puff`:this.spray(2,t,7,i,.32*r,3,.5),this.add(1,t,i,.3,.3,{grow:5});break;case`fire`:this.spray(6,t,3,`#ff8a1a`,.26*r,1.4,.4,{x:0,y:1,z:0},{rot:0,spin:0});break;case`casing`:{let e=n.dir??{x:0,y:0,z:1};this.add(7,t,`#e0a83a`,.014,.7,{vx:e.x*2.2+K(-.4,.4),vy:K(1.6,2.6),vz:e.z*2.2+K(-.4,.4),g:12,spin:K(-20,20)});break}case`arc`:case`zap`:n.to&&this.arcs.length<90&&this.bolt(t,n.to,n.color??`#58e8ff`,e===`zap`?.045*r:.06,e===`zap`?.16:.35,e===`zap`?.07:.14);break;case`bolt`:this.bolt({x:t.x+K(-3,3),y:t.y+26,z:t.z+K(-3,3)},t,`#9af2ff`,.34,1.3,.24),this.add(0,{...t,y:t.y+.8},`#9af2ff`,2.2,.12),this.add(1,{...t,y:t.y+.15},`#58e8ff`,.6,.35,{grow:7,rot:99}),this.spray(7,t,8,`#9af2ff`,.12,9,.5,{x:0,y:1,z:0},{g:18});break;case`word`:this.word(t,n.text??`POW!`,i,r)}}bolt(e,t,n,r,i,a){n7.setStyle(n,``);let o=this.arcs.find(n=>Math.abs(n.a.x-e.x)+Math.abs(n.a.z-e.z)<.7&&Math.abs(n.b.x-t.x)+Math.abs(n.b.z-t.z)<.7);o?(o.a={...e},o.b={...t},o.age=0):this.arcs.push({a:{...e},b:{...t},age:0,width:r,jag:i,life:a,r:n7.r,g:n7.g,bl:n7.b})}word(e,t,n,r){this.labels.push({x:e.x,y:e.y+1,z:e.z,vx:0,vy:.9,age:0,life:.75,size:.068*r,text:``,color:new V().setStyle(n,``),word:t7.indexOf(t)})}number(e,t,n){this.labels.length>90&&this.labels.shift();let r=n===`crit`||n===`head`,i=n===`head`?`#ff5a3a`:n===`crit`?`#ffd23a`:n===`burn`?`#ff9a3a`:`#fffaf0`;this.labels.push({x:e.x+K(-.2,.2),y:e.y+.3,z:e.z+K(-.2,.2),vx:K(-.7,.7),vy:K(1.4,2.2),age:0,life:r?.8:.55,size:(r?.032:.021)*(1+Math.min(.5,t/250)),text:`${Math.max(1,Math.round(t))}${r?`!`:``}`,color:new V().setStyle(i,``),word:-1})}update(e,t){this.flashes=0;let n=this.quads,r=this.streaks;n.begin(),r.begin();for(let e of t.enemies.list){let t=this.ground(e.pos.x,e.pos.z,e.pos.y+.3),r=e.pos.y-t;n.push(e.pos.x,t+.03,e.pos.z,e.radius*1.25*Math.max(.4,1-r*.05),.05,.045,.05,.5*Math.max(.15,1-r*.09),4,0,0,0)}this.list=this.list.filter(t=>(t.age+=e)<t.life);for(let t of this.list){if(t.vy-=t.g*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.g&&t.y<.04&&(t.y=.04,t.vy*=-.4,t.vx*=.6,t.vz*=.6,t.spin*=.5),t.shape===2){let n=1-Math.min(1,e*4);t.vx*=n,t.vy*=n,t.vz*=n}t.rot+=t.spin*e,t.size+=t.grow*e*(1-t.age/t.life);let r=t.age/t.life,i=t.shape===7?1-r*r:1;n.push(t.x,t.y,t.z,t.size*i,t.r,t.gr,t.b,t.shape===1||t.shape===0?1:.95,t.shape,t.rot,r,t.rot%1)}for(let e of t.shots.list){if(e.mesh===`SM_Shot_Saw`){let t=Math.min(e.travel,1.6)/Math.max(1,Math.hypot(e.vel.x,e.vel.y,e.vel.z));r.push(e.pos.x,e.pos.y,e.pos.z,.1,1,.42,.72,.7,e.pos.x-e.vel.x*t,e.pos.y-e.vel.y*t,e.pos.z-e.vel.z*t,0)}if(e.mesh)continue;if(n7.setStyle(e.color,``),e.flame){let t=(e.damage*13+e.from.x*7+e.vel.x)%1,n=e.life??.4;for(let r=0;r<8;r++){let i=r*.009,a=(e.age-i)/n;if(a<.02)break;let o=(.05+.4*a)*(1+.25*Math.sin(t*50+r*1.7+e.age*30)),s=.16*a*Math.sin(t*40+r*.9+e.age*22);this.jet.push([e.pos.x-e.vel.x*i+s,e.pos.y-e.vel.y*i+.45*a*a+s*.5,e.pos.z-e.vel.z*i-s,o*(a>.8?Math.max(.1,(1-a)*5):1),a,t+r*.13])}e.age<.12&&r.push(e.pos.x,e.pos.y,e.pos.z,.12,1,.6,.12,1,e.pos.x-e.vel.x*e.age,e.pos.y-e.vel.y*e.age,e.pos.z-e.vel.z*e.age,0);continue}e.enemy&&n.push(e.pos.x,e.pos.y,e.pos.z,e.size*(1.15+.15*Math.sin(e.age*30)),n7.r,n7.g,n7.b,1,5,0,0,0);let t=Math.hypot(e.vel.x,e.vel.y,e.vel.z),i=Math.min(e.travel,e.enemy?.9:Math.min(7,t*.03))/t;i>0&&r.push(e.pos.x,e.pos.y,e.pos.z,e.enemy?e.size*.7:e.size,n7.r,n7.g,n7.b,e.enemy?.6:1,e.pos.x-e.vel.x*i,e.pos.y-e.vel.y*i,e.pos.z-e.vel.z*i,0)}for(let[e,t,r,i,a,o]of this.jet)n.push(e,t,r,i*1.12+.014,.082,.074,.059,1,8,0,a,o);for(let[e,t,r,i,a,o]of this.jet)n.push(e,t,r,i,1,.6-.36*a,.1,1,8,0,a,o);for(let[e,t,r,i,a,o]of this.jet)a<.75&&n.push(e,t-i*.12,r,i*.58*(1-a*.6),1,.9,.42,1,8,0,a,o+.4);this.jet.length=0,this.arcs=this.arcs.filter(t=>(t.age+=e)<t.life);for(let{a:e,b:t,width:n,jag:i,r:a,g:o,bl:s}of this.arcs){let c=e;for(let l=1;l<=6;l++){let u=l/6,d=l<6?i:0,f={x:e.x+(t.x-e.x)*u+K(-d,d),y:e.y+(t.y-e.y)*u+K(-d,d),z:e.z+(t.z-e.z)*u+K(-d,d)};r.push(f.x,f.y,f.z,n,a,o,s,1,c.x,c.y,c.z,0),c=f}}n.end(),r.end();let i=this.text;i.begin(),this.labels=this.labels.filter(t=>(t.age+=e)<t.life);for(let t of this.labels){t.x+=t.vx*e,t.y+=t.vy*e,t.vy*=1-Math.min(1,e*3);let n=t.age/t.life,r=t.size*(n<.12?.5+n*6:1.22-Math.min(.22,(n-.12)*2)),a=n>.7?(1-n)/.3:1;if(t.word>=0){i.push(t.x,t.y,t.z,r,t.color.r,t.color.g,t.color.b,a,0,2,-(t.word+1),0);continue}let o=t.text.length;for(let e=0;e<o;e++){let n=E5.indexOf(t.text[e]);i.push(t.x,t.y,t.z,r,t.color.r,t.color.g,t.color.b,a,(e-(o-1)/2)*.62*2,1,n/12,(n+1)/12)}}i.end()}clear(){this.list=[],this.labels=[],this.arcs=[]}};function o7(){let e=document.createElement(`canvas`);e.width=2304,e.height=384;let t=e.getContext(`2d`);t.textAlign=`center`,t.textBaseline=`middle`,t.lineJoin=`round`;let n=(e,n,r,i,a,o,s=0)=>{t.save(),t.translate(n,r),t.rotate(s),t.font=`${i}px "${a}"`,t.strokeStyle=`#000`,t.lineWidth=o,t.strokeText(e,0,0),t.fillStyle=`#f00`,t.fillText(e,0,0),t.restore()};[...E5].forEach((e,t)=>n(e,(t+.5)*e7*2,102,170,`Saira Stencil One`,24));let r=e.width/t7.length;t7.forEach((e,t)=>n(e,(t+.5)*r,292,e.length>7?66:104,`Saira Stencil One`,16,-.08));let i=new su(e);return i.minFilter=s,i.generateMipmaps=!1,i}var s7=(e,t,n=1)=>{e.position.set(t.p.x,t.p.y,t.p.z),e.quaternion.set(...t.q),e.scale.setScalar(n)},c7=class{gun;material;group=new bi;version=-1;built=[];marks=[];seen=0;marker;constructor(e,t){this.gun=e,this.material=t;let n=new mu(.02,12,9),r=n.attributes.position.count,i=new Float32Array(r*4),a=new Float32Array(r*4);for(let e=0;e<r;e++){for(let t=0;t<3;t++)i[e*4+t]=n.attributes.normal.getComponent(e,t);a.set([.35,1,.4,1],e*4)}n.setAttribute(`aNormal`,new co(i,4)),n.setAttribute(`aColor`,new co(a,4)),this.marker=new oc(n,t),this.marker.visible=!1,this.marker.frustumCulled=!1,this.group.add(this.marker)}setGun(e){this.gun=e,this.version=-1,this.seen=1e9,this.marks=[]}update(e,t={}){let n=this.gun;if(this.version!==n.version){for(let e of this.built)this.group.remove(e.mesh);let e=n.parts.map(e=>e.mark*100+e.def),t=t=>t>=this.seen||this.marks.length===e.length&&this.marks[t]!==e[t];this.built=n.meshes().map(({mesh:e,xf:n,part:r,scale:i})=>{let a=new oc(Ex(e),this.material);return a.frustumCulled=!1,s7(a,n,i),this.group.add(a),{mesh:a,part:r,scale:i,pop:r>=0&&t(r)?.3:0}}),this.marks=e,this.seen=n.parts.length,this.version=n.version}let r=n.rootOptic();for(let i of this.built)i.pop>0&&(i.pop=Math.max(0,i.pop-e),i.mesh.scale.setScalar(i.scale*(1+1.6*i.pop))),i.mesh.visible=!(t.hideStack&&i.part>=0&&i.part!==r&&n.def(i.part).slot===`Optic`);this.marker.visible=!!t.socket,t.socket&&s7(this.marker,n.socketXf(t.socket),1.2+.5*Math.sin((t.time??0)*9))}},l7=new B().set(0,0,1,0,0,1,0,0,-1,0,0,0,0,0,0,1);new Cn().setFromRotationMatrix(l7);var u7=class{scene=new ta;ink=o5();gun=new f4;view=new c7(this.gun,this.ink);top;age=0;socket=null;offset=.55;shift=.55;constructor(){let e=Math.PI/2,t=(e,t,n,r,i=0)=>{let a=new oc(Ex(`SM_Hub_${e}`),this.ink);return a.position.set(t,n,r),a.rotation.y=-i,a.frustumCulled=!1,this.scene.add(a),a};t(`Floor`,0,0,0),t(`Wall`,-4,0,0),t(`Wall`,0,0,-4,e),t(`Workbench`,-3.3,0,1.7),t(`EquipmentLocker`,-3.4,0,-2.3),t(`WallShelf`,-3.95,2.5,2.3),t(`ToolRack`,1.2,1.2,-3.95,e),t(`FloorMat`,0,.01,0),t(`HangingLamp`,0,4,0),t(`WallScreen`,-3.98,2.3,-.2),t(`Turntable`,0,0,0),this.top=t(`TurntableTop`,0,.9,0);for(let[e,t,n,r,i,a]of[[`SM_Crate`,2.4,.47,-3.1,.3,1],[`SM_Crate`,3.2,.47,-2.9,-.2,1],[`SM_Stage_CrateBig`,-1.6,.67,-3.1,.1,1],[`SM_Arena_Cover_DrumPallet`,-3,0,3.6,.2,.7]]){let o=new oc(Ex(e),this.ink);o.position.set(t,n,r),o.rotation.y=-i,o.scale.setScalar(a),o.frustumCulled=!1,this.scene.add(o)}this.scene.add(this.view.group)}show(e){e!==this.gun&&(this.gun=e,this.view.setGun(e))}render(e,t,n){this.age+=n,Q.uShadowOn.value=0,Q.uFogRange.value.set(400,900);let r=Q.uSun.value.clone(),i=Q.uSunTint.value.clone(),a=Q.uShade.value.clone();Q.uSun.value.set(.52,.72,.36).normalize(),Q.uSunTint.value.set(1.12,.98,.78),Q.uShade.value.set(.4,.38,.48);let o=this.age*.45,s=this.gun.bounds(),c=Math.max(.5,s.max.x-s.min.x),l=Math.min(3.1,2.1/c);this.top.rotation.y=-o;let u=Cy.get(`SM_Hub_TurntableTop`)?.sockets.GunMount?.y??.2,d=this.view.group;d.rotation.y=-o,d.scale.setScalar(l);let f=(s.min.x+s.max.x)/2*l;d.position.set(-Math.cos(o)*f,.9+u-s.min.y*l+.06+.03*Math.sin(this.age*1.3),-Math.sin(o)*f),this.view.update(n,{socket:this.socket,time:this.age});let p=Math.PI/4+.32*Math.sin(this.age*.15);this.shift+=(this.offset-this.shift)*Math.min(1,n*5),t.fov=46,t.updateProjectionMatrix(),t.position.set(Math.cos(p)*3.9,2.15,Math.sin(p)*3.9);let m=new R(Math.sin(p),0,-Math.cos(p)),h=this.shift*Math.min(1,t.aspect/1.6);t.up.set(0,1,0),t.lookAt(-m.x*h*1.5,1.42,-m.z*h*1.5),t.updateMatrixWorld(),Q.uEye.value.copy(t.position),e.render(this.scene,t),Q.uSun.value.copy(r),Q.uSunTint.value.copy(i),Q.uShade.value.copy(a),Q.uShadowOn.value=+!!Q.uShadow.value,Q.uFogRange.value.set(25,210)}},d7=`out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,f7=class{target;bloom;scene=new ta;cam=new np(-1,1,1,-1,0,1);quad=new oc(new pu(2,2));blur=new Cu({glslVersion:wt,depthTest:!1,depthWrite:!1,vertexShader:d7,uniforms:{uTex:{value:null},uDir:{value:new L},uFirst:{value:0}},fragmentShader:`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uTex; uniform vec2 uDir; uniform float uFirst;
vec3 s(vec2 p) { vec4 t = texture(uTex, p); return uFirst > 0.5 ? t.rgb * t.a : t.rgb; }
void main() { vec3 c = s(vUv) * 0.227; c += (s(vUv + uDir * 1.385) + s(vUv - uDir * 1.385)) * 0.316; c += (s(vUv + uDir * 3.231) + s(vUv - uDir * 3.231)) * 0.0703; o = vec4(c, 1.0); }`});final=new Cu({glslVersion:wt,depthTest:!1,depthWrite:!1,vertexShader:d7,uniforms:{uColor:{value:null},uInfo:{value:null},uBloom:{value:null},uTexel:{value:new L},uWidth:{value:1.5},uTime:{value:0},uSpeed:{value:0},uHurt:{value:new pr},uLow:{value:0},uSlow:{value:0},uAspect:{value:1.7}},fragmentShader:`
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
}`});smooth=new Cu({glslVersion:wt,depthTest:!1,depthWrite:!1,vertexShader:d7,uniforms:{uTex:{value:null},uTexel:{value:new L}},fragmentShader:`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uTex; uniform vec2 uTexel;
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
}`});flat=new hr(4,4,{depthBuffer:!1});constructor(e){this.target=new hr(4,4,{count:2,samples:e,depthBuffer:!0,format:T,type:u,minFilter:s,magFilter:s}),this.target.textures[1].type=_,this.target.textures[1].minFilter=this.target.textures[1].magFilter=i,this.bloom=[0,1].map(()=>new hr(4,4,{depthBuffer:!1})),this.scene.add(this.quad),this.quad.frustumCulled=!1}resize(e,t){this.target.setSize(e,t),this.flat.setSize(e,t),this.smooth.uniforms.uTexel.value.set(1/e,1/t);for(let n of this.bloom)n.setSize(Math.max(1,e>>2),Math.max(1,t>>2));this.final.uniforms.uTexel.value.set(1/e,1/t),this.final.uniforms.uAspect.value=e/t}pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.scene,this.cam)}render(e,t=null){let n=this.blur.uniforms,[r,i]=this.bloom,a=r.width,o=r.height;for(let t=0;t<2;t++){let s=t?2.2:1;n.uTex.value=t?r.texture:this.target.textures[0],n.uFirst.value=+!t,n.uDir.value.set(s/a,0),this.pass(e,this.blur,i),n.uTex.value=i.texture,n.uFirst.value=0,n.uDir.value.set(0,s/o),this.pass(e,this.blur,r)}let s=this.final.uniforms;s.uColor.value=this.target.textures[0],s.uInfo.value=this.target.textures[1],s.uBloom.value=r.texture,this.pass(e,this.final,this.flat),this.smooth.uniforms.uTex.value=this.flat.texture,this.pass(e,this.smooth,t)}dispose(){this.target.dispose(),this.flat.dispose(),this.bloom.forEach(e=>e.dispose())}},p7=[``,`_Cracked`,`_OilStain`,`_Drain`,`_SteelPatch`,`_TyreTracks`,`_RustPlate`].map(e=>`SM_Arena_FloorTile${e}`),m7=[`#8a5c3a`,`#66756f`,`#594655`].map(e=>new V(e)),h7=[`#d8571c`,`#2a8a80`,`#c9a227`,`#7c3a2c`,`#4b5a6a`,`#6f7d3c`].map(e=>new V(e)),g7=class{r;scene=new ta;ink=o5({strips:!0});batches=new Map;statics=[];floor=null;tiles;shadow;frustum=new ll;pv=new B;beams=[];ring;built=null;constructor(e,t){this.r=e,this.tiles=this.bakeFloor(),this.shadow=new hr(t,t,{depthTexture:new cu(t,t,h)}),this.shadow.depthTexture.compareFunction=515,this.shadow.depthTexture.minFilter=this.shadow.depthTexture.magFilter=s,this.ring=new oc(new fu(ab.radius,ab.radius,1.6,96,1,!0),new Cu({glslVersion:wt,side:2,...p5,uniforms:{uTime:Q.uTime,uCharge:{value:0}},vertexShader:`out vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`precision highp float;
${m5}in vec2 vUv; uniform float uTime, uCharge;
void main() { float s = step(0.5, fract(vUv.x * 80.0 + vUv.y * 0.8 - uTime * 0.5)); vec3 c = mix(vec3(0.08, 0.07, 0.06), vec3(1.0, 0.76, 0.1), s);
  float a = vUv.y < 0.42 ? 0.85 : 0.28 * (1.0 - vUv.y); emit(vUv.y < 0.42 ? c : vec3(1.0, 0.7, 0.1), a); }`})),this.ring.visible=!1,this.ring.position.y=.8,this.scene.add(this.ring)}bakeFloor(){let e=new np(-2,2,2,-2,.1,10),n=new hr(512,512),r=new ta,i=new Uint8Array(1048576*p7.length);e.position.set(0,5,0),e.up.set(0,0,1),e.lookAt(0,0,0),e.updateMatrixWorld(),p7.forEach((t,a)=>{let o=new oc(Ex(t),d5);o.frustumCulled=!1,r.clear(),r.add(o),this.r.setRenderTarget(n),this.r.clear(),this.r.render(r,e),this.r.readRenderTargetPixels(n,0,0,512,512,i.subarray(a*512*512*4,(a+1)*512*512*4))}),this.r.setRenderTarget(null),n.dispose();let a=new gr(i,512,512,p7.length);return a.format=T,a.type=u,a.wrapS=a.wrapT=t,a.minFilter=l,a.magFilter=s,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}batch(e,t){let n=this.batches.get(e);return(!n||n.max<t)&&(n&&(this.scene.remove(n.mesh),n.mesh.dispose()),n=new e5(Ex(e),this.ink,Math.ceil(t*1.3)+4),this.batches.set(e,n),this.scene.add(n.mesh)),n}build(e){this.built=e.stage;let t=new _v(e.stage.seed^20907),n=[...e.stage.pieces,...w7(t)],r=new Map;for(let e of n)r.set(e.mesh,(r.get(e.mesh)??0)+1);this.statics=n.map((n,i)=>{let a=t5(n.x,n.y,n.z,n.yaw,n.scale),o=Ex(n.mesh),s=xx.has(`${n.mesh}_LOD`)?`${n.mesh}_LOD`:``;n.tip&&a.multiply(b7.makeRotationX(n.tip[0])).multiply(b7.makeRotationZ(n.tip[1]));let c=n.mesh.includes(`Crag`)?m7[e.stage.theme]:/Container|CarStack/.test(n.mesh)?h7[t.int(0,h7.length-1)]:null;return{m:a,s:o.boundingSphere.clone().applyMatrix4(a),id:.05+i*.6180339%.9,tint:c?[c.r,c.g,c.b,n.mesh.includes(`Crag`)?.6:n.mesh.includes(`CarStack`)?.3:.72]:[0,0,0,0],keep:n.mesh.includes(`Edge_`)?2.6:4,near:this.batch(n.mesh,r.get(n.mesh)),far:s?this.batch(s,r.get(n.mesh)):null}});let a=e.stage.tilesPerSide,o=new bc(e.stage.tiles,a,a,D,u);o.minFilter=o.magFilter=i,o.unpackAlignment=1,o.needsUpdate=!0,this.floor&&(this.scene.remove(this.floor),this.floor.geometry.dispose()),this.floor=new oc(_7(e.stage),u5(this.tiles,o,a,v7(e.stage),u3,e.stage.theme)),this.floor.frustumCulled=!1,this.scene.add(this.floor);for(let e of this.beams)this.scene.remove(e);this.beams=e.things.map(e=>{let t=fb[e.kind],n=e.kind===`Lift`,r=new oc(x7,C7(mb(e).color,n?.55:.4));return r.visible=t.beacon>0,r.position.set(e.pos.x,e.pos.y+(e.brand?1.9:0),e.pos.z),r.scale.set(n?.5:.13,Math.max(1,t.beacon),n?.5:.13),this.scene.add(r),r}),this.ring.position.set(e.stage.lift.x,e.stage.lift.y+.8,e.stage.lift.z),this.drawShadow(e)}drawShadow(e){let t=114.48,n=new np(-114.48,t,t,-114.48,1,400);n.position.copy(Q.uSun.value).multiplyScalar(200),n.lookAt(0,0,0),n.updateMatrixWorld(),this.fill(e,null,new R),this.floor&&(this.floor.visible=!1),this.beams.forEach(e=>{e.visible=!1});let r=this.ring.visible;this.ring.visible=!1,this.scene.overrideMaterial=s5,this.r.setRenderTarget(this.shadow),this.r.clear(),this.r.render(this.scene,n),this.r.setRenderTarget(null),this.scene.overrideMaterial=null,this.floor&&(this.floor.visible=!0),this.ring.visible=r,Q.uShadow.value=this.shadow.depthTexture,Q.uShadowTexel.value=1/this.shadow.width,Q.uShadowMat.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Q.uShadowOn.value=1}fill(e,t,n){for(let e of this.batches.values())e.begin();for(let e of this.statics){if(t&&!t.intersectsSphere(e.s))continue;let r=e.s.center.distanceTo(n)-e.s.radius;(e.far&&r>9+e.s.radius*e.keep?e.far:e.near).push(e.m.elements,e.id,...e.tint)}let r=Q.uTime.value;e.things.forEach((t,i)=>{if(!t.mesh&&t.kind!==`Lift`)return;let a=t.pos.x,o=t.pos.z,s=.1+i*.377%.8;if(t.kind===`Lift`){this.lazy(`SM_Stage_ExitLift_Lamps`).push(t5(a,t.pos.y,o,0,1,y7).elements,.42,0,0,0,0,e.lift===`charging`?.8*Math.abs(Math.sin(r*4)):e.lift===`ready`?1:.1);return}let c=Math.hypot(a-n.x,o-n.z)<26,l=e.focus===t,u=t.used?Math.min(1,t.usedAge*4):0,d=l?.03*Math.sin(r*6):0;t5(a,t.pos.y+t.meshY*t.scale-.35*u+d,o,t.yaw,t.scale*(1+(l?.03:0)),y7),u&&y7.multiply(b7.makeRotationX(.14*u));let f=c||!xx.has(`${t.mesh}_LOD`)?t.mesh:`${t.mesh}_LOD`;this.lazy(f).push(y7.elements,s,.12,.11,.1,u*.55,t.used?0:.4+.4*Math.sin(r*3+i),0,l?.8:0),t.brand&&!t.used&&this.lazy(`SM_Sign_${t.brand}`).push(t5(a,t.pos.y+1.5+.05*Math.sin(r*2+i),o,r*.9+i,t.brand===e.goal?1.7:1.35,y7).elements,s,0,0,0,0,.25,0,0)});for(let e of this.batches.values())e.end()}lazy(e){let t=this.batches.get(e);if(t&&t.max>60)return t;let n=this.batch(e,60);return t||n.begin(),n}update(e,t){for(this.built!==e.stage&&this.build(e),this.frustum.setFromProjectionMatrix(this.pv.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.fill(e,this.frustum,t.position);this.beams.length<e.things.length;){let t=e.things[this.beams.length],n=new oc(x7,C7(fb[t.kind].color,.6));n.position.set(t.pos.x,t.pos.y,t.pos.z),n.scale.set(.3,fb[t.kind].beacon,.3),this.scene.add(n),this.beams.push(n)}e.things.forEach((n,r)=>{let i=this.beams[r];if(i.visible=!n.used&&fb[n.kind].beacon>0&&Math.hypot(n.pos.x-t.position.x,n.pos.z-t.position.z)>1.5,n.brand){let t=n.brand===e.goal;i.material=C7(mb(n).color,t?.6:.4),i.scale.set(t?.2:.13,fb.Crate.beacon*(t?1.7:1),t?.2:.13)}}),this.ring.visible=e.lift===`charging`}dispose(){this.shadow.dispose(),this.tiles.dispose()}};function _7(e){let{n:t,h:n}=e.terrain,r=t*t,i=new Float32Array((r+8)*3),a=new Float32Array((r+8)*3),o=[];for(let e=0,r=0;e<t;e++)for(let s=0;s<t;s++,r++){i.set([s*d3-u3,n[r],e*d3-u3],r*3);let c=n[r+ +(s<t-1)]-n[r-+!!s],l=n[r+(e<t-1?t:0)]-n[r-(e?t:0)],u=Math.hypot(c,2*d3,l);a.set([-c/u,2*d3/u,-l/u],r*3),s<t-1&&e<t-1&&o.push(r,r+t,r+1,r+1,r+t,r+t+1)}[u3-.5,450].forEach((e,t)=>[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([n,o],s)=>{i.set([n*e,-.15,o*e],(r+t*4+s)*3),a.set([0,1,0],(r+t*4+s)*3)}));for(let e=0;e<4;e++){let t=r+e,n=r+(e+1)%4;o.push(t,n,t+4,n,n+4,t+4)}return new Eo().setAttribute(`position`,new co(i,3)).setAttribute(`normal`,new co(a,3)).setIndex(o)}function v7(e){let t=new Uint8Array(204800);for(let n=0,r=0;n<320;n++)for(let i=0;i<320;i++){let a=((i+.5)/320-.5)*2*u3,o=((n+.5)/320-.5)*2*u3;t[r++]=255*e.soil(a,o),t[r++]=255*Math.min(1,Math.max(0,(e.molten(a,o)+4)/8))}let n=new bc(t,320,320,O,u);return n.minFilter=n.magFilter=s,n.unpackAlignment=2,n.needsUpdate=!0,n}var y7=new B,b7=new B,x7=new fu(1,1,1,10,1,!0).translate(0,.5,0),S7=new Map;function C7(e,t){let n=e+t,r=S7.get(n);return r||(r=new Cu({glslVersion:wt,...p5,side:2,uniforms:{uTime:Q.uTime,uC:{value:new V().setStyle(e,``)},uA:{value:t}},vertexShader:`out float vY; out float vF; void main() { vY = uv.y; vec4 w = modelMatrix * vec4(position, 1.0); vec3 n = normalize(vec3(position.x, 0.0, position.z)); vF = abs(dot(n, normalize(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float;
${m5}in float vY; in float vF; uniform vec3 uC; uniform float uA, uTime;
void main() { float core = smoothstep(0.55, 0.6, vF); emit(mix(uC, vec3(1.0, 0.98, 0.9), core * 0.6), uA * (0.35 + 0.65 * core) * pow(1.0 - vY, 1.2)); }`}),S7.set(n,r)),r}function w7(e){let t=[],n=(e,n,r,i,a,o=1)=>t.push({mesh:`SM_${e}`,x:n,y:r,z:i,yaw:a,scale:o}),r=[`peaks`,`crane`,`tanks`,`backdrop`,`boxes`,`peaks`,`smelter`,`backdrop`,`tanks`,`crane`,`peaks`,`boxes`];for(let t=0;t<54;t++){let i=t/54*Math.PI*2+e.range(-.04,.04),a=108+e.range(28,92),o=Math.cos(i)*a,s=Math.sin(i)*a,c=(t,n)=>[o+e.range(-t,t),s+e.range(-n,n)];switch(r[t%r.length]){case`crane`:n(`Stage_Landmark_Crane`,o,0,s,e.range(0,6.3),e.range(1.3,2.1));break;case`smelter`:n(`Stage_Smelter`,o,0,s,e.range(0,6.3),e.range(1.1,1.7));break;case`backdrop`:n(`Stage_Backdrop_${e.bool()?`A`:`B`}`,o,0,s,i+Math.PI+e.range(-.4,.4),e.range(1,1.5));break;case`tanks`:for(let t=0;t<3;t++){let[t,r]=c(12,12);n(`Stage_TankTall`,t,0,r,e.range(0,6.3),e.range(1.6,3.2))}break;case`peaks`:for(let t=0;t<3;t++){let[r,i]=c(14,14);n(`Stage_SlagSpire_${`BCC`[t]}`,r,0,i,e.range(0,6.3),e.range(1.8,3.2))}break;default:{let t=e.range(0,6.3),r=e.range(1.6,2.2);for(let i=0,a=e.int(2,4);i<a;i++)n(`Arena_Cover_Container`,o+e.range(-.8,.8),2.59*r*i,s+e.range(-.8,.8),t+e.range(-.15,.15),r)}}}return t}var T7=52,E7={low:{samples:0,shadow:2048,ratio:.8},medium:{samples:4,shadow:4096,ratio:1},high:{samples:4,shadow:4096,ratio:1.25}},e9=matchMedia(`(pointer: coarse)`).matches?`low`:`medium`,t9=Math.min(screen.width,screen.height)<600?1.9:1,n9=[{fog:`#e89a3c`,top:`#8c4a24`,sun:`#fff2d6`,shade:`#6a6f8c`},{fog:`#8fb0a0`,top:`#2c5c66`,sun:`#f4f2da`,shade:`#5c6c8c`},{fog:`#d8603a`,top:`#4a1c28`,sun:`#ffd8a8`,shade:`#6c5a86`},{fog:`#c9b27a`,top:`#5a6470`,sun:`#ffffff`,shade:`#70748c`}],r9=class{canvas;gl;camera=new wf(60,1,.08,700);fx;hub;post;stage;actors;handMat=o5({hand:!0});gunView;handCam=new wf(T7,1,.02,10);game=null;level;scale=1;samples;times=[];window=0;shakeAmount=0;buzz=0;tired=0;hurtAmount=0;hurtDir=null;slow=0;speed=0;sway={x:0,y:0,yaw:0,pitch:0};mood=-1;constructor(e,t){this.canvas=e,this.gl=new av({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1}),this.gl.autoClear=!1,this.gl.info.autoReset=!1,this.level=s2.quality===`auto`?e9:s2.quality;let n=E7[this.level];this.samples=n.samples,this.post=new f7(n.samples),this.stage=new g7(this.gl,n.shadow),this.actors=new w5(this.stage.scene),this.fx=new a7(this.stage.scene,(e,t,n)=>this.game?.world.groundAt(e,t,n)??0),this.hub=new u7;let r=new oc(new Eo().setAttribute(`position`,new fo([-1,-1,0,3,-1,0,-1,3,0],3)),f5);r.frustumCulled=!1,r.renderOrder=-10,this.stage.scene.add(r),this.gunView=new c7(t,this.handMat),this.gunView.group.matrixAutoUpdate=!1,this.stage.scene.add(this.gunView.group),this.resize()}setGame(e){this.game=e,this.gunView.setGun(e.weapon.gun),this.fx.clear(),this.actors.clear(),this.mood=-1,this.hurtAmount=0}applyQuality(){let e=s2.quality===`auto`?e9:s2.quality;e!==this.level&&(this.level=e,this.scale=1,this.setSamples(E7[e].samples))}setSamples(e){this.samples=e,this.post.dispose(),this.post=new f7(e),this.resize()}resize(){let e=this.canvas.clientWidth||innerWidth,t=this.canvas.clientHeight||innerHeight,n=Math.min(devicePixelRatio,E7[this.level].ratio*t9)*this.scale;this.gl.setPixelRatio(1);let r=Math.max(320,Math.round(e*n)),i=Math.max(180,Math.round(t*n));this.gl.setSize(r,i,!1),this.post.resize(r,i),this.camera.aspect=this.handCam.aspect=e/t,this.handCam.updateProjectionMatrix(),Q.uPx.value=Math.max(.75,i/1080),this.post.final.uniforms.uWidth.value=Math.max(.8,i/1080*1.55*s2.outline)}shake(e,t=!1){t?(this.buzz=Math.max(this.buzz,Math.min(.45,e/(1+this.tired))),this.tired=Math.min(6,this.tired+e)):this.shakeAmount=Math.max(this.shakeAmount,Math.min(1,e))}hurt(e){this.hurtAmount=1;let t=this.game?.player;if(!e||!t){this.hurtDir=null;return}let n=e.x-t.pos.x,r=e.z-t.pos.z,i=Math.hypot(n,r)||1,a=t.forward,o=t.right;this.hurtDir=[(n*o.x+r*o.z)/i,(n*a.x+r*a.z)/i]}tune(e){if(s2.quality!==`auto`||document.hidden||e>1e3||(this.times.push(e),this.window+=e,this.times.length<50&&!(this.window>1500&&this.times.length>4)))return;let t=this.times.sort((e,t)=>e-t)[this.times.length>>1];if(this.window=0,this.times=[],t>21&&this.samples){this.setSamples(0);return}let n=t>21?Math.max(.45,this.scale*(t>45?.6:.85)):t<17.5&&this.scale<1?Math.min(1,this.scale*1.06):this.scale;Math.abs(n-this.scale)>.01&&(this.scale=n,this.resize())}render(e,t,n){this.gl.info.reset(),Q.uTime.value=t,Q.uHalftone.value=s2.halftone;let r=this.post.final.uniforms;r.uTime.value=t,r.uWidth.value=Math.max(.8,1.55*Q.uPx.value*s2.outline),this.hurtAmount=Math.max(0,this.hurtAmount-e*2.4);let i=this.game;if(n===`hub`||!i){r.uSpeed.value=r.uLow.value=r.uSlow.value=0,r.uHurt.value.set(0,0,0,0),this.gl.setRenderTarget(this.post.target),this.gl.setClearColor(854793,0),this.gl.clear(),this.hub.render(this.gl,this.camera,e),this.post.render(this.gl);return}this.setMood((i.stageNum-1)%n9.length);let a=i.player,o=a.eyePos;this.shakeAmount=Math.max(0,this.shakeAmount-e*2.6),this.buzz=Math.max(0,this.buzz-e*2.6),this.tired*=Math.exp(-e*1.2);let s=Math.max(this.shakeAmount,this.buzz)**2*.06*s2.shake,c=e=>(Math.sin(t*(61+e*7)+e*2.1)+Math.sin(t*(97-e*5)+e*4.7))*.5*s;this.camera.position.set(o.x+c(1)*.4,o.y+c(2)*.4+Math.sin(a.bob*2)*.018*a.bobAmount,o.z+c(3)*.4),this.camera.rotation.set(a.pitch+c(4)*.5,-a.yaw-Math.PI/2+c(5)*.5,a.roll+c(6),`YXZ`);let l=Math.tan(s2.fov*Math.PI/360)/(16/9),u=Math.atan(l)*360/Math.PI,d=Math.atan(l/a.zoom)*360/Math.PI;this.camera.fov=dv(u,d,a.aim)+a.fovKick*.8,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),Q.uEye.value.copy(this.camera.position),Q.uPixel.value=2*Math.tan(this.camera.fov*Math.PI/360)/this.post.target.height,f5.uniforms.uInv.value.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse),this.stage.update(i,this.camera),this.actors.update(i,e,t,this.camera.position),this.fx.update(e,i),this.poseHand(i,e,t),this.slow=pv(this.slow,+(i.state===`crate`||i.state===`socket`),e,9),this.speed=pv(this.speed,G((a.speed-10.5)/14,0,1)*(1-a.aim),e,6),r.uSpeed.value=this.speed,r.uSlow.value=this.slow,r.uLow.value=a.health<a.maxHealth*.3?(.55+.45*Math.sin(t*5))*(1-a.health/(a.maxHealth*.3)):0,r.uHurt.value.set(this.hurtDir?.[0]??0,this.hurtDir?.[1]??0,this.hurtAmount*.8,+!!this.hurtDir),this.gl.setRenderTarget(this.post.target),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(this.stage.scene,this.camera),this.post.render(this.gl)}poseHand(e,t,n){let r=e.weapon,i=e.player,a=this.sway,o=Math.min(1,t*10),s=1+i.tier*.5,c=i.yaw-a.yaw;c=Math.atan2(Math.sin(c),Math.cos(c)),a.x+=(G(c*.5,-.06,.06)*s-a.x)*o,a.y+=(G((i.pitch-a.pitch)*.5,-.05,.05)*s-a.y)*o,a.yaw=i.yaw,a.pitch=i.pitch;let l=1-i.aim*.85,u=i.bobAmount*l*.012*s,d=r.loc.x-r.kick,f=r.loc.y+Math.sin(i.bob*2)*u-i.landDip*.4-a.y*l,p=r.loc.z+Math.sin(i.bob)*u-a.x*l,m=this.gunView.group;i9.makeTranslation(d,f,p).multiply(a9.makeRotationFromQuaternion(o9.set(...r.rot))),i9.multiply(a9.makeRotationZ(r.kick*1.6)).multiply(a9.makeScale(r.scale,r.scale,r.scale)).multiply(a9.makeTranslation(-r.center.x,-r.center.y,-r.center.z)),m.matrix.multiplyMatrices(l7,i9),m.visible=!r.scoped&&(e.state!==`ended`||!e.summary),this.gunView.update(t,{hideStack:r.hideStack,socket:e.state===`socket`?e.sockets[e.hoverSocket]??null:null,time:n});let h=this.handMat.uniforms;h.uClear.value=+(i.aim>.6&&!r.inspecting),h.uHandProj.value.copy(this.handCam.projectionMatrix),h.uHandWorld.value.setFromMatrix4(this.camera.matrixWorld),h.uEye0.value.copy(this.camera.position),h.uHandZ.value.copy(this.camera.matrixWorldInverse)}fromHand(e){let t=this.at.set(e.x,e.y,e.z).applyMatrix4(this.camera.matrixWorldInverse),n=Math.tan(this.camera.fov*Math.PI/360)/Math.tan(T7*Math.PI/360);return t.z>-.3?null:(t.x*=n,t.y*=n,t.applyMatrix4(this.camera.matrixWorld))}at=new R;setMood(e){if(this.mood===e)return;this.mood=e;let t=n9[e];Q.uFog.value.set(t.fog),f5.uniforms.uTop.value.set(t.top),Q.uSunTint.value.set(t.sun).multiplyScalar(1.08),Q.uShade.value.set(t.shade).multiplyScalar(2.6)}},i9=new B,a9=new B,o9=new Cn,s9=400,c9=260,l9=class{gl;post=null;out;scene=new ta;cam=new wf(24,s9/c9,.01,20);mesh=new oc(void 0,o5());cache=new Map;constructor(e){this.gl=e;let t=new oc(new Eo().setAttribute(`position`,new fo([-1,-1,0,3,-1,0,-1,3,0],3)),new Cu({glslVersion:wt,depthTest:!1,depthWrite:!1,vertexShader:`void main() { gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:`precision highp float; layout(location = 0) out vec4 a; layout(location = 1) out vec4 b; void main() { vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / 11.0; float d = step(length(fract(q) - 0.5), 0.34 * (1.0 - gl_FragCoord.y / 330.0)); a = vec4(mix(vec3(0.30, 0.33, 0.36), vec3(0.24, 0.265, 0.29), d), 0.0); b = vec4(0.0); }`}));t.frustumCulled=this.mesh.frustumCulled=!1,t.renderOrder=-1,this.scene.add(t,this.mesh)}get(e){let t=this.cache.get(e);if(t)return t;this.post||(this.post=new f7(4),this.post.resize(s9,c9),this.post.final.uniforms.uWidth.value=1.5,this.out=new hr(s9,c9,{depthBuffer:!1}));let n=Ex(e),r=n.boundingBox,i=r.getCenter(new R),a=r.getSize(new R).length()/2/Math.sin(this.cam.fov*Math.PI/360)*.92;this.mesh.geometry=n,this.cam.position.set(i.x+a*.42,i.y+a*.34,i.z+a*.84),this.cam.lookAt(i),this.cam.updateMatrixWorld();let o={on:Q.uShadowOn.value,px:Q.uPx.value,fog:Q.uFogRange.value.clone(),eye:Q.uEye.value.clone(),sun:Q.uSun.value.clone(),tint:Q.uSunTint.value.clone(),shade:Q.uShade.value.clone()};Q.uShadowOn.value=0,Q.uPx.value=.8,Q.uFogRange.value.set(400,900),Q.uEye.value.copy(this.cam.position),Q.uSun.value.set(.25,.75,.6).normalize(),Q.uSunTint.value.set(1.12,1.05,.95),Q.uShade.value.set(.5,.5,.62),this.gl.setRenderTarget(this.post.target),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(this.scene,this.cam),this.post.render(this.gl,this.out);let s=new Uint8Array(s9*c9*4),c=document.createElement(`canvas`),l=c.getContext(`2d`),u=l.createImageData(s9,c9);this.gl.readRenderTargetPixels(this.out,0,0,s9,c9,s),this.gl.setRenderTarget(null);for(let e=0;e<c9;e++)u.data.set(s.subarray((259-e)*s9*4,(c9-e)*s9*4),e*s9*4);c.width=s9,c.height=c9,l.putImageData(u,0,0),Q.uShadowOn.value=o.on,Q.uPx.value=o.px,Q.uFogRange.value.copy(o.fog),Q.uEye.value.copy(o.eye),Q.uSun.value.copy(o.sun),Q.uSunTint.value.copy(o.tint),Q.uShade.value.copy(o.shade);let d=c.toDataURL(`image/jpeg`,.88);return this.cache.set(e,d),d}};function $(e,t,...n){let[r,...i]=e.split(`.`),a=document.createElement(r);if(i.length&&(a.className=i.join(` `)),t instanceof Node||typeof t!=`object`||!t)n.unshift(t);else for(let[e,n]of Object.entries(t))e===`class`?a.className+=` ${n}`:e.startsWith(`on`)?a.addEventListener(e.slice(2),n):n!==void 0&&n!==!1&&a.setAttribute(e,n===!0?``:String(n));for(let e of n)e!=null&&e!==!1&&a.append(typeof e==`number`?String(e):e);return a}var u9=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,d9=[``,`I`,`II`,`III`],f9={damage:`damage`,fireRate:`fire rate`,magSize:`rounds`,reloadTime:`reload time`,spread:`spread`,projSpeed:`reach and speed`,critChance:`crit chance`,ricochets:`ricochets`,splits:`fragments`,zoom:`zoom`,aimTime:`aim time`,pellets:`pellets`,pierce:`pierce`,recoil:`recoil`,critMult:`crit damage`},p9=e=>{let t=e.pct??e.flat??0,n=t>0?`+`:`-`,r=Math.abs(t);return`${n}${e.pct!==void 0||e.stat===`critChance`||e.stat===`zoom`?`${Math.round(r*100)}%`:e.stat===`aimTime`||e.stat===`reloadTime`?`${+r.toFixed(2)} s`:+r.toFixed(1)}`};function m9(e,t){let n=[];for(let r of e.mods){let e=d4(r,t-1),i=d4(r,t);p9(e)!==p9(i)&&n.push(`${p9(e)} becomes ${p9(i)} ${f9[r.stat]}`)}for(let t of e.up)n.push(`${p9(t)} ${f9[t.stat]}`);e.mk&&n.push(e.mk),!n.length&&e.bulk<0&&n.push(`lighter still`);let r=n.join(`, `);return r?r[0].toUpperCase()+r.slice(1):`Counts once more on its path`}function h9(e,t,n=1){let r=[],i={...e.tagCounts};for(let e of t)i[e]+=n;for(let n of t){let t=Ey(e.tagCounts[n]),a=Ey(i[n]);a>t&&r.push({text:`${n} ${d9[a]}: ${e2[n].steps[a-1]}`,color:oy[n].color})}for(let t of r2)!e.hybrids.has(t.name)&&t.tags.every(e=>i[e]>=3)&&r.push({text:`${t.name}: ${t.desc}`,color:t.color});return r}function g9(e,t){let n=Ty.find(e=>e>t);return n?{at:n,text:e2[e].steps[Ty.indexOf(n)]}:null}var _9={Precision:`<circle cx="12" cy="12" r="6.6" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M12 1v6M12 17v6M1 12h6M17 12h6" stroke="currentColor" stroke-width="2.8"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/>`,Auto:`<path d="M2 4l6 8-6 8M9 4l6 8-6 8M16 4l6 8-6 8" fill="none" stroke="currentColor" stroke-width="3.2"/>`,Split:`<path d="M2 12h7M9 12l9-7M9 12h11M9 12l9 7" stroke="currentColor" stroke-width="2.8" fill="none"/><path d="M15 1.6l7 .4-3.4 6zM18 8.4l6 3.6-6 3.6zM15 22.4l7-.4-3.4-6z" fill="currentColor"/>`,Bounce:`<path d="M2 4l6 14 5-10 5 7" fill="none" stroke="currentColor" stroke-width="2.8"/><circle cx="20" cy="17" r="3.4" fill="currentColor"/><path d="M2 22h20" stroke="currentColor" stroke-width="2.4"/>`,Junk:`<path fill-rule="evenodd" fill="currentColor" d="M10.0 3.9L10.0 0.6L14.0 0.6L14.0 3.9L16.3 4.9L18.7 2.5L21.5 5.3L19.1 7.7L20.1 10.0L23.4 10.0L23.4 14.0L20.1 14.0L19.1 16.3L21.5 18.7L18.7 21.5L16.3 19.1L14.0 20.1L14.0 23.4L10.0 23.4L10.0 20.1L7.7 19.1L5.3 21.5L2.5 18.7L4.9 16.3L3.9 14.0L0.6 14.0L0.6 10.0L3.9 10.0L4.9 7.7L2.5 5.3L5.3 2.5L7.7 4.9zM12 7.8a4.2 4.2 0 100 8.4a4.2 4.2 0 000-8.4z"/>`,Fire:`<path d="M13 1c1 5 7 7 7 13.5A8 8 0 0112 23a8 8 0 01-8-8c0-4 2.5-5.5 3.5-9 1.8.8 2.7 2.3 2.9 4C12.5 8 13.5 5 13 1zm-1 12c-1 2-3 2.6-3 5a3 3 0 006 0c0-2.2-2-3-3-5z" fill="currentColor" fill-rule="evenodd"/>`,Boom:`<path d="M12 0l2.6 6.2L20 2.4l-1 6.6 5 1.5-4.6 3.6L23 20l-6.5-.6L15 24l-3.6-4.4L6.5 23l-.2-5.6L0 17l4.4-4L1 7.5l6 .2L7.5 2l3 4z" fill="currentColor"/>`,Shock:`<path d="M14.5 0L3 13.5h6.5L7 24l14-15h-7z" fill="currentColor"/>`};function v9(e,t=``){let n=$(`i`,{class:`pi ${t}`,style:`color:${oy[e].color}`});return n.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${_9[e]}</svg>`,n}var y9=(e,t)=>$(`span.pipsrow`,{style:`--c:${oy[e].color}`},...Ty.map(e=>$(`i`,{class:t>=e?`on`:``}))),b9=[{keys:[`W`,`A`,`S`,`D`],text:`Move. Hold a direction and look around with the mouse.`,touch:`Left thumb moves, right thumb looks`,done:e=>Math.hypot(e.player.pos.x-e.stage.start.x,e.player.pos.z-e.stage.start.z)>5},{keys:[`F`],text:`Open the green Supply Crate ahead. The first one is free.`,touch:`Walk to the crate ahead and tap Open`,lights:`use`,done:e=>e.weapon.gun.parts.length>e.startParts||e.kills>8},{keys:[`Left click`],text:`Shoot whatever comes at you. Heads hurt more. Right click aims.`,touch:()=>s2.autoFire?`Point at enemies. The gun fires itself`:`Point at enemies and hold Fire`,done:e=>e.kills>=3},{keys:[`Shift`],text:`Dash. It recharges by itself.`,touch:`Tap Dash to dodge`,lights:`dash`,done:e=>e.player.dashes<e.player.maxDashes,skipAfter:25},{keys:[`Space`,`Space`],text:`Jump, then jump again in the air.`,touch:`Tap Jump, then again in the air`,lights:`jump`,done:e=>!e.player.grounded&&e.player.pos.y>e.world.floorAt(e.player.pos.x,e.player.pos.z)+1.7,skipAfter:25},{keys:[`C`],text:`Slide at speed. Jump out of a slide to keep the speed.`,touch:`Hold Slide while running`,lights:`slide`,done:e=>e.player.sliding,skipAfter:25},{keys:[],text:`Enemies drop scrap. Spend it at the crates under the beams to bolt on more parts.`,touch:`Spend scrap at the crates under the beams`,done:e=>e.weapon.gun.parts.length>=e.startParts+2||e.lift!==`idle`},{keys:[`Tab`],text:`Coloured beams are crates packed for one path. Parts on the same path add up to bonuses. Open Pathways to pick one to aim for.`,touch:`Pause and open Pathways to pick a build`,lights:`pause`,done:e=>!!X.aim||Object.values(e.weapon.gun.stats.path).some(e=>e>1),skipAfter:20},{keys:[],text:`Run along the curved walls to wall-run. Space kicks off.`,touch:`Jump at a curved wall to run along it`,done:e=>e.player.wallTotal>.4,skipAfter:30},{keys:[],text:`Test Intensity climbs with time. When the gun feels ready, find the tall yellow beam and start the test.`,touch:`Gun ready? Go to the tall yellow beam`,done:e=>e.lift!==`idle`}],x9=5,S9=22,C9=class{root=$(`div.note.off`);i=0;age=0;shown=0;pause=0;active=!1;reset(e){this.active=e,this.i=Math.min(X.lesson,b9.length-1),this.age=this.shown=0,this.pause=1,this.hide()}update(e,t,n){if(!this.active||e.showcase||e.state!==`play`){this.hide();return}if(this.pause>0){(this.pause-=t)<=0&&this.render();return}let r=b9[this.i],i=document.body.classList.contains(`touching`);n||(this.shown+=t),this.root.classList.toggle(`off`,i&&(n||this.shown%S9>x9)),i&&r.lights?document.body.dataset.light=r.lights:delete document.body.dataset.light,this.age+=t,(r.done(e,this.age)||r.skipAfter&&this.age>r.skipAfter)&&(this.i++,this.age=this.shown=0,this.pause=.7,this.hide(),this.i>=b9.length&&(this.active=!1,X.tutorial=!0,this.i=0),X.lesson=this.i,d2())}hide(){this.root.classList.add(`off`),delete document.body.dataset.light}render(){let e=b9[this.i],t=document.body.classList.contains(`touching`);this.root.replaceChildren(...t?[]:e.keys.map(e=>$(`kbd`,e)),$(`span`,t?typeof e.touch==`string`?e.touch:e.touch():e.text))}},w9=`#15130f`,T9=176,E9=46,eS=4,tS=[[176,190,50,255],[70,150,140,255],[255,120,20,255]],nS=class{set;last;constructor(e){this.set=e}to(e){e!==this.last&&(this.last=e,this.set(e))}},rS=e=>new nS(t=>{e.textContent=t}),iS=e=>new nS(t=>{e.style.transform=`scaleX(${t})`}),aS=e=>new nS(t=>{e.classList.toggle(`off`,!t)}),oS=class{root=$(`div.hud`);tutorial=new C9;canvas=$(`canvas.overlay`);map=$(`canvas.map`,{width:352,height:352});mapStatic=document.createElement(`canvas`);mapVersion=-1;mapAge=9;f={};banners=$(`div.banners`);top;queue=[];live=[];tags=$(`div.tags`);mods=$(`div.rigmods`);dashes=$(`div.dashes`);segs=[];constructor(){let e=this.f,t=(t,n,r)=>{let i=$(t);return i.className=n,e[r]=rS(i),i},n=$(`i.needle`);e.needle=new nS(e=>{n.style.left=`${e*100}%`}),this.segs=db.map(e=>$(`span`,e));let r=$(`i`),i=$(`div.test.off`,t(`div`,`test-title`,`testTitle`),$(`div.bar.lift`,r),t(`div`,`warn`,`testWarn`));e.test=iS(r),e.testOn=aS(i);let a=$(`i`),o=$(`div.boss.off`,$(`div.boss-name`,`THE INSPECTOR`),$(`div.bar.bossbar`,a));e.boss=iS(a),e.bossOn=aS(o);let s=this.top=$(`div.top`,$(`div.plate`,t(`span`,``,`stage`),t(`b`,`clock`,`time`),t(`span`,``,`kills`)),$(`div.gauge`,{title:`Test Intensity`},...this.segs,n),i,o,this.banners),c=$(`div.left`,$(`div.scrap`,t(`b`,``,`scrap`),$(`span`,`SCRAP`)),t(`div`,`tokens`,`tokens`),t(`div`,`goal`,`goal`)),l=$(`div.mapbox`,this.map);e.map=aS(l);let u=$(`div.right`,l,this.mods),d=$(`i`),f=$(`i.lag`),p=$(`i.shield`);e.hp=iS(d),e.lag=iS(f),e.shield=iS(p);let m=$(`div.you`,this.tags,this.dashes,$(`div.bar.hp`,f,d,p,t(`b`,``,`hpText`)),t(`div`,`speed`,`speed`)),h=$(`i`);e.bulk=iS(h);let g=t(`span`,`gren`,`grenade`),_=t(`div`,`next`,`next`),v=$(`div.gun`,t(`div`,`gunname`,`name`),$(`div.ammo`,t(`b`,``,`ammo`),t(`span`,``,`mag`)),t(`div`,`gunstats`,`stats`),_,g,$(`div.bulk`,$(`div.bar.bulkbar`,h),t(`span`,``,`tier`)));e.reload=new nS(e=>{v.classList.toggle(`reloading`,e)});let y=$(`div.prompt.off`,$(`kbd`,`F`),t(`span`,``,`prompt`),t(`b`,``,`cost`));e.promptOn=aS(y),e.afford=new nS(e=>{y.classList.toggle(`poor`,!e)}),e.picking=new nS(e=>{this.root.classList.toggle(`picking`,e)});let b=$(`div.fps`);e.fps=rS(b),this.root.append(this.canvas,s,c,u,m,v,y,this.tutorial.root,b),this.dashes.append($(`i`))}resize(){let e=Math.min(devicePixelRatio,1.5);this.canvas.width=innerWidth*e,this.canvas.height=innerHeight*e}reset(){this.queue=[];for(let e of this.live)e.e.remove();this.live=[],this.mapVersion=-1,this.tutorial.reset(!X.tutorial)}banner(e,t=`#f4efe2`,n=2.5){this.queue.some(t=>t.text===e)||this.live.some(t=>t.e.textContent===e&&t.left>n*.5)||(this.queue.push({text:e,color:t,time:n}),this.queue.length>5&&this.queue.shift())}lagHp=1;lastTags=``;lastMods=``;lastDash=``;update(e,t,n,r){let i=this.f,a=e.player,o=e.weapon,s=o.gun.stats;i.stage.to(e.showcase?`OVERKILL MODE ${e.stageNum}`:`STAGE ${e.stageNum}`),i.time.to(u9(e.time)),i.kills.to(`${e.kills} KILL${e.kills===1?``:`S`}`);let c=e.intensity;i.needle.to(Math.round(G(c/6,0,.995)*1e3)/1e3),this.segs.forEach((e,t)=>e.classList.toggle(`on`,Math.min(5,Math.floor(c))===t)),i.scrap.to(String(e.scrap)),i.tokens.to(e.rerolls?`${e.rerolls} reroll${e.rerolls>1?`s`:``}`:``);let l=e.stage.lift,u=Math.hypot(l.x-a.pos.x,l.z-a.pos.z);i.goal.to(e.lift===`charging`?`Hold the zone. ${e.boss&&!e.boss.dead?`Beat the Inspector.`:``}`:e.lift===`ready`?e.stageNum>=3?`Final Assembly, or ride on`:`Step onto the Exit Lift`:`Exit Lift ${Math.round(u)} m`),i.testOn.to(e.lift!==`idle`),i.test.to(Math.round(e.liftCharge*200)/200),i.testTitle.to(e.lift===`ready`?`CERTIFIED`:`CERTIFICATION TEST ${Math.floor(e.liftCharge*100)}%`),i.testWarn.to(e.lift===`charging`&&u>ab.radius?`Outside the zone: the lift stopped charging`:e.lift===`charging`&&e.liftCharge>=1?`Beat the Inspector to unlock the lift`:``),i.bossOn.to(!!e.boss&&!e.boss.dead),e.boss&&i.boss.to(Math.max(0,Math.round(e.boss.hp/e.boss.maxHp*200)/200));let d=G(a.health/a.maxHealth,0,1);this.lagHp=d>this.lagHp?d:Math.max(d,this.lagHp-t*.5),i.hp.to(Math.round(d*200)/200),i.lag.to(Math.round(this.lagHp*200)/200),i.shield.to(Math.round(G(a.shield/a.maxHealth,0,1)*200)/200),i.hpText.to(`${Math.max(0,Math.ceil(a.health))}${a.shield>=1?` +${Math.round(a.shield)}`:``}`),i.speed.to(`${a.speed.toFixed(0)} m/s`);let f=`${a.dashes}/${a.maxDashes}/${Math.round(a.dashCharge*20)}`;if(f!==this.lastDash){for(this.lastDash=f;this.dashes.children.length<a.maxDashes;)this.dashes.append($(`i`));[...this.dashes.children].forEach((e,t)=>e.style.setProperty(`--v`,String(t<a.dashes?1:t===a.dashes?a.dashCharge:0)))}let p=o.reloading&&s.flags.has(`beltFeed`);i.ammo.to(p?`HOT`:String(o.ammo)),i.mag.to(p?``:`/ ${s.magSize}`),i.reload.to(o.reloading),i.name.to(o.gun.name),i.stats.to([`${(s.damage*s.damageMult).toFixed(+(s.damage*s.damageMult<9.5))}${s.pellets>1?` x${s.pellets}`:``} dmg`,`${o.rate.toFixed(1)}/s`,s.barrels>1&&`${s.barrels} barrels`,`${Math.round(s.critChance*100)}% crit`,s.ricochets&&`${s.ricochets} bounce`,s.splits&&`${s.splits} split`,s.chain&&`${s.chain} arc${s.chain>1?`s`:``}`,o.streak>1&&s.route===`Autorifle`&&`streak +${Math.min(30,o.streak*2)}%`].filter(Boolean).join(`  `)),i.grenade.to(s.flags.has(`grenade`)?o.grenadeCd>0?`Grenade ${Math.ceil(o.grenadeCd)}`:`Grenade: Q`:``);let m=e.effects,h=s.route===`Junk Cannon`?`Next: ${o.hopper.slice(0,3).map(e=>e.name).join(`, `)}`:``;i.next.to([h,s.flags.has(`dynamo`)&&(m.charge>=1?`LIGHTNING READY`:`Dynamo ${Math.floor(m.charge*10)*10}%`),s.path.Auto>=2&&o.wind>.05&&`Wound up +${Math.round(o.wind*10)*5}%`,m.spin>0&&`Flywheel x${m.spin}`].filter(Boolean).join(`   `)),i.bulk.to(Math.round(G(s.bulk/100,0,1)*100)/100),i.tier.to(`${cy[s.tier].name}  ${s.bulk} bulk`);let g=e.prompt();i.promptOn.to(!!g),g&&(i.prompt.to(g.text),i.cost.to(g.cost>0?`${g.cost} scrap`:g.cost===0&&e.focus?.free?`free`:``),i.afford.to(g.afford)),i.fps.to(s2.showFps?`${r.toFixed(0)} fps`:``),i.picking.to(e.state!==`play`),this.updateTags(e),this.updateMods(e),this.updateBanners(t);let _=document.body.classList.contains(`touching`),v=_?this.top:this.root;this.tutorial.root.parentElement!==v&&v.append(this.tutorial.root),this.tutorial.update(e,t,_&&(this.live.length>0||this.queue.length>0)),this.draw(e,n),i.map.to(s2.minimap),s2.minimap&&(this.mapAge+=t)>.033&&(this.mapAge=0,this.drawMap(e))}updateTags(e){let t=e.weapon.gun,n=e.goal,r=`${t.version}/${n}`;if(r===this.lastTags)return;this.lastTags=r;let i=[],a=e=>$(`div.tag`,{class:t.stats.path[e]?`lit`:``,style:`--c:${oy[e].color}`},v9(e),$(`b`,`${t.tagCounts[e]}`),t.stats.path[e]?$(`span`,d9[t.stats.path[e]]):null),o=[t.stats.routeSet&&[`${t.stats.route} set`,`#ffc21a`],t.firingSquad&&[`Firing Squad`,`#5dff7a`],t.daisyChain&&[`Daisy Chain`,`#5dff7a`],...r2.map(e=>t.hybrids.has(e.name)&&[e.name,e.color])].filter(e=>!!e);o.length&&i.push($(`div.singles`,...o.map(([e,t])=>$(`div.tag.lit`,{style:`--c:${t}`},$(`b`,e)))));let s=sy.filter(e=>e!==n&&t.tagCounts[e]).sort((e,n)=>t.tagCounts[n]-t.tagCounts[e]);if(s.length&&i.push($(`div.singles`,...s.map(a))),n){let e=t.tagCounts[n],r=g9(n,e);i.push($(`div.tag.lit.aimed`,{style:`--c:${oy[n].color}`},v9(n),$(`b`,n),y9(n,e),$(`span`,r?`${e}/${r.at}: ${r.text}`:`${e}, maxed`)))}this.tags.replaceChildren(...i)}updateMods(e){let t=e.player.mods.join();t!==this.lastMods&&(this.lastMods=t,this.mods.replaceChildren(...sv.flatMap((t,n)=>e.player.mods[n]?[$(`div.mod`,{title:`${t.name}: ${t.effect}`,style:`--c:${ov[t.rarity]}`},$(`img`,{src:lv(t.name),alt:t.name}),e.player.mods[n]>1&&$(`b`,`${e.player.mods[n]}`))]:[])))}updateBanners(e){for(let t of this.live)t.left-=e,t.left<.25&&t.e.classList.add(`out`),t.left<0&&t.e.remove();this.live=this.live.filter(e=>e.left>0);let t=document.body.classList.contains(`touching`);if(this.live.length<(t?1:2)&&this.queue.length){let e=this.queue.shift(),[n,...r]=e.text.split(/: | - /),i=$(`div.banner`,{style:`--c:${e.color}`},$(`b`,n),r.length>0&&$(`span`,r.join(`: `)));this.banners.append(i),this.live.push({e:i,left:t?Math.min(e.time,2.4):e.time})}}draw(e,t){let n=this.canvas,r=n.getContext(`2d`),i=n.width/innerWidth,a=innerWidth,o=innerHeight,s=a/2,c=o/2,l=e.player,u=e.weapon;if(r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,a,o),e.state===`ended`)return;r.lineCap=`butt`;let d=(e,t,n=2,i=3)=>{r.beginPath(),e(),r.strokeStyle=w9,r.lineWidth=n+i,r.stroke(),r.strokeStyle=t,r.lineWidth=n,r.stroke()};for(let n of e.enemies.list){let e=Math.hypot(n.pos.x-l.pos.x,n.pos.z-l.pos.z);if(!n.boss&&e<60&&(n.sinceHit<3||n.elite)&&n.hp<n.maxHp+ +!!n.elite){let i=t(n.pos.x,n.pos.y+n.height+.35,n.pos.z);if(i.front){let t=G(n.scale*520/e,26,90),a=G(60/e,4,7);r.fillStyle=w9,r.fillRect(i.x-t/2-2,i.y-a-2,t+4,a+4),r.fillStyle=n.elite?`#ffb300`:`#d23a22`,r.fillRect(i.x-t/2,i.y-a,t*G(n.hp/n.maxHp,0,1),a),n.elite&&e<30&&(r.font=`700 13px "Barlow Condensed"`,r.textAlign=`center`,r.lineWidth=3,r.strokeStyle=w9,r.strokeText(`ELITE`,i.x,i.y-a-6),r.fillText(`ELITE`,i.x,i.y-a-6))}}if(n.threatening&&e<45){let e=t(n.pos.x,n.pos.y+n.height/2,n.pos.z);if(!e.front||e.x<0||e.x>a||e.y<0||e.y>o){let e=l.forward,t=l.right,i=n.pos.x-l.pos.x,u=n.pos.z-l.pos.z,d=Math.atan2(i*t.x+u*t.z,i*e.x+u*e.z),f=Math.min(a,o)*.32;r.save(),r.translate(s+Math.sin(d)*f,c-Math.cos(d)*f),r.rotate(d),r.beginPath(),r.moveTo(0,-13),r.lineTo(11,9),r.lineTo(0,3),r.lineTo(-11,9),r.closePath(),r.fillStyle=`#ff4a26`,r.strokeStyle=w9,r.lineWidth=3,r.stroke(),r.fill(),r.restore()}}}if(e.liftFound||e.time>60){let n=e.stage.lift,i=t(n.x,n.y+4,n.z);if(i.front&&i.x>0&&i.x<a){let e=G(i.y,90,o-60);r.save(),r.translate(i.x,e),r.rotate(Math.PI/4),r.fillStyle=`#ffc21a`,r.strokeStyle=w9,r.lineWidth=3,r.strokeRect(-6,-6,12,12),r.fillRect(-6,-6,12,12),r.restore()}}if(e.state!==`play`)return;if(u.scoped){let e=o*.43;r.fillStyle=w9,r.beginPath(),r.rect(0,0,a,o),r.arc(s,c,e,0,Math.PI*2,!0),r.fill(),r.lineWidth=10,r.strokeStyle=`#4d535b`,r.beginPath(),r.arc(s,c,e+5,0,7),r.stroke(),r.lineWidth=2,r.strokeStyle=w9,r.beginPath();for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]])r.moveTo(s+t*14,c+n*14),r.lineTo(s+t*e,c+n*e);for(let t=1;t<6;t++)r.moveTo(s-8,c+t*e*.14),r.lineTo(s+8,c+t*e*.14);r.stroke()}let f=Math.tan(s2.fov*Math.PI/360)/(16/9),p=4+G(Math.tan(u.spread*Math.PI/180)/f*(o/2)*(1+l.aim*(l.zoom-1)),0,120),m=l.aim;if(m<.7)for(let[e,t]of[[1,0],[-1,0],[0,1],[0,-1]])d(()=>{r.moveTo(s+e*p,c+t*p),r.lineTo(s+e*(p+8),c+t*(p+8))},`#fffaf0`,2.5);if(r.beginPath(),r.arc(s,c,2.6,0,7),r.fillStyle=w9,r.fill(),r.beginPath(),r.arc(s,c,1.6,0,7),r.fillStyle=m>.7?`#ff3a1a`:`#fffaf0`,r.fill(),u.reloading?d(()=>r.arc(s,c,24,-Math.PI/2,-Math.PI/2+Math.PI*2*G(u.reloadProgress,0,1)),`#ffc21a`,3):u.ammo===0&&(r.font=`700 18px "Barlow Condensed"`,r.textAlign=`center`,r.fillStyle=`#ff6a4a`,r.strokeStyle=w9,r.lineWidth=4,r.strokeText(`R to reload`,s,c+48),r.fillText(`R to reload`,s,c+48)),e.hitMarker>0){let t=9+e.hitMarker*40,n=t+8;for(let[i,a]of[[1,1],[-1,1],[1,-1],[-1,-1]])d(()=>{r.moveTo(s+i*t,c+a*t),r.lineTo(s+i*n,c+a*n)},e.hitCrit?`#ff5a3a`:`#ffffff`,e.hitCrit?4:2.5)}}drawMap(e){if(this.mapVersion!==e.stageVersion){this.mapVersion=e.stageVersion;let t=this.mapStatic,n=Math.round(u3*2*eS),r=e.stage;t.width=t.height=n+40;let i=t.getContext(`2d`);i.fillStyle=w9,i.fillRect(0,0,n+40,n+40);let a=Math.round(u3),o=document.createElement(`canvas`),s=o.getContext(`2d`),c=s.createImageData(a,a);o.width=o.height=a;for(let e=0,t=0;e<a;e++)for(let n=0;n<a;n++,t+=4){let i=n*2-a+1,o=e*2-a+1,s=r.molten(i,o)>0;if(!s&&!r.inside(i,o,0))continue;let l=74+7*Math.round(r.terrain.at(i,o)/1.4);c.data.set(s?tS[r.theme%3]:[l,l*.92,l*.78,255],t)}s.putImageData(c,0,0),i.drawImage(o,20,20,n,n);for(let t of[...e.world.solids].filter(t=>!t.wall&&t.y1>e.world.floorAt(t.cx,t.cz)+.4).sort((e,t)=>e.y1-t.y1)){i.save(),i.translate((t.cx+u3)*eS+20,(t.cz+u3)*eS+20),i.rotate(Math.atan2(t.sin,t.cos));let n=Math.min(1,(t.y1-e.world.floorAt(t.cx,t.cz))/9);i.fillStyle=t.kind===`ramp`?`#d0a030`:`hsl(38 ${20+n*20}% ${42+n*34}%)`,i.fillRect(-t.hx*eS,-t.hz*eS,t.hx*2*eS,t.hz*2*eS),i.restore()}}let t=this.map.getContext(`2d`),n=e.player,r=T9,i=r/E9;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,352,352),t.save(),t.beginPath(),t.arc(r,r,171,0,7),t.fillStyle=w9,t.fill(),t.clip(),t.translate(r,r),t.rotate(-n.yaw-Math.PI/2),t.scale(i,i),t.drawImage(this.mapStatic,-u3-n.pos.x-20/eS,-u3-n.pos.z-20/eS,this.mapStatic.width/eS,this.mapStatic.height/eS),e.lift===`charging`&&(t.beginPath(),t.arc(e.stage.lift.x-n.pos.x,e.stage.lift.z-n.pos.z,ab.radius,0,7),t.strokeStyle=`#ffc21a`,t.lineWidth=.8,t.stroke());let a=(e,n,r,i,a=!1)=>{let o=Math.hypot(e,n),s=E9*.9;if(o>s){if(!a)return;e*=s/o,n*=s/o}t.beginPath(),t.arc(e,n,r+.5,0,7),t.fillStyle=w9,t.fill(),t.beginPath(),t.arc(e,n,r,0,7),t.fillStyle=i,t.fill()};for(let t of e.things)!t.used&&t.kind!==`Lift`&&a(t.pos.x-n.pos.x,t.pos.z-n.pos.z,t.brand&&t.brand===e.goal?2.1:1.5,mb(t).color,t.free||t.kind===`Final`);for(let t of e.enemies.list)a(t.pos.x-n.pos.x,t.pos.z-n.pos.z,t.boss?2.6:t.elite?1.9:1.3,t.elite?`#ffb300`:`#ff3a1e`,t.boss);a(e.stage.lift.x-n.pos.x,e.stage.lift.z-n.pos.z,2.4,`#ffc21a`,!0),t.restore(),t.beginPath(),t.moveTo(r,163),t.lineTo(185,185),t.lineTo(r,180),t.lineTo(167,185),t.closePath(),t.lineWidth=5,t.strokeStyle=w9,t.stroke(),t.fillStyle=`#fffaf0`,t.fill(),t.beginPath(),t.arc(r,r,171,0,7),t.lineWidth=8,t.strokeStyle=w9,t.stroke()}},sS=[`Bulk is a feature. Collapse is also a feature.`,`Please do not bolt the toaster to the toaster.`,`Reminder: the gun is not a hat. Please stop testing whether the gun is a hat.`,`Scrap is currency. Currency is scrap. Accounting is on fire.`,`Test subjects who return all parts receive a sticker. No test subject has received a sticker.`,`The Inspector is not angry. The Inspector is disappointed. And armed.`],cS=[[`W A S D`,`Move`],[`Mouse`,`Look`],[`Left click`,`Fire`],[`Right click`,`Aim`],[`R`,`Reload`],[`Space`,`Jump, again in the air, or off a wall`],[`Shift`,`Dash`],[`C`,`Crouch, or slide at speed`],[`F`,`Open and use things`],[`Q or middle click`,`Alt-fire (grenades)`],[`Hold G`,`Look at your gun`],[`Tab`,`Pathways: see how far along you are, or aim for another`],[`Esc`,`Pause`]],lS=[[`Left thumb`,`Move`],[`Right thumb`,`Look`],[`Fire`,`Shoot, and drag to keep aiming. The gun also fires by itself when it is on target.`],[`Aim`,`Aim down the sights, tap again to stop`],[`Jump`,`Jump, again in the air, or off a wall`],[`Dash`,`Dash`],[`Slide`,`Hold to crouch, or to slide at speed`],[`Open`,`Appears next to things you can use`],[`Grenade`,`Appears once you have a grenade tube`]],uS=()=>document.body.classList.contains(`touching`),dS=[...sy.flatMap(e=>Ty.map((t,n)=>({key:`set:${e}:${n+1}`,name:`${e} ${d9[n+1]}`,desc:e2[e].steps[n],hint:`Reach ${t} on the ${e} path`,color:oy[e].color}))),...r2.map(e=>({key:`hybrid:${e.name}`,name:e.name,desc:e.desc,hint:`${e.tags[0]} meets ${e.tags[1]}, 3 of each`,color:e.color})),...ay.map(e=>({key:`routeset:${e}`,name:`${e} set`,desc:py[e],hint:`Fit two ${e} parts`,color:`#ffc21a`})),{key:`FiringSquad`,name:`Firing Squad`,desc:`Many barrels fire in sequence`,hint:`Too many barrels`,color:`#5dff7a`},{key:`DaisyChain`,name:`Daisy Chain`,desc:`Empty every mag, then one reload refills all and fires a free volley`,hint:`Magazines on magazines`,color:`#ffc21a`}],fS=e=>e>1?$(`span.stars`,{title:c4[e],"aria-label":c4[e]},`★`.repeat(e-1)):null,pS=e=>{let t=e.stats;return`${(t.damage*t.damageMult).toFixed(+(t.damage<10))}${t.pellets>1?` x${t.pellets}`:``}`},mS=class{host;thumbs;root=$(`div.menus`);open=null;lot=0;viewing=`Fire`;constructor(e,t){this.host=e,this.thumbs=t}show(e,...t){this.open=e,this.root.className=`menus open ${e}`,this.root.replaceChildren(...t)}close(){this.open=null,this.root.className=`menus`,this.root.replaceChildren()}button(e,t,n=``){return $(`button`,{class:n,onclick:()=>{this.host.click(),t()}},e)}title(){this.host.offset(.55);let e=this.host,t=X.blueprint.split(`:`).pop(),n=T4(),r=()=>this.bench();e.build(n,null);let i=[X.heat?`Heat ${X.heat}`:``,t?`Blueprint: ${t}`:``].filter(Boolean).join(`  /  `);this.show(`title`,$(`div.brand`,$(`h1`,`OVERKILL`),$(`p.strap`,`Start with a bare gun. Bolt on far too much.`)),$(`nav.main`,this.button(`Start run`,()=>e.play(!1),`go`),this.button(`Overkill mode`,()=>this.overkill(),`hot`),$(`p.hint`,`Overkill mode hands you a finished monster of a gun right away. Pick which one.`),$(`div.row`,this.button(`Pathways`,()=>this.paths(()=>this.title())),this.button(`Starting build`,r)),$(`div.row`,this.button(`Workshop`,()=>this.workshop()),this.button(`How to play`,()=>this.help(()=>this.title()))),$(`div.row.links`,this.button(`Settings`,()=>this.settings(()=>this.title()),`plain`),this.button(`Catalog`,()=>this.catalog(),`plain`),this.button(`Records`,()=>this.stats(),`plain`),$(`span.wallet`,$(`b`,`${X.credit}`),` credit`))),$(`p.lot`,`LOT: ${sS[this.lot++%sS.length]}`),$(`section.mybuild`,$(`h2`,`You start with`),$(`p.gunname`,n.name),$(`div.kit`,...n.parts.map(e=>{let t=Y[e.def];return $(`figure`,{title:t.desc,style:`--c:${oy[t.tags[0]].color}`},$(`img`,{src:this.thumbs.get(t.mesh),alt:``}),$(`figcaption`,t.name,fS(e.mark)))}),n.parts.length?null:$(`p`,`A bare pistol. Every crate shows an extra card while you keep it.`)),this.gunLine(n),this.aimLine(()=>this.paths(()=>this.title())),i?$(`p.about`,i):null,$(`div.row`,this.button(`Change it (${y4()-b4(n)} of ${y4()} points free)`,r))))}panel(e,t,...n){this.host.offset(.95),this.show(`panelled`,$(`section.panel`,$(`header`,$(`h2`,e),this.button(`Back`,t,`back`)),...n.filter(e=>!!e)))}reframe(){let e=T4();E4(e),this.host.build(e,null)}gunLine(e){let t=e.stats;return $(`p.facts`,...[`${pS(e)} damage`,`${t.fireRate.toFixed(1)} shots/s`,`${t.magSize} ${t.route===`Torch`?`fuel`:t.route===`Arc Welder`?`charge`:`rounds`}`,t.barrels>1?`${t.barrels} barrels`:``,t.ricochets?`${t.ricochets} bounce`:``,`${Math.round(t.critChance*100)}% crit`,`${t.bulk} bulk`].filter(Boolean).map(e=>$(`span`,e)))}bench(e=T4(),t=0){let n=y4(),r=b4(e),i=$(`div.list.sockets`),a=t=>{t(),E4(e),this.bench(e,i.scrollTop)};this.host.build(e,null);for(let t of e3(e)){let o=`--d:${t.depth}`,s={onmouseenter:()=>this.host.build(e,t.part<0?t:null),onmouseleave:()=>this.host.build(e,null)};if(t.part<0){i.append($(`button.slot.empty`,{...s,style:o,onclick:()=>{this.host.click(),this.pickPart(e,t)}},$(`span.type`,t.type),$(`b`,`Add a part`)));continue}let c=e.def(t.part),l=e.parts[t.part].mark;i.append($(`div.slot`,{...s,style:`${o};--c:${oy[c.tags[0]].color}`},$(`img`,{src:this.thumbs.get(c.mesh),alt:``}),$(`div`,$(`span.type`,t.type),$(`b`,c.name,fS(l)),$(`p`,c.desc)),$(`span.pts`,`${v4(c)*l}`),$(`button`,{class:`up`,disabled:l>=3||r+v4(c)>n,title:l>=3?`As good as it gets`:`${c4[l+1]} for ${v4(c)} more: ${m9(c,l+1)}`,onclick:()=>{this.host.click(),a(()=>e.upgrade(t.part))}},l>=3?`Max`:c4[l+1]),this.button(`Swap`,()=>this.pickPart(e,t)),this.button(`Remove`,()=>a(()=>e.remove(t.part)))))}let o=[`Pistol`,...ay].map(t=>{let i=e.stats.route===t,o=C4(t),s=t!==`Pistol`&&e.stats.route===`Pistol`&&r+h4.frame>n;return $(`button`,{class:`tab ${i?`on`:``}`,disabled:!o||s&&!i,title:o?t===`Pistol`?`Costs nothing`:`Costs ${h4.frame} build points`:`Unlock it in the Workshop for ${_2.find(e=>e.route===t).cost} credit`,onclick:()=>{this.host.click(),a(()=>{for(let n=e.parts.length-1;n>=0;n--)e.parts[n]&&e.def(n).slot!==`Receiver`&&e.def(n).route&&e.def(n).route!==t&&e.remove(n);e.setRoute(t)})}},t)});this.panel(`Starting build`,()=>this.title(),$(`p.gunname`,e.name),$(`div.points`,$(`div.pips`,...Array.from({length:n},(e,t)=>$(`i`,{class:t<r?`on`:``}))),$(`b`,`${n-r}`),$(`span`,`of ${n} build points free`)),this.gunLine(e),$(`div.tabs.frames`,...o,$(`span.count`,`Conversion: ${h4.frame} points`)),i,$(`p.about`,`Finish a run for ${h4.perRun} more points, or win one for ${h4.perRun+h4.perWin}, up to ${h4.max}. A bigger start makes the yard tougher from the first second: Test Intensity begins at ${(r*g4*100).toFixed(0)}% of a level.`),$(`div.row`,this.button(`Start run`,()=>this.host.play(!1),`go`),this.button(`Follow a path`,()=>this.paths(()=>this.bench())),this.button(`Surprise me`,()=>a(()=>{for(;e.parts.length&&e.def(e.parts.length-1).slot!==`Receiver`;)e.remove(e.parts.length-1);t3(e)})),this.button(`Strip it`,()=>a(()=>{for(let t=e.parts.length-1;t>=0;t--)e.parts[t]&&e.def(t).slot!==`Receiver`&&e.remove(t)})))),i.scrollTop=t}pickPart(e,t){let n=y4()-b4(e)+(t.part>=0?v4(e.def(t.part))*e.parts[t.part].mark:0),r=$(`div.grid.choose`);this.host.build(e,t.part<0?t:null);let i=Y.map((e,t)=>({d:e,i:t})).filter(({d:n})=>n.slot===t.type&&(!n.route||n.route===e.stats.route)),a={yes:0,find:1,workshop:2};for(let{d:o,i:s}of i.sort((e,t)=>a[S4(e.d)]-a[S4(t.d)]||v4(e.d)-v4(t.d))){let i=S4(o),a=v4(o),c=a>n,l=t.part>=0&&e.parts[t.part].def===s;r.append($(`button.tile`,{class:`${i===`yes`?``:`unknown`} ${l?`here`:``}`,disabled:i!==`yes`||c||l,style:`--c:${oy[o.tags[0]].color}`,onclick:()=>{this.host.click(),t.part>=0?e.swap(t.part,s):e.install(s,t),E4(e),this.bench(e)}},$(`img`,{src:this.thumbs.get(o.mesh),alt:``}),$(`b`,o.name),$(`p`,i===`find`?`Find it in a run first`:i===`workshop`?`Unlock it in the Workshop for ${o.price} credit`:l?`Fitted now`:o.desc),$(`span.pts`,{class:c&&i===`yes`?`over`:``},`${a} point${a>1?`s`:``}`)))}this.panel(`${t.type} part`,()=>this.bench(e),$(`p.about`,`${n} point${n===1?``:`s`} to spend here.`),r)}workshop(e=`Parts`,t=0){let n=[`Parts`,`Rig Mods`,`Frames`,`Blueprints`,`Heat`].map(t=>this.button(t,()=>this.workshop(t),t===e?`tab on`:`tab`)),r={Parts:`Unlocked parts join every supply crate from your next run on.`,"Rig Mods":`Unlocked Rig Mods can drop from lockers and crates.`,Frames:`Begin a run already converted. Pick one as your starting frame.`,Blueprints:`A blueprint is guaranteed in your first crate or locker. Pick one to bring.`,Heat:`Harder rules, one on top of the other. Win at your highest Heat to open the next.`}[e],i=$(`div.list`),a=()=>this.workshop(e,i.scrollTop);if(e===`Heat`)for(let e=0;e<=5;e++){let t=e>x2();i.append($(`div.item`,{class:`${t?`locked`:``} ${X.heat===e?`on`:``}`,style:`--c:#ff5a3a`},$(`div`,$(`b`,`Heat ${e}`),$(`p`,t?`Win a run at Heat ${e-1} to unlock`:b2[e])),t?null:this.button(X.heat===e?`Selected`:`Select`,()=>{X.heat=e,d2(),a()},X.heat===e?`on`:``)))}else{let t=t=>{if(e===`Frames`){let e=t.key.slice(6),n=X.frame===e;return this.button(n?`Equipped`:`Equip`,()=>{X.frame=n?`Pistol`:e,this.reframe(),a()},n?`on`:``)}if(e===`Blueprints`){let e=t.key.slice(10),n=X.blueprint===e;return this.button(n?`Packed`:`Pack`,()=>{X.blueprint=n?``:e,d2(),a()},n?`on`:``)}return $(`span.owned`,`Unlocked`)};e===`Frames`&&i.append($(`div.item`,{style:`--c:#f4efe2`,class:X.frame===`Pistol`?`on`:``},$(`div`,$(`b`,`Test Frame`),$(`p`,`The bare pistol. Every crate shows an extra card while you keep it.`)),this.button(X.frame===`Pistol`?`Equipped`:`Equip`,()=>{X.frame=`Pistol`,this.reframe(),a()},X.frame===`Pistol`?`on`:``)));for(let n of v2(e)){let e=p2(n.key),r=X.credit<n.cost,o=Y.find(e=>e.name===n.name),s=sv.find(e=>e.name===n.name),c=o?this.thumbs.get(o.mesh):s?lv(s.name):null;i.append($(`div.item`,{style:`--c:${n.color}`,class:e?`own`:``},c&&$(`img`,{src:c,alt:``,class:s?`icon`:``}),$(`div`,$(`b`,n.name),$(`p`,n.desc)),e?t(n):$(`button`,{class:r?`poor`:`buy`,disabled:r,onclick:()=>{y2(n)&&(this.host.click(),a())}},`${n.cost}`)))}}this.panel(`Workshop`,()=>this.title(),$(`div.credit`,$(`b`,`${X.credit}`),$(`span`,`Parts Credit`)),$(`div.tabs`,...n),$(`p.about`,r),i),i.scrollTop=t}catalog(e=`Parts`){let t=[`Parts`,`Rig Mods`,`Synergies`].map(t=>this.button(t,()=>this.catalog(t),t===e?`tab on`:`tab`)),n=e=>X.seen.includes(e),r=$(`div.grid`),i=0,a=0,o=(e,t,n,o,s,c=!1)=>{a++,e&&i++,r.append($(`div.tile`,{class:e?``:`unknown`,style:`--c:${o}`},s&&$(`img`,{src:s,alt:``,class:c?`icon`:``}),$(`b`,e?t:`???`),$(`p`,n)))};if(e===`Parts`)for(let e of Y){let t=n(`Part:${e.name}`);o(t,e.name,t?e.desc:m2(e)?`Not found yet`:`Unlock it in the Workshop`,oy[e.tags[0]].color,this.thumbs.get(e.mesh))}if(e===`Rig Mods`)for(let e of sv){let t=n(`Mod:${e.name}`);o(t,e.name,t?e.effect:h2(e)?`Not found yet`:`Unlock it in the Workshop`,ov[e.rarity],lv(e.name),!0)}if(e===`Synergies`)for(let e of dS){let t=n(`Synergy:${e.key}`);o(t,e.name,t?e.desc:e.hint,e.color)}this.panel(`Catalog`,()=>this.title(),$(`div.tabs`,...t,$(`span.count`,`${i} of ${a} found`)),r)}stats(){let e=[[`Runs`,`${X.runs}`],[`Wins`,`${X.wins}`],[`Best stage`,`${X.bestStage}`],[`Longest run`,u9(X.bestTime)],[`Kills`,`${X.kills}`],[`Most kills in a run`,`${X.mostKills}`],[`Highest Heat won`,X.heatCleared<0?`none`:`${X.heatCleared}`]],t=[[`FirstCertification`,`Pass a Certification Test`,`Kinetic Hoop`],[`ReachStage3`,`Reach stage 3`,`Lucky Coin`],[`WallRun10`,`Wall-run for 10 s in one run`,`Hard Light Wings`],[`Kills500`,`500 kills in one run`,`Second Wind`]],n=this.button(`Erase progress`,()=>{n.replaceWith($(`span.sure`,`Erase all credit, unlocks and records? `,this.button(`Erase`,()=>{f2(),this.host.build(T4(),null),this.stats()},`danger`),this.button(`Keep`,()=>this.stats())))},`plain`);this.panel(`Records`,()=>this.title(),$(`dl.stats`,...e.flatMap(([e,t])=>[$(`dt`,e),$(`dd`,t)])),$(`h3`,`Milestones`),$(`div.list.short`,...t.map(([e,t,n])=>$(`div.item`,{class:X.milestones.includes(e)?`own`:``,style:`--c:#ffc21a`},$(`div`,$(`b`,t),$(`p`,`Unlocks ${n}`)),$(`span.owned`,X.milestones.includes(e)?`Done`:``)))),$(`p`,n))}help(e){this.panel(`How to play`,e,$(`p.lead`,`Open crates, bolt parts onto your gun, then bolt parts onto those parts. Find the Exit Lift, survive the Certification Test, and ride on to a harder yard. After three stages you can finish at Final Assembly and win.`),$(`dl.keys`,...(uS()?lS:cS).flatMap(([e,t])=>[$(`dt`,$(`kbd`,e)),$(`dd`,t)])),$(`p`,`Every part belongs to a path such as Fire or Bounce. Two points on a path switch on a bonus, four a better one, and seven a wild one. Parts can also gain levels, and each level is one more point. Aim for a path and crates lean that way.`),$(`p`,`Bulk makes you slower, but at 100 the gun hits harder and its recoil can throw you into the air.`),this.button(`Show the introduction again next run`,()=>{X.tutorial=!1,X.lesson=0,d2(),e()},`plain`))}settings(e){let t=s2,n=()=>{c2(),this.host.settingsChanged()},r=(e,r,i,a,o,s,c=``)=>{let l=$(`output`,s(t[r])),u=$(`input`,{type:`range`,min:i,max:a,step:o,value:t[r],"aria-label":e,oninput:()=>{t[r]=Number(u.value),l.textContent=s(t[r]),n()}});return $(`label.set`,$(`span`,e,c?$(`small`,c):null),u,l)},i=(e,r)=>{let i=$(`input`,{type:`checkbox`,onchange:()=>{t[r]=i.checked,n()}});return i.checked=t[r],$(`label.set`,$(`span`,e),i)},a=e=>`${Math.round(e*100)}%`,o=e=>e.toFixed(2),s=$(`select`,{onchange:()=>{t.quality=s.value,n()}},...[`auto`,`low`,`medium`,`high`].map(e=>$(`option`,{value:e,selected:t.quality===e},e[0].toUpperCase()+e.slice(1))));this.panel(`Settings`,e,$(`div.sets`,...uS()?[r(`Look speed`,`touchLook`,.4,2.5,.05,o),i(`Fire by itself when on target`,`autoFire`),i(`Aim assist`,`aimAssist`),i(`Invert look`,`invertY`)]:[r(`Mouse sensitivity`,`sensitivity`,.1,6,.05,o,`Same scale as Counter-Strike and Apex`),r(`Aiming sensitivity`,`zoomRatio`,.3,2,.05,o),i(`Invert mouse`,`invertY`)],r(`Field of view`,`fov`,75,115,1,e=>`${e}°`),r(`Volume`,`master`,0,1,.05,a),r(`Music`,`music`,0,1,.05,a),r(`Effects`,`sfx`,0,1,.05,a),$(`label.set`,$(`span`,`Picture quality`,$(`small`,`Auto adjusts to your computer`)),s),r(`Ink outlines`,`outline`,.4,2,.1,a),r(`Halftone dots`,`halftone`,0,1,.1,a),r(`Screen shake`,`shake`,0,1,.1,a),i(`Minimap`,`minimap`),i(`Damage numbers`,`damageNumbers`),i(`Show frame rate`,`showFps`)),$(`div.row`,this.button(`Full screen`,()=>this.host.fullscreen()),this.button(`Reset to defaults`,()=>{Object.assign(t,o2),n(),this.settings(e)},`plain`)))}pause(e){let t=e.weapon.gun.stats;this.show(`paused`,$(`section.sheet`,$(`h2`,`Paused`),$(`p.gunname`,e.weapon.gun.name),$(`p`,`${e.weapon.gun.parts.length} parts, ${t.bulk} bulk, ${cy[t.tier].name.toLowerCase()}`),this.button(`Resume`,()=>this.host.resume(),`go`),this.button(`Pathways`,()=>this.paths(()=>this.pause(e),e)),this.button(`How to play`,()=>this.help(()=>this.pause(e))),this.button(`Settings`,()=>this.settings(()=>this.pause(e))),this.button(`Full screen`,()=>this.host.fullscreen()),this.button(`Quit to the workshop`,()=>this.host.quit(),`plain`)))}clickToPlay(){this.show(`resume`,$(`button.big`,{onclick:()=>this.host.resume()},uS()?`Tap to play`:`Click to play`,uS()?null:$(`small`,`The mouse aims. Esc lets it go.`)))}crate(e,t,n,r){let i=e.cards.map((n,r)=>this.card(e,n,r,t)),a=e.rerolls>0,o=a||e.scrap>=e.rerollCost,s=e.fork?`Conversion Bench`:e.bigCrate?`Big Crate`:e.brand?mb({kind:`Crate`,brand:e.brand}).name:`Supply Crate`;this.show(`crate`,$(`div.pick-head`,$(`h2`,e.brand&&v9(e.brand),s),$(`p`,e.fork?`Turn the pistol into something else, or keep it.`:e.picks?`Take another for ${e.anotherCost} scrap, or leave it. You have ${e.scrap}.`:`Bolt on one part.`),this.aimLine(()=>this.paths(()=>this.crate(e,t,n,r),e),e)),$(`div.cards`,...i),$(`div.pick-foot`,$(`span`,uS()?`Tap a card. The yard keeps moving, slowly.`:`Click a card, or press its number. The yard keeps moving, slowly.`),e.picks?$(`button.go`,{onclick:r},$(`kbd`,`F`),`Leave the rest`):$(`button`,{class:o?``:`poor`,disabled:!o,onclick:n},$(`kbd`,`R`),a?`Reroll (${e.rerolls} left)`:`Reroll for ${e.rerollCost} scrap`)))}card(e,t,n,r){let i={onclick:()=>r(n)},a=$(`kbd`,`${n+1}`),o=e.weapon.gun;if(t.type===`skip`)return $(`button.card`,{...i,style:`--c:#f4efe2`},a,$(`div.art`,$(`img`,{src:this.thumbs.get(`SM_Pistol_Base`),alt:``})),$(`h3`,`Keep the pistol`),$(`p`,`Stay with the Test Frame. Every crate from now on offers an extra card.`));if(t.type===`mod`){let n=sv[t.mod],r=e.player.mods[t.mod];return $(`button.card.modcard`,{...i,style:`--c:${ov[n.rarity]}`},a,$(`div.art`,$(`img`,{src:lv(n.name),alt:``})),$(`h3`,n.name),$(`p.kind`,`${n.rarity} Rig Mod`),$(`p`,n.effect),n.tag?this.chips([n.tag],e.goal):null,$(`p.foot`,r?`You have ${r}. They stack.`:`Worn by you, not the gun. Stacks.`))}let s=Y[t.def],c=t.type===`mark`,l=o.upgradable(t.def)[0],u=o.freeSlots(s.slot).length,d=h9(o,s.tags).slice(0,2).map(e=>$(`p.combo`,{style:`--c:${e.color}`},e.text)),f=c?o.parts[l].mark+1:1,p=s.convertTo?``:c?`Improves the one on your gun`:u?`${u} free socket${u===1?``:`s`}${l===void 0?``:`, or improve yours`}`:`No free socket: takes another ${s.slot.toLowerCase()} part's place`;return $(`button.card`,{...i,class:c?`upcard`:``,style:`--c:${oy[s.tags[0]].color}`},a,$(`div.art`,$(`img`,{src:this.thumbs.get(s.mesh),alt:``}),c&&$(`span.mk`,c4[f])),$(`h3`,s.name,c&&fS(f)),$(`p.kind`,s.convertTo?`Converts the gun to ${/^[AEIOU]/.test(s.convertTo)?`an`:`a`} ${s.convertTo}`:c?`Upgrade`:`${s.slot}${s.route?`, ${s.route} only`:``}`),$(`p`,c?m9(s,f):s.desc),this.chips(s.tags,e.goal,c?void 0:`${s.bulk>0?`+`:``}${s.bulk} bulk`),...d,$(`p.foot`,p))}chips(e,t,n){return $(`div.chips`,...e.map(e=>$(`span`,{class:e===t?`goal`:``,style:`--c:${oy[e].color}`},v9(e),e)),n&&$(`span.bulk`,n))}sockets(e,t,n,r){let i=e.weapon.gun,a=e.picked<0,o=a?null:Y[e.picked],s=(r,s)=>{let c=r.part>=0?i.def(r.part):null,l=r.part>=0?i.parts[r.part].mark:1,u={onclick:()=>t(s),onmouseenter:()=>n(s),onfocus:()=>n(s),style:`--c:${oy[(c??o).tags[0]].color}`},d=s<9?$(`kbd`,`${s+1}`):null;if(r.use===`free`)return $(`button`,u,d,$(`span`,r.path));if(r.use===`mark`)return $(`button.fit`,u,d,$(`img`,{src:this.thumbs.get(c.mesh),alt:``}),$(`span`,$(`b`,a?c.name:`Improve ${c.name}`,fS(l+1)),$(`small`,m9(c,l+1)),...h9(i,c.tags).slice(0,1).map(e=>$(`small.combo`,{style:`--c:${e.color}`},e.text))));let f=i.lost(r.part,e.picked);return $(`button.fit`,u,d,$(`img`,{src:this.thumbs.get(c.mesh),alt:``}),$(`span`,$(`b`,`In place of ${c.name}`,fS(l)),$(`small`,f.length?`Also takes off ${f.join(`, `)}`:r.path)))},c=(t,n)=>{let r=e.sockets.flatMap((e,n)=>e.use===t?[s(e,n)]:[]);return r.length?[n&&!a?$(`h3`,n):null,...r]:[]};this.show(`socket`,$(`section.sheet`,$(`h2`,a?`Upgrade Bench`:`Bolt ${o.name} onto`),$(`p`,a?`Pick a part to improve. It gets stronger, heavier and counts once more on its path.`:uS()?`Tap a place for it.`:`Point at a place to see it glow on the gun.`),$(`div.list`,...c(`free`,``),...c(`mark`,`Or melt it into its twin`),...c(`replace`,e.sockets.some(e=>e.use!==`replace`)?`Or swap something out for scrap`:`No free socket. Swap something out for scrap`)),e.canBack?this.button(`Back to the crate`,r,`plain`):null))}aimLine(e,t){let n=t?t.goal:X.aim,r=t&&n?t.weapon.gun.tagCounts[n]:0,i=t&&n?g9(n,r):null;return $(`p.aimline`,n?v9(n):null,$(`span`,n?[`Aiming for ${n}`,t?` ${r}`:``].join(``):`No path chosen. Crates follow your weapon.`),i&&$(`small`,`at ${i.at}: ${i.text}`),t?.showcase?null:this.button(n?`Change`:`Choose a path`,e,`plain`))}paths(e,t,n=(t?t.goal:X.aim)||this.viewing){this.viewing=n;let r=e2[n],i=oy[n].color,a=t?.weapon.gun,o=a?.tagCounts[n]??0,s=X.aim===n,c=(r=n)=>this.paths(e,t,r),l=sy.map(e=>$(`button`,{class:`ptab ${e===n?`on`:``}`,style:`--c:${oy[e].color}`,"aria-label":`${e} path`,onclick:()=>{this.host.click(),c(e)}},v9(e),$(`span`,e),a?y9(e,a.tagCounts[e]):null,X.aim===e?$(`em`,`Aim`):null)),u=Y.map((e,t)=>({d:e,i:t})).filter(({d:e})=>e.tags.includes(n)&&e.slot!==`Receiver`&&(!e.route||e.route===r.weapon)),d=({d:e,i:t})=>{let n=a?.parts.filter(e=>e.def===t)??[],r=m2(e);return $(`div.tile.small`,{class:r?``:`unknown`,style:`--c:${i}`},$(`img`,{src:this.thumbs.get(e.mesh),alt:``}),$(`b`,e.name,n.length?fS(Math.max(...n.map(e=>e.mark))):null),$(`p`,r?e.desc:`Workshop, ${e.price} credit`),$(`small.type`,`${e.slot}${e.route?`, ${e.route} only`:``}${n.length?`, on your gun`:``}`))},f=t?null:this.button(`Build me a ${n} start`,()=>{let e=n3(n);E4(e),X.aim=n,d2(),this.host.build(e,null),this.bench(e)});this.host.offset(.95),this.show(`panelled`,$(`section.panel.wide`,$(`header`,$(`h2`,`Pathways`),this.button(`Back`,e,`back`)),$(`p.about`,`Every part is a point on its path, and every level it gains is another. Aim for a path: some crates in each yard are packed for it, every other crate has a card for it, and the Conversion Bench has its weapon.`),$(`div.ptabs`,...l),$(`div.path`,{style:`--c:${i}`},$(`div.path-top`,$(`img`,{src:this.thumbs.get(Y[Sy(r.weapon)].mesh),alt:``}),$(`div`,$(`h3`,v9(n),`${n}`,a?$(`small`,`${o} point${o===1?``:`s`}`):null),$(`p.pitch`,r.pitch),$(`p`,`Its weapon is the ${r.weapon}. ${Y[Sy(r.weapon)].desc}`),t?.showcase?null:$(`div.row`,this.button(s?`You are aiming for this`:`Aim for ${n}`,()=>{let e=s?``:n;t?t.aimFor(e):(X.aim=e,d2()),c()},s?`on`:`go`),f))),$(`ol.ladder`,...r.steps.map((e,t)=>$(`li`,{class:o>=Ty[t]?`on`:``},$(`b`,`${Ty[t]}`),$(`span`,e)))),$(`h3`,`Hybrids`),$(`div.hybrids`,...r2.filter(e=>e.tags.includes(n)).map(e=>{let t=e.tags.find(e=>e!==n);return $(`div`,{class:a?.hybrids.has(e.name)?`on`:``,style:`--c:${e.color}`},v9(t),$(`span`,$(`b`,e.name),` 3 ${n} and 3 ${t}. ${e.desc}.`))})),$(`h3`,`Parts on this path`),$(`div.grid.parts`,...u.map(d)))))}overkill(){let e=e=>{this.host.click(),this.host.play(!0,e)};this.panel(`Overkill mode`,()=>this.title(),$(`p.about`,`A finished gun, a hard yard, and no Parts Credit. Pick a path to see where it can end up.`),this.button(`Surprise me`,()=>e(),`go`),$(`div.grid.monsters`,...sy.map(t=>$(`button.tile`,{style:`--c:${oy[t].color}`,onclick:()=>e(t)},$(`img`,{src:this.thumbs.get(Y[Sy(e2[t].weapon)].mesh),alt:``}),$(`b`,v9(t),`${t}`),$(`p`,`${e2[t].weapon}. ${e2[t].pitch}`)))))}end(e){let t=e.summary,n=e.weapon,r=n.gun.stats,i=$(`p.finalname`,n.gun.name);this.show(`ended`,$(`section.sheet`,{class:t.won?`won`:`lost`},$(`h2`,t.won?`Test complete`:`Test subject terminated`),$(`p.lot`,t.won?`LOT: Configuration not approved. Proceeding anyway.`:`LOT: Please return your gun to the nearest bin.`),i,$(`dl.stats`,...[[`Stage`,`${e.stageNum}`],[`Time`,u9(e.time)],[`Kills`,`${e.kills}`],[`Damage`,Math.round(e.damageDealt).toLocaleString(`en`)],[`Parts`,`${n.gun.parts.length}`],[`Bulk`,`${r.bulk} (${cy[r.tier].name.toLowerCase()})`]].flatMap(([e,t])=>[$(`dt`,e),$(`dd`,t)])),$(`div.reached`,...sy.filter(e=>r.path[e]>0).sort((e,t)=>n.gun.tagCounts[t]-n.gun.tagCounts[e]).slice(0,5).map(e=>$(`span`,{style:`--c:${oy[e].color}`},v9(e),`${e} ${d9[r.path[e]]}`)),...[...n.gun.hybrids].slice(0,4).map(e=>$(`span`,{style:`--c:#ffd23a`},e))),t.showcase?$(`p`,`Overkill mode does not earn Parts Credit. A normal run does.`):$(`div.earned`,...t.lines.map(([e,t])=>$(`p`,$(`span`,e),$(`b`,`+${t}`))),$(`p.total`,$(`span`,`Parts Credit`),$(`b`,`+${t.total}`))),t.showcase?null:$(`p.combo`,{style:`--c:#5dff7a`},t.points?`+${t.points} build points for your starting build: ${y4()} in all`:`Your starting build has all ${y4()} points`),t.heatUnlocked?$(`p.combo`,{style:`--c:#ff5a3a`},`Heat ${t.heatUnlocked} unlocked`):null,$(`div.row`,this.button(`Again`,()=>this.host.play(t.showcase,e.path),`go`),t.showcase?this.button(`Another build`,()=>{this.host.quit(),this.overkill()}):null,t.showcase?null:this.button(`Change your start`,()=>{this.host.quit(),this.bench()}),this.button(t.showcase?`Main menu`:`Workshop`,()=>{this.host.quit(),t.showcase||this.workshop()}))))}},hS=58,gS=class{input;root=$(`div.touch.off`);move={x:0,y:0};onPause=()=>{};stick=$(`i.stick`,$(`i`));knob=this.stick.firstElementChild;stickId=-1;origin={x:0,y:0};use;nade;aim;constructor(e){this.input=e;let t=$(`div.zone.left-zone`,this.stick),n=$(`div.zone.right-zone`);t.addEventListener(`pointerdown`,e=>{this.stickId>=0||(e.preventDefault(),t.setPointerCapture(e.pointerId),this.stickId=e.pointerId,this.origin={x:e.clientX,y:e.clientY},this.stick.style.left=`${e.clientX}px`,this.stick.style.top=`${e.clientY}px`,this.stick.classList.add(`on`))}),t.addEventListener(`pointermove`,e=>{if(e.pointerId!==this.stickId)return;let t=e.clientX-this.origin.x,n=e.clientY-this.origin.y,r=Math.hypot(t,n);r>hS&&(this.origin.x+=t*(1-hS/r),this.origin.y+=n*(1-hS/r),this.stick.style.left=`${this.origin.x}px`,this.stick.style.top=`${this.origin.y}px`,t*=hS/r,n*=hS/r),this.knob.style.transform=`translate(${t}px, ${n}px)`,this.move=r<9?{x:0,y:0}:{x:t/hS,y:-n/hS}});let r=e=>{e.pointerId===this.stickId&&this.letGo()};t.addEventListener(`pointerup`,r),t.addEventListener(`pointercancel`,r),this.looks(n);let i=(t,n,r,i=!1)=>{let a=$(`button`,{class:`tb ${t}`,"aria-label":n},n);this.looks(a),a.addEventListener(`pointerdown`,()=>{a.classList.add(`down`),e.press(r),i||e.release(r)});for(let t of[`pointerup`,`pointercancel`])a.addEventListener(t,()=>{a.classList.remove(`down`),i&&e.release(r)});return a};this.aim=$(`button`,{class:`tb aim`,"aria-label":`Aim`},`Aim`),this.looks(this.aim),this.aim.addEventListener(`pointerdown`,()=>{e.held.has(`aim`)?e.release(`aim`):e.press(`aim`)}),this.use=i(`use off`,`Open`,`interact`),this.nade=i(`nade off`,`Grenade`,`alt`);let a=$(`button`,{class:`tb pause`,"aria-label":`Pause`},`II`);a.addEventListener(`click`,()=>this.onPause()),this.root.append(t,n,i(`fire`,`Fire`,`fire`,!0),i(`jump`,`Jump`,`jump`,!0),i(`dash`,`Dash`,`dash`),i(`slide`,`Slide`,`crouch`,!0),i(`reload`,`Reload`,`reload`),this.aim,this.nade,this.use,a),this.root.addEventListener(`contextmenu`,e=>e.preventDefault()),this.root.addEventListener(`touchstart`,e=>{e.cancelable&&!e.target.classList.contains(`pause`)&&e.preventDefault()},{passive:!1})}looks(e){let t=-1,n=0,r=0;e.addEventListener(`pointerdown`,i=>{t>=0||(i.preventDefault(),e.setPointerCapture(i.pointerId),t=i.pointerId,n=i.clientX,r=i.clientY)}),e.addEventListener(`pointermove`,e=>{e.pointerId===t&&(this.input.swipe(e.clientX-n,e.clientY-r),n=e.clientX,r=e.clientY)});let i=e=>{e.pointerId===t&&(t=-1)};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i)}letGo(){this.stickId=-1,this.move={x:0,y:0},this.knob.style.transform=``,this.stick.classList.remove(`on`)}update(e,t){let n=this.input.touch&&t&&!!e;this.root.classList.toggle(`off`,!n),!n||!e?this.stickId>=0&&this.letGo():(this.use.classList.toggle(`off`,!e.focus||!e.prompt()),this.nade.classList.toggle(`off`,!e.weapon.gun.stats.flags.has(`grenade`)),this.aim.classList.toggle(`down`,this.input.held.has(`aim`)))}},_S=e=>document.getElementById(e),vS=class{input;audio=new w2;hud=new oS;menus;touch;renderer;game=null;paused=!1;time=0;last=0;shown=`play`;endDelay=0;fps=60;hitStop=0;lastStop=-1;v=new R;out={sound:(e,t,n,r)=>{this.audio.play(e,t,n,r),e===`kill`&&this.game&&this.time-this.lastStop>.25&&(this.hitStop=Math.max(this.hitStop,.018),this.lastStop=this.time)},fx:(e,t,n)=>{let r=e===`muzzle`||e===`casing`?this.renderer.fromHand(t):t;r&&this.renderer.fx.spawn(e,r,n)},number:(e,t,n)=>{s2.damageNumbers&&this.renderer.fx.number(e,t,n)},banner:(e,t,n)=>this.hud.banner(e,t,n),shake:(e,t)=>{this.renderer.shake(e,t),e>=.9&&!t&&(this.hitStop=.09)},hurt:e=>this.renderer.hurt(e)};constructor(){let e=_S(`view`),t=new hb({...this.out});this.renderer=new r9(e,t.weapon.gun),this.input=new e4(e),this.menus=new mS({play:(e,t)=>this.play(e,t),resume:()=>this.resume(),quit:()=>this.quit(),click:()=>{this.audio.unlock(),this.audio.play(`ui`)},settingsChanged:()=>{this.audio.volumes(),this.renderer.applyQuality()},fullscreen:()=>{this.input.fullscreen(document.documentElement)},build:(e,t)=>{this.renderer.hub.show(e),this.renderer.hub.socket=t},offset:e=>{this.renderer.hub.offset=e}},new l9(this.renderer.gl)),this.touch=new gS(this.input),this.touch.onPause=()=>this.pause(),document.body.append(this.hud.root,this.touch.root,$(`div.turn`,`Turn your phone sideways for the full view`),this.menus.root),this.hud.root.classList.add(`off`),this.input.onPress=e=>this.press(e),this.input.onRelease=e=>{let t=this.game;t&&(e===`fire`&&(t.weapon.trigger=!1),e===`inspect`&&(t.weapon.inspecting=!1))},this.input.onDigit=e=>{this.game?.state===`crate`?this.choose(e-1):this.game?.state===`socket`&&this.chooseSocket(e-1)},this.input.onLockLost=()=>{this.game?.state===`play`&&this.pause()},addEventListener(`keydown`,e=>{let t=this.game;e.code===`KeyR`&&t?.state===`crate`&&!this.paused&&this.reroll(),e.code===`KeyF`&&t?.state===`crate`&&t.picks&&(t.leaveCrate(),this.sync(!0)),e.code===`Escape`&&t?.canBack&&this.back(),t&&t.state===`play`&&!e.repeat&&(e.code===`Tab`?(e.preventDefault(),this.paused?this.resume():(this.pause(),this.menus.paths(()=>this.resume(),t))):(e.code===`KeyP`||e.code===`Escape`&&!this.input.locked)&&(e.preventDefault(),this.paused?this.resume():this.pause()))}),addEventListener(`resize`,()=>{this.renderer.resize(),this.hud.resize()}),document.addEventListener(`visibilitychange`,()=>{this.audio.suspend(document.hidden),document.hidden&&this.game?.state===`play`&&this.pause()}),this.hud.resize(),this.menus.title()}play(e,t){this.audio.unlock(),this.input.touch&&this.input.immerse(document.documentElement);let n=this.game=new hb(this.out);this.hud.reset(),this.hud.root.classList.remove(`off`),n.start({showcase:e,path:t}),this.renderer.setGame(n),this.shown=`play`,this.endDelay=0,this.menus.close(),this.resume()}pause(){!this.paused&&this.game&&(this.paused=!0,this.input.enabled=!1,this.input.clear(),this.input.unlock(),this.menus.pause(this.game))}resume(){this.paused=!1,this.menus.close(),this.audio.unlock(),this.input.enabled=!0,_S(`view`).focus(),this.input.lock().then(e=>{!e&&this.game?.state===`play`&&(this.paused=!0,this.input.enabled=!1,this.menus.clickToPlay())})}quit(){this.game=null,this.paused=!1,this.input.enabled=!1,this.input.unlock(),this.hud.root.classList.add(`off`),this.menus.title()}press(e){let t=this.game;if(t&&t.state===`play`&&!this.paused)switch(e){case`fire`:t.weapon.trigger=!0;break;case`jump`:t.player.jumpPressed();break;case`dash`:t.player.dash();break;case`reload`:t.weapon.reload();break;case`alt`:t.weapon.altFire();break;case`interact`:t.interact();break;case`inspect`:t.weapon.inspecting=!0}}choose(e){this.game?.chooseCard(e),this.sync(!0)}back(){this.game?.back(),this.sync(!0)}chooseSocket(e){this.game?.chooseSocket(e),this.sync(!0)}reroll(){this.game?.reroll()&&this.sync(!0)}sync(e=!1){let t=this.game;if(!t||t.state===this.shown&&!e)return;let n=this.shown;this.shown=t.state,t.state===`play`?n!==`play`&&this.resume():(this.input.enabled=!1,this.input.clear(),this.input.unlock(),t.state===`crate`?this.menus.crate(t,e=>this.choose(e),()=>this.reroll(),()=>{t.leaveCrate(),this.sync(!0)}):t.state===`socket`?this.menus.sockets(t,e=>this.chooseSocket(e),e=>{t.hoverSocket=e},()=>this.back()):this.endDelay=t.summary?.won?.6:1.3)}frame=e=>{requestAnimationFrame(this.frame);let t=e-this.last;this.last=e,t>0&&(this.fps+=(1e3/t-this.fps)*.05),this.step(G(t/1e3,0,.1)),this.renderer.tune(t)};step(e){let t=this.game;if(this.time+=e,this.touch.update(t,!!t&&t.state===`play`&&!this.paused),!t)this.audio.tick(0,e),this.renderer.render(e,this.time,`hub`);else if(this.paused)this.renderer.render(0,this.time,`game`);else{let n=t.player,r=this.input,i=t.state===`play`,a=e=>i&&r.held.has(e),o=r.look(n.aim,n.zoom,e);i&&n.look(o.yaw,o.pitch);let s=this.touch.move;r.touch&&i&&this.assist(t,e),n.intent={forward:G(+a(`forward`)-a(`back`)+s.y,-1,1),right:G(+a(`right`)-a(`left`)+s.x,-1,1),jump:a(`jump`),crouch:a(`crouch`),aim:a(`aim`)&&!t.weapon.inspecting,fire:a(`fire`)};let c=t.state===`crate`||t.state===`socket`?.2:1;this.hitStop>0&&(this.hitStop-=e,c*=.15),t.update(e*c),this.sync(),this.endDelay>0&&(this.endDelay-=e)<=0&&this.menus.end(t),t.weapon.animate(e,this.time),this.audio.listen(n.pos.x,n.pos.z,n.yaw);let l=t.enemies.list.filter(e=>Math.hypot(e.pos.x-n.pos.x,e.pos.z-n.pos.z)<30).length;this.audio.tick(t.state===`ended`?.05:G(.2+l*.09+(t.lift===`charging`?.45:0),0,1),e),this.renderer.render(e*(t.state===`play`?c:.35),this.time,`game`),this.hud.update(t,e,this.project,this.fps)}}assist(e,t){let n=e.player,r=n.eyePos,i=xv(n.yaw,n.pitch),a=e.weapon.reach,o=s2.aimAssist?.12:0,s=null,c=!1;for(let t of e.enemies.list){let l=t.center,u=l.x-r.x,d=l.y-r.y,f=l.z-r.z,p=Math.hypot(u,f),m=Math.hypot(p,d);if(m>Math.min(55,a)||m<.5)continue;let h=mv(Math.atan2(f,u)-n.yaw),g=Math.atan2(d,p)-n.pitch,_=Math.hypot(h*Math.cos(n.pitch),g);_-Math.atan(t.radius/m)>Math.max(o,.02)||!e.world.clear3(r,l)||(a4(r,i,60,t.pos,t.radius+.15,t.pos.y-.1,t.pos.y+t.height+.1)!==null&&(c=!0),s2.aimAssist&&_<o&&(o=_,s={yaw:h,pitch:g}))}if(s){let e=Math.min(1,t*3.2);n.yaw+=s.yaw*e,n.pitch+=s.pitch*e*.6}this.autoHold=c?.18:this.autoHold-t,s2.autoFire&&(e.weapon.trigger=this.autoHold>0||this.input.held.has(`fire`))}autoHold=0;project=(e,t,n)=>{let r=this.v.set(e,t,n).applyMatrix4(this.renderer.camera.matrixWorldInverse),i=r.z<-.1;return r.applyMatrix4(this.renderer.camera.projectionMatrix),{x:(r.x*.5+.5)*innerWidth,y:(.5-r.y*.5)*innerHeight,front:i}}};(async function(){let e=e=>{_S(`bootText`).textContent=e};try{let e=[`400 40px "Saira Stencil One"`,`700 20px "Barlow Condensed"`,`500 20px "Barlow Condensed"`,`400 20px "Permanent Marker"`].map(e=>document.fonts.load(e).catch(()=>null));await Promise.all([Tx(`./`,4889836,e=>{_S(`load`).style.transform=`scaleX(${e})`}),...e]);let t=new vS;/^#(test|dev)$/.test(location.hash)&&Object.assign(window,{app:t,PARTS:Y,PROFILE:()=>X,partIndex:xy}),location.hash===`#test`?Object.assign(window,{ready:!0}):requestAnimationFrame(t.frame),_S(`boot`).classList.add(`done`),setTimeout(()=>_S(`boot`).remove(),500)}catch(t){console.error(t),_S(`boot`).querySelector(`.load`)?.remove(),e(document.createElement(`canvas`).getContext(`webgl2`)?`Something went wrong while loading. Reload the page to try again.`:`This browser cannot run WebGL 2, which the game needs. Try a current version of Chrome, Edge, Firefox or Safari, with hardware acceleration switched on.`)}})();