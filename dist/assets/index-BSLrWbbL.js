(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oc="170",rf=0,Qc=1,af=2,Hh=1,Wh=2,Ui=3,pi=0,Mn=1,qt=2,ts=0,ws=1,En=2,eu=3,tu=4,lf=5,Ms=100,cf=101,uf=102,hf=103,df=104,ff=200,pf=201,mf=202,gf=203,fl=204,pl=205,vf=206,xf=207,_f=208,yf=209,Mf=210,Sf=211,bf=212,wf=213,Tf=214,ml=0,gl=1,vl=2,ro=3,xl=4,_l=5,yl=6,Ml=7,Xh=0,Af=1,Ef=2,ns=0,Cf=1,Rf=2,Pf=3,qh=4,Lf=5,If=6,Df=7,nu="attached",Uf="detached",Yh=300,ao=301,lo=302,Sl=303,bl=304,ra=306,Kt=1e3,ii=1001,wl=1002,Fn=1003,Nf=1004,xr=1005,fi=1006,ba=1007,bs=1008,Bi=1009,Zh=1010,$h=1011,Ko=1012,rc=1013,As=1014,si=1015,er=1016,ac=1017,lc=1018,co=1020,Kh=35902,Jh=1021,jh=1022,Hn=1023,Qh=1024,ed=1025,so=1026,uo=1027,cc=1028,uc=1029,td=1030,hc=1031,dc=1033,$r=33776,Kr=33777,Jr=33778,jr=33779,Tl=35840,Al=35841,El=35842,Cl=35843,Rl=36196,Pl=37492,Ll=37496,Il=37808,Dl=37809,Ul=37810,Nl=37811,Fl=37812,Ol=37813,zl=37814,Bl=37815,kl=37816,Vl=37817,Gl=37818,Hl=37819,Wl=37820,Xl=37821,Qr=36492,ql=36494,Yl=36495,nd=36283,Zl=36284,$l=36285,Kl=36286,Ff=3200,Of=3201,id=0,zf=1,es="",Lt="srgb",mo="srgb-linear",aa="linear",St="srgb",Us=7680,iu=519,Bf=512,kf=513,Vf=514,sd=515,Gf=516,Hf=517,Wf=518,Xf=519,su=35044,qf=35048,ou="300 es",Ni=2e3,na=2001;class go{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ru=1234567;const Xo=Math.PI/180,ho=180/Math.PI;function is(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function sn(i,e,t){return Math.max(e,Math.min(t,i))}function fc(i,e){return(i%e+e)%e}function Yf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zf(i,e,t){return i!==e?(t-i)/(e-i):0}function qo(i,e,t){return(1-t)*i+t*e}function $f(i,e,t,n){return qo(i,e,1-Math.exp(-t*n))}function Kf(i,e=1){return e-Math.abs(fc(i,e*2)-e)}function Jf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ep(i,e){return i+Math.random()*(e-i)}function tp(i){return i*(.5-Math.random())}function np(i){i!==void 0&&(ru=i);let e=ru+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ip(i){return i*Xo}function sp(i){return i*ho}function op(i){return(i&i-1)===0&&i!==0}function rp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ap(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lp(i,e,t,n,s){const o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),c=o((e+n)/2),u=r((e+n)/2),h=o((e-n)/2),f=r((e-n)/2),m=o((n-e)/2),g=r((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function js(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const bt={DEG2RAD:Xo,RAD2DEG:ho,generateUUID:is,clamp:sn,euclideanModulo:fc,mapLinear:Yf,inverseLerp:Zf,lerp:qo,damp:$f,pingpong:Kf,smoothstep:Jf,smootherstep:jf,randInt:Qf,randFloat:ep,randFloatSpread:tp,seededRandom:np,degToRad:ip,radToDeg:sp,isPowerOfTwo:op,ceilPowerOfTwo:rp,floorPowerOfTwo:ap,setQuaternionFromProperEuler:lp,normalize:vn,denormalize:js};class Xe{constructor(e=0,t=0){Xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ct{constructor(e,t,n,s,o,r,a,l,c){ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c)}set(e,t,n,s,o,r,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=o,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],m=n[5],g=n[8],v=s[0],p=s[3],d=s[6],b=s[1],y=s[4],_=s[7],I=s[2],T=s[5],C=s[8];return o[0]=r*v+a*b+l*I,o[3]=r*p+a*y+l*T,o[6]=r*d+a*_+l*C,o[1]=c*v+u*b+h*I,o[4]=c*p+u*y+h*T,o[7]=c*d+u*_+h*C,o[2]=f*v+m*b+g*I,o[5]=f*p+m*y+g*T,o[8]=f*d+m*_+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*a*c-n*o*u+n*a*l+s*o*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*r-a*c,f=a*l-u*o,m=c*o-r*l,g=t*h+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*r)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*o-a*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(r*t-n*o)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wa.makeScale(e,t)),this}rotate(e){return this.premultiply(wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wa=new ct;function od(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cp(){const i=ia("canvas");return i.style.display="block",i}const au={};function Ho(i){i in au||(au[i]=!0,console.warn(i))}function up(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function hp(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function dp(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const mt={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===St&&(i.r=Oi(i.r),i.g=Oi(i.g),i.b=Oi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===St&&(i.r=oo(i.r),i.g=oo(i.g),i.b=oo(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===es?aa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const lu=[.64,.33,.3,.6,.15,.06],cu=[.2126,.7152,.0722],uu=[.3127,.329],hu=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt.define({[mo]:{primaries:lu,whitePoint:uu,transfer:aa,toXYZ:hu,fromXYZ:du,luminanceCoefficients:cu,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:lu,whitePoint:uu,transfer:St,toXYZ:hu,fromXYZ:du,luminanceCoefficients:cu,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}});let Ns;class fp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ns===void 0&&(Ns=ia("canvas")),Ns.width=e.width,Ns.height=e.height;const n=Ns.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ia("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Oi(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let pp=0;class rd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Ta(s[r].image)):o.push(Ta(s[r]))}else o=Ta(s);n.url=o}return t||(e.images[this.uuid]=n),n}}function Ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mp=0;class pn extends go{constructor(e=pn.DEFAULT_IMAGE,t=pn.DEFAULT_MAPPING,n=ii,s=ii,o=fi,r=bs,a=Hn,l=Bi,c=pn.DEFAULT_ANISOTROPY,u=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=is(),this.name="",this.source=new rd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kt:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kt:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Yh;pn.DEFAULT_ANISOTROPY=1;class gt{constructor(e=0,t=0,n=0,s=1){gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],g=l[9],v=l[2],p=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(m+1)/2,I=(d+1)/2,T=(u+f)/4,C=(h+v)/4,R=(g+p)/4;return y>_&&y>I?y<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(y),s=T/n,o=C/n):_>I?_<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),n=T/s,o=R/s):I<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),n=C/o,s=R/o),this.set(n,s,o,t),this}let b=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(h-v)/b,this.z=(f-u)/b,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gp extends go{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new rd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Es extends gp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ad extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vp extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const f=o[r+0],m=o[r+1],g=o[r+2],v=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==f||c!==m||u!==g){let p=1-a;const d=l*f+c*m+u*g+h*v,b=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const I=Math.sqrt(y),T=Math.atan2(I,d*b);p=Math.sin(p*T)/I,a=Math.sin(a*T)/I}const _=a*b;if(l=l*p+f*_,c=c*p+m*_,u=u*p+g*_,h=h*p+v*_,p===1-a){const I=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=I,c*=I,u*=I,h*=I}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=o[r],f=o[r+1],m=o[r+2],g=o[r+3];return e[t]=a*g+u*h+l*m-c*f,e[t+1]=l*g+u*f+c*h-a*m,e[t+2]=c*g+u*m+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(o/2),f=l(n/2),m=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"YZX":this._x=f*u*h+c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h-f*m*g;break;case"XZY":this._x=f*u*h-c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(o-c)*m,this._z=(r-s)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(o+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(o-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(r-s)/m,this._x=(o+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+r*a+s*c-o*l,this._y=s*u+r*l+o*a-n*c,this._z=o*u+r*c+n*l-s*a,this._w=r*u-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*r+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=r*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=o*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*n),u=2*(a*t-o*s),h=2*(o*n-r*t);return this.x=t+l*c+r*h-a*u,this.y=n+l*u+a*c-o*h,this.z=s+l*h+o*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Aa.copy(this).projectOnVector(e),this.sub(Aa)}reflect(e){return this.sub(Aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Aa=new F,fu=new mi;class Vi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Jn):Jn.fromBufferAttribute(o,r),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),yr.subVectors(this.max,Eo),Fs.subVectors(e.a,Eo),Os.subVectors(e.b,Eo),zs.subVectors(e.c,Eo),Yi.subVectors(Os,Fs),Zi.subVectors(zs,Os),ds.subVectors(Fs,zs);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-ds.z,ds.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,ds.z,0,-ds.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-ds.y,ds.x,0];return!Ea(t,Fs,Os,zs,yr)||(t=[1,0,0,0,1,0,0,0,1],!Ea(t,Fs,Os,zs,yr))?!1:(Mr.crossVectors(Yi,Zi),t=[Mr.x,Mr.y,Mr.z],Ea(t,Fs,Os,zs,yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ci=[new F,new F,new F,new F,new F,new F,new F,new F],Jn=new F,_r=new Vi,Fs=new F,Os=new F,zs=new F,Yi=new F,Zi=new F,ds=new F,Eo=new F,yr=new F,Mr=new F,fs=new F;function Ea(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){fs.fromArray(i,o);const a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),u=n.dot(fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const xp=new Vi,Co=new F,Ca=new F;class vi{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):xp.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Co.subVectors(e,this.center);const t=Co.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Co,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Co.copy(e.center).add(Ca)),this.expandByPoint(Co.copy(e.center).sub(Ca))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ri=new F,Ra=new F,Sr=new F,$i=new F,Pa=new F,br=new F,La=new F;class pc{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ra.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(Ra);const o=e.distanceTo(t)*.5,r=-this.direction.dot(Sr),a=$i.dot(this.direction),l=-$i.dot(Sr),c=$i.lengthSq(),u=Math.abs(1-r*r);let h,f,m,g;if(u>0)if(h=r*l-a,f=r*a-l,g=o*u,h>=0)if(f>=-g)if(f<=g){const v=1/u;h*=v,f*=v,m=h*(h+r*f+2*a)+f*(r*h+f+2*l)+c}else f=o,h=Math.max(0,-(r*f+a)),m=-h*h+f*(f+2*l)+c;else f=-o,h=Math.max(0,-(r*f+a)),m=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-r*o+a)),f=h>0?-o:Math.min(Math.max(-o,-l),o),m=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-o,-l),o),m=f*(f+2*l)+c):(h=Math.max(0,-(r*o+a)),f=h>0?o:Math.min(Math.max(-o,-l),o),m=-h*h+f*(f+2*l)+c);else f=r>0?-o:o,h=Math.max(0,-(r*f+a)),m=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ra).addScaledVector(Sr,f),m}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);const n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(o=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(o=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,o){Pa.subVectors(t,e),br.subVectors(n,e),La.crossVectors(Pa,br);let r=this.direction.dot(La),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;$i.subVectors(this.origin,e);const l=a*this.direction.dot(br.crossVectors($i,br));if(l<0)return null;const c=a*this.direction.dot(Pa.cross($i));if(c<0||l+c>r)return null;const u=-a*$i.dot(La);return u<0?null:this.at(u/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,n,s,o,r,a,l,c,u,h,f,m,g,v,p){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c,u,h,f,m,g,v,p)}set(e,t,n,s,o,r,a,l,c,u,h,f,m,g,v,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=o,d[5]=r,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=g,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),o=1/Bs.setFromMatrixColumn(e,1).length(),r=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),h=Math.sin(o);if(e.order==="XYZ"){const f=r*u,m=r*h,g=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+m*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*u,m=l*h,g=c*u,v=c*h;t[0]=f+v*a,t[4]=g*a-m,t[8]=r*c,t[1]=r*h,t[5]=r*u,t[9]=-a,t[2]=m*a-g,t[6]=v+f*a,t[10]=r*l}else if(e.order==="ZXY"){const f=l*u,m=l*h,g=c*u,v=c*h;t[0]=f-v*a,t[4]=-r*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=r*u,t[9]=v-f*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const f=r*u,m=r*h,g=a*u,v=a*h;t[0]=l*u,t[4]=g*c-m,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,m=r*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=g*h+m,t[1]=h,t[5]=r*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*h+g,t[10]=f-v*h}else if(e.order==="XZY"){const f=r*l,m=r*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=r*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_p,e,yp)}lookAt(e,t,n){const s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Ki.crossVectors(n,In),Ki.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ki.crossVectors(n,In)),Ki.normalize(),wr.crossVectors(In,Ki),s[0]=Ki.x,s[4]=wr.x,s[8]=In.x,s[1]=Ki.y,s[5]=wr.y,s[9]=In.y,s[2]=Ki.z,s[6]=wr.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],m=n[13],g=n[2],v=n[6],p=n[10],d=n[14],b=n[3],y=n[7],_=n[11],I=n[15],T=s[0],C=s[4],R=s[8],M=s[12],S=s[1],E=s[5],W=s[9],k=s[13],z=s[2],se=s[6],Z=s[10],ue=s[14],Q=s[3],_e=s[7],be=s[11],he=s[15];return o[0]=r*T+a*S+l*z+c*Q,o[4]=r*C+a*E+l*se+c*_e,o[8]=r*R+a*W+l*Z+c*be,o[12]=r*M+a*k+l*ue+c*he,o[1]=u*T+h*S+f*z+m*Q,o[5]=u*C+h*E+f*se+m*_e,o[9]=u*R+h*W+f*Z+m*be,o[13]=u*M+h*k+f*ue+m*he,o[2]=g*T+v*S+p*z+d*Q,o[6]=g*C+v*E+p*se+d*_e,o[10]=g*R+v*W+p*Z+d*be,o[14]=g*M+v*k+p*ue+d*he,o[3]=b*T+y*S+_*z+I*Q,o[7]=b*C+y*E+_*se+I*_e,o[11]=b*R+y*W+_*Z+I*be,o[15]=b*M+y*k+_*ue+I*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],g=e[3],v=e[7],p=e[11],d=e[15];return g*(+o*l*h-s*c*h-o*a*f+n*c*f+s*a*m-n*l*m)+v*(+t*l*m-t*c*f+o*r*f-s*r*m+s*c*u-o*l*u)+p*(+t*c*h-t*a*m-o*r*h+n*r*m+o*a*u-n*c*u)+d*(-s*a*u-t*l*h+t*a*f+s*r*h-n*r*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],g=e[12],v=e[13],p=e[14],d=e[15],b=h*p*c-v*f*c+v*l*m-a*p*m-h*l*d+a*f*d,y=g*f*c-u*p*c-g*l*m+r*p*m+u*l*d-r*f*d,_=u*v*c-g*h*c+g*a*m-r*v*m-u*a*d+r*h*d,I=g*h*l-u*v*l-g*a*f+r*v*f+u*a*p-r*h*p,T=t*b+n*y+s*_+o*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=b*C,e[1]=(v*f*o-h*p*o-v*s*m+n*p*m+h*s*d-n*f*d)*C,e[2]=(a*p*o-v*l*o+v*s*c-n*p*c-a*s*d+n*l*d)*C,e[3]=(h*l*o-a*f*o-h*s*c+n*f*c+a*s*m-n*l*m)*C,e[4]=y*C,e[5]=(u*p*o-g*f*o+g*s*m-t*p*m-u*s*d+t*f*d)*C,e[6]=(g*l*o-r*p*o-g*s*c+t*p*c+r*s*d-t*l*d)*C,e[7]=(r*f*o-u*l*o+u*s*c-t*f*c-r*s*m+t*l*m)*C,e[8]=_*C,e[9]=(g*h*o-u*v*o-g*n*m+t*v*m+u*n*d-t*h*d)*C,e[10]=(r*v*o-g*a*o+g*n*c-t*v*c-r*n*d+t*a*d)*C,e[11]=(u*a*o-r*h*o-u*n*c+t*h*c+r*n*m-t*a*m)*C,e[12]=I*C,e[13]=(u*v*s-g*h*s+g*n*f-t*v*f-u*n*p+t*h*p)*C,e[14]=(g*a*s-r*v*s-g*n*l+t*v*l+r*n*p-t*a*p)*C,e[15]=(r*h*s-u*a*s+u*n*l-t*h*l-r*n*f+t*a*f)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,u=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*r,0,c*l-s*a,u*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,u=r+r,h=a+a,f=o*c,m=o*u,g=o*h,v=r*u,p=r*h,d=a*h,b=l*c,y=l*u,_=l*h,I=n.x,T=n.y,C=n.z;return s[0]=(1-(v+d))*I,s[1]=(m+_)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(m-_)*T,s[5]=(1-(f+d))*T,s[6]=(p+b)*T,s[7]=0,s[8]=(g+y)*C,s[9]=(p-b)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let o=Bs.set(s[0],s[1],s[2]).length();const r=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);const c=1/o,u=1/r,h=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,t.setFromRotationMatrix(jn),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=Ni){const l=this.elements,c=2*o/(t-e),u=2*o/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let m,g;if(a===Ni)m=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===na)m=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=Ni){const l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(r-o),f=(t+e)*c,m=(n+s)*u;let g,v;if(a===Ni)g=(r+o)*h,v=-2*h;else if(a===na)g=o*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Bs=new F,jn=new rt,_p=new F(0,0,0),yp=new F(1,1,1),Ki=new F,wr=new F,In=new F,pu=new rt,mu=new mi;class Cn{constructor(e=0,t=0,n=0,s=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-sn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class ld{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mp=0;const gu=new F,ks=new mi,Pi=new rt,Tr=new F,Ro=new F,Sp=new F,bp=new mi,vu=new F(1,0,0),xu=new F(0,1,0),_u=new F(0,0,1),yu={type:"added"},wp={type:"removed"},Vs={type:"childadded",child:null},Ia={type:"childremoved",child:null};class xt extends go{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new F,t=new Cn,n=new mi,s=new F(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new ct}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ld,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(xu,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(xu,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Ro,Tr,this.up):Pi.lookAt(Tr,Ro,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Pi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wp),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,Sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];o(e.shapes,h)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),h=r(e.shapes),f=r(e.skeletons),m=r(e.animations),g=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}xt.DEFAULT_UP=new F(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new F,Li=new F,Da=new F,Ii=new F,Gs=new F,Hs=new F,Mu=new F,Ua=new F,Na=new F,Fa=new F,Oa=new gt,za=new gt,Ba=new gt;class ni{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){Qn.subVectors(s,t),Li.subVectors(n,t),Da.subVectors(e,t);const r=Qn.dot(Qn),a=Qn.dot(Li),l=Qn.dot(Da),c=Li.dot(Li),u=Li.dot(Da),h=r*c-a*a;if(h===0)return o.set(0,0,0),null;const f=1/h,m=(c*l-a*u)*f,g=(r*u-a*l)*f;return o.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,o,r,a,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ii.x),l.addScaledVector(r,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,o,r){return Oa.setScalar(0),za.setScalar(0),Ba.setScalar(0),Oa.fromBufferAttribute(e,t),za.fromBufferAttribute(e,n),Ba.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Oa,o.x),r.addScaledVector(za,o.y),r.addScaledVector(Ba,o.z),r}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Li.subVectors(e,t),Qn.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),Qn.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return ni.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,o=this.c;let r,a;Gs.subVectors(s,n),Hs.subVectors(o,n),Ua.subVectors(e,n);const l=Gs.dot(Ua),c=Hs.dot(Ua);if(l<=0&&c<=0)return t.copy(n);Na.subVectors(e,s);const u=Gs.dot(Na),h=Hs.dot(Na);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),t.copy(n).addScaledVector(Gs,r);Fa.subVectors(e,o);const m=Gs.dot(Fa),g=Hs.dot(Fa);if(g>=0&&m<=g)return t.copy(o);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Hs,a);const p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return Mu.subVectors(o,s),a=(h-u)/(h-u+(m-g)),t.copy(s).addScaledVector(Mu,a);const d=1/(p+v+f);return r=v*d,a=f*d,t.copy(n).addScaledVector(Gs,r).addScaledVector(Hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function ka(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=fc(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=ka(r,o,e+1/3),this.g=ka(r,o,e),this.b=ka(r,o,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=Lt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return mt.fromWorkingColorSpace(dn.copy(this),e),Math.round(sn(dn.r*255,0,255))*65536+Math.round(sn(dn.g*255,0,255))*256+Math.round(sn(dn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(dn.copy(this),t);const n=dn.r,s=dn.g,o=dn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const u=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=u<=.5?h/(r+a):h/(2-r-a),r){case n:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-n)/h+2;break;case o:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Lt){mt.fromWorkingColorSpace(dn.copy(this),e);const t=dn.r,n=dn.g,s=dn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Ar);const n=qo(Ji.h,Ar.h,t),s=qo(Ji.s,Ar.s,t),o=qo(Ji.l,Ar.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new We;We.NAMES=cd;let Tp=0;class vo extends go{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=is(),this.name="",this.blending=ws,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=pl,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fl&&(n.blendSrc=this.blendSrc),this.blendDst!==pl&&(n.blendDst=this.blendDst),this.blendEquation!==Ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class yn extends vo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wt=new F,Er=new Xe;class ot{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXY(t,Er.x,Er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=js(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=js(t,this.array)),t}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=js(t,this.array)),t}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=js(t,this.array)),t}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),s=vn(s,this.array),o=vn(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==su&&(e.usage=this.usage),e}}class mc extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ud extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class vt extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ap=0;const Vn=new rt,Va=new xt,Ws=new F,Dn=new Vi,Po=new Vi,tn=new F;class Dt extends go{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(od(e)?ud:mc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ct().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new vt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const o=t[n];Dn.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Dn.min,Po.min),Dn.expandByPoint(tn),tn.addVectors(Dn.max,Po.max),Dn.expandByPoint(tn)):(Dn.expandByPoint(Po.min),Dn.expandByPoint(Po.max))}Dn.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)tn.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)tn.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(e,c),tn.add(Ws)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new F,l[R]=new F;const c=new F,u=new F,h=new F,f=new Xe,m=new Xe,g=new Xe,v=new F,p=new F;function d(R,M,S){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),f.fromBufferAttribute(o,R),m.fromBufferAttribute(o,M),g.fromBufferAttribute(o,S),u.sub(c),h.sub(c),m.sub(f),g.sub(f);const E=1/(m.x*g.y-g.x*m.y);isFinite(E)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(E),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(E),a[R].add(v),a[M].add(v),a[S].add(v),l[R].add(p),l[M].add(p),l[S].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,M=b.length;R<M;++R){const S=b[R],E=S.start,W=S.count;for(let k=E,z=E+W;k<z;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const y=new F,_=new F,I=new F,T=new F;function C(R){I.fromBufferAttribute(s,R),T.copy(I);const M=a[R];y.copy(M),y.sub(I.multiplyScalar(I.dot(M))).normalize(),_.crossVectors(T,M);const E=_.dot(l[R])<0?-1:1;r.setXYZW(R,y.x,y.y,y.z,E)}for(let R=0,M=b.length;R<M;++R){const S=b[R],E=S.start,W=S.count;for(let k=E,z=E+W;k<z;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new F,o=new F,r=new F,a=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*u;for(let d=0;d<u;d++)f[g++]=c[m++]}return new ot(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const o=e.morphAttributes;for(const c in o){const u=[],h=o[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Su=new rt,ps=new pc,Cr=new vi,bu=new F,Rr=new F,Pr=new F,Lr=new F,Ga=new F,Ir=new F,wu=new F,Dr=new F;class nt extends xt{constructor(e=new Dt,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){Ir.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=a[l],h=o[l];u!==0&&(Ga.fromBufferAttribute(h,e),r?Ir.addScaledVector(Ga,u):Ir.addScaledVector(Ga.sub(t),u))}t.add(Ir)}return t}raycast(e,t){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(o),ps.copy(e.ray).recast(e.near),!(Cr.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Cr,bu)===null||ps.origin.distanceToSquared(bu)>(e.far-e.near)**2))&&(Su.copy(o).invert(),ps.copy(e.ray).applyMatrix4(Su),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,f=o.groups,m=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const p=f[g],d=r[p.materialIndex],b=Math.max(p.start,m.start),y=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=b,I=y;_<I;_+=3){const T=a.getX(_),C=a.getX(_+1),R=a.getX(_+2);s=Ur(this,d,e,n,c,u,h,T,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){const b=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=Ur(this,r,e,n,c,u,h,b,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const p=f[g],d=r[p.materialIndex],b=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=b,I=y;_<I;_+=3){const T=_,C=_+1,R=_+2;s=Ur(this,d,e,n,c,u,h,T,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){const b=p,y=p+1,_=p+2;s=Ur(this,r,e,n,c,u,h,b,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Ep(i,e,t,n,s,o,r,a){let l;if(e.side===Mn?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,e.side===pi,a),l===null)return null;Dr.copy(a),Dr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Dr);return c<t.near||c>t.far?null:{distance:c,point:Dr.clone(),object:i}}function Ur(i,e,t,n,s,o,r,a,l,c){i.getVertexPosition(a,Rr),i.getVertexPosition(l,Pr),i.getVertexPosition(c,Lr);const u=Ep(i,e,t,n,Rr,Pr,Lr,wu);if(u){const h=new F;ni.getBarycoord(wu,Rr,Pr,Lr,h),s&&(u.uv=ni.getInterpolatedAttribute(s,a,l,c,h,new Xe)),o&&(u.uv1=ni.getInterpolatedAttribute(o,a,l,c,h,new Xe)),r&&(u.normal=ni.getInterpolatedAttribute(r,a,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new F,materialIndex:0};ni.getNormal(Rr,Pr,Lr,f.normal),u.face=f,u.barycoord=h}return u}class je extends Dt{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],u=[],h=[];let f=0,m=0;g("z","y","x",-1,-1,n,t,e,r,o,0),g("z","y","x",1,-1,n,t,-e,r,o,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,o,4),g("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2));function g(v,p,d,b,y,_,I,T,C,R,M){const S=_/C,E=I/R,W=_/2,k=I/2,z=T/2,se=C+1,Z=R+1;let ue=0,Q=0;const _e=new F;for(let be=0;be<Z;be++){const he=be*E-k;for(let U=0;U<se;U++){const Fe=U*S-W;_e[v]=Fe*b,_e[p]=he*y,_e[d]=z,c.push(_e.x,_e.y,_e.z),_e[v]=0,_e[p]=0,_e[d]=T>0?1:-1,u.push(_e.x,_e.y,_e.z),h.push(U/C),h.push(1-be/R),ue+=1}}for(let be=0;be<R;be++)for(let he=0;he<C;he++){const U=f+he+se*be,Fe=f+he+se*(be+1),ce=f+(he+1)+se*(be+1),Se=f+(he+1)+se*be;l.push(U,Fe,Se),l.push(Fe,ce,Se),Q+=6}a.addGroup(m,Q,M),m+=Q,f+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fo(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function xn(i){const e={};for(let t=0;t<i.length;t++){const n=fo(i[t]);for(const s in n)e[s]=n[s]}return e}function Cp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Rp={clone:fo,merge:xn};var Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vt extends vo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fo(e.uniforms),this.uniformsGroups=Cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class dd extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ji=new F,Tu=new Xe,Au=new Xe;class An extends dd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Tu,Au),t.subVectors(Au,Tu)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Xs=-90,qs=1;class Ip extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(Xs,qs,e,t);s.layers=this.layers,this.add(s);const o=new An(Xs,qs,e,t);o.layers=this.layers,this.add(o);const r=new An(Xs,qs,e,t);r.layers=this.layers,this.add(r);const a=new An(Xs,qs,e,t);a.layers=this.layers,this.add(a);const l=new An(Xs,qs,e,t);l.layers=this.layers,this.add(l);const c=new An(Xs,qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,l]=t;for(const c of t)this.remove(c);if(e===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class fd extends pn{constructor(e,t,n,s,o,r,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ao,super(e,t,n,s,o,r,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Dp extends Es{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fd(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),o=new Vt({name:"CubemapFromEquirect",uniforms:fo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:ts});o.uniforms.tEquirect.value=t;const r=new nt(s,o),a=t.minFilter;return t.minFilter===bs&&(t.minFilter=fi),new Ip(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}}const Ha=new F,Up=new F,Np=new ct;class _s{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ha.subVectors(n,t).cross(Up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ha),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Np.getNormalMatrix(e),s=this.coplanarPoint(Ha).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ms=new vi,Nr=new F;class gc{constructor(e=new _s,t=new _s,n=new _s,s=new _s,o=new _s,r=new _s){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ni){const n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],m=s[8],g=s[9],v=s[10],p=s[11],d=s[12],b=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-o,f-c,p-m,_-d).normalize(),n[1].setComponents(l+o,f+c,p+m,_+d).normalize(),n[2].setComponents(l+r,f+u,p+g,_+b).normalize(),n[3].setComponents(l-r,f-u,p-g,_-b).normalize(),n[4].setComponents(l-a,f-h,p-v,_-y).normalize(),t===Ni)n[5].setComponents(l+a,f+h,p+v,_+y).normalize();else if(t===na)n[5].setComponents(a,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Nr.x=s.normal.x>0?e.max.x:e.min.x,Nr.y=s.normal.y>0?e.max.y:e.min.y,Nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function pd(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Fp(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){const g=h[f],v=h[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){const v=h[m];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class ki extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,m=[],g=[],v=[],p=[];for(let d=0;d<u;d++){const b=d*f-r;for(let y=0;y<c;y++){const _=y*h-o;g.push(_,-b,0),v.push(0,0,1),p.push(y/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<a;b++){const y=b+c*d,_=b+c*(d+1),I=b+1+c*(d+1),T=b+1+c*d;m.push(y,_,T),m.push(_,I,T)}this.setIndex(m),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.width,e.height,e.widthSegments,e.heightSegments)}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,r0=`#define PI 3.141592653589793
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
} // validated`,a0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,N0=`struct PhysicalMaterial {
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
}`,F0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`uniform float scale;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,og=`#define PHONG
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
}`,rg=`#define STANDARD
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
}`,ag=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Op,alphahash_pars_fragment:zp,alphamap_fragment:Bp,alphamap_pars_fragment:kp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Hp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:Yp,beginnormal_vertex:Zp,bsdfs:$p,iridescence_fragment:Kp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:o0,common:r0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:u0,emissivemap_fragment:h0,emissivemap_pars_fragment:d0,colorspace_fragment:f0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:v0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:R0,envmap_vertex:_0,fog_vertex:y0,fog_pars_vertex:M0,fog_fragment:S0,fog_pars_fragment:b0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:T0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:E0,lights_pars_begin:C0,lights_toon_fragment:P0,lights_toon_pars_fragment:L0,lights_phong_fragment:I0,lights_phong_pars_fragment:D0,lights_physical_fragment:U0,lights_physical_pars_fragment:N0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:z0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:G0,map_fragment:H0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:$0,morphcolor_vertex:K0,morphnormal_vertex:J0,morphtarget_pars_vertex:j0,morphtarget_vertex:Q0,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:um,packing:hm,premultiplied_alpha_fragment:dm,project_vertex:fm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:_m,shadowmap_vertex:ym,shadowmask_pars_fragment:Mm,skinbase_vertex:Sm,skinning_pars_vertex:bm,skinning_vertex:wm,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:Em,tonemapping_fragment:Cm,tonemapping_pars_fragment:Rm,transmission_fragment:Pm,transmission_pars_fragment:Lm,uv_pars_fragment:Im,uv_pars_vertex:Dm,uv_vertex:Um,worldpos_vertex:Nm,background_vert:Fm,background_frag:Om,backgroundCube_vert:zm,backgroundCube_frag:Bm,cube_vert:km,cube_frag:Vm,depth_vert:Gm,depth_frag:Hm,distanceRGBA_vert:Wm,distanceRGBA_frag:Xm,equirect_vert:qm,equirect_frag:Ym,linedashed_vert:Zm,linedashed_frag:$m,meshbasic_vert:Km,meshbasic_frag:Jm,meshlambert_vert:jm,meshlambert_frag:Qm,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:og,meshphysical_vert:rg,meshphysical_frag:ag,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:ug,points_frag:hg,shadow_vert:dg,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg},Ye={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},di={basic:{uniforms:xn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:xn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new We(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:xn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:xn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:xn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new We(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:xn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:xn([Ye.points,Ye.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:xn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:xn([Ye.common,Ye.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:xn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:xn([Ye.sprite,Ye.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:xn([Ye.common,Ye.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:xn([Ye.lights,Ye.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};di.physical={uniforms:xn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Fr={r:0,b:0,g:0},gs=new Cn,gg=new rt;function vg(i,e,t,n,s,o,r){const a=new We(0);let l=o===!0?0:1,c,u,h=null,f=0,m=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function v(b){let y=!1;const _=g(b);_===null?d(a,l):_&&_.isColor&&(d(_,1),y=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(b,y){const _=g(y);_&&(_.isCubeTexture||_.mapping===ra)?(u===void 0&&(u=new nt(new je(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:fo(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),gs.copy(y.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(gs)),u.material.toneMapped=mt.getTransfer(_.colorSpace)!==St,(h!==_||f!==_.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,m=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new nt(new ki(2,2),new Vt({name:"BackgroundMaterial",uniforms:fo(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=mt.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,y){b.getRGB(Fr,hd(i)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,y,r)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(a,l)},render:v,addToRenderList:p}}function xg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(S,E,W,k,z){let se=!1;const Z=h(k,W,E);o!==Z&&(o=Z,c(o.object)),se=m(S,k,W,z),se&&g(S,k,W,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(se||r)&&(r=!1,_(S,E,W,k),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,E,W){const k=W.wireframe===!0;let z=n[S.id];z===void 0&&(z={},n[S.id]=z);let se=z[E.id];se===void 0&&(se={},z[E.id]=se);let Z=se[k];return Z===void 0&&(Z=f(l()),se[k]=Z),Z}function f(S){const E=[],W=[],k=[];for(let z=0;z<t;z++)E[z]=0,W[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:W,attributeDivisors:k,object:S,attributes:{},index:null}}function m(S,E,W,k){const z=o.attributes,se=E.attributes;let Z=0;const ue=W.getAttributes();for(const Q in ue)if(ue[Q].location>=0){const be=z[Q];let he=se[Q];if(he===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),be===void 0||be.attribute!==he||he&&be.data!==he.data)return!0;Z++}return o.attributesNum!==Z||o.index!==k}function g(S,E,W,k){const z={},se=E.attributes;let Z=0;const ue=W.getAttributes();for(const Q in ue)if(ue[Q].location>=0){let be=se[Q];be===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(be=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(be=S.instanceColor));const he={};he.attribute=be,be&&be.data&&(he.data=be.data),z[Q]=he,Z++}o.attributes=z,o.attributesNum=Z,o.index=k}function v(){const S=o.newAttributes;for(let E=0,W=S.length;E<W;E++)S[E]=0}function p(S){d(S,0)}function d(S,E){const W=o.newAttributes,k=o.enabledAttributes,z=o.attributeDivisors;W[S]=1,k[S]===0&&(i.enableVertexAttribArray(S),k[S]=1),z[S]!==E&&(i.vertexAttribDivisor(S,E),z[S]=E)}function b(){const S=o.newAttributes,E=o.enabledAttributes;for(let W=0,k=E.length;W<k;W++)E[W]!==S[W]&&(i.disableVertexAttribArray(W),E[W]=0)}function y(S,E,W,k,z,se,Z){Z===!0?i.vertexAttribIPointer(S,E,W,z,se):i.vertexAttribPointer(S,E,W,k,z,se)}function _(S,E,W,k){v();const z=k.attributes,se=W.getAttributes(),Z=E.defaultAttributeValues;for(const ue in se){const Q=se[ue];if(Q.location>=0){let _e=z[ue];if(_e===void 0&&(ue==="instanceMatrix"&&S.instanceMatrix&&(_e=S.instanceMatrix),ue==="instanceColor"&&S.instanceColor&&(_e=S.instanceColor)),_e!==void 0){const be=_e.normalized,he=_e.itemSize,U=e.get(_e);if(U===void 0)continue;const Fe=U.buffer,ce=U.type,Se=U.bytesPerElement,ye=ce===i.INT||ce===i.UNSIGNED_INT||_e.gpuType===rc;if(_e.isInterleavedBufferAttribute){const Ce=_e.data,Ve=Ce.stride,ee=_e.offset;if(Ce.isInstancedInterleavedBuffer){for(let ve=0;ve<Q.locationSize;ve++)d(Q.location+ve,Ce.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let ve=0;ve<Q.locationSize;ve++)p(Q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let ve=0;ve<Q.locationSize;ve++)y(Q.location+ve,he/Q.locationSize,ce,be,Ve*Se,(ee+he/Q.locationSize*ve)*Se,ye)}else{if(_e.isInstancedBufferAttribute){for(let Ce=0;Ce<Q.locationSize;Ce++)d(Q.location+Ce,_e.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ce=0;Ce<Q.locationSize;Ce++)p(Q.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let Ce=0;Ce<Q.locationSize;Ce++)y(Q.location+Ce,he/Q.locationSize,ce,be,he*Se,he/Q.locationSize*Ce*Se,ye)}}else if(Z!==void 0){const be=Z[ue];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(Q.location,be);break;case 3:i.vertexAttrib3fv(Q.location,be);break;case 4:i.vertexAttrib4fv(Q.location,be);break;default:i.vertexAttrib1fv(Q.location,be)}}}}b()}function I(){R();for(const S in n){const E=n[S];for(const W in E){const k=E[W];for(const z in k)u(k[z].object),delete k[z];delete E[W]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const E=n[S.id];for(const W in E){const k=E[W];for(const z in k)u(k[z].object),delete k[z];delete E[W]}delete n[S.id]}function C(S){for(const E in n){const W=n[E];if(W[S.id]===void 0)continue;const k=W[S.id];for(const z in k)u(k[z].object),delete k[z];delete W[S.id]}}function R(){M(),r=!0,o!==s&&(o=s,c(o.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function _g(i,e,t){let n;function s(c){n=c}function o(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function r(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,n,1)}function l(c,u,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)r(c[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function yg(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==Hn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Bi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==si&&!R)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:I,maxSamples:T}}function Mg(i){const e=this;let t=null,n=0,s=!1,o=!1;const r=new _s,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||n!==0||s;return s=f,n=h.length,m},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||o&&!p)o?u(null):c();else{const b=o?0:n,y=b*4;let _=d.clippingState||null;l.value=_,_=u(g,f,y,m);for(let I=0;I!==y;++I)_[I]=t[I];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,m,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const d=m+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<d)&&(p=new Float32Array(d));for(let y=0,_=m;y!==v;++y,_+=4)r.copy(h[y]).applyMatrix4(b,a),r.normal.toArray(p,_),p[_+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Sg(i){let e=new WeakMap;function t(r,a){return a===Sl?r.mapping=ao:a===bl&&(r.mapping=lo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Sl||a===bl)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Dp(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}class md extends dd{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-e,r=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const eo=4,Eu=[.125,.215,.35,.446,.526,.582],Ss=20,Wa=new md,Cu=new We;let Xa=null,qa=0,Ya=0,Za=!1;const ys=(1+Math.sqrt(5))/2,Ys=1/ys,Ru=[new F(-ys,Ys,0),new F(ys,Ys,0),new F(-Ys,0,ys),new F(Ys,0,ys),new F(0,ys,-Ys),new F(0,ys,Ys),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class Pu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xa,qa,Ya),this._renderer.xr.enabled=Za,e.scissorTest=!1,Or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ao||e.mapping===lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:er,format:Hn,colorSpace:mo,depthBuffer:!1},s=Lu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lu(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bg(o)),this._blurMaterial=wg(o,e,t)}return s}_compileMaterial(e){const t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,Wa)}_sceneToCubeUV(e,t,n,s){const a=new An(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Cu),u.toneMapping=ns,u.autoClear=!1;const m=new yn({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),g=new nt(new je,m);let v=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,v=!0):(m.color.copy(Cu),v=!0);for(let d=0;d<6;d++){const b=d%3;b===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):b===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const y=this._cubeSize;Or(s,b*y,d>2?y:0,y,y),u.setRenderTarget(s),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ao||e.mapping===lo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Du()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new nt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;Or(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Wa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Ru[(s-o-1)%Ru.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new nt(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*Ss-1),v=o/g,p=isFinite(o)?1+Math.floor(u*v):Ss;p>Ss&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ss}`);const d=[];let b=0;for(let C=0;C<Ss;++C){const R=C/v,M=Math.exp(-R*R/2);d.push(M),C===0?b+=M:C<p&&(b+=2*M)}for(let C=0;C<d.length;C++)d[C]=d[C]/b;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const _=this._sizeLods[s],I=3*_*(s>y-eo?s-y+eo:0),T=4*(this._cubeSize-_);Or(t,I,T,3*_,2*_),l.setRenderTarget(t),l.render(h,Wa)}}function bg(i){const e=[],t=[],n=[];let s=i;const o=i-eo+1+Eu.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);t.push(a);let l=1/a;r>i-eo?l=Eu[r-i+eo-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,v=3,p=2,d=1,b=new Float32Array(v*g*m),y=new Float32Array(p*g*m),_=new Float32Array(d*g*m);for(let T=0;T<m;T++){const C=T%3*2/3-1,R=T>2?0:-1,M=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];b.set(M,v*g*T),y.set(f,p*g*T);const S=[T,T,T,T,T,T];_.set(S,d*g*T)}const I=new Dt;I.setAttribute("position",new ot(b,v)),I.setAttribute("uv",new ot(y,p)),I.setAttribute("faceIndex",new ot(_,d)),e.push(I),s>eo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lu(i,e,t){const n=new Es(i,e,t);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function wg(i,e,t){const n=new Float32Array(Ss),s=new F(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Iu(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Du(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function Tg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Sl||l===bl,u=l===ao||l===lo;if(c||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Pu(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Pu(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Ag(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ho("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Eg(i,e,t,n){const s={},o=new WeakMap;function r(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let p=0,d=v.length;p<d;p++)e.remove(v[p])}f.removeEventListener("dispose",r),delete s[f.id];const m=o.get(f);m&&(e.remove(m),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const m=h.morphAttributes;for(const g in m){const v=m[g];for(let p=0,d=v.length;p<d;p++)e.update(v[p],i.ARRAY_BUFFER)}}function c(h){const f=[],m=h.index,g=h.attributes.position;let v=0;if(m!==null){const b=m.array;v=m.version;for(let y=0,_=b.length;y<_;y+=3){const I=b[y+0],T=b[y+1],C=b[y+2];f.push(I,T,T,C,C,I)}}else if(g!==void 0){const b=g.array;v=g.version;for(let y=0,_=b.length/3-1;y<_;y+=3){const I=y+0,T=y+1,C=y+2;f.push(I,T,T,C,C,I)}}else return;const p=new(od(f)?ud:mc)(f,1);p.version=v;const d=o.get(h);d&&e.remove(d),o.set(h,p)}function u(h){const f=o.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Cg(i,e,t){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,m){i.drawElements(n,m,o,f*r),t.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,o,f*r,g),t.update(m,n,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,o,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,n,1)}function h(f,m,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/r,m[d],v[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,o,f,0,v,0,g);let d=0;for(let b=0;b<g;b++)d+=m[b]*v[b];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Rg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Pg(i,e,t){const n=new WeakMap,s=new gt;function o(r,a,l){const c=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var m=S;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let I=a.attributes.position.count*_,T=1;I>e.maxTextureSize&&(T=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const C=new Float32Array(I*T*4*h),R=new ad(C,I,T,h);R.type=si,R.needsUpdate=!0;const M=_*4;for(let E=0;E<h;E++){const W=d[E],k=b[E],z=y[E],se=I*T*4*E;for(let Z=0;Z<W.count;Z++){const ue=Z*M;g===!0&&(s.fromBufferAttribute(W,Z),C[se+ue+0]=s.x,C[se+ue+1]=s.y,C[se+ue+2]=s.z,C[se+ue+3]=0),v===!0&&(s.fromBufferAttribute(k,Z),C[se+ue+4]=s.x,C[se+ue+5]=s.y,C[se+ue+6]=s.z,C[se+ue+7]=0),p===!0&&(s.fromBufferAttribute(z,Z),C[se+ue+8]=s.x,C[se+ue+9]=s.y,C[se+ue+10]=s.z,C[se+ue+11]=z.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new Xe(I,T)},n.set(a,f),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function Lg(i,e,t,n){let s=new WeakMap;function o(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}class gd extends pn{constructor(e,t,n,s,o,r,a,l,c,u=so){if(u!==so&&u!==uo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===so&&(n=As),n===void 0&&u===uo&&(n=co),super(null,s,o,r,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Fn,this.minFilter=l!==void 0?l:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const vd=new pn,Uu=new gd(1,1),xd=new ad,_d=new vp,yd=new fd,Nu=[],Fu=[],Ou=new Float32Array(16),zu=new Float32Array(9),Bu=new Float32Array(4);function xo(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let o=Nu[s];if(o===void 0&&(o=new Float32Array(s),Nu[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function la(i,e){let t=Fu[e];t===void 0&&(t=new Int32Array(e),Fu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ig(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function Ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Fg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;Bu.set(n),i.uniformMatrix2fv(this.addr,!1,Bu),jt(t,n)}}function Og(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;zu.set(n),i.uniformMatrix3fv(this.addr,!1,zu),jt(t,n)}}function zg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;Ou.set(n),i.uniformMatrix4fv(this.addr,!1,Ou),jt(t,n)}}function Bg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Hg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function Xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function qg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Uu.compareFunction=sd,o=Uu):o=vd,t.setTexture2D(e||o,s)}function Zg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_d,s)}function $g(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||yd,s)}function Kg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xd,s)}function Jg(i){switch(i){case 5126:return Ig;case 35664:return Dg;case 35665:return Ug;case 35666:return Ng;case 35674:return Fg;case 35675:return Og;case 35676:return zg;case 5124:case 35670:return Bg;case 35667:case 35671:return kg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return Hg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Kg}}function jg(i,e){i.uniform1fv(this.addr,e)}function Qg(i,e){const t=xo(e,this.size,2);i.uniform2fv(this.addr,t)}function ev(i,e){const t=xo(e,this.size,3);i.uniform3fv(this.addr,t)}function tv(i,e){const t=xo(e,this.size,4);i.uniform4fv(this.addr,t)}function nv(i,e){const t=xo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iv(i,e){const t=xo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sv(i,e){const t=xo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ov(i,e){i.uniform1iv(this.addr,e)}function rv(i,e){i.uniform2iv(this.addr,e)}function av(i,e){i.uniform3iv(this.addr,e)}function lv(i,e){i.uniform4iv(this.addr,e)}function cv(i,e){i.uniform1uiv(this.addr,e)}function uv(i,e){i.uniform2uiv(this.addr,e)}function hv(i,e){i.uniform3uiv(this.addr,e)}function dv(i,e){i.uniform4uiv(this.addr,e)}function fv(i,e,t){const n=this.cache,s=e.length,o=la(t,s);Jt(n,o)||(i.uniform1iv(this.addr,o),jt(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||vd,o[r])}function pv(i,e,t){const n=this.cache,s=e.length,o=la(t,s);Jt(n,o)||(i.uniform1iv(this.addr,o),jt(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||_d,o[r])}function mv(i,e,t){const n=this.cache,s=e.length,o=la(t,s);Jt(n,o)||(i.uniform1iv(this.addr,o),jt(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||yd,o[r])}function gv(i,e,t){const n=this.cache,s=e.length,o=la(t,s);Jt(n,o)||(i.uniform1iv(this.addr,o),jt(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||xd,o[r])}function vv(i){switch(i){case 5126:return jg;case 35664:return Qg;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return ov;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return uv;case 36295:return hv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}class xv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jg(t.type)}}class _v{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vv(t.type)}}class yv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],n)}}}const $a=/(\w+)(\])?(\[|\.)?/g;function ku(i,e){i.seq.push(e),i.map[e.id]=e}function Mv(i,e,t){const n=i.name,s=n.length;for($a.lastIndex=0;;){const o=$a.exec(n),r=$a.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){ku(t,c===void 0?new xv(a,i,e):new _v(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new yv(a),ku(t,h)),t=h}}}class ea{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);Mv(o,r,this)}}setValue(e,t,n,s){const o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Vu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Sv=37297;let bv=0;function wv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const Gu=new ct;function Tv(i){mt._getMatrix(Gu,mt.workingColorSpace,i);const e=`mat3( ${Gu.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+wv(i.getShaderSource(e),r)}else return s}function Av(i,e){const t=Tv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ev(i,e){let t;switch(e){case Cf:t="Linear";break;case Rf:t="Reinhard";break;case Pf:t="Cineon";break;case qh:t="ACESFilmic";break;case If:t="AgX";break;case Df:t="Neutral";break;case Lf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zr=new F;function Cv(){mt.getLuminanceCoefficients(zr);const i=zr.x.toFixed(4),e=zr.y.toFixed(4),t=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function Pv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(e,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function Wo(i){return i!==""}function Wu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(i){return i.replace(Iv,Uv)}const Dv=new Map;function Uv(i,e){let t=ut[e];if(t===void 0){const n=Dv.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Jl(t)}const Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(i){return i.replace(Nv,Fv)}function Fv(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Yu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ov(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ui&&(e="SHADOWMAP_TYPE_VSM"),e}function zv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ao:case lo:e="ENVMAP_TYPE_CUBE";break;case ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lo:e="ENVMAP_MODE_REFRACTION";break}return e}function kv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xh:e="ENVMAP_BLENDING_MULTIPLY";break;case Af:e="ENVMAP_BLENDING_MIX";break;case Ef:e="ENVMAP_BLENDING_ADD";break}return e}function Vv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Gv(i,e,t,n){const s=i.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=Ov(t),c=zv(t),u=Bv(t),h=kv(t),f=Vv(t),m=Rv(t),g=Pv(o),v=s.createProgram();let p,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),d.length>0&&(d+=`
`)):(p=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),d=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?ut.tonemapping_pars_fragment:"",t.toneMapping!==ns?Ev("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Av("linearToOutputTexel",t.outputColorSpace),Cv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),r=Jl(r),r=Wu(r,t),r=Xu(r,t),a=Jl(a),a=Wu(a,t),a=Xu(a,t),r=qu(r),a=qu(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=b+p+r,_=b+d+a,I=Vu(s,s.VERTEX_SHADER,y),T=Vu(s,s.FRAGMENT_SHADER,_);s.attachShader(v,I),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(E){if(i.debug.checkShaderErrors){const W=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(I).trim(),z=s.getShaderInfoLog(T).trim();let se=!0,Z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(se=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,T);else{const ue=Hu(s,I,"vertex"),Q=Hu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+W+`
`+ue+`
`+Q)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(k===""||z==="")&&(Z=!1);Z&&(E.diagnostics={runnable:se,programLog:W,vertexShader:{log:k,prefix:p},fragmentShader:{log:z,prefix:d}})}s.deleteShader(I),s.deleteShader(T),R=new ea(s,v),M=Lv(s,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Sv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=T,this}let Hv=0;class Wv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Xv(e),t.set(e,n)),n}}class Xv{constructor(e){this.id=Hv++,this.code=e,this.usedTimes=0}}function qv(i,e,t,n,s,o,r){const a=new ld,l=new Wv,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,S,E,W,k){const z=W.fog,se=k.geometry,Z=M.isMeshStandardMaterial?W.environment:null,ue=(M.isMeshStandardMaterial?t:e).get(M.envMap||Z),Q=ue&&ue.mapping===ra?ue.image.height:null,_e=g[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const be=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,he=be!==void 0?be.length:0;let U=0;se.morphAttributes.position!==void 0&&(U=1),se.morphAttributes.normal!==void 0&&(U=2),se.morphAttributes.color!==void 0&&(U=3);let Fe,ce,Se,ye;if(_e){const at=di[_e];Fe=at.vertexShader,ce=at.fragmentShader}else Fe=M.vertexShader,ce=M.fragmentShader,l.update(M),Se=l.getVertexShaderID(M),ye=l.getFragmentShaderID(M);const Ce=i.getRenderTarget(),Ve=i.state.buffers.depth.getReversed(),ee=k.isInstancedMesh===!0,ve=k.isBatchedMesh===!0,Oe=!!M.map,ne=!!M.matcap,de=!!ue,L=!!M.aoMap,V=!!M.lightMap,P=!!M.bumpMap,K=!!M.normalMap,q=!!M.displacementMap,pe=!!M.emissiveMap,te=!!M.metalnessMap,w=!!M.roughnessMap,x=M.anisotropy>0,D=M.clearcoat>0,H=M.dispersion>0,ie=M.iridescence>0,re=M.sheen>0,Ue=M.transmission>0,Ie=x&&!!M.anisotropyMap,X=D&&!!M.clearcoatMap,me=D&&!!M.clearcoatNormalMap,j=D&&!!M.clearcoatRoughnessMap,ge=ie&&!!M.iridescenceMap,Te=ie&&!!M.iridescenceThicknessMap,le=re&&!!M.sheenColorMap,G=re&&!!M.sheenRoughnessMap,ze=!!M.specularMap,De=!!M.specularColorMap,Je=!!M.specularIntensityMap,O=Ue&&!!M.transmissionMap,we=Ue&&!!M.thicknessMap,$=!!M.gradientMap,xe=!!M.alphaMap,Pe=M.alphaTest>0,Ne=!!M.alphaHash,Ke=!!M.extensions;let it=ns;M.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(it=i.toneMapping);const wt={shaderID:_e,shaderType:M.type,shaderName:M.name,vertexShader:Fe,fragmentShader:ce,defines:M.defines,customVertexShaderID:Se,customFragmentShaderID:ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:ve,batchingColor:ve&&k._colorsTexture!==null,instancing:ee,instancingColor:ee&&k.instanceColor!==null,instancingMorph:ee&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:mo,alphaToCoverage:!!M.alphaToCoverage,map:Oe,matcap:ne,envMap:de,envMapMode:de&&ue.mapping,envMapCubeUVHeight:Q,aoMap:L,lightMap:V,bumpMap:P,normalMap:K,displacementMap:f&&q,emissiveMap:pe,normalMapObjectSpace:K&&M.normalMapType===zf,normalMapTangentSpace:K&&M.normalMapType===id,metalnessMap:te,roughnessMap:w,anisotropy:x,anisotropyMap:Ie,clearcoat:D,clearcoatMap:X,clearcoatNormalMap:me,clearcoatRoughnessMap:j,dispersion:H,iridescence:ie,iridescenceMap:ge,iridescenceThicknessMap:Te,sheen:re,sheenColorMap:le,sheenRoughnessMap:G,specularMap:ze,specularColorMap:De,specularIntensityMap:Je,transmission:Ue,transmissionMap:O,thicknessMap:we,gradientMap:$,opaque:M.transparent===!1&&M.blending===ws&&M.alphaToCoverage===!1,alphaMap:xe,alphaTest:Pe,alphaHash:Ne,combine:M.combine,mapUv:Oe&&v(M.map.channel),aoMapUv:L&&v(M.aoMap.channel),lightMapUv:V&&v(M.lightMap.channel),bumpMapUv:P&&v(M.bumpMap.channel),normalMapUv:K&&v(M.normalMap.channel),displacementMapUv:q&&v(M.displacementMap.channel),emissiveMapUv:pe&&v(M.emissiveMap.channel),metalnessMapUv:te&&v(M.metalnessMap.channel),roughnessMapUv:w&&v(M.roughnessMap.channel),anisotropyMapUv:Ie&&v(M.anisotropyMap.channel),clearcoatMapUv:X&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:me&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:le&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:G&&v(M.sheenRoughnessMap.channel),specularMapUv:ze&&v(M.specularMap.channel),specularColorMapUv:De&&v(M.specularColorMap.channel),specularIntensityMapUv:Je&&v(M.specularIntensityMap.channel),transmissionMapUv:O&&v(M.transmissionMap.channel),thicknessMapUv:we&&v(M.thicknessMap.channel),alphaMapUv:xe&&v(M.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(K||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!se.attributes.uv&&(Oe||xe),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ve,skinning:k.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:U,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Oe&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===St,decodeVideoTextureEmissive:pe&&M.emissiveMap.isVideoTexture===!0&&mt.getTransfer(M.emissiveMap.colorSpace)===St,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qt,flipSided:M.side===Mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&M.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function d(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const E in M.defines)S.push(E),S.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(b(S,M),y(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function b(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const S=g[M.type];let E;if(S){const W=di[S];E=Rp.clone(W.uniforms)}else E=M.uniforms;return E}function I(M,S){let E;for(let W=0,k=u.length;W<k;W++){const z=u[W];if(z.cacheKey===S){E=z,++E.usedTimes;break}}return E===void 0&&(E=new Gv(i,S,M,o),u.push(E)),E}function T(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function C(M){l.remove(M)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:I,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:R}}function Yv(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function Zv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Zu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $u(){const i=[];let e=0;const t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(h,f,m,g,v,p){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=p),e++,d}function a(h,f,m,g,v,p){const d=r(h,f,m,g,v,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(h,f,m,g,v,p){const d=r(h,f,m,g,v,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||Zv),n.length>1&&n.sort(f||Zu),s.length>1&&s.sort(f||Zu)}function u(){for(let h=e,f=i.length;h<f;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:u,sort:c}}function $v(){let i=new WeakMap;function e(n,s){const o=i.get(n);let r;return o===void 0?(r=new $u,i.set(n,[r])):s>=o.length?(r=new $u,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new We};break;case"SpotLight":t={position:new F,direction:new F,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Jv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let jv=0;function Qv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ex(i){const e=new Kv,t=Jv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,o=new rt,r=new rt;function a(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,g=0,v=0,p=0,d=0,b=0,y=0,_=0,I=0,T=0,C=0;c.sort(Qv);for(let M=0,S=c.length;M<S;M++){const E=c[M],W=E.color,k=E.intensity,z=E.distance,se=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=W.r*k,h+=W.g*k,f+=W.b*k;else if(E.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(E.sh.coefficients[Z],k);C++}else if(E.isDirectionalLight){const Z=e.get(E);if(Z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const ue=E.shadow,Q=t.get(E);Q.shadowIntensity=ue.intensity,Q.shadowBias=ue.bias,Q.shadowNormalBias=ue.normalBias,Q.shadowRadius=ue.radius,Q.shadowMapSize=ue.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=se,n.directionalShadowMatrix[m]=E.shadow.matrix,b++}n.directional[m]=Z,m++}else if(E.isSpotLight){const Z=e.get(E);Z.position.setFromMatrixPosition(E.matrixWorld),Z.color.copy(W).multiplyScalar(k),Z.distance=z,Z.coneCos=Math.cos(E.angle),Z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),Z.decay=E.decay,n.spot[v]=Z;const ue=E.shadow;if(E.map&&(n.spotLightMap[I]=E.map,I++,ue.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[v]=ue.matrix,E.castShadow){const Q=t.get(E);Q.shadowIntensity=ue.intensity,Q.shadowBias=ue.bias,Q.shadowNormalBias=ue.normalBias,Q.shadowRadius=ue.radius,Q.shadowMapSize=ue.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=se,_++}v++}else if(E.isRectAreaLight){const Z=e.get(E);Z.color.copy(W).multiplyScalar(k),Z.halfWidth.set(E.width*.5,0,0),Z.halfHeight.set(0,E.height*.5,0),n.rectArea[p]=Z,p++}else if(E.isPointLight){const Z=e.get(E);if(Z.color.copy(E.color).multiplyScalar(E.intensity),Z.distance=E.distance,Z.decay=E.decay,E.castShadow){const ue=E.shadow,Q=t.get(E);Q.shadowIntensity=ue.intensity,Q.shadowBias=ue.bias,Q.shadowNormalBias=ue.normalBias,Q.shadowRadius=ue.radius,Q.shadowMapSize=ue.mapSize,Q.shadowCameraNear=ue.camera.near,Q.shadowCameraFar=ue.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=se,n.pointShadowMatrix[g]=E.shadow.matrix,y++}n.point[g]=Z,g++}else if(E.isHemisphereLight){const Z=e.get(E);Z.skyColor.copy(E.color).multiplyScalar(k),Z.groundColor.copy(E.groundColor).multiplyScalar(k),n.hemi[d]=Z,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==p||R.hemiLength!==d||R.numDirectionalShadows!==b||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==I||R.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=p,R.hemiLength=d,R.numDirectionalShadows=b,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=I,R.numLightProbes=C,n.version=jv++)}function l(c,u){let h=0,f=0,m=0,g=0,v=0;const p=u.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){const y=c[d];if(y.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),h++}else if(y.isSpotLight){const _=n.spot[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),r.identity(),o.copy(y.matrixWorld),o.premultiply(p),r.extractRotation(o),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function Ku(i){const e=new ex(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function o(u){t.push(u)}function r(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function tx(i){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new Ku(i),e.set(s,[a])):o>=r.length?(a=new Ku(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class nx extends vo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ix extends vo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`;function rx(i,e,t){let n=new gc;const s=new Xe,o=new Xe,r=new gt,a=new nx({depthPacking:Of}),l=new ix,c={},u=t.maxTextureSize,h={[pi]:Mn,[Mn]:pi,[qt]:qt},f=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:sx,fragmentShader:ox}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Dt;g.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new nt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hh;let d=this.type;this.render=function(T,C,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),S=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),W=i.state;W.setBlending(ts),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const k=d!==Ui&&this.type===Ui,z=d===Ui&&this.type!==Ui;for(let se=0,Z=T.length;se<Z;se++){const ue=T[se],Q=ue.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);const _e=Q.getFrameExtents();if(s.multiply(_e),o.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/_e.x),s.x=o.x*_e.x,Q.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/_e.y),s.y=o.y*_e.y,Q.mapSize.y=o.y)),Q.map===null||k===!0||z===!0){const he=this.type!==Ui?{minFilter:Fn,magFilter:Fn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Es(s.x,s.y,he),Q.map.texture.name=ue.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();const be=Q.getViewportCount();for(let he=0;he<be;he++){const U=Q.getViewport(he);r.set(o.x*U.x,o.y*U.y,o.x*U.z,o.y*U.w),W.viewport(r),Q.updateMatrices(ue,he),n=Q.getFrustum(),_(C,R,Q.camera,ue,this.type)}Q.isPointLightShadow!==!0&&this.type===Ui&&b(Q,R),Q.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(M,S,E)};function b(T,C){const R=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Es(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,R,f,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,R,m,v,null)}function y(T,C,R,M){let S=null;const E=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)S=E;else if(S=R.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const W=S.uuid,k=C.uuid;let z=c[W];z===void 0&&(z={},c[W]=z);let se=z[k];se===void 0&&(se=S.clone(),z[k]=se,C.addEventListener("dispose",I)),S=se}if(S.visible=C.visible,S.wireframe=C.wireframe,M===Ui?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const W=i.properties.get(S);W.light=R}return S}function _(T,C,R,M,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Ui)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const k=e.update(T),z=T.material;if(Array.isArray(z)){const se=k.groups;for(let Z=0,ue=se.length;Z<ue;Z++){const Q=se[Z],_e=z[Q.materialIndex];if(_e&&_e.visible){const be=y(T,_e,M,S);T.onBeforeShadow(i,T,C,R,k,be,Q),i.renderBufferDirect(R,null,k,be,T,Q),T.onAfterShadow(i,T,C,R,k,be,Q)}}}else if(z.visible){const se=y(T,z,M,S);T.onBeforeShadow(i,T,C,R,k,se,null),i.renderBufferDirect(R,null,k,se,T,null),T.onAfterShadow(i,T,C,R,k,se,null)}}const W=T.children;for(let k=0,z=W.length;k<z;k++)_(W[k],C,R,M,S)}function I(T){T.target.removeEventListener("dispose",I);for(const R in c){const M=c[R],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const ax={[ml]:gl,[vl]:yl,[xl]:Ml,[ro]:_l,[gl]:ml,[yl]:vl,[Ml]:xl,[_l]:ro};function lx(i,e){function t(){let O=!1;const we=new gt;let $=null;const xe=new gt(0,0,0,0);return{setMask:function(Pe){$!==Pe&&!O&&(i.colorMask(Pe,Pe,Pe,Pe),$=Pe)},setLocked:function(Pe){O=Pe},setClear:function(Pe,Ne,Ke,it,wt){wt===!0&&(Pe*=it,Ne*=it,Ke*=it),we.set(Pe,Ne,Ke,it),xe.equals(we)===!1&&(i.clearColor(Pe,Ne,Ke,it),xe.copy(we))},reset:function(){O=!1,$=null,xe.set(-1,0,0,0)}}}function n(){let O=!1,we=!1,$=null,xe=null,Pe=null;return{setReversed:function(Ne){if(we!==Ne){const Ke=e.get("EXT_clip_control");we?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);const it=Pe;Pe=null,this.setClear(it)}we=Ne},getReversed:function(){return we},setTest:function(Ne){Ne?Ce(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(Ne){$!==Ne&&!O&&(i.depthMask(Ne),$=Ne)},setFunc:function(Ne){if(we&&(Ne=ax[Ne]),xe!==Ne){switch(Ne){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case ro:i.depthFunc(i.LEQUAL);break;case xl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case yl:i.depthFunc(i.GREATER);break;case Ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Ne}},setLocked:function(Ne){O=Ne},setClear:function(Ne){Pe!==Ne&&(we&&(Ne=1-Ne),i.clearDepth(Ne),Pe=Ne)},reset:function(){O=!1,$=null,xe=null,Pe=null,we=!1}}}function s(){let O=!1,we=null,$=null,xe=null,Pe=null,Ne=null,Ke=null,it=null,wt=null;return{setTest:function(at){O||(at?Ce(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(at){we!==at&&!O&&(i.stencilMask(at),we=at)},setFunc:function(at,Ct,Bt){($!==at||xe!==Ct||Pe!==Bt)&&(i.stencilFunc(at,Ct,Bt),$=at,xe=Ct,Pe=Bt)},setOp:function(at,Ct,Bt){(Ne!==at||Ke!==Ct||it!==Bt)&&(i.stencilOp(at,Ct,Bt),Ne=at,Ke=Ct,it=Bt)},setLocked:function(at){O=at},setClear:function(at){wt!==at&&(i.clearStencil(at),wt=at)},reset:function(){O=!1,we=null,$=null,xe=null,Pe=null,Ne=null,Ke=null,it=null,wt=null}}}const o=new t,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,b=null,y=null,_=null,I=null,T=null,C=new We(0,0,0),R=0,M=!1,S=null,E=null,W=null,k=null,z=null;const se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,ue=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Z=ue>=1):Q.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Z=ue>=2);let _e=null,be={};const he=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),Fe=new gt().fromArray(he),ce=new gt().fromArray(U);function Se(O,we,$,xe){const Pe=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(O,Ne),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<$;Ke++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(we+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ne}const ye={};ye[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Ce(i.DEPTH_TEST),r.setFunc(ro),P(!1),K(Qc),Ce(i.CULL_FACE),L(ts);function Ce(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Ve(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function ee(O,we){return h[O]!==we?(i.bindFramebuffer(O,we),h[O]=we,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=we),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=we),!0):!1}function ve(O,we){let $=m,xe=!1;if(O){$=f.get(we),$===void 0&&($=[],f.set(we,$));const Pe=O.textures;if($.length!==Pe.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,Ke=Pe.length;Ne<Ke;Ne++)$[Ne]=i.COLOR_ATTACHMENT0+Ne;$.length=Pe.length,xe=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,xe=!0);xe&&i.drawBuffers($)}function Oe(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const ne={[Ms]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[uf]:i.FUNC_REVERSE_SUBTRACT};ne[hf]=i.MIN,ne[df]=i.MAX;const de={[ff]:i.ZERO,[pf]:i.ONE,[mf]:i.SRC_COLOR,[fl]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[vf]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[pl]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[xf]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[wf]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function L(O,we,$,xe,Pe,Ne,Ke,it,wt,at){if(O===ts){v===!0&&(Ve(i.BLEND),v=!1);return}if(v===!1&&(Ce(i.BLEND),v=!0),O!==lf){if(O!==p||at!==M){if((d!==Ms||_!==Ms)&&(i.blendEquation(i.FUNC_ADD),d=Ms,_=Ms),at)switch(O){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,y=null,I=null,T=null,C.set(0,0,0),R=0,p=O,M=at}return}Pe=Pe||we,Ne=Ne||$,Ke=Ke||xe,(we!==d||Pe!==_)&&(i.blendEquationSeparate(ne[we],ne[Pe]),d=we,_=Pe),($!==b||xe!==y||Ne!==I||Ke!==T)&&(i.blendFuncSeparate(de[$],de[xe],de[Ne],de[Ke]),b=$,y=xe,I=Ne,T=Ke),(it.equals(C)===!1||wt!==R)&&(i.blendColor(it.r,it.g,it.b,wt),C.copy(it),R=wt),p=O,M=!1}function V(O,we){O.side===qt?Ve(i.CULL_FACE):Ce(i.CULL_FACE);let $=O.side===Mn;we&&($=!$),P($),O.blending===ws&&O.transparent===!1?L(ts):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),o.setMask(O.colorWrite);const xe=O.stencilWrite;a.setTest(xe),xe&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),pe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function P(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function K(O){O!==rf?(Ce(i.CULL_FACE),O!==E&&(O===Qc?i.cullFace(i.BACK):O===af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),E=O}function q(O){O!==W&&(Z&&i.lineWidth(O),W=O)}function pe(O,we,$){O?(Ce(i.POLYGON_OFFSET_FILL),(k!==we||z!==$)&&(i.polygonOffset(we,$),k=we,z=$)):Ve(i.POLYGON_OFFSET_FILL)}function te(O){O?Ce(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function w(O){O===void 0&&(O=i.TEXTURE0+se-1),_e!==O&&(i.activeTexture(O),_e=O)}function x(O,we,$){$===void 0&&(_e===null?$=i.TEXTURE0+se-1:$=_e);let xe=be[$];xe===void 0&&(xe={type:void 0,texture:void 0},be[$]=xe),(xe.type!==O||xe.texture!==we)&&(_e!==$&&(i.activeTexture($),_e=$),i.bindTexture(O,we||ye[O]),xe.type=O,xe.texture=we)}function D(){const O=be[_e];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function H(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ge(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(O){Fe.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Fe.copy(O))}function G(O){ce.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ce.copy(O))}function ze(O,we){let $=c.get(we);$===void 0&&($=new WeakMap,c.set(we,$));let xe=$.get(O);xe===void 0&&(xe=i.getUniformBlockIndex(we,O.name),$.set(O,xe))}function De(O,we){const xe=c.get(we).get(O);l.get(we)!==xe&&(i.uniformBlockBinding(we,xe,O.__bindingPointIndex),l.set(we,xe))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},_e=null,be={},h={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,b=null,y=null,_=null,I=null,T=null,C=new We(0,0,0),R=0,M=!1,S=null,E=null,W=null,k=null,z=null,Fe.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Ce,disable:Ve,bindFramebuffer:ee,drawBuffers:ve,useProgram:Oe,setBlending:L,setMaterial:V,setFlipSided:P,setCullFace:K,setLineWidth:q,setPolygonOffset:pe,setScissorTest:te,activeTexture:w,bindTexture:x,unbindTexture:D,compressedTexImage2D:H,compressedTexImage3D:ie,texImage2D:ge,texImage3D:Te,updateUBOMapping:ze,uniformBlockBinding:De,texStorage2D:me,texStorage3D:j,texSubImage2D:re,texSubImage3D:Ue,compressedTexSubImage2D:Ie,compressedTexSubImage3D:X,scissor:le,viewport:G,reset:Je}}function Ju(i,e,t,n){const s=cx(n);switch(t){case Jh:return i*e;case Qh:return i*e;case ed:return i*e*2;case cc:return i*e/s.components*s.byteLength;case uc:return i*e/s.components*s.byteLength;case td:return i*e*2/s.components*s.byteLength;case hc:return i*e*2/s.components*s.byteLength;case jh:return i*e*3/s.components*s.byteLength;case Hn:return i*e*4/s.components*s.byteLength;case dc:return i*e*4/s.components*s.byteLength;case $r:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(e,8)/4;case Tl:case El:return Math.max(i,8)*Math.max(e,8)/2;case Rl:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qr:case ql:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nd:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $l:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cx(i){switch(i){case Bi:case Zh:return{byteLength:1,components:1};case Ko:case $h:case er:return{byteLength:2,components:1};case ac:case lc:return{byteLength:2,components:4};case As:case rc:case si:return{byteLength:4,components:1};case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ux(i,e,t,n,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return m?new OffscreenCanvas(w,x):ia("canvas")}function v(w,x,D){let H=1;const ie=te(w);if((ie.width>D||ie.height>D)&&(H=D/Math.max(ie.width,ie.height)),H<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const re=Math.floor(H*ie.width),Ue=Math.floor(H*ie.height);h===void 0&&(h=g(re,Ue));const Ie=x?g(re,Ue):h;return Ie.width=re,Ie.height=Ue,Ie.getContext("2d").drawImage(w,0,0,re,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+re+"x"+Ue+")."),Ie}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),w;return w}function p(w){return w.generateMipmaps}function d(w){i.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,x,D,H,ie=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let re=x;if(x===i.RED&&(D===i.FLOAT&&(re=i.R32F),D===i.HALF_FLOAT&&(re=i.R16F),D===i.UNSIGNED_BYTE&&(re=i.R8)),x===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(re=i.R8UI),D===i.UNSIGNED_SHORT&&(re=i.R16UI),D===i.UNSIGNED_INT&&(re=i.R32UI),D===i.BYTE&&(re=i.R8I),D===i.SHORT&&(re=i.R16I),D===i.INT&&(re=i.R32I)),x===i.RG&&(D===i.FLOAT&&(re=i.RG32F),D===i.HALF_FLOAT&&(re=i.RG16F),D===i.UNSIGNED_BYTE&&(re=i.RG8)),x===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(re=i.RG8UI),D===i.UNSIGNED_SHORT&&(re=i.RG16UI),D===i.UNSIGNED_INT&&(re=i.RG32UI),D===i.BYTE&&(re=i.RG8I),D===i.SHORT&&(re=i.RG16I),D===i.INT&&(re=i.RG32I)),x===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(re=i.RGB8UI),D===i.UNSIGNED_SHORT&&(re=i.RGB16UI),D===i.UNSIGNED_INT&&(re=i.RGB32UI),D===i.BYTE&&(re=i.RGB8I),D===i.SHORT&&(re=i.RGB16I),D===i.INT&&(re=i.RGB32I)),x===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),D===i.UNSIGNED_INT&&(re=i.RGBA32UI),D===i.BYTE&&(re=i.RGBA8I),D===i.SHORT&&(re=i.RGBA16I),D===i.INT&&(re=i.RGBA32I)),x===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),x===i.RGBA){const Ue=ie?aa:mt.getTransfer(H);D===i.FLOAT&&(re=i.RGBA32F),D===i.HALF_FLOAT&&(re=i.RGBA16F),D===i.UNSIGNED_BYTE&&(re=Ue===St?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(w,x){let D;return w?x===null||x===As||x===co?D=i.DEPTH24_STENCIL8:x===si?D=i.DEPTH32F_STENCIL8:x===Ko&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===As||x===co?D=i.DEPTH_COMPONENT24:x===si?D=i.DEPTH_COMPONENT32F:x===Ko&&(D=i.DEPTH_COMPONENT16),D}function I(w,x){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==Fn&&w.minFilter!==fi?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function T(w){const x=w.target;x.removeEventListener("dispose",T),R(x),x.isVideoTexture&&u.delete(x)}function C(w){const x=w.target;x.removeEventListener("dispose",C),S(x)}function R(w){const x=n.get(w);if(x.__webglInit===void 0)return;const D=w.source,H=f.get(D);if(H){const ie=H[x.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(w),Object.keys(H).length===0&&f.delete(D)}n.remove(w)}function M(w){const x=n.get(w);i.deleteTexture(x.__webglTexture);const D=w.source,H=f.get(D);delete H[x.__cacheKey],r.memory.textures--}function S(w){const x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(x.__webglFramebuffer[H]))for(let ie=0;ie<x.__webglFramebuffer[H].length;ie++)i.deleteFramebuffer(x.__webglFramebuffer[H][ie]);else i.deleteFramebuffer(x.__webglFramebuffer[H]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[H])}else{if(Array.isArray(x.__webglFramebuffer))for(let H=0;H<x.__webglFramebuffer.length;H++)i.deleteFramebuffer(x.__webglFramebuffer[H]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let H=0;H<x.__webglColorRenderbuffer.length;H++)x.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[H]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const D=w.textures;for(let H=0,ie=D.length;H<ie;H++){const re=n.get(D[H]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),r.memory.textures--),n.remove(D[H])}n.remove(w)}let E=0;function W(){E=0}function k(){const w=E;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),E+=1,w}function z(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function se(w,x){const D=n.get(w);if(w.isVideoTexture&&q(w),w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){const H=w.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(D,w,x);return}}t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+x)}function Z(w,x){const D=n.get(w);if(w.version>0&&D.__version!==w.version){ce(D,w,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+x)}function ue(w,x){const D=n.get(w);if(w.version>0&&D.__version!==w.version){ce(D,w,x);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+x)}function Q(w,x){const D=n.get(w);if(w.version>0&&D.__version!==w.version){Se(D,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+x)}const _e={[Kt]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},be={[Fn]:i.NEAREST,[Nf]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[fi]:i.LINEAR,[ba]:i.LINEAR_MIPMAP_NEAREST,[bs]:i.LINEAR_MIPMAP_LINEAR},he={[Bf]:i.NEVER,[Xf]:i.ALWAYS,[kf]:i.LESS,[sd]:i.LEQUAL,[Vf]:i.EQUAL,[Wf]:i.GEQUAL,[Gf]:i.GREATER,[Hf]:i.NOTEQUAL};function U(w,x){if(x.type===si&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===fi||x.magFilter===ba||x.magFilter===xr||x.magFilter===bs||x.minFilter===fi||x.minFilter===ba||x.minFilter===xr||x.minFilter===bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,_e[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,_e[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,_e[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,be[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,be[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,he[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Fn||x.minFilter!==xr&&x.minFilter!==bs||x.type===si&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Fe(w,x){let D=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",T));const H=x.source;let ie=f.get(H);ie===void 0&&(ie={},f.set(H,ie));const re=z(x);if(re!==w.__cacheKey){ie[re]===void 0&&(ie[re]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,D=!0),ie[re].usedTimes++;const Ue=ie[w.__cacheKey];Ue!==void 0&&(ie[w.__cacheKey].usedTimes--,Ue.usedTimes===0&&M(x)),w.__cacheKey=re,w.__webglTexture=ie[re].texture}return D}function ce(w,x,D){let H=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(H=i.TEXTURE_3D);const ie=Fe(w,x),re=x.source;t.bindTexture(H,w.__webglTexture,i.TEXTURE0+D);const Ue=n.get(re);if(re.version!==Ue.__version||ie===!0){t.activeTexture(i.TEXTURE0+D);const Ie=mt.getPrimaries(mt.workingColorSpace),X=x.colorSpace===es?null:mt.getPrimaries(x.colorSpace),me=x.colorSpace===es||Ie===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let j=v(x.image,!1,s.maxTextureSize);j=pe(x,j);const ge=o.convert(x.format,x.colorSpace),Te=o.convert(x.type);let le=y(x.internalFormat,ge,Te,x.colorSpace,x.isVideoTexture);U(H,x);let G;const ze=x.mipmaps,De=x.isVideoTexture!==!0,Je=Ue.__version===void 0||ie===!0,O=re.dataReady,we=I(x,j);if(x.isDepthTexture)le=_(x.format===uo,x.type),Je&&(De?t.texStorage2D(i.TEXTURE_2D,1,le,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,le,j.width,j.height,0,ge,Te,null));else if(x.isDataTexture)if(ze.length>0){De&&Je&&t.texStorage2D(i.TEXTURE_2D,we,le,ze[0].width,ze[0].height);for(let $=0,xe=ze.length;$<xe;$++)G=ze[$],De?O&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,G.width,G.height,ge,Te,G.data):t.texImage2D(i.TEXTURE_2D,$,le,G.width,G.height,0,ge,Te,G.data);x.generateMipmaps=!1}else De?(Je&&t.texStorage2D(i.TEXTURE_2D,we,le,j.width,j.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,j.width,j.height,ge,Te,j.data)):t.texImage2D(i.TEXTURE_2D,0,le,j.width,j.height,0,ge,Te,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){De&&Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,le,ze[0].width,ze[0].height,j.depth);for(let $=0,xe=ze.length;$<xe;$++)if(G=ze[$],x.format!==Hn)if(ge!==null)if(De){if(O)if(x.layerUpdates.size>0){const Pe=Ju(G.width,G.height,x.format,x.type);for(const Ne of x.layerUpdates){const Ke=G.data.subarray(Ne*Pe/G.data.BYTES_PER_ELEMENT,(Ne+1)*Pe/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Ne,G.width,G.height,1,ge,Ke)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,G.width,G.height,j.depth,ge,G.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,le,G.width,G.height,j.depth,0,G.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,G.width,G.height,j.depth,ge,Te,G.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,le,G.width,G.height,j.depth,0,ge,Te,G.data)}else{De&&Je&&t.texStorage2D(i.TEXTURE_2D,we,le,ze[0].width,ze[0].height);for(let $=0,xe=ze.length;$<xe;$++)G=ze[$],x.format!==Hn?ge!==null?De?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,G.width,G.height,ge,G.data):t.compressedTexImage2D(i.TEXTURE_2D,$,le,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?O&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,G.width,G.height,ge,Te,G.data):t.texImage2D(i.TEXTURE_2D,$,le,G.width,G.height,0,ge,Te,G.data)}else if(x.isDataArrayTexture)if(De){if(Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,le,j.width,j.height,j.depth),O)if(x.layerUpdates.size>0){const $=Ju(j.width,j.height,x.format,x.type);for(const xe of x.layerUpdates){const Pe=j.data.subarray(xe*$/j.data.BYTES_PER_ELEMENT,(xe+1)*$/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,j.width,j.height,1,ge,Te,Pe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ge,Te,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,j.width,j.height,j.depth,0,ge,Te,j.data);else if(x.isData3DTexture)De?(Je&&t.texStorage3D(i.TEXTURE_3D,we,le,j.width,j.height,j.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ge,Te,j.data)):t.texImage3D(i.TEXTURE_3D,0,le,j.width,j.height,j.depth,0,ge,Te,j.data);else if(x.isFramebufferTexture){if(Je)if(De)t.texStorage2D(i.TEXTURE_2D,we,le,j.width,j.height);else{let $=j.width,xe=j.height;for(let Pe=0;Pe<we;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,le,$,xe,0,ge,Te,null),$>>=1,xe>>=1}}else if(ze.length>0){if(De&&Je){const $=te(ze[0]);t.texStorage2D(i.TEXTURE_2D,we,le,$.width,$.height)}for(let $=0,xe=ze.length;$<xe;$++)G=ze[$],De?O&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ge,Te,G):t.texImage2D(i.TEXTURE_2D,$,le,ge,Te,G);x.generateMipmaps=!1}else if(De){if(Je){const $=te(j);t.texStorage2D(i.TEXTURE_2D,we,le,$.width,$.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Te,j)}else t.texImage2D(i.TEXTURE_2D,0,le,ge,Te,j);p(x)&&d(H),Ue.__version=re.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Se(w,x,D){if(x.image.length!==6)return;const H=Fe(w,x),ie=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+D);const re=n.get(ie);if(ie.version!==re.__version||H===!0){t.activeTexture(i.TEXTURE0+D);const Ue=mt.getPrimaries(mt.workingColorSpace),Ie=x.colorSpace===es?null:mt.getPrimaries(x.colorSpace),X=x.colorSpace===es||Ue===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const me=x.isCompressedTexture||x.image[0].isCompressedTexture,j=x.image[0]&&x.image[0].isDataTexture,ge=[];for(let xe=0;xe<6;xe++)!me&&!j?ge[xe]=v(x.image[xe],!0,s.maxCubemapSize):ge[xe]=j?x.image[xe].image:x.image[xe],ge[xe]=pe(x,ge[xe]);const Te=ge[0],le=o.convert(x.format,x.colorSpace),G=o.convert(x.type),ze=y(x.internalFormat,le,G,x.colorSpace),De=x.isVideoTexture!==!0,Je=re.__version===void 0||H===!0,O=ie.dataReady;let we=I(x,Te);U(i.TEXTURE_CUBE_MAP,x);let $;if(me){De&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,ze,Te.width,Te.height);for(let xe=0;xe<6;xe++){$=ge[xe].mipmaps;for(let Pe=0;Pe<$.length;Pe++){const Ne=$[Pe];x.format!==Hn?le!==null?De?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,0,0,Ne.width,Ne.height,le,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,ze,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,0,0,Ne.width,Ne.height,le,G,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,ze,Ne.width,Ne.height,0,le,G,Ne.data)}}}else{if($=x.mipmaps,De&&Je){$.length>0&&we++;const xe=te(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,ze,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(j){De?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ge[xe].width,ge[xe].height,le,G,ge[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ze,ge[xe].width,ge[xe].height,0,le,G,ge[xe].data);for(let Pe=0;Pe<$.length;Pe++){const Ke=$[Pe].image[xe].image;De?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,0,0,Ke.width,Ke.height,le,G,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,ze,Ke.width,Ke.height,0,le,G,Ke.data)}}else{De?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,le,G,ge[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ze,le,G,ge[xe]);for(let Pe=0;Pe<$.length;Pe++){const Ne=$[Pe];De?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,0,0,le,G,Ne.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,ze,le,G,Ne.image[xe])}}}p(x)&&d(i.TEXTURE_CUBE_MAP),re.__version=ie.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ye(w,x,D,H,ie,re){const Ue=o.convert(D.format,D.colorSpace),Ie=o.convert(D.type),X=y(D.internalFormat,Ue,Ie,D.colorSpace),me=n.get(x),j=n.get(D);if(j.__renderTarget=x,!me.__hasExternalTextures){const ge=Math.max(1,x.width>>re),Te=Math.max(1,x.height>>re);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,re,X,ge,Te,x.depth,0,Ue,Ie,null):t.texImage2D(ie,re,X,ge,Te,0,Ue,Ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),K(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,ie,j.__webglTexture,0,P(x)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,ie,j.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(w,x,D){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){const H=x.depthTexture,ie=H&&H.isDepthTexture?H.type:null,re=_(x.stencilBuffer,ie),Ue=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=P(x);K(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,re,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,re,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,re,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,w)}else{const H=x.textures;for(let ie=0;ie<H.length;ie++){const re=H[ie],Ue=o.convert(re.format,re.colorSpace),Ie=o.convert(re.type),X=y(re.internalFormat,Ue,Ie,re.colorSpace),me=P(x);D&&K(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,X,x.width,x.height):K(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,X,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,X,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=n.get(x.depthTexture);H.__renderTarget=x,(!H.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),se(x.depthTexture,0);const ie=H.__webglTexture,re=P(x);if(x.depthTexture.format===so)K(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(x.depthTexture.format===uo)K(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function ee(w){const x=n.get(w),D=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const H=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),H){const ie=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,H.removeEventListener("dispose",ie)};H.addEventListener("dispose",ie),x.__depthDisposeCallback=ie}x.__boundDepthTexture=H}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");Ve(x.__webglFramebuffer,w)}else if(D){x.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[H]),x.__webglDepthbuffer[H]===void 0)x.__webglDepthbuffer[H]=i.createRenderbuffer(),Ce(x.__webglDepthbuffer[H],w,!1);else{const ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=x.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,re)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ce(x.__webglDepthbuffer,w,!1);else{const H=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(w,x,D){const H=n.get(w);x!==void 0&&ye(H.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&ee(w)}function Oe(w){const x=w.texture,D=n.get(w),H=n.get(x);w.addEventListener("dispose",C);const ie=w.textures,re=w.isWebGLCubeRenderTarget===!0,Ue=ie.length>1;if(Ue||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=x.version,r.memory.textures++),re){D.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[Ie]=[];for(let X=0;X<x.mipmaps.length;X++)D.__webglFramebuffer[Ie][X]=i.createFramebuffer()}else D.__webglFramebuffer[Ie]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let Ie=0;Ie<x.mipmaps.length;Ie++)D.__webglFramebuffer[Ie]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let Ie=0,X=ie.length;Ie<X;Ie++){const me=n.get(ie[Ie]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),r.memory.textures++)}if(w.samples>0&&K(w)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let Ie=0;Ie<ie.length;Ie++){const X=ie[Ie];D.__webglColorRenderbuffer[Ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[Ie]);const me=o.convert(X.format,X.colorSpace),j=o.convert(X.type),ge=y(X.internalFormat,me,j,X.colorSpace,w.isXRRenderTarget===!0),Te=P(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,ge,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,D.__webglColorRenderbuffer[Ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(D.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),U(i.TEXTURE_CUBE_MAP,x);for(let Ie=0;Ie<6;Ie++)if(x.mipmaps&&x.mipmaps.length>0)for(let X=0;X<x.mipmaps.length;X++)ye(D.__webglFramebuffer[Ie][X],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,X);else ye(D.__webglFramebuffer[Ie],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);p(x)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Ie=0,X=ie.length;Ie<X;Ie++){const me=ie[Ie],j=n.get(me);t.bindTexture(i.TEXTURE_2D,j.__webglTexture),U(i.TEXTURE_2D,me),ye(D.__webglFramebuffer,w,me,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,0),p(me)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let Ie=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Ie=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,H.__webglTexture),U(Ie,x),x.mipmaps&&x.mipmaps.length>0)for(let X=0;X<x.mipmaps.length;X++)ye(D.__webglFramebuffer[X],w,x,i.COLOR_ATTACHMENT0,Ie,X);else ye(D.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,Ie,0);p(x)&&d(Ie),t.unbindTexture()}w.depthBuffer&&ee(w)}function ne(w){const x=w.textures;for(let D=0,H=x.length;D<H;D++){const ie=x[D];if(p(ie)){const re=b(w),Ue=n.get(ie).__webglTexture;t.bindTexture(re,Ue),d(re),t.unbindTexture()}}}const de=[],L=[];function V(w){if(w.samples>0){if(K(w)===!1){const x=w.textures,D=w.width,H=w.height;let ie=i.COLOR_BUFFER_BIT;const re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(w),Ie=x.length>1;if(Ie)for(let X=0;X<x.length;X++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let X=0;X<x.length;X++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),Ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[X]);const me=n.get(x[X]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,D,H,0,0,D,H,ie,i.NEAREST),l===!0&&(de.length=0,L.length=0,de.push(i.COLOR_ATTACHMENT0+X),w.depthBuffer&&w.resolveDepthBuffer===!1&&(de.push(re),L.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ie)for(let X=0;X<x.length;X++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[X]);const me=n.get(x[X]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function P(w){return Math.min(s.maxSamples,w.samples)}function K(w){const x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function q(w){const x=r.render.frame;u.get(w)!==x&&(u.set(w,x),w.update())}function pe(w,x){const D=w.colorSpace,H=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||D!==mo&&D!==es&&(mt.getTransfer(D)===St?(H!==Hn||ie!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),x}function te(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=W,this.setTexture2D=se,this.setTexture2DArray=Z,this.setTexture3D=ue,this.setTextureCube=Q,this.rebindTextures=ve,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=K}function hx(i,e){function t(n,s=es){let o;const r=mt.getTransfer(s);if(n===Bi)return i.UNSIGNED_BYTE;if(n===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.BYTE;if(n===$h)return i.SHORT;if(n===Ko)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===As)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===er)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===jh)return i.RGB;if(n===Hn)return i.RGBA;if(n===Qh)return i.LUMINANCE;if(n===ed)return i.LUMINANCE_ALPHA;if(n===so)return i.DEPTH_COMPONENT;if(n===uo)return i.DEPTH_STENCIL;if(n===cc)return i.RED;if(n===uc)return i.RED_INTEGER;if(n===td)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===$r||n===Kr||n===Jr||n===jr)if(r===St)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===$r)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===$r)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===El||n===Cl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Tl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Pl||n===Ll)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Rl||n===Pl)return r===St?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ll)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Il||n===Dl||n===Ul||n===Nl||n===Fl||n===Ol||n===zl||n===Bl||n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Il)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qr||n===ql||n===Yl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===Qr)return r===St?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nd||n===Zl||n===$l||n===Kl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Qr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$l)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===co?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class dx extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Rt extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fx={type:"move"};class Ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),d=this._getHandJoint(c,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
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

}`;class gx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new pn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Vt({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vx extends go{constructor(e,t){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,g=null;const v=new gx,p=t.getContextAttributes();let d=null,b=null;const y=[],_=[],I=new Xe;let T=null;const C=new An;C.viewport=new gt;const R=new An;R.viewport=new gt;const M=[C,R],S=new dx;let E=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Se=y[ce];return Se===void 0&&(Se=new Ka,y[ce]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(ce){let Se=y[ce];return Se===void 0&&(Se=new Ka,y[ce]=Se),Se.getGripSpace()},this.getHand=function(ce){let Se=y[ce];return Se===void 0&&(Se=new Ka,y[ce]=Se),Se.getHandSpace()};function k(ce){const Se=_.indexOf(ce.inputSource);if(Se===-1)return;const ye=y[Se];ye!==void 0&&(ye.update(ce.inputSource,ce.frame,c||r),ye.dispatchEvent({type:ce.type,data:ce.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",se);for(let ce=0;ce<y.length;ce++){const Se=_[ce];Se!==null&&(_[ce]=null,y[ce].disconnect(Se))}E=null,W=null,v.reset(),e.setRenderTarget(d),m=null,f=null,h=null,s=null,b=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){o=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",se),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){const Se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Es(m.framebufferWidth,m.framebufferHeight,{format:Hn,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let Se=null,ye=null,Ce=null;p.depth&&(Ce=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=p.stencil?uo:so,ye=p.stencil?co:As);const Ve={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:o};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Es(f.textureWidth,f.textureHeight,{format:Hn,type:Bi,depthTexture:new gd(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function se(ce){for(let Se=0;Se<ce.removed.length;Se++){const ye=ce.removed[Se],Ce=_.indexOf(ye);Ce>=0&&(_[Ce]=null,y[Ce].disconnect(ye))}for(let Se=0;Se<ce.added.length;Se++){const ye=ce.added[Se];let Ce=_.indexOf(ye);if(Ce===-1){for(let ee=0;ee<y.length;ee++)if(ee>=_.length){_.push(ye),Ce=ee;break}else if(_[ee]===null){_[ee]=ye,Ce=ee;break}if(Ce===-1)break}const Ve=y[Ce];Ve&&Ve.connect(ye)}}const Z=new F,ue=new F;function Q(ce,Se,ye){Z.setFromMatrixPosition(Se.matrixWorld),ue.setFromMatrixPosition(ye.matrixWorld);const Ce=Z.distanceTo(ue),Ve=Se.projectionMatrix.elements,ee=ye.projectionMatrix.elements,ve=Ve[14]/(Ve[10]-1),Oe=Ve[14]/(Ve[10]+1),ne=(Ve[9]+1)/Ve[5],de=(Ve[9]-1)/Ve[5],L=(Ve[8]-1)/Ve[0],V=(ee[8]+1)/ee[0],P=ve*L,K=ve*V,q=Ce/(-L+V),pe=q*-L;if(Se.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(pe),ce.translateZ(q),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),Ve[10]===-1)ce.projectionMatrix.copy(Se.projectionMatrix),ce.projectionMatrixInverse.copy(Se.projectionMatrixInverse);else{const te=ve+q,w=Oe+q,x=P-pe,D=K+(Ce-pe),H=ne*Oe/w*te,ie=de*Oe/w*te;ce.projectionMatrix.makePerspective(x,D,H,ie,te,w),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function _e(ce,Se){Se===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Se.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let Se=ce.near,ye=ce.far;v.texture!==null&&(v.depthNear>0&&(Se=v.depthNear),v.depthFar>0&&(ye=v.depthFar)),S.near=R.near=C.near=Se,S.far=R.far=C.far=ye,(E!==S.near||W!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,W=S.far),C.layers.mask=ce.layers.mask|2,R.layers.mask=ce.layers.mask|4,S.layers.mask=C.layers.mask|R.layers.mask;const Ce=ce.parent,Ve=S.cameras;_e(S,Ce);for(let ee=0;ee<Ve.length;ee++)_e(Ve[ee],Ce);Ve.length===2?Q(S,C,R):S.projectionMatrix.copy(C.projectionMatrix),be(ce,S,Ce)};function be(ce,Se,ye){ye===null?ce.matrix.copy(Se.matrixWorld):(ce.matrix.copy(ye.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Se.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Se.projectionMatrix),ce.projectionMatrixInverse.copy(Se.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=ho*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(ce){l=ce,f!==null&&(f.fixedFoveation=ce),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ce)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let he=null;function U(ce,Se){if(u=Se.getViewerPose(c||r),g=Se,u!==null){const ye=u.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let Ce=!1;ye.length!==S.cameras.length&&(S.cameras.length=0,Ce=!0);for(let ee=0;ee<ye.length;ee++){const ve=ye[ee];let Oe=null;if(m!==null)Oe=m.getViewport(ve);else{const de=h.getViewSubImage(f,ve);Oe=de.viewport,ee===0&&(e.setRenderTargetTextures(b,de.colorTexture,f.ignoreDepthValues?void 0:de.depthStencilTexture),e.setRenderTarget(b))}let ne=M[ee];ne===void 0&&(ne=new An,ne.layers.enable(ee),ne.viewport=new gt,M[ee]=ne),ne.matrix.fromArray(ve.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ve.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),ee===0&&(S.matrix.copy(ne.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ce===!0&&S.cameras.push(ne)}const Ve=s.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")){const ee=h.getDepthInformation(ye[0]);ee&&ee.isValid&&ee.texture&&v.init(e,ee,s.renderState)}}for(let ye=0;ye<y.length;ye++){const Ce=_[ye],Ve=y[ye];Ce!==null&&Ve!==void 0&&Ve.update(Ce,Se,c||r)}he&&he(ce,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),g=null}const Fe=new pd;Fe.setAnimationLoop(U),this.setAnimationLoop=function(ce){he=ce},this.dispose=function(){}}}const vs=new Cn,xx=new rt;function _x(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,hd(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,b,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(p,d):d.isMeshToonMaterial?(o(p,d),h(p,d)):d.isMeshPhongMaterial?(o(p,d),u(p,d)):d.isMeshStandardMaterial?(o(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,_)):d.isMeshMatcapMaterial?(o(p,d),g(p,d)):d.isMeshDepthMaterial?o(p,d):d.isMeshDistanceMaterial?(o(p,d),v(p,d)):d.isMeshNormalMaterial?o(p,d):d.isLineBasicMaterial?(r(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,b,y):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Mn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Mn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const b=e.get(d),y=b.envMap,_=b.envMapRotation;y&&(p.envMap.value=y,vs.copy(_),vs.x*=-1,vs.y*=-1,vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),p.envMapRotation.value.setFromMatrix4(xx.makeRotationFromEuler(vs)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function r(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,b,y){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*b,p.scale.value=y*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,b){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){const b=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yx(i,e,t,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const _=y.program;n.uniformBlockBinding(b,_)}function c(b,y){let _=s[b.id];_===void 0&&(g(b),_=u(b),s[b.id]=_,b.addEventListener("dispose",p));const I=y.program;n.updateUBOMapping(b,I);const T=e.render.frame;o[b.id]!==T&&(f(b),o[b.id]=T)}function u(b){const y=h();b.__bindingPointIndex=y;const _=i.createBuffer(),I=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function h(){for(let b=0;b<a;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const y=s[b.id],_=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,C=_.length;T<C;T++){const R=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,S=R.length;M<S;M++){const E=R[M];if(m(E,T,M,I)===!0){const W=E.__offset,k=Array.isArray(E.value)?E.value:[E.value];let z=0;for(let se=0;se<k.length;se++){const Z=k[se],ue=v(Z);typeof Z=="number"||typeof Z=="boolean"?(E.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,W+z,E.__data)):Z.isMatrix3?(E.__data[0]=Z.elements[0],E.__data[1]=Z.elements[1],E.__data[2]=Z.elements[2],E.__data[3]=0,E.__data[4]=Z.elements[3],E.__data[5]=Z.elements[4],E.__data[6]=Z.elements[5],E.__data[7]=0,E.__data[8]=Z.elements[6],E.__data[9]=Z.elements[7],E.__data[10]=Z.elements[8],E.__data[11]=0):(Z.toArray(E.__data,z),z+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,y,_,I){const T=b.value,C=y+"_"+_;if(I[C]===void 0)return typeof T=="number"||typeof T=="boolean"?I[C]=T:I[C]=T.clone(),!0;{const R=I[C];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return I[C]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(b){const y=b.uniforms;let _=0;const I=16;for(let C=0,R=y.length;C<R;C++){const M=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,E=M.length;S<E;S++){const W=M[S],k=Array.isArray(W.value)?W.value:[W.value];for(let z=0,se=k.length;z<se;z++){const Z=k[z],ue=v(Z),Q=_%I,_e=Q%ue.boundary,be=Q+_e;_+=_e,be!==0&&I-be<ue.storage&&(_+=I-be),W.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=_,_+=ue.storage}}}const T=_%I;return T>0&&(_+=I-T),b.__size=_,b.__cache={},this}function v(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function p(b){const y=b.target;y.removeEventListener("dispose",p);const _=r.indexOf(y.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete o[y.id]}function d(){for(const b in s)i.deleteBuffer(s[b]);r=[],s={},o={}}return{bind:l,update:c,dispose:d}}class Mx{constructor(e={}){const{canvas:t=cp(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,d=null;const b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=ns,this.toneMappingExposure=1;const _=this;let I=!1,T=0,C=0,R=null,M=-1,S=null;const E=new gt,W=new gt;let k=null;const z=new We(0);let se=0,Z=t.width,ue=t.height,Q=1,_e=null,be=null;const he=new gt(0,0,Z,ue),U=new gt(0,0,Z,ue);let Fe=!1;const ce=new gc;let Se=!1,ye=!1;const Ce=new rt,Ve=new rt,ee=new F,ve=new gt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function de(){return R===null?Q:1}let L=n;function V(A,J){return t.getContext(A,J)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oc}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),L===null){const J="webgl2";if(L=V(J,A),L===null)throw V(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let P,K,q,pe,te,w,x,D,H,ie,re,Ue,Ie,X,me,j,ge,Te,le,G,ze,De,Je,O;function we(){P=new Ag(L),P.init(),De=new hx(L,P),K=new yg(L,P,e,De),q=new lx(L,P),K.reverseDepthBuffer&&f&&q.buffers.depth.setReversed(!0),pe=new Rg(L),te=new Yv,w=new ux(L,P,q,te,K,De,pe),x=new Sg(_),D=new Tg(_),H=new Fp(L),Je=new xg(L,H),ie=new Eg(L,H,pe,Je),re=new Lg(L,ie,H,pe),le=new Pg(L,K,w),j=new Mg(te),Ue=new qv(_,x,D,P,K,Je,j),Ie=new _x(_,te),X=new $v,me=new tx(P),Te=new vg(_,x,D,q,re,m,l),ge=new rx(_,re,K),O=new yx(L,pe,K,q),G=new _g(L,P,pe),ze=new Cg(L,P,pe),pe.programs=Ue.programs,_.capabilities=K,_.extensions=P,_.properties=te,_.renderLists=X,_.shadowMap=ge,_.state=q,_.info=pe}we();const $=new vx(_,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=P.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=P.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A!==void 0&&(Q=A,this.setSize(Z,ue,!1))},this.getSize=function(A){return A.set(Z,ue)},this.setSize=function(A,J,fe=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=A,ue=J,t.width=Math.floor(A*Q),t.height=Math.floor(J*Q),fe===!0&&(t.style.width=A+"px",t.style.height=J+"px"),this.setViewport(0,0,A,J)},this.getDrawingBufferSize=function(A){return A.set(Z*Q,ue*Q).floor()},this.setDrawingBufferSize=function(A,J,fe){Z=A,ue=J,Q=fe,t.width=Math.floor(A*fe),t.height=Math.floor(J*fe),this.setViewport(0,0,A,J)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(he)},this.setViewport=function(A,J,fe,oe){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,J,fe,oe),q.viewport(E.copy(he).multiplyScalar(Q).round())},this.getScissor=function(A){return A.copy(U)},this.setScissor=function(A,J,fe,oe){A.isVector4?U.set(A.x,A.y,A.z,A.w):U.set(A,J,fe,oe),q.scissor(W.copy(U).multiplyScalar(Q).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(A){q.setScissorTest(Fe=A)},this.setOpaqueSort=function(A){_e=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(A=!0,J=!0,fe=!0){let oe=0;if(A){let Y=!1;if(R!==null){const Re=R.texture.format;Y=Re===dc||Re===hc||Re===uc}if(Y){const Re=R.texture.type,Me=Re===Bi||Re===As||Re===Ko||Re===co||Re===ac||Re===lc,Le=Te.getClearColor(),Ee=Te.getClearAlpha(),He=Le.r,st=Le.g,Ze=Le.b;Me?(g[0]=He,g[1]=st,g[2]=Ze,g[3]=Ee,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=He,v[1]=st,v[2]=Ze,v[3]=Ee,L.clearBufferiv(L.COLOR,0,v))}else oe|=L.COLOR_BUFFER_BIT}J&&(oe|=L.DEPTH_BUFFER_BIT),fe&&(oe|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),X.dispose(),me.dispose(),te.dispose(),x.dispose(),D.dispose(),re.dispose(),Je.dispose(),O.dispose(),Ue.dispose(),$.dispose(),$.removeEventListener("sessionstart",On),$.removeEventListener("sessionend",Qt),on.stop()};function xe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const A=pe.autoReset,J=ge.enabled,fe=ge.autoUpdate,oe=ge.needsUpdate,Y=ge.type;we(),pe.autoReset=A,ge.enabled=J,ge.autoUpdate=fe,ge.needsUpdate=oe,ge.type=Y}function Ne(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ke(A){const J=A.target;J.removeEventListener("dispose",Ke),it(J)}function it(A){wt(A),te.remove(A)}function wt(A){const J=te.get(A).programs;J!==void 0&&(J.forEach(function(fe){Ue.releaseProgram(fe)}),A.isShaderMaterial&&Ue.releaseShaderCache(A))}this.renderBufferDirect=function(A,J,fe,oe,Y,Re){J===null&&(J=Oe);const Me=Y.isMesh&&Y.matrixWorld.determinant()<0,Le=gn(A,J,fe,oe,Y);q.setMaterial(oe,Me);let Ee=fe.index,He=1;if(oe.wireframe===!0){if(Ee=ie.getWireframeAttribute(fe),Ee===void 0)return;He=2}const st=fe.drawRange,Ze=fe.attributes.position;let ht=st.start*He,_t=(st.start+st.count)*He;Re!==null&&(ht=Math.max(ht,Re.start*He),_t=Math.min(_t,(Re.start+Re.count)*He)),Ee!==null?(ht=Math.max(ht,0),_t=Math.min(_t,Ee.count)):Ze!=null&&(ht=Math.max(ht,0),_t=Math.min(_t,Ze.count));const yt=_t-ht;if(yt<0||yt===1/0)return;Je.setup(Y,oe,Le,fe,Ee);let cn,dt=G;if(Ee!==null&&(cn=H.get(Ee),dt=ze,dt.setIndex(cn)),Y.isMesh)oe.wireframe===!0?(q.setLineWidth(oe.wireframeLinewidth*de()),dt.setMode(L.LINES)):dt.setMode(L.TRIANGLES);else if(Y.isLine){let Qe=oe.linewidth;Qe===void 0&&(Qe=1),q.setLineWidth(Qe*de()),Y.isLineSegments?dt.setMode(L.LINES):Y.isLineLoop?dt.setMode(L.LINE_LOOP):dt.setMode(L.LINE_STRIP)}else Y.isPoints?dt.setMode(L.POINTS):Y.isSprite&&dt.setMode(L.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)dt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(P.get("WEBGL_multi_draw"))dt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Qe=Y._multiDrawStarts,Xn=Y._multiDrawCounts,ft=Y._multiDrawCount,Pn=Ee?H.get(Ee).bytesPerElement:1,Hi=te.get(oe).currentProgram.getUniforms();for(let an=0;an<ft;an++)Hi.setValue(L,"_gl_DrawID",an),dt.render(Qe[an]/Pn,Xn[an])}else if(Y.isInstancedMesh)dt.renderInstances(ht,yt,Y.count);else if(fe.isInstancedBufferGeometry){const Qe=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Xn=Math.min(fe.instanceCount,Qe);dt.renderInstances(ht,yt,Xn)}else dt.render(ht,yt)};function at(A,J,fe){A.transparent===!0&&A.side===qt&&A.forceSinglePass===!1?(A.side=Mn,A.needsUpdate=!0,Wn(A,J,fe),A.side=pi,A.needsUpdate=!0,Wn(A,J,fe),A.side=qt):Wn(A,J,fe)}this.compile=function(A,J,fe=null){fe===null&&(fe=A),d=me.get(fe),d.init(J),y.push(d),fe.traverseVisible(function(Y){Y.isLight&&Y.layers.test(J.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),A!==fe&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(J.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights();const oe=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Re=Y.material;if(Re)if(Array.isArray(Re))for(let Me=0;Me<Re.length;Me++){const Le=Re[Me];at(Le,fe,Y),oe.add(Le)}else at(Re,fe,Y),oe.add(Re)}),y.pop(),d=null,oe},this.compileAsync=function(A,J,fe=null){const oe=this.compile(A,J,fe);return new Promise(Y=>{function Re(){if(oe.forEach(function(Me){te.get(Me).currentProgram.isReady()&&oe.delete(Me)}),oe.size===0){Y(A);return}setTimeout(Re,10)}P.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Ct=null;function Bt(A){Ct&&Ct(A)}function On(){on.stop()}function Qt(){on.start()}const on=new pd;on.setAnimationLoop(Bt),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(A){Ct=A,$.setAnimationLoop(A),A===null?on.stop():on.start()},$.addEventListener("sessionstart",On),$.addEventListener("sessionend",Qt),this.render=function(A,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(J),J=$.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,J,R),d=me.get(A,y.length),d.init(J),y.push(d),Ve.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ce.setFromProjectionMatrix(Ve),ye=this.localClippingEnabled,Se=j.init(this.clippingPlanes,ye),p=X.get(A,b.length),p.init(),b.push(p),$.enabled===!0&&$.isPresenting===!0){const Re=_.xr.getDepthSensingMesh();Re!==null&&Sn(Re,J,-1/0,_.sortObjects)}Sn(A,J,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(_e,be),ne=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ne&&Te.addToRenderList(p,A),this.info.render.frame++,Se===!0&&j.beginShadows();const fe=d.state.shadowsArray;ge.render(fe,A,J),Se===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=p.opaque,Y=p.transmissive;if(d.setupLights(),J.isArrayCamera){const Re=J.cameras;if(Y.length>0)for(let Me=0,Le=Re.length;Me<Le;Me++){const Ee=Re[Me];Tt(oe,Y,A,Ee)}ne&&Te.render(A);for(let Me=0,Le=Re.length;Me<Le;Me++){const Ee=Re[Me];rn(p,A,Ee,Ee.viewport)}}else Y.length>0&&Tt(oe,Y,A,J),ne&&Te.render(A),rn(p,A,J);R!==null&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,J),Je.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(d=y[y.length-1],Se===!0&&j.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Sn(A,J,fe,oe){if(A.visible===!1)return;if(A.layers.test(J.layers)){if(A.isGroup)fe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(J);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ce.intersectsSprite(A)){oe&&ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ve);const Me=re.update(A),Le=A.material;Le.visible&&p.push(A,Me,Le,fe,ve.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ce.intersectsObject(A))){const Me=re.update(A),Le=A.material;if(oe&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ve.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ve.copy(Me.boundingSphere.center)),ve.applyMatrix4(A.matrixWorld).applyMatrix4(Ve)),Array.isArray(Le)){const Ee=Me.groups;for(let He=0,st=Ee.length;He<st;He++){const Ze=Ee[He],ht=Le[Ze.materialIndex];ht&&ht.visible&&p.push(A,Me,ht,fe,ve.z,Ze)}}else Le.visible&&p.push(A,Me,Le,fe,ve.z,null)}}const Re=A.children;for(let Me=0,Le=Re.length;Me<Le;Me++)Sn(Re[Me],J,fe,oe)}function rn(A,J,fe,oe){const Y=A.opaque,Re=A.transmissive,Me=A.transparent;d.setupLightsView(fe),Se===!0&&j.setGlobalState(_.clippingPlanes,fe),oe&&q.viewport(E.copy(oe)),Y.length>0&&Rn(Y,J,fe),Re.length>0&&Rn(Re,J,fe),Me.length>0&&Rn(Me,J,fe),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Tt(A,J,fe,oe){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[oe.id]===void 0&&(d.state.transmissionRenderTarget[oe.id]=new Es(1,1,{generateMipmaps:!0,type:P.has("EXT_color_buffer_half_float")||P.has("EXT_color_buffer_float")?er:Bi,minFilter:bs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const Re=d.state.transmissionRenderTarget[oe.id],Me=oe.viewport||E;Re.setSize(Me.z,Me.w);const Le=_.getRenderTarget();_.setRenderTarget(Re),_.getClearColor(z),se=_.getClearAlpha(),se<1&&_.setClearColor(16777215,.5),_.clear(),ne&&Te.render(fe);const Ee=_.toneMapping;_.toneMapping=ns;const He=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),d.setupLightsView(oe),Se===!0&&j.setGlobalState(_.clippingPlanes,oe),Rn(A,fe,oe),w.updateMultisampleRenderTarget(Re),w.updateRenderTargetMipmap(Re),P.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Ze=0,ht=J.length;Ze<ht;Ze++){const _t=J[Ze],yt=_t.object,cn=_t.geometry,dt=_t.material,Qe=_t.group;if(dt.side===qt&&yt.layers.test(oe.layers)){const Xn=dt.side;dt.side=Mn,dt.needsUpdate=!0,zn(yt,fe,oe,cn,dt,Qe),dt.side=Xn,dt.needsUpdate=!0,st=!0}}st===!0&&(w.updateMultisampleRenderTarget(Re),w.updateRenderTargetMipmap(Re))}_.setRenderTarget(Le),_.setClearColor(z,se),He!==void 0&&(oe.viewport=He),_.toneMapping=Ee}function Rn(A,J,fe){const oe=J.isScene===!0?J.overrideMaterial:null;for(let Y=0,Re=A.length;Y<Re;Y++){const Me=A[Y],Le=Me.object,Ee=Me.geometry,He=oe===null?Me.material:oe,st=Me.group;Le.layers.test(fe.layers)&&zn(Le,J,fe,Ee,He,st)}}function zn(A,J,fe,oe,Y,Re){A.onBeforeRender(_,J,fe,oe,Y,Re),A.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(_,J,fe,oe,A,Re),Y.transparent===!0&&Y.side===qt&&Y.forceSinglePass===!1?(Y.side=Mn,Y.needsUpdate=!0,_.renderBufferDirect(fe,J,oe,Y,A,Re),Y.side=pi,Y.needsUpdate=!0,_.renderBufferDirect(fe,J,oe,Y,A,Re),Y.side=qt):_.renderBufferDirect(fe,J,oe,Y,A,Re),A.onAfterRender(_,J,fe,oe,Y,Re)}function Wn(A,J,fe){J.isScene!==!0&&(J=Oe);const oe=te.get(A),Y=d.state.lights,Re=d.state.shadowsArray,Me=Y.state.version,Le=Ue.getParameters(A,Y.state,Re,J,fe),Ee=Ue.getProgramCacheKey(Le);let He=oe.programs;oe.environment=A.isMeshStandardMaterial?J.environment:null,oe.fog=J.fog,oe.envMap=(A.isMeshStandardMaterial?D:x).get(A.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&A.envMap===null?J.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",Ke),He=new Map,oe.programs=He);let st=He.get(Ee);if(st!==void 0){if(oe.currentProgram===st&&oe.lightsStateVersion===Me)return en(A,Le),st}else Le.uniforms=Ue.getUniforms(A),A.onBeforeCompile(Le,_),st=Ue.acquireProgram(Le,Ee),He.set(Ee,st),oe.uniforms=Le.uniforms;const Ze=oe.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ze.clippingPlanes=j.uniform),en(A,Le),oe.needsLights=Ut(A),oe.lightsStateVersion=Me,oe.needsLights&&(Ze.ambientLightColor.value=Y.state.ambient,Ze.lightProbe.value=Y.state.probe,Ze.directionalLights.value=Y.state.directional,Ze.directionalLightShadows.value=Y.state.directionalShadow,Ze.spotLights.value=Y.state.spot,Ze.spotLightShadows.value=Y.state.spotShadow,Ze.rectAreaLights.value=Y.state.rectArea,Ze.ltc_1.value=Y.state.rectAreaLTC1,Ze.ltc_2.value=Y.state.rectAreaLTC2,Ze.pointLights.value=Y.state.point,Ze.pointLightShadows.value=Y.state.pointShadow,Ze.hemisphereLights.value=Y.state.hemi,Ze.directionalShadowMap.value=Y.state.directionalShadowMap,Ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ze.spotShadowMap.value=Y.state.spotShadowMap,Ze.spotLightMatrix.value=Y.state.spotLightMatrix,Ze.spotLightMap.value=Y.state.spotLightMap,Ze.pointShadowMap.value=Y.state.pointShadowMap,Ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),oe.currentProgram=st,oe.uniformsList=null,st}function ln(A){if(A.uniformsList===null){const J=A.currentProgram.getUniforms();A.uniformsList=ea.seqWithValue(J.seq,A.uniforms)}return A.uniformsList}function en(A,J){const fe=te.get(A);fe.outputColorSpace=J.outputColorSpace,fe.batching=J.batching,fe.batchingColor=J.batchingColor,fe.instancing=J.instancing,fe.instancingColor=J.instancingColor,fe.instancingMorph=J.instancingMorph,fe.skinning=J.skinning,fe.morphTargets=J.morphTargets,fe.morphNormals=J.morphNormals,fe.morphColors=J.morphColors,fe.morphTargetsCount=J.morphTargetsCount,fe.numClippingPlanes=J.numClippingPlanes,fe.numIntersection=J.numClipIntersection,fe.vertexAlphas=J.vertexAlphas,fe.vertexTangents=J.vertexTangents,fe.toneMapping=J.toneMapping}function gn(A,J,fe,oe,Y){J.isScene!==!0&&(J=Oe),w.resetTextureUnits();const Re=J.fog,Me=oe.isMeshStandardMaterial?J.environment:null,Le=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:mo,Ee=(oe.isMeshStandardMaterial?D:x).get(oe.envMap||Me),He=oe.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,st=!!fe.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ze=!!fe.morphAttributes.position,ht=!!fe.morphAttributes.normal,_t=!!fe.morphAttributes.color;let yt=ns;oe.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=_.toneMapping);const cn=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,dt=cn!==void 0?cn.length:0,Qe=te.get(oe),Xn=d.state.lights;if(Se===!0&&(ye===!0||A!==S)){const Nt=A===S&&oe.id===M;j.setState(oe,A,Nt)}let ft=!1;oe.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Xn.state.version||Qe.outputColorSpace!==Le||Y.isBatchedMesh&&Qe.batching===!1||!Y.isBatchedMesh&&Qe.batching===!0||Y.isBatchedMesh&&Qe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Qe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Qe.instancing===!1||!Y.isInstancedMesh&&Qe.instancing===!0||Y.isSkinnedMesh&&Qe.skinning===!1||!Y.isSkinnedMesh&&Qe.skinning===!0||Y.isInstancedMesh&&Qe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Qe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Qe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Qe.instancingMorph===!1&&Y.morphTexture!==null||Qe.envMap!==Ee||oe.fog===!0&&Qe.fog!==Re||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==j.numPlanes||Qe.numIntersection!==j.numIntersection)||Qe.vertexAlphas!==He||Qe.vertexTangents!==st||Qe.morphTargets!==Ze||Qe.morphNormals!==ht||Qe.morphColors!==_t||Qe.toneMapping!==yt||Qe.morphTargetsCount!==dt)&&(ft=!0):(ft=!0,Qe.__version=oe.version);let Pn=Qe.currentProgram;ft===!0&&(Pn=Wn(oe,J,Y));let Hi=!1,an=!1,un=!1;const At=Pn.getUniforms(),kn=Qe.uniforms;if(q.useProgram(Pn.program)&&(Hi=!0,an=!0,un=!0),oe.id!==M&&(M=oe.id,an=!0),Hi||S!==A){q.buffers.depth.getReversed()?(Ce.copy(A.projectionMatrix),hp(Ce),dp(Ce),At.setValue(L,"projectionMatrix",Ce)):At.setValue(L,"projectionMatrix",A.projectionMatrix),At.setValue(L,"viewMatrix",A.matrixWorldInverse);const qn=At.map.cameraPosition;qn!==void 0&&qn.setValue(L,ee.setFromMatrixPosition(A.matrixWorld)),K.logarithmicDepthBuffer&&At.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&At.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,an=!0,un=!0)}if(Y.isSkinnedMesh){At.setOptional(L,Y,"bindMatrix"),At.setOptional(L,Y,"bindMatrixInverse");const Nt=Y.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),At.setValue(L,"boneTexture",Nt.boneTexture,w))}Y.isBatchedMesh&&(At.setOptional(L,Y,"batchingTexture"),At.setValue(L,"batchingTexture",Y._matricesTexture,w),At.setOptional(L,Y,"batchingIdTexture"),At.setValue(L,"batchingIdTexture",Y._indirectTexture,w),At.setOptional(L,Y,"batchingColorTexture"),Y._colorsTexture!==null&&At.setValue(L,"batchingColorTexture",Y._colorsTexture,w));const _i=fe.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&le.update(Y,fe,Pn),(an||Qe.receiveShadow!==Y.receiveShadow)&&(Qe.receiveShadow=Y.receiveShadow,At.setValue(L,"receiveShadow",Y.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(kn.envMap.value=Ee,kn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&J.environment!==null&&(kn.envMapIntensity.value=J.environmentIntensity),an&&(At.setValue(L,"toneMappingExposure",_.toneMappingExposure),Qe.needsLights&&Bn(kn,un),Re&&oe.fog===!0&&Ie.refreshFogUniforms(kn,Re),Ie.refreshMaterialUniforms(kn,oe,Q,ue,d.state.transmissionRenderTarget[A.id]),ea.upload(L,ln(Qe),kn,w)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(ea.upload(L,ln(Qe),kn,w),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&At.setValue(L,"center",Y.center),At.setValue(L,"modelViewMatrix",Y.modelViewMatrix),At.setValue(L,"normalMatrix",Y.normalMatrix),At.setValue(L,"modelMatrix",Y.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const Nt=oe.uniformsGroups;for(let qn=0,Yn=Nt.length;qn<Yn;qn++){const rr=Nt[qn];O.update(rr,Pn),O.bind(rr,Pn)}}return Pn}function Bn(A,J){A.ambientLightColor.needsUpdate=J,A.lightProbe.needsUpdate=J,A.directionalLights.needsUpdate=J,A.directionalLightShadows.needsUpdate=J,A.pointLights.needsUpdate=J,A.pointLightShadows.needsUpdate=J,A.spotLights.needsUpdate=J,A.spotLightShadows.needsUpdate=J,A.rectAreaLights.needsUpdate=J,A.hemisphereLights.needsUpdate=J}function Ut(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,J,fe){te.get(A.texture).__webglTexture=J,te.get(A.depthTexture).__webglTexture=fe;const oe=te.get(A);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=fe===void 0,oe.__autoAllocateDepthBuffer||P.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,J){const fe=te.get(A);fe.__webglFramebuffer=J,fe.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(A,J=0,fe=0){R=A,T=J,C=fe;let oe=!0,Y=null,Re=!1,Me=!1;if(A){const Ee=te.get(A);if(Ee.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(L.FRAMEBUFFER,null),oe=!1;else if(Ee.__webglFramebuffer===void 0)w.setupRenderTarget(A);else if(Ee.__hasExternalTextures)w.rebindTextures(A,te.get(A.texture).__webglTexture,te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ze=A.depthTexture;if(Ee.__boundDepthTexture!==Ze){if(Ze!==null&&te.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(A)}}const He=A.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Me=!0);const st=te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(st[J])?Y=st[J][fe]:Y=st[J],Re=!0):A.samples>0&&w.useMultisampledRTT(A)===!1?Y=te.get(A).__webglMultisampledFramebuffer:Array.isArray(st)?Y=st[fe]:Y=st,E.copy(A.viewport),W.copy(A.scissor),k=A.scissorTest}else E.copy(he).multiplyScalar(Q).floor(),W.copy(U).multiplyScalar(Q).floor(),k=Fe;if(q.bindFramebuffer(L.FRAMEBUFFER,Y)&&oe&&q.drawBuffers(A,Y),q.viewport(E),q.scissor(W),q.setScissorTest(k),Re){const Ee=te.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee.__webglTexture,fe)}else if(Me){const Ee=te.get(A.texture),He=J||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.__webglTexture,fe||0,He)}M=-1},this.readRenderTargetPixels=function(A,J,fe,oe,Y,Re,Me){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Le=Le[Me]),Le){q.bindFramebuffer(L.FRAMEBUFFER,Le);try{const Ee=A.texture,He=Ee.format,st=Ee.type;if(!K.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=A.width-oe&&fe>=0&&fe<=A.height-Y&&L.readPixels(J,fe,oe,Y,De.convert(He),De.convert(st),Re)}finally{const Ee=R!==null?te.get(R).__webglFramebuffer:null;q.bindFramebuffer(L.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(A,J,fe,oe,Y,Re,Me){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Le=Le[Me]),Le){const Ee=A.texture,He=Ee.format,st=Ee.type;if(!K.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=A.width-oe&&fe>=0&&fe<=A.height-Y){q.bindFramebuffer(L.FRAMEBUFFER,Le);const Ze=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ze),L.bufferData(L.PIXEL_PACK_BUFFER,Re.byteLength,L.STREAM_READ),L.readPixels(J,fe,oe,Y,De.convert(He),De.convert(st),0);const ht=R!==null?te.get(R).__webglFramebuffer:null;q.bindFramebuffer(L.FRAMEBUFFER,ht);const _t=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await up(L,_t,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ze),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Re),L.deleteBuffer(Ze),L.deleteSync(_t),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,J=null,fe=0){A.isTexture!==!0&&(Ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1]);const oe=Math.pow(2,-fe),Y=Math.floor(A.image.width*oe),Re=Math.floor(A.image.height*oe),Me=J!==null?J.x:0,Le=J!==null?J.y:0;w.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,fe,0,0,Me,Le,Y,Re),q.unbindTexture()},this.copyTextureToTexture=function(A,J,fe=null,oe=null,Y=0){A.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,A=arguments[1],J=arguments[2],Y=arguments[3]||0,fe=null);let Re,Me,Le,Ee,He,st,Ze,ht,_t;const yt=A.isCompressedTexture?A.mipmaps[Y]:A.image;fe!==null?(Re=fe.max.x-fe.min.x,Me=fe.max.y-fe.min.y,Le=fe.isBox3?fe.max.z-fe.min.z:1,Ee=fe.min.x,He=fe.min.y,st=fe.isBox3?fe.min.z:0):(Re=yt.width,Me=yt.height,Le=yt.depth||1,Ee=0,He=0,st=0),oe!==null?(Ze=oe.x,ht=oe.y,_t=oe.z):(Ze=0,ht=0,_t=0);const cn=De.convert(J.format),dt=De.convert(J.type);let Qe;J.isData3DTexture?(w.setTexture3D(J,0),Qe=L.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(w.setTexture2DArray(J,0),Qe=L.TEXTURE_2D_ARRAY):(w.setTexture2D(J,0),Qe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,J.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,J.unpackAlignment);const Xn=L.getParameter(L.UNPACK_ROW_LENGTH),ft=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Pn=L.getParameter(L.UNPACK_SKIP_PIXELS),Hi=L.getParameter(L.UNPACK_SKIP_ROWS),an=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,yt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ee),L.pixelStorei(L.UNPACK_SKIP_ROWS,He),L.pixelStorei(L.UNPACK_SKIP_IMAGES,st);const un=A.isDataArrayTexture||A.isData3DTexture,At=J.isDataArrayTexture||J.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const kn=te.get(A),_i=te.get(J),Nt=te.get(kn.__renderTarget),qn=te.get(_i.__renderTarget);q.bindFramebuffer(L.READ_FRAMEBUFFER,Nt.__webglFramebuffer),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Yn=0;Yn<Le;Yn++)un&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,te.get(A).__webglTexture,Y,st+Yn),A.isDepthTexture?(At&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,te.get(J).__webglTexture,Y,_t+Yn),L.blitFramebuffer(Ee,He,Re,Me,Ze,ht,Re,Me,L.DEPTH_BUFFER_BIT,L.NEAREST)):At?L.copyTexSubImage3D(Qe,Y,Ze,ht,_t+Yn,Ee,He,Re,Me):L.copyTexSubImage2D(Qe,Y,Ze,ht,_t+Yn,Ee,He,Re,Me);q.bindFramebuffer(L.READ_FRAMEBUFFER,null),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else At?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Qe,Y,Ze,ht,_t,Re,Me,Le,cn,dt,yt.data):J.isCompressedArrayTexture?L.compressedTexSubImage3D(Qe,Y,Ze,ht,_t,Re,Me,Le,cn,yt.data):L.texSubImage3D(Qe,Y,Ze,ht,_t,Re,Me,Le,cn,dt,yt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Y,Ze,ht,Re,Me,cn,dt,yt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Y,Ze,ht,yt.width,yt.height,cn,yt.data):L.texSubImage2D(L.TEXTURE_2D,Y,Ze,ht,Re,Me,cn,dt,yt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Xn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Hi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,an),Y===0&&J.generateMipmaps&&L.generateMipmap(Qe),q.unbindTexture()},this.copyTextureToTexture3D=function(A,J,fe=null,oe=null,Y=0){return A.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),fe=arguments[0]||null,oe=arguments[1]||null,A=arguments[2],J=arguments[3],Y=arguments[4]||0),Ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,J,fe,oe,Y)},this.initRenderTarget=function(A){te.get(A).__webglFramebuffer===void 0&&w.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?w.setTextureCube(A,0):A.isData3DTexture?w.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?w.setTexture2DArray(A,0):w.setTexture2D(A,0),q.unbindTexture()},this.resetState=function(){T=0,C=0,R=null,q.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}class xc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new xc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Sx extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ju=new F,Qu=new gt,eh=new gt,bx=new F,th=new rt,Br=new F,Ja=new vi,nh=new rt,ja=new pc;class wx extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Br),this.boundingBox.expandByPoint(Br)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Br),this.boundingSphere.expandByPoint(Br)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ja.copy(this.boundingSphere),Ja.applyMatrix4(s),e.ray.intersectsSphere(Ja)!==!1&&(nh.copy(s).invert(),ja.copy(e.ray).applyMatrix4(nh),!(this.boundingBox!==null&&ja.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ja)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Uf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Qu.fromBufferAttribute(s.attributes.skinIndex,e),eh.fromBufferAttribute(s.attributes.skinWeight,e),ju.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){const r=eh.getComponent(o);if(r!==0){const a=Qu.getComponent(o);th.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(bx.copy(ju).applyMatrix4(th),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Md extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Sd extends pn{constructor(e=null,t=1,n=1,s,o,r,a,l,c=Fn,u=Fn,h,f){super(null,r,a,l,c,u,s,o,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ih=new rt,Tx=new rt;class _c{constructor(e=[],t=[]){this.uuid=is(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let o=0,r=e.length;o<r;o++){const a=e[o]?e[o].matrixWorld:Tx;ih.multiplyMatrices(a,t[o]),ih.toArray(n,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new _c(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Sd(t,e,e,Hn,si);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const o=e.bones[n];let r=t[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new Md),this.bones.push(r),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,o=t.length;s<o;s++){const r=t[s];e.bones.push(r.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class sh extends ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Zs=new rt,oh=new rt,kr=[],rh=new Vi,Ax=new rt,Lo=new nt,Io=new vi;class Xt extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ax)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),rh.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(rh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Io.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(n),e.ray.intersectsSphere(Io)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Zs),oh.multiplyMatrices(n,Zs),Lo.matrixWorld=oh,Lo.raycast(e,kr);for(let r=0,a=kr.length;r<a;r++){const l=kr[r];l.instanceId=o,l.object=this,t.push(l)}kr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new sh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sd(new Float32Array(s*this.count),s,this.count,cc,si));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*e;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ex extends vo{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ah=new rt,jl=new pc,Vr=new vi,Gr=new F;class ta extends xt{constructor(e=new Dt,t=new Ex){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(s),Vr.radius+=o,e.ray.intersectsSphere(Vr)===!1)return;ah.copy(s).invert(),jl.copy(e.ray).applyMatrix4(ah);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let g=f,v=m;g<v;g++){const p=c.getX(g);Gr.fromBufferAttribute(h,p),lh(Gr,p,l,s,e,t,this)}}else{const f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let g=f,v=m;g<v;g++)Gr.fromBufferAttribute(h,g),lh(Gr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function lh(i,e,t,n,s,o,r){const a=jl.distanceSqToPoint(i);if(a<t){const l=new F;jl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class mn extends pn{constructor(e,t,n,s,o,r,a,l,c){super(e,t,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const o=n.length;let r;t?r=t:r=e*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const u=n[s],f=n[s+1]-u,m=(r-u)/f;return(s+m)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new Xe:new F);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new F,s=[],o=[],r=[],a=new F,l=new rt;for(let m=0;m<=e;m++){const g=m/e;s[m]=this.getTangentAt(g,new F)}o[0]=new F,r[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let m=1;m<=e;m++){if(o[m]=o[m-1].clone(),r[m]=r[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(sn(s[m-1].dot(s[m]),-1,1));o[m].applyMatrix4(l.makeRotationAxis(a,g))}r[m].crossVectors(s[m],o[m])}if(t===!0){let m=Math.acos(sn(o[0].dot(o[e]),-1,1));m/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(m=-m);for(let g=1;g<=e;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class yc extends xi{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Xe){const n=t,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*h+this.aX,c=f*h+m*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Cx extends yc{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Mc(){let i=0,e=0,t=0,n=0;function s(o,r,a,l){i=o,e=a,t=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,u,h){let f=(r-o)/c-(a-o)/(c+u)+(a-r)/u,m=(a-r)/u-(l-r)/(u+h)+(l-a)/h;f*=u,m*=u,s(r,a,f,m)},calc:function(o){const r=o*o,a=r*o;return i+e*o+t*r+n*a}}}const Hr=new F,Qa=new Mc,el=new Mc,tl=new Mc;class Rx extends xi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){const n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%o]:(Hr.subVectors(s[0],s[1]).add(s[0]),c=Hr);const h=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(Hr.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=Hr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),m),v=Math.pow(h.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(u),m);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Qa.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,v,p),el.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,v,p),tl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Qa.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),el.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),tl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Qa.calc(l),el.calc(l),tl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ch(i,e,t,n,s){const o=(n-e)*.5,r=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+o+r)*l+(-3*t+3*n-2*o-r)*a+o*i+t}function Px(i,e){const t=1-i;return t*t*e}function Lx(i,e){return 2*(1-i)*i*e}function Ix(i,e){return i*i*e}function Yo(i,e,t,n){return Px(i,e)+Lx(i,t)+Ix(i,n)}function Dx(i,e){const t=1-i;return t*t*t*e}function Ux(i,e){const t=1-i;return 3*t*t*i*e}function Nx(i,e){return 3*(1-i)*i*i*e}function Fx(i,e){return i*i*i*e}function Zo(i,e,t,n,s){return Dx(i,e)+Ux(i,t)+Nx(i,n)+Fx(i,s)}class bd extends xi{constructor(e=new Xe,t=new Xe,n=new Xe,s=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Xe){const n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Zo(e,s.x,o.x,r.x,a.x),Zo(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ox extends xi{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){const n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Zo(e,s.x,o.x,r.x,a.x),Zo(e,s.y,o.y,r.y,a.y),Zo(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wd extends xi{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zx extends xi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Td extends xi{constructor(e=new Xe,t=new Xe,n=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Xe){const n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Yo(e,s.x,o.x,r.x),Yo(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bx extends xi{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Yo(e,s.x,o.x,r.x),Yo(e,s.y,o.y,r.y),Yo(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ad extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){const n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(ch(a,l.x,c.x,u.x,h.x),ch(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Xe().fromArray(s))}return this}}var Ql=Object.freeze({__proto__:null,ArcCurve:Cx,CatmullRomCurve3:Rx,CubicBezierCurve:bd,CubicBezierCurve3:Ox,EllipseCurve:yc,LineCurve:wd,LineCurve3:zx,QuadraticBezierCurve:Td,QuadraticBezierCurve3:Bx,SplineCurve:Ad});class kx extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ql[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ql[s.type]().fromJSON(s))}return this}}class ec extends kx{constructor(e){super(),this.type="Path",this.currentPoint=new Xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new wd(this.currentPoint.clone(),new Xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const o=new Td(this.currentPoint.clone(),new Xe(e,t),new Xe(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,o,r){const a=new bd(this.currentPoint.clone(),new Xe(e,t),new Xe(n,s),new Xe(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Ad(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,o,r),this}absarc(e,t,n,s,o,r){return this.absellipse(e,t,n,n,s,o,r),this}ellipse(e,t,n,s,o,r,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,o,r,a,l),this}absellipse(e,t,n,s,o,r,a,l){const c=new yc(e,t,n,s,o,r,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Sc extends Dt{constructor(e=[new Xe(0,-.5),new Xe(.5,0),new Xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=sn(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],u=1/t,h=new F,f=new Xe,m=new F,g=new F,v=new F;let p=0,d=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:p=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,m.x=d*1,m.y=-p,m.z=d*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,m.x=d*1,m.y=-p,m.z=d*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(g)}for(let b=0;b<=t;b++){const y=n+b*u*s,_=Math.sin(y),I=Math.cos(y);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*_,h.y=e[T].y,h.z=e[T].x*I,r.push(h.x,h.y,h.z),f.x=b/t,f.y=T/(e.length-1),a.push(f.x,f.y);const C=l[3*T+0]*_,R=l[3*T+1],M=l[3*T+0]*I;c.push(C,R,M)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){const _=y+b*e.length,I=_,T=_+e.length,C=_+e.length+1,R=_+1;o.push(I,T,R),o.push(C,R,T)}this.setIndex(o),this.setAttribute("position",new vt(r,3)),this.setAttribute("uv",new vt(a,2)),this.setAttribute("normal",new vt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sc(e.points,e.segments,e.phiStart,e.phiLength)}}class bc extends Sc{constructor(e=1,t=1,n=4,s=8){const o=new ec;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new bc(e.radius,e.length,e.capSegments,e.radialSegments)}}class sa extends Dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const o=[],r=[],a=[],l=[],c=new F,u=new Xe;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const m=n+h/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),r.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(r[f]/e+1)/2,u.y=(r[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class $e extends Dt{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const u=[],h=[],f=[],m=[];let g=0;const v=[],p=n/2;let d=0;b(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(m,2));function b(){const _=new F,I=new F;let T=0;const C=(t-e)/n;for(let R=0;R<=o;R++){const M=[],S=R/o,E=S*(t-e)+e;for(let W=0;W<=s;W++){const k=W/s,z=k*l+a,se=Math.sin(z),Z=Math.cos(z);I.x=E*se,I.y=-S*n+p,I.z=E*Z,h.push(I.x,I.y,I.z),_.set(se,C,Z).normalize(),f.push(_.x,_.y,_.z),m.push(k,1-S),M.push(g++)}v.push(M)}for(let R=0;R<s;R++)for(let M=0;M<o;M++){const S=v[M][R],E=v[M+1][R],W=v[M+1][R+1],k=v[M][R+1];(e>0||M!==0)&&(u.push(S,E,k),T+=3),(t>0||M!==o-1)&&(u.push(E,W,k),T+=3)}c.addGroup(d,T,0),d+=T}function y(_){const I=g,T=new Xe,C=new F;let R=0;const M=_===!0?e:t,S=_===!0?1:-1;for(let W=1;W<=s;W++)h.push(0,p*S,0),f.push(0,S,0),m.push(.5,.5),g++;const E=g;for(let W=0;W<=s;W++){const z=W/s*l+a,se=Math.cos(z),Z=Math.sin(z);C.x=M*Z,C.y=p*S,C.z=M*se,h.push(C.x,C.y,C.z),f.push(0,S,0),T.x=se*.5+.5,T.y=Z*.5*S+.5,m.push(T.x,T.y),g++}for(let W=0;W<s;W++){const k=I+W,z=E+W;_===!0?u.push(z,z+1,k):u.push(z+1,z,k),R+=3}c.addGroup(d,R,_===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $e(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gt extends $e{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Gt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class tr extends Dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const o=[],r=[];a(s),c(n),u(),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(o.slice(),3)),this.setAttribute("uv",new vt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const y=new F,_=new F,I=new F;for(let T=0;T<t.length;T+=3)m(t[T+0],y),m(t[T+1],_),m(t[T+2],I),l(y,_,I,b)}function l(b,y,_,I){const T=I+1,C=[];for(let R=0;R<=T;R++){C[R]=[];const M=b.clone().lerp(_,R/T),S=y.clone().lerp(_,R/T),E=T-R;for(let W=0;W<=E;W++)W===0&&R===T?C[R][W]=M:C[R][W]=M.clone().lerp(S,W/E)}for(let R=0;R<T;R++)for(let M=0;M<2*(T-R)-1;M++){const S=Math.floor(M/2);M%2===0?(f(C[R][S+1]),f(C[R+1][S]),f(C[R][S])):(f(C[R][S+1]),f(C[R+1][S+1]),f(C[R+1][S]))}}function c(b){const y=new F;for(let _=0;_<o.length;_+=3)y.x=o[_+0],y.y=o[_+1],y.z=o[_+2],y.normalize().multiplyScalar(b),o[_+0]=y.x,o[_+1]=y.y,o[_+2]=y.z}function u(){const b=new F;for(let y=0;y<o.length;y+=3){b.x=o[y+0],b.y=o[y+1],b.z=o[y+2];const _=p(b)/2/Math.PI+.5,I=d(b)/Math.PI+.5;r.push(_,1-I)}g(),h()}function h(){for(let b=0;b<r.length;b+=6){const y=r[b+0],_=r[b+2],I=r[b+4],T=Math.max(y,_,I),C=Math.min(y,_,I);T>.9&&C<.1&&(y<.2&&(r[b+0]+=1),_<.2&&(r[b+2]+=1),I<.2&&(r[b+4]+=1))}}function f(b){o.push(b.x,b.y,b.z)}function m(b,y){const _=b*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){const b=new F,y=new F,_=new F,I=new F,T=new Xe,C=new Xe,R=new Xe;for(let M=0,S=0;M<o.length;M+=9,S+=6){b.set(o[M+0],o[M+1],o[M+2]),y.set(o[M+3],o[M+4],o[M+5]),_.set(o[M+6],o[M+7],o[M+8]),T.set(r[S+0],r[S+1]),C.set(r[S+2],r[S+3]),R.set(r[S+4],r[S+5]),I.copy(b).add(y).add(_).divideScalar(3);const E=p(I);v(T,S+0,b,E),v(C,S+2,y,E),v(R,S+4,_,E)}}function v(b,y,_,I){I<0&&b.x===1&&(r[y]=b.x-1),_.x===0&&_.z===0&&(r[y]=I/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.vertices,e.indices,e.radius,e.details)}}class wc extends tr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wc(e.radius,e.detail)}}class ca extends ec{constructor(e){super(e),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new ec().fromJSON(s))}return this}}const Vx={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let o=Ed(i,0,s,t,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,u,h,f,m;if(n&&(o=qx(i,e,o,t)),i.length>80*t){a=c=i[0],l=u=i[1];for(let g=t;g<s;g+=t)h=i[g],f=i[g+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);m=Math.max(c-a,u-l),m=m!==0?32767/m:0}return Jo(o,r,t,a,l,m,0),r}};function Ed(i,e,t,n,s){let o,r;if(s===i_(i,e,t,n)>0)for(o=e;o<t;o+=n)r=uh(o,i[o],i[o+1],r);else for(o=t-n;o>=e;o-=n)r=uh(o,i[o],i[o+1],r);return r&&ua(r,r.next)&&(Qo(r),r=r.next),r}function Cs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ua(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Qo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Jo(i,e,t,n,s,o,r){if(!i)return;!r&&o&&Jx(i,n,s,o);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,o?Hx(i,n,s,o):Gx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Qo(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=Wx(Cs(i),e,t),Jo(i,e,t,n,s,o,2)):r===2&&Xx(i,e,t,n,s,o):Jo(Cs(i),e,t,n,s,o,1);break}}}function Gx(i){const e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;const s=e.x,o=t.x,r=n.x,a=e.y,l=t.y,c=n.y,u=s<o?s<r?s:r:o<r?o:r,h=a<l?a<c?a:c:l<c?l:c,f=s>o?s>r?s:r:o>r?o:r,m=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=m&&to(s,a,o,l,r,c,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hx(i,e,t,n){const s=i.prev,o=i,r=i.next;if(Ft(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,u=s.y,h=o.y,f=r.y,m=a<l?a<c?a:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,v=a>l?a>c?a:c:l>c?l:c,p=u>h?u>f?u:f:h>f?h:f,d=tc(m,g,e,t,n),b=tc(v,p,e,t,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=d&&_&&_.z<=b;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==r&&to(a,u,l,h,c,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=m&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==r&&to(a,u,l,h,c,f,_.x,_.y)&&Ft(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==r&&to(a,u,l,h,c,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=b;){if(_.x>=m&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==r&&to(a,u,l,h,c,f,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Wx(i,e,t){let n=i;do{const s=n.prev,o=n.next.next;!ua(s,o)&&Cd(s,n,n.next,o)&&jo(s,o)&&jo(o,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),Qo(n),Qo(n.next),n=i=o),n=n.next}while(n!==i);return Cs(n)}function Xx(i,e,t,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&e_(r,a)){let l=Rd(r,a);r=Cs(r,r.next),l=Cs(l,l.next),Jo(r,e,t,n,s,o,0),Jo(l,e,t,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function qx(i,e,t,n){const s=[];let o,r,a,l,c;for(o=0,r=e.length;o<r;o++)a=e[o]*n,l=o<r-1?e[o+1]*n:i.length,c=Ed(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Qx(c));for(s.sort(Yx),o=0;o<s.length;o++)t=Zx(s[o],t);return t}function Yx(i,e){return i.x-e.x}function Zx(i,e){const t=$x(i,e);if(!t)return e;const n=Rd(t,i);return Cs(n,n.next),Cs(t,t.next)}function $x(i,e){let t=e,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=o&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===o))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,h;t=s;do o>=t.x&&t.x>=l&&o!==t.x&&to(r<c?o:n,r,l,c,r<c?n:o,r,t.x,t.y)&&(h=Math.abs(r-t.y)/(o-t.x),jo(t,i)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&Kx(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function Kx(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function Jx(i,e,t,n){let s=i;do s.z===0&&(s.z=tc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jx(s)}function jx(i){let e,t,n,s,o,r,a,l,c=1;do{for(t=i,i=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;t=n}o.nextZ=null,c*=2}while(r>1);return i}function tc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function to(i,e,t,n,s,o,r,a){return(s-r)*(e-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(n-a)}function e_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!t_(i,e)&&(jo(i,e)&&jo(e,i)&&n_(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||ua(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ua(i,e){return i.x===e.x&&i.y===e.y}function Cd(i,e,t,n){const s=Xr(Ft(i,e,t)),o=Xr(Ft(i,e,n)),r=Xr(Ft(t,n,i)),a=Xr(Ft(t,n,e));return!!(s!==o&&r!==a||s===0&&Wr(i,t,e)||o===0&&Wr(i,n,e)||r===0&&Wr(t,i,n)||a===0&&Wr(t,e,n))}function Wr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xr(i){return i>0?1:i<0?-1:0}function t_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function jo(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function n_(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rd(i,e){const t=new nc(i.i,i.x,i.y),n=new nc(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function uh(i,e,t,n){const s=new nc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function i_(i,e,t,n){let s=0;for(let o=e,r=t-n;o<t;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class $o{static area(e){const t=e.length;let n=0;for(let s=t-1,o=0;o<t;s=o++)n+=e[s].x*e[o].y-e[o].x*e[s].y;return n*.5}static isClockWise(e){return $o.area(e)<0}static triangulateShape(e,t){const n=[],s=[],o=[];hh(e),dh(n,e);let r=e.length;t.forEach(hh);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,dh(n,t[l]);const a=Vx.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function hh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function dh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class po extends Dt{constructor(e=new ca([new Xe(.5,.5),new Xe(-.5,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r(c)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(o,2)),this.computeVertexNormals();function r(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:s_;let y,_=!1,I,T,C,R;d&&(y=d.getSpacedPoints(u),_=!0,f=!1,I=d.computeFrenetFrames(u,!1),T=new F,C=new F,R=new F),f||(p=0,m=0,g=0,v=0);const M=a.extractPoints(c);let S=M.shape;const E=M.holes;if(!$o.isClockWise(S)){S=S.reverse();for(let ne=0,de=E.length;ne<de;ne++){const L=E[ne];$o.isClockWise(L)&&(E[ne]=L.reverse())}}const k=$o.triangulateShape(S,E),z=S;for(let ne=0,de=E.length;ne<de;ne++){const L=E[ne];S=S.concat(L)}function se(ne,de,L){return de||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(de,L)}const Z=S.length,ue=k.length;function Q(ne,de,L){let V,P,K;const q=ne.x-de.x,pe=ne.y-de.y,te=L.x-ne.x,w=L.y-ne.y,x=q*q+pe*pe,D=q*w-pe*te;if(Math.abs(D)>Number.EPSILON){const H=Math.sqrt(x),ie=Math.sqrt(te*te+w*w),re=de.x-pe/H,Ue=de.y+q/H,Ie=L.x-w/ie,X=L.y+te/ie,me=((Ie-re)*w-(X-Ue)*te)/(q*w-pe*te);V=re+q*me-ne.x,P=Ue+pe*me-ne.y;const j=V*V+P*P;if(j<=2)return new Xe(V,P);K=Math.sqrt(j/2)}else{let H=!1;q>Number.EPSILON?te>Number.EPSILON&&(H=!0):q<-Number.EPSILON?te<-Number.EPSILON&&(H=!0):Math.sign(pe)===Math.sign(w)&&(H=!0),H?(V=-pe,P=q,K=Math.sqrt(x)):(V=q,P=pe,K=Math.sqrt(x/2))}return new Xe(V/K,P/K)}const _e=[];for(let ne=0,de=z.length,L=de-1,V=ne+1;ne<de;ne++,L++,V++)L===de&&(L=0),V===de&&(V=0),_e[ne]=Q(z[ne],z[L],z[V]);const be=[];let he,U=_e.concat();for(let ne=0,de=E.length;ne<de;ne++){const L=E[ne];he=[];for(let V=0,P=L.length,K=P-1,q=V+1;V<P;V++,K++,q++)K===P&&(K=0),q===P&&(q=0),he[V]=Q(L[V],L[K],L[q]);be.push(he),U=U.concat(he)}for(let ne=0;ne<p;ne++){const de=ne/p,L=m*Math.cos(de*Math.PI/2),V=g*Math.sin(de*Math.PI/2)+v;for(let P=0,K=z.length;P<K;P++){const q=se(z[P],_e[P],V);Ce(q.x,q.y,-L)}for(let P=0,K=E.length;P<K;P++){const q=E[P];he=be[P];for(let pe=0,te=q.length;pe<te;pe++){const w=se(q[pe],he[pe],V);Ce(w.x,w.y,-L)}}}const Fe=g+v;for(let ne=0;ne<Z;ne++){const de=f?se(S[ne],U[ne],Fe):S[ne];_?(C.copy(I.normals[0]).multiplyScalar(de.x),T.copy(I.binormals[0]).multiplyScalar(de.y),R.copy(y[0]).add(C).add(T),Ce(R.x,R.y,R.z)):Ce(de.x,de.y,0)}for(let ne=1;ne<=u;ne++)for(let de=0;de<Z;de++){const L=f?se(S[de],U[de],Fe):S[de];_?(C.copy(I.normals[ne]).multiplyScalar(L.x),T.copy(I.binormals[ne]).multiplyScalar(L.y),R.copy(y[ne]).add(C).add(T),Ce(R.x,R.y,R.z)):Ce(L.x,L.y,h/u*ne)}for(let ne=p-1;ne>=0;ne--){const de=ne/p,L=m*Math.cos(de*Math.PI/2),V=g*Math.sin(de*Math.PI/2)+v;for(let P=0,K=z.length;P<K;P++){const q=se(z[P],_e[P],V);Ce(q.x,q.y,h+L)}for(let P=0,K=E.length;P<K;P++){const q=E[P];he=be[P];for(let pe=0,te=q.length;pe<te;pe++){const w=se(q[pe],he[pe],V);_?Ce(w.x,w.y+y[u-1].y,y[u-1].x+L):Ce(w.x,w.y,h+L)}}}ce(),Se();function ce(){const ne=s.length/3;if(f){let de=0,L=Z*de;for(let V=0;V<ue;V++){const P=k[V];Ve(P[2]+L,P[1]+L,P[0]+L)}de=u+p*2,L=Z*de;for(let V=0;V<ue;V++){const P=k[V];Ve(P[0]+L,P[1]+L,P[2]+L)}}else{for(let de=0;de<ue;de++){const L=k[de];Ve(L[2],L[1],L[0])}for(let de=0;de<ue;de++){const L=k[de];Ve(L[0]+Z*u,L[1]+Z*u,L[2]+Z*u)}}n.addGroup(ne,s.length/3-ne,0)}function Se(){const ne=s.length/3;let de=0;ye(z,de),de+=z.length;for(let L=0,V=E.length;L<V;L++){const P=E[L];ye(P,de),de+=P.length}n.addGroup(ne,s.length/3-ne,1)}function ye(ne,de){let L=ne.length;for(;--L>=0;){const V=L;let P=L-1;P<0&&(P=ne.length-1);for(let K=0,q=u+p*2;K<q;K++){const pe=Z*K,te=Z*(K+1),w=de+V+pe,x=de+P+pe,D=de+P+te,H=de+V+te;ee(w,x,D,H)}}}function Ce(ne,de,L){l.push(ne),l.push(de),l.push(L)}function Ve(ne,de,L){ve(ne),ve(de),ve(L);const V=s.length/3,P=b.generateTopUV(n,s,V-3,V-2,V-1);Oe(P[0]),Oe(P[1]),Oe(P[2])}function ee(ne,de,L,V){ve(ne),ve(de),ve(V),ve(de),ve(L),ve(V);const P=s.length/3,K=b.generateSideWallUV(n,s,P-6,P-3,P-2,P-1);Oe(K[0]),Oe(K[1]),Oe(K[3]),Oe(K[1]),Oe(K[2]),Oe(K[3])}function ve(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function Oe(ne){o.push(ne.x),o.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return o_(t,n,e)}static fromJSON(e,t){const n=[];for(let o=0,r=e.shapes.length;o<r;o++){const a=t[e.shapes[o]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ql[s.type]().fromJSON(s)),new po(n,e.options)}}const s_={generateTopUV:function(i,e,t,n,s){const o=e[t*3],r=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Xe(o,r),new Xe(a,l),new Xe(c,u)]},generateSideWallUV:function(i,e,t,n,s,o){const r=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],m=e[s*3+1],g=e[s*3+2],v=e[o*3],p=e[o*3+1],d=e[o*3+2];return Math.abs(a-u)<Math.abs(r-c)?[new Xe(r,1-l),new Xe(c,1-h),new Xe(f,1-g),new Xe(v,1-d)]:[new Xe(a,1-l),new Xe(u,1-h),new Xe(m,1-g),new Xe(p,1-d)]}};function o_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Tc extends tr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tc(e.radius,e.detail)}}class oa extends tr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new oa(e.radius,e.detail)}}class Ts extends Dt{constructor(e=.5,t=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=e;const f=(t-e)/s,m=new F,g=new Xe;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const d=o+p/n*r;m.x=h*Math.cos(d),m.y=h*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let v=0;v<s;v++){const p=v*(n+1);for(let d=0;d<n;d++){const b=d+p,y=b,_=b+n+1,I=b+n+2,T=b+1;a.push(y,_,T),a.push(_,I,T)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ts(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class nn extends Dt{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const u=[],h=new F,f=new F,m=[],g=[],v=[],p=[];for(let d=0;d<=n;d++){const b=[],y=d/n;let _=0;d===0&&r===0?_=.5/t:d===n&&l===Math.PI&&(_=-.5/t);for(let I=0;I<=t;I++){const T=I/t;h.x=-e*Math.cos(s+T*o)*Math.sin(r+y*a),h.y=e*Math.cos(r+y*a),h.z=e*Math.sin(s+T*o)*Math.sin(r+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),p.push(T+_,1-y),b.push(c++)}u.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){const y=u[d][b+1],_=u[d][b],I=u[d+1][b],T=u[d+1][b+1];(d!==0||r>0)&&m.push(y,_,T),(d!==n-1||l<Math.PI)&&m.push(_,I,T)}this.setIndex(m),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class oi extends Dt{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],u=new F,h=new F,f=new F;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const v=g/s*o,p=m/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(v),h.y=(e+t*Math.cos(p))*Math.sin(v),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const v=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,d=(s+1)*(m-1)+g,b=(s+1)*m+g;r.push(v,p,b),r.push(p,d,b)}this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class lt extends vo{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=id,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nr extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class r_ extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const nl=new rt,fh=new F,ph=new F;class Ac{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gc,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(fh),ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ph),t.updateMatrixWorld(),nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class a_ extends Ac{constructor(){super(new An(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ho*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(n!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class l_ extends nr{constructor(e,t,n=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new a_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const mh=new rt,Do=new F,il=new F;class c_ extends Ac{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xe(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Do.setFromMatrixPosition(e.matrixWorld),n.position.copy(Do),il.copy(n.position),il.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(il),n.updateMatrixWorld(),s.makeTranslation(-Do.x,-Do.y,-Do.z),mh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mh)}}class sl extends nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new c_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class u_ extends Ac{constructor(){super(new md(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class h_ extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new u_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class d_ extends nr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);const Ae={WORLD_SIZE:280,WORLD_HALF:135,SPAWN_POS:{x:0,z:32},CABIN_POS:{x:0,z:10},PORTAL_POS:{x:0,z:-24},TOTAL_SHARDS:10,WEAPON_MAX_DURABILITY:5,FLASHLIGHT_MAX_BATTERY:100,PULSE_COOLDOWN:6,PULSE_SANITY_COST:7,PLAYER:{EYE_HEIGHT:1.72,CROUCH_HEIGHT:1.12,RADIUS:.45,WALK_SPEED:4.8,SPRINT_SPEED:8.2,CROUCH_SPEED:2.7,JUMP_SPEED:6.2,GRAVITY:18,MELEE_RANGE:3.2,MELEE_COOLDOWN:.55,INTERACT_RANGE:3.5},QUALITY_PRESETS:{high:{pixelRatio:1.75,treeCount:1100,rockCount:260,shadows:!0,shadowMapSize:1024,particles:1},medium:{pixelRatio:1.35,treeCount:750,rockCount:170,shadows:!0,shadowMapSize:512,particles:.65},low:{pixelRatio:1,treeCount:450,rockCount:100,shadows:!1,shadowMapSize:512,particles:.35}},LANDMARKS:[{id:"shard_0",name:"Santuário das Cinzas",x:-34,z:22},{id:"shard_1",name:"Árvore dos Enforcados",x:38,z:18},{id:"shard_2",name:"Poço do Silêncio",x:-58,z:-18},{id:"shard_3",name:"Capela Invertida",x:62,z:-26},{id:"shard_4",name:"Monólito da Névoa",x:-24,z:-64},{id:"shard_5",name:"Clareira dos Sussurros",x:32,z:-78},{id:"shard_6",name:"Torre Partida",x:-92,z:54},{id:"shard_7",name:"Ossário da Lua",x:88,z:64},{id:"shard_8",name:"Altar do Purgatório",x:-86,z:-88},{id:"shard_9",name:"Fenda do Abismo",x:94,z:-92}]},Uo=[{index:0,name:"Floresta Enluarada",minShards:0,maxShards:2,corruption:0,subtitle:"A névoa observa em silêncio."},{index:1,name:"Fissura do Purgatório",minShards:3,maxShards:5,corruption:.3,subtitle:"O céu começa a sangrar cinzas."},{index:2,name:"Entre o Céu e o Inferno",minShards:6,maxShards:8,corruption:.6,subtitle:"A floresta já não obedece ao tempo."},{index:3,name:"Limiar do Vazio",minShards:9,maxShards:9,corruption:.9,subtitle:"Resta apenas um eco antes da ruptura."},{index:4,name:"THE VOID",minShards:10,maxShards:10,corruption:1,subtitle:"O portal se abriu. Atravesse agora."}],gh=[{id:"note_cabin",title:"Diário da Cabana — Página Rasgada",body:"Não desligue a lanterna quando o vento parar. A criatura odeia a luz, mas aprende o ritmo dos seus passos. Pegue o facão sobre a mesa: ele segura poucos golpes antes de partir. Os dez fragmentos são a única chave para reabrir o arco ao norte."},{id:"note_ashes",title:"Carta do Vigia",body:"Cada fragmento recolhido rasga mais um pouco o véu. Na terceira marca o céu empalidece; na sexta, a terra parece respirar ao contrário. Se sentir o pulso do Vazio, use-o com cuidado — ele revela a direção dos ecos, mas devora sua lucidez."},{id:"note_well",title:"Inscrição do Poço",body:"Aqui não existe céu nem inferno, apenas o corredor entre ambos. Ouça o coração. Se acelerar, não corra às cegas: agache, apague o feixe e deixe a sombra passar."},{id:"note_altar",title:"Juramento Quebrado",body:"Dez estilhaços para selar a fenda. Dez ecos para abri-la de novo. Quando o décimo brilhar, não olhe para trás — corra direto para o portal."}],f_=["game:start","game:pause","game:resume","game:restart","game:gameover","game:victory","quality:change","audio:toggle","item:pickup","flashlight:toggle","weapon:swing","weapon:hit","weapon:broken","player:damage","player:footstep","void:pulse","void:phase","portal:opened","lore:open","lore:close"];function p_(){const i=new Map;for(const s of f_)i.set(s,new Set);function e(s,o){if(typeof o!="function")return()=>{};let r=i.get(s);return r||(r=new Set,i.set(s,r)),r.add(o),()=>t(s,o)}function t(s,o){const r=i.get(s);r&&r.delete(o)}function n(s,o){const r=i.get(s);if(!(!r||r.size===0))for(const a of[...r])a(o)}return{on:e,off:t,emit:n}}function ic(i){const e=Math.max(0,Math.min(Ae.TOTAL_SHARDS,Math.floor(i||0)));let t=Uo[0];return e>=10?t=Uo[4]:e>=9?t=Uo[3]:e>=6?t=Uo[2]:e>=3&&(t=Uo[1]),{index:t.index,name:t.name,corruption:e/Ae.TOTAL_SHARDS}}function vh(i="high"){return{screen:"title",quality:Object.prototype.hasOwnProperty.call(Ae.QUALITY_PRESETS,i)?i:"high",muted:!1,elapsed:0,fps:60,drawCalls:0,deathReason:"",stats:{monstersRepelled:0,hitsLanded:0,notesRead:0,distanceWalked:0},player:{x:Ae.SPAWN_POS.x,y:Ae.PLAYER.EYE_HEIGHT,z:Ae.SPAWN_POS.z,yaw:0,pitch:0,vx:0,vy:0,vz:0,health:100,maxHealth:100,stamina:100,maxStamina:100,sanity:100,maxSanity:100,isGrounded:!0,isSprinting:!1,isCrouching:!1,noiseLevel:0,damageFlash:0,staticIntensity:0,heartbeatRate:62},inventory:{hasFlashlight:!1,flashlightOn:!1,battery:Ae.FLASHLIGHT_MAX_BATTERY,hasWeapon:!1,weaponName:"Facão Enferrujado",weaponDurability:0,maxDurability:Ae.WEAPON_MAX_DURABILITY},combat:{swingCooldown:0,swingProgress:0,isSwinging:!1,pulseCooldown:0,pulseActiveTimer:0,nearestShardBearing:0},progression:{shardsCollected:0,totalShards:Ae.TOTAL_SHARDS,collectedShardIds:[],voidCorruption:0,voidPhaseIndex:0,voidPhaseName:"Floresta Enluarada",portalOpen:!1,activePrompt:null,activeLore:null}}}function Fi(i,e,t){return i<e?e:i>t?t:i}function Tn(i,e,t){return i+(e-i)*t}function Ot(i,e,t){const n=Fi((t-i)/(e-i),0,1);return n*n*(3-2*n)}function _o(i=1337){let e=i>>>0;return function(){e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function m_(i,e,t=1337){let n=Math.imul(i|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,1442695041);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,((n^n>>>16)>>>0)/4294967296}function xh(i){return i*i*i*(i*(i*6-15)+10)}function qr(i,e,t,n,s){const r=m_(i,e,s)*Math.PI*2;return Math.cos(r)*t+Math.sin(r)*n}function Pd(i,e,t=1337){const n=Math.floor(i),s=Math.floor(e),o=i-n,r=e-s,a=xh(o),l=xh(r),c=qr(n,s,o,r,t),u=qr(n+1,s,o-1,r,t),h=qr(n,s+1,o,r-1,t),f=qr(n+1,s+1,o-1,r-1,t);return Tn(Tn(c,u,a),Tn(h,f,a),l)}function Qs(i,e,t=4,n=2,s=.5,o=1337){let r=0,a=.5,l=1,c=0;for(let u=0;u<t;u++)r+=Pd(i*l,e*l,o+u*97)*a,c+=a,l*=n,a*=s;return c>0?r/c:0}function sc(i,e,t=3,n=2.05,s=.5,o=2027){let r=0,a=.5,l=1,c=0;for(let u=0;u<t;u++){const h=1-Math.abs(Pd(i*l,e*l,o+u*131));r+=h*h*a,c+=a,l*=n,a*=s}return c>0?r/c:0}function g_(i){const e=i.index?i.toNonIndexed():i.clone();e.getAttribute("normal")||e.computeVertexNormals();const t=e.getAttribute("position");if(!e.getAttribute("uv")){const n=new Float32Array(t.count*2);e.setAttribute("uv",new ot(n,2))}if(!e.getAttribute("color")){const n=new Float32Array(t.count*3);n.fill(1),e.setAttribute("color",new ot(n,3))}return e}function _n(i){const e=i.map(g_);let t=0;for(let c=0;c<e.length;c++)t+=e[c].getAttribute("position").count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*2),r=new Float32Array(t*3);let a=0;for(let c=0;c<e.length;c++){const u=e[c],h=u.getAttribute("position"),f=u.getAttribute("normal"),m=u.getAttribute("uv"),g=u.getAttribute("color");n.set(h.array,a*3),s.set(f.array,a*3),o.set(m.array,a*2),r.set(g.array,a*3),a+=h.count,u.dispose()}const l=new Dt;return l.setAttribute("position",new ot(n,3)),l.setAttribute("normal",new ot(s,3)),l.setAttribute("uv",new ot(o,2)),l.setAttribute("color",new ot(r,3)),l.computeBoundingSphere(),l}function gi(i,e,t,n,s){const o=i.index?i.toNonIndexed():i,r=o.getAttribute("position"),a=new Float32Array(r.count*3),l=new We(e),c=new We(t),u=new We,h=1/Math.max(.001,s-n);for(let f=0;f<r.count;f++){const m=Fi((r.getY(f)-n)*h,0,1);u.copy(l).lerp(c,m),a[f*3]=u.r,a[f*3+1]=u.g,a[f*3+2]=u.b}return o.setAttribute("color",new ot(a,3)),o}function _h(i=41,e=1,t=1){const s=document.createElement("canvas");s.width=256,s.height=256;const o=s.getContext("2d"),r=_o(i);o.fillStyle="#3b2b1f",o.fillRect(0,0,256,256);const a=8,l=256/a;for(let u=0;u<a;u++){const h=u*l,f=(r()-.5)*20,m=Fi(Math.round(62+f),36,92),g=Fi(Math.round(45+f*.72),26,68),v=Fi(Math.round(31+f*.5),18,48);o.fillStyle=`rgb(${m},${g},${v})`,o.fillRect(0,h,256,l-2);for(let d=0;d<28;d++){const b=h+r()*(l-3),y=r()>.4;o.fillStyle=y?"rgba(18,12,8,0.22)":"rgba(120,92,62,0.12)",o.fillRect(0,b,256,1+r()*1.5)}if(r()>.55){const d=r()*256*.7;o.fillStyle="rgba(34, 48, 30, 0.28)",o.fillRect(d,h+l-6,30+r()*60,5)}o.fillStyle="rgba(10, 7, 5, 0.85)",o.fillRect(0,h+l-2,256,2);const p=Math.floor(r()*256);o.fillStyle="rgba(10, 7, 5, 0.75)",o.fillRect(p,h,2,l),o.fillStyle="#1d1c1b",o.fillRect((p+8)%256,h+6,3,3),o.fillRect((p+8)%256,h+l-9,3,3)}const c=new mn(s);return c.wrapS=Kt,c.wrapT=Kt,c.repeat.set(e,t),c.colorSpace=Lt,c}function v_(i=3,e=2){const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),o=_o(99);s.fillStyle="#1f2326",s.fillRect(0,0,256,256);const r=10,a=8,l=256/r,c=256/a;for(let h=0;h<r;h++){const f=h%2*(c*.5);for(let m=-1;m<=a;m++){const g=m*c+f,v=h*l,p=Math.round(36+(o()-.5)*18),d=o()>.75?10:0;s.fillStyle=`rgb(${p}, ${p+2+d}, ${p+6})`,s.fillRect(g+1,v+1,c-2,l-3),s.fillStyle="rgba(8, 10, 12, 0.75)",s.fillRect(g,v+l-2,c,2)}}const u=new mn(n);return u.wrapS=Kt,u.wrapT=Kt,u.repeat.set(i,e),u.colorSpace=Lt,u}function yh(i=77,e=!1){const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),o=_o(i);s.fillStyle="#3b4147",s.fillRect(0,0,256,256);for(let a=0;a<950;a++){const l=o()*256,c=o()*256,u=2+o()*14,h=Math.round(44+(o()-.5)*44);s.fillStyle=`rgba(${h},${h+3},${h+8},0.28)`,s.fillRect(l,c,u,u*(.5+o()))}s.strokeStyle="rgba(14, 16, 20, 0.65)",s.lineWidth=1.5;for(let a=0;a<12;a++){s.beginPath();let l=o()*256,c=o()*256;s.moveTo(l,c);for(let u=0;u<5;u++)l+=(o()-.5)*34,c+=(o()-.5)*34,s.lineTo(l,c);s.stroke()}if(e){s.strokeStyle="rgba(130, 175, 200, 0.42)",s.lineWidth=2,s.beginPath(),s.arc(256/2,256/2,256*.38,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(256/2,256/2,256*.25,0,Math.PI*2),s.stroke();for(let a=0;a<10;a++){const l=a/10*Math.PI*2;s.beginPath(),s.moveTo(256/2+Math.cos(l)*256*.25,256/2+Math.sin(l)*256*.25),s.lineTo(256/2+Math.cos(l)*256*.38,256/2+Math.sin(l)*256*.38),s.stroke()}}const r=new mn(n);return r.wrapS=Kt,r.wrapT=Kt,r.colorSpace=Lt,r}function x_(){const i=document.createElement("canvas");i.width=128,i.height=160;const e=i.getContext("2d"),t=_o(313);e.fillStyle="#c8b48b",e.fillRect(0,0,128,160);for(let s=0;s<160;s++)e.fillStyle=t()>.5?"rgba(92,68,42,0.1)":"rgba(240,224,185,0.12)",e.fillRect(t()*128,t()*160,6+t()*18,2+t()*8);e.strokeStyle="rgba(42, 28, 16, 0.72)",e.lineWidth=2;for(let s=26;s<140;s+=12)e.beginPath(),e.moveTo(16,s),e.lineTo(84+t()*28,s+(t()-.5)*2),e.stroke();e.fillStyle="rgba(110, 26, 22, 0.36)",e.beginPath(),e.arc(94,124,14,0,Math.PI*2),e.fill();const n=new mn(i);return n.colorSpace=Lt,n}function __(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=512/2,s=512/2;t.fillStyle="#1f242c",t.fillRect(0,0,512,512);const o=t.createRadialGradient(n,s,18,n,s,250);o.addColorStop(0,"#364354"),o.addColorStop(.6,"#232933"),o.addColorStop(1,"#181c22"),t.fillStyle=o,t.beginPath(),t.arc(n,s,252,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(145, 210, 255, 0.55)",t.lineWidth=4,t.beginPath(),t.arc(n,s,226,0,Math.PI*2),t.stroke(),t.lineWidth=2.5,t.beginPath(),t.arc(n,s,178,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,96,0,Math.PI*2),t.stroke();for(let a=0;a<10;a++){const l=(a+.5)/10*Math.PI*2+Math.PI*.5;t.beginPath(),t.moveTo(n+Math.cos(l)*96,s+Math.sin(l)*96),t.lineTo(n+Math.cos(l)*226,s+Math.sin(l)*226),t.stroke(),t.beginPath(),t.arc(n+Math.cos(l)*202,s+Math.sin(l)*202,10,0,Math.PI*2),t.stroke()}const r=new mn(e);return r.colorSpace=Lt,r}function y_(){const i=new $e(.11,.34,6.2,6,3);i.translate(0,3.1,0);const e=i.getAttribute("position");for(let t=0;t<e.count;t++){const n=e.getY(t);n>.2&&(e.setX(t,e.getX(t)+Math.sin(n*.65)*.06),e.setZ(t,e.getZ(t)+Math.cos(n*.5)*.05))}return i.computeVertexNormals(),i}function M_(){const i=_o(551),t=[{r:2.35,h:3.1,y:3.3,bot:3886402,top:9283991},{r:1.9,h:2.9,y:5.1,bot:4545358,top:10665904},{r:1.4,h:2.6,y:6.75,bot:5402207,top:12769486},{r:.85,h:2.1,y:8.2,bot:6455408,top:14478054}].map(n=>{const s=new Gt(n.r,n.h,7,1),o=s.getAttribute("position");for(let r=0;r<o.count;r++){const a=o.getY(r);a<0&&(o.setX(r,o.getX(r)*(.86+i()*.28)),o.setZ(r,o.getZ(r)*(.86+i()*.28)),o.setY(r,a+(i()-.5)*.25))}return s.translate(0,n.y,0),s.computeVertexNormals(),gi(s,n.bot,n.top,n.y-n.h*.5,n.y+n.h*.5)});return _n(t)}function S_(){const i=[],e=new $e(.1,.36,7.2,6,4);e.translate(0,3.6,0);const t=e.getAttribute("position");for(let s=0;s<t.count;s++){const o=t.getY(s);t.setX(s,t.getX(s)+Math.sin(o*.55)*.28),t.setZ(s,t.getZ(s)+Math.cos(o*.42)*.18)}e.computeVertexNormals(),i.push(gi(e,2499104,4933186,0,7.2));const n=[{len:2.9,r0:.04,r1:.11,y:4.5,rx:.72,rz:.55},{len:2.4,r0:.035,r1:.1,y:5.2,rx:-.68,rz:-.78},{len:2.1,r0:.03,r1:.09,y:3.4,rx:.35,rz:-.98},{len:1.7,r0:.025,r1:.07,y:6.1,rx:-.82,rz:.42}];for(const s of n){const o=new $e(s.r0,s.r1,s.len,5,1);o.translate(0,s.len*.5,0),o.rotateZ(s.rz),o.rotateX(s.rx),o.translate(0,s.y,0),i.push(gi(o,3090982,6051666,s.y-1,s.y+s.len))}return _n(i)}function Mh(){const i=new Tc(1,1),e=i.getAttribute("position");for(let t=0;t<e.count;t++){const n=e.getX(t),s=e.getY(t),o=e.getZ(t),r=.78+.36*(.5+.5*Qs(n*1.9+2.1,o*1.9+s*1.3,2,2,.5,333));e.setXYZ(t,n*r,s*r*.72,o*r)}return i.computeVertexNormals(),gi(i,3027768,6779499,-.7,.75)}function b_(){const i=new wc(1,1),e=i.getAttribute("position");for(let t=0;t<e.count;t++){const n=e.getX(t),s=e.getY(t),o=e.getZ(t),r=.8+.42*sc(n*1.4+4.3,o*1.4+s*1.1,2,2,.5,709);e.setXYZ(t,n*r,(s+.35)*r*1.45,o*r)}return i.computeVertexNormals(),gi(i,1843238,4542302,-.8,1.8)}function w_(){const i=[],e=new $e(.62,.72,7.6,10,1),t=e.getAttribute("position");for(let s=0;s<t.count;s++)if(t.getY(s)>3){const o=Math.atan2(t.getZ(s),t.getX(s));t.setY(s,t.getY(s)+Math.sin(o*3)*.55-.15)}e.computeVertexNormals(),i.push(gi(e,7564386,14209218,-3.8,4.2));const n=new je(1.85,.7,1.85);return n.translate(0,-3.9,0),i.push(gi(n,6051663,10393483,-4.3,-3.4)),_n(i)}function T_(){const i=[];for(let t=0;t<12;t++){const n=new oi(.24,.055,6,10);n.scale(.65,1.35,1),t%2===1&&n.rotateY(Math.PI*.5),n.translate(0,-t*.56,0),i.push(gi(n,2498592,4866880,-12*.6,.2))}return _n(i)}function A_(){const i=gh&&gh[0];return{cabin:{title:i?i.title:"Bilhete Rasgado — Diário da Cabana",body:"Acordei no frio sem lembrar quem me trouxe até esta floresta sem estrelas. Uma sombra sem rosto me arrastou através do sono e me deixou diante deste casebre. Deixei a lanterna tática e o facão enferrujado sobre a mesa — use-os com sabedoria. O arco de pedra ao norte exige dez fragmentos para rasgar este lugar."},landmarks:[{landmarkIndex:1,id:"note_0",title:"Carta do Vigia — Purgatório das Raízes",body:"A lua cheia nunca se move neste céu. Nenhum amanhecer chega. Descobri tarde demais que esta mata não pertence à Terra: é uma antecâmara onde almas arrancadas vagam enquanto algo antigo escuta cada passo."},{landmarkIndex:3,id:"note_1",title:"Pergaminho da Capela Invertida",body:"As colunas de mármore não pertencem à floresta. Quando o terceiro fragmento cai, o próprio Purgatório racha o chão em brasa. Estamos suspensos exatamente entre o Céu e o Inferno — no vão que ambos esqueceram."},{landmarkIndex:5,id:"note_2",title:"Inscrição do Limiar — THE VOID",body:"Os antigos chamaram este intervalo de O Vazio. Cada fragmento quebrado dilacera o eclipse lunar e enfraquece a gravidade do mundo. Quando o sexto selo se romper, as ruínas suspensas vão descer das nuvens."},{landmarkIndex:7,id:"note_3",title:"Último Eco — Aviso Final",body:"As criaturas caçam pelo som e recuam perante o pulso de ressonância. Afie o facão sempre que encontrar uma pedra de amolar e poupe a bateria no escuro. Ao reunir o décimo fragmento, não olhe para o eclipse — corra direto ao portal!"}]}}function E_(i,e,t="high"){const n=Ae.SPAWN_POS.x,s=Ae.SPAWN_POS.z,o=Ae.CABIN_POS.x,r=Ae.CABIN_POS.z,a=Ae.PORTAL_POS.x,l=Ae.PORTAL_POS.z,c=Ae.LANDMARKS.map(N=>{const B=Qs(N.x*.022+3.1,N.z*.022-1.7,3,2,.5,101)*2.1;return Fi(B*.55,-.35,1.35)});function u(N,B,ae,Be,Ge,ke){const tt=Ge-ae,kt=ke-Be,Mt=tt*tt+kt*kt,Zn=Mt>0?Fi(((N-ae)*tt+(B-Be)*kt)/Mt,0,1):0,Ei=ae+tt*Zn,$n=Be+kt*Zn,Kn=N-Ei,ci=B-$n;return Kn*Kn+ci*ci}function h(N,B){let ae=Qs(N*.02,B*.02,4,2.05,.5,101)*2.85;ae+=sc(N*.036+7.2,B*.036-4.1,2,2.1,.5,404)*.9-.35;const Be=Math.hypot(N-n,B-s),Ge=1-Ot(6,16,Be);ae=Tn(ae,0,Ge);const ke=Math.hypot(N-o,B-r),tt=1-Ot(7.5,15.5,ke);ae=Tn(ae,0,tt);const kt=Math.hypot(N-a,B-l),Mt=1-Ot(10.5,22,kt);ae=Tn(ae,0,Mt);const Zn=Math.sqrt(u(N,B,n,s+2,o,r+3)),Ei=1-Ot(3,7.5,Zn);ae=Tn(ae,0,Ei);const $n=Math.sqrt(u(N,B,o,r-3.5,a,l+6)),Kn=1-Ot(2.6,7,$n);ae=Tn(ae,0,Kn);for(let wn=0;wn<Ae.LANDMARKS.length;wn++){const us=Ae.LANDMARKS[wn],hs=Math.hypot(N-us.x,B-us.z);if(hs<13){const pt=1-Ot(4.6,12.5,hs);ae=Tn(ae,c[wn],pt)}}const ci=Qs(N*.035+11.4,B*.035-8.2,2,2,.5,888)*6,qi=Math.max(Math.abs(N),Math.abs(B))+ci*.5;if(qi>108){const wn=Ot(108,139,qi),us=.72+.58*sc(N*.055,B*.055,3,2,.5,909);ae+=wn*wn*21*us}if(Math.abs(N-o)<3.55&&B>r-3.05&&B<r+5.75){const wn=1-Ot(r+5.15,r+5.75,B);ae=Math.max(ae,.06*wn)}if(kt<7.8){const wn=1-Ot(7.1,7.8,kt);ae=Math.max(ae,.08*wn)}return ae}const f=new Rt;f.name="ecos-world",i.add(f);const m=new We(1122100),g=new We(2628380),v=new We(2887954),p=new We(1640725);i.fog=new xc(m.getHex(),.0112);const d=new We(12770559),b=new We(15119759),y=new We(16748410),_=new We(5009312),I=new We(7221304),T=new We(1712668),C=new We(2757648),R=new r_(_.getHex(),T.getHex(),.92);i.add(R);const M=new d_(1450552,.34);i.add(M);const S=new F(24,72,-88),E=new h_(d.getHex(),2.45);E.position.copy(S),E.castShadow=!0,E.shadow.mapSize.set(1024,1024),E.shadow.camera.left=-48,E.shadow.camera.right=48,E.shadow.camera.top=48,E.shadow.camera.bottom=-48,E.shadow.camera.near=12,E.shadow.camera.far=210,E.shadow.bias=-5e-4,E.shadow.normalBias=.04,i.add(E),i.add(E.target);const W={uTime:{value:0},uVoidCorruption:{value:0}},k=new Vt({side:Mn,depthWrite:!1,fog:!1,uniforms:W,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uVoidCorruption;
      varying vec3 vDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm2(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += noise(p) * a;
          p = p * 2.03 + vec2(1.7, 9.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        float h = clamp(vDir.y, 0.0, 1.0);
        float c = clamp(uVoidCorruption, 0.0, 1.0);
        float purg = smoothstep(0.18, 0.52, c);
        float hell = smoothstep(0.48, 0.85, c);
        float voidEnd = smoothstep(0.78, 1.0, c);

        // Zenith & horizon gradients shifting across phases
        vec3 zenith0 = vec3(0.028, 0.058, 0.135);
        vec3 horizon0 = vec3(0.088, 0.155, 0.255);

        vec3 zenith1 = vec3(0.075, 0.055, 0.072);
        vec3 horizon1 = vec3(0.22, 0.125, 0.105);

        vec3 zenith2 = vec3(0.16, 0.11, 0.075);
        vec3 horizon2 = vec3(0.30, 0.078, 0.058);

        vec3 zenith3 = vec3(0.032, 0.012, 0.055);
        vec3 horizon3 = vec3(0.26, 0.045, 0.095);

        vec3 zenith = mix(zenith0, zenith1, purg);
        zenith = mix(zenith, zenith2, hell * (1.0 - voidEnd * 0.85));
        zenith = mix(zenith, zenith3, voidEnd);

        vec3 horizon = mix(horizon0, horizon1, purg);
        horizon = mix(horizon, horizon2, hell);
        horizon = mix(horizon, horizon3, voidEnd);

        vec3 col = mix(horizon, zenith, pow(max(h, 0.0001), 0.52));

        // Drifting moonlit / ember clouds
        vec2 uv = vDir.xz / max(vDir.y + 0.22, 0.14);
        float cl = fbm2(uv * 1.45 + vec2(uTime * 0.012, uTime * 0.006));
        float cloudMask = smoothstep(0.42, 0.82, cl) * smoothstep(0.02, 0.28, h);
        vec3 cloudCol0 = vec3(0.14, 0.22, 0.36);
        vec3 cloudCol1 = vec3(0.38, 0.16, 0.09);
        vec3 cloudCol2 = vec3(0.42, 0.09, 0.18);
        vec3 cloudCol = mix(cloudCol0, cloudCol1, smoothstep(0.22, 0.72, c));
        cloudCol = mix(cloudCol, cloudCol2, voidEnd);
        col = mix(col, cloudCol, cloudMask * (0.42 + 0.25 * c));

        // Faint heaven/hell upper sky rift when corruption >= 0.55
        float riftBand = smoothstep(0.45, 0.85, c) * exp(-abs(vDir.x * 2.2) * 2.6) * smoothstep(0.15, 0.75, h);
        float riftFlicker = 0.75 + 0.25 * sin(uTime * 1.3 + vDir.z * 6.0);
        vec3 riftCol = mix(vec3(0.75, 0.52, 0.22), vec3(0.85, 0.24, 0.38), voidEnd);
        col += riftCol * riftBand * riftFlicker * 0.35;

        // Crisp twinkling stars (dim slightly in bright hell haze, sharpen in Void)
        vec2 starGrid = floor(vDir.xz / max(h + 0.18, 0.15) * 95.0);
        float st = hash(starGrid + floor(vDir.y * 120.0) * 1.13);
        float starMask = step(0.9965, st) * smoothstep(0.12, 0.55, h) * (1.0 - cloudMask * 0.85);
        float twinkle = 0.65 + 0.35 * sin(uTime * 2.4 + st * 90.0);
        vec3 starCol = mix(vec3(0.85, 0.92, 1.0), vec3(1.0, 0.78, 0.65), hell);
        col += starCol * starMask * twinkle * (0.85 - 0.35 * purg + 0.25 * voidEnd);

        // Northern sky moonlight glow scatter
        vec3 moonDir = normalize(vec3(0.0, 68.0, -155.0));
        float mDot = max(dot(vDir, moonDir), 0.0);
        vec3 scatterCol = mix(vec3(0.32, 0.48, 0.78), vec3(0.82, 0.34, 0.18), smoothstep(0.28, 0.78, c));
        col += scatterCol * pow(mDot, 10.0) * (0.38 + 0.28 * c);

        gl_FragColor = vec4(col, 1.0);
      }
    `}),z=new nt(new nn(235,32,20),k);z.frustumCulled=!1,f.add(z);const se=new F(0,68,-155),Z={uTime:{value:0},uVoidCorruption:{value:0}},ue=new Vt({fog:!1,uniforms:Z,vertexShader:`
      varying vec3 vNormalDir;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = normalize(position);
        vNormalDir = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uVoidCorruption;
      varying vec3 vNormalDir;
      varying vec3 vLocalPos;

      float hash(vec3 p) {
        return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
      }
      float noise(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = hash(i);
        float n100 = hash(i + vec3(1,0,0));
        float n010 = hash(i + vec3(0,1,0));
        float n110 = hash(i + vec3(1,1,0));
        float n001 = hash(i + vec3(0,0,1));
        float n101 = hash(i + vec3(1,0,1));
        float n011 = hash(i + vec3(0,1,1));
        float n111 = hash(i + vec3(1,1,1));
        return mix(
          mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
          mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
          f.z
        );
      }

      void main() {
        float c = clamp(uVoidCorruption, 0.0, 1.0);
        float craters = noise(vLocalPos * 5.2) * 0.55 + noise(vLocalPos * 12.0) * 0.3 + noise(vLocalPos * 24.0) * 0.15;
        vec3 baseMoon = mix(vec3(0.68, 0.78, 0.92), vec3(0.96, 0.98, 1.0), smoothstep(0.32, 0.85, craters));

        // Subtle limb darkening -> eclipse rim glow
        float rim = 1.0 - clamp(abs(vNormalDir.z), 0.0, 1.0);
        vec3 moonCol = baseMoon * (1.05 - rim * 0.25);

        // Eclipse core encroaching as shards collected (3..10)
        float eclipse = smoothstep(0.22, 0.92, c);
        float centerMask = 1.0 - smoothstep(0.45 - eclipse * 0.18, 0.98, rim);
        moonCol = mix(moonCol, vec3(0.06, 0.02, 0.03), eclipse * centerMask * 0.88);

        // Golden-crimson molten fractures across moon surface
        float crackWave = abs(noise(vLocalPos * 7.5 + vec3(0.0, 0.0, c * 0.4)) - 0.5);
        float crackMask = (1.0 - smoothstep(0.015, 0.05 + eclipse * 0.04, crackWave)) * eclipse;
        float pulse = 0.78 + 0.22 * sin(uTime * 2.2 + vLocalPos.y * 6.0);
        vec3 fissureCol = mix(vec3(1.0, 0.65, 0.2), vec3(1.0, 0.18, 0.16), smoothstep(0.45, 1.0, c));
        moonCol += fissureCol * crackMask * 2.1 * pulse;

        // Intense eclipse corona rim
        moonCol += fissureCol * pow(max(rim, 0.0001), 3.0) * eclipse * 1.45;

        gl_FragColor = vec4(moonCol, 1.0);
      }
    `}),Q=new nt(new nn(14.5,32,24),ue);Q.position.copy(se),Q.frustumCulled=!1,f.add(Q);const _e={uTime:{value:0},uVoidCorruption:{value:0}},be=new Vt({transparent:!0,depthWrite:!1,blending:En,fog:!1,uniforms:_e,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uVoidCorruption;
      varying vec2 vUv;
      void main() {
        float r = length(vUv);
        if (r > 1.0) discard;
        float c = clamp(uVoidCorruption, 0.0, 1.0);
        float eclipse = smoothstep(0.2, 0.85, c);

        // Soft silvery glow
        float softGlow = exp(-r * r * 3.6) * (0.48 - eclipse * 0.14);
        vec3 col = mix(vec3(0.55, 0.75, 1.0), vec3(0.95, 0.42, 0.18), eclipse) * softGlow;

        // Glowing golden-crimson eclipse ring expanding near moon rim (~0.52)
        float angle = atan(vUv.y, vUv.x);
        float wobble = sin(angle * 7.0 + uTime * 0.9) * 0.015 + cos(angle * 13.0 - uTime * 1.4) * 0.01;
        float ring = exp(-pow((r - (0.50 + wobble)) * 11.5, 2.0));
        vec3 ringCol = mix(vec3(1.0, 0.72, 0.25), vec3(1.0, 0.18, 0.22), smoothstep(0.5, 1.0, c));
        col += ringCol * ring * (0.12 + eclipse * 0.95);

        gl_FragColor = vec4(col, clamp(length(col), 0.0, 1.0));
      }
    `}),he=new nt(new ki(58,58),be);he.position.copy(se),he.lookAt(n,10,s),f.add(he);const U=Ae.WORLD_SIZE,Fe=128,ce=new ki(U,U,Fe,Fe);ce.rotateX(-Math.PI*.5);const Se=ce.getAttribute("position"),ye=new Float32Array(Se.count*3),Ce=new We(2174755),Ve=new We(2892827),ee=new We(1580826),ve=new We(5193519),Oe=new We(2830650),ne=new We(2369068),de=new We;for(let N=0;N<Se.count;N++){const B=Se.getX(N),ae=Se.getZ(N),Be=h(B,ae);Se.setY(N,Be);const Ge=.5+.5*Qs(B*.07,ae*.07,2,2,.5,512);de.copy(Ce).lerp(Ve,Ot(.35,.72,Ge)),Be<-.15&&de.lerp(ee,.55);const ke=Math.sqrt(u(B,ae,n,s+2,o,r+3.2)),tt=Qs(B*.25,ae*.25,2,2,.5,611)*.65,kt=1-Ot(1.35,3.05,ke+tt);de.lerp(ve,kt*.85);const Mt=Math.sqrt(u(B,ae,o,r-3.5,a,l+5.5)),Zn=1-Ot(1,2.75,Mt+tt*.8);de.lerp(ve,Zn*.52);const Ei=Math.hypot(B-a,ae-l),$n=1-Ot(7,13,Ei);de.lerp(ne,$n*.82);for(let Kn=0;Kn<Ae.LANDMARKS.length;Kn++){const ci=Ae.LANDMARKS[Kn],qi=Math.hypot(B-ci.x,ae-ci.z);qi<6&&de.lerp(ne,(1-Ot(2.2,5.8,qi))*.48)}Be>2.2&&de.lerp(Oe,Ot(2,9.5,Be)*.9),ye[N*3]=de.r,ye[N*3+1]=de.g,ye[N*3+2]=de.b}ce.setAttribute("color",new ot(ye,3)),ce.computeVertexNormals();const L={uTime:{value:0},uVoidCorruption:{value:0}},V=new lt({vertexColors:!0,roughness:.95,metalness:.04});V.customProgramCacheKey=()=>"ecos-terrain-cracks-v1",V.onBeforeCompile=N=>{N.uniforms.uTime=L.uTime,N.uniforms.uVoidCorruption=L.uVoidCorruption,N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vTerrainWorldPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 tWorldPos = modelMatrix * vec4(transformed, 1.0);
        vTerrainWorldPos = tWorldPos.xyz;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform float uVoidCorruption;
        varying vec3 vTerrainWorldPos;

        float tHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float tNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(tHash(i), tHash(i + vec2(1.0, 0.0)), f.x),
            mix(tHash(i + vec2(0.0, 1.0)), tHash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float corr = clamp(uVoidCorruption, 0.0, 1.0);
        if (corr > 0.16) {
          vec2 p = vTerrainWorldPos.xz;
          float nA = tNoise(p * 0.14);
          float nB = tNoise(p * 0.31 + vec2(7.3, -4.1));
          float ridgeA = 1.0 - abs(nA * 2.0 - 1.0);
          float ridgeB = 1.0 - abs(nB * 2.0 - 1.0);
          float distPortal = length(p - vec2(0.0, -24.0));
          float radialReach = smoothstep(22.0 + corr * 110.0, 0.0, distPortal);
          float width = mix(0.955, 0.905, smoothstep(0.28, 0.95, corr));
          float crack = smoothstep(width, 0.992, ridgeA * 0.78 + ridgeB * 0.28);
          float intensity = smoothstep(0.18, 0.72, corr) * radialReach;
          float pulse = 0.72 + 0.28 * sin(uTime * 2.4 - distPortal * 0.18);
          vec3 emberCol = mix(vec3(1.15, 0.42, 0.06), vec3(1.35, 0.16, 0.22), smoothstep(0.6, 1.0, corr));
          totalEmissiveRadiance += emberCol * crack * intensity * pulse * 1.45;
        }`)};const P=new nt(ce,V);P.receiveShadow=!0,f.add(P);const K=[],q=[],pe=Ae.WORLD_HALF-2;q.push({type:"box",minX:-145,maxX:145,minZ:-145,maxZ:-pe},{type:"box",minX:-145,maxX:145,minZ:pe,maxZ:145},{type:"box",minX:-145,maxX:-pe,minZ:-145,maxZ:145},{type:"box",minX:pe,maxX:145,minZ:-145,maxZ:145});const te=_h(41,2,1),w=_h(82,2,2),x=v_(3,2),D=yh(77,!1),H=yh(109,!0),ie=x_(),re=new Rt;re.position.set(o,0,r),f.add(re);const Ue=new lt({map:te,roughness:.9,metalness:.04}),Ie=new lt({map:w,roughness:.92,metalness:.02}),X=new lt({map:x,roughness:.88,metalness:.08});new lt({color:2760470,roughness:.9}),new lt({color:2237738,roughness:.55,metalness:.72}),new yn({color:6060707,transparent:!0,opacity:.45}),new yn({color:16764285});const me=[],j=[],ge=[],Te=[],le=[],G=[],ze=new rt,De=new mi,Je=new Cn,O=new F,we=new F(1,1,1);function $(N,B,ae,Be,Ge,ke=0,tt=0,kt=0){Je.set(ke,tt,kt),De.setFromEuler(Je),O.set(ae,Be,Ge),ze.compose(O,De,we),B.applyMatrix4(ze),N.push(B)}const xe=new nt(new je(7.28,.12,8.4),Ie);xe.position.set(0,0,1.05),xe.receiveShadow=!0,re.add(xe);const Pe=3.1,Ne=.28,Ke=.06+Pe*.5;$(me,new je(7.28,Pe,Ne),0,Ke,-3),q.push({type:"box",minX:o-3.64,maxX:o+3.64,minZ:r-3.14,maxZ:r-2.86}),$(me,new je(Ne,Pe,6.28),-3.5,Ke,0),q.push({type:"box",minX:o-3.64,maxX:o-3.36,minZ:r-3.14,maxZ:r+3.14}),$(me,new je(Ne,Pe,6.28),3.5,Ke,0),q.push({type:"box",minX:o+3.36,maxX:o+3.64,minZ:r-3.14,maxZ:r+3.14});for(const N of[-1,1]){$(j,new je(.36,1.05,1.45),N*3.5,1.85,-.3),$(le,new je(.38,.72,1.1),N*3.5,1.85,-.3);for(let B=-1;B<=1;B++)$(me,new je(.42,.14,1.56),N*3.5,1.85+B*.28,-.3,B*.08,0,0)}$(me,new je(2.44,Pe,Ne),-2.42,Ke,3),q.push({type:"box",minX:o-3.64,maxX:o-1.2,minZ:r+2.86,maxZ:r+3.14}),$(me,new je(2.44,Pe,Ne),2.42,Ke,3),q.push({type:"box",minX:o+1.2,maxX:o+3.64,minZ:r+2.86,maxZ:r+3.14}),$(me,new je(2.4,.78,Ne),0,2.77,3),$(j,new je(2.68,.16,.36),0,2.38,3);for(const N of[-1.24,1.24])$(j,new je(.14,2.4,.36),N,1.2,3);const it=new je(1.18,2.28,.09);it.translate(.59,1.14,0),$(me,it,-1.22,.08,3.08,0,-Math.PI*.68,0);for(const N of[-3.54,3.54])for(const B of[-3.04,3.04])$(j,new je(.24,Pe+.1,.24),N,Ke,B);for(const N of[-3.15,3.15])$(j,new je(.2,2.75,.2),N,1.42,4.95),q.push({type:"cylinder",x:o+N,z:r+4.95,r:.16});$(j,new je(7.6,.22,.26),0,2.78,4.95);const wt=.44,at=4.65,Ct=9.2;for(const N of[-1,1])$(ge,new je(at,.18,Ct),N*2.02,4.08,.95,0,0,-N*wt);$(j,new je(.28,.28,Ct+.15),0,5.05,.95);const Bt=new ca;Bt.moveTo(-3.65,0),Bt.lineTo(3.65,0),Bt.lineTo(0,1.9),Bt.closePath(),$(me,new po(Bt,{depth:.26,bevelEnabled:!1}),0,3.12,-3.13),$(me,new po(Bt,{depth:.26,bevelEnabled:!1}),0,3.12,2.87),$(Te,new $e(.025,.025,.48,6),1.58,2.64,3.72),$(Te,new $e(.08,.18,.1,6),1.58,2.5,3.72),$(G,new $e(.11,.09,.24,8),1.58,2.38,3.72),$(Te,new $e(.14,.12,.06,6),1.58,2.24,3.72);const On=new sl(16753738,11.5,22,1.55);On.position.set(o+1.58,2.32,r+3.85),f.add(On);const Qt=-1.45;$(me,new je(2.9,.09,1.08),0,.84,Qt);for(const N of[-1.25,1.25])for(const B of[-.42,.42])$(j,new je(.11,.8,.11),N,.42,Qt+B);q.push({type:"box",minX:o-1.46,maxX:o+1.46,minZ:r+Qt-.56,maxZ:r+Qt+.56}),$(Te,new $e(.08,.12,.14,8),1.18,.95,Qt-.25),$(G,new $e(.045,.06,.16,8),1.18,1.08,Qt-.25);const on=new sl(16751424,6.2,12.5,1.65);on.position.set(o+.5,1.55,r+Qt+.2),f.add(on);const Sn=2.65,rn=.6;$(j,new je(1,.78,1.72),Sn,.42,rn),$(me,new je(1.06,.06,1.78),Sn,.81,rn),q.push({type:"box",minX:o+Sn-.54,maxX:o+Sn+.54,minZ:r+rn-.9,maxZ:r+rn+.9});function Tt(N,B){const ae=N.index?N.toNonIndexed():N,Be=ae.getAttribute("position"),Ge=new Float32Array(Be.count*3),ke=new We(B);for(let tt=0;tt<Be.count;tt++)Ge[tt*3]=ke.r,Ge[tt*3+1]=ke.g,Ge[tt*3+2]=ke.b;return ae.setAttribute("color",new ot(Ge,3)),ae}const Rn=new nt(_n(me),Ue);Rn.castShadow=!0,Rn.receiveShadow=!0;const zn=[];for(let N=0;N<j.length;N++)zn.push(Tt(j[N],2760470));for(let N=0;N<Te.length;N++)zn.push(Tt(Te[N],2237738));const Wn=new je(2.6,.02,1.9);Wn.translate(0,.07,.45),zn.push(Tt(Wn,4530208));const ln=new nt(_n(zn),new lt({vertexColors:!0,roughness:.88,metalness:.14}));ln.castShadow=!1,ln.receiveShadow=!0;const en=new nt(_n(ge),X);en.castShadow=!1,en.receiveShadow=!0;const gn=[];for(let N=0;N<le.length;N++)gn.push(Tt(le[N],3887214));for(let N=0;N<G.length;N++)gn.push(Tt(G[N],16764285));const Bn=new nt(_n(gn),new yn({vertexColors:!0}));re.add(Rn,ln,en,Bn);const Ut=[],A=new Set,J=[],fe=[],oe=[];function Y(){const N=new Rt,B=new $e(.048,.044,.34,10);B.rotateZ(Math.PI*.5);const ae=new $e(.082,.05,.12,10);ae.rotateZ(Math.PI*.5),ae.translate(.2,0,0);const Be=new sa(.072,10);Be.rotateY(Math.PI*.5),Be.translate(.262,0,0);const Ge=new nt(_n([Tt(B,2896956),Tt(ae,12753480),Tt(Be,15196627)]),new lt({vertexColors:!0,roughness:.38,metalness:.72}));N.add(Ge);const ke=new nt(new Ts(.18,.24,16),new yn({color:10334920,side:qt,transparent:!0,opacity:.45}));return ke.rotation.x=-Math.PI*.5,ke.position.y=-.055,N.add(ke),N}function Re(){const N=new Rt,B=new je(.24,.048,.065);B.translate(-.26,0,0);const ae=new je(.04,.055,.11);ae.translate(-.14,0,0);const Be=new je(.56,.018,.1);Be.translate(.15,0,0);const Ge=new Gt(.052,.14,4);Ge.rotateZ(-Math.PI*.5),Ge.scale(1,1,.3),Ge.translate(.48,0,0);const ke=new nt(_n([Tt(B,3876376),Tt(ae,6041374),Tt(Be,9081497),Tt(Ge,6041374)]),new lt({vertexColors:!0,roughness:.55,metalness:.65}));N.add(ke);const tt=new nt(new Ts(.26,.32,18),new yn({color:14261059,side:qt,transparent:!0,opacity:.42}));return tt.rotation.x=-Math.PI*.5,tt.position.y=-.025,N.add(tt),N}const Me=new rt,Le=new mi,Ee=new F,He=new F(1,1,1),st=new F(0,0,0),Ze=new F(0,1,0),ht=A_(),_t=1+ht.landmarks.length,yt=new je(.32,.015,.4);yt.rotateY(.22);const cn=new lt({map:ie,roughness:.9,emissive:3877908,emissiveIntensity:.35}),dt=new Xt(yt,cn,_t);dt.frustumCulled=!1;const Qe=new Ts(.22,.26,16);Qe.rotateX(-Math.PI*.5),Qe.translate(0,.005,0);const Xn=new yn({color:14270082,side:qt,transparent:!0,opacity:.4}),ft=new Xt(Qe,Xn,_t);ft.frustumCulled=!1;const Pn=_n([Tt(new je(.28,.09,.13),4542299),Tt(new je(.3,.032,.14).translate(0,.015,0),8042651)]),Hi=new lt({vertexColors:!0,roughness:.65,metalness:.25,emissive:1452320,emissiveIntensity:.65}),an=[0,2,4,6,8,9],un=new Xt(Pn,Hi,1+an.length);un.frustumCulled=!1;const At=_n([Tt(new $e(.068,.068,.22,10),2370613),Tt(new $e(.069,.069,.075,10).translate(0,.07,0),14261059),Tt(new $e(.028,.028,.025,8).translate(0,.122,0),15196627)]),kn=new lt({vertexColors:!0,roughness:.42,metalness:.62,emissive:2759432,emissiveIntensity:.55}),_i=[1,3,5,7,8,9],Nt=new Xt(At,kn,1+_i.length);Nt.frustumCulled=!1;const qn=new oa(.38,0);qn.scale(.68,1.55,.68);const Yn=new lt({color:14411247,emissive:10334920,emissiveIntensity:1.35,roughness:.14,metalness:.35}),rr=new oi(.56,.028,6,20),Ec=new yn({color:13227750}),yi=new Xt(qn,Yn,Ae.LANDMARKS.length);yi.frustumCulled=!1;const Mi=new Xt(rr,Ec,Ae.LANDMARKS.length);Mi.frustumCulled=!1;const ss=Y();ss.position.set(o-.82,.95,r+Qt+.08),ss.rotation.y=.4,f.add(ss),Ut.push({id:"flashlight",type:"flashlight",label:"Pegar Lanterna Tática",x:ss.position.x,y:ss.position.y,z:ss.position.z,collected:!1,mesh:ss});const os=Re();os.position.set(o+.02,.92,r+Qt+.06),os.rotation.y=-.35,f.add(os),Ut.push({id:"machete",type:"weapon",label:"Pegar Facão Enferrujado",x:os.position.x,y:os.position.y,z:os.position.z,collected:!1,mesh:os});const Cc=o+.78,Rc=.9,Pc=r+Qt+.12;Ee.set(Cc,Rc,Pc),Le.identity(),Me.compose(Ee,Le,He),dt.setMatrixAt(0,Me),ft.setMatrixAt(0,Me);const Dd={id:"note_cabin",type:"lore",label:"Ler Bilhete Rasgado",instanceIndex:0,x:Cc,y:Rc,z:Pc,collected:!1,mesh:new xt,loreTitle:ht.cabin.title,loreBody:ht.cabin.body};Ut.push(Dd);const Rs={id:"whetstone_cabin",type:"whetstone",label:"Usar Pedra de Amolar (+5 Durab.)",instanceIndex:0,x:o+Sn-.06,y:.9,z:r+rn-.36,baseY:.9,rotY:.5,floating:!1,collected:!1,mesh:new xt};Ee.set(Rs.x,Rs.y,Rs.z),Le.setFromAxisAngle(Ze,Rs.rotY),Me.compose(Ee,Le,He),un.setMatrixAt(0,Me),Ut.push(Rs),fe.push(Rs);const yo={id:"battery_cabin",type:"battery",label:"Pegar Bateria (+50%)",instanceIndex:0,x:o+Sn-.04,y:.95,z:r+rn+.38,baseY:.95,rotY:0,floating:!1,collected:!1,mesh:new xt};Ee.set(yo.x,yo.y,yo.z),Le.identity(),Me.compose(Ee,Le,He),Nt.setMatrixAt(0,Me),Ut.push(yo),oe.push(yo);const Ud=_n([gi(new $e(.62,.78,.95,8).translate(0,.475,0),3883079,7371653,0,1),gi(new $e(.76,.68,.18,8).translate(0,1,0),4937057,9083560,.9,1.15)]),Lc=new lt({map:D,roughness:.9,metalness:.08,vertexColors:!0}),Mo=new Xt(Ud,Lc,Ae.LANDMARKS.length);Mo.castShadow=!1,Mo.receiveShadow=!0;const Ic=new $e(.28,.62,28,10,1,!0);Ic.translate(0,14,0);const ar={uTime:{value:0},uVoidCorruption:{value:0}},Nd=new Vt({transparent:!0,depthWrite:!1,blending:En,side:qt,uniforms:ar,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uVoidCorruption;
      varying vec2 vUv;
      void main() {
        float c = clamp(uVoidCorruption, 0.0, 1.0);
        float fade = pow(max(1.0 - vUv.y, 0.0), 1.85) * smoothstep(0.0, 0.08, vUv.y);
        float pulse = 0.72 + 0.28 * sin(uTime * 2.1 + vUv.y * 8.0);
        vec3 col = mix(vec3(0.58, 0.68, 0.80), vec3(0.85, 0.44, 0.16), smoothstep(0.32, 0.85, c));
        col = mix(col, vec3(0.68, 0.14, 0.16), smoothstep(0.82, 1.0, c));
        float alpha = fade * (0.11 + 0.08 * c) * pulse;
        gl_FragColor = vec4(col * alpha, alpha);
      }
    `}),rs=new Xt(Ic,Nd,Ae.LANDMARKS.length);rs.frustumCulled=!1;for(let N=0;N<Ae.LANDMARKS.length;N++){const B=Ae.LANDMARKS[N],ae=h(B.x,B.z);Ee.set(B.x,ae,B.z),Le.setFromAxisAngle(Ze,N*.63),Me.compose(Ee,Le,He),Mo.setMatrixAt(N,Me),rs.setMatrixAt(N,Me),q.push({type:"cylinder",x:B.x,z:B.z,r:.78}),Ee.set(B.x,ae+1.85,B.z),Me.compose(Ee,Le,He),yi.setMatrixAt(N,Me),Mi.setMatrixAt(N,Me);const Be={id:B.id,type:"shard",label:`Coletar Fragmento: ${B.name}`,shardName:B.name,landmarkIndex:N,x:B.x,y:ae+1.85,z:B.z,baseY:ae+1.85,collected:!1,mesh:new xt};Ut.push(Be),J.push(Be)}Mo.instanceMatrix.needsUpdate=!0,rs.instanceMatrix.needsUpdate=!0,yi.instanceMatrix.needsUpdate=!0,Mi.instanceMatrix.needsUpdate=!0,f.add(Mo,rs,yi,Mi);const Dc=ht.landmarks.map(N=>N.landmarkIndex),Fd=new je(.55,.78,.48),ha=new Xt(Fd,Lc,Dc.length);for(let N=0;N<Dc.length;N++){const B=ht.landmarks[N],ae=Ae.LANDMARKS[B.landmarkIndex],Be=1.9+N*1.1,Ge=ae.x+Math.cos(Be)*3.15,ke=ae.z+Math.sin(Be)*3.15,tt=h(Ge,ke);Ee.set(Ge,tt+.39,ke),Le.setFromAxisAngle(Ze,-Be),Me.compose(Ee,Le,He),ha.setMatrixAt(N,Me),q.push({type:"cylinder",x:Ge,z:ke,r:.42}),Ee.set(Ge,tt+.8,ke),Me.compose(Ee,Le,He),dt.setMatrixAt(N+1,Me),ft.setMatrixAt(N+1,Me);const kt={id:B.id,type:"lore",label:`Ler: ${B.title}`,instanceIndex:N+1,x:Ge,y:tt+.85,z:ke,collected:!1,mesh:new xt,loreTitle:B.title,loreBody:B.body};Ut.push(kt)}ha.instanceMatrix.needsUpdate=!0,dt.instanceMatrix.needsUpdate=!0,ft.instanceMatrix.needsUpdate=!0,f.add(ha,dt,ft);for(let N=0;N<an.length;N++){const B=Ae.LANDMARKS[an[N]],ae=.55+N*.9,Be=B.x+Math.cos(ae)*2.95,Ge=B.z+Math.sin(ae)*2.95,ke=h(Be,Ge)+.34,tt={id:`whetstone_${N}`,type:"whetstone",label:"Usar Pedra de Amolar (+5 Durab.)",instanceIndex:N+1,x:Be,y:ke,z:Ge,baseY:ke,rotY:N*.5,floating:!0,collected:!1,mesh:new xt};Ee.set(Be,ke,Ge),Le.setFromAxisAngle(Ze,tt.rotY),Me.compose(Ee,Le,He),un.setMatrixAt(N+1,Me),Ut.push(tt),fe.push(tt)}un.instanceMatrix.needsUpdate=!0,f.add(un);for(let N=0;N<_i.length;N++){const B=Ae.LANDMARKS[_i[N]],ae=-1.15+N*1.05,Be=B.x+Math.cos(ae)*3.15,Ge=B.z+Math.sin(ae)*3.15,ke=h(Be,Ge)+.38,tt={id:`battery_${N}`,type:"battery",label:"Pegar Bateria (+50%)",instanceIndex:N+1,x:Be,y:ke,z:Ge,baseY:ke,rotY:N*.7,floating:!0,collected:!1,mesh:new xt};Ee.set(Be,ke,Ge),Le.setFromAxisAngle(Ze,tt.rotY),Me.compose(Ee,Le,He),Nt.setMatrixAt(N+1,Me),Ut.push(tt),oe.push(tt)}Nt.instanceMatrix.needsUpdate=!0,f.add(Nt);const as=new Rt;as.position.set(a,0,l),f.add(as);const Od=__(),da=new nt(new $e(7.35,7.65,.16,32),new lt({map:Od,roughness:.85,metalness:.12}));da.position.y=0,da.receiveShadow=!0,as.add(da);const zd=_n([new je(.68,3.1,.68).translate(0,1.55,0),new Gt(.49,.85,4).rotateY(Math.PI*.25).translate(0,3.52,0)]),Bd=new lt({map:H,roughness:.82,metalness:.14}),So=new Xt(zd,Bd,Ae.TOTAL_SHARDS);So.castShadow=!1,So.receiveShadow=!0;const Uc=new oa(.24,0);Uc.scale(.8,1.45,.8);const kd=new yn({color:16777215}),Si=new Xt(Uc,kd,Ae.TOTAL_SHARDS),Nc=new We(2040876),Vd=new We(14261059),Fc=6.55;for(let N=0;N<Ae.TOTAL_SHARDS;N++){const B=(N+.5)/Ae.TOTAL_SHARDS*Math.PI*2,ae=Math.sin(B)*Fc,Be=Math.cos(B)*Fc;Ee.set(ae,.06,Be),Le.setFromAxisAngle(new F(0,1,0),B),Me.compose(Ee,Le,He),So.setMatrixAt(N,Me),Ee.set(ae,4.25,Be),Me.compose(Ee,Le,He),Si.setMatrixAt(N,Me),Si.setColorAt(N,Nc),q.push({type:"cylinder",x:a+ae,z:l+Be,r:.54})}So.instanceMatrix.needsUpdate=!0,Si.instanceMatrix.needsUpdate=!0,Si.instanceColor&&(Si.instanceColor.needsUpdate=!0),as.add(So,Si);const Gd=new lt({map:H,roughness:.8,metalness:.2}),fa=[];for(const N of[-2.55,2.55]){const B=new je(1.15,6.2,1.35);B.translate(N,3.1,0),fa.push(B),q.push({type:"box",minX:a+N-.62,maxX:a+N+.62,minZ:l-.72,maxZ:l+.72})}const Oc=new oi(2.65,.58,8,22,Math.PI);Oc.translate(0,3.45,0),fa.push(Oc);const pa=new nt(_n(fa),Gd);pa.castShadow=!1,pa.receiveShadow=!0,as.add(pa);const Ps={uTime:{value:0},uOpen:{value:0},uCorruption:{value:0}},Hd=new Vt({transparent:!0,depthWrite:!1,side:qt,blending:ws,uniforms:Ps,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpen;
      uniform float uCorruption;
      varying vec2 vUv;
      void main() {
        float r = length(vUv);
        if (r > 1.0) discard;
        float a = atan(vUv.y, vUv.x);
        float c = clamp(uCorruption, 0.0, 1.0);
        float openAmt = clamp(uOpen, 0.0, 1.0);

        float swirlA = sin(a * 5.0 - r * 12.0 + uTime * (1.4 + openAmt * 3.0));
        float swirlB = cos(a * 3.0 + r * 9.0 - uTime * (0.9 + openAmt * 2.2));
        float tendrils = smoothstep(-0.15, 0.85, swirlA * 0.6 + swirlB * 0.4);
        float rings = 0.5 + 0.5 * sin(r * 20.0 - uTime * (2.4 + openAmt * 3.8));
        float rim = smoothstep(0.60, 0.96, r);
        float abyssCore = 1.0 - smoothstep(0.06, 0.58, r);

        vec3 obsidian = vec3(0.025, 0.018, 0.032);
        vec3 crimson = vec3(0.62, 0.095, 0.105);
        vec3 amber = vec3(0.86, 0.52, 0.19);
        vec3 moonSilver = vec3(0.76, 0.82, 0.90);

        // Dormant misty abyss inside stone arch
        vec3 dormantCol = mix(obsidian, moonSilver * 0.24, rim * 0.55 + tendrils * 0.16);
        dormantCol = mix(dormantCol, crimson * 0.32, c * rim * 0.65);

        // Opened THE VOID: churning obsidian pit ringed in dried crimson, hellfire amber & moon-silver sparks
        vec3 openCol = mix(obsidian, crimson, tendrils * (0.35 + 0.65 * r));
        openCol = mix(openCol, amber, smoothstep(0.42, 0.92, tendrils) * rings * (0.35 + 0.65 * rim));
        openCol += moonSilver * pow(max(rim, 0.0001), 3.2) * (0.55 + 0.45 * rings);
        openCol = mix(openCol, obsidian * 0.5, abyssCore * 0.88);

        vec3 col = mix(dormantCol, openCol, openAmt);
        float edgeMask = 1.0 - smoothstep(0.92, 1.0, r);
        float alpha = mix(0.22 + 0.26 * c, 0.96, openAmt) * edgeMask;
        alpha = max(alpha, rim * (0.18 + openAmt * 0.82) * edgeMask);
        gl_FragColor = vec4(col * (1.0 + openAmt * 0.35), alpha);
      }
    `}),ma=new nt(new sa(2.42,40),Hd);ma.position.set(0,3,0),as.add(ma);const ls=new nt(new oi(2.45,.08,8,36),new yn({color:9149872,transparent:!0,opacity:.26}));ls.position.set(0,3,0),as.add(ls);const Ls=new sl(10334920,.45,24,1.45);Ls.position.set(a,3.1,l+1.4),f.add(Ls);const Wi={x:a,z:l,mesh:ma,isOpen:!1},Pt=_o(202612);function ga(N,B,ae=0){if(Math.hypot(N-n,B-s)<8.5+ae||Math.abs(N)<5.6+ae&&B>3.5-ae&&B<39+ae||Math.abs(N-o)<8+ae&&B>r-6.5-ae&&B<r+7.5+ae||Math.abs(N)<4.2+ae&&B>l-1&&B<r-2||Math.hypot(N-a,B-l)<14.2+ae)return!0;for(let Be=0;Be<Ae.LANDMARKS.length;Be++){const Ge=Ae.LANDMARKS[Be];if(Math.hypot(N-Ge.x,B-Ge.z)<5.8+ae)return!0}return!1}const zc=Ae.QUALITY_PRESETS.high.treeCount,Bc=Ae.QUALITY_PRESETS.high.rockCount,kc=95,va=96,li=[];let Xi=0;for(;li.length<zc&&Xi<zc*8;){Xi++;const N=(Pt()*2-1)*119,B=(Pt()*2-1)*119;if(ga(N,B,0))continue;const ae=h(N,B);if(ae>4.2)continue;const Be=.78+Pt()*.75;li.push({x:N,y:ae-.18,z:B,rotY:Pt()*Math.PI*2,scale:Be,tint:.76+Pt()*.42,colR:.34*Be})}const cs=[];for(Xi=0;cs.length<kc&&Xi<kc*10;){Xi++;const N=(Pt()*2-1)*114,B=(Pt()*2-1)*114;if(ga(N,B,.8))continue;const ae=h(N,B);if(ae>3.8)continue;const Be=.85+Pt()*.65;cs.push({x:N,y:ae-.15,z:B,rotY:Pt()*Math.PI*2,scale:Be,colR:.32*Be})}const bi=[];for(Xi=0;bi.length<Bc&&Xi<Bc*10;){Xi++;const N=(Pt()*2-1)*118,B=(Pt()*2-1)*118;if(ga(N,B,.4))continue;const ae=h(N,B),Be=.65+Pt()*1.45,Ge=.55+Pt()*1.05,ke=.65+Pt()*1.45;bi.push({x:N,y:ae+Ge*.18,z:B,rotY:Pt()*Math.PI*2,sx:Be,sy:Ge,sz:ke,colR:Math.max(Be,ke)*.82})}const Is=new Xt(y_(),new lt({color:3877920,roughness:.96,metalness:.02}),li.length);Is.castShadow=!1,Is.receiveShadow=!0;const wi=new Xt(M_(),new lt({vertexColors:!0,roughness:.9,metalness:.03}),li.length);wi.castShadow=!0,wi.receiveShadow=!0;const bo=new Xt(S_(),new lt({vertexColors:!0,roughness:.94,metalness:.04}),cs.length);bo.castShadow=!1,bo.receiveShadow=!0;const Ds=new Xt(Mh(),new lt({vertexColors:!0,roughness:.92,metalness:.08}),bi.length);Ds.castShadow=!1,Ds.receiveShadow=!0;const xa=new Xt(b_(),new lt({vertexColors:!0,roughness:.95,metalness:.05}),va),Vc=new We;for(let N=0;N<li.length;N++){const B=li[N];Ee.set(B.x,B.y,B.z),Le.setFromAxisAngle(Ze,B.rotY),He.set(B.scale,B.scale*(.9+N%5*.05),B.scale),Me.compose(Ee,Le,He),Is.setMatrixAt(N,Me),wi.setMatrixAt(N,Me),Vc.setRGB(B.tint*.85,B.tint*1,B.tint*.94),wi.setColorAt(N,Vc)}Is.instanceMatrix.needsUpdate=!0,wi.instanceMatrix.needsUpdate=!0,wi.instanceColor&&(wi.instanceColor.needsUpdate=!0);for(let N=0;N<cs.length;N++){const B=cs[N];Ee.set(B.x,B.y,B.z),Le.setFromAxisAngle(Ze,B.rotY),He.set(B.scale,B.scale,B.scale),Me.compose(Ee,Le,He),bo.setMatrixAt(N,Me)}bo.instanceMatrix.needsUpdate=!0;for(let N=0;N<bi.length;N++){const B=bi[N];Ee.set(B.x,B.y,B.z),Le.setFromAxisAngle(Ze,B.rotY),He.set(B.sx,B.sy,B.sz),Me.compose(Ee,Le,He),Ds.setMatrixAt(N,Me)}Ds.instanceMatrix.needsUpdate=!0;for(let N=0;N<va;N++){const B=N%4,ae=(Math.floor(N/4)/(va/4)*2-1)*134,Be=(Pt()-.5)*6;let Ge=0,ke=0;B===0?(Ge=ae,ke=-131+Be):B===1?(Ge=ae,ke=131+Be):B===2?(Ge=-131+Be,ke=ae):(Ge=131+Be,ke=ae);const tt=9+Pt()*9,kt=8+Pt()*14,Mt=9+Pt()*9;Ee.set(Ge,2,ke),Le.setFromAxisAngle(Ze,Pt()*Math.PI*2),He.set(tt,kt,Mt),Me.compose(Ee,Le,He),xa.setMatrixAt(N,Me)}xa.instanceMatrix.needsUpdate=!0,f.add(Is,wi,bo,Ds,xa);const Ti=new Rt;Ti.visible=!1,f.add(Ti);const lr=16,Gc=[],_a=new Xt(w_(),new lt({vertexColors:!0,roughness:.72,metalness:.14}),lr);for(let N=0;N<lr;N++){const B=N/lr*Math.PI*2+.12,ae=26+N%3*18;Gc.push({x:Math.cos(B)*ae,z:l+Math.sin(B)*ae,targetY:16+N%4*5.2,phase:N*1.17,scale:.95+N%3*.35,tiltX:(N%5-2)*.08,tiltZ:((N+2)%5-2)*.09})}Ti.add(_a);const cr=20,Hc=[],ya=new Xt(T_(),new lt({vertexColors:!0,roughness:.45,metalness:.78}),cr);for(let N=0;N<cr;N++){const B=N/cr*Math.PI*2,ae=16+N%4*14;Hc.push({x:Math.cos(B)*ae,z:l+Math.sin(B)*ae,targetY:28+N%3*4,phase:N*.85,scale:1+N%3*.35})}Ti.add(ya);const ur=24,Wc=[],Ma=new Xt(Mh(),new lt({vertexColors:!0,roughness:.82,metalness:.12}),ur);for(let N=0;N<ur;N++){const B=N/ur*Math.PI*2,ae=14+N%4*16;Wc.push({angle:B,dist:ae,targetY:11+N%5*4.6,phase:N*.71,scale:.75+N%4*.52,speed:(N%2===0?1:-1)*(.04+N%3*.02)})}Ti.add(Ma);const hr=420,dr=new Float32Array(hr*3),Xc=new Float32Array(hr);for(let N=0;N<hr;N++)dr[N*3]=(Pt()*2-1)*78,dr[N*3+1]=.5+Pt()*22,dr[N*3+2]=(Pt()*2-1)*78-10,Xc[N]=Pt();const fr=new Dt;fr.setAttribute("position",new ot(dr,3)),fr.setAttribute("aSeed",new ot(Xc,1));const wo={uTime:{value:0},uVoidCorruption:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},Wd=new Vt({transparent:!0,depthWrite:!1,blending:En,uniforms:wo,vertexShader:`
      attribute float aSeed;
      uniform float uTime;
      uniform float uVoidCorruption;
      uniform float uPixelRatio;
      varying float vAlpha;
      void main() {
        vec3 pos = position;
        float speed = mix(0.25, 1.35, uVoidCorruption);
        pos.y = mod(pos.y + uTime * speed * (0.5 + aSeed), 24.0) + 0.4;
        pos.x += sin(uTime * 0.6 + aSeed * 31.0) * 1.4;
        pos.z += cos(uTime * 0.5 + aSeed * 27.0) * 1.4;

        // Converge slightly toward portal during high Void phase
        float pull = smoothstep(0.65, 1.0, uVoidCorruption) * 0.28;
        pos.x = mix(pos.x, 0.0, pull * (0.5 + 0.5 * sin(uTime * 0.4 + aSeed * 12.0)));
        pos.z = mix(pos.z, -24.0, pull * (0.5 + 0.5 * cos(uTime * 0.4 + aSeed * 12.0)));

        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = clamp((16.0 + 18.0 * uVoidCorruption) * uPixelRatio / max(-mv.z, 1.0), 1.5, 10.0);
        vAlpha = 0.25 + 0.45 * sin(uTime * 1.7 + aSeed * 40.0);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uVoidCorruption;
      varying float vAlpha;
      void main() {
        vec2 uv = gl_PointCoord * 2.0 - 1.0;
        float r = length(uv);
        if (r > 1.0) discard;
        float glow = exp(-r * r * 3.8);
        vec3 col = mix(vec3(0.65, 0.84, 1.0), vec3(1.0, 0.45, 0.16), smoothstep(0.25, 0.72, uVoidCorruption));
        col = mix(col, vec3(1.0, 0.28, 0.52), smoothstep(0.75, 1.0, uVoidCorruption));
        gl_FragColor = vec4(col, glow * vAlpha * (0.5 + 0.45 * uVoidCorruption));
      }
    `}),qc=new ta(fr,Wd);qc.frustumCulled=!1,f.add(qc);function Xd(N,B){K.length=0;for(let Ge=0;Ge<q.length;Ge++)K.push(q[Ge]);const ae=Math.min(N,li.length);for(let Ge=0;Ge<ae;Ge++){const ke=li[Ge];K.push({type:"cylinder",x:ke.x,z:ke.z,r:ke.colR})}for(let Ge=0;Ge<cs.length;Ge++){const ke=cs[Ge];K.push({type:"cylinder",x:ke.x,z:ke.z,r:ke.colR})}const Be=Math.min(B,bi.length);for(let Ge=0;Ge<Be;Ge++){const ke=bi[Ge];K.push({type:"cylinder",x:ke.x,z:ke.z,r:ke.colR})}}function Yc(N){const B=typeof N=="string"?Ae.QUALITY_PRESETS[N]||Ae.QUALITY_PRESETS.high:N||Ae.QUALITY_PRESETS.high,ae=Math.min(B.treeCount??li.length,li.length),Be=Math.min(B.rockCount??bi.length,bi.length);Is.count=ae,wi.count=ae,Ds.count=Be;const Ge=Fi(B.particles??1,.2,1);fr.setDrawRange(0,Math.floor(hr*Ge)),wo.uPixelRatio.value=Math.min(B.pixelRatio??1.5,2);const ke=!!B.shadows;E.castShadow=ke;const tt=B.shadowMapSize||1024;(E.shadow.mapSize.x!==tt||E.shadow.mapSize.y!==tt)&&(E.shadow.mapSize.set(tt,tt),E.shadow.map&&(E.shadow.map.dispose(),E.shadow.map=null)),Xd(ae,Be)}Yc(t);let pr=0,Ai=0,mr=0;function To(N,B){Ee.set(0,-100,0),Le.identity(),Me.compose(Ee,Le,st),N.setMatrixAt(B,Me),N.instanceMatrix.needsUpdate=!0}function qd(N){To(rs,N)}function Yd(){for(let N=0;N<Ae.LANDMARKS.length;N++){const B=Ae.LANDMARKS[N];Ee.set(B.x,h(B.x,B.z),B.z),Le.setFromAxisAngle(Ze,N*.63),Me.compose(Ee,Le,He),rs.setMatrixAt(N,Me)}rs.instanceMatrix.needsUpdate=!0}function Zc(N,B){Si.setColorAt(N,B?Vd:Nc),Si.instanceColor&&(Si.instanceColor.needsUpdate=!0)}function Zd(N,B){return Math.abs(N-o)<3.4&&B>r-2.9&&B<r+2.9}function $d(N,B){const ae=Ut.find(Be=>Be.id===N);if(!ae)return{ok:!1,message:"",tone:"muted",kind:"none"};if(ae.type==="lore")return A.has(ae.id)||(A.add(ae.id),B&&B.stats&&(B.stats.notesRead=(B.stats.notesRead||0)+1)),B&&B.progression&&(B.progression.activeLore={title:ae.loreTitle,body:ae.loreBody}),e?.emit?.("lore:open",{id:ae.id,title:ae.loreTitle,body:ae.loreBody}),{ok:!0,message:ae.loreTitle,tone:"lore",kind:"lore"};if(ae.collected)return{ok:!1,message:"",tone:"muted",kind:ae.type};if(ae.type==="flashlight")return ae.collected=!0,ae.mesh.visible=!1,B&&B.inventory&&(B.inventory.hasFlashlight=!0,B.inventory.flashlightOn=!0,B.inventory.battery=Ae.FLASHLIGHT_MAX_BATTERY),e?.emit?.("item:pickup",{id:ae.id,type:ae.type,label:ae.label}),{ok:!0,message:"Lanterna Tática equipada [F]",tone:"info",kind:"flashlight"};if(ae.type==="weapon")return ae.collected=!0,ae.mesh.visible=!1,B&&B.inventory&&(B.inventory.hasWeapon=!0,B.inventory.weaponDurability=Ae.WEAPON_MAX_DURABILITY,B.inventory.maxDurability=Ae.WEAPON_MAX_DURABILITY),e?.emit?.("item:pickup",{id:ae.id,type:ae.type,label:ae.label}),{ok:!0,message:`Facão Enferrujado equipado [LMB] (${Ae.WEAPON_MAX_DURABILITY} usos)`,tone:"info",kind:"weapon"};if(ae.type==="whetstone"){const Be=B&&B.inventory&&B.inventory.maxDurability||Ae.WEAPON_MAX_DURABILITY;return B&&B.inventory&&B.inventory.hasWeapon&&B.inventory.weaponDurability>=Be?{ok:!1,message:"Seu facão já está com durabilidade máxima.",tone:"muted",kind:"whetstone"}:(ae.collected=!0,ae.mesh.visible=!1,To(un,ae.instanceIndex),B&&B.inventory&&(B.inventory.hasWeapon=!0,B.inventory.maxDurability=Be,B.inventory.weaponDurability=Be),e?.emit?.("item:pickup",{id:ae.id,type:ae.type,label:ae.label}),{ok:!0,message:`Facão afiado e restaurado (+${Be} Durabilidade).`,tone:"good",kind:"whetstone"})}if(ae.type==="battery"){const Be=Ae.FLASHLIGHT_MAX_BATTERY;return B&&B.inventory&&B.inventory.hasFlashlight&&B.inventory.battery>=Be?{ok:!1,message:"A bateria da lanterna já está cheia.",tone:"muted",kind:"battery"}:(ae.collected=!0,ae.mesh.visible=!1,To(Nt,ae.instanceIndex),B&&B.inventory&&(B.inventory.battery=Math.min(Be,(B.inventory.battery||0)+50)),e?.emit?.("item:pickup",{id:ae.id,type:ae.type,label:ae.label}),{ok:!0,message:"Bateria recarregada (+50%).",tone:"good",kind:"battery"})}if(ae.type==="shard"){ae.collected=!0,ae.mesh.visible=!1,To(yi,ae.landmarkIndex),To(Mi,ae.landmarkIndex),qd(ae.landmarkIndex),Zc(ae.landmarkIndex,!0);let Be=0;if(B&&B.progression){B.progression.collectedShardIds.includes(ae.id)||B.progression.collectedShardIds.push(ae.id),Be=Math.min(Ae.TOTAL_SHARDS,B.progression.shardsCollected+1),B.progression.shardsCollected=Be;const Ge=ic(Be);B.progression.voidCorruption=Ge.corruption,Ge.index!==B.progression.voidPhaseIndex&&(B.progression.voidPhaseIndex=Ge.index,B.progression.voidPhaseName=Ge.name,mr=Ge.index,e?.emit?.("void:phase",{index:Ge.index,name:Ge.name,corruption:Ge.corruption,shardsCollected:Be}))}else{Be=J.filter(ke=>ke.collected).length;const Ge=ic(Be);Ge.index!==mr&&(mr=Ge.index,e?.emit?.("void:phase",{index:Ge.index,name:Ge.name,corruption:Ge.corruption,shardsCollected:Be}))}return e?.emit?.("item:pickup",{id:ae.id,type:"shard",label:ae.label,shardName:ae.shardName,shardsCollected:Be}),Be>=Ae.TOTAL_SHARDS?(Wi.isOpen=!0,B&&B.progression&&(B.progression.portalOpen=!0),e?.emit?.("portal:opened",{x:Wi.x,z:Wi.z}),{ok:!0,message:"Todos os fragmentos reunidos! O Portal do Vazio se abriu ao norte!",tone:"void",kind:"shard"}):{ok:!0,message:`Fragmento coletado: ${ae.shardName} (${Be}/${Ae.TOTAL_SHARDS})`,tone:"shard",kind:"shard"}}return{ok:!1,message:"",tone:"muted",kind:ae.type}}function Kd(N,B){let ae=null,Be=1/0;for(let Ge=0;Ge<J.length;Ge++){const ke=J[Ge];if(ke.collected)continue;const tt=ke.x-N,kt=ke.z-B,Mt=tt*tt+kt*kt;Mt<Be&&(Be=Mt,ae=ke)}return ae?{id:ae.id,name:ae.shardName,x:ae.x,z:ae.z,dist:Math.sqrt(Be)}:{id:"portal",name:"Portal do Vazio",x:a,z:l,dist:Math.hypot(a-N,l-B),isPortal:!0}}function Jd(){for(let N=0;N<fe.length;N++){const B=fe[N];Ee.set(B.x,B.baseY,B.z),Le.setFromAxisAngle(Ze,B.rotY),Me.compose(Ee,Le,He),un.setMatrixAt(B.instanceIndex,Me)}un.instanceMatrix.needsUpdate=!0;for(let N=0;N<oe.length;N++){const B=oe[N];Ee.set(B.x,B.baseY,B.z),Le.setFromAxisAngle(Ze,B.rotY),Me.compose(Ee,Le,He),Nt.setMatrixAt(B.instanceIndex,Me)}Nt.instanceMatrix.needsUpdate=!0;for(let N=0;N<J.length;N++){const B=J[N];Ee.set(B.x,B.baseY,B.z),Le.setFromAxisAngle(Ze,N*.63),Me.compose(Ee,Le,He),yi.setMatrixAt(B.landmarkIndex,Me),Mi.setMatrixAt(B.landmarkIndex,Me)}yi.instanceMatrix.needsUpdate=!0,Mi.instanceMatrix.needsUpdate=!0}function jd(){for(let N=0;N<Ut.length;N++){const B=Ut[N];B.collected=!1,B.mesh&&(B.mesh.visible=!0)}A.clear(),Yd(),Jd();for(let N=0;N<Ae.TOTAL_SHARDS;N++)Zc(N,!1);Wi.isOpen=!1,Ai=0,pr=0,mr=0,W.uVoidCorruption.value=0,Z.uVoidCorruption.value=0,_e.uVoidCorruption.value=0,L.uVoidCorruption.value=0,ar.uVoidCorruption.value=0,Ps.uOpen.value=0,Ps.uCorruption.value=0,wo.uVoidCorruption.value=0,ls.material.opacity=.26,ls.material.color.setHex(9149872),Ls.intensity=.45,Ls.color.setHex(10334920),Ti.visible=!1,i.fog.color.copy(m),i.fog.density=.0112,E.color.copy(d),E.intensity=2.45,R.color.copy(_),R.groundColor.copy(T)}const gr=new We,Sa=new We,$c=new We,Kc=new We,vr=new We,Qd=new We(10334920),ef=new We(14261059),tf=new We(10365483),Jc=new We,jc=new We(9149872),nf=new We(14261059),sf=new We(12864305),bn=new Cn;function of(N,B,ae,Be){const Ge=Math.min(Math.max(N||0,0),.1),ke=B||0,tt=ae&&ae.progression,kt=tt?Fi(tt.voidCorruption>0?tt.voidCorruption:(tt.shardsCollected||0)/Ae.TOTAL_SHARDS,0,1):0;pr=Tn(pr,kt,1-Math.exp(-Ge*1.4));const Mt=pr,Zn=Ot(.18,.52,Mt),Ei=Ot(.48,.85,Mt),$n=Ot(.8,1,Mt);if(W.uTime.value=ke,W.uVoidCorruption.value=Mt,Z.uTime.value=ke,Z.uVoidCorruption.value=Mt,_e.uTime.value=ke,_e.uVoidCorruption.value=Mt,L.uTime.value=ke,L.uVoidCorruption.value=Mt,ar.uTime.value=ke,ar.uVoidCorruption.value=Mt,wo.uTime.value=ke,wo.uVoidCorruption.value=Mt,gr.copy(m).lerp(g,Zn),gr.lerp(v,Ei*(1-$n*.7)),gr.lerp(p,$n),i.fog.color.copy(gr),i.fog.density=.0112+Zn*.0022+Ei*.0018+$n*.0014,Sa.copy(d).lerp(b,Zn),Sa.lerp(y,Ei*.85),E.color.copy(Sa),E.intensity=2.45-Zn*.35+$n*.15,$c.copy(_).lerp(I,Ot(.28,.9,Mt)),Kc.copy(T).lerp(C,Ot(.32,.92,Mt)),R.color.copy($c),R.groundColor.copy(Kc),Be&&E.castShadow){const et=Math.round(Be.x/2)*2,Ln=Math.round(Be.z/2)*2;E.target.position.set(et,0,Ln),E.position.set(et+S.x,S.y,Ln+S.z)}const Kn=Math.sin(ke*7.3)*.65+Math.sin(ke*17.9+1.2)*.35+Math.cos(ke*23.1)*.2;On.intensity=11.2+Kn*1.15,on.intensity=6+Kn*.65,vr.copy(Qd).lerp(ef,Ot(.3,.78,Mt)),vr.lerp(tf,$n),Yn.emissive.copy(vr),Ec.color.copy(vr);let ci=!1;for(let pt=0;pt<J.length;pt++){const et=J[pt];if(et.collected)continue;ci=!0;const Ln=et.baseY+Math.sin(ke*2.1+pt*.9)*.24;Ee.set(et.x,Ln,et.z),bn.set(0,ke*1.15+pt*.7,0),Le.setFromEuler(bn),Me.compose(Ee,Le,He),yi.setMatrixAt(et.landmarkIndex,Me),bn.set(Math.PI*.42,ke*1.15+pt*.7,ke*1.65),Le.setFromEuler(bn),Me.compose(Ee,Le,He),Mi.setMatrixAt(et.landmarkIndex,Me)}ci&&(yi.instanceMatrix.needsUpdate=!0,Mi.instanceMatrix.needsUpdate=!0);let qi=!1;for(let pt=0;pt<fe.length;pt++){const et=fe[pt];et.collected||!et.floating||(qi=!0,Ee.set(et.x,et.baseY+Math.sin(ke*2.4+pt*1.3)*.08,et.z),bn.set(0,ke*1.2+pt*.5,0),Le.setFromEuler(bn),Me.compose(Ee,Le,He),un.setMatrixAt(et.instanceIndex,Me))}qi&&(un.instanceMatrix.needsUpdate=!0);let wn=!1;for(let pt=0;pt<oe.length;pt++){const et=oe[pt];et.collected||!et.floating||(wn=!0,Ee.set(et.x,et.baseY+Math.sin(ke*2.4+pt*1.1)*.08,et.z),bn.set(0,ke*1.2+pt*.7,0),Le.setFromEuler(bn),Me.compose(Ee,Le,He),Nt.setMatrixAt(et.instanceIndex,Me))}wn&&(Nt.instanceMatrix.needsUpdate=!0);const us=Wi.isOpen||tt&&tt.portalOpen?1:0;us===1&&!Wi.isOpen&&(Wi.isOpen=!0),Ai=Tn(Ai,us,1-Math.exp(-Ge*1.8)),Ps.uTime.value=ke,Ps.uOpen.value=Ai,Ps.uCorruption.value=Mt,ls.rotation.z=ke*(.45+Ai*2.1),ls.material.opacity=.26+Mt*.22+Ai*.5,Jc.copy(jc).lerp(nf,Ai),ls.material.color.copy(Jc),Ls.color.copy(jc).lerp(sf,Ai),Ls.intensity=.45+Mt*4+Ai*(10.5+Math.sin(ke*3.8)*1.8);const hs=Ot(.46,.78,Mt);if(hs>.01){Ti.visible=!0;for(let pt=0;pt<lr;pt++){const et=Gc[pt],Ln=Math.sin(ke*.55+et.phase)*1.25,Ao=Tn(-12,et.targetY,hs)+Ln;Ee.set(et.x,Ao,et.z),bn.set(et.tiltX,ke*.05+et.phase,et.tiltZ),Le.setFromEuler(bn),He.set(et.scale,et.scale,et.scale),Me.compose(Ee,Le,He),_a.setMatrixAt(pt,Me)}_a.instanceMatrix.needsUpdate=!0;for(let pt=0;pt<cr;pt++){const et=Hc[pt],Ln=Math.sin(ke*.7+et.phase)*.09,Ao=Tn(52,et.targetY,hs);Ee.set(et.x,Ao,et.z),bn.set(Ln,et.phase,Ln*.7),Le.setFromEuler(bn),He.set(et.scale,et.scale,et.scale),Me.compose(Ee,Le,He),ya.setMatrixAt(pt,Me)}ya.instanceMatrix.needsUpdate=!0;for(let pt=0;pt<ur;pt++){const et=Wc[pt],Ln=et.angle+ke*et.speed,Ao=Tn(-6,et.targetY,hs)+Math.sin(ke*.9+et.phase)*.9;Ee.set(Math.cos(Ln)*et.dist,Ao,l+Math.sin(Ln)*et.dist),bn.set(ke*.14+et.phase,Ln,ke*.09),Le.setFromEuler(bn),He.set(et.scale,et.scale,et.scale),Me.compose(Ee,Le,He),Ma.setMatrixAt(pt,Me)}Ma.instanceMatrix.needsUpdate=!0}else Ti.visible&&(Ti.visible=!1)}return{getHeightAt:h,colliders:K,interactables:Ut,consumeInteractable:$d,getNearestUncollectedShard:Kd,isInsideCabin:Zd,portal:Wi,setQuality:Yc,reset:jd,update:of}}function Gi(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ri(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");return{canvas:t,ctx:n}}function ai(i,{repeatX:e=1,repeatY:t=1,isColor:n=!0}={}){const s=new mn(i);return s.wrapS=e>1?Kt:ii,s.wrapT=t>1?Kt:ii,(e>1||t>1)&&s.repeat.set(e,t),s.anisotropy=4,n&&"colorSpace"in s&&(s.colorSpace=Lt),s.needsUpdate=!0,s}function C_(){const{canvas:i,ctx:e}=ri(256,256),t=Gi(1013);e.fillStyle="#0e1014",e.fillRect(0,0,256,256);for(let s=0;s<256;s+=2){const o=12+Math.floor(t()*10);e.fillStyle=`rgba(${o}, ${o+2}, ${o+6}, 0.45)`,e.fillRect(s,0,1,256)}for(let s=0;s<256;s+=12)e.fillStyle="rgba(42, 48, 58, 0.22)",e.fillRect(s,0,1,256);for(let s=0;s<256;s+=3)e.fillStyle=`rgba(255, 255, 255, ${.015+t()*.02})`,e.fillRect(0,s,256,1);const n=e.createLinearGradient(0,160,0,256);n.addColorStop(0,"rgba(6, 7, 9, 0)"),n.addColorStop(1,"rgba(3, 4, 5, 0.72)"),e.fillStyle=n,e.fillRect(0,160,256,96);for(let s=0;s<6;s++){const o=t()*256,r=e.createLinearGradient(o-10,0,o+10,0);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.5,"rgba(68, 76, 88, 0.14)"),r.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=r,e.fillRect(o-10,0,20,256)}return ai(i,{repeatX:1,repeatY:1,isColor:!0})}function R_(){const{canvas:i,ctx:e}=ri(256,256),t=Gi(2027);e.fillStyle="#aeb3b0",e.fillRect(0,0,256,256);for(let n=0;n<140;n++){const s=t()*256,o=t()*256,r=8+t()*34,a=e.createRadialGradient(s,o,0,s,o,r),l=t();l<.45?a.addColorStop(0,"rgba(130, 138, 136, 0.22)"):l<.8?a.addColorStop(0,"rgba(84, 78, 90, 0.18)"):a.addColorStop(0,"rgba(205, 209, 202, 0.2)"),a.addColorStop(1,"rgba(120, 124, 120, 0)"),e.fillStyle=a,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}e.lineWidth=1.1;for(let n=0;n<18;n++){e.strokeStyle=`rgba(68, 76, 98, ${.14+t()*.16})`,e.beginPath();let s=t()*256,o=t()*256;e.moveTo(s,o);for(let r=0;r<7;r++)s+=(t()-.5)*32,o+=(t()-.35)*30,e.lineTo(s,o);e.stroke()}for(let n=0;n<90;n++)e.fillStyle=`rgba(52, 46, 42, ${.08+t()*.16})`,e.fillRect(t()*256,t()*256,1+t()*3,1+t()*2);return ai(i,{repeatX:1,repeatY:1,isColor:!0})}function P_(){const{canvas:i,ctx:e}=ri(256,256),t=Gi(3049);e.fillStyle="#4e352a",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=3){const s=64+Math.floor(t()*44),o=34+Math.floor(t()*26),r=26+Math.floor(t()*20);e.fillStyle=`rgba(${s}, ${o}, ${r}, ${.28+t()*.35})`,e.fillRect(n,0,2+t()*3,256)}for(let n=0;n<110;n++){const s=t()*256,o=t()*256,r=6+t()*24,a=18+t()*52,l=e.createRadialGradient(s,o,0,s,o,a);l.addColorStop(0,t()>.4?"rgba(32, 16, 14, 0.34)":"rgba(116, 52, 38, 0.25)"),l.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.translate(s,o),e.scale(r/a,1),e.fillStyle=l,e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.fill(),e.restore()}for(let n=0;n<20;n++){const s=t()*256;e.fillStyle=`rgba(18, 10, 9, ${.22+t()*.3})`,e.fillRect(s,t()*80,1.5+t()*4,40+t()*160)}return ai(i,{repeatX:1,repeatY:2,isColor:!0})}function L_(){const{canvas:i,ctx:e}=ri(256,256),t=Gi(4099);e.fillStyle="#3d3733",e.fillRect(0,0,256,256);for(let n=0;n<180;n++){const s=t()*256;e.fillStyle=`rgba(${78+Math.floor(t()*38)}, ${76+Math.floor(t()*32)}, ${74+Math.floor(t()*28)}, ${.12+t()*.14})`,e.fillRect(t()*256,s,16+t()*64,1+t()*2)}for(let n=0;n<130;n++){const s=t()*256,o=t()*256,r=6+t()*26,a=e.createRadialGradient(s,o,0,s,o,r),l=t();l<.5?a.addColorStop(0,"rgba(116, 48, 24, 0.52)"):l<.85?a.addColorStop(0,"rgba(84, 34, 18, 0.45)"):a.addColorStop(0,"rgba(154, 72, 32, 0.34)"),a.addColorStop(1,"rgba(60, 26, 16, 0)"),e.fillStyle=a,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}e.fillStyle="rgba(24, 18, 16, 0.6)",e.fillRect(0,124,256,4);for(let n=14;n<256;n+=28)e.fillStyle="#251e1a",e.beginPath(),e.arc(n,114,3,0,Math.PI*2),e.arc(n,138,3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(148, 108, 86, 0.45)",e.beginPath(),e.arc(n-1,113,1.2,0,Math.PI*2),e.arc(n-1,137,1.2,0,Math.PI*2),e.fill();return ai(i,{repeatX:1,repeatY:1,isColor:!0})}function I_(){const{canvas:i,ctx:e}=ri(256,256),t=Gi(5101),n=e.createRadialGradient(128,118,16,128,128,140);n.addColorStop(0,"#ebeae4"),n.addColorStop(.55,"#dcdbd3"),n.addColorStop(.88,"#b9bab5"),n.addColorStop(1,"#8c8f8e"),e.fillStyle=n,e.fillRect(0,0,256,256);const s=e.createRadialGradient(90,114,2,90,114,38);s.addColorStop(0,"rgba(128, 132, 136, 0.14)"),s.addColorStop(1,"rgba(128, 132, 136, 0)"),e.fillStyle=s,e.fillRect(46,70,90,90);const o=e.createRadialGradient(166,114,2,166,114,38);o.addColorStop(0,"rgba(128, 132, 136, 0.14)"),o.addColorStop(1,"rgba(128, 132, 136, 0)"),e.fillStyle=o,e.fillRect(120,70,90,90);for(let r=0;r<420;r++)e.fillStyle=`rgba(90, 92, 96, ${.02+t()*.035})`,e.fillRect(t()*256,t()*256,1+t()*2,1+t()*2);return ai(i,{isColor:!0})}function Ld(i,e){if(i.fillStyle=e?"#000000":"#050608",i.fillRect(0,0,256,256),!e){const s=i.createRadialGradient(128,132,18,128,128,118);s.addColorStop(0,"rgba(42, 40, 44, 0.55)"),s.addColorStop(.65,"rgba(18, 18, 22, 0.35)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=s,i.fillRect(0,0,256,256)}const t=(s,o)=>{i.fillStyle="#000000",i.beginPath(),i.ellipse(s,o,22,13,s<128?.14:-.14,0,Math.PI*2),i.fill();const r=i.createRadialGradient(s,o,.5,s,o,8);r.addColorStop(0,"#fff7dc"),r.addColorStop(.35,e?"rgba(235, 220, 175, 0.9)":"rgba(220, 204, 165, 0.8)"),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.beginPath(),i.arc(s,o,8,0,Math.PI*2),i.fill()};t(84,86),t(172,86),i.save(),i.beginPath(),i.moveTo(16,132),i.quadraticCurveTo(128,238,240,132),i.quadraticCurveTo(128,166,16,132),i.closePath(),i.fillStyle=e?"#2e0808":"#3a0c0e",i.fill(),i.lineWidth=4,i.strokeStyle=e?"#4c1414":"#631818",i.stroke(),i.clip();const n=14;for(let s=0;s<n;s++){const o=s/(n-1),r=20+o*216,a=132+Math.sin(o*Math.PI)*26,l=140+Math.sin(o*Math.PI)*74,c=11+Math.sin(o*Math.PI)*4.5,u=22+Math.sin(o*Math.PI)*18+(s%2===0?4:-2),h=19+Math.sin(o*Math.PI)*14+(s%3===0?3:-2);i.fillStyle=e?"#f6efd8":"#efe7ce",i.beginPath(),i.moveTo(r-c*.5,a-4),i.lineTo(r+c*.5,a-4),i.lineTo(r+c*.34,a+u),i.lineTo(r-c*.38,a+u-1),i.closePath(),i.fill(),i.fillStyle=e?"#e5dbc0":"#d9cfaf",i.beginPath(),i.moveTo(r-c*.45,l+6),i.lineTo(r+c*.45,l+6),i.lineTo(r+c*.3,l-h),i.lineTo(r-c*.32,l-h+1),i.closePath(),i.fill(),i.strokeStyle="#120303",i.lineWidth=2,i.beginPath(),i.moveTo(r-c*.52,a),i.lineTo(r-c*.36,a+u),i.moveTo(r-c*.46,l),i.lineTo(r-c*.32,l-h),i.stroke()}i.restore(),e||(i.strokeStyle="rgba(130, 32, 32, 0.55)",i.lineWidth=2.5,i.beginPath(),i.moveTo(12,128),i.lineTo(26,146),i.moveTo(244,128),i.lineTo(230,146),i.stroke())}function D_(){const{canvas:i,ctx:e}=ri(256,256);return Ld(e,!1),ai(i,{isColor:!0})}function U_(){const{canvas:i,ctx:e}=ri(256,256);return Ld(e,!0),ai(i,{isColor:!0})}function N_(){const{canvas:i,ctx:e}=ri(256,256),t=Gi(6197),n=e.createRadialGradient(128,108,14,128,128,138);n.addColorStop(0,"#2a4d8f"),n.addColorStop(.55,"#193262"),n.addColorStop(.9,"#0f2042"),n.addColorStop(1,"#081226"),e.fillStyle=n,e.fillRect(0,0,256,256);const s=e.createLinearGradient(116,86,140,86);s.addColorStop(0,"rgba(6, 12, 24, 0.35)"),s.addColorStop(.5,"rgba(98, 138, 210, 0.42)"),s.addColorStop(1,"rgba(6, 12, 24, 0.35)"),e.fillStyle=s,e.fillRect(116,88,24,72),e.strokeStyle="rgba(4, 8, 16, 0.55)",e.lineWidth=1.4;for(let a=0;a<6;a++){e.beginPath();let l=60+t()*136,c=20+t()*160;e.moveTo(l,c);for(let u=0;u<5;u++)l+=(t()-.5)*28,c+=t()*24,e.lineTo(l,c);e.stroke()}const o=(a,l)=>{e.fillStyle="#010204",e.beginPath(),e.ellipse(a,l,26,30,a<128?.08:-.08,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(4, 8, 18, 0.9)",e.lineWidth=6,e.stroke();const c=4;for(let u=0;u<c;u++){const h=a-16+u*10+(t()-.5)*4,f=58+t()*98,m=3.5+t()*6,g=e.createLinearGradient(h,l+18,h,l+18+f);g.addColorStop(0,"#010204"),g.addColorStop(.75,"rgba(3, 4, 8, 0.94)"),g.addColorStop(1,"rgba(5, 8, 16, 0)"),e.fillStyle=g,e.fillRect(h-m*.5,l+14,m,f),e.fillStyle="rgba(130, 164, 224, 0.28)",e.fillRect(h-m*.18,l+26,1.3,f*.45)}};o(84,102),o(172,102);const r=e.createLinearGradient(0,195,0,256);return r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(2, 4, 8, 0.65)"),e.fillStyle=r,e.fillRect(0,195,256,61),ai(i,{isColor:!0})}function F_(){const{canvas:i,ctx:e}=ri(256,256),t=Gi(7207);e.fillStyle="#0c0d11",e.fillRect(0,0,256,256);for(let s=0;s<256;s+=6){const o=8+Math.floor(Math.sin(s*.14)*7+t()*8);e.fillStyle=`rgba(${o}, ${o+1}, ${o+4}, 0.5)`,e.fillRect(s,0,5,256)}for(let s=0;s<80;s++)e.fillStyle=`rgba(38, 36, 40, ${.06+t()*.12})`,e.fillRect(t()*256,t()*256,2+t()*6,18+t()*64);const n=e.createLinearGradient(0,180,0,256);return n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(3, 3, 4, 0.8)"),e.fillStyle=n,e.fillRect(0,180,256,76),ai(i,{repeatX:1,repeatY:1,isColor:!0})}function O_(){const{canvas:i,ctx:e}=ri(128,256),t=Gi(8311),n=e.createLinearGradient(0,0,128,0);n.addColorStop(0,"#44464b"),n.addColorStop(.35,"#8c9199"),n.addColorStop(.7,"#585350"),n.addColorStop(1,"#2d2624"),e.fillStyle=n,e.fillRect(0,0,128,256);for(let s=0;s<60;s++){const o=t()*128,r=t()*256,a=6+t()*22,l=e.createRadialGradient(o,r,0,o,r,a);l.addColorStop(0,t()>.45?"rgba(92, 22, 18, 0.48)":"rgba(104, 48, 24, 0.42)"),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(o,r,a,0,Math.PI*2),e.fill()}return ai(i,{isColor:!0})}function z_(){const{canvas:i,ctx:e}=ri(128,256),t=Gi(9413);e.fillStyle="#070709",e.fillRect(0,0,128,256);for(let n=0;n<256;n+=14){const s=e.createLinearGradient(0,n,0,n+14);s.addColorStop(0,"rgba(4, 4, 6, 0.95)"),s.addColorStop(.45,"rgba(34, 38, 46, 0.6)"),s.addColorStop(1,"rgba(4, 4, 6, 0.95)"),e.fillStyle=s,e.fillRect(0,n,128,14)}for(let n=0;n<16;n++)e.fillStyle=`rgba(110, 124, 148, ${.06+t()*.08})`,e.fillRect(46+t()*28,t()*256,3,18+t()*36);return ai(i,{repeatX:1,repeatY:2,isColor:!0})}let Yr=null;function B_(){return Yr||(Yr={suit:C_(),paleSkin:R_(),flesh:P_(),rustedIron:L_(),slenderFace:I_(),smileFace:D_(),smileEmissive:U_(),eyelessMask:N_(),cloak:F_(),blade:O_(),tentacle:z_()},Yr)}const No=new xt,xs=new F,ol=new F,Fo=new F,Id=new F(0,1,0),Sh=new We(16720932),bh=new We(16743209),k_=new We(16773596),Oo=new We;function Ht(i){const e=[];let t=0;for(let l=0;l<i.length;l++){const c=i[l],u=c.index?c.toNonIndexed():c.clone();u.getAttribute("normal")||u.computeVertexNormals();const h=u.getAttribute("position");u.getAttribute("uv")||u.setAttribute("uv",new ot(new Float32Array(h.count*2),2)),t+=h.count,e.push(u),c.dispose()}const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*2);let r=0;for(let l=0;l<e.length;l++){const c=e[l],u=c.getAttribute("position"),h=c.getAttribute("normal"),f=c.getAttribute("uv"),m=u.count;n.set(u.array,r*3),s.set(h.array,r*3),o.set(f.array,r*2),r+=m,c.dispose()}const a=new Dt;return a.setAttribute("position",new ot(n,3)),a.setAttribute("normal",new ot(s,3)),a.setAttribute("uv",new ot(o,2)),a.computeBoundingSphere(),a.computeBoundingBox(),a}function ir(i,e,t,n,s){e[0].updateMatrixWorld(!0);const o=[];let r=0;for(let p=0;p<i.length;p++){const{geo:d,boneIndex:b}=i[p],y=d.index?d.toNonIndexed():d.clone();y.applyMatrix4(e[b].matrixWorld),y.getAttribute("normal")||y.computeVertexNormals();const _=y.getAttribute("position").count;y.getAttribute("uv")||y.setAttribute("uv",new ot(new Float32Array(_*2),2)),o.push({g:y,boneIndex:b,count:_}),r+=_,d.dispose()}const a=new Float32Array(r*3),l=new Float32Array(r*3),c=new Float32Array(r*2),u=new Uint16Array(r*4),h=new Float32Array(r*4);let f=0;for(let p=0;p<o.length;p++){const{g:d,boneIndex:b,count:y}=o[p];a.set(d.getAttribute("position").array,f*3),l.set(d.getAttribute("normal").array,f*3),c.set(d.getAttribute("uv").array,f*2);for(let _=0;_<y;_++){const I=(f+_)*4;u[I]=b,h[I]=1}f+=y,d.dispose()}const m=new Dt;m.setAttribute("position",new ot(a,3)),m.setAttribute("normal",new ot(l,3)),m.setAttribute("uv",new ot(c,2)),m.setAttribute("skinIndex",new mc(u,4)),m.setAttribute("skinWeight",new vt(h,4)),m.boundingSphere=new vi(n.clone(),s),m.boundingBox=new Vi(new F(n.x-s,n.y-s,n.z-s),new F(n.x+s,n.y+s,n.z+s));const g=new wx(m,t);g.add(e[0]),g.updateMatrixWorld(!0);const v=new _c(e);return g.bind(v),g.frustumCulled=!0,g}function It(i=0,e=0,t=0,n=null){const s=new Md;return s.position.set(i,e,t),n&&n.add(s),s}function qe(i,e=0,t=0,n=0,s=0,o=0,r=0,a=1,l=1,c=1){const u=new rt,h=new mi().setFromEuler(new Cn(s,o,r));return u.compose(new F(e,t,n),h,new F(a,l,c)),i.applyMatrix4(u),i}function Qi(i,e,t,n,s=6){const o=new F(i[0],i[1],i[2]),a=new F(e[0],e[1],e[2]).clone().sub(o),l=Math.max(.01,a.length()),c=new $e(t,n,l,s),u=o.clone().addScaledVector(a,.5),h=new mi().setFromUnitVectors(Id,a.normalize()),f=new rt().compose(u,h,new F(1,1,1));return c.applyMatrix4(f),c}let zo=null;function V_(){if(zo)return zo;const i=document.createElement("canvas");i.width=64,i.height=128;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);return t.addColorStop(0,"rgba(255, 224, 178, 0.85)"),t.addColorStop(.28,"rgba(255, 180, 120, 0.36)"),t.addColorStop(.75,"rgba(220, 110, 80, 0.08)"),t.addColorStop(1,"rgba(180, 60, 40, 0.0)"),e.fillStyle=t,e.fillRect(0,0,64,128),zo=new mn(i),zo.needsUpdate=!0,zo}const G_=`
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vHeight;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    vHeight = clamp(position.y * 0.5 + 0.5, 0.0, 1.0);
    gl_Position = projectionMatrix * mvPos;
  }
`,H_=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vHeight;
  void main() {
    float ndv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
    float rim = pow(clamp(1.0 - ndv, 0.0, 1.0), 2.35);
    float vFade = smoothstep(0.02, 0.28, vHeight) * smoothstep(0.98, 0.58, vHeight);
    float alpha = rim * vFade * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;function sr(i,e,t){const n=new nn(1,14,10),s=new Vt({uniforms:{uColor:{value:new We(16720932)},uOpacity:{value:0}},vertexShader:G_,fragmentShader:H_,transparent:!0,blending:En,depthWrite:!1,depthTest:!0,side:pi}),o=new nt(n,s);return o.position.y=t,o.scale.set(i*1.18,e*.58,i*1.18),o.visible=!1,o.renderOrder=3,o}function or(i,e){const t=i.map(a=>({mat:a,baseColor:a.emissive?a.emissive.clone():new We(0),baseIntensity:typeof a.emissiveIntensity=="number"?a.emissiveIntensity:0}));let n=0,s=0,o=0;function r(){for(let a=0;a<t.length;a++){const l=t[a];if(!l.mat.emissive)continue;Oo.copy(l.baseColor);let c=l.baseIntensity;n>.01&&(Oo.lerp(Sh,Math.min(1,n*.45)),c=Math.max(c,l.baseIntensity+n*.42)),o>.01&&(Oo.lerp(bh,Math.min(1,o*.65)),c=Math.max(c,l.baseIntensity+o*.55)),s>.01&&(Oo.lerp(k_,Math.min(1,s*.55)),c=Math.max(c,l.baseIntensity+s*.72)),l.mat.emissive.copy(Oo),l.mat.emissiveIntensity=c}e&&(n>.01||o>.25?(e.visible=!0,e.material.uniforms.uOpacity.value=Math.min(.62,n*.52+o*.24),e.material.uniforms.uColor.value.copy(n>=o?Sh:bh)):(e.visible=!1,e.material.uniforms.uOpacity.value=0))}return{setReveal(a){const l=Math.max(0,Math.min(1,a));Math.abs(l-n)>.01&&(n=l,r())},setHitFlash(a){const l=Math.max(0,Math.min(1,a));Math.abs(l-s)>.01&&(s=l,r())},setWindup(a){const l=Math.max(0,Math.min(1,a));Math.abs(l-o)>.01&&(o=l,r())}}}function W_(i){const e=new Rt,t=new lt({map:i.suit,color:16777215,roughness:.78,metalness:.08,emissive:329224,emissiveIntensity:.15}),n=new lt({color:14211282,roughness:.85,metalness:0,emissive:1447444,emissiveIntensity:.15}),s=new lt({map:i.slenderFace,color:16052970,roughness:.55,metalness:.02,emissive:2500132,emissiveIntensity:.35}),o=new lt({map:i.tentacle,color:1579552,roughness:.42,metalness:.18,emissive:263431,emissiveIntensity:.1}),r=It(0,0,0),a=It(0,0,0,r),l=It(-.37,2.66,0,a),c=It(.37,2.66,0,a),u=It(-.135,1.72,0,r),h=It(.135,1.72,0,r),f=[r,a,l,c,u,h],m=Ht([qe(new je(.46,.92,.24),0,2.24,0),qe(new je(.72,.22,.28),0,2.66,0),qe(new je(.42,.26,.22),0,1.78,0),qe(new je(.24,.44,.08),-.14,1.56,-.09,.08,0,-.04),qe(new je(.24,.44,.08),.14,1.56,-.09,.08,0,.04),qe(new je(.08,.46,.06),-.1,2.48,.125,0,0,-.2),qe(new je(.08,.46,.06),.1,2.48,.125,0,0,.2)]);function g(z){return Ht([qe(new $e(.062,.048,.82,7),z*.02,-.4,.01,-.06,0,z*.04),qe(new $e(.046,.036,.84,7),z*.04,-1.18,.07,.12,0,z*.02),qe(new je(.06,.18,.09),z*.05,-1.64,.11,.16,0,0),qe(new $e(.01,.004,.24,5),z*.05,-1.82,.16,.35,0,-z*.1),qe(new $e(.01,.004,.28,5),z*.05,-1.84,.12,.16,0,0),qe(new $e(.01,.004,.26,5),z*.05,-1.83,.08,-.02,0,z*.08),qe(new $e(.009,.004,.21,5),z*.05,-1.8,.05,-.18,0,z*.14)])}function v(){return Ht([qe(new $e(.08,.062,.88,7),0,-.44,0),qe(new $e(.06,.048,.82,7),0,-1.27,-.01),qe(new je(.11,.09,.3),0,-1.675,.08)])}const p=ir([{geo:m,boneIndex:1},{geo:g(-1),boneIndex:2},{geo:g(1),boneIndex:3},{geo:v(),boneIndex:4},{geo:v(),boneIndex:5}],f,t,new F(0,1.65,0),2.6);e.add(p);const d=Ht([qe(new Gt(.11,.42,3),0,2.48,.122,Math.PI,0,0,1,1,.25),qe(new $e(.085,.1,.08,8),0,2.75,.02)]),b=new nt(d,n);a.add(b);const y=new Rt;y.position.set(0,2.78,.01);const _=Ht([qe(new $e(.06,.075,.22,8),0,.1,0),qe(new nn(.18,12,12),0,.34,.02,.05,0,0,.88,1.38,.96)]),I=new nt(_,s);y.add(I),a.add(y);const T=6,C=6,R=new $e(.032,.058,1,6),M=new Xt(R,o,T*C);M.instanceMatrix.setUsage(qf),M.geometry.boundingSphere=new vi(new F(0,2.35,-.35),4.6),M.frustumCulled=!0,e.add(M);const S=[{ax:-.14,ay:2.58,az:-.14,yaw:-.52,pitch:.72,len:.56,phase:0},{ax:.14,ay:2.58,az:-.14,yaw:.52,pitch:.72,len:.56,phase:1.1},{ax:-.22,ay:2.38,az:-.14,yaw:-.95,pitch:.25,len:.62,phase:2.2},{ax:.22,ay:2.38,az:-.14,yaw:.95,pitch:.25,len:.62,phase:3.3},{ax:-.16,ay:2.18,az:-.14,yaw:-1.18,pitch:-.24,len:.52,phase:4.4},{ax:.16,ay:2.18,az:-.14,yaw:1.18,pitch:-.24,len:.52,phase:5.5}];function E(z,se){const Z=se==="CHASE"||se==="WINDUP"||se==="ATTACK",ue=se==="STAGGERED"||se==="FLEEING",Q=Z?3.8:ue?6.2:1.7,_e=Z?.52:ue?.34:.28,be=Z?.48:ue?-.42:.06;let he=0;for(let U=0;U<T;U++){const Fe=S[U];xs.set(Fe.ax,Fe.ay,Fe.az);const ce=Fe.ax<0?-1:1;for(let Se=0;Se<C;Se++){const ye=(Se+1)/C,Ce=Math.sin(z*Q+Fe.phase-ye*3.1)*_e*ye,Ve=Math.cos(z*Q*.78+Fe.phase-ye*2.6)*_e*.8*ye,ee=Math.sin(Fe.yaw)*Fe.len*(.95+ye*.25)+Ce*.52,ve=Math.sin(Fe.pitch-ye*(ue?1.55:.9))*Fe.len+Ve*.46,Oe=(ue?-.58:-.35+be*ye*2.1)*Fe.len*(1-Math.abs(Math.sin(Fe.yaw))*.35)+Math.sin(z*Q*.9+Fe.phase-ye*2)*.14*ye;ol.set(xs.x+ee+ce*ye*(Z?.16:.08),xs.y+ve,xs.z+Oe),Fo.subVectors(ol,xs);const ne=Math.max(.08,Fo.length());Fo.divideScalar(ne),No.position.copy(xs).addScaledVector(Fo,ne*.5),No.quaternion.setFromUnitVectors(Id,Fo);const de=1-ye*.72;No.scale.set(de,ne*1.12,de),No.updateMatrix(),M.setMatrixAt(he++,No.matrix),xs.copy(ol)}}M.instanceMatrix.needsUpdate=!0}E(0,"PATROL");const W=sr(.75,3.6,1.85);e.add(W);const k=or([t,n,s,o],W);return{root:e,parts:{suitBody:p,torso:a,headPivot:y,leftArm:l,rightArm:c,leftLeg:u,rightLeg:h,tentaclesMesh:M},animate(z,se,Z){const ue=Math.min(1.5,Z*.32),Q=z*(se==="CHASE"?4.2:2.1);if(se==="STAGGERED")a.position.y=0,a.rotation.set(-.22,0,Math.sin(z*18)*.06),y.rotation.set(-.32,Math.sin(z*12)*.15,.2),l.rotation.set(-.45,0,-.55),c.rotation.set(-.35,0,.55),u.rotation.set(.1,0,0),h.rotation.set(-.15,0,0);else if(se==="WINDUP")a.position.y=0,a.rotation.set(.14,0,0),y.rotation.set(-.15,Math.sin(z*16)*.12,-.18),l.rotation.set(-1.35,0,-.35),c.rotation.set(-1.55,0,.35),u.rotation.set(.1,0,0),h.rotation.set(-.1,0,0);else{const _e=Math.sin(Q*2)*.04*(.4+ue);a.position.y=_e,a.rotation.set(se==="CHASE"?.08:.02,0,Math.sin(Q)*.025),y.rotation.set(Math.sin(z*1.4)*.07,Math.sin(z*.9)*.12,Math.sin(z*1.8)*.16);const be=Math.sin(Q)*.28*ue;u.rotation.set(be,0,0),h.rotation.set(-be,0,0);const he=Math.sin(Q+Math.PI)*.24*ue;l.rotation.set(se==="CHASE"?-.45+he:he*.6,0,-.08),c.rotation.set(se==="CHASE"?-.45-he:-he*.6,0,.08)}E(z,se)},setReveal:k.setReveal,setHitFlash:k.setHitFlash,setWindup:k.setWindup}}function wh(i){const e=new Rt,t=new lt({map:i.paleSkin,color:14015190,roughness:.65,metalness:.05,emissive:790030,emissiveIntensity:.18}),n=new yn({color:15902008}),s=It(0,.88,0),o=It(0,.18,.56,s),r=It(-.25,.08,.34,s),a=It(.25,.08,.34,s),l=It(-.2,-.06,-.44,s),c=It(.2,-.06,-.44,s),u=[s,o,r,a,l,c],h=[qe(new $e(.24,.17,1.05,8),0,.06,0,Math.PI*.46,0,0,1.05,1,.78),qe(new nn(.25,8,8),0,.12,.36,0,0,0,1.18,.82,.9),qe(new nn(.19,8,8),0,-.06,-.45,0,0,0,1,.85,.95)];for(let I=0;I<6;I++){const T=-.35+I*.14,C=.09+Math.sin(I/5*Math.PI)*.11;h.push(qe(new Gt(.042,C*1.4,4),0,.22+C*.4,T,-.35,0,0))}const f=Ht(h),m=Ht([qe(new nn(.19,10,10),0,.04,.12,.2,0,0,.88,.88,1.24),qe(new je(.2,.09,.24),0,-.09,.22,.32,0,0),qe(new Gt(.025,.08,4),-.06,-.02,.31,Math.PI,0,0),qe(new Gt(.025,.08,4),.06,-.02,.31,Math.PI,0,0)]);function g(I){const T=[0,0,0],C=[I*.09,-.36,-.08],R=[I*.06,-.78,.14],M=[I*.06,-.8,.16];return Ht([qe(new nn(.074,7,6),T[0],T[1],T[2]),Qi(T,C,.062,.048,6),qe(new nn(.052,6,5),C[0],C[1],C[2]),Qi(C,R,.046,.036,6),qe(new nn(.048,6,5),M[0],M[1],M[2],0,0,0,1.15,.72,1.35),Qi([M[0]-.032,M[1],M[2]+.03],[M[0]-.052,M[1]-.08,M[2]+.24],.006,.022,4),Qi([M[0],M[1],M[2]+.04],[M[0],M[1]-.09,M[2]+.28],.006,.024,4),Qi([M[0]+.032,M[1],M[2]+.03],[M[0]+.052,M[1]-.08,M[2]+.23],.006,.022,4)])}function v(I){const T=[0,0,0],C=[I*.04,-.34,.22],R=[I*.03,-.7,-.08],M=[I*.03,-.76,.16];return Ht([qe(new nn(.082,7,6),T[0],T[1],T[2]),Qi(T,C,.074,.052,6),qe(new nn(.056,6,5),C[0],C[1],C[2]),Qi(C,R,.05,.038,6),Qi(R,M,.036,.046,5)])}const p=ir([{geo:f,boneIndex:0},{geo:m,boneIndex:1},{geo:g(-1),boneIndex:2},{geo:g(1),boneIndex:3},{geo:v(-1),boneIndex:4},{geo:v(1),boneIndex:5}],u,t,new F(0,.85,.08),1.85);e.add(p);const d=Ht([qe(new je(.085,.022,.03),-.08,.07,.28,0,-.22,-.2),qe(new je(.085,.022,.03),.08,.07,.28,0,.22,.2)]),b=new nt(d,n);o.add(b);const y=sr(.88,1.55,.8);e.add(y);const _=or([t],y);return{root:e,parts:{skinnedBody:p,bodyPivot:s,headPivot:o,eyes:b,frontLeft:r,frontRight:a,hindLeft:l,hindRight:c},animate(I,T,C){const R=Math.min(1.8,C*.48),M=I*(T==="CHASE"?11.5:4.2);if(T==="STAGGERED")s.position.y=.72,s.rotation.set(-.42,0,Math.sin(I*22)*.1),o.rotation.set(-.35,.2,0),r.rotation.set(-.9,0,-.35),a.rotation.set(-.7,0,.35),n.color.setHex(16765562);else if(T==="WINDUP")s.position.y=1.05+Math.sin(I*24)*.03,s.rotation.set(-.36,0,0),o.rotation.set(.28,0,Math.sin(I*18)*.08),r.rotation.set(-1.35,0,-.3),a.rotation.set(-1.25,0,.3),l.rotation.set(.45,0,0),c.rotation.set(.45,0,0),n.color.setHex(16732708);else{const S=Math.abs(Math.sin(M))*.12*R;s.position.y=.84+S,s.rotation.set(.08+Math.sin(M)*.1*R,Math.sin(M*.5)*.06,0),o.rotation.set(Math.sin(I*3.1)*.08,Math.sin(I*2.2)*.18,0);const E=Math.sin(M)*.52*R,W=Math.sin(M+Math.PI*.85)*.52*R;r.rotation.set(E,0,-.05),a.rotation.set(W,0,.05),l.rotation.set(-E*.85,0,0),c.rotation.set(-W*.85,0,0),n.color.setHex(T==="CHASE"?16747044:14718506)}},setReveal:_.setReveal,setHitFlash:_.setHitFlash,setWindup:_.setWindup}}function X_(i){const e=new Rt,t=new lt({map:i.flesh,color:12097156,roughness:.72,metalness:.08,emissive:656387,emissiveIntensity:.18}),n=new lt({map:i.rustedIron,color:12759716,roughness:.62,metalness:.58,emissive:1575430,emissiveIntensity:.2}),s=new yn({map:V_(),color:16765600,transparent:!0,opacity:.18,blending:En,depthWrite:!1,side:qt}),o=It(0,0,0),r=It(0,0,0,o),a=It(-.64,5.56,0,r),l=It(.64,5.56,0,r),c=It(-.36,3.65,0,o),u=It(.36,3.65,0,o),h=[o,r,a,l,c,u],f=[qe(new $e(.46,.26,1.4,8),0,4.95,0,0,0,0,1.2,1,.68),qe(new $e(.24,.22,1,8),0,4.02,-.02,0,0,0,1,1,.68),qe(new je(1.18,.24,.42),0,5.64,0),qe(new je(.76,.34,.38),0,3.65,0),qe(new $e(.11,.15,1.85,7),0,6.55,0)];for(let M=0;M<5;M++){const S=4.42+M*.24,E=.44+M*.04;f.push(qe(new oi(E,.05,5,10,Math.PI*1.4),0,S,.05,Math.PI*.5,0,-Math.PI*.2))}const m=Ht(f);function g(M){return Ht([qe(new $e(.11,.08,1.85,7),M*.05,-.92,0,-.05,0,M*.06),qe(new $e(.08,.065,1.85,7),M*.09,-2.7,.12,.14,0,0),qe(new je(.16,.38,.22),M*.1,-3.72,.24),qe(new Gt(.035,.48,5),M*.1,-4.1,.31,.25,0,0),qe(new Gt(.035,.52,5),M*.1,-4.12,.22,.05,0,0),qe(new Gt(.032,.44,5),M*.1,-4.08,.13,-.18,0,0)])}function v(){return Ht([qe(new $e(.145,.105,1.85,7),0,-.92,0),qe(new $e(.105,.082,1.75,7),0,-2.68,-.03),qe(new je(.24,.16,.56),0,-3.57,.14)])}const p=ir([{geo:m,boneIndex:1},{geo:g(-1),boneIndex:2},{geo:g(1),boneIndex:3},{geo:v(),boneIndex:4},{geo:v(),boneIndex:5}],h,t,new F(0,3.8,0),5.6);e.add(p);const d=new Rt;d.position.set(0,6.95,0);const b=Ht([qe(new $e(.16,.18,.72,8),0,0,0),qe(new $e(.38,.09,.78,12,1,!0),-.22,.32,.38,Math.PI*.46,-.25,0),qe(new $e(.09,.09,.24,8),-.09,.3,.06,Math.PI*.46,-.25,0),qe(new $e(.34,.085,.72,12,1,!0),.22,-.14,-.34,-Math.PI*.52,.35,0),qe(new $e(.085,.085,.24,8),.09,-.12,-.05,-Math.PI*.52,.35,0),qe(new $e(.025,.045,.65,6),0,.6,0)]),y=new nt(b,n);d.add(y);const _=11.5,I=Ht([qe(new Gt(2.6,_,10,1,!0),-.22-Math.sin(.25)*_*.5,.32+.6,.74+_*.47,-Math.PI*.54,0,-.25),qe(new Gt(2.3,_*.9,10,1,!0),.22+Math.sin(.35)*_*.45,-.14-.1,-.68-_*.42,Math.PI*.48,0,.35)]),T=new nt(I,s);T.renderOrder=2,d.add(T),r.add(d);const C=sr(1.35,7.6,3.8);e.add(C);const R=or([t,n],C);return{root:e,parts:{fleshBody:p,torso:r,headPivot:d,sirenHead:y,cones:T,leftArm:a,rightArm:l,leftLeg:c,rightLeg:u},animate(M,S,E){const W=Math.min(1.4,E*.3),k=M*(S==="CHASE"?3.2:1.7);if(S==="WINDUP")d.rotation.set(.15,Math.sin(M*8)*.25,0),s.color.setHex(16732712),s.opacity=.28+Math.sin(M*22)*.09,r.rotation.set(.12,0,0),a.rotation.set(-1.15,0,-.2),l.rotation.set(-1.15,0,.2);else if(S==="STAGGERED")d.rotation.set(-.35,Math.sin(M*10)*.45,.25),s.opacity=.06,r.rotation.set(-.14,0,Math.sin(M*12)*.05),a.rotation.set(-.4,0,-.45),l.rotation.set(-.4,0,.45);else{d.rotation.set(Math.sin(M*.65)*.08,M*(S==="CHASE"?1.45:.72),0),s.color.setHex(S==="CHASE"?16751186:16765600),s.opacity=S==="CHASE"?.22:.14;const z=Math.sin(k)*.03*(.3+W);r.rotation.set(S==="CHASE"?.06:.015,0,z);const se=Math.sin(k)*.34*W;c.rotation.set(se,0,0),u.rotation.set(-se,0,0),a.rotation.set(-se*.65,0,-.06),l.rotation.set(se*.65,0,.06)}},setReveal:R.setReveal,setHitFlash:R.setHitFlash,setWindup:R.setWindup}}function q_(i){const e=new Rt,t=new lt({map:i.cloak,color:16777215,roughness:.92,metalness:.02,emissive:328967,emissiveIntensity:.12,side:qt}),n=new lt({map:i.smileFace,emissiveMap:i.smileEmissive,emissive:16773324,emissiveIntensity:1.55,roughness:.35,metalness:.05}),s=It(0,0,0),o=It(-.36,1.46,.05,s),r=It(.36,1.46,.05,s),a=[s,o,r],l=Ht([qe(new $e(.28,.56,1.38,10,1,!0),0,.82,-.02,.06,0,0,1,1,.82),qe(new nn(.36,9,8),0,1.48,-.02,0,0,0,1.2,.72,.85),qe(new nn(.28,10,10),0,1.78,.04,.12,0,0,1.02,1.18,1.12),qe(new Gt(.2,.42,7),0,1.98,-.22,-.95,0,0)]);function c(p){return Ht([qe(new $e(.052,.036,.56,6),p*.03,-.25,.1,-.45,0,p*.16),qe(new $e(.036,.028,.48,6),p*.06,-.52,.34,.82,0,0),qe(new Gt(.016,.18,4),p*.04,-.62,.58,1.25,0,0),qe(new Gt(.016,.2,4),p*.08,-.62,.59,1.25,0,0)])}const u=ir([{geo:l,boneIndex:0},{geo:c(-1),boneIndex:1},{geo:c(1),boneIndex:2}],a,t,new F(0,1.1,0),1.8);e.add(u);const h=new Rt;h.position.set(0,1.74,.18);const f=new $e(.19,.16,.36,14,1,!0,-Math.PI*.42,Math.PI*.84),m=new nt(f,n);m.position.z=.02,h.add(m),s.add(h);const g=sr(.7,2.2,1.1);e.add(g);const v=or([t,n],g);return{root:e,parts:{cloakBody:u,bodyPivot:s,headPivot:h,mask:m,leftArm:o,rightArm:r},animate(p,d,b){const y=d==="CHASE"||d==="WINDUP"?19:9,_=Math.max(0,Math.sin(p*2.7))*Math.sin(p*y);if(s.position.y=Math.sin(p*2.8)*.065,d==="STAGGERED")s.rotation.set(-.32,0,_*.14),h.rotation.set(-.22,_*.4,.3),o.rotation.set(-.5,0,-.45),r.rotation.set(-.5,0,.45);else if(d==="WINDUP")s.rotation.set(.24,0,_*.12),h.rotation.set(.08,_*.3,Math.sin(p*16)*.28),o.rotation.set(-1.35,0,-.28),r.rotation.set(-1.35,0,.28);else{const I=Math.min(.24,b*.045);s.rotation.set(I,Math.sin(p*1.9)*.08,_*.07),h.rotation.set(Math.sin(p*3.1)*.06,_*.26,Math.sin(p*1.3)*.18+_*.32);const T=d==="CHASE"?-.65:-.15;o.rotation.set(T+Math.sin(p*6.2)*.12,0,-.08),r.rotation.set(T-Math.sin(p*6.2)*.12,0,.08)}},setReveal:v.setReveal,setHitFlash:v.setHitFlash,setWindup:v.setWindup}}function Y_(i){const e=new Rt,t=new lt({map:i.cloak,color:16777215,roughness:.86,metalness:.05,emissive:263691,emissiveIntensity:.15,side:qt}),n=new lt({map:i.eyelessMask,color:13689599,roughness:.34,metalness:.16,emissive:662591,emissiveIntensity:.45}),s=new lt({map:i.blade,color:12765136,roughness:.36,metalness:.82,emissive:658190,emissiveIntensity:.15}),o=It(0,0,0),r=It(-.31,1.66,.02,o),a=It(.31,1.66,.02,o),l=[o,r,a],c=Ht([qe(new $e(.11,.085,.92,7),-.14,.46,0),qe(new $e(.11,.085,.92,7),.14,.46,0),qe(new $e(.24,.38,1.05,8,1,!0),0,1.24,0,0,0,0,1.08,1,.72),qe(new je(.56,.24,.3),0,1.66,0),qe(new nn(.24,10,9),0,1.9,-.02,.08,0,0,1,1.15,1.1),qe(new Gt(.18,.36,7),0,2.08,-.22,-.92,0,0)]),u=Ht([qe(new $e(.068,.046,.88,6),-.02,-.42,.04,-.08,0,-.06),qe(new Gt(.026,.22,4),-.03,-.94,.08,.25,0,0)]),h=Ht([qe(new $e(.068,.048,.56,6),.02,-.26,.04,-.2,0,.08),qe(new $e(.048,.04,.44,6),.04,-.58,.22,.82,0,0)]),f=ir([{geo:c,boneIndex:0},{geo:u,boneIndex:1},{geo:h,boneIndex:2}],l,t,new F(0,1.15,0),1.85);e.add(f);const m=new Rt;m.position.set(0,1.88,.14);const g=new nn(.165,12,12,-Math.PI*.45,Math.PI*.9,.18,Math.PI*.78);g.scale(.92,1.15,.68),g.rotateY(Math.PI*.5);const v=new nt(g,n);m.add(v),o.add(m);const p=Ht([qe(new $e(.024,.024,.2,6),.04,-.68,.4,Math.PI*.48,0,0),qe(new je(.028,.52,.075),.04,-.56,.66,Math.PI*.36,0,0),qe(new Gt(.042,.22,4),.04,-.42,.9,Math.PI*.16,0,0,.38,1,1.25)]),d=new nt(p,s);a.add(d);const b=sr(.7,2.35,1.15);e.add(b);const y=or([t,n,s],b);return{root:e,parts:{cloakBody:f,body:o,headPivot:m,mask:v,leftArm:r,rightArm:a,blade:d},animate(_,I,T){const C=Math.min(1.4,T*.35),R=_*(I==="CHASE"?6.4:2.8);if(I==="STAGGERED")o.position.y=0,o.rotation.set(-.26,0,Math.sin(_*18)*.06),m.rotation.set(-.25,.2,-.15),a.rotation.set(.35,0,.42),r.rotation.set(-.35,0,-.4);else if(I==="WINDUP")o.position.y=0,o.rotation.set(.14,-.25,0),m.rotation.set(.1,.25,-.26),a.rotation.set(-2.05,.1,.28),r.rotation.set(-.6,0,-.25);else{o.position.y=Math.sin(R*2)*.03*C,o.rotation.set(I==="CHASE"?.18:.06,Math.sin(R)*.05*C,0),m.rotation.set(.06,Math.sin(_*.85)*.1,.22+Math.sin(_*1.1)*.1);const M=Math.sin(R)*.22*C;r.rotation.set(M,0,-.05),a.rotation.set(I==="CHASE"?-.58-M*.5:-.18-M*.4,0,.06)}},setReveal:y.setReveal,setHitFlash:y.setHitFlash,setWindup:y.setWindup}}function Z_(i){const e=B_();switch(i){case"slender":return W_(e);case"rake":return wh(e);case"siren":return X_(e);case"smile":return q_(e);case"eyeless":return Y_(e);default:return wh(e)}}const fn=Ae.WORLD_HALF-4.5,Gn=Ae.CABIN_POS?.x,Nn=Ae.CABIN_POS?.z,no=Ae.SPAWN_POS?.x,io=Ae.SPAWN_POS?.z,Th=Ae.PORTAL_POS?.x??0,Ah=Ae.PORTAL_POS?.z??-24,rl=Gn-4.25,al=Gn+4.25,ll=Nn-3.75,cl=Nn+3.75,$_={slender:{name:"O Homem Esguio",height:3.4,radius:.55,hp:100,patrolSpeed:1.5,stalkSpeed:2.35,chaseSpeed:3.85,fleeSpeed:5.8,detectRadius:27,chaseRadius:15,attackReach:2.35,windupDuration:.85,attackCooldown:2.2,damage:20,noiseMult:1,maxVisibleDist:138},rake:{name:"O Rastreador Pálido",height:1.35,radius:.62,hp:80,patrolSpeed:2.2,stalkSpeed:3.6,chaseSpeed:5.65,fleeSpeed:7.4,detectRadius:23,chaseRadius:16,attackReach:2.2,windupDuration:.65,attackCooldown:1.65,damage:16,noiseMult:1.25,maxVisibleDist:120},siren:{name:"Titã das Sirenes",height:7.5,radius:1.05,hp:160,patrolSpeed:1.65,stalkSpeed:2.3,chaseSpeed:3.55,fleeSpeed:4.8,detectRadius:31,chaseRadius:19,attackReach:3.1,windupDuration:.95,attackCooldown:2.45,damage:26,noiseMult:1.15,maxVisibleDist:170},smile:{name:"O Sorridente",height:2.05,radius:.5,hp:75,patrolSpeed:1.9,stalkSpeed:3.2,chaseSpeed:5.2,fleeSpeed:6.8,detectRadius:21,chaseRadius:15,attackReach:2.05,windupDuration:.6,attackCooldown:1.6,damage:14,noiseMult:1.8,maxVisibleDist:120},eyeless:{name:"Observador sem Olhos",height:2.15,radius:.52,hp:90,patrolSpeed:1.75,stalkSpeed:2.8,chaseSpeed:4.75,fleeSpeed:6.2,detectRadius:24,chaseRadius:14,attackReach:2.15,windupDuration:.72,attackCooldown:1.85,damage:18,noiseMult:1.15,maxVisibleDist:125}},ul=[{id:"slender_0",type:"slender",x:-42,z:4},{id:"slender_1",type:"slender",x:48,z:-48},{id:"slender_2",type:"slender",x:-72,z:-62},{id:"rake_0",type:"rake",x:46,z:28},{id:"rake_1",type:"rake",x:-54,z:-22},{id:"rake_2",type:"rake",x:22,z:-88},{id:"siren_0",type:"siren",x:-66,z:22},{id:"siren_1",type:"siren",x:74,z:-68},{id:"smile_0",type:"smile",x:-28,z:76},{id:"smile_1",type:"smile",x:56,z:62},{id:"smile_2",type:"smile",x:-18,z:-58},{id:"eyeless_0",type:"eyeless",x:42,z:-8},{id:"eyeless_1",type:"eyeless",x:-84,z:62}],$s=new Int16Array(5),Bo=new Float32Array(5);function $t(i,e,t){return i<e?e:i>t?t:i}function K_(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function Eh(i,e,t){const n=K_(e-i);return i+n*$t(t,0,1)}function ei(i){const e=Math.sin(i*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function Ch(i,e){let t=i,n=e;const s=t-no,o=n-io,r=Math.hypot(s,o);if(r<40){const u=r>.001?1/r:1,h=r>.001?s*u:1,f=r>.001?o*u:0;t=no+h*42,n=io+f*42}const a=t-Gn,l=n-Nn,c=Math.hypot(a,l);if(c<26){const u=c>.001?1/c:1,h=c>.001?a*u:1,f=c>.001?l*u:0;t=Gn+h*28,n=Nn+f*28}return{x:$t(t,-fn,fn),z:$t(n,-fn,fn)}}function J_(i,e,t){const n=[];function s(g,v){if(e&&typeof e.getHeightAt=="function"){const p=e.getHeightAt(g,v);return Number.isFinite(p)?p:0}return 0}function o(g,v){return e&&typeof e.isInsideCabin=="function"?!!e.isInsideCabin(g,v):Math.abs(g-Gn)<3.4&&v>Nn-2.9&&v<Nn+2.9}function r(g){const v=g.radius;if(g.x=$t(g.x,-fn+v,fn-v),g.z=$t(g.z,-fn+v,fn-v),g.x>rl-v&&g.x<al+v&&g.z>ll-v&&g.z<cl+v){const b=g.x-(rl-v),y=al+v-g.x,_=g.z-(ll-v),I=cl+v-g.z,T=Math.min(b,y,_,I);T===b?g.x=rl-v:T===y?g.x=al+v:T===_?g.z=ll-v:g.z=cl+v}const p=e&&e.colliders;if(!p)return;const d=p.length;for(let b=0;b<d;b++){const y=p[b];if(y){if(y.type==="cylinder"){const _=g.x-y.x,I=g.z-y.z,T=v+(y.r||.5),C=_*_+I*I;if(C<T*T){const R=Math.sqrt(C);if(R>1e-4){const M=(T-R)/R;g.x+=_*M,g.z+=I*M}else g.x+=T}}else if(y.type==="box"){const _=$t(g.x,y.minX,y.maxX),I=$t(g.z,y.minZ,y.maxZ),T=g.x-_,C=g.z-I,R=T*T+C*C;if(R<v*v)if(R>1e-5){const M=Math.sqrt(R),S=(v-M)/M;g.x+=T*S,g.z+=C*S}else{const M=Math.abs(g.x-y.minX),S=Math.abs(y.maxX-g.x),E=Math.abs(g.z-y.minZ),W=Math.abs(y.maxZ-g.z),k=Math.min(M,S,E,W);k===M?g.x=y.minX-v:k===S?g.x=y.maxX+v:k===E?g.z=y.minZ-v:g.z=y.maxZ+v}}}}}function a(g,v){const p=ei(v)*Math.PI*2,d=10+ei(v+19.3)*18;let b=g._homeX+Math.cos(p)*d,y=g._homeZ+Math.sin(p)*d;if(b=$t(b,-fn+6,fn-6),y=$t(y,-fn+6,fn-6),Math.hypot(b-Gn,y-Nn)<16){const _=Math.atan2(y-Nn,b-Gn);b=Gn+Math.cos(_)*18,y=Nn+Math.sin(_)*18}g._patrolTargetX=b,g._patrolTargetZ=y,g._patrolWait=1+ei(v+7.7)*2.4}for(let g=0;g<ul.length;g++){const v=ul[g],p=$_[v.type],d=Ch(v.x,v.z),b=Z_(v.type),y=s(d.x,d.z);b.root.position.set(d.x,y,d.z),b.root.name=v.id,i.add(b.root);const _={id:v.id,type:v.type,name:p.name,state:"PATROL",x:d.x,y,z:d.z,hp:p.hp,maxHp:p.hp,radius:p.radius,height:p.height,revealedTimer:0,staggerTimer:0,fleeTimer:0,attackCooldown:0,windupTimer:0,isWindingUp:!1,distanceToPlayer:Math.hypot(d.x-no,d.z-io),mesh:b.root,_spec:p,_model:b,_homeX:d.x,_homeZ:d.z,_patrolTargetX:d.x,_patrolTargetZ:d.z,_patrolWait:0,_yaw:ei(g+3.1)*Math.PI*2,_attackFlashTimer:0,_hitFlash:0,_fleeFromX:no,_fleeFromZ:io,_noiseActive:!1,_noiseX:d.x,_noiseZ:d.z,_noiseTimer:0,_stepTimer:ei(g+11.4)*1.1,_teleCooldown:8+ei(g+23.7)*7,_animAccum:0,_phaseOffset:g*1.73,_seedCounter:g*31+1,_flankSide:g%2===0?1:-1};r(_),_.y=s(_.x,_.z),_._homeX=_.x,_._homeZ=_.z,_.mesh.position.set(_.x,_.y,_.z),_.mesh.rotation.y=_._yaw,a(_,_._seedCounter++),n.push(_)}function l(g,v,p,d,b){const y=v-g.x,_=p-g.z,I=Math.hypot(y,_);if(I<.08)return 0;const T=1/I,C=Math.min(I,d*b);g.x+=y*T*C,g.z+=_*T*C;const R=Math.atan2(y,_);return g._yaw=Eh(g._yaw,R,b*6.5),C/Math.max(b,1e-4)}function c(g,v,p,d,b){if(!p||!d)return;const y=$t(g,0,.05);if(y<=0)return;const _=d.x,I=d.z,T=b?Math.hypot(b.x,b.z):0,C=T>.001?b.x/T:0,R=T>.001?b.z/T:-1,M=o(_,I),S=!!p.player?.isCrouching,E=!!(p.inventory?.hasFlashlight&&p.inventory?.flashlightOn&&p.inventory?.battery>0),W=$t(p.player?.noiseLevel||0,0,1.5),k=!!p.progression?.portalOpen;let z=1;S&&(z*=.52),E||(z*=.62);let se=0;if(k){for(let he=0;he<5;he++)$s[he]=-1,Bo[he]=1e9;for(let he=0;he<n.length;he++){const U=n[he];if(U.state==="FLEEING"||U.state==="STAGGERED")continue;const Fe=Math.hypot(U.x-_,U.z-I),ce=Math.hypot(U.x-Th,U.z-Ah),Se=Math.min(Fe,ce);for(let ye=0;ye<5;ye++)if(Se<Bo[ye]){for(let Ce=4;Ce>ye;Ce--)Bo[Ce]=Bo[Ce-1],$s[Ce]=$s[Ce-1];Bo[ye]=Se,$s[ye]=he;break}}for(let he=0;he<5;he++)$s[he]>=0&&se++}let Z=0,ue=0,Q=!1,_e=1e9,be=Math.max(0,(p.player.sirenRumble||0)-y*1.65);for(let he=0;he<n.length;he++){const U=n[he],Fe=U._spec,ce=_-U.x,Se=I-U.z,ye=Math.hypot(ce,Se);U.distanceToPlayer=ye,U.revealedTimer>0&&(U.revealedTimer=Math.max(0,U.revealedTimer-y)),U.attackCooldown>0&&(U.attackCooldown=Math.max(0,U.attackCooldown-y)),U._hitFlash>0&&(U._hitFlash=Math.max(0,U._hitFlash-y*4.5)),U._noiseTimer>0&&(U._noiseTimer-=y,U._noiseTimer<=0&&(U._noiseActive=!1));let Ce=0;ye>.001&&(Ce=(-ce*C+-Se*R)/ye);let Ve=!1;if(se>0){for(let P=0;P<5;P++)if($s[P]===he){Ve=!0;break}}if(U.type==="slender"){if(ye<28&&Ce>.45&&!M&&U.state!=="FLEEING"){const P=$t(1-ye/28,0,1),K=.2+P*.78;K>Z&&(Z=K),ue+=2.6+P*9.2}else ye<10&&!M&&U.state!=="FLEEING"&&(Z=Math.max(Z,.28),ue+=2);if(U._teleCooldown-=y,U._teleCooldown<=0&&ye>22&&ye<85&&Ce<.18&&!M&&U.state!=="STAGGERED"&&U.state!=="FLEEING"&&U.state!=="WINDUP"&&p.screen==="playing"){const P=U._seedCounter+++v,K=Math.atan2(-R,-C)+(ei(P)-.5)*1.9,q=18+ei(P+4.3)*11,pe=$t(_+Math.cos(K)*q,-fn+5,fn-5),te=$t(I+Math.sin(K)*q,-fn+5,fn-5);Math.hypot(pe-Gn,te-Nn)>10&&Math.hypot(pe-no,te-io)>10?(U.x=pe,U.z=te,r(U),U.distanceToPlayer=Math.hypot(_-U.x,I-U.z),U._yaw=Math.atan2(_-U.x,I-U.z),U._teleCooldown=11+ei(P+9.2)*7):U._teleCooldown=3.5}}if(U.type==="siren"&&U.state!=="STAGGERED"&&(U._stepTimer-=y,U._stepTimer<=0&&(U._stepTimer=U.state==="CHASE"?.92:1.38,ye<58))){const P=$t(1-ye/58,0,1);be=Math.max(be,P*.92)}ye<_e&&U.state!=="FLEEING"&&(_e=ye);const ee=W*18*Fe.noiseMult,ve=Fe.detectRadius*z+ee,Oe=Fe.chaseRadius*(E?1:.72)+ee*.7;let ne=0;switch(U.state){case"STAGGERED":{U.isWindingUp=!1,U.staggerTimer-=y,U.staggerTimer<=0&&(U.staggerTimer=0,U.state="FLEEING",U.fleeTimer<=0&&(U.fleeTimer=9));break}case"FLEEING":{U.isWindingUp=!1,U.fleeTimer-=y;const P=U.x-U._fleeFromX,K=U.z-U._fleeFromZ,q=Math.hypot(P,K),pe=q>.01?U.x+P/q*28:U.x+25,te=q>.01?U.z+K/q*28:U.z;ne=l(U,pe,te,Fe.fleeSpeed,y),(U.fleeTimer<=0||ye>=34)&&(U.fleeTimer=0,U.hp=U.maxHp,U.state="PATROL",a(U,U._seedCounter+++v));break}case"WINDUP":{U.isWindingUp=!0,U.windupTimer-=y,U._yaw=Eh(U._yaw,Math.atan2(ce,Se),y*11),U.windupTimer<=0&&(U.isWindingUp=!1,U.state="ATTACK",U._attackFlashTimer=.18,!(M&&!(ye<2.25&&Math.abs(U.x-Gn)<1.25&&U.z>Nn+2.8))&&ye<=Fe.attackReach+.95&&p.screen==="playing"&&(p.player.health=Math.max(0,p.player.health-Fe.damage),p.player.damageFlash=Math.min(1,(p.player.damageFlash||0)+.85),p.player.health<=0&&!p.deathReason&&(p.deathReason=`Capturado por ${U.name}.`),t?.emit?.("player:damage",{amount:Fe.damage,source:U.name,creatureType:U.type})),U.attackCooldown=Fe.attackCooldown);break}case"ATTACK":{U.isWindingUp=!1,U._attackFlashTimer-=y,U._attackFlashTimer<=0&&(U.state=ye<Oe*1.4?"CHASE":"STALK");break}case"CHASE":{if(Q=!0,U.isWindingUp=!1,M){const pe=v*.52+U._phaseOffset,te=Gn+Math.cos(pe)*6.8,w=Nn+Math.sin(pe)*6.4;ne=l(U,te,w,Fe.stalkSpeed,y),ye>26&&!Ve&&(U.state="PATROL");break}if(ye<=Fe.attackReach&&U.attackCooldown<=0&&p.screen==="playing"){U.state="WINDUP",U.isWindingUp=!0,U.windupTimer=Fe.windupDuration;break}const P=Ve?Fe.chaseSpeed*1.16:Fe.chaseSpeed;let K=_,q=I;Ve&&ye>18&&(K=_*.65+Th*.35,q=I*.65+Ah*.35),ne=l(U,K,q,P,y),!Ve&&ye>ve*1.65&&!U._noiseActive&&(U.state="STALK");break}case"STALK":{if(U.isWindingUp=!1,Ve){U.state="CHASE";break}if(M){const q=v*.36+U._phaseOffset,pe=Gn+Math.cos(q)*7.6,te=Nn+Math.sin(q)*7.2;ne=l(U,pe,te,Fe.patrolSpeed*1.15,y),ye>34&&(U.state="PATROL");break}if(ye<=Oe||U._noiseActive&&U.type==="smile"){U.state="CHASE";break}if(ye>ve*1.45&&!U._noiseActive){U.state="PATROL";break}let P=_,K=I;if(U._noiseActive)P=U._noiseX,K=U._noiseZ;else if(U.type==="eyeless"&&ye>7){const q=Math.atan2(U.z-I,U.x-_)+U._flankSide*.6;P=_+Math.cos(q)*Math.max(4,ye*.4),K=I+Math.sin(q)*Math.max(4,ye*.4)}ne=l(U,P,K,Fe.stalkSpeed,y);break}case"PATROL":default:{if(U.isWindingUp=!1,Ve){U.state="CHASE";break}if(U._noiseActive){U.state=U.type==="smile"?"CHASE":"STALK";break}if(ye<=ve&&!M){U.state=ye<=Oe?"CHASE":"STALK";break}U._patrolWait>0?U._patrolWait-=y:Math.hypot(U._patrolTargetX-U.x,U._patrolTargetZ-U.z)<1.8?a(U,U._seedCounter+++v):ne=l(U,U._patrolTargetX,U._patrolTargetZ,Fe.patrolSpeed,y);break}}r(U),U.y=s(U.x,U.z),U.mesh.position.set(U.x,U.y,U.z),U.mesh.rotation.y=U._yaw;const de=ye<Fe.maxVisibleDist||U.revealedTimer>0;if(U.mesh.visible=de,!de)continue;const L=U.revealedTimer>0?Math.min(1,U.revealedTimer/1):0,V=U.isWindingUp?.55+Math.sin(v*24)*.35:0;U._model.setReveal(L),U._model.setWindup(V),U._model.setHitFlash(U._hitFlash),ye>70?(U._animAccum+=y,U._animAccum>=.08&&(U._model.animate(v+U._phaseOffset,U.state,ne,U._animAccum),U._animAccum=0)):(U._model.animate(v+U._phaseOffset,U.state,ne,y),U._animAccum=0)}if(p.player){const he=p.player.staticIntensity||0,U=_e<9?(1-_e/9)*.24:0,Fe=Math.max(Z,U);p.player.staticIntensity=he+(Fe-he)*Math.min(1,y*4),ue>0&&p.screen==="playing"&&(p.player.sanity=Math.max(0,(p.player.sanity??100)-ue*y)),p.player.sirenRumble=$t(be,0,1);const ce=$t((p.player.health??100)/Math.max(1,p.player.maxHealth??100),0,1),Se=$t((p.player.sanity??100)/Math.max(1,p.player.maxSanity??100),0,1),ye=Q?44:_e<18?(1-_e/18)*32:0,Ce=$t(62+ye+(1-ce)*36+(1-Se)*26,60,165),Ve=p.player.heartbeatRate||62;p.player.heartbeatRate=Ve+(Ce-Ve)*Math.min(1,y*2.5)}}function u(g,v,p=Ae.PLAYER.MELEE_RANGE,d=!0){if(!g)return{hit:!1};const b=g.x,y=g.z,_=v?v.x:0,I=v?v.z:-1,T=Math.hypot(_,I),C=T>.001?_/T:0,R=T>.001?I/T:-1;let M=null,S=1e9;for(let Q=0;Q<n.length;Q++){const _e=n[Q],be=_e.x-b,he=_e.z-y,U=Math.hypot(be,he),Fe=p+_e.radius*.45;U>Fe||!((U>.001?(be*C+he*R)/U:1)>.35||U<1.8||T<=.001&&U<2.2)||U<S&&(S=U,M=_e)}if(!M)return{hit:!1};const E=!!M.isWindingUp,W=d?E?2.5:1.2:.8,k=d?9:3.5,z=d?E?5.2:3.8:1.8;let se=M.x-b,Z=M.z-y;const ue=Math.hypot(se,Z);return ue>.001?(se/=ue,Z/=ue):(se=C,Z=R),M.x+=se*z,M.z+=Z*z,r(M),M.y=s(M.x,M.z),M.mesh.position.set(M.x,M.y,M.z),M.isWindingUp=!1,M.windupTimer=0,M.staggerTimer=W,M.fleeTimer=k,M.attackCooldown=d?1.85:1.2,M.state="STAGGERED",M._fleeFromX=b,M._fleeFromZ=y,M._hitFlash=1,M._noiseActive=!1,M.hp=Math.max(10,M.hp-(d?E?45:30:12)),M.distanceToPlayer=Math.hypot(M.x-b,M.z-y),M._model.setWindup(0),M._model.setHitFlash(1),M._model.animate(0,"STAGGERED",0,.016),{hit:!0,creatureId:M.id,creatureType:M.type,creatureName:M.name,parried:E,repelled:!0,point:{x:M.x,y:M.y+M.height*.55,z:M.z},newState:M.state}}function h(g,v=26){if(!g)return;const p=g.x,d=g.z;for(let b=0;b<n.length;b++){const y=n[b];if(y.state==="STAGGERED"||y.state==="FLEEING")continue;const _=v*y._spec.noiseMult,I=Math.hypot(y.x-p,y.z-d);I<=_&&(y._noiseActive=!0,y._noiseX=p,y._noiseZ=d,y._noiseTimer=y.type==="smile"?6.5:4.2,y.state==="PATROL"&&(y.state=y.type==="smile"&&I<_*.8?"CHASE":"STALK"))}}function f(g,v=65){if(!g)return;const p=g.x,d=g.z;for(let b=0;b<n.length;b++){const y=n[b];Math.hypot(y.x-p,y.z-d)<=v&&(y.revealedTimer=3.5,y.mesh.visible=!0,y._model.setReveal(1))}}function m(){for(let g=0;g<n.length;g++){const v=n[g],p=ul[g],d=Ch(p.x,p.z);v.x=d.x,v.z=d.z,r(v),v.y=s(v.x,v.z),v._homeX=v.x,v._homeZ=v.z,v.hp=v.maxHp,v.state="PATROL",v.revealedTimer=0,v.staggerTimer=0,v.fleeTimer=0,v.attackCooldown=0,v.windupTimer=0,v.isWindingUp=!1,v._attackFlashTimer=0,v._hitFlash=0,v._noiseActive=!1,v._noiseTimer=0,v._animAccum=0,v._yaw=ei(g+3.1)*Math.PI*2,v._teleCooldown=8+ei(g+23.7)*7,v.distanceToPlayer=Math.hypot(v.x-no,v.z-io),v.mesh.position.set(v.x,v.y,v.z),v.mesh.rotation.y=v._yaw,v.mesh.visible=!0,v._model.setReveal(0),v._model.setWindup(0),v._model.setHitFlash(0),a(v,g*31+1)}}return{creatures:n,update:c,handleMeleeHit:u,alertNoise:h,revealPulse:f,reset:m}}function j_(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,l=new Dt;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.morphAttributes[m])}if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const m=i[f].index;for(let g=0;g<m.count;++g)h.push(m.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(const u in o){const h=Rh(o[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const m=[];for(let v=0;v<r[u].length;++v)m.push(r[u][v][f]);const g=Rh(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Rh(i){let e,t,n,s=-1,o=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*t}const r=new e(o),a=new ot(r,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,m=u.count;f<m;f++)for(let g=0;g<t;g++){const v=u.getComponent(f,g);a.setComponent(f+h,g,v)}}else r.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function zi(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function Et(i,e){const t=Math.sin(i*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function Yt(i,e,t=null){const n=i.index?i.toNonIndexed():i.clone();t&&n.applyMatrix4(t),n.attributes.normal||n.computeVertexNormals();const s=n.attributes.position.count;n.attributes.uv||n.setAttribute("uv",new ot(new Float32Array(s*2),2));for(const a of Object.keys(n.attributes))a!=="position"&&a!=="normal"&&a!=="uv"&&n.deleteAttribute(a);const o=new We(e),r=new Float32Array(s*3);for(let a=0;a<s;a++)r[a*3]=o.r,r[a*3+1]=o.g,r[a*3+2]=o.b;return n.setAttribute("color",new ot(r,3)),i.dispose(),n}function Zt(i,e=null,t=null){const n=new mi;e&&n.setFromEuler(new Cn(e[0],e[1],e[2]));const s=t?new F(t[0],t[1],t[2]):new F(1,1,1);return new rt().compose(new F(i[0],i[1],i[2]),n,s)}function ko(i){const e=j_(i,!1);for(const t of i)t.dispose();if(!e)throw new Error("Failed to merge viewmodel geometries");return e}function Q_(){const i=zi(256,256),e=zi(256,256),t=i.getContext("2d"),n=e.getContext("2d"),s=t.createLinearGradient(0,0,256,0);s.addColorStop(0,"#2a3038"),s.addColorStop(.5,"#4b5562"),s.addColorStop(1,"#242930"),t.fillStyle=s,t.fillRect(0,0,256,256),n.fillStyle="#808080",n.fillRect(0,0,256,256);for(let a=36;a<214;a+=8)t.fillStyle=a%16===0?"rgba(10,12,15,0.58)":"rgba(165,178,194,0.22)",t.fillRect(0,a,256,4),n.fillStyle=a%16===0?"#323232":"#d2d2d2",n.fillRect(0,a,256,4);for(let a=0;a<256;a+=6)t.fillStyle="rgba(0,0,0,0.16)",t.fillRect(a,60,2,130),n.fillStyle="#555555",n.fillRect(a,60,2,130);for(let a=0;a<120;a++){const l=Et(a,1.3)*256,c=Et(a,7.9)*256,u=6+Et(a,3.7)*26;t.strokeStyle=a%3===0?"rgba(205,216,228,0.22)":"rgba(12,14,16,0.3)",t.lineWidth=1,t.beginPath(),t.moveTo(l,c),t.lineTo(l+u*(Et(a,9.1)-.5),c+u*.25),t.stroke()}const o=new mn(i);o.wrapS=Kt,o.wrapT=ii,o.colorSpace=Lt;const r=new mn(e);return r.wrapS=Kt,r.wrapT=ii,{map:o,bumpMap:r}}function e1(){const i=zi(256,256),e=zi(256,256),t=i.getContext("2d"),n=e.getContext("2d");t.fillStyle="#c8bfb8",t.fillRect(0,0,256,256),n.fillStyle="#606060",n.fillRect(0,0,256,256);for(let r=0;r<80;r++){const a=Et(r,2.2)*256;t.fillStyle=r%2===0?"rgba(255,255,255,0.12)":"rgba(40,32,26,0.22)",t.fillRect(a,0,2+Et(r,5.1)*4,256)}for(let r=-64;r<320;r+=22)t.strokeStyle="rgba(42,36,32,0.72)",t.lineWidth=13,t.beginPath(),t.moveTo(0,r),t.lineTo(256,r+36),t.stroke(),t.strokeStyle="rgba(218,204,192,0.68)",t.lineWidth=7,t.beginPath(),t.moveTo(0,r-2),t.lineTo(256,r+34),t.stroke(),n.strokeStyle="#d4d4d4",n.lineWidth=10,n.beginPath(),n.moveTo(0,r-2),n.lineTo(256,r+34),n.stroke(),n.strokeStyle="#242424",n.lineWidth=4,n.beginPath(),n.moveTo(0,r+7),n.lineTo(256,r+43),n.stroke();for(let r=0;r<160;r++){const a=Et(r,11.1)*256,l=Et(r,13.7)*256,c=1+Et(r,17.3)*3.5;t.fillStyle="rgba(18,14,12,0.24)",t.beginPath(),t.arc(a,l,c,0,Math.PI*2),t.fill()}const s=new mn(i);s.wrapS=Kt,s.wrapT=Kt,s.colorSpace=Lt;const o=new mn(e);return o.wrapS=Kt,o.wrapT=Kt,{map:s,bumpMap:o}}function t1(){const t=zi(256,512),n=zi(256,512),s=zi(256,512),o=t.getContext("2d"),r=n.getContext("2d"),a=s.getContext("2d"),l=o.createLinearGradient(0,0,256,0);l.addColorStop(0,"#c2c8ce"),l.addColorStop(.14,"#7f878f"),l.addColorStop(.35,"#4c5156"),l.addColorStop(.82,"#343638"),l.addColorStop(1,"#2a221d"),o.fillStyle=l,o.fillRect(0,0,256,512);const c=r.createLinearGradient(0,0,256,0);c.addColorStop(0,"#444444"),c.addColorStop(.18,"#777777"),c.addColorStop(1,"#b5b5b5"),r.fillStyle=c,r.fillRect(0,0,256,512),a.fillStyle="#808080",a.fillRect(0,0,256,512);for(let g=0;g<240;g++){const v=Et(g,4.1)*512,p=Et(g,8.7)*256*.4,d=30+Et(g,12.2)*180;o.strokeStyle=g%2===0?"rgba(205,212,220,0.08)":"rgba(18,16,15,0.16)",o.lineWidth=1+Et(g,2.9),o.beginPath(),o.moveTo(p,v),o.lineTo(p+d,v+(Et(g,6.4)-.5)*4),o.stroke()}for(let g=0;g<190;g++){const p=24+Math.pow(Et(g,19.3),.72)*232,d=Et(g,23.1)*512,b=5+Et(g,29.7)*24,y=4+Et(g,31.3)*20,_=Et(g,37.9);o.fillStyle=_>.65?"rgba(116,46,20,0.48)":_>.3?"rgba(84,34,18,0.52)":"rgba(54,22,16,0.45)",o.beginPath(),o.ellipse(p,d,b,y,Et(g,41.1)*Math.PI,0,Math.PI*2),o.fill(),r.fillStyle="rgba(235,235,235,0.55)",r.beginPath(),r.ellipse(p,d,b,y,0,0,Math.PI*2),r.fill(),a.fillStyle=_>.5?"rgba(55,55,55,0.4)":"rgba(185,185,185,0.22)",a.beginPath(),a.ellipse(p,d,b*.7,y*.7,0,0,Math.PI*2),a.fill()}for(let g=0;g<42;g++){const v=Et(g,53.2)*256*.72,p=120+Et(g,59.8)*372,d=4+Et(g,61.3)*18;o.fillStyle="rgba(72,14,15,0.34)",o.beginPath(),o.ellipse(v,p,d,d*1.4,Et(g,67.1)*Math.PI,0,Math.PI*2),o.fill()}const u=[105,195,290,385,445];for(let g=0;g<u.length;g++){const v=u[g],p=12+g%3*6;o.fillStyle="#0e0c0b",o.beginPath(),o.moveTo(0,v-5),o.lineTo(p,v),o.lineTo(0,v+7),o.closePath(),o.fill(),a.fillStyle="#101010",a.beginPath(),a.moveTo(0,v-6),a.lineTo(p+2,v),a.lineTo(0,v+8),a.closePath(),a.fill()}const h=new mn(t);h.colorSpace=Lt;const f=new mn(n),m=new mn(s);return{map:h,roughnessMap:f,bumpMap:m}}function n1(){const t=zi(128,512),n=t.getContext("2d");n.clearRect(0,0,128,512);for(let o=0;o<4;o++){const r=512-(o+1)*128;let a=4,l=r+54+Et(o+1,1.7)*20;const c=[[a,l]];for(let h=1;h<=5;h++)a+=18+Et(o+1,h*3.1)*10,l+=(Et(o+1,h*7.7)-.5)*32,c.push([a,Math.max(r+14,Math.min(r+114,l))]);n.lineCap="round",n.lineJoin="round",n.strokeStyle="rgba(18, 10, 8, 0.96)",n.lineWidth=7.5,n.beginPath(),n.moveTo(c[0][0],c[0][1]);for(let h=1;h<c.length;h++)n.lineTo(c[h][0],c[h][1]);n.stroke(),n.strokeStyle="rgba(255, 200, 155, 0.98)",n.lineWidth=2.4,n.beginPath(),n.moveTo(c[0][0],c[0][1]);for(let h=1;h<c.length;h++)n.lineTo(c[h][0],c[h][1]);n.stroke();const u=c[2];n.strokeStyle="rgba(18, 10, 8, 0.92)",n.lineWidth=3.5,n.beginPath(),n.moveTo(u[0],u[1]),n.lineTo(u[0]+22,u[1]+(o%2===0?-24:24)),n.stroke()}const s=new mn(t);return s.colorSpace=Lt,s}function i1(i){return new Vt({uniforms:{uCrackTex:{value:i},uWearCount:{value:0},uStressColor:{value:new We(10365483)},uStressGlow:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uCrackTex;
      uniform float uWearCount;
      uniform vec3 uStressColor;
      uniform float uStressGlow;
      varying vec2 vUv;
      void main() {
        float band = floor(vUv.y * 4.0);
        if (band >= uWearCount) discard;
        vec4 tex = texture2D(uCrackTex, vUv);
        if (tex.a < 0.16) discard;
        float core = smoothstep(0.32, 0.72, tex.r);
        vec3 col = mix(vec3(0.06, 0.03, 0.025), mix(vec3(0.38, 0.16, 0.12), uStressColor * 1.9, uStressGlow), core);
        gl_FragColor = vec4(col, tex.a);
      }
    `,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})}function s1(){const i=zi(128,128),e=i.getContext("2d");e.fillStyle="#c8c8c8",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=3)e.fillStyle=n%6===0?"rgba(255,255,255,0.12)":"rgba(0,0,0,0.14)",e.fillRect(0,n,128,1.5);for(let n=0;n<128;n+=4)e.fillStyle="rgba(0,0,0,0.1)",e.fillRect(n,0,1,128);const t=new mn(i);return t.wrapS=Kt,t.wrapT=Kt,t.colorSpace=Lt,t}function o1(){const i=new ca;i.moveTo(-.017,0),i.lineTo(.016,0),i.quadraticCurveTo(.019,.14,.018,.25),i.quadraticCurveTo(.017,.3,.004,.325),i.lineTo(-.006,.338),i.quadraticCurveTo(-.034,.24,-.025,.11),i.lineTo(-.02,.092),i.lineTo(-.023,.08),i.lineTo(-.017,0);const e=new po(i,{depth:.0038,bevelEnabled:!0,bevelThickness:.0011,bevelSize:9e-4,bevelSegments:2,curveSegments:10});e.translate(0,0,-.0019);const t=e.attributes.position,n=e.attributes.uv;let s=1/0,o=-1/0,r=1/0,a=-1/0;for(let u=0;u<t.count;u++){const h=t.getX(u),f=t.getY(u);h<s&&(s=h),h>o&&(o=h),f<r&&(r=f),f>a&&(a=f)}const l=Math.max(.001,o-s),c=Math.max(.001,a-r);for(let u=0;u<t.count;u++)n.setXY(u,(t.getX(u)-s)/l,(t.getY(u)-r)/c);return n.needsUpdate=!0,e.computeVertexNormals(),e}function r1(){const i=new ca;i.moveTo(-.017,0),i.lineTo(.016,0),i.lineTo(.016,.048),i.lineTo(.007,.036),i.lineTo(.001,.068),i.lineTo(-.008,.041),i.lineTo(-.018,.056),i.closePath();const e=new po(i,{depth:.004,bevelEnabled:!0,bevelThickness:8e-4,bevelSize:6e-4,bevelSegments:1});return e.translate(0,0,-.002),e.computeVertexNormals(),e}function a1(){return new Vt({uniforms:{uColor:{value:new We(16771522)},uIntensity:{value:0},uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        float distFade = smoothstep(0.0, 0.72, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
        float nearBoost = smoothstep(0.2, 0.96, vUv.y) * 0.7 + 0.3;
        vec3 vDir = normalize(vViewPos);
        float rim = abs(dot(normalize(vNormalView), vDir));
        float softEdge = pow(rim, 1.85);
        float dust = 0.9 + 0.1 * sin(vUv.y * 28.0 - uTime * 2.2 + vUv.x * 18.0);
        float alpha = distFade * nearBoost * softEdge * dust * uIntensity * 0.09;
        gl_FragColor = vec4(uColor * (0.95 + 0.25 * vUv.y), alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:En,side:pi})}function l1(i){const e=new Rt;e.name="player-viewmodel",i.add(e);const t={geometries:[],materials:[],textures:[]},n=Te=>(t.geometries.push(Te),Te),s=Te=>(t.materials.push(Te),Te),o=Te=>(t.textures.push(Te),Te),r=Q_();o(r.map),o(r.bumpMap);const a=e1();o(a.map),o(a.bumpMap);const l=t1();o(l.map),o(l.roughnessMap),o(l.bumpMap);const c=o(n1()),u=o(s1()),h=s(new lt({map:u,vertexColors:!0,roughness:.9,metalness:.04})),f=new Rt;f.position.set(-.27,-.22,-.36),f.rotation.set(.04,-.06,.03),e.add(f);const m=new Rt;f.add(m);const g=s(new lt({map:r.map,bumpMap:r.bumpMap,bumpScale:.004,vertexColors:!0,roughness:.42,metalness:.84})),v=[Yt(new $e(.024,.022,.21,18),14213354,Zt([0,0,-.02],[Math.PI/2,0,0])),Yt(new $e(.023,.021,.026,16),6120558,Zt([0,0,.095],[Math.PI/2,0,0])),Yt(new oi(.0245,.0032,8,18),6449523,Zt([0,0,.04])),Yt(new oi(.0245,.0032,8,18),6449523,Zt([0,0,0])),Yt(new oi(.0245,.0032,8,18),6449523,Zt([0,0,-.045])),Yt(new $e(.036,.025,.056,20),5988972,Zt([0,0,-.145],[Math.PI/2,0,0])),Yt(new oi(.0355,.0046,8,20),14870768,Zt([0,0,-.172]))],p=new nt(n(ko(v)),g);m.add(p);const d=[Yt(new $e(.036,.046,.24,12),2567992,Zt([-.025,-.035,.16],[Math.PI/2+.22,-.18,.08])),Yt(new je(.056,.052,.068),2498846,Zt([-.008,-.012,.015])),Yt(new bc(.009,.026,4,8),10386793,Zt([.021,.019,-.01],[Math.PI/2,0,0]))],b=new nt(n(ko(d)),h);m.add(b);const y=6.8,_=n(new Gt(1.72,y,20,1,!0));_.translate(0,-y/2,0),_.rotateX(Math.PI/2);const I=s(a1()),T=new nt(_,I);T.position.set(0,0,-.17),T.renderOrder=2,T.frustumCulled=!1,T.visible=!1,m.add(T);const C=new l_(16771522,0,46,.44,.55,1);C.position.set(-.14,-.09,-.3),C.castShadow=!1,C.visible=!1,i.add(C);const R=new xt;R.position.set(0,-.03,-15),i.add(R),C.target=R;const M=n(new Ts(.03,.095,20)),S=s(new yn({color:14261059,transparent:!0,opacity:0,blending:En,depthWrite:!1,side:qt})),E=new nt(M,S);E.position.set(0,.01,-.18),E.visible=!1,m.add(E);const W=new Rt;W.position.set(.29,-.24,-.37),W.rotation.set(.08,.14,-.16),e.add(W);const k=new Rt;W.add(k);const z=[Yt(new $e(.036,.048,.26,12),2567992,Zt([.028,-.055,.145],[Math.PI/2+.28,.16,-.08])),Yt(new je(.06,.056,.072),2498846,Zt([0,-.004,0])),Yt(new je(.056,.02,.026),10386793,Zt([-.006,.02,-.028]))],se=new nt(n(ko(z)),h);k.add(se);const Z=new Rt;Z.position.set(-.004,.015,-.008),Z.rotation.set(-.34,.12,.08),k.add(Z);const ue=s(new lt({map:a.map,bumpMap:a.bumpMap,bumpScale:.005,vertexColors:!0,roughness:.8,metalness:.26})),Q=s(new lt({map:l.map,roughnessMap:l.roughnessMap,bumpMap:l.bumpMap,bumpScale:.0035,roughness:.56,metalness:.76,emissive:new We(0),emissiveIntensity:0})),_e=[Yt(new $e(.0155,.0175,.135,14),6045227,Zt([0,-.012,0],null,[.82,1,1.15])),Yt(new $e(.019,.014,.018,12),4928296,Zt([0,-.084,0],null,[.85,1,1.15])),Yt(new je(.072,.011,.024),5190953,Zt([-.003,.058,0])),Yt(new je(.04,.018,.014),4665382,Zt([-.001,.068,0]))],be=new nt(n(ko(_e)),ue);Z.add(be);const he=new Rt;he.position.set(0,.066,0),Z.add(he);const U=new nt(n(o1()),Q);he.add(U);const Fe=[Yt(new ki(.048,.27),16777215,Zt([-.003,.165,.0037])),Yt(new ki(.048,.27),16777215,Zt([-.003,.165,-.0037],[0,Math.PI,0]))],ce=s(i1(c)),Se=new nt(n(ko(Fe)),ce);Se.visible=!1,he.add(Se);const ye=new nt(n(r1()),Q);ye.position.set(0,.066,0),ye.visible=!1,Z.add(ye);const Ce=n(new Ts(.16,.34,16,1,-.95,1.85)),Ve=s(new yn({color:14411506,transparent:!0,opacity:0,blending:En,depthWrite:!1,side:qt})),ee=new nt(Ce,Ve);ee.position.set(.02,-.02,-.42),ee.rotation.set(.18,.05,.72),ee.visible=!1,e.add(ee);let ve=0,Oe=0,ne=0,de=0,L=0,V=0,P=0,K=0,q=0,pe=0,te=!1,w=0,x=.42,D=!0,H=!1,ie=!1;const re=new F(-.27,-.22,-.36),Ue=new F(.29,-.24,-.37);function Ie(Te){te=!0,w=0,D=!!Te,x=D?.42:.3,Ve.color.setHex(D?16770238:12110040)}function X(){pe=1}function me(Te,le,G,ze){const De=Math.min(Math.max(Te||.016,.001),.1),Je=G.screen!=="title";if(e.visible=Je,!Je){C.visible=!1,C.intensity=0,T.visible=!1,E.visible=!1,ee.visible=!1;return}const O=G.inventory,we=G.player,$=ze?ze.moveSpeed:0,xe=ze?ze.yawDelta:0,Pe=ze?ze.pitchDelta:0;O.hasFlashlight&&!H&&(K=0),O.hasWeapon&&!ie&&(q=0),H=!!O.hasFlashlight,ie=!!O.hasWeapon,K+=((O.hasFlashlight?1:0)-K)*Math.min(1,De*9),q+=((O.hasWeapon?1:0)-q)*Math.min(1,De*9);const Ne=bt.clamp(xe*.42,-.055,.055),Ke=bt.clamp(Pe*.36,-.045,.045);ve+=(Ne-ve)*Math.min(1,De*12),Oe+=(Ke-Oe)*Math.min(1,De*12),L+=((we.isCrouching?1:0)-L)*Math.min(1,De*10),V+=((we.isSprinting&&$>1?1:0)-V)*Math.min(1,De*9);const it=bt.clamp($/5.5,0,1.5),wt=we.isGrounded?it:it*.15;de+=(wt-de)*Math.min(1,De*10);const at=we.isSprinting?12.2:we.isCrouching?5.6:8.1;ne+=De*at*(.35+it*.85);const Ct=Math.sin(le*1.15)*.0022,Bt=Math.cos(le*1.65)*.0032,On=Math.sin(ne)*.011*de,Qt=Math.abs(Math.cos(ne))*.012*de,on=!!(O.hasFlashlight&&O.flashlightOn&&O.battery>0),Sn=on?18:14;P+=((on?1:0)-P)*Math.min(1,De*Sn);let rn=1;if(on){if(O.battery<20){const oe=1-O.battery/20;Math.sin(le*37.3)*Math.sin(le*17.1)+Math.sin(le*63.7)*.45>.72-oe*.42?rn*=.25+.35*(1-oe):rn*=.86+.14*Math.sin(le*29)}if(we.staticIntensity>.35){const oe=(we.staticIntensity-.35)/.65;Math.sin(le*51.7)*Math.cos(le*23.9)>.55-oe*.38&&(rn*=Math.max(.1,.55-oe*.45))}}const Tt=Math.max(0,P*rn),Rn=Tt>.006;if(C.visible=Rn,C.intensity=Rn?Tt*24.5:0,T.visible=O.hasFlashlight&&Tt>.015,T.visible&&(I.uniforms.uIntensity.value=Tt,I.uniforms.uTime.value=le),pe>0){pe=Math.max(0,pe-De*1.9),E.visible=pe>.01,S.opacity=pe*.55;const oe=1+(1-pe)*2.4;E.scale.set(oe,oe,1)}else E.visible=!1,S.opacity=0;f.visible=O.hasFlashlight||K>.02,f.position.set(re.x+ve*.85-On*.85+Ct+L*.03,re.y+Oe*.8-Qt*.9+Bt-L*.035-(1-K)*.28+pe*.04,re.z+V*.03-pe*.035),m.rotation.set(.04-V*.28+Math.sin(ne)*.02*de+pe*.12,-.06+V*.22-ve*1.4,.03+V*.16);const zn=!!(O.hasWeapon&&O.weaponDurability>0),Wn=!!(O.hasWeapon&&O.weaponDurability<=0);if(Z.visible=O.hasWeapon||q>.02,he.visible=zn,ye.visible=Wn,zn){const oe=O.weaponDurability,Y=Math.max(1,O.maxDurability||5),Re=bt.clamp((Y-oe)/Math.max(1,Y-1),0,1),Me=oe===1?Math.sin(le*26)*.012+Math.cos(le*41)*.008:0;he.rotation.set(Re*.04,0,Re*.09+Me);const Le=oe===1?.55+.45*Math.sin(le*9.5):0;Q.emissive.setHex(oe===1?7215129:0),Q.emissiveIntensity=oe===1?.16*Le:0;const Ee=Math.max(0,Math.min(4,Y-oe));Se.visible=Ee>0,Se.visible&&(ce.uniforms.uWearCount.value=Ee,ce.uniforms.uStressGlow.value=oe===1?Le:oe===2?.28:.05)}else Se.visible=!1;let ln=0,en=0,gn=0,Bn=0,Ut=0,A=0,J=0;if(te){w+=De;const oe=Math.min(1,w/x);if(D)if(oe<.2){const Y=oe/.2,Re=Y*Y;ln=.08*Re,en=.16*Re,gn=.06*Re,Bn=-.35*Re,Ut=-.45*Re,A=-.68*Re}else if(oe<.48){const Y=(oe-.2)/.28,Re=1-Math.pow(1-Y,3);ln=bt.lerp(.08,-.36,Re),en=bt.lerp(.16,-.1,Re),gn=bt.lerp(.06,-.16,Math.sin(Y*Math.PI)),Bn=bt.lerp(-.35,.98,Re),Ut=bt.lerp(-.45,.65,Re),A=bt.lerp(-.68,1.38,Re),J=Math.sin(Y*Math.PI)*.44,ee.rotation.z=.9-Y*1.45,ee.scale.set(1+Y*.15,.72,1)}else{const Y=(oe-.48)/.52,Re=1-Math.pow(1-Y,2);ln=bt.lerp(-.36,0,Re),en=bt.lerp(-.1,0,Re),Bn=bt.lerp(.98,0,Re),Ut=bt.lerp(.65,0,Re),A=bt.lerp(1.38,0,Re)}else{const Y=oe<.35?oe/.35:1-(oe-.35)/.65,Re=Math.sin(Y*Math.PI*.5);ln=-.11*Re,en=.08*Re,gn=-.19*Re,Bn=.48*Re,Ut=.25*Re,A=.2*Re,oe>.15&&oe<.55&&(J=Math.sin((oe-.15)/.4*Math.PI)*.16,ee.rotation.z=.25,ee.scale.set(.55,.42,1))}oe>=1&&(te=!1)}Ve.opacity=J,ee.visible=J>.005;const fe=O.hasWeapon?q:te?1:.25;W.visible=O.hasWeapon||te||q>.02,W.position.set(Ue.x+ve+On+Ct-L*.025+ln,Ue.y+Oe-Qt+Bt-L*.04-(1-fe)*.24+en,Ue.z+V*.055+gn),k.rotation.set(.08-V*.38-Math.cos(ne)*.022*de+Bn,.14-V*.22-ve*1.6+Ut,-.16-V*.28+A)}function j(){te=!1,w=0,P=0,pe=0,ve=0,Oe=0,ne=0,de=0,L=0,V=0,H=!1,ie=!1,K=0,q=0,C.intensity=0,C.visible=!1,T.visible=!1,ee.visible=!1,Ve.opacity=0,E.visible=!1,S.opacity=0,Se.visible=!1,he.rotation.set(0,0,0),Q.emissiveIntensity=0}function ge(){i.remove(e),i.remove(C),i.remove(R);for(const Te of t.geometries)Te.dispose();for(const Te of t.materials)Te.dispose();for(const Te of t.textures)Te.dispose()}return{root:e,flashlightSpot:C,flashlightTarget:R,update:me,triggerSwing:Ie,triggerPulse:X,reset:j,dispose:ge}}const Ks=1.38,Ph=.0022,Lh=.0038,Ih=1.95,Dh=1.4,c1=1.1,u1=.45,h1=3,Uh=.12;function d1(i){if(!i)return!1;const e=i.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||i.isContentEditable}function Nh(i){return typeof i=="boolean"?i?1:0:typeof i=="number"&&Number.isFinite(i)?bt.clamp(i,-1,1):0}function f1(i,e,t,n){e&&i&&!i.parent&&e.add(i),i.rotation.order="YXZ";const s=l1(i),o=new Set,r={forward:null,right:null,sprint:null,crouch:null,jump:!1,yawDelta:0,pitchDelta:0,interact:!1,toggleLight:!1,attack:!1,pulse:!1};let a=!1,l=!1,c=!1,u=!1,h=0,f=!1,m=0,g=0,v=!1,p=-1,d=0,b=0,y=0,_=0,I=!1,T=0,C=0,R=0,M=Ae.PLAYER.EYE_HEIGHT,S=!1,E=0,W=0,k=0,z=null,se=null,Z="title";const ue=new F,Q=new F,_e={x:0,y:0,z:0},be={moveSpeed:0,yawDelta:0,pitchDelta:0};function he(X,me){n&&typeof n.emit=="function"&&n.emit(X,me)}function U(){if(!(!t||typeof t.requestPointerLock!="function"))try{const X=t.requestPointerLock();X&&typeof X.catch=="function"&&X.catch(()=>{})}catch{}}function Fe(){try{document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}catch{}}function ce(){a=!1,l=!1,c=!1,u=!1,h=0,m=0,g=0}function Se(X){X&&X.progression&&X.progression.activeLore&&(X.progression.activeLore=null,he("lore:close"))}function ye(){f=!!(t&&document.pointerLockElement===t),f&&(v=!1,p=-1)}function Ce(){f=!1}function Ve(X){const me=X.code;if(me==="Escape"&&!X.repeat&&z){if(z.progression.activeLore){Se(z),X.preventDefault();return}if(z.screen==="playing"){Fe(),he("game:pause"),X.preventDefault();return}}if(d1(X.target))return;const j=!z||z.screen==="playing",ge=!!(z&&z.progression.activeLore);if(j&&(me==="Space"||me==="ArrowUp"||me==="ArrowDown"||me==="ArrowLeft"||me==="ArrowRight")&&X.preventDefault(),o.add(me),!(X.repeat||!z)){if(ge){(me==="KeyE"||me==="Enter")&&(Se(z),X.preventDefault());return}z.screen==="playing"&&(me==="KeyE"?a=!0:me==="KeyF"?l=!0:me==="KeyQ"?u=!0:me==="Space"?h=Uh:(me==="KeyJ"||me==="Enter"&&(X.target===document.body||X.target===t))&&(c=!0))}}function ee(X){o.delete(X.code)}function ve(X){if(!(!z||z.screen!=="playing"||z.progression.activeLore)&&!(t&&X.target!==t)){if(f){X.button===0&&(c=!0);return}(X.button===0||X.button===2)&&(v=!0,p=X.button,d=X.clientX,b=X.clientY,y=X.clientX,_=X.clientY,I=!1)}}function Oe(X){if(!(!z||z.screen!=="playing"||z.progression.activeLore)){if(f){m-=(X.movementX||0)*Ph,g-=(X.movementY||0)*Ph;return}if(v){const me=X.clientX-d,j=X.clientY-b;d=X.clientX,b=X.clientY,Math.hypot(X.clientX-y,X.clientY-_)>6&&(I=!0),m-=me*Lh,g-=j*Lh}}}function ne(X){if(!v)return;const me=X.button===0&&p===0&&!I;v=!1,p=-1,me&&z&&z.screen==="playing"&&!z.progression.activeLore&&t&&X.target===t&&(c=!0,U())}function de(X){z&&z.screen==="playing"&&X.preventDefault()}function L(){o.clear(),v=!1,p=-1}function V(){document.hidden&&(o.clear(),v=!1,p=-1)}document.addEventListener("pointerlockchange",ye),document.addEventListener("pointerlockerror",Ce),window.addEventListener("keydown",Ve),window.addEventListener("keyup",ee),window.addEventListener("mousemove",Oe),window.addEventListener("mouseup",ne),window.addEventListener("blur",L),document.addEventListener("visibilitychange",V),t&&(t.addEventListener("mousedown",ve),t.addEventListener("contextmenu",de));function P(X,me,j){const ge=Ae.PLAYER.RADIUS,Te=Ae.WORLD_HALF-2;let le=bt.clamp(X,-Te,Te),G=bt.clamp(me,-Te,Te);if(Array.isArray(j))for(let De=0;De<2;De++){for(let Je=0;Je<j.length;Je++){const O=j[Je];if(O){if(O.type==="cylinder"){const we=le-O.x,$=G-O.z,xe=ge+(O.r||0),Pe=we*we+$*$;if(Pe<xe*xe)if(Pe>1e-8){const Ne=Math.sqrt(Pe),Ke=(xe-Ne)/Ne;le+=we*Ke,G+=$*Ke}else le+=xe}else if(O.type==="box"){const we=bt.clamp(le,O.minX,O.maxX),$=bt.clamp(G,O.minZ,O.maxZ),xe=le-we,Pe=G-$,Ne=xe*xe+Pe*Pe;if(Ne<ge*ge)if(Ne>1e-8){const Ke=Math.sqrt(Ne),it=(ge-Ke)/Ke;le+=xe*it,G+=Pe*it}else{const Ke=le-O.minX,it=O.maxX-le,wt=G-O.minZ,at=O.maxZ-G,Ct=Math.min(Ke,it,wt,at);Ct===Ke?le=O.minX-ge:Ct===it?le=O.maxX+ge:Ct===wt?G=O.minZ-ge:G=O.maxZ+ge}}}}le=bt.clamp(le,-Te,Te),G=bt.clamp(G,-Te,Te)}_e.x=le,_e.z=G}function K(X,me){const j=me&&me.interactables;if(!Array.isArray(j)||j.length===0)return null;const ge=X.player,Te=Ae.PLAYER.INTERACT_RANGE,le=Te*Te,G=ue.x,ze=ue.y,De=ue.z;let Je=null,O=-1/0;for(let we=0;we<j.length;we++){const $=j[we];if(!$||$.collected)continue;const xe=$.x-ge.x,Pe=$.y-(ge.y-.35),Ne=$.z-ge.z,Ke=xe*xe+Pe*Pe+Ne*Ne;if(Ke>le)continue;const it=Math.sqrt(Ke),wt=it>1e-4?1/it:0,at=(xe*G+Pe*ze+Ne*De)*wt;if(it>2.1&&at<.22||it<=2.1&&at<-.25)continue;const Ct=at*1.45-it*.42;Ct>O&&(O=Ct,Je=$)}return Je}function q(X,me){const j=Math.cos(me);ue.set(-Math.sin(X)*j,Math.sin(me),-Math.cos(X)*j)}function pe(X,me){const j=X.player,ge=X.inventory,Te=X.combat;Te.swingCooldown=Ae.PLAYER.MELEE_COOLDOWN,Te.isSwinging=!0,Te.swingProgress=0;const le=!!(ge.hasWeapon&&ge.weaponDurability>0);if(s.triggerSwing(le),he("weapon:swing",{hasWeapon:le}),j.noiseLevel=Math.max(j.noiseLevel,le?.78:.48),me&&typeof me.alertNoise=="function"&&(_e.x=j.x,_e.y=j.y,_e.z=j.z,me.alertNoise(_e,le?14:9)),!me||typeof me.handleMeleeHit!="function")return;Q.set(j.x,j.y,j.z),q(T,C);const G=me.handleMeleeHit(Q,ue,Ae.PLAYER.MELEE_RANGE,le);G&&G.hit&&(X.stats.hitsLanded+=1,G.repelled!==!1&&(X.stats.monstersRepelled+=1),le&&!G.parried&&(ge.weaponDurability=Math.max(0,ge.weaponDurability-1)),k=Math.min(.08,k+(G.parried?.048:.026)),he("weapon:hit",{result:G,hasWeapon:le,durability:ge.weaponDurability}),le&&!G.parried&&ge.weaponDurability===0&&he("weapon:broken",{weaponName:ge.weaponName}))}function te(X,me,j){const ge=X.player,Te=X.combat;Te.pulseCooldown=Ae.PULSE_COOLDOWN,Te.pulseActiveTimer=3.5,ge.sanity=Math.max(5,ge.sanity-Ae.PULSE_SANITY_COST),_e.x=ge.x,_e.y=ge.y-.25,_e.z=ge.z,j&&typeof j.revealPulse=="function"&&j.revealPulse(_e,65);let le=null;if(me&&typeof me.getNearestUncollectedShard=="function"){const G=me.getNearestUncollectedShard(ge.x,ge.z);if(G){const ze=typeof me.getHeightAt=="function"?me.getHeightAt(G.x,G.z)+1.4:1.4;le={x:G.x,y:ze,z:G.z,name:G.name,isPortal:!!G.isPortal}}}s.triggerPulse(),he("void:pulse",{origin:{x:ge.x,y:ge.y-.25,z:ge.z},targetPos:le})}function w(X,me){if(X.progression.activeLore){Se(X);return}if(!me||typeof me.consumeInteractable!="function")return;const j=K(X,me);if(!j)return;let ge=!1;const Te=()=>{ge=!0},le=n&&typeof n.on=="function"&&typeof n.off=="function";le&&n.on("item:pickup",Te);let G;try{G=me.consumeInteractable(j.id,X)}finally{le&&n.off("item:pickup",Te)}G&&G.ok&&(j.type==="lore"?!X.progression.activeLore&&j.loreTitle&&(X.progression.activeLore={title:j.loreTitle,body:j.loreBody||""},he("lore:open",X.progression.activeLore)):ge||he("item:pickup",{id:j.id,type:j.type,kind:G.kind||j.type,message:G.message,tone:G.tone||"neutral"}))}function x(X,me){if(!me||typeof me.getNearestUncollectedShard!="function"){X.combat.nearestShardBearing=0;return}const j=me.getNearestUncollectedShard(X.player.x,X.player.z);if(!j){X.combat.nearestShardBearing=0;return}const ge=j.x-X.player.x,Te=j.z-X.player.z,le=-Math.sin(T),G=-Math.cos(T),ze=Math.cos(T),De=-Math.sin(T),Je=ge*le+Te*G,O=ge*ze+Te*De;X.combat.nearestShardBearing=Math.atan2(O,Je)}function D(X){i.position.set(X.x,X.y,X.z),i.rotation.order="YXZ",i.rotation.y=T,i.rotation.x=bt.clamp(C+k,-Ks,Ks)}function H(X,me,j,ge,Te){z=j,ge&&(se=ge);const le=Math.min(Math.max(X||.016,.001),.1),G=j.player,ze=j.inventory,De=j.combat;if(Z==="playing"&&j.screen!=="playing"&&(Fe(),v=!1,p=-1,ce()),Z=j.screen,j.screen==="title"){be.moveSpeed=0,be.yawDelta=0,be.pitchDelta=0,s.update(le,me,j,be);return}if(j.screen!=="playing"){ce(),be.moveSpeed=0,be.yawDelta=0,be.pitchDelta=0,s.update(le,me,j,be);return}if(G.health<=0){G.health=0,j.screen="gameover",Fe(),he("game:gameover",{reason:j.deathReason});return}if(k=Math.max(0,k-le*.24),G.damageFlash=Math.max(0,G.damageFlash-le*1.85),G.staticIntensity=Math.max(0,G.staticIntensity-le*.35),De.swingCooldown>0&&(De.swingCooldown=Math.max(0,De.swingCooldown-le)),De.isSwinging&&(De.swingProgress+=le/Ae.PLAYER.MELEE_COOLDOWN,De.swingProgress>=1&&(De.swingProgress=0,De.isSwinging=!1)),De.pulseCooldown>0&&(De.pulseCooldown=Math.max(0,De.pulseCooldown-le)),De.pulseActiveTimer>0&&(De.pulseActiveTimer=Math.max(0,De.pulseActiveTimer-le)),ze.hasFlashlight&&ze.flashlightOn&&(ze.battery=Math.max(0,ze.battery-c1*le),ze.battery<=0&&(ze.battery=0,ze.flashlightOn=!1,he("flashlight:toggle",{on:!1,battery:0,depleted:!0}))),j.progression.activeLore){r.interact&&(r.interact=!1,Se(j)),j.progression.activePrompt=null,G.vx=0,G.vz=0,G.isSprinting=!1,ce(),D(G),be.moveSpeed=0,be.yawDelta=0,be.pitchDelta=0,s.update(le,me,j,be);return}let Je=m+r.yawDelta,O=g+r.pitchDelta;m=0,g=0,r.yawDelta=0,r.pitchDelta=0,o.has("ArrowLeft")&&(Je+=Ih*le),o.has("ArrowRight")&&(Je-=Ih*le),o.has("ArrowUp")&&(O+=Dh*le),o.has("ArrowDown")&&(O-=Dh*le),T+=Je,C=bt.clamp(C+O,-Ks,Ks),G.yaw=T,G.pitch=C,q(T,C);let we=(o.has("KeyW")?1:0)-(o.has("KeyS")?1:0),$=(o.has("KeyD")?1:0)-(o.has("KeyA")?1:0);r.forward!==null&&(we=r.forward),r.right!==null&&($=r.right);const xe=r.crouch!==null?!!r.crouch:o.has("KeyC")||o.has("ControlLeft")||o.has("ControlRight"),Pe=r.sprint!==null?!!r.sprint:o.has("ShiftLeft")||o.has("ShiftRight");r.jump?(h=Uh,r.jump=!1):h>0&&(h=Math.max(0,h-le));let Ne=Math.hypot(we,$);Ne>1&&(we/=Ne,$/=Ne,Ne=1),G.stamina<=.1?S=!0:G.stamina>=12&&(S=!1);const Ke=Ne>.1&&Pe&&!xe&&!S;if(G.isCrouching=xe,G.isSprinting=Ke,G.isSprinting)G.stamina=Math.max(0,G.stamina-22*le);else{const He=Ne>.1?13:20;G.stamina=Math.min(G.maxStamina,G.stamina+He*le)}const it=G.isCrouching?Ae.PLAYER.CROUCH_HEIGHT:Ae.PLAYER.EYE_HEIGHT;M+=(it-M)*Math.min(1,le*11);const wt=-Math.sin(T),at=-Math.cos(T),Ct=Math.cos(T),Bt=-Math.sin(T),On=G.isCrouching?Ae.PLAYER.CROUCH_SPEED:G.isSprinting?Ae.PLAYER.SPRINT_SPEED:Ae.PLAYER.WALK_SPEED,Qt=(wt*we+Ct*$)*On,on=(at*we+Bt*$)*On,Sn=Ne>.05?G.isGrounded?18:6.5:G.isGrounded?14:2.5,rn=Math.min(1,le*Sn);G.vx+=(Qt-G.vx)*rn,G.vz+=(on-G.vz)*rn;const Tt=G.x,Rn=G.z,zn=G.x+G.vx*le,Wn=G.z+G.vz*le;P(zn,Wn,ge?ge.colliders:null),G.x=_e.x,G.z=_e.z;const ln=Math.hypot(G.x-Tt,G.z-Rn),en=ln/le;j.stats.distanceWalked+=ln;const gn=ge&&typeof ge.getHeightAt=="function"?ge.getHeightAt(G.x,G.z):0;h>0&&G.isGrounded&&(G.vy=Ae.PLAYER.JUMP_SPEED,G.isGrounded=!1,h=0),G.isGrounded?R-gn<=.45?(R=gn,G.vy=0):G.isGrounded=!1:(G.vy-=Ae.PLAYER.GRAVITY*le,R+=G.vy*le,R<=gn&&(R=gn,G.vy=0,G.isGrounded=!0)),G.y=R+M;const Bn=ge&&typeof ge.isInsideCabin=="function"?ge.isInsideCabin(G.x,G.z):!1;if(G.isGrounded&&en>.55){E+=ln;const He=G.isSprinting?2.9:G.isCrouching?1.85:2.25;E>=He&&(E-=He,he("player:footstep",{surface:Bn?"wood":"dirt",sprinting:G.isSprinting}))}const Ut=en<.3?G.isCrouching?.03:.05:G.isCrouching?.16:G.isSprinting?.96:.42;G.noiseLevel+=(Ut-G.noiseLevel)*Math.min(1,le*7),G.isSprinting&&en>4.5?(W-=le,W<=0&&(W=u1,Te&&typeof Te.alertNoise=="function"&&(_e.x=G.x,_e.y=G.y,_e.z=G.z,Te.alertNoise(_e,26)))):W=Math.min(W,.12);const A=j.progression.voidCorruption||0;Bn?G.sanity=Math.min(G.maxSanity,G.sanity+3.2*le):(!ze.flashlightOn||ze.battery<=0)&&(G.sanity=Math.max(5,G.sanity-(.28+A*.45)*le));const J=1-G.health/Math.max(1,G.maxHealth),fe=1-G.sanity/Math.max(1,G.maxSanity),oe=bt.clamp(62+J*36+fe*28+G.staticIntensity*34+(G.isSprinting?22:0)+A*12,60,160);G.heartbeatRate+=(oe-G.heartbeatRate)*Math.min(1,le*2.5),D(G);const Y=l||r.toggleLight,Re=a||r.interact,Me=c||r.attack,Le=u||r.pulse;l=!1,a=!1,c=!1,u=!1,r.toggleLight=!1,r.interact=!1,r.attack=!1,r.pulse=!1,Y&&ze.hasFlashlight&&ze.battery>0&&(ze.flashlightOn=!ze.flashlightOn,he("flashlight:toggle",{on:ze.flashlightOn,battery:ze.battery})),Re&&w(j,ge),Me&&De.swingCooldown<=0&&pe(j,Te),Le&&De.pulseCooldown<=0&&te(j,ge,Te);const Ee=K(j,ge);if(j.progression.activePrompt=Ee?{id:Ee.id,type:Ee.type,label:Ee.label,key:"E"}:null,x(j,ge),j.progression.portalOpen===!0&&Math.hypot(G.x-Ae.PORTAL_POS.x,G.z-Ae.PORTAL_POS.z)<h1){j.screen="victory",Fe(),he("game:victory",{elapsed:j.elapsed,shards:j.progression.shardsCollected});return}D(G),be.moveSpeed=G.isGrounded?en:en*.35,be.yawDelta=Je,be.pitchDelta=O,s.update(le,me,j,be)}function ie(X,me,j=0,ge=0){T=j,C=bt.clamp(ge,-Ks,Ks),k=0;const Te=se&&typeof se.getHeightAt=="function"?se.getHeightAt(X,me):R;R=Te,z&&(z.player.x=X,z.player.z=me,z.player.y=Te+M,z.player.yaw=T,z.player.pitch=C,z.player.vx=0,z.player.vy=0,z.player.vz=0,z.player.isGrounded=!0),i.position.set(X,Te+M,me),i.rotation.order="YXZ",i.rotation.y=T,i.rotation.x=C}function re(X){if(!X||X.clear===!0){r.forward=null,r.right=null,r.sprint=null,r.crouch=null,r.jump=!1,r.yawDelta=0,r.pitchDelta=0,r.interact=!1,r.toggleLight=!1,r.attack=!1,r.pulse=!1;return}"forward"in X&&(r.forward=X.forward===null?null:Nh(X.forward)),"right"in X&&(r.right=X.right===null?null:Nh(X.right)),"sprint"in X&&(r.sprint=X.sprint===null?null:!!X.sprint),"crouch"in X&&(r.crouch=X.crouch===null?null:!!X.crouch),X.jump&&(r.jump=!0),typeof X.yawDelta=="number"&&Number.isFinite(X.yawDelta)&&(r.yawDelta+=X.yawDelta),typeof X.pitchDelta=="number"&&Number.isFinite(X.pitchDelta)&&(r.pitchDelta+=X.pitchDelta),X.interact&&(r.interact=!0),X.toggleLight&&(r.toggleLight=!0),X.attack&&(r.attack=!0),X.pulse&&(r.pulse=!0)}function Ue(X){if(o.clear(),ce(),re({clear:!0}),v=!1,p=-1,S=!1,E=0,W=0,k=0,T=0,C=0,R=se&&typeof se.getHeightAt=="function"?se.getHeightAt(Ae.SPAWN_POS.x,Ae.SPAWN_POS.z):0,M=Ae.PLAYER.EYE_HEIGHT,X){z=X;const me=X.player;me.x=Ae.SPAWN_POS.x,me.z=Ae.SPAWN_POS.z,me.y=R+Ae.PLAYER.EYE_HEIGHT,me.yaw=0,me.pitch=0,me.vx=0,me.vy=0,me.vz=0,me.isGrounded=!0,me.isSprinting=!1,me.isCrouching=!1,me.noiseLevel=0,me.damageFlash=0,me.staticIntensity=0,me.heartbeatRate=62,X.progression.activePrompt=null,X.progression.activeLore=null,D(me)}else i.position.set(Ae.SPAWN_POS.x,R+Ae.PLAYER.EYE_HEIGHT,Ae.SPAWN_POS.z),i.rotation.order="YXZ",i.rotation.y=0,i.rotation.x=0;s.reset()}function Ie(){Fe(),document.removeEventListener("pointerlockchange",ye),document.removeEventListener("pointerlockerror",Ce),window.removeEventListener("keydown",Ve),window.removeEventListener("keyup",ee),window.removeEventListener("mousemove",Oe),window.removeEventListener("mouseup",ne),window.removeEventListener("blur",L),document.removeEventListener("visibilitychange",V),t&&(t.removeEventListener("mousedown",ve),t.removeEventListener("contextmenu",de)),s.dispose()}return{update:H,setPosition:ie,setExternalInput:re,reset:Ue,dispose:Ie}}const Fh=.7;function Un(i,e,t){return i<e?e:i>t?t:i}function Zr(i,e,t){return i+(e-i)*t}function hl(i,e,t){const n=i.sampleRate||44100,s=Math.max(1,Math.floor(n*t)),o=i.createBuffer(1,s,n),r=o.getChannelData(0);if(e==="white")for(let a=0;a<s;a++)r[a]=Math.random()*2-1;else if(e==="pink"){let a=0,l=0,c=0,u=0,h=0,f=0,m=0;for(let g=0;g<s;g++){const v=Math.random()*2-1;a=.99886*a+v*.0555179,l=.99332*l+v*.0750759,c=.969*c+v*.153852,u=.8665*u+v*.3104856,h=.55*h+v*.5329522,f=-.7616*f-v*.016898;const p=(a+l+c+u+h+f+m+v*.5362)*.11;m=v*.115926,r[g]=Un(p,-1,1)}}else{let a=0;for(let l=0;l<s;l++){const c=Math.random()*2-1;a=(a+.02*c)/1.02,r[l]=Un(a*3.2,-1,1)}}return o}function p1(i,e=1.6,t=2.6){const n=i.sampleRate||44100,s=Math.max(1,Math.floor(n*e)),o=i.createBuffer(2,s,n);for(let r=0;r<2;r++){const a=o.getChannelData(r);let l=0;for(let c=0;c<s;c++){const u=c/s,h=Math.pow(1-u,t),f=(Math.random()*2-1)*h;l=l*.58+f*.42,a[c]=l*.65}}return o}function m1(i){let e=null,t=!1,n=!1,s=!1,o=null,r=null,a=null,l=null,c=null,u=null,h=null;const f=[];let m=null,g=null,v=null,p=null,d=null,b=null,y=null,_=null,I=null,T=null,C=null,R=null,M=null,S=.6,E=0,W=0,k=0,z=0;const se=[];function Z(V,P){!i||typeof i.on!="function"||(i.on(V,P),se.push([V,P]))}function ue(){return t&&!n&&e&&e.state!=="closed"}function Q(){return e?e.currentTime:0}function _e(){if(!n)try{if(!e){const D=window.AudioContext||window.webkitAudioContext;if(!D)return;e=new D}if(e.state==="suspended"){const D=e.resume();D&&typeof D.catch=="function"&&D.catch(()=>{})}if(t)return;r=e.createDynamicsCompressor(),r.threshold.value=-14,r.knee.value=18,r.ratio.value=4,r.attack.value=.008,r.release.value=.22,o=e.createGain(),o.gain.value=s?0:Fh,o.connect(r),r.connect(e.destination),a=e.createConvolver(),a.buffer=p1(e,1.7,2.7),l=e.createGain(),l.gain.value=.3,l.connect(a),a.connect(o),c=hl(e,"white",2),u=hl(e,"pink",4),h=hl(e,"brown",4);const V=e.createBufferSource();V.buffer=u,V.loop=!0,m=e.createBiquadFilter(),m.type="bandpass",m.frequency.value=320,m.Q.value=1.65,g=e.createGain(),g.gain.value=.001,V.connect(m),m.connect(g),g.connect(o),V.start(),f.push(V);const P=e.createBufferSource();P.buffer=h,P.loop=!0,v=e.createBiquadFilter(),v.type="lowpass",v.frequency.value=140,p=e.createGain(),p.gain.value=.001,P.connect(v),v.connect(p),p.connect(o),P.start(),f.push(P),_=e.createBiquadFilter(),_.type="lowpass",_.frequency.value=95,_.Q.value=2.1,I=e.createGain(),I.gain.value=0,d=e.createOscillator(),d.type="sawtooth",d.frequency.value=41.2,b=e.createOscillator(),b.type="triangle",b.frequency.value=41.78,y=e.createOscillator(),y.type="sine",y.frequency.value=61.74;const K=e.createGain();K.gain.value=.35;const q=e.createGain();q.gain.value=.45;const pe=e.createGain();pe.gain.value=.25,d.connect(K),b.connect(q),y.connect(pe),K.connect(_),q.connect(_),pe.connect(_),_.connect(I),I.connect(o),d.start(),b.start(),y.start(),f.push(d,b,y);const te=e.createBufferSource();te.buffer=c,te.loop=!0;const w=e.createBiquadFilter();w.type="highpass",w.frequency.value=720,C=e.createBiquadFilter(),C.type="bandpass",C.frequency.value=2350,C.Q.value=.85,T=e.createGain(),T.gain.value=0,te.connect(w),w.connect(C),C.connect(T),T.connect(o),te.start(),f.push(te),R=e.createOscillator(),R.type="sawtooth",R.frequency.value=60;const x=e.createBiquadFilter();x.type="lowpass",x.frequency.value=180,M=e.createGain(),M.gain.value=0,R.connect(x),x.connect(M),M.connect(o),R.start(),f.push(R),t=!0}catch{t=!1}}function be(V){if(s=!!V,!(!ue()||!o))try{const P=Q(),K=s?0:Fh;o.gain.cancelScheduledValues(P),o.gain.setValueAtTime(o.gain.value,P),o.gain.linearRampToValueAtTime(K,P+.14)}catch{}}function he(V){if(ue())try{const P=Q(),K=Un(V,.08,.72),q=e.createOscillator(),pe=e.createGain();q.type="sine",q.frequency.setValueAtTime(72,P),q.frequency.exponentialRampToValueAtTime(34,P+.13),pe.gain.setValueAtTime(1e-4,P),pe.gain.linearRampToValueAtTime(K,P+.015),pe.gain.exponentialRampToValueAtTime(1e-4,P+.19),q.connect(pe),pe.connect(o),q.start(P),q.stop(P+.21);const te=P+.19,w=e.createOscillator(),x=e.createGain();w.type="sine",w.frequency.setValueAtTime(58,te),w.frequency.exponentialRampToValueAtTime(29,te+.11),x.gain.setValueAtTime(1e-4,te),x.gain.linearRampToValueAtTime(K*.68,te+.014),x.gain.exponentialRampToValueAtTime(1e-4,te+.16),w.connect(x),x.connect(o),w.start(te),w.stop(te+.18)}catch{}}function U(V){if(ue())try{const P=Q(),K=V?.surface==="wood",q=!!V?.sprinting,pe=q?.22:.13,te=.88+Math.random()*.24;if(K){const w=e.createOscillator(),x=e.createGain();w.type="triangle",w.frequency.setValueAtTime(118*te,P),w.frequency.exponentialRampToValueAtTime(62*te,P+.09),x.gain.setValueAtTime(1e-4,P),x.gain.linearRampToValueAtTime(pe*1.15,P+.006),x.gain.exponentialRampToValueAtTime(1e-4,P+.12),w.connect(x),x.connect(o),w.start(P),w.stop(P+.14);const D=e.createBufferSource();D.buffer=h;const H=e.createBiquadFilter();H.type="bandpass",H.frequency.value=260*te,H.Q.value=2.6;const ie=e.createGain();ie.gain.setValueAtTime(1e-4,P),ie.gain.linearRampToValueAtTime(pe*.9,P+.005),ie.gain.exponentialRampToValueAtTime(1e-4,P+.075),D.connect(H),H.connect(ie),ie.connect(o),D.start(P,Math.random()*2.5,.09)}else{const w=e.createBufferSource();w.buffer=u;const x=e.createBiquadFilter();x.type="bandpass",x.frequency.setValueAtTime((q?1280:980)*te,P),x.frequency.exponentialRampToValueAtTime(420*te,P+.09),x.Q.value=1.1;const D=e.createGain();D.gain.setValueAtTime(1e-4,P),D.gain.linearRampToValueAtTime(pe*1.05,P+.01),D.gain.exponentialRampToValueAtTime(1e-4,P+.11),w.connect(x),x.connect(D),D.connect(o),w.start(P,Math.random()*2.5,.13);const H=e.createOscillator(),ie=e.createGain();H.type="sine",H.frequency.setValueAtTime(84*te,P),H.frequency.exponentialRampToValueAtTime(42*te,P+.06),ie.gain.setValueAtTime(1e-4,P),ie.gain.linearRampToValueAtTime(pe*.55,P+.007),ie.gain.exponentialRampToValueAtTime(1e-4,P+.08),H.connect(ie),ie.connect(o),H.start(P),H.stop(P+.09)}}catch{}}function Fe(V){if(ue())try{const P=Q(),K=V?.on!==void 0?!!V.on:!0,q=[0,.032],pe=K?[2400,3450]:[2950,2100];for(let te=0;te<2;te++){const w=P+q[te],x=e.createBufferSource();x.buffer=c;const D=e.createBiquadFilter();D.type="bandpass",D.frequency.value=pe[te],D.Q.value=3.2;const H=e.createGain(),ie=te===0?.18:.24;H.gain.setValueAtTime(1e-4,w),H.gain.linearRampToValueAtTime(ie,w+.002),H.gain.exponentialRampToValueAtTime(1e-4,w+.024),x.connect(D),D.connect(H),H.connect(o),x.start(w,Math.random()*1.2,.03)}}catch{}}function ce(){if(ue())try{const V=Q(),P=e.createBufferSource();P.buffer=u;const K=e.createBiquadFilter();K.type="bandpass",K.frequency.setValueAtTime(1150,V),K.frequency.exponentialRampToValueAtTime(270,V+.2),K.Q.value=1.85;const q=e.createGain();q.gain.setValueAtTime(1e-4,V),q.gain.linearRampToValueAtTime(.28,V+.045),q.gain.exponentialRampToValueAtTime(1e-4,V+.23),P.connect(K),K.connect(q),q.connect(o),P.start(V,Math.random()*2,.26)}catch{}}function Se(V){if(ue())try{const P=Q(),K=!!(V?.parried||V?.result?.parried),q=e.createBufferSource();q.buffer=c;const pe=e.createBiquadFilter();pe.type="lowpass",pe.frequency.setValueAtTime(K?3200:1850,P),pe.frequency.exponentialRampToValueAtTime(320,P+.22);const te=e.createGain();te.gain.setValueAtTime(1e-4,P),te.gain.linearRampToValueAtTime(K?.36:.32,P+.008),te.gain.exponentialRampToValueAtTime(1e-4,P+.24),q.connect(pe),pe.connect(te),te.connect(o),q.start(P,Math.random(),.26);const w=e.createOscillator(),x=e.createGain();w.type="sine",w.frequency.setValueAtTime(K?145:120,P),w.frequency.exponentialRampToValueAtTime(34,P+.2),x.gain.setValueAtTime(1e-4,P),x.gain.linearRampToValueAtTime(.42,P+.006),x.gain.exponentialRampToValueAtTime(1e-4,P+.24),w.connect(x),x.connect(o),w.start(P),w.stop(P+.26);const D=e.createOscillator(),H=e.createGain(),ie=e.createBiquadFilter();if(D.type="sawtooth",D.frequency.setValueAtTime(520,P+.02),D.frequency.exponentialRampToValueAtTime(K?1320:940,P+.09),D.frequency.exponentialRampToValueAtTime(280,P+.38),ie.type="bandpass",ie.frequency.setValueAtTime(980,P+.02),ie.Q.value=3.5,H.gain.setValueAtTime(1e-4,P+.01),H.gain.linearRampToValueAtTime(.16,P+.05),H.gain.exponentialRampToValueAtTime(1e-4,P+.42),D.connect(ie),ie.connect(H),H.connect(o),H.connect(l),D.start(P+.01),D.stop(P+.45),K){const re=[1180,1785,2610];for(let Ue=0;Ue<re.length;Ue++){const Ie=e.createOscillator(),X=e.createGain();Ie.type=Ue===0?"triangle":"sine",Ie.frequency.setValueAtTime(re[Ue],P),Ie.frequency.exponentialRampToValueAtTime(re[Ue]*.96,P+.72),X.gain.setValueAtTime(1e-4,P),X.gain.linearRampToValueAtTime(.16/(Ue+1),P+.004),X.gain.exponentialRampToValueAtTime(1e-4,P+.72-Ue*.14),Ie.connect(X),X.connect(o),X.connect(l),Ie.start(P),Ie.stop(P+.76)}}}catch{}}function ye(){if(ue())try{const V=Q(),P=e.createBufferSource();P.buffer=c;const K=e.createBiquadFilter();K.type="highpass",K.frequency.value=1100;const q=e.createGain();q.gain.setValueAtTime(1e-4,V),q.gain.linearRampToValueAtTime(.32,V+.005),q.gain.exponentialRampToValueAtTime(1e-4,V+.34),P.connect(K),K.connect(q),q.connect(o),P.start(V,Math.random()*.8,.36);const pe=[1640,2190,2780,3420,4120,920];for(let te=0;te<pe.length;te++){const w=te*.032+Math.random()*.015,x=V+w,D=te===5?1.15:.45+Math.random()*.25,H=e.createOscillator(),ie=e.createGain();H.type=te===5?"triangle":"sine",H.frequency.setValueAtTime(pe[te],x),H.frequency.exponentialRampToValueAtTime(pe[te]*.88,x+D),ie.gain.setValueAtTime(1e-4,x),ie.gain.linearRampToValueAtTime(te===5?.22:.11,x+.004),ie.gain.exponentialRampToValueAtTime(1e-4,x+D),H.connect(ie),ie.connect(o),ie.connect(l),H.start(x),H.stop(x+D+.04)}}catch{}}function Ce(V){if(ue())try{const P=Q(),K=V?.kind||V?.type||"",q=V?.id||"",pe=K==="shard"||K==="artifact"||String(q).startsWith("shard_"),te=K==="whetstone"||String(q).includes("whetstone");if(pe){const w=[293.66,440,523.25,659.25,880];for(let H=0;H<w.length;H++){const ie=P+H*.045,re=e.createOscillator(),Ue=e.createGain();re.type=H===0?"triangle":"sine",re.frequency.setValueAtTime(w[H],ie),re.frequency.exponentialRampToValueAtTime(w[H]*1.006,ie+1.85);const Ie=H<2?.14:.09;Ue.gain.setValueAtTime(1e-4,ie),Ue.gain.linearRampToValueAtTime(Ie,ie+.06),Ue.gain.exponentialRampToValueAtTime(1e-4,ie+1.95),re.connect(Ue),Ue.connect(o),Ue.connect(l),re.start(ie),re.stop(ie+2.02)}const x=e.createOscillator(),D=e.createGain();x.type="sine",x.frequency.setValueAtTime(146.83,P),x.frequency.exponentialRampToValueAtTime(73.42,P+1.3),D.gain.setValueAtTime(1e-4,P),D.gain.linearRampToValueAtTime(.22,P+.09),D.gain.exponentialRampToValueAtTime(1e-4,P+1.4),x.connect(D),D.connect(o),x.start(P),x.stop(P+1.46)}else if(te){const w=e.createBufferSource();w.buffer=u;const x=e.createBiquadFilter();x.type="bandpass",x.frequency.setValueAtTime(1400,P),x.frequency.exponentialRampToValueAtTime(3400,P+.22),x.Q.value=4.2;const D=e.createGain();D.gain.setValueAtTime(1e-4,P),D.gain.linearRampToValueAtTime(.18,P+.03),D.gain.exponentialRampToValueAtTime(1e-4,P+.28),w.connect(x),x.connect(D),D.connect(o),w.start(P,Math.random()*2,.3);const H=e.createOscillator(),ie=e.createGain();H.type="triangle",H.frequency.setValueAtTime(587.33,P+.14),H.frequency.setValueAtTime(880,P+.24),ie.gain.setValueAtTime(1e-4,P+.14),ie.gain.linearRampToValueAtTime(.14,P+.16),ie.gain.exponentialRampToValueAtTime(1e-4,P+.85),H.connect(ie),ie.connect(o),ie.connect(l),H.start(P+.14),H.stop(P+.9)}else{const w=[440,659.25];for(let x=0;x<w.length;x++){const D=P+x*.07,H=e.createOscillator(),ie=e.createGain();H.type="sine",H.frequency.setValueAtTime(w[x],D),ie.gain.setValueAtTime(1e-4,D),ie.gain.linearRampToValueAtTime(x===0?.14:.11,D+.015),ie.gain.exponentialRampToValueAtTime(1e-4,D+.72),H.connect(ie),ie.connect(o),ie.connect(l),H.start(D),H.stop(D+.76)}}}catch{}}function Ve(){if(ue())try{const V=Q(),P=e.createOscillator(),K=e.createGain();P.type="sine",P.frequency.setValueAtTime(760,V),P.frequency.exponentialRampToValueAtTime(320,V+.65),P.frequency.exponentialRampToValueAtTime(140,V+1.8),K.gain.setValueAtTime(1e-4,V),K.gain.linearRampToValueAtTime(.24,V+.025),K.gain.exponentialRampToValueAtTime(1e-4,V+1.9),P.connect(K),K.connect(o),K.connect(l),P.start(V),P.stop(V+1.95);const q=e.createOscillator(),pe=e.createGain();q.type="triangle",q.frequency.setValueAtTime(165,V),q.frequency.exponentialRampToValueAtTime(48,V+1.35),pe.gain.setValueAtTime(1e-4,V),pe.gain.linearRampToValueAtTime(.32,V+.03),pe.gain.exponentialRampToValueAtTime(1e-4,V+1.45),q.connect(pe),pe.connect(o),q.start(V),q.stop(V+1.5);const te=e.createOscillator(),w=e.createGain();te.type="sine",te.frequency.setValueAtTime(1046.5,V+.36),te.frequency.exponentialRampToValueAtTime(784,V+1.5),w.gain.setValueAtTime(1e-4,V+.36),w.gain.linearRampToValueAtTime(.075,V+.41),w.gain.exponentialRampToValueAtTime(1e-4,V+1.65),te.connect(w),w.connect(l),te.start(V+.36),te.stop(V+1.7)}catch{}}function ee(){if(ue())try{const V=Q(),P=e.createBiquadFilter();P.type="lowpass",P.frequency.setValueAtTime(140,V),P.frequency.exponentialRampToValueAtTime(760,V+.8),P.frequency.exponentialRampToValueAtTime(150,V+3.2);const K=e.createGain();K.gain.setValueAtTime(1e-4,V),K.gain.linearRampToValueAtTime(.24,V+.55),K.gain.exponentialRampToValueAtTime(1e-4,V+3.4),P.connect(K),K.connect(o),K.connect(l);const q=[65.41,98,130.81];for(let te=0;te<q.length;te++){const w=e.createOscillator();w.type="sawtooth",w.frequency.setValueAtTime(q[te]*.995,V),w.frequency.linearRampToValueAtTime(q[te],V+.7),w.connect(P),w.start(V),w.stop(V+3.5)}const pe=[98,196,233.08,293.66,392];for(let te=0;te<pe.length;te++){const w=e.createOscillator(),x=e.createGain();w.type="sine",w.frequency.setValueAtTime(pe[te],V),x.gain.setValueAtTime(1e-4,V),x.gain.linearRampToValueAtTime(.18/(te*.5+1),V+.015),x.gain.exponentialRampToValueAtTime(1e-4,V+3.6-te*.35),w.connect(x),x.connect(o),x.connect(l),w.start(V),w.stop(V+3.8)}}catch{}}function ve(){if(ue())try{const V=Q(),P=e.createBiquadFilter();P.type="bandpass",P.frequency.setValueAtTime(340,V),P.frequency.exponentialRampToValueAtTime(1250,V+2.4),P.frequency.exponentialRampToValueAtTime(680,V+4.3),P.Q.value=2.6;const K=e.createGain();K.gain.setValueAtTime(1e-4,V),K.gain.linearRampToValueAtTime(.28,V+1.8),K.gain.exponentialRampToValueAtTime(1e-4,V+4.4),P.connect(K),K.connect(o),K.connect(l);const q=[146.83,220,293.66,349.23,440,523.25];for(let x=0;x<q.length;x++){const D=e.createOscillator();D.type=x%2===0?"sawtooth":"triangle";const H=(x-2.5)*4.5;D.frequency.setValueAtTime(q[x]*.96,V),D.frequency.exponentialRampToValueAtTime(q[x],V+2),D.detune.value=H,D.connect(P),D.start(V),D.stop(V+4.5)}const pe=e.createBufferSource();pe.buffer=h;const te=e.createBiquadFilter();te.type="lowpass",te.frequency.setValueAtTime(65,V),te.frequency.exponentialRampToValueAtTime(220,V+2),te.frequency.exponentialRampToValueAtTime(80,V+4.2);const w=e.createGain();w.gain.setValueAtTime(1e-4,V),w.gain.linearRampToValueAtTime(.45,V+.9),w.gain.exponentialRampToValueAtTime(1e-4,V+4.4),pe.connect(te),te.connect(w),w.connect(o),pe.start(V,0,4.45)}catch{}}function Oe(){if(ue())try{const V=Q(),P=e.createBufferSource();P.buffer=c;const K=e.createBiquadFilter();K.type="lowpass",K.frequency.setValueAtTime(2400,V),K.frequency.exponentialRampToValueAtTime(210,V+.28);const q=e.createGain();q.gain.setValueAtTime(1e-4,V),q.gain.linearRampToValueAtTime(.42,V+.008),q.gain.exponentialRampToValueAtTime(1e-4,V+.3),P.connect(K),K.connect(q),q.connect(o),P.start(V,Math.random()*.8,.32);const pe=e.createOscillator(),te=e.createGain();pe.type="sine",pe.frequency.setValueAtTime(118,V),pe.frequency.exponentialRampToValueAtTime(26,V+.28),te.gain.setValueAtTime(1e-4,V),te.gain.linearRampToValueAtTime(.55,V+.007),te.gain.exponentialRampToValueAtTime(1e-4,V+.34),pe.connect(te),te.connect(o),pe.start(V),pe.stop(V+.36);const w=e.createOscillator(),x=e.createGain();w.type="sine",w.frequency.setValueAtTime(2950,V),x.gain.setValueAtTime(1e-4,V),x.gain.linearRampToValueAtTime(.045,V+.04),x.gain.exponentialRampToValueAtTime(1e-4,V+.72),w.connect(x),x.connect(o),w.start(V),w.stop(V+.75)}catch{}}function ne(V){if(ue())try{const P=Q(),K=V?[0,.08]:[0,.055];for(let q=0;q<K.length;q++){const pe=P+K[q],te=e.createBufferSource();te.buffer=u;const w=e.createBiquadFilter();w.type="bandpass",w.frequency.setValueAtTime(V?1850+q*500:2100-q*450,pe),w.Q.value=1.4;const x=e.createGain();x.gain.setValueAtTime(1e-4,pe),x.gain.linearRampToValueAtTime(q===0?.14:.09,pe+.018),x.gain.exponentialRampToValueAtTime(1e-4,pe+.14),te.connect(w),w.connect(x),x.connect(o),te.start(pe,Math.random()*2.5,.16)}}catch{}}Z("player:footstep",U),Z("flashlight:toggle",Fe),Z("weapon:swing",ce),Z("weapon:hit",Se),Z("weapon:broken",ye),Z("item:pickup",Ce),Z("void:pulse",Ve),Z("void:phase",ee),Z("portal:opened",ve),Z("player:damage",Oe),Z("lore:open",()=>ne(!0)),Z("lore:close",()=>ne(!1));function de(V,P,K){if(!(!ue()||!K))try{const q=Un(V||.016,.001,.1),pe=P||0,te=K.screen||"title",w=te==="playing",x=Un(K.progression?.voidCorruption??0,0,1),D=!!K.progression?.portalOpen,H=w?Un(K.player?.staticIntensity??0,0,1):0,ie=Un((K.player?.health??100)/Math.max(1,K.player?.maxHealth??100),0,1),re=Un((K.player?.sanity??100)/Math.max(1,K.player?.maxSanity??100),0,1),Ue=Un(K.player?.heartbeatRate??62,42,185),Ie=1-Math.exp(-q*4),X=.5+.5*Math.sin(pe*.23)*Math.sin(pe*.09+1.2),me=.5+.5*Math.sin(pe*.61+.7),j=te==="paused"?.35:te==="title"?.65:1,ge=(.08+X*.09+x*.07)*j;if(E=Zr(E,ge,Ie),g&&m&&p&&v){const we=Q();g.gain.setValueAtTime(E,we),m.frequency.setValueAtTime(240+X*220+me*110+x*160,we),p.gain.setValueAtTime(E*(.95+x*.5),we),v.frequency.setValueAtTime(115+x*85+X*35,we)}const Te=Math.pow(x,1.15),le=D?.14:0,G=te==="paused"?.3:te==="title"?.25:1,ze=Un((.02+Te*.28+le)*G,0,.38);if(W=Zr(W,ze,Ie*.75),I&&_&&d&&b){const we=Q();I.gain.setValueAtTime(W,we),_.frequency.setValueAtTime(80+x*175+(D?65:0)+Math.sin(pe*.31)*18,we),b.frequency.setValueAtTime(41.6+x*.75+Math.sin(pe*.17)*.18,we)}const De=.78+.22*Math.sin(pe*27.3)*Math.sin(pe*11.7),Je=H*.16*De;k=Zr(k,Je,1-Math.exp(-q*10));const O=H>.04?H*.055:0;if(z=Zr(z,O,1-Math.exp(-q*7)),T&&C&&M){const we=Q();T.gain.setValueAtTime(k,we),C.frequency.setValueAtTime(1950+Math.sin(pe*8.4)*550,we),M.gain.setValueAtTime(z,we)}if(w){const we=Un((.78-ie)/.78,0,1),$=Un((.78-re)/.78,0,1),xe=Un((Ue-68)/85,0,1),Pe=Math.max(we,$*.9,xe,H*.8),Ne=60/Ue;S-=q,S<=0&&(S=Ne,Pe>.08&&he(.1+Pe*.45))}else S=.5}catch{}}function L(){if(!n){n=!0,t=!1;for(let V=0;V<se.length;V++){const[P,K]=se[V];i&&typeof i.off=="function"&&i.off(P,K)}se.length=0;for(let V=0;V<f.length;V++)try{f[V].stop(),f[V].disconnect()}catch{}if(f.length=0,e){try{const V=e.close();V&&typeof V.catch=="function"&&V.catch(()=>{})}catch{}e=null}}}return{init:_e,update:de,setMuted:be,dispose:L}}function ui(i,e,t){return i<e?e:i>t?t:i}const Vo=380,Js=18,ti=48,Oh=58,g1=20;function v1(i,e,t){const n=e&&typeof e.fov=="number"?e.fov:72,s=new F,o=new F,r=new F,a=new F,l=new F,c=new F,u=new F;let h=0,f=0,m=n,g=!1,v=!1,p=0;const d=3.2;let b=!1,y=0;const _=3.6;let I=!1;const T=new Float32Array(Vo*3),C=new Float32Array(Vo*3),R=new Float32Array(Vo);for(let x=0;x<Vo;x++){const D=x*3;T[D+0]=Math.random(),T[D+1]=Math.random(),T[D+2]=Math.random(),C[D+0]=Math.random(),C[D+1]=Math.random(),C[D+2]=x/Vo,R[x]=.55+Math.random()*1.15}const M=new Dt;M.setAttribute("position",new ot(T,3)),M.setAttribute("aSeed",new ot(C,3)),M.setAttribute("aScale",new ot(R,1));const S=new Vt({transparent:!0,depthWrite:!1,blending:En,uniforms:{uTime:{value:0},uPlayerPos:{value:new F(0,1.72,32)},uCorruption:{value:0},uDensity:{value:1},uPixelRatio:{value:1}},vertexShader:`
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

        vec3 box = vec3(${Oh.toFixed(1)}, ${g1.toFixed(1)}, ${Oh.toFixed(1)});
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
        float sizeCalm = mix(34.0, 145.0, isWisp) * aScale;
        float sizeEmber = mix(28.0, 70.0, isWisp) * aScale;
        float baseSize = mix(sizeCalm, sizeEmber, riseFactor);

        gl_PointSize = clamp((baseSize * uPixelRatio) / max(1.0, dist * 0.65), 2.0, 96.0);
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
    `}),E=new ta(M,S);E.frustumCulled=!1,E.renderOrder=4,i.add(E);const W=new ki(2,2,1,1);W.rotateX(-Math.PI/2);const k=new Vt({transparent:!0,depthWrite:!1,depthTest:!1,side:qt,blending:En,uniforms:{uProgress:{value:0},uCorruption:{value:0},uFade:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uProgress;
      uniform float uCorruption;
      uniform float uFade;
      varying vec2 vUv;

      void main() {
        float dist = length(vUv);
        if (dist > 1.0) discard;

        // Leading razor ring + two subtle harmonic sonar echoes
        float lead = exp(-pow((dist - uProgress) * 30.0, 2.0));
        float echo1 = exp(-pow((dist - (uProgress - 0.12)) * 22.0, 2.0)) * 0.45 * step(0.12, uProgress);
        float echo2 = exp(-pow((dist - (uProgress - 0.24)) * 18.0, 2.0)) * 0.22 * step(0.24, uProgress);
        float wash = smoothstep(uProgress - 0.16, uProgress, dist) * (1.0 - step(uProgress, dist)) * 0.12;

        float intensity = (lead + echo1 + echo2 + wash) * uFade;
        if (intensity < 0.005) discard;

        vec3 silver = vec3(0.72, 0.85, 1.0);
        vec3 amber = vec3(0.95, 0.68, 0.30);
        vec3 col = mix(silver, amber, uCorruption * 0.65);

        gl_FragColor = vec4(col, clamp(intensity, 0.0, 0.82));
      }
    `}),z=new nt(W,k);z.visible=!1,z.frustumCulled=!1,z.renderOrder=8,i.add(z);const se=new Float32Array(Js*3),Z=new Float32Array(Js),ue=new Float32Array(Js);for(let x=0;x<Js;x++){const D=1-x/(Js-1);Z[x]=x===0?44:12+D*22,ue[x]=x===0?1:Math.pow(D,1.55)*.72}const Q=new Dt;Q.setAttribute("position",new ot(se,3)),Q.setAttribute("aSize",new ot(Z,1)),Q.setAttribute("aAlpha",new ot(ue,1));const _e=new Vt({transparent:!0,depthWrite:!1,depthTest:!1,blending:En,uniforms:{uGlobalAlpha:{value:0},uPixelRatio:{value:1},uColor:{value:new We(10406143)},uTipColor:{value:new We(15911033)}},vertexShader:`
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
    `}),be=new ta(Q,_e);be.visible=!1,be.frustumCulled=!1,be.renderOrder=9,i.add(be);const he=new Float32Array(ti*3),U=new Float32Array(ti*3),Fe=new Float32Array(ti*3),ce=new Float32Array(ti),Se=new Float32Array(ti),ye=new Float32Array(ti),Ce=new Float32Array(ti);let Ve=0,ee=0;const ve=new Dt;ve.setAttribute("position",new ot(he,3)),ve.setAttribute("aColor",new ot(Fe,3)),ve.setAttribute("aSize",new ot(ye,1)),ve.setAttribute("aAlpha",new ot(Ce,1));const Oe=new Vt({transparent:!0,depthWrite:!1,blending:En,uniforms:{uPixelRatio:{value:1}},vertexShader:`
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
    `}),ne=new ta(ve,Oe);ne.visible=!1,ne.frustumCulled=!1,ne.renderOrder=7,i.add(ne);function de(x,D,H,ie,re,Ue,Ie,X,me,j,ge,Te,le){for(let G=0;G<ie;G++){const ze=Ve;Ve=(Ve+1)%ti;const De=ze*3;he[De+0]=x+(Math.random()-.5)*.25,he[De+1]=D+(Math.random()-.5)*.25,he[De+2]=H+(Math.random()-.5)*.25;const Je=Math.random()*Math.PI*2,O=.15+Math.random()*.85,we=ge*(.45+Math.random()*.75);U[De+0]=Math.cos(Je)*we,U[De+1]=O*we,U[De+2]=Math.sin(Je)*we;const $=Math.random();Fe[De+0]=re+(X-re)*$,Fe[De+1]=Ue+(me-Ue)*$,Fe[De+2]=Ie+(j-Ie)*$;const xe=le*(.65+Math.random()*.65);ce[ze]=xe,Se[ze]=xe,ye[ze]=Te*(.7+Math.random()*.7),Ce[ze]=1}ee=Math.min(ti,ee+ie),ne.visible=!0,ve.attributes.position.needsUpdate=!0,ve.attributes.aColor.needsUpdate=!0,ve.attributes.aSize.needsUpdate=!0,ve.attributes.aAlpha.needsUpdate=!0}function L(x){h=ui(h+(x||0),0,1)}function V(x,D){const H=x&&typeof x.x=="number"?x.x:e.position.x,ie=x&&typeof x.y=="number"?x.y:e.position.y-1,re=x&&typeof x.z=="number"?x.z:e.position.z;if(s.set(H,ie,re),z.position.set(H,ie+.35,re),z.scale.set(1,1,1),z.visible=!0,v=!0,p=0,D&&typeof D.x=="number"&&typeof D.z=="number"){c.set(H,ie+1.15,re);const Ue=D.x,Ie=D.z,X=typeof D.y=="number"?D.y+1.2:ie+1.2;a.set(Ue-H,X-c.y,Ie-re);const me=a.length(),j=Math.min(me,34);me>.5&&a.multiplyScalar(j/me),o.copy(c).add(a),l.copy(c).lerp(o,.5),l.y+=3+Math.min(4,j*.08),I=!0,b=!0,y=0,be.visible=!0}else I=!1,b=!1,be.visible=!1}function P(x,D){const H=1-x;D.x=H*H*c.x+2*H*x*l.x+x*x*o.x,D.y=H*H*c.y+2*H*x*l.y+x*x*o.y,D.z=H*H*c.z+2*H*x*l.z+x*x*o.z}const K=[];function q(x,D){!t||typeof t.on!="function"||(t.on(x,D),K.push([x,D]))}q("void:pulse",x=>{V(x?.origin,x?.targetPos),L(.28)}),q("weapon:hit",x=>{const D=x?.result||x,H=!!D?.parried,ie=D?.point;let re,Ue,Ie;ie&&typeof ie.x=="number"?(re=ie.x,Ue=typeof ie.y=="number"?ie.y:e.position.y,Ie=ie.z):(e.getWorldPosition(u),e.getWorldDirection(r),re=u.x+r.x*1.9,Ue=u.y+r.y*1.9,Ie=u.z+r.z*1.9),H?(de(re,Ue,Ie,24,1,.88,.45,1,.98,.85,6.2,26,.52),L(.46)):(de(re,Ue,Ie,16,.95,.36,.16,.72,.12,.12,4.8,20,.42),L(.32))}),q("weapon:broken",()=>{e.getWorldPosition(u),e.getWorldDirection(r),de(u.x+r.x*.95,u.y+r.y*.95-.15,u.z+r.z*.95,26,.82,.86,.92,.95,.42,.18,4.2,24,.72),L(.65)}),q("player:damage",()=>{e.getWorldPosition(u),e.getWorldDirection(r),de(u.x+r.x*.7,u.y+r.y*.7,u.z+r.z*.7,14,.78,.12,.12,.45,.04,.04,2.6,28,.42),L(.75)}),q("portal:opened",x=>{const D=typeof x?.x=="number"?x.x:0,H=typeof x?.z=="number"?x.z:-24;de(D,3.2,H,38,1,.74,.28,.82,.22,.18,9.5,42,1.35),L(.55)}),q("void:phase",x=>{const D=x?.index??0;L(.22+D*.07)});function pe(x,D,H,ie){const re=ui(x||.016,.001,.05),Ue=D||0,Ie=ui(H?.progression?.voidCorruption??0,0,1),X=typeof window<"u"?Math.min(window.devicePixelRatio||1,1.75):1;let me=1;if(H?.quality==="medium"?me=.65:H?.quality==="low"&&(me=.35),S.uniforms.uTime.value=Ue,S.uniforms.uCorruption.value=Ie,S.uniforms.uDensity.value=me,S.uniforms.uPixelRatio.value=X,ie?S.uniforms.uPlayerPos.value.set(ie.x,typeof ie.y=="number"?ie.y:1.72,ie.z):e&&S.uniforms.uPlayerPos.value.copy(e.position),v){p+=re;const le=ui(p/d,0,1),G=1.5+Math.pow(le,.72)*72;z.scale.set(G,1,G),k.uniforms.uProgress.value=ui(le*1.15,0,1),k.uniforms.uCorruption.value=Ie,k.uniforms.uFade.value=le<.12?le/.12:Math.pow(1-(le-.12)/.88,1.45),p>=d&&(v=!1,z.visible=!1)}if(b&&I){y+=re;const le=ui(y/_,0,1),G=ui(Math.pow(le/.72,.82),0,1),ze=Q.attributes.position;for(let Je=0;Je<Js;Je++){const O=Je*.028,we=ui(G-O,0,1);P(we,a);const $=Math.sin(Ue*7.5-Je*.55)*.16*(1-le*.4),xe=Math.cos(Ue*5.2-Je*.4)*.14,Pe=Je*3;se[Pe+0]=a.x+$,se[Pe+1]=a.y+xe+(le>.72?Math.sin((le-.72)*14)*.25:0),se[Pe+2]=a.z-$*.6}ze.needsUpdate=!0;const De=le<.1?le/.1:le>.76?1-(le-.76)/.24:1;_e.uniforms.uGlobalAlpha.value=ui(De,0,1),_e.uniforms.uPixelRatio.value=X,H?.progression?.portalOpen?(_e.uniforms.uColor.value.setHex(15244349),_e.uniforms.uTipColor.value.setHex(16773314)):(_e.uniforms.uColor.value.setHex(10406143),_e.uniforms.uTipColor.value.setHex(15911033)),y>=_&&(b=!1,be.visible=!1)}if(ee>0){Oe.uniforms.uPixelRatio.value=X;let le=0;const G=Math.exp(-re*2.8);for(let ze=0;ze<ti;ze++){if(ce[ze]<=0){Ce[ze]=0;continue}if(ce[ze]-=re,ce[ze]<=0){ce[ze]=0,Ce[ze]=0;continue}le++;const De=ze*3;U[De+0]*=G,U[De+1]=U[De+1]*G-6.8*re,U[De+2]*=G,he[De+0]+=U[De+0]*re,he[De+1]+=U[De+1]*re,he[De+2]+=U[De+2]*re,Ce[ze]=ui(ce[ze]/Math.max(.05,Se[ze]),0,1)}ee=le,ve.attributes.position.needsUpdate=!0,ve.attributes.aAlpha.needsUpdate=!0,le===0&&(ne.visible=!1)}const j=!H||H.screen==="playing";h>0&&(h=Math.max(0,h-re*1.65));const ge=h*h,Te=j?ge*5.2+(v&&p<.8?Math.sin(p/.8*Math.PI)*2.6:0):0;if(f+=(Te-f)*Math.min(1,re*14),e){const le=n+f;Math.abs(le-m)>.02?(e.fov=le,m=le,typeof e.updateProjectionMatrix=="function"&&e.updateProjectionMatrix()):Math.abs(f)<=.02&&m!==n&&(e.fov=n,m=n,typeof e.updateProjectionMatrix=="function"&&e.updateProjectionMatrix()),j&&ge>.001?(e.rotation.z=Math.sin(Ue*47)*ge*.028,g=!0):g&&(e.rotation.z=0,g=!1)}}function te(){h=0,f=0,v=!1,p=0,z.visible=!1,b=!1,y=0,I=!1,be.visible=!1;for(let x=0;x<ti;x++)ce[x]=0,Ce[x]=0;ee=0,ne.visible=!1,ve.attributes.aAlpha.needsUpdate=!0,S.uniforms.uCorruption.value=0,k.uniforms.uCorruption.value=0,e&&(e.fov=n,m=n,typeof e.updateProjectionMatrix=="function"&&e.updateProjectionMatrix(),e.rotation.z=0,g=!1)}function w(){for(let x=0;x<K.length;x++){const[D,H]=K[x];t&&typeof t.off=="function"&&t.off(D,H)}K.length=0,i.remove(E),i.remove(z),i.remove(be),i.remove(ne),M.dispose(),S.dispose(),W.dispose(),k.dispose(),Q.dispose(),_e.dispose(),ve.dispose(),Oe.dispose()}return{update:pe,triggerPulseWave:V,addTrauma:L,reset:te,dispose:w}}const x1=4,_1=3.6,y1=.36,M1=108,S1=1,zh=`
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z"></path>
    <path d="M16.5 8.5a5 5 0 0 1 0 7"></path>
    <path d="M19 6a8.5 8.5 0 0 1 0 12"></path>
  </svg>
`,b1=`
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z"></path>
    <line x1="17" y1="9" x2="21.5" y2="15"></line>
    <line x1="21.5" y1="9" x2="17" y2="15"></line>
  </svg>
`,Bh=`
  <svg class="hud-stealth__icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 12c2.8 3.2 5.8 4.8 9 4.8s6.2-1.6 9-4.8"></path>
    <line x1="12" y1="16.8" x2="12" y2="19"></line>
    <line x1="7.2" y1="15.7" x2="6" y2="17.6"></line>
    <line x1="16.8" y1="15.7" x2="18" y2="17.6"></line>
  </svg>
`,dl=`
  <svg class="hud-stealth__icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2.5 12.2C5.2 9.4 8.4 8 12 8s6.8 1.4 9.5 4.2c-2.7 2.8-5.9 4.2-9.5 4.2s-6.8-1.4-9.5-4.2z"></path>
    <circle cx="12" cy="12.2" r="2"></circle>
    <line x1="3" y1="10.2" x2="21" y2="10.2"></line>
  </svg>
`,w1=`
  <svg class="hud-stealth__icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2 12c2.9-4 6.2-6 10-6s7.1 2 10 6c-2.9 4-6.2 6-10 6s-7.1-2-10-6z"></path>
    <circle cx="12" cy="12" r="2.7"></circle>
  </svg>
`,T1="Ao atravessar o arco, a lua fendeu-se em silêncio e o vento extinguiu-se. Aquela floresta jamais pertenceu à Terra — era apenas a fenda esquecida entre o Céu, a Terra, o Purgatório e o Inferno. Em algum lugar além do nevoeiro, os ecos ainda pronunciam o seu nome.",A1="As sombras reclamaram sua consciência antes que a fenda pudesse se abrir.";function E1(i){let e=i;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function hi(i){return Number.isFinite(i)?i<0?0:i>1?1:i:0}function kh(i){const e=Math.max(0,Math.floor(i||0)),t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function C1(i){return i?typeof i=="string"?i.trim():typeof i=="object"&&typeof i.label=="string"?i.label.trim():"":""}function R1(i){if(!i)return"neutral";const e=String(i).toLowerCase();return e==="amber"||e==="shard"||e==="portal"||e==="gold"?"amber":e==="danger"||e==="crimson"||e==="error"||e==="warning"?"danger":e==="lore"||e==="info"?"info":"neutral"}function Vh(i=!1){return[["WASD","Mover"],["Mouse","Olhar"],["Shift","Correr"],["C / Ctrl","Agachar"],["E","Interagir"],["F","Lanterna"],["Q","Pulso"],["Clique","Golpear"]].map(([t,n])=>`<span class="control-hint${i?" control-hint--compact":""}"><span class="kbd">${t}</span><span>${n}</span></span>`).join("")}function P1(i,e,t={}){if(!i)throw new Error("createUI requires a valid rootEl container.");i.innerHTML="";const n=Array.from({length:Ae.TOTAL_SHARDS},()=>'<span class="hud-shards__seg"></span>').join(""),s=Array.from({length:Ae.WEAPON_MAX_DURABILITY},()=>'<span class="blade-pip is-spent"></span>').join("");i.innerHTML=`
    <div class="fx-layer" aria-hidden="true">
      <div class="fx-vignette"></div>
      <div class="fx-void-bleed"></div>
      <div class="fx-static"></div>
      <div class="fx-damage"></div>
      <div class="fx-pulse-flash"></div>
    </div>

    <div class="global-mute-slot">
      <button id="mute-btn" type="button" aria-label="Alternar áudio" aria-pressed="false" title="Alternar áudio">
        ${zh}
      </button>
    </div>

    <div class="hud-layer is-hidden" aria-live="polite">
      <div class="hud-shards">
        <span class="hud-shards__eyebrow">Fragmentos</span>
        <div class="hud-shards__row">
          <span class="hud-shards__value" data-role="shards-count">0</span>
          <span class="hud-shards__total">/ ${Ae.TOTAL_SHARDS}</span>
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
        <div class="hud-fps" data-role="fps-badge">-- FPS</div>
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
          <span data-role="stealth-icon">${dl}</span>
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
        <p class="title-kicker">Sobrevivência Psicológica &middot; Ato I</p>
        <h1 class="title-heading">ECOS DO VAZIO</h1>
        <div class="title-rule" aria-hidden="true"><span class="title-rule__diamond"></span></div>
        <p class="title-hook">
          Você despertou sequestrado sob a lua fria de uma floresta sem saída.
          Encontre o casebre adiante, arme-se e reúna os dez fragmentos para escapar do Vazio.
        </p>
        <div class="title-actions">
          <button id="start-game-btn" class="btn-editorial btn-editorial--primary" type="button">
            ENTRAR NA FLORESTA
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
      <div class="title-controls">${Vh(!1)}</div>
    </section>

    <section class="pause-overlay is-hidden" data-role="pause-overlay" role="dialog" aria-modal="true" aria-label="Jogo pausado">
      <div class="pause-panel">
        <p class="pause-panel__kicker">Interrupção</p>
        <h2 class="pause-panel__title">PAUSA</h2>
        <div class="pause-panel__buttons">
          <button id="resume-btn" class="btn-editorial btn-editorial--primary" type="button">CONTINUAR</button>
          <button id="restart-btn" class="btn-editorial btn-editorial--secondary" type="button">REINICIAR</button>
        </div>
        <div class="pause-panel__quality" data-role="pause-quality-slot"></div>
        <div class="pause-controls">${Vh(!0)}</div>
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
            <span class="end-stat__value" data-role="stat-shards">0 / ${Ae.TOTAL_SHARDS}</span>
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
        <button id="play-again-btn" class="btn-editorial" type="button">JOGAR NOVAMENTE</button>
      </div>
    </section>

    <section class="lore-overlay is-hidden" data-role="lore-overlay" role="dialog" aria-modal="true" aria-label="Nota encontrada">
      <article class="lore-parchment">
        <p class="lore-parchment__eyebrow">Registro Encontrado</p>
        <h3 class="lore-parchment__title" data-role="lore-title"></h3>
        <p class="lore-parchment__body" data-role="lore-body"></p>
        <div class="lore-parchment__footer">
          <button id="close-lore-btn" type="button">FECHAR [E / ESC]</button>
        </div>
      </article>
    </section>
  `;const o=E=>i.querySelector(E),r={fxVignette:o(".fx-vignette"),fxVoidBleed:o(".fx-void-bleed"),fxStatic:o(".fx-static"),fxDamage:o(".fx-damage"),fxPulseFlash:o(".fx-pulse-flash"),muteSlot:o(".global-mute-slot"),muteBtn:o("#mute-btn"),hudLayer:o(".hud-layer"),shardsCount:o('[data-role="shards-count"]'),shardsSegs:Array.from(i.querySelectorAll(".hud-shards__seg")),phaseName:o('[data-role="phase-name"]'),compassMarker:o('[data-role="compass-marker"]'),compassTag:o('[data-role="compass-tag"]'),compassEdge:o('[data-role="compass-edge"]'),fpsBadge:o('[data-role="fps-badge"]'),pulseBox:o('[data-role="pulse-box"]'),pulseState:o('[data-role="pulse-state"]'),pulseFill:o('[data-role="pulse-fill"]'),reticle:o('[data-role="reticle"]'),prompt:o('[data-role="prompt"]'),promptText:o('[data-role="prompt-text"]'),stealthBox:o('[data-role="stealth-box"]'),stealthIcon:o('[data-role="stealth-icon"]'),stealthLabel:o('[data-role="stealth-label"]'),healthRow:o('[data-role="health-row"]'),healthVal:o('[data-role="health-val"]'),healthFill:o('[data-role="health-fill"]'),staminaVal:o('[data-role="stamina-val"]'),staminaFill:o('[data-role="stamina-fill"]'),sanityRow:o('[data-role="sanity-row"]'),sanityVal:o('[data-role="sanity-val"]'),sanityFill:o('[data-role="sanity-fill"]'),flashlightBlock:o('[data-role="flashlight-block"]'),flashlightStatus:o('[data-role="flashlight-status"]'),batteryTrack:o('[data-role="battery-track"]'),batteryFill:o('[data-role="battery-fill"]'),weaponBlock:o('[data-role="weapon-block"]'),weaponName:o('[data-role="weapon-name"]'),weaponStatus:o('[data-role="weapon-status"]'),bladePips:Array.from(i.querySelectorAll(".blade-pip")),weaponHint:o('[data-role="weapon-hint"]'),toasts:o('[data-role="toasts"]'),titleOverlay:o('[data-role="title-overlay"]'),titleQualitySlot:o('[data-role="title-quality-slot"]'),pauseOverlay:o('[data-role="pause-overlay"]'),pauseQualitySlot:o('[data-role="pause-quality-slot"]'),qualityControl:o('[data-role="quality-control"]'),qualitySelect:o("#quality-select"),startBtn:o("#start-game-btn"),resumeBtn:o("#resume-btn"),restartBtn:o("#restart-btn"),endOverlay:o("#end-overlay"),endKicker:o('[data-role="end-kicker"]'),endTitle:o('[data-role="end-title"]'),endMessage:o('[data-role="end-message"]'),statShards:o('[data-role="stat-shards"]'),statRepelled:o('[data-role="stat-repelled"]'),statHits:o('[data-role="stat-hits"]'),statNotes:o('[data-role="stat-notes"]'),playAgainBtn:o("#play-again-btn"),loreOverlay:o('[data-role="lore-overlay"]'),loreTitle:o('[data-role="lore-title"]'),loreBody:o('[data-role="lore-body"]'),closeLoreBtn:o("#close-lore-btn")},a={screen:"",muted:null,quality:"",shards:-1,portalOpen:null,phaseIndex:-1,phaseName:"",fps:-1,pulseReady:null,pulseTenths:-1,healthInt:-1,staminaInt:-1,sanityInt:-1,stealthKey:"",hasFlashlight:null,flashlightOn:null,batteryLow:null,hasWeapon:null,weaponName:"",durability:-1,promptText:"",loreKey:"",edgeText:"",jittering:!1,endSignature:""},l=[];let c=0,u=0,h=0;function f(E,W="neutral"){const k=typeof E=="string"?E.trim():"";if(!k)return;for(;l.length>=x1;)l.shift().el.remove();const z=document.createElement("div");z.className=`toast toast--${R1(W)}`,z.textContent=k,r.toasts.appendChild(z),l.push({el:z,remaining:_1,leaving:!1})}function m(){for(;l.length>0;)l.pop().el.remove()}function g(E){if(l.length===0)return;const W=Math.min(Math.max(E||0,0),.25);for(let k=l.length-1;k>=0;k-=1){const z=l[k];z.remaining-=W,!z.leaving&&z.remaining<=y1&&(z.leaving=!0,z.el.classList.add("is-leaving")),z.remaining<=0&&(z.el.remove(),l.splice(k,1))}}function v(E,W){for(let k=0;k<r.bladePips.length;k+=1){const z=r.bladePips[k];z.classList.remove("is-spent","is-cracked"),!E||k>=W?z.classList.add("is-spent"):W===1&&k===0&&z.classList.add("is-cracked")}}function p(E,W){if(a.screen!==E&&(a.screen=E,r.titleOverlay.classList.toggle("is-hidden",E!=="title"),r.hudLayer.classList.toggle("is-hidden",E!=="playing"),r.pauseOverlay.classList.toggle("is-hidden",E!=="paused"),r.endOverlay.classList.toggle("is-hidden",E!=="gameover"&&E!=="victory"),E==="title"&&r.qualityControl.parentElement!==r.titleQualitySlot?r.titleQualitySlot.appendChild(r.qualityControl):E==="paused"&&r.qualityControl.parentElement!==r.pauseQualitySlot&&r.pauseQualitySlot.appendChild(r.qualityControl),E==="title"&&(m(),a.endSignature="")),E==="gameover"||E==="victory"){const k=W.stats||{},z=W.progression||{},se=`${E}|${W.deathReason||""}|${z.shardsCollected}|${k.monstersRepelled}|${k.hitsLanded}|${k.notesRead}|${Math.floor(W.elapsed||0)}`;if(a.endSignature!==se){a.endSignature=se;const Z=E==="victory";r.endOverlay.classList.toggle("is-gameover",!Z),r.endOverlay.classList.toggle("is-victory",Z),r.playAgainBtn.classList.toggle("btn-editorial--crimson",!Z),r.playAgainBtn.classList.toggle("btn-editorial--amber",Z),r.endKicker.textContent=Z?`A Fenda se Fechou · ${kh(W.elapsed)}`:`Fim da Jornada · ${kh(W.elapsed)}`,r.endTitle.textContent=Z?"VOCÊ ESCAPOU DO VAZIO":"CONSUMIDO PELO VAZIO",r.endMessage.textContent=Z?T1:W.deathReason||A1,r.statShards.textContent=`${z.shardsCollected??0} / ${z.totalShards??Ae.TOTAL_SHARDS}`,r.statRepelled.textContent=String(k.monstersRepelled??0),r.statHits.textContent=String(k.hitsLanded??0),r.statNotes.textContent=String(k.notesRead??0)}}}function d(E,W){if(!W)return;const k=Math.min(Math.max(E||0,0),.25),z=W.screen||"title",se=W.player||{},Z=W.inventory||{},ue=W.combat||{},Q=W.progression||{};p(z,W),W.quality&&a.quality!==W.quality&&(a.quality=W.quality,r.qualitySelect.value=W.quality);const _e=!!W.muted;a.muted!==_e&&(a.muted=_e,r.muteBtn.classList.toggle("is-muted",_e),r.muteBtn.setAttribute("aria-pressed",String(_e)),r.muteBtn.innerHTML=_e?b1:zh,r.muteBtn.title=_e?"Ativar áudio":"Silenciar áudio");const be=Q.activeLore,he=be?`${be.title||""}|${be.body||""}`:"";if(a.loreKey!==he){a.loreKey=he;const Pe=!!be;r.loreOverlay.classList.toggle("is-hidden",!Pe),r.muteSlot.classList.toggle("is-hidden",Pe),Pe&&(r.loreTitle.textContent=be.title||"Nota sem título",r.loreBody.textContent=be.body||"")}const U=z==="playing",Fe=hi((se.sanity??100)/(se.maxSanity||100)),ce=hi((se.health??100)/(se.maxHealth||100)),Se=hi(Q.voidCorruption??0),ye=U?hi((se.damageFlash??0)*.92+(ce<.35?(.35-ce)*.95:0)):0;r.fxDamage.style.opacity=ye.toFixed(3);const Ce=U?hi(se.staticIntensity??0):0;r.fxStatic.style.opacity=(Ce*.68).toFixed(3);const Ve=U&&Ce>.08;a.jittering!==Ve&&(a.jittering=Ve,r.fxStatic.classList.toggle("is-jittering",Ve));const ee=U&&se.isCrouching?.2:0,ve=U?hi(.32+(1-Fe)*.42+ee+Se*.16):.28;r.fxVignette.style.opacity=ve.toFixed(3);const Oe=U?hi((Se-.22)*.95):0;if(r.fxVoidBleed.style.opacity=Oe.toFixed(3),c>0&&(c=Math.max(0,c-k),c===0&&r.fxPulseFlash.classList.remove("is-active")),u>0&&(u=Math.max(0,u-k),u===0&&r.reticle.classList.remove("is-hit")),g(k),!U)return;const ne=Math.max(0,Math.min(Ae.TOTAL_SHARDS,Q.shardsCollected??0)),de=!!Q.portalOpen;if(a.shards!==ne||a.portalOpen!==de){a.shards=ne,a.portalOpen=de,r.shardsCount.textContent=String(ne);for(let Pe=0;Pe<r.shardsSegs.length;Pe+=1){const Ne=r.shardsSegs[Pe];Ne.classList.toggle("is-filled",Pe<ne),Ne.classList.toggle("is-portal",de&&Pe<ne)}}const L=Q.voidPhaseIndex??0,V=Q.voidPhaseName||"Floresta Enluarada";(a.phaseIndex!==L||a.phaseName!==V)&&(a.phaseIndex=L,a.phaseName=V,r.phaseName.textContent=V,r.phaseName.className=`hud-shards__phase is-phase-${L}`);const P=E1((ue.nearestShardBearing??0)*S1),K=Math.PI*.5,pe=Math.max(-1,Math.min(1,P/K))*M1;r.compassMarker.style.transform=`translate3d(calc(-50% + ${pe.toFixed(1)}px), 0, 0)`,r.compassMarker.classList.toggle("is-portal",de),r.compassTag.textContent=de?"PORTAL":"ECO";let te="";if(P>K+.08?te="ATRÁS ▶":P<-K-.08&&(te="◀ ATRÁS"),a.edgeText!==te&&(a.edgeText=te,r.compassEdge.textContent=te,r.compassEdge.classList.toggle("is-visible",te!=="")),h-=k,h<=0){h=.25;const Pe=Math.max(0,Math.round(W.fps??0));a.fps!==Pe&&(a.fps=Pe,r.fpsBadge.textContent=Pe>0?`${Pe} FPS`:"-- FPS")}const w=Math.max(0,ue.pulseCooldown??0),x=w<=.02,D=hi(1-w/Ae.PULSE_COOLDOWN);r.pulseFill.style.transform=`scaleX(${D.toFixed(3)})`;const H=Math.ceil(w*10);(a.pulseReady!==x||a.pulseTenths!==H)&&(a.pulseReady=x,a.pulseTenths=H,r.pulseBox.classList.toggle("is-cooling",!x),r.pulseState.textContent=x?"PRONTO":`${(H/10).toFixed(1)}s`);const ie=Math.round(se.health??100),re=hi((se.stamina??100)/(se.maxStamina||100)),Ue=Math.round(se.stamina??100),Ie=Math.round(se.sanity??100);r.healthFill.style.transform=`scaleX(${ce.toFixed(3)})`,r.staminaFill.style.transform=`scaleX(${re.toFixed(3)})`,r.sanityFill.style.transform=`scaleX(${Fe.toFixed(3)})`,a.healthInt!==ie&&(a.healthInt=ie,r.healthVal.textContent=String(ie),r.healthRow.classList.toggle("is-critical",ie<30)),a.staminaInt!==Ue&&(a.staminaInt=Ue,r.staminaVal.textContent=String(Ue)),a.sanityInt!==Ie&&(a.sanityInt=Ie,r.sanityVal.textContent=String(Ie),r.sanityRow.classList.toggle("is-low-sanity",Ie<35));const X=!!se.isCrouching,me=!!se.isSprinting||(se.noiseLevel??0)>.48,j=!Z.hasFlashlight||!Z.flashlightOn;let ge="visible",Te="VISÍVEL",le=dl;X&&j&&!me?(ge="hidden",Te="OCULTO",le=Bh):X&&!me?(ge="crouch",Te="AGACHADO",le=dl):me?(ge="exposed",Te="EXPOSTO",le=w1):j&&(ge="discreet",Te="DISCRETO",le=Bh),a.stealthKey!==ge&&(a.stealthKey=ge,r.stealthLabel.textContent=Te,r.stealthIcon.innerHTML=le,r.stealthBox.classList.toggle("is-hidden-state",ge==="hidden"||ge==="discreet"),r.stealthBox.classList.toggle("is-exposed",ge==="exposed"));const G=!!Z.hasFlashlight,ze=!!Z.flashlightOn&&(Z.battery??0)>0,De=hi((Z.battery??0)/Ae.FLASHLIGHT_MAX_BATTERY),Je=G&&De<.2;r.batteryFill.style.transform=`scaleX(${G?De.toFixed(3):"0"})`,(a.hasFlashlight!==G||a.flashlightOn!==ze||a.batteryLow!==Je)&&(a.hasFlashlight=G,a.flashlightOn=ze,a.batteryLow=Je,r.flashlightBlock.classList.toggle("is-missing",!G),r.batteryTrack.classList.toggle("is-low",Je),G?De<=0?(r.flashlightStatus.textContent="SEM CARGA",r.flashlightStatus.className="gear-block__status is-warn"):ze?(r.flashlightStatus.textContent="[F] LIGADA",r.flashlightStatus.className="gear-block__status is-on"):(r.flashlightStatus.textContent="[F] APAGADA",r.flashlightStatus.className="gear-block__status"):(r.flashlightStatus.textContent="AUSENTE",r.flashlightStatus.className="gear-block__status"));const O=!!Z.hasWeapon,we=Z.weaponName||"Facão Enferrujado",$=Math.max(0,Math.min(Ae.WEAPON_MAX_DURABILITY,Z.weaponDurability??0));(a.hasWeapon!==O||a.weaponName!==we||a.durability!==$)&&(a.hasWeapon=O,a.weaponName=we,a.durability=$,r.weaponName.textContent=we,r.weaponBlock.classList.toggle("is-missing",!O),v(O,$),O?$===0?(r.weaponStatus.textContent="QUEBRADO",r.weaponStatus.className="gear-block__status is-warn",r.weaponHint.classList.remove("is-hidden")):$===1?(r.weaponStatus.textContent=`RACHADO · ${$}/${Z.maxDurability||Ae.WEAPON_MAX_DURABILITY}`,r.weaponStatus.className="gear-block__status is-warn",r.weaponHint.classList.add("is-hidden")):(r.weaponStatus.textContent=`${$} / ${Z.maxDurability||Ae.WEAPON_MAX_DURABILITY}`,r.weaponStatus.className="gear-block__status",r.weaponHint.classList.add("is-hidden")):(r.weaponStatus.textContent="AUSENTE",r.weaponStatus.className="gear-block__status",r.weaponHint.classList.add("is-hidden")));const xe=be?"":C1(Q.activePrompt);a.promptText!==xe&&(a.promptText=xe,r.prompt.classList.toggle("is-hidden",xe===""),r.reticle.classList.toggle("is-interactive",xe!==""),r.promptText.textContent=xe)}const b=()=>t.onStart?.(),y=()=>t.onResume?.(),_=()=>t.onRestart?.(),I=()=>t.onRestart?.(),T=()=>t.onMuteToggle?.(),C=()=>t.onCloseLore?.(),R=E=>t.onQualityChange?.(E.target.value);r.startBtn.addEventListener("click",b),r.resumeBtn.addEventListener("click",y),r.restartBtn.addEventListener("click",_),r.playAgainBtn.addEventListener("click",I),r.muteBtn.addEventListener("click",T),r.closeLoreBtn.addEventListener("click",C),r.qualitySelect.addEventListener("change",R);const M=[];if(e&&typeof e.on=="function"){const E=(W,k)=>{const z=e.on(W,k);typeof z=="function"?M.push(z):typeof e.off=="function"&&M.push(()=>e.off(W,k))};E("void:pulse",()=>{c=.55,r.fxPulseFlash.classList.add("is-active")}),E("weapon:hit",()=>{u=.18,r.reticle.classList.add("is-hit")})}function S(){r.startBtn.removeEventListener("click",b),r.resumeBtn.removeEventListener("click",y),r.restartBtn.removeEventListener("click",_),r.playAgainBtn.removeEventListener("click",I),r.muteBtn.removeEventListener("click",T),r.closeLoreBtn.removeEventListener("click",C),r.qualitySelect.removeEventListener("change",R);for(const E of M)E();M.length=0,m(),i.innerHTML=""}return{update:d,showToast:f,dispose:S}}const Go=1/60,L1=.05,Gh=4;function zt(i){return Number((Number.isFinite(i)?i:0).toFixed(2))}function Di(i){return Number((Number.isFinite(i)?i:0).toFixed(3))}function I1(){const i=document.getElementById("game-canvas"),e=document.getElementById("ui-root");if(!i||!e)throw new Error("Elementos obrigatórios #game-canvas ou #ui-root não encontrados.");return{canvas:i,uiRoot:e}}function D1(){const{canvas:i,uiRoot:e}=I1(),t=p_(),n=vh("high"),s=new Mx({canvas:i,antialias:!0,powerPreference:"high-performance"});s.toneMapping=qh,s.toneMappingExposure=1.15,s.shadowMap.type=Wh,s.outputColorSpace=Lt,s.setSize(window.innerWidth,window.innerHeight);const o=new Sx,r=new An(72,window.innerWidth/Math.max(1,window.innerHeight),.1,360);r.rotation.order="YXZ",o.add(r);const a=E_(o,t,n.quality),l=J_(o,a,t),c=f1(r,o,i,t),u=m1(t),h=v1(o,r,t);function f(ee){const ve=Object.prototype.hasOwnProperty.call(Ae.QUALITY_PRESETS,ee)?ee:"high",Oe=Ae.QUALITY_PRESETS[ve];n.quality=ve;const ne=Math.min(window.devicePixelRatio||1,Oe.pixelRatio);s.setPixelRatio(ne),s.shadowMap.enabled=!!Oe.shadows,s.shadowMap.needsUpdate=!0,a.setQuality(Oe),s.setSize(window.innerWidth,window.innerHeight)}{const ee=Ae.QUALITY_PRESETS[n.quality];s.setPixelRatio(Math.min(window.devicePixelRatio||1,ee.pixelRatio)),s.shadowMap.enabled=!!ee.shadows}const m=new F(Ae.SPAWN_POS.x,Ae.PLAYER.EYE_HEIGHT,Ae.SPAWN_POS.z),g=new F(0,0,-1),v=new F(0,5.2,6);let p=0,d=0,b=0,y=performance.now(),_=0,I=!1,T=!1,C=0,R=!1,M=60;function S(){const ee=n.player,ve=Math.cos(ee.pitch);m.set(ee.x,ee.y,ee.z),g.set(-Math.sin(ee.yaw)*ve,Math.sin(ee.pitch),-Math.cos(ee.yaw)*ve)}function E(ee){const ve=Math.sin(ee*.16)*7,Oe=31.2+Math.cos(ee*.12)*2.8,de=a.getHeightAt(ve,Oe)+3.45+Math.sin(ee*.23)*.35;r.position.set(ve,de,Oe),v.set(Math.sin(ee*.11)*1.4,5.2+Math.cos(ee*.15)*.25,6),r.lookAt(v),r.rotation.order="YXZ",m.set(ve,de,Oe)}function W(){if(!(!i||typeof i.requestPointerLock!="function"))try{const ee=i.requestPointerLock();ee&&typeof ee.catch=="function"&&ee.catch(()=>{})}catch{}}function k(){try{document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}catch{}}function z(){const ee=n.quality,ve=n.muted,Oe=vh(ee);n.screen="playing",n.quality=ee,n.muted=ve,n.elapsed=0,n.deathReason="",Object.assign(n.stats,Oe.stats),Object.assign(n.player,Oe.player),Object.assign(n.inventory,Oe.inventory),Object.assign(n.combat,Oe.combat),Object.assign(n.progression,Oe.progression),n.progression.collectedShardIds=[],d=0,b=0,_=0,a.reset(),l.reset(),h.reset(),c.reset(n),c.setPosition(Ae.SPAWN_POS.x,Ae.SPAWN_POS.z,0,.05),S(),a.update(0,p,n,m)}function se(){if(!T){T=!0;try{u.init(),u.setMuted(n.muted),n.screen==="title"?(n.screen="playing",n.progression.activeLore=null,n.progression.activePrompt=null,n.deathReason="",d=0,b=0,_=0,c.update(.016,d,n,a,l),c.setPosition(Ae.SPAWN_POS.x,Ae.SPAWN_POS.z,0,.05),S(),a.update(0,d,n,m),W(),t.emit("game:start",{quality:n.quality}),he.showToast("Encontre o casebre sob o luar.","info")):n.screen==="paused"&&Z()}finally{T=!1}}}function Z(){n.screen==="paused"&&(n.screen="playing",b=0,y=performance.now(),W(),t.emit("game:resume",{}))}function ue(){if(!I){I=!0;try{u.init(),u.setMuted(n.muted),z(),W(),t.emit("game:restart",{quality:n.quality}),he.showToast("A floresta recomeça em silêncio.","info")}finally{I=!1}}}function Q(){n.muted=!n.muted,u.setMuted(n.muted),t.emit("audio:toggle",{muted:n.muted})}function _e(){n.progression.activeLore&&(n.progression.activeLore=null,t.emit("lore:close",{}))}function be(ee){f(ee),t.emit("quality:change",{quality:n.quality})}const he=P1(e,t,{onStart:se,onResume:Z,onRestart:ue,onQualityChange:be,onMuteToggle:Q,onCloseLore:_e}),U=[];function Fe(ee,ve){U.push(t.on(ee,ve))}Fe("item:pickup",ee=>{if(ee){if(ee.message){he.showToast(ee.message,ee.tone||"info");return}switch(ee.type){case"flashlight":he.showToast("Lanterna Tática equipada [F]","info");break;case"weapon":he.showToast(`Facão Enferrujado equipado [Clique] (${Ae.WEAPON_MAX_DURABILITY} usos)`,"info");break;case"whetstone":he.showToast(`Facão afiado (+${n.inventory.maxDurability||Ae.WEAPON_MAX_DURABILITY} Durabilidade).`,"amber");break;case"battery":he.showToast("Bateria recarregada (+50%).","info");break;case"shard":{const ve=ee.shardsCollected??n.progression.shardsCollected,Oe=ee.shardName?`: ${ee.shardName}`:"";he.showToast(`Fragmento coletado${Oe} (${ve}/${Ae.TOTAL_SHARDS})`,"amber");break}default:ee.label&&he.showToast(ee.label,"info");break}}}),Fe("weapon:broken",()=>{he.showToast("Seu facão quebrou! Encontre uma pedra de amolar!","danger")}),Fe("void:phase",ee=>{const ve=ee?.name||n.progression.voidPhaseName;he.showToast(`Realidade alterada: ${ve}`,"amber")}),Fe("portal:opened",()=>{he.showToast("Os 10 fragmentos se uniram! Corra para o PORTAL!","amber")}),Fe("lore:open",()=>{k()}),Fe("lore:close",()=>{n.progression.activeLore=null}),Fe("game:pause",()=>{n.screen==="playing"&&(n.screen="paused",k())}),Fe("game:resume",()=>{n.screen==="paused"&&(n.screen="playing",b=0)}),Fe("game:start",()=>{!T&&n.screen==="title"&&se()}),Fe("game:restart",()=>{I||ue()}),Fe("game:victory",()=>{n.screen="victory",k()}),Fe("game:gameover",()=>{n.screen="gameover",k()});function ce(){const ee=window.innerWidth,ve=Math.max(1,window.innerHeight);r.aspect=ee/ve,r.updateProjectionMatrix();const Oe=Ae.QUALITY_PRESETS[n.quality]||Ae.QUALITY_PRESETS.high;s.setPixelRatio(Math.min(window.devicePixelRatio||1,Oe.pixelRatio)),s.setSize(ee,ve)}window.addEventListener("resize",ce),E(0),a.update(0,0,n,m),c.update(.016,0,n,a,l),he.update(0,n);function Se(){s.render(o,r),n.drawCalls=s.info.render.calls}function ye(ee){if(n.screen==="title"){p+=ee,E(p),c.update(ee,p,n,a,l),a.update(ee,p,n,m),h.update(ee,p,n,m),u.update(ee,p,n);return}if(n.screen==="paused"){p+=ee,u.update(ee,p,n);return}if(n.screen!=="playing"){p+=ee,c.update(ee,p,n,a,l),a.update(ee,p,n,m),h.update(ee,p,n,m),u.update(ee,p,n);return}if(n.progression.activeLore!==null){const ve=n.inventory.battery,Oe=n.inventory.flashlightOn,ne=n.combat.pulseCooldown,de=n.combat.swingCooldown;c.update(ee,d,n,a,l),n.inventory.battery=ve,n.inventory.flashlightOn=Oe,n.combat.pulseCooldown=ne,n.combat.swingCooldown=de,u.update(ee,d,n);return}if(d+=ee,n.elapsed=d,c.update(ee,d,n,a,l),n.screen==="playing")if(S(),l.update(ee,d,n,m,g),n.player.health<=0&&n.screen==="playing")n.player.health=0,n.deathReason||(n.deathReason="Capturado pelas sombras da floresta."),n.screen="gameover",k(),t.emit("game:gameover",{reason:n.deathReason});else{const ve=n.player.sirenRumble||0;ve>.35&&ve>_+.14&&h.addTrauma((ve-.25)*.24),_=ve}a.update(ee,d,n,m),h.update(ee,d,n,m),u.update(ee,d,n)}function Ce(ee){if(R)return;C=requestAnimationFrame(Ce);const ve=Math.max(0,(ee-y)*.001);if(y=ee,ve>5e-4&&ve<1){const de=1/ve;M=M*.9+de*.1,n.fps=Math.round(M)}const Oe=Math.min(ve,L1);b+=Oe;let ne=0;for(;b>=Go&&ne<Gh;)ye(Go),b-=Go,ne++;ne===Gh&&(b=0),Se(),he.update(Oe,n)}window.render_game_to_text=()=>{const ee=n.player,ve=n.progression,Oe=ic(ve.shardsCollected),ne={screen:n.screen,elapsed:zt(n.elapsed),fps:n.fps,drawCalls:n.drawCalls,player:{x:zt(ee.x),y:zt(ee.y),z:zt(ee.z),yaw:Di(ee.yaw),pitch:Di(ee.pitch),health:zt(ee.health),stamina:zt(ee.stamina),sanity:zt(ee.sanity),isCrouching:!!ee.isCrouching,isSprinting:!!ee.isSprinting},inventory:{hasFlashlight:!!n.inventory.hasFlashlight,flashlightOn:!!n.inventory.flashlightOn,battery:zt(n.inventory.battery),hasWeapon:!!n.inventory.hasWeapon,weaponName:n.inventory.weaponName,weaponDurability:n.inventory.weaponDurability,maxDurability:n.inventory.maxDurability},combat:{swingCooldown:Di(n.combat.swingCooldown),swingProgress:Di(n.combat.swingProgress),isSwinging:!!n.combat.isSwinging,pulseCooldown:Di(n.combat.pulseCooldown),pulseActiveTimer:Di(n.combat.pulseActiveTimer),nearestShardBearing:Di(n.combat.nearestShardBearing)},progression:{shardsCollected:ve.shardsCollected,totalShards:ve.totalShards,voidPhaseIndex:ve.voidPhaseIndex??Oe.index,voidPhaseName:ve.voidPhaseName||Oe.name,portalOpen:!!ve.portalOpen,activePrompt:ve.activePrompt?.label||null,hasActiveLore:!!ve.activeLore},stats:{monstersRepelled:n.stats.monstersRepelled,hitsLanded:n.stats.hitsLanded,notesRead:n.stats.notesRead,distanceWalked:zt(n.stats.distanceWalked)},monsters:l.creatures.map(de=>({id:de.id,type:de.type,state:de.state,dist:zt(de.distanceToPlayer),x:zt(de.x),z:zt(de.z),revealed:de.revealedTimer>0,isWindingUp:!!de.isWindingUp}))};return JSON.stringify(ne)},window.advanceTime=(ee=1e3/60)=>{const ve=Number.isFinite(ee)&&ee>0?ee:16.666666666666668,Oe=Math.max(1,Math.round(ve/(1e3/60)));for(let ne=0;ne<Oe;ne++)ye(Go);Se(),he.update(Oe*Go,n)},window.__VOID_DEBUG__={teleportPlayer(ee,ve,Oe=0,ne=0){return c.setPosition(ee,ve,Oe,ne),S(),a.update(0,d,n,m),Se(),he.update(0,n),{x:zt(n.player.x),y:zt(n.player.y),z:zt(n.player.z),yaw:Di(n.player.yaw),pitch:Di(n.player.pitch)}},setExternalInput(ee){c.setExternalInput(ee)},getWorldInfo(){return{interactables:a.interactables.map(ee=>({id:ee.id,type:ee.type,label:ee.label,x:zt(ee.x),y:zt(ee.y),z:zt(ee.z),collected:!!ee.collected,...ee.shardName?{shardName:ee.shardName}:{}})),landmarks:Ae.LANDMARKS,portalPos:Ae.PORTAL_POS}},collectShard(ee){const ve=a.consumeInteractable(ee,n);return a.update(0,d,n,m),Se(),he.update(0,n),ve},placeCreatureNearPlayer(ee,ve=2){const Oe=l.creatures,ne=Oe.find(te=>te.type===ee&&te.state!=="FLEEING")||Oe.find(te=>te.type===ee)||Oe[0];if(!ne)return null;const de=n.player,L=-Math.sin(de.yaw),V=-Math.cos(de.yaw),P=Number.isFinite(ve)?ve:2,K=bt.clamp(de.x+L*P,-130,Ae.WORLD_HALF-5),q=bt.clamp(de.z+V*P,-130,Ae.WORLD_HALF-5),pe=a.getHeightAt(K,q);return ne.x=K,ne.z=q,ne.y=pe,ne.state="STALK",ne.staggerTimer=0,ne.fleeTimer=0,ne.windupTimer=0,ne.isWindingUp=!1,ne.attackCooldown=1.25,ne.distanceToPlayer=Math.hypot(de.x-K,de.z-q),ne._yaw=Math.atan2(de.x-K,de.z-q),ne.mesh&&(ne.mesh.position.set(K,pe,q),ne.mesh.rotation.y=ne._yaw,ne.mesh.visible=!0),Se(),{id:ne.id,type:ne.type,state:ne.state,x:zt(K),z:zt(q),dist:zt(ne.distanceToPlayer)}},forceDamage(ee){const ve=Math.max(0,Number(ee)||0);return n.player.health=Math.max(0,n.player.health-ve),n.player.damageFlash=Math.min(1,(n.player.damageFlash||0)+.9),t.emit("player:damage",{amount:ve,source:"debug"}),n.player.health<=0&&n.screen==="playing"&&(n.deathReason=n.deathReason||"Consumido pelas trevas (teste).",n.screen="gameover",k(),t.emit("game:gameover",{reason:n.deathReason})),he.update(0,n),Se(),{health:zt(n.player.health),screen:n.screen}},setWeaponDurability(ee){const ve=n.inventory.maxDurability||Ae.WEAPON_MAX_DURABILITY,Oe=Math.max(0,Math.min(ve,Math.floor(Number(ee)||0)));return n.inventory.hasWeapon=!0,n.inventory.weaponDurability=Oe,he.update(0,n),{hasWeapon:n.inventory.hasWeapon,weaponDurability:n.inventory.weaponDurability,maxDurability:ve}},getState(){return{screen:n.screen,quality:n.quality,muted:n.muted,elapsed:n.elapsed,fps:n.fps,drawCalls:n.drawCalls,deathReason:n.deathReason,stats:{...n.stats},player:{...n.player},inventory:{...n.inventory},combat:{...n.combat},progression:{...n.progression,collectedShardIds:[...n.progression.collectedShardIds]}}}};function Ve(){if(!R){R=!0,C&&cancelAnimationFrame(C),window.removeEventListener("resize",ce),window.removeEventListener("beforeunload",Ve);for(const ee of U)ee();U.length=0,c.dispose(),h.dispose(),u.dispose(),he.dispose(),s.dispose()}}window.addEventListener("beforeunload",Ve),Se(),y=performance.now(),C=requestAnimationFrame(Ce)}D1();
