(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sc="170",Xu=0,qc=1,qu=2,q0=1,Y0=2,ai=3,Di=0,un=1,Ue=2,Zn=0,Ls=1,di=2,Yc=3,$c=4,$0=5,Ki=100,Yu=101,$u=102,Zu=103,Ku=104,ju=200,Z0=201,Ju=202,Qu=203,Cr=204,pa=205,th=206,eh=207,nh=208,ih=209,sh=210,oh=211,ah=212,rh=213,ch=214,Pr=0,Lr=1,Dr=2,Ns=3,Ir=4,Ur=5,Nr=6,Fr=7,K0=0,lh=1,uh=2,pi=0,hh=1,fh=2,dh=3,ph=4,mh=5,gh=6,vh=7,Zc="attached",xh="detached",j0=300,Fs=301,Os=302,Or=303,zr=304,wa=306,xo=1e3,hi=1001,Br=1002,Sn=1003,_h=1004,Co=1005,en=1006,Ia=1007,$n=1008,Kn=1009,J0=1010,Q0=1011,_o=1012,wc=1013,Ii=1014,Vn=1015,vi=1016,bc=1017,Tc=1018,zs=1020,tu=35902,eu=1021,nu=1022,fn=1023,iu=1024,su=1025,Ds=1026,Bs=1027,Ec=1028,Ac=1029,ou=1030,Rc=1031,Cc=1033,aa=33776,ra=33777,ca=33778,la=33779,kr=35840,Vr=35841,Hr=35842,Gr=35843,Wr=36196,Xr=37492,qr=37496,Yr=37808,$r=37809,Zr=37810,Kr=37811,jr=37812,Jr=37813,Qr=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,oc=37820,ac=37821,ua=36492,rc=36494,cc=36495,au=36283,lc=36284,uc=36285,hc=36286,yh=3200,Mh=3201,ru=0,Sh=1,ci="",Xe="srgb",Ws="srgb-linear",ba="linear",Se="srgb",os=7680,Kc=519,wh=512,bh=513,Th=514,cu=515,Eh=516,Ah=517,Rh=518,Ch=519,jc=35044,Ph=35048,Jc="300 es",fi=2e3,ma=2001;class Xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qc=1234567;const fo=Math.PI/180,ks=180/Math.PI;function Ui(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function Pc(i,t){return(i%t+t)%t}function Lh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dh(i,t,e){return i!==t?(e-i)/(t-i):0}function po(i,t,e){return(1-e)*i+e*t}function Ih(i,t,e,n){return po(i,t,1-Math.exp(-e*n))}function Uh(i,t=1){return t-Math.abs(Pc(i,t*2)-t)}function Nh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Oh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zh(i,t){return i+Math.random()*(t-i)}function Bh(i){return i*(.5-Math.random())}function kh(i){i!==void 0&&(Qc=i);let t=Qc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vh(i){return i*fo}function Hh(i){return i*ks}function Gh(i){return(i&i-1)===0&&i!==0}function Wh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qh(i,t,e,n,s){const o=Math.cos,a=Math.sin,r=o(e/2),c=a(e/2),l=o((t+n)/2),u=a((t+n)/2),f=o((t-n)/2),h=a((t-n)/2),d=o((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(r*u,c*f,c*h,r*l);break;case"YZY":i.set(c*h,r*u,c*f,r*l);break;case"ZXZ":i.set(c*f,c*h,r*u,r*l);break;case"XZX":i.set(r*u,c*g,c*d,r*l);break;case"YXY":i.set(c*d,r*u,c*g,r*l);break;case"ZYZ":i.set(c*g,c*d,r*u,r*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ws(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _e={DEG2RAD:fo,RAD2DEG:ks,generateUUID:Ui,clamp:ke,euclideanModulo:Pc,mapLinear:Lh,inverseLerp:Dh,lerp:po,damp:Ih,pingpong:Uh,smoothstep:Nh,smootherstep:Fh,randInt:Oh,randFloat:zh,randFloatSpread:Bh,seededRandom:kh,degToRad:Vh,radToDeg:Hh,isPowerOfTwo:Gh,ceilPowerOfTwo:Wh,floorPowerOfTwo:Xh,setQuaternionFromProperEuler:qh,normalize:an,denormalize:ws};class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*s+t.x,this.y=o*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ce{constructor(t,e,n,s,o,a,r,c,l){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,c,l)}set(t,e,n,s,o,a,r,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=r,u[3]=e,u[4]=o,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],v=s[0],p=s[3],m=s[6],M=s[1],y=s[4],x=s[7],A=s[2],T=s[5],R=s[8];return o[0]=a*v+r*M+c*A,o[3]=a*p+r*y+c*T,o[6]=a*m+r*x+c*R,o[1]=l*v+u*M+f*A,o[4]=l*p+u*y+f*T,o[7]=l*m+u*x+f*R,o[2]=h*v+d*M+g*A,o[5]=h*p+d*y+g*T,o[8]=h*m+d*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*r*l-n*o*u+n*r*c+s*o*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],u=t[8],f=u*a-r*l,h=r*c-u*o,d=l*o-a*c,g=e*f+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=f*v,t[1]=(s*l-u*n)*v,t[2]=(r*n-s*a)*v,t[3]=h*v,t[4]=(u*e-s*c)*v,t[5]=(s*o-r*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,a,r){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*a+l*r)+a+t,-s*l,s*c,-s*(-l*a+c*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Ua.makeScale(t,e)),this}rotate(t){return this.premultiply(Ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ua=new ce;function lu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yh(){const i=ga("canvas");return i.style.display="block",i}const tl={};function ro(i){i in tl||(tl[i]=!0,console.warn(i))}function $h(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Zh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ge={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Se&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Se&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?ba:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const el=[.64,.33,.3,.6,.15,.06],nl=[.2126,.7152,.0722],il=[.3127,.329],sl=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge.define({[Ws]:{primaries:el,whitePoint:il,transfer:ba,toXYZ:sl,fromXYZ:ol,luminanceCoefficients:nl,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:el,whitePoint:il,transfer:Se,toXYZ:sl,fromXYZ:ol,luminanceCoefficients:nl,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}});let as;class jh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{as===void 0&&(as=ga("canvas")),as.width=t.width,as.height=t.height;const n=as.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=as}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ga("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=mi(o[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Jh=0;class uu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(Na(s[a].image)):o.push(Na(s[a]))}else o=Na(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qh=0;class nn extends Xs{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=hi,s=hi,o=en,a=$n,r=fn,c=Kn,l=nn.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Ui(),this.name="",this.source=new uu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==j0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xo:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xo:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=j0;nn.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,s=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(d+1)/2,A=(m+1)/2,T=(u+h)/4,R=(f+v)/4,b=(g+p)/4;return y>x&&y>A?y<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(y),s=T/n,o=R/n):x>A?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=T/s,o=b/s):A<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),n=R/o,s=b/o),this.set(n,s,o,e),this}let M=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-v)/M,this.z=(h-u)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tf extends Xs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new uu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends tf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class hu extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ef extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,a,r){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3];const h=o[a+0],d=o[a+1],g=o[a+2],v=o[a+3];if(r===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(r===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==h||l!==d||u!==g){let p=1-r;const m=c*h+l*d+u*g+f*v,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const A=Math.sqrt(y),T=Math.atan2(A,m*M);p=Math.sin(p*T)/A,r=Math.sin(r*T)/A}const x=r*M;if(c=c*p+h*x,l=l*p+d*x,u=u*p+g*x,f=f*p+v*x,p===1-r){const A=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=A,l*=A,u*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,o,a){const r=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=o[a],h=o[a+1],d=o[a+2],g=o[a+3];return t[e]=r*g+u*f+c*d-l*h,t[e+1]=c*g+u*h+l*f-r*d,t[e+2]=l*g+u*d+r*h-c*f,t[e+3]=u*g-r*f-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,c=Math.sin,l=r(n/2),u=r(s/2),f=r(o/2),h=c(n/2),d=c(s/2),g=c(o/2);switch(a){case"XYZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"YZX":this._x=h*u*f+l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f-h*d*g;break;case"XZY":this._x=h*u*f-l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],a=e[1],r=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=n+r+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(o-l)*d,this._z=(a-s)*d}else if(n>r&&n>f){const d=2*Math.sqrt(1+n-r-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(o+l)/d}else if(r>f){const d=2*Math.sqrt(1+r-n-f);this._w=(o-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-n-r);this._w=(a-s)/d,this._x=(o+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,a=t._w,r=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*r+s*l-o*c,this._y=s*u+a*c+o*r-n*l,this._z=o*u+a*l+n*c-s*r,this._w=a*u-n*r-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;const c=1-r*r;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,r),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=a*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=o*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(al.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,a=t.y,r=t.z,c=t.w,l=2*(a*s-r*n),u=2*(r*e-o*s),f=2*(o*n-a*e);return this.x=e+c*l+a*f-r*u,this.y=n+c*u+r*l-o*f,this.z=s+c*f+o*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,a=e.x,r=e.y,c=e.z;return this.x=s*c-o*r,this.y=o*a-n*c,this.z=n*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)}reflect(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fa=new k,al=new Rn;class Ni{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(o,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Lo.subVectors(this.max,Ks),rs.subVectors(t.a,Ks),cs.subVectors(t.b,Ks),ls.subVectors(t.c,Ks),wi.subVectors(cs,rs),bi.subVectors(ls,cs),ki.subVectors(rs,ls);let e=[0,-wi.z,wi.y,0,-bi.z,bi.y,0,-ki.z,ki.y,wi.z,0,-wi.x,bi.z,0,-bi.x,ki.z,0,-ki.x,-wi.y,wi.x,0,-bi.y,bi.x,0,-ki.y,ki.x,0];return!Oa(e,rs,cs,ls,Lo)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,rs,cs,ls,Lo))?!1:(Do.crossVectors(wi,bi),e=[Do.x,Do.y,Do.z],Oa(e,rs,cs,ls,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Qn=[new k,new k,new k,new k,new k,new k,new k,new k],In=new k,Po=new Ni,rs=new k,cs=new k,ls=new k,wi=new k,bi=new k,ki=new k,Ks=new k,Lo=new k,Do=new k,Vi=new k;function Oa(i,t,e,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){Vi.fromArray(i,o);const r=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=t.dot(Vi),l=e.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>r)return!1}return!0}const nf=new Ni,js=new k,za=new k;class _i{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):nf.setFromPoints(t).getCenter(n);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);const e=js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(za)),this.expandByPoint(js.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ti=new k,Ba=new k,Io=new k,Ti=new k,ka=new k,Uo=new k,Va=new k;class Lc{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ba.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(Ba);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Io),r=Ti.dot(this.direction),c=-Ti.dot(Io),l=Ti.lengthSq(),u=Math.abs(1-a*a);let f,h,d,g;if(u>0)if(f=a*c-r,h=a*r-c,g=o*u,f>=0)if(h>=-g)if(h<=g){const v=1/u;f*=v,h*=v,d=f*(f+a*h+2*r)+h*(a*f+h+2*c)+l}else h=o,f=Math.max(0,-(a*h+r)),d=-f*f+h*(h+2*c)+l;else h=-o,f=Math.max(0,-(a*h+r)),d=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-a*o+r)),h=f>0?-o:Math.min(Math.max(-o,-c),o),d=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-o,-c),o),d=h*(h+2*c)+l):(f=Math.max(0,-(a*o+r)),h=f>0?o:Math.min(Math.max(-o,-c),o),d=-f*f+h*(h+2*c)+l);else h=a>0?-o:o,f=Math.max(0,-(a*h+r)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ba).addScaledVector(Io,h),d}intersectSphere(t,e){ti.subVectors(t.center,this.origin);const n=ti.dot(this.direction),s=ti.dot(ti)-n*n,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=n-a,c=n+a;return c<0?null:r<0?this.at(c,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,a,r,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(o=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(o=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),f>=0?(r=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(r=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||r>s)||((r>n||n!==n)&&(n=r),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,o){ka.subVectors(e,t),Uo.subVectors(n,t),Va.crossVectors(ka,Uo);let a=this.direction.dot(Va),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Ti.subVectors(this.origin,t);const c=r*this.direction.dot(Uo.crossVectors(Ti,Uo));if(c<0)return null;const l=r*this.direction.dot(ka.cross(Ti));if(l<0||c+l>a)return null;const u=-r*Ti.dot(Va);return u<0?null:this.at(u/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,s,o,a,r,c,l,u,f,h,d,g,v,p){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,c,l,u,f,h,d,g,v,p)}set(t,e,n,s,o,a,r,c,l,u,f,h,d,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=a,m[9]=r,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),o=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const h=a*u,d=a*f,g=r*u,v=r*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=h-v*l,e[9]=-r*c,e[2]=v-h*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const h=c*u,d=c*f,g=l*u,v=l*f;e[0]=h+v*r,e[4]=g*r-d,e[8]=a*l,e[1]=a*f,e[5]=a*u,e[9]=-r,e[2]=d*r-g,e[6]=v+h*r,e[10]=a*c}else if(t.order==="ZXY"){const h=c*u,d=c*f,g=l*u,v=l*f;e[0]=h-v*r,e[4]=-a*f,e[8]=g+d*r,e[1]=d+g*r,e[5]=a*u,e[9]=v-h*r,e[2]=-a*l,e[6]=r,e[10]=a*c}else if(t.order==="ZYX"){const h=a*u,d=a*f,g=r*u,v=r*f;e[0]=c*u,e[4]=g*l-d,e[8]=h*l+v,e[1]=c*f,e[5]=v*l+h,e[9]=d*l-g,e[2]=-l,e[6]=r*c,e[10]=a*c}else if(t.order==="YZX"){const h=a*c,d=a*l,g=r*c,v=r*l;e[0]=c*u,e[4]=v-h*f,e[8]=g*f+d,e[1]=f,e[5]=a*u,e[9]=-r*u,e[2]=-l*u,e[6]=d*f+g,e[10]=h-v*f}else if(t.order==="XZY"){const h=a*c,d=a*l,g=r*c,v=r*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+v,e[5]=a*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=r*u,e[10]=v*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sf,t,of)}lookAt(t,e,n){const s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ei.crossVectors(n,xn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ei.crossVectors(n,xn)),Ei.normalize(),No.crossVectors(xn,Ei),s[0]=Ei.x,s[4]=No.x,s[8]=xn.x,s[1]=Ei.y,s[5]=No.y,s[9]=xn.y,s[2]=Ei.z,s[6]=No.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],M=n[3],y=n[7],x=n[11],A=n[15],T=s[0],R=s[4],b=s[8],S=s[12],_=s[1],C=s[5],O=s[9],U=s[13],z=s[2],J=s[6],X=s[10],K=s[14],q=s[3],rt=s[7],gt=s[11],D=s[15];return o[0]=a*T+r*_+c*z+l*q,o[4]=a*R+r*C+c*J+l*rt,o[8]=a*b+r*O+c*X+l*gt,o[12]=a*S+r*U+c*K+l*D,o[1]=u*T+f*_+h*z+d*q,o[5]=u*R+f*C+h*J+d*rt,o[9]=u*b+f*O+h*X+d*gt,o[13]=u*S+f*U+h*K+d*D,o[2]=g*T+v*_+p*z+m*q,o[6]=g*R+v*C+p*J+m*rt,o[10]=g*b+v*O+p*X+m*gt,o[14]=g*S+v*U+p*K+m*D,o[3]=M*T+y*_+x*z+A*q,o[7]=M*R+y*C+x*J+A*rt,o[11]=M*b+y*O+x*X+A*gt,o[15]=M*S+y*U+x*K+A*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],a=t[1],r=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+o*c*f-s*l*f-o*r*h+n*l*h+s*r*d-n*c*d)+v*(+e*c*d-e*l*h+o*a*h-s*a*d+s*l*u-o*c*u)+p*(+e*l*f-e*r*d-o*a*f+n*a*d+o*r*u-n*l*u)+m*(-s*r*u-e*c*f+e*r*h+s*a*f-n*a*h+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],M=f*p*l-v*h*l+v*c*d-r*p*d-f*c*m+r*h*m,y=g*h*l-u*p*l-g*c*d+a*p*d+u*c*m-a*h*m,x=u*v*l-g*f*l+g*r*d-a*v*d-u*r*m+a*f*m,A=g*f*c-u*v*c-g*r*h+a*v*h+u*r*p-a*f*p,T=e*M+n*y+s*x+o*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=M*R,t[1]=(v*h*o-f*p*o-v*s*d+n*p*d+f*s*m-n*h*m)*R,t[2]=(r*p*o-v*c*o+v*s*l-n*p*l-r*s*m+n*c*m)*R,t[3]=(f*c*o-r*h*o-f*s*l+n*h*l+r*s*d-n*c*d)*R,t[4]=y*R,t[5]=(u*p*o-g*h*o+g*s*d-e*p*d-u*s*m+e*h*m)*R,t[6]=(g*c*o-a*p*o-g*s*l+e*p*l+a*s*m-e*c*m)*R,t[7]=(a*h*o-u*c*o+u*s*l-e*h*l-a*s*d+e*c*d)*R,t[8]=x*R,t[9]=(g*f*o-u*v*o-g*n*d+e*v*d+u*n*m-e*f*m)*R,t[10]=(a*v*o-g*r*o+g*n*l-e*v*l-a*n*m+e*r*m)*R,t[11]=(u*r*o-a*f*o-u*n*l+e*f*l+a*n*d-e*r*d)*R,t[12]=A*R,t[13]=(u*v*s-g*f*s+g*n*h-e*v*h-u*n*p+e*f*p)*R,t[14]=(g*r*s-a*v*s-g*n*c+e*v*c+a*n*p-e*r*p)*R,t[15]=(a*f*s-u*r*s+u*n*c-e*f*c-a*n*h+e*r*h)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,a=t.x,r=t.y,c=t.z,l=o*a,u=o*r;return this.set(l*a+n,l*r-s*c,l*c+s*r,0,l*r+s*c,u*r+n,u*c-s*a,0,l*c-s*r,u*c+s*a,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,a){return this.set(1,n,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,a=e._y,r=e._z,c=e._w,l=o+o,u=a+a,f=r+r,h=o*l,d=o*u,g=o*f,v=a*u,p=a*f,m=r*f,M=c*l,y=c*u,x=c*f,A=n.x,T=n.y,R=n.z;return s[0]=(1-(v+m))*A,s[1]=(d+x)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(d-x)*T,s[5]=(1-(h+m))*T,s[6]=(p+M)*T,s[7]=0,s[8]=(g+y)*R,s[9]=(p-M)*R,s[10]=(1-(h+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=us.set(s[0],s[1],s[2]).length();const a=us.set(s[4],s[5],s[6]).length(),r=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);const l=1/o,u=1/a,f=1/r;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,e.setFromRotationMatrix(Un),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,s,o,a,r=fi){const c=this.elements,l=2*o/(e-t),u=2*o/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s);let d,g;if(r===fi)d=-(a+o)/(a-o),g=-2*a*o/(a-o);else if(r===ma)d=-a/(a-o),g=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,a,r=fi){const c=this.elements,l=1/(e-t),u=1/(n-s),f=1/(a-o),h=(e+t)*l,d=(n+s)*u;let g,v;if(r===fi)g=(a+o)*f,v=-2*f;else if(r===ma)g=o*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const us=new k,Un=new ee,sf=new k(0,0,0),of=new k(1,1,1),Ei=new k,No=new k,xn=new k,rl=new ee,cl=new Rn;class qe{constructor(t=0,e=0,n=0,s=qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(r,d));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cl.setFromEuler(this),this.setFromQuaternion(cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qe.DEFAULT_ORDER="XYZ";class fu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let af=0;const ll=new k,hs=new Rn,ei=new ee,Fo=new k,Js=new k,rf=new k,cf=new Rn,ul=new k(1,0,0),hl=new k(0,1,0),fl=new k(0,0,1),dl={type:"added"},lf={type:"removed"},fs={type:"childadded",child:null},Ha={type:"childremoved",child:null};class be extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new k,e=new qe,n=new Rn,s=new k(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new ce}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(ul,t)}rotateY(t){return this.rotateOnAxis(hl,t)}rotateZ(t){return this.rotateOnAxis(fl,t)}translateOnAxis(t,e){return ll.copy(t).applyQuaternion(this.quaternion),this.position.add(ll.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ul,t)}translateY(t){return this.translateOnAxis(hl,t)}translateZ(t){return this.translateOnAxis(fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fo.copy(t):Fo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Js,Fo,this.up):ei.lookAt(Fo,Js,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ei),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dl),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lf),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dl),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,cf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(o(t.materials,this.material[c]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];s.animations.push(o(t.animations,c))}}if(e){const r=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),g=a(t.nodes);r.length>0&&(n.geometries=r),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(r){const c=[];for(const l in r){const u=r[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}be.DEFAULT_UP=new k(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Nn=new k,ni=new k,Ga=new k,ii=new k,ds=new k,ps=new k,pl=new k,Wa=new k,Xa=new k,qa=new k,Ya=new ve,$a=new ve,Za=new ve;class kn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Nn.subVectors(s,e),ni.subVectors(n,e),Ga.subVectors(t,e);const a=Nn.dot(Nn),r=Nn.dot(ni),c=Nn.dot(Ga),l=ni.dot(ni),u=ni.dot(Ga),f=a*l-r*r;if(f===0)return o.set(0,0,0),null;const h=1/f,d=(l*c-r*u)*h,g=(a*u-r*c)*h;return o.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,o,a,r,c){return this.getBarycoord(t,e,n,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,ii.x),c.addScaledVector(a,ii.y),c.addScaledVector(r,ii.z),c)}static getInterpolatedAttribute(t,e,n,s,o,a){return Ya.setScalar(0),$a.setScalar(0),Za.setScalar(0),Ya.fromBufferAttribute(t,e),$a.fromBufferAttribute(t,n),Za.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ya,o.x),a.addScaledVector($a,o.y),a.addScaledVector(Za,o.z),a}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),ni.subVectors(t,e),Nn.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Nn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return kn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let a,r;ds.subVectors(s,n),ps.subVectors(o,n),Wa.subVectors(t,n);const c=ds.dot(Wa),l=ps.dot(Wa);if(c<=0&&l<=0)return e.copy(n);Xa.subVectors(t,s);const u=ds.dot(Xa),f=ps.dot(Xa);if(u>=0&&f<=u)return e.copy(s);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(ds,a);qa.subVectors(t,o);const d=ds.dot(qa),g=ps.dot(qa);if(g>=0&&d<=g)return e.copy(o);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return r=l/(l-g),e.copy(n).addScaledVector(ps,r);const p=u*g-d*f;if(p<=0&&f-u>=0&&d-g>=0)return pl.subVectors(o,s),r=(f-u)/(f-u+(d-g)),e.copy(s).addScaledVector(pl,r);const m=1/(p+v+h);return a=v*m,r=h*m,e.copy(n).addScaledVector(ds,a).addScaledVector(ps,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function Ka(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=Pc(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=Ka(a,o,t+1/3),this.g=Ka(a,o,t),this.b=Ka(a,o,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=Xe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const n=du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ge.fromWorkingColorSpace(Qe.copy(this),t),Math.round(ke(Qe.r*255,0,255))*65536+Math.round(ke(Qe.g*255,0,255))*256+Math.round(ke(Qe.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(Qe.copy(this),e);const n=Qe.r,s=Qe.g,o=Qe.b,a=Math.max(n,s,o),r=Math.min(n,s,o);let c,l;const u=(r+a)/2;if(r===a)c=0,l=0;else{const f=a-r;switch(l=u<=.5?f/(a+r):f/(2-a-r),a){case n:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-n)/f+2;break;case o:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Xe){ge.fromWorkingColorSpace(Qe.copy(this),t);const e=Qe.r,n=Qe.g,s=Qe.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Oo);const n=po(Ai.h,Oo.h,e),s=po(Ai.s,Oo.s,e),o=po(Ai.l,Oo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new Zt;Zt.NAMES=du;let uf=0;class qs extends Xs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Ui(),this.name="",this.blending=Ls,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cr,this.blendDst=pa,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cr&&(n.blendSrc=this.blendSrc),this.blendDst!==pa&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const a=[];for(const r in o){const c=o[r];delete c.metadata,a.push(c)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xi extends qs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=K0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const li=hf();function hf(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const o=new Uint32Array(2048),a=new Uint32Array(64),r=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,o[c]=l|u}for(let c=1024;c<2048;++c)o[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(r[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:o,exponentTable:a,offsetTable:r}}function ff(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ke(i,-65504,65504),li.floatView[0]=i;const t=li.uint32View[0],e=t>>23&511;return li.baseTable[e]+((t&8388607)>>li.shiftTable[e])}function df(i){const t=i>>10;return li.uint32View[0]=li.mantissaTable[li.offsetTable[t]+(i&1023)]+li.exponentTable[t],li.floatView[0]}const pf={toHalfFloat:ff,fromHalfFloat:df},De=new k,zo=new Ft;class ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jc,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ws(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=an(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array),o=an(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jc&&(t.usage=this.usage),t}}class pu extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class mu extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let mf=0;const bn=new ee,ja=new be,ms=new k,_n=new Ni,Qs=new Ni,We=new k;class ye extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lu(t)?mu:pu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ce().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];_n.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];Qs.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(_n.min,Qs.min),_n.expandByPoint(We),We.addVectors(_n.max,Qs.max),_n.expandByPoint(We)):(_n.expandByPoint(Qs.min),_n.expandByPoint(Qs.max))}_n.getCenter(n);let s=0;for(let o=0,a=t.count;o<a;o++)We.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(We));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],c=this.morphTargetsRelative;for(let l=0,u=r.count;l<u;l++)We.fromBufferAttribute(r,l),c&&(ms.fromBufferAttribute(t,l),We.add(ms)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],c=[];for(let b=0;b<n.count;b++)r[b]=new k,c[b]=new k;const l=new k,u=new k,f=new k,h=new Ft,d=new Ft,g=new Ft,v=new k,p=new k;function m(b,S,_){l.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,_),h.fromBufferAttribute(o,b),d.fromBufferAttribute(o,S),g.fromBufferAttribute(o,_),u.sub(l),f.sub(l),d.sub(h),g.sub(h);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(C),p.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(C),r[b].add(v),r[S].add(v),r[_].add(v),c[b].add(p),c[S].add(p),c[_].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let b=0,S=M.length;b<S;++b){const _=M[b],C=_.start,O=_.count;for(let U=C,z=C+O;U<z;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const y=new k,x=new k,A=new k,T=new k;function R(b){A.fromBufferAttribute(s,b),T.copy(A);const S=r[b];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),x.crossVectors(T,S);const C=x.dot(c[b])<0?-1:1;a.setXYZW(b,y.x,y.y,y.z,C)}for(let b=0,S=M.length;b<S;++b){const _=M[b],C=_.start,O=_.count;for(let U=C,z=C+O;U<z;U+=3)R(t.getX(U+0)),R(t.getX(U+1)),R(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new k,o=new k,a=new k,r=new k,c=new k,l=new k,u=new k,f=new k;if(t)for(let h=0,d=t.count;h<d;h+=3){const g=t.getX(h+0),v=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),u.subVectors(a,o),f.subVectors(s,o),u.cross(f),r.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),r.add(u),c.add(u),l.add(u),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,o),f.subVectors(s,o),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(r,c){const l=r.array,u=r.itemSize,f=r.normalized,h=new l.constructor(c.length*u);let d=0,g=0;for(let v=0,p=c.length;v<p;v++){r.isInterleavedBufferAttribute?d=c[v]*r.data.stride+r.offset:d=c[v]*u;for(let m=0;m<u;m++)h[g++]=l[d++]}return new ae(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const r in s){const c=s[r],l=t(c,n);e.setAttribute(r,l)}const o=this.morphAttributes;for(const r in o){const c=[],l=o[r];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=t(h,n);c.push(d)}e.morphAttributes[r]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,c=a.length;r<c;r++){const l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const o=t.morphAttributes;for(const l in o){const u=[],f=o[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ml=new ee,Hi=new Lc,Bo=new _i,gl=new k,ko=new k,Vo=new k,Ho=new k,Ja=new k,Go=new k,vl=new k,Wo=new k;class we extends be{constructor(t=new ye,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){Go.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=r[c],f=o[c];u!==0&&(Ja.fromBufferAttribute(f,t),a?Go.addScaledVector(Ja,u):Go.addScaledVector(Ja.sub(e),u))}e.add(Go)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(o),Hi.copy(t.ray).recast(t.near),!(Bo.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Bo,gl)===null||Hi.origin.distanceToSquared(gl)>(t.far-t.near)**2))&&(ml.copy(o).invert(),Hi.copy(t.ray).applyMatrix4(ml),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,a=this.material,r=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,f=o.attributes.normal,h=o.groups,d=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(r.count,Math.min(p.start+p.count,d.start+d.count));for(let x=M,A=y;x<A;x+=3){const T=r.getX(x),R=r.getX(x+1),b=r.getX(x+2);s=Xo(this,m,t,n,l,u,f,T,R,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(r.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const M=r.getX(p),y=r.getX(p+1),x=r.getX(p+2);s=Xo(this,a,t,n,l,u,f,M,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let x=M,A=y;x<A;x+=3){const T=x,R=x+1,b=x+2;s=Xo(this,m,t,n,l,u,f,T,R,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const M=p,y=p+1,x=p+2;s=Xo(this,a,t,n,l,u,f,M,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function gf(i,t,e,n,s,o,a,r){let c;if(t.side===un?c=n.intersectTriangle(a,o,s,!0,r):c=n.intersectTriangle(s,o,a,t.side===Di,r),c===null)return null;Wo.copy(r),Wo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Wo);return l<e.near||l>e.far?null:{distance:l,point:Wo.clone(),object:i}}function Xo(i,t,e,n,s,o,a,r,c,l){i.getVertexPosition(r,ko),i.getVertexPosition(c,Vo),i.getVertexPosition(l,Ho);const u=gf(i,t,e,n,ko,Vo,Ho,vl);if(u){const f=new k;kn.getBarycoord(vl,ko,Vo,Ho,f),s&&(u.uv=kn.getInterpolatedAttribute(s,r,c,l,f,new Ft)),o&&(u.uv1=kn.getInterpolatedAttribute(o,r,c,l,f,new Ft)),a&&(u.normal=kn.getInterpolatedAttribute(a,r,c,l,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:r,b:c,c:l,normal:new k,materialIndex:0};kn.getNormal(ko,Vo,Ho,h.normal),u.face=h,u.barycoord=f}return u}class Ne extends ye{constructor(t=1,e=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const c=[],l=[],u=[],f=[];let h=0,d=0;g("z","y","x",-1,-1,n,e,t,a,o,0),g("z","y","x",1,-1,n,e,-t,a,o,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function g(v,p,m,M,y,x,A,T,R,b,S){const _=x/R,C=A/b,O=x/2,U=A/2,z=T/2,J=R+1,X=b+1;let K=0,q=0;const rt=new k;for(let gt=0;gt<X;gt++){const D=gt*C-U;for(let ct=0;ct<J;ct++){const pt=ct*_-O;rt[v]=pt*M,rt[p]=D*y,rt[m]=z,l.push(rt.x,rt.y,rt.z),rt[v]=0,rt[p]=0,rt[m]=T>0?1:-1,u.push(rt.x,rt.y,rt.z),f.push(ct/R),f.push(1-gt/b),K+=1}}for(let gt=0;gt<b;gt++)for(let D=0;D<R;D++){const ct=h+D+J*gt,pt=h+D+J*(gt+1),P=h+(D+1)+J*(gt+1),lt=h+(D+1)+J*gt;c.push(ct,pt,lt),c.push(pt,P,lt),q+=6}r.addGroup(d,q,S),d+=q,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function rn(i){const t={};for(let e=0;e<i.length;e++){const n=Vs(i[e]);for(const s in n)t[s]=n[s]}return t}function vf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const xf={clone:Vs,merge:rn};var _f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ke extends qs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class vu extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new k,xl=new Ft,_l=new Ft;class hn extends vu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,xl,_l),e.subVectors(_l,xl)}setViewOffset(t,e,n,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;o+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const gs=-90,vs=1;class Mf extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(gs,vs,t,e);s.layers=this.layers,this.add(s);const o=new hn(gs,vs,t,e);o.layers=this.layers,this.add(o);const a=new hn(gs,vs,t,e);a.layers=this.layers,this.add(a);const r=new hn(gs,vs,t,e);r.layers=this.layers,this.add(r);const c=new hn(gs,vs,t,e);c.layers=this.layers,this.add(c);const l=new hn(gs,vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,a,r,c]=e;for(const l of e)this.remove(l);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class xu extends nn{constructor(t,e,n,s,o,a,r,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Fs,super(t,e,n,s,o,a,r,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Sf extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:en}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),o=new Ke({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Zn});o.uniforms.tEquirect.value=e;const a=new we(s,o),r=e.minFilter;return e.minFilter===$n&&(e.minFilter=en),new Mf(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(o)}}const Qa=new k,wf=new k,bf=new ce;class $i{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Qa.subVectors(n,e).cross(wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||bf.getNormalMatrix(t),s=this.coplanarPoint(Qa).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gi=new _i,qo=new k;class Dc{constructor(t=new $i,e=new $i,n=new $i,s=new $i,o=new $i,a=new $i){this.planes=[t,e,n,s,o,a]}set(t,e,n,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi){const n=this.planes,s=t.elements,o=s[0],a=s[1],r=s[2],c=s[3],l=s[4],u=s[5],f=s[6],h=s[7],d=s[8],g=s[9],v=s[10],p=s[11],m=s[12],M=s[13],y=s[14],x=s[15];if(n[0].setComponents(c-o,h-l,p-d,x-m).normalize(),n[1].setComponents(c+o,h+l,p+d,x+m).normalize(),n[2].setComponents(c+a,h+u,p+g,x+M).normalize(),n[3].setComponents(c-a,h-u,p-g,x-M).normalize(),n[4].setComponents(c-r,h-f,p-v,x-y).normalize(),e===fi)n[5].setComponents(c+r,h+f,p+v,x+y).normalize();else if(e===ma)n[5].setComponents(r,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(qo.x=s.normal.x>0?t.max.x:t.min.x,qo.y=s.normal.y>0?t.max.y:t.min.y,qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function _u(){let i=null,t=!1,e=null,n=null;function s(o,a){e(o,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Tf(i){const t=new WeakMap;function e(r,c){const l=r.array,u=r.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),r.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:f}}function n(r,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,r),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){const g=f[h],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){const v=f[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=t.get(r);c&&(i.deleteBuffer(c.buffer),t.delete(r))}function a(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const u=t.get(r);(!u||u.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=t.get(r);if(l===void 0)t.set(r,e(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,r,c),l.version=r.version}}return{get:s,remove:o,update:a}}class dn extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(n),c=Math.floor(s),l=r+1,u=c+1,f=t/r,h=e/c,d=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const M=m*h-a;for(let y=0;y<l;y++){const x=y*f-o;g.push(x,-M,0),v.push(0,0,1),p.push(y/r),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<r;M++){const y=M+l*m,x=M+l*(m+1),A=M+1+l*(m+1),T=M+1+l*m;d.push(y,x,T),d.push(x,A,T)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Af=`#ifdef USE_ALPHAHASH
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
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Df=`#ifdef USE_AOMAP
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
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bf=`#ifdef USE_IRIDESCENCE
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
#endif`,kf=`#ifdef USE_BUMPMAP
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Kf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ld=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dd=`#ifdef USE_GRADIENTMAP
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
}`,pd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vd=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,xd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_d=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,bd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Td=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ad=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ld=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Id=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ud=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nd=`#if defined( USE_POINTS_UV )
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
#endif`,Fd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Od=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vd=`#ifdef USE_MORPHTARGETS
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
#endif`,Hd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$d=`#ifdef USE_NORMALMAP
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
#endif`,Zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,up=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`#include <common>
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
}`,Dp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ip=`#define DISTANCE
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
}`,Up=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`uniform float scale;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,kp=`uniform vec3 diffuse;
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
}`,Vp=`#define LAMBERT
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
}`,Hp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
}`,Xp=`#define NORMAL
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
}`,qp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yp=`#define PHONG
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
}`,$p=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zp=`#define STANDARD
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
}`,Kp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,jp=`#define TOON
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
}`,Jp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qp=`uniform float size;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,nm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,im=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Ef,alphahash_pars_fragment:Af,alphamap_fragment:Rf,alphamap_pars_fragment:Cf,alphatest_fragment:Pf,alphatest_pars_fragment:Lf,aomap_fragment:Df,aomap_pars_fragment:If,batching_pars_vertex:Uf,batching_vertex:Nf,begin_vertex:Ff,beginnormal_vertex:Of,bsdfs:zf,iridescence_fragment:Bf,bumpmap_pars_fragment:kf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:Hf,clipping_planes_pars_vertex:Gf,clipping_planes_vertex:Wf,color_fragment:Xf,color_pars_fragment:qf,color_pars_vertex:Yf,color_vertex:$f,common:Zf,cube_uv_reflection_fragment:Kf,defaultnormal_vertex:jf,displacementmap_pars_vertex:Jf,displacementmap_vertex:Qf,emissivemap_fragment:td,emissivemap_pars_fragment:ed,colorspace_fragment:nd,colorspace_pars_fragment:id,envmap_fragment:sd,envmap_common_pars_fragment:od,envmap_pars_fragment:ad,envmap_pars_vertex:rd,envmap_physical_pars_fragment:xd,envmap_vertex:cd,fog_vertex:ld,fog_pars_vertex:ud,fog_fragment:hd,fog_pars_fragment:fd,gradientmap_pars_fragment:dd,lightmap_pars_fragment:pd,lights_lambert_fragment:md,lights_lambert_pars_fragment:gd,lights_pars_begin:vd,lights_toon_fragment:_d,lights_toon_pars_fragment:yd,lights_phong_fragment:Md,lights_phong_pars_fragment:Sd,lights_physical_fragment:wd,lights_physical_pars_fragment:bd,lights_fragment_begin:Td,lights_fragment_maps:Ed,lights_fragment_end:Ad,logdepthbuf_fragment:Rd,logdepthbuf_pars_fragment:Cd,logdepthbuf_pars_vertex:Pd,logdepthbuf_vertex:Ld,map_fragment:Dd,map_pars_fragment:Id,map_particle_fragment:Ud,map_particle_pars_fragment:Nd,metalnessmap_fragment:Fd,metalnessmap_pars_fragment:Od,morphinstance_vertex:zd,morphcolor_vertex:Bd,morphnormal_vertex:kd,morphtarget_pars_vertex:Vd,morphtarget_vertex:Hd,normal_fragment_begin:Gd,normal_fragment_maps:Wd,normal_pars_fragment:Xd,normal_pars_vertex:qd,normal_vertex:Yd,normalmap_pars_fragment:$d,clearcoat_normal_fragment_begin:Zd,clearcoat_normal_fragment_maps:Kd,clearcoat_pars_fragment:jd,iridescence_pars_fragment:Jd,opaque_fragment:Qd,packing:tp,premultiplied_alpha_fragment:ep,project_vertex:np,dithering_fragment:ip,dithering_pars_fragment:sp,roughnessmap_fragment:op,roughnessmap_pars_fragment:ap,shadowmap_pars_fragment:rp,shadowmap_pars_vertex:cp,shadowmap_vertex:lp,shadowmask_pars_fragment:up,skinbase_vertex:hp,skinning_pars_vertex:fp,skinning_vertex:dp,skinnormal_vertex:pp,specularmap_fragment:mp,specularmap_pars_fragment:gp,tonemapping_fragment:vp,tonemapping_pars_fragment:xp,transmission_fragment:_p,transmission_pars_fragment:yp,uv_pars_fragment:Mp,uv_pars_vertex:Sp,uv_vertex:wp,worldpos_vertex:bp,background_vert:Tp,background_frag:Ep,backgroundCube_vert:Ap,backgroundCube_frag:Rp,cube_vert:Cp,cube_frag:Pp,depth_vert:Lp,depth_frag:Dp,distanceRGBA_vert:Ip,distanceRGBA_frag:Up,equirect_vert:Np,equirect_frag:Fp,linedashed_vert:Op,linedashed_frag:zp,meshbasic_vert:Bp,meshbasic_frag:kp,meshlambert_vert:Vp,meshlambert_frag:Hp,meshmatcap_vert:Gp,meshmatcap_frag:Wp,meshnormal_vert:Xp,meshnormal_frag:qp,meshphong_vert:Yp,meshphong_frag:$p,meshphysical_vert:Zp,meshphysical_frag:Kp,meshtoon_vert:jp,meshtoon_frag:Jp,points_vert:Qp,points_frag:tm,shadow_vert:em,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},Wt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},qn={basic:{uniforms:rn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:rn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:rn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:rn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:rn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:rn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:rn([Wt.points,Wt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:rn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:rn([Wt.common,Wt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:rn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:rn([Wt.sprite,Wt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:rn([Wt.common,Wt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:rn([Wt.lights,Wt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};qn.physical={uniforms:rn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Yo={r:0,b:0,g:0},Wi=new qe,om=new ee;function am(i,t,e,n,s,o,a){const r=new Zt(0);let c=o===!0?0:1,l,u,f=null,h=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function v(M){let y=!1;const x=g(M);x===null?m(r,c):x&&x.isColor&&(m(x,1),y=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===wa)?(u===void 0&&(u=new we(new Ne(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Vs(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Wi.copy(y.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(Wi)),u.material.toneMapped=ge.getTransfer(x.colorSpace)!==Se,(f!==x||h!==x.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=x,h=x.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new we(new dn(2,2),new Ke({name:"BackgroundMaterial",uniforms:Vs(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ge.getTransfer(x.colorSpace)!==Se,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,y){M.getRGB(Yo,gu(i)),n.buffers.color.setClear(Yo.r,Yo.g,Yo.b,y,a)}return{getClearColor:function(){return r},setClearColor:function(M,y=1){r.set(M),c=y,m(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(r,c)},render:v,addToRenderList:p}}function rm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let o=s,a=!1;function r(_,C,O,U,z){let J=!1;const X=f(U,O,C);o!==X&&(o=X,l(o.object)),J=d(_,U,O,z),J&&g(_,U,O,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,x(_,C,O,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function f(_,C,O){const U=O.wireframe===!0;let z=n[_.id];z===void 0&&(z={},n[_.id]=z);let J=z[C.id];J===void 0&&(J={},z[C.id]=J);let X=J[U];return X===void 0&&(X=h(c()),J[U]=X),X}function h(_){const C=[],O=[],U=[];for(let z=0;z<e;z++)C[z]=0,O[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:U,object:_,attributes:{},index:null}}function d(_,C,O,U){const z=o.attributes,J=C.attributes;let X=0;const K=O.getAttributes();for(const q in K)if(K[q].location>=0){const gt=z[q];let D=J[q];if(D===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(D=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(D=_.instanceColor)),gt===void 0||gt.attribute!==D||D&&gt.data!==D.data)return!0;X++}return o.attributesNum!==X||o.index!==U}function g(_,C,O,U){const z={},J=C.attributes;let X=0;const K=O.getAttributes();for(const q in K)if(K[q].location>=0){let gt=J[q];gt===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(gt=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(gt=_.instanceColor));const D={};D.attribute=gt,gt&&gt.data&&(D.data=gt.data),z[q]=D,X++}o.attributes=z,o.attributesNum=X,o.index=U}function v(){const _=o.newAttributes;for(let C=0,O=_.length;C<O;C++)_[C]=0}function p(_){m(_,0)}function m(_,C){const O=o.newAttributes,U=o.enabledAttributes,z=o.attributeDivisors;O[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),z[_]!==C&&(i.vertexAttribDivisor(_,C),z[_]=C)}function M(){const _=o.newAttributes,C=o.enabledAttributes;for(let O=0,U=C.length;O<U;O++)C[O]!==_[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function y(_,C,O,U,z,J,X){X===!0?i.vertexAttribIPointer(_,C,O,z,J):i.vertexAttribPointer(_,C,O,U,z,J)}function x(_,C,O,U){v();const z=U.attributes,J=O.getAttributes(),X=C.defaultAttributeValues;for(const K in J){const q=J[K];if(q.location>=0){let rt=z[K];if(rt===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor)),rt!==void 0){const gt=rt.normalized,D=rt.itemSize,ct=t.get(rt);if(ct===void 0)continue;const pt=ct.buffer,P=ct.type,lt=ct.bytesPerElement,It=P===i.INT||P===i.UNSIGNED_INT||rt.gpuType===wc;if(rt.isInterleavedBufferAttribute){const wt=rt.data,nt=wt.stride,Pt=rt.offset;if(wt.isInstancedInterleavedBuffer){for(let bt=0;bt<q.locationSize;bt++)m(q.location+bt,wt.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let bt=0;bt<q.locationSize;bt++)p(q.location+bt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let bt=0;bt<q.locationSize;bt++)y(q.location+bt,D/q.locationSize,P,gt,nt*lt,(Pt+D/q.locationSize*bt)*lt,It)}else{if(rt.isInstancedBufferAttribute){for(let wt=0;wt<q.locationSize;wt++)m(q.location+wt,rt.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let wt=0;wt<q.locationSize;wt++)p(q.location+wt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let wt=0;wt<q.locationSize;wt++)y(q.location+wt,D/q.locationSize,P,gt,D*lt,D/q.locationSize*wt*lt,It)}}else if(X!==void 0){const gt=X[K];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(q.location,gt);break;case 3:i.vertexAttrib3fv(q.location,gt);break;case 4:i.vertexAttrib4fv(q.location,gt);break;default:i.vertexAttrib1fv(q.location,gt)}}}}M()}function A(){b();for(const _ in n){const C=n[_];for(const O in C){const U=C[O];for(const z in U)u(U[z].object),delete U[z];delete C[O]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const C=n[_.id];for(const O in C){const U=C[O];for(const z in U)u(U[z].object),delete U[z];delete C[O]}delete n[_.id]}function R(_){for(const C in n){const O=n[C];if(O[_.id]===void 0)continue;const U=O[_.id];for(const z in U)u(U[z].object),delete U[z];delete O[_.id]}}function b(){S(),a=!0,o!==s&&(o=s,l(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:b,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function cm(i,t,e){let n;function s(l){n=l}function o(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function r(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];e.update(d,n,1)}function c(l,u,f,h){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*h[v];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function lm(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==fn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(R){const b=R===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Kn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Vn&&!b)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function um(i){const t=this;let e=null,n=0,s=!1,o=!1;const a=new $i,r=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||o&&!p)o?u(null):l();else{const M=o?0:n,y=M*4;let x=m.clippingState||null;c.value=x,x=u(g,h,y,d);for(let A=0;A!==y;++A)x[A]=e[A];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,g){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=d+v*4,M=h.matrixWorldInverse;r.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,x=d;y!==v;++y,x+=4)a.copy(f[y]).applyMatrix4(M,r),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function hm(i){let t=new WeakMap;function e(a,r){return r===Or?a.mapping=Fs:r===zr&&(a.mapping=Os),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===Or||r===zr)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Sf(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const c=t.get(r);c!==void 0&&(t.delete(r),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class To extends vu{constructor(t=-1,e=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,a=o+l*this.view.width,r-=u*this.view.offsetY,c=r-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const bs=4,yl=[.125,.215,.35,.446,.526,.582],ji=20,tr=new To,Ml=new Zt;let er=null,nr=0,ir=0,sr=!1;const Zi=(1+Math.sqrt(5))/2,xs=1/Zi,Sl=[new k(-Zi,xs,0),new k(Zi,xs,0),new k(-xs,0,Zi),new k(xs,0,Zi),new k(0,Zi,-xs),new k(0,Zi,xs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class wl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){er=this._renderer.getRenderTarget(),nr=this._renderer.getActiveCubeFace(),ir=this._renderer.getActiveMipmapLevel(),sr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=El(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(er,nr,ir),this._renderer.xr.enabled=sr,t.scissorTest=!1,$o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),er=this._renderer.getRenderTarget(),nr=this._renderer.getActiveCubeFace(),ir=this._renderer.getActiveMipmapLevel(),sr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:vi,format:fn,colorSpace:Ws,depthBuffer:!1},s=bl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fm(o)),this._blurMaterial=dm(o,t,e)}return s}_compileMaterial(t){const e=new we(this._lodPlanes[0],t);this._renderer.compile(e,tr)}_sceneToCubeUV(t,e,n,s){const r=new hn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Ml),u.toneMapping=pi,u.autoClear=!1;const d=new xi({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new we(new Ne,d);let v=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,v=!0):(d.color.copy(Ml),v=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(r.up.set(0,c[m],0),r.lookAt(l[m],0,0)):M===1?(r.up.set(0,0,c[m]),r.lookAt(0,l[m],0)):(r.up.set(0,c[m],0),r.lookAt(0,0,l[m]));const y=this._cubeSize;$o(s,M*y,m>2?y:0,y,y),u.setRenderTarget(s),v&&u.render(g,r),u.render(t,r)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Fs||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=El()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tl());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new we(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const c=this._cubeSize;$o(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,tr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Sl[(s-o-1)%Sl.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",o),this._halfBlur(a,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,a,r){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new we(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*ji-1),v=o/g,p=isFinite(o)?1+Math.floor(u*v):ji;p>ji&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ji}`);const m=[];let M=0;for(let R=0;R<ji;++R){const b=R/v,S=Math.exp(-b*b/2);m.push(S),R===0?M+=S:R<p&&(M+=2*S)}for(let R=0;R<m.length;R++)m[R]=m[R]/M;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=a==="latitudinal",r&&(h.poleAxis.value=r);const{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-n;const x=this._sizeLods[s],A=3*x*(s>y-bs?s-y+bs:0),T=4*(this._cubeSize-x);$o(e,A,T,3*x,2*x),c.setRenderTarget(e),c.render(f,tr)}}function fm(i){const t=[],e=[],n=[];let s=i;const o=i-bs+1+yl.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let c=1/r;a>i-bs?c=yl[a-i+bs-1]:a===0&&(c=0),n.push(c);const l=1/(r-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,v=3,p=2,m=1,M=new Float32Array(v*g*d),y=new Float32Array(p*g*d),x=new Float32Array(m*g*d);for(let T=0;T<d;T++){const R=T%3*2/3-1,b=T>2?0:-1,S=[R,b,0,R+2/3,b,0,R+2/3,b+1,0,R,b,0,R+2/3,b+1,0,R,b+1,0];M.set(S,v*g*T),y.set(h,p*g*T);const _=[T,T,T,T,T,T];x.set(_,m*g*T)}const A=new ye;A.setAttribute("position",new ae(M,v)),A.setAttribute("uv",new ae(y,p)),A.setAttribute("faceIndex",new ae(x,m)),t.push(A),s>bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bl(i,t,e){const n=new Hn(i,t,e);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function dm(i,t,e){const n=new Float32Array(ji),s=new k(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Tl(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function El(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ic(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function pm(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const c=r.mapping,l=c===Or||c===zr,u=c===Fs||c===Os;if(l||u){let f=t.get(r);const h=f!==void 0?f.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==h)return e===null&&(e=new wl(i)),f=l?e.fromEquirectangular(r,f):e.fromCubemap(r,f),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),f.texture;if(f!==void 0)return f.texture;{const d=r.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new wl(i)),f=l?e.fromEquirectangular(r):e.fromCubemap(r),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),r.addEventListener("dispose",o),f.texture):null}}}return r}function s(r){let c=0;const l=6;for(let u=0;u<l;u++)r[u]!==void 0&&c++;return c===l}function o(r){const c=r.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function mm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gm(i,t,e,n){const s={},o=new WeakMap;function a(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}h.removeEventListener("dispose",a),delete s[h.id];const d=o.get(h);d&&(t.remove(d),o.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function r(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function c(f){const h=f.attributes;for(const g in h)t.update(h[g],i.ARRAY_BUFFER);const d=f.morphAttributes;for(const g in d){const v=d[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(f){const h=[],d=f.index,g=f.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let y=0,x=M.length;y<x;y+=3){const A=M[y+0],T=M[y+1],R=M[y+2];h.push(A,T,T,R,R,A)}}else if(g!==void 0){const M=g.array;v=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const A=y+0,T=y+1,R=y+2;h.push(A,T,T,R,R,A)}}else return;const p=new(lu(h)?mu:pu)(h,1);p.version=v;const m=o.get(f);m&&t.remove(m),o.set(f,p)}function u(f){const h=o.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return o.get(f)}return{get:r,update:c,getWireframeAttribute:u}}function vm(i,t,e){let n;function s(h){n=h}let o,a;function r(h){o=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,o,h*a),e.update(d,n,1)}function l(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,o,h*a,g),e.update(d,n,g))}function u(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,h,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function f(h,d,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)l(h[m]/a,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,o,h,0,v,0,g);let m=0;for(let M=0;M<g;M++)m+=d[M]*v[M];e.update(m,n,1)}}this.setMode=s,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function xm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=r*(o/3);break;case i.LINES:e.lines+=r*(o/2);break;case i.LINE_STRIP:e.lines+=r*(o-1);break;case i.LINE_LOOP:e.lines+=r*o;break;case i.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _m(i,t,e){const n=new WeakMap,s=new ve;function o(a,r,c){const l=a.morphTargetInfluences,u=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(r);if(h===void 0||h.count!==f){let _=function(){b.dispose(),n.delete(r),r.removeEventListener("dispose",_)};var d=_;h!==void 0&&h.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,p=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],M=r.morphAttributes.normal||[],y=r.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),p===!0&&(x=3);let A=r.attributes.position.count*x,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const R=new Float32Array(A*T*4*f),b=new hu(R,A,T,f);b.type=Vn,b.needsUpdate=!0;const S=x*4;for(let C=0;C<f;C++){const O=m[C],U=M[C],z=y[C],J=A*T*4*C;for(let X=0;X<O.count;X++){const K=X*S;g===!0&&(s.fromBufferAttribute(O,X),R[J+K+0]=s.x,R[J+K+1]=s.y,R[J+K+2]=s.z,R[J+K+3]=0),v===!0&&(s.fromBufferAttribute(U,X),R[J+K+4]=s.x,R[J+K+5]=s.y,R[J+K+6]=s.z,R[J+K+7]=0),p===!0&&(s.fromBufferAttribute(z,X),R[J+K+8]=s.x,R[J+K+9]=s.y,R[J+K+10]=s.z,R[J+K+11]=z.itemSize===4?s.w:1)}}h={count:f,texture:b,size:new Ft(A,T)},n.set(r,h),r.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const v=r.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:o}}function ym(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function a(){s=new WeakMap}function r(c){const l=c.target;l.removeEventListener("dispose",r),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:a}}class Uc extends nn{constructor(t,e,n,s,o,a,r,c,l,u=Ds){if(u!==Ds&&u!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ds&&(n=Ii),n===void 0&&u===Bs&&(n=zs),super(null,s,o,a,r,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Sn,this.minFilter=c!==void 0?c:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const yu=new nn,Al=new Uc(1,1),Mu=new hu,Su=new ef,wu=new xu,Rl=[],Cl=[],Pl=new Float32Array(16),Ll=new Float32Array(9),Dl=new Float32Array(4);function Ys(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Rl[s];if(o===void 0&&(o=new Float32Array(s),Rl[s]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,i[a].toArray(o,r)}return o}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ta(i,t){let e=Cl[t];e===void 0&&(e=new Int32Array(t),Cl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function Tm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Dl.set(n),i.uniformMatrix2fv(this.addr,!1,Dl),He(e,n)}}function Em(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Ll.set(n),i.uniformMatrix3fv(this.addr,!1,Ll),He(e,n)}}function Am(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Pl.set(n),i.uniformMatrix4fv(this.addr,!1,Pl),He(e,n)}}function Rm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Dm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Fm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Al.compareFunction=cu,o=Al):o=yu,e.setTexture2D(t||o,s)}function Om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Su,s)}function zm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wu,s)}function Bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mu,s)}function km(i){switch(i){case 5126:return Mm;case 35664:return Sm;case 35665:return wm;case 35666:return bm;case 35674:return Tm;case 35675:return Em;case 35676:return Am;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Pm;case 35669:case 35673:return Lm;case 5125:return Dm;case 36294:return Im;case 36295:return Um;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Bm}}function Vm(i,t){i.uniform1fv(this.addr,t)}function Hm(i,t){const e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function Gm(i,t){const e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function Wm(i,t){const e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function Xm(i,t){const e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qm(i,t){const e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ym(i,t){const e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $m(i,t){i.uniform1iv(this.addr,t)}function Zm(i,t){i.uniform2iv(this.addr,t)}function Km(i,t){i.uniform3iv(this.addr,t)}function jm(i,t){i.uniform4iv(this.addr,t)}function Jm(i,t){i.uniform1uiv(this.addr,t)}function Qm(i,t){i.uniform2uiv(this.addr,t)}function tg(i,t){i.uniform3uiv(this.addr,t)}function eg(i,t){i.uniform4uiv(this.addr,t)}function ng(i,t,e){const n=this.cache,s=t.length,o=Ta(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),He(n,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||yu,o[a])}function ig(i,t,e){const n=this.cache,s=t.length,o=Ta(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),He(n,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Su,o[a])}function sg(i,t,e){const n=this.cache,s=t.length,o=Ta(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),He(n,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||wu,o[a])}function og(i,t,e){const n=this.cache,s=t.length,o=Ta(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),He(n,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Mu,o[a])}function ag(i){switch(i){case 5126:return Vm;case 35664:return Hm;case 35665:return Gm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return $m;case 35667:case 35671:return Zm;case 35668:case 35672:return Km;case 35669:case 35673:return jm;case 5125:return Jm;case 36294:return Qm;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return og}}class rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=km(e.type)}}class cg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ag(e.type)}}class lg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],n)}}}const or=/(\w+)(\])?(\[|\.)?/g;function Il(i,t){i.seq.push(t),i.map[t.id]=t}function ug(i,t,e){const n=i.name,s=n.length;for(or.lastIndex=0;;){const o=or.exec(n),a=or.lastIndex;let r=o[1];const c=o[2]==="]",l=o[3];if(c&&(r=r|0),l===void 0||l==="["&&a+2===s){Il(e,l===void 0?new rg(r,i,t):new cg(r,i,t));break}else{let f=e.map[r];f===void 0&&(f=new lg(r),Il(e,f)),e=f}}}class ha{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);ug(o,a,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],c=n[r.id];c.needsUpdate!==!1&&r.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Ul(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const hg=37297;let fg=0;function dg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const Nl=new ce;function pg(i){ge._getMatrix(Nl,ge.workingColorSpace,i);const t=`mat3( ${Nl.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case ba:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+dg(i.getShaderSource(t),a)}else return s}function mg(i,t){const e=pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gg(i,t){let e;switch(t){case hh:e="Linear";break;case fh:e="Reinhard";break;case dh:e="Cineon";break;case ph:e="ACESFilmic";break;case gh:e="AgX";break;case vh:e="Neutral";break;case mh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Zo=new k;function vg(){ge.getLuminanceCoefficients(Zo);const i=Zo.x.toFixed(4),t=Zo.y.toFixed(4),e=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function _g(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),a=o.name;let r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:r}}return e}function co(i){return i!==""}function Ol(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(Mg,wg)}const Sg=new Map;function wg(i,t){let e=ie[t];if(e===void 0){const n=Sg.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fc(e)}const bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bl(i){return i.replace(bg,Tg)}function Tg(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function kl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Eg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===q0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Y0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Ag(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case Os:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Os:t="ENVMAP_MODE_REFRACTION";break}return t}function Cg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case K0:t="ENVMAP_BLENDING_MULTIPLY";break;case lh:t="ENVMAP_BLENDING_MIX";break;case uh:t="ENVMAP_BLENDING_ADD";break}return t}function Pg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Lg(i,t,e,n){const s=i.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const c=Eg(e),l=Ag(e),u=Rg(e),f=Cg(e),h=Pg(e),d=xg(e),g=_g(o),v=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(co).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(co).join(`
`),m.length>0&&(m+=`
`)):(p=[kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),m=[kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?ie.tonemapping_pars_fragment:"",e.toneMapping!==pi?gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,mg("linearToOutputTexel",e.outputColorSpace),vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),a=fc(a),a=Ol(a,e),a=zl(a,e),r=fc(r),r=Ol(r,e),r=zl(r,e),a=Bl(a),r=Bl(r),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=M+p+a,x=M+m+r,A=Ul(s,s.VERTEX_SHADER,y),T=Ul(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(C){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(A).trim(),z=s.getShaderInfoLog(T).trim();let J=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,T);else{const K=Fl(s,A,"vertex"),q=Fl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+K+`
`+q)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(U===""||z==="")&&(X=!1);X&&(C.diagnostics={runnable:J,programLog:O,vertexShader:{log:U,prefix:p},fragmentShader:{log:z,prefix:m}})}s.deleteShader(A),s.deleteShader(T),b=new ha(s,v),S=yg(s,v)}let b;this.getUniforms=function(){return b===void 0&&R(this),b};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,hg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=T,this}let Dg=0;class Ig{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ug(t),e.set(t,n)),n}}class Ug{constructor(t){this.id=Dg++,this.code=t,this.usedTimes=0}}function Ng(i,t,e,n,s,o,a){const r=new fu,c=new Ig,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,_,C,O,U){const z=O.fog,J=U.geometry,X=S.isMeshStandardMaterial?O.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),q=K&&K.mapping===wa?K.image.height:null,rt=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const gt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,D=gt!==void 0?gt.length:0;let ct=0;J.morphAttributes.position!==void 0&&(ct=1),J.morphAttributes.normal!==void 0&&(ct=2),J.morphAttributes.color!==void 0&&(ct=3);let pt,P,lt,It;if(rt){const he=qn[rt];pt=he.vertexShader,P=he.fragmentShader}else pt=S.vertexShader,P=S.fragmentShader,c.update(S),lt=c.getVertexShaderID(S),It=c.getFragmentShaderID(S);const wt=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),Pt=U.isInstancedMesh===!0,bt=U.isBatchedMesh===!0,kt=!!S.map,dt=!!S.matcap,Tt=!!K,N=!!S.aoMap,Y=!!S.lightMap,B=!!S.bumpMap,F=!!S.normalMap,H=!!S.displacementMap,ot=!!S.emissiveMap,I=!!S.metalnessMap,E=!!S.roughnessMap,w=S.anisotropy>0,V=S.clearcoat>0,$=S.dispersion>0,tt=S.iridescence>0,ht=S.sheen>0,Ut=S.transmission>0,Rt=w&&!!S.anisotropyMap,Z=V&&!!S.clearcoatMap,Mt=V&&!!S.clearcoatNormalMap,et=V&&!!S.clearcoatRoughnessMap,ft=tt&&!!S.iridescenceMap,Nt=tt&&!!S.iridescenceThicknessMap,mt=ht&&!!S.sheenColorMap,W=ht&&!!S.sheenRoughnessMap,Ht=!!S.specularMap,Vt=!!S.specularColorMap,Kt=!!S.specularIntensityMap,G=Ut&&!!S.transmissionMap,Et=Ut&&!!S.thicknessMap,ut=!!S.gradientMap,yt=!!S.alphaMap,St=S.alphaTest>0,At=!!S.alphaHash,Bt=!!S.extensions;let ue=pi;S.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(ue=i.toneMapping);const Te={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:pt,fragmentShader:P,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:It,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:bt,batchingColor:bt&&U._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&U.instanceColor!==null,instancingMorph:Pt&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Ws,alphaToCoverage:!!S.alphaToCoverage,map:kt,matcap:dt,envMap:Tt,envMapMode:Tt&&K.mapping,envMapCubeUVHeight:q,aoMap:N,lightMap:Y,bumpMap:B,normalMap:F,displacementMap:h&&H,emissiveMap:ot,normalMapObjectSpace:F&&S.normalMapType===Sh,normalMapTangentSpace:F&&S.normalMapType===ru,metalnessMap:I,roughnessMap:E,anisotropy:w,anisotropyMap:Rt,clearcoat:V,clearcoatMap:Z,clearcoatNormalMap:Mt,clearcoatRoughnessMap:et,dispersion:$,iridescence:tt,iridescenceMap:ft,iridescenceThicknessMap:Nt,sheen:ht,sheenColorMap:mt,sheenRoughnessMap:W,specularMap:Ht,specularColorMap:Vt,specularIntensityMap:Kt,transmission:Ut,transmissionMap:G,thicknessMap:Et,gradientMap:ut,opaque:S.transparent===!1&&S.blending===Ls&&S.alphaToCoverage===!1,alphaMap:yt,alphaTest:St,alphaHash:At,combine:S.combine,mapUv:kt&&v(S.map.channel),aoMapUv:N&&v(S.aoMap.channel),lightMapUv:Y&&v(S.lightMap.channel),bumpMapUv:B&&v(S.bumpMap.channel),normalMapUv:F&&v(S.normalMap.channel),displacementMapUv:H&&v(S.displacementMap.channel),emissiveMapUv:ot&&v(S.emissiveMap.channel),metalnessMapUv:I&&v(S.metalnessMap.channel),roughnessMapUv:E&&v(S.roughnessMap.channel),anisotropyMapUv:Rt&&v(S.anisotropyMap.channel),clearcoatMapUv:Z&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:W&&v(S.sheenRoughnessMap.channel),specularMapUv:Ht&&v(S.specularMap.channel),specularColorMapUv:Vt&&v(S.specularColorMap.channel),specularIntensityMapUv:Kt&&v(S.specularIntensityMap.channel),transmissionMapUv:G&&v(S.transmissionMap.channel),thicknessMapUv:Et&&v(S.thicknessMap.channel),alphaMapUv:yt&&v(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(F||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!J.attributes.uv&&(kt||yt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:nt,skinning:U.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:ct,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:kt&&S.map.isVideoTexture===!0&&ge.getTransfer(S.map.colorSpace)===Se,decodeVideoTextureEmissive:ot&&S.emissiveMap.isVideoTexture===!0&&ge.getTransfer(S.emissiveMap.colorSpace)===Se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ue,flipSided:S.side===un,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function m(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)_.push(C),_.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(_,S),y(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function M(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function y(S,_){r.disableAll(),_.supportsVertexTextures&&r.enable(0),_.instancing&&r.enable(1),_.instancingColor&&r.enable(2),_.instancingMorph&&r.enable(3),_.matcap&&r.enable(4),_.envMap&&r.enable(5),_.normalMapObjectSpace&&r.enable(6),_.normalMapTangentSpace&&r.enable(7),_.clearcoat&&r.enable(8),_.iridescence&&r.enable(9),_.alphaTest&&r.enable(10),_.vertexColors&&r.enable(11),_.vertexAlphas&&r.enable(12),_.vertexUv1s&&r.enable(13),_.vertexUv2s&&r.enable(14),_.vertexUv3s&&r.enable(15),_.vertexTangents&&r.enable(16),_.anisotropy&&r.enable(17),_.alphaHash&&r.enable(18),_.batching&&r.enable(19),_.dispersion&&r.enable(20),_.batchingColor&&r.enable(21),S.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reverseDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),S.push(r.mask)}function x(S){const _=g[S.type];let C;if(_){const O=qn[_];C=xf.clone(O.uniforms)}else C=S.uniforms;return C}function A(S,_){let C;for(let O=0,U=u.length;O<U;O++){const z=u[O];if(z.cacheKey===_){C=z,++C.usedTimes;break}}return C===void 0&&(C=new Lg(i,_,S,o),u.push(C)),C}function T(S){if(--S.usedTimes===0){const _=u.indexOf(S);u[_]=u[u.length-1],u.pop(),S.destroy()}}function R(S){c.remove(S)}function b(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:b}}function Fg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,c){i.get(a)[r]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Og(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hl(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function a(f,h,d,g,v,p){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:v,group:p},i[t]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=d,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=v,m.group=p),t++,m}function r(f,h,d,g,v,p){const m=a(f,h,d,g,v,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(f,h,d,g,v,p){const m=a(f,h,d,g,v,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,h){e.length>1&&e.sort(f||Og),n.length>1&&n.sort(h||Vl),s.length>1&&s.sort(h||Vl)}function u(){for(let f=t,h=i.length;f<h;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:r,unshift:c,finish:u,sort:l}}function zg(){let i=new WeakMap;function t(n,s){const o=i.get(n);let a;return o===void 0?(a=new Hl,i.set(n,[a])):s>=o.length?(a=new Hl,o.push(a)):a=o[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Zt};break;case"SpotLight":e={position:new k,direction:new k,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function kg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Vg=0;function Hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gg(i){const t=new Bg,e=kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,o=new ee,a=new ee;function r(l){let u=0,f=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,M=0,y=0,x=0,A=0,T=0,R=0;l.sort(Hg);for(let S=0,_=l.length;S<_;S++){const C=l[S],O=C.color,U=C.intensity,z=C.distance,J=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=O.r*U,f+=O.g*U,h+=O.b*U;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],U);R++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const K=C.shadow,q=e.get(C);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=C.shadow.matrix,M++}n.directional[d]=X,d++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(O).multiplyScalar(U),X.distance=z,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[v]=X;const K=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,K.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[v]=K.matrix,C.castShadow){const q=e.get(C);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=J,x++}v++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(O).multiplyScalar(U),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=X,p++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const K=C.shadow,q=e.get(C);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,q.shadowCameraNear=K.camera.near,q.shadowCameraFar=K.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=X,g++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(U),X.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[m]=X,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const b=n.hash;(b.directionalLength!==d||b.pointLength!==g||b.spotLength!==v||b.rectAreaLength!==p||b.hemiLength!==m||b.numDirectionalShadows!==M||b.numPointShadows!==y||b.numSpotShadows!==x||b.numSpotMaps!==A||b.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,b.directionalLength=d,b.pointLength=g,b.spotLength=v,b.rectAreaLength=p,b.hemiLength=m,b.numDirectionalShadows=M,b.numPointShadows=y,b.numSpotShadows=x,b.numSpotMaps=A,b.numLightProbes=R,n.version=Vg++)}function c(l,u){let f=0,h=0,d=0,g=0,v=0;const p=u.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const y=l[m];if(y.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(y.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),a.identity(),o.copy(y.matrixWorld),o.premultiply(p),a.extractRotation(o),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:r,setupView:c,state:n}}function Gl(i){const t=new Gg(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function a(u){n.push(u)}function r(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:r,setupLightsView:c,pushLight:o,pushShadow:a}}function Wg(i){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new Gl(i),t.set(s,[r])):o>=a.length?(r=new Gl(i),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}class Xg extends qs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qg extends qs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Zg(i,t,e){let n=new Dc;const s=new Ft,o=new Ft,a=new ve,r=new Xg({depthPacking:Mh}),c=new qg,l={},u=e.maxTextureSize,f={[Di]:un,[un]:Di,[Ue]:Ue},h=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Yg,fragmentShader:$g}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new we(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=q0;let m=this.type;this.render=function(T,R,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Zn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const U=m!==ai&&this.type===ai,z=m===ai&&this.type!==ai;for(let J=0,X=T.length;J<X;J++){const K=T[J],q=K.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const rt=q.getFrameExtents();if(s.multiply(rt),o.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/rt.x),s.x=o.x*rt.x,q.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/rt.y),s.y=o.y*rt.y,q.mapSize.y=o.y)),q.map===null||U===!0||z===!0){const D=this.type!==ai?{minFilter:Sn,magFilter:Sn}:{};q.map!==null&&q.map.dispose(),q.map=new Hn(s.x,s.y,D),q.map.texture.name=K.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const gt=q.getViewportCount();for(let D=0;D<gt;D++){const ct=q.getViewport(D);a.set(o.x*ct.x,o.y*ct.y,o.x*ct.z,o.y*ct.w),O.viewport(a),q.updateMatrices(K,D),n=q.getFrustum(),x(R,b,q.camera,K,this.type)}q.isPointLightShadow!==!0&&this.type===ai&&M(q,b),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(S,_,C)};function M(T,R){const b=t.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Hn(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,b,h,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,b,d,v,null)}function y(T,R,b,S){let _=null;const C=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)_=C;else if(_=b.isPointLight===!0?c:r,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const O=_.uuid,U=R.uuid;let z=l[O];z===void 0&&(z={},l[O]=z);let J=z[U];J===void 0&&(J=_.clone(),z[U]=J,R.addEventListener("dispose",A)),_=J}if(_.visible=R.visible,_.wireframe=R.wireframe,S===ai?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:f[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,b.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const O=i.properties.get(_);O.light=b}return _}function x(T,R,b,S,_){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===ai)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const U=t.update(T),z=T.material;if(Array.isArray(z)){const J=U.groups;for(let X=0,K=J.length;X<K;X++){const q=J[X],rt=z[q.materialIndex];if(rt&&rt.visible){const gt=y(T,rt,S,_);T.onBeforeShadow(i,T,R,b,U,gt,q),i.renderBufferDirect(b,null,U,gt,T,q),T.onAfterShadow(i,T,R,b,U,gt,q)}}}else if(z.visible){const J=y(T,z,S,_);T.onBeforeShadow(i,T,R,b,U,J,null),i.renderBufferDirect(b,null,U,J,T,null),T.onAfterShadow(i,T,R,b,U,J,null)}}const O=T.children;for(let U=0,z=O.length;U<z;U++)x(O[U],R,b,S,_)}function A(T){T.target.removeEventListener("dispose",A);for(const b in l){const S=l[b],_=T.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}const Kg={[Pr]:Lr,[Dr]:Nr,[Ir]:Fr,[Ns]:Ur,[Lr]:Pr,[Nr]:Dr,[Fr]:Ir,[Ur]:Ns};function jg(i,t){function e(){let G=!1;const Et=new ve;let ut=null;const yt=new ve(0,0,0,0);return{setMask:function(St){ut!==St&&!G&&(i.colorMask(St,St,St,St),ut=St)},setLocked:function(St){G=St},setClear:function(St,At,Bt,ue,Te){Te===!0&&(St*=ue,At*=ue,Bt*=ue),Et.set(St,At,Bt,ue),yt.equals(Et)===!1&&(i.clearColor(St,At,Bt,ue),yt.copy(Et))},reset:function(){G=!1,ut=null,yt.set(-1,0,0,0)}}}function n(){let G=!1,Et=!1,ut=null,yt=null,St=null;return{setReversed:function(At){if(Et!==At){const Bt=t.get("EXT_clip_control");Et?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const ue=St;St=null,this.setClear(ue)}Et=At},getReversed:function(){return Et},setTest:function(At){At?wt(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(At){ut!==At&&!G&&(i.depthMask(At),ut=At)},setFunc:function(At){if(Et&&(At=Kg[At]),yt!==At){switch(At){case Pr:i.depthFunc(i.NEVER);break;case Lr:i.depthFunc(i.ALWAYS);break;case Dr:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Ir:i.depthFunc(i.EQUAL);break;case Ur:i.depthFunc(i.GEQUAL);break;case Nr:i.depthFunc(i.GREATER);break;case Fr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=At}},setLocked:function(At){G=At},setClear:function(At){St!==At&&(Et&&(At=1-At),i.clearDepth(At),St=At)},reset:function(){G=!1,ut=null,yt=null,St=null,Et=!1}}}function s(){let G=!1,Et=null,ut=null,yt=null,St=null,At=null,Bt=null,ue=null,Te=null;return{setTest:function(he){G||(he?wt(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(he){Et!==he&&!G&&(i.stencilMask(he),Et=he)},setFunc:function(he,Ee,mn){(ut!==he||yt!==Ee||St!==mn)&&(i.stencilFunc(he,Ee,mn),ut=he,yt=Ee,St=mn)},setOp:function(he,Ee,mn){(At!==he||Bt!==Ee||ue!==mn)&&(i.stencilOp(he,Ee,mn),At=he,Bt=Ee,ue=mn)},setLocked:function(he){G=he},setClear:function(he){Te!==he&&(i.clearStencil(he),Te=he)},reset:function(){G=!1,Et=null,ut=null,yt=null,St=null,At=null,Bt=null,ue=null,Te=null}}}const o=new e,a=new n,r=new s,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,d=[],g=null,v=!1,p=null,m=null,M=null,y=null,x=null,A=null,T=null,R=new Zt(0,0,0),b=0,S=!1,_=null,C=null,O=null,U=null,z=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,K=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=K>=2);let rt=null,gt={};const D=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),pt=new ve().fromArray(D),P=new ve().fromArray(ct);function lt(G,Et,ut,yt){const St=new Uint8Array(4),At=i.createTexture();i.bindTexture(G,At),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<ut;Bt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(Et+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return At}const It={};It[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),wt(i.DEPTH_TEST),a.setFunc(Ns),B(!1),F(qc),wt(i.CULL_FACE),N(Zn);function wt(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function nt(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Pt(G,Et){return f[G]!==Et?(i.bindFramebuffer(G,Et),f[G]=Et,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Et),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function bt(G,Et){let ut=d,yt=!1;if(G){ut=h.get(Et),ut===void 0&&(ut=[],h.set(Et,ut));const St=G.textures;if(ut.length!==St.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Bt=St.length;At<Bt;At++)ut[At]=i.COLOR_ATTACHMENT0+At;ut.length=St.length,yt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,yt=!0);yt&&i.drawBuffers(ut)}function kt(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const dt={[Ki]:i.FUNC_ADD,[Yu]:i.FUNC_SUBTRACT,[$u]:i.FUNC_REVERSE_SUBTRACT};dt[Zu]=i.MIN,dt[Ku]=i.MAX;const Tt={[ju]:i.ZERO,[Z0]:i.ONE,[Ju]:i.SRC_COLOR,[Cr]:i.SRC_ALPHA,[sh]:i.SRC_ALPHA_SATURATE,[nh]:i.DST_COLOR,[th]:i.DST_ALPHA,[Qu]:i.ONE_MINUS_SRC_COLOR,[pa]:i.ONE_MINUS_SRC_ALPHA,[ih]:i.ONE_MINUS_DST_COLOR,[eh]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[ah]:i.ONE_MINUS_CONSTANT_COLOR,[rh]:i.CONSTANT_ALPHA,[ch]:i.ONE_MINUS_CONSTANT_ALPHA};function N(G,Et,ut,yt,St,At,Bt,ue,Te,he){if(G===Zn){v===!0&&(nt(i.BLEND),v=!1);return}if(v===!1&&(wt(i.BLEND),v=!0),G!==$0){if(G!==p||he!==S){if((m!==Ki||x!==Ki)&&(i.blendEquation(i.FUNC_ADD),m=Ki,x=Ki),he)switch(G){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,y=null,A=null,T=null,R.set(0,0,0),b=0,p=G,S=he}return}St=St||Et,At=At||ut,Bt=Bt||yt,(Et!==m||St!==x)&&(i.blendEquationSeparate(dt[Et],dt[St]),m=Et,x=St),(ut!==M||yt!==y||At!==A||Bt!==T)&&(i.blendFuncSeparate(Tt[ut],Tt[yt],Tt[At],Tt[Bt]),M=ut,y=yt,A=At,T=Bt),(ue.equals(R)===!1||Te!==b)&&(i.blendColor(ue.r,ue.g,ue.b,Te),R.copy(ue),b=Te),p=G,S=!1}function Y(G,Et){G.side===Ue?nt(i.CULL_FACE):wt(i.CULL_FACE);let ut=G.side===un;Et&&(ut=!ut),B(ut),G.blending===Ls&&G.transparent===!1?N(Zn):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),o.setMask(G.colorWrite);const yt=G.stencilWrite;r.setTest(yt),yt&&(r.setMask(G.stencilWriteMask),r.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),r.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ot(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function B(G){_!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),_=G)}function F(G){G!==Xu?(wt(i.CULL_FACE),G!==C&&(G===qc?i.cullFace(i.BACK):G===qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),C=G}function H(G){G!==O&&(X&&i.lineWidth(G),O=G)}function ot(G,Et,ut){G?(wt(i.POLYGON_OFFSET_FILL),(U!==Et||z!==ut)&&(i.polygonOffset(Et,ut),U=Et,z=ut)):nt(i.POLYGON_OFFSET_FILL)}function I(G){G?wt(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function E(G){G===void 0&&(G=i.TEXTURE0+J-1),rt!==G&&(i.activeTexture(G),rt=G)}function w(G,Et,ut){ut===void 0&&(rt===null?ut=i.TEXTURE0+J-1:ut=rt);let yt=gt[ut];yt===void 0&&(yt={type:void 0,texture:void 0},gt[ut]=yt),(yt.type!==G||yt.texture!==Et)&&(rt!==ut&&(i.activeTexture(ut),rt=ut),i.bindTexture(G,Et||It[G]),yt.type=G,yt.texture=Et)}function V(){const G=gt[rt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(G){pt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),pt.copy(G))}function W(G){P.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),P.copy(G))}function Ht(G,Et){let ut=l.get(Et);ut===void 0&&(ut=new WeakMap,l.set(Et,ut));let yt=ut.get(G);yt===void 0&&(yt=i.getUniformBlockIndex(Et,G.name),ut.set(G,yt))}function Vt(G,Et){const yt=l.get(Et).get(G);c.get(Et)!==yt&&(i.uniformBlockBinding(Et,yt,G.__bindingPointIndex),c.set(Et,yt))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},rt=null,gt={},f={},h=new WeakMap,d=[],g=null,v=!1,p=null,m=null,M=null,y=null,x=null,A=null,T=null,R=new Zt(0,0,0),b=0,S=!1,_=null,C=null,O=null,U=null,z=null,pt.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:wt,disable:nt,bindFramebuffer:Pt,drawBuffers:bt,useProgram:kt,setBlending:N,setMaterial:Y,setFlipSided:B,setCullFace:F,setLineWidth:H,setPolygonOffset:ot,setScissorTest:I,activeTexture:E,bindTexture:w,unbindTexture:V,compressedTexImage2D:$,compressedTexImage3D:tt,texImage2D:ft,texImage3D:Nt,updateUBOMapping:Ht,uniformBlockBinding:Vt,texStorage2D:Mt,texStorage3D:et,texSubImage2D:ht,texSubImage3D:Ut,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Z,scissor:mt,viewport:W,reset:Kt}}function Wl(i,t,e,n){const s=Jg(n);switch(e){case eu:return i*t;case iu:return i*t;case su:return i*t*2;case Ec:return i*t/s.components*s.byteLength;case Ac:return i*t/s.components*s.byteLength;case ou:return i*t*2/s.components*s.byteLength;case Rc:return i*t*2/s.components*s.byteLength;case nu:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case Cc:return i*t*4/s.components*s.byteLength;case aa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vr:case Gr:return Math.max(i,16)*Math.max(t,8)/4;case kr:case Hr:return Math.max(i,8)*Math.max(t,8)/2;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $r:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ua:case rc:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case au:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jg(i){switch(i){case Kn:case J0:return{byteLength:1,components:1};case _o:case Q0:case vi:return{byteLength:2,components:1};case bc:case Tc:return{byteLength:2,components:4};case Ii:case wc:case Vn:return{byteLength:4,components:1};case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Qg(i,t,e,n,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,w){return d?new OffscreenCanvas(E,w):ga("canvas")}function v(E,w,V){let $=1;const tt=I(E);if((tt.width>V||tt.height>V)&&($=V/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const ht=Math.floor($*tt.width),Ut=Math.floor($*tt.height);f===void 0&&(f=g(ht,Ut));const Rt=w?g(ht,Ut):f;return Rt.width=ht,Rt.height=Ut,Rt.getContext("2d").drawImage(E,0,0,ht,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ht+"x"+Ut+")."),Rt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),E;return E}function p(E){return E.generateMipmaps}function m(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,w,V,$,tt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ht=w;if(w===i.RED&&(V===i.FLOAT&&(ht=i.R32F),V===i.HALF_FLOAT&&(ht=i.R16F),V===i.UNSIGNED_BYTE&&(ht=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.R8UI),V===i.UNSIGNED_SHORT&&(ht=i.R16UI),V===i.UNSIGNED_INT&&(ht=i.R32UI),V===i.BYTE&&(ht=i.R8I),V===i.SHORT&&(ht=i.R16I),V===i.INT&&(ht=i.R32I)),w===i.RG&&(V===i.FLOAT&&(ht=i.RG32F),V===i.HALF_FLOAT&&(ht=i.RG16F),V===i.UNSIGNED_BYTE&&(ht=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.RG8UI),V===i.UNSIGNED_SHORT&&(ht=i.RG16UI),V===i.UNSIGNED_INT&&(ht=i.RG32UI),V===i.BYTE&&(ht=i.RG8I),V===i.SHORT&&(ht=i.RG16I),V===i.INT&&(ht=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),V===i.UNSIGNED_INT&&(ht=i.RGB32UI),V===i.BYTE&&(ht=i.RGB8I),V===i.SHORT&&(ht=i.RGB16I),V===i.INT&&(ht=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),V===i.UNSIGNED_INT&&(ht=i.RGBA32UI),V===i.BYTE&&(ht=i.RGBA8I),V===i.SHORT&&(ht=i.RGBA16I),V===i.INT&&(ht=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),w===i.RGBA){const Ut=tt?ba:ge.getTransfer($);V===i.FLOAT&&(ht=i.RGBA32F),V===i.HALF_FLOAT&&(ht=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ht=Ut===Se?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function x(E,w){let V;return E?w===null||w===Ii||w===zs?V=i.DEPTH24_STENCIL8:w===Vn?V=i.DEPTH32F_STENCIL8:w===_o&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ii||w===zs?V=i.DEPTH_COMPONENT24:w===Vn?V=i.DEPTH_COMPONENT32F:w===_o&&(V=i.DEPTH_COMPONENT16),V}function A(E,w){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Sn&&E.minFilter!==en?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function T(E){const w=E.target;w.removeEventListener("dispose",T),b(w),w.isVideoTexture&&u.delete(w)}function R(E){const w=E.target;w.removeEventListener("dispose",R),_(w)}function b(E){const w=n.get(E);if(w.__webglInit===void 0)return;const V=E.source,$=h.get(V);if($){const tt=$[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(E),Object.keys($).length===0&&h.delete(V)}n.remove(E)}function S(E){const w=n.get(E);i.deleteTexture(w.__webglTexture);const V=E.source,$=h.get(V);delete $[w.__cacheKey],a.memory.textures--}function _(E){const w=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let tt=0;tt<w.__webglFramebuffer[$].length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[$][tt]);else i.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)i.deleteFramebuffer(w.__webglFramebuffer[$]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=E.textures;for(let $=0,tt=V.length;$<tt;$++){const ht=n.get(V[$]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(V[$])}n.remove(E)}let C=0;function O(){C=0}function U(){const E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function z(E){const w=[];return w.push(E.wrapS),w.push(E.wrapT),w.push(E.wrapR||0),w.push(E.magFilter),w.push(E.minFilter),w.push(E.anisotropy),w.push(E.internalFormat),w.push(E.format),w.push(E.type),w.push(E.generateMipmaps),w.push(E.premultiplyAlpha),w.push(E.flipY),w.push(E.unpackAlignment),w.push(E.colorSpace),w.join()}function J(E,w){const V=n.get(E);if(E.isVideoTexture&&H(E),E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){const $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{P(V,E,w);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function X(E,w){const V=n.get(E);if(E.version>0&&V.__version!==E.version){P(V,E,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function K(E,w){const V=n.get(E);if(E.version>0&&V.__version!==E.version){P(V,E,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function q(E,w){const V=n.get(E);if(E.version>0&&V.__version!==E.version){lt(V,E,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}const rt={[xo]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Br]:i.MIRRORED_REPEAT},gt={[Sn]:i.NEAREST,[_h]:i.NEAREST_MIPMAP_NEAREST,[Co]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Ia]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},D={[wh]:i.NEVER,[Ch]:i.ALWAYS,[bh]:i.LESS,[cu]:i.LEQUAL,[Th]:i.EQUAL,[Rh]:i.GEQUAL,[Eh]:i.GREATER,[Ah]:i.NOTEQUAL};function ct(E,w){if(w.type===Vn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===en||w.magFilter===Ia||w.magFilter===Co||w.magFilter===$n||w.minFilter===en||w.minFilter===Ia||w.minFilter===Co||w.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,rt[w.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,rt[w.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,rt[w.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,gt[w.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,gt[w.minFilter]),w.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,D[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Sn||w.minFilter!==Co&&w.minFilter!==$n||w.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function pt(E,w){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",T));const $=w.source;let tt=h.get($);tt===void 0&&(tt={},h.set($,tt));const ht=z(w);if(ht!==E.__cacheKey){tt[ht]===void 0&&(tt[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[ht].usedTimes++;const Ut=tt[E.__cacheKey];Ut!==void 0&&(tt[E.__cacheKey].usedTimes--,Ut.usedTimes===0&&S(w)),E.__cacheKey=ht,E.__webglTexture=tt[ht].texture}return V}function P(E,w,V){let $=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=i.TEXTURE_3D);const tt=pt(E,w),ht=w.source;e.bindTexture($,E.__webglTexture,i.TEXTURE0+V);const Ut=n.get(ht);if(ht.version!==Ut.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);const Rt=ge.getPrimaries(ge.workingColorSpace),Z=w.colorSpace===ci?null:ge.getPrimaries(w.colorSpace),Mt=w.colorSpace===ci||Rt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let et=v(w.image,!1,s.maxTextureSize);et=ot(w,et);const ft=o.convert(w.format,w.colorSpace),Nt=o.convert(w.type);let mt=y(w.internalFormat,ft,Nt,w.colorSpace,w.isVideoTexture);ct($,w);let W;const Ht=w.mipmaps,Vt=w.isVideoTexture!==!0,Kt=Ut.__version===void 0||tt===!0,G=ht.dataReady,Et=A(w,et);if(w.isDepthTexture)mt=x(w.format===Bs,w.type),Kt&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,mt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,mt,et.width,et.height,0,ft,Nt,null));else if(w.isDataTexture)if(Ht.length>0){Vt&&Kt&&e.texStorage2D(i.TEXTURE_2D,Et,mt,Ht[0].width,Ht[0].height);for(let ut=0,yt=Ht.length;ut<yt;ut++)W=Ht[ut],Vt?G&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,W.width,W.height,ft,Nt,W.data):e.texImage2D(i.TEXTURE_2D,ut,mt,W.width,W.height,0,ft,Nt,W.data);w.generateMipmaps=!1}else Vt?(Kt&&e.texStorage2D(i.TEXTURE_2D,Et,mt,et.width,et.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,ft,Nt,et.data)):e.texImage2D(i.TEXTURE_2D,0,mt,et.width,et.height,0,ft,Nt,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Vt&&Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,mt,Ht[0].width,Ht[0].height,et.depth);for(let ut=0,yt=Ht.length;ut<yt;ut++)if(W=Ht[ut],w.format!==fn)if(ft!==null)if(Vt){if(G)if(w.layerUpdates.size>0){const St=Wl(W.width,W.height,w.format,w.type);for(const At of w.layerUpdates){const Bt=W.data.subarray(At*St/W.data.BYTES_PER_ELEMENT,(At+1)*St/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,At,W.width,W.height,1,ft,Bt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,W.width,W.height,et.depth,ft,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,mt,W.width,W.height,et.depth,0,W.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,W.width,W.height,et.depth,ft,Nt,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,mt,W.width,W.height,et.depth,0,ft,Nt,W.data)}else{Vt&&Kt&&e.texStorage2D(i.TEXTURE_2D,Et,mt,Ht[0].width,Ht[0].height);for(let ut=0,yt=Ht.length;ut<yt;ut++)W=Ht[ut],w.format!==fn?ft!==null?Vt?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,W.width,W.height,ft,W.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,mt,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?G&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,W.width,W.height,ft,Nt,W.data):e.texImage2D(i.TEXTURE_2D,ut,mt,W.width,W.height,0,ft,Nt,W.data)}else if(w.isDataArrayTexture)if(Vt){if(Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,mt,et.width,et.height,et.depth),G)if(w.layerUpdates.size>0){const ut=Wl(et.width,et.height,w.format,w.type);for(const yt of w.layerUpdates){const St=et.data.subarray(yt*ut/et.data.BYTES_PER_ELEMENT,(yt+1)*ut/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,et.width,et.height,1,ft,Nt,St)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ft,Nt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,et.width,et.height,et.depth,0,ft,Nt,et.data);else if(w.isData3DTexture)Vt?(Kt&&e.texStorage3D(i.TEXTURE_3D,Et,mt,et.width,et.height,et.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ft,Nt,et.data)):e.texImage3D(i.TEXTURE_3D,0,mt,et.width,et.height,et.depth,0,ft,Nt,et.data);else if(w.isFramebufferTexture){if(Kt)if(Vt)e.texStorage2D(i.TEXTURE_2D,Et,mt,et.width,et.height);else{let ut=et.width,yt=et.height;for(let St=0;St<Et;St++)e.texImage2D(i.TEXTURE_2D,St,mt,ut,yt,0,ft,Nt,null),ut>>=1,yt>>=1}}else if(Ht.length>0){if(Vt&&Kt){const ut=I(Ht[0]);e.texStorage2D(i.TEXTURE_2D,Et,mt,ut.width,ut.height)}for(let ut=0,yt=Ht.length;ut<yt;ut++)W=Ht[ut],Vt?G&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,ft,Nt,W):e.texImage2D(i.TEXTURE_2D,ut,mt,ft,Nt,W);w.generateMipmaps=!1}else if(Vt){if(Kt){const ut=I(et);e.texStorage2D(i.TEXTURE_2D,Et,mt,ut.width,ut.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Nt,et)}else e.texImage2D(i.TEXTURE_2D,0,mt,ft,Nt,et);p(w)&&m($),Ut.__version=ht.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function lt(E,w,V){if(w.image.length!==6)return;const $=pt(E,w),tt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);const ht=n.get(tt);if(tt.version!==ht.__version||$===!0){e.activeTexture(i.TEXTURE0+V);const Ut=ge.getPrimaries(ge.workingColorSpace),Rt=w.colorSpace===ci?null:ge.getPrimaries(w.colorSpace),Z=w.colorSpace===ci||Ut===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const Mt=w.isCompressedTexture||w.image[0].isCompressedTexture,et=w.image[0]&&w.image[0].isDataTexture,ft=[];for(let yt=0;yt<6;yt++)!Mt&&!et?ft[yt]=v(w.image[yt],!0,s.maxCubemapSize):ft[yt]=et?w.image[yt].image:w.image[yt],ft[yt]=ot(w,ft[yt]);const Nt=ft[0],mt=o.convert(w.format,w.colorSpace),W=o.convert(w.type),Ht=y(w.internalFormat,mt,W,w.colorSpace),Vt=w.isVideoTexture!==!0,Kt=ht.__version===void 0||$===!0,G=tt.dataReady;let Et=A(w,Nt);ct(i.TEXTURE_CUBE_MAP,w);let ut;if(Mt){Vt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Ht,Nt.width,Nt.height);for(let yt=0;yt<6;yt++){ut=ft[yt].mipmaps;for(let St=0;St<ut.length;St++){const At=ut[St];w.format!==fn?mt!==null?Vt?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,St,0,0,At.width,At.height,mt,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,St,Ht,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,St,0,0,At.width,At.height,mt,W,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,St,Ht,At.width,At.height,0,mt,W,At.data)}}}else{if(ut=w.mipmaps,Vt&&Kt){ut.length>0&&Et++;const yt=I(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Ht,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(et){Vt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ft[yt].width,ft[yt].height,mt,W,ft[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Ht,ft[yt].width,ft[yt].height,0,mt,W,ft[yt].data);for(let St=0;St<ut.length;St++){const Bt=ut[St].image[yt].image;Vt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,St+1,0,0,Bt.width,Bt.height,mt,W,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,St+1,Ht,Bt.width,Bt.height,0,mt,W,Bt.data)}}else{Vt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,mt,W,ft[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Ht,mt,W,ft[yt]);for(let St=0;St<ut.length;St++){const At=ut[St];Vt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,St+1,0,0,mt,W,At.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,St+1,Ht,mt,W,At.image[yt])}}}p(w)&&m(i.TEXTURE_CUBE_MAP),ht.__version=tt.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function It(E,w,V,$,tt,ht){const Ut=o.convert(V.format,V.colorSpace),Rt=o.convert(V.type),Z=y(V.internalFormat,Ut,Rt,V.colorSpace),Mt=n.get(w),et=n.get(V);if(et.__renderTarget=w,!Mt.__hasExternalTextures){const ft=Math.max(1,w.width>>ht),Nt=Math.max(1,w.height>>ht);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ht,Z,ft,Nt,w.depth,0,Ut,Rt,null):e.texImage2D(tt,ht,Z,ft,Nt,0,Ut,Rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),F(w)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,tt,et.__webglTexture,0,B(w)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,tt,et.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(E,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),w.depthBuffer){const $=w.depthTexture,tt=$&&$.isDepthTexture?$.type:null,ht=x(w.stencilBuffer,tt),Ut=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=B(w);F(w)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,ht,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,ht,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ht,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,E)}else{const $=w.textures;for(let tt=0;tt<$.length;tt++){const ht=$[tt],Ut=o.convert(ht.format,ht.colorSpace),Rt=o.convert(ht.type),Z=y(ht.internalFormat,Ut,Rt,ht.colorSpace),Mt=B(w);V&&F(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,Z,w.width,w.height):F(w)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(E,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),J(w.depthTexture,0);const tt=$.__webglTexture,ht=B(w);if(w.depthTexture.format===Ds)F(w)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(w.depthTexture.format===Bs)F(w)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Pt(E){const w=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){const $=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){const tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=$}if(E.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");nt(w.__webglFramebuffer,E)}else if(V){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=i.createRenderbuffer(),wt(w.__webglDepthbuffer[$],E,!1);else{const tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ht)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),wt(w.__webglDepthbuffer,E,!1);else{const $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(E,w,V){const $=n.get(E);w!==void 0&&It($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Pt(E)}function kt(E){const w=E.texture,V=n.get(E),$=n.get(w);E.addEventListener("dispose",R);const tt=E.textures,ht=E.isWebGLCubeRenderTarget===!0,Ut=tt.length>1;if(Ut||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=w.version,a.memory.textures++),ht){V.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[Rt]=[];for(let Z=0;Z<w.mipmaps.length;Z++)V.__webglFramebuffer[Rt][Z]=i.createFramebuffer()}else V.__webglFramebuffer[Rt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let Rt=0;Rt<w.mipmaps.length;Rt++)V.__webglFramebuffer[Rt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let Rt=0,Z=tt.length;Rt<Z;Rt++){const Mt=n.get(tt[Rt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&F(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Rt=0;Rt<tt.length;Rt++){const Z=tt[Rt];V.__webglColorRenderbuffer[Rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Rt]);const Mt=o.convert(Z.format,Z.colorSpace),et=o.convert(Z.type),ft=y(Z.internalFormat,Mt,et,Z.colorSpace,E.isXRRenderTarget===!0),Nt=B(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,ft,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,V.__webglColorRenderbuffer[Rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(V.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),ct(i.TEXTURE_CUBE_MAP,w);for(let Rt=0;Rt<6;Rt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)It(V.__webglFramebuffer[Rt][Z],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Z);else It(V.__webglFramebuffer[Rt],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);p(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let Rt=0,Z=tt.length;Rt<Z;Rt++){const Mt=tt[Rt],et=n.get(Mt);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),ct(i.TEXTURE_2D,Mt),It(V.__webglFramebuffer,E,Mt,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,0),p(Mt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Rt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Rt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,$.__webglTexture),ct(Rt,w),w.mipmaps&&w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)It(V.__webglFramebuffer[Z],E,w,i.COLOR_ATTACHMENT0,Rt,Z);else It(V.__webglFramebuffer,E,w,i.COLOR_ATTACHMENT0,Rt,0);p(w)&&m(Rt),e.unbindTexture()}E.depthBuffer&&Pt(E)}function dt(E){const w=E.textures;for(let V=0,$=w.length;V<$;V++){const tt=w[V];if(p(tt)){const ht=M(E),Ut=n.get(tt).__webglTexture;e.bindTexture(ht,Ut),m(ht),e.unbindTexture()}}}const Tt=[],N=[];function Y(E){if(E.samples>0){if(F(E)===!1){const w=E.textures,V=E.width,$=E.height;let tt=i.COLOR_BUFFER_BIT;const ht=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(E),Rt=w.length>1;if(Rt)for(let Z=0;Z<w.length;Z++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Z=0;Z<w.length;Z++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),Rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Z]);const Mt=n.get(w[Z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,V,$,0,0,V,$,tt,i.NEAREST),c===!0&&(Tt.length=0,N.length=0,Tt.push(i.COLOR_ATTACHMENT0+Z),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Tt.push(ht),N.push(ht),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Rt)for(let Z=0;Z<w.length;Z++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Z]);const Mt=n.get(w[Z]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const w=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function B(E){return Math.min(s.maxSamples,E.samples)}function F(E){const w=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function H(E){const w=a.render.frame;u.get(E)!==w&&(u.set(E,w),E.update())}function ot(E,w){const V=E.colorSpace,$=E.format,tt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Ws&&V!==ci&&(ge.getTransfer(V)===Se?($!==fn||tt!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function I(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=O,this.setTexture2D=J,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=q,this.rebindTextures=bt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=F}function t1(i,t){function e(n,s=ci){let o;const a=ge.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===J0)return i.BYTE;if(n===Q0)return i.SHORT;if(n===_o)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===vi)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===nu)return i.RGB;if(n===fn)return i.RGBA;if(n===iu)return i.LUMINANCE;if(n===su)return i.LUMINANCE_ALPHA;if(n===Ds)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===Ec)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===ou)return i.RG;if(n===Rc)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===aa||n===ra||n===ca||n===la)if(a===Se)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===aa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===aa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kr||n===Vr||n===Hr||n===Gr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===kr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wr||n===Xr||n===qr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Wr||n===Xr)return a===Se?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===qr)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yr||n===$r||n===Zr||n===Kr||n===jr||n===Jr||n===Qr||n===tc||n===ec||n===nc||n===ic||n===sc||n===oc||n===ac)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Yr)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$r)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zr)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kr)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jr)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jr)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qr)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===rc||n===cc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===ua)return a===Se?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===au||n===lc||n===uc||n===hc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ua)return o.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class e1 extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class An extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const n1={type:"move"};class ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,a=null;const r=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(n1)))}return r!==null&&(r.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`;class o1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new nn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ke({vertexShader:i1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a1 extends Xs{constructor(t,e){super();const n=this;let s=null,o=1,a=null,r="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,g=null;const v=new o1,p=e.getContextAttributes();let m=null,M=null;const y=[],x=[],A=new Ft;let T=null;const R=new hn;R.viewport=new ve;const b=new hn;b.viewport=new ve;const S=[R,b],_=new e1;let C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let lt=y[P];return lt===void 0&&(lt=new ar,y[P]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(P){let lt=y[P];return lt===void 0&&(lt=new ar,y[P]=lt),lt.getGripSpace()},this.getHand=function(P){let lt=y[P];return lt===void 0&&(lt=new ar,y[P]=lt),lt.getHandSpace()};function U(P){const lt=x.indexOf(P.inputSource);if(lt===-1)return;const It=y[lt];It!==void 0&&(It.update(P.inputSource,P.frame,l||a),It.dispatchEvent({type:P.type,data:P.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let P=0;P<y.length;P++){const lt=x[P];lt!==null&&(x[P]=null,y[P].disconnect(lt))}C=null,O=null,v.reset(),t.setRenderTarget(m),d=null,h=null,f=null,s=null,M=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){o=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){r=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(P){l=P},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const lt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Hn(d.framebufferWidth,d.framebufferHeight,{format:fn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let lt=null,It=null,wt=null;p.depth&&(wt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=p.stencil?Bs:Ds,It=p.stencil?zs:Ii);const nt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:o};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(nt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Hn(h.textureWidth,h.textureHeight,{format:fn,type:Kn,depthTexture:new Uc(h.textureWidth,h.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(r),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(P){for(let lt=0;lt<P.removed.length;lt++){const It=P.removed[lt],wt=x.indexOf(It);wt>=0&&(x[wt]=null,y[wt].disconnect(It))}for(let lt=0;lt<P.added.length;lt++){const It=P.added[lt];let wt=x.indexOf(It);if(wt===-1){for(let Pt=0;Pt<y.length;Pt++)if(Pt>=x.length){x.push(It),wt=Pt;break}else if(x[Pt]===null){x[Pt]=It,wt=Pt;break}if(wt===-1)break}const nt=y[wt];nt&&nt.connect(It)}}const X=new k,K=new k;function q(P,lt,It){X.setFromMatrixPosition(lt.matrixWorld),K.setFromMatrixPosition(It.matrixWorld);const wt=X.distanceTo(K),nt=lt.projectionMatrix.elements,Pt=It.projectionMatrix.elements,bt=nt[14]/(nt[10]-1),kt=nt[14]/(nt[10]+1),dt=(nt[9]+1)/nt[5],Tt=(nt[9]-1)/nt[5],N=(nt[8]-1)/nt[0],Y=(Pt[8]+1)/Pt[0],B=bt*N,F=bt*Y,H=wt/(-N+Y),ot=H*-N;if(lt.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(ot),P.translateZ(H),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),nt[10]===-1)P.projectionMatrix.copy(lt.projectionMatrix),P.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const I=bt+H,E=kt+H,w=B-ot,V=F+(wt-ot),$=dt*kt/E*I,tt=Tt*kt/E*I;P.projectionMatrix.makePerspective(w,V,$,tt,I,E),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}function rt(P,lt){lt===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(lt.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let lt=P.near,It=P.far;v.texture!==null&&(v.depthNear>0&&(lt=v.depthNear),v.depthFar>0&&(It=v.depthFar)),_.near=b.near=R.near=lt,_.far=b.far=R.far=It,(C!==_.near||O!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,O=_.far),R.layers.mask=P.layers.mask|2,b.layers.mask=P.layers.mask|4,_.layers.mask=R.layers.mask|b.layers.mask;const wt=P.parent,nt=_.cameras;rt(_,wt);for(let Pt=0;Pt<nt.length;Pt++)rt(nt[Pt],wt);nt.length===2?q(_,R,b):_.projectionMatrix.copy(R.projectionMatrix),gt(P,_,wt)};function gt(P,lt,It){It===null?P.matrix.copy(lt.matrixWorld):(P.matrix.copy(It.matrixWorld),P.matrix.invert(),P.matrix.multiply(lt.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(lt.projectionMatrix),P.projectionMatrixInverse.copy(lt.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=ks*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(P){c=P,h!==null&&(h.fixedFoveation=P),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=P)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let D=null;function ct(P,lt){if(u=lt.getViewerPose(l||a),g=lt,u!==null){const It=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let wt=!1;It.length!==_.cameras.length&&(_.cameras.length=0,wt=!0);for(let Pt=0;Pt<It.length;Pt++){const bt=It[Pt];let kt=null;if(d!==null)kt=d.getViewport(bt);else{const Tt=f.getViewSubImage(h,bt);kt=Tt.viewport,Pt===0&&(t.setRenderTargetTextures(M,Tt.colorTexture,h.ignoreDepthValues?void 0:Tt.depthStencilTexture),t.setRenderTarget(M))}let dt=S[Pt];dt===void 0&&(dt=new hn,dt.layers.enable(Pt),dt.viewport=new ve,S[Pt]=dt),dt.matrix.fromArray(bt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(bt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(kt.x,kt.y,kt.width,kt.height),Pt===0&&(_.matrix.copy(dt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),wt===!0&&_.cameras.push(dt)}const nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")){const Pt=f.getDepthInformation(It[0]);Pt&&Pt.isValid&&Pt.texture&&v.init(t,Pt,s.renderState)}}for(let It=0;It<y.length;It++){const wt=x[It],nt=y[It];wt!==null&&nt!==void 0&&nt.update(wt,lt,l||a)}D&&D(P,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const pt=new _u;pt.setAnimationLoop(ct),this.setAnimationLoop=function(P){D=P},this.dispose=function(){}}}const Xi=new qe,r1=new ee;function c1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,gu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),f(p,m)):m.isMeshPhongMaterial?(o(p,m),u(p,m)):m.isMeshStandardMaterial?(o(p,m),h(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&r(p,m)):m.isPointsMaterial?c(p,m,M,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),y=M.envMap,x=M.envMapRotation;y&&(p.envMap.value=y,Xi.copy(x),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),p.envMapRotation.value.setFromMatrix4(r1.makeRotationFromEuler(Xi)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function r(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l1(i,t,e,n){let s={},o={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const x=y.program;n.uniformBlockBinding(M,x)}function l(M,y){let x=s[M.id];x===void 0&&(g(M),x=u(M),s[M.id]=x,M.addEventListener("dispose",p));const A=y.program;n.updateUBOMapping(M,A);const T=t.render.frame;o[M.id]!==T&&(h(M),o[M.id]=T)}function u(M){const y=f();M.__bindingPointIndex=y;const x=i.createBuffer(),A=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function f(){for(let M=0;M<r;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const y=s[M.id],x=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,R=x.length;T<R;T++){const b=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,_=b.length;S<_;S++){const C=b[S];if(d(C,T,S,A)===!0){const O=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let z=0;for(let J=0;J<U.length;J++){const X=U[J],K=v(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,O+z,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,z),z+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,x,A){const T=M.value,R=y+"_"+x;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{const b=A[R];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return A[R]=T,!0}else if(b.equals(T)===!1)return b.copy(T),!0}return!1}function g(M){const y=M.uniforms;let x=0;const A=16;for(let R=0,b=y.length;R<b;R++){const S=Array.isArray(y[R])?y[R]:[y[R]];for(let _=0,C=S.length;_<C;_++){const O=S[_],U=Array.isArray(O.value)?O.value:[O.value];for(let z=0,J=U.length;z<J;z++){const X=U[z],K=v(X),q=x%A,rt=q%K.boundary,gt=q+rt;x+=rt,gt!==0&&A-gt<K.storage&&(x+=A-gt),O.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=K.storage}}}const T=x%A;return T>0&&(x+=A-T),M.__size=x,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function p(M){const y=M.target;y.removeEventListener("dispose",p);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete o[y.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},o={}}return{bind:c,update:l,dispose:m}}class u1{constructor(t={}){const{canvas:e=Yh(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=pi,this.toneMappingExposure=1;const x=this;let A=!1,T=0,R=0,b=null,S=-1,_=null;const C=new ve,O=new ve;let U=null;const z=new Zt(0);let J=0,X=e.width,K=e.height,q=1,rt=null,gt=null;const D=new ve(0,0,X,K),ct=new ve(0,0,X,K);let pt=!1;const P=new Dc;let lt=!1,It=!1;const wt=new ee,nt=new ee,Pt=new k,bt=new ve,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function Tt(){return b===null?q:1}let N=n;function Y(L,st){return e.getContext(L,st)}try{const L={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Sc}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",At,!1),N===null){const st="webgl2";if(N=Y(st,L),N===null)throw Y(st)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let B,F,H,ot,I,E,w,V,$,tt,ht,Ut,Rt,Z,Mt,et,ft,Nt,mt,W,Ht,Vt,Kt,G;function Et(){B=new mm(N),B.init(),Vt=new t1(N,B),F=new lm(N,B,t,Vt),H=new jg(N,B),F.reverseDepthBuffer&&h&&H.buffers.depth.setReversed(!0),ot=new xm(N),I=new Fg,E=new Qg(N,B,H,I,F,Vt,ot),w=new hm(x),V=new pm(x),$=new Tf(N),Kt=new rm(N,$),tt=new gm(N,$,ot,Kt),ht=new ym(N,tt,$,ot),mt=new _m(N,F,E),et=new um(I),Ut=new Ng(x,w,V,B,F,Kt,et),Rt=new c1(x,I),Z=new zg,Mt=new Wg(B),Nt=new am(x,w,V,H,ht,d,c),ft=new Zg(x,ht,F),G=new l1(N,ot,F,H),W=new cm(N,B,ot),Ht=new vm(N,B,ot),ot.programs=Ut.programs,x.capabilities=F,x.extensions=B,x.properties=I,x.renderLists=Z,x.shadowMap=ft,x.state=H,x.info=ot}Et();const ut=new a1(x,N);this.xr=ut,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const L=B.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=B.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(L){L!==void 0&&(q=L,this.setSize(X,K,!1))},this.getSize=function(L){return L.set(X,K)},this.setSize=function(L,st,vt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=L,K=st,e.width=Math.floor(L*q),e.height=Math.floor(st*q),vt===!0&&(e.style.width=L+"px",e.style.height=st+"px"),this.setViewport(0,0,L,st)},this.getDrawingBufferSize=function(L){return L.set(X*q,K*q).floor()},this.setDrawingBufferSize=function(L,st,vt){X=L,K=st,q=vt,e.width=Math.floor(L*vt),e.height=Math.floor(st*vt),this.setViewport(0,0,L,st)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy(D)},this.setViewport=function(L,st,vt,xt){L.isVector4?D.set(L.x,L.y,L.z,L.w):D.set(L,st,vt,xt),H.viewport(C.copy(D).multiplyScalar(q).round())},this.getScissor=function(L){return L.copy(ct)},this.setScissor=function(L,st,vt,xt){L.isVector4?ct.set(L.x,L.y,L.z,L.w):ct.set(L,st,vt,xt),H.scissor(O.copy(ct).multiplyScalar(q).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(L){H.setScissorTest(pt=L)},this.setOpaqueSort=function(L){rt=L},this.setTransparentSort=function(L){gt=L},this.getClearColor=function(L){return L.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(L=!0,st=!0,vt=!0){let xt=0;if(L){let at=!1;if(b!==null){const zt=b.texture.format;at=zt===Cc||zt===Rc||zt===Ac}if(at){const zt=b.texture.type,Gt=zt===Kn||zt===Ii||zt===_o||zt===zs||zt===bc||zt===Tc,$t=Nt.getClearColor(),qt=Nt.getClearAlpha(),Qt=$t.r,Q=$t.g,j=$t.b;Gt?(g[0]=Qt,g[1]=Q,g[2]=j,g[3]=qt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Qt,v[1]=Q,v[2]=j,v[3]=qt,N.clearBufferiv(N.COLOR,0,v))}else xt|=N.COLOR_BUFFER_BIT}st&&(xt|=N.DEPTH_BUFFER_BIT),vt&&(xt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(xt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Z.dispose(),Mt.dispose(),I.dispose(),w.dispose(),V.dispose(),ht.dispose(),Kt.dispose(),G.dispose(),Ut.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",sn),ut.removeEventListener("sessionend",Oi),$e.stop()};function yt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const L=ot.autoReset,st=ft.enabled,vt=ft.autoUpdate,xt=ft.needsUpdate,at=ft.type;Et(),ot.autoReset=L,ft.enabled=st,ft.autoUpdate=vt,ft.needsUpdate=xt,ft.type=at}function At(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Bt(L){const st=L.target;st.removeEventListener("dispose",Bt),ue(st)}function ue(L){Te(L),I.remove(L)}function Te(L){const st=I.get(L).programs;st!==void 0&&(st.forEach(function(vt){Ut.releaseProgram(vt)}),L.isShaderMaterial&&Ut.releaseShaderCache(L))}this.renderBufferDirect=function(L,st,vt,xt,at,zt){st===null&&(st=kt);const Gt=at.isMesh&&at.matrixWorld.determinant()<0,$t=yi(L,st,vt,xt,at);H.setMaterial(xt,Gt);let qt=vt.index,Qt=1;if(xt.wireframe===!0){if(qt=tt.getWireframeAttribute(vt),qt===void 0)return;Qt=2}const Q=vt.drawRange,j=vt.attributes.position;let it=Q.start*Qt,Ct=(Q.start+Q.count)*Qt;zt!==null&&(it=Math.max(it,zt.start*Qt),Ct=Math.min(Ct,(zt.start+zt.count)*Qt)),qt!==null?(it=Math.max(it,0),Ct=Math.min(Ct,qt.count)):j!=null&&(it=Math.max(it,0),Ct=Math.min(Ct,j.count));const Ot=Ct-it;if(Ot<0||Ot===1/0)return;Kt.setup(at,xt,$t,vt,qt);let jt,Jt=W;if(qt!==null&&(jt=$.get(qt),Jt=Ht,Jt.setIndex(jt)),at.isMesh)xt.wireframe===!0?(H.setLineWidth(xt.wireframeLinewidth*Tt()),Jt.setMode(N.LINES)):Jt.setMode(N.TRIANGLES);else if(at.isLine){let Xt=xt.linewidth;Xt===void 0&&(Xt=1),H.setLineWidth(Xt*Tt()),at.isLineSegments?Jt.setMode(N.LINES):at.isLineLoop?Jt.setMode(N.LINE_LOOP):Jt.setMode(N.LINE_STRIP)}else at.isPoints?Jt.setMode(N.POINTS):at.isSprite&&Jt.setMode(N.TRIANGLES);if(at.isBatchedMesh)if(at._multiDrawInstances!==null)Jt.renderMultiDrawInstances(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount,at._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))Jt.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{const Xt=at._multiDrawStarts,Me=at._multiDrawCounts,fe=at._multiDrawCount,je=qt?$.get(qt).bytesPerElement:1,Jn=I.get(xt).currentProgram.getUniforms();for(let Ge=0;Ge<fe;Ge++)Jn.setValue(N,"_gl_DrawID",Ge),Jt.render(Xt[Ge]/je,Me[Ge])}else if(at.isInstancedMesh)Jt.renderInstances(it,Ot,at.count);else if(vt.isInstancedBufferGeometry){const Xt=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,Me=Math.min(vt.instanceCount,Xt);Jt.renderInstances(it,Ot,Me)}else Jt.render(it,Ot)};function he(L,st,vt){L.transparent===!0&&L.side===Ue&&L.forceSinglePass===!1?(L.side=un,L.needsUpdate=!0,Ln(L,st,vt),L.side=Di,L.needsUpdate=!0,Ln(L,st,vt),L.side=Ue):Ln(L,st,vt)}this.compile=function(L,st,vt=null){vt===null&&(vt=L),m=Mt.get(vt),m.init(st),y.push(m),vt.traverseVisible(function(at){at.isLight&&at.layers.test(st.layers)&&(m.pushLight(at),at.castShadow&&m.pushShadow(at))}),L!==vt&&L.traverseVisible(function(at){at.isLight&&at.layers.test(st.layers)&&(m.pushLight(at),at.castShadow&&m.pushShadow(at))}),m.setupLights();const xt=new Set;return L.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;const zt=at.material;if(zt)if(Array.isArray(zt))for(let Gt=0;Gt<zt.length;Gt++){const $t=zt[Gt];he($t,vt,at),xt.add($t)}else he(zt,vt,at),xt.add(zt)}),y.pop(),m=null,xt},this.compileAsync=function(L,st,vt=null){const xt=this.compile(L,st,vt);return new Promise(at=>{function zt(){if(xt.forEach(function(Gt){I.get(Gt).currentProgram.isReady()&&xt.delete(Gt)}),xt.size===0){at(L);return}setTimeout(zt,10)}B.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Ee=null;function mn(L){Ee&&Ee(L)}function sn(){$e.stop()}function Oi(){$e.start()}const $e=new _u;$e.setAnimationLoop(mn),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(L){Ee=L,ut.setAnimationLoop(L),L===null?$e.stop():$e.start()},ut.addEventListener("sessionstart",sn),ut.addEventListener("sessionend",Oi),this.render=function(L,st){if(st!==void 0&&st.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(st),st=ut.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,st,b),m=Mt.get(L,y.length),m.init(st),y.push(m),nt.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),P.setFromProjectionMatrix(nt),It=this.localClippingEnabled,lt=et.init(this.clippingPlanes,It),p=Z.get(L,M.length),p.init(),M.push(p),ut.enabled===!0&&ut.isPresenting===!0){const zt=x.xr.getDepthSensingMesh();zt!==null&&gn(zt,st,-1/0,x.sortObjects)}gn(L,st,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(rt,gt),dt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,dt&&Nt.addToRenderList(p,L),this.info.render.frame++,lt===!0&&et.beginShadows();const vt=m.state.shadowsArray;ft.render(vt,L,st),lt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const xt=p.opaque,at=p.transmissive;if(m.setupLights(),st.isArrayCamera){const zt=st.cameras;if(at.length>0)for(let Gt=0,$t=zt.length;Gt<$t;Gt++){const qt=zt[Gt];Bi(xt,at,L,qt)}dt&&Nt.render(L);for(let Gt=0,$t=zt.length;Gt<$t;Gt++){const qt=zt[Gt];zi(p,L,qt,qt.viewport)}}else at.length>0&&Bi(xt,at,L,st),dt&&Nt.render(L),zi(p,L,st);b!==null&&(E.updateMultisampleRenderTarget(b),E.updateRenderTargetMipmap(b)),L.isScene===!0&&L.onAfterRender(x,L,st),Kt.resetDefaultState(),S=-1,_=null,y.pop(),y.length>0?(m=y[y.length-1],lt===!0&&et.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function gn(L,st,vt,xt){if(L.visible===!1)return;if(L.layers.test(st.layers)){if(L.isGroup)vt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(st);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||P.intersectsSprite(L)){xt&&bt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(nt);const Gt=ht.update(L),$t=L.material;$t.visible&&p.push(L,Gt,$t,vt,bt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||P.intersectsObject(L))){const Gt=ht.update(L),$t=L.material;if(xt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),bt.copy(L.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),bt.copy(Gt.boundingSphere.center)),bt.applyMatrix4(L.matrixWorld).applyMatrix4(nt)),Array.isArray($t)){const qt=Gt.groups;for(let Qt=0,Q=qt.length;Qt<Q;Qt++){const j=qt[Qt],it=$t[j.materialIndex];it&&it.visible&&p.push(L,Gt,it,vt,bt.z,j)}}else $t.visible&&p.push(L,Gt,$t,vt,bt.z,null)}}const zt=L.children;for(let Gt=0,$t=zt.length;Gt<$t;Gt++)gn(zt[Gt],st,vt,xt)}function zi(L,st,vt,xt){const at=L.opaque,zt=L.transmissive,Gt=L.transparent;m.setupLightsView(vt),lt===!0&&et.setGlobalState(x.clippingPlanes,vt),xt&&H.viewport(C.copy(xt)),at.length>0&&Cn(at,st,vt),zt.length>0&&Cn(zt,st,vt),Gt.length>0&&Cn(Gt,st,vt),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Bi(L,st,vt,xt){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[xt.id]===void 0&&(m.state.transmissionRenderTarget[xt.id]=new Hn(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?vi:Kn,minFilter:$n,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));const zt=m.state.transmissionRenderTarget[xt.id],Gt=xt.viewport||C;zt.setSize(Gt.z,Gt.w);const $t=x.getRenderTarget();x.setRenderTarget(zt),x.getClearColor(z),J=x.getClearAlpha(),J<1&&x.setClearColor(16777215,.5),x.clear(),dt&&Nt.render(vt);const qt=x.toneMapping;x.toneMapping=pi;const Qt=xt.viewport;if(xt.viewport!==void 0&&(xt.viewport=void 0),m.setupLightsView(xt),lt===!0&&et.setGlobalState(x.clippingPlanes,xt),Cn(L,vt,xt),E.updateMultisampleRenderTarget(zt),E.updateRenderTargetMipmap(zt),B.has("WEBGL_multisampled_render_to_texture")===!1){let Q=!1;for(let j=0,it=st.length;j<it;j++){const Ct=st[j],Ot=Ct.object,jt=Ct.geometry,Jt=Ct.material,Xt=Ct.group;if(Jt.side===Ue&&Ot.layers.test(xt.layers)){const Me=Jt.side;Jt.side=un,Jt.needsUpdate=!0,Pn(Ot,vt,xt,jt,Jt,Xt),Jt.side=Me,Jt.needsUpdate=!0,Q=!0}}Q===!0&&(E.updateMultisampleRenderTarget(zt),E.updateRenderTargetMipmap(zt))}x.setRenderTarget($t),x.setClearColor(z,J),Qt!==void 0&&(xt.viewport=Qt),x.toneMapping=qt}function Cn(L,st,vt){const xt=st.isScene===!0?st.overrideMaterial:null;for(let at=0,zt=L.length;at<zt;at++){const Gt=L[at],$t=Gt.object,qt=Gt.geometry,Qt=xt===null?Gt.material:xt,Q=Gt.group;$t.layers.test(vt.layers)&&Pn($t,st,vt,qt,Qt,Q)}}function Pn(L,st,vt,xt,at,zt){L.onBeforeRender(x,st,vt,xt,at,zt),L.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),at.onBeforeRender(x,st,vt,xt,L,zt),at.transparent===!0&&at.side===Ue&&at.forceSinglePass===!1?(at.side=un,at.needsUpdate=!0,x.renderBufferDirect(vt,st,xt,at,L,zt),at.side=Di,at.needsUpdate=!0,x.renderBufferDirect(vt,st,xt,at,L,zt),at.side=Ue):x.renderBufferDirect(vt,st,xt,at,L,zt),L.onAfterRender(x,st,vt,xt,at,zt)}function Ln(L,st,vt){st.isScene!==!0&&(st=kt);const xt=I.get(L),at=m.state.lights,zt=m.state.shadowsArray,Gt=at.state.version,$t=Ut.getParameters(L,at.state,zt,st,vt),qt=Ut.getProgramCacheKey($t);let Qt=xt.programs;xt.environment=L.isMeshStandardMaterial?st.environment:null,xt.fog=st.fog,xt.envMap=(L.isMeshStandardMaterial?V:w).get(L.envMap||xt.environment),xt.envMapRotation=xt.environment!==null&&L.envMap===null?st.environmentRotation:L.envMapRotation,Qt===void 0&&(L.addEventListener("dispose",Bt),Qt=new Map,xt.programs=Qt);let Q=Qt.get(qt);if(Q!==void 0){if(xt.currentProgram===Q&&xt.lightsStateVersion===Gt)return Wn(L,$t),Q}else $t.uniforms=Ut.getUniforms(L),L.onBeforeCompile($t,x),Q=Ut.acquireProgram($t,qt),Qt.set(qt,Q),xt.uniforms=$t.uniforms;const j=xt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(j.clippingPlanes=et.uniform),Wn(L,$t),xt.needsLights=Zs(L),xt.lightsStateVersion=Gt,xt.needsLights&&(j.ambientLightColor.value=at.state.ambient,j.lightProbe.value=at.state.probe,j.directionalLights.value=at.state.directional,j.directionalLightShadows.value=at.state.directionalShadow,j.spotLights.value=at.state.spot,j.spotLightShadows.value=at.state.spotShadow,j.rectAreaLights.value=at.state.rectArea,j.ltc_1.value=at.state.rectAreaLTC1,j.ltc_2.value=at.state.rectAreaLTC2,j.pointLights.value=at.state.point,j.pointLightShadows.value=at.state.pointShadow,j.hemisphereLights.value=at.state.hemi,j.directionalShadowMap.value=at.state.directionalShadowMap,j.directionalShadowMatrix.value=at.state.directionalShadowMatrix,j.spotShadowMap.value=at.state.spotShadowMap,j.spotLightMatrix.value=at.state.spotLightMatrix,j.spotLightMap.value=at.state.spotLightMap,j.pointShadowMap.value=at.state.pointShadowMap,j.pointShadowMatrix.value=at.state.pointShadowMatrix),xt.currentProgram=Q,xt.uniformsList=null,Q}function Dn(L){if(L.uniformsList===null){const st=L.currentProgram.getUniforms();L.uniformsList=ha.seqWithValue(st.seq,L.uniforms)}return L.uniformsList}function Wn(L,st){const vt=I.get(L);vt.outputColorSpace=st.outputColorSpace,vt.batching=st.batching,vt.batchingColor=st.batchingColor,vt.instancing=st.instancing,vt.instancingColor=st.instancingColor,vt.instancingMorph=st.instancingMorph,vt.skinning=st.skinning,vt.morphTargets=st.morphTargets,vt.morphNormals=st.morphNormals,vt.morphColors=st.morphColors,vt.morphTargetsCount=st.morphTargetsCount,vt.numClippingPlanes=st.numClippingPlanes,vt.numIntersection=st.numClipIntersection,vt.vertexAlphas=st.vertexAlphas,vt.vertexTangents=st.vertexTangents,vt.toneMapping=st.toneMapping}function yi(L,st,vt,xt,at){st.isScene!==!0&&(st=kt),E.resetTextureUnits();const zt=st.fog,Gt=xt.isMeshStandardMaterial?st.environment:null,$t=b===null?x.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Ws,qt=(xt.isMeshStandardMaterial?V:w).get(xt.envMap||Gt),Qt=xt.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,Q=!!vt.attributes.tangent&&(!!xt.normalMap||xt.anisotropy>0),j=!!vt.morphAttributes.position,it=!!vt.morphAttributes.normal,Ct=!!vt.morphAttributes.color;let Ot=pi;xt.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Ot=x.toneMapping);const jt=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,Jt=jt!==void 0?jt.length:0,Xt=I.get(xt),Me=m.state.lights;if(lt===!0&&(It===!0||L!==_)){const Ze=L===_&&xt.id===S;et.setState(xt,L,Ze)}let fe=!1;xt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Me.state.version||Xt.outputColorSpace!==$t||at.isBatchedMesh&&Xt.batching===!1||!at.isBatchedMesh&&Xt.batching===!0||at.isBatchedMesh&&Xt.batchingColor===!0&&at.colorTexture===null||at.isBatchedMesh&&Xt.batchingColor===!1&&at.colorTexture!==null||at.isInstancedMesh&&Xt.instancing===!1||!at.isInstancedMesh&&Xt.instancing===!0||at.isSkinnedMesh&&Xt.skinning===!1||!at.isSkinnedMesh&&Xt.skinning===!0||at.isInstancedMesh&&Xt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Xt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Xt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Xt.instancingMorph===!1&&at.morphTexture!==null||Xt.envMap!==qt||xt.fog===!0&&Xt.fog!==zt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==et.numPlanes||Xt.numIntersection!==et.numIntersection)||Xt.vertexAlphas!==Qt||Xt.vertexTangents!==Q||Xt.morphTargets!==j||Xt.morphNormals!==it||Xt.morphColors!==Ct||Xt.toneMapping!==Ot||Xt.morphTargetsCount!==Jt)&&(fe=!0):(fe=!0,Xt.__version=xt.version);let je=Xt.currentProgram;fe===!0&&(je=Ln(xt,st,at));let Jn=!1,Ge=!1,Mi=!1;const re=je.getUniforms(),Fe=Xt.uniforms;if(H.useProgram(je.program)&&(Jn=!0,Ge=!0,Mi=!0),xt.id!==S&&(S=xt.id,Ge=!0),Jn||_!==L){H.buffers.depth.getReversed()?(wt.copy(L.projectionMatrix),Zh(wt),Kh(wt),re.setValue(N,"projectionMatrix",wt)):re.setValue(N,"projectionMatrix",L.projectionMatrix),re.setValue(N,"viewMatrix",L.matrixWorldInverse);const vn=re.map.cameraPosition;vn!==void 0&&vn.setValue(N,Pt.setFromMatrixPosition(L.matrixWorld)),F.logarithmicDepthBuffer&&re.setValue(N,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(xt.isMeshPhongMaterial||xt.isMeshToonMaterial||xt.isMeshLambertMaterial||xt.isMeshBasicMaterial||xt.isMeshStandardMaterial||xt.isShaderMaterial)&&re.setValue(N,"isOrthographic",L.isOrthographicCamera===!0),_!==L&&(_=L,Ge=!0,Mi=!0)}if(at.isSkinnedMesh){re.setOptional(N,at,"bindMatrix"),re.setOptional(N,at,"bindMatrixInverse");const Ze=at.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),re.setValue(N,"boneTexture",Ze.boneTexture,E))}at.isBatchedMesh&&(re.setOptional(N,at,"batchingTexture"),re.setValue(N,"batchingTexture",at._matricesTexture,E),re.setOptional(N,at,"batchingIdTexture"),re.setValue(N,"batchingIdTexture",at._indirectTexture,E),re.setOptional(N,at,"batchingColorTexture"),at._colorsTexture!==null&&re.setValue(N,"batchingColorTexture",at._colorsTexture,E));const on=vt.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&mt.update(at,vt,je),(Ge||Xt.receiveShadow!==at.receiveShadow)&&(Xt.receiveShadow=at.receiveShadow,re.setValue(N,"receiveShadow",at.receiveShadow)),xt.isMeshGouraudMaterial&&xt.envMap!==null&&(Fe.envMap.value=qt,Fe.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),xt.isMeshStandardMaterial&&xt.envMap===null&&st.environment!==null&&(Fe.envMapIntensity.value=st.environmentIntensity),Ge&&(re.setValue(N,"toneMappingExposure",x.toneMappingExposure),Xt.needsLights&&ss(Fe,Mi),zt&&xt.fog===!0&&Rt.refreshFogUniforms(Fe,zt),Rt.refreshMaterialUniforms(Fe,xt,q,K,m.state.transmissionRenderTarget[L.id]),ha.upload(N,Dn(Xt),Fe,E)),xt.isShaderMaterial&&xt.uniformsNeedUpdate===!0&&(ha.upload(N,Dn(Xt),Fe,E),xt.uniformsNeedUpdate=!1),xt.isSpriteMaterial&&re.setValue(N,"center",at.center),re.setValue(N,"modelViewMatrix",at.modelViewMatrix),re.setValue(N,"normalMatrix",at.normalMatrix),re.setValue(N,"modelMatrix",at.matrixWorld),xt.isShaderMaterial||xt.isRawShaderMaterial){const Ze=xt.uniformsGroups;for(let vn=0,Si=Ze.length;vn<Si;vn++){const Xc=Ze[vn];G.update(Xc,je),G.bind(Xc,je)}}return je}function ss(L,st){L.ambientLightColor.needsUpdate=st,L.lightProbe.needsUpdate=st,L.directionalLights.needsUpdate=st,L.directionalLightShadows.needsUpdate=st,L.pointLights.needsUpdate=st,L.pointLightShadows.needsUpdate=st,L.spotLights.needsUpdate=st,L.spotLightShadows.needsUpdate=st,L.rectAreaLights.needsUpdate=st,L.hemisphereLights.needsUpdate=st}function Zs(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(L,st,vt){I.get(L.texture).__webglTexture=st,I.get(L.depthTexture).__webglTexture=vt;const xt=I.get(L);xt.__hasExternalTextures=!0,xt.__autoAllocateDepthBuffer=vt===void 0,xt.__autoAllocateDepthBuffer||B.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),xt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,st){const vt=I.get(L);vt.__webglFramebuffer=st,vt.__useDefaultFramebuffer=st===void 0},this.setRenderTarget=function(L,st=0,vt=0){b=L,T=st,R=vt;let xt=!0,at=null,zt=!1,Gt=!1;if(L){const qt=I.get(L);if(qt.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(N.FRAMEBUFFER,null),xt=!1;else if(qt.__webglFramebuffer===void 0)E.setupRenderTarget(L);else if(qt.__hasExternalTextures)E.rebindTextures(L,I.get(L.texture).__webglTexture,I.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const j=L.depthTexture;if(qt.__boundDepthTexture!==j){if(j!==null&&I.has(j)&&(L.width!==j.image.width||L.height!==j.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(L)}}const Qt=L.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Gt=!0);const Q=I.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Q[st])?at=Q[st][vt]:at=Q[st],zt=!0):L.samples>0&&E.useMultisampledRTT(L)===!1?at=I.get(L).__webglMultisampledFramebuffer:Array.isArray(Q)?at=Q[vt]:at=Q,C.copy(L.viewport),O.copy(L.scissor),U=L.scissorTest}else C.copy(D).multiplyScalar(q).floor(),O.copy(ct).multiplyScalar(q).floor(),U=pt;if(H.bindFramebuffer(N.FRAMEBUFFER,at)&&xt&&H.drawBuffers(L,at),H.viewport(C),H.scissor(O),H.setScissorTest(U),zt){const qt=I.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+st,qt.__webglTexture,vt)}else if(Gt){const qt=I.get(L.texture),Qt=st||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,qt.__webglTexture,vt||0,Qt)}S=-1},this.readRenderTargetPixels=function(L,st,vt,xt,at,zt,Gt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=I.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Gt!==void 0&&($t=$t[Gt]),$t){H.bindFramebuffer(N.FRAMEBUFFER,$t);try{const qt=L.texture,Qt=qt.format,Q=qt.type;if(!F.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(Q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=L.width-xt&&vt>=0&&vt<=L.height-at&&N.readPixels(st,vt,xt,at,Vt.convert(Qt),Vt.convert(Q),zt)}finally{const qt=b!==null?I.get(b).__webglFramebuffer:null;H.bindFramebuffer(N.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(L,st,vt,xt,at,zt,Gt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=I.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Gt!==void 0&&($t=$t[Gt]),$t){const qt=L.texture,Qt=qt.format,Q=qt.type;if(!F.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(Q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(st>=0&&st<=L.width-xt&&vt>=0&&vt<=L.height-at){H.bindFramebuffer(N.FRAMEBUFFER,$t);const j=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,j),N.bufferData(N.PIXEL_PACK_BUFFER,zt.byteLength,N.STREAM_READ),N.readPixels(st,vt,xt,at,Vt.convert(Qt),Vt.convert(Q),0);const it=b!==null?I.get(b).__webglFramebuffer:null;H.bindFramebuffer(N.FRAMEBUFFER,it);const Ct=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $h(N,Ct,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,j),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,zt),N.deleteBuffer(j),N.deleteSync(Ct),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,st=null,vt=0){L.isTexture!==!0&&(ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),st=arguments[0]||null,L=arguments[1]);const xt=Math.pow(2,-vt),at=Math.floor(L.image.width*xt),zt=Math.floor(L.image.height*xt),Gt=st!==null?st.x:0,$t=st!==null?st.y:0;E.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,vt,0,0,Gt,$t,at,zt),H.unbindTexture()},this.copyTextureToTexture=function(L,st,vt=null,xt=null,at=0){L.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture function signature has changed."),xt=arguments[0]||null,L=arguments[1],st=arguments[2],at=arguments[3]||0,vt=null);let zt,Gt,$t,qt,Qt,Q,j,it,Ct;const Ot=L.isCompressedTexture?L.mipmaps[at]:L.image;vt!==null?(zt=vt.max.x-vt.min.x,Gt=vt.max.y-vt.min.y,$t=vt.isBox3?vt.max.z-vt.min.z:1,qt=vt.min.x,Qt=vt.min.y,Q=vt.isBox3?vt.min.z:0):(zt=Ot.width,Gt=Ot.height,$t=Ot.depth||1,qt=0,Qt=0,Q=0),xt!==null?(j=xt.x,it=xt.y,Ct=xt.z):(j=0,it=0,Ct=0);const jt=Vt.convert(st.format),Jt=Vt.convert(st.type);let Xt;st.isData3DTexture?(E.setTexture3D(st,0),Xt=N.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(E.setTexture2DArray(st,0),Xt=N.TEXTURE_2D_ARRAY):(E.setTexture2D(st,0),Xt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,st.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,st.unpackAlignment);const Me=N.getParameter(N.UNPACK_ROW_LENGTH),fe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),je=N.getParameter(N.UNPACK_SKIP_PIXELS),Jn=N.getParameter(N.UNPACK_SKIP_ROWS),Ge=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ot.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ot.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,qt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Q);const Mi=L.isDataArrayTexture||L.isData3DTexture,re=st.isDataArrayTexture||st.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const Fe=I.get(L),on=I.get(st),Ze=I.get(Fe.__renderTarget),vn=I.get(on.__renderTarget);H.bindFramebuffer(N.READ_FRAMEBUFFER,Ze.__webglFramebuffer),H.bindFramebuffer(N.DRAW_FRAMEBUFFER,vn.__webglFramebuffer);for(let Si=0;Si<$t;Si++)Mi&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(L).__webglTexture,at,Q+Si),L.isDepthTexture?(re&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(st).__webglTexture,at,Ct+Si),N.blitFramebuffer(qt,Qt,zt,Gt,j,it,zt,Gt,N.DEPTH_BUFFER_BIT,N.NEAREST)):re?N.copyTexSubImage3D(Xt,at,j,it,Ct+Si,qt,Qt,zt,Gt):N.copyTexSubImage2D(Xt,at,j,it,Ct+Si,qt,Qt,zt,Gt);H.bindFramebuffer(N.READ_FRAMEBUFFER,null),H.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else re?L.isDataTexture||L.isData3DTexture?N.texSubImage3D(Xt,at,j,it,Ct,zt,Gt,$t,jt,Jt,Ot.data):st.isCompressedArrayTexture?N.compressedTexSubImage3D(Xt,at,j,it,Ct,zt,Gt,$t,jt,Ot.data):N.texSubImage3D(Xt,at,j,it,Ct,zt,Gt,$t,jt,Jt,Ot):L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,at,j,it,zt,Gt,jt,Jt,Ot.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,at,j,it,Ot.width,Ot.height,jt,Ot.data):N.texSubImage2D(N.TEXTURE_2D,at,j,it,zt,Gt,jt,Jt,Ot);N.pixelStorei(N.UNPACK_ROW_LENGTH,Me),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,je),N.pixelStorei(N.UNPACK_SKIP_ROWS,Jn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ge),at===0&&st.generateMipmaps&&N.generateMipmap(Xt),H.unbindTexture()},this.copyTextureToTexture3D=function(L,st,vt=null,xt=null,at=0){return L.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),vt=arguments[0]||null,xt=arguments[1]||null,L=arguments[2],st=arguments[3],at=arguments[4]||0),ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,st,vt,xt,at)},this.initRenderTarget=function(L){I.get(L).__webglFramebuffer===void 0&&E.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?E.setTextureCube(L,0):L.isData3DTexture?E.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?E.setTexture2DArray(L,0):E.setTexture2D(L,0),H.unbindTexture()},this.resetState=function(){T=0,R=0,b=null,H.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}class Nc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new Nc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ea extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Xl=new k,ql=new ve,Yl=new ve,h1=new k,$l=new ee,Ko=new k,rr=new _i,Zl=new ee,cr=new Lc;class f1 extends we{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zc,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ni),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ko),this.boundingBox.expandByPoint(Ko)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _i),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ko),this.boundingSphere.expandByPoint(Ko)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(s),t.ray.intersectsSphere(rr)!==!1&&(Zl.copy(s).invert(),cr.copy(t.ray).applyMatrix4(Zl),!(this.boundingBox!==null&&cr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,cr)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ve,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const o=1/t.manhattanLength();o!==1/0?t.multiplyScalar(o):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;ql.fromBufferAttribute(s.attributes.skinIndex,t),Yl.fromBufferAttribute(s.attributes.skinWeight,t),Xl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let o=0;o<4;o++){const a=Yl.getComponent(o);if(a!==0){const r=ql.getComponent(o);$l.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),e.addScaledVector(h1.copy(Xl).applyMatrix4($l),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class bu extends be{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Hs extends nn{constructor(t=null,e=1,n=1,s,o,a,r,c,l=Sn,u=Sn,f,h){super(null,a,r,c,l,u,s,o,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Kl=new ee,d1=new ee;class Fc{constructor(t=[],e=[]){this.uuid=Ui(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new ee;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let o=0,a=t.length;o<a;o++){const r=t[o]?t[o].matrixWorld:d1;Kl.multiplyMatrices(r,e[o]),Kl.toArray(n,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Fc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Hs(e,t,t,fn,Vn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const o=t.bones[n];let a=e[o];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),a=new bu),this.bones.push(a),this.boneInverses.push(new ee().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,o=e.length;s<o;s++){const a=e[s];t.bones.push(a.uuid);const r=n[s];t.boneInverses.push(r.toArray())}return t}}class va extends ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _s=new ee,jl=new ee,jo=[],Jl=new Ni,p1=new ee,to=new we,eo=new _i;class ui extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new va(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,p1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),Jl.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Jl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),eo.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,a=t*o+1;for(let r=0;r<n.length;r++)n[r]=s[a+r]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),t.ray.intersectsSphere(eo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,_s),jl.multiplyMatrices(n,_s),to.matrixWorld=jl,to.raycast(t,jo);for(let a=0,r=jo.length;a<r;a++){const c=jo[a];c.instanceId=o,c.object=this,e.push(c)}jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(s*this.count),s,this.count,Ec,Vn));const o=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const r=this.geometry.morphTargetsRelative?1:1-a,c=s*t;o[c]=r,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class m1 extends qs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ql=new ee,dc=new Lc,Jo=new _i,Qo=new k;class lr extends be{constructor(t=new ye,e=new m1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=o,t.ray.intersectsSphere(Jo)===!1)return;Ql.copy(s).invert(),dc.copy(t.ray).applyMatrix4(Ql);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=h,v=d;g<v;g++){const p=l.getX(g);Qo.fromBufferAttribute(f,p),t0(Qo,p,c,s,t,e,this)}}else{const h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=h,v=d;g<v;g++)Qo.fromBufferAttribute(f,g),t0(Qo,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function t0(i,t,e,n,s,o,a){const r=dc.distanceSqToPoint(i);if(r<e){const c=new k;dc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(r),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Tu extends nn{constructor(t,e,n,s,o,a,r,c,l){super(t,e,n,s,o,a,r,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,c=o-1,l;for(;r<=c;)if(s=Math.floor(r+(c-r)/2),l=n[s]-a,l<0)r=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(o-1);const u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),c=e||(a.isVector2?new Ft:new k);return c.copy(r).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new k,s=[],o=[],a=[],r=new k,c=new ee;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new k)}o[0]=new k,a[0]=new k;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),a[d]=a[d-1].clone(),r.crossVectors(s[d-1],s[d]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(ke(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(r,g))}a[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(ke(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(d=-d);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Oc extends jn{constructor(t=0,e=0,n=1,s=1,o=0,a=Math.PI*2,r=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=c}getPoint(t,e=new Ft){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const r=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(r),l=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class g1 extends Oc{constructor(t,e,n,s,o,a){super(t,e,n,n,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function zc(){let i=0,t=0,e=0,n=0;function s(o,a,r,c){i=o,t=r,e=-3*o+3*a-2*r-c,n=2*o-2*a+r+c}return{initCatmullRom:function(o,a,r,c,l){s(a,r,l*(r-o),l*(c-a))},initNonuniformCatmullRom:function(o,a,r,c,l,u,f){let h=(a-o)/l-(r-o)/(l+u)+(r-a)/u,d=(r-a)/u-(c-a)/(u+f)+(c-r)/f;h*=u,d*=u,s(a,r,h,d)},calc:function(o){const a=o*o,r=a*o;return i+t*o+e*a+n*r}}}const ta=new k,ur=new zc,hr=new zc,fr=new zc;class v1 extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){const n=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),c=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:c===0&&r===o-1&&(r=o-2,c=1);let l,u;this.closed||r>0?l=s[(r-1)%o]:(ta.subVectors(s[0],s[1]).add(s[0]),l=ta);const f=s[r%o],h=s[(r+1)%o];if(this.closed||r+2<o?u=s[(r+2)%o]:(ta.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=ta),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),ur.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,v,p),hr.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,v,p),fr.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(ur.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),hr.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),fr.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(ur.calc(c),hr.calc(c),fr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function e0(i,t,e,n,s){const o=(n-t)*.5,a=(s-e)*.5,r=i*i,c=i*r;return(2*e-2*n+o+a)*c+(-3*e+3*n-2*o-a)*r+o*i+e}function x1(i,t){const e=1-i;return e*e*t}function _1(i,t){return 2*(1-i)*i*t}function y1(i,t){return i*i*t}function mo(i,t,e,n){return x1(i,t)+_1(i,e)+y1(i,n)}function M1(i,t){const e=1-i;return e*e*e*t}function S1(i,t){const e=1-i;return 3*e*e*i*t}function w1(i,t){return 3*(1-i)*i*i*t}function b1(i,t){return i*i*i*t}function go(i,t,e,n,s){return M1(i,t)+S1(i,e)+w1(i,n)+b1(i,s)}class Eu extends jn{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(go(t,s.x,o.x,a.x,r.x),go(t,s.y,o.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class T1 extends jn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){const n=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(go(t,s.x,o.x,a.x,r.x),go(t,s.y,o.y,a.y,r.y),go(t,s.z,o.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Au extends jn{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class E1 extends jn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ru extends jn{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,a=this.v2;return n.set(mo(t,s.x,o.x,a.x),mo(t,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class A1 extends jn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,s=this.v0,o=this.v1,a=this.v2;return n.set(mo(t,s.x,o.x,a.x),mo(t,s.y,o.y,a.y),mo(t,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cu extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){const n=e,s=this.points,o=(s.length-1)*t,a=Math.floor(o),r=o-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(e0(r,c.x,l.x,u.x,f.x),e0(r,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}}var pc=Object.freeze({__proto__:null,ArcCurve:g1,CatmullRomCurve3:v1,CubicBezierCurve:Eu,CubicBezierCurve3:T1,EllipseCurve:Oc,LineCurve:Au,LineCurve3:E1,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:A1,SplineCurve:Cu});class R1 extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const a=s[o]-n,r=this.curves[o],c=r.getLength(),l=c===0?0:1-a/c;return r.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const a=o[s],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(r);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new pc[s.type]().fromJSON(s))}return this}}class mc extends R1{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Au(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Ru(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,a){const r=new Eu(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Cu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,a){const r=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+r,e+c,n,s,o,a),this}absarc(t,e,n,s,o,a){return this.absellipse(t,e,n,n,s,o,a),this}ellipse(t,e,n,s,o,a,r,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,o,a,r,c),this}absellipse(t,e,n,s,o,a,r,c){const l=new Oc(t,e,n,s,o,a,r,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ns extends ye{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ke(s,0,Math.PI*2);const o=[],a=[],r=[],c=[],l=[],u=1/e,f=new k,h=new Ft,d=new k,g=new k,v=new k;let p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let M=0;M<=e;M++){const y=n+M*u*s,x=Math.sin(y),A=Math.cos(y);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*x,f.y=t[T].y,f.z=t[T].x*A,a.push(f.x,f.y,f.z),h.x=M/e,h.y=T/(t.length-1),r.push(h.x,h.y);const R=c[3*T+0]*x,b=c[3*T+1],S=c[3*T+0]*A;l.push(R,b,S)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){const x=y+M*t.length,A=x,T=x+t.length,R=x+t.length+1,b=x+1;o.push(A,T,b),o.push(R,b,T)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(r,2)),this.setAttribute("normal",new se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ns(t.points,t.segments,t.phiStart,t.phiLength)}}class Eo extends ns{constructor(t=1,e=1,n=4,s=8){const o=new mc;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Eo(t.radius,t.length,t.capSegments,t.radialSegments)}}class yo extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],a=[],r=[],c=[],l=new k,u=new Ft;a.push(0,0,0),r.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),r.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pe extends ye{constructor(t=1,e=1,n=1,s=32,o=1,a=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],f=[],h=[],d=[];let g=0;const v=[],p=n/2;let m=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function M(){const x=new k,A=new k;let T=0;const R=(e-t)/n;for(let b=0;b<=o;b++){const S=[],_=b/o,C=_*(e-t)+t;for(let O=0;O<=s;O++){const U=O/s,z=U*c+r,J=Math.sin(z),X=Math.cos(z);A.x=C*J,A.y=-_*n+p,A.z=C*X,f.push(A.x,A.y,A.z),x.set(J,R,X).normalize(),h.push(x.x,x.y,x.z),d.push(U,1-_),S.push(g++)}v.push(S)}for(let b=0;b<s;b++)for(let S=0;S<o;S++){const _=v[S][b],C=v[S+1][b],O=v[S+1][b+1],U=v[S][b+1];(t>0||S!==0)&&(u.push(_,C,U),T+=3),(e>0||S!==o-1)&&(u.push(C,O,U),T+=3)}l.addGroup(m,T,0),m+=T}function y(x){const A=g,T=new Ft,R=new k;let b=0;const S=x===!0?t:e,_=x===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,p*_,0),h.push(0,_,0),d.push(.5,.5),g++;const C=g;for(let O=0;O<=s;O++){const z=O/s*c+r,J=Math.cos(z),X=Math.sin(z);R.x=S*X,R.y=p*_,R.z=S*J,f.push(R.x,R.y,R.z),h.push(0,_,0),T.x=J*.5+.5,T.y=X*.5*_+.5,d.push(T.x,T.y),g++}for(let O=0;O<s;O++){const U=A+O,z=C+O;x===!0?u.push(z,z+1,U):u.push(z+1,z,U),b+=3}l.addGroup(m,b,x===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xa extends pe{constructor(t=1,e=1,n=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new xa(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Aa extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],a=[];r(s),l(n),u(),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(o.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(M){const y=new k,x=new k,A=new k;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],x),d(e[T+2],A),c(y,x,A,M)}function c(M,y,x,A){const T=A+1,R=[];for(let b=0;b<=T;b++){R[b]=[];const S=M.clone().lerp(x,b/T),_=y.clone().lerp(x,b/T),C=T-b;for(let O=0;O<=C;O++)O===0&&b===T?R[b][O]=S:R[b][O]=S.clone().lerp(_,O/C)}for(let b=0;b<T;b++)for(let S=0;S<2*(T-b)-1;S++){const _=Math.floor(S/2);S%2===0?(h(R[b][_+1]),h(R[b+1][_]),h(R[b][_])):(h(R[b][_+1]),h(R[b+1][_+1]),h(R[b+1][_]))}}function l(M){const y=new k;for(let x=0;x<o.length;x+=3)y.x=o[x+0],y.y=o[x+1],y.z=o[x+2],y.normalize().multiplyScalar(M),o[x+0]=y.x,o[x+1]=y.y,o[x+2]=y.z}function u(){const M=new k;for(let y=0;y<o.length;y+=3){M.x=o[y+0],M.y=o[y+1],M.z=o[y+2];const x=p(M)/2/Math.PI+.5,A=m(M)/Math.PI+.5;a.push(x,1-A)}g(),f()}function f(){for(let M=0;M<a.length;M+=6){const y=a[M+0],x=a[M+2],A=a[M+4],T=Math.max(y,x,A),R=Math.min(y,x,A);T>.9&&R<.1&&(y<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function h(M){o.push(M.x,M.y,M.z)}function d(M,y){const x=M*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const M=new k,y=new k,x=new k,A=new k,T=new Ft,R=new Ft,b=new Ft;for(let S=0,_=0;S<o.length;S+=9,_+=6){M.set(o[S+0],o[S+1],o[S+2]),y.set(o[S+3],o[S+4],o[S+5]),x.set(o[S+6],o[S+7],o[S+8]),T.set(a[_+0],a[_+1]),R.set(a[_+2],a[_+3]),b.set(a[_+4],a[_+5]),A.copy(M).add(y).add(x).divideScalar(3);const C=p(A);v(T,_+0,M,C),v(R,_+2,y,C),v(b,_+4,x,C)}}function v(M,y,x,A){A<0&&M.x===1&&(a[y]=M.x-1),x.x===0&&x.z===0&&(a[y]=A/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Aa(t.vertices,t.indices,t.radius,t.details)}}class Bc extends mc{constructor(t){super(t),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new mc().fromJSON(s))}return this}}const C1={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Pu(i,0,s,e,!0);const a=[];if(!o||o.next===o.prev)return a;let r,c,l,u,f,h,d;if(n&&(o=U1(i,t,o,e)),i.length>80*e){r=l=i[0],c=u=i[1];for(let g=e;g<s;g+=e)f=i[g],h=i[g+1],f<r&&(r=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);d=Math.max(l-r,u-c),d=d!==0?32767/d:0}return Mo(o,a,e,r,c,d,0),a}};function Pu(i,t,e,n,s){let o,a;if(s===X1(i,t,e,n)>0)for(o=t;o<e;o+=n)a=n0(o,i[o],i[o+1],a);else for(o=e-n;o>=t;o-=n)a=n0(o,i[o],i[o+1],a);return a&&Ra(a,a.next)&&(wo(a),a=a.next),a}function es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ra(e,e.next)||Pe(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mo(i,t,e,n,s,o,a){if(!i)return;!a&&o&&B1(i,n,s,o);let r=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?L1(i,n,s,o):P1(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),wo(i),i=l.next,r=l.next;continue}if(i=l,i===r){a?a===1?(i=D1(es(i),t,e),Mo(i,t,e,n,s,o,2)):a===2&&I1(i,t,e,n,s,o):Mo(es(i),t,e,n,s,o,1);break}}}function P1(i){const t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;const s=t.x,o=e.x,a=n.x,r=t.y,c=e.y,l=n.y,u=s<o?s<a?s:a:o<a?o:a,f=r<c?r<l?r:l:c<l?c:l,h=s>o?s>a?s:a:o>a?o:a,d=r>c?r>l?r:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&Ts(s,r,o,c,a,l,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function L1(i,t,e,n){const s=i.prev,o=i,a=i.next;if(Pe(s,o,a)>=0)return!1;const r=s.x,c=o.x,l=a.x,u=s.y,f=o.y,h=a.y,d=r<c?r<l?r:l:c<l?c:l,g=u<f?u<h?u:h:f<h?f:h,v=r>c?r>l?r:l:c>l?c:l,p=u>f?u>h?u:h:f>h?f:h,m=gc(d,g,t,e,n),M=gc(v,p,t,e,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=m&&x&&x.z<=M;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Ts(r,u,c,f,l,h,y.x,y.y)&&Pe(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Ts(r,u,c,f,l,h,x.x,x.y)&&Pe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Ts(r,u,c,f,l,h,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Ts(r,u,c,f,l,h,x.x,x.y)&&Pe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function D1(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Ra(s,o)&&Lu(s,n,n.next,o)&&So(s,o)&&So(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),wo(n),wo(n.next),n=i=o),n=n.next}while(n!==i);return es(n)}function I1(i,t,e,n,s,o){let a=i;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&H1(a,r)){let c=Du(a,r);a=es(a,a.next),c=es(c,c.next),Mo(a,t,e,n,s,o,0),Mo(c,t,e,n,s,o,0);return}r=r.next}a=a.next}while(a!==i)}function U1(i,t,e,n){const s=[];let o,a,r,c,l;for(o=0,a=t.length;o<a;o++)r=t[o]*n,c=o<a-1?t[o+1]*n:i.length,l=Pu(i,r,c,n,!1),l===l.next&&(l.steiner=!0),s.push(V1(l));for(s.sort(N1),o=0;o<s.length;o++)e=F1(s[o],e);return e}function N1(i,t){return i.x-t.x}function F1(i,t){const e=O1(i,t);if(!e)return t;const n=Du(e,i);return es(n,n.next),es(e,e.next)}function O1(i,t){let e=t,n=-1/0,s;const o=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=o&&h>n&&(n=h,s=e.x<e.next.x?e:e.next,h===o))return s}e=e.next}while(e!==t);if(!s)return null;const r=s,c=s.x,l=s.y;let u=1/0,f;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Ts(a<l?o:n,a,c,l,a<l?n:o,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(o-e.x),So(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&z1(s,e)))&&(s=e,u=f)),e=e.next;while(e!==r);return s}function z1(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function B1(i,t,e,n){let s=i;do s.z===0&&(s.z=gc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k1(s)}function k1(i){let t,e,n,s,o,a,r,c,l=1;do{for(e=i,i=null,o=null,a=0;e;){for(a++,n=e,r=0,t=0;t<l&&(r++,n=n.nextZ,!!n);t++);for(c=l;r>0||c>0&&n;)r!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,r--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(a>1);return i}function gc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function V1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ts(i,t,e,n,s,o,a,r){return(s-a)*(t-r)>=(i-a)*(o-r)&&(i-a)*(n-r)>=(e-a)*(t-r)&&(e-a)*(o-r)>=(s-a)*(n-r)}function H1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!G1(i,t)&&(So(i,t)&&So(t,i)&&W1(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||Ra(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ra(i,t){return i.x===t.x&&i.y===t.y}function Lu(i,t,e,n){const s=na(Pe(i,t,e)),o=na(Pe(i,t,n)),a=na(Pe(e,n,i)),r=na(Pe(e,n,t));return!!(s!==o&&a!==r||s===0&&ea(i,e,t)||o===0&&ea(i,n,t)||a===0&&ea(e,i,n)||r===0&&ea(e,t,n))}function ea(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function na(i){return i>0?1:i<0?-1:0}function G1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function So(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function W1(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Du(i,t){const e=new vc(i.i,i.x,i.y),n=new vc(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function n0(i,t,e,n){const s=new vc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function X1(i,t,e,n){let s=0;for(let o=t,a=e-n;o<e;o+=n)s+=(i[a]-i[o])*(i[o+1]+i[a+1]),a=o;return s}class vo{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return vo.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];i0(t),s0(n,t);let a=t.length;e.forEach(i0);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,s0(n,e[c]);const r=C1.triangulate(n,s);for(let c=0;c<r.length;c+=3)o.push(r.slice(c,c+3));return o}}function i0(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function s0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ca extends ye{constructor(t=new Bc([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let r=0,c=t.length;r<c;r++){const l=t[r];a(l)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(o,2)),this.computeVertexNormals();function a(r){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:q1;let y,x=!1,A,T,R,b;m&&(y=m.getSpacedPoints(u),x=!0,h=!1,A=m.computeFrenetFrames(u,!1),T=new k,R=new k,b=new k),h||(p=0,d=0,g=0,v=0);const S=r.extractPoints(l);let _=S.shape;const C=S.holes;if(!vo.isClockWise(_)){_=_.reverse();for(let dt=0,Tt=C.length;dt<Tt;dt++){const N=C[dt];vo.isClockWise(N)&&(C[dt]=N.reverse())}}const U=vo.triangulateShape(_,C),z=_;for(let dt=0,Tt=C.length;dt<Tt;dt++){const N=C[dt];_=_.concat(N)}function J(dt,Tt,N){return Tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(Tt,N)}const X=_.length,K=U.length;function q(dt,Tt,N){let Y,B,F;const H=dt.x-Tt.x,ot=dt.y-Tt.y,I=N.x-dt.x,E=N.y-dt.y,w=H*H+ot*ot,V=H*E-ot*I;if(Math.abs(V)>Number.EPSILON){const $=Math.sqrt(w),tt=Math.sqrt(I*I+E*E),ht=Tt.x-ot/$,Ut=Tt.y+H/$,Rt=N.x-E/tt,Z=N.y+I/tt,Mt=((Rt-ht)*E-(Z-Ut)*I)/(H*E-ot*I);Y=ht+H*Mt-dt.x,B=Ut+ot*Mt-dt.y;const et=Y*Y+B*B;if(et<=2)return new Ft(Y,B);F=Math.sqrt(et/2)}else{let $=!1;H>Number.EPSILON?I>Number.EPSILON&&($=!0):H<-Number.EPSILON?I<-Number.EPSILON&&($=!0):Math.sign(ot)===Math.sign(E)&&($=!0),$?(Y=-ot,B=H,F=Math.sqrt(w)):(Y=H,B=ot,F=Math.sqrt(w/2))}return new Ft(Y/F,B/F)}const rt=[];for(let dt=0,Tt=z.length,N=Tt-1,Y=dt+1;dt<Tt;dt++,N++,Y++)N===Tt&&(N=0),Y===Tt&&(Y=0),rt[dt]=q(z[dt],z[N],z[Y]);const gt=[];let D,ct=rt.concat();for(let dt=0,Tt=C.length;dt<Tt;dt++){const N=C[dt];D=[];for(let Y=0,B=N.length,F=B-1,H=Y+1;Y<B;Y++,F++,H++)F===B&&(F=0),H===B&&(H=0),D[Y]=q(N[Y],N[F],N[H]);gt.push(D),ct=ct.concat(D)}for(let dt=0;dt<p;dt++){const Tt=dt/p,N=d*Math.cos(Tt*Math.PI/2),Y=g*Math.sin(Tt*Math.PI/2)+v;for(let B=0,F=z.length;B<F;B++){const H=J(z[B],rt[B],Y);wt(H.x,H.y,-N)}for(let B=0,F=C.length;B<F;B++){const H=C[B];D=gt[B];for(let ot=0,I=H.length;ot<I;ot++){const E=J(H[ot],D[ot],Y);wt(E.x,E.y,-N)}}}const pt=g+v;for(let dt=0;dt<X;dt++){const Tt=h?J(_[dt],ct[dt],pt):_[dt];x?(R.copy(A.normals[0]).multiplyScalar(Tt.x),T.copy(A.binormals[0]).multiplyScalar(Tt.y),b.copy(y[0]).add(R).add(T),wt(b.x,b.y,b.z)):wt(Tt.x,Tt.y,0)}for(let dt=1;dt<=u;dt++)for(let Tt=0;Tt<X;Tt++){const N=h?J(_[Tt],ct[Tt],pt):_[Tt];x?(R.copy(A.normals[dt]).multiplyScalar(N.x),T.copy(A.binormals[dt]).multiplyScalar(N.y),b.copy(y[dt]).add(R).add(T),wt(b.x,b.y,b.z)):wt(N.x,N.y,f/u*dt)}for(let dt=p-1;dt>=0;dt--){const Tt=dt/p,N=d*Math.cos(Tt*Math.PI/2),Y=g*Math.sin(Tt*Math.PI/2)+v;for(let B=0,F=z.length;B<F;B++){const H=J(z[B],rt[B],Y);wt(H.x,H.y,f+N)}for(let B=0,F=C.length;B<F;B++){const H=C[B];D=gt[B];for(let ot=0,I=H.length;ot<I;ot++){const E=J(H[ot],D[ot],Y);x?wt(E.x,E.y+y[u-1].y,y[u-1].x+N):wt(E.x,E.y,f+N)}}}P(),lt();function P(){const dt=s.length/3;if(h){let Tt=0,N=X*Tt;for(let Y=0;Y<K;Y++){const B=U[Y];nt(B[2]+N,B[1]+N,B[0]+N)}Tt=u+p*2,N=X*Tt;for(let Y=0;Y<K;Y++){const B=U[Y];nt(B[0]+N,B[1]+N,B[2]+N)}}else{for(let Tt=0;Tt<K;Tt++){const N=U[Tt];nt(N[2],N[1],N[0])}for(let Tt=0;Tt<K;Tt++){const N=U[Tt];nt(N[0]+X*u,N[1]+X*u,N[2]+X*u)}}n.addGroup(dt,s.length/3-dt,0)}function lt(){const dt=s.length/3;let Tt=0;It(z,Tt),Tt+=z.length;for(let N=0,Y=C.length;N<Y;N++){const B=C[N];It(B,Tt),Tt+=B.length}n.addGroup(dt,s.length/3-dt,1)}function It(dt,Tt){let N=dt.length;for(;--N>=0;){const Y=N;let B=N-1;B<0&&(B=dt.length-1);for(let F=0,H=u+p*2;F<H;F++){const ot=X*F,I=X*(F+1),E=Tt+Y+ot,w=Tt+B+ot,V=Tt+B+I,$=Tt+Y+I;Pt(E,w,V,$)}}}function wt(dt,Tt,N){c.push(dt),c.push(Tt),c.push(N)}function nt(dt,Tt,N){bt(dt),bt(Tt),bt(N);const Y=s.length/3,B=M.generateTopUV(n,s,Y-3,Y-2,Y-1);kt(B[0]),kt(B[1]),kt(B[2])}function Pt(dt,Tt,N,Y){bt(dt),bt(Tt),bt(Y),bt(Tt),bt(N),bt(Y);const B=s.length/3,F=M.generateSideWallUV(n,s,B-6,B-3,B-2,B-1);kt(F[0]),kt(F[1]),kt(F[3]),kt(F[1]),kt(F[2]),kt(F[3])}function bt(dt){s.push(c[dt*3+0]),s.push(c[dt*3+1]),s.push(c[dt*3+2])}function kt(dt){o.push(dt.x),o.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Y1(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,a=t.shapes.length;o<a;o++){const r=e[t.shapes[o]];n.push(r)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pc[s.type]().fromJSON(s)),new Ca(n,t.options)}}const q1={generateTopUV:function(i,t,e,n,s){const o=t[e*3],a=t[e*3+1],r=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Ft(o,a),new Ft(r,c),new Ft(l,u)]},generateSideWallUV:function(i,t,e,n,s,o){const a=t[e*3],r=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],f=t[n*3+2],h=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(r-u)<Math.abs(a-l)?[new Ft(a,1-c),new Ft(l,1-f),new Ft(h,1-g),new Ft(v,1-m)]:[new Ft(r,1-c),new Ft(u,1-f),new Ft(d,1-g),new Ft(p,1-m)]}};function Y1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ao extends Aa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ao(t.radius,t.detail)}}class kc extends Aa{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new kc(t.radius,t.detail)}}class Pa extends ye{constructor(t=.5,e=1,n=32,s=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const r=[],c=[],l=[],u=[];let f=t;const h=(e-t)/s,d=new k,g=new Ft;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const m=o+p/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}f+=h}for(let v=0;v<s;v++){const p=v*(n+1);for(let m=0;m<n;m++){const M=m+p,y=M,x=M+n+1,A=M+n+2,T=M+1;r.push(y,x,T),r.push(x,A,T)}}this.setIndex(r),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class gi extends ye{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+r,Math.PI);let l=0;const u=[],f=new k,h=new k,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const M=[],y=m/n;let x=0;m===0&&a===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const T=A/e;f.x=-t*Math.cos(s+T*o)*Math.sin(a+y*r),f.y=t*Math.cos(a+y*r),f.z=t*Math.sin(s+T*o)*Math.sin(a+y*r),g.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),p.push(T+x,1-y),M.push(l++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const y=u[m][M+1],x=u[m][M],A=u[m+1][M],T=u[m+1][M+1];(m!==0||a>0)&&d.push(y,x,T),(m!==n-1||c<Math.PI)&&d.push(x,A,T)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pn extends ye{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const a=[],r=[],c=[],l=[],u=new k,f=new k,h=new k;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*o,p=d/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),r.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,M=(s+1)*d+g;a.push(v,p,M),a.push(p,m,M)}this.setIndex(a),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Li extends qs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class La extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $1 extends La{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const dr=new ee,o0=new k,a0=new k;class Vc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dc,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;o0.setFromMatrixPosition(t.matrixWorld),e.position.copy(o0),a0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(a0),e.updateMatrixWorld(),dr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Z1 extends Vc{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ks*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class K1 extends La{constructor(t,e,n=0,s=Math.PI/3,o=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.distance=n,this.angle=s,this.penumbra=o,this.decay=a,this.map=null,this.shadow=new Z1}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const r0=new ee,no=new k,pr=new k;class j1 extends Vc{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),no.setFromMatrixPosition(t.matrixWorld),n.position.copy(no),pr.copy(n.position),pr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(pr),n.updateMatrixWorld(),s.makeTranslation(-no.x,-no.y,-no.z),r0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(r0)}}class lo extends La{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new j1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class J1 extends Vc{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Q1 extends La{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new J1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class tv extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sc);const Lt={WORLD_SIZE:280,WORLD_HALF:135,SPAWN_POS:{x:0,z:32},CABIN_POS:{x:0,z:10},PORTAL_POS:{x:0,z:-24},TOTAL_SHARDS:10,WEAPON_MAX_DURABILITY:5,FLASHLIGHT_MAX_BATTERY:100,PULSE_COOLDOWN:6,PULSE_SANITY_COST:7,PLAYER:{EYE_HEIGHT:1.72,CROUCH_HEIGHT:1.12,RADIUS:.45,WALK_SPEED:4.8,SPRINT_SPEED:8.2,CROUCH_SPEED:2.7,JUMP_SPEED:6.2,GRAVITY:18,MELEE_RANGE:3.2,MELEE_COOLDOWN:.55,INTERACT_RANGE:3.5},QUALITY_PRESETS:{high:{pixelRatio:1.5,treeCount:1500,rockCount:260,groundCover:1,shadows:!0,shadowMapSize:2048,particles:1},medium:{pixelRatio:1.15,treeCount:1150,rockCount:170,groundCover:.6,shadows:!0,shadowMapSize:1024,particles:.65},low:{pixelRatio:.85,treeCount:800,rockCount:100,groundCover:.3,shadows:!1,shadowMapSize:512,particles:.35}},LANDMARKS:[{id:"shard_0",name:"Santuário das Cinzas",x:-34,z:22},{id:"shard_1",name:"Árvore dos Enforcados",x:38,z:18},{id:"shard_2",name:"Poço do Silêncio",x:-58,z:-18},{id:"shard_3",name:"Capela Invertida",x:62,z:-26},{id:"shard_4",name:"Monólito da Névoa",x:-24,z:-64},{id:"shard_5",name:"Clareira dos Sussurros",x:32,z:-78},{id:"shard_6",name:"Torre Partida",x:-92,z:54},{id:"shard_7",name:"Ossário da Lua",x:88,z:64},{id:"shard_8",name:"Altar do Purgatório",x:-86,z:-88},{id:"shard_9",name:"Fenda do Abismo",x:94,z:-92}]},io=[{index:0,name:"Floresta Enluarada",minShards:0,maxShards:2,corruption:0,subtitle:"A névoa observa em silêncio."},{index:1,name:"Fissura do Purgatório",minShards:3,maxShards:5,corruption:.3,subtitle:"O céu começa a sangrar cinzas."},{index:2,name:"Entre o Céu e o Inferno",minShards:6,maxShards:8,corruption:.6,subtitle:"A floresta já não obedece ao tempo."},{index:3,name:"Limiar do Vazio",minShards:9,maxShards:9,corruption:.9,subtitle:"Resta apenas um eco antes da ruptura."},{index:4,name:"THE VOID",minShards:10,maxShards:10,corruption:1,subtitle:"O portal se abriu. Atravesse agora."}],c0=[{id:"note_cabin",title:"Diário da Cabana — Página Rasgada",body:"Não desligue a lanterna quando o vento parar. A criatura odeia a luz, mas aprende o ritmo dos seus passos. Pegue o facão sobre a mesa: ele segura poucos golpes antes de partir. Os dez fragmentos são a única chave para reabrir o arco ao norte."},{id:"note_ashes",title:"Carta do Vigia",body:"Cada fragmento recolhido rasga mais um pouco o véu. Na terceira marca o céu empalidece; na sexta, a terra parece respirar ao contrário. Se sentir o pulso do Vazio, use-o com cuidado — ele revela a direção dos ecos, mas devora sua lucidez."},{id:"note_well",title:"Inscrição do Poço",body:"Aqui não existe céu nem inferno, apenas o corredor entre ambos. Ouça o coração. Se acelerar, não corra às cegas: agache, apague o feixe e deixe a sombra passar."},{id:"note_altar",title:"Juramento Quebrado",body:"Dez estilhaços para selar a fenda. Dez ecos para abri-la de novo. Quando o décimo brilhar, não olhe para trás — corra direto para o portal."}],ev=["game:start","game:pause","game:resume","game:restart","game:gameover","game:victory","quality:change","audio:toggle","item:pickup","flashlight:toggle","weapon:swing","weapon:hit","weapon:broken","player:damage","player:footstep","void:pulse","void:phase","portal:opened","lore:open","lore:close"];function nv(){const i=new Map;for(const s of ev)i.set(s,new Set);function t(s,o){if(typeof o!="function")return()=>{};let a=i.get(s);return a||(a=new Set,i.set(s,a)),a.add(o),()=>e(s,o)}function e(s,o){const a=i.get(s);a&&a.delete(o)}function n(s,o){const a=i.get(s);if(!(!a||a.size===0))for(const r of[...a])r(o)}return{on:t,off:e,emit:n}}function xc(i){const t=Math.max(0,Math.min(Lt.TOTAL_SHARDS,Math.floor(i||0)));let e=io[0];return t>=10?e=io[4]:t>=9?e=io[3]:t>=6?e=io[2]:t>=3&&(e=io[1]),{index:e.index,name:e.name,corruption:t/Lt.TOTAL_SHARDS}}function l0(i="high"){return{screen:"title",quality:Object.prototype.hasOwnProperty.call(Lt.QUALITY_PRESETS,i)?i:"high",muted:!1,elapsed:0,fps:60,drawCalls:0,deathReason:"",stats:{monstersRepelled:0,hitsLanded:0,notesRead:0,distanceWalked:0},player:{x:Lt.SPAWN_POS.x,y:Lt.PLAYER.EYE_HEIGHT,z:Lt.SPAWN_POS.z,yaw:0,pitch:0,vx:0,vy:0,vz:0,health:100,maxHealth:100,stamina:100,maxStamina:100,sanity:100,maxSanity:100,isGrounded:!0,isSprinting:!1,isCrouching:!1,noiseLevel:0,damageFlash:0,staticIntensity:0,heartbeatRate:62},inventory:{hasFlashlight:!1,flashlightOn:!1,battery:Lt.FLASHLIGHT_MAX_BATTERY,hasWeapon:!1,weaponName:"Facão Enferrujado",weaponDurability:0,maxDurability:Lt.WEAPON_MAX_DURABILITY},combat:{swingCooldown:0,swingProgress:0,isSwinging:!1,pulseCooldown:0,pulseActiveTimer:0,nearestShardBearing:0},progression:{shardsCollected:0,totalShards:Lt.TOTAL_SHARDS,collectedShardIds:[],voidCorruption:0,voidPhaseIndex:0,voidPhaseName:"Floresta Enluarada",portalOpen:!1,activePrompt:null,activeLore:null}}}function Pi(i,t,e){return i<t?t:i>e?e:i}function Bn(i,t,e){return i+(t-i)*e}function Ae(i,t,e){const n=Pi((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Ye(i=1337){let t=i>>>0;return function(){t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function iv(i,t,e=1337){let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,((n^n>>>16)>>>0)/4294967296}function u0(i){return i*i*i*(i*(i*6-15)+10)}function ia(i,t,e,n,s){const a=iv(i,t,s)*Math.PI*2;return Math.cos(a)*e+Math.sin(a)*n}function Iu(i,t,e=1337){const n=Math.floor(i),s=Math.floor(t),o=i-n,a=t-s,r=u0(o),c=u0(a),l=ia(n,s,o,a,e),u=ia(n+1,s,o-1,a,e),f=ia(n,s+1,o,a-1,e),h=ia(n+1,s+1,o-1,a-1,e);return Bn(Bn(l,u,r),Bn(f,h,r),c)}function Gs(i,t,e=4,n=2,s=.5,o=1337){let a=0,r=.5,c=1,l=0;for(let u=0;u<e;u++)a+=Iu(i*c,t*c,o+u*97)*r,l+=r,c*=n,r*=s;return l>0?a/l:0}function _c(i,t,e=3,n=2.05,s=.5,o=2027){let a=0,r=.5,c=1,l=0;for(let u=0;u<e;u++){const f=1-Math.abs(Iu(i*c,t*c,o+u*131));a+=f*f*r,l+=r,c*=n,r*=s}return l>0?a/l:0}const h0=`
  vec2 hash22(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    q += dot(q, q.yzx + 33.33);
    return fract((q.xx + q.yz) * q.zy);
  }
  float hash12(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  // Tileable gradient noise: uv is multiplied by an integer period p.
  float pnoise(vec2 uv, vec2 p, float seed) {
    vec2 x = uv * p;
    vec2 i = floor(x), f = fract(x);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec2 a = hash22(mod(i, p) + seed) * 2.0 - 1.0;
    vec2 b = hash22(mod(i + vec2(1, 0), p) + seed) * 2.0 - 1.0;
    vec2 c = hash22(mod(i + vec2(0, 1), p) + seed) * 2.0 - 1.0;
    vec2 d = hash22(mod(i + vec2(1, 1), p) + seed) * 2.0 - 1.0;
    return mix(mix(dot(a, f), dot(b, f - vec2(1, 0)), u.x),
               mix(dot(c, f - vec2(0, 1)), dot(d, f - vec2(1, 1)), u.x), u.y);
  }
  float pfbm(vec2 uv, vec2 p, float seed) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 6; i++) { v += a * pnoise(uv, p, seed + float(i) * 17.0); p *= 2.0; a *= 0.5; }
    return v;
  }
  float pridge(vec2 uv, vec2 p, float seed) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * (1.0 - abs(pnoise(uv, p, seed + float(i) * 13.0)) * 2.4); p *= 2.0; a *= 0.5; }
    return v;
  }
  // Tileable worley: x = F1, y = F2, z = cell id
  vec3 pworley(vec2 uv, vec2 p, float seed) {
    vec2 x = uv * p;
    vec2 i = floor(x), f = fract(x);
    vec3 r = vec3(8.0, 8.0, 0.0);
    for (int j = -1; j <= 1; j++) for (int k = -1; k <= 1; k++) {
      vec2 g = vec2(k, j);
      vec2 cell = mod(i + g, p);
      vec2 o = hash22(cell + seed);
      float d = length(g + o - f);
      if (d < r.x) { r.y = r.x; r.x = d; r.z = hash12(cell + seed + 3.7); }
      else if (d < r.y) r.y = d;
    }
    return r;
  }
  // Scattered line strokes (pine needles, twigs, scratches): x = mask, y = id
  vec2 strokes(vec2 uv, vec2 p, float len, float width, float seed) {
    vec2 x = uv * p;
    vec2 i = floor(x), f = fract(x);
    vec2 best = vec2(0.0);
    for (int j = -1; j <= 1; j++) for (int k = -1; k <= 1; k++) {
      vec2 g = vec2(k, j);
      vec2 cell = mod(i + g, p);
      vec2 o = hash22(cell + seed);
      float a = hash12(cell + seed + 9.1) * 6.2831853;
      vec2 dir = vec2(cos(a), sin(a));
      vec2 d = f - g - o;
      d += dir.yx * vec2(-1, 1) * dot(d, dir) * dot(d, dir) * (o.x - 0.5) * 0.9;
      float t = clamp(dot(d, dir), -len, len);
      float w = width * (1.0 - 0.7 * abs(t) / len);
      float m = 1.0 - smoothstep(w * 0.45, w, length(d - dir * t));
      if (m > best.x) best = vec2(m, hash12(cell + seed + 21.0));
    }
    return best;
  }
`,sv=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;function ov(i){const t=new Ea,e=new To(-1,1,1,-1,0,1),n=new we(new dn(2,2));n.frustumCulled=!1,t.add(n);const s=i.capabilities.getMaxAnisotropy();function o(l,{srgb:u=!1,half:f=!1,mips:h=!0,repeat:d=!0}={}){const g=Array.isArray(l)?l[0]:l,v=Array.isArray(l)?l[1]:l;return new Hn(g,v,{type:f?vi:Kn,format:fn,colorSpace:u?Xe:ci,wrapS:d?xo:hi,wrapT:d?xo:hi,minFilter:h?$n:en,magFilter:en,generateMipmaps:h,anisotropy:h?Math.min(8,s):1,depthBuffer:!1})}function a(l,u,f={}){const h=new Ke({vertexShader:sv,fragmentShader:u,uniforms:f,depthTest:!1,depthWrite:!1,blending:Zn});n.material=h;const d=i.getRenderTarget();i.setRenderTarget(l),i.render(t,e),i.setRenderTarget(d),h.dispose()}function r(l,u,f){const h=o(l,{half:!0,mips:!1});a(h,`varying vec2 vUv;
${h0}
${f}
void main(){ gl_FragColor = vec4(height(vUv), 0., 0., 1.); }`);const d=o(l);a(d,`varying vec2 vUv; uniform sampler2D tH; uniform float uS; const float E = 1.0 / ${l.toFixed(1)};
      void main(){
        float h = texture2D(tH, vUv).r;
        float x = texture2D(tH, vUv + vec2(E,0.)).r - texture2D(tH, vUv - vec2(E,0.)).r;
        float y = texture2D(tH, vUv + vec2(0.,E)).r - texture2D(tH, vUv - vec2(0.,E)).r;
        vec3 n = normalize(vec3(-x * uS, -y * uS, 2.0 * E));
        gl_FragColor = vec4(n * 0.5 + 0.5, h);
      }`,{tH:{value:h.texture},uS:{value:u}});const g=o(l,{srgb:!0});return a(g,`varying vec2 vUv; uniform sampler2D tH; const float E = 1.0 / ${l.toFixed(1)};
      ${h0}
${f}
      void main(){
        float h = texture2D(tH, vUv).r;
        // Cheap cavity term: height versus its neighbourhood
        float s = 0.0;
        for (int i = 0; i < 12; i++) {
          float a = float(i) * 2.39996; float r = 2.0 + float(i) * 1.4;
          s += texture2D(tH, vUv + vec2(cos(a), sin(a)) * r * E).r;
        }
        float cav = clamp(0.5 + (h - s / 12.0) * 6.0, 0.0, 1.0);
        vec4 c = surface(vUv, h, cav);
        c.rgb *= mix(0.45, 1.12, cav);
        gl_FragColor = vec4(max(c.rgb, 0.0), clamp(c.a, 0.04, 1.0));
      }`,{tH:{value:h.texture}}),h.dispose(),{map:g.texture,normalMap:d.texture}}function c(l,u,f,h){const d=o(l,u);return a(d,f,h),d.texture}return{pbr:r,raw:c,target:o,run:a}}const f0={litter:[1024,.05,`
    float height(vec2 uv) {
      float h = 0.32 + pfbm(uv, vec2(5.0), 1.0) * 0.45;
      h += strokes(uv, vec2(22.0), 0.42, 0.045, 3.0).x * 0.10;
      h += strokes(uv, vec2(34.0), 0.46, 0.05, 7.0).x * 0.10;
      h += strokes(uv, vec2(52.0), 0.48, 0.06, 11.0).x * 0.12;
      vec2 tw = strokes(uv, vec2(5.0), 0.40, 0.022, 31.0);
      h += tw.x * 0.22;
      vec3 w = pworley(uv, vec2(17.0), 5.0);
      h += smoothstep(0.32, 0.0, w.x) * step(0.8, w.z) * 0.2;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = pfbm(uv, vec2(3.0), 40.0) + 0.5;
      vec3 soil = mix(vec3(0.020, 0.014, 0.009), vec3(0.045, 0.030, 0.018), n);
      vec2 a = strokes(uv, vec2(22.0), 0.42, 0.045, 3.0);
      vec2 b = strokes(uv, vec2(34.0), 0.46, 0.05, 7.0);
      vec2 c = strokes(uv, vec2(52.0), 0.48, 0.06, 11.0);
      vec2 tw = strokes(uv, vec2(5.0), 0.40, 0.022, 31.0);
      vec3 col = soil;
      col = mix(col, mix(vec3(0.085, 0.045, 0.020), vec3(0.15, 0.085, 0.035), c.y), c.x * 0.85);
      col = mix(col, mix(vec3(0.07, 0.035, 0.017), vec3(0.19, 0.11, 0.045), b.y), b.x * 0.9);
      col = mix(col, mix(vec3(0.10, 0.06, 0.028), vec3(0.055, 0.06, 0.025), a.y), a.x * 0.9);
      col = mix(col, vec3(0.075, 0.058, 0.044), tw.x);
      return vec4(col, 0.96 - 0.18 * (1.0 - cav) - 0.12 * smoothstep(0.6, 0.2, n));
    }`],moss:[1024,.055,`
    float height(vec2 uv) {
      float h = 0.42 + pfbm(uv, vec2(4.0), 2.0) * 0.7;
      vec3 w = pworley(uv, vec2(26.0), 8.0);
      h += (1.0 - w.x) * 0.16;
      h += pfbm(uv, vec2(48.0), 9.0) * 0.28;
      h += strokes(uv, vec2(26.0), 0.4, 0.04, 13.0).x * 0.07;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(5.0), 60.0) * 1.4 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.020, 0.032, 0.010), vec3(0.060, 0.082, 0.020), n);
      col = mix(col, vec3(0.095, 0.105, 0.030), smoothstep(0.5, 0.9, h) * 0.65);
      vec2 s = strokes(uv, vec2(26.0), 0.4, 0.04, 13.0);
      col = mix(col, vec3(0.13, 0.075, 0.032), s.x * step(0.45, s.y) * 0.8);
      return vec4(col, 0.94);
    }`],mud:[1024,.04,`
    float height(vec2 uv) {
      float h = 0.36 + pfbm(uv, vec2(4.0), 3.0) * 0.55;
      vec3 w = pworley(uv, vec2(9.0), 4.0);
      h += smoothstep(0.34, 0.08, w.x) * step(0.55, w.z) * 0.26;
      vec3 w2 = pworley(uv, vec2(30.0), 14.0);
      h += smoothstep(0.42, 0.05, w2.x) * step(0.6, w2.z) * 0.11;
      h += strokes(uv, vec2(18.0), 0.42, 0.04, 23.0).x * 0.05;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(3.0), 70.0) * 1.3 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.030, 0.021, 0.014), vec3(0.078, 0.056, 0.036), n);
      vec3 w = pworley(uv, vec2(9.0), 4.0);
      float peb = smoothstep(0.34, 0.24, w.x) * step(0.55, w.z);
      col = mix(col, mix(vec3(0.07, 0.07, 0.068), vec3(0.13, 0.12, 0.105), fract(w.z * 7.0)), peb);
      vec2 s = strokes(uv, vec2(18.0), 0.42, 0.04, 23.0);
      col = mix(col, vec3(0.11, 0.062, 0.028), s.x * 0.7);
      float wet = smoothstep(0.46, 0.24, h);
      col *= 1.0 - wet * 0.45;
      return vec4(col, mix(0.94, 0.46, wet));
    }`],rock:[1024,.09,`
    float height(vec2 uv) {
      float h = 0.5 + pfbm(uv + pfbm(uv, vec2(3.0), 5.0) * 0.12, vec2(4.0), 6.0) * 0.75;
      h -= smoothstep(0.80, 1.05, pridge(uv, vec2(3.0), 16.0)) * 0.22;
      vec3 w = pworley(uv + pfbm(uv, vec2(6.0), 2.0) * 0.05, vec2(5.0), 9.0);
      h += (w.y - w.x) * 0.14 + w.z * 0.08;
      h += pfbm(uv, vec2(40.0), 12.0) * 0.12;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(3.0), 80.0) * 1.4 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.055, 0.058, 0.062), vec3(0.17, 0.168, 0.158), n * 0.6 + h * 0.4);
      float lichen = smoothstep(0.16, 0.34, pfbm(uv, vec2(7.0), 90.0)) * smoothstep(0.35, 0.6, h);
      col = mix(col, vec3(0.20, 0.215, 0.165), lichen * 0.55);
      col = mix(col, vec3(0.030, 0.042, 0.016), smoothstep(0.48, 0.30, h) * 0.75);
      return vec4(col, 0.9 - 0.22 * smoothstep(0.5, 0.2, h));
    }`],bark:[1024,.1,`
    float plates(vec2 uv) {
      vec2 q = uv + vec2(pfbm(uv, vec2(5.0, 3.0), 4.0) * 0.10, pfbm(uv, vec2(4.0), 6.0) * 0.06);
      vec3 w = pworley(q, vec2(11.0, 4.0), 7.0);
      return smoothstep(0.02, 0.30, w.y - w.x);
    }
    float height(vec2 uv) {
      float p = plates(uv);
      float h = 0.10 + p * 0.5;
      h += pfbm(uv, vec2(24.0, 5.0), 8.0) * 0.32 * p;
      h += pfbm(uv, vec2(48.0), 18.0) * 0.16;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(8.0, 3.0), 50.0) * 1.5 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.052, 0.037, 0.028), vec3(0.150, 0.118, 0.095), n * 0.55 + h * 0.5);
      col = mix(vec3(0.016, 0.010, 0.008), col, smoothstep(0.08, 0.42, h));
      float moss = smoothstep(0.12, 0.36, pfbm(uv, vec2(4.0), 33.0));
      col = mix(col, vec3(0.050, 0.066, 0.026), moss * 0.5);
      return vec4(col, 0.95);
    }`],deadwood:[512,.06,`
    float height(vec2 uv) {
      float g = pfbm(uv + vec2(pfbm(uv, vec2(3.0, 2.0), 3.0) * 0.06, 0.0), vec2(26.0, 3.0), 4.0);
      float h = 0.5 + g * 0.7;
      float cr = smoothstep(0.86, 1.06, pridge(uv, vec2(8.0, 1.0), 9.0));
      return h - cr * 0.42;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(5.0, 2.0), 30.0) * 1.5 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.060, 0.054, 0.048), vec3(0.185, 0.172, 0.155), n * 0.5 + h * 0.5);
      return vec4(mix(vec3(0.014, 0.011, 0.009), col, smoothstep(0.12, 0.4, h)), 0.9);
    }`],planks:[1024,.055,`
    const float N = 6.0;
    float board(vec2 uv, out float id, out vec2 l) {
      float r = floor(uv.y * N);
      float off = hash12(vec2(r, 3.0));
      float x = fract(uv.x + off);
      float seg = step(0.5 + hash12(vec2(r, 5.0)) * 0.2, x);
      id = hash12(vec2(r * 2.0 + seg, 9.0));
      l = vec2(x, fract(uv.y * N));
      float ends = min(abs(x - (0.5 + hash12(vec2(r, 5.0)) * 0.2)), min(x, 1.0 - x));
      float gap = min(min(l.y, 1.0 - l.y) / N, ends);
      return smoothstep(0.0015, 0.0075, gap);
    }
    float height(vec2 uv) {
      float id; vec2 l; float b = board(uv, id, l);
      vec2 k = vec2(0.2 + fract(id * 7.3) * 0.6, 0.5);
      float kd = length((l - k) * vec2(6.0, 1.0));
      float warp = exp(-kd * kd * 7.0) * step(0.45, id) * 0.6;
      float g = pfbm(vec2(uv.x, uv.y + warp * 0.05), vec2(3.0, 78.0), 5.0 + floor(id * 20.0));
      float h = 0.55 + g * 0.55 + (id - 0.5) * 0.14 - (l.y - 0.5) * (id - 0.5) * 0.25;
      h -= smoothstep(0.94, 1.08, pridge(uv, vec2(2.0, 22.0), 15.0)) * 0.3;
      vec2 nl = vec2(abs(l.x - 0.03) * 1.0, abs(abs(l.y - 0.5) - 0.28) / N);
      h -= smoothstep(0.005, 0.0035, length(nl)) * 0.18;
      return mix(0.05, h, b);
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float id; vec2 l; float b = board(uv, id, l);
      float n = clamp(pfbm(uv, vec2(3.0, 9.0), 24.0) * 1.5 + 0.5, 0.0, 1.0);
      vec3 warm = mix(vec3(0.070, 0.042, 0.024), vec3(0.165, 0.105, 0.062), h);
      vec3 grey = mix(vec3(0.062, 0.055, 0.047), vec3(0.165, 0.150, 0.130), h);
      vec3 col = mix(warm, grey, clamp(n * 0.8 + id * 0.35, 0.0, 1.0)) * (0.68 + id * 0.6);
      vec2 nl = vec2(abs(l.x - 0.03), abs(abs(l.y - 0.5) - 0.28) / N);
      float nail = smoothstep(0.0055, 0.004, length(nl));
      col = mix(col, vec3(0.045, 0.026, 0.018), nail);
      col = mix(col, vec3(0.05, 0.03, 0.02), smoothstep(0.02, 0.0, abs(nl.y)) * smoothstep(0.03, 0.0, nl.x) * 0.5);
      return vec4(col * mix(0.12, 1.0, b), 0.86 - nail * 0.25);
    }`],shingles:[1024,.09,`
    float cell(vec2 uv, out float id, out vec2 l) {
      vec2 p = vec2(10.0, 9.0);
      vec2 x = uv * p;
      float r = floor(x.y);
      x.x += mod(r, 2.0) * 0.5 + (hash12(vec2(mod(r, 9.0), 2.0)) - 0.5) * 0.2;
      float c = mod(floor(x.x), p.x);
      id = hash12(vec2(c, mod(r, p.y)) + 4.0);
      l = fract(x);
      float e = min(l.x, 1.0 - l.x);
      return smoothstep(0.015, 0.06, e);
    }
    float height(vec2 uv) {
      float id; vec2 l; float s = cell(uv, id, l);
      float lower = 0.04 + id * 0.12;
      float h = 0.25 + (1.0 - l.y) * 0.5 + id * 0.12;
      h *= mix(0.55, 1.0, s) * smoothstep(lower - 0.03, lower + 0.02, l.y) + 0.0;
      h += pfbm(uv, vec2(60.0, 9.0), 6.0) * 0.16;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float id; vec2 l; cell(uv, id, l);
      vec3 col = mix(vec3(0.040, 0.036, 0.033), vec3(0.115, 0.104, 0.092), id * 0.7 + h * 0.3);
      float moss = smoothstep(0.02, 0.30, pfbm(uv, vec2(4.0), 44.0) + (l.y < 0.3 ? 0.10 : 0.0));
      col = mix(col, vec3(0.048, 0.068, 0.022), moss * 0.8);
      return vec4(col * smoothstep(0.05, 0.3, h), 0.92);
    }`],masonry:[1024,.1,`
    vec3 cells(vec2 uv) {
      vec2 q = uv + vec2(pfbm(uv, vec2(5.0), 3.0), pfbm(uv, vec2(5.0), 8.0)) * 0.05;
      vec2 p = vec2(5.0, 8.0);
      vec2 x = q * p; float r = floor(x.y);
      x.x += mod(r, 2.0) * 0.5 + (hash12(vec2(mod(r, p.y), 1.0)) - 0.5) * 0.4;
      vec2 l = fract(x);
      float id = hash12(vec2(mod(floor(x.x), p.x), mod(r, p.y)) + 6.0);
      float e = min(min(l.x, 1.0 - l.x) * 1.5, min(l.y, 1.0 - l.y));
      return vec3(e, id, l.y);
    }
    float height(vec2 uv) {
      vec3 c = cells(uv);
      float body = smoothstep(0.02, 0.17, c.x);
      float h = 0.12 + body * (0.42 + c.y * 0.22);
      h += pfbm(uv, vec2(12.0), 9.0) * 0.38 * body + pfbm(uv, vec2(50.0), 5.0) * 0.12;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      vec3 c = cells(uv);
      float n = clamp(pfbm(uv, vec2(7.0), 20.0) * 1.5 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.060, 0.062, 0.064), vec3(0.185, 0.178, 0.162), n * 0.5 + c.y * 0.5);
      float moss = smoothstep(0.05, 0.32, pfbm(uv, vec2(3.0), 55.0) + (1.0 - smoothstep(0.02, 0.14, c.x)) * 0.12);
      col = mix(col, vec3(0.040, 0.056, 0.020), moss * 0.72);
      return vec4(mix(vec3(0.018, 0.016, 0.013), col, smoothstep(0.0, 0.1, c.x)), 0.9);
    }`],skin:[512,.022,`
    float height(vec2 uv) {
      float h = 0.5 + pfbm(uv, vec2(7.0), 3.0) * 0.38;
      vec3 w = pworley(uv, vec2(38.0), 4.0);
      h -= smoothstep(0.10, 0.0, w.y - w.x) * 0.10;
      h += smoothstep(0.93, 1.06, pridge(uv, vec2(3.0), 12.0)) * 0.24;
      return h + pfbm(uv, vec2(18.0, 60.0), 8.0) * 0.18;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(4.0), 31.0) * 1.6 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.23, 0.205, 0.180), vec3(0.42, 0.385, 0.345), n);
      float vein = smoothstep(0.90, 1.05, pridge(uv, vec2(3.0), 12.0));
      col = mix(col, vec3(0.13, 0.115, 0.145), vein * 0.75);
      float bruise = smoothstep(0.10, 0.36, pfbm(uv, vec2(3.0), 47.0));
      col = mix(col, vec3(0.155, 0.075, 0.075), bruise * 0.6);
      float dirt = smoothstep(0.04, 0.34, pfbm(uv, vec2(6.0, 4.0), 71.0));
      col = mix(col, vec3(0.050, 0.038, 0.028), dirt * 0.62);
      return vec4(col, 0.52 + dirt * 0.3);
    }`],flesh:[512,.06,`
    float height(vec2 uv) {
      float f = pfbm(uv + vec2(pfbm(uv, vec2(3.0), 2.0) * 0.12, 0.0), vec2(18.0, 3.0), 5.0);
      float h = 0.5 + f * 0.8;
      vec3 w = pworley(uv, vec2(7.0), 6.0);
      h -= smoothstep(0.25, 0.0, w.x) * step(0.6, w.z) * 0.35;
      return h + pfbm(uv, vec2(44.0), 7.0) * 0.14;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(5.0), 28.0) * 1.6 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.062, 0.030, 0.022), vec3(0.200, 0.120, 0.085), n * 0.6 + h * 0.4);
      vec3 w = pworley(uv, vec2(7.0), 6.0);
      col = mix(col, vec3(0.055, 0.008, 0.006), smoothstep(0.3, 0.05, w.x) * step(0.6, w.z));
      return vec4(col, 0.72 - smoothstep(0.5, 0.2, h) * 0.3);
    }`],cloth:[512,.035,`
    float height(vec2 uv) {
      vec2 w = uv * 150.0;
      float weave = 0.5 + 0.25 * (sin(w.x * 6.2831853) * sin(w.y * 6.2831853) + sin((w.x + w.y) * 6.2831853) * 0.6);
      float fold = pfbm(uv, vec2(8.0, 2.0), 3.0);
      return 0.35 + weave * 0.10 + fold * 0.75;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(4.0), 18.0) * 1.6 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.42), vec3(0.78), n * 0.5 + h * 0.4);
      float dirt = smoothstep(0.02, 0.35, pfbm(uv, vec2(5.0), 37.0));
      return vec4(mix(col, vec3(0.50, 0.40, 0.31) * 0.75, dirt * 0.7), 0.95);
    }`],rust:[512,.05,`
    float height(vec2 uv) {
      float h = 0.55 + pfbm(uv, vec2(8.0), 3.0) * 0.45;
      vec3 w = pworley(uv, vec2(22.0), 5.0);
      h -= smoothstep(0.38, 0.05, w.x) * step(0.45, w.z) * 0.22;
      return h + pfbm(uv, vec2(50.0), 9.0) * 0.15;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(5.0), 28.0) * 1.8 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.070, 0.026, 0.012), vec3(0.235, 0.088, 0.032), n);
      float metal = smoothstep(0.58, 0.72, h);
      col = mix(col, vec3(0.20, 0.195, 0.19), metal * 0.65);
      return vec4(col, mix(0.92, 0.42, metal));
    }`],bone:[512,.03,`
    float height(vec2 uv) {
      float h = 0.5 + pfbm(uv, vec2(9.0, 3.0), 4.0) * 0.4;
      vec3 w = pworley(uv, vec2(30.0), 6.0);
      h -= smoothstep(0.22, 0.02, w.x) * step(0.72, w.z) * 0.3;
      h -= smoothstep(0.95, 1.08, pridge(uv, vec2(4.0, 2.0), 7.0)) * 0.3;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(4.0), 22.0) * 1.6 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.17, 0.135, 0.088), vec3(0.46, 0.415, 0.325), n * 0.6 + h * 0.4);
      return vec4(mix(vec3(0.05, 0.035, 0.022), col, smoothstep(0.15, 0.45, h)), 0.7);
    }`]};let Ji=null;function av(i,t=1){if(Ji)return Ji;Ji={};for(const e of Object.keys(f0)){const[n,s,o]=f0[e];Ji[e]=i.pbr(Math.max(128,Math.round(n*t)),s,o)}return Ji}function Uu(){if(!Ji)throw new Error("Superfícies PBR ainda não foram geradas.");return Ji}function cn(i,t={}){const{triplanar:e=0,space:n="object",extend:s,normal:o=1,...a}=t,r=Uu()[i],c=new Li({roughness:1,metalness:0,...a});e||(c.map=r.map,c.normalMap=r.normalMap,c.normalScale.setScalar(o));const l=`${i}|${e}|${n}|${o}|${s?s.key:""}`;return c.customProgramCacheKey=()=>l,c.onBeforeCompile=u=>{if(e){u.uniforms.tTriMap={value:r.map},u.uniforms.tTriNormal={value:r.normalMap};const f=n==="world";u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTriPos; varying vec3 vTriN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          {
            vec4 tp = vec4(position, 1.0); vec3 tn = normal;
            ${f?`#ifdef USE_INSTANCING
                   tp = instanceMatrix * tp; tn = mat3(instanceMatrix) * tn;
                   #endif
                   tp = modelMatrix * tp; tn = mat3(modelMatrix) * tn;`:""}
            vTriPos = tp.xyz * ${e.toFixed(4)}; vTriN = tn;
          }`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
          varying vec3 vTriPos; varying vec3 vTriN;
          uniform sampler2D tTriMap; uniform sampler2D tTriNormal;
          vec4 triSample(sampler2D t, vec3 w) {
            return texture2D(t, vTriPos.zy) * w.x + texture2D(t, vTriPos.xz) * w.y + texture2D(t, vTriPos.xy) * w.z;
          }
          vec3 triW; vec4 triCol;`).replace("#include <map_fragment>",`triW = pow(abs(normalize(vTriN)), vec3(5.0)); triW /= (triW.x + triW.y + triW.z);
          triCol = triSample(tTriMap, triW);
          diffuseColor.rgb *= triCol.rgb;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * triCol.a;").replace("#include <normal_fragment_maps>",`{
            // Perturb the view normal with a derivative-free whiteout blend
            vec3 nn = normalize(vTriN);
            vec3 nx = texture2D(tTriNormal, vTriPos.zy).xyz * 2.0 - 1.0;
            vec3 ny = texture2D(tTriNormal, vTriPos.xz).xyz * 2.0 - 1.0;
            vec3 nz = texture2D(tTriNormal, vTriPos.xy).xyz * 2.0 - 1.0;
            vec3 d = vec3(0.0, nx.y, nx.x) * triW.x + vec3(ny.x, 0.0, ny.y) * triW.y + vec3(nz.x, nz.y, 0.0) * triW.z;
            // Carry the rest-space offset into view space through the surface derivatives,
            // which stays correct under skinning and instancing without tangents.
            vec3 dp1 = dFdx(vTriPos), dp2 = dFdy(vTriPos);
            vec3 dv1 = dFdx(-vViewPosition), dv2 = dFdy(-vViewPosition);
            float g11 = dot(dp1, dp1), g12 = dot(dp1, dp2), g22 = dot(dp2, dp2);
            float b1 = dot(d, dp1), b2 = dot(d, dp2);
            float det = g11 * g22 - g12 * g12;
            if (det > 1e-24) {
              vec3 v = (dv1 * (g22 * b1 - g12 * b2) + dv2 * (g11 * b2 - g12 * b1)) / det * ${e.toFixed(4)};
              normal = normalize(normal + v * min(1.0, 1.6 / max(length(v), 1e-4)) * ${o.toFixed(2)});
            }
          }`)}else u.fragmentShader=u.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * texture2D(map, vMapUv).a;");s&&s.apply(u)},c}const Us=new k(.05,.47,-.88).normalize(),Ce={uTime:{value:0},uCorruption:{value:0},uWind:{value:1},uViewer:{value:new k},uPulse:{value:new ve}},Hc=`
  const vec3 MOON_DIR = vec3(${Us.x.toFixed(5)}, ${Us.y.toFixed(5)}, ${Us.z.toFixed(5)});
  // Analytic integral of density * exp(-k*y) along the view ray + a thin uniform haze
  float fogOptical(vec3 ro, vec3 p, float dens) {
    vec3 d = p - ro; float dist = length(d);
    const float K = 0.085;
    float a = exp(-K * max(ro.y, -4.0));
    float ky = K * d.y;
    float integ = abs(ky) > 0.001 ? (1.0 - exp(-ky)) / ky : 1.0;
    return dens * dist * (a * integ * 0.86 + 0.14);
  }
  vec3 fogTint(vec3 dir, vec3 base) {
    float m = max(dot(dir, MOON_DIR), 0.0);
    return base * mix(1.0, 0.40, smoothstep(0.0, 0.26, dir.y)) * (0.85 + 1.35 * pow(m, 7.0) + 0.55 * pow(m, 2.0));
  }
`;let d0=!1;function rv(){d0||(d0=!0,ie.fog_pars_vertex=`
#ifdef USE_FOG
  varying vec3 vFogWorld;
#endif`,ie.fog_vertex=`
#ifdef USE_FOG
  vec4 fogWorldPos = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    fogWorldPos = instanceMatrix * fogWorldPos;
  #endif
  vFogWorld = (modelMatrix * fogWorldPos).xyz;
#endif`,ie.fog_pars_fragment=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying vec3 vFogWorld;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
  ${Hc}
#endif`,ie.fog_fragment=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp(-fogOptical(cameraPosition, vFogWorld, fogDensity));
  #else
    float fogFactor = smoothstep(fogNear, fogFar, distance(cameraPosition, vFogWorld));
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogTint(normalize(vFogWorld - cameraPosition), fogColor), fogFactor);
#endif`)}const Nu=`
  uniform float uTime; uniform float uWind;
  vec2 windAt(vec2 p) {
    float g = sin(p.x * 0.11 + uTime * 0.55) * sin(p.y * 0.09 - uTime * 0.38) * 0.5 + 0.5;
    float gust = 0.35 + g * g * 1.3;
    return vec2(sin(uTime * 1.7 + p.x * 0.7 + p.y * 0.35), cos(uTime * 1.35 + p.y * 0.8)) * gust * uWind;
  }
`;new k(0,1,0);function Gn(i){let t=0;const e=i.map(a=>{const r=a.index?a.toNonIndexed():a;return r.attributes.normal||r.computeVertexNormals(),t+=r.attributes.position.count,r}),n={position:new Float32Array(t*3),normal:new Float32Array(t*3),uv:new Float32Array(t*2),color:new Float32Array(t*3).fill(1)};let s=0;for(const a of e){const r=a.attributes.position.count;n.position.set(a.attributes.position.array.subarray(0,r*3),s*3),n.normal.set(a.attributes.normal.array.subarray(0,r*3),s*3),a.attributes.uv&&n.uv.set(a.attributes.uv.array.subarray(0,r*2),s*2),a.attributes.color&&n.color.set(a.attributes.color.array.subarray(0,r*3),s*3),s+=r,a.dispose()}const o=new ye;return o.setAttribute("position",new ae(n.position,3)),o.setAttribute("normal",new ae(n.normal,3)),o.setAttribute("uv",new ae(n.uv,2)),o.setAttribute("color",new ae(n.color,3)),o.computeBoundingSphere(),o}const p0=new ee,cv=new Rn,lv=new qe,uv=new k,hv=new k;function de(i,t=0,e=0,n=0,s=0,o=0,a=0,r=1,c=r,l=r){return p0.compose(uv.set(t,e,n),cv.setFromEuler(lv.set(s,o,a)),hv.set(r,c,l)),i.applyMatrix4(p0),i}function _t(i,t,e=0){const n=i.index?i.toNonIndexed():i,s=n.attributes.position.count,o=new Zt(t),a=new Float32Array(s*3);for(let r=0;r<s;r++){const c=e?1+Math.sin(r*12.9898)*.5*e:1;a[r*3]=o.r*c,a[r*3+1]=o.g*c,a[r*3+2]=o.b*c}return n.setAttribute("color",new ae(a,3)),n}function Qi(i,t=.5,e=!1){const n=i.index?i.toNonIndexed():i;n.computeVertexNormals();const s=n.attributes.position,o=n.attributes.normal,a=new Float32Array(s.count*2);for(let r=0;r<s.count;r++){const c=Math.abs(o.getX(r)),l=Math.abs(o.getY(r)),u=Math.abs(o.getZ(r));let f,h;c>=l&&c>=u?(f=s.getZ(r),h=s.getY(r)):l>=u?(f=s.getX(r),h=s.getZ(r)):(f=s.getX(r),h=s.getY(r)),a[r*2]=(e?h:f)*t,a[r*2+1]=(e?f:h)*t}return n.setAttribute("uv",new ae(a,2)),n}function me(i,t,e,n=.03,s=3,o=1){const a=new Ne(i,t,e,s,Math.max(1,Math.round(s*t/Math.max(i,e,.01)))||1,s),r=a.attributes.position,c=new Map,l=Ye(o*7919+13),u=i/2,f=t/2,h=e/2;for(let d=0;d<r.count;d++){const g=r.getX(d),v=r.getY(d),p=r.getZ(d),m=`${g.toFixed(3)},${v.toFixed(3)},${p.toFixed(3)}`;let M=c.get(m);if(!M){const y=(Math.abs(g)>u-.001)+(Math.abs(v)>f-.001)+(Math.abs(p)>h-.001),x=y>=2?n*(.6+l()*.9)*(y-1)*.5:0;M=[g-Math.sign(g)*x+(l()-.5)*n*.6,v-Math.sign(v)*x+(l()-.5)*n*.6,p-Math.sign(p)*x+(l()-.5)*n*.6],c.set(m,M)}r.setXYZ(d,M[0],M[1],M[2])}return a.computeVertexNormals(),a}function fv(i,t){const e=[];for(let n=0;n<i.length-1;n++){const s=i[Math.max(0,n-1)],o=i[n],a=i[n+1],r=i[Math.min(i.length-1,n+2)];for(let c=0;c<t;c++){const l=c/t,u=[0,1,2].map(f=>.5*(2*o[f]+(a[f]-s[f])*l+(2*s[f]-5*o[f]+4*a[f]-r[f])*l*l+(3*o[f]-s[f]-3*a[f]+r[f])*l*l*l));e.push([...u,o[3]+(a[3]-o[3])*l])}}return e.push(i[i.length-1]),e}function xe(i,{sides:t=8,uRep:e=1,vLen:n=1,flare:s=0,cap:o=!1,seed:a=0,smooth:r=0}={}){r>1&&(i=fv(i,r));const c=[],l=[],u=[],f=[],h=new k,d=new k(1,0,0),g=new k;let v=0;const p=i.map(y=>new k(y[0],y[1],y[2]));for(let y=0;y<p.length;y++){const x=p[Math.max(0,y-1)],A=p[Math.min(p.length-1,y+1)];h.subVectors(A,x).normalize(),y===0?d.set(Math.abs(h.x)>.9?0:1,0,Math.abs(h.x)>.9?1:0):v+=p[y].distanceTo(p[y-1])/n,d.addScaledVector(h,-d.dot(h)).normalize(),g.crossVectors(h,d);const T=i[y][3];for(let R=0;R<=t;R++){const b=R/t*Math.PI*2,S=s?1+s*Math.exp(-y*1.1)*(.5+.5*Math.cos(b*5+a))*1.4:1,_=Math.cos(b),C=Math.sin(b),O=d.x*_+g.x*C,U=d.y*_+g.y*C,z=d.z*_+g.z*C;c.push(p[y].x+O*T*S,p[y].y+U*T*S,p[y].z+z*T*S),l.push(O,U,z),u.push(R/t*e,v)}}const m=t+1;for(let y=0;y<p.length-1;y++)for(let x=0;x<t;x++){const A=y*m+x;f.push(A,A+1,A+m,A+1,A+m+1,A+m)}if(o)for(const[y,x]of[[0,!0],[p.length-1,!1]]){const A=c.length/3,T=p[y];c.push(T.x,T.y,T.z),h.subVectors(p[Math.min(p.length-1,y+1)],p[Math.max(0,y-1)]).normalize(),x&&h.negate(),l.push(h.x,h.y,h.z),u.push(.5,.5);for(let R=0;R<t;R++){const b=y*m+R;x?f.push(A,b+1,b):f.push(A,b,b+1)}}const M=new ye;return M.setAttribute("position",new se(c,3)),M.setAttribute("normal",new se(l,3)),M.setAttribute("uv",new se(u,2)),M.setIndex(f),M}function ze(i,t,e,n=e,s=8,o={}){return xe([[...i,e],[(i[0]+t[0])/2,(i[1]+t[1])/2,(i[2]+t[2])/2,(e+n)/2],[...t,n]],{sides:s,cap:!0,...o})}function is(i,t){const e=i.attributes.position,n=i.attributes.normal,s=new Map;for(let o=0;o<e.count;o++){const a=`${e.getX(o).toFixed(3)},${e.getY(o).toFixed(3)},${e.getZ(o).toFixed(3)}`,r=s.get(a)||[0,0,0];r[0]+=n.getX(o),r[1]+=n.getY(o),r[2]+=n.getZ(o),s.set(a,r)}for(let o=0;o<e.count;o++){const a=e.getX(o),r=e.getY(o),c=e.getZ(o),l=s.get(`${a.toFixed(3)},${r.toFixed(3)},${c.toFixed(3)}`),u=Math.hypot(l[0],l[1],l[2])||1,f=t(a,r,c);e.setXYZ(o,a+l[0]/u*f,r+l[1]/u*f,c+l[2]/u*f)}return i.computeVertexNormals(),i}const Be={cone(i,t,e,n,s=0,o=.05){const a=t[0]-i[0],r=t[1]-i[1],c=t[2]-i[2],l=1/(a*a+r*r+c*c||1e-9);return{bone:s,k:o,d(u,f,h){const d=u-i[0],g=f-i[1],v=h-i[2];let p=(d*a+g*r+v*c)*l;p=p<0?0:p>1?1:p;const m=d-a*p,M=g-r*p,y=v-c*p;return Math.sqrt(m*m+M*M+y*y)-(e+(n-e)*p)}}},ellipsoid(i,t,e=0,n=.05,s=!1,o=0){const a=Math.cos(-o),r=Math.sin(-o);return{bone:e,k:n,sub:s,d(c,l,u){const f=c-i[0];let h=l-i[1],d=u-i[2];if(o){const p=h*a-d*r;d=h*r+d*a,h=p}const g=Math.hypot(f/t[0],h/t[1],d/t[2]),v=Math.hypot(f/(t[0]*t[0]),h/(t[1]*t[1]),d/(t[2]*t[2]));return v<1e-6?-Math.min(t[0],t[1],t[2]):g*(g-1)/v}}},box(i,t,e=.02,n=0,s=.03,o=!1){return{bone:n,k:s,sub:o,d(a,r,c){const l=Math.abs(a-i[0])-t[0]+e,u=Math.abs(r-i[1])-t[1]+e,f=Math.abs(c-i[2])-t[2]+e;return Math.hypot(Math.max(l,0),Math.max(u,0),Math.max(f,0))+Math.min(Math.max(l,u,f),0)-e}}},fn(i,t=0,e=.03,n=!1){return{bone:t,k:e,sub:n,d:i}}};function fa(i,t,e,n){let s=1e9;for(let o=0;o<i.length;o++){const a=i[o];let r=a.d(t,e,n);const c=a.k;if(a.sub){r=-r;const l=Math.max(c-Math.abs(s-r),0)/c;s=Math.max(s,r)+l*l*c*.25}else{const l=Math.max(c-Math.abs(s-r),0)/c;s=Math.min(s,r)-l*l*c*.25}}return s}function Gc(i,t,e,n,{detail:s=null,bones:o=0,soft:a=.09,color:r=null}={}){const c=Math.ceil((e[0]-t[0])/n)+1,l=Math.ceil((e[1]-t[1])/n)+1,u=Math.ceil((e[2]-t[2])/n)+1,f=new Float32Array(c*l*u).fill(1),h=(b,S,_)=>b+c*(S+l*_),d=s?(b,S,_)=>fa(i,b,S,_)+s(b,S,_):(b,S,_)=>fa(i,b,S,_),g=5,v=n*g*.9+.03;for(let b=0;b<u;b+=g)for(let S=0;S<l;S+=g)for(let _=0;_<c;_+=g){const C=fa(i,t[0]+(_+g/2)*n,t[1]+(S+g/2)*n,t[2]+(b+g/2)*n),O=Math.abs(C)>v*1.6;for(let U=b;U<Math.min(b+g,u);U++)for(let z=S;z<Math.min(S+g,l);z++)for(let J=_;J<Math.min(_+g,c);J++)f[h(J,z,U)]=O?C:d(t[0]+J*n,t[1]+z*n,t[2]+U*n)}const p=new Int32Array(c*l*u).fill(-1),m=[],M=[];for(let b=0;b<u-1;b++)for(let S=0;S<l-1;S++)for(let _=0;_<c-1;_++){let C=0;for(let X=0;X<8;X++)f[h(_+(X&1),S+(X>>1&1),b+(X>>2))]<0&&(C|=1<<X);if(C===0||C===255)continue;let O=0,U=0,z=0,J=0;for(let X=0;X<8;X++)for(let K=0;K<3;K++){if(X&1<<K)continue;const q=X|1<<K;if((C>>X&1)===(C>>q&1))continue;const rt=f[h(_+(X&1),S+(X>>1&1),b+(X>>2))],gt=f[h(_+(q&1),S+(q>>1&1),b+(q>>2))],D=rt/(rt-gt);O+=(X&1)+(K===0?D:0),U+=(X>>1&1)+(K===1?D:0),z+=(X>>2)+(K===2?D:0),J++}p[h(_,S,b)]=m.length/3,m.push(t[0]+(_+O/J)*n,t[1]+(S+U/J)*n,t[2]+(b+z/J)*n)}const y=(b,S,_,C,O)=>{b<0||S<0||_<0||C<0||(O?M.push(b,_,S,b,C,_):M.push(b,S,_,b,_,C))};for(let b=1;b<u-1;b++)for(let S=1;S<l-1;S++)for(let _=1;_<c-1;_++){const C=f[h(_,S,b)]<0;C!==f[h(_+1,S,b)]<0&&y(p[h(_,S-1,b-1)],p[h(_,S,b-1)],p[h(_,S,b)],p[h(_,S-1,b)],!C),C!==f[h(_,S+1,b)]<0&&y(p[h(_-1,S,b-1)],p[h(_-1,S,b)],p[h(_,S,b)],p[h(_,S,b-1)],!C),C!==f[h(_,S,b+1)]<0&&y(p[h(_-1,S-1,b)],p[h(_,S-1,b)],p[h(_,S,b)],p[h(_-1,S,b)],!C)}const x=m.length/3,A=new Float32Array(x*3),T=n*.35;for(let b=0;b<x;b++){const S=m[b*3],_=m[b*3+1],C=m[b*3+2],O=d(S+T,_,C)-d(S-T,_,C),U=d(S,_+T,C)-d(S,_-T,C),z=d(S,_,C+T)-d(S,_,C-T),J=Math.hypot(O,U,z)||1;A[b*3]=O/J,A[b*3+1]=U/J,A[b*3+2]=z/J}const R=new ye;if(R.setAttribute("position",new se(m,3)),R.setAttribute("normal",new ae(A,3)),R.setAttribute("uv",new ae(new Float32Array(x*2),2)),r){const b=new Float32Array(x*3);for(let S=0;S<x;S++){const _=r(m[S*3],m[S*3+1],m[S*3+2],A[S*3],A[S*3+1],A[S*3+2]);b[S*3]=_[0],b[S*3+1]=_[1],b[S*3+2]=_[2]}R.setAttribute("color",new ae(b,3))}if(R.setIndex(M),o){const b=new Uint16Array(x*4),S=new Float32Array(x*4),_=new Float32Array(o);for(let C=0;C<x;C++){_.fill(0);let O=1e9;const U=m[C*3],z=m[C*3+1],J=m[C*3+2],X=i.map(rt=>rt.sub?1e9:rt.d(U,z,J));for(const rt of X)rt<O&&(O=rt);for(let rt=0;rt<i.length;rt++){if(i[rt].sub)continue;const gt=Math.max(0,1-(X[rt]-O)/a);_[i[rt].bone]=Math.max(_[i[rt].bone],gt*gt)}let K=0;const q=[];for(let rt=0;rt<4;rt++){let gt=-1;for(let D=0;D<o;D++)!q.includes(D)&&_[D]>0&&(gt<0||_[D]>_[gt])&&(gt=D);if(gt<0)break;q.push(gt),K+=_[gt]}for(let rt=0;rt<q.length;rt++)b[C*4+rt]=q[rt],S[C*4+rt]=_[q[rt]]/K}R.setAttribute("skinIndex",new ae(b,4)),R.setAttribute("skinWeight",new ae(S,4))}return R.computeBoundingSphere(),R.computeBoundingBox(),R}const{SPAWN_POS:Es,CABIN_POS:Ie,PORTAL_POS:Yn,LANDMARKS:_a}=Lt,mr=440,gr=220;function bo(i,t,e,n,s,o){const a=s-e,r=o-n,c=Pi(((i-e)*a+(t-n)*r)/(a*a+r*r||1),0,1);return Math.hypot(i-e-a*c,t-n-r*c)}const dv=[[[0,22],[-14,25],[-34,22]],[[0,22],[16,23],[38,18]],[[0,-8],[-22,-4],[-40,-14],[-58,-18]],[[0,-8],[24,-10],[44,-20],[62,-26]],[[0,-34],[-10,-50],[-24,-64]],[[0,-34],[14,-56],[32,-78]],[[-34,22],[-62,34],[-92,54]],[[38,18],[64,38],[88,64]],[[-24,-64],[-56,-72],[-86,-88]],[[62,-26],[82,-56],[94,-92]]];function Fu(i,t){let e=1e9;for(const n of dv)for(let s=0;s<n.length-1;s++)e=Math.min(e,bo(i,t,n[s][0],n[s][1],n[s+1][0],n[s+1][1]));return e}const pv=_a.map(i=>Pi(Gs(i.x*.022+3.1,i.z*.022-1.7,3,2,.5,101)*2.1*.55,-.35,1.35));function Tn(i,t){let e=Gs(i*.02,t*.02,4,2.05,.5,101)*2.85;e+=_c(i*.036+7.2,t*.036-4.1,2,2.1,.5,404)*.9-.35,e=Bn(e,0,1-Ae(6,16,Math.hypot(i-Es.x,t-Es.z))),e=Bn(e,0,1-Ae(7.5,15.5,Math.hypot(i-Ie.x,t-Ie.z)));const n=Math.hypot(i-Yn.x,t-Yn.z);e=Bn(e,0,1-Ae(10.5,22,n)),e=Bn(e,0,1-Ae(3,7.5,bo(i,t,Es.x,Es.z+2,Ie.x,Ie.z+3))),e=Bn(e,0,1-Ae(2.6,7,bo(i,t,Ie.x,Ie.z-3.5,Yn.x,Yn.z+6)));for(let a=0;a<_a.length;a++){const r=_a[a],c=Math.hypot(i-r.x,t-r.z);c<13&&(e=Bn(e,pv[a],1-Ae(6,12.5,c)))}const s=Gs(i*.035+11.4,t*.035-8.2,2,2,.5,888)*6,o=Math.max(Math.abs(i),Math.abs(t))+s*.5;if(o>108){const a=Ae(108,139,o);e+=a*a*21*(.72+.58*_c(i*.055,t*.055,3,2,.5,909))}return Math.abs(i-Ie.x)<3.55&&t>Ie.z-3.05&&t<Ie.z+5.75&&(e=Math.max(e,.06*(1-Ae(Ie.z+5.15,Ie.z+5.75,t)))),n<7.8&&(e=Math.max(e,.08*(1-Ae(7.1,7.8,n)))),e}function Ou(i,t){const e=Tn(i,t),n=Math.hypot(i,t);if(n<140)return e;const s=Ae(140,215,n);return e+s*(16+34*_c(i*.014+3,t*.014,4,2.1,.5,77))}function mv(){const i=gr+1,t=new dn(mr,mr,gr,gr);t.rotateX(-Math.PI/2);const e=t.attributes.position,n=new Float32Array(i*i*4);for(let d=0;d<e.count;d++){const g=Ou(e.getX(d),e.getZ(d));e.setY(d,g),n[d*4]=g,n[d*4+3]=1}t.computeVertexNormals();const s=new Uint16Array(i*i*4);for(let d=0;d<s.length;d++)s[d]=pf.toHalfFloat(n[d]);const o=new Hs(s,i,i,fn,vi);o.magFilter=o.minFilter=en,o.needsUpdate=!0;const a=512,r=Lt.WORLD_SIZE,c=new Uint8Array(a*a*4);for(let d=0;d<a;d++)for(let g=0;g<a;g++){const v=((g+.5)/a-.5)*r,p=((d+.5)/a-.5)*r,m=Gs(v*.22,p*.22,2,2,.5,611)*1.3,M=Math.min(bo(v,p,Es.x,Es.z+2,Ie.x,Ie.z+4),bo(v,p,Ie.x,Ie.z-3.5,Yn.x,Yn.z+5.5));let y=1-Ae(.9,2.7,M+m);y=Math.max(y,(1-Ae(.4,1.7,Fu(v,p)+m*.9))*.85);let x=1-Ae(6.5,11,Math.hypot(v-Yn.x,p-Yn.z)+m);for(const _ of _a)x=Math.max(x,(1-Ae(2,6,Math.hypot(v-_.x,p-_.z)+m))*.85);const A=Math.abs(v-Ie.x)<3.9&&p>Ie.z-3.4&&p<Ie.z+5.6,T=1-Ae(4.5,8,Math.hypot((v-Ie.x)*.9,p-Ie.z-1)+m),R=Ae(-.12,.42,Gs(v*.055,p*.055,3,2,.5,512));let b=(1-y)*(1-x*.9)*(1-T*.8)*(.45+.55*R);A&&(b=0);const S=(d*a+g)*4;c[S]=Pi(Math.max(y,T*.6),0,1)*255,c[S+1]=Pi(x,0,1)*255,c[S+2]=Pi(R,0,1)*255,c[S+3]=Pi(b,0,1)*255}const l=new Hs(c,a,a);l.magFilter=l.minFilter=en,l.needsUpdate=!0;const u=Uu(),f=new Li({roughness:1,metalness:0});f.customProgramCacheKey=()=>"ecos-ground",f.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTime:Ce.uTime,uCorruption:Ce.uCorruption,tMask:{value:l},tA:{value:u.litter.map},tAn:{value:u.litter.normalMap},tB:{value:u.moss.map},tBn:{value:u.moss.normalMap},tC:{value:u.mud.map},tCn:{value:u.mud.normalMap},tD:{value:u.rock.map},tDn:{value:u.rock.normalMap}}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vG; varying vec3 vGn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG = position; vGn = normal;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vG; varying vec3 vGn;
        uniform float uTime; uniform float uCorruption; uniform sampler2D tMask;
        uniform sampler2D tA; uniform sampler2D tAn; uniform sampler2D tB; uniform sampler2D tBn;
        uniform sampler2D tC; uniform sampler2D tCn; uniform sampler2D tD; uniform sampler2D tDn;
        float gh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float gn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(gh(i), gh(i + vec2(1, 0)), f.x), mix(gh(i + vec2(0, 1)), gh(i + vec2(1, 1)), f.x), f.y); }
        vec4 gAlb; vec3 gNor; float gCrack;`).replace("#include <map_fragment>",`{
          vec2 p = vG.xz;
          vec4 m = texture2D(tMask, p / ${r.toFixed(1)} + 0.5);
          float slope = 1.0 - normalize(vGn).y;
          float broad = gn(p * 0.045) * 0.6 + gn(p * 0.21) * 0.4;
          // Two rotated scales cross-faded by noise hide the tiling
          vec2 u1 = p * 0.36, u2 = mat2(0.76, 0.65, -0.65, 0.76) * p * 0.27 + 7.3;
          float mixer = smoothstep(0.38, 0.62, gn(p * 0.35 + 9.0));
          vec4 a = mix(texture2D(tA, u1), texture2D(tA, u2), mixer);
          vec4 an = mix(texture2D(tAn, u1), texture2D(tAn, u2), mixer);
          vec4 b = texture2D(tB, u2 * 1.25), bn = texture2D(tBn, u2 * 1.25);
          vec4 c = texture2D(tC, u1 * 0.95), cn = texture2D(tCn, u1 * 0.95);
          vec4 d = texture2D(tD, u2 * 0.75), dn = texture2D(tDn, u2 * 0.75);
          // Height-aware blending: needles fill hollows, stones poke through
          vec4 w = vec4(1.0, smoothstep(0.25, 0.85, m.b * 0.8 + broad * 0.5) * (1.0 - m.r), 0.0, 0.0);
          w.z = m.r * 1.5; w.w = smoothstep(0.16, 0.42, slope + (broad - 0.5) * 0.2) * 1.8 + m.g * 0.35;
          vec4 hts = vec4(an.a, bn.a, cn.a, dn.a) + w * 1.1 - step(w, vec4(0.01)) * 9.0;
          float top = max(max(hts.x, hts.y), max(hts.z, hts.w)) - 0.22;
          w = max(hts - top, 0.0); w /= (w.x + w.y + w.z + w.w);
          gAlb = a * w.x + b * w.y + c * w.z + d * w.w;
          gNor = (an * w.x + bn * w.y + cn * w.z + dn * w.w).xyz * 2.0 - 1.0;
          gAlb.rgb *= 0.62 + 0.75 * broad;
          float ash = m.g * smoothstep(0.35, 0.75, gn(p * 0.8) * 0.5 + broad * 0.6);
          gAlb.rgb = mix(gAlb.rgb, vec3(0.085, 0.082, 0.080) * (0.6 + broad), ash * 0.6);
          // Standing water in the lowest hollows
          float wet = smoothstep(0.50, 0.18, (an.a + cn.a) * 0.5) * smoothstep(-0.05, -0.7, vG.y) ;
          gAlb.rgb *= 1.0 - wet * 0.5; gAlb.a = mix(gAlb.a, 0.10, wet);
          diffuseColor.rgb = gAlb.rgb;

          float corr = clamp(uCorruption, 0.0, 1.0); gCrack = 0.0;
          if (corr > 0.16) {
            vec2 q = p + vec2(gn(p * 0.9), gn(p * 0.9 + 31.0)) * 1.4;
            float r1 = abs(gn(q * 0.16) - 0.5), r2 = abs(gn(q * 0.42 + 5.0) - 0.5);
            float dp = length(p - vec2(${Yn.x.toFixed(1)}, ${Yn.z.toFixed(1)}));
            float reach = smoothstep(24.0 + corr * 130.0, 0.0, dp) * smoothstep(0.18, 0.8, corr);
            float wd = 0.006 + 0.020 * corr;
            float line = smoothstep(wd, 0.0, r1) + 0.55 * smoothstep(wd * 0.8, 0.0, r2) * smoothstep(0.12, 0.0, r1);
            float glow = smoothstep(wd * 6.0, 0.0, r1);
            gCrack = (line * 1.9 + glow * 0.10) * reach * (0.75 + 0.25 * sin(uTime * 2.0 - dp * 0.2));
            diffuseColor.rgb *= 1.0 - clamp(glow * reach, 0.0, 0.85);
          }
        }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gAlb.a;").replace("#include <normal_fragment_maps>",`{
          vec3 N = normalize(vGn);
          vec3 T = normalize(vec3(1.0, 0.0, 0.0) - N * N.x), B = cross(T, N);
          vec3 wn = normalize(T * gNor.x + B * gNor.y + N * max(gNor.z, 0.2));
          normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += mix(vec3(1.6, 0.42, 0.05), vec3(1.7, 0.12, 0.10), smoothstep(0.6, 1.0, uCorruption)) * gCrack;`)};const h=new we(t,f);return h.receiveShadow=!0,h.matrixAutoUpdate=!1,{mesh:h,heightTex:o,maskTex:l,maskSpan:r,size:mr}}function gv(i){const t=new Ke({side:un,depthWrite:!1,fog:!1,uniforms:{uTime:Ce.uTime,uCorruption:Ce.uCorruption,uFog:{value:i.color}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,fragmentShader:`
      varying vec3 vDir;
      uniform float uTime; uniform float uCorruption; uniform vec3 uFog;
      ${Hc}
      float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float h3(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
      float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * n2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= 0.5; } return v; }

      void main() {
        vec3 d = normalize(vDir);
        float c = clamp(uCorruption, 0.0, 1.0);
        float up = max(d.y, 0.0);
        float hell = smoothstep(0.25, 0.7, c), last = smoothstep(0.8, 1.0, c);
        float md = dot(d, MOON_DIR);

        vec3 zen = mix(mix(vec3(0.0035, 0.0070, 0.0165), vec3(0.016, 0.0070, 0.0060), hell), vec3(0.010, 0.002, 0.007), last);
        vec3 mid = mix(mix(vec3(0.0110, 0.0205, 0.0400), vec3(0.060, 0.0200, 0.0120), hell), vec3(0.050, 0.006, 0.012), last);
        vec3 col = mix(mid, zen, pow(up, 0.55));

        // Stars, sparse and varied
        vec2 sp = d.xz / (up + 0.35) * 70.0;
        vec2 si = floor(sp); float sr = h2(si);
        vec2 so = vec2(h2(si + 3.1), h2(si + 7.7)) * 0.6 + 0.2;
        float star = smoothstep(0.10, 0.0, length(fract(sp) - so)) * step(0.90, sr);
        star *= pow(fract(sr * 91.7), 5.0) * (0.7 + 0.3 * sin(uTime * (1.0 + sr * 3.0) + sr * 40.0));
        col += vec3(0.85, 0.92, 1.0) * star * 0.8 * smoothstep(0.06, 0.4, up) * (1.0 - hell * 0.7);

        // Moon disc
        vec3 R = normalize(cross(vec3(0, 1, 0), MOON_DIR)), U = cross(MOON_DIR, R);
        vec2 m = vec2(dot(d, R), dot(d, U)) / 0.062;
        float mr = length(m);
        float disc = smoothstep(1.0, 0.975, mr) * step(0.0, md);
        float z = sqrt(max(1.0 - mr * mr, 0.0));
        float mare = fbm(m * 1.5 + 4.0) * 0.7 + fbm(m * 5.0) * 0.3;
        float rays = 0.0;
        for (int i = 0; i < 9; i++) {
          vec2 cc = vec2(h2(vec2(i, 1.0)), h2(vec2(i, 2.0))) * 1.5 - 0.75;
          float cr = 0.05 + 0.12 * h2(vec2(i, 5.0)), cd = length(m - cc);
          rays += smoothstep(cr, cr * 0.8, cd) * smoothstep(cr * 0.5, cr * 0.95, cd) * 0.24 - smoothstep(cr * 0.85, 0.0, cd) * 0.10;
        }
        vec3 surf = mix(vec3(0.30, 0.36, 0.45), vec3(0.88, 0.94, 1.0), smoothstep(0.34, 0.62, mare)) + rays;
        surf *= mix(0.55, 1.0, pow(z, 0.45));
        // Eclipse creeps across the disc
        float ecl = smoothstep(0.22, 0.85, c);
        float shade = smoothstep(1.02, 0.94, length(m - vec2(2.2, 0.8) * (1.0 - ecl)));
        surf = mix(surf, vec3(0.10, 0.010, 0.006) * (0.4 + mare), shade * smoothstep(0.1, 0.25, c));
        vec3 glowCol = mix(vec3(0.42, 0.56, 0.86), vec3(1.0, 0.24, 0.07), ecl);

        // Two cloud decks sharing one lighting model
        vec2 q = d.xz / (up + 0.14);
        vec2 wind = vec2(uTime * 0.0065, uTime * 0.0030);
        float warp = fbm(q * 0.9 + wind);
        float dn = fbm(q * 1.25 + warp * 0.9 + wind * 1.6);
        float dl = fbm((q + MOON_DIR.xz * 0.18) * 1.25 + warp * 0.9 + wind * 1.6);
        float cov = mix(0.50, 0.40, c);
        float cloud = smoothstep(cov, cov + 0.30, dn);
        float thin = 1.0 - smoothstep(cov, cov + 0.42, dl);
        float near = exp(-max(1.0 - md, 0.0) * 13.0);
        vec3 lit = glowCol * (0.030 + 0.55 * near) * (0.22 + 0.95 * thin);
        vec3 body = mix(vec3(0.0055, 0.0085, 0.0145), vec3(0.018, 0.0050, 0.0045), hell) + lit;

        col += surf * disc * mix(1.55, 1.7, ecl);
        float halo = exp(-max(mr - 1.0, 0.0) * 0.75) * 0.20 + exp(-max(mr - 1.0, 0.0) * 0.16) * 0.050;
        col += glowCol * halo * (1.0 - disc) * step(0.0, md);
        // Burning corona once totality nears
        float an = atan(m.y, m.x);
        float cor = exp(-abs(mr - 1.02) * 7.0) * (0.6 + 0.8 * n2(vec2(an * 3.0, uTime * 0.25)));
        col += vec3(1.8, 0.42, 0.10) * cor * ecl;
        col = mix(col, body, cloud * 0.90 * smoothstep(0.0, 0.10, up));

        // Vertical wound tearing the zenith open in the final phases
        float tear = abs(d.x + (fbm(vec2(d.y * 7.0, 2.0)) - 0.5) * 0.22);
        float rift = smoothstep(0.55, 1.0, c) * smoothstep(0.22, 0.75, up);
        col += vec3(1.5, 0.22, 0.08) * rift * (exp(-tear * 90.0) * 1.6 + exp(-tear * 14.0) * 0.16);

        // Dissolve into the exact fog colour at the horizon
        float haze = exp(-up * 9.5);
        col = mix(col, fogTint(d, uFog), haze);
        gl_FragColor = vec4(max(col, 0.0), 1.0);
      }`}),e=new we(new gi(100,32,20),t);return e.frustumCulled=!1,e.renderOrder=-10,e}function m0(i,t,e,n,s,o,a,r){const c=t+n/2,l=e+s-2,u=(d,g,v,p,m,M)=>{const y=Math.max(5,Math.round(p/2.1));let x=d,A=g,T=v;const R=(o()-.5)*.01-Math.sign(Math.cos(v))*.004,b=[];for(let S=0;S<=y;S++)b.push([x,A,T,S/y]),T+=R+(o()-.5)*.03,x+=Math.cos(T)*(p/y),A+=Math.sin(T)*(p/y);i.strokeStyle="#3a2a1c",i.lineWidth=Math.max(1.2,m*.16),i.beginPath(),b.forEach(([S,_],C)=>i[C?"lineTo":"moveTo"](S,_)),i.stroke(),i.lineWidth=1.35;for(const[S,_,C,O]of b)for(let U=0;U<3;U++)if(!(o()>a))for(const z of[-1,1]){const[J,X,K]=r[Math.floor(o()*r.length)],q=M*(.55+O*.55)*(.72+o()*.56);i.strokeStyle=`rgb(${J*q|0},${X*q|0},${K*q|0})`;const rt=C+z*(.35+o()*.62),gt=m*(.75+o()*.5)*(1-O*O*.55);i.beginPath(),i.moveTo(S,_),i.lineTo(S+Math.cos(rt)*gt,_+Math.sin(rt)*gt),i.stroke()}return b},f=u(c,l,-Math.PI/2,s*.95,17,.8),h=27;for(let d=s*.05;d<s*.92;d+=h*(.8+o()*.45)){const g=d/(s*.95),[v,p,m]=f[Math.min(f.length-1,Math.floor(g*f.length))];for(const M of[-1,1]){if(o()>a+.25)continue;const y=n*.52*Math.pow(1-g,.68)*(.55+.45*Math.min(1,g*5))*(.72+o()*.36);if(y<14)continue;const x=m+M*(.72+o()*.22),A=u(v,p,x,y,15,.85+o()*.3);for(let T=.28+o()*.1;T<.85;T+=.17+o()*.08){const[R,b,S]=A[Math.floor(T*A.length)],_=y*.36*(1-T*.6);_>16&&u(R,b,S+(o()<.5?-1:1)*(.6+o()*.25),_,12,.95+o()*.3)}}}}function vv(i,t,e,n,s,o){const a=t+n/2,r=34;for(let c=0;c<r;c++){const l=c/r,u=e+s-4-l*(s-14),f=n*.47*Math.sin(Math.min(1,l*1.9+.22)*Math.PI*.5)*Math.pow(1-l,.62);for(const h of[-1,1]){const d=78+o()*34+l*24;i.fillStyle=`rgb(${d*.66|0},${d|0},${d*.34|0})`;const g=11;for(let v=0;v<g;v++){const p=v/g,m=a+h*f*p,M=u-f*p*.3+p*p*5,y=7.5*(1-p*.75);i.beginPath(),i.ellipse(m,M-y*.4,2.8*(1-p*.4),y,h*.35,0,Math.PI*2),i.ellipse(m,M+y*.4,2.6*(1-p*.4),y*.8,-h*.35,0,Math.PI*2),i.fill()}}}i.strokeStyle="#46502a",i.lineWidth=3,i.beginPath(),i.moveTo(a,e+s),i.lineTo(a,e+12),i.stroke()}function xv(i){const e=document.createElement("canvas");e.width=1024*2,e.height=1024;const n=e.getContext("2d",{willReadFrequently:!0});n.lineCap="round";const s=Ye(90210);m0(n,0,0,640,1024,s,.74,[[62,88,60],[48,76,54],[80,100,62],[66,86,68]]),m0(n,660,0,500,1024,s,.55,[[70,78,50],[92,84,52],[54,66,44]]),vv(n,1200,0,460,1024,s);const a=n.createLinearGradient(1700,0,1024*2,0);a.addColorStop(0,"#2b211b"),a.addColorStop(.5,"#5a4a3f"),a.addColorStop(1,"#2b211b"),n.fillStyle=a,n.fillRect(1690,0,358,1024);for(let u=0;u<900;u++)n.fillStyle=s()<.6?"rgba(14,9,7,0.35)":"rgba(140,120,104,0.16)",n.fillRect(1690+s()*358,s()*1024,2+s()*5,10+s()*60);const c=n.getImageData(0,0,1024*2,1024).data;for(let u=0;u<c.length;u+=4)if(c[u+3]<8){const f=u/4%2048;c[u]=f<1190?38:58,c[u+1]=f<1190?54:84,c[u+2]=f<1190?34:30}const l=new Hs(c,1024*2,1024);return l.flipY=!0,l.colorSpace=Xe,l.generateMipmaps=!0,l.minFilter=$n,l.magFilter=en,l.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),l.needsUpdate=!0,l}const qi=2048,ri={bough:[0,640/qi],sparse:[660/qi,1160/qi],fern:[1200/qi,1660/qi],bark:[1700/qi,2040/qi]};function uo(i,t,e,n,s,o,a,r,c,l,u,f,h){const d=Math.cos(s),g=Math.sin(s),[v,p]=l,m=[];let M=0,y=0,x=o;for(let b=0;b<=u;b++){const S=b/u,_=r*.5*(.55+.45*Math.sin(Math.min(1,S*1.6)*Math.PI*.5));m.push([M,y,_,S]),x-=c/u,M+=Math.cos(x)*(a/u),y+=Math.sin(x)*(a/u)}const A=(b,S)=>{const[_,C,O]=b,U=S*O,z=Math.abs(S)*O*h;return[t+d*_-g*U,e+C-z,n+g*_+d*U]},T=(b,S)=>{const _=b[0],C=b[2],O=Math.hypot(_,C)||1,U=.55+S*.35,z=.75,J=Math.hypot(U,z);return[_/O*U/J,z/J,C/O*U/J]},R=h>0?[[-1,0],[0,1]]:[[-1,1]];for(let b=0;b<u;b++)for(const[S,_]of R){const C=[[m[b],S],[m[b],_],[m[b+1],_],[m[b],S],[m[b+1],_],[m[b+1],S]];for(const[O,U]of C){const z=A(O,U),J=T(z,O[3]);i.pos.push(...z),i.nor.push(...J),i.uv.push(v+(p-v)*(U*.5+.5),O[3]*.985+.004);const X=f*(.42+.58*O[3]);i.col.push(X,X,X)}}}function ya(i){const t=new ye;return t.setAttribute("position",new se(i.pos,3)),t.setAttribute("normal",new se(i.nor,3)),t.setAttribute("uv",new se(i.uv,2)),t.setAttribute("color",new se(i.col,3)),t}function g0(i,t){const e=Ye(i),{H:n,r0:s,crown:o,width:a,whorls:r,per:c,sparse:l}=t,u=[e()*.5-.25,e()*.5-.25],f=A=>{const T=A/n;return[u[0]*T*T*1.6,u[1]*T*T*1.6]},h=[],d=11;for(let A=0;A<=d;A++){const T=Math.pow(A/d,1.5),R=T*n-(A===0?.35:0),[b,S]=f(Math.max(0,R));h.push([b,R,S,s*Math.pow(1-T,.85)*(1+.5*Math.exp(-R*2.2))+.012])}const g=[xe(h,{sides:11,uRep:2,vLen:2.6,flare:.55,seed:i%7})],v=11;for(let A=0;A<v;A++){const T=.9+e()*(o+1.6),R=e()*Math.PI*2,[b,S]=f(T),_=.35+e()*1.5,C=Math.cos(R),O=Math.sin(R),U=.08+e()*.35;g.push(xe([[b,T,S,.036],[b+C*_*.5,T+.05-U*.2,S+O*_*.5,.022],[b+C*_+(e()-.5)*.2,T-U,S+O*_+(e()-.5)*.2,.006]],{sides:4,vLen:2}))}const p={pos:[],nor:[],uv:[],col:[]},m={pos:[],nor:[],uv:[],col:[]};for(let A=0;A<r;A++){const T=(A+e()*.6)/r,R=o+(n-o-.25)*Math.pow(T,.92),b=Math.pow(1-T,.78)*(.86+e()*.28)*(.55+.45*Math.min(1,T*6+.3)),S=Math.max(3,Math.round(c*(1-T*.45))),_=e()*Math.PI*2,[C,O]=f(R);for(let U=0;U<S;U++){if(l&&e()<.22)continue;const z=_+U/S*Math.PI*2+(e()-.5)*.5,J=Math.max(.35,a*b*(.78+e()*.4)),X=_e.lerp(-.05,.75,Math.pow(T,1.6))+(e()-.5)*.22,K=l||e()<.14?ri.sparse:ri.bough,q=J*(K===ri.bough?.7:.55)+.22,rt=.72+e()*.5;uo(p,C,R,O,z,X,J,q,.62+e()*.35,K,3,rt,.42),U%2===0&&uo(m,C,R,O,z,X,J*1.08,q*1.75,.7,K,2,rt,.4)}}uo(p,f(n-1)[0],n-1,f(n-1)[1],0,1.45,1.35,.55,.05,ri.sparse,2,1,.3),uo(p,f(n-1)[0],n-1,f(n-1)[1],1.6,1.45,1.35,.55,.05,ri.sparse,2,1,.3);const M=ya(p),y=xe(h.filter((A,T)=>T%3===0||T===d),{sides:5}).toNonIndexed(),x=y.attributes.uv;for(let A=0;A<x.count;A++)x.setXY(A,ri.bark[0]+.01+(ri.bark[1]-ri.bark[0]-.02)*(x.getX(A)%1.0001),.02+x.getY(A)*.12%.95);return{trunk:Gn(g),foliage:M,mid:Gn([ya(m),y]),H:n,width:a}}function _v(i){const t=Ye(i),e=[],n=(s,o,a,r,c)=>{const l=[[s[0],s[1],s[2],r]];let[u,f,h]=s,[d,g,v]=o;const p=c===0?8:5,m=[];for(let M=1;M<=p;M++){d+=(t()-.5)*(c?.55:.24),g+=(t()-.35)*(c?.35:.1),v+=(t()-.5)*(c?.55:.24);const y=Math.hypot(d,g,v);d/=y,g/=y,v/=y,u+=d*(a/p),f+=g*(a/p),h+=v*(a/p);const x=M/p;l.push([u,f,h,r*(1-x*.82)+.004]),c<3&&x>(c?.25:.38)&&t()<(c?.6:.95)&&m.push([[u,f,h],[d,g,v],x])}e.push(xe(l,{sides:c===0?10:c===1?6:4,uRep:c===0?2:1,vLen:2,flare:c===0?.8:0,seed:i}));for(const[M,y,x]of m){const A=t()*Math.PI*2,T=.75+t()*.6;n(M,[y[0]+Math.cos(A)*T,y[1]*.5+.18+t()*.3,y[2]+Math.sin(A)*T],a*(.44+t()*.2)*(1.15-x*.5),r*(1-x*.75)*.62,c+1)}};return n([0,-.3,0],[.06,1,.02],6.4,.3,0),Gn(e)}function yv(i){const t=Ye(i),e=t()*50,n=new Ao(1,4),s=Array.from({length:9},()=>[new k(t()-.5,t()*.8-.25,t()-.5).normalize(),.68+t()*.22]),o=n.attributes.position,a=new k;for(let r=0;r<o.count;r++){a.fromBufferAttribute(o,r);for(const[c,l]of s){const u=a.dot(c)-l;u>0&&a.addScaledVector(c,-u*.86)}o.setXYZ(r,a.x,a.y*.78,a.z)}return n.computeVertexNormals(),is(n,(r,c,l)=>Math.sin(r*5+e)*Math.sin(c*6+e)*Math.sin(l*5.5)*.045)}function Mv(i){const t=Ye(i),e=[];for(let s=0;s<=8;s++){const o=s/8;e.push([(o-.5)*6.2,Math.sin(o*3+i)*.05,Math.sin(o*2.2)*.22,.3-o*.11+(s===0?.1:0)])}const n=[xe(e,{sides:12,uRep:2,vLen:2.4,cap:!0})];for(let s=0;s<7;s++){const o=(t()-.3)*4.4,a=t()*Math.PI-.2,r=.3+t()*.8;n.push(xe([[o,0,.1,.06],[o+.1,Math.sin(a)*r*.6,Math.cos(a)*r*.6,.04],[o+.25,Math.sin(a)*r,Math.cos(a)*r,.012]],{sides:5,vLen:2}))}for(let s=0;s<9;s++){const o=s/9*Math.PI*2+t(),a=.6+t()*.5;n.push(xe([[-3,0,0,.11],[-3.25,Math.sin(o)*a*.6,Math.cos(o)*a*.6,.06],[-3.1-t()*.3,Math.sin(o)*a,Math.cos(o)*a,.012]],{sides:5,vLen:2}))}return Gn(n)}function da(i,{wind:t=!0,backlight:e=1,card:n=!1}={}){const s=new Li({map:i,vertexColors:!0,alphaTest:.42,side:Ue,roughness:.78,metalness:0});return s.alphaToCoverage=!0,s.customProgramCacheKey=()=>`foliage${t}${e}${n}`,s.onBeforeCompile=o=>{o.uniforms.uTime=Ce.uTime,o.uniforms.uWind=Ce.uWind,o.uniforms.uTexSize={value:new Ft(i.image.width,i.image.height)},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
${Nu}`).replace("#include <begin_vertex>",`#include <begin_vertex>
      ${t?`vec3 ip = instanceMatrix[3].xyz;
        float reachW = length(transformed.xz);
        vec2 wv = windAt(ip.xz + transformed.xz * 0.4);
        transformed.xz += wv * (0.010 * reachW + 0.0011 * transformed.y * transformed.y * 0.35);
        transformed.y += (wv.x + wv.y) * 0.014 * reachW;`:""}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uTexSize;`).replace("#include <alphatest_fragment>",`{ vec2 tx = vMapUv * uTexSize; float ml = max(0.0, 0.5 * log2(max(dot(dFdx(tx), dFdx(tx)), dot(dFdy(tx), dFdy(tx)))));
          diffuseColor.a = min(diffuseColor.a * (1.0 + ml * 0.13), 1.0); }
        #include <alphatest_fragment>`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        ${n?"normal = normalize(normalize(vViewPosition) * 0.80 + mat3(viewMatrix) * vec3(0.0, 0.22, 0.0) + normalize(vNormal) * 0.12);":"normal = normalize(vNormal);"}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
        { // Moonlight bleeding through the needles when looking toward the moon
          float thru = pow(max(dot(-geometryViewDir, directionalLights[0].direction), 0.0), 3.0);
          reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * (thru * ${(.24*e).toFixed(3)} + 0.02);
        }
        #endif`)},s}function Sv(i,t,e,n){const s=[256,512],o=new Hn(s[0],s[1],{colorSpace:Xe,generateMipmaps:!0,minFilter:$n,magFilter:en}),a=new Ea,r=t.width*1.12,c=new To(-r,r,t.H+.1,-.1,-20,20);a.add(new we(t.trunk,new xi({map:e})));const l=new xi({map:n,vertexColors:!0,alphaTest:.3,side:Ue});a.add(new we(t.foliage,l));const u=i.getClearColor(new Zt),f=i.getClearAlpha();i.setClearColor(1054479,0),i.setRenderTarget(o),i.clear(),i.render(a,c),i.setRenderTarget(null),i.setClearColor(u,f),o.texture.image={width:s[0],height:s[1]};const h={pos:[],nor:[],uv:[],col:[]};for(let d=0;d<3;d++){const g=d/3*Math.PI,v=Math.cos(g)*r,p=Math.sin(g)*r;for(const[m,M]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const y=(m*2-1)*v,x=(m*2-1)*p;h.pos.push(y,M*(t.H+.2)-.1,x);const A=Math.hypot(y,x)||1;h.nor.push(y/A*.6,.8,x/A*.6),h.uv.push(m,M),h.col.push(1,1,1)}}return{geo:ya(h),tex:o.texture}}const wv=30,bv=74;function Tv(i,t,e){const n=xv(i),s=cn("bark",{vertexColors:!1,normal:1.1}),o=[g0(11,{H:13.5,r0:.27,crown:2.3,width:2.9,whorls:25,per:6,sparse:!1}),g0(29,{H:17,r0:.31,crown:5.4,width:2.5,whorls:24,per:6,sparse:!0})],a=da(n),r=da(n,{wind:!1}),c=(x,A,T,R)=>{const b=new ui(x,A,T);return b.count=0,b.frustumCulled=!1,b.castShadow=R,b.receiveShadow=!0,b.instanceMatrix.setUsage(Ph),t.add(b),b},l=o.map((x,A)=>{const T=e.filter(C=>C.kind===A),R=Sv(i,x,s.map,n),b=T.length,S=C=>(C.instanceColor=new va(new Float32Array(b*3).fill(1),3),C),_=C=>(C.userData.lod="mid",C);return{list:T,trunk:c(x.trunk,s,b,!0),leaf:S(c(x.foliage,a,b,!0)),mid:S(_(c(x.mid,r,b,!0))),far:S(c(R.geo,da(R.tex,{wind:!1,backlight:.22,card:!0}),b,!1))}}),u=new ee,f=new Rn,h=new qe,d=new k,g=new k;for(const x of e)f.setFromEuler(h.set(x.leanX,x.rotY,x.leanZ)),x.matrix=new Float32Array(16),u.compose(d.set(x.x,x.y,x.z),f,g.set(x.scale,x.scale*x.tall,x.scale)).toArray(x.matrix);let v=1e9,p=1e9,m=e.length;function M(x,A){const T=x.count++;if(x.instanceMatrix.array.set(A.matrix,T*16),x.instanceColor){const R=x.instanceColor.array;R[T*3]=A.r,R[T*3+1]=A.g,R[T*3+2]=A.b}}function y(x,A,T=!1){if(!(!T&&Math.hypot(x-v,A-p)<2.5)){v=x,p=A;for(const R of l){R.trunk.count=R.leaf.count=R.mid.count=R.far.count=0;for(const b of R.list){if(b.index>=m&&!b.decor)continue;const S=Math.hypot(b.x-x,b.z-A);S<wv?(M(R.trunk,b),M(R.leaf,b)):S<bv?M(R.mid,b):M(R.far,b)}for(const b of[R.trunk,R.leaf,R.mid,R.far])b.instanceMatrix.clearUpdateRanges(),b.instanceMatrix.addUpdateRange(0,b.count*16),b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.clearUpdateRanges(),b.instanceColor.addUpdateRange(0,b.count*3),b.instanceColor.needsUpdate=!0)}}}return{atlas:n,update:y,setLimit(x){m=x,y(v===1e9?0:v,p===1e9?0:p,!0)}}}function vr(i,t,e,n,{cast:s=!0}={}){const o=new ui(t,e,n.length),a=new be;return n.forEach((r,c)=>{a.position.set(r.x,r.y,r.z),a.rotation.set(r.rx||0,r.rotY||0,r.rz||0),a.scale.set(r.sx??r.scale??1,r.sy??r.scale??1,r.sz??r.scale??1),a.updateMatrix(),o.setMatrixAt(c,a.matrix)}),o.castShadow=s,o.receiveShadow=!0,o.frustumCulled=!1,i.add(o),o}function v0(i,t,{geo:e,count:n,span:s,mat:o,key:a,minVeg:r,height:c,seed:l}){const u=Ye(l),f=new tv;for(const v of Object.keys(e.attributes))f.setAttribute(v,e.attributes[v]);e.index&&f.setIndex(e.index);const h=new Float32Array(n*4);for(let v=0;v<n;v++)h[v*4]=u()*s,h[v*4+1]=u()*s,h[v*4+2]=u()*Math.PI*2,h[v*4+3]=u();f.setAttribute("aInst",new va(h,4)),f.instanceCount=n;const d=o.onBeforeCompile;o.customProgramCacheKey=()=>`cover-${a}`,o.onBeforeCompile=v=>{d&&d(v),Object.assign(v.uniforms,{uTime:Ce.uTime,uWind:Ce.uWind,uViewer:Ce.uViewer,tHeight:{value:t.heightTex},tMask:{value:t.maskTex}}),v.vertexShader.includes("windAt")||(v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
${Nu}`)),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aInst; uniform vec3 uViewer; uniform sampler2D tHeight; uniform sampler2D tMask;
        varying float vTip; varying float vRnd;
        const float SPAN = ${s.toFixed(1)};
        vec2 cvBase; float cvScale; mat2 cvRot;
        float groundY(vec2 p) {
          const float N = ${t.heightTex.image.width.toFixed(1)};
          return texture2D(tHeight, (p / ${t.size.toFixed(1)} + 0.5) * ((N - 1.0) / N) + 0.5 / N).r;
        }
        void coverSetup() {
          cvBase = uViewer.xz + mod(aInst.xy - uViewer.xz, SPAN) - SPAN * 0.5;
          float veg = texture2D(tMask, cvBase / ${t.maskSpan.toFixed(1)} + 0.5).a;
          float edge = 1.0 - smoothstep(SPAN * 0.30, SPAN * 0.49, distance(cvBase, uViewer.xz));
          float keep = smoothstep(${r.toFixed(2)}, ${(r+.28).toFixed(2)}, veg - (aInst.w - 0.5) * 0.42);
          float y = groundY(cvBase);
          keep *= step(y, 6.0);
          cvScale = edge * keep * mix(0.55, 1.25, fract(aInst.w * 13.7)) * ${c.toFixed(2)};
          float c = cos(aInst.z), s = sin(aInst.z); cvRot = mat2(c, s, -s, c);
        }`).replace("#include <beginnormal_vertex>",`coverSetup();
vec3 objectNormal = normal;
objectNormal.xz = cvRot * objectNormal.xz;`).replace("#include <begin_vertex>",`vec3 transformed = position * cvScale;
        transformed.xz = cvRot * transformed.xz;
        vTip = clamp(position.y, 0.0, 1.0); vRnd = aInst.w;
        vec2 wv = windAt(cvBase);
        transformed.xz += wv * vTip * vTip * 0.085;
        // Bend away from the walker
        vec2 aw = cvBase - uViewer.xz; float al = length(aw);
        transformed.xz += aw / max(al, 0.05) * smoothstep(1.1, 0.2, al) * vTip * 0.32;
        transformed.xz += cvBase; transformed.y += groundY(cvBase) - 0.02;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying float vTip; varying float vRnd;`)};const g=new we(f,o);return g.frustumCulled=!1,g.receiveShadow=!0,i.add(g),{mesh:g,setFraction:v=>{f.instanceCount=Math.floor(n*v)}}}function Ev(i,t,e){const n=Ye(5),s=[],o=[],a=[];for(let d=0;d<7;d++){const g=n()*Math.PI*2,v=n()*.13,p=Math.cos(g)*v,m=Math.sin(g)*v,M=g+(n()-.5)*1.6,y=.55+n()*.45,x=.12+n()*.42,A=.013+n()*.01,T=Math.cos(M),R=Math.sin(M),b=s.length/3;for(const S of[0,.38,.72,1]){const _=x*S*S,C=A*(1-S*S*.95);for(const O of S===1?[0]:[-1,1])s.push(p+T*_-R*C*O,y*S,m+R*_+T*C*O),o.push(T*.35-R*O*.35,.86,R*.35+T*O*.35)}a.push(b,b+1,b+3,b,b+3,b+2,b+2,b+3,b+5,b+2,b+5,b+4,b+4,b+5,b+6)}const r=new ye;r.setAttribute("position",new se(s,3)),r.setAttribute("normal",new se(o,3)),r.setIndex(a);const c=new Li({roughness:.72,side:Ue});c.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`vec3 gc = mix(vec3(0.030, 0.042, 0.012), vec3(0.105, 0.112, 0.040), vTip);
         gc = mix(gc, vec3(0.170, 0.128, 0.062) * (0.4 + vTip), step(0.62, fract(vRnd * 7.7)) * 0.75);
         diffuseColor.rgb = gc * mix(0.30, 1.0, vTip);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)};const l=v0(i,t,{geo:r,count:14e3,span:40,mat:c,key:"grass",minVeg:.22,height:.44,seed:71}),u={pos:[],nor:[],uv:[],col:[]};for(let d=0;d<7;d++)uo(u,0,.02,0,d/7*Math.PI*2+n()*.6,1.05-n()*.3,1,.36,1.5,ri.fern,4,.8+n()*.4,.25);const f=da(e,{wind:!1}),h=v0(i,t,{geo:ya(u),count:620,span:58,mat:f,key:"fern",minVeg:.62,height:.92,seed:133});return{setQuality(d){l.setFraction(d),h.setFraction(Math.min(1,d*1.3))}}}function Av(){const i={masonry:[],rock:[],planks:[],wood:[],shingles:[],iron:[],bone:[],cloth:[],glow:[]};let t=0,e=0,n=0,s=0;const o={at(a,r,c,l=0){return t=a,e=r,n=c,s=l,o},add(a,r,c=0,l=0,u=0,f=0,h=0,d=0,g=1){return de(r,c,l,u,f,h,d,g),de(r,t,e,n,0,s,0),i[a].push(r),o},world(a,r){const c=Math.cos(s),l=Math.sin(s);return[t+a*c+r*l,n-a*l+r*c]},build(a){const r={masonry:cn("masonry",{triplanar:.42,space:"world",vertexColors:!0,normal:1}),rock:cn("rock",{triplanar:.4,space:"world",vertexColors:!0,normal:1.1}),planks:cn("planks",{vertexColors:!0,normal:1}),wood:cn("deadwood",{vertexColors:!0,normal:1}),shingles:cn("shingles",{vertexColors:!0,normal:1.1}),iron:cn("rust",{triplanar:1.6,space:"world",vertexColors:!0,metalness:.55}),bone:cn("bone",{triplanar:1.3,space:"world",vertexColors:!0}),cloth:cn("cloth",{triplanar:1.1,space:"world",vertexColors:!0,side:Ue}),glow:Rv()},c=[];for(const d of Object.keys(i)){if(!i[d].length)continue;const g=Gn(i[d]),v=new we(g,r[d]);v.receiveShadow=d!=="glow",v.matrixAutoUpdate=!1,v.name=`static-${d}`,a.add(v),d!=="glow"&&c.push(g.attributes.position.array)}let l=0;for(const d of c)l+=d.length;const u=new Float32Array(l);l=0;for(const d of c)u.set(d,l),l+=d.length;const f=new ye;f.setAttribute("position",new ae(u,3));const h=new we(f,new xi({side:Ue}));return h.castShadow=!0,h.frustumCulled=!1,h.visible=!1,a.add(h),{proxy:h}}};return o}function Rv(){const i=new xi({vertexColors:!0,toneMapped:!1});return i.customProgramCacheKey=()=>"flame",i.onBeforeCompile=t=>{t.uniforms.uTime=Ce.uTime,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vFl; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vFl = 0.82 + 0.18 * sin(uTime * 9.0 + position.x * 7.0 + position.z * 5.0) * sin(uTime * 5.3 + position.z * 3.0);
      transformed.xz += normal.xz * 0.004 * sin(uTime * 13.0 + position.y * 30.0);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vFl;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= vFl;`)},i}const zn=(i,t,e)=>new Zt(i,t,e);function As(i,t,e,n,s=.14,o=.022){const a=new pe(o*.85,o*1.15,s,8,1);i.add("bone",_t(a,16777215),t,e+s/2,n);const r=new gi(.013,6,6);r.scale(1,2.3,1),i.add("glow",_t(r,zn(9,3.6,.9)),t,e+s+.028,n)}function ho(i,t,e,n=.018,s=0){const o=[];for(let a=0;a<=8;a++){const r=a/8;o.push([t[0]+(e[0]-t[0])*r,t[1]+(e[1]-t[1])*r-Math.sin(r*Math.PI)*s,t[2]+(e[2]-t[2])*r,n])}i.add("cloth",_t(xe(o,{sides:5}),9403484))}function Ma(i,t,e,n,s,o=1){const a=Math.floor((e-n)/(.115*o));for(let r=0;r<a;r++){const c=new pn(.04*o,.011*o,5,8);c.scale(.7,1.35,1),i.add("iron",_t(c,10129288),t,e-r*.115*o,s,0,r%2*Math.PI*.5,0)}}let xr=null;function Rs(){return xr||(xr=Gc([Be.ellipsoid([0,.1,-.015],[.078,.082,.1],0,.02),Be.ellipsoid([0,.045,.055],[.056,.055,.05],0,.03),Be.box([0,-.005,.066],[.036,.03,.03],.012,0,.02),Be.cone([-.058,.055,.05],[-.062,.05,-.01],.012,.01,0,.015),Be.cone([.058,.055,.05],[.062,.05,-.01],.012,.01,0,.015),Be.ellipsoid([-.029,.068,.102],[.02,.018,.026],0,.01,!0),Be.ellipsoid([.029,.068,.102],[.02,.018,.026],0,.01,!0),Be.ellipsoid([0,.036,.108],[.01,.016,.02],0,.008,!0),Be.box([0,-.006,.1],[.03,.0022,.012],.001,0,.004,!0)],[-.1,-.06,-.14],[.1,.2,.13],.0165,{color:(i,t,e)=>{const n=Math.min(Math.hypot(Math.abs(i)-.029,t-.068),Math.hypot(i,t-.036)+.008),s=e>.05?_e.smoothstep(n,.01,.026)*.92+.08:1;return[s,s,s]}})),xr.clone()}function Cv(i,t,e,n,s){const o=Ye(4107);i.at(t,0,e);const a=(D,ct,pt,P)=>n.push({type:"box",minX:t+D,maxX:t+ct,minZ:e+pt,maxZ:e+P}),r=[10256227,9072728,10717808,8218194],c=D=>D[Math.floor(o()*D.length)],l=(D,ct,pt,P,lt,It)=>{const nt=[],Pt=()=>(o()-.5)*.022;for(let bt=0;bt<=5;bt++){const kt=bt/5;nt.push([D+(P-D)*kt+Pt(),ct+Pt(),pt+(lt-pt)*kt+Pt(),It*(1.04-kt*.08)])}i.add("wood",_t(xe(nt,{sides:10,uRep:1,vLen:1.7,cap:!0}),c(r)))},u=(D,ct,pt,P,lt,It,wt=0,nt=0,Pt=0,bt=16777215,kt="x",dt=.012)=>i.add("planks",_t(Qi(me(D,ct,pt,dt,3,Math.floor(o()*1e5)),.72,kt!=="x"),bt),P,lt,It,wt,nt,Pt),f=.158,h=.292,d=11;for(let D=0;D<d;D++){const ct=.17+D*h,pt=.34+o()*.1,P=ct+h*.5;if(ct>1.3&&ct<2.25?(l(-3.5-pt,ct,-3,-.72,-3,f),l(.72,ct,-3,3.5+pt,-3,f)):l(-3.5-pt,ct,-3,3.5+pt,-3,f),ct<2.36?(l(-3.5-pt,ct,3,-1.22,3,f),l(1.22,ct,3,3.5+pt,3,f)):l(-3.5-pt,ct,3,3.5+pt,3,f),D!==d-1)for(const lt of[-1,1])P>1.35&&P<2.2?(l(lt*3.5,P,-3-pt,lt*3.5,lt<0?-1.95:-.95,f),l(lt*3.5,P,lt<0?-.55:.35,lt*3.5,3+pt,f)):l(lt*3.5,P,-3-pt,lt*3.5,3+pt,f)}a(-3.68,3.68,-3.2,-2.82),a(-3.68,-3.32,-3.2,3.2),a(3.32,3.68,-3.2,3.2),a(-3.68,-1.22,2.82,3.2),a(1.22,3.68,2.82,3.2);const g=(D,ct,pt,P,lt,It)=>{const wt=Math.cos(It),nt=Math.sin(It),Pt=(bt,kt,dt,Tt,N=0,Y=.34,B=7165508)=>u(bt,kt,Y,D+dt*wt,ct+Tt,pt-dt*nt,0,It,N,B);Pt(P+.22,.09,0,lt/2+.03),Pt(P+.3,.08,0,-lt/2-.03,0,.42),Pt(.09,lt+.1,-P/2-.04,0),Pt(.09,lt+.1,P/2+.04,0),Pt(.035,lt,0,0,0,.05),Pt(P,.035,0,.02,0,.05)};g(0,1.78,-3,1.36,.92,0),g(-3.5,1.78,-1.25,1.36,.86,Math.PI/2),g(3.5,1.78,-.3,1.26,.86,Math.PI/2);for(const[D,ct]of[[-1,-1.25],[1,-.3]])u(.05,.17,1.75,D*3.7,1.62,ct,.16,0,0,12101780,"z"),u(.05,.15,1.7,D*3.72,1.96,ct,-.11,0,0,10522752,"z");for(let D=0;D<17;D++){const ct=-3.28+D*.41;u(.4,.09,6,ct,.018+o()*.006,0,0,0,(o()-.5)*.008,c([10323048,9270877,11572856]),"z",.008)}for(let D=0;D<9;D++)u(7.3+o()*.12,.09,.255,(o()-.5)*.08,.015+o()*.008,3.24+D*.262,0,(o()-.5)*.008,0,c([10524038,9142901,11774104]),"x",.012);u(2.8,.12,.42,0,-.06,5.74,0,.02,0,10129280);const v=new dn(2.7,1.8,22,14),p=v.attributes.position;for(let D=0;D<p.count;D++)p.setZ(D,.075+Math.abs(Math.sin(p.getX(D)*3+p.getY(D)*4))*.012);v.rotateX(-Math.PI/2),v.computeVertexNormals();const m=new Float32Array(p.count*3);for(let D=0;D<p.count;D++){const ct=Math.abs(p.getX(D))/1.35,pt=Math.abs(p.getZ(D))/.9,P=Math.max(ct,pt),lt=P>.84?[.3,.22,.13]:P>.72?[.05,.035,.03]:[.24,.035,.028];m.set(lt,D*3)}v.setAttribute("color",new ae(m,3)),i.add("cloth",v,.1,0,.62,0,.06,0);const M=.62,y=5.42,x=5.05;for(const D of[-1,1]){const ct=new dn(9.6,x,24,12),pt=ct.attributes.position,P=ct.attributes.uv;for(let bt=0;bt<pt.count;bt++){const kt=pt.getX(bt)/9.6,dt=.5-pt.getY(bt)/x;pt.setZ(bt,-Math.sin((kt+.5)*Math.PI)*.09*(.4+dt)+Math.sin(kt*23+dt*9)*.014+dt*12%1*0),P.setXY(bt,kt*4.2,(1-dt)*2.3)}const lt=ct.clone(),It=lt.index.array;for(let bt=0;bt<It.length;bt+=3)[It[bt],It[bt+1]]=[It[bt+1],It[bt]];lt.computeVertexNormals(),ct.computeVertexNormals();const wt=(bt,kt)=>(bt.rotateZ(0),bt.translate(0,-x/2,kt),bt.rotateX(-(Math.PI/2-M)),bt.rotateY(D*Math.PI/2),bt);i.add("shingles",_t(wt(ct,.06),16777215),D*0,y,1.05),i.add("planks",_t(wt(lt,-.04),9075304),0,y,1.05);const nt=D*Math.cos(M)*x,Pt=y-Math.sin(M)*x;u(.07,.17,9.6,nt,Pt,1.05,0,0,0,6969932,"z");for(const bt of[-3.78,5.88])u(x,.2,.06,D*Math.cos(M)*x/2,y-Math.sin(M)*x/2-.02,bt,0,0,-D*M,6969932);for(let bt=0;bt<8;bt++){const kt=-3.3+bt*1.24;Pv(i,[0,y-.14,kt],[nt*.99,Pt-.1,kt],.055,c(r))}}l(0,y-.08,-3.9,0,6,.11);for(const D of[-1,1])l(D*3.5,3.4,-3.9,D*3.5,5.7,.13);for(const D of[-3.02,3.02])for(let ct=0;ct<25;ct++){const pt=-3.66+ct*.305,P=Math.max(.1,y-.1-Math.abs(pt)*Math.tan(M)-3.2);P<.16||u(.285,P,.05,pt,3.2+P/2,D,0,0,(o()-.5)*.012,c([10128508,8747112,11246988]),"z",.008)}for(const D of[-1.4,1.2])l(-3.5,3.08,D,3.5,D,.12);for(const D of[-3.2,3.2])i.add("wood",_t(xe([[D,-.2,5.15,.14],[D+.03,1.2,5.15,.115],[D,2.85,5.15,.11]],{sides:9,vLen:1.7}),c(r))),i.add("wood",_t(ze([D,2.25,5.15],[D-Math.sign(D)*.6,2.82,5.15],.06,.055,7),c(r))),n.push({type:"cylinder",x:t+D,z:e+5.15,r:.17}),l(D,.92,3.1,D,5.15,.055),l(D,.5,3.1,D,5.15,.045),l(D,.92,5.15,D-Math.sign(D)*1.55,5.15,.055),i.add("wood",_t(ze([D-Math.sign(D)*1.55,0,5.15],[D-Math.sign(D)*1.55,1.02,5.15],.06,.055,7),c(r))),a(Math.min(D,D-Math.sign(D)*1.6)-.06,Math.max(D,D-Math.sign(D)*1.6)+.06,5.08,5.22),a(D-.08,D+.08,3.1,5.2);l(-3.7,2.94,5.15,3.7,5.15,.12);for(const D of[-1.24,1.24])u(.13,2.42,.4,D,1.21,3,0,0,0,7165508,"z");u(2.66,.15,.42,0,2.46,3,0,0,.012,7165508);const A=-1.18,T=3.18,R=(D,ct,pt,P=0)=>de(de(D,ct,pt,P),A,0,T,0,-1.98,.02);for(let D=0;D<5;D++)i.add("planks",_t(Qi(R(me(.215,2.22,.05,.012,2,D+60),.12+D*.222,1.16+(D===3?-.03:0)),.72,!0),c([9402982,8219482])));for(const D of[.42,1.85])i.add("iron",_t(R(new Ne(1,.07,.066),.55,D),9274752));i.add("iron",_t(R(new pn(.06,.011,6,14),.98,1.12,.05),11182746));const b=1.25,S=(D,ct,pt,P,lt,It,wt=0)=>i.add("masonry",_t(me(D,ct,pt,.06,5,Math.floor(o()*1e5)),16777215),P,lt,It,0,wt,0);S(.98,6.1,1.5,-4.08,3,b),S(1.14,.24,1.66,-4.08,6.1,b),S(.44,1.3,.34,-3.14,.65,b-.7),S(.44,1.3,.34,-3.14,.65,b+.7),S(.52,.3,1.82,-3.12,1.4,b),S(.4,1.5,1.1,-3.18,2.3,b),S(.95,.1,1.6,-3,.08,b),i.add("iron",_t(new Ne(.03,1.2,1.1),1184016),-3.33,.7,b),u(.44,.09,1.95,-3.06,1.6,b,0,0,0,8020816,"z");for(let D=0;D<4;D++)i.add("wood",_t(ze([-3.12+D*.03,.18+D%2*.07,b-.32+D*.05],[-2.98,.2+D%2*.08,b+.3-D*.05],.05,.045,7),2760988));for(let D=0;D<26;D++){const ct=new Ao(.018+o()*.03,0),pt=o();i.add("glow",_t(ct,zn(2.6*pt+.1,.5*pt+.02,.05*pt)),-3.08+(o()-.5)*.26,.15+o()*.07,b+(o()-.5)*.7)}a(-3.42,-2.72,b-.95,b+.95),a(-4.7,-3.5,b-.85,b+.85);for(const[D,ct]of[[-.65,.12],[-.52,.07],[.5,.16],[.63,.09]])As(i,-3,1.645,b+D,ct);i.add("bone",Rs(),-3.02,1.7,b-.02,-.1,Math.PI/2+.3,0,1.15);const _=-1.45;for(let D=0;D<4;D++)u(2.92,.055,.262,(o()-.5)*.04,.845,_-.4+D*.268,0,0,0,c([9269847,8086347,10190948]),"x",.01);for(const D of[-1.26,1.26]){for(const ct of[-.42,.42])u(.1,.82,.1,D,.42,_+ct,0,0,0,7033922,"z");u(.05,.1,.84,D,.72,_,0,0,0,7033922,"z")}a(-1.46,1.46,_-.56,_+.56),i.add("iron",_t(new pe(.075,.095,.07,14),11569754),1.18,.905,_-.25),i.add("iron",_t(new pe(.028,.055,.05,12),11569754),1.18,.965,_-.25);const C=new gi(.02,8,8);C.scale(1,2.2,1),i.add("glow",_t(C,zn(11,4.6,1.2)),1.18,1.03,_-.25),As(i,-1.28,.872,_-.32,.17,.028),As(i,-1.18,.872,_-.38,.08,.026),As(i,-1.33,.872,_-.2,.05,.03),[[5906200,.2],[2241594,.18],[4930076,.21]].forEach(([D,ct],pt)=>i.add("cloth",_t(me(ct,.035,.14,.004,1,pt+9),D),-.42+pt*.01,.89+pt*.037,_-.36,0,.3-pt*.28,0)),u(.98,.1,1.96,-2.72,.34,-1.88,0,0,0,7297350,"z"),u(.98,.72,.07,-2.72,.52,-2.82,0,0,0,7297350);for(const D of[-3.15,-2.29])for(const ct of[-2.8,-.96])u(.08,.5,.08,D,.27,ct,0,0,0,6244921,"z");const U=new dn(.98,1.86,18,30),z=U.attributes.position;for(let D=0;D<z.count;D++){const ct=z.getX(D),pt=z.getY(D),P=Math.exp(-((ct*2.4)**2)-((pt+.1)*1.3)**2)*.17;z.setZ(D,.12+P+Math.sin(ct*9+pt*5)*.013+Math.sin(pt*13-ct*4)*.011-(Math.abs(ct)>.46?.17:0))}U.rotateX(-Math.PI/2),U.computeVertexNormals(),i.add("cloth",_t(U,6051144),-2.72,.36,-1.88);const J=new gi(.2,14,10);J.scale(1.5,.42,.85),i.add("cloth",_t(J,9142898),-2.74,.52,-2.56,.12,.08,0),a(-3.32,-2.18,-2.9,-.88);const X=2.65,K=.6;for(let D=0;D<3;D++)u(.355,.055,1.8,X-.355+D*.36,.815,K,0,0,0,c([9269847,10190948]),"z",.01);for(const D of[-.44,.44])for(const ct of[-.8,.8])u(.09,.8,.09,X+D,.4,K+ct,0,0,0,7033922,"z");u(.86,.04,1.6,X,.26,K,0,0,0,8086347,"z"),a(X-.56,X+.56,K-.92,K+.92),Lv(i,X+.08,.28,K-.42,.42,.2,o);for(let D=0;D<5;D++)x0(i,X-.1+o()*.4,.28,K+.15+D*.13,.17+o()*.12,o);u(.05,.1,1.5,3.3,2.38,1.9,0,0,0,7033922,"z");for(let D=0;D<4;D++){const ct=1.35+D*.36;i.add("iron",_t(new pn(.02,.005,5,8,4.2),11577503),3.25,2.32,ct),D%2?Ma(i,3.22,2.28,1.45+D*.1,ct,.8):(i.add("wood",_t(ze([3.24,2.28,ct],[3.24,1.72,ct],.014,.016,6),8019784)),i.add("iron",_t(new Ne(.02,.16,.1),12235434),3.24,1.68,ct+.03,.1,0,0))}for(const[D,ct]of[[2.35,1.55],[2.35,2.05]]){u(1.5,.045,.26,D,ct,-2.7,0,0,0,8086347);for(let pt=0;pt<7;pt++)x0(i,D-.62+pt*.2+o()*.05,ct+.02,-2.7+(o()-.5)*.06,.12+o()*.16,o)}i.add("planks",_t(Qi(new pe(.19,.18,.05,14),1.4),9269847),1.95,.25,-.55,1.35,.4,0);for(let D=0;D<3;D++){const ct=D/3*6.283;i.add("wood",_t(ze([1.95+Math.cos(ct)*.11,.25+Math.sin(ct)*.11,-.55],[2.02+Math.cos(ct)*.19,.27+Math.sin(ct)*.17,-.12],.018,.014,6),8019784))}const q=1.95,rt=3.98;Ma(i,q,2.86,2.52,rt,.9),i.add("iron",_t(new pe(.02,.12,.09,8),9274752),q,2.44,rt),i.add("iron",_t(new pe(.105,.115,.03,8),9274752),q,2.12,rt);for(let D=0;D<4;D++){const ct=D/4*Math.PI*2+.4;i.add("iron",_t(new pe(.007,.007,.28,5),9274752),q+Math.cos(ct)*.092,2.27,rt+Math.sin(ct)*.092)}const gt=new gi(.038,10,10);gt.scale(1,1.9,1),i.add("glow",_t(gt,zn(16,6,1.3)),q,2.25,rt);for(let D=0;D<5;D++)for(let ct=0;ct<8-D;ct++){const pt=-3+ct*.185+D*.09;pt>-1.65||i.add("wood",_t(ze([pt,.15+D*.155,3.28],[pt+(o()-.5)*.03,.15+D*.155,3.7+o()*.12],.078+o()*.012,.075,8),c(r)))}a(-3.2,-1.6,3.2,3.85),Dv(i,2.85,.06,4.55),n.push({type:"cylinder",x:t+2.85,z:e+4.55,r:.36}),i.add("bone",Rs(),0,2.74,3.24,.25,0,0,1.7);for(const D of[-1,1]){const ct=pt=>i.add("bone",_t(xe(pt.map(([P,lt,It,wt])=>[D*P,lt,It,wt]),{sides:6}),13154458));ct([[.07,2.98,3.2,.022],[.24,3.1,3.24,.02],[.42,3.32,3.3,.014],[.46,3.58,3.3,.005]]),ct([[.24,3.1,3.24,.016],[.22,3.3,3.34,.004]]),ct([[.36,3.24,3.28,.014],[.58,3.34,3.36,.004]])}for(const[D,ct]of[[-.85,.5],[-.62,.36],[.78,.55]]){ho(i,[D,2.86,5.15],[D,2.86-ct,5.15],.006);for(let pt=0;pt<3;pt++)i.add("bone",_t(ze([D-.05,2.86-ct-pt*.05,5.15],[D+.05,2.88-ct-pt*.05,5.16],.008,.006,5),14208176))}i.add("wood",_t(xe([[3.9,-.15,7,.42],[3.9,.12,7,.33],[3.9,.46,7,.31]],{sides:13,uRep:2,vLen:1.7,flare:.3,cap:!0}),9072728)),i.add("wood",_t(ze([3.98,.48,7.02],[4.42,1.08,7.18],.017,.021,6),10123866)),i.add("iron",_t(me(.05,.19,.11,.01,1,3),12630192),3.95,.5,7,0,.3,.6),n.push({type:"cylinder",x:t+3.9,z:e+7,r:.45});for(let D=0;D<9;D++)for(const ct of[-1,1]){const pt=ct*(3.4+Math.sin(D*.9+ct)*.35),P=9+D*1.75,lt=.95+o()*.3,It=(o()-.5)*.45;if(!(o()<.18)&&(i.add("wood",_t(xe([[pt,-.2,P,.062],[pt+It*.4,lt*.5,P,.055],[pt+It,lt,P+(o()-.5)*.15,.045]],{sides:7,vLen:1.7,cap:!0}),c(r))),D<8&&o()<.7)){const wt=o()<.3?-.55:0;i.add("wood",_t(ze([pt,.72,P],[ct*(3.4+Math.sin((D+1)*.9+ct)*.35),.74+wt,P+1.8],.036,.03,6),c(r)))}}return s.add(Iv(t,e)),{tableZ:_,benchX:X,benchZ:K,lantern:new k(t+q,2.2,e+rt+.12),lamp:new k(t+.75,1.72,e+_+.35),hearth:new k(t-2.65,.55,e+b)}}function Pv(i,t,e,n,s){i.add("wood",_t(ze(t,e,n,n*.92,6),s))}function x0(i,t,e,n,s,o){const a=.028+o()*.022,r=[new Ft(0,0),new Ft(a,0),new Ft(a,s*.6),new Ft(a*.35,s*.78),new Ft(a*.35,s),new Ft(0,s)],c=[3951158,4863008,3029570,5722175][Math.floor(o()*4)];i.add("iron",_t(new ns(r,9),c),t,e,n)}function Lv(i,t,e,n,s,o,a){const r=(c,l,u,f,h,d,g)=>i.add("planks",_t(Qi(me(c,l,u,.008,2,Math.floor(a()*1e5)),.9,g),10521200),t+f,e+h,n+d);for(const c of[-1,1])r(s,o*.46,.02,0,o*.25,c*s/2,!1),r(s,o*.46,.02,0,o*.77,c*s/2,!1),r(.02,o*.46,s,c*s/2,o*.25,0,!0),r(.02,o*.46,s,c*s/2,o*.77,0,!0)}function Dv(i,t,e,n,s,o=.86){const a=[];for(let l=0;l<=8;l++)a.push(new Ft(.27+Math.sin(l/8*Math.PI)*.065,l/8*o));const r=new ns(a,16),c=r.attributes.uv;for(let l=0;l<c.count;l++)c.setXY(l,c.getY(l)*.8,c.getX(l)*1.6);i.add("planks",_t(r,10126440),t,e,n),i.add("planks",_t(Qi(new pe(.265,.265,.02,16),1),6969414),t,e+o-.04,n);for(const l of[.12,.34,.68,.9]){const u=.275+Math.sin(l*Math.PI)*.065;i.add("iron",_t(new pe(u,u,.045,16,1,!0),9274752),t,e+o*l,n)}}function Iv(i,t){const n=document.createElement("canvas");n.width=1024,n.height=1024/2;const s=n.getContext("2d"),o=Ye(66),a=(g,v=5,p="rgba(14,11,9,0.85)")=>{for(let m=0;m<4;m++)s.strokeStyle=p,s.globalAlpha=.35+o()*.3,s.lineWidth=v*(.4+o()*.7),s.beginPath(),g.forEach(([M,y],x)=>s[x?"lineTo":"moveTo"](M+(o()-.5)*4,y+(o()-.5)*4)),s.stroke();s.globalAlpha=1};for(let g=0;g<4;g++)for(let v=0;v<5;v++){const p=30+v*74,m=40+g*74;for(let M=0;M<4;M++)a([[p+M*12,m],[p+M*12+3,m+46]],4);a([[p-7,m+38],[p+46,m+8]],4)}const r=560;a([[r,130],[r,330]],20),a([[r,330],[r-20,480]],9),a([[r,330],[r+20,480]],9),a([[r-6,165],[r-52,270],[r-46,400]],7),a([[r+6,165],[r+52,270],[r+46,400]],7),s.fillStyle="rgba(190,180,160,0.5)",s.beginPath(),s.ellipse(r,100,20,29,0,0,7),s.fill();for(const g of[430,470,655,700])a([[g,60+o()*40],[g+4,490]],11);const c=[];for(let g=0;g<150;g++)c.push([870+Math.cos(g*.21)*g*.62,180+Math.sin(g*.21)*g*.62]);a(c,5,"rgba(72,10,8,0.9)"),s.fillStyle="rgba(60,8,6,0.85)",s.font="italic 700 50px Georgia, serif",s.save(),s.translate(760,372),s.rotate(-.05),s.fillText("ELE OUVE",0,0),s.fillText("OS PASSOS",-14,62),s.restore();const l=new Tu(n);l.colorSpace=Xe,l.anisotropy=4;const u=new Li({map:l,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),f=new dn(2,1);de(f,i+2.35,1.72,t+2.815,0,Math.PI,0);const h=new dn(2,1);de(h,i-2.35,1.72,t+2.815,0,Math.PI,0);const d=new we(Gn([f,h]),u);return d.receiveShadow=!0,d}const Ci=[16777215,14276303,12895940,15262422];function _0(i,t,e,n,s){const o=Math.max(3,Math.round(i/.45)),a=Math.max(3,Math.round(t/.45)),r=new Ne(i,t,e,o,a,2);r.translate(0,t/2,0);const c=r.attributes.position,u=Ye(s)()*40;for(let f=0;f<c.count;f++){const h=c.getX(f),d=c.getY(f),g=d/t,v=n*(.5+.5*Math.sin(h*1.9+u)*Math.sin(h*.73+u*2)+.18*Math.sin(h*7+u));c.setY(f,d-v*t*g*g)}return r.computeVertexNormals(),is(r,(f,h,d)=>(Math.sin(f*4.1+u)*Math.sin(h*3.7+u)+Math.sin(d*9+f*6))*.022)}function sa(i,t,e,n,s=0){const o=new Ne(i,t,e,6,14,5);o.translate(0,t/2,0);const a=o.attributes.position,c=Ye(n)()*60;for(let l=0;l<a.count;l++){const u=a.getY(l)/t,f=1-u*.34-Math.pow(u,7)*.4;a.setX(l,a.getX(l)*f+s*u*u),a.setZ(l,a.getZ(l)*f)}return o.computeVertexNormals(),is(o,(l,u,f)=>(Math.sin(l*2.3+u*1.1+c)*.05+Math.sin(u*3.4+f*2.6+c)*.045+Math.sin(l*8+f*7+u*5)*.012)*Math.min(1,i))}function Yi(i,t){const e=new Ao(i,1);return is(e,(n,s,o)=>Math.sin(n*9/i*.3+t)*Math.sin(s*8/i*.3+t*2)*Math.sin(o*7/i*.3+1)*i*.32)}function y0(i,t,e,n,s,o,a,r=0){const c=Ye(o),l=Math.cos(r),u=Math.sin(r),f=Array.from({length:5},()=>[Math.round(c()*2-1)*.5,Math.round(c()*4-2)*.35]);for(let h=0;h<4;h++){const[d,g]=[f[h],f[h+1]],v=Math.hypot(g[0]-d[0],g[1]-d[1]);if(v<.05)continue;const p=new Ne((v+.05)*s,.055*s,.03);i.add("glow",_t(p,a),t+(d[0]+g[0])/2*s*l,e+(d[1]+g[1])/2*s,n-(d[0]+g[0])/2*s*u,0,r,Math.atan2(g[1]-d[1],g[0]-d[0]))}}let _r=null;function M0(){return _r||(_r=Gc([Be.ellipsoid([0,0,0],[.16,.13,.15],0,.05),Be.cone([0,.06,-.05],[0,.42,-.18],.06,.02,0,.07),Be.cone([-.08,.02,0],[-.3,.08,-.06],.05,.02,0,.06),Be.cone([.08,.02,0],[.3,.08,-.06],.05,.02,0,.06)],[-.36,-.18,-.26],[.36,.48,.2],.045)),_r.clone()}function S0(i,t,e,n,s,o){const a=(r,c,l=.012)=>i.add("wood",_t(ze([t+r[0]*s,e+r[1]*s,n],[t+c[0]*s,e+c[1]*s,n+(o()-.5)*.03],l,l*.7,5),10126186));a([0,.5],[0,-.05]),a([-.32,.27],[.32,.3]),a([0,-.02],[-.22,-.5]),a([0,-.02],[.22,-.5]),a([-.24,.5],[0,.12]),a([.24,.5],[0,.12]);for(let r=0;r<3;r++){const c=new pn(.034*s*2,.007,5,8);i.add("cloth",_t(c,9403484),t,e+(.26+r*.02)*s,n,.4*r,0,0)}}function Uv(i,t){const e=Lt.LANDMARKS,n=[],s=(h,d,g)=>{const[v,p]=i.world(h,d);t.push({type:"cylinder",x:v,z:p,r:g})};let o,a,r;const c=(h,d=0)=>{o=e[h],a=Ye(900+h*77),r=Tn(o.x,o.z),i.at(o.x,r,o.z,d)},l=(h,d)=>{const[g,v]=i.world(h,d);return Tn(g,v)-r},u=(h,d,g,v,p)=>{const[m,M]=i.world(h,g);n.push({x:m,y:r+d,z:M,color:new Zt(v),power:p})},f=(h,d,g,v,p="rock")=>{for(let m=0;m<h;m++){const M=a()*6.283,y=d+a()*(g-d),x=v*(.35+a()*a()*1.3);i.add(p,_t(Yi(x,m+1),Ci[m%4]),Math.cos(M)*y,l(Math.cos(M)*y,Math.sin(M)*y)+x*.25,Math.sin(M)*y,a(),a()*6,0)}};for(let h=0;h<e.length;h++){c(h,h*.63),i.add("masonry",_t(me(1.35,.26,1.35,.07,5,h+1),14276303),0,.06,0),i.add("masonry",_t(me(1.02,.24,1.02,.06,5,h+21),15262422),0,.28,0,0,.12,0),i.add("rock",_t(sa(.62,.86,.62,h+40),16777215),0,.34,0),i.add("masonry",_t(me(.84,.14,.84,.05,5,h+61),15262422),0,1.13,0,0,.3,0);for(let d=0;d<4;d++)y0(i,Math.sin(d*Math.PI/2)*.29,.74,Math.cos(d*Math.PI/2)*.29,.2,h*7+d,zn(.45,.85,1.35),d*Math.PI/2);t.push({type:"cylinder",x:o.x,z:o.z,r:.78})}c(0,.5),i.add("masonry",_t(_0(4.6,3.3,.55,.34,3),16777215),0,-.2,-4.4),s(-1.6,-4.4,.7),s(0,-4.4,.7),s(1.6,-4.4,.7);for(const[h,d,g]of[[-3.7,-3.4,4.2],[3.7,-3.4,3.5],[-3.9,1.9,2.3],[3.8,2.2,3.9]])i.add("wood",_t(xe([[h,-.3,d,.2],[h+.06,g*.5,d,.17],[h+.14,g,d+.05,.07]],{sides:9,vLen:1.7,cap:!0}),2630175)),s(h,d,.24);i.add("wood",_t(ze([-3.6,4.05,-3.4],[3.8,3.4,-3.4],.14,.12),2301467)),i.add("wood",_t(ze([-3.6,4,-3.4],[-3.5,.2,3.6],.13,.1),2630175)),i.add("wood",_t(ze([3.8,3.5,-3.4],[3.9,3.75,2.2],.12,.11),2301467));for(let h=0;h<22;h++){const d=(a()-.5)*3.8;As(i,d,h%3?l(d,-3.75):0+.02,-3.95+a()*.5,.05+a()*.2,.022+a()*.012)}for(let h=0;h<5;h++)i.add("bone",Rs(),-1.4+h*.7,.08,-3.72+a()*.2,0,(a()-.5)*.8,0,1.15);for(const h of[-1.9,1.9])Ma(i,h,3.7,2,-3.4,1.2),i.add("iron",_t(new pe(.2,.1,.14,12),9274752),h,1.93,-3.4),i.add("glow",_t(Yi(.09,2),zn(5,1.5,.25)),h,2,-3.4);u(0,1.1,-3.1,16747066,13),c(1,-.8);{const h=[[0,-.6,-4.6,1.15],[.1,.8,-4.5,.8],[-.15,2.6,-4.3,.66],[.25,4.6,-4,.56],[0,6.6,-3.9,.44],[.5,8.6,-4.1,.3],[.3,10.8,-4.6,.1]];i.add("wood",_t(xe(h,{sides:16,uRep:4,vLen:2.2,flare:.9,seed:2}),8221288)),s(0,-4.6,1.05);const d=p=>i.add("wood",_t(xe(p,{sides:8,uRep:2,vLen:2}),8221288)),g=[],v=[[-4.6,5.3,-1.6,4.4],[-2.6,5.9,1.9,5.2],[2.9,5.5,1.6,4.8],[5,5.8,-2,5],[-4,7.4,-5.8,6.6],[4.2,7.7,-6.4,7]];for(const[p,m,M,y]of v){d([[.05,y,-4.1,.36],[p*.35,y+.9,-4.1+(M+4.1)*.35,.24],[p*.7,m+.35,-4.1+(M+4.1)*.72,.15],[p,m,M,.05]]);for(let x=0;x<6;x++){const A=.4+a()*.6,T=[p*A,y+(m-y)*A+.3,-4.1+(M+4.1)*A];d([[...T,.06],[T[0]+(a()-.5)*1.3,T[1]+a()*.8,T[2]+(a()-.5)*1.3,.035],[T[0]+(a()-.5)*2.6,T[1]+.3+a()*1.2,T[2]+(a()-.5)*2.6,.006]])}g.push([p*.82,m+.2,-4.1+(M+4.1)*.84],[p*.55,m+.4,-4.1+(M+4.1)*.55])}g.slice(0,9).forEach(([p,m,M],y)=>{const x=1.5+a()*1.5;ho(i,[p,m,M],[p,m-x,M],.016);const A=new pn(.15,.017,6,16);if(A.scale(.8,1.3,1),y%3)i.add("cloth",_t(A,9403484),p,m-x-.18,M,0,a()*3,0);else{const T=new pe(.15,.1,1.35,12,12),R=a()*9;is(T,(b,S,_)=>.07*Math.exp(-(((S-.32)*3.2)**2))+Math.sin(S*21+b*9+R)*.012+Math.sin(_*30)*.008),i.add("cloth",_t(T,10260344),p,m-x-.66,M)}});for(let p=0;p<9;p++){const m=p/9*6.283;d([[Math.cos(m)*.7,.35,-4.6+Math.sin(m)*.7,.28],[Math.cos(m)*1.7,.1,-4.6+Math.sin(m)*1.6,.15],[Math.cos(m+.3)*2.9,-.15,-4.6+Math.sin(m+.3)*2.7,.04]])}}u(.6,2.6,-1.4,8825048,5),c(2,.9);{for(let g=0;g<4;g++)for(let v=0;v<13;v++){const p=(v+g%2*.5)/13*6.283;i.add("masonry",_t(me(.68,.3,.4,.07,3,g*20+v),Ci[(v+g)%4]),0+Math.cos(p)*1.32,.05+g*.29,-4.1+Math.sin(p)*1.32,0,-p+Math.PI/2,0)}i.add("iron",_t(new pe(1.15,1.15,.05,24),329223),0,.35,-4.1),s(0,-4.1,1.55);for(const g of[-1.55,1.55])i.add("wood",_t(xe([[0+g,-.2,-4.1,.12],[0+g,1.5,-4.1,.1],[0+g*.98,3,-4.1,.09]],{sides:8,vLen:1.7}),9072728));i.add("wood",_t(ze([0-1.7,2.25,-4.1],[0+1.7,2.25,-4.1],.085,.085,10),9072728)),i.add("wood",_t(ze([0-1.8,3.35,-4.1],[0+1.8,3.35,-4.1],.06,.06,7),9072728));for(const g of[-1,1])for(let v=0;v<9;v++)a()<.2||i.add("planks",_t(Qi(me(.36,.04,1.35,.012,2,v),.8,!0),9075820),0-1.55+v*.39,3.02+(a()-.5)*.04,-4.1+g*.6,g*.58,0,(a()-.5)*.06);ho(i,[0,2.2,-4.1],[0,1.3,-4.1],.02),i.add("planks",_t(Qi(new pe(.16,.13,.28,12,1,!0),1.2,!0),9072728),0,1.18,-4.1);for(const g of[1.08,1.28])i.add("iron",_t(new pn(.155,.012,5,16),9274752),0,g,-4.1,Math.PI/2);for(let g=0;g<5;g++)i.add("rock",_t(me(.9+a()*.3,.12,.6,.08,3,g+90),Ci[g%4]),(a()-.5)*.3,.02,-2.6+g*-.02+g*0-g*.05+g*.35,0,a()*.4,0)}f(12,3.6,5.6,.28),u(0,1.9,-3.2,6266778,5),c(3,.35);{for(const m of[-1,1]){for(let x=0;x<4;x++){const A=-3+x*2;i.add("masonry",_t(me(.55,4.6,.95,.08,4,x+5),Ci[x%4]),m*5.2/2,6.6+4.6/2,A-.55),i.add("masonry",_t(me(.45,1.2,1.15,.08,4,x+15),Ci[x%4]),m*5.2/2,6.6+.55,A+.45),i.add("masonry",_t(me(.45,1.5,1.15,.08,4,x+25),Ci[x%4]),m*5.2/2,6.6+4.6-.7,A+.45),i.add("glow",_t(new Ne(.06,1.75,.55),zn(.95,.2,.07)),m*5.2/2,6.6+2.1,A+.45);for(const T of[-.6,0,.6])i.add("iron",_t(new Ne(.12,.04,.6),3353898),m*5.2/2,6.6+2.1+T,A+.45);i.add("iron",_t(new Ne(.12,1.8,.04),3353898),m*5.2/2,6.6+2.1,A+.45)}const M=new Ne(3.75,.2,8+.7,10,1,18),y=M.attributes.uv;for(let x=0;x<y.count;x++)y.setXY(x,y.getX(x)*3,y.getY(x)*2);i.add("shingles",_t(M,16777215),m*1.35,6.6-1.05,0,0,0,m*.82)}i.add("masonry",_t(me(5.2,4.6,.5,.1,8,71),16777215),0,6.6+4.6/2,-8/2),i.add("masonry",_t(me(1.6,4.6,.5,.1,5,72),16777215),-1.85,6.6+4.6/2,8/2),i.add("masonry",_t(me(1.6,4.6,.5,.1,5,73),16777215),1.85,6.6+4.6/2,8/2),i.add("masonry",_t(me(2.2,1.6,.5,.1,5,74),16777215),0,6.6+.7,8/2),i.add("rock",_t(me(5.2+.8,.7,8+.8,.35,9,75),16777215),0,6.6+4.6+.25,0);for(let m=0;m<26;m++)i.add("rock",_t(Yi(.35+a()*.75,m),16777215),(a()-.5)*5.2,6.6+4.6+.55+a()*.6,(a()-.5)*8);i.add("masonry",_t(me(1.7,2.2,1.7,.08,5,76),16777215),0,6.6-2.1,0);const p=new xa(1.15,2.9,8,6);i.add("shingles",_t(p,13684944),0,6.6-4.6+0,0,Math.PI,0,0,.92);for(let m=0;m<16;m++){const M=(a()-.5)*5.7,y=(a()-.5)*(8+.5);if(Math.abs(M)<5.2/2-.4&&Math.abs(y)<8/2-.4)continue;const x=1+a()*2.6;i.add("wood",_t(xe([[M,6.6+4.6+.2,y,.07],[M*1.08+(a()-.5)*.5,6.6+4.6-x*.5,y*1.06,.04],[M*1.12+(a()-.5)*.9,6.6+4.6-x,y*1.08,.006]],{sides:5}),6969932))}for(let m=0;m<4;m++){const M=.78+m/4*6.283;Ma(i,Math.cos(M)*3.1,6.6-.4,.1,Math.sin(M)*4.2,1.7),i.add("rock",_t(Yi(.55,m+4),16777215),Math.cos(M)*3.1,.15,Math.sin(M)*4.2),s(Math.cos(M)*3.1,Math.sin(M)*4.2,.55)}}f(22,2.4,6.4,.42,"masonry"),u(0,5,0,16734762,13),c(4,.2),i.add("rock",_t(sa(3,10.5,1.25,8,.7),8028040),0,-.6,-4.6,.07,0,-.04),s(-.8,-4.6,.95),s(.8,-4.6,.95);for(let h=0;h<6;h++)for(let d=0;d<(h>3?1:2);d++)y0(i,(h>3?.35:-.42+d*.86)+h*.05,1.7+h*1.12,-4.02+h*.155,.46,h*9+d+300,zn(.35,.95,1.5));for(let h=0;h<9;h++){const d=h/9*Math.PI*1.35-.55,g=Math.cos(d)*5.5,v=Math.sin(d)*5;i.add("rock",_t(sa(.7+a()*.4,1.4+a()*1.6,.5,h+80,(a()-.5)*.4),10133670),g,l(g,v)-.3,v,0,a()*3,(a()-.5)*.2),s(g,v,.48)}u(0,3.2,-3.2,7649535,9),c(5,0);for(let h=0;h<7;h++){const d=h/7*6.283+.25,g=5+a()*.8,v=Math.cos(d)*g,p=Math.sin(d)*g,m=l(v,p),M=3+a()*1.1;for(let y=0;y<3;y++){const x=y/3*6.283+h;i.add("wood",_t(xe([[v+Math.cos(x)*.85,m-.2,p+Math.sin(x)*.85,.065],[v+Math.cos(x)*.36,m+M*.55,p+Math.sin(x)*.36,.05],[v-Math.cos(x)*.25,m+M*1.12,p-Math.sin(x)*.25,.015]],{sides:6,vLen:1.7}),10126186))}if(s(v,p,.6),ho(i,[v,m+M*.98,p],[v,m+M*.64,p],.009),S0(i,v,m+M*.48,p,.85,a),h<6){const y=(h+1)/7*6.283+.25,x=[Math.cos(y)*5.3,l(Math.cos(y)*5.3,Math.sin(y)*5.3)+2.8,Math.sin(y)*5.3],A=[v,m+M*.9,p];ho(i,A,x,.01,.6);for(let T=1;T<5;T++){const R=T/5,b=A[0]+(x[0]-A[0])*R,S=A[1]+(x[1]-A[1])*R-Math.sin(R*Math.PI)*.6,_=A[2]+(x[2]-A[2])*R;T%2?i.add("bone",_t(ze([b,S,_],[b+.03,S-.32,_],.012,.015,5),14208176)):S0(i,b,S-.3,_,.36,a)}}}for(let h=0;h<26;h++){const d=h/26*6.283;i.add("rock",_t(Yi(.13+a()*.09,h),16777215),Math.cos(d)*1.9,l(Math.cos(d)*1.9,Math.sin(d)*1.9)+.04,Math.sin(d)*1.9)}u(0,2.2,-2,11060384,4),c(6,.6);{for(let g=0;g<22;g++){const v=g/22,p=v*6.283;if(v>.16&&v<.34)continue;const m=4.2+5.6*Math.pow(Math.abs(Math.sin(p*.5+2.35)),1.6)+Math.sin(g*2.7)*.8,M=Math.cos(p)*5.3,y=Math.sin(p)*5.3,x=_0(1.72,m,.95,.16,g+7),A=l(M,y);i.add("masonry",_t(x,Ci[g%4]),M,A-.4,y,0,-p+Math.PI/2,0),s(M,y,.85),g%5===2&&m>5&&i.add("glow",_t(new Ne(.16,1,1.02),zn(.05,.08,.14)),M,A+3.2,y,0,-p+Math.PI/2,0),g>8&&g<19&&i.add("masonry",_t(me(1.3,.24,1.15,.06,3,g),Ci[(g+1)%4]),Math.cos(p)*(5.3-1),.5+(g-8)*.58,Math.sin(p)*(5.3-1),0,-p+Math.PI/2,0)}for(const[g,v,p]of[[-2,-4.4,5.4],[1.2,-4.7,5.7]])i.add("wood",_t(ze([g,p,v],[g+1.4,p-2.2,v+6.2],.15,.1),5917760))}f(34,1.9,7.6,.44,"masonry"),u(0,3.6,-2.6,9416928,6),c(7,-.5);for(let h=0;h<6;h++){const d=-5.2+h*1.75,g=1-Math.abs(h-2.5)*.1;for(const v of[-1,1]){const p=[];for(let m=0;m<=11;m++){const M=m/11,y=M*Math.PI*.6;p.push([v*Math.sin(y)*3.9*g+v*.12,5.7*g-(1-Math.cos(y))*4.45*g,d+M*.7,.2*(1-M*.72)+.02])}p.reverse(),i.add("bone",_t(xe(p,{sides:9}),15129798)),s(v*3.75*g,d+.6,.3)}i.add("bone",M0(),0,5.75*g,d,0,0,0,1.7),i.add("bone",M0(),0,5.75*g-.05,d+.85,0,0,0,1.5)}for(let h=0;h<88;h++){const d=h<34?0:h<61?1:h<78?2:3,g=[34,27,17,10][d],p=((h-[0,34,61,78][d])/(g-1)-.5)*(6.6-d*1.4)+(a()-.5)*.08;i.add("bone",Rs(),p,.05+d*.24,-5-(a()-.5)*.18,(a()-.5)*.4,(a()-.5)*.8,(a()-.5)*.4,1.5)}for(let h=0;h<40;h++){const d=a()*6.283,g=1.6+a()*3.4,v=Math.cos(d)*g,p=Math.sin(d)*g,m=a()*6.283,M=.18+a()*.16;i.add("bone",_t(xe([[v-Math.cos(m)*M,l(v,p)+.05,p-Math.sin(m)*M,.045],[v-Math.cos(m)*M*.7,l(v,p)+.05,p-Math.sin(m)*M*.7,.024],[v+Math.cos(m)*M*.7,l(v,p)+.05,p+Math.sin(m)*M*.7,.024],[v+Math.cos(m)*M,l(v,p)+.05,p+Math.sin(m)*M,.045]],{sides:6}),15129798))}for(let h=0;h<12;h++)As(i,-2.8+h*.5,.02,-4.45+(a()-.5)*.25,.07+a()*.14,.026);u(0,1.4,-3.7,16756838,10),c(8,.78),i.add("rock",_t(me(3.4,.42,1.8,.14,7,5),9076856),0,.12,-4.3),i.add("rock",_t(me(2.5,.95,1.05,.12,6,6),8023656),0,.75,-4.35),i.add("rock",_t(me(3,.22,1.35,.1,7,7),6044212),0,1.3,-4.35),s(-1,-4.3,.9),s(0,-4.3,.9),s(1,-4.3,.9),i.add("bone",Rs(),0,1.44,-4.2,0,0,0,1.5);for(const h of[-1,1])for(const[d,g]of[[h*2.9,-3.7],[h*4.3,1.3]]){const v=l(d,g);for(let p=0;p<3;p++){const m=p/3*6.283;i.add("iron",_t(ze([d+Math.cos(m)*.38,v,g+Math.sin(m)*.38],[d-Math.cos(m)*.12,v+1.25,g-Math.sin(m)*.12],.024,.02,6),10129544))}i.add("iron",_t(new pe(.4,.18,.28,14,1,!0),10129544),d,v+1.32,g);for(let p=0;p<9;p++){const m=.18+a()*.42,M=new xa(.05+a()*.055,m,6,3),y=a();i.add("glow",_t(M,zn(3.8+y*5,.95+y*1.7,.12+y*.2)),d+(a()-.5)*.38,v+1.38+m*.5,g+(a()-.5)*.38,(a()-.5)*.3,0,(a()-.5)*.3)}s(d,g,.42)}for(let h=0;h<15;h++){const d=Math.PI*(1.08+h/14*.84),g=Math.cos(d)*(6.1+a()*.7),v=Math.sin(d)*(6.1+a()*.7),p=2.4+a()*3;i.add("iron",_t(xe([[g,l(g,v)-.3,v,.075],[g*.98,l(g,v)+p*.6,v*.98,.05],[g*.93,l(g,v)+p,v*.93,.004]],{sides:6}),9274752)),h%3===1&&i.add("bone",Rs(),g*.945,l(g,v)+p*.86,v*.945,.2,Math.atan2(-g,-v),0,1.4),s(g,v,.2)}u(0,2.4,-2.6,16738852,22),c(9,.2);for(let h=0;h<30;h++){const d=h%2?1:-1,g=Math.floor(h/2)/14,v=-7+g*14,p=.42+Math.sin(g*Math.PI)*.75,m=-4.2+Math.sin(g*5)*.55+d*p,M=(1+a()*2.2)*(.5+Math.sin(g*Math.PI)*.9);i.add("rock",_t(sa(.9+a()*.6,M+.6,.7,h+130,0),5920344),v,l(v,m)-.6,m,d*(.3+a()*.25),a()*.5,(a()-.5)*.45),h%3===0&&s(v,m,.7)}for(let h=0;h<24;h++){const d=h/23,g=-6.4+d*12.8,v=Yi(.38+Math.sin(d*Math.PI)*.35,h+2);v.scale(1.25,.18,.8);const p=.5+a();i.add("glow",_t(v,zn(3.4*p,.5*p,.06)),g,l(g,-4.2)+.03,-4.2+Math.sin(d*5)*.55)}for(let h=0;h<8;h++)i.add("rock",_t(Yi(.3+a()*.5,h+7),5920344),(a()-.5)*9,2.4+a()*3.2,-4.2+(a()-.5)*2.4,a(),a(),0);return u(0,1,-3.4,16726546,24),n}function Nv(i,t,e){const{x:n,z:s}=Lt.PORTAL_POS,o=Ye(777);i.at(n,0,s);for(const[A,T,R]of[[1.1,6,1],[2.35,13,1.05],[3.6,20,1.08],[4.85,27,1.08],[6.1,34,1.08],[7.25,41,1.05]])for(let b=0;b<T;b++){const S=(b+A*7%1)/T*Math.PI*2,_=Math.PI*2*A/T*.95;A>6.8&&o()<.16||i.add("masonry",_t(me(_,.24,R,.045,3,b+Math.floor(A*31)),[16777215,13815752,12566975][b%3]),Math.cos(S)*A,-.035+o()*.015,Math.sin(S)*A,0,-S+Math.PI/2,0)}const a=6.55,r=[];for(let A=0;A<Lt.TOTAL_SHARDS;A++){const T=(A+.5)/Lt.TOTAL_SHARDS*Math.PI*2,R=Math.sin(T)*a,b=Math.cos(T)*a,S=3.3+o()*.8,_=new Ne(.85,S,.62,5,12,4);_.translate(0,S/2,0);const C=_.attributes.position;for(let O=0;O<C.count;O++){const U=C.getY(O)/S,z=1-U*.3-Math.pow(U,8)*.45;C.setX(O,C.getX(O)*z),C.setZ(O,C.getZ(O)*z)}_.computeVertexNormals(),is(_,(O,U,z)=>Math.sin(O*5+U*3+A)*.025+Math.sin(U*6+z*7+A*2)*.022),i.add("rock",_t(_,11054256),R,-.15,b,(o()-.5)*.1,T,(o()-.5)*.12),e.push({type:"cylinder",x:n+R,z:s+b,r:.54}),r.push([R,S,b,T])}const c=15;for(let A=0;A<=c;A++){const T=A/c,R=Math.PI*(1.16-T*1.32),b=3.02,S=1.05+o()*.45;i.add("rock",_t(me(S,.92,1.35+o()*.35,.16,4,A+400),[9409692,8159625,10527914][A%3]),Math.cos(R)*b,3+Math.sin(R)*b,0,0,0,R,1),A%2===0&&i.add("rock",_t(me(.55,.5,.8,.14,3,A+440),7370109),Math.cos(R)*(b+.72),3+Math.sin(R)*(b+.72),(o()-.5)*.5,o(),o(),R)}for(const A of[-1,1])i.add("rock",_t(me(1.7,1.5,1.9,.22,5,A+460),9409692),A*2.75,.55,0),e.push({type:"box",minX:n+A*2.6-.66,maxX:n+A*2.6+.66,minZ:s-.85,maxZ:s+.85});const l=new kc(.2,0);l.scale(.7,1.9,.7);const u=new ui(l,new xi({color:16777215}),Lt.TOTAL_SHARDS),f=new be;r.forEach(([A,T,R,b],S)=>{f.position.set(n+A,T+.55,s+R),f.rotation.set(0,b,0),f.updateMatrix(),u.setMatrixAt(S,f.matrix)});const h=new Zt(.012,.016,.022),d=new Zt(5,1.9,.5);for(let A=0;A<Lt.TOTAL_SHARDS;A++)u.setColorAt(A,h);u.frustumCulled=!1,t.add(u);const g={uTime:Ce.uTime,uCorruption:Ce.uCorruption,uOpen:{value:0},uLit:{value:0}},v=new yo(2.72,56);v.translate(0,3,0);const p=new yo(7.6,72);p.rotateX(-Math.PI/2),p.translate(0,.135,0);const m=Gn([_t(v,16777215),_t(p,0)]),M=new Ke({transparent:!0,depthWrite:!1,side:Ue,blending:$0,blendSrc:Z0,blendDst:pa,uniforms:g,vertexShader:`
      attribute vec3 color; varying vec2 vP; varying float vK; varying vec3 vW;
      void main() {
        vP = uv * 2.0 - 1.0; vK = color.r;
        vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      varying vec2 vP; varying float vK; varying vec3 vW;
      uniform float uTime; uniform float uCorruption; uniform float uOpen; uniform float uLit;
      float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * n2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; } return v; }
      float ring(float r, float at, float w) { return smoothstep(w, 0.0, abs(r - at)); }
      void main() {
        float r = length(vP), a = atan(vP.y, vP.x);
        if (r > 1.0) discard;
        vec3 ember = mix(vec3(0.30, 0.62, 1.0), vec3(1.0, 0.30, 0.06), smoothstep(0.1, 0.6, uCorruption));
        if (vK < 0.5) {
          // Carved sigils on the paving, waking stone by stone
          float an = a / 6.2831853;
          float l = ring(r, 0.955, 0.006) + ring(r, 0.915, 0.004) + ring(r, 0.62, 0.006) + ring(r, 0.34, 0.006);
          float spoke = abs(fract(an * 10.0 + 0.5) - 0.5) * r * 0.6283;
          l += smoothstep(0.006, 0.0, spoke) * step(0.34, r) * step(r, 0.62);
          float cell = floor(an * 40.0), fr = fract(an * 40.0);
          float band = step(0.62, r) * step(r, 0.915);
          vec2 gp = vec2(fr, (r - 0.65) / 0.23);
          float gl = 0.0;
          for (int i = 0; i < 3; i++) {
            float s = h2(vec2(cell, float(i)));
            float v = step(0.5, fract(s * 7.0));
            float at = 0.25 + 0.5 * fract(s * 13.0);
            gl += smoothstep(0.07, 0.0, abs(mix(gp.x, gp.y, v) - at)) * step(0.18, mix(gp.y, gp.x, v)) * step(mix(gp.y, gp.x, v), 0.82);
          }
          l += gl * band * step(0.35, h2(vec2(cell, 9.0)));
          float worn = smoothstep(0.30, 0.60, fbm(vP * 6.0));
          float p = 0.55 + 0.45 * sin(uTime * 1.3 - r * 7.0);
          float k = l * worn * (0.035 + uLit * 0.85 + uOpen * 1.4) * p;
          gl_FragColor = vec4(ember * k, 0.0);
          return;
        }
        // Gate membrane: infalling smoke around a black core
        float swirl = 1.6 / (r + 0.18) + uTime * (0.18 + uOpen * 0.55);
        float c = cos(swirl), s = sin(swirl);
        vec2 q = mat2(c, -s, s, c) * vP;
        float smoke = fbm(q * 3.2 + fbm(q * 5.0 - uTime * 0.12) * 1.3);
        float arms = pow(smoke, 2.2) * 3.2;
        float rim = smoothstep(0.52, 0.98, r);
        float core = smoothstep(0.46, 0.10, r);
        float hot = pow(max(arms * (0.25 + rim), 0.0), 1.7);
        vec3 open = mix(vec3(0.55, 0.05, 0.03), vec3(2.6, 0.80, 0.16), clamp(hot, 0.0, 1.0)) * hot * 1.6;
        open += vec3(3.4, 1.35, 0.42) * pow(rim, 5.0) * (0.55 + smoke);
        open *= 1.0 - core * 0.985;
        // Something looks back from the core
        float lid = smoothstep(0.050, 0.0, abs(vP.y) - 0.062 * (1.0 - pow(abs(vP.x) / 0.20, 2.0)) * smoothstep(0.75, 1.0, sin(uTime * 0.31)));
        open += vec3(2.4, 0.5, 0.2) * lid * step(abs(vP.x), 0.19) * smoothstep(0.75, 1.0, sin(uTime * 0.31)) * smoothstep(0.018, 0.034, abs(vP.x)) * 0.7;
        vec3 idle = ember * (pow(smoke, 3.0) * 0.10 + pow(rim, 4.0) * 0.05) * (0.25 + uCorruption);
        float alpha = mix(0.35 * smoke + 0.12, 0.97, uOpen) * smoothstep(1.0, 0.95, r);
        gl_FragColor = vec4(mix(idle, open, uOpen) * smoothstep(1.0, 0.95, r), alpha);
      }`}),y=new we(m,M);y.position.set(n,0,s),y.renderOrder=2,t.add(y);const x=new lo(8366304,0,30,1.6);return x.position.set(n,3.1,s+1.6),t.add(x),{mesh:y,light:x,uniforms:g,setLit(A,T){u.setColorAt(A,T?d:h),u.instanceColor.needsUpdate=!0}}}function Fv(i){const{z:t}=Lt.PORTAL_POS,e=[];for(let c=0;c<5;c++){const l=new pe(.62,.66,1.18,18,4),u=l.attributes.position;for(let f=0;f<u.count;f++){const h=Math.atan2(u.getZ(f),u.getX(f)),d=1-.07*Math.pow(Math.abs(Math.sin(h*6)),3);u.setX(f,u.getX(f)*d),u.setZ(f,u.getZ(f)*d)}l.computeVertexNormals(),is(l,(f,h,d)=>Math.sin(f*6+c)*Math.sin(h*5+c*2)*.05*(Math.abs(h)>.5?2.4:1)),l.rotateY(c*.3),l.rotateZ((c%2?1:-1)*.04*c),l.translate(Math.sin(c*2)*.12,-2.6+c*1.27,0),e.push(_t(l,14736078))}const n=me(1.9,.5,1.9,.12,5,3);n.translate(0,-3.5,0),e.push(_t(n,13683390));const s=30,o=new ui(Gn(e),cn("masonry",{triplanar:.5,vertexColors:!0}),s);o.frustumCulled=!1,o.visible=!1,i.add(o);const a=Array.from({length:s},(c,l)=>{const u=l*2.39996,f=17+l%6*9;return{a:u,d:f,y:11+l%5*6,s:.35+l*7%10*.12,ph:l*1.17,tx:(l%5-2)*.35,tz:((l+2)%5-2)*.3}}),r=new be;return{update(c,l){if(o.visible=l>.01,!!o.visible){for(let u=0;u<s;u++){const f=a[u],h=f.a+c*.012;r.position.set(Math.cos(h)*f.d,_e.lerp(-14,f.y,l)+Math.sin(c*.45+f.ph)*.9,t+Math.sin(h)*f.d),r.rotation.set(f.tx+c*.03,c*.04+f.ph,f.tz),r.scale.setScalar(f.s),r.updateMatrix(),o.setMatrixAt(u,r.matrix)}o.instanceMatrix.needsUpdate=!0}}}}function Ov(){const i=c0&&c0[0];return{cabin:{title:i?i.title:"Bilhete Rasgado — Diário da Cabana",body:"Acordei no frio sem lembrar quem me trouxe até esta floresta onde nunca amanhece. Uma sombra sem rosto me arrastou através do sono e me deixou diante deste casebre. Deixei a lanterna tática e o facão enferrujado sobre a mesa — use-os com sabedoria. O arco de pedra ao norte exige dez fragmentos para rasgar este lugar."},landmarks:[{landmarkIndex:1,id:"note_0",title:"Carta do Vigia — Purgatório das Raízes",body:"A lua cheia nunca se move neste céu. Nenhum amanhecer chega. Descobri tarde demais que esta mata não pertence à Terra: é uma antecâmara onde almas arrancadas vagam enquanto algo antigo escuta cada passo."},{landmarkIndex:3,id:"note_1",title:"Pergaminho da Capela Invertida",body:"As colunas de mármore não pertencem à floresta. Quando o terceiro fragmento cai, o próprio Purgatório racha o chão em brasa. Estamos suspensos exatamente entre o Céu e o Inferno — no vão que ambos esqueceram."},{landmarkIndex:5,id:"note_2",title:"Inscrição do Limiar — THE VOID",body:"Os antigos chamaram este intervalo de O Vazio. Cada fragmento quebrado dilacera o eclipse lunar e enfraquece a gravidade do mundo. Quando o sexto selo se romper, as ruínas suspensas vão descer das nuvens."},{landmarkIndex:7,id:"note_3",title:"Último Eco — Aviso Final",body:"As criaturas caçam pelo som e recuam perante o pulso de ressonância. Afie o facão sempre que encontrar uma pedra de amolar e poupe a bateria no escuro. Ao reunir o décimo fragmento, não olhe para o eclipse — corra direto ao portal!"}]}}function zv(){const i=document.createElement("canvas");i.width=256,i.height=320;const t=i.getContext("2d"),e=Ye(313);t.fillStyle="#b9a47c",t.fillRect(0,0,256,320);for(let o=0;o<420;o++)t.fillStyle=e()>.5?"rgba(84,58,30,0.07)":"rgba(236,220,182,0.08)",t.beginPath(),t.ellipse(e()*256,e()*320,6+e()*34,4+e()*22,e()*3,0,7),t.fill();t.lineWidth=1.6;for(let o=40;o<285;o+=15){t.strokeStyle=`rgba(30,18,10,${.55+e()*.3})`,t.beginPath();let a=24;const r=150+e()*80;for(t.moveTo(a,o);a<r;)a+=3+e()*4,t.lineTo(a,o+(e()-.5)*8),e()<.16&&t.moveTo(a+=6,o);t.stroke()}const n=t.createRadialGradient(196,250,4,196,250,56);n.addColorStop(0,"rgba(78,10,8,0.75)"),n.addColorStop(.7,"rgba(78,14,8,0.5)"),n.addColorStop(1,"rgba(78,14,8,0)"),t.fillStyle=n,t.fillRect(130,180,126,140);const s=new Tu(i);return s.colorSpace=Xe,s.anisotropy=4,s}function Bv(i,t,e="high",n,s=1){const{x:o,z:a}=Lt.SPAWN_POS,{x:r,z:c}=Lt.CABIN_POS,{x:l,z:u}=Lt.PORTAL_POS;rv(),av(ov(n),s);const f=new An;f.name="ecos-world",i.add(f);const h={fog:[new Zt(.0072,.0138,.0255),new Zt(.033,.017,.014),new Zt(.042,.01,.007),new Zt(.024,.0035,.007)],moon:[new Zt(.58,.76,1),new Zt(1,.7,.48),new Zt(1,.4,.26)],sky:[new Zt(.125,.195,.32),new Zt(.26,.08,.07)],ground:[new Zt(.022,.026,.022),new Zt(.09,.025,.012)]},d=.015;i.fog=new Nc(0,d),i.fog.color.copy(h.fog[0]);const g=new $1(16777215,16777215,1);g.color.copy(h.sky[0]),g.groundColor.copy(h.ground[0]),i.add(g);const v=2.1,p=new Q1(16777215,v);p.color.copy(h.moon[0]),p.castShadow=!0,p.shadow.mapSize.set(2048,2048);const m=42;Object.assign(p.shadow.camera,{left:-m,right:m,top:m,bottom:-m,near:5,far:220}),p.shadow.bias=-6e-4,p.shadow.normalBias=.05,i.add(p,p.target),f.add(gv(i.fog));const M=mv();f.add(M.mesh);const y=[],x=[],A=Lt.WORLD_HALF-2;x.push({type:"box",minX:-145,maxX:145,minZ:-145,maxZ:-A},{type:"box",minX:-145,maxX:145,minZ:A,maxZ:145},{type:"box",minX:-145,maxX:-A,minZ:-145,maxZ:145},{type:"box",minX:A,maxX:145,minZ:-145,maxZ:145});const T=Av(),R=Cv(T,r,c,x,f),b=Uv(T,x),S=Nv(T,f,x),_=Ov(),C=_.landmarks.map((Q,j)=>{const it=Lt.LANDMARKS[Q.landmarkIndex],Ct=1.9+j*1.1,Ot=it.x+Math.cos(Ct)*3.15,jt=it.z+Math.sin(Ct)*3.15,Jt=Tn(Ot,jt);return T.at(Ot,Jt,jt,-Ct+Math.PI/2),T.add("masonry",_t(me(.5,.82,.42,.06,4,j+700),14276303),0,.36,0),T.add("masonry",_t(me(.66,.1,.56,.04,4,j+710),15262422),0,.8,0,.28,0,0),x.push({type:"cylinder",x:Ot,z:jt,r:.42}),{x:Ot,y:Jt,z:jt,yaw:-Ct+Math.PI/2}}),{proxy:O}=T.build(f),U=new lo(16758387,15,24,1.7);U.position.copy(R.lantern);const z=new lo(16760964,15,14,1.6);z.position.copy(R.lamp);const J=new lo(16746054,3.5,8,1.8);J.position.copy(R.hearth);const X=new lo(16777215,0,26,1.7);f.add(U,z,J,X);const K=Ye(202612);function q(Q,j,it=0){if(Math.hypot(Q-o,j-a)<7.5+it||Math.abs(Q)<4.6+it&&j>3.5-it&&j<39+it||Math.abs(Q-r)<7+it&&j>c-6.5-it&&j<c+8.5+it||Math.abs(Q)<3.6+it&&j>u-1&&j<c-2||Math.hypot(Q-l,j-u)<12.5+it||Fu(Q,j)<1.9+it*.6)return!0;for(const Ct of Lt.LANDMARKS)if(Math.hypot(Q-Ct.x,j-Ct.z)<9+it)return!0;return!1}const rt=()=>(K()-.5)*.09,gt=Lt.QUALITY_PRESETS.high.treeCount,D=[],ct=3,pt=new Map,P=(Q,j,it)=>{const Ct=Math.floor(Q/ct),Ot=Math.floor(j/ct);for(let jt=-1;jt<=1;jt++)for(let Jt=-1;Jt<=1;Jt++)for(const Xt of pt.get(`${Ct+jt},${Ot+Jt}`)||[])if(Math.hypot(Xt.x-Q,Xt.z-j)<it)return!0;return!1},lt=Q=>{const j=`${Math.floor(Q.x/ct)},${Math.floor(Q.z/ct)}`;pt.has(j)||pt.set(j,[]),pt.get(j).push(Q)},It=(Q,j,it,Ct)=>{const Ot=.62+Math.pow(K(),.8)*.72,jt=.72+K()*.5;return{x:Q,y:it-.12,z:j,decor:Ct,index:D.length,kind:K()<.62?0:1,rotY:K()*Math.PI*2,leanX:rt(),leanZ:rt(),scale:Ot,tall:.9+K()*.28,r:jt*(.9+K()*.22),g:jt,b:jt*(.86+K()*.2),colR:.3*Ot+.06}};let wt=0;for(;D.length<gt&&wt++<gt*14;){const Q=(K()*2-1)*122,j=(K()*2-1)*122;if(q(Q,j))continue;const it=Gs(Q*.045,j*.045,2,2,.5,321);if(K()>Ae(-.42,.22,it)*.9+.1)continue;const Ct=Tn(Q,j);if(Ct>5.5||P(Q,j,1.7))continue;const Ot=It(Q,j,Ct,!1);D.push(Ot),lt(Ot)}const nt=D.length;for(let Q=0;Q<900;Q++){const j=K()*Math.PI*2,it=116+Math.pow(K(),.8)*88,Ct=Math.cos(j)*it,Ot=Math.sin(j)*it;Math.max(Math.abs(Ct),Math.abs(Ot))<124||D.push({...It(Ct,Ot,Ou(Ct,Ot)-.4,!0),scale:.95+K()*.7})}const Pt=Tv(n,f,D),bt=Ev(f,M,Pt.atlas),kt=(Q,j,it,Ct)=>{const Ot=[];for(let jt=0;jt<j&&Ot.length<Q;jt++){const Jt=(K()*2-1)*118,Xt=(K()*2-1)*118;if(q(Jt,Xt,it)||P(Jt,Xt,1.5))continue;const Me=Ct(Jt,Xt,Tn(Jt,Xt));Ot.push(Me),lt(Me)}return Ot},dt=kt(90,1200,.6,(Q,j,it)=>{const Ct=.8+K()*.7;return{x:Q,y:it-.1,z:j,rotY:K()*6.283,rx:(K()-.5)*.12,rz:(K()-.5)*.12,scale:Ct,colR:.32*Ct}}),Tt=kt(70,1200,2.2,(Q,j,it)=>{const Ct=.7+K()*.6,Ot=K()*6.283,jt=Math.atan2(Tn(Q+Math.cos(Ot)*2.4,j-Math.sin(Ot)*2.4)-Tn(Q-Math.cos(Ot)*2.4,j+Math.sin(Ot)*2.4),4.8);return{x:Q,y:it+.17*Ct,z:j,rotY:Ot,rz:jt,scale:Ct}}),N=kt(Lt.QUALITY_PRESETS.high.rockCount,5e3,.4,(Q,j,it)=>{const Ct=.28+Math.pow(K(),2.4)*1.75,Ot=Ct*(.8+K()*.6),jt=Ct*(.8+K()*.6),Jt=Ct*(.6+K()*.6);return{x:Q,y:it+Jt*.12,z:j,rotY:K()*6.283,sx:Ot,sy:Jt,sz:jt,colR:Math.max(Ot,jt)*.86}});vr(f,_v(5),cn("deadwood",{normal:1.1}),dt);const Y=vr(f,Mv(3),cn("bark",{normal:1.1,color:12103844}),Tt),B=vr(f,yv(9),cn("rock",{triplanar:.45,space:"world",normal:1.1}),N);for(const Q of Tt)for(const j of[-2.1,-.7,.7,2.1])x.push({type:"cylinder",x:Q.x+Math.cos(Q.rotY)*j*Q.scale,z:Q.z-Math.sin(Q.rotY)*j*Q.scale,r:.36*Q.scale});const F=Fv(f),H=[],ot=(Q,j)=>{const it=Q.shadow.updateMatrices.bind(Q.shadow);Q.shadow.updateMatrices=(...Ct)=>{O.visible=!0;for(const Ot of H)Ot.castShadow=!j;return it(...Ct)}};ot(p,!1),Y.castShadow=!1,H.push(B),f.traverse(Q=>{Q.isInstancedMesh&&Q.castShadow&&Q.userData.lod==="mid"&&H.push(Q)});const I=[],E=new Set,w=[],V=[],$=[],tt=new ee,ht=new Rn,Ut=new k,Rt=new k(1,1,1),Z=new k(0,0,0),Mt=new k(0,1,0),et=(Q,j,it,Ct,Ot,jt=0)=>{tt.compose(Ut.set(it,Ct,Ot),ht.setFromAxisAngle(Mt,jt),Rt),Q.setMatrixAt(j,tt)},ft=(Q={})=>new Li({vertexColors:!0,roughness:.42,metalness:.75,...Q}),Nt=Q=>Gn(Q),mt=new we(Nt([_t(de(new pe(.024,.024,.2,20),0,0,0,0,0,Math.PI/2),2303788),...[-.07,-.05,-.03,-.01,.01,.03].map(Q=>_t(de(new pn(.0243,.0022,6,20),Q,0,0,0,Math.PI/2,0),3817543)),_t(de(new pe(.039,.026,.055,22),.125,0,0,0,0,-Math.PI/2),2896184),_t(de(new pn(.037,.004,8,24),.152,0,0,0,Math.PI/2,0),10134187),_t(de(new yo(.034,20),.15,0,0,0,Math.PI/2,0),16773842),_t(de(new pe(.009,.009,.01,10),.02,.026,0),9183e3)]),ft());mt.position.set(r-.82,.9,c+R.tableZ+.08),mt.rotation.y=.5;const W=new we(kv(),cn("rust",{triplanar:5,metalness:.7,vertexColors:!0}));W.position.set(r+.02,.888,c+R.tableZ+.06),W.rotation.y=-.35,f.add(mt,W);const Ht=(Q,j,it,Ct)=>I.push({id:Q,type:j,label:it,x:Ct.position.x,y:Ct.position.y,z:Ct.position.z,collected:!1,mesh:Ct});Ht("flashlight","flashlight","Pegar Lanterna Tática",mt),Ht("machete","weapon","Pegar Facão Enferrujado",W);const Vt=new dn(.24,.31,6,8),Kt=Vt.attributes.position;for(let Q=0;Q<Kt.count;Q++){const j=Kt.getX(Q)/.12,it=Kt.getY(Q)/.155;Kt.setZ(Q,Math.pow(Math.abs(j*it),3)*.035+Math.sin(it*3+j)*.003)}Vt.rotateX(-Math.PI/2),Vt.computeVertexNormals();const G=new ui(Vt,new Li({map:zv(),roughness:.92,side:Ue,emissive:2760720,emissiveIntensity:.25}),1+C.length);G.frustumCulled=!1;const Et=(Q,j,it,Ct,Ot,jt,Jt,Xt,Me,fe)=>{ht.setFromEuler(new qe(fe,Me,0,"YXZ")),G.setMatrixAt(j,tt.compose(Ut.set(jt,Jt,Xt),ht,Rt)),I.push({id:Q,type:"lore",label:it,instanceIndex:j,x:jt,y:Jt,z:Xt,collected:!1,mesh:new be,loreTitle:Ct,loreBody:Ot})};Et("note_cabin",0,"Ler Bilhete Rasgado",_.cabin.title,_.cabin.body,r+.78,.885,c+R.tableZ+.12,.22,0),C.forEach((Q,j)=>{const it=_.landmarks[j];Et(it.id,j+1,`Ler: ${it.title}`,it.title,it.body,Q.x,Q.y+.875,Q.z,Q.yaw,.28)}),f.add(G);const ut=[0,2,4,6,8,9],yt=[1,3,5,7,8,9],St=new ui(Nt([_t(me(.26,.06,.085,.008,3,2),9411220),_t(de(me(.3,.022,.11,.004,2,4),0,-.036,0),5915184)]),new Li({vertexColors:!0,roughness:.8,emissive:2373679,emissiveIntensity:.5}),1+ut.length),At=new ui(Nt([_t(de(new pe(.034,.034,.085,18),0,-.022,0),1513756),_t(de(new pe(.0345,.0345,.045,18),0,.042,0),12088362),_t(de(new pe(.012,.012,.012,12),0,.07,0),13620182),_t(de(new pe(.034,.034,.128,18),.075,0,.02),1513756),_t(de(new pe(.0345,.0345,.045,18),.075,.042,.02),12088362),_t(de(new pe(.012,.012,.012,12),.075,.07,.02),13620182)]),ft({emissive:3809800,emissiveIntensity:.5}),1+yt.length);St.frustumCulled=At.frustumCulled=!1;const Bt=(Q,j,it)=>{it.collected=!1,it.mesh=new be,et(Q,it.instanceIndex,it.x,it.y,it.z,it.rotY),I.push(it),j.push(it)},ue="Usar Pedra de Amolar (+5 Durab.)",Te="Pegar Bateria (+50%)";Bt(St,V,{id:"whetstone_cabin",type:"whetstone",label:ue,instanceIndex:0,x:r+R.benchX-.12,y:.89,z:c+R.benchZ-.36,rotY:.5}),Bt(At,$,{id:"battery_cabin",type:"battery",label:Te,instanceIndex:0,x:r+R.benchX-.14,y:.908,z:c+R.benchZ+.38,rotY:0}),ut.forEach((Q,j)=>{const it=Lt.LANDMARKS[Q],Ct=.55+j*.9,Ot=it.x+Math.cos(Ct)*2.95,jt=it.z+Math.sin(Ct)*2.95;Bt(St,V,{id:`whetstone_${j}`,type:"whetstone",label:ue,instanceIndex:j+1,x:Ot,y:Tn(Ot,jt)+.1,z:jt,rotY:j*.5})}),yt.forEach((Q,j)=>{const it=Lt.LANDMARKS[Q],Ct=-1.15+j*1.05,Ot=it.x+Math.cos(Ct)*3.15,jt=it.z+Math.sin(Ct)*3.15;Bt(At,$,{id:`battery_${j}`,type:"battery",label:Te,instanceIndex:j+1,x:Ot,y:Tn(Ot,jt)+.1,z:jt,rotY:j*.7})}),f.add(St,At);const he=Nt([w0(.15,.62,3),...[0,1,2,3].map(Q=>{const j=Q/4*Math.PI*2;return de(w0(.018+Q%3*.008,.1+Q%2*.06,11+Q),Math.cos(j)*.33,Math.sin(Q*2.1)*.24,Math.sin(j)*.33,.3*Q,0,.35)})]),Ee={uTime:Ce.uTime,uTint:{value:new Zt}},mn=new Ke({uniforms:Ee,vertexShader:`
      varying vec3 vN; varying vec3 vV; varying vec3 vL;
      void main() {
        vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vN = mat3(modelMatrix) * mat3(instanceMatrix) * normal; vV = cameraPosition - w.xyz; vL = position;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      varying vec3 vN; varying vec3 vV; varying vec3 vL; uniform float uTime; uniform vec3 uTint;
      void main() {
        vec3 n = normalize(vN), v = normalize(vV);
        float f = pow(1.0 - abs(dot(n, v)), 2.2);
        vec3 r = reflect(-v, n);
        float glint = pow(max(dot(r, normalize(vec3(0.2, 0.7, -0.7))), 0.0), 18.0);
        // Parallax veins of light inside the stone
        vec3 p = vL * 9.0 - v * 1.3;
        float vein = pow(0.5 + 0.5 * sin(p.x * 1.7 + sin(p.y * 1.3 + uTime * 0.8) * 2.0 + p.z), 7.0);
        float pulse = 0.75 + 0.25 * sin(uTime * 1.9 + vL.y * 4.0);
        vec3 c = uTint * (0.10 + f * 1.5 + vein * 1.1 * pulse) + vec3(1.0) * glint * 0.7;
        gl_FragColor = vec4(c, 1.0);
      }`}),sn=new ui(he,mn,Lt.LANDMARKS.length);sn.frustumCulled=!1;const Oi=new dn(1,34,1,1);Oi.translate(0,17,0);const $e=new ui(Oi,new Ke({transparent:!0,depthWrite:!1,blending:di,side:Ue,uniforms:Ee,vertexShader:`
        varying vec2 vUv; varying float vD;
        void main() {
          vUv = uv;
          vec3 c = instanceMatrix[3].xyz; vec3 to = cameraPosition - c; vD = length(to.xz);
          vec3 r = normalize(vec3(to.z, 0.0, -to.x));
          float s = length(instanceMatrix[0].xyz);
          vec3 w = c + (r * position.x * (1.1 + vD * 0.012) + vec3(0.0, position.y, 0.0)) * s;
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
        }`,fragmentShader:`
        varying vec2 vUv; varying float vD; uniform float uTime; uniform vec3 uTint;
        void main() {
          float x = abs(vUv.x - 0.5) * 2.0;
          float a = exp(-x * x * 14.0) * 0.35 + exp(-x * x * 160.0) * 0.45;
          a *= pow(1.0 - vUv.y, 1.7) * smoothstep(0.0, 0.03, vUv.y) * (0.8 + 0.2 * sin(uTime * 1.6 + vUv.y * 11.0));
          a *= smoothstep(4.0, 16.0, vD) * exp(-vD * 0.0075);
          gl_FragColor = vec4(uTint * a * 0.42, 1.0);
        }`}),Lt.LANDMARKS.length);$e.frustumCulled=!1,Lt.LANDMARKS.forEach((Q,j)=>{const it=Tn(Q.x,Q.z);et($e,j,Q.x,it+1.2,Q.z),et(sn,j,Q.x,it+1.85,Q.z);const Ct={id:Q.id,type:"shard",label:`Coletar Fragmento: ${Q.name}`,shardName:Q.name,landmarkIndex:j,x:Q.x,y:it+1.85,z:Q.z,baseY:it+1.85,collected:!1,mesh:new be};I.push(Ct),w.push(Ct)}),f.add(sn,$e);const gn={x:l,z:u,mesh:S.mesh,isOpen:!1};function zi(Q,j){y.length=0,y.push(...x);for(let it=0;it<Math.min(Q,nt);it++)y.push({type:"cylinder",x:D[it].x,z:D[it].z,r:D[it].colR});for(const it of dt)y.push({type:"cylinder",x:it.x,z:it.z,r:it.colR});for(let it=0;it<Math.min(j,N.length);it++)N[it].colR>.5&&y.push({type:"cylinder",x:N[it].x,z:N[it].z,r:N[it].colR})}function Bi(Q){const j=typeof Q=="string"?Lt.QUALITY_PRESETS[Q]||Lt.QUALITY_PRESETS.high:Q||Lt.QUALITY_PRESETS.high,it=Math.min(j.treeCount,nt),Ct=Math.min(j.rockCount,N.length);Pt.setLimit(it),B.count=Ct,bt.setQuality(j.groundCover??1),p.castShadow=!!j.shadows;const Ot=j.shadowMapSize||1024;p.shadow.mapSize.x!==Ot&&(p.shadow.mapSize.set(Ot,Ot),p.shadow.map?.dispose(),p.shadow.map=null),zi(it,Ct)}Bi(e);let Cn=0,Pn=0,Ln=0;function Dn(Q,j){tt.compose(Ut.set(0,-100,0),ht.identity(),Z),Q.setMatrixAt(j,tt),Q.instanceMatrix.needsUpdate=!0}function Wn(Q){Dn($e,Q)}function yi(Q,j){return Math.abs(Q-r)<3.4&&j>c-2.9&&j<c+2.9}function ss(Q,j){const it=I.find(Ct=>Ct.id===Q);if(!it)return{ok:!1,message:"",tone:"muted",kind:"none"};if(it.type==="lore")return E.has(it.id)||(E.add(it.id),j&&j.stats&&(j.stats.notesRead=(j.stats.notesRead||0)+1)),j&&j.progression&&(j.progression.activeLore={title:it.loreTitle,body:it.loreBody}),t?.emit?.("lore:open",{id:it.id,title:it.loreTitle,body:it.loreBody}),{ok:!0,message:it.loreTitle,tone:"lore",kind:"lore"};if(it.collected)return{ok:!1,message:"",tone:"muted",kind:it.type};if(it.type==="flashlight")return it.collected=!0,it.mesh.visible=!1,j&&j.inventory&&(j.inventory.hasFlashlight=!0,j.inventory.flashlightOn=!0,j.inventory.battery=Lt.FLASHLIGHT_MAX_BATTERY),t?.emit?.("item:pickup",{id:it.id,type:it.type,label:it.label}),{ok:!0,message:"Lanterna Tática equipada [F]",tone:"info",kind:"flashlight"};if(it.type==="weapon")return it.collected=!0,it.mesh.visible=!1,j&&j.inventory&&(j.inventory.hasWeapon=!0,j.inventory.weaponDurability=Lt.WEAPON_MAX_DURABILITY,j.inventory.maxDurability=Lt.WEAPON_MAX_DURABILITY),t?.emit?.("item:pickup",{id:it.id,type:it.type,label:it.label}),{ok:!0,message:`Facão Enferrujado equipado [LMB] (${Lt.WEAPON_MAX_DURABILITY} usos)`,tone:"info",kind:"weapon"};if(it.type==="whetstone"){const Ct=j&&j.inventory&&j.inventory.maxDurability||Lt.WEAPON_MAX_DURABILITY;return j&&j.inventory&&j.inventory.hasWeapon&&j.inventory.weaponDurability>=Ct?{ok:!1,message:"Seu facão já está com durabilidade máxima.",tone:"muted",kind:"whetstone"}:(it.collected=!0,it.mesh.visible=!1,Dn(St,it.instanceIndex),j&&j.inventory&&(j.inventory.hasWeapon=!0,j.inventory.maxDurability=Ct,j.inventory.weaponDurability=Ct),t?.emit?.("item:pickup",{id:it.id,type:it.type,label:it.label}),{ok:!0,message:`Facão afiado e restaurado (+${Ct} Durabilidade).`,tone:"good",kind:"whetstone"})}if(it.type==="battery"){const Ct=Lt.FLASHLIGHT_MAX_BATTERY;return j&&j.inventory&&j.inventory.hasFlashlight&&j.inventory.battery>=Ct?{ok:!1,message:"A bateria da lanterna já está cheia.",tone:"muted",kind:"battery"}:(it.collected=!0,it.mesh.visible=!1,Dn(At,it.instanceIndex),j&&j.inventory&&(j.inventory.battery=Math.min(Ct,(j.inventory.battery||0)+50)),t?.emit?.("item:pickup",{id:it.id,type:it.type,label:it.label}),{ok:!0,message:"Bateria recarregada (+50%).",tone:"good",kind:"battery"})}if(it.type==="shard"){it.collected=!0,it.mesh.visible=!1,Dn(sn,it.landmarkIndex),Wn(it.landmarkIndex),S.setLit(it.landmarkIndex,!0);let Ct=0;if(j&&j.progression){j.progression.collectedShardIds.includes(it.id)||j.progression.collectedShardIds.push(it.id),Ct=Math.min(Lt.TOTAL_SHARDS,j.progression.shardsCollected+1),j.progression.shardsCollected=Ct;const Ot=xc(Ct);j.progression.voidCorruption=Ot.corruption,Ot.index!==j.progression.voidPhaseIndex&&(j.progression.voidPhaseIndex=Ot.index,j.progression.voidPhaseName=Ot.name,Ln=Ot.index,t?.emit?.("void:phase",{index:Ot.index,name:Ot.name,corruption:Ot.corruption,shardsCollected:Ct}))}else{Ct=w.filter(jt=>jt.collected).length;const Ot=xc(Ct);Ot.index!==Ln&&(Ln=Ot.index,t?.emit?.("void:phase",{index:Ot.index,name:Ot.name,corruption:Ot.corruption,shardsCollected:Ct}))}return t?.emit?.("item:pickup",{id:it.id,type:"shard",label:it.label,shardName:it.shardName,shardsCollected:Ct}),Ct>=Lt.TOTAL_SHARDS?(gn.isOpen=!0,j&&j.progression&&(j.progression.portalOpen=!0),t?.emit?.("portal:opened",{x:gn.x,z:gn.z}),{ok:!0,message:"Todos os fragmentos reunidos! O Portal do Vazio se abriu ao norte!",tone:"void",kind:"shard"}):{ok:!0,message:`Fragmento coletado: ${it.shardName} (${Ct}/${Lt.TOTAL_SHARDS})`,tone:"shard",kind:"shard"}}return{ok:!1,message:"",tone:"muted",kind:it.type}}function Zs(Q,j){let it=null,Ct=1/0;for(let Ot=0;Ot<w.length;Ot++){const jt=w[Ot];if(jt.collected)continue;const Jt=jt.x-Q,Xt=jt.z-j,Me=Jt*Jt+Xt*Xt;Me<Ct&&(Ct=Me,it=jt)}return it?{id:it.id,name:it.shardName,x:it.x,z:it.z,dist:Math.sqrt(Ct)}:{id:"portal",name:"Portal do Vazio",x:l,z:u,dist:Math.hypot(l-Q,u-j),isPortal:!0}}function L(){for(const Q of I)Q.collected=!1,Q.mesh&&(Q.mesh.visible=!0);E.clear();for(const Q of V)et(St,Q.instanceIndex,Q.x,Q.y,Q.z,Q.rotY);for(const Q of $)et(At,Q.instanceIndex,Q.x,Q.y,Q.z,Q.rotY);for(const Q of w)et(sn,Q.landmarkIndex,Q.x,Q.baseY,Q.z),et($e,Q.landmarkIndex,Q.x,Q.baseY-.65,Q.z);for(const Q of[St,At,sn,$e])Q.instanceMatrix.needsUpdate=!0;for(let Q=0;Q<Lt.TOTAL_SHARDS;Q++)S.setLit(Q,!1);gn.isOpen=!1,Pn=0,Cn=0,Ln=0}const st=[new Zt(.42,.72,1.15),new Zt(1.35,.72,.26),new Zt(1.35,.2,.12)],vt=new Zt(8366304),xt=new Zt(16738858),at=new qe,zt=new k().crossVectors(Mt,Us).normalize(),Gt=new k().crossVectors(Us,zt).normalize();let $t=-1,qt=0;function Qt(Q,j,it,Ct){const Ot=Math.min(Math.max(Q||0,0),.1),jt=j||0,Jt=it&&it.progression,Xt=Jt?Pi(Jt.voidCorruption>0?Jt.voidCorruption:(Jt.shardsCollected||0)/Lt.TOTAL_SHARDS,0,1):0;Cn=Bn(Cn,Xt,1-Math.exp(-Ot*1.4));const Me=Cn,fe=Ae(.18,.52,Me),je=Ae(.48,.85,Me),Jn=Ae(.8,1,Me);if(Ce.uTime.value=jt,Ce.uCorruption.value=Me,Ce.uWind.value=1+je*1.2,i.fog.color.copy(h.fog[0]).lerp(h.fog[1],fe).lerp(h.fog[2],je).lerp(h.fog[3],Jn),i.fog.density=d*(1+fe*.12+je*.1),p.color.copy(h.moon[0]).lerp(h.moon[1],fe).lerp(h.moon[2],je),p.intensity=v*(1-fe*.12),g.color.copy(h.sky[0]).lerp(h.sky[1],Ae(.28,.9,Me)),g.groundColor.copy(h.ground[0]).lerp(h.ground[1],Ae(.32,.92,Me)),Ct){if(Ce.uViewer.value.copy(Ct),Pt.update(Ct.x,Ct.z),p.castShadow){const on=m*2/p.shadow.mapSize.x;Ut.set(Ct.x,0,Ct.z-6);const Ze=Math.round(Ut.dot(zt)/on)*on-Ut.dot(zt),vn=Math.round(Ut.dot(Gt)/on)*on-Ut.dot(Gt);Ut.addScaledVector(zt,Ze).addScaledVector(Gt,vn),p.target.position.copy(Ut),p.position.copy(Ut).addScaledVector(Us,110),p.target.updateMatrixWorld()}let re=-1,Fe=2116;for(let on=0;on<b.length;on++){const Ze=b[on],vn=(Ze.x-Ct.x)**2+(Ze.z-Ct.z)**2;vn<Fe&&(Fe=vn,re=on)}re!==$t?(qt=Math.max(0,qt-Ot*2),qt===0&&($t=re,re>=0&&(X.position.set(b[re].x,b[re].y,b[re].z),X.color.copy(b[re].color)))):re>=0&&(qt=Math.min(1,qt+Ot*.9))}const Ge=Math.sin(jt*7.3)*.5+Math.sin(jt*17.9+1.2)*.3+Math.cos(jt*23.1)*.2;U.intensity=15*(1+Ge*.1),z.intensity=15*(1+Math.sin(jt*9.1+2)*.05+Ge*.05),J.intensity=3.5*(1+Ge*.3),X.intensity=$t>=0?b[$t].power*qt*(1+Ge*.12):0,Ee.uTint.value.copy(st[0]).lerp(st[1],Ae(.3,.78,Me)).lerp(st[2],Jn);for(let re=0;re<w.length;re++){const Fe=w[re];Fe.collected||(ht.setFromEuler(at.set(.08,jt*.55+re*.7,.06)),tt.compose(Ut.set(Fe.x,Fe.baseY+Math.sin(jt*1.5+re*.9)*.07,Fe.z),ht,Rt),sn.setMatrixAt(Fe.landmarkIndex,tt))}sn.instanceMatrix.needsUpdate=!0,sn.visible=$e.visible=!(Jt&&Jt.shardsCollected>=Lt.TOTAL_SHARDS);const Mi=gn.isOpen||Jt&&Jt.portalOpen?1:0;Mi&&(gn.isOpen=!0),Pn=Bn(Pn,Mi,1-Math.exp(-Ot*1.8)),S.uniforms.uOpen.value=Pn,S.uniforms.uLit.value=Me,S.light.color.copy(vt).lerp(xt,Math.max(Pn,fe*.7)),S.light.intensity=.9+Me*5+Pn*(30+Math.sin(jt*3.8)*4),F.update(jt,Ae(.46,.78,Me))}return{getHeightAt:Tn,colliders:y,interactables:I,consumeInteractable:ss,getNearestUncollectedShard:Zs,isInsideCabin:yi,portal:gn,setQuality:Bi,reset:L,update:Qt,lights:{moon:p,lamp:U},registerSpotShadow:Q=>ot(Q,!0),afterRender:()=>{O.visible=!1}}}function w0(i,t,e){const n=Ye(e+5),s=new pe(i*.72,i,t,6,1,!0),o=s.attributes.position,a=[];for(let d=0;d<6;d++)a.push([.8+n()*.45,(n()-.5)*t*.25]);for(let d=0;d<o.count;d++){const g=d%7%6;o.setXYZ(d,o.getX(d)*a[g][0],o.getY(d)+(o.getY(d)>0?a[g][1]:-a[g][1]*.6),o.getZ(d)*a[g][0])}const r=s.toNonIndexed(),c=Array.from(r.attributes.position.array),l=d=>Array.from({length:6},(g,v)=>[o.getX(d*7+v),o.getY(d*7+v),o.getZ(d*7+v)]),u=l(0),f=l(1);for(let d=0;d<6;d++)c.push(...u[d],...u[(d+1)%6],i*.15,t*.92,0),c.push(...f[(d+1)%6],...f[d],-i*.1,-t*.98,0);const h=new ye;return h.setAttribute("position",new se(c,3)),h.computeVertexNormals(),h}function kv(){const i=new Bc;i.moveTo(-.13,-.02),i.lineTo(.3,-.036),i.quadraticCurveTo(.44,-.038,.47,.03),i.lineTo(.3,.026),i.lineTo(-.13,.02);const t=new Ca(i,{depth:.003,bevelEnabled:!0,bevelThickness:.0015,bevelSize:.0015,bevelSegments:1});t.rotateX(-Math.PI/2);const e=de(new Eo(.017,.11,4,12),-.2,.003,0,0,0,Math.PI/2,1,1,1),n=[-.24,-.2,-.16].map(s=>_t(de(new pn(.018,.003,6,14),s,.003,0,0,Math.PI/2,0),6969932));return Gn([_t(t,16777215),_t(e,4863270),...n])}const Vv=(i,t,e)=>{let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function te(i,t,e){const n=Math.floor(i),s=Math.floor(t),o=Math.floor(e);let a=i-n,r=t-s,c=e-o;a=a*a*(3-2*a),r=r*r*(3-2*r),c=c*c*(3-2*c);let l=0;for(let u=0;u<8;u++){const f=u&1,h=u>>1&1,d=u>>2;l+=Vv(n+f,s+h,o+d)*(f?a:1-a)*(h?r:1-r)*(d?c:1-c)}return l*2-1}const ne=(i,t,e)=>i+(t-i)*e,Yt=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Re=(i,t,e)=>[ne(i[0],t[0],e),ne(i[1],t[1],e),ne(i[2],t[2],e)];function $s(i){const t=Object.keys(i),e={};t.forEach((s,o)=>e[s]=o);const n=()=>{const s={};return{bones:t.map(a=>{const[r,c,l,u]=i[a],f=new bu;if(f.name=a,u){const h=i[u];f.position.set(r-h[0],c-h[1],l-h[2]),s[u].add(f)}else f.position.set(r,c,l);return f.userData.rest=f.position.clone(),s[a]=f,f}),by:s}};return{names:t,index:e,defs:i,count:t.length,instantiate:n}}function Fi(i){const t=[];function e(s,o,a){const r=s.attributes.position,c=s.attributes.normal,l=r.count,u=new Float32Array(l*3),f=new Float32Array(l*4);let h=s.attributes.skinIndex?.array,d=s.attributes.skinWeight?.array;(!h||a)&&(h=new Uint16Array(l*4),d=new Float32Array(l*4));for(let v=0;v<l;v++){const p=r.getX(v),m=r.getY(v),M=r.getZ(v),y=o(p,m,M,c.getX(v),c.getY(v),c.getZ(v));if(u.set([y[0],y[1],y[2]],v*3),f.set([y[3]??0,y[4]??1,y[5]??1,y[6]??0],v*4),a){const x=a(p,m,M);let A=0;for(let T=0;T<Math.min(4,x.length);T++)A+=x[T][1];for(let T=0;T<Math.min(4,x.length);T++)h[v*4+T]=i.index[x[T][0]],d[v*4+T]=x[T][1]/(A||1)}}const g=s.index?s.index.array:Uint32Array.from({length:l},(v,p)=>p);return t.push({pos:r.array,nor:c.array,col:u,surf:f,si:h,sw:d,idx:g,count:l}),n}const n={flesh(s,o,a,r,c,{detail:l=null,soft:u=.09}={}){const f=s.map(h=>({...h,bone:i.index[h.bone]??0}));return e(Gc(f,o,a,r,{detail:l,bones:i.count,soft:u}),c)},part(s,o,a){return e(s,typeof a=="function"?a:()=>a,typeof o=="function"?o:()=>[[o,1]])},build(){let s=0,o=0;for(const f of t)s+=f.count,o+=f.idx.length;const a=(f,h,d)=>{const g=new f(s*d);let v=0;for(const p of t)g.set(p[h],v),v+=p.count*d;return g},r=new ye;r.setAttribute("position",new ae(a(Float32Array,"pos",3),3)),r.setAttribute("normal",new ae(a(Float32Array,"nor",3),3)),r.setAttribute("color",new ae(a(Float32Array,"col",3),3)),r.setAttribute("aSurf",new ae(a(Float32Array,"surf",4),4)),r.setAttribute("skinIndex",new ae(a(Uint16Array,"si",4),4)),r.setAttribute("skinWeight",new ae(a(Float32Array,"sw",4),4));const c=new Uint32Array(o);let l=0,u=0;for(const f of t){for(let h=0;h<f.idx.length;h++)c[l++]=f.idx[h]+u;u+=f.count}return r.setIndex(new ae(c,1)),r.computeBoundingSphere(),r}};return n}function zu(i,t){const e=t.map(n=>i.defs[n]);return(n,s,o)=>{let a=1e9,r=0,c=0;for(let l=0;l<e.length-1;l++){const u=e[l],f=e[l+1],h=[f[0]-u[0],f[1]-u[1],f[2]-u[2]],d=Math.min(1,Math.max(0,((n-u[0])*h[0]+(s-u[1])*h[1]+(o-u[2])*h[2])/(h[0]**2+h[1]**2+h[2]**2))),g=Math.hypot(n-u[0]-h[0]*d,s-u[1]-h[1]*d,o-u[2]-h[2]*d);g<a-1e-6&&(a=g,r=l,c=d)}return c<.5&&r>0?[[t[r],.5+c],[t[r-1],.5-c]]:c>=.5?[[t[r],1.5-c],[t[Math.min(r+1,t.length-1)],c-.5+1e-4]]:[[t[r],1]]}}function b0(i,{folds:t=9,depth:e=.05,tear:n=.25,seed:s=1,open:o=0,seg:a=72,rows:r=26,thick:c=0}={}){const l=[],u=[],f=d=>{const g=d*(i.length-1),v=Math.min(i.length-2,Math.floor(g)),p=g-v;return i[v].map((m,M)=>ne(m,i[v+1][M],p))};for(let d=0;d<=r;d++){const g=d/r,[v,p,m,M=0]=f(g);for(let y=0;y<=a;y++){const x=y/a,A=o/2+x*(Math.PI*2-o),T=Math.sin(A),R=Math.cos(A),b=te(T*2.2+s*7,g*1.6,R*2.2),_=1+(Math.sin(A*t+b*2.6+s)*.6+Math.sin(A*t*2.3+b*4+s*2)*.3)*e*Yt(0,.5,g)/Math.max(p,.05),C=Math.max(0,te(T*5.5+s,3.3,R*5.5)*.6+te(T*14+s,9.1,R*14)*.4+.25);if(l.push(T*(p+c)*_,v+C*n*Yt(.55,1,g),M+R*(m+c)*_),d<r&&y<a){const O=d*(a+1)+y;u.push(O,O+a+1,O+1,O+1,O+a+1,O+a+2)}}}const h=new ye;return h.setAttribute("position",new se(l,3)),h.setIndex(u),h.computeVertexNormals(),h}function yc(i,{triplanar:t=1.6,normal:e=1,metalness:n=0,wear:s=!1}={}){const o={uReveal:{value:0},uHit:{value:0},uWind2:{value:0},uGlow:{value:1},uGlowTint:{value:new Zt(1,1,1)},uTime:Ce.uTime,uWear:{value:0},uFill:{value:new Zt(0,0,0)}},a=cn(i,{triplanar:t,normal:e,metalness:n,vertexColors:!0,side:Ue,extend:{key:s?"creature-wear":"creature",apply(r){Object.assign(r.uniforms,o),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aSurf; varying vec4 vSurf; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            vSurf = aSurf;
            transformed += normal * aSurf.w * 0.09 * sin(uTime * 2.1 + position.y * 4.0 + position.x * 5.0);
            transformed.xz += aSurf.w * 0.06 * vec2(sin(uTime * 1.3 + position.z * 3.0), cos(uTime * 1.7 + position.x * 3.0));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
            varying vec4 vSurf; uniform float uReveal; uniform float uHit; uniform float uWind2; uniform float uGlow; uniform vec3 uGlowTint; uniform vec3 uFill;`).replace("diffuseColor.rgb *= triCol.rgb;","diffuseColor.rgb *= mix(vec3(1.0), triCol.rgb * 2.2, vSurf.z);").replace("float roughnessFactor = roughness * triCol.a;","float roughnessFactor = clamp(mix(1.0, triCol.a, vSurf.z) * vSurf.y, 0.08, 1.0);").replace("normal = normalize(normal + v * min(1.0, 1.6 / max(length(v), 1e-4)) *","normal = normalize(normal + vSurf.z * v * min(1.0, 1.6 / max(length(v), 1e-4)) *").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
            {
              float fr = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 2.2);
              totalEmissiveRadiance += vColor.rgb * uGlowTint * vSurf.x * uGlow;
              totalEmissiveRadiance += diffuseColor.rgb * uFill * (0.55 + 0.45 * normal.y + 0.25 * normal.x);
              // Cold sky rim keeps silhouettes readable at night
              totalEmissiveRadiance += vec3(0.012, 0.022, 0.040) * fr;
              totalEmissiveRadiance += vec3(1.7, 0.06, 0.03) * uReveal * (fr * 0.9 + 0.02);
              totalEmissiveRadiance += vec3(1.6, 0.30, 0.05) * uWind2 * fr * 0.6;
              totalEmissiveRadiance += vec3(1.0, 0.75, 0.5) * uHit * (0.10 + fr * 0.6);
            }`),s&&(r.fragmentShader=Hv(r.fragmentShader,t))}}});return a.userData.u=o,a}function Hv(i,t){return i.replace("#include <common>",`#include <common>
uniform float uWear;`).replace("#include <color_fragment>",`#include <color_fragment>
    {
      vec3 q = vTriPos / ${t.toFixed(4)};
      vec4 ny = vec4(0.225, 0.335, 0.155, 0.405), nd = vec4(0.011, 0.016, 0.010, 0.013);
      for (int i = 0; i < 4; i++) {
        if (uWear < float(i) + 0.5) break;
        float dy = q.y - ny[i], ex = q.x + 0.026 + max(0.0, q.y - 0.2) * 0.035;
        if (q.y > 0.09 && abs(dy) * 1.6 + sin(ex * 900.0) * 0.0008 < nd[i] - ex) discard;
        float line = dy - sin(q.x * 260.0 + float(i) * 2.0) * 0.0035 - q.x * (i == 1 ? 0.5 : -0.3);
        float reach = smoothstep(0.018, -0.004, q.x);
        diffuseColor.rgb *= 1.0 - 0.92 * smoothstep(0.0011, 0.0003, abs(line)) * reach * step(0.09, q.y);
      }
    }`)}const Dt=(i,t)=>i*t,Gv=_e.lerp,Da=(i,t)=>({...i,bone:t}),oe=(i,t,e,n,s,o=.05)=>Da(Be.cone(t,e,n,s,0,o),i),le=(i,t,e,n=.05,s=0)=>Da(Be.ellipsoid(t,e,0,n,!1,s),i),ln=(i,t,e=.03,n=0)=>Da(Be.ellipsoid(i,t,0,e,!0,n),"root"),Mc=(i,t,e)=>xe([[...i,e],[(i[0]+t[0])/2,(i[1]+t[1])/2,(i[2]+t[2])/2,e*.62],[...t,8e-4]],{sides:6,cap:!1}),wn=(i,t=7)=>xe(i,{sides:t,cap:!0,smooth:2});function Ro(i){const t={};for(const[e,n,s,o,a]of i)for(const r of[-1,1]){const c=r<0?"L":"R";t[e+c]=[n*r,s,o,a.endsWith("*")?a.slice(0,-1)+c:a]}return t}const Bu=[[[-.1,2.62,-.1],[-.36,2.98,-.34],[-.74,3.22,-.38],[-1.1,3.1,-.22],[-1.36,2.72,-.04],[-1.44,2.26,.1]],[[.1,2.62,-.1],[.34,3.02,-.36],[.66,3.38,-.44],[1.06,3.46,-.3],[1.4,3.18,-.1],[1.58,2.76,.06]],[[-.12,2.4,-.12],[-.46,2.52,-.42],[-.9,2.46,-.52],[-1.24,2.14,-.42],[-1.4,1.68,-.24],[-1.36,1.22,-.1]],[[.12,2.4,-.12],[.44,2.46,-.44],[.84,2.34,-.58],[1.18,1.98,-.5],[1.32,1.5,-.3],[1.24,1.06,-.16]]];function Wv(){const i={root:[0,0,0,null],hips:[0,1.76,0,"root"],spine:[0,2.08,0,"hips"],chest:[0,2.42,0,"spine"],neck:[0,2.78,0,"chest"],head:[0,2.98,.01,"neck"],...Ro([["arm",.255,2.68,0,"chest"],["fore",.325,1.96,-.03,"arm*"],["hand",.345,1.22,.05,"fore*"],["thigh",.105,1.72,0,"hips"],["shin",.125,.92,.02,"thigh*"],["foot",.13,.1,-.02,"shin*"]])};return Bu.forEach((t,e)=>t.slice(0,5).forEach((n,s)=>i[`t${e}_${s}`]=[...n,s?`t${e}_${s-1}`:"chest"])),$s(i)}function Xv(i){const t=Fi(i),e=[le("chest",[0,2.48,0],[.19,.3,.118],.05),oe("chest",[-.235,2.665,-.005],[.235,2.665,-.005],.07,.07,.12),oe("spine",[0,2.3,0],[0,1.98,0],.128,.118,.1),oe("hips",[0,1.98,0],[0,1.6,0],.125,.168,.08),le("hips",[0,1.55,0],[.185,.1,.135],.05)];for(const r of[-1,1]){const c=r<0?"L":"R";e.push(oe(`arm${c}`,[Dt(r,.262),2.66,0],[Dt(r,.325),1.96,-.03],.066,.05,.05),oe(`fore${c}`,[Dt(r,.325),1.96,-.03],[Dt(r,.345),1.3,.04],.05,.043,.03),oe(`thigh${c}`,[Dt(r,.098),1.66,0],[Dt(r,.125),.92,.02],.088,.06,.03),oe(`shin${c}`,[Dt(r,.125),.92,.02],[Dt(r,.13),.13,-.02],.06,.056,.03),le(`foot${c}`,[Dt(r,.135),.055,.075],[.052,.05,.165],.03))}t.flesh(e,[-.5,-.02,-.3],[.5,2.84,.34],.0205,(r,c,l,u,f,h)=>{const d=te(r*5,c*4,l*5)*.3+1;if(c<.105&&l>-.1)return[.01,.01,.011,0,.28,.1];const g=l>.03&&c>1.5&&c<2.27&&Math.abs(r-.012)<.012?.4:1,v=l>.05&&Math.hypot(r-.035,c-2.18)<.02?3:1,p=.021*d*g*v;return[p,p*1.02,p*1.12,0,.85,1]},{detail:(r,c,l)=>{const u=Math.exp(-(((c-1.96)/.17)**2))*Yt(.24,.29,Math.abs(r)),f=Math.exp(-(((c-.9)/.22)**2))*(c<1.3?1:0);return Math.sin(c*46+te(r*9,c*5,l*9)*5)*.0055*(u+f*.8+.12)+te(r*7,c*5,l*7)*.006}});const n=(r,c)=>{let l=.3;for(let u=0;u<40;u++){const f=fa(e,r,c,l);if(f<.002)break;l-=f*.8}return l},s=(r,c,l,u,f=8,h=16)=>{const d=[],g=[];for(let p=0;p<=h;p++){const m=ne(c,l,p/h),[M,y]=r(m);for(let x=0;x<=f;x++){const A=ne(M,y,x/f);if(d.push(A,m,n(A,m)+u),p<h&&x<f){const T=p*(f+1)+x;g.push(T,T+1,T+f+1,T+1,T+f+2,T+f+1)}}}const v=new ye;return v.setAttribute("position",new se(d,3)),v.setIndex(g),v.computeVertexNormals(),v},o=r=>(r-2.27)*.17;t.part(s(r=>[-o(r),o(r)],2.27,2.785,.012),"chest",(r,c)=>{const l=.4+te(r*20,c*9,1)*.05;return[l,l*.98,l*.93,0,.8,.25]}),t.part(s(r=>r>2.7?[-.022,.022]:[-.014-(2.7-r)*.035,.014+(2.7-r)*.035],2.285,2.78,.019,4,14),"chest",[.06,.004,.006,0,.45,.4]);for(const r of[-1,1])t.part(s(c=>{const l=[Dt(r,o(c)),Dt(r,o(c)+.012+Math.max(0,c-2.27)*.16*(c>2.62?1-(c-2.62)*3.2:1))];return r>0?l:[l[1],l[0]]},2.265,2.755,.02,5,16),"chest",(c,l)=>{const u=.03+te(c*20,l*9,1)*.004;return[u,u,u*1.1,0,.42,.5]});t.flesh([oe("neck",[0,2.72,-.02],[0,3.02,-.022],.056,.043,.03),le("head",[0,3.2,-.006],[.112,.15,.132],.04),le("head",[0,3.085,.036],[.07,.105,.078],.09),ln([-.045,3.185,.134],[.03,.024,.024],.07),ln([.045,3.185,.134],[.03,.024,.024],.07),le("head",[0,3.145,.11],[.012,.04,.018],.05),ln([0,3.062,.128],[.04,.006,.013],.035),ln([-.09,3.09,.055],[.02,.05,.04],.06),ln([.09,3.09,.055],[.02,.05,.04],.06)],[-.17,2.72,-.18],[.17,3.42,.18],.0125,(r,c,l)=>{const u=Math.abs(te(r*17,c*13,l*17)),f=Yt(.07,0,u)*.22*Yt(3.12,3.3,c),h=Math.exp(-(((Math.abs(r)-.045)/.03)**2)-((c-3.185)/.026)**2)*Yt(.05,.1,l),d=Math.exp(-((r/.04)**2)-((c-3.062)/.01)**2)*Yt(.05,.09,l),g=(.5+te(r*8,c*8,l*8)*.06)*(1-f)*(1-h*.62)*(1-d*.45)*ne(.62,1,Yt(2.78,2.98,c));return[g,g*.965,g*.89,.012,.46,0]},{soft:.05}),t.part(de(xe([[-.066,2.8,.01,.016],[0,2.775,.07,.018],[.066,2.8,.01,.016],[0,2.835,-.066,.016],[-.066,2.8,.01,.016]],{sides:6}),0,0,0),"chest",[.46,.45,.42,0,.8,0]);const a=(r,c)=>{const l=ne(.2,.52,Yt(.8,1.22,c));return[l,l*.95,l*.87,0,.5,0]};for(const r of[-1,1]){const c=r<0?"L":"R";t.part(de(new pe(.049,.05,.05,14),Dt(r,.345),1.285,.042),`fore${c}`,[.42,.41,.39,0,.8,0]),t.part(wn([[Dt(r,.345),1.3,.042,.027],[Dt(r,.347),1.21,.055,.031],[Dt(r,.349),1.13,.066,.034],[Dt(r,.349),1.09,.07,.02]],10),`hand${c}`,a);for(let l=0;l<5;l++){const u=l===4,f=u?.105:.032+l*.024,h=u?.2:[.3,.36,.38,.33][l],d=u?1.18:1.115,g=Dt(r,.349),v=(l-1.5)*.02;t.part(wn([[g,d,f,.013],[g+Dt(r,.012),d-h*.38,f+v*.7+(u?.05:0),.0105],[g+Dt(r,.004),d-h*.72,f+v+(u?.055:.01),.0085],[g-Dt(r,.02),d-h,f+v+.03,.002]]),`hand${c}`,a)}}return Bu.forEach((r,c)=>{const l=xe(r.map((u,f)=>[...u,.046*(1-f/5*.93)+.002]),{sides:8,cap:!0,smooth:5});t.part(l,zu(i,[0,1,2,3,4].map(u=>`t${c}_${u}`)),(u,f,h)=>{const d=.012+Math.max(0,te(u*12,f*12,h*12))*.015;return[d*1.25,d,d*1.1,0,.24,.15]})}),t.build()}function qv(i,t,e,n,s){const o=n==="CHASE",a=n==="WINDUP"||n==="ATTACK",r=n==="STAGGERED"||n==="FLEEING",c=Math.min(1.3,s*.32),l=e*(o?4.6:2.3);i.hips.position.y=i.hips.userData.rest.y+Math.sin(l*2)*.03*c,i.spine.rotation.set(a?.22:r?-.24:o?.16:.03,0,Math.sin(l)*.02),i.chest.rotation.set(a?.12:.02+Math.sin(e*1.1)*.012,0,0);const u=Math.sin(e*.7)>.86?Math.sin(e*34)*.1:0;i.neck.rotation.set(r?-.35:a?-.22:.02,Math.sin(e*.45)*.14,Math.sin(e*.31)*.12),i.head.rotation.set(o?-.12:.05,Math.sin(e*.9)*.08,Math.sin(e*.55)*.2+u);for(const d of[-1,1]){const g=d<0?"L":"R",v=Math.sin(l+(d<0?0:Math.PI));i[`thigh${g}`].rotation.set(-v*.4*c,0,0),i[`shin${g}`].rotation.set(Math.max(0,Math.sin(l+(d<0?0:Math.PI)+1.9))*.75*c,0,0),i[`foot${g}`].rotation.set(v*.12*c,0,0),a?(i[`arm${g}`].rotation.set(-1.55+Math.sin(e*13+d)*.05,0,d*.42),i[`fore${g}`].rotation.set(-.45,0,-d*.3),i[`hand${g}`].rotation.set(-.55+Math.sin(e*17+d)*.12,0,0)):r?(i[`arm${g}`].rotation.set(-.5,0,d*.75),i[`fore${g}`].rotation.set(-.9,0,0),i[`hand${g}`].rotation.set(.3,0,0)):(i[`arm${g}`].rotation.set((o?-.75:0)+v*.22*c,0,d*(o?.16:.03)),i[`fore${g}`].rotation.set((o?-.55:-.1)+v*.1*c,0,0),i[`hand${g}`].rotation.set(-.06+Math.sin(e*1.3+d)*.05,0,0))}const f=a?.34:o?.27:r?.36:.14,h=a?5.5:o?3.4:r?6.5:1.15;for(let d=0;d<4;d++){const g=d%2?1:-1;for(let v=0;v<5;v++){const p=i[`t${d}_${v}`],m=e*h+d*1.7-v*.85;p.rotation.set(Math.sin(m)*f+(a?.14:0),Math.cos(m*.8)*f*.7-(a||o?g*.16:0),Math.sin(m*.63+1)*f)}}}function Yv(){return $s({root:[0,0,0,null],hips:[0,.86,-.46,"root"],spine:[0,1,-.18,"hips"],chest:[0,1.02,.12,"spine"],neck:[0,1,.36,"chest"],head:[0,.98,.54,"neck"],jaw:[0,.915,.6,"head"],...Ro([["arm",.2,.98,.24,"chest"],["fore",.4,.66,0,"arm*"],["hand",.35,.115,.36,"fore*"],["thigh",.115,.84,-.46,"hips"],["shin",.28,.66,-.06,"thigh*"],["foot",.245,.13,-.46,"shin*"]])})}function $v(i){const t=Fi(i),e=[le("chest",[0,.95,.12],[.165,.15,.215],.05,.1),le("chest",[0,.985,.26],[.15,.095,.105],.06),oe("spine",[0,.985,.02],[0,.93,-.32],.085,.062,.09),le("hips",[0,.855,-.45],[.118,.088,.105],.07),oe("neck",[0,.995,.3],[0,.99,.5],.058,.047,.06)],n=r=>r>.3?1.055:r>-.05?1.085-(r-.12)**2*.6:1.06-(-.05-r)*.3;for(let r=0;r<15;r++){const c=.46-r*.068;e.push(le(c>.3?"neck":c>0?"chest":c>-.32?"spine":"hips",[0,n(c)-.004,c],[.013,.027,.017],.028))}for(const r of[-1,1]){const c=r<0?"L":"R";e.push(le("chest",[Dt(r,.105),1.06,.12],[.05,.02,.095],.045),le(`arm${c}`,[Dt(r,.2),.985,.235],[.056,.055,.06],.05),oe(`arm${c}`,[Dt(r,.2),.98,.24],[Dt(r,.4),.66,0],.043,.028,.03),le(`fore${c}`,[Dt(r,.404),.662,-.008],[.034,.036,.036],.03),oe(`fore${c}`,[Dt(r,.4),.66,0],[Dt(r,.372),.4,.17],.036,.027,.03),oe(`fore${c}`,[Dt(r,.372),.4,.17],[Dt(r,.35),.125,.35],.027,.021,.03),le(`hand${c}`,[Dt(r,.348),.075,.395],[.044,.026,.056],.03),le(`thigh${c}`,[Dt(r,.125),.845,-.455],[.066,.066,.07],.05),oe(`thigh${c}`,[Dt(r,.125),.84,-.45],[Dt(r,.28),.66,-.06],.054,.034,.04),le(`shin${c}`,[Dt(r,.284),.665,-.045],[.038,.042,.038],.03),oe(`shin${c}`,[Dt(r,.28),.66,-.06],[Dt(r,.262),.38,-.28],.037,.028,.03),oe(`shin${c}`,[Dt(r,.262),.38,-.28],[Dt(r,.245),.12,-.47],.026,.021,.03),oe(`foot${c}`,[Dt(r,.245),.11,-.47],[Dt(r,.27),.045,-.3],.029,.023,.03))}const s=[.09,.06,.045],o=(r,c,l)=>{const u=te(r*9,c*9,l*9),f=Yt(.06,0,Math.abs(te(r*14+5,c*14,l*14)))*.35;let h=Re([.62,.6,.565],[.5,.44,.415],Yt(-.3,.5,u));h=Re(h,[.3,.2,.23],f),h=Re(h,s,Yt(.5,.08,c)*.8);const d=Math.abs(r)>.05&&l>-.1&&l<.28&&c<1.03?Yt(.2,-.9,Math.cos((l-c*.35)*118))*.45:0;return[...Re(h,[.17,.11,.105],d),0,.92,.85]};t.flesh(e,[-.5,0,-.62],[.5,1.16,.56],.0165,o,{soft:.07,detail:(r,c,l)=>{let u=te(r*16,c*16,l*16)*.0035;const f=Yt(.03,.09,Math.abs(r))*Yt(1.04,.98,c);return l>-.1&&l<.28&&Math.abs(r)<.19&&(u+=-Math.cos((l-c*.35)*118)*.0075*f),u}}),t.flesh([le("head",[0,1.025,.585],[.083,.088,.118],.03),le("head",[0,.985,.675],[.058,.06,.07],.05),oe("neck",[0,.99,.46],[0,1,.55],.05,.05,.04),oe("head",[-.068,.995,.655],[.068,.995,.655],.019,.019,.03),le("jaw",[0,.88,.66],[.05,.022,.07],.02,.36),oe("jaw",[-.056,.96,.585],[-.044,.885,.65],.015,.013,.02),oe("jaw",[.056,.96,.585],[.044,.885,.65],.015,.013,.02),ln([-.036,1.01,.735],[.026,.021,.04],.016),ln([.036,1.01,.735],[.026,.021,.04],.016),ln([0,.965,.745],[.011,.013,.02],.01),ln([0,.915,.69],[.042,.027,.075],.012)],[-.13,.81,.44],[.13,1.14,.8],.0098,(r,c,l)=>{const u=o(r,c,l),f=Math.exp(-(((Math.abs(r)-.036)/.027)**2)-((c-1.01)/.024)**2)*Yt(.66,.7,l),h=Math.exp(-((r/.046)**2)-((c-.915)/.04)**2)*Yt(.58,.66,l);return[...Re(Re([u[0],u[1],u[2]],[.035,.014,.014],Math.min(1,f*1.15)),[.07,.006,.006],Math.min(1,h*1.25)),0,h>.4?.35:.85,.7*(1-h)]},{soft:.03,detail:(r,c,l)=>te(r*30,c*30,l*30)*.0018});for(const r of[-1,1]){t.part(de(new gi(.0088,10,8),Dt(r,.036),1.009,.715),"head",[1,.72,.36,5,.2,0]);for(let u=0;u<6;u++){const f=.12+u*.24,h=Dt(r,Math.sin(f)*.043),d=.668+Math.cos(f)*.058,g=.021+u*7%3*.006+(u===1?.012:0);t.part(Mc([h,.945,d],[h*.92,.945-g,d+.004],.0052),"head",[.52,.44,.28,0,.35,0]),t.part(Mc([h*.94,.888,d-.012],[h*.9,.888+g*.95,d-.004],.005),"jaw",[.5,.42,.27,0,.35,0])}const c=r<0?"L":"R",l=(u,f,h)=>{const d=Yt(.4,.56,h);return[ne(.15,.028,d),ne(.105,.022,d),ne(.085,.02,d),0,ne(.8,.28,d),0]};for(let u=0;u<4;u++){const f=(u-1.5)*.026,h=Dt(r,.348)+f,d=[.21,.26,.255,.2][u];t.part(wn([[h,.078,.415,.0135],[h+f*.55,.108,.415+d*.36,.0115],[h+f*.9,.07,.415+d*.7,.0088],[h+f*1.1,.006,.415+d*1.12,.0015]]),`hand${c}`,l),t.part(wn([[Dt(r,.268)+f*.7,.045,-.31,.0125],[Dt(r,.275)+f*1.1,.05,-.235,.01],[Dt(r,.28)+f*1.3,.008,-.165,.002]]),`foot${c}`,[.085,.058,.045,0,.7,0])}t.part(wn([[Dt(r,.318),.085,.375,.012],[Dt(r,.268),.075,.425,.009],[Dt(r,.246),.012,.485,.0015]]),`hand${c}`,l)}return t.build()}function Zv(i,t,e,n,s){const o=n==="CHASE",a=n==="WINDUP"||n==="ATTACK",r=n==="STAGGERED",c=Math.min(1.35,s*.36),l=e*(o?10.5:4.4),u=i.hips,f=Math.sin(e*2.6)*.02;if(a)u.position.y=u.userData.rest.y-.02,u.rotation.set(-.62,0,0),i.spine.rotation.set(-.3,0,0),i.chest.rotation.set(-.12,0,Math.sin(e*20)*.03),i.neck.rotation.set(.62,0,0),i.head.rotation.set(.42,Math.sin(e*23)*.1,Math.sin(e*17)*.12),i.jaw.rotation.x=.55;else{u.position.y=u.userData.rest.y+Math.abs(Math.sin(l))*.09*c-(r?.1:0),u.rotation.set(r?-.22:Math.sin(l)*.11*c,0,Math.sin(l*.5)*.05*c),i.spine.rotation.set(-Math.sin(l+.7)*.16*c+f,Math.sin(l*.5)*.08,0),i.chest.rotation.set(Math.sin(l+1.1)*.1*c+f,0,0),i.neck.rotation.set(r?-.5:-.08-Math.sin(l)*.08*c,Math.sin(e*1.4)*.22*(o?.2:1),0);const h=Math.sin(e*.9)>.8?Math.sin(e*41)*.12:0;i.head.rotation.set(-.06,Math.sin(e*1.1)*.12,Math.sin(e*.7)*.22+h),i.jaw.rotation.x=o?.3+Math.sin(e*9)*.1:.02+Math.max(0,Math.sin(e*1.9))*.14}for(const h of[-1,1]){const d=h<0?"L":"R",g=l+(h<0?0:o?.7:Math.PI);if(a)i[`arm${d}`].rotation.set(-.85+Math.sin(e*15+h)*.05,0,h*.75),i[`fore${d}`].rotation.set(-.85,0,h*.25),i[`hand${d}`].rotation.set(-.35,0,0),i[`thigh${d}`].rotation.set(.58,0,0),i[`shin${d}`].rotation.set(.02,0,0),i[`foot${d}`].rotation.set(.02,0,0);else{const v=Math.sin(g);i[`arm${d}`].rotation.set(-v*.55*c-(r?.5:0),0,r?h*.4:0),i[`fore${d}`].rotation.set(-Math.max(0,Math.cos(g))*.7*c,0,0),i[`hand${d}`].rotation.set(Math.max(0,Math.cos(g))*.6*c,0,0);const p=Math.sin(g+(o?2.4:Math.PI*.8));i[`thigh${d}`].rotation.set(-p*.5*c,0,0),i[`shin${d}`].rotation.set(Math.max(0,Math.cos(g+2.4))*.55*c,0,0),i[`foot${d}`].rotation.set(p*.25*c,0,0)}}t.uGlow.value=a?2.2:o?1.5:1,t.uGlowTint.value.setRGB(1,a?.35:o?.65:1,a?.2:1)}function Kv(){return $s({root:[0,0,0,null],hips:[0,3.68,0,"root"],spine:[0,4.25,.02,"hips"],chest:[0,4.95,0,"spine"],neck:[0,5.75,-.02,"chest"],head:[0,6.85,.05,"neck"],...Ro([["arm",.56,5.52,0,"chest"],["fore",.76,3.92,-.1,"arm*"],["hand",.8,2.12,.14,"fore*"],["thigh",.24,3.62,0,"hips"],["shin",.33,1.92,.1,"thigh*"],["foot",.36,.2,-.06,"shin*"]])})}function jv(i,t,e){const n=[];for(let r=0;r<=16;r++){const c=r/16;n.push(new Ft(.075+(i-.075)*Math.pow(c,2.3)+(r===16?.012:0),c*t))}for(let r=16;r>=2;r--){const c=r/16;n.push(new Ft((.075+(i-.075)*Math.pow(c,2.3))*.93-.004,c*t-.004))}n.push(new Ft(0,.12*t));const o=new ns(n,30);o.rotateX(Math.PI/2);const a=o.attributes.position;for(let r=0;r<a.count;r++){const c=1+te(a.getX(r)*3+e,a.getY(r)*3,a.getZ(r)*3)*.05;a.setXY(r,a.getX(r)*c,a.getY(r)*c)}return o.computeVertexNormals(),o}function Jv(i){const t=Fi(i),e=[le("chest",[0,5.08,.02],[.44,.6,.3],.12),oe("chest",[-.5,5.52,-.02],[.5,5.52,-.02],.125,.125,.22),oe("spine",[0,4.6,-.03],[0,3.95,-.03],.15,.135,.22),le("hips",[0,3.72,0],[.3,.19,.19],.16),oe("neck",[0,5.6,-.02],[0,6.05,-.02],.155,.095,.2),oe("neck",[0,6.05,-.02],[0,6.95,.04],.09,.1,.06)];for(let a=0;a<12;a++){const r=5.62-a*.155;e.push(le(r>4.6?"chest":r>4?"spine":"hips",[0,r,r>4.55?-.27+Math.abs(r-5.05)*.1:-.17],[.04,.05,.065],.06))}for(const a of[-1,1]){const r=a<0?"L":"R";e.push(le(`arm${r}`,[Dt(a,.56),5.5,0],[.155,.165,.15],.1),oe(`arm${r}`,[Dt(a,.57),5.5,0],[Dt(a,.76),3.92,-.1],.105,.068,.06),le(`fore${r}`,[Dt(a,.76),3.92,-.11],[.092,.11,.095],.06),oe(`fore${r}`,[Dt(a,.76),3.92,-.1],[Dt(a,.775),3.2,0],.086,.07,.05),oe(`fore${r}`,[Dt(a,.775),3.2,0],[Dt(a,.8),2.14,.14],.066,.05,.05),le(`hand${r}`,[Dt(a,.805),1.96,.17],[.06,.17,.11],.06),oe(`thigh${r}`,[Dt(a,.22),3.62,0],[Dt(a,.33),1.92,.1],.14,.082,.1),le(`shin${r}`,[Dt(a,.33),1.93,.13],[.1,.125,.095],.06),oe(`shin${r}`,[Dt(a,.33),1.92,.1],[Dt(a,.345),1.2,0],.092,.08,.06),oe(`shin${r}`,[Dt(a,.345),1.2,0],[Dt(a,.36),.18,-.06],.074,.056,.06),oe(`foot${r}`,[Dt(a,.36),.12,-.1],[Dt(a,.385),.055,.4],.088,.062,.07))}const n=(a,r,c)=>{const l=te(a*2.4,r*2,c*2.4),u=te(a*14,r*1.8,c*14);let f=Re([.4,.255,.185],[.21,.12,.095],Yt(-.4,.4,l));return f=Re(f,[.075,.04,.034],Yt(.1,.55,u)*.8),f=Re(f,[.055,.04,.032],Yt(1.4,.1,r)*.7),[...f,0,.95,1]};t.flesh(e,[-1,-.02,-.42],[1,7,.5],.045,n,{soft:.22,detail:(a,r,c)=>{let l=Math.sin(Math.atan2(c,a)*7+te(a*2,r*.9,c*2)*5)*.01+te(a*5,r*3,c*5)*.014;return r>4.5&&r<5.42&&Math.abs(a)<.5&&(l+=-Math.cos((r-Math.abs(a)*.35)*48)*.024*Yt(.03,.14,Math.abs(a))*Yt(4.5,4.65,r)),l}});for(let a=0;a<5;a++){const r=a*1.27,c=[];for(let l=0;l<=9;l++){const u=l/9,f=r+u*(a%2?3.4:-2.8),h=ne(.2,.115,Yt(0,.35,u))+Math.sin(u*Math.PI*3+a)*.018;c.push([Math.cos(f)*h,5.55+u*1.28,-.02+u*.05+Math.sin(f)*h,.019])}t.part(xe(c,{sides:6}),"neck",[.03,.026,.025,0,.5,.2])}const s=(a,r,c)=>{const l=te(a*5,r*5,c*5)+te(a*15,r*15,c*15)*.4;return[...Re([.215,.205,.175],[.15,.058,.026],Yt(-.25,.35,l)),0,ne(.55,.95,Yt(-.2,.4,l)),.25]};[{bell:.46,len:.98,m:new ee().compose(new k(-.1,7.1,.1),new Rn().setFromEuler(new qe(.1,-.42,.06)),new k(1,1,1))},{bell:.4,len:.9,m:new ee().compose(new k(.12,6.78,.06),new Rn().setFromEuler(new qe(-.06,.62,-.05)),new k(1,1,1))}].forEach(({bell:a,len:r,m:c},l)=>{const u=c.clone().invert(),f=new k;t.part(jv(a,r,l*9).applyMatrix4(c),"head",(h,d,g,v,p,m)=>{f.set(h,d,g).applyMatrix4(u);const M=new k(v,p,m).transformDirection(u);if(!(M.x*f.x+M.y*f.y<0||f.z<r*.14))return s(h,d,g);const x=Yt(r,r*.25,f.z);return[ne(.16,.24,x),ne(.045,.012,x),ne(.03,.008,x),x*.55,.32,.4]});for(let h=0;h<18;h++){const d=h/18*Math.PI*2+l,g=a*.9,v=.085+h*5%4*.022,p=Mc([Math.cos(d)*g,Math.sin(d)*g,r-.035],[Math.cos(d)*(g-v),Math.sin(d)*(g-v),r+.02],.017);t.part(p.applyMatrix4(c),"head",[.5,.43,.29,0,.4,0])}t.part(de(new pn(a*1.01,.018,7,34),0,0,r).applyMatrix4(c),"head",s)}),t.part(Gn([de(new pe(.135,.15,.72,14),0,6.96,.03),de(new pe(.165,.165,.05,14),0,6.66,.03),de(new pe(.165,.165,.05,14),0,7.3,.03),de(new pe(.01,.022,.62,6),.03,7.6,0,.05,0,-.1)]),"head",s);for(const a of[-1,1]){const r=a<0?"L":"R",c=(l,u)=>{const f=Yt(1.55,1.05,u);return[ne(.24,.035,f),ne(.14,.026,f),ne(.105,.022,f),0,ne(.9,.4,f),ne(.6,0,f)]};for(let l=0;l<4;l++){const u=.09+l*.06,f=[.8,.98,.95,.76][l],h=Dt(a,.805),d=(l-1.5)*.07;t.part(wn([[h,1.9,u,.036],[h+Dt(a,.05),1.86-f*.38,u+d*.6+.03,.03],[h+Dt(a,.02),1.86-f*.7,u+d+.04,.024],[h-Dt(a,.07),1.86-f,u+d+.1,.003]]),`hand${r}`,c)}t.part(wn([[Dt(a,.79),2.02,.24,.034],[Dt(a,.74),1.82,.4,.027],[Dt(a,.69),1.56,.45,.003]]),`hand${r}`,c);for(let l=0;l<3;l++){const u=(l-1)*.075;t.part(wn([[Dt(a,.385)+u*.7,.07,.36,.045],[Dt(a,.395)+u*1.3,.09,.52,.036],[Dt(a,.4)+u*1.6,.012,.7,.004]]),`foot${r}`,[.055,.036,.03,0,.7,.3])}}return t.build()}function Qv(i,t,e,n,s){const o=n==="CHASE",a=n==="WINDUP"||n==="ATTACK",r=n==="STAGGERED",c=Math.min(1.2,s*.34),l=e*(o?3.1:1.7);i.hips.position.y=i.hips.userData.rest.y+Math.sin(l*2)*.1*c-(a?.18:0),i.hips.rotation.set(0,Math.sin(l)*.06*c,0),i.spine.rotation.set(a?.32:r?-.2:o?.16:.08,0,Math.sin(l)*.04*c),i.chest.rotation.set(a?.26:.06+Math.sin(e*.9)*.015,Math.sin(l)*.05*c,0),i.neck.rotation.set(a?.1:-.08+Math.sin(e*.5)*.05,0,Math.sin(e*.37)*.07),a?i.head.rotation.set(.45+Math.sin(e*30)*.03,Math.sin(e*27)*.04,0):r?i.head.rotation.set(-.3,Math.sin(e*10)*.4,.3):i.head.rotation.set(o?.28:.1,Math.sin(e*(o?1.4:.42))*(o?.35:1.25),Math.sin(e*.61)*.14);for(const u of[-1,1]){const f=u<0?"L":"R",h=l+(u<0?0:Math.PI);i[`thigh${f}`].rotation.set(-Math.sin(h)*.46*c-(a?.22:0),0,0),i[`shin${f}`].rotation.set(Math.max(0,Math.sin(h+1.9))*.8*c+(a?.36:0),0,0),i[`foot${f}`].rotation.set(Math.sin(h)*.16*c-(a?.14:0),0,0),a?(i[`arm${f}`].rotation.set(-1.25,0,u*.42),i[`fore${f}`].rotation.set(-.55,0,-u*.22),i[`hand${f}`].rotation.set(-.35,0,0)):(i[`arm${f}`].rotation.set(Math.sin(h)*.3*c-(o?.3:.04)-(r?.4:0),0,u*(r?.5:.05)),i[`fore${f}`].rotation.set(-.16-Math.max(0,-Math.sin(h))*.25*c,0,0),i[`hand${f}`].rotation.set(-.1+Math.sin(e*.8+u)*.07,0,0))}t.uGlow.value=a?9:o?3+Math.sin(e*6)*1.2:.6}function tx(){return $s({root:[0,0,0,null],hips:[0,.86,0,"root"],chest:[0,1.34,0,"hips"],neck:[0,1.58,.05,"chest"],head:[0,1.7,.11,"neck"],...Ro([["arm",.21,1.5,.01,"chest"],["fore",.33,1.1,0,"arm*"],["hand",.33,.7,.14,"fore*"]])})}function ex(i){const t=Fi(i),e=(o,a,r,c,l,u)=>{const h=.026*(1+te(o*6,a*3,r*6)*.5)*ne(.55,1,Yt(0,.6,a)),d=Yt(.45,.02,a)*.02;return[h+d,h*.94+d*.72,h*.98+d*.5,0,1,1,Yt(.75,.05,a)*.9]},n=(o,a)=>{const r=Yt(.75,1.3,a),c=Yt(.65,.15,a);return[["chest",r],["hips",(1-r)*(1-c)+.001],["root",(1-r)*c]]};t.part(b0([[1.6,.1,.09,.02],[1.53,.235,.15,0],[1.36,.265,.175,-.01],[1,.245,.185,-.01],[.55,.33,.27,-.03],[.02,.47,.4,-.05]],{folds:8,depth:.05,tear:.42,seed:3,rows:34,seg:84}),n,e),t.part(b0([[1.63,.105,.095,.02],[1.55,.262,.172,0],[1.34,.318,.21,-.01],[1.05,.33,.235,-.02]],{folds:11,depth:.03,tear:.24,seed:8,rows:18,seg:84}),n,(o,a,r)=>{const c=.034*(1+te(o*7,a*4,r*7)*.45);return[c,c*.93,c*.95,0,1,1,Yt(1.35,1.05,a)*.35]}),t.flesh([le("head",[0,1.755,.035],[.17,.205,.185],.04),oe("head",[0,1.86,-.03],[0,1.8,-.22],.11,.03,.1),oe("neck",[0,1.6,.02],[0,1.52,0],.125,.15,.08),ln([0,1.735,.19],[.128,.168,.19],.02)],[-.25,1.46,-.28],[.25,2.02,.28],.0155,(o,a,r)=>{const c=e(o,a+1,r),l=Yt(.142,.118,Math.hypot(o/1,(a-1.735)/1.31))*Yt(0,.05,r);return[c[0]*ne(1.2,.25,l),c[1]*ne(1.2,.25,l),c[2]*ne(1.2,.25,l),0,1,1,0]},{soft:.08,detail:(o,a,r)=>Math.sin(a*34+te(o*5,a*4,r*5)*6)*.0045+te(o*9,a*9,r*9)*.006});const s=o=>1.628+o*o*7.4;t.flesh([le("head",[0,1.745,.08],[.093,.128,.1],.03),le("head",[0,1.655,.108],[.066,.068,.07],.05),le("head",[0,1.725,.18],[.01,.03,.012],.03),le("head",[-.052,1.705,.148],[.024,.02,.022],.03),le("head",[.052,1.705,.148],[.024,.02,.022],.03),ln([-.037,1.772,.182],[.023,.021,.034],.014),ln([.037,1.772,.182],[.023,.021,.034],.014),Da(Be.fn((o,a,r)=>Math.max(Math.abs(a-s(o))-.029*Math.sqrt(Math.max(0,1-(o/.082)**2)),Math.abs(o)-.082,.085-r),0,.006,!0),"root")],[-.13,1.56,-.04],[.13,1.9,.22],.0078,(o,a,r)=>{const c=Math.exp(-(((Math.abs(o)-.037)/.026)**2)-((a-1.772)/.025)**2)*Yt(.1,.14,r),l=Yt(.02,0,Math.abs(a-s(o))-.029*Math.sqrt(Math.max(0,1-(o/.084)**2)))*Yt(.094,.08,Math.abs(o)),u=Yt(.035,0,Math.abs(te(o*22+3,a*16,4.4)))*.55;let f=Re([.66,.645,.6],[.4,.36,.34],Yt(0,.6,te(o*14,a*14,r*14)));return f=Re(f,[.1,.05,.05],u),f=Re(f,[.02,.008,.008],Math.min(1,c*1.4)),f=Re(f,[.085,.004,.005],Math.min(1,l*1.1)),[...f,.03*(1-c)*(1-l),l>.4?.3:.42,0]},{soft:.03});for(const o of[-1,1])t.part(de(new gi(.007,10,8),Dt(o,.037),1.771,.158),"head",[1,.95,.85,6,.2,0]);for(const o of[1,-1])for(let a=0;a<15;a++){const r=te(a*3.7,o*5.1,2.2),c=(a-7)*.0106+r*.0018,l=.029*Math.sqrt(Math.max(0,1-(c/.083)**2))*(.94+r*.22)-.001,u=.158-c*c*7.5-(o<0?.005:0),f=new pe(o>0?.0054:.0034,o>0?.0034:.0054,l,7,1);t.part(de(f,c,s(c)+o*(l/2+6e-4),u,0,0,c*5+r*.16),"head",[.66+r*.1,.56+r*.1,.36+r*.08,.3,.25,0])}for(const o of[-1,1]){const a=o<0?"L":"R",r=zu(i,[`arm${a}`,`fore${a}`,`hand${a}`]);t.part(xe([[Dt(o,.17),1.5,0,.08],[Dt(o,.27),1.32,-.01,.078],[Dt(o,.33),1.1,0,.074],[Dt(o,.335),.94,.05,.084],[Dt(o,.335),.8,.11,.1]],{sides:14,cap:!1,smooth:3}),r,e);const c=(l,u)=>{const f=Yt(.62,.36,u);return[ne(.46,.05,f),ne(.42,.036,f),ne(.38,.032,f),0,ne(.6,.3,f),0]};t.part(wn([[Dt(o,.332),.98,.04,.026],[Dt(o,.333),.78,.115,.019],[Dt(o,.332),.69,.145,.028],[Dt(o,.332),.62,.165,.022]],9),`hand${a}`,c);for(let l=0;l<5;l++){const u=l===4,f=u?.185:.125+l*.02,h=u?.17:[.25,.31,.32,.27][l],d=u?.69:.64,g=Dt(o,.332),v=(l-1.5)*.02;t.part(wn([[g,d,f,.0105],[g+Dt(o,.018),d-h*.36,f+v*.6+(u?.05:.012),.0085],[g+Dt(o,.006),d-h*.68,f+v+(u?.06:.03),.0066],[g-Dt(o,.028),d-h,f+v+.055,.001]],6),`hand${a}`,c)}}return t.build()}function nx(i,t,e,n,s){const o=n==="CHASE",a=n==="WINDUP"||n==="ATTACK",r=n==="STAGGERED",c=Math.max(0,Math.sin(e*2.7)),l=c*c*Math.sin(e*(o||a?31:17)),u=Math.min(.3,s*.07);i.root.position.y=Math.sin(e*1.9)*.035+.03,i.hips.rotation.set(r?-.28:a?.16:u,Math.sin(e*1.3)*.05,l*.03),i.chest.rotation.set(a?.2:.1+u*.6,0,l*.06),i.neck.rotation.set(a?-.3:-.1-u,l*.1,0),i.head.rotation.set(r?-.35:0,l*.12,Math.sin(e*.63)*.34+l*.22);for(const f of[-1,1]){const h=f<0?"L":"R";if(a)i[`arm${h}`].rotation.set(-1.75+Math.sin(e*19+f)*.06,0,f*.55),i[`fore${h}`].rotation.set(-.55,0,-f*.25),i[`hand${h}`].rotation.set(-.5,0,0);else{const d=o?-1.1:r?-.5:-.12;i[`arm${h}`].rotation.set(d+Math.sin(e*(o?7:1.6)+f)*.1,0,f*(r?.6:.08)),i[`fore${h}`].rotation.set(o?-.45:-.3,0,0),i[`hand${h}`].rotation.set(-.15+l*.2,0,0)}}t.uGlow.value=a?2.4:o?1.6:1}function ix(){return $s({root:[0,0,0,null],hips:[0,.96,0,"root"],spine:[0,1.16,0,"hips"],chest:[0,1.38,0,"spine"],neck:[0,1.6,.02,"chest"],head:[0,1.7,.05,"neck"],...Ro([["arm",.215,1.52,0,"chest"],["fore",.285,1.2,-.02,"arm*"],["hand",.305,.9,.05,"fore*"],["thigh",.1,.94,0,"hips"],["shin",.115,.5,.02,"thigh*"],["foot",.12,.09,-.02,"shin*"]])})}function sx(i){const t=Fi(i),e=[le("chest",[0,1.38,0],[.205,.22,.142],.06),oe("chest",[-.18,1.515,-.005],[.18,1.515,-.005],.08,.08,.12),oe("spine",[0,1.26,0],[0,1.04,0],.16,.158,.1),le("hips",[0,.955,0],[.172,.085,.135],.05),le("hips",[0,.885,0],[.15,.085,.12],.04)];for(const c of[-1,1]){const l=c<0?"L":"R";e.push(oe(`arm${l}`,[Dt(c,.215),1.505,0],[Dt(c,.285),1.2,-.02],.074,.06,.05),oe(`fore${l}`,[Dt(c,.285),1.2,-.02],[Dt(c,.303),.955,.038],.06,.052,.03),oe(`thigh${l}`,[Dt(c,.096),.9,0],[Dt(c,.115),.5,.02],.086,.064,.03),oe(`shin${l}`,[Dt(c,.115),.5,.02],[Dt(c,.12),.12,-.015],.064,.064,.03),le(`foot${l}`,[Dt(c,.125),.058,.055],[.052,.058,.142],.025))}t.flesh(e,[-.45,-.02,-.26],[.45,1.64,.28],.0165,(c,l,u)=>{const f=1+te(c*6,l*5,u*6)*.35,h=Yt(.12,.45,te(c*5+9,l*5,u*5))*Yt(0,.08,u)*Yt(.85,1.15,l);if(l<.115)return[.018*f,.015*f,.013*f,0,.6,.4];if(l<.955&&Math.abs(c)<.24)return[.02*f,.026*f,.042*f,0,.95,1];const d=u>.05&&Math.abs(c)<.006?3:1,g=[.036*f*d,.036*f*d,.04*f*d];return[...Re(g,[.03,.0024,.0024],h),0,ne(1,.4,h),1]},{soft:.07,detail:(c,l,u)=>{const f=Math.exp(-(((l-1.18)/.13)**2))*Yt(.2,.25,Math.abs(c))+Math.exp(-(((l-.5)/.14)**2))+Math.exp(-(((l-.16)/.07)**2))+Math.exp(-(((l-1.02)/.08)**2))*.8+.18;return Math.sin(l*62+te(c*8,l*6,u*8)*5.5)*.0062*f+te(c*9,l*7,u*9)*.005}}),t.flesh([le("head",[0,1.745,0],[.15,.18,.165],.04),oe("head",[0,1.8,-.06],[0,1.72,-.17],.105,.05,.08),oe("neck",[0,1.62,0],[0,1.53,0],.135,.165,.08),ln([0,1.715,.18],[.112,.146,.165],.018)],[-.24,1.44,-.26],[.24,1.98,.22],.015,(c,l,u)=>{const f=1+te(c*7,l*7,u*7)*.3,h=Yt(.122,.1,Math.hypot(c,(l-1.715)/1.3))*Yt(-.01,.04,u),d=.036*f*ne(1,.2,h);return[d,d,d*1.1,0,1,1]},{soft:.07,detail:(c,l,u)=>Math.sin(l*40+te(c*6,l*5,u*6)*6)*.004+te(c*9,l*9,u*9)*.005});const n=(c,l)=>Math.exp(-(((Math.abs(c)-.036)/.024)**2)-((l-1.742)/.026)**2),s=(c,l)=>{let u=0;for(const[f,h,d]of[[.03,.006,1.612],[.041,.0075,1.575],[.051,.005,1.655]]){const g=f+Math.sin(l*60+f*900)*.0018;u=Math.max(u,Yt(h,h*.4,Math.abs(Math.abs(c+(c>0?.003:0))-g))*Yt(d-.004,d+.006,l)*Yt(1.752,1.735,l))}return u};t.flesh([le("head",[0,1.725,.048],[.088,.12,.09],.02),le("head",[0,1.645,.07],[.06,.058,.064],.05),le("head",[0,1.715,.142],[.01,.032,.014],.03),oe("head",[-.062,1.782,.11],[.062,1.782,.11],.012,.012,.03),ln([-.036,1.742,.15],[.022,.021,.046],.01),ln([.036,1.742,.15],[.022,.021,.046],.01)],[-.12,1.56,-.05],[.12,1.87,.2],.0085,(c,l,u)=>{const f=Math.min(1,n(c,l)*1.7*Yt(.05,.09,u)+s(c,l)*Yt(.04,.07,u)),h=Yt(.12,.42,te(c*20,l*20,u*20)),d=Re([.03,.085,.31],[.06,.115,.225],h);return[...Re(d,[.004,.004,.005],f),.1*(1-f),ne(.4,.1,f),0]},{soft:.03,detail:(c,l,u)=>u>.05?-s(c,l)*.004:0});for(const c of[-1,1]){const l=c<0?"L":"R",u=[.022,.018,.017,0,.55,.3];t.part(wn([[Dt(c,.303),.965,.036,.034],[Dt(c,.305),.9,.052,.036],[Dt(c,.306),.845,.064,.036],[Dt(c,.306),.815,.068,.022]],10),`hand${l}`,u);for(let f=0;f<4;f++){const h=.036+f*.0185,d=c>0?1:.35;t.part(wn([[Dt(c,.31),.835,h,.0125],[Dt(c,.316-d*.002),.785,h+.004,.0115],[Dt(c,.3-d*.016),.758+d*.012,h+.008,.0105],[Dt(c,.284-d*.012),.748+d*.042,h+.01,.007]],7),`hand${l}`,u)}t.part(wn([[Dt(c,.296),.875,.09,.013],[Dt(c,.284),.835,.112,.012],[Dt(c,.276),.8,.106,.008]],7),`hand${l}`,u)}const o=new Bc;o.moveTo(-.02,0),o.lineTo(-.03,.3),o.quadraticCurveTo(-.032,.47,-.12,.535),o.quadraticCurveTo(.012,.53,.03,.34),o.lineTo(.024,.2),o.lineTo(.03,.17),o.lineTo(.022,0);const a=new Ca(o,{depth:.004,bevelEnabled:!0,bevelThickness:.003,bevelSize:.007,bevelSegments:2,curveSegments:10});a.translate(0,.075,-.002);const r=new ee().compose(new k(.29,.8,.066),new Rn().setFromEuler(new qe(Math.PI*.6,Math.PI/2,0,"XYZ")),new k(1,1,1));return t.part(a.applyMatrix4(r),"handR",(c,l,u)=>{const f=te(c*30,l*26,u*26);return[...Re([.3,.31,.32],[.115,.04,.018],Yt(-.15,.45,f+Yt(.45,.15,u)*.4)),0,ne(.22,.7,Yt(-.1,.4,f)),0]}),t.part(new Eo(.0145,.16,4,10).applyMatrix4(r),"handR",[.05,.03,.018,0,.7,.4]),t.build()}function ox(i,t,e,n,s){const o=n==="CHASE",a=n==="WINDUP"||n==="ATTACK",r=n==="STAGGERED",c=Math.min(1.3,s*.36),l=e*(o?7.6:3.4);i.hips.position.y=i.hips.userData.rest.y+Math.sin(l*2)*.022*c-.015,i.hips.rotation.set(0,Math.sin(l)*.08*c,0),i.spine.rotation.set(r?-.22:o?.24:.1,Math.sin(l)*-.06*c+(a?.35:0),0),i.chest.rotation.set(o?.14:.1+Math.sin(e*1.5)*.015,a?.25:0,0),i.neck.rotation.set(o?-.26:-.02,a?-.45:0,0),i.head.rotation.set(r?-.3:.05,Math.sin(e*.7)*.12,.26+Math.sin(e*.52)*.12);for(const u of[-1,1]){const f=u<0?"L":"R",h=l+(u<0?0:Math.PI);i[`thigh${f}`].rotation.set(-Math.sin(h)*.52*c-.05,0,0),i[`shin${f}`].rotation.set(Math.max(0,Math.sin(h+1.9))*.95*c+.1,0,0),i[`foot${f}`].rotation.set(Math.sin(h)*.18*c-.05,0,0);const d=Math.sin(h)*.34*c;i[`arm${f}`].rotation.set(d-.05,0,u*(r?.6:.1)),i[`fore${f}`].rotation.set(-.28-Math.max(0,-d)*.6,0,0),i[`hand${f}`].rotation.set(0,0,0)}a?(i.armR.rotation.set(-2.55+Math.sin(e*21)*.03,0,.35),i.foreR.rotation.set(-.75,0,0),i.armL.rotation.set(-.95,0,-.35),i.foreL.rotation.set(-.5,0,0)):o&&(i.armR.rotation.x=-.55+Math.sin(l)*.2,i.foreR.rotation.x=-.85),t.uGlow.value=a?3:o?1.8:1}const T0={slender:{rig:Wv,sculpt:Xv,anim:qv,surface:"cloth",triplanar:2.6,bound:[1.75,3]},rake:{rig:Yv,sculpt:$v,anim:Zv,surface:"skin",triplanar:2.2,bound:[.8,1.7]},siren:{rig:Kv,sculpt:Jv,anim:Qv,surface:"flesh",triplanar:.75,bound:[3.8,5.2]},smile:{rig:tx,sculpt:ex,anim:nx,surface:"cloth",triplanar:2.2,bound:[1,1.7]},eyeless:{rig:ix,sculpt:sx,anim:ox,surface:"cloth",triplanar:2.8,bound:[1,1.8]}},yr={};function ax(i){const t=T0[i]?i:"rake",e=T0[t];if(!yr[t]){const v=e.rig();yr[t]={skel:v,geometry:e.sculpt(v)}}const{skel:n,geometry:s}=yr[t],o=yc(e.surface,{triplanar:e.triplanar}),a=o.userData.u,r=new An,c=new f1(s,o),{bones:l,by:u}=n.instantiate();c.add(l[0]),c.updateMatrixWorld(!0),c.bind(new Fc(l)),c.boundingSphere=new _i(new k(0,e.bound[0],0),e.bound[1]),c.receiveShadow=!0,c.name=`creature-${t}`,r.add(c);const f=v=>p=>{v.value=Math.max(0,Math.min(1,p))};let h=0,d=-1;const g={speed:0};return{root:r,parts:u,animate(v,p,m,M=.016){g.speed=Gv(g.speed,m||0,1-Math.exp(-Math.min(.2,M)*6)),d<0&&(g.speed=m||0),d=v,e.anim(u,a,v,p,g.speed)},setReveal:f(a.uReveal),setHitFlash:f(a.uHit),setWindup:f(a.uWind2),setShadow(v){h!==v&&(c.castShadow=h=v)}}}const tn=Lt.WORLD_HALF-4.5,En=Lt.CABIN_POS?.x,Mn=Lt.CABIN_POS?.z,Cs=Lt.SPAWN_POS?.x,Ps=Lt.SPAWN_POS?.z,E0=Lt.PORTAL_POS?.x??0,A0=Lt.PORTAL_POS?.z??-24,Mr=En-4.25,Sr=En+4.25,wr=Mn-3.75,br=Mn+3.75,rx={slender:{name:"O Homem Esguio",height:3.4,radius:.55,hp:100,patrolSpeed:1.5,stalkSpeed:2.35,chaseSpeed:3.85,fleeSpeed:5.8,detectRadius:27,chaseRadius:15,attackReach:2.35,windupDuration:.85,attackCooldown:2.2,damage:20,noiseMult:1,maxVisibleDist:138},rake:{name:"O Rastreador Pálido",height:1.35,radius:.62,hp:80,patrolSpeed:2.2,stalkSpeed:3.6,chaseSpeed:5.65,fleeSpeed:7.4,detectRadius:23,chaseRadius:16,attackReach:2.2,windupDuration:.65,attackCooldown:1.65,damage:16,noiseMult:1.25,maxVisibleDist:120},siren:{name:"Titã das Sirenes",height:7.5,radius:1.05,hp:160,patrolSpeed:1.65,stalkSpeed:2.3,chaseSpeed:3.55,fleeSpeed:4.8,detectRadius:31,chaseRadius:19,attackReach:3.1,windupDuration:.95,attackCooldown:2.45,damage:26,noiseMult:1.15,maxVisibleDist:170},smile:{name:"O Sorridente",height:2.05,radius:.5,hp:75,patrolSpeed:1.9,stalkSpeed:3.2,chaseSpeed:5.2,fleeSpeed:6.8,detectRadius:21,chaseRadius:15,attackReach:2.05,windupDuration:.6,attackCooldown:1.6,damage:14,noiseMult:1.8,maxVisibleDist:120},eyeless:{name:"Observador sem Olhos",height:2.15,radius:.52,hp:90,patrolSpeed:1.75,stalkSpeed:2.8,chaseSpeed:4.75,fleeSpeed:6.2,detectRadius:24,chaseRadius:14,attackReach:2.15,windupDuration:.72,attackCooldown:1.85,damage:18,noiseMult:1.15,maxVisibleDist:125}},Tr=[{id:"slender_0",type:"slender",x:-42,z:4},{id:"slender_1",type:"slender",x:48,z:-48},{id:"slender_2",type:"slender",x:-72,z:-62},{id:"rake_0",type:"rake",x:46,z:28},{id:"rake_1",type:"rake",x:-54,z:-22},{id:"rake_2",type:"rake",x:22,z:-88},{id:"siren_0",type:"siren",x:-66,z:22},{id:"siren_1",type:"siren",x:74,z:-68},{id:"smile_0",type:"smile",x:-28,z:76},{id:"smile_1",type:"smile",x:56,z:62},{id:"smile_2",type:"smile",x:-18,z:-58},{id:"eyeless_0",type:"eyeless",x:42,z:-8},{id:"eyeless_1",type:"eyeless",x:-84,z:62}],ys=new Int16Array(5),so=new Float32Array(5);function Oe(i,t,e){return i<t?t:i>e?e:i}function cx(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function R0(i,t,e){const n=cx(t-i);return i+n*Oe(e,0,1)}function Fn(i){const t=Math.sin(i*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function C0(i,t){let e=i,n=t;const s=e-Cs,o=n-Ps,a=Math.hypot(s,o);if(a<40){const u=a>.001?1/a:1,f=a>.001?s*u:1,h=a>.001?o*u:0;e=Cs+f*42,n=Ps+h*42}const r=e-En,c=n-Mn,l=Math.hypot(r,c);if(l<26){const u=l>.001?1/l:1,f=l>.001?r*u:1,h=l>.001?c*u:0;e=En+f*28,n=Mn+h*28}return{x:Oe(e,-tn,tn),z:Oe(n,-tn,tn)}}function lx(i,t,e){const n=[];function s(v,p){if(t&&typeof t.getHeightAt=="function"){const m=t.getHeightAt(v,p);return Number.isFinite(m)?m:0}return 0}function o(v,p){return t&&typeof t.isInsideCabin=="function"?!!t.isInsideCabin(v,p):Math.abs(v-En)<3.4&&p>Mn-2.9&&p<Mn+2.9}function a(v){const p=v.radius;if(v.x=Oe(v.x,-tn+p,tn-p),v.z=Oe(v.z,-tn+p,tn-p),v.x>Mr-p&&v.x<Sr+p&&v.z>wr-p&&v.z<br+p){const y=v.x-(Mr-p),x=Sr+p-v.x,A=v.z-(wr-p),T=br+p-v.z,R=Math.min(y,x,A,T);R===y?v.x=Mr-p:R===x?v.x=Sr+p:R===A?v.z=wr-p:v.z=br+p}const m=t&&t.colliders;if(!m)return;const M=m.length;for(let y=0;y<M;y++){const x=m[y];if(x){if(x.type==="cylinder"){const A=v.x-x.x,T=v.z-x.z,R=p+(x.r||.5),b=A*A+T*T;if(b<R*R){const S=Math.sqrt(b);if(S>1e-4){const _=(R-S)/S;v.x+=A*_,v.z+=T*_}else v.x+=R}}else if(x.type==="box"){const A=Oe(v.x,x.minX,x.maxX),T=Oe(v.z,x.minZ,x.maxZ),R=v.x-A,b=v.z-T,S=R*R+b*b;if(S<p*p)if(S>1e-5){const _=Math.sqrt(S),C=(p-_)/_;v.x+=R*C,v.z+=b*C}else{const _=Math.abs(v.x-x.minX),C=Math.abs(x.maxX-v.x),O=Math.abs(v.z-x.minZ),U=Math.abs(x.maxZ-v.z),z=Math.min(_,C,O,U);z===_?v.x=x.minX-p:z===C?v.x=x.maxX+p:z===O?v.z=x.minZ-p:v.z=x.maxZ+p}}}}}function r(v,p){const m=Fn(p)*Math.PI*2,M=10+Fn(p+19.3)*18;let y=v._homeX+Math.cos(m)*M,x=v._homeZ+Math.sin(m)*M;if(y=Oe(y,-tn+6,tn-6),x=Oe(x,-tn+6,tn-6),Math.hypot(y-En,x-Mn)<16){const A=Math.atan2(x-Mn,y-En);y=En+Math.cos(A)*18,x=Mn+Math.sin(A)*18}v._patrolTargetX=y,v._patrolTargetZ=x,v._patrolWait=1+Fn(p+7.7)*2.4}for(let v=0;v<Tr.length;v++){const p=Tr[v],m=rx[p.type],M=C0(p.x,p.z),y=ax(p.type),x=s(M.x,M.z);y.root.position.set(M.x,x,M.z),y.root.name=p.id,i.add(y.root);const A={id:p.id,type:p.type,name:m.name,state:"PATROL",x:M.x,y:x,z:M.z,hp:m.hp,maxHp:m.hp,radius:m.radius,height:m.height,revealedTimer:0,staggerTimer:0,fleeTimer:0,attackCooldown:0,windupTimer:0,isWindingUp:!1,distanceToPlayer:Math.hypot(M.x-Cs,M.z-Ps),mesh:y.root,_spec:m,_model:y,_homeX:M.x,_homeZ:M.z,_patrolTargetX:M.x,_patrolTargetZ:M.z,_patrolWait:0,_yaw:Fn(v+3.1)*Math.PI*2,_attackFlashTimer:0,_hitFlash:0,_fleeFromX:Cs,_fleeFromZ:Ps,_noiseActive:!1,_noiseX:M.x,_noiseZ:M.z,_noiseTimer:0,_stepTimer:Fn(v+11.4)*1.1,_teleCooldown:8+Fn(v+23.7)*7,_animAccum:0,_phaseOffset:v*1.73,_seedCounter:v*31+1,_flankSide:v%2===0?1:-1};a(A),A.y=s(A.x,A.z),A._homeX=A.x,A._homeZ=A.z,A.mesh.position.set(A.x,A.y,A.z),A.mesh.rotation.y=A._yaw,r(A,A._seedCounter++),n.push(A)}function c(v,p,m,M,y){const x=p-v.x,A=m-v.z,T=Math.hypot(x,A);if(T<.08)return 0;const R=1/T,b=Math.min(T,M*y);v.x+=x*R*b,v.z+=A*R*b;const S=Math.atan2(x,A);return v._yaw=R0(v._yaw,S,y*6.5),b/Math.max(y,1e-4)}function l(v,p,m,M,y){if(!m||!M)return;const x=Oe(v,0,.05);if(x<=0)return;const A=M.x,T=M.z,R=y?Math.hypot(y.x,y.z):0,b=R>.001?y.x/R:0,S=R>.001?y.z/R:-1,_=o(A,T),C=!!m.player?.isCrouching,O=!!(m.inventory?.hasFlashlight&&m.inventory?.flashlightOn&&m.inventory?.battery>0),U=Oe(m.player?.noiseLevel||0,0,1.5),z=!!m.progression?.portalOpen;let J=1;C&&(J*=.52),O||(J*=.62);let X=0;if(z){for(let pt=0;pt<5;pt++)ys[pt]=-1,so[pt]=1e9;for(let pt=0;pt<n.length;pt++){const P=n[pt];if(P.state==="FLEEING"||P.state==="STAGGERED")continue;const lt=Math.hypot(P.x-A,P.z-T),It=Math.hypot(P.x-E0,P.z-A0),wt=Math.min(lt,It);for(let nt=0;nt<5;nt++)if(wt<so[nt]){for(let Pt=4;Pt>nt;Pt--)so[Pt]=so[Pt-1],ys[Pt]=ys[Pt-1];so[nt]=wt,ys[nt]=pt;break}}for(let pt=0;pt<5;pt++)ys[pt]>=0&&X++}const K=u()+.25;let q=0,rt=0,gt=!1,D=1e9,ct=Math.max(0,(m.player.sirenRumble||0)-x*1.65);for(let pt=0;pt<n.length;pt++){const P=n[pt],lt=P._spec,It=A-P.x,wt=T-P.z,nt=Math.hypot(It,wt);P.distanceToPlayer=nt,P.revealedTimer>0&&(P.revealedTimer=Math.max(0,P.revealedTimer-x)),P.attackCooldown>0&&(P.attackCooldown=Math.max(0,P.attackCooldown-x)),P._hitFlash>0&&(P._hitFlash=Math.max(0,P._hitFlash-x*4.5)),P._noiseTimer>0&&(P._noiseTimer-=x,P._noiseTimer<=0&&(P._noiseActive=!1));let Pt=0;nt>.001&&(Pt=(-It*b+-wt*S)/nt);let bt=!1;if(X>0){for(let H=0;H<5;H++)if(ys[H]===pt){bt=!0;break}}if(P.type==="slender"){if(nt<28&&Pt>.45&&!_&&P.state!=="FLEEING"){const H=Oe(1-nt/28,0,1),ot=.2+H*.78;ot>q&&(q=ot),rt+=2.6+H*9.2}else nt<10&&!_&&P.state!=="FLEEING"&&(q=Math.max(q,.28),rt+=2);if(P._teleCooldown-=x,P._teleCooldown<=0&&nt>22&&nt<85&&Pt<.18&&!_&&P.state!=="STAGGERED"&&P.state!=="FLEEING"&&P.state!=="WINDUP"&&m.screen==="playing"){const H=P._seedCounter+++p,ot=Math.atan2(-S,-b)+(Fn(H)-.5)*1.9,I=18+Fn(H+4.3)*11,E=Oe(A+Math.cos(ot)*I,-tn+5,tn-5),w=Oe(T+Math.sin(ot)*I,-tn+5,tn-5);Math.hypot(E-En,w-Mn)>10&&Math.hypot(E-Cs,w-Ps)>10?(P.x=E,P.z=w,a(P),P.distanceToPlayer=Math.hypot(A-P.x,T-P.z),P._yaw=Math.atan2(A-P.x,T-P.z),P._teleCooldown=11+Fn(H+9.2)*7):P._teleCooldown=3.5}}if(P.type==="siren"&&P.state!=="STAGGERED"&&(P._stepTimer-=x,P._stepTimer<=0&&(P._stepTimer=P.state==="CHASE"?.92:1.38,nt<58))){const H=Oe(1-nt/58,0,1);ct=Math.max(ct,H*.92)}nt<D&&P.state!=="FLEEING"&&(D=nt);const kt=U*18*lt.noiseMult,dt=lt.detectRadius*J+kt,Tt=lt.chaseRadius*(O?1:.72)+kt*.7;let N=0;switch(P.state){case"STAGGERED":{P.isWindingUp=!1,P.staggerTimer-=x,P.staggerTimer<=0&&(P.staggerTimer=0,P.state="FLEEING",P.fleeTimer<=0&&(P.fleeTimer=9));break}case"FLEEING":{P.isWindingUp=!1,P.fleeTimer-=x;const H=P.x-P._fleeFromX,ot=P.z-P._fleeFromZ,I=Math.hypot(H,ot),E=I>.01?P.x+H/I*28:P.x+25,w=I>.01?P.z+ot/I*28:P.z;N=c(P,E,w,lt.fleeSpeed,x),(P.fleeTimer<=0||nt>=34)&&(P.fleeTimer=0,P.hp=P.maxHp,P.state="PATROL",r(P,P._seedCounter+++p));break}case"WINDUP":{P.isWindingUp=!0,P.windupTimer-=x,P._yaw=R0(P._yaw,Math.atan2(It,wt),x*11),P.windupTimer<=0&&(P.isWindingUp=!1,P.state="ATTACK",P._attackFlashTimer=.18,!(_&&!(nt<2.25&&Math.abs(P.x-En)<1.25&&P.z>Mn+2.8))&&nt<=lt.attackReach+.95&&m.screen==="playing"&&(m.player.health=Math.max(0,m.player.health-lt.damage),m.player.damageFlash=Math.min(1,(m.player.damageFlash||0)+.85),m.player.health<=0&&!m.deathReason&&(m.deathReason=`Capturado por ${P.name}.`),e?.emit?.("player:damage",{amount:lt.damage,source:P.name,creatureType:P.type})),P.attackCooldown=lt.attackCooldown);break}case"ATTACK":{P.isWindingUp=!1,P._attackFlashTimer-=x,P._attackFlashTimer<=0&&(P.state=nt<Tt*1.4?"CHASE":"STALK");break}case"CHASE":{if(gt=!0,P.isWindingUp=!1,_){const E=p*.52+P._phaseOffset,w=En+Math.cos(E)*6.8,V=Mn+Math.sin(E)*6.4;N=c(P,w,V,lt.stalkSpeed,x),nt>26&&!bt&&(P.state="PATROL");break}if(nt<=lt.attackReach&&P.attackCooldown<=0&&m.screen==="playing"){P.state="WINDUP",P.isWindingUp=!0,P.windupTimer=lt.windupDuration;break}const H=bt?lt.chaseSpeed*1.16:lt.chaseSpeed;let ot=A,I=T;bt&&nt>18&&(ot=A*.65+E0*.35,I=T*.65+A0*.35),N=c(P,ot,I,H,x),!bt&&nt>dt*1.65&&!P._noiseActive&&(P.state="STALK");break}case"STALK":{if(P.isWindingUp=!1,bt){P.state="CHASE";break}if(_){const I=p*.36+P._phaseOffset,E=En+Math.cos(I)*7.6,w=Mn+Math.sin(I)*7.2;N=c(P,E,w,lt.patrolSpeed*1.15,x),nt>34&&(P.state="PATROL");break}if(nt<=Tt||P._noiseActive&&P.type==="smile"){P.state="CHASE";break}if(nt>dt*1.45&&!P._noiseActive){P.state="PATROL";break}let H=A,ot=T;if(P._noiseActive)H=P._noiseX,ot=P._noiseZ;else if(P.type==="eyeless"&&nt>7){const I=Math.atan2(P.z-T,P.x-A)+P._flankSide*.6;H=A+Math.cos(I)*Math.max(4,nt*.4),ot=T+Math.sin(I)*Math.max(4,nt*.4)}N=c(P,H,ot,lt.stalkSpeed,x);break}case"PATROL":default:{if(P.isWindingUp=!1,bt){P.state="CHASE";break}if(P._noiseActive){P.state=P.type==="smile"?"CHASE":"STALK";break}if(nt<=dt&&!_){P.state=nt<=Tt?"CHASE":"STALK";break}P._patrolWait>0?P._patrolWait-=x:Math.hypot(P._patrolTargetX-P.x,P._patrolTargetZ-P.z)<1.8?r(P,P._seedCounter+++p):N=c(P,P._patrolTargetX,P._patrolTargetZ,lt.patrolSpeed,x);break}}a(P),P.y=s(P.x,P.z),P.mesh.position.set(P.x,P.y,P.z),P.mesh.rotation.y=P._yaw;const Y=nt<lt.maxVisibleDist||P.revealedTimer>0;if(P.mesh.visible=Y,!Y)continue;P._model.setShadow(nt<14&&nt<=K);const B=P.revealedTimer>0?Math.min(1,P.revealedTimer/1):0,F=P.isWindingUp?.55+Math.sin(p*24)*.35:0;P._model.setReveal(B),P._model.setWindup(F),P._model.setHitFlash(P._hitFlash),nt>70?(P._animAccum+=x,P._animAccum>=.08&&(P._model.animate(p+P._phaseOffset,P.state,N,P._animAccum),P._animAccum=0)):(P._model.animate(p+P._phaseOffset,P.state,N,x),P._animAccum=0)}if(m.player){const pt=m.player.staticIntensity||0,P=D<9?(1-D/9)*.24:0,lt=Math.max(q,P);m.player.staticIntensity=pt+(lt-pt)*Math.min(1,x*4),rt>0&&m.screen==="playing"&&(m.player.sanity=Math.max(0,(m.player.sanity??100)-rt*x)),m.player.sirenRumble=Oe(ct,0,1);const It=Oe((m.player.health??100)/Math.max(1,m.player.maxHealth??100),0,1),wt=Oe((m.player.sanity??100)/Math.max(1,m.player.maxSanity??100),0,1),nt=gt?44:D<18?(1-D/18)*32:0,Pt=Oe(62+nt+(1-It)*36+(1-wt)*26,60,165),bt=m.player.heartbeatRate||62;m.player.heartbeatRate=bt+(Pt-bt)*Math.min(1,x*2.5)}}function u(){let v=1/0,p=1/0;for(let m=0;m<n.length;m++){const M=n[m].distanceToPlayer;M<v?(p=v,v=M):M<p&&(p=M)}return p}function f(v,p,m=Lt.PLAYER.MELEE_RANGE,M=!0){if(!v)return{hit:!1};const y=v.x,x=v.z,A=p?p.x:0,T=p?p.z:-1,R=Math.hypot(A,T),b=R>.001?A/R:0,S=R>.001?T/R:-1;let _=null,C=1e9;for(let rt=0;rt<n.length;rt++){const gt=n[rt],D=gt.x-y,ct=gt.z-x,pt=Math.hypot(D,ct),P=m+gt.radius*.45;pt>P||!((pt>.001?(D*b+ct*S)/pt:1)>.35||pt<1.8||R<=.001&&pt<2.2)||pt<C&&(C=pt,_=gt)}if(!_)return{hit:!1};const O=!!_.isWindingUp,U=M?O?2.5:1.2:.8,z=M?9:3.5,J=M?O?5.2:3.8:1.8;let X=_.x-y,K=_.z-x;const q=Math.hypot(X,K);return q>.001?(X/=q,K/=q):(X=b,K=S),_.x+=X*J,_.z+=K*J,a(_),_.y=s(_.x,_.z),_.mesh.position.set(_.x,_.y,_.z),_.isWindingUp=!1,_.windupTimer=0,_.staggerTimer=U,_.fleeTimer=z,_.attackCooldown=M?1.85:1.2,_.state="STAGGERED",_._fleeFromX=y,_._fleeFromZ=x,_._hitFlash=1,_._noiseActive=!1,_.hp=Math.max(10,_.hp-(M?O?45:30:12)),_.distanceToPlayer=Math.hypot(_.x-y,_.z-x),_._model.setWindup(0),_._model.setHitFlash(1),_._model.animate(0,"STAGGERED",0,.016),{hit:!0,creatureId:_.id,creatureType:_.type,creatureName:_.name,parried:O,repelled:!0,point:{x:_.x,y:_.y+_.height*.55,z:_.z},newState:_.state}}function h(v,p=26){if(!v)return;const m=v.x,M=v.z;for(let y=0;y<n.length;y++){const x=n[y];if(x.state==="STAGGERED"||x.state==="FLEEING")continue;const A=p*x._spec.noiseMult,T=Math.hypot(x.x-m,x.z-M);T<=A&&(x._noiseActive=!0,x._noiseX=m,x._noiseZ=M,x._noiseTimer=x.type==="smile"?6.5:4.2,x.state==="PATROL"&&(x.state=x.type==="smile"&&T<A*.8?"CHASE":"STALK"))}}function d(v,p=65){if(!v)return;const m=v.x,M=v.z;for(let y=0;y<n.length;y++){const x=n[y];Math.hypot(x.x-m,x.z-M)<=p&&(x.revealedTimer=3.5,x.mesh.visible=!0,x._model.setReveal(1))}}function g(){for(let v=0;v<n.length;v++){const p=n[v],m=Tr[v],M=C0(m.x,m.z);p.x=M.x,p.z=M.z,a(p),p.y=s(p.x,p.z),p._homeX=p.x,p._homeZ=p.z,p.hp=p.maxHp,p.state="PATROL",p.revealedTimer=0,p.staggerTimer=0,p.fleeTimer=0,p.attackCooldown=0,p.windupTimer=0,p.isWindingUp=!1,p._attackFlashTimer=0,p._hitFlash=0,p._noiseActive=!1,p._noiseTimer=0,p._animAccum=0,p._yaw=Fn(v+3.1)*Math.PI*2,p._teleCooldown=8+Fn(v+23.7)*7,p.distanceToPlayer=Math.hypot(p.x-Cs,p.z-Ps),p.mesh.position.set(p.x,p.y,p.z),p.mesh.rotation.y=p._yaw,p.mesh.visible=!0,p._model.setReveal(0),p._model.setWindup(0),p._model.setHitFlash(0),r(p,v*31+1)}}return{creatures:n,update:l,handleMeleeHit:f,alertNoise:h,revealPulse:d,reset:g}}const Wc=$s({root:[0,0,0,null]}),ts=(i,t,e,n,s=.02)=>({...Be.cone(i,t,e,n,0,s),bone:"root"}),Sa=(i,t,e=.02,n=0)=>({...Be.ellipsoid(i,t,0,e,!1,n),bone:"root"}),ku=(i,t,e)=>{const n=te(i*70,t*70,e*70)*.5+te(i*22,t*22,e*22)*.5,s=Yt(.1,0,Math.abs(te(i*48+4,t*48,e*48))),o=Re([.074,.046,.03],[.036,.023,.017],Yt(-.3,.4,n));return[...Re(o,[.014,.009,.007],s*.7),0,ne(.5,.78,Yt(-.3,.3,n)),.3]},ux=(i,t,e)=>{const n=1+te(i*26,t*26,e*26)*.35;return[.034*n,.041*n,.036*n,0,1,1]};function Vu(i,t,e,n){const s=new k(e[0]-t[0],e[1]-t[1],e[2]-t[2]),o=s.length();s.normalize();const a=[],r=22;for(let f=0;f<=r;f++){const h=f/r,d=Math.sin(h*38+Math.sin(h*13+n)*2.2)*.0024*(1-h*.5),g=(f===0?.031:.0385)+h*.017+(h<.12?.002:d);a.push([t[0]+s.x*o*h,t[1]+s.y*o*h,t[2]+s.z*o*h,g])}const c=xe(a,{sides:26,cap:!0}),l=c.attributes.position,u=c.attributes.normal;for(let f=0;f<l.count;f++){const h=te(l.getX(f)*30+n,l.getY(f)*30,l.getZ(f)*30)*.0035;l.setXYZ(f,l.getX(f)+u.getX(f)*h,l.getY(f)+u.getY(f)*h,l.getZ(f)+u.getZ(f)*h)}c.computeVertexNormals(),i.part(c,"root",ux),i.part(xe([0,1,2,3,4].map(f=>[t[0]-s.x*.03+s.x*f*.01,t[1]-s.y*.03+s.y*f*.01,t[2]-s.z*.03+s.z*f*.01,.0275+f%2*.0014]),{sides:22}),"root",[.026,.021,.019,0,.95,.8])}function Hu(i,t,e,n,s=7){const o=[];for(let a=0;a<s;a++){const r=i(ne(t,e,a/s)),c=i(ne(t,e,(a+1)/s)),l=a===2||a===4?1.1:1;o.push(ts(r,c,n*(1-a*.022)*l,n*(1-(a+1)*.022),.004))}return o}function hx(){const i=Fi(Wc),t=(a,r,c)=>{const l=Yt(.25,.6,te(a*60,r*60,c*40));return[ne(.03,.12,l*.7),ne(.032,.115,l*.7),ne(.036,.11,l*.7),0,ne(.42,.3,l),.12]},e=[[0,.118],[.0175,.118],[.0195,.114],[.0195,.088],[.0215,.086],[.0225,.08],[.0225,-.07],[.024,-.078],[.025,-.092],[.033,-.118],[.0345,-.128],[.0345,-.15],[.0365,-.153],[.0365,-.176],[.0335,-.178],[.0325,-.164],[0,-.16]].map(([a,r])=>new Ft(a,r)),n=new ns(e,34);n.rotateX(Math.PI/2),i.part(n,"root",(a,r,c)=>c<-.155&&Math.hypot(a,r)<.0338?[1,.86,.62,3.2,.2,0]:t(a,r,c));for(let a=0;a<9;a++)i.part(de(new pn(.0226,.0013,5,30),0,0,.074-a*.0055),"root",t);for(let a=0;a<10;a++){const r=a/10*Math.PI*2;i.part(de(new Ne(.0055,.003,.018),Math.cos(r)*.0352,Math.sin(r)*.0352,-.139,0,0,r+Math.PI/2),"root",t)}i.part(de(new Eo(.0058,.008,4,10),0,.0235,-.052,Math.PI/2,0,0),"root",[.16,.022,.014,.15,.5,0]);const s=.0325,o=[Sa([-.0345,-.004,.012],[.015,.029,.044],.02),Sa([-.027,.018,.03],[.016,.017,.026],.02),ts([-.034,-.006,.04],[-.044,-.024,.09],.0235,.022,.03),ts([-.028,.022,.03],[-.012,.0335,-.004],.0125,.0112,.012),ts([-.012,.0335,-.004],[.001,.033,-.034],.0112,.0095,.006)];return[[-.026,.01],[-.004,.0106],[.018,.0102],[.039,.009]].forEach(([a,r],c)=>{o.push(...Hu(l=>[Math.cos(l)*s,Math.sin(l)*s,a-Math.sin((l-Math.PI)*.6)*.004],Math.PI*1.02,Math.PI*(2.18-c*.03),r))}),i.flesh(o,[-.075,-.06,-.055],[.055,.055,.1],.0036,ku,{soft:.02,detail:(a,r,c)=>te(a*90,r*90,c*90)*7e-4}),Vu(i,[-.044,-.026,.094],[-.115,-.15,.42],2),i.build()}const Gu=new ee().compose(new k(-.004,.015,-.008),new Rn().setFromEuler(new qe(-.34,.12,.08)),new k(1,1,1));function fx(){const i=Fi(Wc),t=.028,e=[Sa([.029,-.01,.008],[.0145,.044,.029],.02),Sa([.018,.01,.027],[.017,.027,.016],.02),ts([.027,-.018,.024],[.033,-.052,.076],.024,.022,.03),ts([.012,.024,.03],[-.014,.037,.022],.0125,.0112,.012),ts([-.014,.037,.022],[-.029,.04,-.004],.0112,.0094,.006)];[[.019,.0104],[-.003,.0109],[-.025,.0104],[-.046,.0092]].forEach(([s,o],a)=>{e.push(...Hu(r=>[Math.cos(r)*t,s-Math.sin(r*.5)*.004,-Math.sin(r)*t*1.08],-.08,Math.PI*(1.2-a*.02),o))}),i.flesh(e,[-.055,-.085,-.055],[.07,.065,.095],.0036,ku,{soft:.02,detail:(s,o,a)=>te(s*90,o*90,a*90)*7e-4});const n=new k(.115,-.2,.4).applyMatrix4(Gu.clone().invert());return Vu(i,[.0335,-.055,.08],n.toArray(),5),i.build()}const P0=.43;function L0(i){const t=.0165+i*.0035-Math.max(0,i-.8)**1.6*.42,e=-.0185-Math.sin(Math.min(1,i*1.12)*Math.PI*.62)*.0135,n=Math.max(0,(i-.86)/.14);return[t,ne(e,t-4e-4,n**2.4)]}function D0(i=1){const t=Fi(Wc),e=i<1?14:64,n=14;for(const a of[1,-1]){const r=[],c=[];for(let u=0;u<=e;u++)for(let f=0;f<=n;f++){const h=f/n,d=i<1?1-(.32+.32*Math.abs(te(h*7,3.1,1))+f%3*.1):1,g=u/e*i*d,[v,p]=L0(g),m=h>.98?Math.max(0,te(g*70,1,7))*.0016:0,M=ne(v,p,h)+m,y=.0021*(h<.68?1:1-(h-.68)/.32)*(1-g*.35),x=h>.12&&h<.34&&g<.62?7e-4:0;if(r.push(M,.068+g*P0,a*(y-x)),u<e&&f<n){const A=u*(n+1)+f;a>0?c.push(A,A+n+1,A+1,A+1,A+n+1,A+n+2):c.push(A,A+1,A+n+1,A+1,A+n+2,A+n+1)}}const l=new ye;l.setAttribute("position",new se(r,3)),l.setIndex(c),l.computeVertexNormals(),t.part(l,"root",(u,f,h)=>{const d=(f-.068)/P0,[g,v]=L0(d),p=(u-g)/(v-g||1),m=te(u*46,f*26,a*3)*.6+te(u*130,f*90,a*5)*.4,M=Yt(.66,.74,p),y=Yt(-.1,.42,m+(1-M)*.24-M*.42),x=Yt(.25,.42,te(u*30+9,f*13,2))*Yt(.45,.85,d)*.85;let A=Re([.105,.112,.12],[.27,.28,.29],M);return A=Re(A,[.115,.044,.018],y*.92),A=Re(A,[.06,.006,.005],x),[...A,0,ne(ne(.34,.22,M),.85,y*(1-x)),.45]})}const s=(a,r,c)=>{const l=te(a*120,r*14,c*120);return[...Re([.105,.052,.026],[.048,.025,.014],Yt(-.4,.4,l)),0,.62,.25]},o=xe([[0,.068,0,.015],[5e-4,.04,0,.0158],[0,.005,0,.017],[-.001,-.035,0,.016],[-.002,-.066,0,.0172],[-.006,-.09,0,.0205],[-.008,-.101,0,.015]],{sides:18,cap:!0,smooth:3});o.scale(1,1,.78),t.part(o,"root",s);for(const a of[.044,-.012,-.07])t.part(de(new pe(.0042,.0042,.029,10),0,a,0,Math.PI/2,0,0),"root",[.26,.19,.1,0,.35,0]);for(let a=0;a<6;a++)t.part(de(new pn(.017,.0024,6,20).scale(1,.8,1),0,.036-a*.0046,0,Math.PI/2+.12,0,0),"root",[.05,.032,.021,0,.8,.4]);return t.part(de(new Ne(.05,.0075,.02),-.001,.069,0),"root",[.12,.07,.045,0,.55,.6]),t.build()}function dx(){const i=new Pa(.13,.36,40,6,-.95,1.85),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){const s=(Math.hypot(t.getX(n),t.getY(n))-.13)/.23,o=(Math.atan2(t.getY(n),t.getX(n))+.95)/1.85,a=Math.pow(s,2.2)*Yt(1,.86,s)*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,o))),1.4);e.fill(a,n*3,n*3+3)}return i.setAttribute("color",new ae(e,3)),i}function px(){const i=new Pa(.03,.095,56,8),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){const s=(Math.hypot(t.getX(n),t.getY(n))-.03)/.065;e.fill(Math.pow(s,5)*Yt(1,.86,s)*1.6,n*3,n*3+3)}return i.setAttribute("color",new ae(e,3)),i}function mx(i){const t=new An;t.name="ViewmodelRoot",i.add(t);const e=yc("cloth",{triplanar:7}),n=yc("rust",{triplanar:5,metalness:.45,wear:!0}),s=e.userData.u.uGlow,o=n.userData.u,a=[e.userData.u,o],r=(nt,Pt,bt)=>{const kt=new we(nt,Pt);return kt.receiveShadow=!0,kt.frustumCulled=!1,bt.add(kt),kt},c=new An;t.add(c);const l=new An;c.add(l),r(hx(),e,l);const u=new K1(16771522,0,52,.5,.75,1.05);u.position.set(-.14,-.09,-.3),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.camera.near=.35,u.shadow.camera.far=46,u.shadow.bias=-.0012,u.shadow.normalBias=.03,u.shadow.autoUpdate=!1,i.add(u);const f=new be;f.position.set(0,-.03,-15),i.add(f),u.target=f;const h=new xi({color:14261059,vertexColors:!0,transparent:!0,opacity:0,blending:di,depthWrite:!1,side:Ue}),d=new we(px(),h);d.position.set(0,.01,-.2),d.visible=!1,l.add(d);const g=new An;t.add(g);const v=new An;g.add(v);const p=new An;Gu.decompose(p.position,p.quaternion,p.scale),v.add(p),r(fx(),e,p);const m=r(D0(1),n,p),M=r(D0(.3),n,p);M.visible=!1;const y=new xi({color:14411506,vertexColors:!0,transparent:!0,opacity:0,blending:di,depthWrite:!1,side:Ue}),x=new we(dx(),y);x.position.set(.02,-.02,-.42),x.rotation.set(.18,.05,.72),x.visible=!1,t.add(x);let A=0,T=0,R=0,b=0,S=0,_=0,C=0,O=0,U=0,z=0,J=!1,X=0,K=.42,q=!0,rt=!1,gt=!1;const D=new k(-.27,-.22,-.36),ct=new k(.29,-.24,-.37);function pt(nt){J=!0,X=0,q=!!nt,K=q?.42:.3,y.color.setHex(q?16770238:12110040)}function P(){z=1}function lt(nt,Pt,bt,kt){const dt=Math.min(Math.max(nt||.016,.001),.1),Tt=bt.screen!=="title";if(t.visible=Tt,!Tt){u.intensity=0,u.shadow.autoUpdate=!1,d.visible=!1,x.visible=!1;return}const N=bt.inventory,Y=bt.player,B=kt?kt.moveSpeed:0,F=kt?kt.yawDelta:0,H=kt?kt.pitchDelta:0;N.hasFlashlight&&!rt&&(O=0),N.hasWeapon&&!gt&&(U=0),rt=!!N.hasFlashlight,gt=!!N.hasWeapon,O+=((N.hasFlashlight?1:0)-O)*Math.min(1,dt*9),U+=((N.hasWeapon?1:0)-U)*Math.min(1,dt*9);const ot=_e.clamp(F*.42,-.055,.055),I=_e.clamp(H*.36,-.045,.045);A+=(ot-A)*Math.min(1,dt*12),T+=(I-T)*Math.min(1,dt*12),S+=((Y.isCrouching?1:0)-S)*Math.min(1,dt*10),_+=((Y.isSprinting&&B>1?1:0)-_)*Math.min(1,dt*9);const E=_e.clamp(B/5.5,0,1.5),w=Y.isGrounded?E:E*.15;b+=(w-b)*Math.min(1,dt*10);const V=Y.isSprinting?12.2:Y.isCrouching?5.6:8.1;R+=dt*V*(.35+E*.85);const $=Math.sin(Pt*1.15)*.0022,tt=Math.cos(Pt*1.65)*.0032,ht=Math.sin(R)*.011*b,Ut=Math.abs(Math.cos(R))*.012*b,Rt=!!(N.hasFlashlight&&N.flashlightOn&&N.battery>0),Z=Rt?18:14;C+=((Rt?1:0)-C)*Math.min(1,dt*Z);let Mt=1;if(Rt){if(N.battery<20){const St=1-N.battery/20;Math.sin(Pt*37.3)*Math.sin(Pt*17.1)+Math.sin(Pt*63.7)*.45>.72-St*.42?Mt*=.25+.35*(1-St):Mt*=.86+.14*Math.sin(Pt*29)}if(Y.staticIntensity>.35){const St=(Y.staticIntensity-.35)/.65;Math.sin(Pt*51.7)*Math.cos(Pt*23.9)>.55-St*.38&&(Mt*=Math.max(.1,.55-St*.45))}}const et=Math.max(0,C*Mt),ft=et>.006;u.shadow.autoUpdate=ft,u.intensity=ft?et*32:0,s.value=et;for(const St of a)St.uFill.value.setRGB(.1+.34*et,.14+.26*et,.21+.15*et);if(z>0){z=Math.max(0,z-dt*1.9),d.visible=z>.01,h.opacity=z*.55;const St=1+(1-z)*2.4;d.scale.set(St,St,1)}else d.visible=!1,h.opacity=0;c.visible=N.hasFlashlight||O>.02,c.position.set(D.x+A*.85-ht*.85+$+S*.03,D.y+T*.8-Ut*.9+tt-S*.035-(1-O)*.28+z*.04,D.z+_*.03-z*.035),l.rotation.set(.04-_*.28+Math.sin(R)*.02*b+z*.12,-.06+_*.22-A*1.4,.03+_*.16);const Nt=N.hasWeapon||U>.02,mt=N.weaponDurability;m.visible=Nt&&mt>0,M.visible=!!(N.hasWeapon&&mt<=0),o.uWear.value=Math.max(0,Math.min(4,(N.maxDurability||5)-mt)),o.uWind2.value=mt===1?.1+.1*Math.sin(Pt*9.5):0,p.rotation.z=.08+(mt===1?Math.sin(Pt*26)*.01:0);let W=0,Ht=0,Vt=0,Kt=0,G=0,Et=0,ut=0;if(J){X+=dt;const St=Math.min(1,X/K);if(q)if(St<.2){const At=St/.2,Bt=At*At;W=.08*Bt,Ht=.16*Bt,Vt=.06*Bt,Kt=-.35*Bt,G=-.45*Bt,Et=-.68*Bt}else if(St<.48){const At=(St-.2)/.28,Bt=1-Math.pow(1-At,3);W=_e.lerp(.08,-.36,Bt),Ht=_e.lerp(.16,-.1,Bt),Vt=_e.lerp(.06,-.16,Math.sin(At*Math.PI)),Kt=_e.lerp(-.35,.98,Bt),G=_e.lerp(-.45,.65,Bt),Et=_e.lerp(-.68,1.38,Bt),ut=Math.sin(At*Math.PI)*.44,x.rotation.z=.9-At*1.45,x.scale.set(1+At*.15,.72,1)}else{const At=(St-.48)/.52,Bt=1-Math.pow(1-At,2);W=_e.lerp(-.36,0,Bt),Ht=_e.lerp(-.1,0,Bt),Kt=_e.lerp(.98,0,Bt),G=_e.lerp(.65,0,Bt),Et=_e.lerp(1.38,0,Bt)}else{const At=St<.35?St/.35:1-(St-.35)/.65,Bt=Math.sin(At*Math.PI*.5);W=-.11*Bt,Ht=.08*Bt,Vt=-.19*Bt,Kt=.48*Bt,G=.25*Bt,Et=.2*Bt,St>.15&&St<.55&&(ut=Math.sin((St-.15)/.4*Math.PI)*.16,x.rotation.z=.25,x.scale.set(.55,.42,1))}St>=1&&(J=!1)}y.opacity=ut,x.visible=ut>.005;const yt=N.hasWeapon?U:J?1:.25;g.visible=N.hasWeapon||J||U>.02,g.position.set(ct.x+A+ht+$-S*.025+W,ct.y+T-Ut+tt-S*.04-(1-yt)*.24+Ht,ct.z+_*.055+Vt),v.rotation.set(.08-_*.38-Math.cos(R)*.022*b+Kt,.14-_*.22-A*1.6+G,-.16-_*.28+Et)}function It(){J=!1,X=0,C=0,z=0,A=0,T=0,R=0,b=0,S=0,_=0,rt=!1,gt=!1,O=0,U=0,u.intensity=0,x.visible=!1,y.opacity=0,d.visible=!1,h.opacity=0,o.uWear.value=0,o.uWind2.value=0}function wt(){i.remove(t),i.remove(u),i.remove(f),t.traverse(nt=>nt.geometry?.dispose());for(const nt of[e,n,h,y])nt.dispose()}return{root:t,flashlightSpot:u,flashlightTarget:f,setShadows(nt){u.castShadow=nt},update:lt,triggerSwing:pt,triggerPulse:P,reset:It,dispose:wt}}const Ms=1.38,I0=.0022,U0=.0038,N0=1.95,F0=1.4,gx=1.1,vx=.45,xx=3,O0=.12;function _x(i){if(!i)return!1;const t=i.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||i.isContentEditable}function z0(i){return typeof i=="boolean"?i?1:0:typeof i=="number"&&Number.isFinite(i)?_e.clamp(i,-1,1):0}function yx(i,t,e,n){t&&i&&!i.parent&&t.add(i),i.rotation.order="YXZ";const s=mx(i),o=new Set,a={forward:null,right:null,sprint:null,crouch:null,jump:!1,yawDelta:0,pitchDelta:0,interact:!1,toggleLight:!1,attack:!1,pulse:!1};let r=!1,c=!1,l=!1,u=!1,f=0,h=!1,d=0,g=0,v=!1,p=-1,m=0,M=0,y=0,x=0,A=!1,T=0,R=0,b=0,S=Lt.PLAYER.EYE_HEIGHT,_=!1,C=0,O=0,U=0,z=null,J=null,X="title";const K=new k,q=new k,rt={x:0,y:0,z:0},gt={moveSpeed:0,yawDelta:0,pitchDelta:0};function D(Z,Mt){n&&typeof n.emit=="function"&&n.emit(Z,Mt)}function ct(){if(!(!e||typeof e.requestPointerLock!="function"))try{const Z=e.requestPointerLock();Z&&typeof Z.catch=="function"&&Z.catch(()=>{})}catch{}}function pt(){try{document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}catch{}}function P(){r=!1,c=!1,l=!1,u=!1,f=0,d=0,g=0}function lt(Z){Z&&Z.progression&&Z.progression.activeLore&&(Z.progression.activeLore=null,D("lore:close"))}function It(){h=!!(e&&document.pointerLockElement===e),h&&(v=!1,p=-1)}function wt(){h=!1}function nt(Z){const Mt=Z.code;if(Mt==="Escape"&&!Z.repeat&&z){if(z.progression.activeLore){lt(z),Z.preventDefault();return}if(z.screen==="playing"){pt(),D("game:pause"),Z.preventDefault();return}}if(_x(Z.target))return;const et=!z||z.screen==="playing",ft=!!(z&&z.progression.activeLore);if(et&&(Mt==="Space"||Mt==="ArrowUp"||Mt==="ArrowDown"||Mt==="ArrowLeft"||Mt==="ArrowRight")&&Z.preventDefault(),o.add(Mt),!(Z.repeat||!z)){if(ft){(Mt==="KeyE"||Mt==="Enter")&&(lt(z),Z.preventDefault());return}z.screen==="playing"&&(Mt==="KeyE"?r=!0:Mt==="KeyF"?c=!0:Mt==="KeyQ"?u=!0:Mt==="Space"?f=O0:(Mt==="KeyJ"||Mt==="Enter"&&(Z.target===document.body||Z.target===e))&&(l=!0))}}function Pt(Z){o.delete(Z.code)}function bt(Z){if(!(!z||z.screen!=="playing"||z.progression.activeLore)&&!(e&&Z.target!==e)){if(h){Z.button===0&&(l=!0);return}(Z.button===0||Z.button===2)&&(v=!0,p=Z.button,m=Z.clientX,M=Z.clientY,y=Z.clientX,x=Z.clientY,A=!1)}}function kt(Z){if(!(!z||z.screen!=="playing"||z.progression.activeLore)){if(h){d-=(Z.movementX||0)*I0,g-=(Z.movementY||0)*I0;return}if(v){const Mt=Z.clientX-m,et=Z.clientY-M;m=Z.clientX,M=Z.clientY,Math.hypot(Z.clientX-y,Z.clientY-x)>6&&(A=!0),d-=Mt*U0,g-=et*U0}}}function dt(Z){if(!v)return;const Mt=Z.button===0&&p===0&&!A;v=!1,p=-1,Mt&&z&&z.screen==="playing"&&!z.progression.activeLore&&e&&Z.target===e&&(l=!0,ct())}function Tt(Z){z&&z.screen==="playing"&&Z.preventDefault()}function N(){o.clear(),v=!1,p=-1}function Y(){document.hidden&&(o.clear(),v=!1,p=-1)}document.addEventListener("pointerlockchange",It),document.addEventListener("pointerlockerror",wt),window.addEventListener("keydown",nt),window.addEventListener("keyup",Pt),window.addEventListener("mousemove",kt),window.addEventListener("mouseup",dt),window.addEventListener("blur",N),document.addEventListener("visibilitychange",Y),e&&(e.addEventListener("mousedown",bt),e.addEventListener("contextmenu",Tt));function B(Z,Mt,et){const ft=Lt.PLAYER.RADIUS,Nt=Lt.WORLD_HALF-2;let mt=_e.clamp(Z,-Nt,Nt),W=_e.clamp(Mt,-Nt,Nt);if(Array.isArray(et))for(let Vt=0;Vt<2;Vt++){for(let Kt=0;Kt<et.length;Kt++){const G=et[Kt];if(G){if(G.type==="cylinder"){const Et=mt-G.x,ut=W-G.z,yt=ft+(G.r||0),St=Et*Et+ut*ut;if(St<yt*yt)if(St>1e-8){const At=Math.sqrt(St),Bt=(yt-At)/At;mt+=Et*Bt,W+=ut*Bt}else mt+=yt}else if(G.type==="box"){const Et=_e.clamp(mt,G.minX,G.maxX),ut=_e.clamp(W,G.minZ,G.maxZ),yt=mt-Et,St=W-ut,At=yt*yt+St*St;if(At<ft*ft)if(At>1e-8){const Bt=Math.sqrt(At),ue=(ft-Bt)/Bt;mt+=yt*ue,W+=St*ue}else{const Bt=mt-G.minX,ue=G.maxX-mt,Te=W-G.minZ,he=G.maxZ-W,Ee=Math.min(Bt,ue,Te,he);Ee===Bt?mt=G.minX-ft:Ee===ue?mt=G.maxX+ft:Ee===Te?W=G.minZ-ft:W=G.maxZ+ft}}}}mt=_e.clamp(mt,-Nt,Nt),W=_e.clamp(W,-Nt,Nt)}rt.x=mt,rt.z=W}function F(Z,Mt){const et=Mt&&Mt.interactables;if(!Array.isArray(et)||et.length===0)return null;const ft=Z.player,Nt=Lt.PLAYER.INTERACT_RANGE,mt=Nt*Nt,W=K.x,Ht=K.y,Vt=K.z;let Kt=null,G=-1/0;for(let Et=0;Et<et.length;Et++){const ut=et[Et];if(!ut||ut.collected)continue;const yt=ut.x-ft.x,St=ut.y-(ft.y-.35),At=ut.z-ft.z,Bt=yt*yt+St*St+At*At;if(Bt>mt)continue;const ue=Math.sqrt(Bt),Te=ue>1e-4?1/ue:0,he=(yt*W+St*Ht+At*Vt)*Te;if(ue>2.1&&he<.22||ue<=2.1&&he<-.25)continue;const Ee=he*1.45-ue*.42;Ee>G&&(G=Ee,Kt=ut)}return Kt}function H(Z,Mt){const et=Math.cos(Mt);K.set(-Math.sin(Z)*et,Math.sin(Mt),-Math.cos(Z)*et)}function ot(Z,Mt){const et=Z.player,ft=Z.inventory,Nt=Z.combat;Nt.swingCooldown=Lt.PLAYER.MELEE_COOLDOWN,Nt.isSwinging=!0,Nt.swingProgress=0;const mt=!!(ft.hasWeapon&&ft.weaponDurability>0);if(s.triggerSwing(mt),D("weapon:swing",{hasWeapon:mt}),et.noiseLevel=Math.max(et.noiseLevel,mt?.78:.48),Mt&&typeof Mt.alertNoise=="function"&&(rt.x=et.x,rt.y=et.y,rt.z=et.z,Mt.alertNoise(rt,mt?14:9)),!Mt||typeof Mt.handleMeleeHit!="function")return;q.set(et.x,et.y,et.z),H(T,R);const W=Mt.handleMeleeHit(q,K,Lt.PLAYER.MELEE_RANGE,mt);W&&W.hit&&(Z.stats.hitsLanded+=1,W.repelled!==!1&&(Z.stats.monstersRepelled+=1),mt&&!W.parried&&(ft.weaponDurability=Math.max(0,ft.weaponDurability-1)),U=Math.min(.08,U+(W.parried?.048:.026)),D("weapon:hit",{result:W,hasWeapon:mt,durability:ft.weaponDurability}),mt&&!W.parried&&ft.weaponDurability===0&&D("weapon:broken",{weaponName:ft.weaponName}))}function I(Z,Mt,et){const ft=Z.player,Nt=Z.combat;Nt.pulseCooldown=Lt.PULSE_COOLDOWN,Nt.pulseActiveTimer=3.5,ft.sanity=Math.max(5,ft.sanity-Lt.PULSE_SANITY_COST),rt.x=ft.x,rt.y=ft.y-.25,rt.z=ft.z,et&&typeof et.revealPulse=="function"&&et.revealPulse(rt,65);let mt=null;if(Mt&&typeof Mt.getNearestUncollectedShard=="function"){const W=Mt.getNearestUncollectedShard(ft.x,ft.z);if(W){const Ht=typeof Mt.getHeightAt=="function"?Mt.getHeightAt(W.x,W.z)+1.4:1.4;mt={x:W.x,y:Ht,z:W.z,name:W.name,isPortal:!!W.isPortal}}}s.triggerPulse(),D("void:pulse",{origin:{x:ft.x,y:ft.y-.25,z:ft.z},targetPos:mt})}function E(Z,Mt){if(Z.progression.activeLore){lt(Z);return}if(!Mt||typeof Mt.consumeInteractable!="function")return;const et=F(Z,Mt);if(!et)return;let ft=!1;const Nt=()=>{ft=!0},mt=n&&typeof n.on=="function"&&typeof n.off=="function";mt&&n.on("item:pickup",Nt);let W;try{W=Mt.consumeInteractable(et.id,Z)}finally{mt&&n.off("item:pickup",Nt)}W&&W.ok&&(et.type==="lore"?!Z.progression.activeLore&&et.loreTitle&&(Z.progression.activeLore={title:et.loreTitle,body:et.loreBody||""},D("lore:open",Z.progression.activeLore)):ft||D("item:pickup",{id:et.id,type:et.type,kind:W.kind||et.type,message:W.message,tone:W.tone||"neutral"}))}function w(Z,Mt){if(!Mt||typeof Mt.getNearestUncollectedShard!="function"){Z.combat.nearestShardBearing=0;return}const et=Mt.getNearestUncollectedShard(Z.player.x,Z.player.z);if(!et){Z.combat.nearestShardBearing=0;return}const ft=et.x-Z.player.x,Nt=et.z-Z.player.z,mt=-Math.sin(T),W=-Math.cos(T),Ht=Math.cos(T),Vt=-Math.sin(T),Kt=ft*mt+Nt*W,G=ft*Ht+Nt*Vt;Z.combat.nearestShardBearing=Math.atan2(G,Kt)}function V(Z){i.position.set(Z.x,Z.y,Z.z),i.rotation.order="YXZ",i.rotation.y=T,i.rotation.x=_e.clamp(R+U,-Ms,Ms)}function $(Z,Mt,et,ft,Nt){z=et,ft&&(J=ft);const mt=Math.min(Math.max(Z||.016,.001),.1),W=et.player,Ht=et.inventory,Vt=et.combat;if(X==="playing"&&et.screen!=="playing"&&(pt(),v=!1,p=-1,P()),X=et.screen,et.screen==="title"){gt.moveSpeed=0,gt.yawDelta=0,gt.pitchDelta=0,s.update(mt,Mt,et,gt);return}if(et.screen!=="playing"){P(),gt.moveSpeed=0,gt.yawDelta=0,gt.pitchDelta=0,s.update(mt,Mt,et,gt);return}if(W.health<=0){W.health=0,et.screen="gameover",pt(),D("game:gameover",{reason:et.deathReason});return}if(U=Math.max(0,U-mt*.24),W.damageFlash=Math.max(0,W.damageFlash-mt*1.85),W.staticIntensity=Math.max(0,W.staticIntensity-mt*.35),Vt.swingCooldown>0&&(Vt.swingCooldown=Math.max(0,Vt.swingCooldown-mt)),Vt.isSwinging&&(Vt.swingProgress+=mt/Lt.PLAYER.MELEE_COOLDOWN,Vt.swingProgress>=1&&(Vt.swingProgress=0,Vt.isSwinging=!1)),Vt.pulseCooldown>0&&(Vt.pulseCooldown=Math.max(0,Vt.pulseCooldown-mt)),Vt.pulseActiveTimer>0&&(Vt.pulseActiveTimer=Math.max(0,Vt.pulseActiveTimer-mt)),Ht.hasFlashlight&&Ht.flashlightOn&&(Ht.battery=Math.max(0,Ht.battery-gx*mt),Ht.battery<=0&&(Ht.battery=0,Ht.flashlightOn=!1,D("flashlight:toggle",{on:!1,battery:0,depleted:!0}))),et.progression.activeLore){a.interact&&(a.interact=!1,lt(et)),et.progression.activePrompt=null,W.vx=0,W.vz=0,W.isSprinting=!1,P(),V(W),gt.moveSpeed=0,gt.yawDelta=0,gt.pitchDelta=0,s.update(mt,Mt,et,gt);return}let Kt=d+a.yawDelta,G=g+a.pitchDelta;d=0,g=0,a.yawDelta=0,a.pitchDelta=0,o.has("ArrowLeft")&&(Kt+=N0*mt),o.has("ArrowRight")&&(Kt-=N0*mt),o.has("ArrowUp")&&(G+=F0*mt),o.has("ArrowDown")&&(G-=F0*mt),T+=Kt,R=_e.clamp(R+G,-Ms,Ms),W.yaw=T,W.pitch=R,H(T,R);let Et=(o.has("KeyW")?1:0)-(o.has("KeyS")?1:0),ut=(o.has("KeyD")?1:0)-(o.has("KeyA")?1:0);a.forward!==null&&(Et=a.forward),a.right!==null&&(ut=a.right);const yt=a.crouch!==null?!!a.crouch:o.has("KeyC")||o.has("ControlLeft")||o.has("ControlRight"),St=a.sprint!==null?!!a.sprint:o.has("ShiftLeft")||o.has("ShiftRight");a.jump?(f=O0,a.jump=!1):f>0&&(f=Math.max(0,f-mt));let At=Math.hypot(Et,ut);At>1&&(Et/=At,ut/=At,At=1),W.stamina<=.1?_=!0:W.stamina>=12&&(_=!1);const Bt=At>.1&&St&&!yt&&!_;if(W.isCrouching=yt,W.isSprinting=Bt,W.isSprinting)W.stamina=Math.max(0,W.stamina-22*mt);else{const Qt=At>.1?13:20;W.stamina=Math.min(W.maxStamina,W.stamina+Qt*mt)}const ue=W.isCrouching?Lt.PLAYER.CROUCH_HEIGHT:Lt.PLAYER.EYE_HEIGHT;S+=(ue-S)*Math.min(1,mt*11);const Te=-Math.sin(T),he=-Math.cos(T),Ee=Math.cos(T),mn=-Math.sin(T),sn=W.isCrouching?Lt.PLAYER.CROUCH_SPEED:W.isSprinting?Lt.PLAYER.SPRINT_SPEED:Lt.PLAYER.WALK_SPEED,Oi=(Te*Et+Ee*ut)*sn,$e=(he*Et+mn*ut)*sn,gn=At>.05?W.isGrounded?18:6.5:W.isGrounded?14:2.5,zi=Math.min(1,mt*gn);W.vx+=(Oi-W.vx)*zi,W.vz+=($e-W.vz)*zi;const Bi=W.x,Cn=W.z,Pn=W.x+W.vx*mt,Ln=W.z+W.vz*mt;B(Pn,Ln,ft?ft.colliders:null),W.x=rt.x,W.z=rt.z;const Dn=Math.hypot(W.x-Bi,W.z-Cn),Wn=Dn/mt;et.stats.distanceWalked+=Dn;const yi=ft&&typeof ft.getHeightAt=="function"?ft.getHeightAt(W.x,W.z):0;f>0&&W.isGrounded&&(W.vy=Lt.PLAYER.JUMP_SPEED,W.isGrounded=!1,f=0),W.isGrounded?b-yi<=.45?(b=yi,W.vy=0):W.isGrounded=!1:(W.vy-=Lt.PLAYER.GRAVITY*mt,b+=W.vy*mt,b<=yi&&(b=yi,W.vy=0,W.isGrounded=!0)),W.y=b+S;const ss=ft&&typeof ft.isInsideCabin=="function"?ft.isInsideCabin(W.x,W.z):!1;if(W.isGrounded&&Wn>.55){C+=Dn;const Qt=W.isSprinting?2.9:W.isCrouching?1.85:2.25;C>=Qt&&(C-=Qt,D("player:footstep",{surface:ss?"wood":"dirt",sprinting:W.isSprinting}))}const Zs=Wn<.3?W.isCrouching?.03:.05:W.isCrouching?.16:W.isSprinting?.96:.42;W.noiseLevel+=(Zs-W.noiseLevel)*Math.min(1,mt*7),W.isSprinting&&Wn>4.5?(O-=mt,O<=0&&(O=vx,Nt&&typeof Nt.alertNoise=="function"&&(rt.x=W.x,rt.y=W.y,rt.z=W.z,Nt.alertNoise(rt,26)))):O=Math.min(O,.12);const L=et.progression.voidCorruption||0;ss?W.sanity=Math.min(W.maxSanity,W.sanity+3.2*mt):(!Ht.flashlightOn||Ht.battery<=0)&&(W.sanity=Math.max(5,W.sanity-(.28+L*.45)*mt));const st=1-W.health/Math.max(1,W.maxHealth),vt=1-W.sanity/Math.max(1,W.maxSanity),xt=_e.clamp(62+st*36+vt*28+W.staticIntensity*34+(W.isSprinting?22:0)+L*12,60,160);W.heartbeatRate+=(xt-W.heartbeatRate)*Math.min(1,mt*2.5),V(W);const at=c||a.toggleLight,zt=r||a.interact,Gt=l||a.attack,$t=u||a.pulse;c=!1,r=!1,l=!1,u=!1,a.toggleLight=!1,a.interact=!1,a.attack=!1,a.pulse=!1,at&&Ht.hasFlashlight&&Ht.battery>0&&(Ht.flashlightOn=!Ht.flashlightOn,D("flashlight:toggle",{on:Ht.flashlightOn,battery:Ht.battery})),zt&&E(et,ft),Gt&&Vt.swingCooldown<=0&&ot(et,Nt),$t&&Vt.pulseCooldown<=0&&I(et,ft,Nt);const qt=F(et,ft);if(et.progression.activePrompt=qt?{id:qt.id,type:qt.type,label:qt.label,key:"E"}:null,w(et,ft),et.progression.portalOpen===!0&&Math.hypot(W.x-Lt.PORTAL_POS.x,W.z-Lt.PORTAL_POS.z)<xx){et.screen="victory",pt(),D("game:victory",{elapsed:et.elapsed,shards:et.progression.shardsCollected});return}V(W),gt.moveSpeed=W.isGrounded?Wn:Wn*.35,gt.yawDelta=Kt,gt.pitchDelta=G,s.update(mt,Mt,et,gt)}function tt(Z,Mt,et=0,ft=0){T=et,R=_e.clamp(ft,-Ms,Ms),U=0;const Nt=J&&typeof J.getHeightAt=="function"?J.getHeightAt(Z,Mt):b;b=Nt,z&&(z.player.x=Z,z.player.z=Mt,z.player.y=Nt+S,z.player.yaw=T,z.player.pitch=R,z.player.vx=0,z.player.vy=0,z.player.vz=0,z.player.isGrounded=!0),i.position.set(Z,Nt+S,Mt),i.rotation.order="YXZ",i.rotation.y=T,i.rotation.x=R}function ht(Z){if(!Z||Z.clear===!0){a.forward=null,a.right=null,a.sprint=null,a.crouch=null,a.jump=!1,a.yawDelta=0,a.pitchDelta=0,a.interact=!1,a.toggleLight=!1,a.attack=!1,a.pulse=!1;return}"forward"in Z&&(a.forward=Z.forward===null?null:z0(Z.forward)),"right"in Z&&(a.right=Z.right===null?null:z0(Z.right)),"sprint"in Z&&(a.sprint=Z.sprint===null?null:!!Z.sprint),"crouch"in Z&&(a.crouch=Z.crouch===null?null:!!Z.crouch),Z.jump&&(a.jump=!0),typeof Z.yawDelta=="number"&&Number.isFinite(Z.yawDelta)&&(a.yawDelta+=Z.yawDelta),typeof Z.pitchDelta=="number"&&Number.isFinite(Z.pitchDelta)&&(a.pitchDelta+=Z.pitchDelta),Z.interact&&(a.interact=!0),Z.toggleLight&&(a.toggleLight=!0),Z.attack&&(a.attack=!0),Z.pulse&&(a.pulse=!0)}function Ut(Z){if(o.clear(),P(),ht({clear:!0}),v=!1,p=-1,_=!1,C=0,O=0,U=0,T=0,R=0,b=J&&typeof J.getHeightAt=="function"?J.getHeightAt(Lt.SPAWN_POS.x,Lt.SPAWN_POS.z):0,S=Lt.PLAYER.EYE_HEIGHT,Z){z=Z;const Mt=Z.player;Mt.x=Lt.SPAWN_POS.x,Mt.z=Lt.SPAWN_POS.z,Mt.y=b+Lt.PLAYER.EYE_HEIGHT,Mt.yaw=0,Mt.pitch=0,Mt.vx=0,Mt.vy=0,Mt.vz=0,Mt.isGrounded=!0,Mt.isSprinting=!1,Mt.isCrouching=!1,Mt.noiseLevel=0,Mt.damageFlash=0,Mt.staticIntensity=0,Mt.heartbeatRate=62,Z.progression.activePrompt=null,Z.progression.activeLore=null,V(Mt)}else i.position.set(Lt.SPAWN_POS.x,b+Lt.PLAYER.EYE_HEIGHT,Lt.SPAWN_POS.z),i.rotation.order="YXZ",i.rotation.y=0,i.rotation.x=0;s.reset()}function Rt(){pt(),document.removeEventListener("pointerlockchange",It),document.removeEventListener("pointerlockerror",wt),window.removeEventListener("keydown",nt),window.removeEventListener("keyup",Pt),window.removeEventListener("mousemove",kt),window.removeEventListener("mouseup",dt),window.removeEventListener("blur",N),document.removeEventListener("visibilitychange",Y),e&&(e.removeEventListener("mousedown",bt),e.removeEventListener("contextmenu",Tt)),s.dispose()}return{flashlight:s.flashlightSpot,setShadows:s.setShadows,update:$,setPosition:tt,setExternalInput:ht,reset:Ut,dispose:Rt}}const B0=.7;function yn(i,t,e){return i<t?t:i>e?e:i}function oa(i,t,e){return i+(t-i)*e}function Er(i,t,e){const n=i.sampleRate||44100,s=Math.max(1,Math.floor(n*e)),o=i.createBuffer(1,s,n),a=o.getChannelData(0);if(t==="white")for(let r=0;r<s;r++)a[r]=Math.random()*2-1;else if(t==="pink"){let r=0,c=0,l=0,u=0,f=0,h=0,d=0;for(let g=0;g<s;g++){const v=Math.random()*2-1;r=.99886*r+v*.0555179,c=.99332*c+v*.0750759,l=.969*l+v*.153852,u=.8665*u+v*.3104856,f=.55*f+v*.5329522,h=-.7616*h-v*.016898;const p=(r+c+l+u+f+h+d+v*.5362)*.11;d=v*.115926,a[g]=yn(p,-1,1)}}else{let r=0;for(let c=0;c<s;c++){const l=Math.random()*2-1;r=(r+.02*l)/1.02,a[c]=yn(r*3.2,-1,1)}}return o}function Mx(i,t=1.6,e=2.6){const n=i.sampleRate||44100,s=Math.max(1,Math.floor(n*t)),o=i.createBuffer(2,s,n);for(let a=0;a<2;a++){const r=o.getChannelData(a);let c=0;for(let l=0;l<s;l++){const u=l/s,f=Math.pow(1-u,e),h=(Math.random()*2-1)*f;c=c*.58+h*.42,r[l]=c*.65}}return o}function Sx(i){let t=null,e=!1,n=!1,s=!1,o=null,a=null,r=null,c=null,l=null,u=null,f=null;const h=[];let d=null,g=null,v=null,p=null,m=null,M=null,y=null,x=null,A=null,T=null,R=null,b=null,S=null,_=.6,C=0,O=0,U=0,z=0;const J=[];function X(Y,B){!i||typeof i.on!="function"||(i.on(Y,B),J.push([Y,B]))}function K(){return e&&!n&&t&&t.state!=="closed"}function q(){return t?t.currentTime:0}function rt(){if(!n)try{if(!t){const V=window.AudioContext||window.webkitAudioContext;if(!V)return;t=new V}if(t.state==="suspended"){const V=t.resume();V&&typeof V.catch=="function"&&V.catch(()=>{})}if(e)return;a=t.createDynamicsCompressor(),a.threshold.value=-14,a.knee.value=18,a.ratio.value=4,a.attack.value=.008,a.release.value=.22,o=t.createGain(),o.gain.value=s?0:B0,o.connect(a),a.connect(t.destination),r=t.createConvolver(),r.buffer=Mx(t,1.7,2.7),c=t.createGain(),c.gain.value=.3,c.connect(r),r.connect(o),l=Er(t,"white",2),u=Er(t,"pink",4),f=Er(t,"brown",4);const Y=t.createBufferSource();Y.buffer=u,Y.loop=!0,d=t.createBiquadFilter(),d.type="bandpass",d.frequency.value=320,d.Q.value=1.65,g=t.createGain(),g.gain.value=.001,Y.connect(d),d.connect(g),g.connect(o),Y.start(),h.push(Y);const B=t.createBufferSource();B.buffer=f,B.loop=!0,v=t.createBiquadFilter(),v.type="lowpass",v.frequency.value=140,p=t.createGain(),p.gain.value=.001,B.connect(v),v.connect(p),p.connect(o),B.start(),h.push(B),x=t.createBiquadFilter(),x.type="lowpass",x.frequency.value=95,x.Q.value=2.1,A=t.createGain(),A.gain.value=0,m=t.createOscillator(),m.type="sawtooth",m.frequency.value=41.2,M=t.createOscillator(),M.type="triangle",M.frequency.value=41.78,y=t.createOscillator(),y.type="sine",y.frequency.value=61.74;const F=t.createGain();F.gain.value=.35;const H=t.createGain();H.gain.value=.45;const ot=t.createGain();ot.gain.value=.25,m.connect(F),M.connect(H),y.connect(ot),F.connect(x),H.connect(x),ot.connect(x),x.connect(A),A.connect(o),m.start(),M.start(),y.start(),h.push(m,M,y);const I=t.createBufferSource();I.buffer=l,I.loop=!0;const E=t.createBiquadFilter();E.type="highpass",E.frequency.value=720,R=t.createBiquadFilter(),R.type="bandpass",R.frequency.value=2350,R.Q.value=.85,T=t.createGain(),T.gain.value=0,I.connect(E),E.connect(R),R.connect(T),T.connect(o),I.start(),h.push(I),b=t.createOscillator(),b.type="sawtooth",b.frequency.value=60;const w=t.createBiquadFilter();w.type="lowpass",w.frequency.value=180,S=t.createGain(),S.gain.value=0,b.connect(w),w.connect(S),S.connect(o),b.start(),h.push(b),e=!0}catch{e=!1}}function gt(Y){if(s=!!Y,!(!K()||!o))try{const B=q(),F=s?0:B0;o.gain.cancelScheduledValues(B),o.gain.setValueAtTime(o.gain.value,B),o.gain.linearRampToValueAtTime(F,B+.14)}catch{}}function D(Y){if(K())try{const B=q(),F=yn(Y,.08,.72),H=t.createOscillator(),ot=t.createGain();H.type="sine",H.frequency.setValueAtTime(72,B),H.frequency.exponentialRampToValueAtTime(34,B+.13),ot.gain.setValueAtTime(1e-4,B),ot.gain.linearRampToValueAtTime(F,B+.015),ot.gain.exponentialRampToValueAtTime(1e-4,B+.19),H.connect(ot),ot.connect(o),H.start(B),H.stop(B+.21);const I=B+.19,E=t.createOscillator(),w=t.createGain();E.type="sine",E.frequency.setValueAtTime(58,I),E.frequency.exponentialRampToValueAtTime(29,I+.11),w.gain.setValueAtTime(1e-4,I),w.gain.linearRampToValueAtTime(F*.68,I+.014),w.gain.exponentialRampToValueAtTime(1e-4,I+.16),E.connect(w),w.connect(o),E.start(I),E.stop(I+.18)}catch{}}function ct(Y){if(K())try{const B=q(),F=Y?.surface==="wood",H=!!Y?.sprinting,ot=H?.22:.13,I=.88+Math.random()*.24;if(F){const E=t.createOscillator(),w=t.createGain();E.type="triangle",E.frequency.setValueAtTime(118*I,B),E.frequency.exponentialRampToValueAtTime(62*I,B+.09),w.gain.setValueAtTime(1e-4,B),w.gain.linearRampToValueAtTime(ot*1.15,B+.006),w.gain.exponentialRampToValueAtTime(1e-4,B+.12),E.connect(w),w.connect(o),E.start(B),E.stop(B+.14);const V=t.createBufferSource();V.buffer=f;const $=t.createBiquadFilter();$.type="bandpass",$.frequency.value=260*I,$.Q.value=2.6;const tt=t.createGain();tt.gain.setValueAtTime(1e-4,B),tt.gain.linearRampToValueAtTime(ot*.9,B+.005),tt.gain.exponentialRampToValueAtTime(1e-4,B+.075),V.connect($),$.connect(tt),tt.connect(o),V.start(B,Math.random()*2.5,.09)}else{const E=t.createBufferSource();E.buffer=u;const w=t.createBiquadFilter();w.type="bandpass",w.frequency.setValueAtTime((H?1280:980)*I,B),w.frequency.exponentialRampToValueAtTime(420*I,B+.09),w.Q.value=1.1;const V=t.createGain();V.gain.setValueAtTime(1e-4,B),V.gain.linearRampToValueAtTime(ot*1.05,B+.01),V.gain.exponentialRampToValueAtTime(1e-4,B+.11),E.connect(w),w.connect(V),V.connect(o),E.start(B,Math.random()*2.5,.13);const $=t.createOscillator(),tt=t.createGain();$.type="sine",$.frequency.setValueAtTime(84*I,B),$.frequency.exponentialRampToValueAtTime(42*I,B+.06),tt.gain.setValueAtTime(1e-4,B),tt.gain.linearRampToValueAtTime(ot*.55,B+.007),tt.gain.exponentialRampToValueAtTime(1e-4,B+.08),$.connect(tt),tt.connect(o),$.start(B),$.stop(B+.09)}}catch{}}function pt(Y){if(K())try{const B=q(),F=Y?.on!==void 0?!!Y.on:!0,H=[0,.032],ot=F?[2400,3450]:[2950,2100];for(let I=0;I<2;I++){const E=B+H[I],w=t.createBufferSource();w.buffer=l;const V=t.createBiquadFilter();V.type="bandpass",V.frequency.value=ot[I],V.Q.value=3.2;const $=t.createGain(),tt=I===0?.18:.24;$.gain.setValueAtTime(1e-4,E),$.gain.linearRampToValueAtTime(tt,E+.002),$.gain.exponentialRampToValueAtTime(1e-4,E+.024),w.connect(V),V.connect($),$.connect(o),w.start(E,Math.random()*1.2,.03)}}catch{}}function P(){if(K())try{const Y=q(),B=t.createBufferSource();B.buffer=u;const F=t.createBiquadFilter();F.type="bandpass",F.frequency.setValueAtTime(1150,Y),F.frequency.exponentialRampToValueAtTime(270,Y+.2),F.Q.value=1.85;const H=t.createGain();H.gain.setValueAtTime(1e-4,Y),H.gain.linearRampToValueAtTime(.28,Y+.045),H.gain.exponentialRampToValueAtTime(1e-4,Y+.23),B.connect(F),F.connect(H),H.connect(o),B.start(Y,Math.random()*2,.26)}catch{}}function lt(Y){if(K())try{const B=q(),F=!!(Y?.parried||Y?.result?.parried),H=t.createBufferSource();H.buffer=l;const ot=t.createBiquadFilter();ot.type="lowpass",ot.frequency.setValueAtTime(F?3200:1850,B),ot.frequency.exponentialRampToValueAtTime(320,B+.22);const I=t.createGain();I.gain.setValueAtTime(1e-4,B),I.gain.linearRampToValueAtTime(F?.36:.32,B+.008),I.gain.exponentialRampToValueAtTime(1e-4,B+.24),H.connect(ot),ot.connect(I),I.connect(o),H.start(B,Math.random(),.26);const E=t.createOscillator(),w=t.createGain();E.type="sine",E.frequency.setValueAtTime(F?145:120,B),E.frequency.exponentialRampToValueAtTime(34,B+.2),w.gain.setValueAtTime(1e-4,B),w.gain.linearRampToValueAtTime(.42,B+.006),w.gain.exponentialRampToValueAtTime(1e-4,B+.24),E.connect(w),w.connect(o),E.start(B),E.stop(B+.26);const V=t.createOscillator(),$=t.createGain(),tt=t.createBiquadFilter();if(V.type="sawtooth",V.frequency.setValueAtTime(520,B+.02),V.frequency.exponentialRampToValueAtTime(F?1320:940,B+.09),V.frequency.exponentialRampToValueAtTime(280,B+.38),tt.type="bandpass",tt.frequency.setValueAtTime(980,B+.02),tt.Q.value=3.5,$.gain.setValueAtTime(1e-4,B+.01),$.gain.linearRampToValueAtTime(.16,B+.05),$.gain.exponentialRampToValueAtTime(1e-4,B+.42),V.connect(tt),tt.connect($),$.connect(o),$.connect(c),V.start(B+.01),V.stop(B+.45),F){const ht=[1180,1785,2610];for(let Ut=0;Ut<ht.length;Ut++){const Rt=t.createOscillator(),Z=t.createGain();Rt.type=Ut===0?"triangle":"sine",Rt.frequency.setValueAtTime(ht[Ut],B),Rt.frequency.exponentialRampToValueAtTime(ht[Ut]*.96,B+.72),Z.gain.setValueAtTime(1e-4,B),Z.gain.linearRampToValueAtTime(.16/(Ut+1),B+.004),Z.gain.exponentialRampToValueAtTime(1e-4,B+.72-Ut*.14),Rt.connect(Z),Z.connect(o),Z.connect(c),Rt.start(B),Rt.stop(B+.76)}}}catch{}}function It(){if(K())try{const Y=q(),B=t.createBufferSource();B.buffer=l;const F=t.createBiquadFilter();F.type="highpass",F.frequency.value=1100;const H=t.createGain();H.gain.setValueAtTime(1e-4,Y),H.gain.linearRampToValueAtTime(.32,Y+.005),H.gain.exponentialRampToValueAtTime(1e-4,Y+.34),B.connect(F),F.connect(H),H.connect(o),B.start(Y,Math.random()*.8,.36);const ot=[1640,2190,2780,3420,4120,920];for(let I=0;I<ot.length;I++){const E=I*.032+Math.random()*.015,w=Y+E,V=I===5?1.15:.45+Math.random()*.25,$=t.createOscillator(),tt=t.createGain();$.type=I===5?"triangle":"sine",$.frequency.setValueAtTime(ot[I],w),$.frequency.exponentialRampToValueAtTime(ot[I]*.88,w+V),tt.gain.setValueAtTime(1e-4,w),tt.gain.linearRampToValueAtTime(I===5?.22:.11,w+.004),tt.gain.exponentialRampToValueAtTime(1e-4,w+V),$.connect(tt),tt.connect(o),tt.connect(c),$.start(w),$.stop(w+V+.04)}}catch{}}function wt(Y){if(K())try{const B=q(),F=Y?.kind||Y?.type||"",H=Y?.id||"",ot=F==="shard"||F==="artifact"||String(H).startsWith("shard_"),I=F==="whetstone"||String(H).includes("whetstone");if(ot){const E=[293.66,440,523.25,659.25,880];for(let $=0;$<E.length;$++){const tt=B+$*.045,ht=t.createOscillator(),Ut=t.createGain();ht.type=$===0?"triangle":"sine",ht.frequency.setValueAtTime(E[$],tt),ht.frequency.exponentialRampToValueAtTime(E[$]*1.006,tt+1.85);const Rt=$<2?.14:.09;Ut.gain.setValueAtTime(1e-4,tt),Ut.gain.linearRampToValueAtTime(Rt,tt+.06),Ut.gain.exponentialRampToValueAtTime(1e-4,tt+1.95),ht.connect(Ut),Ut.connect(o),Ut.connect(c),ht.start(tt),ht.stop(tt+2.02)}const w=t.createOscillator(),V=t.createGain();w.type="sine",w.frequency.setValueAtTime(146.83,B),w.frequency.exponentialRampToValueAtTime(73.42,B+1.3),V.gain.setValueAtTime(1e-4,B),V.gain.linearRampToValueAtTime(.22,B+.09),V.gain.exponentialRampToValueAtTime(1e-4,B+1.4),w.connect(V),V.connect(o),w.start(B),w.stop(B+1.46)}else if(I){const E=t.createBufferSource();E.buffer=u;const w=t.createBiquadFilter();w.type="bandpass",w.frequency.setValueAtTime(1400,B),w.frequency.exponentialRampToValueAtTime(3400,B+.22),w.Q.value=4.2;const V=t.createGain();V.gain.setValueAtTime(1e-4,B),V.gain.linearRampToValueAtTime(.18,B+.03),V.gain.exponentialRampToValueAtTime(1e-4,B+.28),E.connect(w),w.connect(V),V.connect(o),E.start(B,Math.random()*2,.3);const $=t.createOscillator(),tt=t.createGain();$.type="triangle",$.frequency.setValueAtTime(587.33,B+.14),$.frequency.setValueAtTime(880,B+.24),tt.gain.setValueAtTime(1e-4,B+.14),tt.gain.linearRampToValueAtTime(.14,B+.16),tt.gain.exponentialRampToValueAtTime(1e-4,B+.85),$.connect(tt),tt.connect(o),tt.connect(c),$.start(B+.14),$.stop(B+.9)}else{const E=[440,659.25];for(let w=0;w<E.length;w++){const V=B+w*.07,$=t.createOscillator(),tt=t.createGain();$.type="sine",$.frequency.setValueAtTime(E[w],V),tt.gain.setValueAtTime(1e-4,V),tt.gain.linearRampToValueAtTime(w===0?.14:.11,V+.015),tt.gain.exponentialRampToValueAtTime(1e-4,V+.72),$.connect(tt),tt.connect(o),tt.connect(c),$.start(V),$.stop(V+.76)}}}catch{}}function nt(){if(K())try{const Y=q(),B=t.createOscillator(),F=t.createGain();B.type="sine",B.frequency.setValueAtTime(760,Y),B.frequency.exponentialRampToValueAtTime(320,Y+.65),B.frequency.exponentialRampToValueAtTime(140,Y+1.8),F.gain.setValueAtTime(1e-4,Y),F.gain.linearRampToValueAtTime(.24,Y+.025),F.gain.exponentialRampToValueAtTime(1e-4,Y+1.9),B.connect(F),F.connect(o),F.connect(c),B.start(Y),B.stop(Y+1.95);const H=t.createOscillator(),ot=t.createGain();H.type="triangle",H.frequency.setValueAtTime(165,Y),H.frequency.exponentialRampToValueAtTime(48,Y+1.35),ot.gain.setValueAtTime(1e-4,Y),ot.gain.linearRampToValueAtTime(.32,Y+.03),ot.gain.exponentialRampToValueAtTime(1e-4,Y+1.45),H.connect(ot),ot.connect(o),H.start(Y),H.stop(Y+1.5);const I=t.createOscillator(),E=t.createGain();I.type="sine",I.frequency.setValueAtTime(1046.5,Y+.36),I.frequency.exponentialRampToValueAtTime(784,Y+1.5),E.gain.setValueAtTime(1e-4,Y+.36),E.gain.linearRampToValueAtTime(.075,Y+.41),E.gain.exponentialRampToValueAtTime(1e-4,Y+1.65),I.connect(E),E.connect(c),I.start(Y+.36),I.stop(Y+1.7)}catch{}}function Pt(){if(K())try{const Y=q(),B=t.createBiquadFilter();B.type="lowpass",B.frequency.setValueAtTime(140,Y),B.frequency.exponentialRampToValueAtTime(760,Y+.8),B.frequency.exponentialRampToValueAtTime(150,Y+3.2);const F=t.createGain();F.gain.setValueAtTime(1e-4,Y),F.gain.linearRampToValueAtTime(.24,Y+.55),F.gain.exponentialRampToValueAtTime(1e-4,Y+3.4),B.connect(F),F.connect(o),F.connect(c);const H=[65.41,98,130.81];for(let I=0;I<H.length;I++){const E=t.createOscillator();E.type="sawtooth",E.frequency.setValueAtTime(H[I]*.995,Y),E.frequency.linearRampToValueAtTime(H[I],Y+.7),E.connect(B),E.start(Y),E.stop(Y+3.5)}const ot=[98,196,233.08,293.66,392];for(let I=0;I<ot.length;I++){const E=t.createOscillator(),w=t.createGain();E.type="sine",E.frequency.setValueAtTime(ot[I],Y),w.gain.setValueAtTime(1e-4,Y),w.gain.linearRampToValueAtTime(.18/(I*.5+1),Y+.015),w.gain.exponentialRampToValueAtTime(1e-4,Y+3.6-I*.35),E.connect(w),w.connect(o),w.connect(c),E.start(Y),E.stop(Y+3.8)}}catch{}}function bt(){if(K())try{const Y=q(),B=t.createBiquadFilter();B.type="bandpass",B.frequency.setValueAtTime(340,Y),B.frequency.exponentialRampToValueAtTime(1250,Y+2.4),B.frequency.exponentialRampToValueAtTime(680,Y+4.3),B.Q.value=2.6;const F=t.createGain();F.gain.setValueAtTime(1e-4,Y),F.gain.linearRampToValueAtTime(.28,Y+1.8),F.gain.exponentialRampToValueAtTime(1e-4,Y+4.4),B.connect(F),F.connect(o),F.connect(c);const H=[146.83,220,293.66,349.23,440,523.25];for(let w=0;w<H.length;w++){const V=t.createOscillator();V.type=w%2===0?"sawtooth":"triangle";const $=(w-2.5)*4.5;V.frequency.setValueAtTime(H[w]*.96,Y),V.frequency.exponentialRampToValueAtTime(H[w],Y+2),V.detune.value=$,V.connect(B),V.start(Y),V.stop(Y+4.5)}const ot=t.createBufferSource();ot.buffer=f;const I=t.createBiquadFilter();I.type="lowpass",I.frequency.setValueAtTime(65,Y),I.frequency.exponentialRampToValueAtTime(220,Y+2),I.frequency.exponentialRampToValueAtTime(80,Y+4.2);const E=t.createGain();E.gain.setValueAtTime(1e-4,Y),E.gain.linearRampToValueAtTime(.45,Y+.9),E.gain.exponentialRampToValueAtTime(1e-4,Y+4.4),ot.connect(I),I.connect(E),E.connect(o),ot.start(Y,0,4.45)}catch{}}function kt(){if(K())try{const Y=q(),B=t.createBufferSource();B.buffer=l;const F=t.createBiquadFilter();F.type="lowpass",F.frequency.setValueAtTime(2400,Y),F.frequency.exponentialRampToValueAtTime(210,Y+.28);const H=t.createGain();H.gain.setValueAtTime(1e-4,Y),H.gain.linearRampToValueAtTime(.42,Y+.008),H.gain.exponentialRampToValueAtTime(1e-4,Y+.3),B.connect(F),F.connect(H),H.connect(o),B.start(Y,Math.random()*.8,.32);const ot=t.createOscillator(),I=t.createGain();ot.type="sine",ot.frequency.setValueAtTime(118,Y),ot.frequency.exponentialRampToValueAtTime(26,Y+.28),I.gain.setValueAtTime(1e-4,Y),I.gain.linearRampToValueAtTime(.55,Y+.007),I.gain.exponentialRampToValueAtTime(1e-4,Y+.34),ot.connect(I),I.connect(o),ot.start(Y),ot.stop(Y+.36);const E=t.createOscillator(),w=t.createGain();E.type="sine",E.frequency.setValueAtTime(2950,Y),w.gain.setValueAtTime(1e-4,Y),w.gain.linearRampToValueAtTime(.045,Y+.04),w.gain.exponentialRampToValueAtTime(1e-4,Y+.72),E.connect(w),w.connect(o),E.start(Y),E.stop(Y+.75)}catch{}}function dt(Y){if(K())try{const B=q(),F=Y?[0,.08]:[0,.055];for(let H=0;H<F.length;H++){const ot=B+F[H],I=t.createBufferSource();I.buffer=u;const E=t.createBiquadFilter();E.type="bandpass",E.frequency.setValueAtTime(Y?1850+H*500:2100-H*450,ot),E.Q.value=1.4;const w=t.createGain();w.gain.setValueAtTime(1e-4,ot),w.gain.linearRampToValueAtTime(H===0?.14:.09,ot+.018),w.gain.exponentialRampToValueAtTime(1e-4,ot+.14),I.connect(E),E.connect(w),w.connect(o),I.start(ot,Math.random()*2.5,.16)}}catch{}}X("player:footstep",ct),X("flashlight:toggle",pt),X("weapon:swing",P),X("weapon:hit",lt),X("weapon:broken",It),X("item:pickup",wt),X("void:pulse",nt),X("void:phase",Pt),X("portal:opened",bt),X("player:damage",kt),X("lore:open",()=>dt(!0)),X("lore:close",()=>dt(!1));function Tt(Y,B,F){if(!(!K()||!F))try{const H=yn(Y||.016,.001,.1),ot=B||0,I=F.screen||"title",E=I==="playing",w=yn(F.progression?.voidCorruption??0,0,1),V=!!F.progression?.portalOpen,$=E?yn(F.player?.staticIntensity??0,0,1):0,tt=yn((F.player?.health??100)/Math.max(1,F.player?.maxHealth??100),0,1),ht=yn((F.player?.sanity??100)/Math.max(1,F.player?.maxSanity??100),0,1),Ut=yn(F.player?.heartbeatRate??62,42,185),Rt=1-Math.exp(-H*4),Z=.5+.5*Math.sin(ot*.23)*Math.sin(ot*.09+1.2),Mt=.5+.5*Math.sin(ot*.61+.7),et=I==="paused"?.35:I==="title"?.65:1,ft=(.08+Z*.09+w*.07)*et;if(C=oa(C,ft,Rt),g&&d&&p&&v){const Et=q();g.gain.setValueAtTime(C,Et),d.frequency.setValueAtTime(240+Z*220+Mt*110+w*160,Et),p.gain.setValueAtTime(C*(.95+w*.5),Et),v.frequency.setValueAtTime(115+w*85+Z*35,Et)}const Nt=Math.pow(w,1.15),mt=V?.14:0,W=I==="paused"?.3:I==="title"?.25:1,Ht=yn((.02+Nt*.28+mt)*W,0,.38);if(O=oa(O,Ht,Rt*.75),A&&x&&m&&M){const Et=q();A.gain.setValueAtTime(O,Et),x.frequency.setValueAtTime(80+w*175+(V?65:0)+Math.sin(ot*.31)*18,Et),M.frequency.setValueAtTime(41.6+w*.75+Math.sin(ot*.17)*.18,Et)}const Vt=.78+.22*Math.sin(ot*27.3)*Math.sin(ot*11.7),Kt=$*.16*Vt;U=oa(U,Kt,1-Math.exp(-H*10));const G=$>.04?$*.055:0;if(z=oa(z,G,1-Math.exp(-H*7)),T&&R&&S){const Et=q();T.gain.setValueAtTime(U,Et),R.frequency.setValueAtTime(1950+Math.sin(ot*8.4)*550,Et),S.gain.setValueAtTime(z,Et)}if(E){const Et=yn((.78-tt)/.78,0,1),ut=yn((.78-ht)/.78,0,1),yt=yn((Ut-68)/85,0,1),St=Math.max(Et,ut*.9,yt,$*.8),At=60/Ut;_-=H,_<=0&&(_=At,St>.08&&D(.1+St*.45))}else _=.5}catch{}}function N(){if(!n){n=!0,e=!1;for(let Y=0;Y<J.length;Y++){const[B,F]=J[Y];i&&typeof i.off=="function"&&i.off(B,F)}J.length=0;for(let Y=0;Y<h.length;Y++)try{h[Y].stop(),h[Y].disconnect()}catch{}if(h.length=0,t){try{const Y=t.close();Y&&typeof Y.catch=="function"&&Y.catch(()=>{})}catch{}t=null}}}return{init:rt,update:Tt,setMuted:gt,dispose:N}}function si(i,t,e){return i<t?t:i>e?e:i}const oo=380,Ss=18,On=48,k0=58,wx=20;function bx(i,t,e){const n=t&&typeof t.fov=="number"?t.fov:72,s=new k,o=new k,a=new k,r=new k,c=new k,l=new k,u=new k;let f=0,h=0,d=n,g=!1,v=!1,p=0;const m=3.2;let M=!1,y=0;const x=3.6;let A=!1;const T=new Float32Array(oo*3),R=new Float32Array(oo*3),b=new Float32Array(oo);for(let I=0;I<oo;I++){const E=I*3;T[E+0]=Math.random(),T[E+1]=Math.random(),T[E+2]=Math.random(),R[E+0]=Math.random(),R[E+1]=Math.random(),R[E+2]=I/oo,b[I]=.55+Math.random()*1.15}const S=new ye;S.setAttribute("position",new ae(T,3)),S.setAttribute("aSeed",new ae(R,3)),S.setAttribute("aScale",new ae(b,1));const _=new Ke({transparent:!0,depthWrite:!1,blending:di,uniforms:{uTime:{value:0},uPlayerPos:{value:new k(0,1.72,32)},uCorruption:{value:0},uDensity:{value:1},uPixelRatio:{value:1}},vertexShader:`
      uniform float uTime;
      uniform vec3 uPlayerPos;
      uniform float uCorruption;
      uniform float uDensity;
      uniform float uPixelRatio;

      attribute vec3 aSeed;
      attribute float aScale;

      varying float vAlpha;
      varying float vKind;
      varying float vCorruption;
      varying float vFlicker;

      void main() {
        // Density gate for medium/low quality presets
        if (aSeed.z > uDensity) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          vAlpha = 0.0;
          return;
        }

        float phase = aSeed.x * 6.2831853;
        float speed = 0.25 + aSeed.y * 0.75;

        // Drift sideways in calm forest; accelerate upward as ash/embers with voidCorruption
        float riseFactor = smoothstep(0.20, 0.90, uCorruption);
        float driftX = uTime * (0.28 + aSeed.y * 0.35) + sin(uTime * speed + phase) * 1.4;
        float driftZ = uTime * (0.14 - aSeed.x * 0.28) + cos(uTime * speed * 0.8 + phase) * 1.4;
        float driftY = uTime * (0.10 + riseFactor * (1.25 + aSeed.y * 1.65)) + sin(uTime * 0.9 + phase) * 0.65;

        vec3 box = vec3(${k0.toFixed(1)}, ${wx.toFixed(1)}, ${k0.toFixed(1)});
        vec3 base = position * box + vec3(driftX, driftY, driftZ);

        // Seamless wrap around player position
        vec3 rel = mod(base - uPlayerPos + box * 0.5, box) - box * 0.5;
        vec3 worldPos = uPlayerPos + rel;
        // Keep particles mostly above ground plane height around player
        worldPos.y = uPlayerPos.y - 2.2 + mod(base.y - (uPlayerPos.y - 2.2), box.y);

        vec4 mvPosition = modelViewMatrix * vec4(worldPos, 1.0);
        float dist = length(mvPosition.xyz);

        // Edge fade so toroidal wrap is invisible, plus near-lens fade
        float edgeXZ = length(rel.xz) / (box.x * 0.48);
        float edgeFade = 1.0 - smoothstep(0.55, 1.0, edgeXZ);
        float nearFade = smoothstep(0.8, 2.8, dist);
        float heightFade = smoothstep(0.0, 0.14, (worldPos.y - (uPlayerPos.y - 2.2)) / box.y)
                         * (1.0 - smoothstep(0.82, 1.0, (worldPos.y - (uPlayerPos.y - 2.2)) / box.y));

        vKind = aSeed.x;
        vCorruption = riseFactor;
        vFlicker = 0.55 + 0.45 * sin(uTime * (2.6 + aSeed.y * 5.2) + phase * 3.0);

        // Wisp particles are larger & softer; ash/embers & fireflies are crisper
        float isWisp = step(0.62, aSeed.x);
        float sizeCalm = mix(14.0, 34.0, isWisp) * aScale;
        float sizeEmber = mix(16.0, 26.0, isWisp) * aScale;
        float baseSize = mix(sizeCalm, sizeEmber, riseFactor);

        gl_PointSize = clamp((baseSize * uPixelRatio) / max(1.0, dist * 0.65), 1.5, 26.0);
        gl_Position = projectionMatrix * mvPosition;
        vAlpha = edgeFade * nearFade * heightFade * mix(0.65, 0.92, riseFactor);
      }
    `,fragmentShader:`
      varying float vAlpha;
      varying float vKind;
      varying float vCorruption;
      varying float vFlicker;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float r = length(uv);
        if (r > 0.5) discard;

        // Forest palette: cold moonlit mist wisps + subtle woodland firefly/spores
        float isWisp = step(0.62, vKind);
        float isFirefly = step(0.32, vKind) * (1.0 - isWisp);
        float soft = pow(clamp(1.0 - r * 2.0, 0.0, 1.0), isWisp > 0.5 ? 2.4 : 1.7);
        float core = exp(-r * r * 26.0);

        vec3 mistCol = vec3(0.56, 0.68, 0.82);
        vec3 sporeCol = vec3(0.76, 0.82, 0.68);
        vec3 fireflyCol = vec3(0.95, 0.82, 0.45);
        vec3 calmCol = mix(sporeCol, mix(fireflyCol, mistCol, isWisp), max(isWisp, isFirefly));
        float calmAlpha = mix(0.28, 0.14, isWisp) * soft + isFirefly * core * 0.45 * vFlicker;

        // Purgatory / Void palette: upward-drifting pale ash & glowing amber-crimson embers
        float isEmber = step(0.38, vKind);
        vec3 ashCol = vec3(0.46, 0.41, 0.37);
        vec3 amberCol = vec3(1.0, 0.56, 0.18);
        vec3 crimsonCol = vec3(0.92, 0.24, 0.12);
        vec3 emberCol = mix(crimsonCol, amberCol, smoothstep(0.0, 0.45, 1.0 - r * 2.0));
        vec3 hellCol = mix(ashCol, emberCol, isEmber);
        float hellAlpha = mix(0.26 * soft, (0.35 * soft + 0.72 * core) * vFlicker, isEmber);

        vec3 finalColor = mix(calmCol, hellCol, vCorruption);
        float finalAlpha = mix(calmAlpha, hellAlpha, vCorruption) * vAlpha;

        if (finalAlpha < 0.005) discard;
        gl_FragColor = vec4(finalColor, finalAlpha);
      }
    `}),C=new lr(S,_);C.frustumCulled=!1,C.renderOrder=4,i.add(C);const O=Ce.uPulse.value.set(0,0,0,0),U=new Float32Array(Ss*3),z=new Float32Array(Ss),J=new Float32Array(Ss);for(let I=0;I<Ss;I++){const E=1-I/(Ss-1);z[I]=I===0?44:12+E*22,J[I]=I===0?1:Math.pow(E,1.55)*.72}const X=new ye;X.setAttribute("position",new ae(U,3)),X.setAttribute("aSize",new ae(z,1)),X.setAttribute("aAlpha",new ae(J,1));const K=new Ke({transparent:!0,depthWrite:!1,depthTest:!1,blending:di,uniforms:{uGlobalAlpha:{value:0},uPixelRatio:{value:1},uColor:{value:new Zt(10406143)},uTipColor:{value:new Zt(15911033)}},vertexShader:`
      uniform float uGlobalAlpha;
      uniform float uPixelRatio;
      attribute float aSize;
      attribute float aAlpha;
      varying float vAlpha;
      varying float vHead;

      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float dist = max(1.0, length(mv.xyz));
        gl_PointSize = clamp((aSize * uPixelRatio) / (dist * 0.25 + 1.0), 3.0, 64.0);
        gl_Position = projectionMatrix * mv;
        vAlpha = aAlpha * uGlobalAlpha;
        vHead = clamp((aAlpha - 0.75) * 4.0, 0.0, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform vec3 uTipColor;
      varying float vAlpha;
      varying float vHead;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float r = length(uv);
        if (r > 0.5) discard;
        float glow = exp(-r * r * 14.0);
        float core = exp(-r * r * 42.0);
        vec3 col = mix(uColor, uTipColor, clamp(vHead + core * 0.55, 0.0, 1.0));
        gl_FragColor = vec4(col, (glow * 0.72 + core * 0.65) * vAlpha);
      }
    `}),q=new lr(X,K);q.visible=!1,q.frustumCulled=!1,q.renderOrder=9,i.add(q);const rt=new Float32Array(On*3),gt=new Float32Array(On*3),D=new Float32Array(On*3),ct=new Float32Array(On),pt=new Float32Array(On),P=new Float32Array(On),lt=new Float32Array(On);let It=0,wt=0;const nt=new ye;nt.setAttribute("position",new ae(rt,3)),nt.setAttribute("aColor",new ae(D,3)),nt.setAttribute("aSize",new ae(P,1)),nt.setAttribute("aAlpha",new ae(lt,1));const Pt=new Ke({transparent:!0,depthWrite:!1,blending:di,uniforms:{uPixelRatio:{value:1}},vertexShader:`
      uniform float uPixelRatio;
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aAlpha;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        if (aAlpha <= 0.004) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          vAlpha = 0.0;
          return;
        }
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float dist = max(0.6, length(mv.xyz));
        gl_PointSize = clamp((aSize * uPixelRatio) / dist, 2.0, 42.0);
        gl_Position = projectionMatrix * mv;
        vColor = aColor;
        vAlpha = aAlpha;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float r = length(uv);
        if (r > 0.5) discard;
        float glow = pow(clamp(1.0 - r * 2.0, 0.0, 1.0), 1.8);
        gl_FragColor = vec4(vColor, glow * vAlpha);
      }
    `}),bt=new lr(nt,Pt);bt.visible=!1,bt.frustumCulled=!1,bt.renderOrder=7,i.add(bt);function kt(I,E,w,V,$,tt,ht,Ut,Rt,Z,Mt,et,ft){for(let Nt=0;Nt<V;Nt++){const mt=It;It=(It+1)%On;const W=mt*3;rt[W+0]=I+(Math.random()-.5)*.25,rt[W+1]=E+(Math.random()-.5)*.25,rt[W+2]=w+(Math.random()-.5)*.25;const Ht=Math.random()*Math.PI*2,Vt=.15+Math.random()*.85,Kt=Mt*(.45+Math.random()*.75);gt[W+0]=Math.cos(Ht)*Kt,gt[W+1]=Vt*Kt,gt[W+2]=Math.sin(Ht)*Kt;const G=Math.random();D[W+0]=$+(Ut-$)*G,D[W+1]=tt+(Rt-tt)*G,D[W+2]=ht+(Z-ht)*G;const Et=ft*(.65+Math.random()*.65);ct[mt]=Et,pt[mt]=Et,P[mt]=et*(.7+Math.random()*.7),lt[mt]=1}wt=Math.min(On,wt+V),bt.visible=!0,nt.attributes.position.needsUpdate=!0,nt.attributes.aColor.needsUpdate=!0,nt.attributes.aSize.needsUpdate=!0,nt.attributes.aAlpha.needsUpdate=!0}function dt(I){f=si(f+(I||0),0,1)}function Tt(I,E){const w=I&&typeof I.x=="number"?I.x:t.position.x,V=I&&typeof I.y=="number"?I.y:t.position.y-1,$=I&&typeof I.z=="number"?I.z:t.position.z;if(s.set(w,V,$),O.set(w,$,0,0),v=!0,p=0,E&&typeof E.x=="number"&&typeof E.z=="number"){l.set(w,V+1.15,$);const tt=E.x,ht=E.z,Ut=typeof E.y=="number"?E.y+1.2:V+1.2;r.set(tt-w,Ut-l.y,ht-$);const Rt=r.length(),Z=Math.min(Rt,34);Rt>.5&&r.multiplyScalar(Z/Rt),o.copy(l).add(r),c.copy(l).lerp(o,.5),c.y+=3+Math.min(4,Z*.08),A=!0,M=!0,y=0,q.visible=!0}else A=!1,M=!1,q.visible=!1}function N(I,E){const w=1-I;E.x=w*w*l.x+2*w*I*c.x+I*I*o.x,E.y=w*w*l.y+2*w*I*c.y+I*I*o.y,E.z=w*w*l.z+2*w*I*c.z+I*I*o.z}const Y=[];function B(I,E){!e||typeof e.on!="function"||(e.on(I,E),Y.push([I,E]))}B("void:pulse",I=>{Tt(I?.origin,I?.targetPos),dt(.28)}),B("weapon:hit",I=>{const E=I?.result||I,w=!!E?.parried,V=E?.point;let $,tt,ht;V&&typeof V.x=="number"?($=V.x,tt=typeof V.y=="number"?V.y:t.position.y,ht=V.z):(t.getWorldPosition(u),t.getWorldDirection(a),$=u.x+a.x*1.9,tt=u.y+a.y*1.9,ht=u.z+a.z*1.9),w?(kt($,tt,ht,24,1,.88,.45,1,.98,.85,6.2,26,.52),dt(.46)):(kt($,tt,ht,16,.95,.36,.16,.72,.12,.12,4.8,20,.42),dt(.32))}),B("weapon:broken",()=>{t.getWorldPosition(u),t.getWorldDirection(a),kt(u.x+a.x*.95,u.y+a.y*.95-.15,u.z+a.z*.95,26,.82,.86,.92,.95,.42,.18,4.2,24,.72),dt(.65)}),B("player:damage",()=>{t.getWorldPosition(u),t.getWorldDirection(a),kt(u.x+a.x*.7,u.y+a.y*.7,u.z+a.z*.7,14,.78,.12,.12,.45,.04,.04,2.6,28,.42),dt(.75)}),B("portal:opened",I=>{const E=typeof I?.x=="number"?I.x:0,w=typeof I?.z=="number"?I.z:-24;kt(E,3.2,w,38,1,.74,.28,.82,.22,.18,9.5,42,1.35),dt(.55)}),B("void:phase",I=>{const E=I?.index??0;dt(.22+E*.07)});function F(I,E,w,V){const $=si(I||.016,.001,.05),tt=E||0,ht=si(w?.progression?.voidCorruption??0,0,1),Ut=typeof window<"u"?Math.min(window.devicePixelRatio||1,1.75):1;let Rt=1;if(w?.quality==="medium"?Rt=.65:w?.quality==="low"&&(Rt=.35),_.uniforms.uTime.value=tt,_.uniforms.uCorruption.value=ht,_.uniforms.uDensity.value=Rt,_.uniforms.uPixelRatio.value=Ut,V?_.uniforms.uPlayerPos.value.set(V.x,typeof V.y=="number"?V.y:1.72,V.z):t&&_.uniforms.uPlayerPos.value.copy(t.position),v){p+=$;const ft=si(p/m,0,1),Nt=1.5+Math.pow(ft,.72)*72;O.z=Nt,O.w=ft<.12?ft/.12:Math.pow(1-(ft-.12)/.88,1.45),p>=m&&(v=!1,O.w=0)}if(M&&A){y+=$;const ft=si(y/x,0,1),Nt=si(Math.pow(ft/.72,.82),0,1),mt=X.attributes.position;for(let Ht=0;Ht<Ss;Ht++){const Vt=Ht*.028,Kt=si(Nt-Vt,0,1);N(Kt,r);const G=Math.sin(tt*7.5-Ht*.55)*.16*(1-ft*.4),Et=Math.cos(tt*5.2-Ht*.4)*.14,ut=Ht*3;U[ut+0]=r.x+G,U[ut+1]=r.y+Et+(ft>.72?Math.sin((ft-.72)*14)*.25:0),U[ut+2]=r.z-G*.6}mt.needsUpdate=!0;const W=ft<.1?ft/.1:ft>.76?1-(ft-.76)/.24:1;K.uniforms.uGlobalAlpha.value=si(W,0,1),K.uniforms.uPixelRatio.value=Ut,w?.progression?.portalOpen?(K.uniforms.uColor.value.setHex(15244349),K.uniforms.uTipColor.value.setHex(16773314)):(K.uniforms.uColor.value.setHex(10406143),K.uniforms.uTipColor.value.setHex(15911033)),y>=x&&(M=!1,q.visible=!1)}if(wt>0){Pt.uniforms.uPixelRatio.value=Ut;let ft=0;const Nt=Math.exp(-$*2.8);for(let mt=0;mt<On;mt++){if(ct[mt]<=0){lt[mt]=0;continue}if(ct[mt]-=$,ct[mt]<=0){ct[mt]=0,lt[mt]=0;continue}ft++;const W=mt*3;gt[W+0]*=Nt,gt[W+1]=gt[W+1]*Nt-6.8*$,gt[W+2]*=Nt,rt[W+0]+=gt[W+0]*$,rt[W+1]+=gt[W+1]*$,rt[W+2]+=gt[W+2]*$,lt[mt]=si(ct[mt]/Math.max(.05,pt[mt]),0,1)}wt=ft,nt.attributes.position.needsUpdate=!0,nt.attributes.aAlpha.needsUpdate=!0,ft===0&&(bt.visible=!1)}const Z=!w||w.screen==="playing";f>0&&(f=Math.max(0,f-$*1.65));const Mt=f*f,et=Z?Mt*5.2+(v&&p<.8?Math.sin(p/.8*Math.PI)*2.6:0):0;if(h+=(et-h)*Math.min(1,$*14),t){const ft=n+h;Math.abs(ft-d)>.02?(t.fov=ft,d=ft,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix()):Math.abs(h)<=.02&&d!==n&&(t.fov=n,d=n,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix()),Z&&Mt>.001?(t.rotation.z=Math.sin(tt*47)*Mt*.028,g=!0):g&&(t.rotation.z=0,g=!1)}}function H(){f=0,h=0,v=!1,p=0,O.w=0,M=!1,y=0,A=!1,q.visible=!1;for(let I=0;I<On;I++)ct[I]=0,lt[I]=0;wt=0,bt.visible=!1,nt.attributes.aAlpha.needsUpdate=!0,_.uniforms.uCorruption.value=0,t&&(t.fov=n,d=n,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix(),t.rotation.z=0,g=!1)}function ot(){for(let I=0;I<Y.length;I++){const[E,w]=Y[I];e&&typeof e.off=="function"&&e.off(E,w)}Y.length=0,i.remove(C),i.remove(q),i.remove(bt),S.dispose(),_.dispose(),X.dispose(),K.dispose(),nt.dispose(),Pt.dispose()}return{update:F,triggerPulseWave:Tt,addTrauma:dt,reset:H,dispose:ot}}const Tx=3,Ex=new URLSearchParams(window.location.search).has("fps"),Ax=3.6,Rx=.36,Cx=108,Px=1,V0=`
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z"></path>
    <path d="M16.5 8.5a5 5 0 0 1 0 7"></path>
    <path d="M19 6a8.5 8.5 0 0 1 0 12"></path>
  </svg>
`,Lx=`
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z"></path>
    <line x1="17" y1="9" x2="21.5" y2="15"></line>
    <line x1="21.5" y1="9" x2="17" y2="15"></line>
  </svg>
`,H0=`
  <svg class="hud-stealth__icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 12c2.8 3.2 5.8 4.8 9 4.8s6.2-1.6 9-4.8"></path>
    <line x1="12" y1="16.8" x2="12" y2="19"></line>
    <line x1="7.2" y1="15.7" x2="6" y2="17.6"></line>
    <line x1="16.8" y1="15.7" x2="18" y2="17.6"></line>
  </svg>
`,Ar=`
  <svg class="hud-stealth__icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2.5 12.2C5.2 9.4 8.4 8 12 8s6.8 1.4 9.5 4.2c-2.7 2.8-5.9 4.2-9.5 4.2s-6.8-1.4-9.5-4.2z"></path>
    <circle cx="12" cy="12.2" r="2"></circle>
    <line x1="3" y1="10.2" x2="21" y2="10.2"></line>
  </svg>
`,Dx=`
  <svg class="hud-stealth__icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2 12c2.9-4 6.2-6 10-6s7.1 2 10 6c-2.9 4-6.2 6-10 6s-7.1-2-10-6z"></path>
    <circle cx="12" cy="12" r="2.7"></circle>
  </svg>
`,Ix="Ao atravessar o arco, a lua fendeu-se em silêncio e o vento extinguiu-se. Aquela floresta jamais pertenceu à Terra — era apenas a fenda esquecida entre o Céu, a Terra, o Purgatório e o Inferno. Em algum lugar além do nevoeiro, os ecos ainda pronunciam o seu nome.",Ux="As sombras reclamaram sua consciência antes que a fenda pudesse se abrir.";function Nx(i){let t=i;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function Xn(i){return Number.isFinite(i)?i<0?0:i>1?1:i:0}function G0(i){const t=Math.max(0,Math.floor(i||0)),e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Fx(i){return i?typeof i=="string"?i.trim():typeof i=="object"&&typeof i.label=="string"?i.label.trim():"":""}function Ox(i){if(!i)return"neutral";const t=String(i).toLowerCase();return t==="amber"||t==="shard"||t==="portal"||t==="gold"?"amber":t==="danger"||t==="crimson"||t==="error"||t==="warning"?"danger":t==="lore"||t==="info"?"info":"neutral"}function W0(i=!1){return[["WASD","Mover"],["Mouse","Olhar"],["Shift","Correr"],["C / Ctrl","Agachar"],["E","Interagir"],["F","Lanterna"],["Q","Pulso"],["Clique","Golpear"]].map(([e,n])=>`<span class="control-hint${i?" control-hint--compact":""}"><span class="kbd">${e}</span><span>${n}</span></span>`).join("")}function zx(i,t,e={}){if(!i)throw new Error("createUI requires a valid rootEl container.");i.innerHTML="";const n=Array.from({length:Lt.TOTAL_SHARDS},()=>'<span class="hud-shards__seg"></span>').join(""),s=Array.from({length:Lt.WEAPON_MAX_DURABILITY},()=>'<span class="blade-pip is-spent"></span>').join("");i.innerHTML=`
    <div class="fx-layer" aria-hidden="true">
      <div class="fx-vignette"></div>
      <div class="fx-void-bleed"></div>
      <div class="fx-static"></div>
      <div class="fx-damage"></div>
      <div class="fx-pulse-flash"></div>
    </div>

    <div class="global-mute-slot">
      <button id="mute-btn" type="button" aria-label="Alternar áudio" aria-pressed="false" title="Alternar áudio">
        ${V0}
      </button>
    </div>

    <div class="hud-layer is-hidden" aria-live="polite">
      <div class="hud-shards">
        <span class="hud-shards__eyebrow">Fragmentos</span>
        <div class="hud-shards__row">
          <span class="hud-shards__value" data-role="shards-count">0</span>
          <span class="hud-shards__total">/ ${Lt.TOTAL_SHARDS}</span>
        </div>
        <div class="hud-shards__meter" data-role="shards-meter">${n}</div>
        <div class="hud-shards__phase" data-role="phase-name">Floresta Enluarada</div>
      </div>

      <div class="hud-compass" aria-hidden="true">
        <div class="hud-compass__track">
          <div class="hud-compass__ticks"></div>
          <div class="hud-compass__center"></div>
          <div class="hud-compass__marker" data-role="compass-marker">
            <span class="hud-compass__tag" data-role="compass-tag">ECO</span>
            <span class="hud-compass__pip"></span>
          </div>
        </div>
        <div class="hud-compass__edge" data-role="compass-edge"></div>
      </div>

      <div class="hud-topright">
        <div class="hud-fps${Ex?"":" is-hidden"}" data-role="fps-badge">-- FPS</div>
        <div class="hud-pulse" data-role="pulse-box">
          <div class="hud-pulse__row">
            <span class="kbd">Q</span>
            <span>Pulso</span>
            <span class="hud-pulse__state" data-role="pulse-state">PRONTO</span>
          </div>
          <div class="hud-pulse__bar">
            <div class="hud-pulse__fill" data-role="pulse-fill"></div>
          </div>
        </div>
      </div>

      <div class="hud-reticle" data-role="reticle" aria-hidden="true">
        <span class="hud-reticle__dot"></span>
        <span class="hud-reticle__tick hud-reticle__tick--n"></span>
        <span class="hud-reticle__tick hud-reticle__tick--s"></span>
        <span class="hud-reticle__tick hud-reticle__tick--w"></span>
        <span class="hud-reticle__tick hud-reticle__tick--e"></span>
      </div>

      <div class="hud-prompt is-hidden" data-role="prompt">
        <span class="kbd">E</span>
        <span data-role="prompt-text"></span>
      </div>

      <div class="hud-vitals">
        <div class="hud-stealth" data-role="stealth-box">
          <span data-role="stealth-icon">${Ar}</span>
          <span class="hud-stealth__label" data-role="stealth-label">DISCRETO</span>
        </div>

        <div class="vital-row" data-role="health-row">
          <div class="vital-row__meta">
            <span class="vital-row__label">Vida</span>
            <span class="vital-row__value" data-role="health-val">100</span>
          </div>
          <div class="vital-bar">
            <div class="vital-bar__fill vital-bar__fill--health" data-role="health-fill"></div>
          </div>
        </div>

        <div class="vital-row">
          <div class="vital-row__meta">
            <span class="vital-row__label">Fôlego</span>
            <span class="vital-row__value" data-role="stamina-val">100</span>
          </div>
          <div class="vital-bar">
            <div class="vital-bar__fill vital-bar__fill--stamina" data-role="stamina-fill"></div>
          </div>
        </div>

        <div class="vital-row" data-role="sanity-row">
          <div class="vital-row__meta">
            <span class="vital-row__label">Lucidez</span>
            <span class="vital-row__value" data-role="sanity-val">100</span>
          </div>
          <div class="vital-bar">
            <div class="vital-bar__fill vital-bar__fill--sanity" data-role="sanity-fill"></div>
          </div>
        </div>
      </div>

      <div class="hud-gear">
        <div class="gear-block is-missing" data-role="flashlight-block">
          <div class="gear-block__header">
            <span class="gear-block__title">Lanterna</span>
            <span class="gear-block__status" data-role="flashlight-status">AUSENTE</span>
          </div>
          <div class="gear-battery" data-role="battery-track">
            <div class="gear-battery__fill" data-role="battery-fill"></div>
          </div>
        </div>

        <div class="gear-block is-missing" data-role="weapon-block">
          <div class="gear-block__header">
            <span class="gear-block__title" data-role="weapon-name">Facão Enferrujado</span>
            <span class="gear-block__status" data-role="weapon-status">AUSENTE</span>
          </div>
          <div class="blade-pips" data-role="blade-pips">${s}</div>
          <div class="gear-block__hint is-hidden" data-role="weapon-hint">Encontre uma pedra de amolar</div>
        </div>
      </div>
    </div>

    <div class="toast-container" data-role="toasts" aria-live="polite"></div>

    <section class="title-overlay" data-role="title-overlay">
      <div class="title-card">
        <h1 class="title-heading"><span class="title-heading__lead">Ecos do</span> <span class="title-heading__main">Vazio</span></h1>
        <p class="title-hook">
          Você acordou numa floresta de onde ninguém sai.
          Encontre o casebre, arme-se e reúna os dez fragmentos antes que eles encontrem você.
        </p>
        <div class="title-actions">
          <button id="start-game-btn" class="btn-editorial btn-editorial--primary" type="button">
            Entrar na floresta
          </button>
          <div data-role="title-quality-slot">
            <label class="quality-control" data-role="quality-control">
              <span class="quality-control__label">Qualidade</span>
              <select id="quality-select" aria-label="Qualidade gráfica">
                <option value="high">Alta</option>
                <option value="medium">Média</option>
                <option value="low">Baixa</option>
              </select>
            </label>
          </div>
        </div>
      </div>
      <div class="title-controls">${W0(!1)}</div>
    </section>

    <section class="pause-overlay is-hidden" data-role="pause-overlay" role="dialog" aria-modal="true" aria-label="Jogo pausado">
      <div class="pause-panel">
        <h2 class="pause-panel__title">Pausa</h2>
        <div class="pause-panel__buttons">
          <button id="resume-btn" class="btn-editorial btn-editorial--primary" type="button">Continuar</button>
          <button id="restart-btn" class="btn-editorial btn-editorial--secondary" type="button">Recomeçar do início</button>
        </div>
        <div class="pause-panel__quality" data-role="pause-quality-slot"></div>
        <div class="pause-controls">${W0(!0)}</div>
      </div>
    </section>

    <section id="end-overlay" class="is-hidden" role="dialog" aria-modal="true" aria-live="assertive">
      <div class="end-panel">
        <p class="end-panel__kicker" data-role="end-kicker"></p>
        <h2 class="end-panel__title" data-role="end-title"></h2>
        <p class="end-panel__message" data-role="end-message"></p>
        <div class="end-stats">
          <div class="end-stat">
            <span class="end-stat__label">Fragmentos</span>
            <span class="end-stat__value" data-role="stat-shards">0 / ${Lt.TOTAL_SHARDS}</span>
          </div>
          <div class="end-stat">
            <span class="end-stat__label">Criaturas afastadas</span>
            <span class="end-stat__value" data-role="stat-repelled">0</span>
          </div>
          <div class="end-stat">
            <span class="end-stat__label">Golpes acertados</span>
            <span class="end-stat__value" data-role="stat-hits">0</span>
          </div>
          <div class="end-stat">
            <span class="end-stat__label">Notas lidas</span>
            <span class="end-stat__value" data-role="stat-notes">0</span>
          </div>
        </div>
        <button id="play-again-btn" class="btn-editorial" type="button">Jogar novamente</button>
      </div>
    </section>

    <section class="lore-overlay is-hidden" data-role="lore-overlay" role="dialog" aria-modal="true" aria-label="Nota encontrada">
      <article class="lore-parchment">
        <p class="lore-parchment__eyebrow">Registro Encontrado</p>
        <h3 class="lore-parchment__title" data-role="lore-title"></h3>
        <p class="lore-parchment__body" data-role="lore-body"></p>
        <div class="lore-parchment__footer">
          <button id="close-lore-btn" type="button">Fechar (E ou Esc)</button>
        </div>
      </article>
    </section>
  `;const o=C=>i.querySelector(C),a={fxVignette:o(".fx-vignette"),fxVoidBleed:o(".fx-void-bleed"),fxStatic:o(".fx-static"),fxDamage:o(".fx-damage"),fxPulseFlash:o(".fx-pulse-flash"),muteSlot:o(".global-mute-slot"),muteBtn:o("#mute-btn"),hudLayer:o(".hud-layer"),shardsCount:o('[data-role="shards-count"]'),shardsSegs:Array.from(i.querySelectorAll(".hud-shards__seg")),phaseName:o('[data-role="phase-name"]'),compassMarker:o('[data-role="compass-marker"]'),compassTag:o('[data-role="compass-tag"]'),compassEdge:o('[data-role="compass-edge"]'),fpsBadge:o('[data-role="fps-badge"]'),pulseBox:o('[data-role="pulse-box"]'),pulseState:o('[data-role="pulse-state"]'),pulseFill:o('[data-role="pulse-fill"]'),reticle:o('[data-role="reticle"]'),prompt:o('[data-role="prompt"]'),promptText:o('[data-role="prompt-text"]'),stealthBox:o('[data-role="stealth-box"]'),stealthIcon:o('[data-role="stealth-icon"]'),stealthLabel:o('[data-role="stealth-label"]'),healthRow:o('[data-role="health-row"]'),healthVal:o('[data-role="health-val"]'),healthFill:o('[data-role="health-fill"]'),staminaVal:o('[data-role="stamina-val"]'),staminaFill:o('[data-role="stamina-fill"]'),sanityRow:o('[data-role="sanity-row"]'),sanityVal:o('[data-role="sanity-val"]'),sanityFill:o('[data-role="sanity-fill"]'),flashlightBlock:o('[data-role="flashlight-block"]'),flashlightStatus:o('[data-role="flashlight-status"]'),batteryTrack:o('[data-role="battery-track"]'),batteryFill:o('[data-role="battery-fill"]'),weaponBlock:o('[data-role="weapon-block"]'),weaponName:o('[data-role="weapon-name"]'),weaponStatus:o('[data-role="weapon-status"]'),bladePips:Array.from(i.querySelectorAll(".blade-pip")),weaponHint:o('[data-role="weapon-hint"]'),toasts:o('[data-role="toasts"]'),titleOverlay:o('[data-role="title-overlay"]'),titleQualitySlot:o('[data-role="title-quality-slot"]'),pauseOverlay:o('[data-role="pause-overlay"]'),pauseQualitySlot:o('[data-role="pause-quality-slot"]'),qualityControl:o('[data-role="quality-control"]'),qualitySelect:o("#quality-select"),startBtn:o("#start-game-btn"),resumeBtn:o("#resume-btn"),restartBtn:o("#restart-btn"),endOverlay:o("#end-overlay"),endKicker:o('[data-role="end-kicker"]'),endTitle:o('[data-role="end-title"]'),endMessage:o('[data-role="end-message"]'),statShards:o('[data-role="stat-shards"]'),statRepelled:o('[data-role="stat-repelled"]'),statHits:o('[data-role="stat-hits"]'),statNotes:o('[data-role="stat-notes"]'),playAgainBtn:o("#play-again-btn"),loreOverlay:o('[data-role="lore-overlay"]'),loreTitle:o('[data-role="lore-title"]'),loreBody:o('[data-role="lore-body"]'),closeLoreBtn:o("#close-lore-btn")},r={screen:"",muted:null,quality:"",shards:-1,portalOpen:null,phaseIndex:-1,phaseName:"",fps:-1,pulseReady:null,pulseTenths:-1,healthInt:-1,staminaInt:-1,sanityInt:-1,stealthKey:"",hasFlashlight:null,flashlightOn:null,batteryLow:null,hasWeapon:null,weaponName:"",durability:-1,promptText:"",loreKey:"",edgeText:"",jittering:!1,endSignature:""},c=[];let l=0,u=0,f=0;function h(C,O="neutral"){const U=typeof C=="string"?C.trim():"";if(!U)return;for(;c.length>=Tx;)c.shift().el.remove();const z=document.createElement("div");z.className=`toast toast--${Ox(O)}`,z.textContent=U,a.toasts.appendChild(z),c.push({el:z,remaining:Ax,leaving:!1})}function d(){for(;c.length>0;)c.pop().el.remove()}function g(C){if(c.length===0)return;const O=Math.min(Math.max(C||0,0),.25);for(let U=c.length-1;U>=0;U-=1){const z=c[U];z.remaining-=O,!z.leaving&&z.remaining<=Rx&&(z.leaving=!0,z.el.classList.add("is-leaving")),z.remaining<=0&&(z.el.remove(),c.splice(U,1))}}function v(C,O){for(let U=0;U<a.bladePips.length;U+=1){const z=a.bladePips[U];z.classList.remove("is-spent","is-cracked"),!C||U>=O?z.classList.add("is-spent"):O===1&&U===0&&z.classList.add("is-cracked")}}function p(C,O){if(r.screen!==C&&(r.screen=C,a.titleOverlay.classList.toggle("is-hidden",C!=="title"),a.toasts.classList.toggle("is-hidden",C!=="playing"),a.hudLayer.classList.toggle("is-hidden",C!=="playing"),a.pauseOverlay.classList.toggle("is-hidden",C!=="paused"),a.endOverlay.classList.toggle("is-hidden",C!=="gameover"&&C!=="victory"),C==="title"&&a.qualityControl.parentElement!==a.titleQualitySlot?a.titleQualitySlot.appendChild(a.qualityControl):C==="paused"&&a.qualityControl.parentElement!==a.pauseQualitySlot&&a.pauseQualitySlot.appendChild(a.qualityControl),C==="title"&&(d(),r.endSignature="")),C==="gameover"||C==="victory"){const U=O.stats||{},z=O.progression||{},J=`${C}|${O.deathReason||""}|${z.shardsCollected}|${U.monstersRepelled}|${U.hitsLanded}|${U.notesRead}|${Math.floor(O.elapsed||0)}`;if(r.endSignature!==J){r.endSignature=J;const X=C==="victory";a.endOverlay.classList.toggle("is-gameover",!X),a.endOverlay.classList.toggle("is-victory",X),a.playAgainBtn.classList.toggle("btn-editorial--crimson",!X),a.playAgainBtn.classList.toggle("btn-editorial--amber",X),a.endKicker.textContent=X?`A Fenda se Fechou · ${G0(O.elapsed)}`:`Fim da Jornada · ${G0(O.elapsed)}`,a.endTitle.textContent=X?"VOCÊ ESCAPOU DO VAZIO":"CONSUMIDO PELO VAZIO",a.endMessage.textContent=X?Ix:O.deathReason||Ux,a.statShards.textContent=`${z.shardsCollected??0} / ${z.totalShards??Lt.TOTAL_SHARDS}`,a.statRepelled.textContent=String(U.monstersRepelled??0),a.statHits.textContent=String(U.hitsLanded??0),a.statNotes.textContent=String(U.notesRead??0)}}}function m(C,O){if(!O)return;const U=Math.min(Math.max(C||0,0),.25),z=O.screen||"title",J=O.player||{},X=O.inventory||{},K=O.combat||{},q=O.progression||{};p(z,O),O.quality&&r.quality!==O.quality&&(r.quality=O.quality,a.qualitySelect.value=O.quality);const rt=!!O.muted;r.muted!==rt&&(r.muted=rt,a.muteBtn.classList.toggle("is-muted",rt),a.muteBtn.setAttribute("aria-pressed",String(rt)),a.muteBtn.innerHTML=rt?Lx:V0,a.muteBtn.title=rt?"Ativar áudio":"Silenciar áudio");const gt=q.activeLore,D=gt?`${gt.title||""}|${gt.body||""}`:"";if(r.loreKey!==D){r.loreKey=D;const St=!!gt;a.loreOverlay.classList.toggle("is-hidden",!St),a.muteSlot.classList.toggle("is-hidden",St),St&&(a.loreTitle.textContent=gt.title||"Nota sem título",a.loreBody.textContent=gt.body||"")}const ct=z==="playing",pt=Xn((J.sanity??100)/(J.maxSanity||100)),P=Xn((J.health??100)/(J.maxHealth||100)),lt=Xn(q.voidCorruption??0),It=ct?Xn((J.damageFlash??0)*.6+(P<.35?(.35-P)*.95:0)):0;a.fxDamage.style.opacity=It.toFixed(3);const wt=ct?Xn(J.staticIntensity??0):0;a.fxStatic.style.opacity=(wt*.68).toFixed(3);const nt=ct&&wt>.08;r.jittering!==nt&&(r.jittering=nt,a.fxStatic.classList.toggle("is-jittering",nt));const Pt=ct&&J.isCrouching?.2:0,bt=ct?Xn((1-pt)*.3+Pt):0;a.fxVignette.style.opacity=bt.toFixed(3);const kt=ct?Xn((lt-.22)*.3):0;if(a.fxVoidBleed.style.opacity=kt.toFixed(3),l>0&&(l=Math.max(0,l-U),l===0&&a.fxPulseFlash.classList.remove("is-active")),u>0&&(u=Math.max(0,u-U),u===0&&a.reticle.classList.remove("is-hit")),g(U),!ct)return;const dt=Math.max(0,Math.min(Lt.TOTAL_SHARDS,q.shardsCollected??0)),Tt=!!q.portalOpen;if(r.shards!==dt||r.portalOpen!==Tt){r.shards=dt,r.portalOpen=Tt,a.shardsCount.textContent=String(dt);for(let St=0;St<a.shardsSegs.length;St+=1){const At=a.shardsSegs[St];At.classList.toggle("is-filled",St<dt),At.classList.toggle("is-portal",Tt&&St<dt)}}const N=q.voidPhaseIndex??0,Y=q.voidPhaseName||"Floresta Enluarada";(r.phaseIndex!==N||r.phaseName!==Y)&&(r.phaseIndex=N,r.phaseName=Y,a.phaseName.textContent=Y,a.phaseName.className=`hud-shards__phase is-phase-${N}`);const B=Nx((K.nearestShardBearing??0)*Px),F=Math.PI*.5,ot=Math.max(-1,Math.min(1,B/F))*Cx;a.compassMarker.style.transform=`translate3d(calc(-50% + ${ot.toFixed(1)}px), 0, 0)`,a.compassMarker.classList.toggle("is-portal",Tt),a.compassTag.textContent=Tt?"PORTAL":"ECO";let I="";if(B>F+.08?I="ATRÁS ▶":B<-F-.08&&(I="◀ ATRÁS"),r.edgeText!==I&&(r.edgeText=I,a.compassEdge.textContent=I,a.compassEdge.classList.toggle("is-visible",I!=="")),f-=U,f<=0){f=.25;const St=Math.max(0,Math.round(O.fps??0));r.fps!==St&&(r.fps=St,a.fpsBadge.textContent=St>0?`${St} FPS`:"-- FPS")}const E=Math.max(0,K.pulseCooldown??0),w=E<=.02,V=Xn(1-E/Lt.PULSE_COOLDOWN);a.pulseFill.style.transform=`scaleX(${V.toFixed(3)})`;const $=Math.ceil(E*10);(r.pulseReady!==w||r.pulseTenths!==$)&&(r.pulseReady=w,r.pulseTenths=$,a.pulseBox.classList.toggle("is-cooling",!w),a.pulseState.textContent=w?"PRONTO":`${($/10).toFixed(1)}s`);const tt=Math.round(J.health??100),ht=Xn((J.stamina??100)/(J.maxStamina||100)),Ut=Math.round(J.stamina??100),Rt=Math.round(J.sanity??100);a.healthFill.style.transform=`scaleX(${P.toFixed(3)})`,a.staminaFill.style.transform=`scaleX(${ht.toFixed(3)})`,a.sanityFill.style.transform=`scaleX(${pt.toFixed(3)})`,r.healthInt!==tt&&(r.healthInt=tt,a.healthVal.textContent=String(tt),a.healthRow.classList.toggle("is-critical",tt<30)),r.staminaInt!==Ut&&(r.staminaInt=Ut,a.staminaVal.textContent=String(Ut)),r.sanityInt!==Rt&&(r.sanityInt=Rt,a.sanityVal.textContent=String(Rt),a.sanityRow.classList.toggle("is-low-sanity",Rt<35));const Z=!!J.isCrouching,Mt=!!J.isSprinting||(J.noiseLevel??0)>.48,et=!X.hasFlashlight||!X.flashlightOn;let ft="visible",Nt="VISÍVEL",mt=Ar;Z&&et&&!Mt?(ft="hidden",Nt="OCULTO",mt=H0):Z&&!Mt?(ft="crouch",Nt="AGACHADO",mt=Ar):Mt?(ft="exposed",Nt="EXPOSTO",mt=Dx):et&&(ft="discreet",Nt="DISCRETO",mt=H0),r.stealthKey!==ft&&(r.stealthKey=ft,a.stealthLabel.textContent=Nt,a.stealthIcon.innerHTML=mt,a.stealthBox.classList.toggle("is-hidden-state",ft==="hidden"||ft==="discreet"),a.stealthBox.classList.toggle("is-exposed",ft==="exposed"));const W=!!X.hasFlashlight,Ht=!!X.flashlightOn&&(X.battery??0)>0,Vt=Xn((X.battery??0)/Lt.FLASHLIGHT_MAX_BATTERY),Kt=W&&Vt<.2;a.batteryFill.style.transform=`scaleX(${W?Vt.toFixed(3):"0"})`,(r.hasFlashlight!==W||r.flashlightOn!==Ht||r.batteryLow!==Kt)&&(r.hasFlashlight=W,r.flashlightOn=Ht,r.batteryLow=Kt,a.flashlightBlock.classList.toggle("is-missing",!W),a.batteryTrack.classList.toggle("is-low",Kt),W?Vt<=0?(a.flashlightStatus.textContent="SEM CARGA",a.flashlightStatus.className="gear-block__status is-warn"):Ht?(a.flashlightStatus.textContent="[F] LIGADA",a.flashlightStatus.className="gear-block__status is-on"):(a.flashlightStatus.textContent="[F] APAGADA",a.flashlightStatus.className="gear-block__status"):(a.flashlightStatus.textContent="AUSENTE",a.flashlightStatus.className="gear-block__status"));const G=!!X.hasWeapon,Et=X.weaponName||"Facão Enferrujado",ut=Math.max(0,Math.min(Lt.WEAPON_MAX_DURABILITY,X.weaponDurability??0));(r.hasWeapon!==G||r.weaponName!==Et||r.durability!==ut)&&(r.hasWeapon=G,r.weaponName=Et,r.durability=ut,a.weaponName.textContent=Et,a.weaponBlock.classList.toggle("is-missing",!G),v(G,ut),G?ut===0?(a.weaponStatus.textContent="QUEBRADO",a.weaponStatus.className="gear-block__status is-warn",a.weaponHint.classList.remove("is-hidden")):ut===1?(a.weaponStatus.textContent=`RACHADO · ${ut}/${X.maxDurability||Lt.WEAPON_MAX_DURABILITY}`,a.weaponStatus.className="gear-block__status is-warn",a.weaponHint.classList.add("is-hidden")):(a.weaponStatus.textContent=`${ut} / ${X.maxDurability||Lt.WEAPON_MAX_DURABILITY}`,a.weaponStatus.className="gear-block__status",a.weaponHint.classList.add("is-hidden")):(a.weaponStatus.textContent="AUSENTE",a.weaponStatus.className="gear-block__status",a.weaponHint.classList.add("is-hidden")));const yt=gt?"":Fx(q.activePrompt);r.promptText!==yt&&(r.promptText=yt,a.prompt.classList.toggle("is-hidden",yt===""),a.reticle.classList.toggle("is-interactive",yt!==""),a.promptText.textContent=yt)}const M=()=>e.onStart?.(),y=()=>e.onResume?.(),x=()=>e.onRestart?.(),A=()=>e.onRestart?.(),T=()=>e.onMuteToggle?.(),R=()=>e.onCloseLore?.(),b=C=>e.onQualityChange?.(C.target.value);a.startBtn.addEventListener("click",M),a.resumeBtn.addEventListener("click",y),a.restartBtn.addEventListener("click",x),a.playAgainBtn.addEventListener("click",A),a.muteBtn.addEventListener("click",T),a.closeLoreBtn.addEventListener("click",R),a.qualitySelect.addEventListener("change",b);const S=[];if(t&&typeof t.on=="function"){const C=(O,U)=>{const z=t.on(O,U);typeof z=="function"?S.push(z):typeof t.off=="function"&&S.push(()=>t.off(O,U))};C("void:pulse",()=>{l=.55,a.fxPulseFlash.classList.add("is-active")}),C("weapon:hit",()=>{u=.18,a.reticle.classList.add("is-hit")})}function _(){a.startBtn.removeEventListener("click",M),a.resumeBtn.removeEventListener("click",y),a.restartBtn.removeEventListener("click",x),a.playAgainBtn.removeEventListener("click",A),a.muteBtn.removeEventListener("click",T),a.closeLoreBtn.removeEventListener("click",R),a.qualitySelect.removeEventListener("change",b);for(const C of S)C();S.length=0,d(),i.innerHTML=""}return{update:m,showToast:h,dispose:_}}const Bx=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Wu=`
  uniform sampler2D tDepth;
  uniform mat4 uInvProj; uniform mat4 uCamWorld;
  vec3 viewPos(vec2 uv) {
    float z = texture2D(tDepth, uv).r;
    vec4 p = uInvProj * vec4(vec3(uv, z) * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`,kx=`
  #include <packing>
  varying vec2 vUv;
  ${Wu}
  uniform mat4 uProj; uniform vec2 uRes; uniform float uTime; uniform float uFrame;
  uniform sampler2D tMoonShadow; uniform mat4 uMoonMat; uniform float uMoonOn; uniform vec3 uMoonCol;
  uniform sampler2D tSpotShadow; uniform mat4 uSpotMat; uniform float uSpotShadowOn;
  uniform vec3 uSpotPos; uniform vec3 uSpotDir; uniform vec3 uSpotCol; uniform vec2 uSpotCos;
  uniform vec4 uLampA; uniform vec3 uLampCol;
  uniform vec4 uPulse; uniform float uCorruption;
  uniform float uMist; uniform int uSteps; uniform float uAO;
  ${Hc}

  float h13(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float n3(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h13(i), h13(i + vec3(1,0,0)), f.x), mix(h13(i + vec3(0,1,0)), h13(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h13(i + vec3(0,0,1)), h13(i + vec3(1,0,1)), f.x), mix(h13(i + vec3(0,1,1)), h13(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float shadowAt(sampler2D t, mat4 m, vec3 p) {
    vec4 s = m * vec4(p, 1.0); s.xyz /= s.w;
    if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0 || s.z > 1.0) return 1.0;
    return step(s.z - 0.0015, unpackRGBAToDepth(texture2D(t, s.xy)));
  }

  void main() {
    vec3 vp = viewPos(vUv);
    float depth = -vp.z;
    float rnd = ign(gl_FragCoord.xy + 5.588 * uFrame);

    // --- Ambient occlusion (spiral, normals from depth) -------------------
    float ao = 1.0;
    if (uAO > 0.5 && depth < 60.0) {
      vec2 px = 1.0 / uRes;
      vec3 dx1 = viewPos(vUv + vec2(px.x, 0.0)) - vp, dx2 = vp - viewPos(vUv - vec2(px.x, 0.0));
      vec3 dy1 = viewPos(vUv + vec2(0.0, px.y)) - vp, dy2 = vp - viewPos(vUv - vec2(0.0, px.y));
      vec3 n = normalize(cross(abs(dx1.z) < abs(dx2.z) ? dx1 : dx2, abs(dy1.z) < abs(dy2.z) ? dy1 : dy2));
      float radius = 0.55;
      float pr = clamp(radius * uProj[1][1] * 0.5 / max(depth, 0.1), 0.004, 0.18);
      float occ = 0.0;
      for (int i = 0; i < 10; i++) {
        float fi = (float(i) + rnd) / 10.0;
        float a = (fi * 5.0 + rnd) * 6.2831853;
        vec2 o = vec2(cos(a) * uRes.y / uRes.x, sin(a)) * pr * sqrt(fi);
        vec3 d = viewPos(vUv + o) - vp;
        float l = length(d);
        occ += max(0.0, dot(n, d / max(l, 1e-4)) - 0.12) * smoothstep(radius * 1.6, 0.0, l);
      }
      ao = clamp(1.0 - occ * 0.24, 0.0, 1.0);
      ao = mix(ao, 1.0, smoothstep(30.0, 60.0, depth));
    }

    // --- Single scattering ray march --------------------------------------
    vec3 ro = cameraPosition;
    vec3 wp = (uCamWorld * vec4(vp, 1.0)).xyz;
    vec3 rd = wp - ro; float dist = length(rd); rd /= dist;
    float maxD = min(dist, 46.0);
    vec3 sum = vec3(0.0);
    float cosM = dot(rd, MOON_DIR);
    float phaseM = 0.10 + 0.95 * pow(max(cosM, 0.0), 5.0);
    float trans = 1.0;
    float prev = 0.0;
    for (int i = 0; i < 24; i++) {
      if (i >= uSteps) break;
      float u = (float(i) + rnd) / float(uSteps);
      float t = maxD * u * u;           // denser samples near the viewer
      float dt = t - prev; prev = t;
      vec3 p = ro + rd * t;
      vec3 q = p * 0.22 + vec3(uTime * 0.10, -uTime * 0.02, uTime * 0.06);
      float nz = n3(q) * 0.65 + n3(q * 2.7) * 0.35;
      float ground = exp(-max(p.y + 0.2, 0.0) * 0.42);
      float dens = (0.0045 + ground * 0.034 * smoothstep(0.30, 0.80, nz)) * uMist;
      vec3 L = vec3(0.0);
      if (uMoonOn > 0.5) L += uMoonCol * phaseM * shadowAt(tMoonShadow, uMoonMat, p);
      else L += uMoonCol * phaseM * 0.35;
      vec3 sd = p - uSpotPos; float sl = length(sd);
      float cone = smoothstep(uSpotCos.x, uSpotCos.y, dot(sd / max(sl, 1e-3), uSpotDir));
      if (cone > 0.0) {
        float sh = uSpotShadowOn > 0.5 ? shadowAt(tSpotShadow, uSpotMat, p) : 1.0;
        L += uSpotCol * cone * sh / (1.0 + sl * sl * 0.10) * (0.55 + 0.9 * nz);
      }
      vec3 ld = p - uLampA.xyz;
      L += uLampCol * uLampA.w / (0.6 + dot(ld, ld));
      sum += L * dens * dt * trans;
      trans *= exp(-dens * dt);
    }
    if (uPulse.w > 0.001 && depth < 160.0) {
      // Echolocation: a thin front with fading echoes painted onto whatever it crosses
      float back = uPulse.z - length(wp.xz - uPulse.xy);
      float w = 0.35 + uPulse.z * 0.012;
      float ring = exp(-back * back / (w * w)) * 0.55;
      for (int e = 1; e <= 3; e++) { float b = back - float(e) * (1.4 + uPulse.z * 0.05); ring += exp(-b * b / (w * w)) * 0.16 / float(e); }
      ring += step(0.0, back) * exp(-back * 0.35) * 0.05;
      sum += mix(vec3(0.42, 0.70, 1.0), vec3(1.0, 0.55, 0.22), uCorruption) * ring * uPulse.w * smoothstep(1.0, 5.0, dist);
    }
    // Nothing right against the lens (hands, blade) should wear a veil of haze
    gl_FragColor = vec4(min(sum, vec3(8.0)) * smoothstep(0.45, 2.2, dist), ao);
  }
`,Vx=`
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uPx;
  ${Wu}
  void main() {
    float d0 = -viewPos(vUv).z;
    vec4 s = vec4(0.0); float w = 0.0;
    for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
      vec2 uv = vUv + vec2(i, j) * uPx;
      float d = -viewPos(uv).z;
      float k = exp(-abs(d - d0) / (0.06 * d0 + 0.05)) + 1e-4;
      s += texture2D(tSrc, uv) * k; w += k;
    }
    gl_FragColor = s / w;
  }
`,Hx=`
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uPx; uniform float uFirst;
  vec3 tap(vec2 o) {
    vec3 c = texture2D(tSrc, vUv + o * uPx).rgb;
    c = min(max(c, 0.0), vec3(24.0));
    if (uFirst > 0.5) { float l = max(c.r, max(c.g, c.b)); c *= max(l - 0.55, 0.0) / max(l, 1e-4) / (1.0 + l * 0.12); }
    return c;
  }
  void main() {
    vec3 a = tap(vec2(-1, -1)) + tap(vec2(1, -1)) + tap(vec2(-1, 1)) + tap(vec2(1, 1));
    vec3 b = tap(vec2(-2, 0)) + tap(vec2(2, 0)) + tap(vec2(0, -2)) + tap(vec2(0, 2));
    gl_FragColor = vec4(a * 0.16 + b * 0.06 + tap(vec2(0)) * 0.12, 1.0);
  }
`,Gx=`
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uPx; uniform float uGain;
  void main() {
    vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
    c += (texture2D(tSrc, vUv + vec2(uPx.x, 0)).rgb + texture2D(tSrc, vUv - vec2(uPx.x, 0)).rgb
        + texture2D(tSrc, vUv + vec2(0, uPx.y)).rgb + texture2D(tSrc, vUv - vec2(0, uPx.y)).rgb) * 2.0;
    c += texture2D(tSrc, vUv + uPx).rgb + texture2D(tSrc, vUv - uPx).rgb
       + texture2D(tSrc, vUv + uPx * vec2(1, -1)).rgb + texture2D(tSrc, vUv + uPx * vec2(-1, 1)).rgb;
    gl_FragColor = vec4(c / 16.0 * uGain, 1.0);
  }
`,Wx=`
  varying vec2 vUv;
  uniform sampler2D tColor; uniform sampler2D tScatter; uniform sampler2D tBloom;
  uniform float uTime; uniform float uExposure; uniform float uFear; uniform float uHurt; uniform float uCorruption;
  uniform float uSharp; uniform vec2 uRes;

  float h12(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }

  // AgX tone mapping (Troy Sobotka), minimal polynomial fit
  vec3 agx(vec3 v) {
    const mat3 I = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051,
                        0.0784335999999992, 0.878468636469772, 0.0784336,
                        0.0792237451477643, 0.0791661274605434, 0.879142973793104);
    v = I * v;
    v = clamp((log2(max(v, 1e-10)) + 12.47393) / (4.026069 + 12.47393), 0.0, 1.0);
    vec3 x2 = v * v, x4 = x2 * x2;
    return 15.5 * x4 * x2 - 40.14 * x4 * v + 31.96 * x4 - 6.868 * x2 * v + 0.4298 * x2 + 0.1191 * v - 0.00232;
  }
  vec3 agxEotf(vec3 v) {
    const mat3 O = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438,
                        -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
                        -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
    return O * v;
  }
  void main() {
    vec2 c = vUv - 0.5;
    float r2 = dot(c, c);
    vec2 uv = vUv;
    // Fear bends the edges of vision; calm play stays perfectly stable
    uv += c * r2 * (sin(uTime * 2.1) * 0.030 + 0.020) * uFear;
    float tear = step(0.985, h12(vec2(floor(uv.y * 46.0), floor(uTime * 14.0)))) * smoothstep(0.55, 1.0, uFear);
    uv.x += tear * (h12(vec2(floor(uTime * 14.0), 3.0)) - 0.5) * 0.045;

    vec2 ca = c * r2 * (0.010 + 0.030 * uFear + 0.03 * uHurt);
    vec3 col = vec3(texture2D(tColor, uv + ca).r, texture2D(tColor, uv).g, texture2D(tColor, uv - ca).b);
    vec2 px = 1.0 / uRes;
    vec3 nb = texture2D(tColor, uv + vec2(px.x, 0)).rgb + texture2D(tColor, uv - vec2(px.x, 0)).rgb
            + texture2D(tColor, uv + vec2(0, px.y)).rgb + texture2D(tColor, uv - vec2(0, px.y)).rgb;
    col = max(col + (col - nb * 0.25) * uSharp / (1.0 + dot(col, vec3(1.0))), 0.0);

    vec4 sc = texture2D(tScatter, uv);
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col *= mix(sc.a, 1.0, smoothstep(0.35, 1.6, lum));
    col += sc.rgb;
    col += texture2D(tBloom, uv).rgb * (0.20 + 0.06 * uCorruption);

    float vig = 1.0 - smoothstep(0.10, 0.62, r2 * (1.0 + 0.6 * uFear)) * (0.62 + 0.25 * uFear);
    col *= vig * uExposure;
    col = mix(col, col * vec3(1.35, 0.35, 0.28), uHurt * smoothstep(0.02, 0.40, r2));

    col = agx(col);
    // Print-film grade: lifted cool shadows, neutral mids, warm shoulder
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    vec3 shadowTint = mix(vec3(0.90, 1.0, 1.10), vec3(1.10, 0.95, 0.92), uCorruption);
    col = pow(max(col, 0.0), vec3(1.30)) * 1.06 * mix(shadowTint, vec3(1.01, 1.0, 0.99), smoothstep(0.05, 0.75, l));
    col = l + (col - l) * (1.16 - 0.55 * uFear);
    col = clamp(agxEotf(col), 0.0, 1.0);

    float g = h12(gl_FragCoord.xy + fract(uTime) * 617.0) - 0.5;
    col += g * (0.026 + 0.075 * uFear) * (1.0 - l * 0.7);
    gl_FragColor = vec4(col, 1.0);
  }
`,Rr={high:{samples:4,steps:18,ao:1,half:.5},medium:{samples:2,steps:12,ao:1,half:.4},low:{samples:0,steps:7,ao:0,half:.3}};function Xx(i){const t=new Ea,e=new To(-1,1,1,-1,0,1),n=new we(new dn(2,2));n.frustumCulled=!1,t.add(n);const s=(U,z)=>new Ke({vertexShader:Bx,fragmentShader:U,uniforms:z,depthTest:!1,depthWrite:!1,blending:Zn}),o=new Hs(new Uint8Array([255,255,255,255]),1,1);o.needsUpdate=!0;const a={tDepth:{value:null},uInvProj:{value:new ee},uCamWorld:{value:new ee}},r=s(kx,{...a,uProj:{value:new ee},uRes:{value:new Ft},uTime:Ce.uTime,uPulse:Ce.uPulse,uCorruption:Ce.uCorruption,uFrame:{value:0},tMoonShadow:{value:o},uMoonMat:{value:new ee},uMoonOn:{value:0},uMoonCol:{value:new Zt},tSpotShadow:{value:o},uSpotMat:{value:new ee},uSpotShadowOn:{value:0},uSpotPos:{value:new k},uSpotDir:{value:new k(0,0,-1)},uSpotCol:{value:new Zt(0,0,0)},uSpotCos:{value:new Ft(.9,.95)},uLampA:{value:new ve},uLampCol:{value:new Zt(0,0,0)},uMist:{value:1},uSteps:{value:16},uAO:{value:1}}),c=s(Vx,{...a,tSrc:{value:null},uPx:{value:new Ft}}),l=s(Hx,{tSrc:{value:null},uPx:{value:new Ft},uFirst:{value:0}}),u=s(Gx,{tSrc:{value:null},uPx:{value:new Ft},uGain:{value:1}});u.blending=di,u.transparent=!0;const f=s(Wx,{tColor:{value:null},tScatter:{value:null},tBloom:{value:null},uTime:Ce.uTime,uCorruption:Ce.uCorruption,uExposure:{value:1},uFear:{value:0},uHurt:{value:0},uSharp:{value:.35},uRes:{value:new Ft}});let h=Rr.high,d=null,g=null,v=null,p=[],m=2,M=2,y=0;const x=(U,z)=>new Hn(Math.max(2,Math.floor(U)),Math.max(2,Math.floor(z)),{type:vi,depthBuffer:!1});function A(){for(const U of[d,g,v,...p])U&&(U.depthTexture?.dispose(),U.dispose());p=[]}function T(){A(),d=new Hn(m,M,{type:vi,samples:h.samples}),d.depthTexture=new Uc(m,M,Ii),g=x(m*h.half,M*h.half),v=x(m*h.half,M*h.half);for(let U=1;U<=4;U++)p.push(x(m/2**U,M/2**U));r.uniforms.uSteps.value=h.steps,r.uniforms.uAO.value=h.ao,f.uniforms.uRes.value.set(m,M)}function R(U,z){U=Math.max(2,Math.floor(U)),z=Math.max(2,Math.floor(z)),!(U===m&&z===M&&d)&&(m=U,M=z,T())}function b(U){h=Rr[U]||Rr.high,d&&T()}function S(U,z){n.material=U,i.setRenderTarget(z),i.render(t,e)}const _=new k,C=new k;function O(U,z,J){const X=i.autoClear;i.info.autoReset=!1,i.info.reset(),i.setRenderTarget(d),i.autoClear=!0,i.render(U,z),i.shadowMap.autoUpdate=!1,i.autoClear=!1;const{moon:K,spot:q,lamp:rt,fear:gt,hurt:D,exposure:ct,mist:pt}=J;a.tDepth.value=d.depthTexture,a.uInvProj.value.copy(z.projectionMatrixInverse),a.uCamWorld.value.copy(z.matrixWorld);const P=r.uniforms;P.uProj.value.copy(z.projectionMatrix),P.uRes.value.set(g.width,g.height),P.uFrame.value=y=(y+1)%8,P.uMist.value=pt;const lt=K.castShadow&&K.shadow.map;P.uMoonOn.value=lt?1:0,P.tMoonShadow.value=lt?lt.texture:o,P.uMoonMat.value.copy(K.shadow.matrix),P.uMoonCol.value.copy(K.color).multiplyScalar(K.intensity*.2);const It=q&&q.visible&&q.intensity>.01;if(P.uSpotCol.value.setRGB(0,0,0),It){q.getWorldPosition(_),q.target.getWorldPosition(C),P.uSpotPos.value.copy(_),P.uSpotDir.value.copy(C).sub(_).normalize(),P.uSpotCol.value.copy(q.color).multiplyScalar(q.intensity*.03),P.uSpotCos.value.set(Math.cos(q.angle),Math.cos(q.angle*(1-q.penumbra)));const nt=q.castShadow&&q.shadow.map;P.uSpotShadowOn.value=nt?1:0,P.tSpotShadow.value=nt?nt.texture:o,P.uSpotMat.value.copy(q.shadow.matrix)}P.uLampA.value.set(rt.position.x,rt.position.y,rt.position.z,1),P.uLampCol.value.copy(rt.color).multiplyScalar(rt.intensity*.1),S(r,g),c.uniforms.tSrc.value=g.texture,c.uniforms.uPx.value.set(1/g.width,1/g.height),S(c,v);for(let nt=0;nt<p.length;nt++){const Pt=nt===0?d:p[nt-1];l.uniforms.tSrc.value=Pt.texture,l.uniforms.uPx.value.set(1/Pt.width,1/Pt.height),l.uniforms.uFirst.value=nt===0?1:0,S(l,p[nt])}for(let nt=p.length-1;nt>0;nt--){u.uniforms.tSrc.value=p[nt].texture;const Pt=nt===p.length-1?2:1;u.uniforms.uPx.value.set(Pt/p[nt].width,Pt/p[nt].height),u.uniforms.uGain.value=nt===p.length-1?1.7:1,S(u,p[nt-1])}const wt=f.uniforms;wt.tColor.value=d.texture,wt.tScatter.value=v.texture,wt.tBloom.value=p[0].texture,wt.uFear.value=gt,wt.uHurt.value=D,wt.uExposure.value=ct,S(f,null),i.shadowMap.autoUpdate=!0,i.autoClear=X}return{render:O,setSize:R,setQuality:b,dispose(){A();for(const U of[r,c,l,u,f])U.dispose()}}}const ao=1/60,qx=.05,X0=4;function Le(i){return Number((Number.isFinite(i)?i:0).toFixed(2))}function oi(i){return Number((Number.isFinite(i)?i:0).toFixed(3))}function Yx(){const i=document.getElementById("game-canvas"),t=document.getElementById("ui-root");if(!i||!t)throw new Error("Elementos obrigatórios #game-canvas ou #ui-root não encontrados.");return{canvas:i,uiRoot:t}}function $x(){const{canvas:i,uiRoot:t}=Yx(),e=nv(),n=l0("high"),s=new u1({canvas:i,antialias:!1,powerPreference:"high-performance"});s.toneMapping=pi,s.shadowMap.type=Y0,s.outputColorSpace=Xe,s.setSize(window.innerWidth,window.innerHeight);const o=new Ea,a=new hn(72,window.innerWidth/Math.max(1,window.innerHeight),.05,420);a.rotation.order="YXZ",o.add(a);const r=Number(new URLSearchParams(window.location.search).get("tex"))||1,c=Bv(o,e,n.quality,s,r),l=Xx(s),u=lx(o,c,e),f=yx(a,o,i,e),h=Sx(e),d=bx(o,a,e);function g(F){const H=Object.prototype.hasOwnProperty.call(Lt.QUALITY_PRESETS,F)?F:"high",ot=Lt.QUALITY_PRESETS[H];n.quality=H,l.setQuality(H),s.shadowMap.enabled=!!ot.shadows,s.shadowMap.needsUpdate=!0,c.setQuality(ot),f.setShadows(!!ot.shadows),m()}let v=1,p=!1;function m(){const F=Lt.QUALITY_PRESETS[n.quality]||Lt.QUALITY_PRESETS.high;s.setPixelRatio(Math.min(window.devicePixelRatio||1,F.pixelRatio)*v),s.setSize(window.innerWidth,Math.max(1,window.innerHeight)),l.setSize(i.width,i.height)}s.shadowMap.enabled=!!Lt.QUALITY_PRESETS[n.quality].shadows,c.registerSpotShadow(f.flashlight),m();const M=new k(Lt.SPAWN_POS.x,Lt.PLAYER.EYE_HEIGHT,Lt.SPAWN_POS.z),y=new k(0,0,-1),x=new k(0,5.2,6);let A=0,T=0,R=0,b=performance.now(),S=0,_=!1,C=!1,O=0,U=!1,z=new URLSearchParams(window.location.search).has("freeze"),J=60,X=-3;function K(){const F=n.player,H=Math.cos(F.pitch);M.set(F.x,F.y,F.z),y.set(-Math.sin(F.yaw)*H,Math.sin(F.pitch),-Math.cos(F.yaw)*H)}function q(F){const H=Math.sin(F*.16)*7,ot=31.2+Math.cos(F*.12)*2.8,E=c.getHeightAt(H,ot)+3.45+Math.sin(F*.23)*.35;a.position.set(H,E,ot);const w=a.aspect>1.2?-6.4:0;x.set(w+Math.sin(F*.11)*1.4,5.2+Math.cos(F*.15)*.25,6),a.lookAt(x),a.rotation.order="YXZ",M.set(H,E,ot)}function rt(){if(!(!i||typeof i.requestPointerLock!="function"))try{const F=i.requestPointerLock();F&&typeof F.catch=="function"&&F.catch(()=>{})}catch{}}function gt(){try{document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}catch{}}function D(){const F=n.quality,H=n.muted,ot=l0(F);n.screen="playing",n.quality=F,n.muted=H,n.elapsed=0,n.deathReason="",Object.assign(n.stats,ot.stats),Object.assign(n.player,ot.player),Object.assign(n.inventory,ot.inventory),Object.assign(n.combat,ot.combat),Object.assign(n.progression,ot.progression),n.progression.collectedShardIds=[],T=0,R=0,S=0,c.reset(),u.reset(),d.reset(),f.reset(n),f.setPosition(Lt.SPAWN_POS.x,Lt.SPAWN_POS.z,0,.05),K(),c.update(0,A,n,M)}function ct(){if(!C){C=!0;try{h.init(),h.setMuted(n.muted),n.screen==="title"?(n.screen="playing",n.progression.activeLore=null,n.progression.activePrompt=null,n.deathReason="",T=0,R=0,S=0,f.update(.016,T,n,c,u),f.setPosition(Lt.SPAWN_POS.x,Lt.SPAWN_POS.z,0,.05),K(),c.update(0,T,n,M),rt(),e.emit("game:start",{quality:n.quality}),nt.showToast("Encontre o casebre sob o luar.","info")):n.screen==="paused"&&pt()}finally{C=!1}}}function pt(){n.screen==="paused"&&(n.screen="playing",R=0,b=performance.now(),rt(),e.emit("game:resume",{}))}function P(){if(!_){_=!0;try{h.init(),h.setMuted(n.muted),D(),rt(),e.emit("game:restart",{quality:n.quality}),nt.showToast("A floresta recomeça em silêncio.","info")}finally{_=!1}}}function lt(){n.muted=!n.muted,h.setMuted(n.muted),e.emit("audio:toggle",{muted:n.muted})}function It(){n.progression.activeLore&&(n.progression.activeLore=null,e.emit("lore:close",{}))}function wt(F){g(F),e.emit("quality:change",{quality:n.quality})}const nt=zx(t,e,{onStart:ct,onResume:pt,onRestart:P,onQualityChange:wt,onMuteToggle:lt,onCloseLore:It}),Pt=[];function bt(F,H){Pt.push(e.on(F,H))}bt("item:pickup",F=>{if(F){if(F.message){nt.showToast(F.message,F.tone||"info");return}switch(F.type){case"flashlight":nt.showToast("Lanterna Tática equipada [F]","info");break;case"weapon":nt.showToast(`Facão Enferrujado equipado [Clique] (${Lt.WEAPON_MAX_DURABILITY} usos)`,"info");break;case"whetstone":nt.showToast(`Facão afiado (+${n.inventory.maxDurability||Lt.WEAPON_MAX_DURABILITY} Durabilidade).`,"amber");break;case"battery":nt.showToast("Bateria recarregada (+50%).","info");break;case"shard":{const H=F.shardsCollected??n.progression.shardsCollected,ot=F.shardName?`: ${F.shardName}`:"";nt.showToast(`Fragmento coletado${ot} (${H}/${Lt.TOTAL_SHARDS})`,"amber");break}default:F.label&&nt.showToast(F.label,"info");break}}}),bt("weapon:broken",()=>{nt.showToast("Seu facão quebrou! Encontre uma pedra de amolar!","danger")}),bt("void:phase",F=>{const H=F?.name||n.progression.voidPhaseName;nt.showToast(`Realidade alterada: ${H}`,"amber")}),bt("portal:opened",()=>{nt.showToast("Os 10 fragmentos se uniram! Corra para o PORTAL!","amber")}),bt("lore:open",()=>{gt()}),bt("lore:close",()=>{n.progression.activeLore=null}),bt("game:pause",()=>{n.screen==="playing"&&(n.screen="paused",gt())}),bt("game:resume",()=>{n.screen==="paused"&&(n.screen="playing",R=0)}),bt("game:start",()=>{!C&&n.screen==="title"&&ct()}),bt("game:restart",()=>{_||P()}),bt("game:victory",()=>{n.screen="victory",gt()}),bt("game:gameover",()=>{n.screen="gameover",gt()});function kt(){const F=window.innerWidth,H=Math.max(1,window.innerHeight);a.aspect=F/H,a.updateProjectionMatrix(),m(),z&&Tt()}window.addEventListener("resize",kt),q(0),c.update(0,0,n,M),f.update(.016,0,n,c,u),nt.update(0,n);const dt={moon:c.lights.moon,lamp:c.lights.lamp,spot:f.flashlight,fear:0,hurt:0,exposure:1,mist:1};function Tt(){const F=n.player,H=n.screen==="playing"||n.screen==="paused",ot=H?Math.max(0,1-F.sanity/55)*.55:0;dt.fear=Math.min(1,Math.max(ot,H?(F.staticIntensity||0)*.8:0)),dt.hurt=H?Math.min(1,(F.damageFlash||0)*.7+Math.max(0,.35-F.health/100)):0,dt.exposure=1.18,l.render(o,a,dt),c.afterRender(),n.drawCalls=s.info.render.calls}function N(F){if(n.screen==="title"){A+=F,q(A),f.update(F,A,n,c,u),c.update(F,A,n,M),d.update(F,A,n,M),h.update(F,A,n);return}if(n.screen==="paused"){A+=F,h.update(F,A,n);return}if(n.screen!=="playing"){A+=F,f.update(F,A,n,c,u),c.update(F,A,n,M),d.update(F,A,n,M),h.update(F,A,n);return}if(n.progression.activeLore!==null){const H=n.inventory.battery,ot=n.inventory.flashlightOn,I=n.combat.pulseCooldown,E=n.combat.swingCooldown;f.update(F,T,n,c,u),n.inventory.battery=H,n.inventory.flashlightOn=ot,n.combat.pulseCooldown=I,n.combat.swingCooldown=E,h.update(F,T,n);return}if(T+=F,n.elapsed=T,f.update(F,T,n,c,u),n.screen==="playing")if(K(),u.update(F,T,n,M,y),n.player.health<=0&&n.screen==="playing")n.player.health=0,n.deathReason||(n.deathReason="Capturado pelas sombras da floresta."),n.screen="gameover",gt(),e.emit("game:gameover",{reason:n.deathReason});else{const H=n.player.sirenRumble||0;H>.35&&H>S+.14&&d.addTrauma((H-.25)*.24),S=H}c.update(F,T,n,M),d.update(F,T,n,M),h.update(F,T,n)}function Y(F){if(U||(O=requestAnimationFrame(Y),z))return;const H=Math.max(0,(F-b)*.001);if(b=F,H>5e-4&&H<1){const E=1/H;if(J=J*.9+E*.1,n.fps=Math.round(J),X+=H,!p&&X>1.2){X=0;const w=J<50?v*.88:J>58.5?v*1.05:v,V=Math.min(1,Math.max(.5,w));Math.abs(V-v)>.02&&(v=V,m())}}const ot=Math.min(H,qx);R+=ot;let I=0;for(;R>=ao&&I<X0;)N(ao),R-=ao,I++;I===X0&&(R=0),Tt(),nt.update(ot,n)}window.render_game_to_text=()=>{const F=n.player,H=n.progression,ot=xc(H.shardsCollected),I={screen:n.screen,elapsed:Le(n.elapsed),fps:n.fps,drawCalls:n.drawCalls,player:{x:Le(F.x),y:Le(F.y),z:Le(F.z),yaw:oi(F.yaw),pitch:oi(F.pitch),health:Le(F.health),stamina:Le(F.stamina),sanity:Le(F.sanity),isCrouching:!!F.isCrouching,isSprinting:!!F.isSprinting},inventory:{hasFlashlight:!!n.inventory.hasFlashlight,flashlightOn:!!n.inventory.flashlightOn,battery:Le(n.inventory.battery),hasWeapon:!!n.inventory.hasWeapon,weaponName:n.inventory.weaponName,weaponDurability:n.inventory.weaponDurability,maxDurability:n.inventory.maxDurability},combat:{swingCooldown:oi(n.combat.swingCooldown),swingProgress:oi(n.combat.swingProgress),isSwinging:!!n.combat.isSwinging,pulseCooldown:oi(n.combat.pulseCooldown),pulseActiveTimer:oi(n.combat.pulseActiveTimer),nearestShardBearing:oi(n.combat.nearestShardBearing)},progression:{shardsCollected:H.shardsCollected,totalShards:H.totalShards,voidPhaseIndex:H.voidPhaseIndex??ot.index,voidPhaseName:H.voidPhaseName||ot.name,portalOpen:!!H.portalOpen,activePrompt:H.activePrompt?.label||null,hasActiveLore:!!H.activeLore},stats:{monstersRepelled:n.stats.monstersRepelled,hitsLanded:n.stats.hitsLanded,notesRead:n.stats.notesRead,distanceWalked:Le(n.stats.distanceWalked)},monsters:u.creatures.map(E=>({id:E.id,type:E.type,state:E.state,dist:Le(E.distanceToPlayer),x:Le(E.x),z:Le(E.z),revealed:E.revealedTimer>0,isWindingUp:!!E.isWindingUp}))};return JSON.stringify(I)},window.advanceTime=(F=1e3/60)=>{const H=Number.isFinite(F)&&F>0?F:16.666666666666668,ot=Math.max(1,Math.round(H/(1e3/60)));for(let I=0;I<ot;I++)N(ao);Tt(),nt.update(ot*ao,n)},window.__VOID_DEBUG__={freeze(F=!0){z=F,p=F,F&&(v=1,m())},triangles:()=>s.info.render.triangles,scene:o,teleportPlayer(F,H,ot=0,I=0){return f.setPosition(F,H,ot,I),K(),c.update(0,T,n,M),Tt(),nt.update(0,n),{x:Le(n.player.x),y:Le(n.player.y),z:Le(n.player.z),yaw:oi(n.player.yaw),pitch:oi(n.player.pitch)}},setExternalInput(F){f.setExternalInput(F)},getWorldInfo(){return{interactables:c.interactables.map(F=>({id:F.id,type:F.type,label:F.label,x:Le(F.x),y:Le(F.y),z:Le(F.z),collected:!!F.collected,...F.shardName?{shardName:F.shardName}:{}})),landmarks:Lt.LANDMARKS,portalPos:Lt.PORTAL_POS}},collectShard(F,H=!0){const ot=c.consumeInteractable(F,n);return H&&(c.update(0,T,n,M),Tt(),nt.update(0,n)),ot},placeCreatureNearPlayer(F,H=2){const ot=u.creatures,I=ot.find(Rt=>Rt.type===F&&Rt.state!=="FLEEING")||ot.find(Rt=>Rt.type===F)||ot[0];if(!I)return null;const E=n.player,w=-Math.sin(E.yaw),V=-Math.cos(E.yaw),$=Number.isFinite(H)?H:2,tt=_e.clamp(E.x+w*$,-130,Lt.WORLD_HALF-5),ht=_e.clamp(E.z+V*$,-130,Lt.WORLD_HALF-5),Ut=c.getHeightAt(tt,ht);return I.x=tt,I.z=ht,I.y=Ut,I.state="STALK",I.staggerTimer=0,I.fleeTimer=0,I.windupTimer=0,I.isWindingUp=!1,I.attackCooldown=1.25,I.distanceToPlayer=Math.hypot(E.x-tt,E.z-ht),I._yaw=Math.atan2(E.x-tt,E.z-ht),I.mesh&&(I.mesh.position.set(tt,Ut,ht),I.mesh.rotation.y=I._yaw,I.mesh.visible=!0),Tt(),{id:I.id,type:I.type,state:I.state,x:Le(tt),z:Le(ht),dist:Le(I.distanceToPlayer)}},forceDamage(F){const H=Math.max(0,Number(F)||0);return n.player.health=Math.max(0,n.player.health-H),n.player.damageFlash=Math.min(1,(n.player.damageFlash||0)+.9),e.emit("player:damage",{amount:H,source:"debug"}),n.player.health<=0&&n.screen==="playing"&&(n.deathReason=n.deathReason||"Consumido pelas trevas (teste).",n.screen="gameover",gt(),e.emit("game:gameover",{reason:n.deathReason})),nt.update(0,n),Tt(),{health:Le(n.player.health),screen:n.screen}},setWeaponDurability(F){const H=n.inventory.maxDurability||Lt.WEAPON_MAX_DURABILITY,ot=Math.max(0,Math.min(H,Math.floor(Number(F)||0)));return n.inventory.hasWeapon=!0,n.inventory.weaponDurability=ot,nt.update(0,n),{hasWeapon:n.inventory.hasWeapon,weaponDurability:n.inventory.weaponDurability,maxDurability:H}},getState(){return{screen:n.screen,quality:n.quality,muted:n.muted,elapsed:n.elapsed,fps:n.fps,drawCalls:n.drawCalls,deathReason:n.deathReason,stats:{...n.stats},player:{...n.player},inventory:{...n.inventory},combat:{...n.combat},progression:{...n.progression,collectedShardIds:[...n.progression.collectedShardIds]}}}};function B(){if(!U){U=!0,O&&cancelAnimationFrame(O),window.removeEventListener("resize",kt),window.removeEventListener("beforeunload",B);for(const F of Pt)F();Pt.length=0,f.dispose(),d.dispose(),h.dispose(),nt.dispose(),l.dispose(),s.dispose()}}window.addEventListener("beforeunload",B),Tt(),b=performance.now(),O=requestAnimationFrame(Y)}function Zx(){const i=document.getElementById("boot");try{$x(),i&&(i.classList.add("is-done"),setTimeout(()=>i.remove(),1e3))}catch(t){if(console.error(t),i){i.textContent="Não foi possível abrir a floresta neste navegador.";const e=document.createElement("small");e.textContent="O jogo precisa de WebGL 2. Ative a aceleração de hardware ou tente outro navegador.",i.appendChild(e)}}}requestAnimationFrame(()=>setTimeout(Zx,0));
