import{P as x0,F as hf,h as Sl,r as _0,e as ff}from"./index-BqJMQVh_.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ph="187",v0=0,uf=1,M0=2,y0=0,Po=1,S0=2,ps=3,Pr=0,$n=1,ui=2,La=0,xs=1,df=2,pf=3,mf=4,b0=5,Ea=100,w0=101,T0=102,E0=103,A0=104,R0=200,C0=201,P0=202,L0=203,Wu=204,Vu=205,I0=206,D0=207,N0=208,U0=209,F0=210,O0=211,z0=212,B0=213,k0=214,dc=0,pc=1,mc=2,ws=3,gc=4,xc=5,_c=6,vc=7,mh=0,H0=1,G0=2,Wi=0,Xu=1,qu=2,Yu=3,$u=4,Ku=5,Zu=6,Ju=7,Qu=300,Na=301,Ts=302,bl=303,wl=304,Kr=1e3,lr=1001,Mc=1002,Nn=1003,W0=1004,Zs=1005,Yn=1006,Tl=1007,Rr=1008,ni=1009,ju=1010,td=1011,Es=1012,gh=1013,Yi=1014,Ei=1015,Ci=1016,xh=1017,_h=1018,Ua=1020,ed=35902,nd=35899,id=1021,rd=1022,Hi=1023,Lr=1026,Cr=1027,vh=1028,Mh=1029,Zr=1030,yh=1031,Sh=1033,Lo=33776,Io=33777,Do=33778,No=33779,yc=35840,Sc=35841,bc=35842,wc=35843,Tc=36196,Ec=37492,Ac=37496,Rc=37488,Cc=37489,Bo=37490,Pc=37491,Lc=37808,Ic=37809,Dc=37810,Nc=37811,Uc=37812,Fc=37813,Oc=37814,zc=37815,Bc=37816,kc=37817,Hc=37818,Gc=37819,Wc=37820,Vc=37821,Xc=36492,qc=36494,Yc=36495,$c=36283,Kc=36284,ko=36285,Zc=36286,V0=3200,Jc=0,X0=1,Ar="",pn="srgb",As="srgb-linear",Ho="linear",en="srgb",El=7680,q0=519,Y0=512,$0=513,K0=514,ad=515,Z0=516,J0=517,sd=518,od=519,ld=35044,Q0=35048,gf="300 es",Ai=2e3,Rs=2001;function j0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tp(){const i=Go("canvas");return i.style.display="block",i}const xf={};function Wo(...i){const t="THREE."+i.shift();console.log(t,...i)}function cd(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function be(...i){i=cd(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ze(...i){i=cd(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Uo(...i){const t=i.join(" ");t in xf||(xf[t]=!0,be(...i))}function ep(i,t,e){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const np={[dc]:dc,[mc]:_c,[gc]:gc,[ws]:xc,[pc]:pc,[_c]:mc,[vc]:vc,[xc]:ws};class ta{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,t);t.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _f=1234567;const _s=Math.PI/180,Cs=180/Math.PI;function mr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function bh(i,t){return(i%t+t)%t}function ip(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function rp(i,t,e){return i!==t?(e-i)/(t-i):0}function vs(i,t,e){return(1-e)*i+e*t}function ap(i,t,e,n){return vs(i,t,1-Math.exp(-e*n))}function sp(i,t=1){return t-Math.abs(bh(i,t*2)-t)}function op(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function hp(i,t){return i+Math.random()*(t-i)}function fp(i){return i*(.5-Math.random())}function up(i){i!==void 0&&(_f=i);let t=_f+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dp(i){return i*_s}function pp(i){return i*Cs}function mp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function gp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xp(i,t,e,n,r){const a=Math.cos,s=Math.sin,o=a(e/2),l=s(e/2),c=a((t+n)/2),f=s((t+n)/2),u=a((t-n)/2),h=s((t-n)/2),p=a((n-t)/2),m=s((n-t)/2);switch(r){case"XYX":i.set(o*f,l*u,l*h,o*c);break;case"YZY":i.set(l*h,o*f,l*u,o*c);break;case"ZXZ":i.set(l*u,l*h,o*f,o*c);break;case"XZX":i.set(o*f,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*f,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*f,o*c);break;default:be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function jo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wh(i,t){if(t.constructor===Float32Array)return i;const e=jo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Th(i,t){if(t.constructor===Float32Array)return i;const e=jo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const dn={DEG2RAD:_s,RAD2DEG:Cs,generateUUID:mr,clamp:We,euclideanModulo:bh,mapLinear:ip,inverseLerp:rp,lerp:vs,damp:ap,pingpong:sp,smoothstep:op,smootherstep:lp,randInt:cp,randFloat:hp,randFloatSpread:fp,seededRandom:up,degToRad:dp,radToDeg:pp,isPowerOfTwo:mp,ceilPowerOfTwo:gp,floorPowerOfTwo:hd,setQuaternionFromProperEuler:xp,normalize:Th,denormalize:wh},Vh=class Vh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=We(this.x,t.x,e.x),this.y=We(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=We(this.x,t,e),this.y=We(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),a=this.x-t.x,s=this.y-t.y;return this.x=a*n-s*r+t.x,this.y=a*r+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vh.prototype.isVector2=!0;let jt=Vh;class hr{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,a,s,o){let l=n[r+0],c=n[r+1],f=n[r+2],u=n[r+3],h=a[s+0],p=a[s+1],m=a[s+2],x=a[s+3];if(u!==x||l!==h||c!==p||f!==m){let d=l*h+c*p+f*m+u*x;d<0&&(h=-h,p=-p,m=-m,x=-x,d=-d);let g=1-o;if(d<.9995){const _=Math.acos(d),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,l=l*g+h*o,c=c*g+p*o,f=f*g+m*o,u=u*g+x*o}else{l=l*g+h*o,c=c*g+p*o,f=f*g+m*o,u=u*g+x*o;const _=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=_,c*=_,f*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,a,s){const o=n[r],l=n[r+1],c=n[r+2],f=n[r+3],u=a[s],h=a[s+1],p=a[s+2],m=a[s+3];return t[e]=o*m+f*u+l*p-c*h,t[e+1]=l*m+f*h+c*u-o*p,t[e+2]=c*m+f*p+o*h-l*u,t[e+3]=f*m-o*u-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,a=t._z,s=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(r/2),u=o(a/2),h=l(n/2),p=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=h*f*u+c*p*m,this._y=c*p*u-h*f*m,this._z=c*f*m+h*p*u,this._w=c*f*u-h*p*m;break;case"YXZ":this._x=h*f*u+c*p*m,this._y=c*p*u-h*f*m,this._z=c*f*m-h*p*u,this._w=c*f*u+h*p*m;break;case"ZXY":this._x=h*f*u-c*p*m,this._y=c*p*u+h*f*m,this._z=c*f*m+h*p*u,this._w=c*f*u-h*p*m;break;case"ZYX":this._x=h*f*u-c*p*m,this._y=c*p*u+h*f*m,this._z=c*f*m-h*p*u,this._w=c*f*u+h*p*m;break;case"YZX":this._x=h*f*u+c*p*m,this._y=c*p*u+h*f*m,this._z=c*f*m-h*p*u,this._w=c*f*u-h*p*m;break;case"XZY":this._x=h*f*u-c*p*m,this._y=c*p*u-h*f*m,this._z=c*f*m+h*p*u,this._w=c*f*u+h*p*m;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],a=e[8],s=e[1],o=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=n+o+u;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(f-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,a=t._z,s=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+s*o+r*c-a*l,this._y=r*f+s*l+a*o-n*c,this._z=a*f+s*c+n*l-r*o,this._w=s*f-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,a=t._z,s=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+a*e,this._w=this._w*l+s*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+a*e,this._w=this._w*l+s*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Xh=class Xh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*r,this.y=a[1]*e+a[4]*n+a[7]*r,this.z=a[2]*e+a[5]*n+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,a=t.elements,s=1/(a[3]*e+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*e+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*e+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*r-o*n),f=2*(o*e-a*r),u=2*(a*n-s*e);return this.x=e+l*c+s*u-o*f,this.y=n+l*f+o*c-a*u,this.z=r+l*u+a*f-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r,this.y=a[1]*e+a[5]*n+a[9]*r,this.z=a[2]*e+a[6]*n+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=We(this.x,t.x,e.x),this.y=We(this.y,t.y,e.y),this.z=We(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=We(this.x,t,e),this.y=We(this.y,t,e),this.z=We(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,a=t.z,s=e.x,o=e.y,l=e.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xh.prototype.isVector3=!0;let W=Xh;const Al=new W,vf=new hr,qh=class qh{constructor(t,e,n,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,a,s,o,l,c)}set(t,e,n,r,a,s,o,l,c){const f=this.elements;return f[0]=t,f[1]=r,f[2]=o,f[3]=e,f[4]=a,f[5]=l,f[6]=n,f[7]=s,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],p=n[5],m=n[8],x=r[0],d=r[3],g=r[6],_=r[1],y=r[4],S=r[7],E=r[2],T=r[5],v=r[8];return a[0]=s*x+o*_+l*E,a[3]=s*d+o*y+l*T,a[6]=s*g+o*S+l*v,a[1]=c*x+f*_+u*E,a[4]=c*d+f*y+u*T,a[7]=c*g+f*S+u*v,a[2]=h*x+p*_+m*E,a[5]=h*d+p*y+m*T,a[8]=h*g+p*S+m*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*s*f-e*o*c-n*a*f+n*o*l+r*a*c-r*s*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=f*s-o*c,h=o*l-f*a,p=c*a-s*l,m=e*u+n*h+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(r*c-f*n)*x,t[2]=(o*n-r*s)*x,t[3]=h*x,t[4]=(f*e-r*l)*x,t[5]=(r*a-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(s*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+t,-r*c,r*l,-r*(-c*s+l*o)+o+e,0,0,1),this}scale(t,e){return Uo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return Uo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return Uo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};qh.prototype.isMatrix3=!0;let Ee=qh;const Rl=new Ee,Mf=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yf=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){const i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===en&&(r.r=fr(r.r),r.g=fr(r.g),r.b=fr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===en&&(r.r=Ia(r.r),r.g=Ia(r.g),r.b=Ia(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ar?Ho:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:t,whitePoint:n,transfer:Ho,toXYZ:Mf,fromXYZ:yf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:en,toXYZ:Mf,fromXYZ:yf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}const Ke=_p();function fr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ia(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ca;class vp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ca===void 0&&(ca=Go("canvas")),ca.width=t.width,ca.height=t.height;const r=ca.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=ca}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Go("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=fr(a[s]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fr(e[n]/255)*255):e[n]=fr(e[n]);return{data:e,width:t.width,height:t.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Mp=0;class Eh{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Cl(r[s].image)):a.push(Cl(r[s]))}else a=Cl(r);n.url=a}return e||(t.images[this.uuid]=n),n}}function Cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}let yp=0;const Pl=new W;class zn extends ta{constructor(t=zn.DEFAULT_IMAGE,e=zn.DEFAULT_MAPPING,n=lr,r=lr,a=Yn,s=Rr,o=Hi,l=ni,c=zn.DEFAULT_ANISOTROPY,f=Ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=mr(),this.name="",this.source=new Eh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){be(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){be(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kr:t.x=t.x-Math.floor(t.x);break;case lr:t.x=t.x<0?0:1;break;case Mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kr:t.y=t.y-Math.floor(t.y);break;case lr:t.y=t.y<0?0:1;break;case Mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Qu;zn.DEFAULT_ANISOTROPY=1;const Yh=class Yh{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,a=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*e+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*e+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*e+s[7]*n+s[11]*r+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,a;const l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],p=l[5],m=l[9],x=l[2],d=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(m-d)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(m+d)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,S=(p+1)/2,E=(g+1)/2,T=(f+h)/4,v=(u+x)/4,A=(m+d)/4;return y>S&&y>E?y<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(y),r=T/n,a=v/n):S>E?S<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(S),n=T/r,a=A/r):E<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(E),n=v/a,r=A/a),this.set(n,r,a,e),this}let _=Math.sqrt((d-m)*(d-m)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(d-m)/_,this.y=(u-x)/_,this.z=(h-f)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=We(this.x,t.x,e.x),this.y=We(this.y,t.y,e.y),this.z=We(this.z,t.z,e.z),this.w=We(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=We(this.x,t,e),this.y=We(this.y,t,e),this.z=We(this.z,t,e),this.w=We(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yh.prototype.isVector4=!0;let nn=Yh;class Sp extends ta{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new nn(0,0,t,e),this.scissorTest=!1,this.viewport=new nn(0,0,t,e),this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=new zn({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Eh(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends Sp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fd extends zn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bp extends zn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Qo=class Qo{constructor(t,e,n,r,a,s,o,l,c,f,u,h,p,m,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,a,s,o,l,c,f,u,h,p,m,x,d)}set(t,e,n,r,a,s,o,l,c,f,u,h,p,m,x,d){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=u,g[14]=h,g[3]=p,g[7]=m,g[11]=x,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,r=1/ha.setFromMatrixColumn(t,0).length(),a=1/ha.setFromMatrixColumn(t,1).length(),s=1/ha.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,a=t.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),f=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const h=s*f,p=s*u,m=o*f,x=o*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=m+p*c,e[10]=s*l}else if(t.order==="YXZ"){const h=l*f,p=l*u,m=c*f,x=c*u;e[0]=h+x*o,e[4]=m*o-p,e[8]=s*c,e[1]=s*u,e[5]=s*f,e[9]=-o,e[2]=p*o-m,e[6]=x+h*o,e[10]=s*l}else if(t.order==="ZXY"){const h=l*f,p=l*u,m=c*f,x=c*u;e[0]=h-x*o,e[4]=-s*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=s*f,e[9]=x-h*o,e[2]=-s*c,e[6]=o,e[10]=s*l}else if(t.order==="ZYX"){const h=s*f,p=s*u,m=o*f,x=o*u;e[0]=l*f,e[4]=m*c-p,e[8]=h*c+x,e[1]=l*u,e[5]=x*c+h,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=s*l}else if(t.order==="YZX"){const h=s*l,p=s*c,m=o*l,x=o*c;e[0]=l*f,e[4]=x-h*u,e[8]=m*u+p,e[1]=u,e[5]=s*f,e[9]=-o*f,e[2]=-c*f,e[6]=p*u+m,e[10]=h-x*u}else if(t.order==="XZY"){const h=s*l,p=s*c,m=o*l,x=o*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+x,e[5]=s*f,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*f,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wp,t,Tp)}lookAt(t,e,n){const r=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Mr.crossVectors(n,ti),Mr.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Mr.crossVectors(n,ti)),Mr.normalize(),Js.crossVectors(ti,Mr),r[0]=Mr.x,r[4]=Js.x,r[8]=ti.x,r[1]=Mr.y,r[5]=Js.y,r[9]=ti.y,r[2]=Mr.z,r[6]=Js.z,r[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],p=n[13],m=n[2],x=n[6],d=n[10],g=n[14],_=n[3],y=n[7],S=n[11],E=n[15],T=r[0],v=r[4],A=r[8],X=r[12],F=r[1],L=r[5],D=r[9],U=r[13],R=r[2],I=r[6],O=r[10],B=r[14],H=r[3],et=r[7],Z=r[11],nt=r[15];return a[0]=s*T+o*F+l*R+c*H,a[4]=s*v+o*L+l*I+c*et,a[8]=s*A+o*D+l*O+c*Z,a[12]=s*X+o*U+l*B+c*nt,a[1]=f*T+u*F+h*R+p*H,a[5]=f*v+u*L+h*I+p*et,a[9]=f*A+u*D+h*O+p*Z,a[13]=f*X+u*U+h*B+p*nt,a[2]=m*T+x*F+d*R+g*H,a[6]=m*v+x*L+d*I+g*et,a[10]=m*A+x*D+d*O+g*Z,a[14]=m*X+x*U+d*B+g*nt,a[3]=_*T+y*F+S*R+E*H,a[7]=_*v+y*L+S*I+E*et,a[11]=_*A+y*D+S*O+E*Z,a[15]=_*X+y*U+S*B+E*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],p=t[14],m=t[3],x=t[7],d=t[11],g=t[15],_=l*p-c*h,y=o*p-c*u,S=o*h-l*u,E=s*p-c*f,T=s*h-l*f,v=s*u-o*f;return e*(x*_-d*y+g*S)-n*(m*_-d*E+g*T)+r*(m*y-x*E+g*v)-a*(m*S-x*T+d*v)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],r=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(s*f-o*c)-n*(a*f-o*l)+r*(a*c-s*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],p=t[11],m=t[12],x=t[13],d=t[14],g=t[15],_=e*o-n*s,y=e*l-r*s,S=e*c-a*s,E=n*l-r*o,T=n*c-a*o,v=r*c-a*l,A=f*x-u*m,X=f*d-h*m,F=f*g-p*m,L=u*d-h*x,D=u*g-p*x,U=h*g-p*d,R=_*U-y*D+S*L+E*F-T*X+v*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/R;return t[0]=(o*U-l*D+c*L)*I,t[1]=(r*D-n*U-a*L)*I,t[2]=(x*v-d*T+g*E)*I,t[3]=(h*T-u*v-p*E)*I,t[4]=(l*F-s*U-c*X)*I,t[5]=(e*U-r*F+a*X)*I,t[6]=(d*S-m*v-g*y)*I,t[7]=(f*v-h*S+p*y)*I,t[8]=(s*D-o*F+c*A)*I,t[9]=(n*F-e*D-a*A)*I,t[10]=(m*T-x*S+g*_)*I,t[11]=(u*S-f*T-p*_)*I,t[12]=(o*X-s*L-l*A)*I,t[13]=(e*L-n*X+r*A)*I,t[14]=(x*y-m*E-d*_)*I,t[15]=(f*E-u*y+h*_)*I,this}scale(t){const e=this.elements,n=t.x,r=t.y,a=t.z;return e[0]*=n,e[4]*=r,e[8]*=a,e[1]*=n,e[5]*=r,e[9]*=a,e[2]*=n,e[6]*=r,e[10]*=a,e[3]*=n,e[7]*=r,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),a=1-n,s=t.x,o=t.y,l=t.z,c=a*s,f=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+n,f*l-r*s,0,c*l-r*o,f*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,a,s){return this.set(1,n,a,0,t,1,s,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,a=e._x,s=e._y,o=e._z,l=e._w,c=a+a,f=s+s,u=o+o,h=a*c,p=a*f,m=a*u,x=s*f,d=s*u,g=o*u,_=l*c,y=l*f,S=l*u,E=n.x,T=n.y,v=n.z;return r[0]=(1-(x+g))*E,r[1]=(p+S)*E,r[2]=(m-y)*E,r[3]=0,r[4]=(p-S)*T,r[5]=(1-(h+g))*T,r[6]=(d+_)*T,r[7]=0,r[8]=(m+y)*v,r[9]=(d-_)*v,r[10]=(1-(h+x))*v,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let s=ha.set(r[0],r[1],r[2]).length();const o=ha.set(r[4],r[5],r[6]).length(),l=ha.set(r[8],r[9],r[10]).length();a<0&&(s=-s),yi.copy(this);const c=1/s,f=1/o,u=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=f,yi.elements[5]*=f,yi.elements[6]*=f,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,e.setFromRotationMatrix(yi),n.x=s,n.y=o,n.z=l,this}makePerspective(t,e,n,r,a,s,o=Ai,l=!1){const c=this.elements,f=2*a/(e-t),u=2*a/(n-r),h=(e+t)/(e-t),p=(n+r)/(n-r);let m,x;if(l)m=a/(s-a),x=s*a/(s-a);else if(o===Ai)m=-(s+a)/(s-a),x=-2*s*a/(s-a);else if(o===Rs)m=-s/(s-a),x=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,a,s,o=Ai,l=!1){const c=this.elements,f=2/(e-t),u=2/(n-r),h=-(e+t)/(e-t),p=-(n+r)/(n-r);let m,x;if(l)m=1/(s-a),x=s/(s-a);else if(o===Ai)m=-2/(s-a),x=-(s+a)/(s-a);else if(o===Rs)m=-1/(s-a),x=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qo.prototype.isMatrix4=!0;let Je=Qo;const ha=new W,yi=new Je,wp=new W(0,0,0),Tp=new W(1,1,1),Mr=new W,Js=new W,ti=new W,Sf=new Je,bf=new hr;class dr{constructor(t=0,e=0,n=0,r=dr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],f=r[9],u=r[2],h=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,p),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bf.setFromEuler(this),this.setFromQuaternion(bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dr.DEFAULT_ORDER="XYZ";class Ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ep=0;const wf=new W,fa=new hr,er=new Je,Qs=new W,ns=new W,Ap=new W,Rp=new hr,Tf=new W(1,0,0),Ef=new W(0,1,0),Af=new W(0,0,1),Rf={type:"added"},Cp={type:"removed"},ua={type:"childadded",child:null},Ll={type:"childremoved",child:null};class xn extends ta{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const t=new W,e=new dr,n=new hr,r=new W(1,1,1);function a(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ee}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fa.setFromAxisAngle(t,e),this.quaternion.multiply(fa),this}rotateOnWorldAxis(t,e){return fa.setFromAxisAngle(t,e),this.quaternion.premultiply(fa),this}rotateX(t){return this.rotateOnAxis(Tf,t)}rotateY(t){return this.rotateOnAxis(Ef,t)}rotateZ(t){return this.rotateOnAxis(Af,t)}translateOnAxis(t,e){return wf.copy(t).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tf,t)}translateY(t){return this.translateOnAxis(Ef,t)}translateZ(t){return this.translateOnAxis(Af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(ns,Qs,this.up):er.lookAt(Qs,ns,this.up),this.quaternion.setFromRotationMatrix(er),r&&(er.extractRotation(r.matrixWorld),fa.setFromRotationMatrix(er),this.quaternion.premultiply(fa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rf),ua.child=t,this.dispatchEvent(ua),ua.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),er.multiply(t.parent.matrixWorld)),t.applyMatrix4(er),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rf),ua.child=t,this.dispatchEvent(ua),ua.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,t,Ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,r=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*r,a[13]+=n-a[1]*e-a[5]*n-a[9]*r,a[14]+=r-a[2]*e-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));r.material=o}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(a(t.animations,l))}}if(e){const o=s(t.geometries),l=s(t.materials),c=s(t.textures),f=s(t.images),u=s(t.shapes),h=s(t.skeletons),p=s(t.animations),m=s(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=r,n;function s(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xn.DEFAULT_UP=new W(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qe extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pp={type:"move"};class Il{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){s=!0;for(const x of t.hand.values()){const d=e.getJointPose(x,n),g=this._getHandJoint(c,x);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},js={h:0,s:0,l:0};function Dl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ke.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ke.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Ke.workingColorSpace){if(t=bh(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,s=2*n-a;this.r=Dl(s,a,t+1/3),this.g=Dl(s,a,t),this.b=Dl(s,a,t-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(t,e=pn){function n(a){a!==void 0&&parseFloat(a)<1&&be("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:be("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(a,16),e);be("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){const n=ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):be("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}copyLinearToSRGB(t){return this.r=Ia(t.r),this.g=Ia(t.g),this.b=Ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return Ke.workingToColorSpace(On.copy(this),t),Math.round(We(On.r*255,0,255))*65536+Math.round(We(On.g*255,0,255))*256+Math.round(We(On.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ke.workingColorSpace){Ke.workingToColorSpace(On.copy(this),e);const n=On.r,r=On.g,a=On.b,s=Math.max(n,r,a),o=Math.min(n,r,a);let l,c;const f=(o+s)/2;if(o===s)l=0,c=0;else{const u=s-o;switch(c=f<=.5?u/(s+o):u/(2-s-o),s){case n:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-n)/u+2;break;case a:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Ke.workingColorSpace){return Ke.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=pn){Ke.workingToColorSpace(On.copy(this),t);const e=On.r,n=On.g,r=On.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(yr),this.setHSL(yr.h+t,yr.s+e,yr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yr),t.getHSL(js);const n=vs(yr.h,js.h,e),r=vs(yr.s,js.s,e),a=vs(yr.l,js.l,e);return this.setHSL(n,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*r,this.g=a[1]*e+a[4]*n+a[7]*r,this.b=a[2]*e+a[5]*n+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Te;Te.NAMES=ud;class Lp extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Si=new W,nr=new W,Nl=new W,ir=new W,da=new W,pa=new W,Cf=new W,Ul=new W,Fl=new W,Ol=new W,zl=new nn,Bl=new nn,kl=new nn;class di{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Si.subVectors(t,e),r.cross(Si);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,e,n,r,a){Si.subVectors(r,e),nr.subVectors(n,e),Nl.subVectors(t,e);const s=Si.dot(Si),o=Si.dot(nr),l=Si.dot(Nl),c=nr.dot(nr),f=nr.dot(Nl),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;const h=1/u,p=(c*l-o*f)*h,m=(s*f-o*l)*h;return a.set(1-p-m,m,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(t,e,n,r,a,s,o,l){return this.getBarycoord(t,e,n,r,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ir.x),l.addScaledVector(s,ir.y),l.addScaledVector(o,ir.z),l)}static getInterpolatedAttribute(t,e,n,r,a,s){return zl.setScalar(0),Bl.setScalar(0),kl.setScalar(0),zl.fromBufferAttribute(t,e),Bl.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,r),s.setScalar(0),s.addScaledVector(zl,a.x),s.addScaledVector(Bl,a.y),s.addScaledVector(kl,a.z),s}static isFrontFacing(t,e,n,r){return Si.subVectors(n,e),nr.subVectors(t,e),Si.cross(nr).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Si.cross(nr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return di.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,a){return di.getInterpolation(t,this.a,this.b,this.c,e,n,r,a)}containsPoint(t){return di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,a=this.c;let s,o;da.subVectors(r,n),pa.subVectors(a,n),Ul.subVectors(t,n);const l=da.dot(Ul),c=pa.dot(Ul);if(l<=0&&c<=0)return e.copy(n);Fl.subVectors(t,r);const f=da.dot(Fl),u=pa.dot(Fl);if(f>=0&&u<=f)return e.copy(r);const h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return s=l/(l-f),e.copy(n).addScaledVector(da,s);Ol.subVectors(t,a);const p=da.dot(Ol),m=pa.dot(Ol);if(m>=0&&p<=m)return e.copy(a);const x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(pa,o);const d=f*m-p*u;if(d<=0&&u-f>=0&&p-m>=0)return Cf.subVectors(a,r),o=(u-f)/(u-f+(p-m)),e.copy(r).addScaledVector(Cf,o);const g=1/(d+x+h);return s=x*g,o=h*g,e.copy(n).addScaledVector(da,s).addScaledVector(pa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class gr{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,bi):bi.fromBufferAttribute(a,s),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}const r=t.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(is),eo.subVectors(this.max,is),ma.subVectors(t.a,is),ga.subVectors(t.b,is),xa.subVectors(t.c,is),Sr.subVectors(ga,ma),br.subVectors(xa,ga),Hr.subVectors(ma,xa);let e=[0,-Sr.z,Sr.y,0,-br.z,br.y,0,-Hr.z,Hr.y,Sr.z,0,-Sr.x,br.z,0,-br.x,Hr.z,0,-Hr.x,-Sr.y,Sr.x,0,-br.y,br.x,0,-Hr.y,Hr.x,0];return!Hl(e,ma,ga,xa,eo)||(e=[1,0,0,0,1,0,0,0,1],!Hl(e,ma,ga,xa,eo))?!1:(no.crossVectors(Sr,br),e=[no.x,no.y,no.z],Hl(e,ma,ga,xa,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const rr=[new W,new W,new W,new W,new W,new W,new W,new W],bi=new W,to=new gr,ma=new W,ga=new W,xa=new W,Sr=new W,br=new W,Hr=new W,is=new W,eo=new W,no=new W,Gr=new W;function Hl(i,t,e,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Gr.fromArray(i,a);const o=r.x*Math.abs(Gr.x)+r.y*Math.abs(Gr.y)+r.z*Math.abs(Gr.z),l=t.dot(Gr),c=e.dot(Gr),f=n.dot(Gr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const Sn=new W,io=new jt;let Ip=0;class Vi extends ta{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ld,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=t!==void 0?jo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Th(t,this.array)}}class dd extends Vi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class pd extends Vi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Bn extends Vi{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Dp=new gr,rs=new W,Gl=new W;class Ns{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Dp.setFromPoints(t).getCenter(n);let r=0;for(let a=0,s=t.length;a<s;a++)r=Math.max(r,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rs.subVectors(t,this.center);const e=rs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(rs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rs.copy(t.center).add(Gl)),this.expandByPoint(rs.copy(t.center).sub(Gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Np=0;const li=new Je,Wl=new xn,_a=new W,ei=new gr,as=new gr,In=new W;class gi extends ta{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(j0(t)?pd:dd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ee().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_a).negate(),this.translate(_a.x,_a.y,_a.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,a=t.length;r<a;r++){const s=t[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Bn(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const a=t[r];e.setXYZ(r,a.x,a.y,a.z||0)}t.length>e.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const a=e[n];ei.setFromBufferAttribute(a),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let a=0,s=e.length;a<s;a++){const o=e[a];as.setFromBufferAttribute(o),this.morphTargetsRelative?(In.addVectors(ei.min,as.min),ei.expandByPoint(In),In.addVectors(ei.max,as.max),ei.expandByPoint(In)):(ei.expandByPoint(as.min),ei.expandByPoint(as.max))}ei.getCenter(n);let r=0;for(let a=0,s=t.count;a<s;a++)In.fromBufferAttribute(t,a),r=Math.max(r,n.distanceToSquared(In));if(e)for(let a=0,s=e.length;a<s;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)In.fromBufferAttribute(o,c),l&&(_a.fromBufferAttribute(t,c),In.add(_a)),r=Math.max(r,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,a=e.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new Vi(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));const o=[],l=[],c=new Uint8Array(n.count);for(let X=0;X<n.count;X++)o[X]=new W,l[X]=new W;const f=new W,u=new W,h=new W,p=new jt,m=new jt,x=new jt,d=new W,g=new W;function _(X,F,L){c[X]=c[F]=c[L]=1,f.fromBufferAttribute(n,X),u.fromBufferAttribute(n,F),h.fromBufferAttribute(n,L),p.fromBufferAttribute(a,X),m.fromBufferAttribute(a,F),x.fromBufferAttribute(a,L),u.sub(f),h.sub(f),m.sub(p),x.sub(p);const D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(d.copy(u).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(D),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(D),o[X].add(d),o[F].add(d),o[L].add(d),l[X].add(g),l[F].add(g),l[L].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let X=0,F=y.length;X<F;++X){const L=y[X],D=L.start,U=L.count;for(let R=D,I=D+U;R<I;R+=3)_(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const S=new W,E=new W,T=new W,v=new W;function A(X){T.fromBufferAttribute(r,X),v.copy(T);const F=o[X];S.copy(F),S.sub(T.multiplyScalar(T.dot(F))).normalize(),E.crossVectors(v,F);const D=E.dot(l[X])<0?-1:1;s.setXYZW(X,S.x,S.y,S.z,D)}for(let X=0,F=n.count;X<F;++X)c[X]&&A(X);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Vi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const r=new W,a=new W,s=new W,o=new W,l=new W,c=new W,f=new W,u=new W;if(t)for(let h=0,p=t.count;h<p;h+=3){const m=t.getX(h+0),x=t.getX(h+1),d=t.getX(h+2);r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),s.fromBufferAttribute(e,d),f.subVectors(s,a),u.subVectors(r,a),f.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)r.fromBufferAttribute(e,h+0),a.fromBufferAttribute(e,h+1),s.fromBufferAttribute(e,h+2),f.subVectors(s,a),u.subVectors(r,a),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)In.fromBufferAttribute(t,e),In.normalize(),t.setXYZ(e,In.x,In.y,In.z)}toNonIndexed(){function t(o,l){const c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f);let p=0,m=0;for(let x=0,d=l.length;x<d;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*f;for(let g=0;g<f;g++)h[m++]=c[p++]}return new Vi(h,f,u)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new gi,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let f=0,u=c.length;f<u;f++){const h=c[f],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){const p=c[u];f.push(p.toJSON(t.data))}f.length>0&&(r[l]=f,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(e))}const a=t.morphAttributes;for(const c in a){const f=[],u=a[c];for(let h=0,p=u.length;h<p;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let c=0,f=s.length;c<f;c++){const u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Up{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ld,this.updateRanges=[],this.version=0,this.uuid=mr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,a=this.stride;r<a;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Pf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Pf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Pf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=mr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Hn=new W;class Vo{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r,this._normalizationScale=t!==void 0?jo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=a,this}clone(t){if(t===void 0){Wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[r+a])}return new Vi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Vo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wh(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Th(t,this.data.array)}}const Vl=new W,Fp=new W,Op=new Ee;class or{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Vl.subVectors(n,e).cross(Fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const r=t.delta(Vl),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:e.copy(t.start).addScaledVector(r,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Op.getNormalMatrix(t),r=this.coplanarPoint(Vl).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let zp=0;class ka extends ta{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=xs,this.side=Pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=Vu,this.blendEquation=Ea,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=q0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=El,this.stencilZFail=El,this.stencilZPass=El,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){be(`Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){be(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(e){const a=r(t.textures),s=r(t.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new or().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class md extends ka{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let va;const ss=new W,Ma=new W,ya=new W,Sa=new jt,os=new jt,gd=new Je,ro=new W,ls=new W,ao=new W,Lf=new jt,Xl=new jt,If=new jt;class Bp extends xn{constructor(t=new md){if(super(),this.isSprite=!0,this.type="Sprite",va===void 0){va=new gi;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Up(e,5);va.setIndex([0,1,2,0,2,3]),va.setAttribute("position",new Vo(n,3,0,!1)),va.setAttribute("uv",new Vo(n,2,3,!1))}this.geometry=va,this.material=t,this.center=new jt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ma.setFromMatrixScale(this.matrixWorld),gd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ya.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ma.multiplyScalar(-ya.z);const n=this.material.rotation;let r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));const s=this.center;so(ro.set(-.5,-.5,0),ya,s,Ma,r,a),so(ls.set(.5,-.5,0),ya,s,Ma,r,a),so(ao.set(.5,.5,0),ya,s,Ma,r,a),Lf.set(0,0),Xl.set(1,0),If.set(1,1);let o=t.ray.intersectTriangle(ro,ls,ao,!1,ss);if(o===null&&(so(ls.set(-.5,.5,0),ya,s,Ma,r,a),Xl.set(0,1),o=t.ray.intersectTriangle(ro,ao,ls,!1,ss),o===null))return;const l=t.ray.origin.distanceTo(ss);l<t.near||l>t.far||e.push({distance:l,point:ss.clone(),uv:di.getInterpolation(ss,ro,ls,ao,Lf,Xl,If,new jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function so(i,t,e,n,r,a){Sa.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(os.x=a*Sa.x-r*Sa.y,os.y=r*Sa.x+a*Sa.y):os.copy(Sa),i.copy(t),i.x+=os.x,i.y+=os.y,i.applyMatrix4(gd)}const ar=new W,ql=new W,oo=new W,lo=new W;class xd{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ar)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ar.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ar.copy(this.origin).addScaledVector(this.direction,e),ar.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ql.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),lo.copy(this.origin).sub(ql);const a=t.distanceTo(e)*.5,s=-this.direction.dot(oo),o=lo.dot(this.direction),l=-lo.dot(oo),c=lo.lengthSq(),f=Math.abs(1-s*s);let u,h,p,m;if(f>0)if(u=s*l-o,h=s*o-l,m=a*f,u>=0)if(h>=-m)if(h<=m){const x=1/f;u*=x,h*=x,p=u*(u+s*h+2*o)+h*(s*u+h+2*l)+c}else h=a,u=Math.max(0,-(s*h+o)),p=-u*u+h*(h+2*l)+c;else h=-a,u=Math.max(0,-(s*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-m?(u=Math.max(0,-(-s*a+o)),h=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+h*(h+2*l)+c):h<=m?(u=0,h=Math.min(Math.max(-a,-l),a),p=h*(h+2*l)+c):(u=Math.max(0,-(s*a+o)),h=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+h*(h+2*l)+c);else h=s>0?-a:a,u=Math.max(0,-(s*h+o)),p=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ql).addScaledVector(oo,h),p}intersectSphere(t,e){if(t.radius<0)return null;ar.subVectors(t.center,this.origin);const n=ar.dot(this.direction),r=ar.dot(ar)-n*n,a=t.radius*t.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,a,s,o,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,r=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,r=(t.min.x-h.x)*c),f>=0?(a=(t.min.y-h.y)*f,s=(t.max.y-h.y)*f):(a=(t.max.y-h.y)*f,s=(t.min.y-h.y)*f),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,ar)!==null}intersectTriangle(t,e,n,r,a){const s=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=t.x-s.x,h=t.y-s.y,p=t.z-s.z,m=e.x-s.x,x=e.y-s.y,d=e.z-s.z,g=n.x-s.x,_=n.y-s.y,y=n.z-s.z,S=Math.abs(l),E=Math.abs(c),T=Math.abs(f);let v,A,X,F,L,D,U,R,I,O,B,H;if(S>=E&&S>=T?(X=l,D=u,I=m,H=g,l>=0?(v=c,A=f,F=h,L=p,U=x,R=d,O=_,B=y):(v=f,A=c,F=p,L=h,U=d,R=x,O=y,B=_)):E>=T?(X=c,D=h,I=x,H=_,c>=0?(v=f,A=l,F=p,L=u,U=d,R=m,O=y,B=g):(v=l,A=f,F=u,L=p,U=m,R=d,O=g,B=y)):(X=f,D=p,I=d,H=y,f>=0?(v=l,A=c,F=u,L=h,U=m,R=x,O=g,B=_):(v=c,A=l,F=h,L=u,U=x,R=m,O=_,B=g)),X===0)return null;const et=v/X,Z=A/X,nt=1/X,rt=F-et*D,Rt=L-Z*D,at=U-et*I,Et=R-Z*I,zt=O-et*H,Ht=B-Z*H,Bt=zt*Et-Ht*at,Kt=rt*Ht-Rt*zt,ce=at*Rt-Et*rt;if(r){if(Bt<0||Kt<0||ce<0)return null}else if((Bt<0||Kt<0||ce<0)&&(Bt>0||Kt>0||ce>0))return null;const te=Bt+Kt+ce;if(te===0)return null;const ie=nt*(Bt*D+Kt*I+ce*H);return(te>0?ie<0:ie>0)?null:this.at(ie/te,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qc extends ka{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Df=new Je,Wr=new xd,co=new Ns,Nf=new W,ho=new W,fo=new W,uo=new W,Yl=new W,po=new W,Uf=new W,mo=new W;class wn extends xn{constructor(t=new gi,e=new Qc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(a&&o){po.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const f=o[l],u=a[l];f!==0&&(Yl.fromBufferAttribute(u,t),s?po.addScaledVector(Yl,f):po.addScaledVector(Yl.sub(e),f))}e.add(po)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(a),Wr.copy(t.ray).recast(t.near),!(co.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(co,Nf)===null||Wr.origin.distanceToSquared(Nf)>(t.far-t.near)**2))&&(Df.copy(a).invert(),Wr.copy(t.ray).applyMatrix4(Df),!(n.boundingBox!==null&&Wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wr)))}_computeIntersections(t,e,n){let r;const a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,u=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,x=h.length;m<x;m++){const d=h[m],g=s[d.materialIndex],_=Math.max(d.start,p.start),y=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let S=_,E=y;S<E;S+=3){const T=o.getX(S),v=o.getX(S+1),A=o.getX(S+2);r=go(this,g,t,n,c,f,u,T,v,A),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=m,g=x;d<g;d+=3){const _=o.getX(d),y=o.getX(d+1),S=o.getX(d+2);r=go(this,s,t,n,c,f,u,_,y,S),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let m=0,x=h.length;m<x;m++){const d=h[m],g=s[d.materialIndex],_=Math.max(d.start,p.start),y=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let S=_,E=y;S<E;S+=3){const T=S,v=S+1,A=S+2;r=go(this,g,t,n,c,f,u,T,v,A),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=m,g=x;d<g;d+=3){const _=d,y=d+1,S=d+2;r=go(this,s,t,n,c,f,u,_,y,S),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}}function kp(i,t,e,n,r,a,s,o){let l;if(t.side===$n?l=n.intersectTriangle(s,a,r,!0,o):l=n.intersectTriangle(r,a,s,t.side===Pr,o),l===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,t,e,n,r,a,s,o,l,c){i.getVertexPosition(o,ho),i.getVertexPosition(l,fo),i.getVertexPosition(c,uo);const f=kp(i,t,e,n,ho,fo,uo,Uf);if(f){const u=new W;di.getBarycoord(Uf,ho,fo,uo,u),r&&(f.uv=di.getInterpolatedAttribute(r,o,l,c,u,new jt)),a&&(f.uv1=di.getInterpolatedAttribute(a,o,l,c,u,new jt)),s&&(f.normal=di.getInterpolatedAttribute(s,o,l,c,u,new W),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new W,materialIndex:0};di.getNormal(ho,fo,uo,h.normal),f.face=h,f.barycoord=u}return f}class _d extends zn{constructor(t=null,e=1,n=1,r,a,s,o,l,c=Nn,f=Nn,u,h){super(null,s,o,l,c,f,r,a,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ff extends Vi{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ba=new Je,Of=new Je,xo=[],zf=new gr,Hp=new Je,cs=new wn,hs=new Ns;class Rh extends wn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ff(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Hp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ba),zf.copy(t.boundingBox).applyMatrix4(ba),this.boundingBox.union(zf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ba),hs.copy(t.boundingSphere).applyMatrix4(ba),this.boundingSphere.union(hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,s=t*a+1;for(let o=0;o<n.length;o++)n[o]=r[s+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),t.ray.intersectsSphere(hs)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ba),Of.multiplyMatrices(n,ba),cs.matrixWorld=Of,cs.raycast(t,xo);for(let s=0,o=xo.length;s<o;s++){const l=xo[s];l.instanceId=a,l.object=this,e.push(l)}xo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ff(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _d(new Float32Array(r*this.count),r,this.count,vh,Ei));const a=this.morphTexture.source.data.data;let s=0;for(let c=0;c<n.length;c++)s+=n[c];const o=this.geometry.morphTargetsRelative?1:1-s,l=r*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vr=new Ns,Gp=new jt(.5,.5),_o=new W;class Ps{constructor(t=new or,e=new or,n=new or,r=new or,a=new or,s=new or){this.planes=[t,e,n,r,a,s]}set(t,e,n,r,a,s){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai,n=!1){const r=this.planes,a=t.elements,s=a[0],o=a[1],l=a[2],c=a[3],f=a[4],u=a[5],h=a[6],p=a[7],m=a[8],x=a[9],d=a[10],g=a[11],_=a[12],y=a[13],S=a[14],E=a[15];if(r[0].setComponents(c-s,p-f,g-m,E-_).normalize(),r[1].setComponents(c+s,p+f,g+m,E+_).normalize(),r[2].setComponents(c+o,p+u,g+x,E+y).normalize(),r[3].setComponents(c-o,p-u,g-x,E-y).normalize(),n)r[4].setComponents(l,h,d,S).normalize(),r[5].setComponents(c-l,p-h,g-d,E-S).normalize();else if(r[4].setComponents(c-l,p-h,g-d,E-S).normalize(),e===Ai)r[5].setComponents(c+l,p+h,g+d,E+S).normalize();else if(e===Rs)r[5].setComponents(l,h,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(t){Vr.center.set(0,0,0);const e=Gp.distanceTo(t.center);return Vr.radius=.7071067811865476+e,Vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(_o.x=r.normal.x>0?t.max.x:t.min.x,_o.y=r.normal.y>0?t.max.y:t.min.y,_o.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bf=new Je;class Ch{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){const a=e[r];Bf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ps),n[r].setFromProjectionMatrix(Bf,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Ps),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new Ch().copy(this)}}class vd extends zn{constructor(t=[],e=Na,n,r,a,s,o,l,c,f){super(t,e,n,r,a,s,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ii extends zn{constructor(t,e,n,r,a,s,o,l,c){super(t,e,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jr extends zn{constructor(t,e,n=Yi,r,a,s,o=Nn,l=Nn,c,f=Lr,u=1){if(f!==Lr&&f!==Cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:u};super(h,r,a,s,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Eh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Md extends Jr{constructor(t,e=Yi,n=Na,r,a,s=Nn,o=Nn,l,c=Lr){const f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,r,a,s,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class yd extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ha extends gi{constructor(t=1,e=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],f=[],u=[];let h=0,p=0;m("z","y","x",-1,-1,n,e,t,s,a,0),m("z","y","x",1,-1,n,e,-t,s,a,1),m("x","z","y",1,1,t,n,e,r,s,2),m("x","z","y",1,-1,t,n,-e,r,s,3),m("x","y","z",1,-1,t,e,n,r,a,4),m("x","y","z",-1,-1,t,e,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new Bn(c,3)),this.setAttribute("normal",new Bn(f,3)),this.setAttribute("uv",new Bn(u,2));function m(x,d,g,_,y,S,E,T,v,A,X){const F=S/v,L=E/A,D=S/2,U=E/2,R=T/2,I=v+1,O=A+1;let B=0,H=0;const et=new W;for(let Z=0;Z<O;Z++){const nt=Z*L-U;for(let rt=0;rt<I;rt++){const Rt=rt*F-D;et[x]=Rt*_,et[d]=nt*y,et[g]=R,c.push(et.x,et.y,et.z),et[x]=0,et[d]=0,et[g]=T>0?1:-1,f.push(et.x,et.y,et.z),u.push(rt/v),u.push(1-Z/A),B+=1}}for(let Z=0;Z<A;Z++)for(let nt=0;nt<v;nt++){const rt=h+nt+I*Z,Rt=h+nt+I*(Z+1),at=h+(nt+1)+I*(Z+1),Et=h+(nt+1)+I*Z;l.push(rt,Rt,Et),l.push(Rt,at,Et),H+=6}o.addGroup(p,H,X),p+=H,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ha(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Zi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){be("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),a=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),a+=n.distanceTo(r),e.push(a),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const a=n.length;let s;e?s=e:s=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-s,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===s)return r/(a-1);const f=n[r],h=n[r+1]-f,p=(s-f)/h;return(r+p)/(a-1)}getTangent(t,e){let r=t-1e-4,a=t+1e-4;r<0&&(r=0),a>1&&(a=1);const s=this.getPoint(r),o=this.getPoint(a),l=e||(s.isVector2?new jt:new W);return l.copy(o).sub(s).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new W,r=[],a=[],s=[],o=new W,l=new Je;for(let p=0;p<=t;p++){const m=p/t;r[p]=this.getTangentAt(m,new W)}a[0]=new W,s[0]=new W;let c=Number.MAX_VALUE;const f=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=t;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(We(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(e===!0){let p=Math.acos(We(a[0].dot(a[t]),-1,1));p/=t,r[0].dot(o.crossVectors(a[0],a[t]))>0&&(p=-p);for(let m=1;m<=t;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ph extends Zi{constructor(t=0,e=0,n=1,r=1,a=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new jt){const n=e,r=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*f-p*u+this.aX,c=h*u+p*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Wp extends Ph{constructor(t,e,n,r,a,s){super(t,e,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}}function Lh(){let i=0,t=0,e=0,n=0;function r(a,s,o,l){i=a,t=o,e=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,f,u){let h=(s-a)/c-(o-a)/(c+f)+(o-s)/f,p=(o-s)/f-(l-s)/(f+u)+(l-o)/u;h*=f,p*=f,r(s,o,h,p)},calc:function(a){const s=a*a,o=s*a;return i+t*a+e*s+n*o}}}const kf=new W,Hf=new W,$l=new Lh,Kl=new Lh,Zl=new Lh;class tl extends Zi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new W){const n=e,r=this.points,a=r.length,s=(a-(this.closed?0:1))*t;let o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,f;this.closed||o>0?c=r[(o-1)%a]:(Hf.subVectors(r[0],r[1]).add(r[0]),c=Hf);const u=r[o%a],h=r[(o+1)%a];if(this.closed||o+2<a?f=r[(o+2)%a]:(kf.subVectors(r[a-1],r[a-2]).add(r[a-1]),f=kf),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(h),p),d=Math.pow(h.distanceToSquared(f),p);x<1e-4&&(x=1),m<1e-4&&(m=x),d<1e-4&&(d=x),$l.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,m,x,d),Kl.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,m,x,d),Zl.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,m,x,d)}else this.curveType==="catmullrom"&&($l.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),Kl.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),Zl.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return n.set($l.calc(l),Kl.calc(l),Zl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new W().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gf(i,t,e,n,r){const a=(n-t)*.5,s=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+a+s)*l+(-3*e+3*n-2*a-s)*o+a*i+e}function Vp(i,t){const e=1-i;return e*e*t}function Xp(i,t){return 2*(1-i)*i*t}function qp(i,t){return i*i*t}function Ms(i,t,e,n){return Vp(i,t)+Xp(i,e)+qp(i,n)}function Yp(i,t){const e=1-i;return e*e*e*t}function $p(i,t){const e=1-i;return 3*e*e*i*t}function Kp(i,t){return 3*(1-i)*i*i*t}function Zp(i,t){return i*i*i*t}function ys(i,t,e,n,r){return Yp(i,t)+$p(i,e)+Kp(i,n)+Zp(i,r)}class Sd extends Zi{constructor(t=new jt,e=new jt,n=new jt,r=new jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new jt){const n=e,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(ys(t,r.x,a.x,s.x,o.x),ys(t,r.y,a.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jp extends Zi{constructor(t=new W,e=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new W){const n=e,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(ys(t,r.x,a.x,s.x,o.x),ys(t,r.y,a.y,s.y,o.y),ys(t,r.z,a.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bd extends Zi{constructor(t=new jt,e=new jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new jt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qp extends Zi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wd extends Zi{constructor(t=new jt,e=new jt,n=new jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new jt){const n=e,r=this.v0,a=this.v1,s=this.v2;return n.set(Ms(t,r.x,a.x,s.x),Ms(t,r.y,a.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jp extends Zi{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,r=this.v0,a=this.v1,s=this.v2;return n.set(Ms(t,r.x,a.x,s.x),Ms(t,r.y,a.y,s.y),Ms(t,r.z,a.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Td extends Zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new jt){const n=e,r=this.points,a=(r.length-1)*t,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],f=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return n.set(Gf(o,l.x,c.x,f.x,u.x),Gf(o,l.y,c.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new jt().fromArray(r))}return this}}var jc=Object.freeze({__proto__:null,ArcCurve:Wp,CatmullRomCurve3:tl,CubicBezierCurve:Sd,CubicBezierCurve3:Jp,EllipseCurve:Ph,LineCurve:bd,LineCurve3:Qp,QuadraticBezierCurve:wd,QuadraticBezierCurve3:jp,SplineCurve:Td});class tm extends Zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let a=0;for(;a<r.length;){if(r[a]>=n){const s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,a=this.curves;r<a.length;r++){const s=a[r],o=s.isEllipseCurve?t*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,l=s.getPoints(o);for(let c=0;c<l.length;c++){const f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new jc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class th extends tm{constructor(t){super(),this.type="Path",this.currentPoint=new jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new bd(this.currentPoint.clone(),new jt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const a=new wd(this.currentPoint.clone(),new jt(t,e),new jt(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,a,s){const o=new Sd(this.currentPoint.clone(),new jt(t,e),new jt(n,r),new jt(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Td(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,a,s){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,a,s),this}absarc(t,e,n,r,a,s){return this.absellipse(t,e,n,n,r,a,s),this}ellipse(t,e,n,r,a,s,o,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,r,a,s,o,l),this}absellipse(t,e,n,r,a,s,o,l){const c=new Ph(t,e,n,r,a,s,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class el extends th{constructor(t){super(t),this.uuid=mr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new th().fromJSON(r))}return this}}function em(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let a=Ed(i,0,r,e,!0);const s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=sm(i,t,a,e)),i.length>80*e){o=i[0],l=i[1];let f=o,u=l;for(let h=e;h<r;h+=e){const p=i[h],m=i[h+1];p<o&&(o=p),m<l&&(l=m),p>f&&(f=p),m>u&&(u=m)}c=Math.max(f-o,u-l),c=c!==0?32767/c:0}return Ls(a,s,e,o,l,c,0),s}function Ed(i,t,e,n,r){let a;if(r===xm(i,t,e,n)>0)for(let s=t;s<e;s+=n)a=Wf(s/n|0,i[s],i[s+1],a);else for(let s=e-n;s>=t;s-=n)a=Wf(s/n|0,i[s],i[s+1],a);return a&&Fa(a,a.next)&&(Ds(a),a=a.next),a}function Qr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fa(e,e.next)||mn(e.prev,e,e.next)===0)){if(Ds(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ls(i,t,e,n,r,a,s){if(!i)return;!s&&a&&fm(i,n,r,a);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(a?im(i,n,r,a):nm(i)){t.push(l.i,i.i,c.i),Ds(i),i=c.next,o=c.next;continue}if(i=c,i===o){s?s===1?(i=rm(Qr(i),t),Ls(i,t,e,n,r,a,2)):s===2&&am(i,t,e,n,r,a):Ls(Qr(i),t,e,n,r,a,1);break}}}function nm(i){const t=i.prev,e=i,n=i.next;if(mn(t,e,n)>=0)return!1;const r=t.x,a=e.x,s=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(r,a,s),u=Math.min(o,l,c),h=Math.max(r,a,s),p=Math.max(o,l,c);let m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=h&&m.y>=u&&m.y<=p&&ms(r,o,a,l,s,c,m.x,m.y)&&mn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function im(i,t,e,n){const r=i.prev,a=i,s=i.next;if(mn(r,a,s)>=0)return!1;const o=r.x,l=a.x,c=s.x,f=r.y,u=a.y,h=s.y,p=Math.min(o,l,c),m=Math.min(f,u,h),x=Math.max(o,l,c),d=Math.max(f,u,h),g=eh(p,m,t,e,n),_=eh(x,d,t,e,n);let y=i.prevZ,S=i.nextZ;for(;y&&y.z>=g&&S&&S.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=d&&y!==r&&y!==s&&ms(o,f,l,u,c,h,y.x,y.y)&&mn(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=x&&S.y>=m&&S.y<=d&&S!==r&&S!==s&&ms(o,f,l,u,c,h,S.x,S.y)&&mn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=d&&y!==r&&y!==s&&ms(o,f,l,u,c,h,y.x,y.y)&&mn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=_;){if(S.x>=p&&S.x<=x&&S.y>=m&&S.y<=d&&S!==r&&S!==s&&ms(o,f,l,u,c,h,S.x,S.y)&&mn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function rm(i,t){let e=i;do{const n=e.prev,r=e.next.next;!Fa(n,r)&&Rd(n,e,e.next,r)&&Is(n,r)&&Is(r,n)&&(t.push(n.i,e.i,r.i),Ds(e),Ds(e.next),e=i=r),e=e.next}while(e!==i);return Qr(e)}function am(i,t,e,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&pm(s,o)){let l=Cd(s,o);s=Qr(s,s.next),l=Qr(l,l.next),Ls(s,t,e,n,r,a,0),Ls(l,t,e,n,r,a,0);return}o=o.next}s=s.next}while(s!==i)}function sm(i,t,e,n){const r=[];for(let a=0,s=t.length;a<s;a++){const o=t[a]*n,l=a<s-1?t[a+1]*n:i.length,c=Ed(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(dm(c))}r.sort(om);for(let a=0;a<r.length;a++)e=lm(r[a],e);return e}function om(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function lm(i,t){const e=cm(i,t);if(!e)return t;const n=Cd(e,i);return Qr(n,n.next),Qr(e,e.next)}function cm(i,t){let e=t;const n=i.x,r=i.y;let a=-1/0,s;if(Fa(i,e))return e;do{if(Fa(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>a&&(a=u,s=e.x<e.next.x?e:e.next,u===n))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let f=1/0;e=s;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ad(r<c?n:a,r,l,c,r<c?a:n,r,e.x,e.y)){const u=Math.abs(r-e.y)/(n-e.x);Is(e,i)&&(u<f||u===f&&(e.x>s.x||e.x===s.x&&hm(s,e)))&&(s=e,f=u)}e=e.next}while(e!==o);return s}function hm(i,t){return mn(i.prev,i,t.prev)<0&&mn(t.next,i,i.next)<0}function fm(i,t,e,n){let r=i;do r.z===0&&(r.z=eh(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,um(r)}function um(i){let t,e=1;do{let n=i,r;i=null;let a=null;for(t=0;n;){t++;let s=n,o=0;for(let c=0;c<e&&(o++,s=s.nextZ,!!s);c++);let l=e;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||n.z<=s.z)?(r=n,n=n.nextZ,o--):(r=s,s=s.nextZ,l--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=s}a.nextZ=null,e*=2}while(t>1);return i}function eh(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function dm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ad(i,t,e,n,r,a,s,o){return(r-s)*(t-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(e-s)*(t-o)&&(e-s)*(a-o)>=(r-s)*(n-o)}function ms(i,t,e,n,r,a,s,o){return!(i===s&&t===o)&&Ad(i,t,e,n,r,a,s,o)}function pm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mm(i,t)&&(Is(i,t)&&Is(t,i)&&gm(i,t)&&(mn(i.prev,i,t.prev)||mn(i,t.prev,t))||Fa(i,t)&&mn(i.prev,i,i.next)>0&&mn(t.prev,t,t.next)>0)}function mn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fa(i,t){return i.x===t.x&&i.y===t.y}function Rd(i,t,e,n){const r=Mo(mn(i,t,e)),a=Mo(mn(i,t,n)),s=Mo(mn(e,n,i)),o=Mo(mn(e,n,t));return!!(r!==a&&s!==o||r===0&&vo(i,e,t)||a===0&&vo(i,n,t)||s===0&&vo(e,i,n)||o===0&&vo(e,t,n))}function vo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mo(i){return i>0?1:i<0?-1:0}function mm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Is(i,t){return mn(i.prev,i,i.next)<0?mn(i,t,i.next)>=0&&mn(i,i.prev,t)>=0:mn(i,t,i.prev)<0||mn(i,i.next,t)<0}function gm(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,a=(i.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&r<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cd(i,t){const e=nh(i.i,i.x,i.y),n=nh(t.i,t.x,t.y),r=i.next,a=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function Wf(i,t,e,n){const r=nh(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ds(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xm(i,t,e,n){let r=0;for(let a=t,s=e-n;a<e;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}class _m{static triangulate(t,e,n=2){return em(t,e,n)}}class cr{static area(t){const e=t.length;let n=0;for(let r=e-1,a=0;a<e;r=a++)n+=t[r].x*t[a].y-t[a].x*t[r].y;return n*.5}static isClockWise(t){return cr.area(t)<0}static triangulateShape(t,e){const n=[],r=[],a=[];Vf(t),Xf(n,t);let s=t.length;e.forEach(Vf);for(let l=0;l<e.length;l++)r.push(s),s+=e[l].length,Xf(n,e[l]);const o=_m.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function Vf(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ih extends gi{constructor(t=new el([new jt(.5,.5),new jt(-.5,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];s(c)}this.setAttribute("position",new Bn(r,3)),this.setAttribute("uv",new Bn(a,2)),this.computeVertexNormals();function s(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:vm;let y,S=!1,E,T,v,A;if(g){y=g.getSpacedPoints(f),S=!0,h=!1;const N=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(f,N),T=new W,v=new W,A=new W}h||(d=0,p=0,m=0,x=0);const X=o.extractPoints(c);let F=X.shape;const L=X.holes;if(!cr.isClockWise(F)){F=F.reverse();for(let N=0,Y=L.length;N<Y;N++){const K=L[N];cr.isClockWise(K)&&(L[N]=K.reverse())}}function U(N){const K=10000000000000001e-36;let ct=N[0];for(let q=1;q<=N.length;q++){const bt=q%N.length,ot=N[bt],wt=ot.x-ct.x,xt=ot.y-ct.y,kt=wt*wt+xt*xt,k=Math.max(Math.abs(ot.x),Math.abs(ot.y),Math.abs(ct.x),Math.abs(ct.y)),It=K*k*k;if(kt<=It){N.splice(bt,1),q--;continue}ct=ot}}U(F),L.forEach(U);const R=L.length,I=F;for(let N=0;N<R;N++){const Y=L[N];F=F.concat(Y)}function O(N,Y,K){return Y||Ze("ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(Y,K)}const B=F.length;function H(N,Y,K){let ct,q,bt;const ot=N.x-Y.x,wt=N.y-Y.y,xt=K.x-N.x,kt=K.y-N.y,k=ot*ot+wt*wt,It=ot*kt-wt*xt;if(Math.abs(It)>Number.EPSILON){const pt=Math.sqrt(k),Ut=Math.sqrt(xt*xt+kt*kt),j=Y.x-wt/pt,Xt=Y.y+ot/pt,vt=K.x-kt/Ut,Ft=K.y+xt/Ut,w=((vt-j)*kt-(Ft-Xt)*xt)/(ot*kt-wt*xt);ct=j+ot*w-N.x,q=Xt+wt*w-N.y;const b=ct*ct+q*q;if(b<=2)return new jt(ct,q);bt=Math.sqrt(b/2)}else{let pt=!1;ot>Number.EPSILON?xt>Number.EPSILON&&(pt=!0):ot<-Number.EPSILON?xt<-Number.EPSILON&&(pt=!0):Math.sign(wt)===Math.sign(kt)&&(pt=!0),pt?(ct=-wt,q=ot,bt=Math.sqrt(k)):(ct=ot,q=wt,bt=Math.sqrt(k/2))}return new jt(ct/bt,q/bt)}const et=[];for(let N=0,Y=I.length,K=Y-1,ct=N+1;N<Y;N++,K++,ct++)K===Y&&(K=0),ct===Y&&(ct=0),et[N]=H(I[N],I[K],I[ct]);const Z=[];let nt,rt=et.concat();for(let N=0,Y=R;N<Y;N++){const K=L[N];nt=[];for(let ct=0,q=K.length,bt=q-1,ot=ct+1;ct<q;ct++,bt++,ot++)bt===q&&(bt=0),ot===q&&(ot=0),nt[ct]=H(K[ct],K[bt],K[ot]);Z.push(nt),rt=rt.concat(nt)}let Rt;if(d===0)Rt=cr.triangulateShape(I,L);else{const N=[],Y=[];for(let K=0;K<d;K++){const ct=K/d,q=p*Math.cos(ct*Math.PI/2),bt=m*Math.sin(ct*Math.PI/2)+x;for(let ot=0,wt=I.length;ot<wt;ot++){const xt=O(I[ot],et[ot],bt);Kt(xt.x,xt.y,-q),ct===0&&N.push(xt)}for(let ot=0,wt=R;ot<wt;ot++){const xt=L[ot];nt=Z[ot];const kt=[];for(let k=0,It=xt.length;k<It;k++){const pt=O(xt[k],nt[k],bt);Kt(pt.x,pt.y,-q),ct===0&&kt.push(pt)}ct===0&&Y.push(kt)}}Rt=cr.triangulateShape(N,Y)}const at=Rt.length,Et=m+x;for(let N=0;N<B;N++){const Y=h?O(F[N],rt[N],Et):F[N];S?(v.copy(E.normals[0]).multiplyScalar(Y.x),T.copy(E.binormals[0]).multiplyScalar(Y.y),A.copy(y[0]).add(v).add(T),Kt(A.x,A.y,A.z)):Kt(Y.x,Y.y,0)}for(let N=1;N<=f;N++)for(let Y=0;Y<B;Y++){const K=h?O(F[Y],rt[Y],Et):F[Y];S?(v.copy(E.normals[N]).multiplyScalar(K.x),T.copy(E.binormals[N]).multiplyScalar(K.y),A.copy(y[N]).add(v).add(T),Kt(A.x,A.y,A.z)):Kt(K.x,K.y,u/f*N)}for(let N=d-1;N>=0;N--){const Y=N/d,K=p*Math.cos(Y*Math.PI/2),ct=m*Math.sin(Y*Math.PI/2)+x;for(let q=0,bt=I.length;q<bt;q++){const ot=O(I[q],et[q],ct);Kt(ot.x,ot.y,u+K)}for(let q=0,bt=L.length;q<bt;q++){const ot=L[q];nt=Z[q];for(let wt=0,xt=ot.length;wt<xt;wt++){const kt=O(ot[wt],nt[wt],ct);S?Kt(kt.x,kt.y+y[f-1].y,y[f-1].x+K):Kt(kt.x,kt.y,u+K)}}}zt(),Ht();function zt(){const N=r.length/3;if(h){let Y=0,K=B*Y;for(let ct=0;ct<at;ct++){const q=Rt[ct];ce(q[2]+K,q[1]+K,q[0]+K)}Y=f+d*2,K=B*Y;for(let ct=0;ct<at;ct++){const q=Rt[ct];ce(q[0]+K,q[1]+K,q[2]+K)}}else{for(let Y=0;Y<at;Y++){const K=Rt[Y];ce(K[2],K[1],K[0])}for(let Y=0;Y<at;Y++){const K=Rt[Y];ce(K[0]+B*f,K[1]+B*f,K[2]+B*f)}}n.addGroup(N,r.length/3-N,0)}function Ht(){const N=r.length/3;let Y=0;Bt(I,Y),Y+=I.length;for(let K=0,ct=L.length;K<ct;K++){const q=L[K];Bt(q,Y),Y+=q.length}n.addGroup(N,r.length/3-N,1)}function Bt(N,Y){let K=N.length;for(;--K>=0;){const ct=K;let q=K-1;q<0&&(q=N.length-1);for(let bt=0,ot=f+d*2;bt<ot;bt++){const wt=B*bt,xt=B*(bt+1),kt=Y+ct+wt,k=Y+q+wt,It=Y+q+xt,pt=Y+ct+xt;te(kt,k,It,pt)}}}function Kt(N,Y,K){l.push(N),l.push(Y),l.push(K)}function ce(N,Y,K){ie(N),ie(Y),ie(K);const ct=r.length/3,q=_.generateTopUV(n,r,ct-3,ct-2,ct-1);Q(q[0]),Q(q[1]),Q(q[2])}function te(N,Y,K,ct){ie(N),ie(Y),ie(ct),ie(Y),ie(K),ie(ct);const q=r.length/3,bt=_.generateSideWallUV(n,r,q-6,q-3,q-2,q-1);Q(bt[0]),Q(bt[1]),Q(bt[3]),Q(bt[1]),Q(bt[2]),Q(bt[3])}function ie(N){r.push(l[N*3+0]),r.push(l[N*3+1]),r.push(l[N*3+2])}function Q(N){a.push(N.x),a.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mm(e,n,t)}static fromJSON(t,e){const n=[];for(let a=0,s=t.shapes.length;a<s;a++){const o=e[t.shapes[a]];n.push(o)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new jc[r.type]().fromJSON(r)),new Ih(n,t.options)}}const vm={generateTopUV:function(i,t,e,n,r){const a=t[e*3],s=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],f=t[r*3+1];return[new jt(a,s),new jt(o,l),new jt(c,f)]},generateSideWallUV:function(i,t,e,n,r,a){const s=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],u=t[n*3+2],h=t[r*3],p=t[r*3+1],m=t[r*3+2],x=t[a*3],d=t[a*3+1],g=t[a*3+2];return Math.abs(o-f)<Math.abs(s-c)?[new jt(s,1-l),new jt(c,1-u),new jt(h,1-m),new jt(x,1-g)]:[new jt(o,1-l),new jt(f,1-u),new jt(p,1-m),new jt(d,1-g)]}};function Mm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const a=i[n];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class xi extends gi{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const a=t/2,s=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,f=l+1,u=t/o,h=e/l,p=[],m=[],x=[],d=[];for(let g=0;g<f;g++){const _=g*h-s;for(let y=0;y<c;y++){const S=y*u-a;m.push(S,-_,0),x.push(0,0,1),d.push(y/o),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){const y=_+c*g,S=_+c*(g+1),E=_+1+c*(g+1),T=_+1+c*g;p.push(y,S,T),p.push(S,E,T)}this.setIndex(p),this.setAttribute("position",new Bn(m,3)),this.setAttribute("normal",new Bn(x,3)),this.setAttribute("uv",new Bn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Dh extends gi{constructor(t=new el([new jt(0,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],r=[],a=[],s=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Bn(r,3)),this.setAttribute("normal",new Bn(a,3)),this.setAttribute("uv",new Bn(s,2));function c(f){const u=r.length/3,h=f.extractPoints(e);let p=h.shape;const m=h.holes;cr.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,g=m.length;d<g;d++){const _=m[d];cr.isClockWise(_)===!0&&(m[d]=_.reverse())}const x=cr.triangulateShape(p,m);for(let d=0,g=m.length;d<g;d++){const _=m[d];p=p.concat(_)}for(let d=0,g=p.length;d<g;d++){const _=p[d];r.push(_.x,_.y,0),a.push(0,0,1),s.push(_.x,_.y)}for(let d=0,g=x.length;d<g;d++){const _=x[d],y=_[0]+u,S=_[1]+u,E=_[2]+u;n.push(y,S,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return ym(e,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const s=e[t.shapes[r]];n.push(s)}return new Dh(n,t.curveSegments)}}function ym(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function Oa(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];if(qf(r))r.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(qf(r[0])){const a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();t[e][n]=a}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Gn(i){const t={};for(let e=0;e<i.length;e++){const n=Oa(i[e]);for(const r in n)t[r]=n[r]}return t}function qf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ke.workingColorSpace}const bm={clone:Oa,merge:Gn};var wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xi extends ka{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oa(t.uniforms),this.uniformsGroups=Sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?e.uniforms[r]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[r]={type:"m4",value:s.toArray()}:e.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(r.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new W().fromArray(r.value);break;case"v4":this.uniforms[n].value=new nn().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ee().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Em extends Xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Nh extends ka{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=mh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Am extends ka{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Rm extends ka{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Uh extends xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Cm extends Uh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Jl=new Je,Yf=new W,$f=new W;class Ld{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Yf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yf),$f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($f),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jl,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;t.coordinateSystem===Rs||t.reversedDepth?e.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yo=new W,So=new hr,Fi=new W;class Id extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yo,So,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,So,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(yo,So,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,So,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const wr=new W,Kf=new jt,Zf=new jt;class Vn extends Id{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wr.x,wr.y).multiplyScalar(-t/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wr.x,wr.y).multiplyScalar(-t/wr.z)}getViewSize(t,e){return this.getViewBounds(t,Kf,Zf),e.subVectors(Zf,Kf)}setViewOffset(t,e,n,r,a,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_s*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,e-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Pm extends Ld{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}}class Lm extends Uh{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Pm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Fh extends Id{constructor(t=-1,e=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-t,s=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Im extends Ld{constructor(){super(new Fh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jf extends Uh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Im}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const wa=-90,Ta=1;class ih extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Vn(wa,Ta,t,e);r.layers=this.layers,this.add(r);const a=new Vn(wa,Ta,t,e);a.layers=this.layers,this.add(a);const s=new Vn(wa,Ta,t,e);s.layers=this.layers,this.add(s);const o=new Vn(wa,Ta,t,e);o.layers=this.layers,this.add(o);const l=new Vn(wa,Ta,t,e);l.layers=this.layers,this.add(l);const c=new Vn(wa,Ta,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,a,s,o,l]=e;for(const c of e)this.remove(c);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,2,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Dm extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Qf=new Je;class rh{constructor(t,e,n=0,r=1/0){this.ray=new xd(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Ah,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ze("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qf),this}intersectObject(t,e=!0,n=[]){return ah(t,this,n,e),n.sort(jf),n}intersectObjects(t,e=!0,n=[]){for(let r=0,a=t.length;r<a;r++)ah(t[r],this,n,e);return n.sort(jf),n}}function jf(i,t){return i.distance-t.distance}function ah(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const a=i.children;for(let s=0,o=a.length;s<o;s++)ah(a[s],t,e,!0)}}function tu(i,t,e,n){const r=Nm(n);switch(e){case id:return i*t;case vh:return i*t/r.components*r.byteLength;case Mh:return i*t/r.components*r.byteLength;case Zr:return i*t*2/r.components*r.byteLength;case yh:return i*t*2/r.components*r.byteLength;case rd:return i*t*3/r.components*r.byteLength;case Hi:return i*t*4/r.components*r.byteLength;case Sh:return i*t*4/r.components*r.byteLength;case Lo:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:case wc:return Math.max(i,16)*Math.max(t,8)/4;case yc:case bc:return Math.max(i,8)*Math.max(t,8)/2;case Tc:case Ec:case Rc:case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ac:case Bo:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xc:case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $c:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ko:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nm(i){switch(i){case ni:case ju:return{byteLength:1,components:1};case Es:case td:case Ci:return{byteLength:2,components:1};case xh:case _h:return{byteLength:2,components:4};case Yi:case gh:case Ei:return{byteLength:4,components:1};case ed:case nd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ph}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ph);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dd(){let i=null,t=!1,e=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),e(a,s)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Um(i){const t=new WeakMap;function e(o,l){const c=o.array,f=o.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const f=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,f);else{u.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<u.length;p++){const m=u[h],x=u[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,u[h]=x)}u.length=h+1;for(let p=0,m=u.length;p<m;p++){const x=u[p];i.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ag=`#define PI 3.141592653589793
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
} // validated`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Ag=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Dg=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ng=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Og=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xg=`#if defined( USE_POINTS_UV )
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
#endif`,qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r1=`#ifdef USE_NORMALMAP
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
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M1=`float getShadowMask() {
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
}`,y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w1=`#ifdef USE_SKINNING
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
#endif`,T1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F1=`uniform sampler2D t2D;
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,G1=`#if DEPTH_PACKING == 3200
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
}`,W1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,$1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,Z1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,Q1=`#define LAMBERT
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
}`,j1=`#define MATCAP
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
}`,tx=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,nx=`#define NORMAL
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
}`,ix=`#define PHONG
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
}`,rx=`#define PHONG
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
}`,ax=`#define STANDARD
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
}`,sx=`#define STANDARD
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
}`,ox=`#define TOON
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
}`,lx=`#define TOON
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
}`,cx=`uniform float size;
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
}`,hx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,dx=`uniform float rotation;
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
}`,px=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:Fm,alphahash_pars_fragment:Om,alphamap_fragment:zm,alphamap_pars_fragment:Bm,alphatest_fragment:km,alphatest_pars_fragment:Hm,aomap_fragment:Gm,aomap_pars_fragment:Wm,batching_pars_vertex:Vm,batching_vertex:Xm,begin_vertex:qm,beginnormal_vertex:Ym,bsdfs:$m,iridescence_fragment:Km,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:jm,clipping_planes_vertex:tg,color_fragment:eg,color_pars_fragment:ng,color_pars_vertex:ig,color_vertex:rg,common:ag,defaultnormal_vertex:sg,displacementmap_pars_vertex:og,displacementmap_vertex:lg,emissivemap_fragment:cg,emissivemap_pars_fragment:hg,colorspace_fragment:fg,colorspace_pars_fragment:ug,envmap_fragment:dg,envmap_common_pars_fragment:pg,envmap_pars_fragment:mg,envmap_pars_vertex:gg,envmap_physical_pars_fragment:Ag,envmap_vertex:xg,fog_vertex:_g,fog_pars_vertex:vg,fog_fragment:Mg,fog_pars_fragment:yg,gradientmap_pars_fragment:Sg,lightmap_pars_fragment:bg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Tg,lights_pars_begin:Eg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Pg,lights_phong_pars_fragment:Lg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Dg,lights_fragment_begin:Ng,lights_fragment_maps:Ug,lights_fragment_end:Fg,lightprobes_pars_fragment:Og,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:kg,logdepthbuf_vertex:Hg,map_fragment:Gg,map_pars_fragment:Wg,map_particle_fragment:Vg,map_particle_pars_fragment:Xg,metalnessmap_fragment:qg,metalnessmap_pars_fragment:Yg,morphinstance_vertex:$g,morphcolor_vertex:Kg,morphnormal_vertex:Zg,morphtarget_pars_vertex:Jg,morphtarget_vertex:Qg,normal_fragment_begin:jg,normal_fragment_maps:t1,normal_pars_fragment:e1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:r1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:s1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:h1,premultiplied_alpha_fragment:f1,project_vertex:u1,dithering_fragment:d1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:_1,shadowmap_vertex:v1,shadowmask_pars_fragment:M1,skinbase_vertex:y1,skinning_pars_vertex:S1,skinning_vertex:b1,skinnormal_vertex:w1,specularmap_fragment:T1,specularmap_pars_fragment:E1,tonemapping_fragment:A1,tonemapping_pars_fragment:R1,transmission_fragment:C1,transmission_pars_fragment:P1,uv_pars_fragment:L1,uv_pars_vertex:I1,uv_vertex:D1,worldpos_vertex:N1,background_vert:U1,background_frag:F1,backgroundCube_vert:O1,backgroundCube_frag:z1,cube_vert:B1,cube_frag:k1,depth_vert:H1,depth_frag:G1,distance_vert:W1,distance_frag:V1,equirect_vert:X1,equirect_frag:q1,linedashed_vert:Y1,linedashed_frag:$1,meshbasic_vert:K1,meshbasic_frag:Z1,meshlambert_vert:J1,meshlambert_frag:Q1,meshmatcap_vert:j1,meshmatcap_frag:tx,meshnormal_vert:ex,meshnormal_frag:nx,meshphong_vert:ix,meshphong_frag:rx,meshphysical_vert:ax,meshphysical_frag:sx,meshtoon_vert:ox,meshtoon_frag:lx,points_vert:cx,points_frag:hx,shadow_vert:fx,shadow_frag:ux,sprite_vert:dx,sprite_frag:px},se={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},Bi={basic:{uniforms:Gn([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Gn([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Gn([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Gn([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Gn([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Gn([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Gn([se.points,se.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Gn([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Gn([se.common,se.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Gn([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Gn([se.sprite,se.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Gn([se.common,se.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Gn([se.lights,se.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Bi.physical={uniforms:Gn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const bo={r:0,b:0,g:0},mx=new Je,Nd=new Ee;Nd.set(-1,0,0,0,1,0,0,0,1);function gx(i,t,e,n,r,a){const s=new Te(0);let o=r===!0?0:1,l,c,f=null,u=0,h=null;function p(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){const S=_.backgroundBlurriness>0;y=t.get(y,S)}return y}function m(_){let y=!1;const S=p(_);S===null?d(s,o):S&&S.isColor&&(d(S,1),y=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,y){const S=p(y);S&&S.isCubeTexture?(c===void 0&&(c=new wn(new Ha(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:Oa(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mx.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nd),c.material.toneMapped=Ke.getTransfer(S.colorSpace)!==en,(f!==S||u!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=S,u=S.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new wn(new xi(2,2),new Xi({name:"BackgroundMaterial",uniforms:Oa(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(S.colorSpace)!==en,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||u!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=S,u=S.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,y){_.getRGB(bo,Pd(i)),e.buffers.color.setClear(bo.r,bo.g,bo.b,y,a)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(_,y=1){s.set(_),o=y,d(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,d(s,o)},render:m,addToRenderList:x,dispose:g}}function xx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let a=r,s=!1;function o(L,D,U,R,I){let O=!1;const B=u(L,R,U,D);a!==B&&(a=B,c(a.object)),O=p(L,R,U,I),O&&m(L,R,U,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(O||s)&&(s=!1,S(L,D,U,R),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function u(L,D,U,R){const I=R.wireframe===!0;let O=n[D.id];O===void 0&&(O={},n[D.id]=O);const B=L.isInstancedMesh===!0?L.id:0;let H=O[B];H===void 0&&(H={},O[B]=H);let et=H[U.id];et===void 0&&(et={},H[U.id]=et);let Z=et[I];return Z===void 0&&(Z=h(l()),et[I]=Z),Z}function h(L){const D=[],U=[],R=[];for(let I=0;I<e;I++)D[I]=0,U[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:R,object:L,attributes:{},index:null}}function p(L,D,U,R){const I=a.attributes,O=D.attributes;let B=0;const H=U.getAttributes();for(const et in H)if(H[et].location>=0){const nt=I[et];let rt=O[et];if(rt===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(rt=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(rt=L.instanceColor)),nt===void 0||nt.attribute!==rt||rt&&nt.data!==rt.data)return!0;B++}return a.attributesNum!==B||a.index!==R}function m(L,D,U,R){const I={},O=D.attributes;let B=0;const H=U.getAttributes();for(const et in H)if(H[et].location>=0){let nt=O[et];nt===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor));const rt={};rt.attribute=nt,nt&&nt.data&&(rt.data=nt.data),I[et]=rt,B++}a.attributes=I,a.attributesNum=B,a.index=R}function x(){const L=a.newAttributes;for(let D=0,U=L.length;D<U;D++)L[D]=0}function d(L){g(L,0)}function g(L,D){const U=a.newAttributes,R=a.enabledAttributes,I=a.attributeDivisors;U[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),I[L]!==D&&(i.vertexAttribDivisor(L,D),I[L]=D)}function _(){const L=a.newAttributes,D=a.enabledAttributes;for(let U=0,R=D.length;U<R;U++)D[U]!==L[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function y(L,D,U,R,I,O,B){B===!0?i.vertexAttribIPointer(L,D,U,I,O):i.vertexAttribPointer(L,D,U,R,I,O)}function S(L,D,U,R){x();const I=R.attributes,O=U.getAttributes(),B=D.defaultAttributeValues;for(const H in O){const et=O[H];if(et.location>=0){let Z=I[H];if(Z===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){const nt=Z.normalized,rt=Z.itemSize,Rt=t.get(Z);if(Rt===void 0)continue;const at=Rt.buffer,Et=Rt.type,zt=Rt.bytesPerElement,Ht=Et===i.INT||Et===i.UNSIGNED_INT||Z.gpuType===gh;if(Z.isInterleavedBufferAttribute){const Bt=Z.data,Kt=Bt.isInterleavedBuffer===!0?Bt.stride:Bt.itemSize,ce=Z.offset;if(Bt.isInstancedInterleavedBuffer||Bt.isInstancedBufferAttribute){for(let te=0;te<et.locationSize;te++)g(et.location+te,Bt.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Bt.meshPerAttribute*Bt.count)}else for(let te=0;te<et.locationSize;te++)d(et.location+te);i.bindBuffer(i.ARRAY_BUFFER,at);for(let te=0;te<et.locationSize;te++)y(et.location+te,rt/et.locationSize,Et,nt,Kt*zt,(ce+rt/et.locationSize*te)*zt,Ht)}else{if(Z.isInstancedBufferAttribute){for(let Bt=0;Bt<et.locationSize;Bt++)g(et.location+Bt,Z.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Bt=0;Bt<et.locationSize;Bt++)d(et.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Bt=0;Bt<et.locationSize;Bt++)y(et.location+Bt,rt/et.locationSize,Et,nt,rt*zt,rt/et.locationSize*Bt*zt,Ht)}}else if(B!==void 0){const nt=B[H];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(et.location,nt);break;case 3:i.vertexAttrib3fv(et.location,nt);break;case 4:i.vertexAttrib4fv(et.location,nt);break;default:i.vertexAttrib1fv(et.location,nt)}}}}_()}function E(){X();for(const L in n){const D=n[L];for(const U in D){const R=D[U];for(const I in R){const O=R[I];for(const B in O)f(O[B].object),delete O[B];delete R[I]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;const D=n[L.id];for(const U in D){const R=D[U];for(const I in R){const O=R[I];for(const B in O)f(O[B].object),delete O[B];delete R[I]}}delete n[L.id]}function v(L){for(const D in n){const U=n[D];for(const R in U){const I=U[R];if(I[L.id]===void 0)continue;const O=I[L.id];for(const B in O)f(O[B].object),delete O[B];delete I[L.id]}}}function A(L){for(const D in n){const U=n[D],R=L.isInstancedMesh===!0?L.id:0,I=U[R];if(I!==void 0){for(const O in I){const B=I[O];for(const H in B)f(B[H].object),delete B[H];delete I[O]}delete U[R],Object.keys(U).length===0&&delete n[D]}}}function X(){F(),s=!0,a!==r&&(a=r,c(a.object))}function F(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:X,resetDefaultState:F,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function _x(i,t,e){let n;function r(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function s(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let p=0;p<f;p++)h+=c[p];e.update(h,n,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function vx(i,t,e,n){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(v){return!(v!==Hi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const A=v===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ni&&v!==Ei&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(be("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:S,maxSamples:E,samples:T}}function Mx(i){const t=this;let e=null,n=0,r=!1,a=!1;const s=new or,o=new Ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const p=u.length!==0||h||n!==0||r;return r=h,n=u.length,p},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,p){const m=u.clippingPlanes,x=u.clipIntersection,d=u.clipShadows,g=i.get(u);if(!r||m===null||m.length===0||a&&!d)a?f(null):c();else{const _=a?0:n,y=_*4;let S=g.clippingState||null;l.value=S,S=f(m,h,y,p);for(let E=0;E!==y;++E)S[E]=e[E];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,p,m){const x=u!==null?u.length:0;let d=null;if(x!==0){if(d=l.value,m!==!0||d===null){const g=p+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<g)&&(d=new Float32Array(g));for(let y=0,S=p;y!==x;++y,S+=4)s.copy(u[y]).applyMatrix4(_,o),s.normal.toArray(d,S),d[S+3]=s.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}class Oh extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new vd(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ha(5,5,5),a=new Xi({name:"CubemapFromEquirect",uniforms:Oa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:La});a.uniforms.tEquirect.value=e;const s=new wn(r,a),o=e.minFilter;return e.minFilter===Rr&&(e.minFilter=Yn),new ih(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const a=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,n,r);t.setRenderTarget(a)}}const eu=256,yx=3,Sx=20,Ud=256,Fd=16,bx=3,wx=new W,Tx=new Te;class Xo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ih(1,10,null),this._boxMesh=new wn(new Ha(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,a={}){const{size:s=256,position:o=wx}=a,l=this._renderer;this._setSize(s);const c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Tx));const d=new ih(n,r,f);return d.position.copy(o),d.update(l,t),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=m,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(eu,hd(t))}_fromTexture(t,e){t.mapping===Na||t.mapping===Ts?this._setSize(t.image.length===0?eu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=nu(t,!1,!1),n=Math.log2(t)-yx;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const s=t.width>>e;t.viewport.set(0,0,s,s),a.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Na||t.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=iu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ex(),this._integrationMaterial=Ax());const e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/Fd);for(let s=0;s<=n;s++){const o=Xo.lodToRoughness(s,n);if(s>n-bx)a.roughness.value=o,this._renderCube(t,s,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Ud*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rx());const n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(a,0,n)}}function nu(i,t,e){return new Oh(i,{minFilter:Rr,generateMipmaps:t,type:Ci,colorSpace:As,depthBuffer:e})}function Us(i,t,e){return new Xi({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:$n,blending:La,depthTest:!1,depthWrite:!1})}function Ex(){return Us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ud}u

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
	`)}function Ax(){return Us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fd}},`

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
	`)}function Rx(){return Us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sx}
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
	`)}function iu(){return Us("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ru(){return Us("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cx(i){let t=new WeakMap,e=new WeakMap,n=null;function r(h,p=!1){return h==null?null:p?s(h):a(h)}function a(h){if(h&&h.isTexture){const p=h.mapping;if(p===bl||p===wl)if(t.has(h)){const m=t.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const x=new Oh(m.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,m=p===bl||p===wl,x=p===Na||p===Ts;if(m||x){let d=e.get(h);const g=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Xo(i)),d=m?n.fromEquirectangular(h,d):n.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,e.set(h,d),d.texture;if(d!==void 0)return d.texture;{const _=h.image;return m&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Xo(i)),d=m?n.fromEquirectangular(h):n.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,e.set(h,d),h.addEventListener("dispose",f),d.texture):null}}}return h}function o(h,p){return p===bl?h.mapping=Na:p===wl&&(h.mapping=Ts),h}function l(h){let p=0;const m=6;for(let x=0;x<m;x++)h[x]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(h){const p=h.target;p.removeEventListener("dispose",f);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function Px(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Uo("WebGLRenderer: "+n+" extension not supported."),r}}}function Lx(i,t,e,n){const r={},a=new WeakMap,s=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const d in m.attributes)t.remove(m.attributes[d]);m.removeEventListener("dispose",o),delete r[m.id],s.unregister(m);const x=a.get(m);x&&(t.remove(x),a.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),s.register(x,x.id,x),e.memory.geometries++),x}function f(m){const x=m.attributes;for(const d in x)t.update(x[d],i.ARRAY_BUFFER)}function u(m){const x=m.index,d=m.attributes.position;let g=0;if(d===void 0)return;const _=x!==null?x.array.length:d.array.length/3-1,y=d.count>=65535?pd:dd,S=new y(Math.ceil(_/3)*6,1),E=S.array;if(x!==null){const v=x.array;g=x.version;for(let A=0,X=0;A<_;A+=3){const F=v[A+0],L=v[A+1],D=v[A+2];E[X++]=F,E[X++]=L,E[X++]=L,E[X++]=D,E[X++]=D,E[X++]=F}}else{g=d.version;for(let v=0,A=0;v<_;v+=3){const X=v+0,F=v+1,L=v+2;E[A++]=X,E[A++]=F,E[A++]=F,E[A++]=L,E[A++]=L,E[A++]=X}}S.version=g;const T=a.get(m);T&&t.remove(T),a.set(m,S)}function h(m){const x=a.get(m);if(x){const d=m.index;d!==null&&x.version<d.version&&u(m)}else u(m);return a.get(m)}function p(){for(const m in r){const x=r[m].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:h,dispose:p}}function Ix(i,t,e){let n;function r(u){n=u}let a,s;function o(u){a=u.type,s=u.bytesPerElement}function l(u,h){i.drawElements(n,h,a,u*s),e.update(h,n,1)}function c(u,h,p){p!==0&&(i.drawElementsInstanced(n,h,a,u*s,p),e.update(h,n,p))}function f(u,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,u,0,p);let x=0;for(let d=0;d<p;d++)x+=h[d];e.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Dx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(e.calls++,s){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:Ze("WebGLInfo: Unknown draw mode:",s);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Nx(i,t,e){const n=new WeakMap,r=new nn;function a(s,o,l){const c=s.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let X=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",X)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let S=o.attributes.position.count*y,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const T=new Float32Array(S*E*4*u),v=new fd(T,S,E,u);v.type=Ei,v.needsUpdate=!0;const A=y*4;for(let F=0;F<u;F++){const L=d[F],D=g[F],U=_[F],R=S*E*4*F;for(let I=0;I<L.count;I++){const O=I*A;p===!0&&(r.fromBufferAttribute(L,I),T[R+O+0]=r.x,T[R+O+1]=r.y,T[R+O+2]=r.z,T[R+O+3]=0),m===!0&&(r.fromBufferAttribute(D,I),T[R+O+4]=r.x,T[R+O+5]=r.y,T[R+O+6]=r.z,T[R+O+7]=0),x===!0&&(r.fromBufferAttribute(U,I),T[R+O+8]=r.x,T[R+O+9]=r.y,T[R+O+10]=r.z,T[R+O+11]=U.itemSize===4?r.w:1)}}h={count:u,texture:v,size:new jt(S,E)},n.set(o,h),o.addEventListener("dispose",X)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function Ux(i,t,e,n,r){let a=new WeakMap;function s(c){const f=r.render.frame,u=c.geometry,h=t.get(c,u);if(a.get(h)!==f&&(t.update(h),a.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){const p=c.skeleton;a.get(p)!==f&&(p.update(),a.set(p,f))}return h}function o(){a=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:s,dispose:o}}const Fx={[Xu]:"LINEAR_TONE_MAPPING",[qu]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[$u]:"ACES_FILMIC_TONE_MAPPING",[Zu]:"AGX_TONE_MAPPING",[Ju]:"NEUTRAL_TONE_MAPPING",[Ku]:"CUSTOM_TONE_MAPPING"};function Ox(i,t,e,n,r,a){const s=new mi(t,e,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const f=new gi;f.setAttribute("position",new Bn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Bn([0,2,0,0,2,0],2));const u=new Em({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new wn(f,u),p=new Fh(-1,1,1,-1,0,1);let m=null,x=null,d=!1,g,_=null,y=[],S=!1;this.setSize=function(E,T){s.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let v=0;v<y.length;v++){const A=y[v];A.setSize&&A.setSize(E,T)}},this.setEffects=function(E){y=E,S=y.length>0&&y[0].isRenderPass===!0;const T=s.width,v=s.height;y.length>0&&o===null&&(o=new mi(T,v,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new mi(T,v,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));const A=r===!0&&y.some(X=>X.needsDepthTexture===!0);A!==(s.depthTexture!==null)&&(A===!0&&c===null&&(c=new Jr(T,v),a===!0&&(c.format=Cr,c.type=Ua)),s.dispose(),s.depthTexture=A?c:null,s.resolveDepthBuffer=A,s.storeMultisampledDepthBuffer=A);for(let X=0;X<y.length;X++){const F=y[X];F.setSize&&F.setSize(T,v),A&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(E,T){if(d||E.toneMapping===Wi&&y.length===0)return!1;if(_=T,T!==null){const v=T.width,A=T.height;(s.width!==v||s.height!==A)&&this.setSize(v,A)}return S===!1&&E.setRenderTarget(s),g=E.toneMapping,E.toneMapping=Wi,!0},this.hasRenderPass=function(){return S},this.end=function(E,T){E.toneMapping=g,d=!0;let v=s,A=o;for(let X=0;X<y.length;X++){const F=y[X];F.enabled!==!1&&(F.render(E,A,v,T),F.needsSwap!==!1&&(v=A,A=A===o?l:o))}if(m!==E.outputColorSpace||x!==E.toneMapping){m=E.outputColorSpace,x=E.toneMapping,u.defines={},Ke.getTransfer(m)===en&&(u.defines.SRGB_TRANSFER="");const X=Fx[x];X&&(u.defines[X]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(_),E.render(h,p),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}const Od=new zn,zd=new Jr(1,1),Bd=new Md(1),kd=new fd,Hd=new bp,Gd=new vd,au=[],su=[],ou=new Float32Array(16),lu=new Float32Array(9),cu=new Float32Array(4);function Ga(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let a=au[r];if(a===void 0&&(a=new Float32Array(r),au[r]=a),t!==0){n.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=e,i[s].toArray(a,o)}return a}function Cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nl(i,t){let e=su[t];e===void 0&&(e=new Int32Array(t),su[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2fv(this.addr,t),Pn(e,t)}}function kx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;i.uniform3fv(this.addr,t),Pn(e,t)}}function Hx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4fv(this.addr,t),Pn(e,t)}}function Gx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;cu.set(n),i.uniformMatrix2fv(this.addr,!1,cu),Pn(e,n)}}function Wx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;lu.set(n),i.uniformMatrix3fv(this.addr,!1,lu),Pn(e,n)}}function Vx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;ou.set(n),i.uniformMatrix4fv(this.addr,!1,ou),Pn(e,n)}}function Xx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2iv(this.addr,t),Pn(e,t)}}function Yx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3iv(this.addr,t),Pn(e,t)}}function $x(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4iv(this.addr,t),Pn(e,t)}}function Kx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Zx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2uiv(this.addr,t),Pn(e,t)}}function Jx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3uiv(this.addr,t),Pn(e,t)}}function Qx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4uiv(this.addr,t),Pn(e,t)}}function il(i){return i.version===0&&(i.compareFunction=od,i.needsUpdate=!0),i}function jx(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?a=il(zd):a=Od,e.setTexture2D(t||a,r)}function t_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Hd,r)}function e_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=il(Bd):a=Gd,e.setTextureCube(t||a,r)}function n_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||kd,r)}function i_(i){switch(i){case 5126:return zx;case 35664:return Bx;case 35665:return kx;case 35666:return Hx;case 35674:return Gx;case 35675:return Wx;case 35676:return Vx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return $x;case 5125:return Kx;case 36294:return Zx;case 36295:return Jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}function r_(i,t){i.uniform1fv(this.addr,t)}function a_(i,t){const e=Ga(t,this.size,2);i.uniform2fv(this.addr,e)}function s_(i,t){const e=Ga(t,this.size,3);i.uniform3fv(this.addr,e)}function o_(i,t){const e=Ga(t,this.size,4);i.uniform4fv(this.addr,e)}function l_(i,t){const e=Ga(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function c_(i,t){const e=Ga(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h_(i,t){const e=Ga(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f_(i,t){i.uniform1iv(this.addr,t)}function u_(i,t){i.uniform2iv(this.addr,t)}function d_(i,t){i.uniform3iv(this.addr,t)}function p_(i,t){i.uniform4iv(this.addr,t)}function m_(i,t){i.uniform1uiv(this.addr,t)}function g_(i,t){i.uniform2uiv(this.addr,t)}function x_(i,t){i.uniform3uiv(this.addr,t)}function __(i,t){i.uniform4uiv(this.addr,t)}function v_(i,t,e){const n=this.cache,r=t.length,a=nl(e,r);Cn(n,a)||(i.uniform1iv(this.addr,a),Pn(n,a));let s;this.type===i.SAMPLER_2D_SHADOW?s=il(zd):s=Od;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||s,a[o])}function M_(i,t,e){const n=this.cache,r=t.length,a=nl(e,r);Cn(n,a)||(i.uniform1iv(this.addr,a),Pn(n,a));for(let s=0;s!==r;++s)e.setTexture3D(t[s]||Hd,a[s])}function y_(i,t,e){const n=this.cache,r=t.length,a=nl(e,r);Cn(n,a)||(i.uniform1iv(this.addr,a),Pn(n,a));let s;this.type===i.SAMPLER_CUBE_SHADOW?s=il(Bd):s=Gd;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||s,a[o])}function S_(i,t,e){const n=this.cache,r=t.length,a=nl(e,r);Cn(n,a)||(i.uniform1iv(this.addr,a),Pn(n,a));for(let s=0;s!==r;++s)e.setTexture2DArray(t[s]||kd,a[s])}function b_(i){switch(i){case 5126:return r_;case 35664:return a_;case 35665:return s_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return f_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return S_}}class w_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i_(e.type)}}class T_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}}class E_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(t,e[o.id],n)}}}const Ql=/(\w+)(\])?(\[|\.)?/g;function hu(i,t){i.seq.push(t),i.map[t.id]=t}function A_(i,t,e){const n=i.name,r=n.length;for(Ql.lastIndex=0;;){const a=Ql.exec(n),s=Ql.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){hu(e,c===void 0?new w_(o,i,t):new T_(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new E_(o),hu(e,u)),e=u}}}class Fo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),l=t.getUniformLocation(e,o.name);A_(o,l,this)}const r=[],a=[];for(const s of this.seq)s.type===t.SAMPLER_2D_SHADOW||s.type===t.SAMPLER_CUBE_SHADOW||s.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(t,e,n,r){const a=this.map[e];a!==void 0&&a.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let a=0,s=e.length;a!==s;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,a=t.length;r!==a;++r){const s=t[r];s.id in e&&n.push(s)}return n}}function fu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const R_=37297;let C_=0;function P_(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let s=r;s<a;s++){const o=s+1;n.push(`${o===t?">":" "} ${o}: ${e[s]}`)}return n.join(`
`)}const uu=new Ee;function L_(i){Ke._getMatrix(uu,Ke.workingColorSpace,i);const t=`mat3( ${uu.elements.map(e=>e.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Ho:return[t,"LinearTransferOETF"];case en:return[t,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function du(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+a+`

`+P_(i.getShaderSource(t),o)}else return a}function I_(i,t){const e=L_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const D_={[Xu]:"Linear",[qu]:"Reinhard",[Yu]:"Cineon",[$u]:"ACESFilmic",[Zu]:"AgX",[Ju]:"Neutral",[Ku]:"Custom"};function N_(i,t){const e=D_[t];return e===void 0?(be("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wo=new W;function U_(){Ke.getLuminanceCoefficients(wo);const i=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function O_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function z_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=i.getActiveAttrib(t,r),s=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[s]={type:a.type,location:i.getAttribLocation(t,s),locationSize:o}}return e}function gs(i){return i!==""}function pu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const B_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(B_,k_)}function k_(i,t){const e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sh(e)}const H_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(i){return i.replace(H_,G_)}function G_(i,t,e,n){let r="";for(let a=parseInt(t);a<parseInt(e);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function xu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const W_={[Po]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function V_(i){return W_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const X_={[Ts]:"ENVMAP_MODE_REFRACTION"};function q_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":X_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Y_={[mh]:"ENVMAP_BLENDING_MULTIPLY",[H0]:"ENVMAP_BLENDING_MIX",[G0]:"ENVMAP_BLENDING_ADD"};function $_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Y_[i.combine]||"ENVMAP_BLENDING_NONE"}function K_(i,t,e,n){const r=i.getContext(),a=e.defines;let s=e.vertexShader,o=e.fragmentShader;const l=V_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=q_(e),u=$_(e),h=F_(e),p=O_(a),m=r.createProgram();let x,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(gs).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(gs).join(`
`),d.length>0&&(d+=`
`)):(x=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),d=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Wi?N_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,I_("linearToOutputTexel",e.outputColorSpace),U_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gs).join(`
`)),s=sh(s),s=pu(s,e),s=mu(s,e),o=sh(o),o=pu(o,e),o=mu(o,e),s=gu(s),o=gu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const _=g+x+s,y=g+d+o,S=fu(r,r.VERTEX_SHADER,_),E=fu(r,r.FRAGMENT_SHADER,y);r.attachShader(m,S),r.attachShader(m,E),e.index0AttributeName!==void 0?r.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(F){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(m)||"",D=r.getShaderInfoLog(S)||"",U=r.getShaderInfoLog(E)||"",R=L.trim(),I=D.trim(),O=U.trim();let B=!0,H=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,S,E);else{const et=du(r,S,"vertex"),Z=du(r,E,"fragment");Ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+R+`
`+et+`
`+Z)}else R!==""?be("WebGLProgram: Program Info Log:",R):(I===""||O==="")&&(H=!1);H&&(F.diagnostics={runnable:B,programLog:R,vertexShader:{log:I,prefix:x},fragmentShader:{log:O,prefix:d}})}r.deleteShader(S),r.deleteShader(E),v=new Fo(r,m),A=z_(r,m)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let X=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=r.getProgramParameter(m,R_)),X},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}let Z_=0;class J_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Q_(t),e.set(t,n)),n}}class Q_{constructor(t){this.id=Z_++,this.code=t,this.usedTimes=0}}function j_(i){return i===Zr||i===Bo||i===ko}function tv(i,t,e,n,r,a){const s=new Ah,o=new J_,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,A,X,F,L,D){const U=F.fog,R=L.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?F.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||I,O),H=h[v.type];let et=n.precision;v.precision!==null&&(et=n.getMaxPrecision(v.precision),et!==v.precision&&be("WebGLProgram.getParameters:",v.precision,"not supported, using",et,"instead."));const Z=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,nt=Z!==void 0?Z.length:0;let rt=0;R.morphAttributes.position!==void 0&&(rt=1),R.morphAttributes.normal!==void 0&&(rt=2),R.morphAttributes.color!==void 0&&(rt=3);let Rt,at,Et,zt;if(H){const Wt=Bi[H];Rt=Wt.vertexShader,at=Wt.fragmentShader}else{Rt=v.vertexShader,at=v.fragmentShader;const Wt=o.getVertexShaderStage(v),ue=o.getFragmentShaderStage(v);o.update(v,Wt,ue),Et=Wt.id,zt=ue.id}const Ht=i.getRenderTarget(),Bt=i.state.buffers.depth.getReversed(),Kt=L.isInstancedMesh===!0,ce=L.isBatchedMesh===!0,te=!!v.map,ie=!!v.matcap,Q=!!B,N=Q&&B.isPMREMTexture===!0,Y=!!v.aoMap,K=!!v.lightMap,ct=!!v.bumpMap&&v.wireframe===!1,q=!!v.normalMap,bt=!!v.displacementMap,ot=!!v.emissiveMap,wt=!!v.metalnessMap,xt=!!v.roughnessMap,kt=v.anisotropy>0,k=v.clearcoat>0,It=v.diffuseRoughness>0,pt=v.dispersion>0,Ut=v.retroreflectivity>0,j=v.iridescence>0,Xt=v.sheen>0,vt=v.transmission>0,Ft=kt&&!!v.anisotropyMap,w=k&&!!v.clearcoatMap,b=k&&!!v.clearcoatNormalMap,$=k&&!!v.clearcoatRoughnessMap,ht=It&&!!v.diffuseRoughnessMap,St=j&&!!v.iridescenceMap,Dt=j&&!!v.iridescenceThicknessMap,mt=Xt&&!!v.sheenColorMap,ft=Xt&&!!v.sheenRoughnessMap,Pt=!!v.specularMap,z=!!v.specularColorMap,P=!!v.specularIntensityMap,G=vt&&!!v.transmissionMap,J=vt&&!!v.thicknessMap,Mt=!!v.gradientMap,tt=!!v.alphaMap,it=v.alphaTest>0,dt=!!v.alphaHash,Ct=!!v.extensions;let yt=Wi;v.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(yt=i.toneMapping);const $t=N?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Qt={shaderID:H,shaderType:v.type,shaderName:v.name,vertexShader:Rt,fragmentShader:at,defines:v.defines,customVertexShaderID:Et,customFragmentShaderID:zt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:et,batching:ce,batchingColor:ce&&L._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&L.instanceColor!==null,instancingMorph:Kt&&L.morphTexture!==null,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:te,matcap:ie,envMap:Q,envMapMode:Q&&B.mapping,envMapPMREM:N,envMapMaxLod:N?$t.length-1:null,envMapSize:N?$t[0].width:null,aoMap:Y,lightMap:K,bumpMap:ct,normalMap:q,displacementMap:bt,emissiveMap:ot,normalMapObjectSpace:q&&v.normalMapType===X0,normalMapTangentSpace:q&&v.normalMapType===Jc,packedNormalMap:q&&v.normalMapType===Jc&&j_(v.normalMap.format),metalnessMap:wt,roughnessMap:xt,anisotropy:kt,anisotropyMap:Ft,clearcoat:k,clearcoatMap:w,clearcoatNormalMap:b,clearcoatRoughnessMap:$,diffuseRoughness:It,diffuseRoughnessMap:ht,dispersion:pt,retroreflection:Ut,iridescence:j,iridescenceMap:St,iridescenceThicknessMap:Dt,sheen:Xt,sheenColorMap:mt,sheenRoughnessMap:ft,specularMap:Pt,specularColorMap:z,specularIntensityMap:P,transmission:vt,transmissionMap:G,thicknessMap:J,gradientMap:Mt,opaque:v.transparent===!1&&v.blending===xs&&v.alphaToCoverage===!1,alphaMap:tt,alphaTest:it,alphaHash:dt,combine:v.combine,mapUv:te&&p(v.map.channel),aoMapUv:Y&&p(v.aoMap.channel),lightMapUv:K&&p(v.lightMap.channel),bumpMapUv:ct&&p(v.bumpMap.channel),normalMapUv:q&&p(v.normalMap.channel),displacementMapUv:bt&&p(v.displacementMap.channel),emissiveMapUv:ot&&p(v.emissiveMap.channel),metalnessMapUv:wt&&p(v.metalnessMap.channel),roughnessMapUv:xt&&p(v.roughnessMap.channel),anisotropyMapUv:Ft&&p(v.anisotropyMap.channel),clearcoatMapUv:w&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:St&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ft&&p(v.sheenRoughnessMap.channel),specularMapUv:Pt&&p(v.specularMap.channel),specularColorMapUv:z&&p(v.specularColorMap.channel),specularIntensityMapUv:P&&p(v.specularIntensityMap.channel),transmissionMapUv:G&&p(v.transmissionMap.channel),thicknessMapUv:J&&p(v.thicknessMap.channel),alphaMapUv:tt&&p(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(q||kt),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(te||tt),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&q===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Bt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:rt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:D.filter(Wt=>Wt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:te&&v.map.isVideoTexture===!0&&Ke.getTransfer(v.map.colorSpace)===en,decodeVideoTextureEmissive:ot&&v.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(v.emissiveMap.colorSpace)===en,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ui,flipSided:v.side===$n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ct&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&v.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function x(v){const A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(const X in v.defines)A.push(X),A.push(v.defines[X]);return v.isRawShaderMaterial===!1&&(d(A,v),g(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function d(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function g(v,A){s.disableAll(),A.instancing&&s.enable(0),A.instancingColor&&s.enable(1),A.instancingMorph&&s.enable(2),A.matcap&&s.enable(3),A.envMap&&s.enable(4),A.normalMapObjectSpace&&s.enable(5),A.normalMapTangentSpace&&s.enable(6),A.clearcoat&&s.enable(7),A.iridescence&&s.enable(8),A.alphaTest&&s.enable(9),A.vertexColors&&s.enable(10),A.vertexAlphas&&s.enable(11),A.vertexUv1s&&s.enable(12),A.vertexUv2s&&s.enable(13),A.vertexUv3s&&s.enable(14),A.vertexTangents&&s.enable(15),A.anisotropy&&s.enable(16),A.alphaHash&&s.enable(17),A.batching&&s.enable(18),A.dispersion&&s.enable(19),A.retroreflection&&s.enable(24),A.diffuseRoughness&&s.enable(25),A.batchingColor&&s.enable(20),A.gradientMap&&s.enable(21),A.packedNormalMap&&s.enable(22),A.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),A.fog&&s.enable(0),A.useFog&&s.enable(1),A.flatShading&&s.enable(2),A.logarithmicDepthBuffer&&s.enable(3),A.reversedDepthBuffer&&s.enable(4),A.skinning&&s.enable(5),A.morphTargets&&s.enable(6),A.morphNormals&&s.enable(7),A.morphColors&&s.enable(8),A.premultipliedAlpha&&s.enable(9),A.shadowMapEnabled&&s.enable(10),A.doubleSided&&s.enable(11),A.flipSided&&s.enable(12),A.useDepthPacking&&s.enable(13),A.dithering&&s.enable(14),A.transmission&&s.enable(15),A.sheen&&s.enable(16),A.opaque&&s.enable(17),A.pointsUvs&&s.enable(18),A.decodeVideoTexture&&s.enable(19),A.decodeVideoTextureEmissive&&s.enable(20),A.alphaToCoverage&&s.enable(21),A.numLightProbeGrids>0&&s.enable(22),A.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function _(v){const A=h[v.type];let X;if(A){const F=Bi[A];X=bm.clone(F.uniforms)}else X=v.uniforms;return X}function y(v,A){let X=f.get(A);return X!==void 0?++X.usedTimes:(X=new K_(i,A,v,r),c.push(X),f.set(A,X)),X}function S(v){if(--v.usedTimes===0){const A=c.indexOf(v);c[A]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:T}}function ev(){let i=new WeakMap;function t(s){return i.has(s)}function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,l){i.get(s)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:a}}function nv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _u(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vu(){const i=[];let t=0;const e=[],n=[],r=[];function a(){t=0,e.length=0,n.length=0,r.length=0}function s(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,m,x,d,g){let _=i[t];return _===void 0?(_={id:h.id,object:h,geometry:p,material:m,materialVariant:s(h),groupOrder:x,renderOrder:h.renderOrder,z:d,group:g},i[t]=_):(_.id=h.id,_.object=h,_.geometry=p,_.material=m,_.materialVariant=s(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=d,_.group=g),t++,_}function l(h,p,m,x,d,g,_){_.reversedDepth===!0&&(d=-d);const y=o(h,p,m,x,d,g);m.transmission>0?n.push(y):m.transparent===!0?r.push(y):e.push(y)}function c(h,p,m,x,d,g){const _=o(h,p,m,x,d,g);m.transmission>0?n.unshift(_):m.transparent===!0?r.unshift(_):e.unshift(_)}function f(h,p){e.length>1&&e.sort(h||nv),n.length>1&&n.sort(p||_u),r.length>1&&r.sort(p||_u)}function u(){for(let h=t,p=i.length;h<p;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:a,push:l,unshift:c,finish:u,sort:f}}function iv(){let i=new WeakMap;function t(n,r){const a=i.get(n);let s;return a===void 0?(s=new vu,i.set(n,[s])):r>=a.length?(s=new vu,a.push(s)):s=a[r],s}function e(){i=new WeakMap}return{get:t,dispose:e}}function rv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Te};break;case"SpotLight":e={position:new W,direction:new W,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":e={color:new Te,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function av(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let sv=0;function ov(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function lv(i){const t=new rv,e=av(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const r=new W,a=new Je,s=new Je;function o(c){let f=0,u=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,m=0,x=0,d=0,g=0,_=0,y=0,S=0,E=0,T=0,v=0,A=0,X=0,F=0;c.sort(ov);for(let D=0,U=c.length;D<U;D++){const R=c[D],I=R.color,O=R.intensity,B=R.distance;let H=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Zr?H=R.shadow.map.texture:H=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=I.r*O,u+=I.g*O,h+=I.b*O;else if(R.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(R.sh.coefficients[et],O);F++}else if(R.isSunLight){const et=t.get(R);if(et.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,nt=e.get(R);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=nt,n.sunShadowMap[m]=H;const rt=Z.getViewportCount();for(let Rt=0;Rt<rt;Rt++)n.sunShadowMatrix[x+Rt]=Z.getMatrix(Rt),n.sunShadowCascade[x+Rt]=Z._cascadeData[Rt];x+=rt,m++}n.sun[p]=et,p++}else if(R.isDirectionalLight){const et=t.get(R);if(et.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,nt=e.get(R);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,n.directionalShadow[d]=nt,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=R.shadow.matrix,E++}n.directional[d]=et,d++}else if(R.isSpotLight){const et=t.get(R);et.position.setFromMatrixPosition(R.matrixWorld),et.color.copy(I).multiplyScalar(O),et.distance=B,et.coneCos=Math.cos(R.angle),et.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),et.decay=R.decay,n.spot[_]=et;const Z=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,Z.updateMatrices(R),R.castShadow&&X++),n.spotLightMatrix[_]=Z.matrix,R.castShadow){const nt=e.get(R);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,n.spotShadow[_]=nt,n.spotShadowMap[_]=H,v++}_++}else if(R.isRectAreaLight){const et=t.get(R);et.color.copy(I).multiplyScalar(O),et.halfWidth.set(R.width*.5,0,0),et.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=et,y++}else if(R.isPointLight){const et=t.get(R);if(et.color.copy(R.color).multiplyScalar(R.intensity),et.distance=R.distance,et.decay=R.decay,R.castShadow){const Z=R.shadow,nt=e.get(R);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,nt.shadowCameraNear=Z.camera.near,nt.shadowCameraFar=Z.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=R.shadow.matrix,T++}n.point[g]=et,g++}else if(R.isHemisphereLight){const et=t.get(R);et.skyColor.copy(R.color).multiplyScalar(O),et.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[S]=et,S++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;const L=n.hash;(L.sunLength!==p||L.directionalLength!==d||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==y||L.hemiLength!==S||L.numSunShadows!==m||L.numDirectionalShadows!==E||L.numPointShadows!==T||L.numSpotShadows!==v||L.numSpotMaps!==A||L.numLightProbes!==F)&&(n.sun.length=p,n.directional.length=d,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-X,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=F,L.sunLength=p,L.directionalLength=d,L.pointLength=g,L.spotLength=_,L.rectAreaLength=y,L.hemiLength=S,L.numSunShadows=m,L.numDirectionalShadows=E,L.numPointShadows=T,L.numSpotShadows=v,L.numSpotMaps=A,L.numLightProbes=F,n.version=sv++)}function l(c,f){let u=0,h=0,p=0,m=0,x=0,d=0;const g=f.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){const S=c[_];if(S.isSunLight){const E=n.sun[u];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),u++}else if(S.isDirectionalLight){const E=n.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),h++}else if(S.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),s.identity(),a.copy(S.matrixWorld),a.premultiply(g),s.extractRotation(a),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(s),E.halfHeight.applyMatrix4(s),x++}else if(S.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){const E=n.hemi[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),d++}}}return{setup:o,setupView:l,state:n}}function Mu(i){const t=new lv(i),e=[],n=[],r=[];function a(u){f.camera=u,e.length=0,n.length=0,r.length=0}function s(u){u.isLightProbeGrid?r.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),r.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}const f={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function cv(i){let t=new WeakMap;function e(r,a=0){const s=t.get(r);let o;return s===void 0?(o=new Mu(i),t.set(r,[o])):a>=s.length?(o=new Mu(i),s.push(o)):o=s[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],dv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],yu=new Je,fs=new W,jl=new W;function pv(i,t,e){let n=new Ps;const r=new jt,a=new jt,s=new nn,o=new Am,l=new Rm,c={},f=e.maxTextureSize,u={[Pr]:$n,[$n]:Pr,[ui]:ui},h=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:hv,fragmentShader:fv}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const m=new gi;m.setAttribute("position",new Vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new wn(m,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Po;let g=this.type;this.render=function(T,v,A){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===S0&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Po);const X=i.getRenderTarget(),F=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(La),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=g!==this.type;U&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(I=>I.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,I=T.length;R<I;R++){const O=T[R],B=O.shadow;if(B===void 0){be("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const H=B.getFrameExtents();r.multiply(H),a.copy(B.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(a.x=Math.floor(f/H.x),r.x=a.x*H.x,B.mapSize.x=a.x),r.y>f&&(a.y=Math.floor(f/H.y),r.y=a.y*H.y,B.mapSize.y=a.y));const et=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=et,B.map===null||U===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ps){if(O.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new mi(r.x,r.y,{format:Zr,type:Ci,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new Jr(r.x,r.y,Ei),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=Lr,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Nn,B.map.depthTexture.magFilter=Nn}else O.isPointLight?(B.map=new Oh(r.x),B.map.depthTexture=new Md(r.x,Yi)):(B.map=new mi(r.x,r.y),B.map.depthTexture=new Jr(r.x,r.y,Yi)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=Lr,this.type===Po?(B.map.depthTexture.compareFunction=et?sd:ad,B.map.depthTexture.minFilter=Yn,B.map.depthTexture.magFilter=Yn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Nn,B.map.depthTexture.magFilter=Nn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();O.isPointLight!==!0&&B.updateMatrices(O,A);const nt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:A.layers;for(let rt=0;rt<Z;rt++){const Rt=B.getCamera(rt);if(O.isPointLight){const at=B.camera,Et=B.matrix,zt=O.distance||at.far;zt!==at.far&&(at.far=zt,at.updateProjectionMatrix()),fs.setFromMatrixPosition(O.matrixWorld),at.position.copy(fs),jl.copy(at.position),jl.add(uv[rt]),at.up.copy(dv[rt]),at.lookAt(jl),at.updateMatrixWorld(),Et.makeTranslation(-fs.x,-fs.y,-fs.z),yu.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),B._frustum.setFromProjectionMatrix(yu,at.coordinateSystem,at.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,rt),i.clear();else{rt===0&&(i.setRenderTarget(B.map),i.clear());const at=B.getViewport(rt);s.set(a.x*at.x,a.y*at.y,a.x*at.z,a.y*at.w),D.viewport(s)}n=B.getFrustum(rt),S(v,A,Rt,O,nt,this.type)}B.isPointLightShadow!==!0&&this.type===ps&&_(B,A),B.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(X,F,L)};function _(T,v){const A=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new mi(r.x,r.y,{format:Zr,type:Ci}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,A,h,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,A,p,x,null)}function y(T,v,A,X){let F=null;const L=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)F=L;else if(F=A.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const D=F.uuid,U=v.uuid;let R=c[D];R===void 0&&(R={},c[D]=R);let I=R[U];I===void 0&&(I=F.clone(),R[U]=I,v.addEventListener("dispose",E)),F=I}if(F.visible=v.visible,F.wireframe=v.wireframe,X===ps?F.side=v.shadowSide!==null?v.shadowSide:v.side:F.side=v.shadowSide!==null?v.shadowSide:u[v.side],F.alphaMap=v.alphaMap,F.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,F.map=v.map,F.clipShadows=v.clipShadows,F.clippingPlanes=v.clippingPlanes,F.clipIntersection=v.clipIntersection,F.displacementMap=v.displacementMap,F.displacementScale=v.displacementScale,F.displacementBias=v.displacementBias,F.wireframeLinewidth=v.wireframeLinewidth,F.linewidth=v.linewidth,A.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const D=i.properties.get(F);D.light=A}return F}function S(T,v,A,X,F,L){if(T.visible===!1)return;if(T.layers.test(F)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===ps)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const R=t.update(T),I=T.material;if(Array.isArray(I)){const O=R.groups;for(let B=0,H=O.length;B<H;B++){const et=O[B],Z=I[et.materialIndex];if(Z&&Z.visible){const nt=y(T,Z,X,L);T.onBeforeShadow(i,T,v,A,R,nt,et),i.renderBufferDirect(A,null,R,nt,T,et),T.onAfterShadow(i,T,v,A,R,nt,et)}}}else if(I.visible){const O=y(T,I,X,L);T.onBeforeShadow(i,T,v,A,R,O,null),i.renderBufferDirect(A,null,R,O,T,null),T.onAfterShadow(i,T,v,A,R,O,null)}}const U=T.children;for(let R=0,I=U.length;R<I;R++)S(U[R],v,A,X,F,L)}function E(T){T.target.removeEventListener("dispose",E);for(const A in c){const X=c[A],F=T.target.uuid;F in X&&(X[F].dispose(),delete X[F])}}}function mv(i,t){function e(){let P=!1;const G=new nn;let J=null;const Mt=new nn(0,0,0,0);return{setMask:function(tt){J!==tt&&!P&&(i.colorMask(tt,tt,tt,tt),J=tt)},setLocked:function(tt){P=tt},setClear:function(tt,it,dt,Ct,yt){yt===!0&&(tt*=Ct,it*=Ct,dt*=Ct),G.set(tt,it,dt,Ct),Mt.equals(G)===!1&&(i.clearColor(tt,it,dt,Ct),Mt.copy(G))},reset:function(){P=!1,J=null,Mt.set(-1,0,0,0)}}}function n(){let P=!1,G=!1,J=null,Mt=null,tt=null;return{setReversed:function(it){if(G!==it){const dt=t.get("EXT_clip_control");it?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),G=it;const Ct=tt;tt=null,this.setClear(Ct)}},getReversed:function(){return G},setTest:function(it){it?Bt(i.DEPTH_TEST):Kt(i.DEPTH_TEST)},setMask:function(it){J!==it&&!P&&(i.depthMask(it),J=it)},setFunc:function(it){if(G&&(it=np[it]),Mt!==it){switch(it){case dc:i.depthFunc(i.NEVER);break;case pc:i.depthFunc(i.ALWAYS);break;case mc:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case gc:i.depthFunc(i.EQUAL);break;case xc:i.depthFunc(i.GEQUAL);break;case _c:i.depthFunc(i.GREATER);break;case vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=it}},setLocked:function(it){P=it},setClear:function(it){tt!==it&&(tt=it,G&&(it=1-it),i.clearDepth(it))},reset:function(){P=!1,J=null,Mt=null,tt=null,G=!1}}}function r(){let P=!1,G=null,J=null,Mt=null,tt=null,it=null,dt=null,Ct=null,yt=null;return{setTest:function($t){P||($t?Bt(i.STENCIL_TEST):Kt(i.STENCIL_TEST))},setMask:function($t){G!==$t&&!P&&(i.stencilMask($t),G=$t)},setFunc:function($t,Qt,Wt){(J!==$t||Mt!==Qt||tt!==Wt)&&(i.stencilFunc($t,Qt,Wt),J=$t,Mt=Qt,tt=Wt)},setOp:function($t,Qt,Wt){(it!==$t||dt!==Qt||Ct!==Wt)&&(i.stencilOp($t,Qt,Wt),it=$t,dt=Qt,Ct=Wt)},setLocked:function($t){P=$t},setClear:function($t){yt!==$t&&(i.clearStencil($t),yt=$t)},reset:function(){P=!1,G=null,J=null,Mt=null,tt=null,it=null,dt=null,Ct=null,yt=null}}}const a=new e,s=new n,o=new r;let l={};const c=new WeakMap;let f={},u={},h={},p=new WeakMap,m=[],x=null,d=!1,g=null,_=null,y=null,S=null,E=null,T=null,v=null,A=new Te(0,0,0),X=0,F=!1,L=null,D=null,U=null,R=null,I=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,H=0;const et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(et)[1]),B=H>=1):et.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),B=H>=2);let Z=null,nt={};const rt=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),at=new nn().fromArray(rt),Et=new nn().fromArray(Rt);function zt(P,G,J,Mt){const tt=new Uint8Array(4),it=i.createTexture();i.bindTexture(P,it),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<J;dt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(G,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(G+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return it}const Ht={};Ht[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ht[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ht[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Bt(i.DEPTH_TEST),s.setFunc(ws),ct(!1),q(uf),Bt(i.CULL_FACE),Y(La);function Bt(P){f[P]!==!0&&(i.enable(P),f[P]=!0)}function Kt(P){f[P]!==!1&&(i.disable(P),f[P]=!1)}function ce(P,G){return h[P]!==G?(i.bindFramebuffer(P,G),h[P]=G,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=G),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=G),!0):!1}function te(P,G){let J=m,Mt=!1;if(P){J=p.get(G),J===void 0&&(J=[],p.set(G,J));const tt=P.textures;if(J.length!==tt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let it=0,dt=tt.length;it<dt;it++)J[it]=i.COLOR_ATTACHMENT0+it;J.length=tt.length,Mt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(J)}function ie(P){return x!==P?(i.useProgram(P),x=P,!0):!1}const Q={[Ea]:i.FUNC_ADD,[w0]:i.FUNC_SUBTRACT,[T0]:i.FUNC_REVERSE_SUBTRACT};Q[E0]=i.MIN,Q[A0]=i.MAX;const N={[R0]:i.ZERO,[C0]:i.ONE,[P0]:i.SRC_COLOR,[Wu]:i.SRC_ALPHA,[F0]:i.SRC_ALPHA_SATURATE,[N0]:i.DST_COLOR,[I0]:i.DST_ALPHA,[L0]:i.ONE_MINUS_SRC_COLOR,[Vu]:i.ONE_MINUS_SRC_ALPHA,[U0]:i.ONE_MINUS_DST_COLOR,[D0]:i.ONE_MINUS_DST_ALPHA,[O0]:i.CONSTANT_COLOR,[z0]:i.ONE_MINUS_CONSTANT_COLOR,[B0]:i.CONSTANT_ALPHA,[k0]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(P,G,J,Mt,tt,it,dt,Ct,yt,$t){if(P===La){d===!0&&(Kt(i.BLEND),d=!1);return}if(d===!1&&(Bt(i.BLEND),d=!0),P!==b0){if(P!==g||$t!==F){if((_!==Ea||E!==Ea)&&(i.blendEquation(i.FUNC_ADD),_=Ea,E=Ea),$t)switch(P){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case df:i.blendFunc(i.ONE,i.ONE);break;case pf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",P);break}else switch(P){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case df:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pf:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mf:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",P);break}y=null,S=null,T=null,v=null,A.set(0,0,0),X=0,g=P,F=$t}return}tt=tt||G,it=it||J,dt=dt||Mt,(G!==_||tt!==E)&&(i.blendEquationSeparate(Q[G],Q[tt]),_=G,E=tt),(J!==y||Mt!==S||it!==T||dt!==v)&&(i.blendFuncSeparate(N[J],N[Mt],N[it],N[dt]),y=J,S=Mt,T=it,v=dt),(Ct.equals(A)===!1||yt!==X)&&(i.blendColor(Ct.r,Ct.g,Ct.b,yt),A.copy(Ct),X=yt),g=P,F=!1}function K(P,G){P.side===ui?Kt(i.CULL_FACE):Bt(i.CULL_FACE);let J=P.side===$n;G&&(J=!J),ct(J),P.blending===xs&&P.transparent===!1?Y(La):Y(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),s.setFunc(P.depthFunc),s.setTest(P.depthTest),s.setMask(P.depthWrite),a.setMask(P.colorWrite);const Mt=P.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ot(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Bt(i.SAMPLE_ALPHA_TO_COVERAGE):Kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function q(P){P!==v0?(Bt(i.CULL_FACE),P!==D&&(P===uf?i.cullFace(i.BACK):P===M0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Kt(i.CULL_FACE),D=P}function bt(P){P!==U&&(B&&i.lineWidth(P),U=P)}function ot(P,G,J){P?(Bt(i.POLYGON_OFFSET_FILL),(R!==G||I!==J)&&(R=G,I=J,s.getReversed()&&(G=-G,J=-J),i.polygonOffset(G,J))):Kt(i.POLYGON_OFFSET_FILL)}function wt(P){P?Bt(i.SCISSOR_TEST):Kt(i.SCISSOR_TEST)}function xt(P){P===void 0&&(P=i.TEXTURE0+O-1),Z!==P&&(i.activeTexture(P),Z=P)}function kt(P,G,J){J===void 0&&(Z===null?J=i.TEXTURE0+O-1:J=Z);let Mt=nt[J];Mt===void 0&&(Mt={type:void 0,texture:void 0},nt[J]=Mt),(Mt.type!==P||Mt.texture!==G)&&(Z!==J&&(i.activeTexture(J),Z=J),i.bindTexture(P,G||Ht[P]),Mt.type=P,Mt.texture=G)}function k(){const P=nt[Z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function Ut(){try{i.texSubImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function j(){try{i.texSubImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function vt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function Ft(){try{i.texStorage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function w(){try{i.texStorage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function b(){try{i.texImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function $(){try{i.texImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function ht(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function St(P,G){u[P]!==G&&(i.pixelStorei(P,G),u[P]=G)}function Dt(P){at.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),at.copy(P))}function mt(P){Et.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Et.copy(P))}function ft(P,G){let J=c.get(G);J===void 0&&(J=new WeakMap,c.set(G,J));let Mt=J.get(P);Mt===void 0&&(Mt=i.getUniformBlockIndex(G,P.name),i.uniformBlockBinding(G,Mt,Mt),J.set(P,Mt))}function Pt(P,G,J){const tt=c.get(G).get(P);l[tt]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,tt,J),l[tt]=J)}function z(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},Z=null,nt={},h={},l={},p=new WeakMap,m=[],x=null,d=!1,g=null,_=null,y=null,S=null,E=null,T=null,v=null,A=new Te(0,0,0),X=0,F=!1,L=null,D=null,U=null,R=null,I=null,at.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Bt,disable:Kt,bindFramebuffer:ce,drawBuffers:te,useProgram:ie,setBlending:Y,setMaterial:K,setFlipSided:ct,setCullFace:q,setLineWidth:bt,setPolygonOffset:ot,setScissorTest:wt,activeTexture:xt,bindTexture:kt,unbindTexture:k,compressedTexImage2D:It,compressedTexImage3D:pt,texImage2D:b,texImage3D:$,pixelStorei:St,getParameter:ht,updateUBOMapping:ft,uniformBlockBinding:Pt,texStorage2D:Ft,texStorage3D:w,texSubImage2D:Ut,texSubImage3D:j,compressedTexSubImage2D:Xt,compressedTexSubImage3D:vt,scissor:Dt,viewport:mt,reset:z}}function gv(i,t,e,n,r,a,s){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,f=new WeakMap,u=new Set;let h;const p=new WeakMap,m=new Set,x=new FinalizationRegistry(w=>m.delete(w));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,b){return d?new OffscreenCanvas(w,b):Go("canvas")}function _(w,b,$){let ht=1;const St=Ft(w);if((St.width>$||St.height>$)&&(ht=$/Math.max(St.width,St.height)),ht<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Dt=Math.floor(ht*St.width),mt=Math.floor(ht*St.height);h===void 0&&(h=g(Dt,mt));const ft=b?g(Dt,mt):h;return ft.width=Dt,ft.height=mt,ft.getContext("2d").drawImage(w,0,0,Dt,mt),be("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Dt+"x"+mt+")."),ft}else return"data"in w&&be("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),w;return w}function y(w){return w.generateMipmaps}function S(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,b,$,ht,St,Dt=!1){if(w!==null){if(i[w]!==void 0)return i[w];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let mt;ht&&(mt=t.get("EXT_texture_norm16"),mt||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=b;if(b===i.RED&&($===i.FLOAT&&(ft=i.R32F),$===i.HALF_FLOAT&&(ft=i.R16F),$===i.UNSIGNED_BYTE&&(ft=i.R8),$===i.UNSIGNED_SHORT&&mt&&(ft=mt.R16_EXT),$===i.SHORT&&mt&&(ft=mt.R16_SNORM_EXT)),b===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ft=i.R8UI),$===i.UNSIGNED_SHORT&&(ft=i.R16UI),$===i.UNSIGNED_INT&&(ft=i.R32UI),$===i.BYTE&&(ft=i.R8I),$===i.SHORT&&(ft=i.R16I),$===i.INT&&(ft=i.R32I)),b===i.RG&&($===i.FLOAT&&(ft=i.RG32F),$===i.HALF_FLOAT&&(ft=i.RG16F),$===i.UNSIGNED_BYTE&&(ft=i.RG8),$===i.UNSIGNED_SHORT&&mt&&(ft=mt.RG16_EXT),$===i.SHORT&&mt&&(ft=mt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ft=i.RG8UI),$===i.UNSIGNED_SHORT&&(ft=i.RG16UI),$===i.UNSIGNED_INT&&(ft=i.RG32UI),$===i.BYTE&&(ft=i.RG8I),$===i.SHORT&&(ft=i.RG16I),$===i.INT&&(ft=i.RG32I)),b===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),$===i.UNSIGNED_INT&&(ft=i.RGB32UI),$===i.BYTE&&(ft=i.RGB8I),$===i.SHORT&&(ft=i.RGB16I),$===i.INT&&(ft=i.RGB32I)),b===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),$===i.UNSIGNED_INT&&(ft=i.RGBA32UI),$===i.BYTE&&(ft=i.RGBA8I),$===i.SHORT&&(ft=i.RGBA16I),$===i.INT&&(ft=i.RGBA32I)),b===i.RGB&&($===i.UNSIGNED_SHORT&&mt&&(ft=mt.RGB16_EXT),$===i.SHORT&&mt&&(ft=mt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),b===i.RGBA){const Pt=Dt?Ho:Ke.getTransfer(St);$===i.FLOAT&&(ft=i.RGBA32F),$===i.HALF_FLOAT&&(ft=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ft=Pt===en?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&mt&&(ft=mt.RGBA16_EXT),$===i.SHORT&&mt&&(ft=mt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function v(w,b){let $;return w?b===null||b===Yi||b===Ua?$=i.DEPTH24_STENCIL8:b===Ei?$=i.DEPTH32F_STENCIL8:b===Es&&($=i.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Yi||b===Ua?$=i.DEPTH_COMPONENT24:b===Ei?$=i.DEPTH_COMPONENT32F:b===Es&&($=i.DEPTH_COMPONENT16),$}function A(w,b){return y(w)===!0||w.isFramebufferTexture&&w.minFilter!==Nn&&w.minFilter!==Yn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function X(w){const b=new WeakRef(w);n.get(w).__ref=b,m.add(b),x.register(w,b,b)}function F(w){const b=n.get(w).__ref;b!==void 0&&(m.delete(b),x.unregister(b))}function L(w){U(w.target)}function D(w){R(w.target)}function U(w){w.removeEventListener("dispose",L),F(w),O(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&u.delete(w)}function R(w){w.removeEventListener("dispose",D),F(w),H(w)}function I(){for(const w of m){const b=w.deref();b!==void 0&&(b.isRenderTarget===!0?R(b):U(b))}m.clear(),u.clear()}function O(w){const b=n.get(w);if(b.__webglInit===void 0)return;const $=w.source,ht=p.get($);if(ht){const St=ht[b.__cacheKey];St.usedTimes--,St.usedTimes===0&&B(w),Object.keys(ht).length===0&&p.delete($)}n.remove(w)}function B(w){const b=n.get(w);i.deleteTexture(b.__webglTexture);const $=w.source,ht=p.get($);delete ht[b.__cacheKey],s.memory.textures--}function H(w){const b=n.get(w);b.__depthDisposeCallback&&b.__depthDisposeCallback();const $=w.depthTexture;if($&&$.renderTarget===w&&U($),w.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(b.__webglFramebuffer[St]))for(let Dt=0;Dt<b.__webglFramebuffer[St].length;Dt++)i.deleteFramebuffer(b.__webglFramebuffer[St][Dt]);else i.deleteFramebuffer(b.__webglFramebuffer[St]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[St])}else{if(Array.isArray(b.__webglFramebuffer))for(let St=0;St<b.__webglFramebuffer.length;St++)i.deleteFramebuffer(b.__webglFramebuffer[St]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let St=0;St<b.__webglColorRenderbuffer.length;St++)b.__webglColorRenderbuffer[St]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[St]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ht=w.textures;for(let St=0,Dt=ht.length;St<Dt;St++){const mt=n.get(ht[St]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),s.memory.textures--),n.remove(ht[St])}n.remove(w)}let et=0;function Z(){et=0}function nt(){return et}function rt(w){et=w}function Rt(){const w=et;return w>=r.maxTextures&&be("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),et+=1,w}function at(w){const b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.mipmapsAutoUpdate),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function Et(w,b){const $=n.get(w);if(w.isVideoTexture&&Xt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&$.__version!==w.version){const ht=w.image;if(ht===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{K($,w,b);return}}else w.isExternalTexture&&($.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+b)}function zt(w,b){const $=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&$.__version!==w.version){K($,w,b);return}else w.isExternalTexture&&($.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+b)}function Ht(w,b){const $=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&$.__version!==w.version){K($,w,b);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+b)}function Bt(w,b){const $=n.get(w);if(w.version>0&&$.__version!==w.version){ct($,w,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+b)}const Kt={[Kr]:i.REPEAT,[lr]:i.CLAMP_TO_EDGE,[Mc]:i.MIRRORED_REPEAT},ce={[Nn]:i.NEAREST,[W0]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[Tl]:i.LINEAR_MIPMAP_NEAREST,[Rr]:i.LINEAR_MIPMAP_LINEAR},te={[Y0]:i.NEVER,[od]:i.ALWAYS,[$0]:i.LESS,[ad]:i.LEQUAL,[K0]:i.EQUAL,[sd]:i.GEQUAL,[Z0]:i.GREATER,[J0]:i.NOTEQUAL};function ie(w,b){if(b.type===Ei&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Yn||b.magFilter===Tl||b.magFilter===Zs||b.magFilter===Rr||b.minFilter===Yn||b.minFilter===Tl||b.minFilter===Zs||b.minFilter===Rr)&&be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Kt[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Kt[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Kt[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ce[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ce[b.minFilter]),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,te[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Nn||b.minFilter!==Zs&&b.minFilter!==Rr||b.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Q(w,b){let $=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",L),X(b));const ht=b.source;let St=p.get(ht);St===void 0&&(St={},p.set(ht,St));const Dt=at(b);if(Dt!==w.__cacheKey){St[Dt]===void 0&&(St[Dt]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,$=!0),St[Dt].usedTimes++;const mt=St[w.__cacheKey];mt!==void 0&&(St[w.__cacheKey].usedTimes--,mt.usedTimes===0&&B(b)),w.__cacheKey=Dt,w.__webglTexture=St[Dt].texture}return $}function N(w,b,$){return Math.floor(Math.floor(w/$)/b)}function Y(w,b,$,ht){const Dt=w.updateRanges;if(Dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,$,ht,b.data);else{Dt.sort((P,G)=>P.start-G.start);let mt=0;for(let P=1;P<Dt.length;P++){const G=Dt[mt],J=Dt[P],Mt=G.start+G.count,tt=N(J.start,b.width,4),it=N(G.start,b.width,4);J.start<=Mt+1&&tt===it&&N(J.start+J.count-1,b.width,4)===tt?G.count=Math.max(G.count,J.start+J.count-G.start):(++mt,Dt[mt]=J)}Dt.length=mt+1;const ft=e.getParameter(i.UNPACK_ROW_LENGTH),Pt=e.getParameter(i.UNPACK_SKIP_PIXELS),z=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let P=0,G=Dt.length;P<G;P++){const J=Dt[P],Mt=Math.floor(J.start/4),tt=Math.ceil(J.count/4),it=Mt%b.width,dt=Math.floor(Mt/b.width),Ct=tt,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(i.TEXTURE_2D,0,it,dt,Ct,yt,$,ht,b.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,z)}}function K(w,b,$){let ht=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=i.TEXTURE_3D);const St=Q(w,b),Dt=b.source;e.bindTexture(ht,w.__webglTexture,i.TEXTURE0+$);const mt=n.get(Dt);if(Dt.version!==mt.__version||St===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const yt=Ke.getPrimaries(Ke.workingColorSpace),$t=b.colorSpace===Ar?null:Ke.getPrimaries(b.colorSpace),Qt=b.colorSpace===Ar||yt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Pt=_(b.image,!1,r.maxTextureSize);Pt=vt(b,Pt);const z=a.convert(b.format,b.colorSpace),P=a.convert(b.type);let G=T(b.internalFormat,z,P,b.normalized,b.colorSpace,b.isVideoTexture);ie(ht,b);let J;const Mt=b.mipmaps,tt=b.isVideoTexture!==!0,it=mt.__version===void 0||St===!0,dt=Dt.dataReady,Ct=A(b,Pt);if(b.isDepthTexture)G=v(b.format===Cr,b.type),it&&(tt?e.texStorage2D(i.TEXTURE_2D,1,G,Pt.width,Pt.height):e.texImage2D(i.TEXTURE_2D,0,G,Pt.width,Pt.height,0,z,P,null));else if(b.isDataTexture)if(Mt.length>0){tt&&it&&e.texStorage2D(i.TEXTURE_2D,Ct,G,Mt[0].width,Mt[0].height);for(let yt=0,$t=Mt.length;yt<$t;yt++)J=Mt[yt],tt?dt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,J.width,J.height,z,P,J.data):e.texImage2D(i.TEXTURE_2D,yt,G,J.width,J.height,0,z,P,J.data);b.generateMipmaps=!1}else tt?(it&&e.texStorage2D(i.TEXTURE_2D,Ct,G,Pt.width,Pt.height),dt&&Y(b,Pt,z,P)):e.texImage2D(i.TEXTURE_2D,0,G,Pt.width,Pt.height,0,z,P,Pt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){tt&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,G,Mt[0].width,Mt[0].height,Pt.depth);for(let yt=0,$t=Mt.length;yt<$t;yt++)if(J=Mt[yt],b.format!==Hi)if(z!==null)if(tt){if(dt)if(b.layerUpdates.size>0){const Qt=tu(J.width,J.height,b.format,b.type);for(const Wt of b.layerUpdates){const ue=J.data.subarray(Wt*Qt/J.data.BYTES_PER_ELEMENT,(Wt+1)*Qt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Wt,J.width,J.height,1,z,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,J.width,J.height,Pt.depth,z,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,G,J.width,J.height,Pt.depth,0,J.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,J.width,J.height,Pt.depth,z,P,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,G,J.width,J.height,Pt.depth,0,z,P,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{tt&&it&&e.texStorage2D(i.TEXTURE_2D,Ct,G,Mt[0].width,Mt[0].height);for(let yt=0,$t=Mt.length;yt<$t;yt++)J=Mt[yt],b.format!==Hi?z!==null?tt?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,J.width,J.height,z,J.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,G,J.width,J.height,0,J.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?dt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,J.width,J.height,z,P,J.data):e.texImage2D(i.TEXTURE_2D,yt,G,J.width,J.height,0,z,P,J.data)}else if(b.isDataArrayTexture)if(tt){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,G,Pt.width,Pt.height,Pt.depth),dt)if(b.layerUpdates.size>0){const yt=tu(Pt.width,Pt.height,b.format,b.type);for(const $t of b.layerUpdates){const Qt=Pt.data.subarray($t*yt/Pt.data.BYTES_PER_ELEMENT,($t+1)*yt/Pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,Pt.width,Pt.height,1,z,P,Qt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pt.width,Pt.height,Pt.depth,z,P,Pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,Pt.width,Pt.height,Pt.depth,0,z,P,Pt.data);else if(b.isData3DTexture)tt?(it&&e.texStorage3D(i.TEXTURE_3D,Ct,G,Pt.width,Pt.height,Pt.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pt.width,Pt.height,Pt.depth,z,P,Pt.data)):e.texImage3D(i.TEXTURE_3D,0,G,Pt.width,Pt.height,Pt.depth,0,z,P,Pt.data);else if(b.isFramebufferTexture){if(it)if(tt)e.texStorage2D(i.TEXTURE_2D,Ct,G,Pt.width,Pt.height);else{let yt=Pt.width,$t=Pt.height;for(let Qt=0;Qt<Ct;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,G,yt,$t,0,z,P,null),yt>>=1,$t>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const yt=i.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),Pt.parentNode!==yt){yt.appendChild(Pt),u.add(b),yt.onpaint=$t=>{const Qt=$t.changedElements;for(const Wt of u)Qt.includes(Wt.image)&&(Wt.needsUpdate=!0)},yt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Pt);else{const Qt=i.RGBA,Wt=i.RGBA,ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qt,Wt,ue,Pt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(tt&&it){const yt=Ft(Mt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,G,yt.width,yt.height)}for(let yt=0,$t=Mt.length;yt<$t;yt++)J=Mt[yt],tt?dt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,z,P,J):e.texImage2D(i.TEXTURE_2D,yt,G,z,P,J);b.generateMipmaps=!1}else if(tt){if(it){const yt=Ft(Pt);e.texStorage2D(i.TEXTURE_2D,Ct,G,yt.width,yt.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,z,P,Pt)}else e.texImage2D(i.TEXTURE_2D,0,G,z,P,Pt);y(b)&&b.mipmapsAutoUpdate===!0&&S(ht),mt.__version=Dt.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function ct(w,b,$){if(b.image.length!==6)return;const ht=Q(w,b),St=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+$);const Dt=n.get(St);if(St.version!==Dt.__version||ht===!0){e.activeTexture(i.TEXTURE0+$);const mt=Ke.getPrimaries(Ke.workingColorSpace),ft=b.colorSpace===Ar?null:Ke.getPrimaries(b.colorSpace),Pt=b.colorSpace===Ar||mt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const z=b.isCompressedTexture||b.image[0].isCompressedTexture,P=b.image[0]&&b.image[0].isDataTexture,G=[];for(let Wt=0;Wt<6;Wt++)!z&&!P?G[Wt]=_(b.image[Wt],!0,r.maxCubemapSize):G[Wt]=P?b.image[Wt].image:b.image[Wt],G[Wt]=vt(b,G[Wt]);const J=G[0],Mt=a.convert(b.format,b.colorSpace),tt=a.convert(b.type);let it=T(b.internalFormat,Mt,tt,b.normalized,b.colorSpace);const dt=b.isVideoTexture!==!0,Ct=Dt.__version===void 0||ht===!0,yt=St.dataReady;let $t=A(b,J);ie(i.TEXTURE_CUBE_MAP,b);let Qt;if(b.isDepthTexture){if(it=v(b.format===Cr,b.type),Ct)if(dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,it,J.width,J.height);else for(let Wt=0;Wt<6;Wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,it,J.width,J.height,0,Mt,tt,null)}else if(z){dt&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,it,J.width,J.height);for(let Wt=0;Wt<6;Wt++){Qt=G[Wt].mipmaps;for(let ue=0;ue<Qt.length;ue++){const Oe=Qt[ue];b.format!==Hi?Mt!==null?dt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ue,0,0,Oe.width,Oe.height,Mt,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ue,it,Oe.width,Oe.height,0,Oe.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ue,0,0,Oe.width,Oe.height,Mt,tt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ue,it,Oe.width,Oe.height,0,Mt,tt,Oe.data)}}}else{if(Qt=b.mipmaps,dt&&Ct){Qt.length>0&&$t++;const Wt=Ft(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,it,Wt.width,Wt.height)}for(let Wt=0;Wt<6;Wt++)if(P){dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,G[Wt].width,G[Wt].height,Mt,tt,G[Wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,it,G[Wt].width,G[Wt].height,0,Mt,tt,G[Wt].data);for(let ue=0;ue<Qt.length;ue++){const Ve=Qt[ue].image[Wt].image;dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ue+1,0,0,Ve.width,Ve.height,Mt,tt,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ue+1,it,Ve.width,Ve.height,0,Mt,tt,Ve.data)}}else{dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,Mt,tt,G[Wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,it,Mt,tt,G[Wt]);for(let ue=0;ue<Qt.length;ue++){const Oe=Qt[ue];dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ue+1,0,0,Mt,tt,Oe.image[Wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ue+1,it,Mt,tt,Oe.image[Wt])}}}y(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Dt.__version=St.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function q(w,b,$,ht,St,Dt){const mt=a.convert($.format,$.colorSpace),ft=a.convert($.type),Pt=T($.internalFormat,mt,ft,$.normalized,$.colorSpace),z=n.get(b),P=n.get($);if(P.__renderTarget=b,!z.__hasExternalTextures){const G=Math.max(1,b.width>>Dt),J=Math.max(1,b.height>>Dt);St===i.TEXTURE_3D||St===i.TEXTURE_2D_ARRAY?e.texImage3D(St,Dt,Pt,G,J,b.depth,0,mt,ft,null):e.texImage2D(St,Dt,Pt,G,J,0,mt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),j(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,St,P.__webglTexture,0,Ut(b)):(St===i.TEXTURE_2D||St>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,St,P.__webglTexture,Dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(w,b,$){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer){const ht=b.depthTexture,St=ht&&ht.isDepthTexture?ht.type:null,Dt=v(b.stencilBuffer,St),mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;j(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(b),Dt,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(b),Dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,w)}else{const ht=b.textures;for(let St=0;St<ht.length;St++){const Dt=ht[St],mt=a.convert(Dt.format,Dt.colorSpace),ft=a.convert(Dt.type),Pt=T(Dt.internalFormat,mt,ft,Dt.normalized,Dt.colorSpace);j(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(b),Pt,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(b),Pt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(w,b,$){const ht=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const St=n.get(b.depthTexture);St.__renderTarget=b;const Dt=ht?b.depthTexture.image[0]:b.depthTexture.image;(!St.__webglTexture||Dt.width!==b.width||Dt.height!==b.height)&&(Dt.width=b.width,Dt.height=b.height,b.depthTexture.needsUpdate=!0),ht?Bt(b.depthTexture,0):Et(b.depthTexture,0);const mt=St.__webglTexture,ft=Ut(b),Pt=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,z=b.depthTexture.format===Cr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Lr)j(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,Pt,mt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,z,Pt,mt,0);else if(b.depthTexture.format===Cr)j(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,Pt,mt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,z,Pt,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(w){const b=n.get(w),$=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){const ht=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ht){const St=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",St)};ht.addEventListener("dispose",St),b.__depthDisposeCallback=St}b.__boundDepthTexture=ht}if(w.depthTexture&&!b.__autoAllocateDepthBuffer)if($)for(let ht=0;ht<6;ht++)ot(b.__webglFramebuffer[ht],w,ht);else w.texture.mipmaps.length>0?ot(b.__webglFramebuffer[0],w,0):ot(b.__webglFramebuffer,w,0);else if($){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=i.createRenderbuffer(),bt(b.__webglDepthbuffer[ht],w,!1);else{const St=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=b.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Dt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),bt(b.__webglDepthbuffer,w,!1);else{const St=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(w,b,$){const ht=n.get(w);b!==void 0&&q(ht.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&wt(w)}function kt(w){const b=w.texture,$=n.get(w),ht=n.get(b);w.addEventListener("dispose",D),X(w);const St=w.textures,Dt=w.isWebGLCubeRenderTarget===!0,mt=St.length>1;if(mt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=b.version,s.memory.textures++),Dt){$.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(b.mipmaps.length>0){$.__webglFramebuffer[ft]=[];for(let Pt=0;Pt<b.mipmaps.length;Pt++)$.__webglFramebuffer[ft][Pt]=i.createFramebuffer()}else $.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(b.mipmaps.length>0){$.__webglFramebuffer=[];for(let ft=0;ft<b.mipmaps.length;ft++)$.__webglFramebuffer[ft]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(mt)for(let ft=0,Pt=St.length;ft<Pt;ft++){const z=n.get(St[ft]);z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture(),s.memory.textures++)}if(w.samples>0&&j(w)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ft=0;ft<St.length;ft++){const Pt=St[ft];$.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ft]);const z=a.convert(Pt.format,Pt.colorSpace),P=a.convert(Pt.type),G=T(Pt.internalFormat,z,P,Pt.normalized,Pt.colorSpace,w.isXRRenderTarget===!0),J=Ut(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,G,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,$.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),bt($.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),ie(i.TEXTURE_CUBE_MAP,b);for(let ft=0;ft<6;ft++)if(b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)q($.__webglFramebuffer[ft][Pt],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Pt);else q($.__webglFramebuffer[ft],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);y(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let ft=0,Pt=St.length;ft<Pt;ft++){const z=St[ft],P=n.get(z);let G=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(G=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,P.__webglTexture),ie(G,z),q($.__webglFramebuffer,w,z,i.COLOR_ATTACHMENT0+ft,G,0),y(z)&&S(G)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ft=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,ht.__webglTexture),ie(ft,b),b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)q($.__webglFramebuffer[Pt],w,b,i.COLOR_ATTACHMENT0,ft,Pt);else q($.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,ft,0);y(b)?S(ft):b.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&wt(w)}function k(w){const b=w.textures;for(let $=0,ht=b.length;$<ht;$++){const St=b[$];if(y(St)&&St.mipmapsAutoUpdate===!0){const Dt=E(w),mt=n.get(St).__webglTexture;e.bindTexture(Dt,mt),S(Dt),e.unbindTexture()}}}const It=[];function pt(w){if(w.samples>0){if(j(w)===!1){const b=w.textures,$=w.width,ht=w.height;let St=i.COLOR_BUFFER_BIT;const Dt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(w),ft=b.length>1;if(ft)for(let z=0;z<b.length;z++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let z=0;z<b.length;z++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(St|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(St|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[z]);const P=n.get(b[z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,$,ht,0,0,$,ht,St,i.NEAREST),l===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+z),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&It.push(Dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let z=0;z<b.length;z++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,mt.__webglColorRenderbuffer[z]);const P=n.get(b[z]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ut(w){return Math.min(r.maxSamples,w.samples)}function j(w){const b=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Xt(w){const b=s.render.frame;f.get(w)!==b&&(f.set(w,b),w.update())}function vt(w,b){const $=w.colorSpace,ht=w.format,St=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||$!==As&&$!==Ar&&(Ke.getTransfer($)===en?(ht!==Hi||St!==ni)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",$)),b}function Ft(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=Z,this.getTextureUnits=nt,this.setTextureUnits=rt,this.setTexture2D=Et,this.setTexture2DArray=zt,this.setTexture3D=Ht,this.setTextureCube=Bt,this.rebindTextures=xt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=j,this.dispose=I}function xv(i,t){function e(n,r=Ar){let a;const s=Ke.getTransfer(r);if(n===ni)return i.UNSIGNED_BYTE;if(n===xh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_h)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ed)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ju)return i.BYTE;if(n===td)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===gh)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===Ei)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===id)return i.ALPHA;if(n===rd)return i.RGB;if(n===Hi)return i.RGBA;if(n===Lr)return i.DEPTH_COMPONENT;if(n===Cr)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===Mh)return i.RED_INTEGER;if(n===Zr)return i.RG;if(n===yh)return i.RG_INTEGER;if(n===Sh)return i.RGBA_INTEGER;if(n===Lo||n===Io||n===Do||n===No)if(s===en)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Lo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Lo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===Sc||n===bc||n===wc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===yc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Bo||n===Pc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Tc||n===Ec)return s===en?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ac)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rc)return a.COMPRESSED_R11_EAC;if(n===Cc)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Bo)return a.COMPRESSED_RG11_EAC;if(n===Pc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lc||n===Ic||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===zc||n===Bc||n===kc||n===Hc||n===Gc||n===Wc||n===Vc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Lc)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return s===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xc||n===qc||n===Yc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Xc)return s===en?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===Kc||n===ko||n===Zc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===$c)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ko)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ua?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`;class Mv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new yd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xi({vertexShader:_v,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wn(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yv extends ta{constructor(t,e){super();const n=this;let r=null,a=1,s=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,p=null,m=null;const x=typeof XRWebGLBinding<"u",d=new Mv,g={},_=e.getContextAttributes();let y=null,S=null;const E=[],T=[],v=new jt;let A=null,X=null;const F=new Vn;F.viewport=new nn;const L=new Vn;L.viewport=new nn;const D=[F,L],U=new Dm;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let Et=E[at];return Et===void 0&&(Et=new Il,E[at]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(at){let Et=E[at];return Et===void 0&&(Et=new Il,E[at]=Et),Et.getGripSpace()},this.getHand=function(at){let Et=E[at];return Et===void 0&&(Et=new Il,E[at]=Et),Et.getHandSpace()};function O(at){const Et=T.indexOf(at.inputSource);if(Et===-1)return;const zt=E[Et];zt!==void 0&&(zt.update(at.inputSource,at.frame,c||s),zt.dispatchEvent({type:at.type,data:at.inputSource}))}function B(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",H);for(let at=0;at<E.length;at++){const Et=T[at];Et!==null&&(T[at]=null,E[at].disconnect(Et))}R=null,I=null,d.reset();for(const at in g)delete g[at];if(t.setRenderTarget(y),p=null,h=null,u=null,r=null,S=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(v.width,v.height,!1),X!==null){const at=X.camera;at.fov=X.fov,at.zoom=X.zoom,at.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){a=at,n.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,n.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(at){if(r=at,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",B),r.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,Ht=null,Bt=null;_.depth&&(Bt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=_.stencil?Cr:Lr,Ht=_.stencil?Ua:Yi);const Kt={colorFormat:e.RGBA8,depthFormat:Bt,scaleFactor:a};u=this.getBinding(),h=u.createProjectionLayer(Kt),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new mi(h.textureWidth,h.textureHeight,{format:Hi,type:ni,depthTexture:new Jr(h.textureWidth,h.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const zt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,e,zt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new mi(p.framebufferWidth,p.framebufferHeight,{format:Hi,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),Rt.setContext(r),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function H(at){for(let Et=0;Et<at.removed.length;Et++){const zt=at.removed[Et],Ht=T.indexOf(zt);Ht>=0&&(T[Ht]=null,E[Ht].disconnect(zt))}for(let Et=0;Et<at.added.length;Et++){const zt=at.added[Et];let Ht=T.indexOf(zt);if(Ht===-1){for(let Kt=0;Kt<E.length;Kt++)if(Kt>=T.length){T.push(zt),Ht=Kt;break}else if(T[Kt]===null){T[Kt]=zt,Ht=Kt;break}if(Ht===-1)break}const Bt=E[Ht];Bt&&Bt.connect(zt)}}function et(at,Et){Et===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(Et.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(r===null)return;let Et=at.near,zt=at.far;d.texture!==null&&(d.depthNear>0&&(Et=d.depthNear),d.depthFar>0&&(zt=d.depthFar)),U.near=L.near=F.near=Et,U.far=L.far=F.far=zt,(R!==U.near||I!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),R=U.near,I=U.far),U.layers.mask=at.layers.mask|6,F.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;const Ht=at.parent,Bt=U.cameras;et(U,Ht);for(let Kt=0;Kt<Bt.length;Kt++)et(Bt[Kt],Ht);U.projectionMatrix.copy(F.projectionMatrix),U.projectionMatrixInverse.copy(F.projectionMatrixInverse),X===null&&at.isPerspectiveCamera&&(X={camera:at,fov:at.fov,zoom:at.zoom}),Z(at,U,Ht)};function Z(at,Et,zt){zt===null?at.matrix.copy(Et.matrixWorld):(at.matrix.copy(zt.matrixWorld),at.matrix.invert(),at.matrix.multiply(Et.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(Et.projectionMatrix),at.projectionMatrixInverse.copy(Et.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Cs*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(at){l=at,h!==null&&(h.fixedFoveation=at),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=at)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(at){return g[at]};let nt=null;function rt(at,Et){if(f=Et.getViewerPose(c||s),m=Et,f!==null){const zt=f.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Ht=!1;zt.length!==U.cameras.length&&(U.cameras.length=0,Ht=!0);for(let te=0;te<zt.length;te++){const ie=zt[te];let Q=null;if(p!==null)Q=p.getViewport(ie);else{const Y=u.getViewSubImage(h,ie);Q=Y.viewport,te===0&&(t.setRenderTargetTextures(S,Y.colorTexture,Y.depthStencilTexture),t.setRenderTarget(S))}let N=D[te];N===void 0&&(N=new Vn,N.layers.enable(te),N.viewport=new nn,D[te]=N),N.matrix.fromArray(ie.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(ie.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(Q.x,Q.y,Q.width,Q.height),te===0&&(U.matrix.copy(N.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ht===!0&&U.cameras.push(N)}const Bt=r.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const te=u.getDepthInformation(zt[0]);te&&te.isValid&&te.texture&&d.init(te,r.renderState)}if(Bt&&Bt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let te=0;te<zt.length;te++){const ie=zt[te].camera;if(ie){let Q=g[ie];Q||(Q=new yd,g[ie]=Q);const N=u.getCameraImage(ie);Q.sourceTexture=N}}}}for(let zt=0;zt<E.length;zt++){const Ht=T[zt],Bt=E[zt];Ht!==null&&Bt!==void 0&&Bt.update(Ht,Et,c||s)}nt&&nt(at,Et),Et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Et}),m=null}const Rt=new Dd;Rt.setAnimationLoop(rt),this.setAnimationLoop=function(at){nt=at},this.dispose=function(){}}}const Sv=new Je,Wd=new Ee;Wd.set(-1,0,0,0,1,0,0,0,1);function bv(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,Pd(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function r(d,g,_,y,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(d,g):g.isMeshLambertMaterial?(a(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(d,g),u(d,g)):g.isMeshPhongMaterial?(a(d,g),f(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(d,g),h(d,g),g.isMeshPhysicalMaterial&&p(d,g,S)):g.isMeshMatcapMaterial?(a(d,g),m(d,g)):g.isMeshDepthMaterial?a(d,g):g.isMeshDistanceMaterial?(a(d,g),x(d,g)):g.isMeshNormalMaterial?a(d,g):g.isLineBasicMaterial?(s(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?l(d,g,_,y):g.isSpriteMaterial?c(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===$n&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===$n&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);const _=t.get(g),y=_.envMap,S=_.envMapRotation;y&&(d.envMap.value=y,d.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Wd),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function s(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,_,y){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*_,d.scale.value=y*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function f(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function u(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function h(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function p(d,g,_){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$n&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,g){g.matcap&&(d.matcap.value=g.matcap)}function x(d,g){const _=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function wv(i,t,e,n){let r={},a={};function s(_,y){const S=y.program;n.uniformBlockBinding(_,S,r[_.id])}function o(_,y){let S=r[_.id];S===void 0&&(m(_),S=l(_),r[_.id]=S,_.addEventListener("dispose",d));const E=y.program;n.updateUBOMapping(_,E);const T=t.render.frame;a[_.id]!==T&&(c(_),a[_.id]=T)}function l(_){const y=i.createBuffer(),S=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){const y=r[_.id],S=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,v=S.length;T<v;T++){const A=S[T];if(Array.isArray(A))for(let X=0,F=A.length;X<F;X++)f(A[X],T,X,E);else f(A,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,S,E){if(h(_,y,S,E)===!0){const T=_.__offset,v=_.value;if(Array.isArray(v)){let A=0;for(let X=0;X<v.length;X++){const F=v[X],L=x(F,!0);u(F,_.__data,A),A+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function u(_,y,S){typeof _=="number"||typeof _=="boolean"?y[S]=_:_.isMatrix3?(y[S]=_.elements[0],y[S+1]=_.elements[1],y[S+2]=_.elements[2],y[S+3]=0,y[S+4]=_.elements[3],y[S+5]=_.elements[4],y[S+6]=_.elements[5],y[S+7]=0,y[S+8]=_.elements[6],y[S+9]=_.elements[7],y[S+10]=_.elements[8],y[S+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-S),S):_.toArray(y,S)}function h(_,y,S,E){const T=_.value,v=y+"_"+S;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);const A=E[v];let X=!1;for(let F=0;F<T.length;F++)p(T[F],A,F)===!0&&(X=!0);return X}return p(T,E,v)}function p(_,y,S){if(y[S]===void 0)return typeof _=="number"||typeof _=="boolean"?y[S]=_:ArrayBuffer.isView(_)?y[S]=_.slice():y[S]=_.clone(),!0;{const E=y[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return y[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function m(_){const y=_.uniforms;let S=0;const E=16;for(let v=0,A=y.length;v<A;v++){const X=Array.isArray(y[v])?y[v]:[y[v]];for(let F=0,L=X.length;F<L;F++){const D=X[F],U=Array.isArray(D.value)?D.value:[D.value],R=Array.isArray(y[v])||Array.isArray(D.value);let I=S;for(let B=0,H=U.length;B<H;B++){const et=U[B],Z=x(et,R),nt=S%E,rt=nt%Z.boundary,Rt=nt+rt;S+=rt,Rt!==0&&E-Rt<Z.storage&&(S+=E-Rt),B===0&&(I=S),S+=Z.storage}const O=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new O((S-I)/Float32Array.BYTES_PER_ELEMENT),D.__offset=I}}const T=S%E;return T>0&&(S+=E-T),_.__size=S,_.__cache={},this}function x(_,y){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):be("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(_){const y=_.target;y.removeEventListener("dispose",d),i.deleteBuffer(r[y.id]),delete r[y.id],delete a[y.id]}function g(){for(const _ in r)i.deleteBuffer(r[_]);r={},a={}}return{bind:s,update:o,dispose:g}}const Tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oi=null;function Ev(){return Oi===null&&(Oi=new _d(Tv,16,16,Zr,Ci),Oi.name="DFG_LUT",Oi.minFilter=Yn,Oi.magFilter=Yn,Oi.wrapS=lr,Oi.wrapT=lr,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}class Av{constructor(t={}){const{canvas:e=tp(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=ni}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=s;const x=p,d=new Set([Sh,yh,Mh]),g=new Set([ni,Yi,Es,Ua,xh,_h]),_=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const v=[],A=[];let X=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let L=!1,D=null,U=null,R=null,I=null;this._outputColorSpace=pn;let O=0,B=0,H=null,et=-1,Z=null;const nt=new nn,rt=new nn;let Rt=null;const at=new Te(0);let Et=0,zt=e.width,Ht=e.height,Bt=1,Kt=null,ce=null;const te=new nn(0,0,zt,Ht),ie=new nn(0,0,zt,Ht);let Q=!1;const N=new Ps,Y=new Ch;let K=!1,ct=!1;const q=new Je,bt=new W,ot=new nn,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function kt(){return H===null?Bt:1}let k=n;function It(C,V){return e.getContext(C,V)}let pt,Ut,j,Xt,vt,Ft,w,b,$,ht,St,Dt,mt,ft,Pt,z,P,G,J,Mt,tt,it,dt;try{const C={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ph}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),k===null){const V="webgl2";if(k=It(V,C),k===null)throw It(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(C){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),Ze("WebGLRenderer: "+C.message),C}function Ct(){pt=new Px(k),pt.init(),tt=new xv(k,pt),Ut=new vx(k,pt,t,tt),j=new mv(k,pt),Ut.reversedDepthBuffer&&h&&j.buffers.depth.setReversed(!0),U=k.createFramebuffer(),R=k.createFramebuffer(),I=k.createFramebuffer(),Xt=new Dx(k),vt=new ev,Ft=new gv(k,pt,j,vt,Ut,tt,Xt),w=new Cx(F),b=new Um(k),it=new xx(k,b),$=new Lx(k,b,Xt,it),ht=new Ux(k,$,b,it,Xt),G=new Nx(k,Ut,Ft),Pt=new Mx(vt),St=new tv(F,w,pt,Ut,it,Pt),Dt=new bv(F,vt),mt=new iv,ft=new cv(pt),P=new gx(F,w,j,ht,m,l),z=new pv(F,ht,Ut),dt=new wv(k,Xt,Ut,j),J=new _x(k,pt,Xt),Mt=new Ix(k,pt,Xt),Xt.programs=St.programs,F.capabilities=Ut,F.extensions=pt,F.properties=vt,F.renderLists=mt,F.shadowMap=z,F.state=j,F.info=Xt}x!==ni&&(X=new Ox(x,e.width,e.height,o,r,a));const yt=new yv(F,k);this.xr=yt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const C=pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Bt},this.setPixelRatio=function(C){C!==void 0&&(Bt=C,this.setSize(zt,Ht,!1))},this.getSize=function(C){return C.set(zt,Ht)},this.setSize=function(C,V,_t=!0){if(yt.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}zt=C,Ht=V,e.width=Math.floor(C*Bt),e.height=Math.floor(V*Bt),_t===!0&&(e.style.width=C+"px",e.style.height=V+"px"),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(zt*Bt,Ht*Bt).floor()},this.setDrawingBufferSize=function(C,V,_t){zt=C,Ht=V,Bt=_t,e.width=Math.floor(C*_t),e.height=Math.floor(V*_t),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(x===ni){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(nt)},this.getViewport=function(C){return C.copy(te)},this.setViewport=function(C,V,_t,lt){C.isVector4?te.set(C.x,C.y,C.z,C.w):te.set(C,V,_t,lt),j.viewport(nt.copy(te).multiplyScalar(kt()).round())},this.getScissor=function(C){return C.copy(ie)},this.setScissor=function(C,V,_t,lt){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,V,_t,lt),j.scissor(rt.copy(ie).multiplyScalar(kt()).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(C){j.setScissorTest(Q=C)},this.setOpaqueSort=function(C){Kt=C},this.setTransparentSort=function(C){ce=C},this.getClearColor=function(C){return C.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,_t=!0){let lt=0;if(C){let ut=!1;if(H!==null){const Tt=H.texture.format;ut=d.has(Tt)}if(ut){const Tt=H.texture.type,Jt=g.has(Tt),qt=P.getClearColor(),ee=P.getClearAlpha(),he=qt.r,ve=qt.g,Ae=qt.b;Jt?(_[0]=he,_[1]=ve,_[2]=Ae,_[3]=ee,k.clearBufferuiv(k.COLOR,0,_)):(y[0]=he,y[1]=ve,y[2]=Ae,y[3]=ee,k.clearBufferiv(k.COLOR,0,y))}else lt|=k.COLOR_BUFFER_BIT}V&&(lt|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(lt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&k.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),P.dispose(),mt.dispose(),ft.dispose(),Ft.dispose(),vt.dispose(),w.dispose(),ht.dispose(),$.dispose(),it.dispose(),dt.dispose(),St.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",na),yt.removeEventListener("sessionend",Zn),Pi.stop()};function $t(C){C.preventDefault(),Wo("WebGLRenderer: Context Lost."),L=!0}function Qt(){Wo("WebGLRenderer: Context Restored."),L=!1;const C=Xt.autoReset,V=z.enabled,_t=z.autoUpdate,lt=z.needsUpdate,ut=z.type;Ct(),Xt.autoReset=C,z.enabled=V,z.autoUpdate=_t,z.needsUpdate=lt,z.type=ut}function Wt(C){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){const V=C.target;V.removeEventListener("dispose",ue),Oe(V)}function Oe(C){Ve(C),vt.remove(C)}function Ve(C){const V=vt.get(C).programs;V!==void 0&&(V.forEach(function(_t){St.releaseProgram(_t)}),C.isShaderMaterial&&St.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,_t,lt,ut,Tt){V===null&&(V=wt);const Jt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,qt=Vt(C,V,_t,lt,ut);j.setMaterial(lt,Jt);let ee=_t.index,he=1;if(lt.wireframe===!0){if(ee=$.getWireframeAttribute(_t),ee===void 0)return;he=2}const ve=_t.drawRange,Ae=_t.attributes.position;let fe=ve.start*he,Le=(ve.start+ve.count)*he;Tt!==null&&(fe=Math.max(fe,Tt.start*he),Le=Math.min(Le,(Tt.start+Tt.count)*he)),ee!==null?(fe=Math.max(fe,0),Le=Math.min(Le,ee.count)):Ae!=null&&(fe=Math.max(fe,0),Le=Math.min(Le,Ae.count));const rn=Le-fe;if(rn<0||rn===1/0)return;it.setup(ut,lt,qt,_t,ee);let Be,He=J;if(ee!==null&&(Be=b.get(ee),He=Mt,He.setIndex(Be)),ut.isMesh)lt.wireframe===!0?(j.setLineWidth(lt.wireframeLinewidth*kt()),He.setMode(k.LINES)):He.setMode(k.TRIANGLES);else if(ut.isLine){let Ne=lt.linewidth;Ne===void 0&&(Ne=1),j.setLineWidth(Ne*kt()),ut.isLineSegments?He.setMode(k.LINES):ut.isLineLoop?He.setMode(k.LINE_LOOP):He.setMode(k.LINE_STRIP)}else ut.isPoints?He.setMode(k.POINTS):ut.isSprite&&He.setMode(k.TRIANGLES);if(ut.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))He.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{const Ne=ut._multiDrawStarts,oe=ut._multiDrawCounts,on=ut._multiDrawCount,Ue=ee?b.get(ee).bytesPerElement:1,_e=vt.get(lt).currentProgram.getUniforms();for(let Me=0;Me<on;Me++)_e.setValue(k,"_gl_DrawID",Me),He.render(Ne[Me]/Ue,oe[Me])}else if(ut.isInstancedMesh)He.renderInstances(fe,rn,ut.count);else if(_t.isInstancedBufferGeometry){const Ne=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,oe=Math.min(_t.instanceCount,Ne);He.renderInstances(fe,rn,oe)}else He.render(fe,rn)};function Tn(C,V,_t,lt){D!==null&&C.isNodeMaterial&&D.setObject(lt,C),K===!0&&Pt.setState(C,_t,!1),C.transparent===!0&&C.side===ui&&C.forceSinglePass===!1?(C.side=$n,C.needsUpdate=!0,_r(C,V,lt),C.side=Pr,C.needsUpdate=!0,_r(C,V,lt),C.side=ui):_r(C,V,lt)}this.compile=function(C,V,_t=null){_t===null&&(_t=C),D!==null&&D.renderStart(C,V,_t),T=ft.get(_t),T.init(V),A.push(T),_t.traverseVisible(function(ut){ut.isLight&&ut.layers.test(V.layers)&&(T.pushLight(ut),ut.castShadow&&T.pushShadow(ut))}),C!==_t&&C.traverseVisible(function(ut){ut.isLight&&ut.layers.test(V.layers)&&(T.pushLight(ut),ut.castShadow&&T.pushShadow(ut))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),ct=this.localClippingEnabled,K=Pt.init(this.clippingPlanes,ct),K===!0&&Pt.setGlobalState(this.clippingPlanes,V),D!==null&&z.render(T.state.shadowsArray,_t,V);const lt=new Set;return C.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;const Tt=ut.material;if(Tt)if(Array.isArray(Tt))for(let Jt=0;Jt<Tt.length;Jt++){const qt=Tt[Jt];Tn(qt,_t,V,ut),lt.add(qt)}else Tn(Tt,_t,V,ut),lt.add(Tt)}),T=A.pop(),D!==null&&D.renderEnd(),lt},this.compileAsync=function(C,V,_t=null){const lt=this.compile(C,V,_t);return new Promise(ut=>{function Tt(){if(lt.forEach(function(Jt){const ee=vt.get(Jt).currentProgram;(ee===void 0||ee.isReady())&&lt.delete(Jt)}),lt.size===0){ut(C);return}setTimeout(Tt,10)}pt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Ji=null;function xr(C){Ji&&Ji(C)}function na(){Pi.stop()}function Zn(){Pi.start()}const Pi=new Dd;Pi.setAnimationLoop(xr),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(C){Ji=C,yt.setAnimationLoop(C),C===null?Pi.stop():Pi.start()},yt.addEventListener("sessionstart",na),yt.addEventListener("sessionend",Zn),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(C,V);const _t=yt.enabled===!0&&yt.isPresenting===!0,lt=X!==null&&(H===null||_t)&&X.begin(F,H);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(V),V=yt.getCamera()),C.isScene===!0&&C.onBeforeRender(F,C,V,H),T=ft.get(C,A.length),T.init(V),T.state.textureUnits=Ft.getTextureUnits(),A.push(T),q.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Y.setFromArrayCamera(V):N.setFromProjectionMatrix(q,Ai,V.reversedDepth),ct=this.localClippingEnabled,K=Pt.init(this.clippingPlanes,ct),E=mt.get(C,v.length),E.init(),v.push(E),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){const Jt=F.xr.getDepthSensingMesh();Jt!==null&&Xa(Jt,V,-1/0,F.sortObjects)}Xa(C,V,0,F.sortObjects),E.finish(),D!==null&&D.updateLights(T.state.lightsArray),F.sortObjects===!0&&E.sort(Kt,ce),xt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,xt&&P.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),K===!0&&Pt.beginShadows();const ut=T.state.shadowsArray;if(z.render(ut,C,V),K===!0&&Pt.endShadows(),(lt&&X.hasRenderPass())===!1){const Jt=E.opaque,qt=E.transmissive;if(T.setupLights(),V.isArrayCamera){const ee=V.cameras;if(qt.length>0)for(let he=0,ve=ee.length;he<ve;he++){const Ae=ee[he];Dr(Jt,qt,C,Ae)}xt&&P.render(C);for(let he=0,ve=ee.length;he<ve;he++){const Ae=ee[he];Bs(E,C,Ae,Ae.viewport)}}else qt.length>0&&Dr(Jt,qt,C,V),xt&&P.render(C),Bs(E,C,V)}H!==null&&B===0&&(Ft.updateMultisampleRenderTarget(H),Ft.updateRenderTargetMipmap(H)),lt&&X.end(F),C.isScene===!0&&C.onAfterRender(F,C,V),it.resetDefaultState(),et=-1,Z=null,A.pop(),A.length>0?(T=A[A.length-1],Ft.setTextureUnits(T.state.textureUnits),K===!0&&Pt.setGlobalState(F.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,D!==null&&D.renderEnd()};function Xa(C,V,_t,lt){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)_t=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){const Jt=V.isArrayCamera?Y:N;if(!C.frustumCulled||C.intersectsFrustum(Jt)){lt&&ot.setFromMatrixPosition(C.matrixWorld).applyMatrix4(q);const qt=ht.update(C),ee=C.material;ee.visible&&E.push(C,qt,ee,_t,ot.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){const Jt=V.isArrayCamera?Y:N;if(!C.frustumCulled||C.intersectsFrustum(Jt)){const qt=ht.update(C),ee=C.material;if(lt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ot.copy(C.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),ot.copy(qt.boundingSphere.center)),ot.applyMatrix4(C.matrixWorld).applyMatrix4(q)),Array.isArray(ee)){const he=qt.groups;for(let ve=0,Ae=he.length;ve<Ae;ve++){const fe=he[ve],Le=ee[fe.materialIndex];Le&&Le.visible&&E.push(C,qt,Le,_t,ot.z,fe,V)}}else ee.visible&&E.push(C,qt,ee,_t,ot.z,null,V)}}}const Tt=C.children;for(let Jt=0,qt=Tt.length;Jt<qt;Jt++)Xa(Tt[Jt],V,_t,lt)}function Bs(C,V,_t,lt){const{opaque:ut,transmissive:Tt,transparent:Jt}=C;T.setupLightsView(_t),K===!0&&Pt.setGlobalState(F.clippingPlanes,_t),lt&&j.viewport(nt.copy(lt)),ut.length>0&&Nr(ut,V,_t),Tt.length>0&&Nr(Tt,V,_t),Jt.length>0&&Nr(Jt,V,_t),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Dr(C,V,_t,lt){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[lt.id]===void 0){const fe=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[lt.id]=new mi(1,1,{generateMipmaps:!0,type:fe?Ci:ni,minFilter:Rr,samples:Math.max(4,Ut.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const Tt=T.state.transmissionRenderTarget[lt.id],Jt=lt.viewport||nt;Tt.setSize(Jt.z*F.transmissionResolutionScale,Jt.w*F.transmissionResolutionScale);const qt=F.getRenderTarget(),ee=F.getActiveCubeFace(),he=F.getActiveMipmapLevel();F.setRenderTarget(Tt),F.getClearColor(at),Et=F.getClearAlpha(),Et<1&&F.setClearColor(16777215,.5),F.clear(),xt&&P.render(_t);const ve=F.toneMapping;F.toneMapping=Wi;const Ae=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),T.setupLightsView(lt),K===!0&&Pt.setGlobalState(F.clippingPlanes,lt),Nr(C,_t,lt),Ft.updateMultisampleRenderTarget(Tt),Ft.updateRenderTargetMipmap(Tt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Le=0,rn=V.length;Le<rn;Le++){const Be=V[Le],{object:He,geometry:Ne,material:oe,group:on}=Be;if(oe.side===ui&&He.layers.test(lt.layers)){const Ue=oe.side;oe.side=$n,oe.needsUpdate=!0,xe(He,_t,lt,Ne,oe,on),oe.side=Ue,oe.needsUpdate=!0,fe=!0}}fe===!0&&(Ft.updateMultisampleRenderTarget(Tt),Ft.updateRenderTargetMipmap(Tt))}F.setRenderTarget(qt,ee,he),F.setClearColor(at,Et),Ae!==void 0&&(lt.viewport=Ae),F.toneMapping=ve}function Nr(C,V,_t){const lt=V.isScene===!0?V.overrideMaterial:null;for(let ut=0,Tt=C.length;ut<Tt;ut++){const Jt=C[ut],{object:qt,geometry:ee,group:he}=Jt;let ve=Jt.material;ve.allowOverride===!0&&lt!==null&&(ve=lt),qt.layers.test(_t.layers)&&xe(qt,V,_t,ee,ve,he)}}function xe(C,V,_t,lt,ut,Tt){D!==null&&ut.isNodeMaterial&&D.setObject(C,ut),C.onBeforeRender(F,V,_t,lt,ut,Tt),C.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ut.onBeforeRender(F,V,_t,lt,C,Tt),ut.transparent===!0&&ut.side===ui&&ut.forceSinglePass===!1?(ut.side=$n,ut.needsUpdate=!0,F.renderBufferDirect(_t,V,lt,ut,C,Tt),ut.side=Pr,ut.needsUpdate=!0,F.renderBufferDirect(_t,V,lt,ut,C,Tt),ut.side=ui):F.renderBufferDirect(_t,V,lt,ut,C,Tt),C.onAfterRender(F,V,_t,lt,ut,Tt)}function ks(C){let V=0;for(const _t of C)_t.texture!==null&&V++;return V}function _r(C,V,_t){V.isScene!==!0&&(V=wt);const lt=vt.get(C),ut=T.state.lights,Tt=T.state.shadowsArray,Jt=ut.state.version,qt=St.getParameters(C,ut.state,Tt,V,_t,T.state.lightProbeGridArray),ee=St.getProgramCacheKey(qt);let he=lt.programs;lt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,lt.fog=V.fog;const ve=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;lt.envMap=w.get(C.envMap||lt.environment,ve),lt.envMapRotation=lt.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,he===void 0&&(C.addEventListener("dispose",ue),he=new Map,lt.programs=he,lt.programVariants=new Map);let Ae=he.get(ee);if(Ae!==void 0){if(lt.currentProgram===Ae&&lt.lightsStateVersion===Jt)return Gt(C,qt),Ae}else qt.uniforms=St.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,_t,qt),C.onBeforeCompile(qt,F),Ae=St.acquireProgram(qt,ee),he.set(ee,Ae),lt.uniforms=qt.uniforms;const fe=lt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(fe.clippingPlanes=Pt.uniform),Gt(C,qt),lt.needsLights=me(C),lt.lightsStateVersion=Jt,lt.needsLights&&(fe.ambientLightColor.value=ut.state.ambient,fe.lightProbe.value=ut.state.probe,fe.sunLights.value=ut.state.sun,fe.sunLightShadows.value=ut.state.sunShadow,fe.directionalLights.value=ut.state.directional,fe.directionalLightShadows.value=ut.state.directionalShadow,fe.spotLights.value=ut.state.spot,fe.spotLightShadows.value=ut.state.spotShadow,fe.rectAreaLights.value=ut.state.rectArea,fe.ltc_1.value=ut.state.rectAreaLTC1,fe.ltc_2.value=ut.state.rectAreaLTC2,fe.pointLights.value=ut.state.point,fe.pointLightShadows.value=ut.state.pointShadow,fe.hemisphereLights.value=ut.state.hemi,fe.sunShadowMatrix.value=ut.state.sunShadowMatrix,fe.sunShadowCascade.value=ut.state.sunShadowCascade,fe.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,fe.spotLightMatrix.value=ut.state.spotLightMatrix,fe.spotLightMap.value=ut.state.spotLightMap,fe.pointShadowMatrix.value=ut.state.pointShadowMatrix),lt.numLightProbeGrids=ks(T.state.lightProbeGridArray),lt.currentProgram=Ae,lt.uniformsList=null,Ae}function At(C,V,_t,lt,ut){const Tt=vt.get(C),Jt=Tt.currentProgram.id+","+lt+","+ut;let qt=Tt.programVariants.get(Jt);return qt===void 0?(qt=_r(C,V,_t),Tt.programVariants.set(Jt,qt)):(Tt.currentProgram=qt,Tt.uniformsList=null,Tt.outputColorSpace=lt,Tt.toneMapping=ut),qt}function Nt(C){if(C.uniformsList===null){const V=C.currentProgram.getUniforms();C.uniformsList=Fo.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Gt(C,V){const _t=vt.get(C);_t.outputColorSpace=V.outputColorSpace,_t.batching=V.batching,_t.batchingColor=V.batchingColor,_t.instancing=V.instancing,_t.instancingColor=V.instancingColor,_t.instancingMorph=V.instancingMorph,_t.skinning=V.skinning,_t.morphTargets=V.morphTargets,_t.morphNormals=V.morphNormals,_t.morphColors=V.morphColors,_t.morphTargetsCount=V.morphTargetsCount,_t.numClippingPlanes=V.numClippingPlanes,_t.numIntersection=V.numClipIntersection,_t.vertexAlphas=V.vertexAlphas,_t.vertexTangents=V.vertexTangents,_t.toneMapping=V.toneMapping}function Vt(C,V,_t,lt,ut){V.isScene!==!0&&(V=wt),Ft.resetTextureUnits();const Tt=V.fog,Jt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?V.environment:null,qt=H===null?F.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ke.workingColorSpace,ee=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,he=w.get(lt.envMap||Jt,ee),ve=lt.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,Ae=!!_t.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),fe=!!_t.morphAttributes.position,Le=!!_t.morphAttributes.normal,rn=!!_t.morphAttributes.color;let Be=Wi;lt.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Be=F.toneMapping);const He=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,Ne=He!==void 0?He.length:0,oe=vt.get(lt),on=T.state.lights;if(K===!0&&(ct===!0||C!==Z)){const Se=C===Z&&lt.id===et;Pt.setState(lt,C,Se)}let Ue=!1,_e=!1;lt.version===oe.__version?oe.needsLights&&oe.lightsStateVersion!==on.state.version||ut.isBatchedMesh&&oe.batching===!1||!ut.isBatchedMesh&&oe.batching===!0||ut.isBatchedMesh&&oe.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&oe.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&oe.instancing===!1||!ut.isInstancedMesh&&oe.instancing===!0||ut.isSkinnedMesh&&oe.skinning===!1||!ut.isSkinnedMesh&&oe.skinning===!0||ut.isInstancedMesh&&oe.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&oe.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&oe.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&oe.instancingMorph===!1&&ut.morphTexture!==null||oe.envMap!==he||lt.fog===!0&&oe.fog!==Tt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==Pt.numPlanes||oe.numIntersection!==Pt.numIntersection)||oe.vertexAlphas!==ve||oe.vertexTangents!==Ae||oe.morphTargets!==fe||oe.morphNormals!==Le||oe.morphColors!==rn||oe.morphTargetsCount!==Ne||oe.numLightProbeGrids!==ks(T.state.lightProbeGridArray)?Ue=!0:(oe.outputColorSpace!==qt||oe.toneMapping!==Be)&&(_e=!0):(Ue=!0,oe.__version=lt.version);let Me=oe.currentProgram;(Ue===!0||_e===!0)&&(Me=_e===!0?At(lt,V,ut,qt,Be):_r(lt,V,ut),D&&lt.isNodeMaterial&&D.onUpdateProgram(lt,Me,oe));let Ye=!1,ke=!1,le=!1;const pe=Me.getUniforms(),ae=oe.uniforms;if(j.useProgram(Me.program)&&(Ye=!0,ke=!0,le=!0),lt.id!==et&&(et=lt.id,ke=!0),Ye||Z!==C){j.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),pe.setValue(k,"projectionMatrix",C.projectionMatrix),pe.setValue(k,"viewMatrix",C.matrixWorldInverse);const Re=pe.map.cameraPosition;Re!==void 0&&Re.setValue(k,bt.setFromMatrixPosition(C.matrixWorld)),Ut.logarithmicDepthBuffer&&pe.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&pe.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),Z!==C&&(Z=C,ke=!0,le=!0)}if(oe.needsLights&&(on.state.sunShadowMap.length>0&&pe.setValue(k,"sunShadowMap",on.state.sunShadowMap,Ft),on.state.directionalShadowMap.length>0&&pe.setValue(k,"directionalShadowMap",on.state.directionalShadowMap,Ft),on.state.spotShadowMap.length>0&&pe.setValue(k,"spotShadowMap",on.state.spotShadowMap,Ft),on.state.pointShadowMap.length>0&&pe.setValue(k,"pointShadowMap",on.state.pointShadowMap,Ft)),ut.isSkinnedMesh){pe.setOptional(k,ut,"bindMatrix"),pe.setOptional(k,ut,"bindMatrixInverse");const Se=ut.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),pe.setValue(k,"boneTexture",Se.boneTexture,Ft))}ut.isBatchedMesh&&(pe.setOptional(k,ut,"batchingTexture"),pe.setValue(k,"batchingTexture",ut._matricesTexture,Ft),pe.setOptional(k,ut,"batchingIdTexture"),pe.setValue(k,"batchingIdTexture",ut._indirectTexture,Ft),pe.setOptional(k,ut,"batchingColorTexture"),ut._colorsTexture!==null&&pe.setValue(k,"batchingColorTexture",ut._colorsTexture,Ft));const $e=_t.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&G.update(ut,_t,Me),(ke||oe.receiveShadow!==ut.receiveShadow)&&(oe.receiveShadow=ut.receiveShadow,pe.setValue(k,"receiveShadow",ut.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&V.environment!==null&&(ae.envMapIntensity.value=V.environmentIntensity),ae.dfgLUT!==void 0&&(ae.dfgLUT.value=Ev()),ke){if(pe.setValue(k,"toneMappingExposure",F.toneMappingExposure),oe.needsLights&&de(ae,le),Tt&&lt.fog===!0&&Dt.refreshFogUniforms(ae,Tt),Dt.refreshMaterialUniforms(ae,lt,Bt,Ht,T.state.transmissionRenderTarget[C.id]),oe.needsLights&&oe.numLightProbeGrids>0){const Se=S;let Re=0;for(const an of T.state.lightProbeGridArray)an.texture!==null&&(Se.textures[Re]=an.texture,Se.min[Re]=an.boundingBox.min,Se.max[Re]=an.boundingBox.max,Se.resolution[Re]=an.resolution,Re++);for(const an in Se)Se[an].length=Re;ae.probesSH.value=Se.textures,ae.probesMin.value=Se.min,ae.probesMax.value=Se.max,ae.probesResolution.value=Se.resolution}Fo.upload(k,Nt(oe),ae,Ft)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Fo.upload(k,Nt(oe),ae,Ft),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&pe.setValue(k,"center",ut.center),pe.setValue(k,"modelViewMatrix",ut.modelViewMatrix),pe.setValue(k,"normalMatrix",ut.normalMatrix),pe.setValue(k,"modelMatrix",ut.matrixWorld),lt.uniformsGroups!==void 0){const Se=lt.uniformsGroups;for(let Re=0,an=Se.length;Re<an;Re++){const En=Se[Re];dt.update(En,Me),dt.bind(En,Me)}}return Me}function de(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function me(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(C,V,_t){const lt=vt.get(C);lt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),vt.get(C.texture).__webglTexture=V,vt.get(C.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:_t,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){const _t=vt.get(C);_t.__webglFramebuffer=V,_t.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,_t=0){H=C,O=V,B=_t;let lt=null,ut=!1,Tt=!1;if(C){const qt=vt.get(C);if(qt.__useDefaultFramebuffer!==void 0){j.bindFramebuffer(k.FRAMEBUFFER,qt.__webglFramebuffer),nt.copy(C.viewport),rt.copy(C.scissor),Rt=C.scissorTest,j.viewport(nt),j.scissor(rt),j.setScissorTest(Rt),et=-1;return}else if(qt.__webglFramebuffer===void 0)Ft.setupRenderTarget(C);else if(qt.__hasExternalTextures)Ft.rebindTextures(C,vt.get(C.texture).__webglTexture,vt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ve=C.depthTexture;if(qt.__boundDepthTexture!==ve){if(ve!==null&&vt.has(ve)&&(C.width!==ve.image.width||C.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(C)}}const ee=C.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Tt=!0);const he=vt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(he[V])?lt=he[V][_t]:lt=he[V],ut=!0):C.samples>0&&Ft.useMultisampledRTT(C)===!1?lt=vt.get(C).__webglMultisampledFramebuffer:Array.isArray(he)?lt=he[_t]:lt=he,nt.copy(C.viewport),rt.copy(C.scissor),Rt=C.scissorTest}else nt.copy(te).multiplyScalar(Bt).floor(),rt.copy(ie).multiplyScalar(Bt).floor(),Rt=Q;if(_t!==0&&(lt=U),j.bindFramebuffer(k.FRAMEBUFFER,lt)&&j.drawBuffers(C,lt),j.viewport(nt),j.scissor(rt),j.setScissorTest(Rt),ut){const qt=vt.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,qt.__webglTexture,_t)}else if(Tt){const qt=V;for(let ee=0;ee<C.textures.length;ee++){const he=vt.get(C.textures[ee]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ee,he.__webglTexture,_t,qt)}}else if(C!==null&&_t!==0){const qt=vt.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qt.__webglTexture,_t)}et=-1};function ze(C){const V=vt.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=Ut.textureFormatReadable(C.format),V.__typeReadable=Ut.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,_t,lt,ut,Tt,Jt,qt=0){if(!(C&&C.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Jt!==void 0&&(ee=ee[Jt],Array.isArray(ee)&&(ee=ee[0])),ee){j.bindFramebuffer(k.FRAMEBUFFER,ee);try{const he=C.textures[qt],ve=he.format,Ae=he.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+qt);const fe=ze(he);if(fe.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-lt&&_t>=0&&_t<=C.height-ut&&k.readPixels(V,_t,lt,ut,tt.convert(ve),tt.convert(Ae),Tt)}finally{const he=H!==null?vt.get(H).__webglFramebuffer:null;j.bindFramebuffer(k.FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(C,V,_t,lt,ut,Tt,Jt,qt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Jt!==void 0&&(ee=ee[Jt],Array.isArray(ee)&&(ee=ee[0])),ee)if(V>=0&&V<=C.width-lt&&_t>=0&&_t<=C.height-ut){j.bindFramebuffer(k.FRAMEBUFFER,ee);const he=C.textures[qt],ve=he.format,Ae=he.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+qt);const fe=ze(he);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Le=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Le),k.bufferData(k.PIXEL_PACK_BUFFER,Tt.byteLength,k.STREAM_READ),k.readPixels(V,_t,lt,ut,tt.convert(ve),tt.convert(Ae),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const rn=H!==null?vt.get(H).__webglFramebuffer:null;j.bindFramebuffer(k.FRAMEBUFFER,rn);const Be=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ep(k,Be,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Le),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Tt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Le),k.deleteSync(Be),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,_t=0){const lt=Math.pow(2,-_t),ut=Math.floor(C.image.width*lt),Tt=Math.floor(C.image.height*lt),Jt=V!==null?V.x:0,qt=V!==null?V.y:0;Ft.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,_t,0,0,Jt,qt,ut,Tt),j.unbindTexture()},this.copyTextureToTexture=function(C,V,_t=null,lt=null,ut=0,Tt=0){let Jt,qt,ee,he,ve,Ae,fe,Le,rn;const Be=C.isCompressedTexture?C.mipmaps[Tt]:C.image;if(_t!==null)Jt=_t.max.x-_t.min.x,qt=_t.max.y-_t.min.y,ee=_t.isBox3?_t.max.z-_t.min.z:1,he=_t.min.x,ve=_t.min.y,Ae=_t.isBox3?_t.min.z:0;else{const pe=Math.pow(2,-ut);Jt=Math.floor(Be.width*pe),qt=Math.floor(Be.height*pe),C.isDataArrayTexture?ee=Be.depth:C.isData3DTexture?ee=Math.floor(Be.depth*pe):ee=1,he=0,ve=0,Ae=0}lt!==null?(fe=lt.x,Le=lt.y,rn=lt.z):(fe=0,Le=0,rn=0);const He=tt.convert(V.format),Ne=tt.convert(V.type);let oe;V.isData3DTexture?(Ft.setTexture3D(V,0),oe=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ft.setTexture2DArray(V,0),oe=k.TEXTURE_2D_ARRAY):(Ft.setTexture2D(V,0),oe=k.TEXTURE_2D),j.activeTexture(k.TEXTURE0),j.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),j.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),j.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);const on=j.getParameter(k.UNPACK_ROW_LENGTH),Ue=j.getParameter(k.UNPACK_IMAGE_HEIGHT),_e=j.getParameter(k.UNPACK_SKIP_PIXELS),Me=j.getParameter(k.UNPACK_SKIP_ROWS),Ye=j.getParameter(k.UNPACK_SKIP_IMAGES);j.pixelStorei(k.UNPACK_ROW_LENGTH,Be.width),j.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Be.height),j.pixelStorei(k.UNPACK_SKIP_PIXELS,he),j.pixelStorei(k.UNPACK_SKIP_ROWS,ve),j.pixelStorei(k.UNPACK_SKIP_IMAGES,Ae);const ke=C.isDataArrayTexture||C.isData3DTexture,le=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){const pe=vt.get(C),ae=vt.get(V),$e=vt.get(pe.__renderTarget),Se=vt.get(ae.__renderTarget);j.bindFramebuffer(k.READ_FRAMEBUFFER,$e.__webglFramebuffer),j.bindFramebuffer(k.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Re=0;Re<ee;Re++)ke&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vt.get(C).__webglTexture,ut,Ae+Re),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vt.get(V).__webglTexture,Tt,rn+Re)),k.blitFramebuffer(he,ve,he+Jt,ve+qt,fe,Le,fe+Jt,Le+qt,k.DEPTH_BUFFER_BIT,k.NEAREST);j.bindFramebuffer(k.READ_FRAMEBUFFER,null),j.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ut!==0||C.isRenderTargetTexture||vt.has(C)){const pe=vt.get(C),ae=vt.get(V);j.bindFramebuffer(k.READ_FRAMEBUFFER,R),j.bindFramebuffer(k.DRAW_FRAMEBUFFER,I);for(let $e=0;$e<ee;$e++)ke?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pe.__webglTexture,ut,Ae+$e):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pe.__webglTexture,ut),le?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ae.__webglTexture,Tt,rn+$e):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ae.__webglTexture,Tt),ut!==0?k.blitFramebuffer(he,ve,he+Jt,ve+qt,fe,Le,fe+Jt,Le+qt,k.COLOR_BUFFER_BIT,k.NEAREST):le?k.copyTexSubImage3D(oe,Tt,fe,Le,rn+$e,he,ve,Jt,qt):k.copyTexSubImage2D(oe,Tt,fe,Le,he,ve,Jt,qt);j.bindFramebuffer(k.READ_FRAMEBUFFER,null),j.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else le?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(oe,Tt,fe,Le,rn,Jt,qt,ee,He,Ne,Be.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(oe,Tt,fe,Le,rn,Jt,qt,ee,He,Be.data):k.texSubImage3D(oe,Tt,fe,Le,rn,Jt,qt,ee,He,Ne,Be):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Tt,fe,Le,Jt,qt,He,Ne,Be.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Tt,fe,Le,Be.width,Be.height,He,Be.data):k.texSubImage2D(k.TEXTURE_2D,Tt,fe,Le,Jt,qt,He,Ne,Be);j.pixelStorei(k.UNPACK_ROW_LENGTH,on),j.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ue),j.pixelStorei(k.UNPACK_SKIP_PIXELS,_e),j.pixelStorei(k.UNPACK_SKIP_ROWS,Me),j.pixelStorei(k.UNPACK_SKIP_IMAGES,Ye),Tt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&k.generateMipmap(oe),j.unbindTexture()},this.initRenderTarget=function(C){vt.get(C).__webglFramebuffer===void 0&&Ft.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ft.setTextureCube(C,0):C.isData3DTexture?Ft.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ft.setTexture2DArray(C,0):Ft.setTexture2D(C,0),j.unbindTexture()},this.resetState=function(){O=0,B=0,H=null,j.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ke._getUnpackColorSpace()}}function kn(i=1){let t=i>>>0||2654435769;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function jr(i){const t=i.replace("#",""),e=parseInt(t.length===3?t.split("").map(n=>n+n).join(""):t,16);return[e>>16&255,e>>8&255,e&255]}function qo(i,t,e){return"#"+(Array.isArray(i)?i:[i,t,e]).map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join("")}function $i(i,t,e){const n=jr(i),r=jr(t);return qo(n.map((a,s)=>a+(r[s]-a)*e))}function Ki(i,t){return t<0?$i(i,"#2b1a0e",Math.min(1,-t)):$i(i,"#fff7e8",Math.min(1,t))}function pi(i,t){const[e,n,r]=jr(i);return`rgba(${e},${n},${r},${t})`}function Gi(i,t){if(typeof OffscreenCanvas<"u"&&typeof document>"u")return new OffscreenCanvas(i,t);const e=document.createElement("canvas");return e.width=i,e.height=t,e}function ur(i,t,e){const n=new Float32Array(t*t);for(let s=0;s<n.length;s++)n[s]=e();const r=new Float32Array(i*i),a=t/i;for(let s=0;s<i;s++){const o=s*a,l=Math.floor(o),c=o-l,f=c*c*(3-2*c),u=l%t*t,h=(l+1)%t*t;for(let p=0;p<i;p++){const m=p*a,x=Math.floor(m),d=m-x,g=d*d*(3-2*d),_=x%t,y=(x+1)%t,S=n[u+_]+(n[u+y]-n[u+_])*g,E=n[h+_]+(n[h+y]-n[h+_])*g;r[s*i+p]=S+(E-S)*f}}return r}function zh(i,t=64){const e=Array.from({length:t},()=>i()*2-1);return n=>{const r=Math.floor(n),a=n-r,s=a*a*(3-2*a),o=e[(r%t+t)%t],l=e[((r+1)%t+t)%t];return o+(l-o)*s}}function Bh({size:i=512,color:t="#f3ead9",seed:e=7,fibres:n=1,mottle:r=.07,grain:a=.045,tooth:s=.07,inclusions:o=1,direction:l=.35}={}){const c=kn(e),f=Gi(i,i),u=f.getContext("2d");u.fillStyle=t,u.fillRect(0,0,i,i);const h=ur(i,6,c),p=ur(i,24,c),m=ur(i,Math.max(8,Math.round(i/5)),c),x=u.getImageData(0,0,i,i),d=x.data;for(let E=0,T=0;E<h.length;E++,T+=4){const v=1+r*((h[E]-.5)*1.4+(p[E]-.5)*.6)+s*(m[E]-.5)*2+a*(c()-.5)*2;d[T]*=v,d[T+1]*=v,d[T+2]*=v*.995}u.putImageData(x,0,0);const g=Math.round(i*i/260*n),_=pi($i(t,"#ffffff",.7),.24),y=pi(Ki(t,-.45),.14);u.lineCap="round";for(let E=0;E<g;E++){const T=c()*i,v=c()*i,A=c()<l?.15*(c()-.5):c()*Math.PI,X=3+c()*c()*30,F=(c()-.5)*X*.5,L=Math.cos(A)*X,D=Math.sin(A)*X;u.strokeStyle=c()<.72?_:y,u.lineWidth=.6+c()*1;for(const U of[-i,0,i])for(const R of[-i,0,i])T+U+X<0||T+U-X>i||v+R+X<0||v+R-X>i||(u.beginPath(),u.moveTo(T+U,v+R),u.quadraticCurveTo(T+U+L*.5-D/X*F,v+R+D*.5+L/X*F,T+U+L,v+R+D),u.stroke())}const S=Math.round(i*i/9e3*o);for(let E=0;E<S;E++)u.fillStyle=c()<.6?pi(Ki(t,-.6),.25+c()*.3):pi("#ffffff",.35),u.beginPath(),u.ellipse(c()*i,c()*i,.4+c()*.9,.3+c()*.6,c()*3,0,Math.PI*2),u.fill();return f}function Vd(i,t=2){const e=i.width,n=i.height,r=i.getContext("2d").getImageData(0,0,e,n).data,a=new Float32Array(e*n);for(let u=0,h=0;u<a.length;u++,h+=4)a[u]=(r[h]*.299+r[h+1]*.587+r[h+2]*.114)/255;const s=Gi(e,n),o=s.getContext("2d"),l=o.createImageData(e,n),c=l.data,f=(u,h)=>a[(h+n)%n*e+(u+e)%e];for(let u=0;u<n;u++)for(let h=0;h<e;h++){const p=f(h+1,u-1)+2*f(h+1,u)+f(h+1,u+1)-(f(h-1,u-1)+2*f(h-1,u)+f(h-1,u+1)),m=f(h-1,u+1)+2*f(h,u+1)+f(h+1,u+1)-(f(h-1,u-1)+2*f(h,u-1)+f(h+1,u-1));let x=-p*t,d=m*t,g=1;const _=Math.hypot(x,d,g);x/=_,d/=_,g/=_;const y=(u*e+h)*4;c[y]=(x*.5+.5)*255,c[y+1]=(d*.5+.5)*255,c[y+2]=(g*.5+.5)*255,c[y+3]=255}return o.putImageData(l,0,0),s}function rl(i){let t=1/0,e=1/0,n=-1/0,r=-1/0;for(const[a,s]of i)a<t&&(t=a),a>n&&(n=a),s<e&&(e=s),s>r&&(r=s);return{x0:t,y0:e,x1:n,y1:r,w:n-t,h:r-e}}const bn={fromDrawing:(...i)=>Da(...i),rect(i,t){return[[-i/2,0],[i/2,0],[i/2,t],[-i/2,t]]},mound(i,{w:t=3,h:e=1.2,lobes:n=7,depth:r=.18,n:a=120}={}){const s=i()*Math.PI,o=Math.max(1,n)/2,l=[];for(let c=0;c<=a;c++){const f=c/a*Math.PI,u=1-r*(1-Math.pow(Math.abs(Math.sin(f*o*2+s)),.6))+(i()-.5)*.01;l.push([Math.cos(f)*(t/2)*u,Math.max(0,Math.sin(f))*e*u])}return l[0][1]=0,l[a][1]=0,l},radial(i,{cx:t=0,cy:e=0,rx:n=1,ry:r=1,lobes:a=7,depth:s=.14,spiky:o=!1,wobble:l=.05,n:c=180,stalk:f=null}={}){const u=i()*Math.PI*2,h=zh(i,16),p=S=>{const E=Math.abs(Math.sin((a*S+u)/2));return(o?1-s+s*2*Math.pow(1-E,6)-s*.6:1-s+s*Math.pow(E,.55))*(1+l*h(S/(Math.PI*2)*16))};if(!f){const S=[];for(let E=0;E<c;E++){const T=E/c*Math.PI*2;S.push([t+Math.cos(T)*n*p(T),e+Math.sin(T)*r*p(T)])}return S}const m=f.w/2,x=Math.asin(Math.min(.95,m/n)),d=-Math.PI/2+x,g=Math.PI*1.5-x,_=[];for(let S=0;S<=c;S++){const E=d+(g-d)*S/c;_.push([t+Math.cos(E)*n*p(E),e+Math.sin(E)*r*p(E)])}const y=Math.min(_[0][1],_[_.length-1][1]);return _.push([t-m,Math.min(y,e-r*.6)],[t-m*1.25,f.base],[t+m*1.25,f.base],[t+m,Math.min(y,e-r*.6)]),_},hill(i,{w:t=12,h:e=3,bumps:n=3,n:r=140}={}){const a=Array.from({length:3},()=>i()*6.28),s=[n,n*2.3,n*5.1],o=[.55,.22,.06],l=[];for(let c=0;c<=r;c++){const f=c/r,u=-t/2+f*t;let h=e*.72;for(let m=0;m<3;m++)h+=e*.28*o[m]*Math.sin(f*Math.PI*s[m]+a[m])/.55;const p=Math.sin(Math.PI/2*Math.min(1,Math.min(f,1-f)*6))**.5;l.push([u,Math.max(e*.12,h*(.55+.45*p))])}return[[-t/2,0],...l,[t/2,0]]},waves(i,{w:t=8,h:e=.6,crests:n=6,n:r=120}={}){const a=[];for(let s=0;s<=r;s++){const o=s/r,l=o*n%1;a.push([-t/2+o*t,e*(.45+.55*Math.pow(Math.sin(l*Math.PI),.7))*(.9+.1*Math.sin(o*9+i()))])}return[[-t/2,0],...a,[t/2,0]]},ngon(i=8,t=1,{phase:e=Math.PI/i}={}){const n=[];for(let r=0;r<i;r++){const a=r/i*Math.PI*2+e;n.push([Math.cos(a)*t,Math.sin(a)*t])}return n},roundedRect(i,t,e=.2,n=6){const r=Math.max(0,Math.min(e,i*.49,t*.49));if(r<1e-6)return[[-i/2,0],[i/2,0],[i/2,t],[-i/2,t]];const a=i/2,s=[],o=[[a-r,r,-Math.PI/2,0],[a-r,t-r,0,Math.PI/2],[-a+r,t-r,Math.PI/2,Math.PI],[-a+r,r,Math.PI,Math.PI*1.5]];for(const[l,c,f,u]of o)for(let h=0;h<=n;h++){const p=f+(u-f)*(h/n);s.push([l+Math.cos(p)*r,c+Math.sin(p)*r])}return s},cloud(i,t={}){const e=typeof i=="function"?i:kn(typeof i=="number"?i:1),{w:n=6,h:r=2.6,puffs:a=5,n:s=120}=i&&typeof i=="object"?i:t,o=n/2,l=[];for(let f=0;f<a;f++){const u=a===1?.5:f/(a-1),h=(u-.5)*n*.72+(e()-.5)*n*.04,p=Math.sin(Math.PI*(.12+.76*u)),m=r*(.36+.34*p)*(.94+.12*e()),x=Math.max(m*.32,r*(.28+.34*p)-m*.32);l.push([h,x,m])}const c=[];for(let f=0;f<=s;f++){const u=-o+n*f/s;let h=0;for(const[p,m,x]of l){const d=u-p;Math.abs(d)<x&&(h=Math.max(h,m+Math.sqrt(x*x-d*d)))}(f===0||f===s)&&(h=0),c.push([u,Math.max(0,h)])}return[[-o,0],...c.filter((f,u)=>u>0&&u<c.length-1),[o,0]]}};function Rv(i){const t=[];if(!Array.isArray(i)||i.length<3)return{ok:!1,area:0,selfIntersections:0,issues:["outline needs at least 3 points"]};const e=i.length;let n=0,r=0;for(let c=0;c<e;c++){const f=i[c],u=i[(c+1)%e];if(!Number.isFinite(f[0])||!Number.isFinite(f[1]))return t.push(`non-finite point at ${c}`),{ok:!1,area:0,selfIntersections:0,issues:t};n+=f[0]*u[1]-u[0]*f[1],Math.hypot(u[0]-f[0],u[1]-f[1])<1e-7&&r++}const a=Math.abs(n)*.5;a<1e-6&&t.push("zero or near-zero area"),r>0&&t.push(`${r} duplicate adjacent point(s)`);const s=(c,f,u)=>(f[0]-c[0])*(u[1]-c[1])-(f[1]-c[1])*(u[0]-c[0]),o=(c,f,u,h)=>{if(Math.max(c[0],f[0])<Math.min(u[0],h[0])||Math.max(u[0],h[0])<Math.min(c[0],f[0])||Math.max(c[1],f[1])<Math.min(u[1],h[1])||Math.max(u[1],h[1])<Math.min(c[1],f[1]))return!1;const p=s(c,f,u),m=s(c,f,h),x=s(u,h,c),d=s(u,h,f);return(p>1e-9&&m<-1e-9||p<-1e-9&&m>1e-9)&&(x>1e-9&&d<-1e-9||x<-1e-9&&d>1e-9)};let l=0;for(let c=0;c<e;c++){const f=i[c],u=i[(c+1)%e];for(let h=c+2;h<e;h++)c===0&&h===e-1||o(f,u,i[h],i[(h+1)%e])&&l++}return l>0&&t.push(`${l} self-intersecting edge pair(s)`),{ok:t.length===0,area:a,selfIntersections:l,issues:t}}function zi(i,t,{amp:e=null,step:n=null,period:r=24,tear:a=0,keepBase:s=!0}={}){const o=rl(i),l=Math.max(1e-6,Math.min(o.w,o.h)),c=p=>s&&Math.abs(p-o.y0)<1e-6*(1+l);e===null&&(e=.008*l),n===null&&(n=Math.max(.015*l,Math.max(o.w,o.h)/1500));const f=[],u=zh(t,97);let h=t()*50;for(let p=0;p<i.length;p++){const[m,x]=i[p],[d,g]=i[(p+1)%i.length],_=Math.hypot(d-m,g-x),y=Math.max(1,Math.ceil(_/n)),S=(g-x)/(_||1),E=-(d-m)/(_||1),T=c(x)&&c(g);for(let v=0;v<y;v++){const A=v/y,X=T?0:e*u(h/n/r*8)+(a?a*(t()-.5):0);f.push([m+(d-m)*A+S*X,x+(g-x)*A+E*X]),h+=_/y}}return f}function Aa(i,t){i.beginPath(),i.moveTo(t[0][0],t[0][1]);for(let e=1;e<t.length;e++)i.lineTo(t[e][0],t[e][1]);i.closePath()}let tc=null;function Xd(i=256,t=17){if(tc)return tc;const e=kn(t),n=Gi(i,i),r=n.getContext("2d"),a=ur(i,Math.round(i/5),e),s=ur(i,Math.round(i/18),e),o=r.createImageData(i,i),l=o.data;for(let c=0,f=0;c<a.length;c++,f+=4){const u=128+((a[c]-.5)*.7+(s[c]-.5)*.5+(e()-.5)*.25)*150;l[f]=l[f+1]=l[f+2]=u,l[f+3]=255}r.putImageData(o,0,0),r.lineCap="round";for(let c=0;c<i*i/300;c++){const f=e()*i,u=e()*i,h=e()*Math.PI,p=3+e()*12;r.strokeStyle=e()<.6?"rgba(255,255,255,0.35)":"rgba(0,0,0,0.25)",r.lineWidth=.8+e()*.8,r.beginPath(),r.moveTo(f,u),r.lineTo(f+Math.cos(h)*p,u+Math.sin(h)*p),r.stroke()}return tc=n}const Su=[];function Ss(i,t,e){let n=Su[i];n?(n.width!==t||n.height!==e)&&(n.width=t,n.height=e):n=Su[i]=Gi(t,e);const r=n.getContext("2d",{willReadFrequently:!0});return r.setTransform(1,0,0,1,0,0),r.globalCompositeOperation="source-over",r.globalAlpha=1,r.shadowColor="rgba(0,0,0,0)",r.shadowBlur=0,r.shadowOffsetX=0,r.shadowOffsetY=0,r.clearRect(0,0,t,e),n}let ec=null;function qd(){if(ec)return ec;const i=256,t=kn(91),e=ur(i,9,t),n=ur(i,24,t),r=Gi(i,i),a=r.getContext("2d"),s=a.createImageData(i,i),o=s.data;for(let l=0,c=0;l<e.length;l++,c+=4){const f=e[l]*.6+n[l]*.4-.5,u=Math.min(1,Math.abs(f)*2.4);o[c]=o[c+1]=o[c+2]=f>0?30:255,o[c+3]=Math.round(u*40)}a.putImageData(s,0,0),a.lineCap="round";for(let l=0;l<520;l++){const c=t()*i,f=t()*i,u=t()*Math.PI,h=3+t()*10;a.strokeStyle=t()<.55?"rgba(255,250,238,0.2)":"rgba(40,22,6,0.14)",a.lineWidth=.7+t()*.8,a.beginPath(),a.moveTo(c,f),a.lineTo(c+Math.cos(u)*h,f+Math.sin(u)*h),a.stroke()}return ec=r}function bu(i,t,e,n,r,a){const s=Math.hypot(r.light[0],r.light[1])||1,o=r.light[0]/s,l=-r.light[1]/s,c=r.depth;if(r.felt>0){const u=t.getContext("2d"),h=u.createPattern(qd(),"repeat");h.setTransform&&h.setTransform(new DOMMatrix().translateSelf(Math.floor(a()*256),Math.floor(a()*256))),u.save(),u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-atop",u.globalAlpha=Math.min(1,r.felt),u.fillStyle=h,u.fillRect(0,0,e,n),u.restore()}const f=(u,h,p)=>{const m=Ss(1,e,n),x=m.getContext("2d");return x.drawImage(t,0,0),x.globalCompositeOperation="destination-out",x.drawImage(t,u,h),x.globalCompositeOperation="source-in",x.fillStyle=p,x.fillRect(0,0,e,n),m};if(i.save(),i.setTransform(1,0,0,1,0,0),r.shadow>0&&(i.shadowColor=r.shadowColor,i.shadowBlur=c*1.6*r.shadow,i.shadowOffsetX=-o*c*1.1*r.shadow,i.shadowOffsetY=-l*c*1.1*r.shadow),i.globalAlpha=r.alpha,i.drawImage(t,0,0),i.shadowColor="rgba(0,0,0,0)",i.shadowBlur=0,i.shadowOffsetX=0,i.shadowOffsetY=0,r.shade>0){const u=c*1.8*r.shade;i.globalAlpha=r.alpha*.16,i.drawImage(f(o*u,l*u,r.shadeColor),0,0),i.globalAlpha=r.alpha*.2,i.drawImage(f(o*u*.45,l*u*.45,r.shadeColor),0,0)}if(r.rim>0){const u=c*1.15*r.rim,h=Ss(1,e,n),p=h.getContext("2d");p.drawImage(t,0,0),p.globalCompositeOperation="destination-in";for(let d=0;d<4;d++)p.drawImage(t,Math.cos(d*Math.PI/2+Math.PI/4)*u,Math.sin(d*Math.PI/2+Math.PI/4)*u);const m=Ss(2,e,n),x=m.getContext("2d");x.drawImage(t,0,0),x.globalCompositeOperation="destination-out",x.drawImage(h,0,0),x.globalCompositeOperation="source-in",x.fillStyle=r.rimColor,x.fillRect(0,0,e,n),i.globalAlpha=r.alpha*.85,i.drawImage(m,0,0)}if(r.lip>0){const u=c*.9*r.lip;i.globalAlpha=r.alpha*.5,i.drawImage(f(-o*u,-l*u,r.lipColor),0,0)}i.restore()}function Cv(i){const t=new Path2D;return i.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t}let To=null;const wu=new Map;function Pv(i){let t=wu.get(i);if(t)return t;t=new Uint8Array(65536);for(let e=0;e<256;e++)for(let n=0;n<256;n++)t[e<<8|n]=Math.round(255*(i*Yd(n/255,e/255)+(1-i)*(n/255)));return wu.set(i,t),t}function Yd(i,t){if(t<=.5)return i-(1-2*t)*i*(1-i);const e=i<=.25?((16*i-12)*i+4)*i:Math.sqrt(i);return i+(2*t-1)*(e-i)}function Lv(i,t,e,n){const r=Xd(),a=r.width;if(!To){const p=r.getContext("2d").getImageData(0,0,a,a).data;To=new Uint8Array(a*a);for(let m=0;m<a*a;m++)To[m]=p[m*4]}const s=To,o=Pv(n),l=Math.round(n*255),c=(a&a-1)===0,f=a-1,u=i.getImageData(0,0,t,e),h=u.data;for(let p=0,m=0;p<e;p++){const x=(c?p&f:p%a)*a;for(let d=0;d<t;d++,m+=4){const g=h[m+3],_=s[x+(c?d&f:d%a)];if(g===255){const T=_<<8;h[m]=o[T|h[m]],h[m+1]=o[T|h[m+1]],h[m+2]=o[T|h[m+2]];continue}if(g===0){h[m]=h[m+1]=h[m+2]=_,h[m+3]=l;continue}const y=g/255,S=n+y*(1-n),E=_/255;for(let T=0;T<3;T++){const v=h[m+T]/255,A=(1-y)*E+y*Yd(v,E);h[m+T]=Math.round(255*(n*A+y*v*(1-n))/S)}h[m+3]=Math.round(255*S)}}i.putImageData(u,0,0)}let oh=null;function $d(i){oh=i}function lh(i,{pxPerUnit:t=64,scale:e=1,sheet:n=null,seed:r=1,paint:a=null,maxPx:s=2048,bleed:o=null,tooth:l=.45,effects:c=1,holes:f=null}={}){const u=performance.now(),h=rl(i),p=Math.min(t*e,s*e/Math.max(h.w,h.h)),m=Math.max(2,Math.ceil(h.w*p)),x=Math.max(2,Math.ceil(h.h*p)),d=Gi(m,x),g=d.getContext("2d",{willReadFrequently:!0}),_=kn(r);g.setTransform(p,0,0,-p,-h.x0*p,h.y1*p);const y=e/p,S=Math.min(h.w,h.h),E=(I=1)=>Math.max(1.2*e,Math.min(16*e,.1*p*I)),T={g,r:_,box:h,px:y,pts:i,U:S,clip(){g.save(),Aa(g,i),g.clip()},unclip(){g.restore()},fill(I){g.fillStyle=I,g.fillRect(h.x0-1,h.y0-1,h.w+2,h.h+2)},gradient(I,O,B=0){const H=(h.x0+h.x1)/2,et=(h.y0+h.y1)/2,Z=Math.max(h.w,h.h)/2,nt=g.createLinearGradient(H-Math.sin(B)*Z,et-Math.cos(B)*Z,H+Math.sin(B)*Z,et+Math.cos(B)*Z);nt.addColorStop(0,I),nt.addColorStop(1,O),g.fillStyle=nt,g.fillRect(h.x0-1,h.y0-1,h.w+2,h.h+2)},innerShade(I,{dx:O=.02,dy:B=-.03,blurPx:H=10,alpha:et=.5}={}){g.save(),g.shadowColor=pi(I,et),g.shadowBlur=H*e,g.shadowOffsetX=-O*S*p,g.shadowOffsetY=B*S*p,g.beginPath(),g.rect(h.x0-h.w,h.y0-h.h,h.w*3,h.h*3);for(let Z=i.length-1;Z>=0;Z--)(Z===i.length-1?g.moveTo:g.lineTo).call(g,i[Z][0],i[Z][1]);g.closePath(),g.fillStyle="#000",g.fill("evenodd"),g.restore()},marks(I,{color:O="#000",alpha:B=.5,size:H=.06,units:et=!1,density:Z=1,angle:nt=0,region:rt=h,width:Rt=1.2,light:at="rgba(255,248,232,0.55)",lit:Et=.7,dark:zt=null}={}){const Ht=Math.max(et?H:H*S,2*y),Bt=new Path2D,Kt=new Path2D,ce=new Path2D,te=new Path2D,ie=new Path2D,Q=(q,bt,ot,wt,xt=0,kt=Math.PI*2,k=!1)=>{q.moveTo(bt+Math.cos(xt)*wt,ot+Math.sin(xt)*wt),q.arc(bt,ot,wt,xt,kt,k)},{x0:N,y0:Y,x1:K,y1:ct}=rt;if(["hatch","tick","wave","scallop","brick","scale","panel","rivet","stripe","window"].includes(I)){const q=Ht*1.6/Z;let bt=0;for(let ot=Y+q*.5;ot<ct+q;ot+=q,bt++){const wt=I==="panel"||I==="window"?0:bt%2*q*.5;if(I==="hatch")Kt.moveTo(N-1,ot),Kt.lineTo(K+1,ot+Math.tan(nt)*(K-N+2));else if(I==="stripe")Bt.rect(N-1,ot,K-N+2,q*.38);else for(let xt=N-q+wt;xt<K+q;xt+=q){const kt=(_()-.5)*q*.3,k=(_()-.5)*q*.25;I==="tick"?(Kt.moveTo(xt+kt,ot+k),Kt.lineTo(xt+kt+Ht*.15,ot+k+Ht)):I==="wave"?Q(Kt,xt+kt,ot,Ht*.6,Math.PI*.15,Math.PI*.85):I==="scallop"?Q(Kt,xt,ot,q*.52,Math.PI,0,!0):I==="scale"?(Q(Bt,xt,ot,q*.56,Math.PI,0,!0),Q(te,xt,ot+q*.08,q*.42,Math.PI*.85,Math.PI*.15,!0)):I==="panel"?(Kt.rect(xt,ot,q*.96,q*.9),te.moveTo(xt+Rt*y*1.5,ot+q*.9-Rt*y*1.5),te.lineTo(xt+Rt*y*1.5,ot+Rt*y*1.5),te.lineTo(xt+q*.96,ot+Rt*y*1.5)):I==="rivet"?(Q(Bt,xt,ot,Ht*.16),Q(ce,xt-Ht*.05,ot+Ht*.05,Ht*.065)):I==="window"?(_()<Et?Bt:ie).rect(xt+q*.25,ot+q*.15,q*.5,q*.62):Kt.rect(xt,ot,q*.92,q*.42)}}}else{const q=Math.round((K-N)*(ct-Y)/(Ht*Ht)*.55*Z);for(let bt=0;bt<q;bt++){const ot=N+_()*(K-N),wt=Y+_()*(ct-Y),xt=nt+(_()-.5)*1.6,kt=Ht*(.6+_()*.7);I==="leaf"?(Bt.moveTo(ot+Math.cos(xt)*kt*.5,wt+Math.sin(xt)*kt*.5),Bt.ellipse(ot,wt,kt*.5,kt*.2,xt,0,Math.PI*2)):I==="dab"?(Bt.moveTo(ot+Math.cos(xt)*kt*.35,wt+Math.sin(xt)*kt*.35),Bt.ellipse(ot,wt,kt*.35,kt*.28,xt,0,Math.PI*2)):Q(Bt,ot,wt,kt*.12)}}g.save(),g.globalAlpha=B,g.lineCap="round",g.lineWidth=Rt*y,g.fillStyle=O,g.fill(Bt),g.strokeStyle=O,g.stroke(Kt),I==="window"&&(g.fillStyle=zt||Ki(O,-.6),g.fill(ie)),g.fillStyle=at,g.fill(ce),g.strokeStyle=at,g.lineWidth=Rt*(I==="scale"?1.5:1)*y,g.stroke(te),g.restore()},draw(I){g.save(),I(g,T),g.restore()},layer(I,O="#000",{shadow:B=1,lip:H=1,shade:et=1,rim:Z=0,felt:nt=0,depth:rt=1,alpha:Rt=1,light:at=[-.55,.83],shadowColor:Et=null,lipColor:zt=null,shadeColor:Ht=null,rimColor:Bt=null}={}){const Kt=Ss(0,m,x),ce=Kt.getContext("2d",{willReadFrequently:!0});if(ce.setTransform(p,0,0,-p,-h.x0*p,h.y1*p),ce.fillStyle=O,ce.strokeStyle=O,ce.lineCap="round",ce.lineJoin="round",typeof I=="function"?I(ce,T):ce.fill(I instanceof Path2D?I:Cv(I)),!c){g.save(),g.setTransform(1,0,0,1,0,0),g.globalAlpha=Rt,g.drawImage(Kt,0,0),g.restore();return}bu(g,Kt,m,x,{shadow:B,lip:H,shade:et,rim:Z,felt:nt,depth:E(rt),alpha:Rt,light:at,shadowColor:Et||"rgba(58,30,10,0.42)",lipColor:zt||"#fff3d8",shadeColor:Ht||"#2e1608",rimColor:Bt||"#f5e4c0"},_)},parts(I,O={}){const B=Ss(0,m,x),H=B.getContext("2d",{willReadFrequently:!0});H.setTransform(p,0,0,-p,-h.x0*p,h.y1*p),H.lineCap="round",H.lineJoin="round";let et="layer";const Z={shadow:1,lip:1,shade:1,rim:0,felt:0,alpha:1,light:[-.55,.83],shadowColor:"rgba(58,30,10,0.42)",lipColor:"#fff3d8",shadeColor:"#2e1608",rimColor:"#f5e4c0",...O};Z.depth=E(O.depth??1);const nt=Rt=>{Rt==="layer"&&c?bu(g,B,m,x,Z,_):(g.save(),g.setTransform(1,0,0,1,0,0),g.drawImage(B,0,0),g.restore()),H.save(),H.setTransform(1,0,0,1,0,0),H.clearRect(0,0,m,x),H.restore()},rt=new Proxy(H,{get(Rt,at){if(at==="fill"||at==="fillRect")return(...zt)=>{Rt[at](...zt),nt(et)};if(at==="stroke"||at==="strokeRect"||at==="fillText"||at==="drawImage")return(...zt)=>{Rt[at](...zt),nt("print")};const Et=Rt[at];return typeof Et=="function"?Et.bind(Rt):Et},set(Rt,at,Et){return Rt[at]=Et,!0}});I(rt,(Rt,at)=>(et=at==="print"?"print":"layer",Rt))},felt(I=.6){g.save(),g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-atop",g.globalAlpha=Math.min(1,I);const O=g.createPattern(qd(),"repeat");O.setTransform&&O.setTransform(new DOMMatrix().translateSelf(Math.floor(_()*256),Math.floor(_()*256))),g.fillStyle=O,g.fillRect(0,0,m,x),g.restore()},glow(I){if(!T.glowCanvas){T.glowCanvas=Gi(m,x);const B=T.glowCanvas.getContext("2d");B.fillStyle="#000",B.fillRect(0,0,m,x)}const O=T.glowCanvas.getContext("2d");O.save(),O.setTransform(p,0,0,-p,-h.x0*p,h.y1*p),O.fillStyle=O.strokeStyle="#fff",I(O,T),O.restore()},rim({width:I=.016*h.h,color:O="auto",dark:B="auto",darkWidth:H=null,light:et=[-.55,.83],wobble:Z=.25,alpha:nt=1,skip:rt=null}={}){if(O==="auto"||B==="auto"){const ce=Gi(4,4),te=ce.getContext("2d",{willReadFrequently:!0});te.drawImage(d,0,0,4,4);const ie=te.getImageData(0,0,4,4).data;let Q=0,N=0,Y=0,K=0;for(let q=0;q<ie.length;q+=4){const bt=ie[q+3]/255;Q+=ie[q]*bt,N+=ie[q+1]*bt,Y+=ie[q+2]*bt,K+=bt}const ct=qo(K>0?[Q/K,N/K,Y/K]:[200,190,170]);O==="auto"&&(O=$i(ct,"#fff3d6",.78)),B==="auto"&&(B=$i(Ki(ct,-.55),"#4a2812",.5))}const Rt=Math.hypot(et[0],et[1])||1,at=et[0]/Rt,Et=et[1]/Rt,zt=zh(_,61);g.save(),g.globalAlpha=nt,g.fillStyle=O;const Ht=new Path2D;let Bt=0;const Kt=[[i,1,rt],...(f||[]).map(ce=>[ce,-1,null])];for(const[ce,te,ie]of Kt){let Q=0;for(let Y=0;Y<ce.length;Y++){const[K,ct]=ce[Y],[q,bt]=ce[(Y+1)%ce.length];Q+=K*bt-q*ct}const N=(Q>=0?1:-1)*te;for(let Y=0;Y<ce.length;Y++){const[K,ct]=ce[Y],[q,bt]=ce[(Y+1)%ce.length],ot=Math.hypot(q-K,bt-ct);if(ot<1e-9)continue;if(ie&&ie(K,ct,q,bt)){Bt+=ot;continue}const wt=N*(bt-ct)/ot,xt=-N*(q-K)/ot,kt=Math.max(0,wt*at+xt*Et),k=Math.max(1,Math.ceil(ot/(I*.45)));for(let It=0;It<k;It++){const pt=It/k,Ut=I*(.08+1.3*kt)*(1+Z*zt(Bt/I*.35));if(Ut>y*.6){const j=K+(q-K)*pt,Xt=ct+(bt-ct)*pt;Ht.moveTo(j+Ut,Xt),Ht.arc(j,Xt,Ut,0,Math.PI*2)}Bt+=ot/k}}}g.fill(Ht),g.strokeStyle=B,g.globalAlpha=nt*.9,g.lineJoin="round",g.lineWidth=2*(H??Math.max(I*.42,1.3*y));for(const[ce,,te]of Kt){if(te){g.beginPath();let ie=!1;for(let Q=0;Q<ce.length;Q++){const[N,Y]=ce[Q],[K,ct]=ce[(Q+1)%ce.length];if(te(N,Y,K,ct)){ie=!1;continue}ie||(g.moveTo(N,Y),ie=!0),g.lineTo(K,ct)}g.lineCap="round"}else Aa(g,ce);g.stroke()}g.restore()},outline(I,{widthPx:O=1.4,misregPx:B=[.8,-.6],alpha:H=.35}={}){g.save(),g.translate(B[0]*y,-B[1]*y),Aa(g,i),g.strokeStyle=pi(I,H),g.lineWidth=O*2*y,g.lineJoin="round",g.stroke(),g.restore()},paper(I=n,O=1){if(!I)return;g.save(),g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="multiply",g.globalAlpha=O;const B=g.createPattern(I,"repeat");e!==1&&B.setTransform&&B.setTransform(new DOMMatrix().scale(e)),g.fillStyle=B,g.fillRect(0,0,m,x),g.restore()}};if(T.clip(),a?a(T):T.fill("#efe6d2"),T.unclip(),T.paper(n,1),l>0&&Lv(g,m,x,Math.min(1,l)),g.save(),g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="destination-in",g.setTransform(p,0,0,-p,-h.x0*p,h.y1*p),Aa(g,i),g.fillStyle="#000",g.fill(),f&&f.length){g.globalCompositeOperation="destination-out";for(const I of f)Aa(g,I),g.fill()}g.restore();const v=Gi(8,8),A=v.getContext("2d",{willReadFrequently:!0});A.drawImage(d,0,0,8,8);const X=A.getImageData(0,0,8,8).data;let F=0,L=0,D=0,U=0;for(let I=0;I<X.length;I+=4){const O=X[I+3]/255;F+=X[I]*O,L+=X[I+1]*O,D+=X[I+2]*O,U+=O}const R=U>0?qo([F/U,L/U,D/U]):"#cbb89a";return o&&(g.save(),g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="destination-over",g.fillStyle=o,g.fillRect(0,0,m,x),g.restore()),oh&&oh(performance.now()-u,m,x),{canvas:d,box:h,pxPerUnit:p,mean:R,glow:T.glowCanvas||null}}function ch(i,t,e,n,r,a=.3){const s=Math.cos(r),o=Math.sin(r),l=n*a,c=t+s*n,f=e+o*n;i.beginPath(),i.moveTo(t,e),i.bezierCurveTo(t+s*n*.22-o*l,e+o*n*.22+s*l,t+s*n*.68-o*l*.9,e+o*n*.68+s*l*.9,c,f),i.bezierCurveTo(t+s*n*.68+o*l*.9,e+o*n*.68-s*l*.9,t+s*n*.22+o*l,e+o*n*.22-s*l,t,e),i.fill()}function Iv(i,t,e,n,r,a,s,o,l,c=16){const f=[],u=[];for(let h=0;h<=c;h++){const p=h/c,m=1-p,x=m*m*t+2*m*p*n+p*p*a,d=m*m*e+2*m*p*r+p*p*s,g=2*m*(n-t)+2*p*(a-n),_=2*m*(r-e)+2*p*(s-r),y=Math.hypot(g,_)||1,S=(o+(l-o)*p)/2;f.push([x-_/y*S,d+g/y*S]),u.push([x+_/y*S,d-g/y*S])}i.beginPath(),f.forEach(([h,p],m)=>m?i.lineTo(h,p):i.moveTo(h,p));for(let h=u.length-1;h>=0;h--)i.lineTo(u[h][0],u[h][1]);i.closePath(),i.fill(),i.beginPath(),i.arc(a,s,Math.max(l/2,1e-4),0,Math.PI*2),i.fill()}function Dv(i,t,e,n,r,a,s){const o=1-s;return[o*o*i+2*o*s*e+s*s*r,o*o*t+2*o*s*n+s*s*a]}function kh(i,t){let e=1/0,n=-1/0;for(let r=0;r<i.length;r++){const[a,s]=i[r],[o,l]=i[(r+1)%i.length];if(s!==l&&(s-t)*(l-t)<=0){const c=a+(o-a)*(t-s)/(l-s);e=Math.min(e,c),n=Math.max(n,c)}}return e<=n?[e,n]:null}function Nv(i){const[t,e,n]=jr(i),r=Math.max(t,e,n),a=Math.min(t,e,n);let s=0;if(r!==a){const o=r-a;s=r===t?(e-n)/o%6:r===e?(n-t)/o+2:(t-e)/o+4,s=(s*60+360)%360}return r-a<20?["#c8452d","#5f7a4a"]:s<50||s>=330?["#a82c1c","#5e6a32"]:s<75?["#c8452d","#4f6e45"]:s<170?["#d4482c","#5a6a2c"]:s<260?["#f2e3c0","#e0973a"]:["#f2e3c0","#e0b04a"]}function Uv(i,t,e=140){const n=[],r=[];for(let o=0;o<=e;o++){const l=t.y0+t.h*(.02+.96*o/e),c=kh(i,l);n.push(l),r.push(c?(c[1]-c[0])/2:0)}const a=[],s=Math.max(2,Math.round(e*.05));for(let o=1;o<e;o++){let l=r[o]>t.w*.12;for(let c=-s;c<=s&&l;c++)c&&o+c>=0&&o+c<=e&&r[o+c]>r[o]+1e-9&&(l=!1);l&&(!a.length||n[o]-a[a.length-1][1]>t.h*.08)&&a.push([r[o],n[o]])}return a}const Fv={sprig(i,t,e,n,r,a,s){i.save(),i.translate(t,e),i.rotate(r),i.strokeStyle=i.fillStyle=a,i.lineCap="round",i.lineWidth=n*.07,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(n*.12,n*.5,0,n),i.stroke();for(let o=1;o<=4;o++)for(const l of[-1,1]){const c=o/5,f=n*.06*Math.sin(c*Math.PI),u=n*c;ch(i,f,u,n*.26*(1-c*.35),Math.PI/2-l*.95,.3)}ch(i,0,n*.96,n*.2,Math.PI/2,.3),i.restore()},berries(i,t,e,n,r,a){for(let s=0;s<3+Math.floor(a()*3);s++){const o=a()*Math.PI*2,l=n*1.3*Math.sqrt(a());i.beginPath(),i.arc(t+Math.cos(o)*l,e+Math.sin(o)*l,n,0,Math.PI*2),i.fill()}},flower(i,t,e,n,r,a){r&&(i.fillStyle=r);for(let s=0;s<5;s++){const o=s/5*Math.PI*2+.3;i.beginPath(),i.arc(t+Math.cos(o)*n*.55,e+Math.sin(o)*n*.55,n*.48,0,Math.PI*2),i.fill()}if(a){i.fillStyle=a,i.beginPath(),i.arc(t,e,n*.32,0,Math.PI*2),i.fill(),i.fillStyle=$i(a,"#2a1608",.5);for(let s=0;s<6;s++){const o=s/6*Math.PI*2;i.beginPath(),i.arc(t+Math.cos(o)*n*.2,e+Math.sin(o)*n*.2,n*.06,0,Math.PI*2),i.fill()}}}};function Ov(i,t,{color:e,rows:n=5}={}){const{r}=i,a=(t.y1-t.y0)/n,s=Math.max(3,Math.round((t.x1-t.x0)/(a*1.3))),o=(t.x1-t.x0)/s,l=[e,Ki(e,-.14),Ki(e,.1)],c=o/2;for(let f=0;f<n;f++){const u=t.y0+f*a,h=f%2*o*.5;i.layer(p=>{for(let m=-1;m<=s;m++){const x=t.x0+m*o+h;p.fillStyle=l[Math.floor(r()*3)],p.beginPath(),p.moveTo(x,t.y1+a),p.lineTo(x,u+c*.8),p.arc(x+c,u+c*.8,c,Math.PI,Math.PI*2,!1),p.lineTo(x+o,t.y1+a),p.closePath(),p.fill()}},e,{rim:.85,lip:.5,shade:.5,depth:.83})}}function Da(i,{w:t=2,h:e=2,res:n=80,simplify:r=.8,name:a=""}={}){const o=Math.ceil(t*n)+4,l=Math.ceil(e*n)+4,c=Gi(o,l),f=c.getContext("2d",{willReadFrequently:!0});f.setTransform(n,0,0,-n,2+t/2*n,l-2),f.fillStyle="#000",i(f);const u=f.getImageData(0,0,o,l).data,h=(I,O)=>I>=0&&O>=0&&I<o&&O<l&&u[(O*o+I)*4+3]>127,p=new Int32Array(o*l);let m=0,x=0,d=0,g=0,_=-1,y=-1;for(let I=0;I<l;I++)for(let O=0;O<o;O++){if(!h(O,I)||p[I*o+O])continue;g++;let B=0,H=I*o+O;const et=[H];for(p[H]=g;et.length;){const Z=et.pop(),nt=Z%o,rt=(Z-nt)/o;B++;for(const[Rt,at]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const Et=nt+Rt,zt=rt+at,Ht=zt*o+Et;h(Et,zt)&&!p[Ht]&&(p[Ht]=g,et.push(Ht),Ht<H&&(H=Ht))}}d+=B,B>x&&(x=B,m=g,_=H%o,y=(H-_)/o)}if(_<0)return[];{let I=0;for(let O=0;O<o;O++)I+=(h(O,0)?1:0)+(h(O,l-1)?1:0);for(let O=0;O<l;O++)I+=(h(0,O)?1:0)+(h(o-1,O)?1:0);I>(o+l)*.02&&console.warn(`papercraft fromDrawing${a?' "'+a+'"':""} (${t} x ${e}): the drawing runs off its box and is cut there: give it a bigger w / h`)}d-x>d*.01&&console.warn(`papercraft fromDrawing${a?' "'+a+'"':""} (${t} x ${e}): ${g} separate parts; ${Math.round((1-x/d)*100)} % of the filled area was dropped, the largest part kept (overlap the parts, or cut them as separate cards)`);const S=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],E=[[_,y]];let T=_,v=y,A=7,X=o*l*4;const F=(I,O)=>h(I,O)&&p[O*o+I]===m;do{let I=!1;for(let O=0;O<8;O++){const B=(A+6+O)%8,H=T+S[B][0],et=v+S[B][1];if(F(H,et)){T=H,v=et,A=B,I=!0;break}}if(!I)break;E.push([T,v])}while((T!==_||v!==y)&&--X>0);const L=(I,O)=>{if(I.length<3)return I;let B=0,H=0;const[et,Z]=I[0],[nt,rt]=I[I.length-1],Rt=Math.hypot(nt-et,rt-Z)||1;for(let at=1;at<I.length-1;at++){const Et=Math.abs((nt-et)*(Z-I[at][1])-(et-I[at][0])*(rt-Z))/Rt;Et>B&&(B=Et,H=at)}return B>O?[...L(I.slice(0,H+1),O).slice(0,-1),...L(I.slice(H),O)]:[I[0],I[I.length-1]]};let D=0,U=-1;for(let I=0;I<E.length;I++){const O=(E[I][0]-_)**2+(E[I][1]-y)**2;O>U&&(U=O,D=I)}return[...L(E.slice(0,D+1),r).slice(0,-1),...L(E.slice(D),r)].slice(0,-1).map(([I,O])=>[(I+.5-2)/n-t/2,(l-2-(O+.5))/n]).map(([I,O])=>[I,Math.abs(O)<1.5/n?0:O])}function Wa(i,{w:t=2,h:e=2,res:n=80,simplify:r=.8,finish:a=!0,layered:s=!0,layer:o={},name:l=""}={}){return[Da(u=>i(u,(h,p)=>p==="print"?"rgba(0,0,0,0)":"#000"),{w:t,h:e,res:n,simplify:r,name:l}),u=>{s?u.parts((h,p)=>i(h,p),o):u.draw(h=>i(h,p=>p)),a&&(u.marks("dot",{color:"#2a1608",alpha:.12,size:.025,density:.4}),u.innerShade("#3a2010",{alpha:.3,blurPx:8}))}]}function Kd(i,{step:t=.5}={}){const e=[];for(let r=0;r<i.length-1;r++){const a=i[Math.max(0,r-1)],s=i[r],o=i[r+1],l=i[Math.min(i.length-1,r+2)],c=Math.max(2,Math.ceil(Math.hypot(o[0]-s[0],o[1]-s[1])/t));for(let f=0;f<c;f++){const u=f/c,h=u*u,p=h*u;e.push([0,1].map(m=>.5*(2*s[m]+(o[m]-a[m])*u+(2*a[m]-5*s[m]+4*o[m]-l[m])*h+(3*s[m]-a[m]-3*o[m]+l[m])*p)))}}return e.push(i[i.length-1].slice()),{pts:e,dist:(r,a)=>{let s=1/0;for(let o=0;o<e.length-1;o++){const[l,c]=e[o],f=e[o+1][0]-l,u=e[o+1][1]-c,h=f*f+u*u||1e-9,p=Math.max(0,Math.min(1,((r-l)*f+(a-c)*u)/h));s=Math.min(s,Math.hypot(r-l-f*p,a-c-u*p))}return s}}}const we={ell(i,t,e,n,r,a=0){i.beginPath(),i.ellipse(t,e,n,r,a,0,Math.PI*2),i.fill()},rect(i,t,e,n,r,a=0){i.beginPath(),i.roundRect&&a>0?i.roundRect(t,e,n,r,a):i.rect(t,e,n,r),i.fill()},poly(i,t){i.beginPath(),t.forEach(([e,n],r)=>r?i.lineTo(e,n):i.moveTo(e,n)),i.closePath(),i.fill()}};function zv(i,t,{print:e,x0:n,x1:r,z0:a,z1:s,heightAt:o=()=>0,rise:l=1,shift:c=0,strips:f=32,light:u=[-.6,.8],edge:h=.18,edgeColor:p="#5a3418",shadeColor:m="#2a1608",along:x="x"}={}){const d=e.width,g=e.height,_=Math.hypot(u[0],u[1])||1,y=v=>typeof o=="function"?o(v):o,S=v=>y(v)*l,E=v=>y(v)*c;if(i.save(),x==="z"){const v=g/f;for(let A=0;A<f;A++){const X=a+(s-a)*A/f,F=a+(s-a)*(A+1)/f,L=S(X),D=S(F),U=t(n,L,X+E(X)),R=t(r,L,X+E(X)),I=t(n,D,F+E(F));i.setTransform((R[0]-U[0])/d,(R[1]-U[1])/d,(I[0]-U[0])/v,(I[1]-U[1])/v,U[0],U[1]),i.drawImage(e,0,v*A,d,Math.min(v+.75,g-v*A),0,0,d,Math.min(v+.75,g-v*A));const O=(D-L)/Math.max(1e-6,F-X),B=(u[1]+.35*O)/(Math.hypot(O,1)*_),H=Math.max(0,.3*(1-B));H>.01&&(i.globalAlpha=H,i.fillStyle=m,i.fillRect(0,0,d,v+.75),i.globalAlpha=1)}i.restore();return}const T=d/f;for(let v=0;v<f;v++){const A=n+(r-n)*v/f,X=n+(r-n)*(v+1)/f,F=S(A),L=S(X),D=t(A,F,a+E(A)),U=t(X,L,a+E(X)),R=t(A,F,s+E(A));i.setTransform((U[0]-D[0])/T,(U[1]-D[1])/T,(R[0]-D[0])/g,(R[1]-D[1])/g,D[0],D[1]),i.drawImage(e,T*v,0,Math.min(T+.75,d-T*v),g,0,0,Math.min(T+.75,d-T*v),g);const I=(L-F)/(X-A),O=(-I*u[0]+u[1])/(Math.hypot(I,1)*_),B=Math.max(0,.32*(1-O));B>.01&&(i.globalAlpha=B,i.fillStyle=m,i.fillRect(0,0,T+.75,g),i.globalAlpha=1)}if(i.setTransform(1,0,0,1,0,0),h>0){i.fillStyle=p,i.beginPath();for(let v=0;v<=f;v++){const A=n+(r-n)*v/f,[X,F]=t(A,S(A),s+E(A));(v?i.lineTo:i.moveTo).call(i,X,F)}for(let v=f;v>=0;v--){const A=n+(r-n)*v/f,[X,F]=t(A,S(A)-h*l,s+E(A));i.lineTo(X,F)}i.closePath(),i.fill()}i.restore()}function Bv(i,t,{print:e,o:n,u:r,v:a,strips:s=24,light3:o=[-.6,.9,.35],shadeColor:l="#2a1608",shade:c=.34}={}){const f=e.width,u=e.height,h=u/s,p=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]],m=Math.hypot(...p)||1,x=Math.hypot(...o)||1,d=(p[1]>=0?1:-1)*(p[0]*o[0]+p[1]*o[1]+p[2]*o[2])/(m*x),g=c*(1-Math.max(0,d)),_=y=>[n[0]+a[0]*y,n[1]+a[1]*y,n[2]+a[2]*y];i.save();for(let y=0;y<s;y++){const S=_(y/s),E=_((y+1)/s),T=t(...S),v=t(S[0]+r[0],S[1]+r[1],S[2]+r[2]),A=t(...E);i.setTransform((v[0]-T[0])/f,(v[1]-T[1])/f,(A[0]-T[0])/h,(A[1]-T[1])/h,T[0],T[1]);const X=Math.min(h+.75,u-h*y);i.drawImage(e,0,h*y,f,X,0,0,f,X),g>.01&&(i.globalAlpha=g,i.fillStyle=l,i.fillRect(0,0,f,X),i.globalAlpha=1)}i.restore()}function kv(i,t,{x0:e,x1:n,z0:r,z1:a,heightAt:s=()=>0,rise:o=1,shift:l=0,light3:c=[-.6,.9,.35],color:f="#3a1a08",alpha:u=.3,blurPx:h=3,strips:p=24}={}){const m=-c[0]/c[1],x=-c[2]/c[1],d=_=>typeof s=="function"?s(_):s,g=_=>d(_)*o;i.save(),i.setTransform(1,0,0,1,0,0),h&&(i.filter=`blur(${h}px)`),i.globalAlpha=u*Math.min(1,o*2),i.fillStyle=f,i.beginPath();for(let _=0;_<=p;_++){const y=e+(n-e)*_/p,S=g(y),[E,T]=t(y+S*m,0,r+S*x+d(y)*l);(_?i.lineTo:i.moveTo).call(i,E,T)}for(let _=p;_>=0;_--){const y=e+(n-e)*_/p,S=g(y),[E,T]=t(y+S*m,0,a+S*x+d(y)*l);i.lineTo(E,T)}i.closePath(),i.fill(),i.restore()}const Fs=Object.freeze(Object.defineProperty({__proto__:null,accentsFor:Nv,bbox:rl,deckShadow2D:kv,draw2:we,drawDeck2D:zv,drawSurface2D:Bv,drawnPiece:Wa,fillLeaf:ch,fillLimb:Iv,fromDrawing:Da,limbPoint:Dv,mix:$i,motif:Fv,neutralTooth:Xd,normalMap:Vd,onPrint:$d,paperSheet:Bh,pathLine:Kd,printCard:lh,rgba:pi,rng:kn,roughen:zi,scallopTiles:Ov,shade:Ki,shape:bn,spanAt:kh,tierTips:Uv,tileNoise:ur,toHex:qo,toRGB:jr,tracePath:Aa,validateOutline:Rv},Symbol.toStringTag,{value:"Module"}));class Hv{constructor({p:t=0,size:e=.4,jitter:n=0,quiverJitter:r=n}={}){const a=Math.min(1,Math.max(0,(e-.12)/.58)),s=(1.14+(.88-1.14)*a)*(1+n*.03),o=1+a;Object.assign(this,{fs:s,p:t,v:0,target:t,locked:t>=1,atRest:!0,kUp:62*s*s,cUp:5*s*(1-.5*a),wL:2*Math.PI*4.5*(1+r*.03),zL:.04/Math.sqrt(o),dragL:3.5/Math.sqrt(o),fricL:2.2*s*(1+.8*a),kDn:10*s*s,cDn:4.5*s,gDn:5*s*s,antic:1.2*s,rest:.25,minBounce:.5*s})}reset(t=0){return Object.assign(this,{p:t,v:0,target:t,locked:t>=1,atRest:!0}),this}set(t){t!==this.target&&(t===0&&this.atRest&&this.p>=1&&(this.v=this.antic),this.target=t,this.atRest=!1,t===0&&(this.locked=!1))}step(t){const e=Math.max(1,Math.ceil(t*240)),n=t/e;for(let r=0;r<e&&!this.atRest;r++){let a;this.target===1?(!this.locked&&this.p>=1&&(this.locked=!0),a=this.locked?-this.wL*this.wL*(this.p-1)-(2*this.zL*this.wL+this.dragL*Math.abs(this.v)+this.fricL/(Math.abs(this.v)+.05))*this.v:this.kUp*(1-this.p)-this.cUp*this.v):(a=-this.kDn*this.p-this.cDn*this.v-this.gDn,this.v>0&&(a-=this.cUp*this.v*Math.min(1,this.p)),this.p>1&&(a-=this.wL*this.wL*(this.p-1)+2*this.zL*this.wL*this.v)),this.v+=a*n,this.p+=this.v*n,this.p<=0&&this.target===0&&(this.p=0,this.v=this.v<-this.minBounce?-this.v*this.rest:0,this.v===0&&(this.atRest=!0)),this.target===1&&Math.abs(this.p-1)<.002&&Math.abs(this.v)<.024&&(this.p=1,this.v=0,this.atRest=!0)}return this.p}}function Gv(i,t,e,{amp:n=1.5,hz:r=.6,phase:a=0,dir:s=.52,heroHeight:o=.6}={}){const l=.6/o;t*=l,e*=l;const c=Math.cos(s),f=Math.sin(s),u=(t*c+e*f)*(2*Math.PI/14)-i*(2*Math.PI/9)+1.7*Math.sin((e*c-t*f)*(2*Math.PI/14)*.6),h=(t*.31-e*.95)*(2*Math.PI/8)-i*(2*Math.PI/5.3),p=.5+.32*Math.sin(u)+.18*Math.sin(h),m=r*2*Math.PI*i+a-(t*c+e*f)*(2*Math.PI/5),x=.35+.65*p;return n*Math.PI/180*(.5*(p-.3)+x*(.55*Math.sin(m)+.1*Math.sin(2.31*m+1.7)))}class Wv{constructor({step:t=.75,radius:e=0}={}){this.items=[],this.blocks=[],this.solids=[],this.step=t,this.radius=e,this._side=0,this._free=0}add(t){return this.items.push(t),t}block(t){this.blocks.push(t)}solid(t,e,n,{base:r=-1/0,top:a=1/0}={}){this.solids.push({x:t,z:e,r:n,base:r,top:a})}wall(t,e,n,r,{r:a=.3,base:s=-1/0,top:o=1/0,name:l="wall"}={}){this.solids.push({seg:[t,e,n,r],r:a,base:s,top:o,name:l})}_dist(t,e,n){if(!t.seg)return Math.hypot(e-t.x,n-t.z);const[r,a,s,o]=t.seg,l=s-r,c=o-a,f=Math.max(0,Math.min(1,((e-r)*l+(n-a)*c)/(l*l+c*c||1)));return Math.hypot(e-r-l*f,n-a-c*f)}why(t,e,n=0,r=!0){const a=this._top(t,e);if(!a)return"a block (water, a cliff)";for(const s of this.solids)if(this._dist(s,t,e)<s.r&&a.y>=s.base-this.step&&a.y<=s.top)return s.seg?`${s.name} [${s.seg.map(o=>+o.toFixed(1))}]`:`a solid at [${s.x.toFixed(1)}, ${s.z.toFixed(1)}] r ${s.r.toFixed(2)}`;if(Math.abs(a.y-n)>this.step)return`a step of ${(a.y-n).toFixed(2)} (limit ${this.step})${a.y>=10?": a wall":""}`;if(r&&this.radius>0)for(let s=0;s<8;s++){const o=this.why(t+Math.cos(s*Math.PI/4)*this.radius,e+Math.sin(s*Math.PI/4)*this.radius,a.y,!1);if(o)return`a foot on ${o}`}return null}_height(t,e,n){if(!t.isObject3D)return t.heightAt(e,n);const r=t.userData.walk,a=r.frame||t,s=t.position.constructor;a.updateWorldMatrix(!0,!1);const o=a.worldToLocal(new s(e,0,n)),l=r.heightAt(o.x,o.z);return l==null?null:a.localToWorld(new s(o.x,l,o.z)).y}_top(t,e){let n=null;for(const r of this.items){const a=this._height(r,t,e);a!=null&&(!n||a>n.y)&&(n={y:a,on:r})}return n||(this.blocks.some(r=>r(t,e))?null:{y:0,on:null})}surface(t,e){const n=this._top(t,e);if(!n)return null;for(const r of this.solids)if(this._dist(r,t,e)<r.r&&n.y>=r.base-this.step&&n.y<=r.top)return null;return n}_feet(t,e,n){const r=this.radius;if(!(r>0))return!0;for(let a=0;a<8;a++){const s=this.surface(t+Math.cos(a*Math.PI/4)*r,e+Math.sin(a*Math.PI/4)*r);if(!s||Math.abs(s.y-n)>this.step)return!1}return!0}move(t,e,n){const r=(c,f)=>{if(!c&&!f)return!1;const u=t.x+c,h=t.z+f,p=this.surface(u,h);return p&&Math.abs(p.y-t.y)<=this.step&&this._feet(u,h,p.y)?(t.x=u,t.y=p.y,t.z=h,!0):!1};if(r(e,n))return++this._free>8&&(this._side=0),!0;this._free=0;const a=Math.hypot(e,n),s=e/(a||1),o=n/(a||1),l=this._side?[this._side,-this._side]:[1,-1];for(const c of[.35,.7,1.05,1.4,1.75])for(const f of l){const u=Math.cos(c),h=Math.sin(c)*f,p=a*Math.max(.35,u);if(r((s*u-o*h)*p,(o*u+s*h)*p))return this._side=f,!0}return r(e,0)||r(0,n)}route(t,e,{speed:n=7,dt:r=1/60,maxTime:a=60,near:s=.25}={}){const o=[[t.x,t.y,t.z]],l=h=>{var p;return{reached:f,of:e.length,trace:o,y:t.y,on:((p=this.surface(t.x,t.z))==null?void 0:p.on)??null,...h}},c=(h,p)=>{const m=h-t.x,x=p-t.z,d=Math.hypot(m,x)||1,g=Math.min(d,Math.max(.3,n*r*4))/d;return l({stuck:[t.x,t.y,t.z],waypoint:f,blockedBy:this.why(t.x+m*g,t.z+x*g,t.y)||"sliding along a blocker without getting closer"})};let f=0,u=0;for(const[h,p]of e){let m=1/0,x=0;for(;u<a;){const d=h-t.x,g=p-t.z,_=Math.hypot(d,g);if(_<s){f++;break}if(_<m-.02)m=_,x=0;else if((x+=r)>1)return c(h,p);const y=Math.min(_,n*r)/_;if(u+=r,!this.move(t,d*y,g*y))return c(h,p);o.length<4e3&&o.push([t.x,t.y,t.z])}if(u>=a)return l({stuck:[t.x,t.y,t.z],waypoint:f})}return l({})}}function Vv(i,{color:t="#f6efe2",seed:e=7,size:n=512,unitsPerTile:r=6,normalStrength:a=2.5,fibres:s=1,mottle:o=.05}={}){const l=Bh({size:n,color:t,seed:e,fibres:s,mottle:o}),c=i.capabilities.getMaxAnisotropy(),f=new ii(l);f.colorSpace=pn,f.wrapS=f.wrapT=Kr,f.anisotropy=c,f.repeat.set(1/r,1/r);const u=new ii(Vd(l,a));return u.wrapS=u.wrapT=Kr,u.anisotropy=c,u.repeat.set(1/r,1/r),{sheet:l,map:f,normalMap:u,unitsPerTile:r}}const ki={wrap:{value:.3},leak:{value:new Te("#a0602c")},trans:{value:.3},transTint:{value:new Te("#ffb070")}},Xv=`
varying vec3 vViewPosition;
uniform float uPaperWrap; uniform vec3 uPaperLeak; uniform float uPaperTrans; uniform vec3 uPaperTransTint;
float gPaperShadow = 1.0; float gPaperShadowT = 1.0;
struct LambertMaterial { vec3 diffuseColor; float specularStrength; };
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  float nl = dot( geometryNormal, directLight.direction );
  float front = saturate( ( nl + uPaperWrap ) / ( 1.0 + uPaperWrap ) );
  vec3 irradiance = front * directLight.color * mix( uPaperLeak, vec3( 1.0 ), gPaperShadow );
  float back = saturate( ( - nl + 0.1 ) / 1.1 );
  irradiance += back * uPaperTrans * uPaperTransTint * directLight.color * gPaperShadowT;
  reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  gPaperShadow = 1.0; gPaperShadowT = 1.0;
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
`;let us=null;function qv(){if(us!==null)return us;const i=Ie.lights_fragment_begin,e=i.indexOf("directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]");if(e<0)return console.warn("papercraft: lights chunk changed; paper shadows fall back to plain multiply"),us=i,i;const n=i.indexOf(";",e)+1,r=i.slice(e+21,n);return us=i.slice(0,e)+"gPaperShadow = "+r+`
#ifdef PAPERCRAFT_PCSS
gPaperShadowT = orLitT;
#else
gPaperShadowT = gPaperShadow;
#endif
`+i.slice(n),us}function qi({color:i="#ffffff",map:t=null,normalMap:e=null,normalScale:n=.4,side:r=Pr,emissive:a=null,emissiveIntensity:s=1,vertexColors:o=!1,alphaTest:l=0}={}){const c=new Nh({color:i,map:t,normalMap:e,side:r,vertexColors:o,...l>0?{alphaTest:l}:{}});return e&&c.normalScale.set(n,n),a&&(c.emissive.set(a),c.emissiveIntensity=s),c.onBeforeCompile=f=>{f.uniforms.uPaperWrap=ki.wrap,f.uniforms.uPaperLeak=ki.leak,f.uniforms.uPaperTrans=ki.trans,f.uniforms.uPaperTransTint=ki.transTint,f.fragmentShader=f.fragmentShader.replace("#include <lights_lambert_pars_fragment>",Xv).replace("#include <lights_fragment_begin>",qv())},c.customProgramCacheKey=()=>l>0?"papercraft-paper-cutout":"papercraft-paper",c}function Yv(i){const t=i.clone();return t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey,t}function $v(i,t="#f4e6c8"){const[e,n,r]=jr(i);return(.2126*e+.7152*n+.0722*r)/255<.42?$i(Ki(i,-.5),t,.06):$i(Ki(i,-.45),t,.1)}let hh=1;function Zd(i=1){hh=Math.max(.25,Number(i)||1)}function Wn(i,{paint:t=null,paper:e,thickness:n=.08,edgeWidth:r=.06,edgeColor:a="auto",ink:s="#3a291c",keyline:o=!1,contact:l={amount:.12,height:.4},pxPerUnit:c=64,backRes:f=.5,seed:u=1,back:h="kraft",tone:p=.04,geomPts:m=null,materials:x=null,folds:d=["bottom"],rimLight:g=[-.55,.83],glowColor:_="#ffc45a",glow:y=2.2,effects:S=1,holes:E=null}={}){const T=new el((m||i).map(([Z,nt])=>new jt(Z,nt)));E&&E.length&&(T.holes=E.map(Z=>new th(Z.map(([nt,rt])=>new jt(nt,rt)))));const v=new Ih(T,{depth:n,bevelEnabled:!1,curveSegments:1});v.translate(0,0,-n/2);const A=()=>{const Z=v.groups.find(rt=>rt.materialIndex===0),nt=v.groups.find(rt=>rt.materialIndex===1);v.clearGroups(),v.addGroup(Z.start,Z.count/2,2),v.addGroup(Z.start+Z.count/2,Z.count/2,0),v.addGroup(nt.start,nt.count,1)};if(x){x.length>2&&A();const Z=new wn(v,x);return Z.castShadow=Z.receiveShadow=!0,Z.userData.card={thickness:n,outline:m||i},Z}if(!e||!e.sheet||!e.map)throw new Error("papercraft makeCard: pass { paper } from paperTextures(renderer, ...) (or prebuilt { materials })");const X=kn(u*7919+13),F=Z=>{l&&l.amount>0&&Z.draw(nt=>{const rt=nt.createLinearGradient(0,Z.box.y0,0,Z.box.y0+l.height),[Rt,at,Et]=l.color?jr(l.color):[60,34,14];rt.addColorStop(0,`rgba(${Rt},${at},${Et},${l.amount})`),rt.addColorStop(1,`rgba(${Rt},${at},${Et},0)`),nt.fillStyle=rt,nt.fillRect(Z.box.x0-1,Z.box.y0-1,Z.box.w+2,l.height+1)}),o&&Z.outline(s),r>0&&Z.rim({width:r,color:a,skip:Kv(d,Z.box),light:g})},L=a==="auto"?"#d9c8a8":a,D=lh(i,{pxPerUnit:c,scale:hh,sheet:e.sheet,seed:u,bleed:L,effects:S,holes:E,paint:Z=>{t?t(Z):Z.fill("#efe6d2"),F(Z)}}),U=D.mean,R=1+(X()*2-1)*p,I=new Te().setRGB(R*(1+(R-1)*.35),R,R*(1-(R-1)*.5)),O=(Z,nt)=>{const rt=new ii(Z.canvas);rt.colorSpace=pn,rt.anisotropy=e.map.anisotropy;const{x0:Rt,y0:at,w:Et,h:zt}=D.box;rt.repeat.set((nt?-1:1)/Et,1/zt),rt.offset.set(nt?D.box.x1/Et:-Rt/Et,-at/zt);const Ht=qi({map:rt,normalMap:e.normalMap,normalScale:.7});if(Ht.color.copy(I),Z.glow&&!nt){const Bt=new ii(Z.glow);Bt.colorSpace=pn,Bt.repeat.copy(rt.repeat),Bt.offset.copy(rt.offset),Ht.emissiveMap=Bt,Ht.emissive.set(_),Ht.emissiveIntensity=y}return Ht},B=qi({color:$v(U),map:e.map,normalMap:e.normalMap,normalScale:.25}),H=[O(D,!1),B];if(h==="mirror")H.push(O({...D,glow:null},!0)),A();else if(h){const Z=typeof h=="function"?h:rt=>{rt.fill($i(U,"#e8d3ac",.45)),rt.innerShade("#5a3a20",{alpha:.25,blurPx:10}),F(rt)},nt=lh(i.map(([rt,Rt])=>[-rt,Rt]),{pxPerUnit:c*f,scale:hh,sheet:e.sheet,seed:u+1,paint:Z,bleed:L,effects:0,holes:E&&E.map(rt=>rt.map(([Rt,at])=>[-Rt,at]))});H.push(O(nt,!0)),A()}const et=new wn(v,H);return et.castShadow=!0,et.receiveShadow=!0,et.userData.card={thickness:n,box:D.box,color:U,outline:m||i},et.userData.setGlow=Z=>{H[0].emissiveMap&&(H[0].emissiveIntensity=Z)},et}function Kv(i,t){if(!i||Array.isArray(i)&&!i.length)return null;if(typeof i=="function")return i;const e=1e-4*Math.max(t.w,t.h),n=(r,a)=>Math.abs(r-a)<e;return(r,a,s,o)=>i.some(l=>l==="bottom"&&n(a,t.y0)&&n(o,t.y0)||l==="top"&&n(a,t.y1)&&n(o,t.y1)||l==="left"&&n(r,t.x0)&&n(s,t.x0)||l==="right"&&n(r,t.x1)&&n(s,t.x1))}function Zv(i,{tol:t=.004,grid:e=12}={}){i.updateMatrixWorld(!0);const n=[];i.traverse(c=>{c.isMesh&&c.visible&&c.userData.card&&c.userData.card.outline&&n.push(c)});const r=(c,f,u)=>{let h=!1;for(let p=0,m=c.length-1;p<c.length;m=p++){const[x,d]=c[p],[g,_]=c[m];d>u!=_>u&&f<(g-x)*(u-d)/(_-d)+x&&(h=!h)}return h},a=n.map((c,f)=>{var T;const{outline:u,thickness:h}=c.userData.card;let p=1/0,m=-1/0,x=1/0,d=-1/0;for(const[v,A]of u)p=Math.min(p,v),m=Math.max(m,v),x=Math.min(x,A),d=Math.max(d,A);const g=Math.max(m-p,d-x)/e,_=[];for(let v=0;v<e;v++)for(let A=0;A<e;A++){const X=p+(m-p)*(v+.5)/e,F=x+(d-x)*(A+.5)/e;r(u,X,F)&&_.push([X,F])}for(let v=0;v<u.length;v++){const[A,X]=u[v],[F,L]=u[(v+1)%u.length],D=Math.max(1,Math.ceil(Math.hypot(F-A,L-X)/g));for(let U=0;U<D;U++)_.push([A+(F-A)*U/D,X+(L-X)*U/D])}const y=_.map(([v,A])=>new W(v,A,0).applyMatrix4(c.matrixWorld)),S=c.matrixWorld.elements,E=Math.hypot(S[8],S[9],S[10]);return{outline:u,half:h*E/2,sz:E,n:new W(S[8],S[9],S[10]).divideScalar(E),pts:y,inv:c.matrixWorld.clone().invert(),box:new gr().setFromPoints(y),slot:c.userData.card.slot,name:c.name||((T=c.parent)==null?void 0:T.name)||`card ${f}`}}),s=new W,o=[],l=(c,f)=>{const u=f.half+c.half*Math.abs(c.n.dot(f.n))-t;let h=!1,p=!1,m=1/0;for(const x of c.pts){if(s.copy(x).applyMatrix4(f.inv),!r(f.outline,s.x,s.y))continue;const d=s.z*f.sz;m=Math.min(m,Math.abs(d)),d>u?h=!0:d<-u&&(p=!0)}return h&&p?{kind:"through",depth:+m.toFixed(3)}:m<u?{kind:"overlap",depth:+(u+t-m).toFixed(3)}:null};for(let c=0;c<a.length;c++)for(let f=c+1;f<a.length;f++){const u=a[c],h=a[f];if(u.slot!=null&&u.slot===h.slot||!u.box.clone().expandByScalar(u.half+h.half).intersectsBox(h.box))continue;const p=l(u,h)||l(h,u);p&&o.push({a:u.name,b:h.name,...p})}return o}function Jv(i,{at:t=new W,yaw:e=0,open:n=1,size:r=.4,flat:a=-Math.PI/2+.01,rest:s=0,delay:o=0,spring:l=null}={}){const c=new Qe,f=new Qe;f.position.copy(t),f.rotation.y=e,f.add(c),c.add(i);const u=l||new Hv({p:n,size:r}),h={group:f,pivot:c,spring:u,delay:o,wait:0,pending:!1,open:n,onStart:null,sway:0,set(p,m=h.delay){h.open=p,h.wait=m,h.pending=!0},reset(p=0){u.reset?u.reset(p):Object.assign(u,{x:p,v:0,target:p}),h.pending=!1,h.wait=0,h.open=p,h.update(0)},update(p){h.pending&&(h.wait-=p,h.wait<=0&&(h.pending=!1,u.set?u.set(h.open):u.target=h.open,h.onStart&&h.onStart(h)));const m=u.step(p);return c.rotation.x=a+(s-a)*m-h.sway*Math.min(1,Math.max(0,m)),i.userData.follow&&i.userData.follow(m),m},get p(){return u.p??u.x}};return c.rotation.x=a+(s-a)*n,h}function nc(i,t=1){const e=[],n=r=>r[0]*t>=0;for(let r=0;r<i.length;r++){const a=i[r],s=i[(r+1)%i.length],o=n(a),l=n(s);if(o&&e.push(a),o!==l){const c=a[0]/(a[0]-s[0]);e.push([0,a[1]+(s[1]-a[1])*c])}}return e}function Qv(i,t){const e=[],n=r=>r[1]<=t;for(let r=0;r<i.length;r++){const a=i[r],s=i[(r+1)%i.length],o=n(a),l=n(s);if(o&&e.push(a),o!==l){const c=(t-a[1])/(s[1]-a[1]);e.push([a[0]+(s[0]-a[0])*c,t])}}return e}let jv=0;function Jd(i,t={}){t={back:"mirror",halves:"both",main:"full",angle:90,...t};const e=new Qe,n=t.main==="right"?nc(i,1):t.main==="left"?nc(i,-1):null,r=Wn(i,n?{...t,geomPts:n}:t),a=t.second||{},s=!!(a.pts||a.paint),o={...t,materials:null,seed:(t.seed??1)+101,...a},l=o.scale??1,c=s?(o.pts||i).map(([g,_])=>[g*l,_*l]):i,f=t.thickness??.08,u=t.halves==="front"?[1]:t.halves==="back"?[-1]:[1,-1];let h=s?null:r.material.map(g=>{const _=Yv(g);return _.color.multiplyScalar(.92),_});const p=g=>{h&&h[0].emissiveMap&&(h[0].emissiveIntensity=g)},m=u.map(g=>{let _=nc(c,g);o.ymax!=null&&(_=Qv(_,s?o.ymax:o.ymax/l));const y=Wn(c,{...o,geomPts:_,materials:h});if(!h){h=y.material;for(const E of h)E.color.multiplyScalar(.92)}s||y.scale.set(l,l,1),y.userData.setGlow=p;const S=new Qe;return S.position.z=g*f*1.02,S.add(y),S});e.add(r,...m);const x=++jv;r.userData.card.slot=x;for(const g of m)g.children[0].userData.card.slot=x;const d=t.angle*Math.PI/180;return e.userData.follow=g=>{const _=Math.min(1,Math.max(0,(g-.12)/.7)),y=_*_*(3-2*_);for(const S of m)S.rotation.y=-d*y},e.userData.follow(1),e}function tM(i,t,e,n){if(!t||typeof t!="object")return;const r=n.filter(a=>a in t&&t[a]!=null);r.length&&console.warn(`papercraft ${i}: pass paints: { ${e} } instead of top-level ${r.join(", ")}`)}function ic(i,t={}){tM("prismFold",t,"wall, roof",["paint","paintWall","paintRoof","paintSide"]);const{h:e=3,roof:n="flat",roofH:r=1.6,paper:a,seed:s=1,thickness:o=.08,edgeWidth:l=.06,paints:c={},holes:f={},rimLight:u,print:h={},center:p=!1}=t,[m,x]=i,d=Math.atan2(x[1]-m[1],x[0]-m[0]),g=Math.cos(-d),_=Math.sin(-d);let y=i.map(([rt,Rt])=>[(rt-m[0])*g-(Rt-m[1])*_,(rt-m[0])*_+(Rt-m[1])*g]);const S=y[1][0];y=y.map(([rt,Rt])=>[rt-S/2,Rt]),y.reduce((rt,[,Rt])=>rt+Rt,0)>0&&(y=y.map(([rt,Rt])=>[rt,-Rt]));const E=y.length,T={paper:a,thickness:o,edgeWidth:l,back:"kraft",...u?{rimLight:u}:{},pxPerUnit:h.pxPerUnit??64,effects:h.effects??1},v=(rt,Rt)=>Array.isArray(rt)?rt[Rt%rt.length]:rt,A=rt=>Math.hypot(y[(rt+1)%E][0]-y[rt][0],y[(rt+1)%E][1]-y[rt][1]),X=rt=>Math.atan2(-(y[(rt+1)%E][1]-y[rt][1]),y[(rt+1)%E][0]-y[rt][0]),F=rt=>Math.atan2(Math.sin(rt),Math.cos(rt)),L=new Qe,D=new Qe,U=[],R=[];L.add(D);let I=0;for(let rt=0;rt<E;rt++)I+=A(rt);let O=E-2;for(let rt=0,Rt=0;rt<E-1;rt++)if(Rt+=A(rt),Rt>=I/2-1e-6){O=rt;break}let B=0,H=0;for(const[rt,Rt]of y)B+=rt/E,H+=Rt/E;p&&D.position.set(-B,0,-H);let et=D;for(let rt=0;rt<E;rt++){const Rt=A(rt),at=Wn(bn.rect(Rt,e).map(([zt,Ht])=>[zt+Rt/2,Ht]),{...T,seed:s+rt*7,paint:v(c.wall,rt),holes:f[rt]||null,folds:(zt,Ht,Bt,Kt)=>Math.abs(Ht)<1e-6&&Math.abs(Kt)<1e-6||Math.abs(zt-Bt)<1e-6&&(Math.abs(zt)<1e-6||Math.abs(zt-Rt)<1e-6)}),Et=new Qe;if(rt===0&&(Et.position.x=-Rt/2),Et.add(at),et.add(Et),n==="pyramid"){const zt=X(rt),Ht=B-y[rt][0],Bt=H-y[rt][1],Kt=Ht*Math.cos(zt)-Bt*Math.sin(zt),ce=Ht*Math.sin(zt)+Bt*Math.cos(zt),te=Math.hypot(r,ce),ie=Wn([[0,0],[Rt,0],[Kt,te]],{...T,seed:s+101+rt*7,paint:v(c.roof,rt),folds:["bottom"]}),Q=new Qe;Q.position.set(0,e,0),Q.add(ie),Et.add(Q),R.push([Q,Math.atan2(-ce,r)])}if(rt<E-1){const zt=new Qe;zt.position.x=Rt,Et.add(zt),U.push([zt,F(X(rt+1)-X(rt)),rt===O?Math.PI:0]),et=zt}}let Z=null;if(n==="flat"){Z=new Qe,Z.position.set(0,e,o*.6);const rt=y.map(([at,Et])=>[at,-Et]);Z.add(Wn(rt,{...T,seed:s+97,paint:v(c.roof,0),folds:["bottom"]}));const Rt=new Qe;Rt.rotation.x=Math.PI/2,Rt.position.set(B,-H,o*.6),Z.add(Rt),L.userData.top=Rt,D.add(Z)}const nt=(rt,Rt,at)=>{const Et=Math.min(1,Math.max(0,(at-rt)/(Rt-rt)));return Et*Et*(3-2*Et)};return L.userData.follow=rt=>{const Rt=nt(.15,.75,rt),at=nt(.55,.95,rt);for(const[Et,zt,Ht]of U)Et.rotation.y=Ht+(zt-Ht)*Rt,Ht&&(Et.position.z=-o*1.3*(1-Rt));for(const[Et,zt]of R)Et.rotation.x=-zt*at;Z&&(Z.rotation.x=-(Math.PI/2)*at)},L.userData.follow(1),L.userData.footprint=p?y.map(([rt,Rt])=>[rt-B,Rt-H]):y,L.userData.centroid=p?[0,0]:[B,H],L}function eM(i,{softness:t=.26,maxPenumbra:e=1.2,minPenumbra:n=.02,sheet:r=.3,blockerSamples:a=16,filterSamples:s=24}={}){const o=Ie.shadowmap_pars_fragment;if(o.includes("papercraftPCSS"))return!0;const l=i.shadow.camera,c=l.right-l.left,f=l.far-l.near,u=g=>g.toFixed(6),h=`
#define PAPERCRAFT_PCSS
#define OR_SEARCH_UV ${u(e/c)}
#define OR_PENUMBRA ${u(f*t/c)}
#define OR_MIN_UV ${u(n/c)}
#define OR_THICK ${u(r/f)}
float orLitT = 1.0;
float orIGN( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
vec2 orVogel( int i, int n, float phi ) { float r = sqrt( ( float( i ) + 0.5 ) / float( n ) ); float t = float( i ) * 2.39996323 + phi; return vec2( cos( t ), sin( t ) ) * r; }
float papercraftPCSS( sampler2D sm, vec2 uv, float zr ) {
  float phi = orIGN( gl_FragCoord.xy ) * 6.2831853;
  float blk = 0.0; float n = 0.0;
  for ( int i = 0; i < ${a}; i ++ ) {
    float d = textureLod( sm, uv + orVogel( i, ${a}, phi ) * OR_SEARCH_UV, 0.0 ).r;
    if ( d < zr ) { blk += d; n += 1.0; }
  }
  if ( n < 0.5 ) { orLitT = 1.0; return 1.0; }
  blk /= n;
  float rad = clamp( ( zr - blk ) * OR_PENUMBRA, OR_MIN_UV, OR_SEARCH_UV );
  float s = 0.0; float st = 0.0;
  for ( int i = 0; i < ${s}; i ++ ) {
    float d = textureLod( sm, uv + orVogel( i, ${s}, phi + 1.7 ) * rad, 0.0 ).r;
    s += step( zr, d ); st += step( zr - OR_THICK, d );
  }
  orLitT = st / float( ${s} );
  return s / float( ${s} );
}
`,p=o.lastIndexOf("float getShadow( sampler2D shadowMap"),x=p<0?-1:o.indexOf("float depth = texture2D( shadowMap, shadowCoord.xy ).r;",p);if(x<0)return console.warn("papercraft: shadow chunk changed in this three version; soft shadows disabled"),!1;const d=o.slice(0,x)+`return mix( 1.0, papercraftPCSS( shadowMap, shadowCoord.xy, shadowCoord.z ), shadowIntensity );
`+o.slice(x);return Ie.shadowmap_pars_fragment=d.replace("#ifdef USE_SHADOWMAP",`#ifdef USE_SHADOWMAP
`+h),!0}function nM(i,{key:t="#ffdcb2",keyIntensity:e=3,keyDir:n=[-.8,.95,.55],fill:r="#f2dcc2",fillIntensity:a=.95,fillDir:s=[.45,.5,1],sky:o="#fff0da",ground:l="#b39a78",skyIntensity:c=.42,target:f=new W,shadowExtent:u=30,mapSize:h=2048,distance:p=60}={}){const m=new Jf(t,e);m.position.copy(f).addScaledVector(new W(...n).normalize(),p),m.target.position.copy(f),m.castShadow=!0;const x=m.shadow;x.mapSize.set(h,h),x.camera.left=-u,x.camera.right=u,x.camera.top=u,x.camera.bottom=-u,x.camera.near=p*.4,x.camera.far=p*1.6,x.bias=-4e-4,x.normalBias=.02;const d=new Jf(r,a);d.position.copy(f).addScaledVector(new W(...s).normalize(),p),d.target.position.copy(f);const g=new Cm(o,l,c);return i.add(m,m.target,d,d.target,g),{key:m,fill:d,sky:g}}const rc=new W,Tu=new W;function Eo(i,t){const e=i.key,n=e.shadow.camera,r=(n.right-n.left)/e.shadow.mapSize.x;rc.set(Math.round(t.x/r)*r,t.y,Math.round(t.z/r)*r);for(const a of[i.key,i.fill])a&&(Tu.copy(a.position).sub(a.target.position),a.target.position.copy(rc),a.position.copy(rc).add(Tu),a.target.updateMatrixWorld())}const iM={focusBand:.26,ramp:.34,maxBlur:14,nearGain:1.6,farGain:1,depthWeight:.8,taps:40,highlightBoost:.35,falloff:.12,falloffTint:.07,edgeLine:.3,edgeLineColor:"#c2aa94",edgeLinePx:1.1,ao:1.2,aoRadius:1.6,aoBias:.08,aoTint:"#5a3214",exposure:.8,tint:[1.02,.99,.97],saturation:.95,contrast:1.1,greenDesat:.25,shadowTint:"#3a200c",shadowLift:.03,haze:"#d8bf8e",hazeStart:34,hazeEnd:95,hazeAmount:.3,vignette:.05,vignetteColor:"#2a170b",grain:.012,grainSize:1.3,chroma:.55,sharpen:.3},ac="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",Hh=`
#include <packing>
uniform sampler2D tColor; uniform sampler2D tDepth;
uniform vec2 uRes; uniform float uNear; uniform float uFar;
uniform vec4 uDof;  // focusY (0..1 from bottom), focus view depth, band, ramp
uniform vec4 uDof2; // max blur px, near gain, far gain, depth weight
uniform float uKD;  // relative depth error -> frame-height fraction: 1 / (fovY * cot(pitch))
varying vec2 vUv;
float rawDepth( vec2 uv ) { return textureLod( tDepth, uv, 0.0 ).r; }
float viewDepth( vec2 uv ) { return -perspectiveDepthToViewZ( rawDepth( uv ), uNear, uFar ); }
float coc( vec2 uv ) {
  float z = viewDepth( uv );
  float c = mix( uv.y - uDof.x, ( z - uDof.y ) / uDof.y * uKD, uDof2.w );
  float a = clamp( ( abs( c ) - uDof.z * 0.5 ) / uDof.w, 0.0, 1.0 );
  a = a * a * ( 3.0 - 2.0 * a ) * 0.35 + a * 0.65;
  return min( a * ( c < 0.0 ? uDof2.y : uDof2.z ), 1.0 ) * uDof2.x;
}
float ign( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
// white-noise hash (no diagonal structure: interleaved gradient noise needs TAA to vanish, without it the blur shows
// a fine diagonal hatch that the references do not have)
float hash12( vec2 p ) { vec3 p3 = fract( vec3( p.xyx ) * 0.1031 ); p3 += dot( p3, p3.yzx + 33.33 ); return fract( ( p3.x + p3.y ) * p3.z ); }
`,rM=Hh+`
uniform float uBoost;
void main() {
  vec2 texel = 1.0 / uRes;
  vec3 base = textureLod( tColor, vUv, 0.0 ).rgb;
  float c = coc( vUv );
  if ( c < 0.6 ) { gl_FragColor = vec4( base, 1.0 ); return; }
  float phi = hash12( gl_FragCoord.xy ) * 6.2831853;
  vec3 acc = base; float wsum = 1.0;
  for ( int i = 0; i < TAPS; i ++ ) {
    float tr = pow( ( float( i ) + 0.5 ) / float( TAPS ), 0.75 );   // centre-dense radii ...
    float t = float( i ) * 2.39996323 + phi;
    vec2 o = vec2( cos( t ), sin( t ) ) * tr * c;
    vec2 uv = vUv + o * texel;
    float d = length( o );
    float w = smoothstep( d - 1.0, d + 1.0, coc( uv ) ) * pow( tr, 0.6667 ); // ... re-weighted to the area; tap must reach us
    vec3 s = min( textureLod( tColor, uv, 0.0 ).rgb, vec3( 24.0 ) );
    w *= 1.0 + uBoost * min( dot( s, vec3( 0.2126, 0.7152, 0.0722 ) ), 6.0 );
    acc += s * w; wsum += w;
  }
  gl_FragColor = vec4( acc / wsum, 1.0 );
}
`,aM=Hh+`
uniform sampler2D tSharp;
uniform mat4 uInvProj; uniform mat4 uCamWorld; uniform vec3 uFocusW; uniform vec3 uRight; uniform float uFallR;
uniform vec4 uGrade;   // exposure, contrast, saturation, shadow lift
uniform vec3 uTint; uniform vec3 uShadowTint; uniform float uGreen;
uniform vec4 uFall;    // falloff, tint, edge line strength, edge line px
uniform vec3 uEdgeCol;
uniform vec4 uAo;      // strength, world radius, bias, -
uniform vec3 uAoTint; uniform vec2 uProjXY;
uniform vec3 uHaze; uniform vec3 uHazeP;
uniform vec4 uLens;    // vignette, grain, grain px, chroma px
uniform vec3 uVignetteColor; uniform float uTime; uniform float uSharpen;
vec3 aces( vec3 x ) { return clamp( ( x * ( 2.51 * x + 0.03 ) ) / ( x * ( 2.43 * x + 0.59 ) + 0.14 ), 0.0, 1.0 ); }
vec3 toSRGB( vec3 c ) { c = max( c, 0.0 ); return mix( c * 12.92, 1.055 * pow( c, vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) ); }
float luma( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
vec3 viewAt( vec2 uv ) { vec4 v = uInvProj * vec4( uv * 2.0 - 1.0, rawDepth( uv ) * 2.0 - 1.0, 1.0 ); return v.xyz / v.w; }
float contactAO( vec2 uv, vec2 texel ) {
  vec3 P = viewAt( uv );
  if ( -P.z > uFar * 0.9 ) return 1.0;
  vec3 pr = viewAt( uv + vec2( texel.x, 0.0 ) ), pl = viewAt( uv - vec2( texel.x, 0.0 ) );
  vec3 pu = viewAt( uv + vec2( 0.0, texel.y ) ), pd = viewAt( uv - vec2( 0.0, texel.y ) );
  vec3 dx = abs( pr.z - P.z ) < abs( P.z - pl.z ) ? pr - P : P - pl;   // smaller-difference neighbours: no smear
  vec3 dy = abs( pu.z - P.z ) < abs( P.z - pd.z ) ? pu - P : P - pd;   // across silhouettes
  vec3 N = normalize( cross( dx, dy ) );
  float R = uAo.y;
  vec2 rUv = R * uProjXY / ( 2.0 * max( -P.z, 1e-3 ) );
  float phi = ign( gl_FragCoord.xy * 1.37 ) * 6.2831853, occ = 0.0;
  for ( int i = 0; i < 10; i ++ ) {
    float r = sqrt( ( float( i ) + 0.5 ) / 10.0 ), t = float( i ) * 2.39996323 + phi;
    vec3 v = viewAt( uv + vec2( cos( t ), sin( t ) ) * r * rUv ) - P;
    float dv = dot( v, v );
    float fall = clamp( 1.0 - dv / ( R * R ), 0.0, 1.0 );
    occ += min( max( dot( v, N ) - uAo.z, 0.0 ) / ( dv + 1e-4 ) * R, 1.6 ) * fall;
  }
  return clamp( 1.0 - uAo.x * occ / 10.0, 0.0, 1.0 );
}
vec3 worldAt( vec2 uv, float depth ) {
  vec4 v = uInvProj * vec4( uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0 );
  return ( uCamWorld * vec4( v.xyz / v.w, 1.0 ) ).xyz;
}
void main() {
  vec2 texel = 1.0 / uRes;
  vec2 d = vUv - 0.5;
  float c = coc( vUv );
  // the DOF pass output, with a tiny lateral chromatic aberration toward the frame edges
  vec2 ca = d * dot( d, d ) * 4.0 * uLens.w * texel;
  vec3 col = vec3( texture2D( tColor, vUv + ca ).r, texture2D( tColor, vUv ).g, texture2D( tColor, vUv - ca ).b );
  // inside the blur: average away the gather's residual sampling noise (the references' blur is creamy)
  if ( c > 2.0 ) {
    float rr = min( c * 0.18, 3.0 ); vec3 sm = col;
    for ( int k = 0; k < 6; k ++ ) { float a = float( k ) * 1.0471976 + 0.5; sm += texture2D( tColor, vUv + vec2( cos( a ), sin( a ) ) * rr * texel ).rgb; }
    col = mix( col, sm / 7.0, smoothstep( 2.0, 5.0, c ) );
  }
  // in focus: a light unsharp mask (the bite of a macro lens)
  if ( c < 0.6 && uSharpen > 0.0 ) {
    vec3 n = texture2D( tSharp, vUv + vec2( texel.x, 0.0 ) ).rgb + texture2D( tSharp, vUv - vec2( texel.x, 0.0 ) ).rgb
           + texture2D( tSharp, vUv + vec2( 0.0, texel.y ) ).rgb + texture2D( tSharp, vUv - vec2( 0.0, texel.y ) ).rgb;
    col += clamp( ( col - n * 0.25 ) * uSharpen, -0.25, 0.25 ) * ( 1.0 - c / 0.6 );
  }
  float depth = rawDepth( vUv );
  vec3 wp = worldAt( vUv, depth );
  // contact occlusion in the world's shadow tint (faded out inside the blur, where a sharp AO edge would give it away)
  if ( uAo.x > 0.0 ) col *= mix( uAoTint, vec3( 1.0 ), mix( contactAO( vUv, texel ), 1.0, smoothstep( 2.0, 8.0, c ) ) );
  // light falloff across the frame (world space, so every material gets it): brighter / warmer toward the key side
  float t = clamp( dot( wp - uFocusW, uRight ) / uFallR, -1.0, 1.0 );
  col *= ( 1.0 - uFall.x * t ) * vec3( 1.0 - uFall.y * 0.5 * t, 1.0, 1.0 + uFall.y * t );
  // silhouette depth line: this pixel is in front of something much further away nearby -> slightly darker
  if ( uFall.z > 0.0 ) {
    float z = viewDepth( vUv ), r = uFall.w;
    float zf = max( max( viewDepth( vUv + vec2( r, 0.0 ) * texel ), viewDepth( vUv - vec2( r, 0.0 ) * texel ) ),
                    max( viewDepth( vUv + vec2( 0.0, r ) * texel ), viewDepth( vUv - vec2( 0.0, r ) * texel ) ) );
    float zs = 0.0035 * z;
    float line = smoothstep( zs, zs * 2.6, zf - z ) * uFall.z * ( 1.0 - smoothstep( 1.5, 4.0, c ) );
    col = mix( col, col * uEdgeCol, clamp( line, 0.0, 1.0 ) );
  }
  // grade: exposure x white balance -> ACES -> saturation -> sRGB -> contrast about 0.42
  col = aces( col * uGrade.x * uTint );
  float l = luma( col );
  col = max( mix( vec3( l ), col, uGrade.z ), 0.0 );
  col = toSRGB( col );
  col = ( col - 0.42 ) * uGrade.y + 0.42;
  // tame saturated yellow-green toward a muted paper green (hue-masked); under a warm key grey teals fall in the mask
  // too: greenDesat <= 0.1 for teal-led worlds, lower it when the brief's greens are fresh (look.md sections 7, 9)
  float gm = smoothstep( 0.1, 0.3, col.g - col.b ) * smoothstep( -0.2, -0.05, col.g - col.r ) * uGreen;
  col = mix( col, mix( vec3( luma( col ) ), col, 0.45 ) * vec3( 0.97, 1.0, 1.03 ), clamp( gm, 0.0, 1.0 ) );
  // lift the deepest tones toward shadowTint (the world's shadow hue: umber on a warm ground, navy at night), never black
  col += uShadowTint * uGrade.w * ( 1.0 - smoothstep( 0.0, 0.45, l ) );
  // haze toward an exact display colour with ground distance from the focus point, counted only away from the camera
  // and sideways (the near foreground of a wide shot must never pale)
  vec2 rel = wp.xz - uFocusW.xz; vec2 rg = normalize( uRight.xz ); vec2 fg = vec2( -rg.y, rg.x );
  float hd = length( vec2( dot( rel, rg ) * 0.75, max( 0.0, -dot( rel, fg ) ) ) );
  float h = depth >= 0.99999 ? 1.0 : smoothstep( uHazeP.x, uHazeP.y, hd );
  col = mix( col, uHaze, h * uHazeP.z );
  // mild warm vignette
  float vg = smoothstep( 0.2, 0.85, length( d * vec2( 1.0, 0.85 ) ) * 1.15 );
  col = mix( col, uVignetteColor, vg * uLens.x );
  // print grain: small, luma-shaped, deterministic per frame (fibre on the surfaces carries the paper, not this)
  vec2 gp = floor( gl_FragCoord.xy / uLens.z );
  float nz = hash12( gp + floor( uTime * 60.0 ) * 17.0 ) - 0.5;
  col += nz * uLens.y * ( 0.35 + 1.3 * sqrt( max( l, 0.0 ) ) * ( 1.0 - 0.6 * l ) ) * ( 1.0 - smoothstep( 1.0, 4.0, c ) ); // none inside the blur: the shipped frames' blur is silky (grain there reads as a screen filter)
  gl_FragColor = vec4( clamp( col, 0.0, 1.0 ), 1.0 );
}
`;function sc(i){const t=new Te(i);return t.convertLinearToSRGB(),new W(t.r,t.g,t.b)}function Eu(i){const t=new Te(i);return new W(t.r,t.g,t.b)}class sM{constructor(t,e,n,r={}){this.renderer=t,this.scene=e,this.camera=n,this.o={...iM,...r},this.focus=new W,t.toneMapping=Wi;const a={type:Ci,colorSpace:As};this.rtScene=new mi(2,2,{...a,samples:4}),this.rtScene.depthTexture=new Jr(2,2),this.rtDof=new mi(2,2,a);const s={tDepth:{value:this.rtScene.depthTexture},uRes:{value:new jt(2,2)},uNear:{value:n.near},uFar:{value:n.far},uDof:{value:new nn},uDof2:{value:new nn},uKD:{value:1}};this.dof=new Xi({defines:{TAPS:this.o.taps},vertexShader:ac,fragmentShader:rM,depthTest:!1,depthWrite:!1,uniforms:{...s,tColor:{value:this.rtScene.texture},uBoost:{value:this.o.highlightBoost}}}),this.grade=new Xi({vertexShader:ac,fragmentShader:aM,depthTest:!1,depthWrite:!1,uniforms:{...s,tColor:{value:this.rtDof.texture},tSharp:{value:this.rtScene.texture},uInvProj:{value:new Je},uCamWorld:{value:new Je},uFocusW:{value:this.focus},uRight:{value:new W(1,0,0)},uFallR:{value:30},uGrade:{value:new nn},uTint:{value:new W},uShadowTint:{value:new W},uGreen:{value:0},uFall:{value:new nn},uEdgeCol:{value:new W},uAo:{value:new nn},uAoTint:{value:new W},uProjXY:{value:new jt(1,1)},uHaze:{value:new W},uHazeP:{value:new W},uLens:{value:new nn},uVignetteColor:{value:new W},uTime:{value:0},uSharpen:{value:0}}}),this.debug=new Xi({vertexShader:ac,depthTest:!1,depthWrite:!1,uniforms:{...s,tColor:{value:this.rtScene.texture}},fragmentShader:Hh+"void main(){ float c = coc( vUv ) / max( uDof2.x, 1.0 ); float s = mix( vUv.y - uDof.x, ( viewDepth( vUv ) - uDof.y ) / uDof.y * uKD, uDof2.w ); gl_FragColor = vec4( s > 0.0 ? c : 0.0, s < 0.0 ? c : 0.0, 0.0, 1.0 ) + vec4( texture2D( tColor, vUv ).rgb * 0.25, 0.0 ); }"}),this.view=0,this.quadCam=new Fh(-1,1,1,-1,0,1),this.quad=new wn(new xi(2,2),this.dof),this.quad.frustumCulled=!1,this._p=new W,this._v=new W,this._fwd=new W,this._sz=new jt,this.apply(),t.getSize(this._sz),this._sz.x>0&&this._sz.y>0&&this.setSize(this._sz.x,this._sz.y)}dispose(){var t;(t=this.rtScene.depthTexture)==null||t.dispose(),this.rtScene.dispose(),this.rtDof.dispose(),this.dof.dispose(),this.grade.dispose(),this.debug.dispose(),this.quad.geometry.dispose()}apply(){const t=this.o,e=this.grade.uniforms;e.uGrade.value.set(t.exposure,t.contrast,t.saturation,t.shadowLift),e.uTint.value.set(...t.tint),e.uShadowTint.value.copy(sc(t.shadowTint)),e.uGreen.value=t.greenDesat,e.uEdgeCol.value.copy(Eu(t.edgeLineColor)),e.uAo.value.set(t.ao,t.aoRadius,t.aoBias,0),e.uAoTint.value.copy(Eu(t.aoTint)),e.uHaze.value.copy(sc(t.haze)),e.uHazeP.value.set(t.hazeStart,t.hazeEnd,t.hazeAmount),e.uVignetteColor.value.copy(sc(t.vignetteColor)),e.uSharpen.value=t.sharpen,this.dof.uniforms.uBoost.value=t.highlightBoost}setSize(t,e){const n=this.renderer.getPixelRatio(),r=Math.max(2,Math.round(t*n)),a=Math.max(2,Math.round(e*n));this.rtScene.setSize(r,a),this.rtDof.setSize(r,a),this.dof.uniforms.uRes.value.set(r,a),this.H=a,this.S=Math.min(r,a);const s=Math.round(this.o.taps*Math.min(2.5,Math.max(1,this.S/1080)));this.dof.defines.TAPS!==s&&(this.dof.defines.TAPS=s,this.dof.needsUpdate=!0)}render(t=0){const{renderer:e,scene:n,camera:r,o:a}=this,s=this.dof.uniforms,o=this.grade.uniforms,l=(this.S||1080)/1080*(this.magnify??1),c=this.bandScale??1;r.updateMatrixWorld();const f=this._p.copy(this.focus).project(r),u=Math.max(.01,-this._v.copy(this.focus).applyMatrix4(r.matrixWorldInverse).z),h=dn.degToRad(r.fov);r.getWorldDirection(this._fwd);const p=Math.max(.05,Math.asin(Math.min(.999,-this._fwd.y)));if(s.uKD.value=Math.min(9,1/(h*(Math.cos(p)/Math.sin(p)))),s.uNear.value=r.near,s.uFar.value=r.far,s.uDof.value.set(dn.clamp(f.y*.5+.5,.1,.9),u,a.focusBand*c,Math.max(.02,a.ramp*c)),s.uDof2.value.set(a.maxBlur*l,a.nearGain,a.farGain,a.depthWeight),o.uInvProj.value.copy(r.projectionMatrixInverse),o.uProjXY.value.set(r.projectionMatrix.elements[0],r.projectionMatrix.elements[5]),o.uCamWorld.value.copy(r.matrixWorld),o.uRight.value.set(1,0,0).applyQuaternion(r.quaternion).setY(0).normalize(),o.uFallR.value=u*Math.tan(h/2)*r.aspect*1.25,o.uFall.value.set(a.falloff,a.falloffTint,a.edgeLine,a.edgeLinePx*l),o.uLens.value.set(a.vignette,a.grain,a.grainSize*Math.max(1,l),a.chroma*l),o.uTime.value=t,e.setRenderTarget(this.rtScene),e.render(n,r),this.view===1){this.quad.material=this.debug,e.setRenderTarget(null),e.render(this.quad,this.quadCam);return}this.quad.material=this.dof,e.setRenderTarget(this.rtDof),e.render(this.quad,this.quadCam),this.quad.material=this.grade,e.setRenderTarget(null),e.render(this.quad,this.quadCam)}}const oM={golden:{key:"#ffc890",ki:3.4,dir:[-.85,.52,.5],fill:"#b9bcd8",fi:.8,sky:"#ffe6c8",skyG:"#8a7a70",si:.4,leak:"#8f5034",post:{exposure:.86,tint:[1.02,.99,.98],saturation:1,haze:"#e6c08a"}},dusk:{key:"#ffb38a",ki:3.2,dir:[-.866,.45,.5],fill:"#6f63a8",fi:1.3,sky:"#a898d0",skyG:"#5a4a78",si:1,leak:"#6a4a8a",glow:1.1,lamp:6,post:{exposure:1,tint:[1.02,.97,1],saturation:.95,haze:"#c98fa0",hazeStart:24,hazeEnd:80,hazeAmount:.4,vignette:.12,vignetteColor:"#1a1430",shadowTint:"#1e2050"}},night:{key:"#c8d6ff",ki:1.6,fill:"#7890d0",fi:.7,sky:"#3a56b0",skyG:"#22243a",si:.85,leak:"#26368a",wrap:.4,glow:1.4,lamp:4.5,post:{exposure:.95,tint:[.98,.98,1.03],saturation:1.12,haze:"#0e1a44",hazeStart:14,hazeEnd:55,hazeAmount:.9,vignette:.12,vignetteColor:"#0a0c24",shadowTint:"#141c48",shadowLift:.04}}};function lM({bounds:i={x0:-64,x1:64,z0:-62,z1:38},ground:t="#d9d2c2",view:e={},testView:n={dist:38,target:[3,1.5,-6]},heroHeight:r=3.6,light:a={},lens:s={},walk:o={step:.75,radius:.6},moods:l=oM,play:c=!1,focus:f=null,mood:u=null,stock:h="#f7f0e2",walkArea:p=null,camBox:m=null,size:x=null,aspect:d=null,subject:g=null,rotate:_=!1,autoOpen:y=!0,flapVoicing:S=null,roam:E=!1,crossTurn:T=24,maxPixelRatio:v=2}={}){var _r;const A=performance.now(),X=new Map;let F=0,L=0,D=0;const U=()=>{const At=Error.stackTraceLimit;Error.stackTraceLimit=30;const Nt=new Error().stack||"";Error.stackTraceLimit=At;const Gt=[];for(const de of Nt.split(`
`).slice(1)){if(/\/lib\/|\/examples\/|harness\.js|<anonymous>/.test(de))continue;const me=de.match(/at (?:(.*?) \()?([^()\s]*?):(\d+):\d+\)?\s*$/);if(me&&Gt.push({fn:me[1]?me[1].replace(/^Object\./,""):"",at:me[2].split("/").pop().split("?")[0]+":"+me[3]}),Gt.length===2)break}const Vt=Gt.length>1&&/^(popup|place|put|add)$/.test(Gt[0].fn)?Gt[1]:Gt[0];return Vt?(Vt.fn?Vt.fn+" ":"")+Vt.at:"other"};$d((At,Nt,Gt)=>{const Vt=U(),de=X.get(Vt)||{at:Vt,prints:0,ms:0,px:0};de.prints++,de.ms+=At,de.px+=Nt*Gt,X.set(Vt,de),F++,L+=At,D+=Nt*Gt});const R=new URLSearchParams(location.search),I={TEST:R.has("test"),MOOD:R.get("mood")||u||"day",WALK:R.has("walk")||c&&!R.has("still")&&!R.has("test"),DIAG:R.get("diag")};I.ROAM=I.WALK||E||R.has("roam"),R.has("capture")&&((_r=document.getElementById("hint"))==null||_r.remove());const O=new Av({antialias:!1,powerPreference:"high-performance"});O.shadowMap.enabled=!0,O.shadowMap.type=y0,document.body.appendChild(O.domElement);const B=new Lp;B.background=new Te(t);const H={yaw:0,pitch:47,dist:66,fov:26,...e};H.tyaw=H.yaw,H.tpitch=H.pitch,I.TEST&&(H.dist=n.dist),R.get("closer")&&(H.closer=Number(R.get("closer")));const et=Math.max(1,Number(R.get("ss"))||1);let Z=v;const nt=(At,Nt)=>{const Gt=Nt.exec(String(At??""));return Gt?[Number(Gt[1]),Number(Gt[2])]:null},rt=nt(R.get("size"),/^(\d+)x(\d+)$/i)||x,Rt=(()=>{const At=nt(R.get("aspect")??d,/^([\d.]+)\s*[:x/]\s*([\d.]+)$/i);return At?At[0]/At[1]:typeof d=="number"?d:null})();function at(){if(rt){const Nt=Math.min(1,innerWidth/rt[0],innerHeight/rt[1]);return{w:rt[0],h:rt[1],cw:rt[0]*Nt,ch:rt[1]*Nt,pr:et}}const At=Math.min(3,Math.min(devicePixelRatio,Z)*et);if(Rt){const Nt=Math.min(innerWidth,innerHeight*Rt),Gt=Nt/Rt;return{w:Math.round(Nt),h:Math.round(Gt),cw:Nt,ch:Gt,pr:At}}return{w:innerWidth,h:innerHeight,cw:innerWidth,ch:innerHeight,pr:At}}const Et=16/9,zt=dn.degToRad,Ht=(At,Nt=H.closer??1.33)=>{const Gt=At<1?Math.min(1/At,Math.max(1,Nt)**(Math.log(1/At)/Math.log(Et))):1,Vt=Math.tan(zt(H.fov/2)),de=At>=1?Vt:Vt/At/Gt,me=de*At/(Vt*Et);return{aspect:At,fovY:dn.radToDeg(2*Math.atan(de)),wide:me,tall:de/Vt,lat:Math.min(1,At/Et)*Math.min(1,me),mag:Gt}},Bt=at();let Kt=Ht(Bt.w/Bt.h);const ce=H.follow||[-9.3,-9],te=(At,Nt,Gt,Vt)=>{const de=zt(Gt),me=zt(Vt);At.position.set(Nt.x+Math.sin(de)*Math.cos(me)*H.dist,Nt.y+Math.sin(me)*H.dist,Nt.z+Math.cos(de)*Math.cos(me)*H.dist),At.lookAt(Nt),At.updateMatrixWorld()},ie=g||(f?[f[0],f[2]]:null),Q=()=>{const At=zt(H.yaw);return[Math.cos(At),-Math.sin(At)]},N=new Vn,Y=new W;function K(At,Nt,Gt,Vt){N.fov=At.fovY,N.aspect=At.aspect,N.updateProjectionMatrix();const de=zt(H.yaw),me=-Math.sin(de),ze=-Math.cos(de),C=new W,V=Jt=>(te(N,C.set(Gt.x+me*Jt,Gt.y,Gt.z+ze*Jt),H.yaw,H.pitch),Y.copy(Nt).project(N).y-Vt);let _t=0,lt=2,ut=V(_t),Tt=V(lt);for(let Jt=0;Jt<6&&Math.abs(Tt)>1e-4&&Math.abs(Tt-ut)>1e-9;Jt++){const qt=lt-Tt*(lt-_t)/(Tt-ut);_t=lt,ut=Tt,lt=qt,Tt=V(lt)}return lt}const ct=(At,Nt)=>{const Gt=Math.min(1,(1-At.aspect)/.4375);return H.subjectY??Nt+(.15-Nt)*Gt},q=(At,Nt,Gt)=>{N.fov=At.fovY,N.aspect=At.aspect,N.updateProjectionMatrix(),te(N,Gt,H.yaw,H.pitch);const Vt=K(At,Nt,Gt,ct(At,Y.copy(Nt).project(N).y)),de=zt(H.yaw);return Gt.set(Gt.x-Math.sin(de)*Vt,Gt.y,Gt.z-Math.cos(de)*Vt)};function bt(At){const Nt=new W(...I.TEST?n.target:e.target||[2,1.5,-6]);if(!ie||I.TEST)return Nt;const[Gt,Vt]=Q(),de=(ie[0]-Nt.x)*Gt+(ie[ie.length-1]-Nt.z)*Vt,me=de*(1-At.lat);return Nt.set(Nt.x+Gt*me,Nt.y,Nt.z+Vt*me),At.aspect<1?q(At,new W(ie[0],ie.length>2?ie[1]:1.8,ie[ie.length-1]),Nt):Nt}function ot(At){const Nt=H.dist/66,Gt=[ce[0]*At.lat,ce[1]];if(At.aspect>=1)return Gt;const Vt=q(At,new W(0,1.8,0),new W(Gt[0]*Nt,1.5,Gt[1]*Nt));return[Vt.x/Nt,Vt.z/Nt]}const wt=bt(Kt),xt=new Vn(Kt.fovY,Kt.aspect,5,600),kt=Number(R.get("res"))||Math.min(2.5,Math.max(1,(rt?Kt.mag*Math.min(...rt):1080)/(2*H.dist*Math.tan(zt(H.fov/2)))/35.4));Zd(kt);const k={w:Bt.w,h:Bt.h,aspect:Kt.aspect,fovY:Kt.fovY,wide:Kt.wide,tall:Kt.tall,lat:Kt.lat,mag:Kt.mag,printScale:kt,size:rt},It=Vv(O,{color:h,seed:4,unitsPerTile:5,fibres:1.5,mottle:.08,normalStrength:3});function pt(At,Nt){te(xt,wt,At,Nt)}pt(H.yaw,H.pitch);const Ut=_&&!rt&&!Rt?(()=>{const At=Ht(1/Kt.aspect),Nt=new Vn(At.fovY,At.aspect,5,600);return te(Nt,bt(At),H.yaw,H.pitch),Nt})():null,j=new W,Xt=new rh,vt=new or(new W(0,1,0),0),Ft=(At,Nt,Gt)=>{Xt.setFromCamera({x:Nt,y:Gt},At);const Vt=new W;return Xt.ray.intersectPlane(vt,Vt)?Vt:null},w=(At,Nt)=>(xt.updateMatrixWorld(),Ft(xt,At,Nt)),b=(At,Nt,Gt,Vt,de)=>(j.set(Nt,de,Gt).project(At),Math.abs(j.x)<1+2*Vt&&j.y>-1-Vt&&j.y<1+Vt),$=(At,Nt,Gt=.12,Vt=1)=>b(xt,At,Nt,Gt,Vt)||Ut!==null&&b(Ut,At,Nt,Gt,Vt),ht=(At,Nt,Gt=1)=>{j.set(At,Gt,Nt).project(xt);const Vt=j.y*Kt.tall;return Vt>-.95&&Vt<.7},St=ot(Kt),Dt=(At,Nt)=>{if(!m&&!p)return null;const Gt=H.dist/66,[Vt,de]=ot(At).map(ze=>ze*Gt);let me=m||{x0:p.x0+Vt,x1:p.x1+Vt,z0:p.z0+de,z1:p.z1+de};if(m&&At.wide<1){const ze=H.dist*Math.tan(zt(H.fov/2))*Et*(1-At.wide),[C,V]=Q();me={x0:me.x0-Math.abs(C)*ze,x1:me.x1+Math.abs(C)*ze,z0:me.z0-Math.abs(V)*ze,z1:me.z1+Math.abs(V)*ze}}return{x0:Math.min(me.x0,Nt.x),x1:Math.max(me.x1,Nt.x),z0:Math.min(me.z0,Nt.z),z1:Math.max(me.z1,Nt.z)}},mt=Dt(Kt,wt),ft=(At,Nt,Gt=.12,Vt=1)=>{if(!mt)return $(At,Nt,Gt,Vt);const de=Math.max(1,Math.ceil((mt.x1-mt.x0)/6)),me=Math.max(1,Math.ceil((mt.z1-mt.z0)/6));for(let ze=0;ze<=de;ze++)for(let C=0;C<=me;C++)if($(At-(mt.x0+(mt.x1-mt.x0)*ze/de-wt.x),Nt-(mt.z0+(mt.z1-mt.z0)*C/me-wt.z),Gt,Vt))return!0;return!1},Pt=(i.x1-i.x0)*(i.z1-i.z0);for(const At of[9/16,16/9,2.39]){const Nt=Ht(At,1),Gt=bt(Nt),Vt=new Vn(Nt.fovY,At,5,600);te(Vt,Gt,H.yaw,H.pitch);const de=Dt(Nt,Gt),me=de?[[de.x0-Gt.x,de.z0-Gt.z],[de.x1-Gt.x,de.z1-Gt.z]]:[[0,0]];for(const[ze,C]of[[-1,-1],[1,-1],[-1,1],[1,1],[0,1]]){const V=Ft(Vt,ze*1.1,C*1.1);if(!(!V||V.distanceTo(Vt.position)>400))for(const[_t,lt]of me)i={x0:Math.min(i.x0,V.x+_t-6),x1:Math.max(i.x1,V.x+_t+6),z0:Math.min(i.z0,V.z+lt-6),z1:Math.max(i.z1,V.z+lt+6)}}}function z(At,{ppu:Nt=22,seed:Gt=20}={}){const Vt=i,de=Vt.x1-Vt.x0,me=Vt.z1-Vt.z0,ze=Math.round(de*Nt),C=Math.round(me*Nt),V=kn(Gt),_t=Math.min(kt,16e3/Math.max(ze,C),Math.sqrt(12e7/(ze*C))),lt=de*me/Pt,ut=document.createElement("canvas");ut.width=Math.round(ze*_t),ut.height=Math.round(C*_t);const Tt=ut.getContext("2d");Tt.setTransform(_t,0,0,_t,0,0);const Jt=_e=>(_e-Vt.x0)*Nt,qt=_e=>(_e-Vt.z0)*Nt;Tt.fillStyle=t,Tt.fillRect(0,0,ze,C);const ee=(_e,{scales:Me=[[60,180,460,.3],[200,50,150,.2],[700,10,34,.12]]}={})=>{for(const[Ye,ke,le,pe]of Me)for(let ae=0,$e=Math.round(Ye*lt);ae<$e;ae++){const Se=V()*ze,Re=V()*C,an=ke+V()*(le-ke),En=_e[Math.floor(V()*_e.length)],_n=Tt.createRadialGradient(Se,Re,0,Se,Re,an);_n.addColorStop(0,pi(En,pe*.6)),_n.addColorStop(.78,pi(En,pe)),_n.addColorStop(.9,pi(Ki(En,-.15),pe*1.2)),_n.addColorStop(1,pi(En,0)),Tt.fillStyle=_n,Tt.fillRect(Se-an,Re-an,2*an,2*an)}},he=(_e,Me,Ye="rgba(255,248,230,0.7)")=>{const ke=[];for(let le=0;le<_e.length;le++){const[pe,ae]=_e[le],[$e,Se]=_e[(le+1)%_e.length],Re=Math.hypot($e-pe,Se-ae),an=Math.max(1,Math.ceil(Re/.18));for(let En=0;En<an;En++){const _n=En/an,Jn=(V()-.5)*.12+Math.sin((pe+ae+_n*Re)*1.7)*.05;ke.push([pe+($e-pe)*_n+Jn,ae+(Se-ae)*_n+Jn])}}Tt.beginPath(),ke.forEach(([le,pe],ae)=>ae?Tt.lineTo(Jt(le),qt(pe)):Tt.moveTo(Jt(le),qt(pe))),Tt.closePath(),Tt.fillStyle=Me,Tt.fill(),Tt.strokeStyle=Ye,Tt.lineWidth=.15*Nt,Tt.stroke()};At({g:Tt,W:ze,H:C,ppu:Nt,X:Jt,Z:qt,rnd:V,washes:ee,torn:he,band:(_e,Me,Ye=Vt.z0,ke=Vt.z1)=>{const le=[],pe=[];for(let ae=Ye;ae<=ke;ae+=.4){const $e=Me(ae),Se=_e(ae+.2)-_e(ae-.2),Re=Math.hypot(Se,.4);le.push([_e(ae)-$e*.4/Re,ae+$e*Se/Re]),pe.push([_e(ae)+$e*.4/Re,ae-$e*Se/Re])}return[...le,...pe.reverse()]},ribbon:(_e,Me,Ye,ke=Vt.z0,le=Vt.z1,pe=0)=>{Tt.strokeStyle=Ye,Tt.lineWidth=Me*Nt,Tt.lineCap="round",Tt.lineJoin="round",Tt.beginPath();for(let ae=ke;ae<=le;ae+=.5)(ae===ke?Tt.moveTo:Tt.lineTo).call(Tt,Jt(_e(ae)+pe*(Math.sin(ae*1.1+Me)*.6+Math.sin(ae*2.7)*.4)),qt(ae));Tt.stroke()},bandOf:(_e,Me)=>{const Ye=[],ke=[];return _e.forEach(([le,pe],ae)=>{const[$e,Se]=_e[Math.max(0,ae-1)],[Re,an]=_e[Math.min(_e.length-1,ae+1)],En=Re-$e,_n=an-Se,Jn=Math.hypot(En,_n)||1,ri=typeof Me=="function"?Me(ae/Math.max(1,_e.length-1)):Me;Ye.push([le-_n/Jn*ri,pe+En/Jn*ri]),ke.push([le+_n/Jn*ri,pe-En/Jn*ri])}),[...Ye,...ke.reverse()]},line:(_e,Me,Ye)=>{Tt.strokeStyle=Ye,Tt.lineWidth=Me*Nt,Tt.lineCap="round",Tt.lineJoin="round",Tt.beginPath(),_e.forEach(([ke,le],pe)=>pe?Tt.lineTo(Jt(ke),qt(le)):Tt.moveTo(Jt(ke),qt(le))),Tt.stroke()},drifts:(_e,{n:Me=9e3,inside:Ye=.5,outside:ke=.005,threshold:le=.68}={})=>{const pe=ur(256,9,V),ae=($e,Se)=>pe[(Math.floor(Se/C*256)&255)*256+(Math.floor($e/ze*256)&255)];for(let $e=0,Se=Math.round(Me*lt);$e<Se;$e++){const Re=V()*ze,an=V()*C;V()>(ae(Re,an)>le?Ye:ke)||_e(Re,an)}},water:(_e,{colors:Me=["#8fa7ad","#6d8a92"],rim:Ye="#e8e2d4",rimPts:ke=null,deepPts:le=null,edge:pe="torn",inset:ae=.62,marks:$e="ripples",markColor:Se="rgba(250,244,228,0.8)",flow:Re=0,foam:an=null,density:En=1}={})=>{let _n=0,Jn=0;for(const[hn,tn]of _e)_n+=hn/_e.length,Jn+=tn/_e.length;const ri=hn=>_e.map(([tn,Ge])=>[_n+(tn-_n)*hn,Jn+(Ge-Jn)*hn]),Li=(hn,tn,Ge=_e)=>{let vn=!1;for(let An=0,Ur=Ge.length-1;An<Ge.length;Ur=An++){const[Mn,qn]=Ge[An],[vr,jn]=Ge[Ur];qn>tn!=jn>tn&&hn<(vr-Mn)*(tn-qn)/(jn-qn)+Mn&&(vn=!vn)}return vn},Qn=(hn,tn)=>{if(pe==="torn"){he(hn,tn);return}Tt.fillStyle=tn,Tt.beginPath(),hn.forEach(([Ge,vn],An)=>An?Tt.lineTo(Jt(Ge),qt(vn)):Tt.moveTo(Jt(Ge),qt(vn))),Tt.closePath(),Tt.fill(),Tt.strokeStyle="rgba(40,28,18,0.35)",Tt.lineWidth=.06*Nt,Tt.stroke()};Ye&&Qn(ke||ri(1.07),Ye),Qn(_e,Me[0]),Me[1]&&Qn(le||ri(ae),pi(Me[1],.55));let _i=1/0,Ii=-1/0,Qi=1/0,ai=-1/0;for(const[hn,tn]of _e)_i=Math.min(_i,hn),Ii=Math.max(Ii,hn),Qi=Math.min(Qi,tn),ai=Math.max(ai,tn);const Hs=(Ii-_i)*(ai-Qi),ia=Math.round(Hs*.35*En);Tt.lineCap="round";for(let hn=0;hn<ia&&$e!=="none";hn++){const tn=_i+V()*(Ii-_i),Ge=Qi+V()*(ai-Qi);if(!(!Li(tn,Ge)||Ye&&!Li(tn,Ge,ri(.9))&&!ke)){if(Tt.strokeStyle=Se,Tt.lineWidth=($e==="cracks"?.05:.11)*Nt,Tt.beginPath(),$e==="cracks"){let vn=tn,An=Ge;Tt.moveTo(Jt(vn),qt(An));for(let Ur=0;Ur<4;Ur++)vn+=(V()-.5)*1.6,An+=(V()-.5)*1.6,Tt.lineTo(Jt(vn),qt(An))}else{const vn=Re+(V()-.5)*.5,An=.5+V()*1.1;Tt.moveTo(Jt(tn-Math.cos(vn)*An/2),qt(Ge-Math.sin(vn)*An/2)),Tt.lineTo(Jt(tn+Math.cos(vn)*An/2),qt(Ge+Math.sin(vn)*An/2))}Tt.stroke()}}return an&&(Tt.strokeStyle=an,Tt.lineWidth=.14*Nt,Tt.setLineDash([.9*Nt,.6*Nt]),Tt.beginPath(),ri(.96).forEach(([hn,tn],Ge)=>Ge?Tt.lineTo(Jt(hn),qt(tn)):Tt.moveTo(Jt(hn),qt(tn))),Tt.closePath(),Tt.stroke(),Tt.setLineDash([])),(hn,tn)=>Li(hn,tn)}}),Tt.globalCompositeOperation="multiply",Tt.fillStyle=Tt.createPattern(It.sheet,"repeat"),Tt.fillRect(0,0,ze,C);const He=new ii(ut);He.colorSpace=pn,He.anisotropy=O.capabilities.getMaxAnisotropy();const Ne=qi({map:He,normalMap:It.normalMap.clone(),normalScale:.9});Ne.normalMap.repeat.set((Vt.x1-Vt.x0)/5,(Vt.z1-Vt.z0)/5),Ne.normalMap.needsUpdate=!0;const oe=new wn(new xi(Vt.x1-Vt.x0,Vt.z1-Vt.z0),Ne);oe.rotation.x=-Math.PI/2,oe.position.set((Vt.x0+Vt.x1)/2,0,(Vt.z0+Vt.z1)/2),oe.receiveShadow=!0;const on=It.map.clone();on.repeat.set(160,160),on.needsUpdate=!0;const Ue=new wn(new xi(800,800),qi({color:t,map:on}));return Ue.rotation.x=-Math.PI/2,Ue.position.y=-.02,Ue.receiveShadow=!0,B.add(oe,Ue),oe}const P=[],G=new Wv(o),J={},Mt=[],tt=[];p&&G.block((At,Nt)=>At<p.x0||At>p.x1||Nt<p.z0||Nt>p.z1);const it=i.z1-13,dt=kn(7),Ct=kn(11);let yt=1;const $t=Math.PI/180,Qt=(At,Nt,Gt,Vt=90)=>{const de=Math.atan2(xt.position.x-At,xt.position.z-Nt);if(!Gt)return de+(Ct()-.5)*2*14*$t;if(Gt==="quarter")return de-(90-Vt/2)*$t+(Ct()-.5)*2*10*$t;const me=Gt==="full"?T:24;return de+(Ct()<.5?-1:1)*(me+(Ct()-.5)*(me>30?12:16))*$t},Wt={full:{},half:{halves:"back",second:{scale:.8}},"half-front":{halves:"front"},quarter:{main:"right",halves:"front"}};function ue(At,Nt,{x:Gt=0,z:Vt=0,yaw:de=null,cross:me=!1,second:ze=null,angle:C=90,sway:V=0,scale:_t=1,node:lt=null,height:ut=0,edge:Tt=.08,self:Jt=!1,parent:qt=null,order:ee=null,solid:he=0,level:ve=!1,wx:Ae=Gt,wz:fe=Vt,base:Le=0,effects:rn=null,holes:Be=null,res:He=1,materials:Ne=null,sight:oe=null,defer:on=null}={}){const Ue=At?rl(At):{h:ut},_e=rn??(qt||I.TEST||I.ROAM||ht(Gt,Vt)?1:0),Me={paint:Nt,paper:It,seed:yt++,thickness:.08,edgeWidth:Tt/_t,pxPerUnit:(_e?40:28)*He/_t,effects:_e,materials:Ne},Ye=me===!0?"full":me||null;if(Ye&&!Wt[Ye])throw new Error(`popup: cross must be true, 'full', 'half', 'half-front' or 'quarter' (got ${me})`);de===null&&(de=lt||qt?0:Qt(Gt,Vt,Ye,C));const ke=on!=null&&!lt&&!Ye&&!Ne&&Nt,le=lt||(Ye?Jd(At,{...Me,...Wt[Ye],angle:C,second:{...Wt[Ye].second||{},...ze||{}}}):Wn(At,ke?{...Me,pxPerUnit:Math.min(Me.pxPerUnit,6),effects:0,backRes:1,holes:Be}:{...Me,holes:Be}));ke&&Zn.push({tag:on,card:le,make:()=>Wn(At,{...Me,holes:Be})}),le.scale.setScalar(_t);const pe=Math.min(1,Ue.h*_t/12),ae=Jv(le,{at:new W(Gt,qt?.01:.02+(Vt-i.z0)*6e-4,Vt),yaw:de,open:0,size:pe,...Jt?{flat:0,rest:0}:{rest:ve?0:(dt()-.5)*.07}});return ae.order=ee??(it-Vt)/5+dt()*.4,ae.swayAmp=V,ae.size=pe,ae.x=Gt,ae.z=Vt,ae.jit=dt()*.035,ae.id=P.length,ae.sight=oe??!!lt,P.push(ae),(qt||B).add(ae.group),he&&G.solid(Ae,fe,he*_t,{base:Le}),ae}function Oe(At,Nt,Gt,{yaw:Vt=null,...de}={}){const me=Vt??Qt(At,Nt,null),ze=Math.sin(me),C=Math.cos(me);return Gt.map(V=>ue(V.pts,V.paint,{...de,x:At+ze*(V.d||0)+C*(V.dx||0),z:Nt+C*(V.d||0)-ze*(V.dx||0),yaw:me+(V.yaw||0),scale:(de.scale??1)*(V.scale??1)}))}function Ve(At,Nt,{r:Gt=3,h:Vt=Gt,n:de=5,paint:me=null,...ze}={}){const C=[];for(let V=0;V<de;V++){const _t=-Gt+(2*V+1)*Gt/de,lt=Math.sqrt(Math.max(0,1-(_t/Gt)**2)),ut=Gt*lt,Tt=Vt*lt,Jt=[];for(let qt=0;qt<=16;qt++){const ee=Math.PI*qt/16;Jt.push([-Math.cos(ee)*ut,Math.sin(ee)*Tt])}C.push({pts:Jt,paint:Array.isArray(me)?me[V%me.length]:me,d:_t})}return Oe(At,Nt,C,ze)}const Tn=(At,Nt,{res:Gt=1,cross:Vt=!1,holes:de=null}={})=>Wn(At,{paint:Nt,paper:It,seed:yt++,thickness:.08,edgeWidth:.08,pxPerUnit:40*Gt,effects:1,back:Vt?"mirror":"kraft",holes:de}).material,Ji=(At,Nt,Gt=1,Vt=null,de=1)=>{const me=Vt||I.TEST||I.ROAM||ht(At,Nt)?1:0;return{paper:It,thickness:.08,edgeWidth:.08/Gt,pxPerUnit:(me?40:28)*de/Gt,effects:me,seed:yt++*31}},xr=(At,Nt,Gt,Vt=1,de=10)=>Mt.push([At,Nt,Gt,Vt,de]),na=At=>{tt.push(At),At.traverse(Nt=>{var Gt,Vt;return(Vt=(Gt=Nt.userData).setGlow)==null?void 0:Vt.call(Gt,.35)})},Zn=[];function Pi(At){var me,ze,C,V,_t,lt;const Nt=At.make(),Gt=At.card,Vt=Gt.geometry,de=[].concat(Gt.material);Gt.geometry=Nt.geometry,Gt.material=Nt.material,Gt.userData.card=Nt.userData.card,Gt.userData.setGlow=Nt.userData.setGlow,Vt.dispose();for(const ut of de)(ze=(me=ut.map)==null?void 0:me.dispose)==null||ze.call(me),(V=(C=ut.emissiveMap)==null?void 0:C.dispose)==null||V.call(C),ut.dispose();(lt=(_t=Gt.userData).setGlow)==null||lt.call(_t,Nr),Dr=!0}function Xa(At=null){if(!Zn.length)return 0;const Nt=At?At(Zn.map(Gt=>Gt.tag)):0;return Nt<0||Pi(Zn.splice(Nt,1)[0]),Zn.length}function Bs(At){for(let Nt=Zn.length-1;Nt>=0;Nt--)At(Zn[Nt].tag)&&Pi(Zn.splice(Nt,1)[0])}let Dr=!1,Nr=.35;const xe={P2:Fs,flags:I,renderer:O,scene:B,camera:xt,paper:It,view:H,target:wt,walk:G,hinges:P,spots:J,bounds:i,frame:k,heroHeight:r,groundAt:w,stack:Oe,dome:Ve,printGround:z,popup:ue,printed:Tn,cardOpts:Ji,inFrame:$,inReach:ft,walkArea:p,sharpAt:ht,lamp:xr,glowing:na,printNext:Xa,printAll:Bs,get pendingPrints(){return Zn.length},hero:null,heroStride:null,stepHooks:[],onStep:At=>xe.stepHooks.push(At),restartHooks:[],onRestart:At=>xe.restartHooks.push(At),heroTurn:"yaw",setHero:(At,{stride:Nt=null,turn:Gt="yaw",step:Vt=null,surface:de=null,steps:me=!0}={})=>{xe.hero=At,xe.heroStride=Nt,xe.heroTurn=Gt,xe.heroStep=Vt||r/3,xe.heroSurface=de,xe.heroSteps=me},cameraController:null,setCameraController:At=>{xe.cameraController=At},musicRenderer:null,setMusicRenderer:At=>{xe.musicRenderer=At},cues:[],cue:(At,Nt)=>{xe.cues.push({t:At,fn:Nt,done:!1})},fold:()=>{throw new Error("papercraft harness: H.fold() works after H.start(): call it from H.cue(t, fn) or a step hook")},mixMood:()=>{throw new Error("papercraft harness: H.mixMood() works after H.start(): call it from H.cue(t, fn), a step hook or the camera controller")},setOpen:()=>{throw new Error("papercraft harness: H.setOpen() works after H.start(): call it from H.cue(t, fn) or a step hook")},recordFlap:()=>{},recordStep:()=>{},start:ks};function ks(){const At=xe.hero,Nt={target:new W(-1,0,-12),keyDir:[-.8,.95,.55],key:"#ffdcb2",keyIntensity:3,fill:"#f2dcc2",fillIntensity:.8,fillDir:[.45,.5,1],sky:"#fff0da",ground:"#b39a78",skyIntensity:.42,shadowExtent:50,distance:100,mapSize:4096,leak:"#a0602c",softness:.26,maxPenumbra:1.4,...a},Gt=nM(B,Nt);ki.leak.value.set(Nt.leak),eM(Gt.key,{softness:Nt.softness,maxPenumbra:Nt.maxPenumbra});const Vt=new sM(O,B,xt,{haze:"#d8bf8e",hazeStart:34,hazeEnd:95,hazeAmount:.3,focusBand:.3,ramp:.3,maxBlur:18,tint:[1.03,.985,.98],saturation:.96,greenDesat:.3,exposure:.82,contrast:1.18,vignette:.03,...s}),de={key:Nt.key,ki:Nt.keyIntensity,dir:Nt.keyDir,fill:Nt.fill,fi:Nt.fillIntensity,sky:Nt.sky,skyG:Nt.ground,si:Nt.skyIntensity,leak:Nt.leak,wrap:ki.wrap.value,glow:.35,lamp:0,post:{}},me={...Vt.o,tint:[...Vt.o.tint]},ze=new Set,C=[],V=new Te,_t=new Te,lt=new Te,ut=new W,Tt=new W,Jt=(st,Ot,gt,Yt)=>(V.set(Ot),_t.set(gt),st.copy(V).lerp(_t,Yt)),qt=st=>{if(typeof st=="string"&&st!=="day"&&!l[st])throw new Error(`papercraft harness: no mood "${st}" (have: day, ${Object.keys(l).join(", ")})`);const Ot=typeof st=="string"?l[st]:st,gt={...de};for(const Yt in Ot||{})Ot[Yt]!=null&&(gt[Yt]=Ot[Yt]);return gt};let ee=null,he=-1,ve=null,Ae=!1;function fe(st,Ot=st,gt=0){var Fe,ln;Ae=!0;const Yt=qt(st),re=qt(Ot),ge=dn.lerp;gt=dn.clamp(+gt||0,0,1),Jt(Gt.key.color,Yt.key,re.key,gt),Gt.key.intensity=ge(Yt.ki,re.ki,gt),Jt(Gt.fill.color,Yt.fill,re.fill,gt),Gt.fill.intensity=ge(Yt.fi,re.fi,gt),Jt(Gt.sky.color,Yt.sky,re.sky,gt),Jt(Gt.sky.groundColor,Yt.skyG,re.skyG,gt),Gt.sky.intensity=ge(Yt.si,re.si,gt),ut.set(...Yt.dir).normalize().lerp(Tt.set(...re.dir).normalize(),gt).normalize(),Gt.key.position.copy(Gt.key.target.position).addScaledVector(ut,Nt.distance),Jt(ki.leak.value,Yt.leak,re.leak,gt),ki.wrap.value=ge(Yt.wrap,re.wrap,gt);const ye=I.DIAG==="key",Xe=ge(Yt.glow,re.glow,gt),Ce=ye?0:ge(Yt.lamp,re.lamp,gt);if(!ye&&(Xe!==ve||he!==tt.length||Dr)){if(he!==tt.length||Dr){Dr=!1,ee=[];for(const sn of tt)sn.traverse(gn=>{gn.userData.setGlow&&ee.push(gn.userData.setGlow)});he=tt.length}for(const sn of ee)sn(Xe);ve=Nr=Xe}if(!ye&&(Yt.lamp>0||re.lamp>0))for(let sn=C.length;sn<Mt.length;sn++){const[gn,fn,Di,Mi,oa]=Mt[sn],tr=new Lm("#ffb070",0,oa,1);tr.position.set(gn,fn,Di),tr.userData.k=Mi,B.add(tr),C.push(tr)}for(const sn of C)sn.intensity=Ce*sn.userData.k;for(const sn of new Set([...Object.keys(Yt.post||{}),...Object.keys(re.post||{}),...ze])){const gn=((Fe=Yt.post)==null?void 0:Fe[sn])??me[sn],fn=((ln=re.post)==null?void 0:ln[sn])??me[sn];Vt.o[sn]=typeof gn=="number"?ge(gn,fn,gt):Array.isArray(gn)?gn.map((Di,Mi)=>ge(Di,fn[Mi],gt)):gt<=0||gn===fn?gn:gt>=1?fn:"#"+Jt(lt,gn,fn,gt).getHexString(),ze.add(sn)}Vt.apply(),ye&&(Gt.fill.intensity=0,Gt.sky.intensity=0,ki.leak.value.set("#000000"))}xe.mixMood=fe,xe.lampLights=C;const Le=l[I.MOOD]?I.MOOD:"day";Le!=="day"?fe(Le):I.DIAG==="key"&&(Gt.fill.intensity=0,Gt.sky.intensity=0,ki.leak.value.set("#000000")),Ae=!1;const rn=new x0({flap:S||hf}),Be=[],He=new W;let Ne=0;const oe=st=>{if(!st)return{pan:0,distance:0};st.getWorldPosition(He);const Ot=Math.hypot(He.x-wt.x,He.z-wt.z)*.45;return He.project(xt),{pan:dn.clamp(He.x,-1,1),distance:Ot}};xe.recordFlap=(st={})=>{const Ot={t:Ne,kind:"flap",size:st.size??.5,up:st.up!==!1,pan:st.pan??0,distance:st.distance??0,seed:st.seed??Sl("flap",Be.length),key:st.key??null};Be.push(Ot),rn.flap(Ot)},xe.recordStep=(st={})=>{const Ot={t:Ne,kind:"step",surface:st.surface??"grass",foot:st.foot??0,pan:st.pan??0,seed:st.seed??Sl("step",Be.length)};Be.push(Ot),rn.step(Ot)};let on=!1;const Ue=(st,Ot=!0,gt=0)=>{st.onStart=Yt=>{const re=oe(Yt.group);xe.recordFlap({size:Yt.size,up:Ot,key:Yt.id,pan:re.pan,distance:re.distance,seed:Sl("hinge",Yt.id,Ot?1:0)})},st.set(Ot?1:0,gt)};function _e(st){on=st;const Ot=P.length?Math.max(...P.map(gt=>gt.order)):0;for(const gt of P){const Yt=st?gt.order:Ot-gt.order;Ue(gt,st,.1+Yt*(st?.09:.045)+gt.jit)}}xe.fold=Ue,xe.setOpen=_e;let Me=null;O.domElement.addEventListener("pointerdown",st=>{Me={x:st.clientX,y:st.clientY,moved:0},rn.unlock()}),addEventListener("keydown",()=>rn.unlock()),addEventListener("pointermove",st=>{!Me||xe.cameraController||(Me.moved+=Math.abs(st.movementX)+Math.abs(st.movementY),H.tyaw=dn.clamp(H.tyaw-st.movementX*.15,-12,12),H.tpitch=dn.clamp(H.tpitch+st.movementY*.12,40,55))}),addEventListener("pointerup",()=>{Me&&Me.moved<6&&y&&!xe.cameraController&&_e(!on),Me=null});const Ye={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},ke=new Set,le=new W,pe=new W,ae=new W().copy(wt),$e=new W,Se=new W().copy(wt),Re=1.9*r,an=28*r,En=3.5*Math.PI/180,_n=2*Math.PI*3.4,Jn=.75,ri=4*Math.PI/180;let Li=1,Qn=!1,_i=0,Ii=0,Qi=0,ai=0,Hs=0,ia=0,hn=0,tn=0;const Ge=new W;let vn=!1,An=null;const Ur=H.dist;I.WALK&&At&&(addEventListener("keydown",st=>{!Ye[st.code]||st.metaKey||st.ctrlKey||st.altKey||(ke.add(st.code),st.preventDefault())}),addEventListener("keyup",st=>ke.delete(st.code)),addEventListener("blur",()=>ke.clear()),document.addEventListener("visibilitychange",()=>{document.hidden&&ke.clear()}));const Mn={stillR:1,stillUp:.4,stillDown:.6,hardR:2.2,hardUp:1.1,hardDown:1.4,leadAfter:[.35,1.1],leadTau:.7,leadRate:1.2,smoothTime:.28,lookAhead:1,lookAheadSouth:2.4},qn=new W,vr=new W,jn=new jt,Fr=new W,ra=new W,qa=new W;let aa=0,Ya=!1;const ll=(st,Ot,gt)=>{const Yt=Math.min(1,Math.max(0,(gt-st)/(Ot-st)));return Yt*Yt*(3-2*Yt)},r0=(st,Ot)=>{const gt=H.dist/66;return Fr.set(st+St[0]*gt,1.5+le.y*.5,Ot+St[1]*gt),mt&&(Fr.x=dn.clamp(Fr.x,mt.x0,mt.x1),Fr.z=dn.clamp(Fr.z,mt.z0,mt.z1)),Fr};function $h(st,Ot=!1){const gt=le,Yt=H.dist/10.8;if(!Ya){if(Ot)qn.copy(gt);else{const Ui=H.dist/66;qn.set(wt.x-St[0]*Ui,0,wt.z-St[1]*Ui)}vr.copy(gt),jn.set(0,0),aa=0,Ya=!0}const re=dn.degToRad(H.yaw),ge=-Math.sin(re),ye=-Math.cos(re),Xe=Math.cos(re),Ce=-Math.sin(re);let Fe=(gt.x-qn.x)*Xe+(gt.z-qn.z)*Ce,ln=(gt.x-qn.x)*ge+(gt.z-qn.z)*ye;const sn=(gt.x-vr.x)*Xe+(gt.z-vr.z)*Ce,gn=(gt.x-vr.x)*ge+(gt.z-vr.z)*ye;vr.copy(gt);const fn=Yt*Math.min(1,Kt.wide),Di=Mn.stillR*fn,Mi=Mn.hardR*fn,oa=(ln>=0?Mn.stillUp:Mn.stillDown)*Yt,tr=(ln>=0?Mn.hardUp:Mn.hardDown)*Yt,Ni=Math.hypot(Ge.x,Ge.z);if(Ni>.2*Re&&st>0){const Ui=Ge.x/Ni,kr=Ge.z/Ni,$s=1-Math.exp(-st/.35);jn.lengthSq()<.01?jn.set(Ui,kr):(jn.x+=(Ui-jn.x)*$s,jn.y+=(kr-jn.y)*$s),aa=(Ui*jn.x+kr*jn.y)/(jn.length()||1)>.7?aa+st:Math.max(0,aa-3*st)}else aa=0;const Un=ll(Mn.leadAfter[0],Mn.leadAfter[1],aa-st*.5),ja=sn*Fe>0?ll(Di,Mi,Math.abs(Fe-sn*.5)):0,p0=gn*ln>0?ll(oa,tr,Math.abs(ln-gn*.5)):0;let ts=sn*Math.max(ja,Un),es=gn*Math.max(p0,Un);if(Fe-=ts,ln-=es,Un>0&&st>0){const Ui=Ge.x/Ni,kr=Ge.z/Ni,$s=Math.max(0,-(Ui*ge+kr*ye)),cf=(Mn.lookAhead+(Mn.lookAheadSouth-Mn.lookAhead)*$s)*Yt+Ni*Mn.smoothTime,m0=Math.max(-(Mi-.1*Yt),Math.min(Mi-.1*Yt,-(Ui*Xe+kr*Ce)*cf)),g0=Math.max(-1.2999999999999998*Yt,Math.min((Mn.hardUp-.1)*Yt,-(Ui*ge+kr*ye)*cf)),Ml=Fe-m0,yl=ln-g0,la=Math.hypot(Ml,yl);if(la>1e-5){const Ks=Math.min(la*(1-Math.exp(-st/Mn.leadTau)),Mn.leadRate*Ni*st)*Un;ts+=Ml/la*Ks,es+=yl/la*Ks,Fe-=Ml/la*Ks,ln-=yl/la*Ks}}const lf=(ln>=0?Mn.hardUp:Mn.hardDown)*Yt;return Math.abs(Fe)>Mi&&(ts+=Fe-Math.sign(Fe)*Mi),Math.abs(ln)>lf&&(es+=ln-Math.sign(ln)*lf),qn.x+=ts*Xe+es*ge,qn.z+=ts*Ce+es*ye,r0(qn.x,qn.z)}const cl=(st,Ot,gt,Yt,re)=>{const ge=wt[st]-Ot,ye=(qa[st]+gt*ge)*re;qa[st]=(qa[st]-gt*ye)*Yt,wt[st]=Ot+(ge+ye)*Yt};function a0(st){const Ot=!Ya,gt=$h(st);Ot&&ra.copy(gt);const Yt=2/Mn.smoothTime,re=Math.exp(-Yt*st);cl("x",(gt.x+ra.x)*.5,Yt,re,st),cl("y",(gt.y+ra.y)*.5,Yt,re,st),cl("z",(gt.z+ra.z)*.5,Yt,re,st),ra.copy(gt)}const Kh=st=>(Ya=!1,$h(0,!0),pe.copy(Fr),wt.copy(pe),ra.copy(pe),qa.set(0,0,0),pe),ji={delay:.4,release:.6,pitchMax:10,yawMax:14,ease:.8,interval:.1,rethink:1.2,far:1.3},s0=[.35,.65,.95];let Or=0,zr=0,$a=0,Ka=0,si=0,oi=0,Gs=0,Ws=0,Vs=0,Za=0,sa=null,Zh=-9;const Jh=new gr,o0=()=>P.filter(st=>st.sight&&st!==At&&Jh.setFromObject(st.group).max.y-Jh.min.y>=.9*r).flatMap(st=>{const Ot=[];return st.group.traverse(gt=>{gt.isMesh&&!gt.isInstancedMesh&&Ot.push(gt)}),Ot}),hl=new rh,fl=new W,Xs=new W,Qh=new W;function Br(st,Ot){(!sa||Math.abs(Ne-Zh)>2)&&(sa=o0(),Zh=Ne);const gt=(H.yaw+st)*$t,Yt=Math.min(80,H.pitch+Ot)*$t;Qh.set(wt.x+Math.sin(gt)*Math.cos(Yt)*H.dist,wt.y+Math.sin(Yt)*H.dist,wt.z+Math.cos(gt)*Math.cos(Yt)*H.dist);let re=0;for(const ge of s0){fl.set(le.x,le.y+r*ge,le.z),Xs.subVectors(Qh,fl);const ye=Xs.length()||1;Xs.divideScalar(ye),hl.set(fl,Xs),hl.far=ye-xt.near,hl.intersectObjects(sa,!1).length&&re++}return re}function jh(st){const Ot=ji.pitchMax,gt=ji.yawMax,Yt=ji.far,re=[[0,Ot*.5],[gt*.5,0],[-gt*.5,0],[0,Ot],[gt,0],[-gt,0],[gt*.5,Ot*.5],[-gt*.5,Ot*.5],[gt,Ot],[-gt,Ot]];let ge=-1,ye=st;for(let Ce=0;Ce<re.length;Ce++){if(H.pitch+re[Ce][1]>62)continue;const Fe=Br(re[Ce][0],re[Ce][1]);if(Fe<ye&&(ye=Fe,ge=Ce,!Fe))break}if(ye>=1)for(const Ce of[[0,Ot*Yt],[gt*Yt,Ot],[-gt*Yt,Ot],[gt*Yt,Ot*Yt],[-gt*Yt,Ot*Yt]]){if(H.pitch+Ce[1]>62)continue;const Fe=Br(Ce[0],Ce[1]);if(Fe<ye&&(ye=Fe,ge=re.length,re.push(Ce),!Fe))break}const Xe=Math.min(7,H.pitch-40);if(ye>=2&&Xe>0)for(const Ce of[[0,-Xe],[gt,-Xe],[-gt,-Xe],[gt*Yt,-Xe],[-gt*Yt,-Xe]]){const Fe=Br(Ce[0],Ce[1]);if(Fe<ye&&(ye=Fe,ge=re.length,re.push(Ce),!Fe))break}ge>=0&&(si=re[ge][0],oi=re[ge][1],Za=0)}function ul(st,Ot=!1){if(Vs-=st,Za+=st,Vs<=0||Ot){const ye=Ot?0:ji.interval;Vs=ji.interval;const Xe=Br(0,0),Ce=Xe>=2;if(Ce?(Gs+=ye,Ws=0):(Ws+=ye,Gs=0),si===0&&oi===0)Ce&&(Ot||Gs>=ji.delay)&&jh(Xe);else if(!Ce)Ws>=ji.release&&(si=0,oi=0);else if(Za>ji.rethink&&Br(si,oi)>=2){const Fe=si,ln=oi;si=0,oi=0,jh(Xe),si===0&&oi===0&&(si=Fe,oi=ln,Za=0)}}if(Ot){Or=si,zr=oi,$a=0,Ka=0;return}if(st<=0)return;const gt=2/ji.ease,Yt=Math.exp(-gt*st);let re=Or-si,ge=($a+gt*re)*st;$a=($a-gt*ge)*Yt,Or=si+(re+ge)*Yt,re=zr-oi,ge=(Ka+gt*re)*st,Ka=(Ka-gt*ge)*Yt,zr=oi+(re+ge)*Yt}const qs=()=>{Or=zr=$a=Ka=si=oi=0,Gs=Ws=Vs=Za=0,sa=null},Ja=()=>{At&&At.group.position.set(le.x,le.y+.02,le.z)},tf=st=>Math.atan2(Math.sin(st),Math.cos(st)),dl=st=>{if(!At)return;const Ot=At.pivot.children[0];if(xe.heroTurn==="flip"){At.pivot.scale.x+=(Li-At.pivot.scale.x)*(1-Math.exp(-st*14));return}At.group.rotation.y=ai,Ot&&(Ot.rotation.x=hn,Ot.rotation.z=-Math.max(-ri,Math.min(ri,.035*ia)))};function l0(st){var Ni;let Ot=0,gt=0;for(const Un of ke)Ot+=Ye[Un][0],gt+=Ye[Un][1];An&&([Ot,gt]=An);const Yt=Math.hypot(Ot,gt),re=Yt?Ot/Yt:0,ge=Yt?gt/Yt:0;Yt&&!Qn&&(Qn=!0,f&&!Qa&&(nf.copy(Vt.focus),vi=0));const ye=re*Re-Ge.x,Xe=ge*Re-Ge.z,Ce=Math.hypot(ye,Xe),Fe=an*st;Ce<=Fe?Ge.set(re*Re,0,ge*Re):(Ge.x+=ye/Ce*Fe,Ge.z+=Xe/Ce*Fe);const ln=Math.hypot(Ge.x,Ge.z);let sn=0;if(Yt||ln>.05){const Un=Yt?Math.atan2(re,ge):Math.atan2(Ge.x,Ge.z);sn=tf(Un-ai)*(1-Math.exp(-13*st)),ai=tf(ai+sn)}ia+=(sn/Math.max(st,1e-4)-ia)*(1-Math.exp(-20*st));const gn=le.x,fn=le.z;ln>1e-4&&(G.move(le,Ge.x*st,Ge.z*st),Ge.x&&(Li=Math.sign(Ge.x)));const Di=Math.hypot(le.x-gn,le.z-fn);if(_i+=Di,ln>1e-4&&st>0&&Di<ln*st*.98&&Ge.set((le.x-gn)/st,0,(le.z-fn)/st),Ii+=((Di>1e-4?1:0)-Ii)*(1-Math.exp(-st*10)),xe.heroSteps&&Di>1e-4){const Un=Math.floor(_i/xe.heroStep);if(Un!==Qi){Qi=Un;const ja=G.surface(le.x,le.z);xe.recordStep({surface:xe.heroSurface?xe.heroSurface(le.x,le.z,ja):ja&&ja.y>.15?"wood":"grass",foot:Un&1,pan:oe(At.group).pan*.6})}}const Mi=En*Math.min(1,ln/Re),oa=Math.max(1,Math.ceil(st*240)),tr=st/oa;for(let Un=0;Un<oa;Un++)tn+=(_n*_n*(Mi-hn)-2*Jn*_n*tn)*tr,hn+=tn*tr;(Ni=xe.heroStride)==null||Ni.call(xe,_i,Ii),Ja(),dl(st),!(!Qn||vn)&&(a0(st),ul(st),wt.distanceTo(ae)>2&&(ae.copy(wt),Eo(Gt,ae)))}const pl={camera:xt,target:wt,post:Vt,lights:Gt,fitShadow:Eo,view:H,frame:k,shadowAt:ae,setFocus:(st,Ot,gt)=>Vt.focus.set(st,Ot,gt)};function ef(st){Ne+=st;for(const Ot of P)Ot.update(st),Ot.sway=Ot.swayAmp?Gv(Ne,Ot.x,Ot.z,{amp:1.6*Ot.swayAmp,heroHeight:r}):0;if(At){if(At.pivot.rotation.y=Math.sin(Ne*.7)*.05,!Qn){const Ot=G.surface(le.x,le.z);Ot&&(le.y=Ot.y),Ja()}I.WALK&&l0(st)}vi<1&&(vi=Math.min(1,vi+st/.6));for(const Ot of xe.cues)!Ot.done&&Ne>=Ot.t&&(Ot.done=!0,Ot.fn(Ne));for(const Ot of xe.stepHooks)Ot(Ne,st);xe.cameraController&&!vn?(Vt.focus.copy(wt),xe.cameraController(Ne,st,pl),xt.updateMatrixWorld()):(H.yaw+=(H.tyaw-H.yaw)*(1-Math.exp(-st*6)),H.pitch+=(H.tpitch-H.pitch)*(1-Math.exp(-st*6)),pt(H.yaw+Or+Math.sin(Ne*.21)*.5,H.pitch+zr+Math.sin(Ne*.17)*.3))}let Qa=null,vi=1;const nf=new W,ml=new W;function rf(){const st=H.dist/66;if(Qa)Vt.focus.copy(Qa);else if(!xe.cameraController)if(f&&!Qn)Vt.focus.set(...f);else if(At)if(ml.set(At.group.position.x-3*st,1.8+At.group.position.y,At.group.position.z-4*st),vi<1){const Ot=vi*vi*(3-2*vi);Vt.focus.lerpVectors(nf,ml,Ot)}else Vt.focus.copy(ml);else Vt.focus.copy(wt);Vt.render(Ne)}const af={meta:[.14,.06,.35,.06],tiktok:[.125,.111,.344,.111],shorts:[.15,.178,.35,.044],all:[.15,.178,.35,.111]};function c0(st){const Ot=R.get("safe");if(!Ot)return;let gt=document.getElementById("papercraft-safe");gt||(gt=document.createElement("div"),gt.id="papercraft-safe",gt.style.cssText="position:absolute;pointer-events:none;z-index:5",document.body.appendChild(gt)),Object.assign(gt.style,{left:(innerWidth-st.cw)/2+"px",top:(innerHeight-st.ch)/2+"px",width:st.cw+"px",height:st.ch+"px"});const Yt=([re,ge,ye,Xe],Ce)=>`<div style="position:absolute;top:${re*100}%;right:${ge*100}%;bottom:${ye*100}%;left:${Xe*100}%;${Ce}"></div>`;gt.innerHTML=Yt(af[Ot]||af.all,"border:2px solid rgba(255,70,60,0.9)")+[.148,.125,.219].map(re=>Yt([re,0,re,0],"border-top:1px dashed rgba(255,255,255,0.85);border-bottom:1px dashed rgba(255,255,255,0.85)")).join("")}function gl(){const st=at(),Ot=O.domElement;O.setPixelRatio(st.pr),O.setSize(st.w,st.h,!1),Object.assign(Ot.style,{position:"absolute",width:st.cw+"px",height:st.ch+"px",left:(innerWidth-st.cw)/2+"px",top:(innerHeight-st.ch)/2+"px"});const gt=Ht(st.w/st.h),Yt=Math.abs(gt.aspect-Kt.aspect)>.001;Kt=gt,xt.aspect=gt.aspect,xt.fov=gt.fovY,xt.updateProjectionMatrix(),[St[0],St[1]]=ot(gt),Yt&&(Se.copy(bt(gt)),!Qn&&!vn&&(wt.copy(Se),pt(H.yaw,H.pitch))),Vt.setSize(st.w,st.h),Vt.bandScale=1/gt.tall,Vt.magnify=gt.mag,Object.assign(k,{w:st.w,h:st.h,aspect:gt.aspect,fovY:gt.fovY,wide:gt.wide,tall:gt.tall,lat:gt.lat,mag:gt.mag}),c0(st)}addEventListener("resize",gl),gl(),xe.setPixelRatioCap=st=>{Math.abs(st-Z)<.01||(Z=st,gl())},xe.pixelRatio=()=>O.getPixelRatio(),y&&_e(!0),At&&(le.set(At.group.position.x,0,At.group.position.z),$e.copy(le),ai=Hs=At.group.rotation.y,!ie&&!I.TEST&&Kt.lat<.99&&(j.copy(At.group.position).setY(1.8).project(xt),(Math.abs(j.x)>.8||Math.abs(j.y)>.9)&&console.warn(`papercraft: the hero is at the edge of this ${k.w}x${k.h} frame: give createHarness a subject: [x, z] (his start) so a narrow frame swings toward him (references/formats.md)`)),p&&(le.x<p.x0||le.x>p.x1||le.z<p.z0||le.z>p.z1)&&console.warn("papercraft: the hero starts outside walkArea: he cannot move")),xe.cameraController&&(Vt.focus.copy(wt),xe.cameraController(0,0,pl),xt.updateMatrixWorld());let xl=performance.now(),_l=!0;O.setAnimationLoop(st=>{_l&&(ef(Math.min(.05,Math.max(0,(st-xl)/1e3))),xl=st,rf())});function h0(){var st;Ne=0,Be.length=0;for(const Ot of P)Ot.reset(0);for(const Ot of xe.cues)Ot.done=!1;Ae&&(fe(Le),Ae=!1),At&&(le.copy($e),Ja(),Li=1,At.pivot.scale.x=1,ai=Hs,ia=0,hn=0,tn=0,Ge.set(0,0,0),_i=0,Ii=0,Qi=0,An=null,(st=xe.heroStride)==null||st.call(xe,0,0),dl(0)),Qn=!1,vn=!1,H.dist=Ur,qs();for(const Ot of xe.restartHooks)Ot();wt.copy(Se),Ya=!1,qa.set(0,0,0),ke.clear(),Qa=null,vi=1,ae.distanceTo(Se)>.01&&(ae.copy(Se),Eo(Gt,ae)),y&&_e(!0),xe.cameraController&&(Vt.focus.copy(wt),xe.cameraController(0,0,pl),xt.updateMatrixWorld())}function f0(st,Ot){var ye;if(!At)return{reached:0,of:st.length,stuck:"no-hero",blockedBy:null,y:0,on:"none",heights:[]};Qn=!0,vi=1;const gt=G.route(le,st,Ot);Ja(),Kh(),qs(),ul(0,!0);const Yt=gt.trace,re=Yt[Math.max(0,Yt.length-8)],ge=Yt[Yt.length-1];return st.length&&(Li=Math.sign(st[st.length-1][0]-Yt[0][0])||Li),re&&ge&&Math.hypot(ge[0]-re[0],ge[2]-re[2])>.001&&(ai=Math.atan2(ge[0]-re[0],ge[2]-re[2])),xe.heroTurn==="flip"?At.pivot.scale.x=Li:dl(0),{reached:gt.reached,of:st.length,stuck:gt.stuck||null,blockedBy:gt.blockedBy||null,y:+le.y.toFixed(2),on:gt.on?gt.on.name||((ye=gt.on.userData)==null?void 0:ye.name)||"structure":"page",heights:gt.trace.filter((Xe,Ce)=>Ce%15===0).map(Xe=>+Xe[1].toFixed(2))}}function u0(st,Ot,gt=30,Yt=null){const re=G.surface(st,Ot);Yt??(Yt=(re&&re.y<10?re.y:0)+1.5),H.dist=gt,wt.set(st,Yt,Ot),Qa=new W(st,Yt,Ot),vn=!0,qs(),pt(H.yaw,H.pitch),xt.updateMatrixWorld(),ae.copy(wt),Eo(Gt,ae)}function d0(st,Ot,gt,Yt,re=1){const ge=[];for(let ye=Ot;ye<=Yt+1e-6;ye+=re){let Xe="";for(let Ce=st;Ce<=gt+1e-6;Ce+=re){if(At&&Math.abs(Ce-le.x)<=re/2&&Math.abs(ye-le.z)<=re/2){Xe+="H";continue}const Fe=G.surface(Ce,ye);Xe+=Fe?Fe.y>=10?"^":Fe.y<.15?".":String(Math.min(9,Math.max(1,Math.round(Fe.y)))):"#"}ge.push(Xe)}return ge.join(`
`)}function sf(st=24){if(!At)return[];const Ot=new Map,gt=xe.heroStride,Yt=[_i,Ii],re=ge=>{for(const ye of Zv(At.group)){const Xe=`${ye.a} / ${ye.b}`;Ot.has(Xe)||Ot.set(Xe,{...ye,at:ge})}};if(gt&&gt(0,0),re("standing"),gt)for(let ge=0;ge<st;ge++){const ye=ge/st*4.8;gt(ye,1),re(`walking ${ye.toFixed(1)}`)}return gt&&gt(Yt[0],Yt[1]),[...Ot.values()]}const vl=sf();vl.length&&console.warn(`papercraft: the hero's cards cut into each other (${vl.length}): ${vl.slice(0,6).map(st=>`${st.a} / ${st.b} ${st.kind} (${st.at})`).join("; ")}. Layer them apart: references/mechanisms.md section 12`);const Ys=Math.round(performance.now()-A);if(Ys>6e3*kt*kt){const st=[...X.values()].sort((Ot,gt)=>gt.ms-Ot.ms).slice(0,4).map(Ot=>`${Ot.at} ${Ot.prints}x ${Math.round(Ot.ms)} ms`).join("; ");console.warn(`papercraft: the build took ${(Ys/1e3).toFixed(1)} s, ${F} prints ${(L/1e3).toFixed(1)} s (${(D/1e6).toFixed(1)} Mpx). Slowest: ${st}. __papercraft.printStats(); trims: references/three-js.md section 9`)}const of=st=>{let Ot="";for(let gt=0;gt<st.length;gt+=32768)Ot+=String.fromCharCode(...st.subarray(gt,Math.min(gt+32768,st.length)));return btoa(Ot)};window.__papercraft={step(st,Ot=60){_l=!1;const gt=Math.max(1,Math.round(st*Ot));for(let Yt=0;Yt<gt;Yt++)ef(st/gt);return rf(),Ne},restart:h0,resume(){xl=performance.now(),_l=!0},toggle:()=>_e(!on),setOpen:_e,post:Vt,scene:B,camera:xt,pieces:P.length,walk:G,view:H,target:wt,heroPos:le,get time(){return Ne},get flapEvents(){return Be},async renderAudio(st,{sampleRate:Ot=48e3,spacing:gt=.55,spacingJitter:Yt=.2,falloff:re=9,groupWindow:ge=.5,flap:ye=null,from:Xe=0}={}){const Ce=Math.max(.25,st||Ne||4),Fe=Math.max(0,Xe||0),ln=Fe>0?Be.filter(fn=>fn.t>=Fe&&fn.t<Fe+Ce).map(fn=>({...fn,t:fn.t-Fe})):Be;let sn=null,gn=null;if(ln.length){const fn=await _0(ln,Ce,{sampleRate:Ot,spacing:gt,spacingJitter:Yt,falloff:re,groupWindow:ge,flap:ye||S||hf});sn=of(ff(fn))}if(xe.musicRenderer){const fn=await xe.musicRenderer(Ce,Ot,Fe);fn&&(gn=of(ff(fn)))}return{sampleRate:Ot,duration:Ce,from:Fe,flapCount:ln.length,paperWavB64:sn,musicWavB64:gn}},steer:(st,Ot)=>{An=st==null||!st&&!Ot?null:[st/Math.hypot(st,Ot),Ot/Math.hypot(st,Ot)]},place:(st,Ot)=>{if(!At)return null;const gt=G.surface(st,Ot);return gt?(le.set(st,gt.y,Ot),Ja(),Qn=!0,Kh(),vi=1,qs(),ul(0,!0),gt.y):null},walkPath:f0,walkMap:d0,look:u0,spots:J,buildMs:Ys,frame:k,clips:sf,hasHero:!!At,ready:!0,sight:()=>At?{plain:Br(0,0),now:Br(Or,zr),yaw:+Or.toFixed(1),pitch:+zr.toFixed(1),blockers:sa?sa.length:0}:{plain:0,now:0,yaw:0,pitch:0,blockers:0},printStats(st=10){const Ot=[...X.values()].sort((gt,Yt)=>Yt.ms-gt.ms).slice(0,st).map(gt=>({at:gt.at,prints:gt.prints,ms:Math.round(gt.ms),each:+(gt.ms/gt.prints).toFixed(1),mpx:+(gt.px/1e6).toFixed(2)}));return{buildMs:Ys,prints:F,printMs:Math.round(L),mpx:+(D/1e6).toFixed(1),top:Ot}},cards(){B.updateMatrixWorld(!0);let st=0;const Ot=new W;return B.traverse(gt=>{if(!(!gt.isMesh||gt.isInstancedMesh||!gt.visible)){for(let Yt=gt;Yt;Yt=Yt.parent)if(Yt.name==="life")return;gt.geometry&&gt.geometry.type==="PlaneGeometry"&&gt.parent===B||(Ot.setFromMatrixPosition(gt.matrixWorld).project(xt),Math.abs(Ot.x)<1&&Math.abs(Ot.y)<1&&Ot.z<1&&st++)}}),st}}}return xe}const Ao=i=>{let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Dn=(i,t,e)=>i+(t-i)*e,wi=(i,t)=>Array.isArray(t)?Dn(t[0],t[1],i()):t,oc=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Tr=(i,t,e)=>t+((i-t+e/2)%e+e)%e-e/2,cM={leaf:()=>{const i=[];for(let t=0;t<=10;t++){const e=t/10;i.push([e-.5,.27*Math.sin(Math.PI*e)**.8])}for(let t=9;t>=1;t--){const e=t/10;i.push([e-.5,-.27*Math.sin(Math.PI*e)**.8])}return i.push([-.5,-.02],[-.62,-.03],[-.62,.02]),i},petal:()=>{const i=[];for(let t=0;t<16;t++){const e=t/16*Math.PI*2,n=.5*(1-.35*Math.max(0,Math.cos(e))**3);i.push([Math.cos(e)*n,Math.sin(e)*n*.62])}return i},flake:()=>{const i=[];for(let t=0;t<12;t++){const e=t/12*Math.PI*2,n=t%2?.2:.5;i.push([Math.cos(e)*n,Math.sin(e)*n])}return i},disc:()=>{const i=[];for(let t=0;t<14;t++){const e=t/14*Math.PI*2;i.push([Math.cos(e)*.5,Math.sin(e)*.5])}return i},puff:()=>{const i=[];for(let t=0;t<24;t++){const e=t/24*Math.PI*2;i.push([Math.cos(e)*.5,Math.sin(e)*.5])}return i},streak:()=>[[-.035,-.5],[.035,-.5],[.035,.5],[-.035,.5]],confetti:()=>[[-.4,-.25],[.4,-.25],[.4,.25],[-.4,.25]],wing:()=>[[0,.05],[.3,.5],[.72,.56],[.95,.28],[.7,.02],[.82,-.3],[.5,-.46],[.12,-.24]],birdWing:()=>[[0,.1],[.5,.14],[1,.02],[.55,-.06],[0,-.1]],curl:()=>{const i=[],t=[];for(let e=0;e<=40;e++){const n=e/40,r=n*Math.PI*3,a=.12+.38*n,s=.05+.09*n;i.push([Math.cos(r)*a,Math.sin(r)*a]),t.push([Math.cos(r)*(a-s),Math.sin(r)*(a-s)])}return i.concat(t.reverse())}},sr=(i,t=!1)=>{const e=typeof i=="function"?i():Array.isArray(i)?i:cM[i]();return new Dh(new el(e.map(([r,a])=>new jt(t?-r:r,a))))};let lc=null;const hM=()=>{if(lc)return lc;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,128,128),t.strokeStyle="#cfc7b9",t.lineWidth=5.5,t.lineCap="round",t.beginPath();for(let n=0;n<=9.5;n+=.2){const r=(.07+n*.062)/.9*64,a=64+.02/.9*64+Math.cos(n)*r,s=64-.05/.9*64+Math.sin(n)*r;n===0?t.moveTo(a,s):t.lineTo(a,s)}t.stroke();const e=new ii(i);return e.colorSpace=pn,e.offset.set(.5,.5),lc=e},Au=(i=.55,t=!1)=>{const e=document.createElement("canvas");e.width=e.height=128;const n=e.getContext("2d"),r=n.createRadialGradient(64,64,0,64,64,64),a=o=>t?`rgb(${Math.round(255*o)},${Math.round(255*o)},${Math.round(255*o)})`:`rgba(255,255,255,${o})`;r.addColorStop(0,a(1)),r.addColorStop(i,a(.55)),r.addColorStop(1,a(0)),t&&(n.fillStyle="#000",n.fillRect(0,0,128,128)),n.fillStyle=r,n.fillRect(0,0,128,128);const s=new ii(e);return t||(s.colorSpace=pn),s};function fM({scene:i,camera:t,heroHeight:e=3.6,seed:n=1,wind:r=[.94,.34],box:a={w:34,d:30,h:7.5},groundY:s=null}={}){const o=e,l=Math.hypot(r[0],r[1])||1,c=r[0]/l,f=r[1]/l,u=a.w*o,h=a.d*o,p=a.h*o,m=new Qe;m.name="life",i.add(m);const x=[],d=new W,g=new Je,_=new W,y=new hr,S=new W,E=new dr,T=new xn,v=new Te,A=new W,X=new W,F=(N,Y)=>{const K=s?s(N,Y):0;return Number.isFinite(K)?K:0};let L=0,D=0,U=0;const R=N=>Dn(N.day??1,N.night??1,L),I=(N,Y,{glow:K=0,map:ct=null}={})=>{const q=K?new Qc({color:16777215,side:ui,toneMapped:!1}):new Nh({color:16777215,side:ui,map:ct}),bt=new Rh(N,q,Math.max(1,Y));return bt.frustumCulled=!1,bt.castShadow=!1,bt.receiveShadow=!1,bt.instanceMatrix.setUsage(Q0),m.add(bt),bt},O=(N,Y,K,ct,q=1)=>{for(let bt=0;bt<Y;bt++)v.set(K[Math.floor(ct()*K.length)%K.length]).multiplyScalar(q),N.setColorAt(bt,v);N.instanceColor&&(N.instanceColor.needsUpdate=!0)},B=new hr,H=new hr,et=new W(0,0,1),Z=(N,Y,K,ct,q,bt,ot,wt,xt)=>{T.position.set(ct,q,bt),T.rotation.set(0,ot,0),T.scale.setScalar(xt),B.copy(T.quaternion),T.rotateZ(wt),T.rotateX(Math.PI/2),T.updateMatrix(),N.setMatrixAt(K,T.matrix),T.quaternion.copy(B),T.rotateZ(-wt),T.rotateX(Math.PI/2),T.updateMatrix(),Y.setMatrixAt(K,T.matrix)},nt=N=>(N.seed=n*7919+ ++U*977,x.push(N),N.reset(Ao(N.seed)),N);function rt({count:N=40,colors:Y=["#efe6d2"],cut:K="leaf",size:ct=[.22,.33],fall:q=[.7,1.2],sway:bt=.55,tumble:ot=1.5,land:wt=9,wind:xt=.9,streak:kt=!1,ground:k=0,day:It=1,night:pt=1}={}){const Ut=I(sr(K),N),j=new Float32Array(N*9),Xt=(vt,Ft,w)=>{const b=Ft*9;j[b]=d.x+(vt()-.5)*u,j[b+2]=d.z+(vt()-.5)*h,j[b+1]=w?p*Dn(.75,1,vt()):p*vt(),j[b+3]=wi(vt,q)*o,j[b+4]=vt()*6.28,j[b+5]=wi(vt,ct)*o,j[b+6]=vt()*6.28,j[b+7]=-1,j[b+8]=vt()};return nt({day:It,night:pt,mesh:Ut,reset(vt){this.r=vt,O(Ut,N,Y,vt);for(let Ft=0;Ft<N;Ft++)Xt(vt,Ft,!1),!kt&&vt()<.25&&(j[Ft*9+1]=k,j[Ft*9+7]=vt()*wt)},update(vt){const Ft=Ut.count=Math.round(N*R(this)),w=this.r;for(let b=0;b<Ft;b++){const $=b*9;j[$+7]<0?(j[$+1]-=j[$+3]*vt,j[$+4]+=vt*(1.1+b%5*.12),j[$+6]+=ot*vt*(j[$+8]<.5?1:-1),j[$]+=c*xt*o*vt,j[$+2]+=f*xt*o*vt,j[$+1]<=k+.004*o&&(j[$+1]=k+.004*o,j[$+7]=0,kt&&(j[$+7]=wt))):(j[$+7]+=vt)>=wt&&Xt(w,b,!0),j[$]=Tr(j[$],d.x,u),j[$+2]=Tr(j[$+2],d.z,h);const ht=j[$+7]>=0,St=ht?Math.max(0,1-j[$+7]/wt):1,Dt=j[$]+(ht?0:bt*o*Math.sin(j[$+4])),mt=j[$+2]+(ht?0:bt*.6*o*Math.cos(j[$+4]*.7));_.set(Dt,F(Dt,mt)+j[$+1],mt),kt?(E.set(0,Math.atan2(t.position.x-Dt,t.position.z-mt),-.12*xt*Math.sign(c||1)),y.setFromEuler(E),S.set(j[$+5],ht?0:j[$+5],1)):ht?(E.set(-Math.PI/2,0,j[$+6]),y.setFromEuler(E),S.setScalar(j[$+5]*St)):(E.set(j[$+6]*(.6+j[$+8]),j[$+6],j[$+6]*.4),y.setFromEuler(E),S.setScalar(j[$+5])),Ut.setMatrixAt(b,g.compose(_,y,S))}Ut.instanceMatrix.needsUpdate=!0}})}function Rt({count:N=50,colors:Y=["#f1dfb6"],cut:K="disc",size:ct=[.04,.065],speed:q=[.2,.5],height:bt=[.25,2.5],rise:ot=0,glow:wt=0,near:xt=8,day:kt=1,night:k=1}={}){const It=I(sr(K),N,{glow:wt}),pt=new Float32Array(N*7);return nt({day:kt,night:k,mesh:It,reset(Ut){O(It,N,Y,Ut,wt||1);for(let j=0;j<N;j++){const Xt=j*7;pt[Xt]=d.x+(Ut()-.5)*u,pt[Xt+1]=wi(Ut,bt)*o,pt[Xt+2]=d.z+(Ut()-.5)*h,pt[Xt+3]=Ut()*6.28,pt[Xt+4]=wi(Ut,q)*o,pt[Xt+5]=wi(Ut,ct)*o,pt[Xt+6]=Ut()*6.28}},update(Ut){const j=It.count=Math.round(N*R(this)),Xt=bt[0]*o,vt=bt[1]*o;for(let Ft=0;Ft<j;Ft++){const w=Ft*7;pt[w+3]+=Math.sin(D*.7+Ft)*.6*Ut,pt[w+6]+=Ut,pt[w]=Tr(pt[w]+(Math.cos(pt[w+3])*pt[w+4]+c*.15*o)*Ut,d.x,u),pt[w+2]=Tr(pt[w+2]+(Math.sin(pt[w+3])*pt[w+4]+f*.15*o)*Ut,d.z,h),pt[w+1]+=(ot*o+Math.sin(pt[w+6]*1.3)*.08*o)*Ut,pt[w+1]>vt&&(pt[w+1]=Xt),pt[w+1]<Xt&&(pt[w+1]=vt),_.set(pt[w],F(pt[w],pt[w+2])+pt[w+1],pt[w+2]);const b=oc(xt*.5*o,xt*o,_.distanceTo(t.position));S.setScalar(pt[w+5]*b),It.setMatrixAt(Ft,g.compose(_,t.quaternion,S))}It.instanceMatrix.needsUpdate=!0}})}function at({count:N=12,colors:Y=["#efe6d2"],size:K=.22,roam:ct=1.8,height:q=[.5,1.25],flap:bt=11,anchors:ot=null,glow:wt=0,cut:xt="wing",day:kt=1,night:k=0}={}){const It=!wt,pt=It?I(sr(xt),N):I(sr("disc"),N,{glow:wt}),Ut=It?I(sr(xt,!0),N):null,j=new Float32Array(N*8);let Xt=[];return nt({day:kt,night:k,reset(vt){Xt=[];for(let Ft=0;Ft<N;Ft++){const w=Ft*8,b=ot&&ot.length?ot[Ft%ot.length]:[d.x+(vt()-.5)*u*.6,d.z+(vt()-.5)*h*.6];j[w]=b[0],j[w+1]=b[1],j[w+2]=vt()*6.28,j[w+3]=vt()*6.28,j[w+4]=vt()*6.28,j[w+5]=wi(vt,q)*o,j[w+6]=K*o*Dn(.85,1.15,vt()),Xt.push(Y[Math.floor(vt()*Y.length)%Y.length]),v.set(Xt[Ft]).multiplyScalar(wt||1),pt.setColorAt(Ft,v),Ut&&Ut.setColorAt(Ft,v)}pt.instanceColor&&(pt.instanceColor.needsUpdate=!0),Ut&&Ut.instanceColor&&(Ut.instanceColor.needsUpdate=!0)},update(){const vt=Math.round(N*R(this));pt.count=vt,Ut&&(Ut.count=vt);for(let Ft=0;Ft<vt;Ft++){const w=Ft*8,b=D,$=ct*o,ht=j[w]+$*(Math.sin(b*.37+j[w+2])+.45*Math.sin(b*.91+j[w+3])),St=j[w+1]+$*(Math.cos(b*.29+j[w+3])+.45*Math.sin(b*.83+j[w+4])),Dt=$*(.37*Math.cos(b*.37+j[w+2])+.41*Math.cos(b*.91+j[w+3])),mt=$*(-.29*Math.sin(b*.29+j[w+3])+.37*Math.cos(b*.83+j[w+4])),ft=F(ht,St)+j[w+5]+.18*o*Math.sin(b*1.7+j[w+4]);if(!It){const P=.45+.55*Math.max(0,Math.sin(b*2.1+j[w+2]))**2;S.setScalar(j[w+6]*(.6+.4*P)),pt.setMatrixAt(Ft,g.compose(_.set(ht,ft,St),t.quaternion,S));continue}const Pt=Math.atan2(Dt,mt),z=.25+1*Math.abs(Math.sin(b*bt*Math.PI+j[w+2]));Z(pt,Ut,Ft,ht,ft,St,Pt,z,j[w+6])}pt.instanceMatrix.needsUpdate=!0,Ut&&(Ut.instanceMatrix.needsUpdate=!0),!It&&pt.instanceColor&&(pt.instanceColor.needsUpdate=!0)}})}function Et({size:N=5,every:Y=30,cross:K=15,height:ct=2.8,span:q=56,wing:bt=.33,flap:ot=6.5,colors:wt=["#f6f1e6","#e9e2d4"],cut:xt="birdWing",gap:kt=.9,day:k=1,night:It=.35}={}){const pt=I(sr(xt),N),Ut=I(sr(xt,!0),N);let j=0,Xt=0,vt=0,Ft=0,w=!1,b=!1;return nt({day:k,night:It,reset($){this.r=$,O(pt,N,wt,$),O(Ut,N,wt,Ao(this.seed)),Xt=Y*(.15+.35*$()),j=$()*6.28,w=$()<R(this),b=!1},update(){const $=this.r;D>Xt+K&&(Xt+=Y*Dn(.8,1.2,$()),j=$()*6.28,w=$()<R(this),b=!1);const ht=(D-Xt)/K;ht>=0&&!b&&(b=!0,vt=d.x,Ft=d.z);const St=w&&ht>=0&&ht<=1;if(pt.count=Ut.count=St?N:0,!St)return;const Dt=Math.cos(j),mt=Math.sin(j),ft=vt+Dt*q*o*(ht-.5),Pt=Ft+mt*q*o*(ht-.5);for(let z=0;z<N;z++){const P=z-(N-1)/2,G=Math.abs(P)*kt*o,J=P*kt*o*.9,Mt=ft-Dt*G-mt*J,tt=Pt-mt*G+Dt*J,it=F(Mt,tt)+ct*o+.15*o*Math.sin(D*.8+z),dt=.15+.75*Math.abs(Math.sin(D*ot*Math.PI+z*1.3));Z(pt,Ut,z,Mt,it,tt,Math.atan2(Dt,mt),dt,bt*o)}pt.instanceMatrix.needsUpdate=Ut.instanceMatrix.needsUpdate=!0}})}function zt({at:N=[],perEmitter:Y=3,life:K=4.5,rise:ct=.45,size:q=[.2,.45],drift:bt=.33,wobble:ot=.075,spin:wt=.5,colors:xt=["#f3e8d2","#ece0c8"],cut:kt="puff",day:k=1,night:It=0}={}){const pt=Math.max(1,N.length*Y),Ut=I(sr(kt),pt,{map:kt==="puff"?hM():null}),j=new Float32Array(pt*2);return nt({day:k,night:It,mesh:Ut,reset(Xt){O(Ut,pt,xt,Xt);for(let vt=0;vt<pt;vt++)j[vt*2]=Xt(),j[vt*2+1]=Dn(.85,1.15,Xt())},update(){let Xt=0;if(R(this)>.01)for(let vt=0;vt<N.length;vt++){const Ft=N[vt];if(Array.isArray(Ft))A.set(Ft[0],Ft[1],Ft[2]);else if(Ft.object.updateWorldMatrix(!0,!1),A.set(...Ft.offset||[0,0,0]).applyMatrix4(Ft.object.matrixWorld),X.set(0,1,0).transformDirection(Ft.object.matrixWorld),X.y<.85)continue;for(let w=0;w<Y;w++){const b=vt*Y+w,$=(D/K+j[b*2]+w/Y)%1,ht=$*K;_.set(A.x+c*bt*o*ht+Math.sin(ht*1.9+w)*ot*o,A.y+ct*o*ht,A.z+f*bt*o*ht+Math.cos(ht*1.4+w)*ot*o);const St=Dn(q[0],q[1],$)*o*j[b*2+1]*oc(0,.12,$)*(1-oc(.72,1,$))*R(this);y.copy(t.quaternion).multiply(H.setFromAxisAngle(et,wt*ht+b*2.1)),S.setScalar(St),Ut.setMatrixAt(Xt++,g.compose(_,y,S))}}Ut.count=Xt,Ut.instanceMatrix.needsUpdate=!0}})}function Ht({count:N=7,size:Y=[5.5,7.5],y:K=.8,alpha:ct=.1,drift:q=.25,color:bt="#e8ece6",day:ot=1,night:wt=1.25}={}){const xt=Au(.5),kt=[],k=[];for(let It=0;It<N;It++){const pt=new Bp(new md({map:xt,color:bt,transparent:!0,opacity:ct,depthWrite:!1}));m.add(pt),kt.push(pt),k.push(K*o)}return nt({day:ot,night:wt,reset(It){for(let pt=0;pt<kt.length;pt++){const Ut=kt[pt],j=d.x+(It()-.5)*u,Xt=d.z+(It()-.5)*h;k[pt]=K*o*Dn(.8,1.2,It()),Ut.position.set(j,F(j,Xt)+k[pt],Xt);const vt=wi(It,Y)*o;Ut.scale.set(vt,vt*.45,1)}},update(It){const pt=R(this);for(let Ut=0;Ut<kt.length;Ut++){const j=kt[Ut];j.position.x=Tr(j.position.x+c*q*o*It,d.x,u),j.position.z=Tr(j.position.z+f*q*o*It,d.z,h),j.position.y=F(j.position.x,j.position.z)+k[Ut],j.material.opacity=ct*pt}}})}function Bt({count:N=4,size:Y=[13,22],alpha:K=.15,speed:ct=.57,color:q="#0b0a1c",day:bt=1,night:ot=0}={}){const wt=Au(.62,!0),xt=[];for(let kt=0;kt<N;kt++){const k=new wn(new xi(1,1),new Qc({color:q,alphaMap:wt,transparent:!0,opacity:K,depthWrite:!1}));k.rotation.x=-Math.PI/2,k.renderOrder=-1,m.add(k),xt.push(k)}return nt({day:bt,night:ot,reset(kt){for(const k of xt){const It=d.x+(kt()-.5)*u*1.5,pt=d.z+(kt()-.5)*h*1.5;k.position.set(It,F(It,pt)+.04*o,pt);const Ut=wi(kt,Y)*o;k.scale.set(Ut,Ut*Dn(.55,.8,kt()),1),k.rotation.z=kt()*3}},update(kt){const k=R(this);for(const It of xt)It.position.x=Tr(It.position.x+c*ct*o*kt,d.x,u*1.5),It.position.z=Tr(It.position.z+f*ct*o*kt,d.z,h*1.5),It.position.y=F(It.position.x,It.position.z)+.04*o,It.material.opacity=K*k,It.visible=k>.01}})}function Kt({capacity:N=96,cut:Y="confetti",colors:K=["#e6b24c","#d81d4a","#f6efe3"],size:ct=[.11,.18],gravity:q=1.6,drag:bt=1.75,glow:ot=0}={}){const wt=Math.max(1,Math.floor(N)||1),xt=I(sr(Y),wt,{glow:ot});for(let Ut=0;Ut<wt;Ut++)xt.setColorAt(Ut,v.set(K[Ut%K.length]).multiplyScalar(ot||1));xt.instanceColor&&(xt.instanceColor.needsUpdate=!0),xt.count=0;const kt=Array.from({length:wt},()=>({on:!1,age:0,life:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,ax:0,ay:0,az:0,s0:1,ph:0,col:new Te}));let k=0,It=Ao(n*3571+19);const pt=nt({reset(Ut){It=Ut,k=0;for(const j of kt)j.on=!1;xt.count=0},update(Ut){const j=Math.exp(-bt*Ut);let Xt=0;for(const vt of kt){if(!vt.on)continue;if(vt.age+=Ut,vt.age>=vt.life){vt.on=!1;continue}const Ft=vt.age/vt.life;vt.vx*=j,vt.vz*=j,vt.vy-=q*o*Ut,vt.x+=(vt.vx+Math.sin(vt.age*7.5+vt.ph)*.14*o)*Ut,vt.y+=vt.vy*Ut,vt.z+=vt.vz*Ut;const w=F(vt.x,vt.z)+.04*o;vt.y<w&&(vt.y=w,vt.vy*=-.15,vt.vx*=.6,vt.vz*=.6),vt.ax+=vt.rx*Ut,vt.ay+=vt.ry*Ut,vt.az+=vt.rz*Ut;const b=Ft<.1?Ft/.1:1,$=Ft>.62?Math.max(0,1-((Ft-.62)/.38)**2):1;_.set(vt.x,vt.y,vt.z),E.set(vt.ax,vt.ay,vt.az),y.setFromEuler(E),S.setScalar(Math.max(.001,vt.s0*b*$)),xt.setMatrixAt(Xt,g.compose(_,y,S)),xt.setColorAt(Xt,vt.col),Xt++}xt.count=Xt,Xt>0&&(xt.instanceMatrix.needsUpdate=!0,xt.instanceColor&&(xt.instanceColor.needsUpdate=!0))}});return pt.spawn=(Ut,{count:j=20,colors:Xt=K,speed:vt=[1.2,2.2],upBoost:Ft=1,scale:w=1,life:b=[1,1.8],spreadZ:$=1}={})=>{const ht=Array.isArray(Ut)?Ut:[Ut.x,Ut.y,Ut.z];for(let St=0;St<j;St++){const Dt=kt[k++%wt],mt=It(),ft=It(),Pt=It(),z=St/Math.max(1,j)*Math.PI*2+(mt-.5)*.45,P=wi(It,vt)*o;Dt.on=!0,Dt.age=0,Dt.life=wi(It,b),Dt.x=ht[0]+Math.cos(z)*.1*o,Dt.y=ht[1]+(ft-.3)*.15*o,Dt.z=ht[2]+Math.sin(z)*.1*o,Dt.vx=Math.cos(z)*P,Dt.vz=Math.sin(z)*P*.72*$+($>1?.5*o*Pt:0),Dt.vy=P*(.55+.65*mt)*Ft,Dt.rx=(mt-.5)*8.5,Dt.ry=(ft-.5)*10.5,Dt.rz=(Pt-.5)*8,Dt.ax=mt*6.28,Dt.ay=ft*6.28,Dt.az=Pt*6.28,Dt.s0=wi(It,ct)*o*w,Dt.ph=Pt*6.28,Dt.col.set(Xt[St%Xt.length]).multiplyScalar(ot||1)}},pt}function ce(N,{behaviour:Y="graze",home:K=null,roam:ct=1.2,speed:q=.7,run:bt=4.5,walk:ot=null,hero:wt=null,card:xt=N,notice:kt=2.2,scatter:k=1.25,hop:It=.03,rock:pt=.06,step:Ut=.28,solid:j=0}={}){const Xt=K?new W(K[0],N.position.y,K[1]):N.position.clone(),vt=Math.abs(xt.scale.x)||1,Ft=ot&&j>0?{x:Xt.x,z:Xt.z,r:j*o,base:-1/0,top:1/0}:null;Ft&&ot.solids.push(Ft);const w={mode:"idle",t:0,tx:Xt.x,tz:Xt.z,sp:q,face:1,flip:1,ph:0,ang:0};return nt({reset(b){this.r=b,N.position.copy(Xt),Ft&&(Ft.x=Xt.x,Ft.z=Xt.z),w.mode="idle",w.t=b()*3,w.face=w.flip=1,w.ph=0,w.ang=b()*6.28,xt.scale.x=vt},update(b){const $=this.r,ht=N.position,St=wt?Math.hypot(wt.x-ht.x,wt.z-ht.z)/o:1e9,Dt=Xt.y+(s?F(ht.x,ht.z)-F(Xt.x,Xt.z):0),mt=(G,J,Mt,tt)=>{w.tx=G,w.tz=J,w.sp=Mt,w.mode=tt},ft=(G,J)=>{const Mt=ht.x-wt.x,tt=ht.z-wt.z,it=Math.hypot(Mt,tt)||1;mt(ht.x+Mt/it*G*o,ht.z+tt/it*G*o,J,"flee")},Pt=()=>{wt&&(w.face=Math.sign((wt.x-ht.x)*te.x+(wt.z-ht.z)*te.z)||w.face)};if(Y==="float"){w.ang+=q*o/Math.max(.3*o,ct*o)*b;const G=ct*o*(.75+.25*Math.sin(D*.23+Xt.x)),J=Xt.x+Math.cos(w.ang)*G,Mt=Xt.z+Math.sin(w.ang)*G*.6;w.face=Math.sign((J-ht.x)*te.x+(Mt-ht.z)*te.z)||w.face,ht.x=J,ht.z=Mt,ht.y=Dt+.01*o*Math.sin(D*1.3+Xt.z)}else{if(w.t-=b,Y==="perch")w.t<=0&&(w.face=-w.face,w.t=Dn(4,9,$()));else if(w.mode==="idle"||w.mode==="watch"){if(wt&&Y==="shy"&&St<kt*1.2)w.mode!=="freeze"&&(w.mode="freeze",w.t=.4,Pt());else if(wt&&Y==="peck"&&St<k)ft(Dn(1,1.5,$()),bt*.6);else if(wt&&Y==="graze"&&St<kt)w.mode="watch",Pt(),w.t=Math.max(w.t,.6);else if(w.t<=0){const J=Y==="peck"?Dn(.3,.8,$())*o:Dn(.3,1,$())*ct*o,Mt=$()*6.28;let tt=ht.x+Math.cos(Mt)*J,it=ht.z+Math.sin(Mt)*J;Math.hypot(tt-Xt.x,it-Xt.z)>ct*o&&(tt=Xt.x+(tt-Xt.x)*.5,it=Xt.z+(it-Xt.z)*.5),mt(tt,it,Y==="peck"?q*1.4:Y==="graze"?q*.5:q,"walk")}}else w.mode==="freeze"&&w.t<=0&&ft(Dn(3,5,$()),bt);if(w.mode==="walk"||w.mode==="flee"){const J=w.tx-ht.x,Mt=w.tz-ht.z,tt=Math.hypot(J,Mt),it=Math.min(tt,w.sp*o*b);if(tt<.02*o)w.mode="idle",w.t=Y==="peck"?Dn(.3,1.2,$()):Y==="pet"?Dn(5,15,$()):Dn(2,6,$()),Y==="shy"&&wt&&(w.mode="watch",Pt(),w.t=Dn(4,8,$()));else{const dt=J/tt*it,Ct=Mt/tt*it;w.face=Math.sign(dt*te.x+Ct*te.z)||w.face;let yt=!1;if(ot){const $t=Ft?Ft.r:0;Ft&&(Ft.r=0),yt=!!ot.why(ht.x+dt,ht.z+Ct,Dt,!1),Ft&&(Ft.r=$t)}yt?(w.mode="idle",w.t=.5):(ht.x+=dt,ht.z+=Ct),w.ph+=it/(Ut*o)*Math.PI}}const G=w.mode==="walk"||w.mode==="flee";ht.y=Dt+(G?It*o*Math.abs(Math.sin(w.ph)):0),xt.rotation.z=G?pt*Math.sin(w.ph):xt.rotation.z*.9}Ft&&(Ft.x=ht.x,Ft.z=ht.z);const z=w.face,P=1-Math.exp(-11*b);w.flip+=(z-w.flip)*P,Math.abs(w.flip)<.3&&(w.flip=z*.3),xt.scale.x=vt*w.flip}})}const te=new W(1,0,0);function ie(N,Y=null){Y&&d.copy(Y),te.set(1,0,0).applyQuaternion(t.quaternion).setY(0).normalize(),D+=N;for(const K of x)K.update(N)}function Q(N=null){N&&d.copy(N),D=0;for(const Y of x)Y.reset(Ao(Y.seed))}return{group:m,fallers:rt,motes:Rt,flyers:at,flock:Et,puffs:zt,mist:Ht,cloudShadows:Bt,bursts:Kt,critter:ce,update:ie,reset:Q,setNight(N){L=Math.min(1,Math.max(0,N))},get time(){return D}}}const M={meadow:["#b2cf72","#a5c668","#bdd47e","#9dbe62","#afcc6e","#c4d384","#a4c066","#b9d078"],wood:["#8fa452","#7f9a4b","#99ad5b","#86a050","#a1b462"],seam:"#5d6a34",wheat:["#dcba62","#d6ae55","#e2c473"],plough:["#b98d5a","#a97e4f"],pave:["#c8bcc2","#bdb2bc","#d0c6c6","#c3b6b4"],sand:"#e6d6a8",rim:"#efe3c4",water:"#2f93a8",waterDeep:"#1f6a8a",waterLight:"#4aaab8",foam:"#f4ecd8",ballast:"#9a8467",sleeper:"#6b3f26",rail:"#4a3024",map:"#eee7d8",mapInk:"#5b4636",ink:"#3a2416",cream:"#f4e7c8",creamB:"#f7eed8",red:"#c8402e",redDeep:"#9e2f24",tomato:"#d9533a",orange:"#e0843a",gold:"#e4ac3c",mustard:"#d9a52e",cobalt:"#2f4a9a",navy:"#24356e",sky:"#5d8fc8",teal:"#2f8a86",mint:"#7fbfa4",purple:"#6d4d8e",lilac:"#a68cc4",pink:"#e48aa0",rose:"#c9566e",leaf:"#3f7a3a",leafDark:"#2c5a2e",leafLight:"#6e9e48",olive:"#6f7f36",pine:"#2f5a3c",pineB:"#3c6b44",bark:"#6a4028",wood_:"#8a5234",timber:"#a8683a",stone:"#d6c8ae",stoneB:"#bfae92",slate:"#6a6f86",window:"#ffc45a",windowOff:"#c99a52",barn:"#c63a2c",barnDeep:"#8a2820",straw:"#e2b24c",skin:"#f3d6b4",hill:"#5f8d3e",hillB:"#7a9a46",mapLine:"#7a604a",mapFaint:"#b8a48c"},uM={key:"#ffcf98",keyIntensity:3.7,keyDir:[-.9,.36,.4],fill:"#b4bce0",fillIntensity:.72,fillDir:[.35,.55,1],sky:"#f4e8d0",ground:"#7a6a60",skyIntensity:.44,leak:"#8f5034",softness:.26,maxPenumbra:.9,shadowExtent:46,distance:150,mapSize:4096},dM={exposure:1.24,tint:[1,1,.99],saturation:.96,contrast:1.12,greenDesat:0,shadowLift:.035,haze:"#f2e2c2",hazeStart:70,hazeEnd:180,hazeAmount:.1,vignette:.07,vignetteColor:"#3a2210",focusBand:.26,ramp:.3,maxBlur:18,nearGain:1.6,depthWeight:.8,aoTint:"#5a3214",shadowTint:"#3a200c"},pM={dusk:{key:"#ffad8a",ki:3,dir:[-.88,.4,.4],fill:"#7466b0",fi:1.25,sky:"#a898d0",skyG:"#5a4a78",si:1,leak:"#6a4a8a",glow:1.15,lamp:6,post:{exposure:1,tint:[1.02,.97,1],saturation:1.04,haze:"#a88cc0",hazeStart:40,hazeEnd:140,hazeAmount:.28,vignette:.12,vignetteColor:"#1a1430",shadowTint:"#1e2050",greenDesat:.1}},night:{key:"#a8bcff",ki:.7,dir:[-.5,.85,.35],fill:"#5a6cc0",fi:.5,sky:"#24388a",skyG:"#12142a",si:.5,leak:"#26368a",wrap:.4,glow:2.4,lamp:6,post:{exposure:.78,tint:[.94,.98,1.06],saturation:.9,haze:"#0c1640",hazeStart:40,hazeEnd:150,hazeAmount:.55,vignette:.12,vignetteColor:"#0a0c24",shadowTint:"#141c48",shadowLift:.04,greenDesat:.1}}},mM=[[-66,15],[-46,17],[-30,17.5],[-14,16.5],[2,18.5],[18,20],[34,17],[50,9],[61,-4],[62,-19],[53,-31],[38,-38],[20,-41],[2,-43],[-12,-42.6],[-24,-42],[-36,-41.4],[-48,-40.6],[-62,-36],[-76,-24],[-82,-9],[-79,5]],Yo={x0:-42,x1:-18,h:5.2,ramp:13};function gM(){const i=new tl(mM.map(([d,g])=>new W(d,0,g)),!0,"centripetal",.5),t=3200,e=i.getSpacedPoints(t),n=i.getLength(),{x0:r,x1:a,h:s,ramp:o}=Yo,l=(d,g)=>{if(g>-30||d<r-o||d>a+o)return 0;const _=d<r?(d-(r-o))/o:d>a?(a+o-d)/o:1;return s*_*_*(3-2*_)};for(const d of e)d.y=l(d.x,d.z);const c=e.length-1,f=new W,u=(d,g={p:new W,t:new W,grade:0})=>{const _=(d%n+n)%n/n*c,y=Math.floor(_),S=_-y,E=e[y],T=e[Math.min(c,y+1)];return g.p.lerpVectors(E,T,S),g.t.subVectors(T,E),g.grade=g.t.y/Math.max(1e-6,Math.hypot(g.t.x,g.t.z)),g.t.y=0,g.t.normalize(),g},h=4,p=new Map;e.forEach((d,g)=>{const _=`${Math.floor(d.x/h)},${Math.floor(d.z/h)}`;p.has(_)||p.set(_,[]),p.get(_).push(g)});const m=(d,g)=>{const _=Math.floor(d/h),y=Math.floor(g/h);let S=1e9,E=0;for(let T=0;T<=6&&S>(T-1)*h;T++)for(let v=-T;v<=T;v++)for(let A=-T;A<=T;A++){if(Math.max(Math.abs(v),Math.abs(A))!==T)continue;const X=p.get(`${_+v},${y+A}`);if(X)for(const F of X){const L=e[F],D=Math.hypot(L.x-d,L.z-g);D<S&&(S=D,E=F)}}return{d:S,s:E/c*n}},x=(d,g)=>m(d,g).d;return f.set(0,0,0),{curve:i,pts:e,len:n,at:u,dist:x,nearest:m,yAt:l}}const De=gM(),xM=[[-26,-128],[-27,-100],[-30,-78],[-31,-60],[-30,-48],[-29.5,-36],[-30,-24],[-27,-8],[-22,4],[-21,14],[-22,24],[-26,36]],_M=new tl(xM.map(([i,t])=>new W(i,0,t)),!1,"centripetal"),hi=_M.getSpacedPoints(300).map(i=>[i.x,i.z]),fh=i=>3.4+Math.max(0,Math.min(1,(i+10)/40))*1.6+Math.sin(i*.19)*.35;function Ca(i,t){let e=1e9,n=0;for(let r=0;r<hi.length-1;r++){const[a,s]=hi[r],[o,l]=hi[r+1];if(Math.abs(s-t)>12&&Math.abs(l-t)>12)continue;const c=o-a,f=l-s,u=c*c+f*f,h=Math.max(0,Math.min(1,((i-a)*c+(t-s)*f)/u)),p=Math.hypot(a+c*h-i,s+f*h-t);p<e&&(e=p,n=s+f*h)}return e-fh(n)}const yn={x0:-86,x1:-36,z:25.5};function Oo(i){if(i>-1)return 1e9;if(i>=yn.x0&&i<=yn.x1)return yn.z;const t=Math.sin(i*.11)*1.6+Math.sin(i*.29+1)*.8;return i>-14?yn.z+12.6+(i+14)*2.3+t:i>yn.x1?yn.z+.5+(i-yn.x1)*.55+t:yn.z+1+(yn.x0-i)*.25+t}const bs=(i,t)=>t>Oo(i),Ru=(i,t)=>Math.sin(i*1+t)*.5+Math.sin(i*2.3+t*1.7)*.3+Math.sin(i*5.1+t*.4)*.2;function vM(){const i=[],t=[[-100,-80],[-50,-87],[0,-86],[36,-78],[50,-58],[47,-40],[43,-22],[47,-4],[44,16],[38,36],[20,54],[0,62],[-14,64],[-40,64],[-78,64],[-102,56],[-108,16],[-106,-40]],e=new tl(t.map(([n,r])=>new W(n,0,r)),!0,"centripetal").getSpacedPoints(520);return e.pop(),e.forEach((n,r)=>{const a=r/e.length*Math.PI*2*9;i.push([n.x+Ru(a,1)*2.2,n.z+Ru(a,3)*2.2])}),i}const ci=vM(),MM=(i,t,e)=>{let n=!1;for(let r=0,a=e.length-1;r<e.length;a=r++){const[s,o]=e[r],[l,c]=e[a];o>t!=c>t&&i<(l-s)*(t-o)/(c-o)+s&&(n=!n)}return n},$r=(i,t)=>!MM(i,t,ci);function Ra(i,t){let e=1e9;for(let n=0;n<ci.length;n+=2){const[r,a]=ci[n],s=(r-i)**2+(a-t)**2;s<e&&(e=s)}return Math.sqrt(e)*($r(i,t)?-1:1)}const Qd=[{pts:[[-64,22],[-62,4],[-60,-8],[-58,-20]],half:1.6},{pts:[[-80,-6],[-66,-4],[-52,-6],[-40,-10]],half:1.3},{pts:[[14,26],[16,10],[20,-2],[26,-14],[30,-24]],half:1}];function cc(i,t){let e=1e9;for(const n of Qd)for(let r=0;r<n.pts.length-1;r++){const[a,s]=n.pts[r],[o,l]=n.pts[r+1],c=o-a,f=l-s,u=c*c+f*f,h=Math.max(0,Math.min(1,((i-a)*c+(t-s)*f)/u));e=Math.min(e,Math.hypot(a+c*h-i,s+f*h-t)-n.half)}return e}const jd=(i,t)=>i>-92&&i<-36&&t>-28&&t<12&&!$r(i,t);function Er(i,t){return $r(i,t)?"map":bs(i,t)?"sea":Ca(i,t)<0?"river":t>19&&i<-34?"quay":jd(i,t)?"town":t<-50?"hills":t<-30?"wood":"farm"}const{shade:ds,mix:yM,rgba:cn}=Fs,al={x0:-116,x1:104,z0:-94,z1:76},Yr=48,Xr=(i,t,e=0)=>{let n=Math.imul(i|0,73856093)^Math.imul(t|0,19349663)^Math.imul(e|0,83492791);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},hc=(i,t,e)=>.5+.25*Math.sin(i*.07+e)*Math.sin(t*.09+e*1.7)+.15*Math.sin(i*.17-t*.11+e*2.3)+.1*Math.sin(i*.031+t*.043+e);function SM(i=1024,t=5){const e=document.createElement("canvas");e.width=e.height=i;const n=e.getContext("2d"),r=kn(t),a=i/Yr;n.fillStyle=M.map,n.fillRect(0,0,i,i);const s=f=>{for(const u of[-i,0,i])for(const h of[-i,0,i])n.save(),n.translate(u,h),f(),n.restore()};n.lineCap="round",n.lineJoin="round";const o=4.2*a,l=Math.round(i/o),c=[];for(let f=0;f<=l;f++){c[f]=[];for(let u=0;u<=l;u++)c[f][u]=[f*o+(f%l?(r()-.5)*o*.6:0),u*o+(u%l?(r()-.5)*o*.6:0)]}for(let f=0;f<l;f++)for(let u=0;u<l;u++)c[f][u]=c[f%l][u%l];n.strokeStyle=cn(M.mapFaint,.55),n.lineWidth=.07*a;for(let f=0;f<l;f++)for(let u=0;u<l;u++){const h=[c[f][u],c[(f+1)%(l+1)][u],c[(f+1)%(l+1)][(u+1)%(l+1)],c[f][(u+1)%(l+1)]],p=[h[0],[h[1][0]+(f+1===l,0),h[1][1]],h[2],h[3]];if(n.beginPath(),p.forEach(([m,x],d)=>d?n.lineTo(m,x):n.moveTo(m,x)),n.closePath(),n.stroke(),r()<.32){n.save(),n.clip(),n.strokeStyle=cn(M.mapLine,.32),n.lineWidth=.05*a;const m=r()*Math.PI;n.translate(f*o+o/2,u*o+o/2),n.rotate(m);for(let x=-o;x<o;x+=.42*a)n.beginPath(),n.moveTo(-o,x),n.lineTo(o,x),n.stroke();n.restore(),n.strokeStyle=cn(M.mapFaint,.55),n.lineWidth=.07*a}}for(let f=0;f<26;f++){const u=r()*i,h=r()*i,p=r();s(()=>{if(n.strokeStyle=cn(M.mapLine,.78),n.lineWidth=.06*a,n.fillStyle=cn(M.mapLine,.18),p<.45){const m=(1.6+r()*1.2)*a,x=m*(.7+r()*.4);n.beginPath(),n.rect(u-m/2,h-x,m,x),n.stroke(),n.beginPath(),n.moveTo(u-m*.62,h-x),n.lineTo(u,h-x-m*.55),n.lineTo(u+m*.62,h-x),n.closePath(),n.stroke(),n.save(),n.clip();for(let d=-m;d<m;d+=.16*a)n.beginPath(),n.moveTo(u+d,h-x),n.lineTo(u+d+m*.3,h-x-m*.6),n.stroke();n.restore();for(const d of[-.25,.25])n.strokeRect(u+d*m-.14*a,h-x*.7,.28*a,.32*a);n.strokeRect(u-.15*a,h-.5*a,.3*a,.5*a)}else if(p<.8)for(let m=0;m<3;m++){const x=u+(r()-.5)*2*a,d=h+(r()-.5)*2*a,g=(.6+r()*.5)*a;n.beginPath();for(let _=0;_<=24;_++){const y=_/24*Math.PI*2,S=g*(1+.1*Math.sin(y*7));_?n.lineTo(x+Math.cos(y)*S,d+Math.sin(y)*S):n.moveTo(x+Math.cos(y)*S,d+Math.sin(y)*S)}n.closePath(),n.stroke(),n.beginPath(),n.arc(x,d,g*.18,0,7),n.fill()}else{const m=(2+r()*4)*a,x=r()*6;for(let d=0;d<3;d++)n.beginPath(),n.arc(u,h,m+d*.5*a,x,x+1.6+r()),n.stroke()}})}n.fillStyle=cn(M.mapLine,.45);for(let f=0;f<5;f++){let u=r()*i,h=r()*i,p=r()*6;for(let m=0;m<70;m++){p+=(r()-.5)*.3,u+=Math.cos(p)*.35*a,h+=Math.sin(p)*.35*a;const x=(u%i+i)%i,d=(h%i+i)%i;n.beginPath(),n.arc(x,d,.06*a,0,7),n.fill()}}return e}async function bM({ppu:i=18,tile:t,tick:e,paperSheet:n}){const r=al,a=Math.round((r.x1-r.x0)*i),s=Math.round((r.z1-r.z0)*i),o=document.createElement("canvas");o.width=a,o.height=s;const l=o.getContext("2d",{willReadFrequently:!0}),c=D=>(D-r.x0)*i,f=D=>(D-r.z0)*i,u=D=>{l.beginPath(),D.forEach(([U,R],I)=>I?l.lineTo(c(U),f(R)):l.moveTo(c(U),f(R))),l.closePath()},h=kn(20);l.lineCap="round",l.lineJoin="round";const p=l.createPattern(t,"repeat"),m=Yr*i/t.width;p.setTransform(new DOMMatrix([m,0,0,m,c(Math.floor(r.x0/Yr)*Yr),f(Math.floor(r.z0/Yr)*Yr)])),l.fillStyle=p,l.fillRect(0,0,a,s),l.strokeStyle=cn(M.mapLine,.7),l.lineWidth=.08*i;for(const D of[-1,1])l.beginPath(),hi.forEach(([U,R],I)=>{const O=fh(R)*D;I?l.lineTo(c(U+O),f(R)):l.moveTo(c(U+O),f(R))}),l.stroke();await e();const x=3.3,d=(D,U)=>[D*x+(Xr(D,U,1)-.5)*x*.62,U*x+(Xr(D,U,2)-.5)*x*.62],g=Math.floor(r.x0/x)-1,_=Math.ceil(r.x1/x)+1,y=Math.floor(r.z0/x)-1,S=Math.ceil(r.z1/x)+1,E=M.meadow,T=M.wood;l.save(),u(ci),l.clip();for(let D=g;D<_;D++){for(let U=y;U<S;U++){const R=[d(D,U),d(D+1,U),d(D+1,U+1),d(D,U+1)],I=(R[0][0]+R[2][0])/2,O=(R[0][1]+R[2][1])/2,B=Er(I,O);if(B==="sea"||B==="river")continue;const H=Ra(I,O);if(H<5&&Xr(D,U,3)<.35*(1-H/5))continue;const et=Xr(D,U,4);let Z;B==="town"||B==="quay"?Z=M.pave[Math.floor(et*M.pave.length)]:B==="wood"||B==="hills"?Z=yM(T[Math.floor(et*T.length)],E[Math.floor(Xr(D,U,6)*E.length)],.35):Z=E[Math.floor(et*E.length)];const nt=hc(I,O,4.1);let rt=null;B==="farm"&&De.dist(I,O)>24&&nt>.72&&(rt=nt>.8?"wheat":"plough"),rt==="wheat"&&(Z=M.wheat[Math.floor(et*3)]),rt==="plough"&&(Z=M.plough[Math.floor(et*2)]);const Rt=.07,at=R.map(([Et,zt])=>[Et+(I-Et)*Rt/1.6,zt+(O-zt)*Rt/1.6]);if(l.fillStyle=ds(Z,-.34),u(R),l.fill(),l.fillStyle=Z,u(at),l.fill(),rt){l.save(),u(at),l.clip(),l.strokeStyle=cn(ds(Z,-.32),.55),l.lineWidth=.12*i;const Et=Math.floor(hc(I,O,9.3)*4)*.7;for(let zt=-3;zt<=3;zt+=.55)l.beginPath(),l.moveTo(c(I+Math.cos(Et)*-4-Math.sin(Et)*zt),f(O+Math.sin(Et)*-4+Math.cos(Et)*zt)),l.lineTo(c(I+Math.cos(Et)*4-Math.sin(Et)*zt),f(O+Math.sin(Et)*4+Math.cos(Et)*zt)),l.stroke();l.restore()}(B==="town"||B==="quay")&&(l.strokeStyle=cn(ds(Z,-.28),.6),l.lineWidth=.06*i,l.beginPath(),l.moveTo(c((at[0][0]+at[1][0])/2),f((at[0][1]+at[1][1])/2)),l.lineTo(c((at[3][0]+at[2][0])/2),f((at[3][1]+at[2][1])/2)),l.stroke()),l.strokeStyle=cn("#fff6dc",.42),l.lineWidth=.06*i,l.beginPath(),l.moveTo(c(at[3][0]),f(at[3][1])),l.lineTo(c(at[0][0]),f(at[0][1])),l.lineTo(c(at[1][0]),f(at[1][1])),l.stroke()}D%6===0&&await e()}for(let D=0;D<26e3;D++){const U=r.x0+h()*(r.x1-r.x0),R=r.z0+h()*(r.z1-r.z0);if(hc(U,R,2.2)<.62)continue;const I=Er(U,R);if(I!=="farm"&&I!=="wood"&&I!=="hills"||De.dist(U,R)<2.2)continue;const O=h();if(O<.7)l.strokeStyle=cn(O<.35?"#6f8a30":"#e8edb0",.7),l.lineWidth=.07*i,l.beginPath(),l.moveTo(c(U),f(R)),l.lineTo(c(U+(h()-.5)*.25),f(R-.3-h()*.2)),l.stroke();else{l.fillStyle=O<.85?"#f6ecd0":O<.93?"#d8573a":"#a688c8";for(let B=0;B<5;B++){const H=B/5*6.283;l.beginPath(),l.arc(c(U+Math.cos(H)*.1),f(R+Math.sin(H)*.1),.075*i,0,7),l.fill()}}D%4e3===0&&await e()}await e();for(const D of Qd){const U=Kd(D.pts).pts;l.strokeStyle=cn(ds(M.sand,-.25),.6),l.lineWidth=(D.half*2+.5)*i,l.beginPath(),U.forEach(([R,I],O)=>O?l.lineTo(c(R),f(I)):l.moveTo(c(R),f(I))),l.stroke(),l.strokeStyle=M.sand,l.lineWidth=D.half*2*i,l.stroke(),l.strokeStyle=cn("#fff4dc",.5),l.lineWidth=D.half*i,l.stroke()}const v=D=>{const U=[],R=[];for(let I=0;I<hi.length;I++){const[O,B]=hi[I],[H,et]=hi[Math.max(0,I-1)],[Z,nt]=hi[Math.min(hi.length-1,I+1)],rt=Z-H,Rt=nt-et,at=Math.hypot(rt,Rt)||1,Et=fh(B)*D;U.push([O-Rt/at*Et,B+rt/at*Et]),R.push([O+Rt/at*Et,B-rt/at*Et])}return[...U,...R.reverse()]},A=D=>{const U=[];for(let R=r.x0-2;R<=0;R+=.8)U.push([R,Math.min(r.z1+5,Oo(R)+D)]);return U.push([0,r.z1+5],[r.x0-2,r.z1+5]),U},X=(D,U,R=.12)=>{const I=D.map(([O,B],H)=>[O+(Xr(H,7,11)-.5)*R*2,B+(Xr(H,9,13)-.5)*R*2]);l.fillStyle=U,u(I),l.fill()};l.restore(),l.save(),u(ci),l.clip(),X(A(-.9),"#efe3c4",.18),X(v(1.28),"#efe3c4",.18),X(A(0),M.water),X(v(1),M.water),l.strokeStyle=cn(M.waterDeep,.5),l.lineWidth=.18*i;for(let D=1;D<=6;D++){l.beginPath();for(let U=r.x0;U<=0;U+=1){const R=Oo(U)+D*3.2+Math.sin(U*.13+D)*.6;U===r.x0?l.moveTo(c(U),f(R)):l.lineTo(c(U),f(R))}l.stroke()}l.fillStyle=cn(M.waterDeep,.35),X(A(9),cn(M.waterDeep,.35)),X(v(.45),cn(M.waterDeep,.3));const F=(D,U,R,I)=>{l.save(),l.translate(c(D),f(U)),l.rotate(I);const O=R*i;l.fillStyle=cn(M.waterDeep,.55),l.beginPath(),l.arc(O*.12,O*.12,O,Math.PI*1.1,Math.PI*1.9),l.arc(O*.12,O*.12+O*.35,O*.8,Math.PI*1.85,Math.PI*1.15,!0),l.fill(),l.fillStyle=M.foam,l.beginPath(),l.arc(0,0,O,Math.PI*1.1,Math.PI*1.9),l.arc(0,O*.35,O*.8,Math.PI*1.85,Math.PI*1.15,!0),l.fill(),l.restore()};for(let D=0;D<900;D++){const U=r.x0+h()*(r.x1-r.x0),R=r.z0+h()*(r.z1-r.z0);bs(U,R)&&R>Oo(U)+1.4?F(U,R,.32+h()*.2,(h()-.5)*.4):Ca(U,R)<-.9&&F(U,R,.22+h()*.1,(h()-.5)*.6+Math.PI/2*.2)}l.restore(),await e();const L=De.pts;l.save(),u(ci),l.clip(),l.strokeStyle=cn("#6a5440",.55),l.lineWidth=3.1*i,l.beginPath(),L.forEach((D,U)=>U?l.lineTo(c(D.x),f(D.z)):l.moveTo(c(D.x),f(D.z))),l.closePath(),l.stroke(),l.strokeStyle=M.ballast,l.lineWidth=2.7*i,l.stroke();for(let D=0;D<L.length*3;D++){const U=L[Math.floor(h()*L.length)],R=h()*6.283,I=h()*1.3;l.fillStyle=h()<.5?cn(ds(M.ballast,-.35),.6):cn("#f2e2c4",.5),l.beginPath(),l.arc(c(U.x+Math.cos(R)*I),f(U.z+Math.sin(R)*I),.06*i,0,7),l.fill()}l.restore(),l.save(),u(ci),l.rect(0,0,a,s),l.clip("evenodd"),l.strokeStyle=cn(M.mapLine,.8),l.lineWidth=.07*i;for(const D of[-1.35,1.35])l.beginPath(),L.forEach((U,R)=>{const I=De.at(R/(L.length-1)*De.len),O=U.x-I.t.z*D,B=U.z+I.t.x*D;R?l.lineTo(c(O),f(B)):l.moveTo(c(O),f(B))}),l.stroke();l.restore(),await e(),l.save(),l.strokeStyle=cn("#fbf3df",.85),l.lineWidth=.22*i,u(ci),l.stroke(),l.restore();for(let D=0;D<70;D++){const U=ci[Math.floor(h()*ci.length)],R=h()*6.283,I=(h()-.3)*6,O=U[0]+Math.cos(R)*I,B=U[1]+Math.sin(R)*I,H=1.2+h()*2.4,et=5+Math.floor(h()*3),Z=h()*6,nt=Array.from({length:et},(rt,Rt)=>{const at=Z+Rt/et*6.283,Et=H*(.7+h()*.5);return[O+Math.cos(at)*Et,B+Math.sin(at)*Et*.8]});l.fillStyle=cn("#6d5a44",.25),u(nt.map(([rt,Rt])=>[rt+.15,Rt+.2])),l.fill(),l.fillStyle=M.map,u(nt),l.fill(),l.save(),u(nt),l.clip(),l.strokeStyle=cn(M.mapLine,.45),l.lineWidth=.05*i;for(let rt=-H;rt<H;rt+=.38)l.beginPath(),l.moveTo(c(O-H),f(B+rt)),l.lineTo(c(O+H),f(B+rt+H*.3)),l.stroke();l.restore(),l.strokeStyle=cn("#fffaf0",.8),l.lineWidth=.05*i,u(nt),l.stroke()}return await e(),l.globalCompositeOperation="multiply",l.fillStyle=l.createPattern(n,"repeat"),l.fillRect(0,0,a,s),l.globalCompositeOperation="source-over",o}function wM(i,t,e,n,r){const a=al,s=new ii(n);s.colorSpace=pn,s.anisotropy=t.capabilities.getMaxAnisotropy();const o=qi({map:s,normalMap:e.normalMap.clone(),normalScale:.9});o.normalMap.repeat.set((a.x1-a.x0)/5,(a.z1-a.z0)/5),o.normalMap.needsUpdate=!0;const l=new wn(new xi(a.x1-a.x0,a.z1-a.z0),o);l.rotation.x=-Math.PI/2,l.position.set((a.x0+a.x1)/2,0,(a.z0+a.z1)/2),l.receiveShadow=!0,l.name="ground";const c=new ii(r);c.colorSpace=pn,c.wrapS=c.wrapT=Kr,c.anisotropy=s.anisotropy;const f=1200,u=f/Yr;c.repeat.set(u,u),c.offset.set(0,0);const h=qi({map:c,normalMap:e.normalMap.clone(),normalScale:.7});h.normalMap.repeat.set(f/5,f/5),h.normalMap.needsUpdate=!0;const p=new wn(new xi(f,f),h);return p.rotation.x=-Math.PI/2,p.position.set(0,-.03,0),p.receiveShadow=!0,p.name="ground-beyond",i.add(l,p),{sheet:l,beyond:p}}const{shade:Zt,mix:Gh,rgba:Kn,fillLeaf:za,fillLimb:Cu,scallopTiles:TM}=Fs,je=Math.PI*2;function Ln(i,t,e,n,r=6,a=M.cream,s=M.gold,o=null){i.fillStyle=a;for(let l=0;l<r;l++){const c=l/r*je+.2;i.beginPath(),i.ellipse(t+Math.cos(c)*n*.55,e+Math.sin(c)*n*.55,n*.46,n*.32,c,0,je),i.fill()}o&&(i.fillStyle=o,i.beginPath(),i.arc(t,e,n*.42,0,je),i.fill()),s&&(i.fillStyle=s,i.beginPath(),i.arc(t,e,n*.28,0,je),i.fill())}function $o(i,t,e,n,r=M.red,a=M.leaf){i.fillStyle=a,i.fillRect(t-n*.06,e,n*.12,n*.62),za(i,t-n*.2,e+n*.25,n*.42,Math.PI*.78,.4),za(i,t+n*.2,e+n*.25,n*.42,Math.PI*.22,.4),i.fillStyle=r,i.beginPath(),i.moveTo(t-n*.3,e+n*.95),i.quadraticCurveTo(t-n*.3,e+n*.52,t,e+n*.52),i.quadraticCurveTo(t+n*.3,e+n*.52,t+n*.3,e+n*.95),i.lineTo(t+n*.15,e+n*.8),i.lineTo(t,e+n*1),i.lineTo(t-n*.15,e+n*.8),i.closePath(),i.fill()}function Va(i,t,e,n){i.beginPath(),i.moveTo(t,e-n*.5),i.bezierCurveTo(t-n*.9,e+n*.05,t-n*.45,e+n*.65,t,e+n*.25),i.bezierCurveTo(t+n*.45,e+n*.65,t+n*.9,e+n*.05,t,e-n*.5),i.fill()}function EM(i,t,e,n,r,a){const s=(e-t)/a;i.beginPath(),i.moveTo(t,n);for(let o=0;o<a;o++)i.lineTo(t+(o+.5)*s,n+r),i.lineTo(t+(o+1)*s,n);i.lineTo(e,n-r*.45),i.lineTo(t,n-r*.45),i.closePath(),i.fill()}function AM(i,t,e,n,r){const a=Math.max(2,Math.round((e-t)/(2*r))),s=(e-t)/a;i.beginPath(),i.moveTo(t,n+r*.4);for(let o=0;o<a;o++)i.arc(t+(o+.5)*s,n,s/2,Math.PI,0,!0);i.lineTo(e,n+r*.4),i.closePath(),i.fill()}const RM=(i,t,e,n,r,a)=>{for(let s=t+a/2;s<e;s+=a)i.beginPath(),i.arc(s,n,r,0,je),i.fill()},Ri=(i,t,e,n,r,a)=>{i.beginPath(),i.roundRect?i.roundRect(t,e,n,r,a):i.rect(t,e,n,r),i.fill()};function sl(i,t,e,n,r,{frame:a=M.cream,pane:s=M.window,shutter:o=null,box:l=null,arch:c=!1,face:f=null}={}){const u=n*.14;i.layer(h=>{o&&(h.fillStyle=o,Ri(h,t-n/2-u-n*.42,e-u,n*.4,r+2*u,n*.06),Ri(h,t+n/2+u+n*.02,e-u,n*.4,r+2*u,n*.06)),h.fillStyle=a,c?(h.beginPath(),h.moveTo(t-n/2-u,e-u),h.lineTo(t-n/2-u,e+r-n/2),h.arc(t,e+r-n/2,n/2+u,Math.PI,0,!0),h.lineTo(t+n/2+u,e-u),h.closePath(),h.fill()):Ri(h,t-n/2-u,e-u,n+2*u,r+2*u,u*.6)},a,{lip:.8,depth:.7}),i.draw(h=>{const p=h.createLinearGradient(t,e,t,e+r);p.addColorStop(0,Gh(s,"#fff2c0",.4)),p.addColorStop(1,s),h.fillStyle=p,c?(h.beginPath(),h.moveTo(t-n/2,e),h.lineTo(t-n/2,e+r-n/2),h.arc(t,e+r-n/2,n/2,Math.PI,0,!0),h.lineTo(t+n/2,e),h.closePath(),h.fill()):h.fillRect(t-n/2,e,n,r),f&&f(h,t,e,n,r),h.fillStyle=Zt(a,-.45),h.fillRect(t-u*.25,e,u*.5,r),h.fillRect(t-n/2,e+r*.5-u*.25,n,u*.5)}),i.glow(h=>{c?(h.beginPath(),h.moveTo(t-n/2,e),h.lineTo(t-n/2,e+r-n/2),h.arc(t,e+r-n/2,n/2,Math.PI,0,!0),h.lineTo(t+n/2,e),h.closePath(),h.fill()):h.fillRect(t-n/2,e,n,r)}),l&&i.layer(h=>{h.fillStyle=l,Ri(h,t-n/2-u*1.4,e-u-r*.2,n+u*2.8,r*.18,u*.3);for(let p=0;p<3;p++)Ln(h,t-n*.36+p*n*.36,e-u+r*.02,n*.17,5,p%2?M.pink:M.red,M.gold)},l,{lip:.7,depth:.6})}function CM(i,t,e,n,r=M.cobalt){i.layer(a=>{a.beginPath(),a.moveTo(t-e/2,-.1),a.lineTo(t-e/2,n-e/2),a.arc(t,n-e/2,e/2,Math.PI,0,!0),a.lineTo(t+e/2,-.1),a.closePath(),a.fill()},r,{rim:.9,lip:.7,depth:.8}),i.draw(a=>{a.fillStyle=Kn(Zt(r,-.5),.6);for(const s of[-.22,.22])a.fillRect(t+s*e-e*.02,0,e*.04,n-e*.4);a.fillStyle=M.cream,Va(a,t,n*.62,e*.28),a.fillStyle=M.gold,a.beginPath(),a.arc(t+e*.3,n*.38,e*.06,0,je),a.fill()})}function PM(i,t,e,n,r,a,s){i.layer(o=>{o.fillStyle=a,Ri(o,t-n/2,e,n,r,Math.min(n,r)*.2)},a,{lip:.8,depth:.7}),i.layer(o=>{Ln(o,t,e+r*.58,Math.min(n,r)*.3,7,s[0],s[1],s[2]),$o(o,t-n*.3,e+r*.1,r*.42,s[1],M.leaf),$o(o,t+n*.3,e+r*.1,r*.42,s[1],M.leaf)},s[0],{lip:.7,depth:.55})}function Pu(i){return t=>{const{box:e,r:n}=t,r=e.w,a=e.h,s=(e.x0+e.x1)/2;t.gradient(Zt(i.wall,.07),Zt(i.wall,-.08),.5),t.felt(.8),t.draw(p=>{p.fillStyle=Kn(Zt(i.wall,.22),.35);const m=Math.max(.5,r/9);for(let x=e.y0+m;x<e.y1;x+=m)for(let d=e.x0+x/m%2*m/2;d<e.x1;d+=m)p.beginPath(),p.moveTo(d,x-m*.16),p.lineTo(d+m*.12,x),p.lineTo(d,x+m*.16),p.lineTo(d-m*.12,x),p.fill()}),t.layer(p=>p.fillRect(e.x0-1,e.y0-1,r+2,a*.09+1),Zt(i.wall,-.3),{lip:.8,depth:.8}),i.band!==!1&&t.layer(p=>{p.fillStyle=i.trim,EM(p,e.x0-.1,e.x1+.1,e.y1-a*.06,a*.035,Math.round(r/.45))},i.trim,{lip:.6,depth:.6});const o=i.floors||1,l=i.cols||2,c=a*.86/o,f=Math.min(r/l*.42,c*.42),u=f*1.3,h=i.doorAt==null?null:e.x0+r*i.doorAt;for(let p=0;p<o;p++)for(let m=0;m<l;m++){const x=e.x0+r*(m+.5)/l,d=e.y0+a*.12+p*c+(c-u)*.42;p===0&&h!=null&&Math.abs(x-h)<r/l*.6||sl(t,x,d,f,u,{frame:M.cream,shutter:i.shutter,box:p===0||n()<.4?i.box||Zt(i.shutter||i.trim,-.15):null,arch:!!i.arch})}h!=null&&CM(t,h,Math.min(r*.22,c*.5),c*.72,i.door||M.cobalt),i.panel&&o>1&&PM(t,s,e.y0+a*.12+c-c*.12,r*.3,c*.2,i.trim,[M.cream,M.red,M.gold]),t.innerShade(Zt(i.wall,-.6),{alpha:.28,blurPx:10})}}function Lu(i,t){return e=>{const{box:n}=e,r=n.w,a=(n.x0+n.x1)/2;e.gradient(Zt(i.wall,.04),Zt(i.wall,-.12),.5),e.felt(.8),e.layer(c=>c.fillRect(n.x0-1,n.y0-1,r+2,t*.1+1),Zt(i.wall,-.3),{lip:.8,depth:.8}),e.layer(c=>{c.fillStyle=i.trim,c.fillRect(n.x0-1,t-.12,r+2,.24)},i.trim,{lip:.6,depth:.6});const s=Math.min(r*.2,t*.24),o=r>3.4?2:1;for(let c=0;c<o;c++)sl(e,n.x0+r*(c+.5)/o,t*.36,s,s*1.25,{frame:M.cream,shutter:i.shutter});const l=n.y1-t;l>.6&&e.layer(c=>Ln(c,a,t+l*.38,Math.min(l*.3,r*.18),8,i.accent||M.red,M.gold,M.cream),i.accent||M.red,{lip:.7,depth:.6}),e.innerShade(Zt(i.wall,-.6),{alpha:.3,blurPx:10})}}function Ro(i,t=5){return e=>{const{box:n}=e;e.gradient(Zt(i,.06),Zt(i,-.12),0),e.felt(.7),TM(e,n,{color:i,rows:t}),e.layer(r=>r.fillRect(n.x0-1,n.y1-n.h*.07,n.w+2,n.h*.07+1),Zt(i,-.35),{rim:.8}),e.innerShade(Zt(i,-.6),{alpha:.22,blurPx:8})}}function LM(i){return t=>{const{box:e,r:n}=t,r=Math.max(4,Math.round(e.w/.55)),a=e.w/r;t.fill(Zt(i,-.35)),t.layer(s=>{for(let o=0;o<r;o++)s.fillStyle=Zt(i,(n()-.5)*.18),Ri(s,e.x0+o*a+a*.06,e.y0-.2,a*.88,e.h+.4,a*.2)},i,{lip:.8,depth:.7}),t.draw(s=>{s.fillStyle=Kn(Zt(i,-.45),.5);for(let o=0;o<r;o++)for(let l=0;l<2;l++)s.fillRect(e.x0+o*a+a*(.3+l*.35),e.y0+e.h*(.1+n()*.6),a*.06,e.h*.25)}),t.innerShade(Zt(i,-.6),{alpha:.3,blurPx:8})}}function IM(i){return t=>{const{box:e}=t,n=e.w,r=(e.x0+e.x1)/2,a=M.barn;t.gradient(Zt(a,.06),Zt(a,-.1),.5),t.felt(.8),t.draw(c=>{c.fillStyle=Kn(Zt(a,-.35),.55);for(let f=e.x0+.35;f<e.x1;f+=.42)c.fillRect(f,e.y0,.05,i)});const s=n*.46,o=i*.78;t.layer(c=>{c.fillStyle=M.creamB,c.fillRect(r-s/2-.16,0,s+.32,o+.16)},M.creamB,{lip:.8}),t.layer(c=>{c.fillStyle=M.barnDeep,c.fillRect(r-s/2,0,s/2-.05,o),c.fillRect(r+.05,0,s/2-.05,o)},M.barnDeep,{lip:.5,depth:.6}),t.layer(c=>{c.fillStyle=M.creamB;for(const f of[-1,1]){const u=r+(f<0?-s/2:.05),h=u+s/2-.05,p=.16;c.beginPath(),c.moveTo(u,0),c.lineTo(u+p,0),c.lineTo(h,o-p),c.lineTo(h,o),c.lineTo(h-p,o),c.lineTo(u,p),c.closePath(),c.fill(),c.beginPath(),c.moveTo(h,0),c.lineTo(h-p,0),c.lineTo(u,o-p),c.lineTo(u,o),c.lineTo(u+p,o),c.lineTo(h,p),c.closePath(),c.fill()}},M.creamB,{lip:.6,depth:.55});const l=e.y1-i;l>.5&&(t.layer(c=>{c.fillStyle=M.creamB,c.beginPath(),c.moveTo(e.x0+n*.1,i+.15),c.lineTo(r,e.y1-l*.12),c.lineTo(e.x1-n*.1,i+.15),c.closePath(),c.fill()},M.creamB,{lip:.8}),t.layer(c=>Ln(c,r,i+l*.42,l*.26,8,M.red,M.gold,M.cream),M.red,{lip:.7,depth:.6}),t.layer(c=>{$o(c,r-n*.22,i+.3,l*.38,M.cobalt,M.leaf),$o(c,r+n*.22,i+.3,l*.38,M.cobalt,M.leaf)},M.leaf,{lip:.6,depth:.5})),t.innerShade(Zt(a,-.6),{alpha:.3,blurPx:10})}}function DM(i){return t=>{const{box:e}=t,n=e.w,r=e.h,a=(e.x0+e.x1)/2,s=i%2?M.sky:Zt(M.sky,-.08);t.gradient(Zt(s,.08),Zt(s,-.08),.5),t.felt(.8);const o=Math.round(r/1.1);t.layer(l=>{l.fillStyle=M.cream;for(let c=1;c<o;c++)l.fillRect(e.x0-1,e.y0+c*r/o-.07,n+2,.14)},M.cream,{lip:.5,depth:.5}),t.layer(l=>{for(let c=0;c<o;c++){const f=e.y0+(c+.5)*r/o;l.fillStyle=M.cream,l.beginPath(),l.moveTo(a,f-.4),l.lineTo(a+n*.32,f),l.lineTo(a,f+.4),l.lineTo(a-n*.32,f),l.closePath(),l.fill()}},M.cream,{lip:.6,depth:.6}),t.layer(l=>{for(let c=0;c<o;c++){const f=e.y0+(c+.5)*r/o;Ln(l,a,f,.24,6,c%2?M.gold:M.red,M.cobalt)}},M.gold,{lip:.6,depth:.5}),t.innerShade(Zt(s,-.6),{alpha:.25,blurPx:8})}}function NM(){return i=>{const{box:t}=i;i.gradient(Zt(M.cream,.04),Zt(M.cream,-.12),0),i.felt(.7),i.draw(e=>{e.fillStyle=Kn(M.stoneB,.8);for(let n=1;n<4;n++)e.fillRect(t.x0-1,t.y0+t.h*n/4,t.w+2,.06)}),i.innerShade(Zt(M.cream,-.6),{alpha:.3,blurPx:8})}}function UM(){return i=>{const{box:t}=i,e=t.w,n=t.h,r=(t.x0+t.x1)/2;i.gradient(Zt(M.creamB,.04),Zt(M.creamB,-.1),.5),i.felt(.9),i.layer(a=>{a.fillStyle=M.timber;for(const s of[n*.32,n*.66])a.fillRect(t.x0-1,t.y0+s,e+2,.18)},M.timber,{lip:.6,depth:.6}),i.layer(a=>{for(const s of[n*.16,n*.49,n*.82])a.fillStyle=M.timber,Va(a,r,t.y0+s,.5)},M.timber,{lip:.6,depth:.5}),i.layer(a=>{a.beginPath(),a.moveTo(r-e*.17,0),a.lineTo(r-e*.17,n*.2),a.arc(r,n*.2,e*.17,Math.PI,0,!0),a.lineTo(r+e*.17,0),a.closePath(),a.fill()},M.barn,{rim:.8,lip:.6}),i.innerShade(Zt(M.creamB,-.6),{alpha:.3,blurPx:10})}}function FM(){return i=>{const{box:t}=i;i.fill(M.cream),i.felt(.6),i.draw(e=>{e.strokeStyle=M.timber,e.lineWidth=.09;for(let n=0;n<4;n++){e.save(),e.rotate(n*Math.PI/2+Math.PI/4);for(let r=.9;r<4.4;r+=.55)e.beginPath(),e.moveTo(r,-.42),e.lineTo(r,.42),e.stroke();e.lineWidth=.14,e.beginPath(),e.moveTo(.3,0),e.lineTo(4.5,0),e.stroke(),e.lineWidth=.09,e.restore()}}),i.layer(e=>Ln(e,0,0,.85,8,M.red,M.gold,M.cream),M.red,{lip:.8}),i.innerShade(Zt(M.cream,-.6),{alpha:.2,blurPx:6})}}function OM({leaf:i=M.leaf,fruit:t=M.red,bloom:e=null,trunk:n=M.bark,kind:r="fruit"}={}){return a=>{const{box:s,r:o}=a,l=(s.x0+s.x1)/2,c=s.y0+s.h*.26,f=s.w/2,u=(s.y1-c)/2,h=c+u;a.gradient(Zt(i,.14),Zt(i,-.12),.6),a.felt(1),a.layer(y=>{y.fillStyle=Zt(i,.12);const S=9;y.beginPath();for(let E=0;E<=60;E++){const T=E/60*je,v=1+.08*Math.cos(T*S),A=l+Math.cos(T)*f*.74*v,X=h+Math.sin(T)*u*.74*v;E?y.lineTo(A,X):y.moveTo(A,X)}y.closePath(),y.fill()},Zt(i,.12),{lip:.8,rim:.6});const p=s.w*.15,m=c+u*.25,x=[];a.layer(y=>{Cu(y,l,s.y0-.2,l,(s.y0+m)/2,l,m,p,p*.55);for(let S=0;S<5;S++){const E=(S/4-.5)*2+(o()-.5)*.2,T=l+Math.sin(E)*f*.66,v=m+Math.cos(E)*u*1.25;Cu(y,l,m,l+(T-l)*.3,m+(v-m)*.7,T,v,p*.34,p*.1),x.push([T,v,Math.atan2(v-m,T-l)])}},n,{lip:.8});const d=s.w*.15,g=x.map(([y,S,E])=>({x:y,y:S,a:E}));for(let y=0;g.length<18&&y<500;y++){const S=o()*je,E=Math.sqrt(o())*.84,T=l+Math.cos(S)*f*E,v=h+Math.sin(S)*u*E;Math.abs(T-l)<p*.7&&v<m+u*.2||g.some(A=>Math.hypot(A.x-T,A.y-v)<d*.85)||g.push({x:T,y:v,a:o()*je})}const _=[Zt(i,-.25),Gh(i,M.olive,.5),Zt(i,.28)];a.layer(y=>g.forEach((S,E)=>{y.fillStyle=_[E%3],za(y,S.x,S.y,d*(.85+o()*.3),S.a,.42)}),_[0],{lip:.7,depth:.8}),r==="blossom"?a.layer(y=>g.forEach((S,E)=>{E%2||Ln(y,S.x+d*.3,S.y+d*.2,d*.5,5,e||M.pink,M.cream)}),e||M.pink,{lip:.7,depth:.6}):a.layer(y=>g.forEach((S,E)=>{E%2!==0&&(y.fillStyle=t,y.beginPath(),y.arc(S.x+d*.25,S.y-d*.2,d*.27,0,je),y.fill())}),t,{lip:.9,depth:.7}),a.draw(y=>{y.fillStyle=Kn("#fff4d0",.75),g.forEach((S,E)=>{E%2===0||r==="blossom"||(y.beginPath(),y.arc(S.x+d*.17,S.y-d*.12,d*.07,0,je),y.fill())})}),a.innerShade(Zt(i,-.65),{alpha:.28,blurPx:12})}}function zM({leaf:i=M.pine,flower:t=M.cream,accent:e=M.pink,tiers:n=4}={}){return r=>{const{box:a,r:s}=r,o=(a.x0+a.x1)/2,l=a.h,c=a.w;r.fill(Zt(i,-.18)),r.felt(1),r.layer(f=>f.fillRect(o-c*.07,a.y0-.2,c*.14,l*.22),M.bark,{lip:.6});for(let f=0;f<n;f++){const u=a.y0+l*(.12+f*.2),h=Math.min(a.y1+.1,u+l*.42),p=c*.5*(1-f*.2),m=Math.max(3,Math.round(p*2/.55)),x=p*2.1/m,d=x*.3;r.layer(g=>{g.beginPath(),g.moveTo(o-p*1.05,u+d);for(let _=0;_<m;_++){const y=o-p*1.05+_*x;g.quadraticCurveTo(y+x/2,u-d*1.4,y+x,u+d)}g.lineTo(o,h),g.closePath(),g.fill()},f%2?i:Zt(i,.08),{rim:1,lip:.7,depth:.9}),r.draw(g=>{const _=Math.max(1,Math.round(p/.75));for(let y=0;y<_;y++){const S=_===1?0:(y/(_-1)-.5)*1.1,E=o+S*p,T=u+(h-u)*(.22+s()*.12);g.fillStyle=Kn(Gh(i,M.cream,.5),.9),za(g,E-.12,T-.05,.34,Math.PI*.75,.35),za(g,E+.12,T-.05,.34,Math.PI*.25,.35),Ln(g,E,T+.12,.2,5,(y+f)%3===0?e:t,M.gold)}})}r.innerShade(Zt(i,-.6),{alpha:.3,blurPx:10})}}function Iu({leaf:i=M.leaf,flower:t=M.cream}={}){return e=>{const{box:n,r}=e;e.gradient(Zt(i,.1),Zt(i,-.16),0),e.felt(1),e.layer(a=>{a.fillStyle=Zt(i,.16),a.beginPath(),a.moveTo(n.x0+.2,n.y0-.1);const s=Math.round(n.w/.7);for(let o=0;o<=s;o++){const l=n.x0+.2+(n.w-.4)*o/s;a.lineTo(l,n.y0+n.h*(.6+.08*Math.sin(o*2.1)))}a.lineTo(n.x1-.2,n.y0-.1),a.closePath(),a.fill()},Zt(i,.16),{lip:.8}),e.draw(a=>{a.fillStyle=Kn(Zt(i,-.3),.7);for(let s=0;s<n.w*3;s++)za(a,n.x0+r()*n.w,n.y0+r()*n.h*.7,.26,r()*je,.4)}),e.layer(a=>{const s=Math.max(2,Math.round(n.w/.62));for(let o=0;o<s;o++)Ln(a,n.x0+n.w*(o+.5)/s+(r()-.5)*.15,n.y0+n.h*(.62+r()*.2),.2,6,t,M.gold)},t,{lip:.7,depth:.6}),e.innerShade(Zt(i,-.6),{alpha:.3,blurPx:8})}}function Du({leaf:i=M.leaf,a:t=M.pink,b:e=M.cream}={}){return n=>{const{box:r,r:a}=n,s=(r.x0+r.x1)/2;n.gradient(Zt(i,.08),Zt(i,-.18),.4),n.felt(1);const o=bn.mound(a,{w:r.w*.72,h:r.h*.7,lobes:5,depth:.12}).map(([l,c])=>[l+s,c+r.y0]);n.layer(o,Zt(i,.14),{rim:.8,lip:.8}),n.layer(l=>{const c=Math.max(3,Math.round(r.w*1.3));for(let f=0;f<c;f++)Ln(l,r.x0+r.w*(.15+.7*a()),r.y0+r.h*(.25+.6*a()),Math.min(r.w,r.h)*.13,6,f%2?t:e,M.gold)},t,{lip:.7,depth:.6}),n.innerShade(Zt(i,-.6),{alpha:.3,blurPx:8})}}function BM(){return i=>{const{box:t,r:e}=i,n=(t.x0+t.x1)/2;i.gradient(Zt(M.straw,.14),Zt(M.straw,-.16),.5),i.felt(1),i.draw(r=>{r.strokeStyle=Kn(Zt(M.straw,-.42),.7),r.lineWidth=.07;for(let a=-8;a<=8;a++)r.beginPath(),r.moveTo(n+a*t.w*.06,t.y0),r.lineTo(n+a*.02,t.y1),r.stroke()}),i.layer(r=>{r.fillStyle=Zt(M.straw,.2);for(const a of[.32,.62])r.fillRect(t.x0-1,t.y0+t.h*a,t.w+2,t.h*.07)},Zt(M.straw,.2),{lip:.7}),i.innerShade(Zt(M.straw,-.6),{alpha:.35,blurPx:8})}}function kM({ground:i=M.hill,k:t=0,flowers:e=[M.red,M.orange,M.cream]}={}){return n=>{const{box:r,r:a,pts:s}=n,o=Zt(i,-.14+t*.1);n.gradient(Zt(o,.08),Zt(o,-.1),0),n.felt(.9);const l=Math.max(3,Math.round(r.h/1.1));n.layer(c=>{for(let f=0;f<l;f++){const u=r.y0+(f+.6)*r.h/l,h=kh(s,u);if(!h)continue;const p=Math.max(1,Math.round((h[1]-h[0])/1.05));for(let m=0;m<p;m++){const x=h[0]+(h[1]-h[0])*(m+.5+f%2*.25)/p;x>h[1]-.3||(c.fillStyle=Zt(o,-.22),c.beginPath(),c.arc(x,u,.46,0,je),c.fill(),Ln(c,x,u,.36,6,e[(m+f*2)%e.length],(m+f)%2?M.gold:M.cream))}}},e[0],{lip:.7,depth:.7}),n.innerShade(Zt(o,-.6),{alpha:.3,blurPx:12})}}function HM(i=M.creamB){return t=>{const{box:e}=t;t.gradient(Zt(i,.06),Zt(i,-.14),.4),t.felt(.7),t.draw(n=>{n.fillStyle=Kn(Zt(i,-.4),.45);for(let r=e.x0+.1;r<e.x1;r+=.5)n.fillRect(r,e.y0,.04,e.h)}),t.innerShade(Zt(i,-.6),{alpha:.3,blurPx:6})}}function GM(){return i=>{const{box:t}=i,e=(t.x0+t.x1)/2,n=t.h;i.fill(M.pine),i.felt(.6),i.layer(r=>{r.fillStyle=M.gold,Ri(r,e-.32,n*.62,.64,n*.24,.08)},M.gold,{lip:.8}),i.draw(r=>{r.fillStyle=M.window,r.fillRect(e-.2,n*.66,.4,n*.16),r.fillStyle=M.ink,r.fillRect(e-.03,n*.66,.06,n*.16)}),i.glow(r=>r.fillRect(e-.2,n*.66,.4,n*.16)),i.layer(r=>Ln(r,e,n*.93,.26,6,M.red,M.gold),M.red,{lip:.7}),i.layer(r=>{r.fillStyle=M.red,Ri(r,e-.3,n*.2,.6,.14,.05),r.fillStyle=M.gold,Ri(r,e-.28,0,.56,.18,.05)},M.red,{lip:.6})}}function t0(i){const t=["#5a3018","#2e1c12","#c2892e","#7a3a1c"][i%4],e=[null,M.red,M.cobalt,null,M.gold][i%5];return(n,r,a,s,o)=>{const l=Math.min(s,o)*.3,c=r+(i%3-1)*s*.08,f=a+o*.42;n.fillStyle=Zt(M.cobalt,-.1),n.beginPath(),n.ellipse(c,a,l*1.3,l*1,0,Math.PI,0,!0),n.fill(),n.fillStyle=t,n.beginPath(),n.arc(c,f+l*.12,l*1.08,0,je),n.fill(),n.fillStyle=M.skin,n.beginPath(),n.arc(c,f-l*.05,l*.86,0,je),n.fill(),e?(n.fillStyle=e,n.fillRect(c-l*1.15,f+l*.55,l*2.3,l*.25),n.fillRect(c-l*.75,f+l*.55,l*1.5,l*.75)):(n.fillStyle=t,n.beginPath(),n.ellipse(c,f+l*.55,l*.95,l*.42,0,0,je),n.fill()),n.fillStyle=M.ink,n.beginPath(),n.arc(c-l*.32,f,l*.12,0,je),n.arc(c+l*.32,f,l*.12,0,je),n.fill(),n.fillStyle=Kn(M.rose,.8),n.beginPath(),n.arc(c-l*.5,f-l*.32,l*.17,0,je),n.arc(c+l*.5,f-l*.32,l*.17,0,je),n.fill(),n.fillStyle=Zt(M.rose,-.2),n.fillRect(c-l*.2,f-l*.5,l*.4,l*.1)}}function WM(i){return t=>{const{box:e,r:n}=t,r=e.w,a=e.h;t.gradient(Zt(M.creamB,.04),Zt(M.creamB,-.1),.5),t.felt(.7),t.layer(l=>l.fillRect(e.x0-1,e.y0-1,r+2,a*.3+1),M.red,{lip:.8}),t.layer(l=>{l.fillStyle=M.cream;for(let c=0;c<6;c++)Va(l,e.x0+r*(c+.5)/6,e.y0+a*.15,.24)},M.cream,{lip:.6,depth:.5}),t.layer(l=>{l.fillStyle=M.red,RM(l,e.x0,e.x1,e.y0+a*.36,.06,.24),l.fillStyle=M.red,AM(l,e.x0,e.x1,e.y1-a*.02,.16)},M.red,{lip:.5,depth:.5});const s=r*.3,o=a*.42;for(let l=0;l<2;l++)sl(t,e.x0+r*(.27+.46*l),e.y0+a*.4,s,o,{frame:M.redDeep,face:t0(i*2+l)});t.layer(l=>{Ln(l,e.x0+r*.5,e.y0+a*.6,.28,6,M.red,M.gold)},M.red,{lip:.6,depth:.5}),t.innerShade(Zt(M.creamB,-.6),{alpha:.25,blurPx:8})}}function Nu(){return i=>{const{box:t}=i,e=t.w,n=t.h,r=(t.x0+t.x1)/2;i.gradient(Zt(M.creamB,0),Zt(M.creamB,-.14),.5),i.felt(.7),i.layer(a=>a.fillRect(t.x0-1,t.y0-1,e+2,n*.3+1),M.red,{lip:.8}),i.layer(a=>{a.fillStyle=M.cobalt,Ri(a,r-e*.22,t.y0+n*.06,e*.44,n*.7,.1)},M.cobalt,{lip:.7}),i.layer(a=>Ln(a,r,t.y0+n*.5,.3,6,M.cream,M.gold),M.cream,{lip:.6})}}function VM(){return i=>{const{box:t,r:e}=i;i.gradient(Zt(M.cobalt,.1),Zt(M.cobalt,-.1),0),i.felt(.7),i.draw(n=>{n.fillStyle=Kn(Zt(M.cobalt,-.4),.6);for(let r=t.y0+.3;r<t.y1;r+=.45)n.fillRect(t.x0,r,t.w,.06)}),i.layer(n=>{n.fillStyle=M.navy,n.fillRect(t.x0-1,t.y0-1,t.w+2,.22),n.fillRect(t.x0-1,t.y1-.21,t.w+2,.22)},M.navy,{lip:.5}),i.innerShade(Zt(M.cobalt,-.6),{alpha:.25,blurPx:6})}}function XM(){return i=>{const{box:t}=i,e=t.w,n=t.h;i.gradient(Zt(M.red,.08),Zt(M.red,-.12),.5),i.felt(.8),i.layer(r=>{r.fillStyle=M.gold,r.fillRect(t.x0-1,t.y0+n*.46,e+2,n*.08),r.fillRect(t.x0-1,t.y0+n*.2,e+2,n*.05)},M.gold,{lip:.6}),i.layer(r=>{r.fillStyle=M.cream;for(let a=0;a<5;a++)Va(r,t.x0+e*(.12+a*.19),t.y0+n*.34,.24)},M.cream,{lip:.6,depth:.5}),i.layer(r=>{for(let a=0;a<3;a++)Ln(r,t.x0+e*(.2+a*.3),t.y0+n*.72,.36,7,M.cream,M.gold,M.red)},M.cream,{lip:.7,depth:.6}),i.innerShade(Zt(M.red,-.6),{alpha:.3,blurPx:8})}}function qM(i){return t=>{const{box:e}=t,n=e.w,r=e.h;t.gradient(Zt(M.red,.06),Zt(M.red,-.14),.5),t.felt(.8),t.layer(a=>a.fillRect(e.x0-1,e.y0+r*.3,n+2,.12),M.gold,{lip:.6}),sl(t,(e.x0+e.x1)/2,e.y0+r*.48,n*.5,r*.34,{frame:M.gold,face:t0(i)}),t.innerShade(Zt(M.red,-.6),{alpha:.3,blurPx:8})}}function YM(){return i=>{const{box:t}=i,e=(t.x0+t.x1)/2,n=(t.y0+t.y1)/2,r=t.w/2;i.fill(M.redDeep),i.felt(.6),i.layer(a=>{a.fillStyle=M.cream,a.beginPath(),a.arc(e,n,r*.8,0,je),a.fill()},M.cream,{lip:.8}),i.layer(a=>Ln(a,e,n,r*.55,8,M.red,M.gold,M.cream),M.red,{lip:.7}),i.layer(a=>{a.fillStyle=M.gold;for(let s=0;s<12;s++){const o=s/12*je;a.beginPath(),a.arc(e+Math.cos(o)*r*.9,n+Math.sin(o)*r*.9,r*.05,0,je),a.fill()}},M.gold,{lip:.5})}}function Uu(){return i=>{const{box:t}=i,e=(t.x0+t.x1)/2,n=(t.y0+t.y1)/2,r=t.w/2;i.fill(M.red),i.felt(.5),i.layer(a=>{a.fillStyle=M.cream,a.beginPath(),a.arc(e,n,r*.98,0,je),a.arc(e,n,r*.76,0,je,!0),a.fill();for(let s=0;s<8;s++)a.save(),a.translate(e,n),a.rotate(s*Math.PI/4),a.fillRect(-r*.06,0,r*.12,r*.8),a.restore()},M.cream,{lip:.6}),i.layer(a=>{a.fillStyle=M.gold,a.beginPath(),a.arc(e,n,r*.22,0,je),a.fill()},M.gold,{lip:.6})}}function $M(){return i=>{const{box:t}=i,e=(t.x0+t.x1)/2,n=(t.y0+t.y1)/2,r=t.w/2;i.fill(M.gold),i.felt(.5),i.layer(a=>{a.fillStyle=M.creamB,a.beginPath(),a.arc(e,n,r*.84,0,je),a.fill()},M.creamB,{lip:.8}),i.draw(a=>{a.fillStyle=M.ink;for(let s=0;s<12;s++){const o=s/12*je;a.beginPath(),a.arc(e+Math.cos(o)*r*.68,n+Math.sin(o)*r*.68,r*(s%3?.04:.07),0,je),a.fill()}a.strokeStyle=M.ink,a.lineCap="round",a.lineWidth=r*.08,a.beginPath(),a.moveTo(e,n),a.lineTo(e+r*.36,n+r*.12),a.stroke(),a.lineWidth=r*.06,a.beginPath(),a.moveTo(e,n),a.lineTo(e-r*.1,n+r*.58),a.stroke(),a.fillStyle=M.red,a.beginPath(),a.arc(e,n,r*.08,0,je),a.fill()})}}function uh({stone:i=M.stone,frieze:t=!0,arches:e=null}={}){return n=>{const{box:r,r:a}=n,s=.55;n.fill(Zt(i,-.32)),n.felt(.8),n.layer(o=>{for(let l=r.y0,c=0;l<r.y1;l+=s,c++){const f=1.1+c%2*.3;for(let u=r.x0-c%2*f*.5;u<r.x1;u+=f)o.fillStyle=Zt(i,(a()-.5)*.2),Ri(o,u+.05,l+.05,f-.1,s-.1,.08)}},i,{lip:.6,depth:.5}),e&&n.layer(o=>{o.fillStyle=Zt(i,.12);for(const[l,c,f]of e)o.beginPath(),o.arc(l,f,c/2+.35,Math.PI,0,!0),o.lineTo(l+c/2,f),o.arc(l,f,c/2,0,Math.PI,!1),o.closePath(),o.fill()},Zt(i,.12),{lip:.8}),t&&(n.layer(o=>o.fillRect(r.x0-1,r.y1-.75,r.w+2,.76),M.creamB,{lip:.8}),n.layer(o=>{o.fillStyle=M.red;const l=Math.round(r.w/.7);for(let c=0;c<l;c++)Va(o,r.x0+(c+.5)*r.w/l,r.y1-.38,.26)},M.red,{lip:.5,depth:.5})),n.innerShade(Zt(i,-.6),{alpha:.25,blurPx:10})}}function KM(i){const t=kn(i),e=[M.cobalt,M.red,M.purple,M.teal,M.mustard][i%5],n=[M.ink,M.red,M.gold,M.cream][i%4];return Wa((r,a)=>{r.fillStyle=a(M.ink),we.rect(r,-.16,0,.12,.5,.04),we.rect(r,.04,0,.12,.5,.04),r.fillStyle=a(e),we.poly(r,[[-.36,.4],[.36,.4],[.24,1.25],[-.24,1.25]]),r.fillStyle=a(M.skin),we.ell(r,0,1.45,.22,.23),r.fillStyle=a(n),we.rect(r,-.3,1.58,.6,.08,.03),we.rect(r,-.18,1.6,.36,.22,.05),r.fillStyle=a(M.cream,"print"),we.rect(r,-.04,.5,.08,.7),r.fillStyle=a(M.ink,"print"),we.ell(r,-.07,1.47,.025,.03),we.ell(r,.07,1.47,.025,.03),t()<.5&&(r.fillStyle=a(M.timber),we.rect(r,.3,.3,.32,.26,.04))},{w:1.4,h:1.9,name:`person ${i}`})}function ZM(i){return Wa((t,e)=>{t.fillStyle=e(M.ink),we.rect(t,-.36,0,.12,.38,.04),we.rect(t,.22,0,.12,.38,.04),t.fillStyle=e(M.creamB);for(const[n,r,a]of[[-.3,.6,.3],[0,.66,.34],[.3,.6,.3],[-.12,.48,.28],[.16,.48,.28]])we.ell(t,n,r,a,a*.85);t.fillStyle=e(M.ink),we.ell(t,i%2?.62:-.62,.7,.18,.15),t.fillStyle=e(M.pink,"print"),we.ell(t,i%2?.66:-.66,.64,.05,.03)},{w:1.7,h:1.1,name:`sheep ${i}`})}function JM(i){const t=[M.creamB,M.cream][i%2],e=[M.red,M.cobalt][i%2];return Wa((n,r)=>{n.fillStyle=r(e),we.poly(n,[[-1.3,.45],[1.3,.45],[.9,0],[-.9,0]]),n.fillStyle=r(M.timber),we.rect(n,-.06,.4,.12,2.1),n.fillStyle=r(t),we.poly(n,[[.03,.7],[.03,2.45],[1.05,.72]]),n.fillStyle=r(t),we.poly(n,[[-.03,.8],[-.03,2.2],[-.85,.82]]),n.fillStyle=r(e,"print"),we.poly(n,[[.08,1.3],[.08,1.62],[.62,1.12],[.48,1]]),n.fillStyle=r(M.cream,"print");for(let a=0;a<5;a++)we.ell(n,-.8+a*.4,.24,.07,.07);n.fillStyle=r(M.gold),we.poly(n,[[.04,2.4],[.04,2.7],[.42,2.55]])},{w:2.8,h:2.8,name:`sailboat ${i}`})}function QM(i){const t=[M.cobalt,M.teal,M.red][i%3];return Wa((e,n)=>{e.fillStyle=n(t),we.poly(e,[[-1.1,.5],[1.1,.5],[.8,0],[-.8,0]]),e.fillStyle=n(M.cream,"print"),we.rect(e,-1,.33,2,.08),e.fillStyle=n(M.red,"print");for(let r=0;r<4;r++)we.ell(e,-.6+r*.4,.18,.06,.06);i%2&&(e.fillStyle=n(M.creamB),we.rect(e,-.3,.45,.7,.45,.05),e.fillStyle=n(M.red),we.poly(e,[[-.4,.88],[.5,.88],[.05,1.12]]))},{w:2.4,h:1.3,name:`rowboat ${i}`})}function jM(i){return Wa((t,e)=>{t.fillStyle=e(M.timber),we.rect(t,-.9,0,.8,.7,.04),t.fillStyle=e(M.mustard),we.rect(t,-.1,0,.6,.55,.04),t.fillStyle=e(M.wood_),we.ell(t,.72,.36,.26,.36),we.rect(t,.48,0,.48,.5),t.fillStyle=e(Zt(M.timber,-.3),"print"),we.rect(t,-.9,.32,.8,.06),we.rect(t,-.52,0,.06,.7),t.fillStyle=e(M.red,"print"),Va(t,.2,.28,.22),t.fillStyle=e(M.ink,"print"),we.rect(t,.48,.12,.48,.04),we.rect(t,.48,.4,.48,.04)},{w:2.1,h:.9,name:`cargo ${i}`})}const ol=(i,t)=>i.draw(e=>{e.strokeStyle=Kn(M.mapLine,.85),e.fillStyle=Kn(M.mapLine,.85),e.lineWidth=.06,e.lineCap="round",t(e)});function Fu({cols:i=2,floors:t=1}={}){return e=>{const{box:n}=e,r=n.w,a=n.h;e.gradient(Zt(M.map,.03),Zt(M.map,-.07),.5),e.felt(.8),ol(e,s=>{for(let o=0;o<t;o++)for(let l=0;l<i;l++){const c=n.x0+r*(l+.5)/i,f=n.y0+a*(.2+o*.8/t),u=Math.min(.8,r/i*.4);s.strokeRect(c-u/2,f,u,u*1.3),s.beginPath(),s.moveTo(c,f),s.lineTo(c,f+u*1.3),s.moveTo(c-u/2,f+u*.65),s.lineTo(c+u/2,f+u*.65),s.stroke()}for(let o=n.y0+.3;o<n.y1;o+=.5)s.globalAlpha=.25,s.beginPath(),s.moveTo(n.x0,o),s.lineTo(n.x1,o),s.stroke();s.globalAlpha=1,s.lineWidth=.08,s.strokeRect(n.x0+.05,n.y0+.02,r-.1,a-.07)}),e.innerShade(Zt(M.map,-.5),{alpha:.2,blurPx:8})}}function ty(){return i=>{const{box:t}=i;i.gradient(Zt(M.map,.02),Zt(M.map,-.08),0),i.felt(.7),ol(i,e=>{for(let n=t.y0+.4;n<t.y1;n+=.45)for(let r=t.x0+n*3%1*.4;r<t.x1;r+=.4)e.beginPath(),e.arc(r,n,.2,Math.PI,0,!1),e.stroke()}),i.innerShade(Zt(M.map,-.5),{alpha:.2,blurPx:8})}}function ey(){return i=>{const{box:t,r:e}=i,n=(t.x0+t.x1)/2;i.gradient(Zt(M.map,.03),Zt(M.map,-.07),.5),i.felt(.8),ol(i,r=>{r.lineWidth=.09,r.beginPath(),r.moveTo(n,t.y0),r.lineTo(n,t.y0+t.h*.55),r.stroke(),r.lineWidth=.05;for(let a=0;a<26;a++){const s=e()*Math.PI*2,o=Math.sqrt(e())*.8,l=n+Math.cos(s)*t.w*.4*o,c=t.y0+t.h*.62+Math.sin(s)*t.h*.3*o;r.beginPath(),r.arc(l,c,.22,Math.PI*.1,Math.PI*.9,!1),r.stroke()}}),i.innerShade(Zt(M.map,-.5),{alpha:.2,blurPx:8})}}function ny(){return i=>{const{box:t,r:e}=i;i.gradient(Zt(M.map,.04),Zt(M.map,-.06),.3),i.felt(.8),ol(i,n=>{n.globalAlpha=.5;const r=e()*3;for(let a=-t.w;a<t.w*2;a+=.35)n.beginPath(),n.moveTo(t.x0+a,t.y0),n.lineTo(t.x0+a+Math.cos(r)*t.h,t.y1),n.stroke();n.globalAlpha=1,n.strokeRect(t.x0+t.w*.2,t.y0+t.h*.3,t.w*.3,t.h*.3)})}}const{shade:Ti}=Fs,un=(i,t)=>bn.rect(i,t),Ou=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};async function iy(i,{res:t=1,tick:e=async()=>{}}={}){const n=i.paper;let r=9e3;const a=(Q,N,{folds:Y=["bottom"],back:K="kraft",r:ct=1,glow:q=.35}={},bt=r++)=>Wn(Q,{paint:N,paper:n,seed:bt,thickness:.08,edgeWidth:.08,pxPerUnit:40*t*ct,effects:1,back:K,folds:Y,glow:q}).material;let s=!1;const o=(Q,N,Y={})=>{const K=r++;return s?{later:()=>a(Q,N,Y,K)}:a(Q,N,Y,K)},l=Q=>{var N;if((N=Q==null?void 0:Q.mats)!=null&&N.later){const Y=Q.mats.later;let K=null;Object.defineProperty(Q,"mats",{get:()=>K??(K=Y()),enumerable:!0})}return Q},c=Q=>N=>{Q[0].emissiveMap&&(Q[0].emissiveIntensity=N)},f=(Q,N,{thickness:Y=.08}={})=>{const K=Wn(Q,{materials:N,thickness:Y});return K.userData.setGlow=c(N),K},u=kn(77),h=(Q,N)=>Q+u()*(N-Q),p=async(Q,N)=>{const Y=[];s=!0;try{for(let K=0;K<Q;K++){const ct=N(K);Y.push(Array.isArray(ct)?ct.map(l):l(ct))}}finally{s=!1}return await e(),Y},m=await p(7,Q=>{const N=h(5.6,7.2),Y=N*h(.68,.8),K=zi(bn.radial(u,{rx:Y/2,ry:N*.37,lobes:7+Q%3,depth:.14,stalk:{w:Y*.16,h:N*.27}}),u),ct=[{kind:"fruit",fruit:M.red},{kind:"fruit",fruit:M.gold},{kind:"blossom",bloom:M.pink},{kind:"fruit",fruit:M.orange},{kind:"blossom",bloom:M.cream},{kind:"fruit",fruit:M.red},{kind:"fruit",fruit:M.mustard}],q=[M.leaf,M.leafLight,Ti(M.leaf,.08),M.olive][Q%4],bt=OM({leaf:q,...ct[Q]});return{pts:K,mats:o(K,bt,{back:"mirror"}),h:N}}),x=await p(6,Q=>{const N=h(6.4,8.6),Y=N*h(.5,.58),K=d(N,Y,4),ct=zM({leaf:[M.pine,M.pineB,Ti(M.pine,-.08)][Q%3],accent:[M.pink,M.red,M.gold][Q%3]});return{pts:K,mats:o(K,ct,{back:"mirror"}),h:N}});function d(Q,N,Y){const K=[[-N*.09,0],[N*.09,0],[N*.09,Q*.12]];for(let bt=0;bt<Y;bt++){const ot=Q*(.12+bt*.2),wt=N*.5*(1-bt*.2);K.push([wt*1.05,ot],[wt*.36,ot+Q*.12])}K.push([0,Q]);const ct=K.slice(1,-1).map(([bt,ot])=>[-bt,ot]).reverse(),q=[[N*.09,0],...K.slice(2,-1),[0,Q],...ct.slice(0,-1),[-N*.09,Q*.12],[-N*.09,0]];return zi(q,u,{amp:.01})}const g=await p(4,Q=>{const N=h(5,8),Y=h(1.3,1.7),K=zi(bn.mound(u,{w:N,h:Y,lobes:Math.round(N/.9),depth:.08}),u);return{pts:K,mats:o(K,Iu({leaf:[M.leaf,M.leafLight,Ti(M.leaf,-.05),M.olive][Q]})),w:N}}),_=await p(6,Q=>{const N=h(2.2,3.4),Y=N*h(.55,.75),K=zi(bn.mound(u,{w:N,h:Y,lobes:5+Q%3,depth:.16}),u),ct=[[M.pink,M.cream],[M.cream,M.gold],[M.red,M.cream],[M.lilac,M.cream],[M.orange,M.cream],[M.rose,M.pink]][Q];return{pts:K,mats:o(K,Du({leaf:[M.leaf,M.leafDark,M.leafLight][Q%3],a:ct[0],b:ct[1]}))}}),y=await p(5,Q=>{const N=h(2.6,4.2),Y=h(.62,.85),K=zi(bn.mound(u,{w:N,h:Y,lobes:Math.round(N/.45),depth:.12}),u),ct=[["#6d4d8e",M.lilac],["#a8345a",M.pink],["#2f4a9a",M.cream],["#b8452c",M.gold],["#5b6f2a",M.orange]][Q];return{pts:K,mats:o(K,Iu({leaf:ct[0],flower:ct[1]})),w:N}}),S=await p(5,Q=>{const N=h(.9,1.4),Y=N*h(.5,.7),K=zi(bn.mound(u,{w:N,h:Y,lobes:3+Q%2,depth:.18}),u),ct=[[M.cream,M.gold],[M.pink,M.cream],[M.lilac,M.cream],[M.red,M.gold],[M.orange,M.cream]][Q];return{pts:K,mats:o(K,Du({leaf:[M.leafLight,M.leaf,M.olive][Q%3],a:ct[0],b:ct[1]}))}}),E=await p(3,()=>{const Q=h(2.2,2.8),N=Q*1.15,Y=zi([[-N/2,0],[N/2,0],[N*.36,Q*.4],[N*.12,Q*.9],[0,Q],[-N*.12,Q*.9],[-N*.36,Q*.4]],u,{amp:.02});return{pts:Y,mats:o(Y,BM(),{back:"mirror"})}}),T=await p(2,Q=>{const N=Q?4.2:3,Y=1,K=Math.round(N/.48),ct=Da(q=>{we.rect(q,-N/2,.25,N,.16),we.rect(q,-N/2,.6,N,.16);for(let bt=0;bt<=K;bt++){const ot=-N/2+bt*(N-.18)/K;we.poly(q,[[ot,0],[ot+.18,0],[ot+.18,Y*.86],[ot+.09,Y],[ot,Y*.86]])}},{w:N+.1,h:Y+.05,name:"fence"});return{pts:ct,mats:o(ct,HM(Q?M.creamB:M.timber))}}),v=Da(Q=>{we.rect(Q,-.1,0,.2,2.8),we.rect(Q,-.32,2.45,.64,1,.1),we.ell(Q,0,3.62,.27,.27),we.rect(Q,-.3,0,.6,.2,.05)},{w:.8,h:3.95,name:"lamp"}),A=o(v,GM(),{back:"mirror",glow:.35}),X=await p(8,Q=>{const[N,Y]=KM(Q+3);return{pts:N,mats:o(N,Y,{back:"mirror",r:1.4})}}),F=await p(3,Q=>{const[N,Y]=ZM(Q);return{pts:N,mats:o(N,Y,{back:"mirror",r:1.2})}}),L=await p(3,Q=>{const[N,Y]=JM(Q);return{pts:N,mats:o(N,Y,{back:"mirror"})}}),D=await p(3,Q=>{const[N,Y]=QM(Q);return{pts:N,mats:o(N,Y,{back:"mirror"})}}),U=await p(2,Q=>{const[N,Y]=jM(Q);return{pts:N,mats:o(N,Y,{back:"mirror",r:1.2})}}),R=(Q,N,Y)=>{const K=[[Q/2,0]];for(let ct=1;ct<30;ct++){const q=ct/30,bt=Q/2-q*Q,ot=Math.min(1,Math.abs(bt/(Q/2)-Y));K.push([bt,N*(1-Math.pow(ot,2.2))*(.96+.04*Math.sin(q*9))])}return K.push([-Q/2,0]),K},I=await p(4,Q=>[0,1,2].map(N=>{const Y=(12-N*2.2)*(1+Q*.08),K=(7.2-N*1.6)*(1+Q%2*.12),ct=zi(R(Y,K,(Q%2?.12:-.1)+N*.05),u),q=[[M.red,M.orange,M.cream],[M.cream,M.red,M.gold],[M.orange,M.gold,M.red],[M.pink,M.cream,M.red]][Q];return{pts:ct,mats:o(ct,kM({ground:[M.hill,M.hillB,M.leafDark,M.hill][Q],k:N,flowers:q}),{r:.75})}})),O=[{wall:"#2f5aa8",trim:M.cream,shutter:M.red,roof:M.red,accent:M.gold},{wall:"#c63a2c",trim:M.cream,shutter:M.cobalt,roof:M.cobalt,accent:M.cream},{wall:"#e9c766",trim:M.red,shutter:M.leaf,roof:M.red,accent:M.red},{wall:"#7a4c9a",trim:M.cream,shutter:M.gold,roof:"#5a3a7a",accent:M.pink},{wall:"#3f8a76",trim:M.cream,shutter:M.red,roof:M.navy,accent:M.gold},{wall:M.creamB,trim:M.red,shutter:M.cobalt,roof:M.red,accent:M.cobalt},{wall:"#d96f8a",trim:M.cream,shutter:M.cobalt,roof:"#8a2e48",accent:M.cream},{wall:"#e7d2a6",trim:M.cobalt,shutter:M.red,roof:"#a8432e",accent:M.red}],B=new Map;function H(Q,{w:N,d:Y,wallH:K,roofH:ct,scheme:q,floors:bt=1,cols:ot=2,door:wt=.5,overhang:xt=.25,arch:kt=!1,gablePaint:k=null,roofPaint:It=null}){if(B.has(Q))return B.get(Q);const pt=q,Ut={...pt,floors:bt,cols:ot,doorAt:wt,box:Ti(pt.shutter,-.1),panel:!0,arch:kt},j=o(un(N,K),Pu(Ut),{folds:["bottom","left","right"]}),Xt=P=>{const G=[[-Y/2,0],[Y/2,0],[Y/2,K],[0,K+ct],[-Y/2,K]].map(([J,Mt])=>[(J+Y/2)*P,Mt]);return P>0?G:G.slice().reverse()},vt=(P,G,J,Mt)=>Math.abs(P)<1e-6&&Math.abs(J)<1e-6||Math.abs(G)<1e-6&&Math.abs(Mt)<1e-6,Ft=o(Xt(1),k||Lu(pt,K),{folds:vt}),w=o(Xt(-1),k||Lu(pt,K),{folds:vt}),b=Math.atan2(ct,Y/2),$=Math.hypot(Y/2,ct),ht=$+xt,St=un(N+2*xt,ht).map(([P,G])=>[P,G-xt]),Dt=un(N+2*xt,ht),mt=Math.max(3,Math.round(ht/.7)),ft=o(St,It||Ro(pt.roof,mt),{folds:["top"]}),Pt=o(Dt,It||Ro(pt.roof,mt),{folds:["bottom"]}),z={w:N,d:Y,wallH:K,roofH:ct,phi:b,Sl:$,front:j,gR:Ft,gL:w,roofF:ft,roofB:Pt,rfPts:St,rbPts:Dt,gpts:Xt};return B.set(Q,z),z}function et(Q){const Y=new Qe,K=f(un(Q.w,Q.wallH),Q.front),ct=kt=>{const k=f(Q.gpts(kt),kt>0?Q.gR:Q.gL),It=new Qe;return It.position.set(kt*Q.w/2,0,-.08),It.add(k),It},q=ct(1),bt=ct(-1),ot=new Qe;ot.position.set(0,Q.wallH,.08*1.1),ot.add(f(Q.rfPts,Q.roofF));const wt=new Qe;wt.position.set(0,Q.Sl,0),wt.add(f(Q.rbPts,Q.roofB)),ot.add(wt);const xt=new Qe;return xt.position.set(0,Q.Sl,.08*1.5),ot.add(xt),Y.add(K,q,bt,ot),Y.userData.ridge=xt,Y.userData.follow=kt=>{const k=Ou(.1,.6,kt),It=Ou(.45,.95,kt);q.rotation.y=Math.PI-Math.PI/2*k,bt.rotation.y=-Math.PI+Math.PI/2*k,ot.rotation.x=-(Math.PI/2-Q.phi)*It,wt.rotation.x=-2*Q.phi*It,xt.rotation.x=-ot.rotation.x},Y.userData.follow(1),Y}const Z=un(.55,1.4),nt=o(Z,Q=>{Q.fill(M.redDeep),Q.felt(.7),Q.marks("brick",{color:Ti(M.redDeep,-.4),alpha:.6,size:.18}),Q.layer(N=>N.fillRect(-.4,1.15,.8,.3),M.ink,{lip:.5})},{back:"mirror"});function rt(){return et(H("barn",{w:5.2,d:6.2,wallH:3.6,roofH:3,scheme:{wall:M.barn,trim:M.creamB,shutter:M.creamB,roof:M.timber,accent:M.cream},cols:2,door:null,overhang:.3,gablePaint:IM(3.6),roofPaint:LM(M.timber)}))}function Rt(Q){const N=bn.ngon(10,1.35);return ic(N,{h:6.2,roof:"pyramid",roofH:1.6,center:!0,paper:n,seed:Q,paints:{wall:[0,1].map(K=>DM(K)),roof:NM()},print:{pxPerUnit:40*t,effects:1}})}function at(Q){const N=new Qe,Y=ic(bn.ngon(8,1.6),{h:5.4,roof:"pyramid",roofH:2.2,center:!0,paper:n,seed:Q,paints:{wall:UM(),roof:Ro(M.red,4)},print:{pxPerUnit:40*t,effects:1}});N.add(Y);const K=4.6,ct=[];for(let ot=0;ot<4;ot++){const wt=ot*Math.PI/2+Math.PI/4,xt=Math.cos(wt),kt=Math.sin(wt),k=-kt,It=xt,pt=.55;ct.push([xt*1.1-k*pt,kt*1.1-It*pt],[xt*K-k*pt,kt*K-It*pt],[xt*K+k*pt*.2,kt*K+It*pt*.2],[xt*.9+k*pt*.2,kt*.9+It*pt*.2]);const Ut=wt+Math.PI/4;ct.push([Math.cos(Ut)*.9,Math.sin(Ut)*.9])}const q=Wn(ct,{paint:FM(),paper:n,seed:Q+5,pxPerUnit:30*t,back:"mirror",folds:[]}),bt=new Qe;return bt.position.set(0,5.6,1.9),bt.add(q),N.add(bt),q.position.y=0,N.userData.sails=q,N.userData.follow=ot=>{Y.userData.follow(ot),bt.visible=ot>.6},N}function Et(){const Q=H("station",{w:12,d:5,wallH:3.8,roofH:2.6,scheme:{wall:M.creamB,trim:M.red,shutter:M.red,roof:M.red,accent:M.cobalt},floors:1,cols:5,door:.5,overhang:.6,arch:!0});return et(Q)}function zt(Q){const N=new Qe,Y={wall:M.creamB,trim:M.red,shutter:M.cobalt,roof:M.red,accent:M.red},K=ic([[-1.7,0],[1.7,0],[1.7,-3.4],[-1.7,-3.4]],{h:10.5,roof:"pyramid",roofH:3.6,center:!0,paper:n,seed:Q,paints:{wall:Pu({...Y,floors:3,cols:1,doorAt:.5,panel:!0}),roof:Ro(M.red,6)},print:{pxPerUnit:40*t,effects:1}});N.add(K);const ct=Wn(bn.ngon(24,1.25).map(([q,bt])=>[q,bt+1.25]),{paint:$M(),paper:n,seed:Q+3,pxPerUnit:60*t,folds:[]});return ct.position.set(0,7.4,1.78),N.add(ct),N.userData.follow=q=>{K.userData.follow(q),ct.visible=q>.7},N}await e();const Ht={sides:[0,1,2,3].map(Q=>o(un(4.4,2.2),WM(Q+1),{folds:[],back:!1,r:1.4})),end:o(un(2,2.2),Nu(),{folds:[],back:!1,r:1.2}),roof:o(un(4.8,1.35),VM(),{folds:[],back:!1,r:1.2}),wheel:o(bn.ngon(18,.45),Uu(),{folds:[],back:!1,r:1.6}),bigWheel:o(bn.ngon(18,.58),Uu(),{folds:[],back:!1,r:1.6}),loco:o(un(3.2,1.2),XM(),{folds:[],back:!1,r:1.4}),cab:o(un(1.9,2.6),qM(9),{folds:[],back:!1,r:1.4}),cabEnd:o(un(2,2.6),Nu(),{folds:[],back:!1,r:1.2}),face:o(bn.ngon(20,.95).map(([Q,N])=>[Q,N+.95]),YM(),{folds:[],back:!1,r:1.6}),red:o(un(1.2,1.2),Q=>{Q.gradient(Ti(M.red,.06),Ti(M.red,-.12),.5),Q.felt(.7)},{folds:[],back:!1}),black:o(un(1.2,1.2),Q=>{Q.gradient(Ti(M.ink,.2),M.ink,.5),Q.felt(.5),Q.layer(N=>N.fillRect(-1,1,3,.2),M.gold,{lip:.5})},{folds:[],back:!1}),gold:o(un(1.2,1.2),Q=>{Q.gradient(Ti(M.gold,.1),Ti(M.gold,-.1),.5),Q.felt(.7)},{folds:[],back:!1})},Bt=(Q,N)=>{const Y=Wn(Q,{materials:N,thickness:.07});return Y.userData.setGlow=c(N),Y};function Kt(Q){const N=new Qe,Y=new Qe;N.add(Y);const K=4.4,ct=2,q=.72;for(const ot of[1,-1]){const wt=Bt(un(K,2.2),Ht.sides[Q%4]);wt.position.set(0,q,ot*ct/2),ot<0&&(wt.rotation.y=Math.PI),Y.add(wt);for(const xt of[-1.25,1.25]){const kt=Bt(bn.ngon(18,.45),Ht.wheel);kt.position.set(xt,.27+.45,ot*(ct/2+.06)),ot<0&&(kt.rotation.y=Math.PI),kt.userData.wheel=.45,Y.add(kt)}}for(const ot of[1,-1]){const wt=Bt(un(ct,2.2),Ht.end);wt.position.set(ot*K/2,q,0),wt.rotation.y=ot*Math.PI/2,Y.add(wt)}const bt=(ot,wt,xt,kt,k,It,pt)=>{const Ut=Bt(ot,wt);return Ut.rotation.order="YXZ",Ut.position.set(xt,kt,k),Ut.rotation.x=It-Math.PI/2,pt&&(Ut.rotation.y=Math.PI),Y.add(Ut),Ut};return bt(un(4.8,1.35),Ht.roof,0,q+2.2,1.25,.24,!1),bt(un(4.8,1.35),Ht.roof,0,q+2.2,-1.25,.24,!0),N.userData.length=K,N}function ce(){const Q=new Qe,N=new Qe;Q.add(N);const Y=.95,K=1.72,ct=8,q=3.2,bt=.75;for(let It=0;It<ct;It++){const pt=(It+.5)/ct*Math.PI*2,Ut=2*Y*Math.sin(Math.PI/ct),j=Y*Math.cos(Math.PI/ct),Xt=Bt(un(q,Ut).map(([vt,Ft])=>[vt,Ft-Ut/2]),Ht.loco);Xt.position.set(bt,K+Math.cos(pt)*j,Math.sin(pt)*j),Xt.rotation.x=pt-Math.PI/2,N.add(Xt)}const ot=Bt(bn.ngon(20,.95).map(([It,pt])=>[It,pt+.95]),Ht.face);ot.position.set(bt+q/2+.04,K-.95,0),ot.rotation.y=Math.PI/2,N.add(ot);for(const It of[1,-1]){const pt=Bt(un(1.9,2.6),Ht.cab);pt.position.set(-1.75,.72,It*1.02),It<0&&(pt.rotation.y=Math.PI),N.add(pt)}{const It=Bt(un(2,2.6),Ht.cabEnd);It.position.set(-2.7,.72,0),It.rotation.y=-Math.PI/2,N.add(It)}{const It=Bt(un(2,2),Ht.red);It.position.set(-.8,.72,0),It.rotation.y=Math.PI/2,N.add(It)}{const It=Bt(un(2.5,2.6),Ht.roof);It.position.set(-1.75,3.34,1.3),It.rotation.x=.02-Math.PI/2,N.add(It)}for(const It of[1,-1]){const pt=Bt(un(5.4,.55),Ht.red);pt.position.set(.05,.52,It*1),It<0&&(pt.rotation.y=Math.PI),N.add(pt)}const wt=new Qe;wt.position.set(bt+1.1,K+Y*.8,0);const xt=[[-.32,0],[.32,0],[.34,1.35],[.52,1.6],[.52,1.85],[-.52,1.85],[-.52,1.6],[-.34,1.35]];for(const It of[0,Math.PI/2]){const pt=Bt(xt,Ht.black);pt.rotation.y=It,wt.add(pt)}N.add(wt);const kt=[[.42,0]];for(let It=1;It<12;It++){const pt=It/12*Math.PI;kt.push([Math.cos(pt)*.42,Math.sin(pt)*.5])}kt.push([-.42,0]);for(const It of[0,Math.PI/2]){const pt=Bt(kt,Ht.gold);pt.position.set(bt-.35,K+Y*.85,0),pt.rotation.y=It,N.add(pt)}{const It=Bt([[-1,0],[1,0],[.7,.55],[-.7,.55]],Ht.red);It.position.set(bt+q/2+.3,.1,0),It.rotation.y=Math.PI/2,It.rotation.order="YXZ",It.rotation.x=-.5,N.add(It)}for(const It of[1,-1])for(const pt of[-1.7,-.45,.8,1.9]){const Ut=pt<1.5,j=Ut?.58:.45,Xt=Bt(bn.ngon(18,j),Ut?Ht.bigWheel:Ht.wheel);Xt.position.set(pt,.27+j,It*1.08),It<0&&(Xt.rotation.y=Math.PI),Xt.userData.wheel=j,N.add(Xt)}const k=new xn;return k.position.set(bt+1.1,K+Y*.8+2,0),N.add(k),Q.userData.chimneyTop=k,Q.userData.length=5.6,Q}function te(){const Q=new Qe;Q.name="track";const N=.85,Y=Math.floor(De.len/N),K=(()=>{const xt=Bh({size:128,color:"#8a5a3a",seed:31}),kt=new ii(xt);return kt.colorSpace=pn,kt})(),ct=qi({color:"#ffffff",map:K}),q=new Rh(new Ha(.42,.1,2.6),ct,Y),bt=new xn,ot={p:new W,t:new W,grade:0};for(let xt=0;xt<Y;xt++)De.at(xt*N,ot),bt.position.set(ot.p.x,ot.p.y+.07,ot.p.z),bt.rotation.set(0,Math.atan2(-ot.t.z,ot.t.x),Math.atan(ot.grade)),bt.updateMatrix(),q.setMatrixAt(xt,bt.matrix),q.setColorAt(xt,new Te().setScalar(.85+xt*7919%13/13*.3));q.castShadow=!1,q.receiveShadow=!0,Q.add(q);const wt=qi({color:M.rail,map:n.map});for(const xt of[-.74,.74]){const kt=Math.floor(De.len/.5),k=[],It=[],pt=.075,Ut=.2;for(let Ft=0;Ft<=kt;Ft++){De.at(Ft*.5,ot);const w=-ot.t.z,b=ot.t.x,$=ot.p.x+w*xt,ht=ot.p.z+b*xt,St=ot.p.y+.12;if(k.push($-w*pt,St+Ut,ht-b*pt,$+w*pt,St+Ut,ht+b*pt,$-w*pt,St,ht-b*pt,$+w*pt,St,ht+b*pt),Ft<kt){const Dt=Ft*4,mt=Dt+4;It.push(Dt,mt,Dt+1,Dt+1,mt,mt+1,Dt+2,mt+2,Dt,Dt,mt+2,mt,Dt+1,mt+1,Dt+3,Dt+3,mt+1,mt+3)}}const j=new gi;j.setAttribute("position",new Bn(k,3)),j.setIndex(It),j.computeVertexNormals();const Xt=new Float32Array(k.length/3*2);for(let Ft=0;Ft<Xt.length/2;Ft++)Xt[Ft*2]=(Ft>>2)*.1,Xt[Ft*2+1]=Ft&1;j.setAttribute("uv",new Vi(Xt,2));const vt=new wn(j,wt);vt.castShadow=!0,vt.receiveShadow=!0,Q.add(vt)}return Q}function ie(){const Q=new Qe;Q.name="viaduct";const{x0:N,x1:Y,h:K,ramp:ct}=Yo,q=N-ct,bt=Y+ct,ot=bt-q,wt=mt=>{const ft=(q+bt)/2+mt,Pt=ft<N?(ft-q)/ct:ft>Y?(bt-ft)/ct:1;return K*Math.max(0,Math.min(1,Pt))**2*(3-2*Math.max(0,Math.min(1,Pt)))},xt=[];for(let mt=-ot/2;mt<=ot/2+1e-6;mt+=.5)xt.push([mt,Math.max(.02,wt(mt)-.1)]);xt.push([ot/2,0],[-ot/2,0]);const kt=xt.slice(0,-2).reverse(),k=[[-ot/2,0],[ot/2,0],...kt],It=5,pt=(Y-N+4)/It,Ut=[];for(let mt=0;mt<It;mt++)Ut.push([-28/2+(mt+.5)*pt,pt*.62,K*.62]);const j=Ut.map(([mt,ft,Pt])=>{const z=[[mt+ft/2,.25]];for(let P=0;P<=14;P++){const G=P/14*Math.PI;z.push([mt+Math.cos(G)*ft/2,Pt+Math.sin(G)*ft/2])}return z.push([mt-ft/2,.25]),z}),Xt=uh({stone:M.stone,frieze:!0,arches:Ut});for(const mt of[1,-1]){const ft=Wn(k,{paint:Xt,paper:n,seed:4400+mt,pxPerUnit:36*t,folds:["bottom"],holes:j});ft.position.z=mt*1.55,mt<0&&(ft.rotation.y=Math.PI),Q.add(ft)}const vt=[],Ft=[],w=Math.round(ot/.5);for(let mt=0;mt<=w;mt++){const ft=-ot/2+mt*ot/w,Pt=Math.max(.03,wt(ft)-.08);if(vt.push(ft,Pt,-1.6,ft,Pt,1.6),mt<w){const z=mt*2;Ft.push(z,z+2,z+1,z+1,z+2,z+3)}}const b=new gi;b.setAttribute("position",new Bn(vt,3)),b.setIndex(Ft),b.computeVertexNormals();const $=new wn(b,qi({color:Ti(M.ballast,-.05),map:n.map}));$.receiveShadow=!0,$.castShadow=!0,Q.add($);const ht=Y-N+6,St=Da(mt=>{we.rect(mt,-ht/2,0,ht,.14),we.rect(mt,-ht/2,.62,ht,.14);for(let ft=-ht/2;ft<=ht/2;ft+=.7)we.rect(mt,ft,0,.14,.76);for(let ft=-ht/2;ft<ht/2-.7;ft+=.7)we.poly(mt,[[ft,.1],[ft+.12,.1],[ft+.82,.66],[ft+.7,.66]])},{w:ht+.4,h:.85,res:40,name:"parapet"}),Dt=o(St,mt=>{mt.fill(M.timber),mt.felt(.6)},{back:"mirror",folds:[]});for(const mt of[1,-1]){const ft=Wn(St,{materials:Dt});ft.position.set(0,K,mt*1.55),Q.add(ft)}return Q.userData.length=ot,Q}return{print:o,stamp:f,treeV:m,pineV:x,hedgeV:g,bushV:_,stripV:y,tuftV:S,hayV:E,fenceV:T,lampPts:v,lampMats:A,people:X,sheepV:F,sailV:L,rowV:D,cargoV:U,hillV:I,SCHEMES:O,houseDesign:H,house:et,chimPts:Z,chimMats:nt,barn:rt,silo:Rt,windmill:at,station:Et,clockTower:zt,carriage:Kt,engine:ce,track:te,viaduct:ie,crossCard:Jd}}const{shade:Rn,rgba:Ko}=Fs,ne=Math.PI*2,Zo='"Big Shoulders", "Arial Narrow", sans-serif',Ir='"Tiro Devanagari Hindi", "Noto Serif Devanagari", serif',pr='"Zilla Slab", Rockwell, Georgia, serif',Xn="#1d140c",Os="#f2c22e";function Ba(i,t,e,n,r,a){if(!t||t.ok===!1){i.fillStyle=M.stoneB,i.fillRect(e,n,r,a);return}const s=t.naturalWidth||t.width,o=t.naturalHeight||t.height,l=r/a;let c=s,f=o;s/o>l?c=o*l:f=s/l,i.save(),i.translate(e,n+a),i.scale(1,-1),i.drawImage(t,(s-c)/2,(o-f)/2,c,f,0,0,r,a),i.restore()}function Pe(i,t,e,n,r,{font:a=Zo,weight:s=800,color:o=Xn,align:l="center",maxW:c=0}={}){i.save(),i.font=`${s} 100px ${a}`;const f=i.measureText(t).width*r/100,u=c&&f>c?c/f:1;i.translate(e,n),i.scale(r/100*u,-r/100),i.fillStyle=o,i.textAlign=l,i.textBaseline="alphabetic",i.fillText(t,0,0),i.restore()}const Lt=(i,t,e,n,r)=>i.fillRect(t,e,n,r),qe=(i,t)=>{i.beginPath(),t.forEach(([e,n],r)=>r?i.lineTo(e,n):i.moveTo(e,n)),i.closePath(),i.fill()};function e0(i,t,e,n,r=.15){return[[-n-r,0],[-n+r,0],[-n+r,e],[n-r,e],[n-r,0],[n+r,0],[n+r,e],[i/2,e],[i/2,e+t],[-i/2,e+t],[-i/2,e],[-n-r,e]]}const zo=(i,t,e,n,r,a=.07)=>{i.draw(s=>{s.fillStyle="#fff3c4";for(let o=0;o<r;o++)s.beginPath(),s.arc(t+(e-t)*(o+.5)/r,n,a,0,ne),s.fill()}),i.glow(s=>{for(let o=0;o<r;o++)s.beginPath(),s.arc(t+(e-t)*(o+.5)/r,n,a*1.1,0,ne),s.fill()})};function ry(){const r=[];for(let o=0;o<10;o++){const l=Math.PI/2+o*Math.PI/5,c=o%2?.66:1.55;if(o===5){r.push([-.09,6.6-.66+.12],[-.09,0],[.09,0],[.09,6.6-.66+.12]);continue}r.push([Math.cos(l)*c,6.6+Math.sin(l)*c])}const a=(o,l)=>{const c=Math.PI/2+o*Math.PI/5;return[Math.cos(c)*l,6.6+Math.sin(c)*l]};return{pts:r,paint:o=>{o.fill(M.straw),o.felt(.4),o.draw(l=>{l.fillStyle=Rn(M.timber,-.2);for(let c=.5;c<6.6-.6;c+=.9)Lt(l,-.09,c,.09*2,.06)}),o.layer(l=>{l.beginPath();for(let c=0;c<10;c++){const[f,u]=a(c,c%2?.66:1.55);c?l.lineTo(f,u):l.moveTo(f,u)}l.closePath(),l.fill()},"#f4b938",{lip:.8}),o.draw(l=>{for(let c=0;c<10;c+=2){const f=a(c,1.55),u=a(c-1,.66),h=a(c+1,.66);l.fillStyle="rgba(255,240,190,0.55)",qe(l,[[0,6.6],f,u]),l.fillStyle="rgba(160,80,20,0.35)",qe(l,[[0,6.6],f,h])}l.strokeStyle=M.red,l.lineWidth=.09,l.beginPath();for(let c=0;c<=10;c++){const[f,u]=a(c%10,c%2?.66:1.55);c?l.lineTo(f,u):l.moveTo(f,u)}l.stroke(),l.fillStyle=M.red,l.beginPath(),l.arc(0,6.6,.22,0,ne),l.fill()}),o.glow(l=>{l.globalAlpha=.75,l.beginPath();for(let c=0;c<10;c++){const[f,u]=a(c,c%2?.5940000000000001:1.395);c?l.lineTo(f,u):l.moveTo(f,u)}l.closePath(),l.fill()})}}}function ay(){const e=[[-.575,0],[.575,0],[.575,2.15],[.6549999999999999,2.15],[.6549999999999999,2.29]];for(let r=1;r<14;r++){const a=r/14*Math.PI;e.push([Math.cos(a)*(1.15/2+.02),2.15+.14+Math.sin(a)*.55])}return e.push([-1.15/2-.08,2.15+.14],[-1.15/2-.08,2.15],[-1.15/2,2.15]),{pts:e,paint:r=>{r.fill("#c8302a"),r.felt(.5),r.draw(a=>{a.fillStyle=Xn,Lt(a,-1.15/2,0,1.15,.22),Lt(a,-.36,1.78,.72,.09),a.fillStyle=M.creamB,Lt(a,-.4,1.05,.8,.5),Pe(a,"पत्र",0,1.2,.26,{font:Ir,weight:400,color:M.redDeep}),a.fillStyle="rgba(255,230,210,0.25)",Lt(a,-1.15/2+.1,.25,.12,2.15-.3)})}}}const Pa=document.createElement("canvas").getContext("2d");function Jo(i,t,e,n=pr,r=500){Pa.font=`${r} 100px ${n}`;const a=[];let s="";for(const o of i.split(" ")){const l=s?`${s} ${o}`:o;s&&Pa.measureText(l).width*t/100>e?(a.push(s),s=o):s=l}return s&&a.push(s),a}function sy(i,t,e,n,r,a,{font:s=pr,weight:o=500,lh:l=1.3,color:c=Xn,align:f="left"}={}){const u=Jo(t,r,a,s,o);return u.forEach((h,p)=>Pe(i,h,e,n-p*r*l,r,{font:s,weight:o,color:c,align:f})),n-u.length*r*l}function zs(i,t,e,n,r,a,s,o=s,l=0){Pa.font=`400 100px ${Ir}`;const c=Pa.measureText(t).width*a*1.12/100;Pa.font=`800 100px ${Zo}`;const f=Pa.measureText(e).width*a/100,u=c+a*1.1+f,h=l&&u>l?l/u:1;i.save(),i.translate(n,r),i.scale(h,1);const p=-u/2;Pe(i,t,p,0,a*1.12,{font:Ir,weight:400,color:s,align:"left"}),i.fillStyle=o,i.beginPath(),i.arc(p+c+a*.55,a*.36,a*.11,0,ne),i.fill(),Pe(i,e,p+c+a*1.1,0,a,{color:s,align:"left"}),i.restore()}function oy(i){const a={x:4.45,y:8.259,s:.95,sit:!0,arms:"wave",flip:!0,mouth:"open"},s=e0(10.4,6.4,2.6,10.4/2-1.3,.17),o=gy([...my(a),[a.x-.64*a.s,9],[a.x+.64*a.s,9]]).filter(([,c])=>c>=9-1e-6).reverse();return s.splice(9,0,...o),{pts:s,paint:c=>{c.fill(Rn(M.ink,.1)),c.felt(.5),c.layer(d=>Lt(d,-10.4/2,2.6,10.4,6.4),M.red,{lip:.9}),c.layer(d=>Lt(d,-10.4/2+.24,2.6+.24,10.4-.48,6.4-.48),M.creamB,{lip:.6});const f=6.4-1,u=f*.8,h=-10.4/2+.5,p=2.6+.5;c.layer(d=>Lt(d,h-.07,p-.07,u+.14,f+.14),Xn,{lip:.4}),c.draw(d=>Ba(d,i,h,p,u,f));const m=h+u+.45,x=10.4/2-.45-m;c.draw(d=>{Pe(d,"PLATFORM 1  ·  NOW BOARDING",m,9-.85,.3,{color:M.red,align:"left",maxW:x}),Pe(d,"Namaste, I'm",m,9-1.65,.46,{font:pr,weight:600,align:"left"}),Pe(d,"NANDINI",m-.04,9-3.1,1.42,{color:M.red,align:"left",maxW:x}),Pe(d,"नंदिनी",m,5,.72,{font:Ir,weight:400,align:"left",color:Rn(M.ink,.15)}),d.fillStyle=Ko(M.ink,.35),Lt(d,m,9-4.42,x,.04),sy(d,"A Geography graduate on her way to the UPSC Civil Services.",m,9-4.95,.38,x,{weight:500})}),c.layer(d=>{Ln(d,-10.4/2+.12,9-.12,.28,6,M.cream,M.gold),Ln(d,10.4/2-.12,9-.12,.28,6,M.cream,M.gold)},M.cream,{lip:.5}),zo(c,-10.4/2+.7,10.4/2-.7,9-.12,18,.065),c.innerShade(Rn(M.ink,-.4),{alpha:.14,blurPx:8}),fi(c,a)},w:10.4,h:9+1.6,head:ea(a)}}const zu={x:-3.75,y:1.1,s:1.5,arms:"mic",mouth:"open"};function ly(){const e=[[-5.6,0],[5.6,0],[5.6,1.1],[5.3999999999999995,1.1],[5.3999999999999995,8.3],[-5.3999999999999995,8.3],[-5.3999999999999995,1.1],[-5.6,1.1]],n=[["HOSTED","INDUCTION CEREMONY"],["HOSTED","FAREWELL CEREMONY"],["SPEECH","REPUBLIC DAY"],["SPEECH","INDEPENDENCE DAY"],["SPEECH","TEACHERS' DAY"],["SPEECH","TEACHERS' FAREWELL"]],r=-1.3,a=11.2/2-.55,s=1.55,o=6.75,l=(f,u)=>n.forEach(([h,p],m)=>{const x=o-1.12-m*.78;Pe(f,h,r+.32,x+.17,.42,{color:u?"#fff":"#f6f1e4",align:"left"}),Pe(f,p,r+2.05,x+.17,.42,{color:u?"#fff":Os,align:"left",maxW:a-r-2.3})});return{pts:e,paint:f=>{f.fill(M.timber),f.felt(.6),f.layer(m=>Lt(m,-11.2/2+.2,1.1,11.2-.4,8.3-2.1),M.redDeep,{lip:.7}),f.draw(m=>{for(let x=0;x<22;x++)m.fillStyle=x%2?"rgba(0,0,0,0.14)":"rgba(255,220,200,0.08)",Lt(m,-11.2/2+.2+x*(11.2-.4)/22,1.1,(11.2-.4)/22,8.3-2.1)}),f.layer(m=>Lt(m,-11.2/2,0,11.2,1.1),Rn(M.timber,-.1),{lip:.8}),f.layer(m=>{for(let x=0;x<16;x++)Ln(m,-11.2/2+.4+x*(11.2-.8)/15,.55,.22,6,M.cream,M.red)},M.cream,{lip:.5,depth:.5}),f.layer(m=>Lt(m,-11.2/2+.2,8.3-1,11.2-.4,1),M.creamB,{lip:.6}),f.draw(m=>zs(m,"मंच","ON STAGE  ·  YOUR ATTENTION, PLEASE",0,8.3-.72,.42,M.redDeep,M.redDeep,11.2-1)),f.layer(m=>{const x=[M.gold,M.teal,M.cream,M.red,M.cobalt];for(let d=0;d<24;d++){m.fillStyle=x[d%5];const g=-11.2/2+.3+d*.45;qe(m,[[g,8.3-1.02],[g+.38,8.3-1.02],[g+.19,8.3-1.5]])}},M.gold,{lip:.5}),f.layer(m=>{Lt(m,r,s,a-r,o-s)},"#191510",{lip:.6}),f.draw(m=>{Pe(m,"ROLE",r+.32,o-.42,.22,{color:"rgba(242,194,46,0.7)",align:"left"}),Pe(m,"OCCASION",r+2.05,o-.42,.22,{color:"rgba(242,194,46,0.7)",align:"left"}),n.forEach((x,d)=>{const g=o-1.12-d*.78;m.fillStyle="#2c261e",Lt(m,r+.18,g,1.7,.66),Lt(m,r+1.95,g,a-r-2.13,.66),m.fillStyle="#100c08",Lt(m,r+.18,g+.32,1.7,.03),Lt(m,r+1.95,g+.32,a-r-2.13,.03)}),l(m,!1)}),f.glow(m=>l(m,!0));const u=fi(f,zu),[h,p]=u.hands[1];f.layer(m=>{m.lineWidth=.07,m.beginPath(),m.moveTo(h,p),m.lineTo(h-.06,p+.3),m.stroke(),m.beginPath(),m.ellipse(h-.07,p+.38,.09,.12,0,0,ne),m.fill()},"#2a2430",{lip:.4}),f.layer(m=>{qe(m,[[-4.7,1.1],[-2.8,1.1],[-2.94,2.78],[-4.56,2.78]]),Lt(m,-4.66,2.72,1.82,.16)},Rn(M.timber,.08),{lip:.7}),f.layer(m=>{m.beginPath(),m.arc(-3.75,2,.36,0,ne),m.fill()},M.gold,{lip:.5}),f.draw(m=>{m.strokeStyle=M.redDeep,m.lineWidth=.05,m.beginPath(),m.arc(-3.75,2,.25,0,ne),m.stroke()}),f.glow(m=>{for(const x of[-11.2/2+.45,11.2/2-.45])m.beginPath(),m.arc(x,8.3-1.25,.14,0,ne),m.fill()})},w:11.2,h:8.3,head:ea(zu),narrow:!0,keep:[[r,s,a,o],[-11.2/2,8.3-1.5,11.2/2,8.3]]}}const fc={x:5.05,y:0,s:.8,arms:"front",eyes:"wide"};function cy(i){const n=[[-5.8,0],[5.8,0],[5.8,9.4],[4.2,9.4],[4.2,10.4],[1.1,10.4],[1.1,11.200000000000001],[-1.1,11.200000000000001],[-1.1,10.4],[-4.2,10.4],[-4.2,9.4],[-5.8,9.4]],r=7.6,a=r*9/16,s=-r/2,o=4.78,l=o+a,c=2.02,f=[],u=i.map(g=>g?g.naturalWidth/g.naturalHeight:.675),p=Math.min(1.82,(11.6-.9-.16*9)/u.reduce((g,_)=>g+_,0)),m=u.map(g=>g*p),x=(11.6-.9-m.reduce((g,_)=>g+_,0))/9;{let g=-5.35+x;m.forEach((_,y)=>{f.push({i:y,x0:g,x1:g+_,y0:c,y1:c+p}),g+=_+x})}return{pts:n,paint:g=>{g.fill("#f0d3a2"),g.felt(.6),g.layer(E=>{Lt(E,-11.6/2,0,.35,9.4),Lt(E,11.6/2-.35,0,.35,9.4),Lt(E,-11.6/2,9.4-.25,11.6,.25)},M.red,{lip:.6}),g.layer(E=>{Lt(E,-4.2,9.4,8.4,1),Lt(E,-1.1,9.4+1,2.2,.8)},M.cobalt,{lip:.8}),g.draw(E=>{Pe(E,"NANDINI TALKIES",0,9.4+.25,.6,{color:M.creamB,maxW:7.6}),Pe(E,"नंदिनी",0,9.4+1.12,.42,{font:Ir,weight:400,color:Os})}),zo(g,-4,4,9.4+.92,22,.05);for(const E of[-1,1]){const T=E*4.85,v=o+a*.62;g.layer(A=>{A.beginPath(),A.arc(T,v,.58,0,ne),A.fill()},"#2a2430",{lip:.6}),g.draw(A=>{A.fillStyle="#f0d3a2";for(let X=0;X<6;X++){const F=X/6*ne+.3;A.beginPath(),A.arc(T+Math.cos(F)*.33,v+Math.sin(F)*.33,.12,0,ne),A.fill()}A.beginPath(),A.arc(T,v,.08,0,ne),A.fill()}),g.layer(A=>{for(let X=0;X<3;X++)A.beginPath(),A.arc(T,o+.55+X*.5,.11,0,ne),A.fill()},M.gold,{lip:.4})}g.layer(E=>Lt(E,s-.24,o-.24,r+.48,a+.48),M.gold,{lip:.7}),g.layer(E=>{E.fillStyle="#1d1a26",Lt(E,s,o,r,a);const T=r/4,v=a/2;i.forEach((A,X)=>Ba(E,A,s+X%4*T+.03,o+(1-Math.floor(X/4))*v+.03,T-.06,v-.06))},"#1d1a26",{lip:.5}),zo(g,s-.1,s+r+.1,l+.12,26,.05),zo(g,s-.1,s+r+.1,o-.12,26,.05),g.layer(E=>Lt(E,-11.6/2+.5,c+p+.22,11.6-1,o-.3-(c+p+.22)),M.redDeep,{lip:.6}),g.draw(E=>Pe(E,"NOW SHOWING  ·  EIGHT I'D HAND YOU A TICKET FOR",0,c+p+.33,.27,{color:M.creamB,maxW:11.6-1.5})),f.forEach(({i:E,x0:T,x1:v})=>g.layer(A=>{A.fillStyle="#3a2416",Lt(A,T-.09,c-.09,v-T+.18,p+.18),Ba(A,i[E],T,c,v-T,p)},"#3a2416",{lip:.5})),g.layer(E=>{Lt(E,-1.15,0,2.3,1.62)},M.redDeep,{lip:.6}),g.draw(E=>{E.fillStyle="rgba(0,0,0,0.25)",Lt(E,-.02,0,.04,1.5),E.fillStyle=M.gold;for(const T of[-.25,.25])E.beginPath(),E.arc(T,.8,.06,0,ne),E.fill()}),g.layer(E=>{Lt(E,-4.3,.35,2.4,1.2),Lt(E,1.9,.35,2.2,1.2)},M.creamB,{lip:.5}),g.draw(E=>{for(const T of[-3.1,3])Pe(E,"TICKETS",T,.95,.3,{color:M.redDeep}),Pe(E,"टिकट",T,.5,.3,{font:Ir,weight:400,color:M.ink})});const _=fi(g,fc),[,y]=_.hands[0],S=fc.x;g.layer(E=>qe(E,[[S-.2,y-.18],[S+.2,y-.18],[S+.26,y+.2],[S-.26,y+.2]]),"#f7f1e6",{lip:.5}),g.draw(E=>{E.fillStyle=M.red;for(const T of[-.13,.05])qe(E,[[S+T,y-.18],[S+T+.09,y-.18],[S+T+.12,y+.2],[S+T+.02,y+.2]])}),g.layer(E=>{for(const[T,v,A]of[[-.16,.25,.09],[-.02,.3,.1],[.13,.26,.09],[.03,.39,.08]])E.beginPath(),E.arc(S+T,y+v,A,0,ne),E.fill()},"#fff3c4",{lip:.4}),g.innerShade(Rn(M.ink,-.4),{alpha:.14,blurPx:8})},slots:f,board:{x0:s,x1:s+r,y0:o,y1:l},w:11.6,h:9.4+1.8,head:ea(fc),keep:[[s,o,s+r,l],[-11.6/2+.4,c-.1,11.6/2-.4,c+p+.1],[-4.2,9.4,4.2,9.4+1.8]]}}function hy(i){return{pts:[[-i/2,0],[i/2,0],[i/2,.62],[-i/2,.62]],paint:r=>{r.fill(M.stoneB),r.felt(.5),r.draw(a=>{a.strokeStyle=Ko(M.ink,.3),a.lineWidth=.035;for(let s=-i/2;s<i/2;s+=.9)a.beginPath(),a.moveTo(s,0),a.lineTo(s,.62-.16),a.stroke();a.beginPath(),a.moveTo(-i/2,.62*.4),a.lineTo(i/2,.62*.4),a.stroke()}),r.layer(a=>Lt(a,-i/2,.62-.16,i,.16),Os,{lip:.5})}}}const Bu="#1f1612",uc="#dca37c",fy="#1f6f69",uy="#efe3c8",dy="#b5462f",py={down:[[[-.47,.32],[-.5,.06]],[[.47,.32],[.5,.06]]],wave:[[[-.47,.32],[-.5,.06]],[[.64,.8],[.68,1.14]]],front:[[[-.46,.3],[-.15,.3]],[[.46,.3],[.15,.3]]],stir:[[[-.44,.3],[-.18,.3]],[[.58,.42],[.82,.46]]],ears:[[[-.68,.84],[-.6,1.2]],[[.68,.84],[.6,1.2]]],namaste:[[[-.4,.34],[-.04,.6]],[[.4,.34],[.04,.6]]],mic:[[[-.47,.32],[-.5,.06]],[[.5,.42],[.22,.84]]],book:[[[-.52,.3],[-.3,.48]],[[.52,.3],[.3,.48]]],hold:[[[-.47,.32],[-.5,.06]],[[.58,.5],[.54,.86]]],cheer:[[[-.64,.84],[-.62,1.18]],[[.64,.84],[.62,1.18]]]};function Wh({x:i=0,y:t=0,s:e=1,sit:n=!1,lotus:r=!1,arms:a="down",flip:s=!1}={}){const o=r?.42:n?.78:.5,l=o+1.3,c=s?-1:1,f=py[a].map(([h,p],m)=>[[m?.33:-.33,o+.64],[h[0],o+h[1]],[p[0],o+p[1]]]);return{hip:o,hy:l,A:f,to:(h,p)=>[i+c*e*h,t+e*p],T:h=>p=>{p.save(),p.translate(i,t),p.scale(c*e,e),h(p),p.restore()}}}const ea=i=>{const t=Wh(i),[e,n]=t.to(0,t.hy),r=i.s??1;return[e,n+r*(i.cap?.95:.75),r*(i.cap?.78:.64),n]};function fi(i,t={}){const{sit:e=!1,lotus:n=!1,eyes:r="open",mouth:a="smile",outfit:s="kurta",plaits:o=!1,cap:l=!1,tear:c=!1}=t,f=Wh(t),{hip:u,hy:h,A:p,T:m}=f,x=s==="uniform"?"#f8f5ee":s==="gown"?"#262433":fy;return i.layer(m(d=>{if(d.beginPath(),d.ellipse(0,h+.04,.62,.6,0,0,ne),d.fill(),!o)d.beginPath(),d.moveTo(-.6,h),d.lineTo(-.63,u+.42),d.quadraticCurveTo(0,u+.22,.63,u+.42),d.lineTo(.6,h),d.closePath(),d.fill();else for(const g of[-1,1])for(let _=0;_<5;_++)d.beginPath(),d.ellipse(g*.55,h-.42-_*.19,.12,.12,0,0,ne),d.fill()}),Bu,{lip:.35}),o&&i.layer(m(d=>{for(const g of[-1,1]){const _=h-.42-.76-.12;qe(d,[[g*.55,_],[g*.55-.24,_+.12],[g*.55-.24,_-.12]]),qe(d,[[g*.55,_],[g*.55+.24,_+.12],[g*.55+.24,_-.12]])}}),M.red,{lip:.4}),i.layer(m(d=>{n?(d.beginPath(),d.ellipse(-.26,.24,.56,.2,.12,0,ne),d.fill(),d.beginPath(),d.ellipse(.26,.24,.56,.2,-.12,0,ne),d.fill()):(Lt(d,-.27,.1,.19,u-.04),Lt(d,.08,.1,.19,u-.04))}),s==="uniform"?uc:s==="gown"?"#3a3846":uy,{lip:.35}),s==="uniform"&&!n&&i.layer(m(d=>{Lt(d,-.28,.1,.21,.26),Lt(d,.07,.1,.21,.26)}),"#ffffff",{lip:.3}),n?i.layer(m(d=>{for(const g of[-1,1])d.beginPath(),d.ellipse(g*.5,.3,.12,.07,g*.4,0,ne),d.fill()}),uc,{lip:.3}):i.layer(m(d=>{for(const g of[-1,1])d.beginPath(),d.ellipse(g*.19,.09,.15,.09,0,0,ne),d.fill()}),s==="kurta"?dy:"#2a2018",{lip:.4}),i.layer(m(d=>{const g=s==="gown"?.14:n?.3:u-.16,_=e||n?.62:s==="gown"?.56:.5;d.beginPath(),d.moveTo(-_,g),d.lineTo(_,g),d.lineTo(.37,u+.64),d.quadraticCurveTo(.35,u+.76,.22,u+.78),d.lineTo(-.22,u+.78),d.quadraticCurveTo(-.35,u+.76,-.37,u+.64),d.closePath(),d.fill()}),x,{lip:.5}),s==="uniform"&&(i.layer(m(d=>{const g=u-.16,_=e?.62:.52;qe(d,[[-_,g],[_,g],[.3,u+.42],[-.3,u+.42]]),Lt(d,-.27,u+.4,.1,.36),Lt(d,.17,u+.4,.1,.36)}),"#27346a",{lip:.4}),i.layer(m(d=>qe(d,[[-.05,u+.76],[.05,u+.76],[.07,u+.38],[0,u+.3],[-.07,u+.38]])),M.red,{lip:.3})),s==="kurta"&&(i.draw(m(d=>{d.fillStyle="rgba(244,200,96,0.75)";for(const[_,y]of[[-.3,.1],[.05,.2],[.32,.02],[-.12,.4],[.2,.46]])d.beginPath(),d.arc(_,u+y,.032,0,ne),d.fill();d.fillStyle=M.gold;const g=e||n?.62:.5;Lt(d,-g,n?.3:u-.16,2*g,.05)})),i.layer(m(d=>{qe(d,[[-.32,u+.76],[-.1,u+.78],[.52,u+.02],[.3,u-.08]])}),M.creamB,{lip:.4}),i.draw(m(d=>{d.strokeStyle=M.red,d.lineWidth=.03,d.beginPath(),d.moveTo(.3,u-.06),d.lineTo(.5,u+.03),d.stroke()}))),s==="gown"&&i.layer(m(d=>{qe(d,[[-.22,u+.78],[-.05,u+.78],[-.2,u-.1],[-.36,u-.1]]),qe(d,[[.22,u+.78],[.05,u+.78],[.2,u-.1],[.36,u-.1]])}),M.red,{lip:.3}),i.layer(m(d=>{d.lineWidth=.18,d.lineCap="round",d.lineJoin="round";for(const[g,_,y]of p)d.beginPath(),d.moveTo(...g),d.lineTo(..._),d.lineTo(...y),d.stroke()}),s==="uniform"?"#ece7da":Rn(x,-.06),{lip:.35}),i.layer(m(d=>{Lt(d,-.08,u+.68,.16,.16),d.beginPath(),d.ellipse(0,h,.5,.47,0,0,ne),d.fill();for(const[,,[g,_]]of p)d.beginPath(),d.arc(g,_,.095,0,ne),d.fill()}),uc,{lip:.4}),i.layer(m(d=>{d.beginPath(),d.moveTo(-.53,h-.4),d.bezierCurveTo(-.68,h+.32,-.36,h+.58,0,h+.58),d.bezierCurveTo(.36,h+.58,.68,h+.32,.53,h-.4),d.lineTo(.42,h-.4),d.quadraticCurveTo(.45,h+.06,.27,h+.2),d.quadraticCurveTo(.04,h+.06,-.12,h+.25),d.quadraticCurveTo(-.3,h+.12,-.41,h+.04),d.quadraticCurveTo(-.45,h-.2,-.42,h-.4),d.closePath(),d.fill()}),Bu,{lip:.45}),i.draw(m(d=>{d.strokeStyle="rgba(255,240,220,0.22)",d.lineWidth=.05,d.lineCap="round",d.beginPath(),d.arc(0,h+.04,.46,.6*Math.PI,.82*Math.PI),d.stroke();const g=h-.07;d.fillStyle=Xn,d.strokeStyle=Xn;for(const _ of[-.19,.19]){if(r==="closed"){d.lineWidth=.04,d.beginPath(),d.arc(_,g-.04,.075,.15*Math.PI,.85*Math.PI),d.stroke();continue}const y=r==="wide"?.1:.085;d.beginPath(),d.ellipse(_,g,.068,y,0,0,ne),d.fill(),d.lineWidth=.03,d.beginPath(),d.moveTo(_+Math.sign(_)*.05,g+.06),d.lineTo(_+Math.sign(_)*.11,g+.1),d.stroke(),d.fillStyle="#fff",d.beginPath(),d.arc(_+.025,g+.035,.024,0,ne),d.fill(),d.fillStyle=Xn}d.fillStyle="rgba(236,112,110,0.42)";for(const _ of[-.3,.3])d.beginPath(),d.ellipse(_,h-.2,.08,.055,0,0,ne),d.fill();if(d.fillStyle="#7a2a20",d.strokeStyle="#7a2a20",d.lineWidth=.035,a==="smile"?(d.beginPath(),d.arc(0,h-.2,.07,1.15*Math.PI,1.85*Math.PI),d.stroke()):a==="o"?(d.beginPath(),d.ellipse(0,h-.25,.045,.06,0,0,ne),d.fill()):(d.beginPath(),d.moveTo(-.08,h-.2),d.arc(0,h-.2,.08,Math.PI,ne),d.closePath(),d.fill()),d.fillStyle=M.red,d.beginPath(),d.arc(0,h+.04,.032,0,ne),d.fill(),!l&&!o){d.fillStyle=M.gold;for(const _ of[-.47,.47])d.beginPath(),d.arc(_,h-.44,.05,0,ne),d.fill(),Lt(d,_-.01,h-.4,.02,.08)}c&&(d.fillStyle="#8fd0f0",d.beginPath(),d.moveTo(.27,h-.12),d.quadraticCurveTo(.33,h-.24,.27,h-.27),d.quadraticCurveTo(.21,h-.24,.27,h-.12),d.fill())})),l&&(i.layer(m(d=>{Lt(d,-.36,h+.38,.72,.22),qe(d,[[-.78,h+.62],[0,h+.8],[.78,h+.62],[0,h+.46]])}),"#262433",{lip:.5}),i.draw(m(d=>{d.strokeStyle=M.gold,d.lineWidth=.04,d.beginPath(),d.moveTo(0,h+.63),d.lineTo(.55,h+.6),d.lineTo(.6,h+.2),d.stroke(),d.fillStyle=M.gold,Lt(d,.56,h+.08,.08,.14)}))),{...f,hands:p.map(([,,d])=>f.to(...d)),head:f.to(0,h)}}function my(i={}){const{hy:t,A:e,to:n,hip:r}=Wh(i),a=[];for(let s=0;s<28;s++){const o=s/28*ne;a.push(n(Math.cos(o)*.68,t+.04+Math.sin(o)*.66))}i.cap&&a.push(n(-.84,t+.62),n(0,t+.86),n(.84,t+.62));for(const[s,o,l]of e)for(const[c,f]of[s,o,l])for(let u=0;u<8;u++){const h=u/8*ne;a.push(n(c+Math.cos(h)*.15,f+Math.sin(h)*.15))}return a.push(n(-.66,r-.2),n(.66,r-.2),n(-.66,r+.6),n(.66,r+.6)),a}function gy(i){const t=[...i].sort((n,r)=>n[0]-r[0]||n[1]-r[1]),e=[];for(const n of t){for(;e.length>=2&&(e[e.length-1][0]-e[e.length-2][0])*(n[1]-e[e.length-2][1])-(e[e.length-1][1]-e[e.length-2][1])*(n[0]-e[e.length-2][0])>=0;)e.pop();e.push(n)}return e}function xy(i,t,{y:e=0,s:n=1,col:r="#8a5234",cushion:a=null}={}){i.layer(s=>{s.save(),s.translate(t,e),s.scale(n,n),Lt(s,-.7,0,.12,2.1),Lt(s,.58,0,.12,2.1),Lt(s,-.7,1.6,1.4,.4),Lt(s,-.74,.62,1.48,.15),Lt(s,-.6,0,.1,.65),Lt(s,.5,0,.1,.65),s.restore()},r,{lip:.5}),a&&i.layer(s=>{s.save(),s.translate(t,e),s.scale(n,n),s.beginPath(),s.ellipse(0,1.8,.5,.14,0,0,ne),s.fill(),s.restore()},a,{lip:.4})}const dh=(i,t,e,n,r=n*.45)=>{i.beginPath();for(let a=0;a<10;a++){const s=Math.PI/2+a*Math.PI/5,o=a%2?r:n;a?i.lineTo(t+Math.cos(s)*o,e+Math.sin(s)*o):i.moveTo(t+Math.cos(s)*o,e+Math.sin(s)*o)}i.closePath(),i.fill()},Co=(i,t,e,n,r=0)=>{i.save(),i.translate(t,e),i.rotate(r),i.beginPath(),i.ellipse(0,0,n*.16,n*.12,-.4,0,ne),i.fill(),Lt(i,n*.1,0,n*.05,n*.62),qe(i,[[n*.1,n*.62],[n*.34,n*.46],[n*.34,n*.36],[n*.15,n*.48]]),i.restore()};function _y(){const r="#1f6b45",a="#f8f4e8";return{pts:e0(7.2,3.7,2.5,2.6,.12),paint:l=>{l.fill("#8a8f98"),l.felt(.4),l.layer(c=>Lt(c,-7.2/2,2.5,7.2,3.7),r,{lip:.9}),l.draw(c=>{c.strokeStyle=a,c.lineWidth=.08,c.strokeRect(-7.2/2+.18,2.5+.18,7.2-.36,3.7-.36);const f=-7.2/2+.5;Pe(c,"HOME  ·  घर",f,6.2-.78,.34,{color:Os,align:"left"}),Pe(c,"बोकारो स्टील सिटी",f,6.2-1.62,.58,{font:Ir,weight:400,color:a,align:"left",maxW:4.6}),Pe(c,"BOKARO STEEL CITY",f,6.2-2.5,.66,{color:a,align:"left",maxW:4.8}),Pe(c,"JHARKHAND",f,6.2-3.12,.32,{color:Ko(a,.85),align:"left"});const u=2.4,h=2.5+.45;c.fillStyle=a,c.beginPath(),c.moveTo(u-.55,h),c.quadraticCurveTo(u-.25,h+.8,u-.4,h+1.5),c.lineTo(u+.4,h+1.5),c.quadraticCurveTo(u+.25,h+.8,u+.55,h),c.closePath(),c.fill();for(const[p,m]of[[u+.8,2.1],[u+1.1,1.7],[u-.9,1.8]])Lt(c,p-.07,h,.14,m);Lt(c,u-1.2,h,2.6,.35),c.fillStyle=Ko(a,.6);for(const[p,m,x]of[[u+.85,h+2.35,.14],[u+1,h+2.6,.18],[u+1.15,h+1.95,.12],[u-.85,h+2.05,.13],[u-.7,h+2.3,.16]])c.beginPath(),c.arc(p,m,x,0,ne),c.fill()}),l.innerShade(Rn(M.ink,-.4),{alpha:.14,blurPx:8})},w:7.2,h:6.2}}function n0(i,t,e,n,r,a,s=null){const o=i/2,l=o-.16,c=[[-i/2,0],[i/2,0]],f=(h,p,m)=>{for(let x=0;x<=m;x++){const d=h+(p-h)*x/m;c.push([Math.cos(d)*o,t+Math.sin(d)*o])}};if(!s)f(0,Math.PI,26);else{const h=Math.asin(Math.min(1,(s.y0-t)/o));f(0,h,10),c.push([s.w/2,s.y0],[s.w/2,s.y1],[-s.w/2,s.y1],[-s.w/2,s.y0]),f(Math.PI-h,Math.PI,10)}return{pts:c,paint:h=>{if(h.fill(M.timber),h.felt(.5),h.layer(p=>{p.beginPath(),p.moveTo(-l,.16),p.lineTo(l,.16),p.lineTo(l,t),p.arc(0,t,l,0,Math.PI),p.closePath(),p.fill()},e,{lip:.6}),h.layer(p=>Lt(p,-l,.16,2*l,.3),n,{lip:.4,shadow:.5}),a(h),h.draw(p=>{p.fillStyle=M.gold;for(let m=0;m<=14;m++){const x=m/14*Math.PI;p.beginPath(),p.arc(Math.cos(x)*(o-.08),t+Math.sin(x)*(o-.08),.045,0,ne),p.fill()}}),r){const p=t+o*.42,m=i*.78;h.layer(x=>qe(x,[[-m/2-.18,p-.06],[-m/2,p+.2],[-m/2-.18,p+.46],[m/2+.18,p+.46],[m/2,p+.2],[m/2+.18,p-.06]]),M.creamB,{lip:.5}),h.draw(x=>zs(x,r[1],r[0],0,p+.08,.26,M.redDeep,M.red,m-.1))}},w:i,h:s?s.y1:t+o}}const qr={cooking:{x:-.62,y:.3,s:.9,arms:"stir",mouth:"open"},music:{x:0,y:.22,s:.95,sit:!0,arms:"ears",eyes:"closed",mouth:"open"},kdrama:{x:-.62,y:.2,s:.9,sit:!0,arms:"front",tear:!0},movies:{x:0,y:.2,s:.88,sit:!0,arms:"front",eyes:"wide",mouth:"o"},walks:{x:.02,y:.24,s:.92,arms:"hold"},yoga:{x:0,y:.36,s:1,lotus:!0,arms:"namaste",eyes:"closed"}},i0={cooking:["COOKING","खाना","#f6d98e","#c9a06a",i=>{i.layer(r=>{Lt(r,-1.4,2.5,1.3,.07),Lt(r,-1.3,2.36,.06,.16),Lt(r,-.25,2.36,.06,.16)},M.timber,{lip:.4}),i.layer(r=>{[["#e8b228",-1.28],["#c8402e",-.96],["#4f8a3a",-.64],["#8a5234",-.36]].forEach(([a,s])=>{r.fillStyle=a,Lt(r,s,2.57,.24,.32),r.fillStyle="#f2ecdc",Lt(r,s-.02,2.87,.28,.08)})},M.gold,{lip:.4});const t=fi(i,qr.cooking);i.layer(r=>Lt(r,.12,.16,1.42,.96),M.timber,{lip:.5}),i.draw(r=>{r.fillStyle="rgba(60,30,10,0.35)",Lt(r,.12,.62,1.42,.03),Lt(r,.82,.16,.03,.96),r.fillStyle=M.gold;for(const a of[.5,1.15])r.beginPath(),r.arc(a,.85,.04,0,ne),r.fill()}),i.layer(r=>Lt(r,.2,1.12,1.26,.14),"#4a4a52",{lip:.4}),i.glow(r=>{r.beginPath(),r.ellipse(.84,1.3,.34,.05,0,0,ne),r.fill()}),i.draw(r=>{r.fillStyle="#ff9a3c";for(let a=0;a<6;a++)r.beginPath(),r.ellipse(.56+a*.11,1.31,.03,.06,0,0,ne),r.fill()}),i.layer(r=>{r.beginPath(),r.moveTo(.34,1.62),r.lineTo(1.34,1.62),r.ellipse(.84,1.62,.5,.3,0,0,Math.PI,!0),r.fill(),Lt(r,.2,1.56,.18,.06),Lt(r,1.3,1.56,.18,.06)},"#2b2b30",{lip:.6}),i.layer(r=>{r.beginPath(),r.ellipse(.84,1.61,.45,.07,0,0,ne),r.fill()},"#e0843a",{lip:.3,shadow:0});const[e,n]=t.hands[1];i.layer(r=>{r.lineWidth=.06,r.beginPath(),r.moveTo(e-.05,n-.03),r.lineTo(.72,1.66),r.stroke(),r.beginPath(),r.ellipse(.74,1.66,.11,.05,0,0,ne),r.fill()},"#b8b8c0",{lip:.4}),i.draw(r=>{r.strokeStyle="rgba(255,255,255,0.75)",r.lineWidth=.05,r.lineCap="round";for(const a of[.6,.86,1.1])r.beginPath(),r.moveTo(a,1.78),r.bezierCurveTo(a-.14,1.95,a+.14,2.1,a,2.3),r.stroke()})}],music:["MUSIC","संगीत","#cbbbe8","#8f78b4",i=>{i.draw(a=>{a.fillStyle=M.cobalt,Co(a,-1.15,2.4,.7,-.2),Co(a,.95,2.75,.6,.25),a.fillStyle=M.red,Co(a,1.12,1.85,.5,.1),Co(a,-1.25,1.55,.45,-.1)}),xy(i,0,{y:.2,col:"#8a5234",s:.95});const t=fi(i,qr.music),[e,n]=t.head,r=.95;i.layer(a=>{a.lineWidth=.1,a.beginPath(),a.arc(e,n+.02,.66*r,.08*Math.PI,.92*Math.PI),a.stroke();for(const s of[-1,1])a.beginPath(),a.ellipse(e+s*.6*r,n-.04,.14,.21,0,0,ne),a.fill()},M.cobalt,{lip:.5}),i.layer(a=>{for(const s of[-1,1])a.beginPath(),a.ellipse(e+s*.66*r,n-.04,.06,.14,0,0,ne),a.fill()},M.red,{lip:.3}),i.layer(a=>{qe(a,[[1,.46],[1.4,.46],[1.34,.86],[1.06,.86]])},"#c4633f",{lip:.4}),i.layer(a=>{for(const[s,o,l]of[[1.2,1.15,0],[1.02,1.05,.6],[1.38,1.05,-.6]])a.beginPath(),a.ellipse(s,o,.1,.26,l,0,ne),a.fill()},M.leaf,{lip:.4})}],kdrama:["K-DRAMAS","के-ड्रामा","#f6c9cf","#d98c99",i=>{i.layer(o=>{o.beginPath(),o.moveTo(-.62-.78,.2),o.lineTo(-.62-.78,1.7),o.quadraticCurveTo(-.62-.78,2.3,-.62,2.3),o.quadraticCurveTo(-.62+.78,2.3,-.62+.78,1.7),o.lineTo(-.62+.78,.2),o.closePath(),o.fill(),Lt(o,-.62-.72,.2,1.44,.62)},"#c0485a",{lip:.6});const e=fi(i,qr.kdrama);i.layer(o=>{Lt(o,-.62-.98,.2,.3,1.15),Lt(o,-.62+.68,.2,.3,1.15),o.beginPath(),o.arc(-.62-.83,1.35,.15,0,ne),o.arc(-.62+.83,1.35,.15,0,ne),o.fill()},"#a83a4c",{lip:.5});const[n,r]=e.hands[0],a=(n+e.hands[1][0])/2;i.layer(o=>{const l=r+.02;o.beginPath(),o.moveTo(a,l-.22),o.bezierCurveTo(a-.42,l+.05,a-.24,l+.36,a,l+.18),o.bezierCurveTo(a+.24,l+.36,a+.42,l+.05,a,l-.22),o.fill()},"#ef8a9c",{lip:.5}),i.layer(o=>{Lt(o,.55,.2,.95,.56),Lt(o,.6,.2,.08,.05)},M.timber,{lip:.5}),i.layer(o=>{Lt(o,.44,.8,1.16,.86),Lt(o,.98,.76,.08,.06)},"#2a2430",{lip:.6});const s=o=>Lt(o,.52,.88,1,.7);i.layer(s,"#a9dcea",{lip:0,shadow:0}),i.draw(o=>{o.fillStyle="#5b4a6a";for(const[f,u]of[[.82,1],[1.22,-1]])o.beginPath(),o.arc(f,1.3,.08,0,ne),o.fill(),qe(o,[[f-.12,.88],[f+.12,.88],[f+.08*u,1.2],[f-.04*u,1.2]]);o.fillStyle=M.red,o.beginPath();const l=1.02,c=1.38;o.moveTo(l,c-.07),o.bezierCurveTo(l-.14,c+.02,l-.06,c+.12,l,c+.05),o.bezierCurveTo(l+.06,c+.12,l+.14,c+.02,l,c-.07),o.fill()}),i.glow(o=>{o.globalAlpha=.6,s(o)}),i.layer(o=>{Lt(o,.62,.76,.18,.18)},"#f7f1e6",{lip:.3})}],movies:["MOVIES","फ़िल्में","#4b2032","#2e1420",i=>{i.layer(n=>{for(const r of[-1,1])n.beginPath(),n.moveTo(r*1.54,3.6),n.lineTo(r*1,3.6),n.quadraticCurveTo(r*1.15,2.6,r*1.5,2.2),n.lineTo(r*1.54,2.2),n.closePath(),n.fill()},M.redDeep,{lip:.5}),i.draw(n=>{n.fillStyle=M.gold;for(const r of[-1,1])Lt(n,r*1.42-.08,2.3,.16,.1)}),i.layer(n=>{const r=(a,s)=>{n.beginPath(),n.moveTo(a,.7),n.lineTo(a,1.75),n.quadraticCurveTo(a,2.05,(a+s)/2,2.05),n.quadraticCurveTo(s,2.05,s,1.75),n.lineTo(s,.7),n.closePath(),n.fill()};r(-.6,.6),r(-1.54,-.74),r(.74,1.54),Lt(n,-1.54,.2,3.08,.55)},"#b8323a",{lip:.5});const t=fi(i,qr.movies);i.layer(n=>{for(const r of[-.72,.72])Lt(n,r-.07,.2,.14,.95)},"#3a1826",{lip:.4});const[,e]=t.hands[0];i.layer(n=>{qe(n,[[-.25,e-.22],[.25,e-.22],[.32,e+.26],[-.32,e+.26]])},"#f7f1e6",{lip:.5}),i.draw(n=>{n.fillStyle=M.red;for(const r of[-.17,.05])qe(n,[[r,e-.22],[r+.12,e-.22],[r+.15,e+.26],[r+.02,e+.26]])}),i.layer(n=>{for(const[r,a,s]of[[-.22,.32,.11],[-.06,.38,.12],[.12,.35,.12],[.26,.3,.1],[.02,.48,.1],[.45,.62,.06],[-.48,.7,.05]])n.beginPath(),n.arc(r,e+a,s,0,ne),n.fill()},"#fff3c4",{lip:.4}),i.glow(n=>{n.globalAlpha=.25,n.beginPath(),n.ellipse(0,1.9,.75,.9,0,0,ne),n.fill()})}],walks:["NATURE WALKS","सैर","#cfe6ef","#e6d3a8",i=>{i.layer(l=>{l.beginPath(),l.arc(.95,3.15,.32,0,ne),l.fill()},"#f8cf6a",{lip:.3}),i.layer(l=>{l.beginPath(),l.moveTo(-1.54,.4),l.lineTo(-1.54,1.7),l.quadraticCurveTo(-.6,2.35,.3,1.75),l.quadraticCurveTo(1,1.35,1.54,1.9),l.lineTo(1.54,.4),l.closePath(),l.fill()},"#a8cc84",{lip:.5}),i.layer(l=>{l.beginPath(),l.moveTo(-1.54,.3),l.lineTo(-1.54,1),l.quadraticCurveTo(-.4,1.35,.6,1),l.quadraticCurveTo(1.1,.85,1.54,1.15),l.lineTo(1.54,.3),l.closePath(),l.fill()},M.leafLight,{lip:.5}),i.layer(l=>{Lt(l,-1.22,1,.1,.9),Lt(l,1.12,.95,.08,.5)},M.bark,{lip:.3}),i.layer(l=>{l.beginPath(),l.arc(-1.17,2.15,.36,0,ne),l.arc(-1,1.85,.26,0,ne),l.fill(),l.beginPath(),l.arc(1.16,1.5,.24,0,ne),l.fill()},M.leaf,{lip:.5}),i.layer(l=>{l.beginPath(),l.moveTo(-.55,.16),l.quadraticCurveTo(-.1,.7,.35,1.05),l.lineTo(.55,1.05),l.quadraticCurveTo(.4,.6,.75,.16),l.closePath(),l.fill()},"#ecdcb4",{lip:.3,shadow:.3}),i.draw(l=>{for(const[c,f,u]of[[-1.35,.55,"#f2a0b4"],[-.95,.75,"#fff3c4"],[-1.2,.95,M.gold],[1,.6,"#f2a0b4"],[1.3,.85,"#fff3c4"],[.85,.9,M.gold],[-.7,.45,M.red]])l.fillStyle=u,l.beginPath(),l.arc(c,f,.05,0,ne),l.fill();l.fillStyle=M.orange;for(const[c,f,u]of[[-.09,.04,.5],[.09,.04,-.5],[-.07,-.05,-.3],[.07,-.05,.3]])l.beginPath(),l.ellipse(.98+c,2.35+f,.08,.05,u,0,ne),l.fill();l.fillStyle=Xn,Lt(l,.97,2.26,.02,.17)});const t=fi(i,qr.walks),[e,n]=t.hands[1];i.draw(l=>{l.strokeStyle=M.leafDark,l.lineWidth=.04,l.beginPath(),l.moveTo(e,n-.05),l.lineTo(e+.02,n+.36),l.stroke()}),i.layer(l=>{for(let c=0;c<6;c++){const f=c/6*ne;l.beginPath(),l.arc(e+.02+Math.cos(f)*.09,n+.42+Math.sin(f)*.09,.07,0,ne),l.fill()}},"#f08aa4",{lip:.4}),i.draw(l=>{l.fillStyle=M.gold,l.beginPath(),l.arc(e+.02,n+.42,.05,0,ne),l.fill()});const[r,a]=t.to(-.3,t.hip+.72),[s,o]=t.to(.12,t.hip+.3);i.draw(l=>{l.strokeStyle="#3a2416",l.lineWidth=.035,l.beginPath(),l.moveTo(r,a),l.lineTo(s,o),l.stroke()}),i.layer(l=>{Lt(l,s-.02,o-.16,.34,.22)},"#2a2430",{lip:.4}),i.draw(l=>{l.fillStyle="#7fb0d0",l.beginPath(),l.arc(s+.15,o-.05,.065,0,ne),l.fill(),l.fillStyle=M.red,Lt(l,s+.24,o+.01,.05,.03)})}],yoga:["YOGA","योग","#f9d5a8","#e8b682",i=>{i.draw(e=>{e.strokeStyle="rgba(245,164,66,0.45)",e.lineWidth=.06,e.lineCap="round";for(let n=0;n<12;n++){const r=n/12*ne;e.beginPath(),e.moveTo(Math.cos(r)*1.08,2.05+Math.sin(r)*1.08),e.lineTo(Math.cos(r)*1.3,2.05+Math.sin(r)*1.3),e.stroke()}}),i.layer(e=>{e.beginPath(),e.arc(0,2.05,.95,0,ne),e.fill()},"#f5a442",{lip:.4}),i.glow(e=>{e.globalAlpha=.3,e.beginPath(),e.arc(0,2.05,.95,0,ne),e.fill()}),i.layer(e=>Lt(e,-1.3,.3,2.6,.13),"#7b5aa6",{lip:.4}),fi(i,qr.yoga),i.layer(e=>{e.beginPath(),e.moveTo(.95,.5),e.lineTo(1.4,.5),e.quadraticCurveTo(1.32,.28,1.17,.28),e.quadraticCurveTo(1.02,.28,.95,.5),e.fill()},"#b8613a",{lip:.4});const t=e=>{e.beginPath(),e.moveTo(1.17,.52),e.quadraticCurveTo(1.27,.62,1.17,.8),e.quadraticCurveTo(1.07,.62,1.17,.52),e.fill()};i.layer(t,"#ffb43c",{lip:.2,shadow:0}),i.glow(t),i.layer(e=>{Lt(e,-1.38,.3,.32,.3)},"#c4633f",{lip:.4}),i.layer(e=>{for(const[n,r,a]of[[-1.22,.85,0],[-1.36,.74,.7],[-1.08,.74,-.7]])e.beginPath(),e.ellipse(n,r,.08,.22,a,0,ne),e.fill()},M.leaf,{lip:.4})}]},vy=Object.keys(i0);function My(i){const[t,e,n,r,a]=i0[i];return{...n0(3.4,3,n,r,[t,e],a),head:ea(qr[i])}}const ku={x:-.12,y:.24,s:.92,sit:!0,arms:"book"};function yy(){const a=n0(3.8,3,"#26346a","#4a3a5a",null,o=>{o.layer(h=>Lt(h,-1.42,2.5,1,1.05),M.creamB,{lip:.5}),o.layer(h=>Lt(h,-1.34,2.58,.84,.89),"#17204a",{lip:0,shadow:0}),o.draw(h=>{h.fillStyle=M.creamB,Lt(h,-.94,2.58,.04,.89),Lt(h,-1.34,3,.84,.04),h.fillStyle="rgba(255,248,220,0.8)";for(const[p,m]of[[-1.2,2.75],[-.62,3.3],[-1.25,3.32],[-.7,2.7]])h.beginPath(),h.arc(p,m,.025,0,ne),h.fill();h.fillStyle="#ffd27a",dh(h,-1.1,3.22,.12)}),o.glow(h=>dh(h,-1.1,3.22,.14)),o.layer(h=>{h.beginPath(),h.arc(1.05,3.15,.3,0,ne),h.fill()},M.creamB,{lip:.5}),o.draw(h=>{h.strokeStyle=Xn,h.lineWidth=.04,h.beginPath(),h.moveTo(1.05,3.15),h.lineTo(1.05,3.35),h.moveTo(1.05,3.15),h.lineTo(1.2,3.08),h.stroke()});const l=fi(o,ku),[c,f]=l.hands[0],[u]=l.hands[1];o.layer(h=>{const p=(c+u)/2;qe(h,[[c-.12,f-.1],[p,f-.04],[p,f+.38],[c-.12,f+.3]]),qe(h,[[u+.12,f-.1],[p,f-.04],[p,f+.38],[u+.12,f+.3]])},"#fbf6ea",{lip:.4}),o.draw(h=>{const p=(c+u)/2;h.strokeStyle="rgba(60,40,20,0.4)",h.lineWidth=.02;for(let m=0;m<4;m++){const x=f+.04+m*.07;h.beginPath(),h.moveTo(c-.04,x),h.lineTo(p-.05,x+.02),h.moveTo(p+.05,x+.02),h.lineTo(u+.04,x),h.stroke()}}),o.layer(h=>{Lt(h,-1.62,.16,3.24,.98)},M.timber,{lip:.6}),o.layer(h=>Lt(h,-1.74,1.1,3.48,.12),Rn(M.timber,-.18),{lip:.5}),o.draw(h=>{h.fillStyle="rgba(60,30,10,0.35)",Lt(h,-1.62,.7,3.24,.03),h.fillStyle=M.gold;for(const p of[-.9,.9])h.beginPath(),h.arc(p,.92,.045,0,ne),h.fill()}),o.layer(h=>{[["#c8402e",.8,0],["#2f4a9a",.72,.05],["#e4ac3c",.78,-.04],["#2f8a86",.66,.02]].forEach(([p,m,x],d)=>{h.fillStyle=p,Lt(h,-1.62+x,1.22+d*.15,m,.14)})},M.red,{lip:.35}),o.draw(h=>{h.fillStyle="rgba(255,255,255,0.85)",Lt(h,-1.5,1.27,.5,.025),Lt(h,-1.45,1.42,.45,.025),Pe(h,"NCERT",-1.24,1.68,.08,{color:"#fff"})}),o.layer(h=>{qe(h,[[.58,1.22],[.82,1.22],[.86,1.52],[.54,1.52]])},"#c98a3a",{lip:.4}),o.draw(h=>{h.fillStyle="rgba(255,240,210,0.6)",Lt(h,.55,1.46,.3,.05),h.strokeStyle="rgba(255,255,255,0.6)",h.lineWidth=.03,h.beginPath(),h.moveTo(.7,1.6),h.bezierCurveTo(.62,1.72,.78,1.82,.7,1.94),h.stroke()}),o.layer(h=>{h.beginPath(),h.ellipse(1.3,1.25,.22,.06,0,0,ne),h.fill(),h.lineWidth=.06,h.beginPath(),h.moveTo(1.3,1.25),h.lineTo(1.4,1.95),h.lineTo(1.12,2.25),h.stroke(),qe(h,[[1.18,2.42],[.9,2.02],[1.24,1.9]])},M.teal,{lip:.5}),o.draw(h=>{h.fillStyle="rgba(255,226,150,0.28)",qe(h,[[.95,2],[1.22,1.92],[1,1.22],[.2,1.22]])}),o.glow(h=>{h.globalAlpha=.5,qe(h,[[.95,2],[1.22,1.92],[1,1.22],[.2,1.22]]),h.globalAlpha=1,qe(h,[[.98,2],[1.2,1.93],[1.1,1.92]])})},{w:5.6,y0:4.5,y1:6.3}),s=a.paint;return a.paint=o=>{s(o),o.layer(l=>Lt(l,-5.6/2,4.5,5.6,6.3-4.5),Os,{lip:.9}),o.draw(l=>{l.strokeStyle=Xn,l.lineWidth=.07,l.strokeRect(-5.6/2+.16,4.5+.16,5.6-.32,6.3-4.5-.32),zs(l,"अगला स्टेशन","NEXT STATION",0,6.3-.5,.22,M.red,M.red,5.6-.8),Pe(l,"UPSC",0,4.5+.62,.66),Pe(l,"CIVIL SERVICES",0,4.5+.3,.22,{color:Rn(M.ink,.1)})}),o.innerShade(Rn(M.ink,-.4),{alpha:.12,blurPx:8})},a.head=ea(ku),a}const Hu={x:0,y:.42,s:.84,arms:"wave",outfit:"uniform",plaits:!0,mouth:"open"};function Sy(){const a=6.272413793103448,s=[[-8.6/2,0],[8.6/2,0],[8.6/2,4.5],[1.45,4.5],[1.45,5.5],[.05,a],[.05,6.95],[1.05,6.95],[1.05,7.6],[.05,7.6],[.05,7.75],[-.05,7.75],[-.05,a],[-1.45,5.5],[-1.45,4.5],[-8.6/2,4.5]],o="rgba(246,244,232,0.95)",l="#f6e39a";return{pts:s,paint:f=>{f.fill("#f1d9a6"),f.felt(.5),f.layer(x=>Lt(x,-1.45,0,2*1.45,5.5),"#f6e3b8",{lip:.6}),f.layer(x=>qe(x,[[-1.45-.12,5.5-.02],[1.45+.12,5.5-.02],[0,6.3]]),"#c4633f",{lip:.6}),f.layer(x=>{x.beginPath(),x.arc(0,5.5+.3,.2,0,ne),x.fill()},M.creamB,{lip:.4}),f.draw(x=>{x.strokeStyle=Xn,x.lineWidth=.03,x.beginPath(),x.moveTo(0,5.5+.3),x.lineTo(0,5.5+.44),x.moveTo(0,5.5+.3),x.lineTo(.1,5.5+.26),x.stroke()}),f.layer(x=>{Lt(x,-8.6/2,4.5-.22,8.6,.22),Lt(x,-1.45-.1,5.5-.2,2*1.45+.2,.2)},"#b5513a",{lip:.5}),f.layer(x=>Lt(x,-8.6/2,0,8.6,.42),"#a8513a",{lip:.5}),f.layer(x=>{Lt(x,-.95,0,1.9,.22),Lt(x,-.75,.2,1.5,.22)},M.stone,{lip:.5});const u=[];for(const x of[-8.6/2+.25,1.45+.25])for(let d=0;d<3;d++)u.push(x+d*.9);f.layer(x=>{for(const d of u)Lt(x,d,2.6,.62,.7)},"#2f6b4a",{lip:.5});const h=x=>{for(const d of u)Lt(x,d+.07,2.67,.22,.56),Lt(x,d+.33,2.67,.22,.56)};f.draw(x=>{x.fillStyle="#f3e2a8",h(x)}),f.glow(x=>{x.globalAlpha=.7,h(x)}),f.layer(x=>Lt(x,-8.6/2+.25,3.45,8.6-.5,.72),M.red,{lip:.6}),f.layer(x=>Lt(x,-8.6/2+.35,3.55,8.6-.7,.52),M.creamB,{lip:.3,shadow:0}),f.draw(x=>Pe(x,"BOKARO ISPAT SR. SEC. SCHOOL",0,3.63,.38,{color:M.redDeep,maxW:8.6-1})),f.layer(x=>Lt(x,-.75,2.66,1.5,.56),M.creamB,{lip:.4}),f.draw(x=>Pe(x,"विद्यालय",0,2.8,.3,{font:Ir,weight:400,color:M.redDeep})),f.layer(x=>{Lt(x,-.55,.42,1.1,1.58),x.beginPath(),x.arc(0,2,.55,0,Math.PI),x.fill()},M.creamB,{lip:.5}),f.layer(x=>{Lt(x,-.45,.42,.9,1.58),x.beginPath(),x.arc(0,2,.45,0,Math.PI),x.fill()},"#2f4f8a",{lip:.3});const p=fi(f,Hu);f.layer(p.T(x=>{x.lineWidth=.07,x.lineCap="round";for(const d of[-1,1])x.beginPath(),x.moveTo(d*.3,p.hip+.76),x.lineTo(d*.36,p.hip+.1),x.stroke()}),"#c8402e",{lip:.3}),f.layer(x=>{for(const d of[-1.05,1.05])qe(x,[[d-.16,.42],[d+.16,.42],[d+.2,.74],[d-.2,.74]])},"#c4633f",{lip:.4}),f.layer(x=>{for(const d of[-1.05,1.05])x.beginPath(),x.arc(d,.98,.24,0,ne),x.arc(d-.14,.86,.16,0,ne),x.arc(d+.14,.86,.16,0,ne),x.fill()},M.leaf,{lip:.5});const m=[-8.6/2+.22,1.45+.22];f.layer(x=>{for(const d of m)Lt(x,d-.08,.6,2.6,1.86)},M.timber,{lip:.6}),f.layer(x=>{for(const d of m)Lt(x,d,.68,2.44,1.7)},"#24382e",{lip:.2,shadow:0}),f.draw(x=>{const[d,g]=m.map(_=>_+1.22);Pe(x,"CLASS 10  ·  2019",d,1.98,.27,{color:l,maxW:2.2}),x.fillStyle="rgba(246,244,232,0.6)",Lt(x,d-.95,1.86,1.9,.025),Pe(x,"FINALIST",d,1.5,.2,{color:o}),Pe(x,"Science Congress",d,1.15,.24,{font:pr,weight:600,color:o,maxW:2.2}),Pe(x,"Child Rights Congress",d,.82,.24,{font:pr,weight:600,color:o,maxW:2.2}),Pe(x,"CLASS 12  ·  2021",g,1.98,.27,{color:l,maxW:2.2}),x.fillStyle="rgba(246,244,232,0.6)",Lt(x,g-.95,1.86,1.9,.025),Pe(x,"95.40%",g,1.12,.52,{color:o}),Pe(x,"HUMANITIES",g,.82,.2,{color:l}),x.strokeStyle="rgba(246,244,232,0.7)",x.lineWidth=.03,dh(x,g+.92,1.55,.1)}),f.layer(x=>Lt(x,-.05,a-.3,.1,7.75-a+.3),"#8a8f98",{lip:.3}),f.layer(x=>{x.fillStyle="#f09a36",Lt(x,.05,7.38,1,.22),x.fillStyle="#fbf8f0",Lt(x,.05,7.16,1,.22),x.fillStyle="#2e8b3e",Lt(x,.05,6.95,1,.21)},"#fbf8f0",{lip:.4}),f.draw(x=>{x.strokeStyle="#24356e",x.lineWidth=.025,x.beginPath(),x.arc(.55,7.27,.075,0,ne),x.stroke()}),f.innerShade(Rn(M.ink,-.4),{alpha:.12,blurPx:8})},w:8.6,h:7.75,head:ea(Hu),keep:[[-8.6/2+.1,.55,-8.6/2+2.75,2.5],[1.45+.1,.55,1.45+2.75,2.5],[-8.6/2+.3,3.4,8.6/2-.3,4.1],[-.9,2.65,.9,3.2]]}}const Gu={x:.55,y:.46,s:.8,arms:"wave",outfit:"gown",cap:!0,mouth:"open"};function by(i){const s=u=>4.6+(2.25-u)/2.25*1.0200000000000005,l=[[-4.7,0],[4.7,0],[4.7,4.2],[2.25,4.2],[2.25,4.6],[1,s(1)],[1,5.9]];for(let u=1;u<20;u++){const h=u/20*Math.PI;u===10?l.push([.06,5.9+1],[.06,5.9+1.42],[-.06,5.9+1.42],[-.06,5.9+1]):l.push([Math.cos(h),5.9+Math.sin(h)])}l.push([-1,5.9],[-1,s(1)],[-2.25,4.6],[-2.25,4.2],[-9.4/2,4.2]);const c="#f4ead2";return{pts:l,paint:u=>{u.fill("#b9573e"),u.felt(.5),u.marks("brick",{color:Rn("#b9573e",-.3),alpha:.3,size:.24}),u.layer(_=>Lt(_,-1,5,2,.95),"#efe3c6",{lip:.5}),u.layer(_=>{_.beginPath(),_.arc(0,5.9,1,0,Math.PI),_.closePath(),_.fill()},"#e2cfa4",{lip:.6}),u.draw(_=>{_.strokeStyle="rgba(120,80,40,0.35)",_.lineWidth=.03;for(const y of[-.6,-.25,.25,.6])_.beginPath(),_.ellipse(0,5.9,Math.abs(y),1,0,y<0?Math.PI/2:0,y<0?Math.PI:Math.PI/2),_.stroke();_.fillStyle="rgba(120,80,40,0.3)";for(const y of[-.7,-.35,0,.35,.7])Lt(_,y-.06,5.25,.12,.45)}),u.layer(_=>{Lt(_,-.06,5.9+1,.12,.3),_.beginPath(),_.arc(0,5.9+1.34,.09,0,ne),_.fill()},M.gold,{lip:.4});const h=[];for(const _ of[-9.4/2+.3,2.25+.3])for(let y=0;y<3;y++)h.push(_+y*.75);const p=(_,y,S,E,T)=>{Lt(_,y,S,E,T-E/2),_.beginPath(),_.arc(y+E/2,S+T-E/2,E/2,0,Math.PI),_.fill()};u.layer(_=>{for(const y of h)for(const S of[.75,2.1])p(_,y-.06,S-.06,.62,1.02)},c,{lip:.5});const m=_=>{for(const y of h)for(const S of[.75,2.1])p(_,y,S,.5,.9)};u.draw(_=>{_.fillStyle="#3a2a44",m(_)}),u.glow(_=>{_.globalAlpha=.55,m(_)}),u.layer(_=>{Lt(_,-9.4/2,0,9.4,.45),Lt(_,-9.4/2,4.2-.2,9.4,.2)},c,{lip:.5}),u.layer(_=>Lt(_,-2.25+.1,.45,2*2.25-.2,3),"#8f3f2c",{lip:.3,shadow:0}),u.layer(_=>qe(_,[[-2.25-.12,4.6-.02],[2.25+.12,4.6-.02],[0,5.62]]),c,{lip:.7}),u.layer(_=>{_.beginPath(),_.arc(0,4.98,.36,0,ne),_.fill()},"#fbf8f0",{lip:.4}),u.draw(_=>{_.save(),_.beginPath(),_.arc(0,4.98,.33,0,ne),_.clip(),Ba(_,i,-.31,4.66,.62,.66),_.restore()}),u.layer(_=>Lt(_,-2.25,4.02,2*2.25,4.6-4.02),c,{lip:.5}),u.draw(_=>zs(_,"धनबाद","DHANBAD",0,4.17,.26,M.redDeep,M.red,2*2.25-.4)),u.layer(_=>{for(let y=0;y<6;y++){const S=-1.9+y*.76;Lt(_,S-.15,.45,.3,2.95),Lt(_,S-.22,3.3,.44,.15),Lt(_,S-.2,.45,.4,.12)}},c,{lip:.6}),u.layer(_=>Lt(_,-9.4/2+.12,3.45,9.4-.24,.57),c,{lip:.5}),u.draw(_=>{Pe(_,"BINOD BIHARI MAHTO KOYALANCHAL UNIVERSITY",0,3.58,.3,{color:M.redDeep,maxW:9.4-.6})}),u.layer(_=>{Lt(_,-2.5,0,5,.16),Lt(_,-2.3,.15,4.6,.16),Lt(_,-2.1,.3,4.2,.16)},"#e9dcbc",{lip:.5}),u.draw(_=>{_.strokeStyle=Xn,_.lineWidth=.025,_.beginPath(),_.moveTo(-1.9,3.3),_.lineTo(-1.7,3.28),_.moveTo(1.9,3.3),_.lineTo(1.7,3.28),_.stroke()}),u.layer(_=>{Lt(_,-1.75,2.6,3.5,.7);for(const y of[-1,1])qe(_,[[y*1.75,2.6],[y*1.75,2.42],[y*1.6,2.6]])},M.red,{lip:.6}),u.draw(_=>{Pe(_,"B.A. GEOGRAPHY (HONS)",0,2.98,.24,{color:"#ffe19a",maxW:3.2}),Pe(_,"CGPA 7.31",0,2.7,.2,{color:"#fff3d8"})});const x=fi(u,Gu),[d,g]=x.hands[1];u.layer(_=>{_.save(),_.translate(d,g+.06),_.rotate(.5),Lt(_,-.07,-.22,.14,.46),_.restore()},"#fbf6ea",{lip:.4}),u.layer(_=>{_.save(),_.translate(d,g+.06),_.rotate(.5),Lt(_,-.08,-.03,.16,.06),_.restore()},M.red,{lip:.2}),u.layer(_=>{Lt(_,-.88,.46,.5,.08),Lt(_,-.66,.5,.06,.48)},M.timber,{lip:.4}),u.layer(_=>{_.beginPath(),_.arc(-.63,1.36,.4,0,ne),_.fill()},"#3f86b8",{lip:.6}),u.layer(_=>{_.beginPath(),_.ellipse(-.75,1.5,.16,.12,.4,0,ne),_.fill(),_.beginPath(),_.ellipse(-.5,1.22,.14,.16,-.3,0,ne),_.fill(),_.beginPath(),_.ellipse(-.45,1.56,.08,.06,0,0,ne),_.fill()},M.leafLight,{lip:.3}),u.draw(_=>{_.strokeStyle=M.gold,_.lineWidth=.05,_.beginPath(),_.arc(-.63,1.36,.46,-.2*Math.PI,1.2*Math.PI),_.stroke()}),u.innerShade(Rn(M.ink,-.4),{alpha:.12,blurPx:8})},w:9.4,h:5.9+1.42,head:ea(Gu),keep:[[-9.4/2+.3,3.4,9.4/2-.3,3.95],[-2.1,4,2.1,4.5],[-1.8,2.4,1.8,3.3]]}}function wy(){const a="#ffd27a",s=[[-4.53,0],[-4.2700000000000005,0],[-4.2700000000000005,3.3],[4.2700000000000005,3.3],[4.2700000000000005,0],[4.53,0],[4.53,7.6],[4.2700000000000005,7.6],[4.2700000000000005,7],[-4.2700000000000005,7],[-4.2700000000000005,7.6],[-4.53,7.6]],o=(c,f)=>{Pe(c,"NO CHILD IN A MINE,",0,3.3+1.9,.92,{color:f,maxW:8.8-1}),Pe(c,"A KILN OR A FACTORY.",0,3.3+.75,.92,{color:f,maxW:8.8-1})};return{pts:s,paint:c=>{c.fill(M.straw),c.felt(.4),c.draw(f=>{f.fillStyle=Rn(M.timber,-.25);for(const u of[-8.8/2,8.8/2])for(let h=.6;h<7.6;h+=1.1)Lt(f,u-.13,h,.13*2,.07)}),c.layer(f=>{f.beginPath(),f.moveTo(-8.8/2+.13,7),f.lineTo(8.8/2-.13,7),f.lineTo(8.8/2-.13,3.3+.2);for(let u=0;u<=16;u++){const h=4.2700000000000005-u*8.540000000000001/16;f.lineTo(h,3.3+(u%2?0:.22))}f.closePath(),f.fill()},"#24356e",{lip:.7}),c.draw(f=>{f.fillStyle=M.gold,Lt(f,-8.8/2+.13,7-.16,8.8-2*.13,.16),zs(f,"ध्रुव तारा","MY NORTH STAR",0,7-.75,.34,a),o(f,"#fff0c8")}),c.glow(f=>o(f,"#fff"))},w:8.8+.3,h:7.6}}function Ty(i,t){const e=[[-2,0],[-1.8,0],[-1.8,6.15],[-.05,6.15],[-.05,5.5],[-.6,5.5],[-1.1,5.2],[-1.45,4.4],[-1.45,2.6],[-1.1,1.8],[-.15,1.8],[-.15,1],[.15,1],[.15,1.8],[1.1,1.8],[1.45,2.6],[1.45,4.4],[1.1,5.2],[.6,5.5],[.05,5.5],[.05,6.35],[-2,6.35]],n=[[-1.1,5.2],[1.1,5.2],[1.45,4.4],[1.45,2.6],[1.1,1.8],[-1.1,1.8],[-1.45,2.6],[-1.45,4.4]];return{pts:e,paint:a=>{a.fill(M.straw),a.felt(.4),a.layer(s=>qe(s,n),"#f2a640",{lip:.7}),a.draw(s=>{s.fillStyle="rgba(255,240,200,0.35)",qe(s,[[-1.1,5.2],[-.35,5.2],[-.5,1.8],[-1.1,1.8],[-1.45,2.6],[-1.45,4.4]]),s.fillStyle=M.red,Lt(s,-1.45,4.25,2.9,.15),Lt(s,-1.45,2.6,2.9,.15),qe(s,[[-.6,5.5],[.6,5.5],[1.1,5.2],[-1.1,5.2]]);for(const c of[-.75,0,.75])s.fillStyle="rgba(150,60,20,0.22)",Lt(s,c-.02,1.85,.04,3.3);Pe(s,i,0,3.15,1.05,{color:"#2a1608",maxW:2.6}),Pe(s,"MILLION",0,2.82,.26,{color:M.redDeep});const o=Jo(t,.23,1.85,pr,600).slice(0,2),l=o.length>1?4.88:4.72;o.forEach((c,f)=>Pe(s,c,0,l-f*.28,.23,{font:pr,weight:600,color:"#2a1608",maxW:f?2.2:1.95})),s.fillStyle=M.red;for(const c of[-.12,0,.12])Lt(s,c-.03,1,.06,.8)}),a.glow(s=>{s.globalAlpha=.32,qe(s,n)})},w:3.5,h:6.4,cx:-.27}}function Ey(i,t,e){const r=3*(i?i.naturalWidth/i.naturalHeight:.66),a=.95,s=2.3,o=2.45,l=1.5;return{pts:[[-1.2,0],[-1,0],[-1,a],[1,a],[1,0],[1.2,0],[1.2,a],[l,a],[l,s],[r/2+.1,s],[r/2+.1,o+3+.1],[-r/2-.1,o+3+.1],[-r/2-.1,s],[-l,s],[-l,a],[-1.2,a]],paint:u=>{u.fill(Rn(M.timber,-.15)),u.felt(.5),u.layer(h=>Lt(h,-l,a,l*2,s-a),M.creamB,{lip:.6}),u.draw(h=>{const p=t.toUpperCase(),m=l*2-.3;let x=.34;for(;x>.22&&Jo(p,x,m,Zo,800).length>2;)x-=.02;const d=Jo(p,x,m,Zo,800).slice(0,2),g=s-.16-x;d.forEach((_,y)=>Pe(h,_,0,g-y*x*1.02,x,{color:M.redDeep,maxW:m})),Pe(h,e,0,a+.2,.22,{font:pr,weight:600,maxW:m,color:Rn(M.ink,.15)})}),u.layer(h=>{h.fillStyle=Xn,Lt(h,-r/2-.05,o-.05,r+.1,3+.1),Ba(h,i,-r/2,o,r,3)},Xn,{lip:.5}),u.draw(h=>{h.fillStyle="rgba(0,0,0,0.16)",Lt(h,-r/2,o,.1,3),h.fillStyle=M.red,qe(h,[[r/2-.55,o+3],[r/2-.3,o+3],[r/2-.3,o+3-.7],[r/2-.425,o+3-.58],[r/2-.55,o+3-.7]])})},w:Math.max(l*2,r+.2),h:o+3+.1}}function Ay(i,t){return{pts:[[-1.5,0],[-1.25,0],[-.9,1.3],[.9,1.3],[1.25,0],[1.5,0],[1.55,1.3],[1.55,5.2],[-1.55,5.2],[-1.55,1.3]],paint:o=>{o.fill(M.timber),o.felt(.6),o.layer(l=>Lt(l,-3.1/2,1.3,3.1,3.9),"#fbf8f0",{lip:.7}),o.draw(l=>{l.fillStyle=Xn,Lt(l,-3.1/2+.17,1.3+.78,3.1-.34,3.9-.95),Ba(l,i,-3.1/2+.19,1.3+.8,3.1-.38,3.9-.99),Pe(l,t,0,1.3+.3,.3,{font:pr,weight:600,maxW:3.1-.4,color:Rn(M.ink,.15)})})},w:3.1,h:1.3+3.9}}function Ry({H:i,TRACK:t,keep:e,put:n,art:r,beats:a,lampPost:s,person:o,resK:l=1,printFirst:c=1/0}){let f=null;const u=[],h=[],p=[],m=[],x=[];let d=null,g=null;const _=L=>{const D=t.at(L%t.len),U=D.t,R=new W(-U.z,0,U.x);R.z>0&&R.negate();let I=Math.atan2(-U.z,U.x);return Math.cos(I)<0&&(I+=Math.PI),{p:D.p,t:U,n:R,yaw:I,sgn:Math.sign(Math.cos(I)*U.x-Math.sin(I)*U.z)||1}},y=(L,D)=>{const U=_(L);return[U.p.x+U.n.x*D,U.p.z+U.n.z*D]},S=(L,D)=>[Math.cos(L)*D,-Math.sin(L)*D],E=(L,D,U,R,I={})=>{const O=i.popup(D.pts,D.paint,{x:U,z:R,yaw:I.yaw??null,res:(I.res??1.4)*l,cross:I.cross||!1,scale:I.scale??1,effects:I.effects??null,defer:I.defer??f});return i.glowing(O.group),n(O,U,R,{big:!0}),L&&L.push(O),I.pick&&(O.group.userData.pick=I.pick,h.push(O.group)),O},T=(L,D,U)=>{for(let R=-D/2-.8;R<=D/2+.8;R+=1.4){for(const I of[U-2.2,U,U+1.4])e(...y(L+R,I),1.4);for(let I=-4.5;I>-26;I-=3)e(...y(L+R,I),2.4)}},v=(L,D,U,{off:R=5.4,res:I=2.4,pick:O=null,small:B=!1}={})=>{const H=_(D.s),et=D.s-(U.cx||0)*H.sgn,[Z,nt]=y(et,R);if(T(D.s,U.w,R),g=E(L,U,Z,nt,{yaw:H.yaw,res:I,effects:1,pick:O}),U.head){const[Et,zt,Ht=.6,Bt=zt-.75]=U.head;d={x:Z+Math.cos(H.yaw)*Et,y:zt,z:nt-Math.sin(H.yaw)*Et,r:Ht,cy:Bt,lx:Et,card:g.pivot.children[0],narrow:!!U.narrow,keep:U.keep||null}}const[rt,Rt]=y(D.s,R),at={x:rt,z:Rt,yaw:H.yaw};return B?{...at,y:U.h*.52,w:U.w*1.5,h:U.h*1.55,pitch:19}:{...at,y:U.h*.48,w:U.w*1.1,h:U.h*1.3,pitch:17}},A=[];a.forEach(L=>{if(L.kind==="end"||L.kind==="poster")return;const D=L.s-(L.half||3),U=L.s+(L.half||3),R=A[A.length-1];R&&R.ch===L.ch&&D-R.s1<8?(R.s1=Math.max(R.s1,U),R.n++,R.kinds.add(L.kind)):A.push({ch:L.ch,s0:D,s1:U,n:1,kinds:new Set([L.kind])})});const X=["hobby","school","college","upsc","book","photo","stat","cinema"];A.forEach((L,D)=>{for(let I=L.s0-1.5;I<L.s1+1.5;I+=8){const O=Math.min(8,L.s1+1.5-I);if(O<1)break;const B=_(I+O/2),[H,et]=y(I+O/2,2.75);E(null,hy(O+.05),H,et,{yaw:B.yaw,res:1.1})}const U=A[D-1],R=A[D+1];if((!U||L.s0-U.s1>7)&&s(...y(L.s0-3.2,3.3),.85),(!R||R.s0-L.s1>7)&&s(...y(L.s1+3.2,3.3),.85),![...L.kinds].some(I=>X.includes(I)))for(let I=0;I<Math.min(4,1+L.n);I++)o(...y(L.s0+(L.s1-L.s0)*((I+.5)/Math.min(4,1+L.n))+.9,3.5+I%2*.35),.95)});let F=null;return a.forEach((L,D)=>{const U=[];u.push(U),f=D>=c?D:null;let R=null,I=null;d=null;const O=B=>({kind:"her",i:D,id:B});switch(L.kind){case"hoarding":{R=v(U,L,oy(r.photo),{off:6.2,res:2.6,pick:O("top")});const[B,H]=y(L.s-7.4,3.6);E(U,ay(),B,H,{cross:!0,res:1.6,pick:{kind:"text",id:"contact"}});break}case"home":R=v(U,L,_y(),{pick:{kind:"text",id:"about"}});break;case"hobby":R=v(U,L,My(vy[L.i]),{off:4.8,small:!0,pick:O("about")});break;case"school":R=v(U,L,Sy(),{off:6,res:2.6,pick:O("journey")}),R={...R,w:R.w*.9,y:R.y-.3};break;case"college":R=v(U,L,by(r.seal),{off:6.2,res:2.6,pick:O("journey")}),R={...R,w:R.w*.9,y:R.y-.3};break;case"upsc":R=v(U,L,yy(),{off:5,small:!0,pick:O("journey")}),R={...R,y:R.y+.5,w:R.w*1.1};break;case"star":{R=v(U,L,wy(),{off:5.6,pick:{kind:"text",id:"north-star"}});const[B,H]=y(L.s+6,5);E(U,ry(),B,H,{cross:!0,res:1.6,scale:1.15,pick:{kind:"text",id:"north-star"}}),i.lamp(B,7.4,H+.8,1.4,12);const[et,Z]=y(L.s+1.5,5.6);R={...R,x:et,z:Z,w:R.w+3.6,y:4.3,h:10.2};break}case"stat":{R=v(U,L,Ty(L.num,L.cap),{off:5,small:!0,pick:{kind:"text",id:"north-star"}});const[B,H]=y(L.s,5);i.lamp(B,3.6,H+1.2,.9,6);break}case"book":R=v(U,L,Ey(r.covers[L.i],L.short||L.title,L.by),{off:4.6,small:!0,pick:{kind:"full",sel:"#books",i:L.i}});break;case"photo":R=v(U,L,Ay(r.photos[L.i],L.short||L.title),{off:4.8,small:!0,pick:{kind:"full",sel:"#walks",i:L.i}});break;case"stage":{R=v(U,L,ly(),{off:6.2,res:2.4,pick:O("stage-sec")}),R={...R,w:R.w*1.07},i.lamp(R.x,6.4,R.z+2.2,1.1,11);break}case"cinema":{const B=cy(r.posters);R=v(U,L,B,{off:6.4,res:2.6,pick:{kind:"slots",sel:"#watch",slots:B.slots,board:B.board,id:"watch",her:D}}),F={fc:R,slots:B.slots,board:B.board,s:L.s,h:g},R={...R,y:5.6,w:B.w*1.08,h:B.h*1.18,pitch:13},i.lamp(R.x,9.2,R.z+2.5,1.1,14);break}case"poster":{const B=F.slots.find(Rt=>Rt.i===L.i),H=F.board,et=(B.x0+B.x1)/2*.12,[Z,nt]=S(F.fc.yaw,et),rt=10.75;R={x:F.fc.x+Z,z:F.fc.z+nt,yaw:F.fc.yaw,y:(B.y0-.1+rt)/2,w:(H.x1-H.x0)*1.13,h:(rt-B.y0+.1)*1.08,pitch:8},I={card:F.h.pivot.children[0],board:H,slot:B};break}}p.push(R),m.push(d),x.push(I)}),{sets:u,picks:h,focus:p,heads:m,screens:x}}const Cy=4.6,Py=84;async function Uy({quality:i="high",reduced:t=!1,onStatus:e=()=>{},stations:n=[],art:r=null,startS:a=Py}={}){let s=performance.now(),o=24,l=null;const c=async()=>{performance.now()-s>o&&(l==null||l(),await new Promise(z=>setTimeout(z,o>10?0:16)),s=performance.now())},f=i!=="high",u=i==="lite",h=(a%De.len+De.len)%De.len,p=De.at(h).p,m=lM({bounds:al,ground:M.map,stock:"#f8f1e2",heroHeight:3.6,view:{pitch:30,dist:55,fov:26,target:[p.x,1.6,p.z]},light:{...uM,mapSize:u?1024:f?2048:4096},lens:{...dM,...u?{taps:16,ao:.6}:f?{taps:24,ao:.8}:{}},maxPixelRatio:u?1.5:2,moods:pM,autoOpen:!1,roam:!0,crossTurn:30});Zd(u?.62:f?.8:1.05);const{scene:x,renderer:d}=m;e("ground");const g=SM(f?512:1024),_=await bM({ppu:u?7:f?9:16,tile:g,tick:c,paperSheet:m.paper.sheet});wM(x,d,m.paper,_,g),await c(),e("pieces");const y=await iy(m,{res:f?.8:1,tick:c}),S=new Map,E=(z,P)=>`${Math.floor(z/4)},${Math.floor(P/4)}`,T=(z,P,G)=>{const J=E(z,P);S.has(J)||S.set(J,[]),S.get(J).push([z,P,G])},v=(z,P,G)=>{const J=Math.floor(z/4),Mt=Math.floor(P/4);for(let tt=-2;tt<=2;tt++)for(let it=-2;it<=2;it++){const dt=S.get(`${J+tt},${Mt+it}`);if(dt){for(const[Ct,yt,$t]of dt)if((Ct-z)**2+(yt-P)**2<($t+G)**2)return!1}}return!0},A=(z,P,G=0)=>!$r(z,P)&&!bs(z,P)&&Ca(z,P)>1+G&&De.dist(z,P)>3+G&&cc(z,P)>.5+G,X=[];let F=null;const L=(z,P,G,J={})=>{const Mt={h:z,x:P,z:G,...J};return X.push(Mt),F&&F.push(Mt),z},D=kn(4242),U=(z,P)=>z+D()*(P-z),R=z=>z[Math.floor(D()*z.length)],I=(z,P)=>{let G=Math.atan2(-P,z);return Math.cos(G)<0&&(G+=Math.PI),G},O=(z,P)=>Math.atan2(0,1)*0+(D()-.5)*.5,B={chimneys:[],flowers:[],floaters:[],grazers:[]};let H=0;const et=async()=>{++H%6===0&&await c()},Z=(z,P,G=1,J=null)=>{const Mt=J??R(y.treeV),tt=m.popup(Mt.pts,null,{materials:Mt.mats,x:z,z:P,cross:!0,scale:G*U(.88,1.1),sway:.6});return T(z,P,2.2*G),B.flowers.push([z,P]),L(tt,z,P)},nt=(z,P,G=1)=>{const J=R(y.pineV),Mt=m.popup(J.pts,null,{materials:J.mats,x:z,z:P,cross:!0,scale:G*U(.85,1.12),sway:.35});return T(z,P,1.7*G),L(Mt,z,P)},rt=(z,P,G=1,J=null)=>{const Mt=R(y.bushV),tt=m.popup(Mt.pts,null,{materials:Mt.mats,x:z,z:P,yaw:J??O(),scale:G*U(.85,1.15),sway:.4});return T(z,P,1.4*G),L(tt,z,P)},Rt=(z,P,G,J=1)=>{const Mt=R(y.hedgeV),tt=m.popup(Mt.pts,null,{materials:Mt.mats,x:z,z:P,yaw:G,scale:J,sway:.25});return T(z,P,1.7*J),L(tt,z,P)},at=(z,P)=>{const G=R(y.hayV),J=m.popup(G.pts,null,{materials:G.mats,x:z,z:P,cross:!0,scale:U(.85,1.1)});return T(z,P,1.3),L(J,z,P)},Et=(z,P,G)=>{const J=R(y.fenceV),Mt=m.popup(J.pts,null,{materials:J.mats,x:z,z:P,yaw:G});return T(z,P,1.6),L(Mt,z,P)},zt=(z,P,G=1)=>{const J=m.popup(y.lampPts,null,{materials:y.lampMats,x:z,z:P,cross:!0,scale:G});return T(z,P,.6),F||m.lamp(z,3.4*G,P+.3,.7,9),m.glowing(J.group),J.group.traverse(Mt=>{Mt.isMesh&&(Mt.userData.setGlow=tt=>{const it=Mt.material[0];it.emissiveMap&&(it.emissiveIntensity=tt)})}),L(J,z,P)},Ht=(z,P,G=1)=>{const J=R(y.people),Mt=m.popup(J.pts,null,{materials:J.mats,x:z,z:P,yaw:O(),scale:G*U(.95,1.08)});return T(z,P,.5),L(Mt,z,P)},Bt=(z,P)=>{const G=R(y.sheepV),J=m.popup(G.pts,null,{materials:G.mats,x:z,z:P,yaw:O(),scale:U(.9,1.1)});return T(z,P,.9),B.grazers.push(J),L(J,z,P)},Kt=(z,P,G,J,{chimney:Mt=!0,scale:tt=1}={})=>{const it=y.house(z);if(Mt){const Ct=y.stamp(y.chimPts,y.chimMats);Ct.position.set(z.w*(D()<.5?.25:-.25),-.3,-.2),it.userData.ridge.add(Ct)}const dt=m.popup(null,null,{node:it,x:P,z:G,yaw:J,scale:tt,height:z.wallH+z.roofH});return m.glowing(dt.group),T(P,G,Math.max(z.w,z.d)*.62*tt),Mt&&B.chimneys.push({object:dt.group,offset:[z.w*.25,z.wallH+z.roofH*.6,-z.d*.2]}),L(dt,P,G,{big:!0})},ce=[];y.SCHEMES.forEach((z,P)=>{ce.push({key:`tall${P}`,o:{w:3.4,d:3.4,wallH:5.4,roofH:2.7,scheme:z,floors:2,cols:2,door:.5}}),ce.push({key:`narrow${P}`,o:{w:2.8,d:3.1,wallH:6.6,roofH:2.5,scheme:z,floors:3,cols:1,door:.5}}),ce.push({key:`cottage${P}`,o:{w:4.2,d:3.6,wallH:3.3,roofH:2.5,scheme:z,floors:1,cols:2,door:.5}})});const te=(z,P)=>{const G=ce.find(J=>J.key===`${z}${P%y.SCHEMES.length}`);return y.houseDesign(G.key,G.o)};x.add(y.track());const ie=y.engine(),Q=[0,1,2,3].map(z=>y.carriage(z)),N=[ie,...Q];for(const z of N)z.traverse(P=>{P.isMesh&&(P.castShadow=!0,P.receiveShadow=!0)}),x.add(z);m.glowing(ie);for(const z of Q)m.glowing(z);const Y=[0];{let z=ie.userData.length/2;for(const P of Q)z+=.55+P.userData.length/2,Y.push(-z),z+=P.userData.length/2}const K={p:new W,t:new W,grade:0},ct={p:new W,t:new W,grade:0},q={s:h,speed:Cy,pos:new W,dir:new W(1,0,0),wheel:0};function bt(z){N.forEach((P,G)=>{const J=z+Y[G],Mt=P.userData.length/2-.3;De.at(J+Mt,K),De.at(J-Mt,ct),P.position.set((K.p.x+ct.p.x)/2,(K.p.y+ct.p.y)/2+.12,(K.p.z+ct.p.z)/2);const tt=K.p.x-ct.p.x,it=K.p.z-ct.p.z,dt=K.p.y-ct.p.y;P.rotation.set(0,Math.atan2(-it,tt),Math.atan2(dt,Math.hypot(tt,it)),"YZX")}),De.at(z-8,K),q.pos.copy(K.p),q.dir.copy(K.t)}bt(h);const ot=[];for(const z of N)z.traverse(P=>{P.userData.wheel&&ot.push(P)});e("landmarks");{const z=m.popup(null,null,{node:y.barn(),x:22,z:6.5,yaw:Math.PI/2-.35,height:6.6});m.glowing(z.group),T(22,6.5,4.4),L(z,22,6.5,{big:!0})}{const z=m.popup(null,null,{node:y.silo(611),x:29.5,z:4,height:7.8});T(29.5,4,1.8),L(z,29.5,4,{big:!0})}const wt=y.windmill(733);{const z=m.popup(null,null,{node:wt,x:51,z:-4,yaw:-.4,height:7.6});T(51,-4,2.8),L(z,51,-4,{big:!0})}m.onStep(z=>{wt.userData.sails.rotation.z=-z*.55}),Kt(te("cottage",5),12,7.5,-.15),Kt(te("cottage",2),-12,35,.2),Kt(te("cottage",0),20,39,-.1),Kt(te("cottage",7),-6,6,.25),await c(),m.lamp(-60,2.4,12,1.2,12);for(const z of[-70,-64,-58])m.lamp(z+1.5,3.4*.85,13.2+.3,.7,9);for(let z=yn.x0+3;z<yn.x1;z+=7)m.lamp(z,3.4*.9,yn.z-1.6+.3,.7,9);{let z=0,P=1e9;for(let it=0;it<De.len;it+=.5){const dt=De.at(it).p;if(dt.z<5)continue;const Ct=Math.abs(Ca(dt.x,dt.z)+4);Ca(dt.x,dt.z)<0&&Ct<P&&(P=Ct,z=it)}const G=De.at(z),J=Math.atan2(-G.t.z,G.t.x),Mt=13,tt=[[-Mt/2,0],[Mt/2,0],[Mt/2-.6,1.3],[-Mt/2+.6,1.3]];for(const it of[1,-1]){const dt=y.stamp(tt,y.print(tt,uh({stone:M.stone,frieze:!1,arches:[[0,6.8,.05]]}),{folds:[]}));dt.position.set(G.p.x-G.t.z*it*1.75,0,G.p.z+G.t.x*it*1.75),dt.rotation.y=J+(it<0?Math.PI:0),x.add(dt)}}await c();const{sets:xt,picks:kt,focus:k,heads:It,screens:pt}=Ry({H:m,TRACK:De,keep:T,put:L,art:r,beats:n,lampPost:zt,person:Ht,resK:u?.7:f?.72:1,printFirst:1});await c();const Ut=async()=>{{const tt=y.station(),it=m.popup(null,null,{node:tt,x:-60,z:9.6,yaw:.04,height:7});m.glowing(it.group),T(-60,9.6,6.5),L(it,-60,9.6,{big:!0})}{const tt=m.popup(null,null,{node:y.clockTower(817),x:-49.5,z:6.5,yaw:-.1,height:14});m.glowing(tt.group),T(-49.5,6.5,2.6),L(tt,-49.5,6.5,{big:!0})}for(const[tt,it]of[[-66,12.6],[-63.5,12.9],[-56,12.7],[-53,12.4],[-61.2,13]])Ht(tt,it);for(const tt of[-70,-64,-58])zt(tt+1.5,13.2,.85);for(let tt=yn.x0+3;tt<yn.x1;tt+=7)zt(tt,yn.z-1.6,.9);for(const[tt,it]of[[-79,22],[-71,21.8],[-47,22.3],[-41,21.5]]){const dt=R(y.cargoV),Ct=m.popup(dt.pts,null,{materials:dt.mats,x:tt,z:it,yaw:O()});T(tt,it,1.2),L(Ct,tt,it)}for(const[tt,it]of[[-75,23.4],[-73.8,23],[-51,23.5],[-38.5,23.6],[-68,22.6]])Ht(tt,it,.95);{const it=bn.rect(12.5,1.4).map(([Ct,yt])=>[Ct,yt-.6]),dt=y.print(it,uh({stone:M.lilac,frieze:!0}),{folds:[]});for(let Ct=yn.x0+12.5/2;Ct<yn.x1+1;Ct+=12.5){const yt=y.stamp(it,dt);yt.position.set(Ct,0,yn.z+.1),yt.receiveShadow=!0,x.add(yt)}}{const tt=(Yo.x0+Yo.x1)/2;let it=null;for(const yt of De.pts)yt.z<-30&&(!it||Math.abs(yt.x-tt)<Math.abs(it.x-tt))&&(it=yt);const{t:dt}=De.at(De.nearest(it.x,it.z).s),Ct=y.viaduct();Ct.position.set(it.x,0,it.z),Ct.rotation.y=Math.atan2(-dt.z,dt.x),x.add(Ct);for(let yt=-24;yt<=24;yt+=3)T(it.x+dt.x*yt,it.z+dt.z*yt,2.6)}await c();for(let tt=yn.x0+1;tt<yn.x1-1;tt+=2.6)for(let it=15.5;it<yn.z-1.2;it+=2.4){const dt=tt+(D()-.5)*1.6,Ct=it+(D()-.5)*1.2,yt=D();if(!(De.dist(dt,Ct)<2.6||cc(dt,Ct)<.6||bs(dt,Ct)||yt>.5)){if(yt<.16)v(dt,Ct,1.5)&&Z(dt,Ct,U(.75,.9));else if(yt<.3)v(dt,Ct,1)&&rt(dt,Ct,.75);else if(yt<.42)v(dt,Ct,.6)&&Ht(dt,Ct,.95);else if(v(dt,Ct,1.1)){const $t=R(y.cargoV),Qt=m.popup($t.pts,null,{materials:$t.mats,x:dt,z:Ct,yaw:O()});T(dt,Ct,1.1),L(Qt,dt,Ct)}}}for(const[tt,it,dt]of[[-70,33,"sail"],[-52,30.5,"row"],[-84,30,"row"],[-44,36,"sail"],[-62,41,"row"],[-92,38,"sail"],[-30,45,"row"],[-77,48,"sail"],[-58,29.5,"row"],[-40,31,"row"],[-66,37,"row"],[-49,44,"sail"]]){const Ct=R(dt==="sail"?y.sailV:y.rowV),yt=m.popup(Ct.pts,null,{materials:Ct.mats,x:tt,z:it,yaw:O(),scale:dt==="sail"?1.25:1.1,sway:.3});B.floaters.push(yt),L(yt,tt,it)}await c(),e("town");{let tt=0;for(let it=2;it>=-28;it-=5.2)for(let dt=-94;dt<=-38;dt+=3.9+D()*.8){const Ct=dt+(D()-.5)*.8,yt=it+(D()-.5)*1.2;if(!jd(Ct,yt)||!A(Ct,yt,1.2)||cc(Ct,yt)<1.8||Ra(Ct,yt)<4||!v(Ct,yt,1.9))continue;const $t=it>-2?R(["tall","narrow","cottage"]):R(["tall","narrow","narrow","tall","cottage"]);Kt(te($t,tt++*3+Math.floor(D()*3)),Ct,yt,(D()-.5)*.45),await et()}}e("hills");const z=(tt,it,dt,Ct=1)=>{const yt=y.hillV[dt%y.hillV.length],$t=(D()-.5)*.35;yt.forEach((Qt,Wt)=>{const ue=Wt*1.1*Ct,Oe=tt+Math.sin($t)*ue,Ve=it+Math.cos($t)*ue,Tn=m.popup(Qt.pts,null,{materials:Qt.mats,x:Oe,z:Ve,yaw:$t,scale:Ct});L(Tn,Oe,Ve,{big:!0})}),T(tt,it+1,6.4*Ct)};for(let tt=-52;tt>=-84;tt-=7.5)for(let it=-96;it<=44;it+=11+D()*5){const dt=it+(D()-.5)*9,Ct=tt+(D()-.5)*6;D()<.22||$r(dt,Ct)||Ra(dt,Ct)<3||Ca(dt,Ct)<5||De.dist(dt,Ct)<9||!v(dt,Ct,5)||(z(dt,Ct,Math.floor(D()*4),U(.8,1.35)),await et())}for(const[tt,it]of[[-44,-24],[-12,-28],[6,-26],[-36,-56],[-18,-54]])v(tt,it,5)&&A(tt,it,3)&&z(tt,it,Math.floor(D()*4),1.05);await c(),e("fill");const P=(tt,it)=>.5+.24*Math.sin(tt*.11+1.3)*Math.sin(it*.13+.4)+.16*Math.sin(tt*.21+it*.15+2.1)+.1*Math.sin(tt*.05-it*.31+.7),G=(tt,it)=>.5+.25*Math.sin(tt*.07+4.1)*Math.sin(it*.09+4.1*1.7)+.15*Math.sin(tt*.17-it*.11+4.1*2.3)+.1*Math.sin(tt*.031+it*.043+4.1);for(let tt=0;tt<De.len;tt+=7.2){const it=De.at(tt),dt=-it.t.z,Ct=it.t.x;for(const yt of[5.2,-5.4,10.5,-10.8]){const $t=it.p.x+dt*yt,Qt=it.p.z+Ct*yt;Er($t,Qt)!=="farm"||!A($t,Qt,.6)||D()<.22||Math.abs(yt)>8&&D()<.4||v($t,Qt,2.2)&&Rt($t,Qt,I(it.t.x,it.t.z)+(D()-.5)*.12,U(.9,1.1))}if(tt%21.6<7.2){const yt=D()<.5?3.4:-3.4,$t=it.p.x+dt*yt,Qt=it.p.z+Ct*yt;(Er($t,Qt)==="farm"||Er($t,Qt)==="wood")&&v($t,Qt,.6)&&!$r($t,Qt)&&zt($t,Qt,.75)}await et()}const J=(tt,it,dt)=>{const Ct=R(y.stripV),yt=m.popup(Ct.pts,null,{materials:Ct.mats,x:tt,z:it,yaw:dt,scale:U(.9,1.1),sway:.3});return T(tt,it,1),L(yt,tt,it)},Mt=(tt,it)=>{const dt=R(y.tuftV),Ct=m.popup(dt.pts,null,{materials:dt.mats,x:tt,z:it,yaw:O(),scale:U(.85,1.2),sway:.4});return T(tt,it,.45),L(Ct,tt,it)};for(let tt=0;tt<De.len;tt+=1.3){const it=De.at(tt),dt=-it.t.z,Ct=it.t.x,yt=I(it.t.x,it.t.z);for(const $t of[1,-1,1,-1]){const Qt=$t*U(3.6,15),Wt=it.p.x+dt*Qt+(D()-.5)*1.5,ue=it.p.z+Ct*Qt+(D()-.5)*1.5,Oe=Er(Wt,ue);if(Oe!=="farm"&&Oe!=="wood"&&Oe!=="hills"||!A(Wt,ue,.3)||Ra(Wt,ue)<1)continue;const Ve=D();Ve<.3?v(Wt,ue,.9)&&J(Wt,ue,yt+(D()-.5)*.1):Ve<.62?v(Wt,ue,.4)&&Mt(Wt,ue):Ve<.74?v(Wt,ue,.7)&&nt(Wt,ue,U(.5,.7)):Ve<.86?v(Wt,ue,1.2)&&Z(Wt,ue,U(.75,.95)):Ve<.93?v(Wt,ue,1)&&Et(Wt,ue,yt):v(Wt,ue,.5)&&Bt(Wt,ue)}await et()}for(let tt=0;tt<De.len;tt+=2.2){const it=De.at(tt);let dt=-it.t.z,Ct=it.t.x;if(Ct<0&&(dt=-dt,Ct=-Ct),!(Ct<.35)){for(let yt=0;yt<3;yt++){const $t=U(9,30),Qt=it.p.x+dt*$t+(D()-.5)*2,Wt=it.p.z+Ct*$t+(D()-.5)*2,ue=Er(Qt,Wt);if(ue!=="farm"&&ue!=="wood"&&ue!=="hills"||!A(Qt,Wt,.8)||Ra(Qt,Wt)<2.5)continue;const Oe=D(),Ve=$t>16?U(1.15,1.45):U(.95,1.15);Oe<.42?v(Qt,Wt,1.8*Ve)&&Z(Qt,Wt,Ve):Oe<.6?v(Qt,Wt,1.4*Ve)&&nt(Qt,Wt,Ve*.95):Oe<.78?v(Qt,Wt,1.9)&&Rt(Qt,Wt,I(1,(D()-.5)*.4),U(1,1.2)):Oe<.88?v(Qt,Wt,1.3)&&rt(Qt,Wt,Ve):Oe<.95?$t>22&&v(Qt,Wt,3.4)&&Kt(te("cottage",Math.floor(D()*24)),Qt,Wt,(D()-.5)*.5,{scale:U(.95,1.1)}):v(Qt,Wt,1.4)&&at(Qt,Wt)}await et()}}for(let tt=-88;tt<=64;tt+=3)for(let it=-110;it<=60;it+=3){const dt=it+(D()-.5)*2.4,Ct=tt+(D()-.5)*2.4,yt=Er(dt,Ct);if(yt==="map"||yt==="sea"||yt==="river"||yt==="quay"||!A(dt,Ct,.4)||Ra(dt,Ct)<1.5)continue;const $t=P(dt,Ct),Qt=D();if(yt==="town")Qt<.45&&v(dt,Ct,1.4)&&(Qt<.2?Z(dt,Ct,.8):rt(dt,Ct,.8));else if(yt==="wood"||yt==="hills")$t>(yt==="wood"?.22:.36)&&v(dt,Ct,1.7)?Qt<.8?nt(dt,Ct,yt==="hills"?1.1:U(.9,1.25)):Z(dt,Ct):Qt<.35&&v(dt,Ct,1.2)&&rt(dt,Ct);else{const Wt=G(dt,Ct);if(Wt>.8&&De.dist(dt,Ct)>24){Qt<.28&&v(dt,Ct,1.4)&&at(dt,Ct);continue}if(Wt>.72&&De.dist(dt,Ct)>24)continue;if($t>.56&&v(dt,Ct,1.6))Qt<.75?Z(dt,Ct):nt(dt,Ct,U(.6,.85));else if($t>.36&&Qt<.7&&v(dt,Ct,1)){const ue=D();ue<.35?rt(dt,Ct):ue<.55?Z(dt,Ct,.8):ue<.7?J(dt,Ct,I(1,(D()-.5)*.3)):ue<.85?Mt(dt,Ct):Et(dt,Ct,I(1,(D()-.5)*.4))}else Qt<.3&&v(dt,Ct,.6)&&(Qt<.08?Bt(dt,Ct):Mt(dt,Ct))}await et()}for(let tt=0;tt<hi.length;tt+=4){const[it,dt]=hi[tt];for(const Ct of[-1,1]){const yt=it+Ct*(4.2+D()*1.5),$t=dt+(D()-.5)*2;A(yt,$t,.2)&&v(yt,$t,1.2)&&D()<.5&&rt(yt,$t,.8)}}await c(),e("map");{const tt={w:3.4,d:3.2,wallH:3.6,roofH:2.4},it=y.houseDesign("white",{...tt,scheme:y.SCHEMES[5],gablePaint:Fu({cols:1}),roofPaint:ty()});it.front=y.print(bn.rect(tt.w,tt.wallH),Fu({cols:2}),{folds:["bottom","left","right"]});const dt=y.treeV[0].pts,Ct=y.print(dt,ey(),{back:"mirror"}),yt=[0,1,2,3].map($t=>{const Qt=kn(90+$t),Wt=2+Qt()*2.4,ue=1.4+Qt()*1.6,Oe=zi([[-Wt/2,0],[Wt/2,0],[Wt*.4,ue*.8],[0,ue],[-Wt*.45,ue*.7]],Qt,{amp:.04,tear:.02});return{pts:Oe,mats:y.print(Oe,ny(),{back:"mirror",folds:[]})}});for(let $t=0;$t<ci.length;$t+=5){const[Qt,Wt]=ci[$t],ue=D()*Math.PI*2,Oe=2+D()*10,Ve=Qt+Math.cos(ue)*Oe,Tn=Wt+Math.sin(ue)*Oe;if(!$r(Ve,Tn)||De.dist(Ve,Tn)<3||!v(Ve,Tn,1.6)||bs(Ve,Tn)&&Tn<70)continue;const Ji=D();if(Ji<.18)Kt(it,Ve,Tn,(D()-.5)*.5,{chimney:!1});else if(Ji<.45){const xr=m.popup(dt,null,{materials:Ct,x:Ve,z:Tn,cross:!0,scale:U(.8,1.05)});T(Ve,Tn,1.8),L(xr,Ve,Tn,{white:!0})}else if(Ji<.85){const xr=R(yt),na=m.popup(xr.pts,null,{materials:xr.mats,x:Ve,z:Tn,yaw:O()*2});T(Ve,Tn,1.4),L(na,Ve,Tn,{scrap:.25+D()*.4})}await et()}}await c()};let j={update(){},setNight(){},reset(){}},Xt=0;const vt=()=>{const z=fM({scene:x,camera:m.camera,heroHeight:3.6,seed:41,wind:[.9,-.42],box:{w:40,d:34,h:6}});z.puffs({at:B.chimneys.filter((P,G)=>G%7===3).slice(0,5),perEmitter:2,life:4.5,rise:.42,size:[.2,.42],colors:["#f6ecd8","#efe2c8"]}),z.flock({size:5,height:3.4,every:22,cross:14,colors:["#f6f1e6","#e9e2d4"]}),z.flyers({count:14,colors:["#fff3dc","#f2c34a","#e8738c"],anchors:B.flowers.filter((P,G)=>G%9===0).slice(0,12),roam:1.6}),z.flyers({count:60,glow:1,size:.16,colors:["#ffe08a","#fff2b0"],anchors:hi.filter((P,G)=>G%14===0).map(([P,G])=>[P,G]),roam:2.6,height:[.4,1.6],day:0,night:1}),z.cloudShadows({count:4});for(const P of B.floaters)z.critter(P.group,{behaviour:"float",roam:.8});for(const P of B.grazers.slice(0,24))z.critter(P.group,{behaviour:"graze",roam:.9});z.reset(m.target),z.setNight(Xt),j=z},Ft=Ly(x,m),w=Iy(x,m,g),b=Dy(m,q,{reduced:t,trackAt:(z,P)=>De.at((z%De.len+De.len)%De.len,P)});m.setCameraController((z,P,G)=>b.update(z,P,G));const $=z=>z<=1?["day","dusk",z]:["dusk","night",z-1];let ht=0,St=0;const Dt=z=>{const[P,G,J]=$(z);m.mixMood(P,G,dn.smootherstep(J,0,1)),Xt=Math.max(0,Math.min(1,z-.6)),j.setNight(Xt),Ft.setNight(z)},mt={fn:null};m.onStep((z,P)=>{if(mt.fn&&P>0){const G=q.s;mt.fn(z,P);const J=(q.s-G)/P;q.speed+=(J-q.speed)*Math.min(1,P*12),bt(q.s),q.wheel+=q.s-G;for(const Mt of ot)Mt.rotation.z=-q.wheel/Mt.userData.wheel;if(Ft.update(z,P,ie.userData.chimneyTop,mt.quiet?0:Math.abs(q.speed),mt.quiet||Math.abs(q.speed)<.3),j.update(P,m.target),w.update(z,P,q.pos),Math.abs(ht-St)>1e-4){const Mt=P/1.2;ht+=Math.max(-Mt,Math.min(Mt,St-ht)),Dt(ht)}return}if(q.goal!=null){const G=q.goal-q.s,J=Math.sign(G)*Math.min(13,Math.sqrt(2*3.2*Math.abs(G)));Math.abs(J)>Math.abs(q.speed)&&Math.sign(J)===Math.sign(q.speed||J)?q.speed+=Math.sign(J)*Math.min(4.2*P,Math.abs(J-q.speed)):q.speed=J,Math.abs(G)<.02&&(q.speed=0,q.s=q.goal)}q.s+=q.speed*P,bt(q.s),q.wheel+=q.speed*P;for(const G of ot)G.rotation.z=-q.wheel/G.userData.wheel;if(Ft.update(z,P,ie.userData.chimneyTop,b.mode==="frame"?0:Math.abs(q.speed),b.mode==="frame"),j.update(P,m.target),w.update(z,P,q.pos),Math.abs(ht-St)>1e-4){const G=P/1.2;ht+=Math.max(-G,Math.min(G,St-ht)),Dt(ht)}}),m.onRestart(()=>{q.s=h,bt(h),j.reset(m.target),Ft.reset()}),m.cue(0,()=>{for(const z of X)z.h.reset(z.scrap??1)}),e("light"),m.start();for(const z of X)z.h.reset(z.scrap??1);ht!==0&&Dt(ht),m.mixMood("day"),m.mixMood("day","dusk",1e-4),m.mixMood("day"),d.compile(x,m.camera);let ft=null;return{H:m,THREE:{Vector2:jt,Vector3:W,Raycaster:rh},train:q,cam:b,pieces:X,sets:xt,picks:kt,focus:k,heads:It,screens:pt,focusStop(z){const P=k[z];P&&b.go("frame",P)},set driver(z){mt.fn=z},set quiet(z){mt.quiet=z},get driver(){return mt.fn},drive(z){Math.abs(z-q.s)>120&&(q.s=z-Math.sign(z-q.s)*36,q.speed=0),q.goal=z},jumpTrain(z){q.s=z,q.goal=z,q.speed=0,bt(z)},boardsDown(){for(const z of xt)for(const P of z)P.reset(0)},raiseSet(z){const P=xt[z];!P||w.busy||P.slice().sort((G,J)=>Math.hypot(G.x-q.pos.x,G.z-q.pos.z)-Math.hypot(J.x-q.pos.x,J.z-q.pos.z)).forEach((G,J)=>m.fold(G,!0,.25+J*.16))},get revealing(){return w.busy},grow(){return ft||(ft=(async()=>{o=8,F=[],s=performance.now();const z=()=>{F.splice(0).forEach((G,J)=>{w.busy||G.h.set(G.scrap??1,Math.min(.5,J*.01)+G.h.jit)})};l=z,await Ut(),z(),l=null,F=null,vt(),o=24})(),ft)},get time(){var z;return((z=window.__papercraft)==null?void 0:z.time)??0},printNext(z=0,P=()=>!0){return m.printNext(G=>{let J=-1,Mt=1/0;return G.forEach((tt,it)=>{if(!P(tt))return;const dt=Math.abs(tt-z)+(tt<z-1?50:0);dt<Mt&&(Mt=dt,J=it)}),J})},printThrough(z,P=()=>!0){m.printAll(G=>G<=z&&P(G))},printAround(z,P=()=>!0){m.printAll(G=>G>=z-1&&G<=z+1&&P(G))},get pendingPrints(){return m.pendingPrints},setMood(z){St=z},jumpMood(z){St=ht=z,Dt(z)},get mood(){return ht},reveal(){if(w.busy)return;const z=q.pos.clone();X.slice().sort((G,J)=>Math.hypot(J.x-z.x,J.z-z.z)-Math.hypot(G.x-z.x,G.z-z.z)).forEach((G,J)=>m.fold(G.h,!1,Math.min(1.4,J*.0012)+(G.big?.25:0))),w.run(z,(G,J)=>{for(const Mt of X)!Mt.up&&Math.hypot(Mt.x-z.x,Mt.z-z.z)<G&&(Mt.up=!0,m.fold(Mt.h,Mt.scrap??!0,0),Mt.scrap&&Mt.h.set(Mt.scrap,0));if(J)for(const Mt of X)Mt.up=!1})},place(z){b.go(z);const P={farm:[24,18],viaduct:[-30,-42],wood:[6,-43],harbour:[-58,15]}[z];if(P&&!w.busy){const G=De.nearest(P[0],P[1]).s,J=((G-q.s)%De.len+De.len)%De.len;(J>40||J<4)&&(q.s=G-26)}},stats:()=>({pieces:X.length,hinges:m.hinges.length})}}function Ly(i,t){const n=(()=>{const u=document.createElement("canvas");u.width=u.height=128;const h=u.getContext("2d");h.fillStyle="#f7efdf";for(const[x,d,g]of[[64,70,36],[40,62,26],[88,62,26],[52,44,24],[78,46,22]])h.beginPath(),h.arc(x,d,g,0,7),h.fill();h.globalCompositeOperation="source-atop";const p=h.createLinearGradient(30,20,100,110);p.addColorStop(0,"rgba(255,255,255,0)"),p.addColorStop(1,"rgba(150,120,90,0.35)"),h.fillStyle=p,h.fillRect(0,0,128,128),h.globalCompositeOperation="source-atop",h.fillStyle="rgba(255,252,244,0.55)";for(const[x,d,g]of[[60,66,30],[36,58,21],[48,40,19]])h.beginPath(),h.arc(x,d,g,0,7),h.arc(x+6,d+6,g,0,7,!0),h.fill();const m=new ii(u);return m.colorSpace=pn,m})(),r=new Nh({map:n,alphaTest:.5,side:ui}),a=new Rh(new xi(1,1),r,26);a.frustumCulled=!1,a.castShadow=!1,i.add(a);const s=Array.from({length:26},()=>({x:0,y:-99,z:0,age:99,life:3,s:1,rot:0}));let o=0,l=0;const c=new xn,f=new W;return{setNight(u){r.color.setScalar(u>1.4?.8:1)},reset(){for(const u of s)u.age=99;l=0},update(u,h,p,m,x=!1){if(l+=h,l>.32&&m>.1){l=0,p.getWorldPosition(f);const d=s[o++%26];Object.assign(d,{x:f.x,y:f.y,z:f.z,age:0,life:2.6+o%3*.4,s:.9+o%4*.12,rot:o*1.7})}for(let d=0;d<26;d++){const g=s[d];g.age+=h*(x?3:1);const _=g.age/g.life,S=_<1?g.s*(.25+1.5*Math.min(1,_*3))*(1-dn.smoothstep(_,.7,1)):0;c.position.set(g.x+.35*g.age,g.y+.55*g.age,g.z-.2*g.age),c.quaternion.copy(t.camera.quaternion),c.rotateZ(g.rot+g.age*.3),c.scale.setScalar(Math.max(1e-4,S*1.25)),c.updateMatrix(),a.setMatrixAt(d,c.matrix)}a.instanceMatrix.needsUpdate=!0}}}function Iy(i,t,e){const n=al,r=512,a=document.createElement("canvas");a.width=r,a.height=Math.round(r*(n.z1-n.z0)/(n.x1-n.x0));const s=a.getContext("2d"),o=new ii(a),l=new ii(e);l.colorSpace=pn,l.wrapS=l.wrapT=Kr;const c=n.x1-n.x0,f=n.z1-n.z0;l.repeat.set(c/48,f/48),l.offset.set((n.x0%48+48)%48/48,0);const u=qi({map:l,normalMap:t.paper.normalMap,normalScale:.6,alphaTest:.5});u.alphaMap=o,u.needsUpdate=!0;const h=new wn(new xi(c,f),u);h.rotation.x=-Math.PI/2,h.position.set((n.x0+n.x1)/2,.35,(n.z0+n.z1)/2),h.receiveShadow=!0,h.visible=!1,i.add(h);const p={busy:!1,t:0,o:null,cb:null},m=g=>(g-n.x0)/c*a.width,x=g=>(g-n.z0)/f*a.height,d=(g,_)=>{if(s.fillStyle="#fff",s.fillRect(0,0,a.width,a.height),_>0&&p.o){s.fillStyle="#000",s.beginPath();for(let y=0;y<=90;y++){const S=y/90*Math.PI*2,E=_*(1+.07*Math.sin(S*5+_*.05)+.04*Math.sin(S*13+1)),T=m(p.o.x+Math.cos(S)*E),v=x(p.o.z+Math.sin(S)*E);y?s.lineTo(T,v):s.moveTo(T,v)}s.fill()}o.needsUpdate=!0};return{get busy(){return p.busy},run(g,_){p.busy=!0,p.t=0,p.o=g.clone(),p.cb=_},update(g,_){if(!p.busy)return;p.t+=_;const y=p.t;if(y<1.2)return;if(h.visible=!0,y<2.6){dn.smoothstep(y,1.2,2.4),d(!0,0),u.opacity=1,h.position.y=.35,o.offset.set(0,0);return}const S=Math.pow(y-2.6,1.4)*7;d(!0,S),p.cb(S,!1),S>260&&(p.busy=!1,h.visible=!1,p.cb(1e9,!0))}}}function Dy(i,t,{reduced:e,trackAt:n}){const r={mode:"follow",place:null,t:new W().copy(i.target),yaw:0,pitch:32,dist:56,band:.3,blur:18,pk:.9},a={t:new W,yaw:0,pitch:32,dist:56,band:.3,blur:18,pk:.9},s=new W,o=new W,l=new W(1e9,0,0),c={p:new W,t:new W,grade:0},f={p:new W,t:new W,grade:0};let u={yaw:0,pitch:0,zoom:0};const h={farm:{t:[24,1.5,14],yaw:-6,pitch:31,dist:52},viaduct:{t:[-30,3,-38],yaw:4,pitch:26,dist:60},wood:{t:[10,2,-44],yaw:-6,pitch:30,dist:60},harbour:{t:[-60,2.5,7],yaw:12,pitch:33,dist:58},map:{t:[-24,0,-10],yaw:0,pitch:50,dist:245,band:.55,blur:10,pk:1.6}};let p=!0,m=null;const x={},d=(F,L,D,U,R)=>{const I=2/U,O=I*R,B=1/(1+O+.48*O*O+.235*O*O*O),H=F-L,et=((x[D]||0)+I*H)*R;return x[D]=((x[D]||0)-I*et)*B,L+(H+et)*B},g=()=>({t:new W,yaw:0,pitch:0,dist:1,band:.5,blur:12,pk:0}),_=g(),y=g(),S=g(),E=g();function T(F,L,D,U){const R=D.camera.aspect,I=dn.degToRad(D.camera.fov)/2,O=Math.atan(Math.tan(I)*R);return L.dist=Math.max(F.w/2/Math.tan(O),F.h/2/Math.tan(I)*(R<1?1:1.12)),L.t.set(F.x,F.y,F.z),L.yaw=dn.radToDeg(F.yaw)+(e?0:.8*Math.sin(U*.07)),L.pitch=F.pitch??17,L.band=.6,L.blur=12,L.pk=0,L}function v(F,L,D){return n(F-5,c),n(F-1,f),o.copy(f.t).multiplyScalar(4),L.t.set(c.p.x+o.x,1.3+c.p.y*.9,c.p.z+o.z),L.yaw=(e?0:5*Math.sin(D*.05))+f.t.z*8,L.pitch=24,L.dist=40,L.band=.55,L.blur=15,L.pk=.8,L}function A(F,L){return n(F-4,c),L.t.set(c.p.x*.6-24*.4,0,c.p.z*.6-10*.4),L.yaw=0,L.pitch=50,L.dist=150,L.band=.55,L.blur=9,L.pk=1.3,L}const X=(F,L,D,U)=>U<=0?(F!==L&&(F.t.copy(L.t),F.yaw=L.yaw,F.pitch=L.pitch,F.dist=L.dist,F.band=L.band,F.blur=L.blur,F.pk=L.pk),F):(F.t.lerpVectors(L.t,D.t,U),F.yaw=L.yaw+(D.yaw-L.yaw)*U,F.pitch=L.pitch+(D.pitch-L.pitch)*U,F.dist=Math.exp(Math.log(L.dist)+(Math.log(D.dist)-Math.log(L.dist))*U),F.band=L.band+(D.band-L.band)*U,F.blur=L.blur+(D.blur-L.blur)*U,F.pk=L.pk+(D.pk-L.pk)*U,F);return{get mode(){return r.mode},go(F,L){m=null,F==="follow"?(r.mode="follow",r.place=null):F==="frame"?(r.mode="frame",r.place=L):(r.mode="place",r.place=h[F]),e&&(p=!0)},ride(F){m=F,r.mode="ride"},nudge(F,L,D=0){u.yaw=dn.clamp(u.yaw+F,-22,22),u.pitch=dn.clamp(u.pitch+L,-6,12),u.zoom=dn.clamp(u.zoom+D,-.3,.5)},snap(){p=!0},update(F,L,D){let U=1.05;if(r.mode==="ride"&&m){const nt=m,rt=nt.A?T(nt.A,_,D,F):v(nt.s,_,F),Rt=nt.B?T(nt.B,y,D,F):v(nt.s,y,F);X(E,rt,Rt,nt.f),nt.w>0&&X(E,E,v(nt.s,S,F),nt.w),nt.air>0&&X(E,E,A(nt.s,S),nt.air),a.t.copy(E.t),a.yaw=E.yaw,a.pitch=E.pitch,a.dist=E.dist,a.band=E.band,a.blur=E.blur,a.pk=E.pk,U=nt.T??.22}else if(r.mode==="follow")v(t.s,S,F),a.t.copy(S.t),a.yaw=S.yaw,a.pitch=S.pitch,a.dist=S.dist,a.band=S.band,a.blur=S.blur,a.pk=S.pk,U=.6;else if(r.mode==="frame")T(r.place,_,D,F),a.t.copy(_.t),a.yaw=_.yaw,a.pitch=_.pitch,a.dist=_.dist,a.band=_.band,a.blur=_.blur,a.pk=0;else{const nt=r.place;a.t.set(...nt.t),a.yaw=nt.yaw+(e?0:2.5*Math.sin(F*.06)),a.pitch=nt.pitch,a.dist=nt.dist,a.band=nt.band??.3,a.blur=nt.blur??18,a.pk=nt.pk??.9,U=1.6}if(p){r.t.copy(a.t),r.yaw=a.yaw+u.yaw,r.pitch=a.pitch+u.pitch,r.dist=a.dist*(1-u.zoom),r.band=a.band,r.blur=a.blur,r.pk=a.pk;for(const nt in x)x[nt]=0;p=!1}else{const nt=Math.min(L,.05);r.t.set(d(r.t.x,a.t.x,"x",U,nt),d(r.t.y,a.t.y,"y",U,nt),d(r.t.z,a.t.z,"z",U,nt)),r.yaw=d(r.yaw,a.yaw+u.yaw,"yaw",U,nt),r.pitch=d(r.pitch,a.pitch+u.pitch,"pitch",U,nt),r.dist=Math.exp(d(Math.log(r.dist),Math.log(a.dist*(1-u.zoom)),"dist",U,nt)),r.band=d(r.band,a.band,"band",U,nt),r.blur=d(r.blur,a.blur,"blur",U,nt),r.pk=d(r.pk,a.pk,"pk",U,nt)}const R=dn.clamp((1.2-D.camera.aspect)/.74,0,1),I=dn.degToRad(r.yaw),O=dn.degToRad(r.pitch+R*8*Math.min(1,r.pk)),B=r.dist*(1+R*r.pk);D.target.copy(r.t),D.camera.position.set(r.t.x+Math.sin(I)*Math.cos(O)*B,r.t.y+Math.sin(O)*B,r.t.z+Math.cos(I)*Math.cos(O)*B),D.camera.lookAt(r.t);const H=Math.max(600,B*1.7);Math.abs(D.camera.far-H)>1&&(D.camera.far=H,D.camera.updateProjectionMatrix()),D.post.o.focusBand=Math.min(.7,r.band*(1+R*.5)),D.post.o.maxBlur=r.blur;const et=B>120?150:46,Z=D.lights.key.shadow.camera;Math.abs(Z.right-et)>1&&(Z.left=-et,Z.right=et,Z.top=et,Z.bottom=-et,Z.updateProjectionMatrix()),s.copy(r.t),s.distanceTo(l)>1.5&&(l.copy(s),D.fitShadow(D.lights,s))}}}export{Py as TRAIN_START,Uy as buildWorld,Eo as fitShadowK};
