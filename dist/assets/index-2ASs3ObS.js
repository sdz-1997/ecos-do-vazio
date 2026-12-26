(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dl="170",bf=0,Hl=1,Af=2,Gu=1,Wu=2,Ei=3,Qi=0,wn=1,Ze=2,di=0,ss=1,Ji=2,Gl=3,Wl=4,Xu=5,_o=100,Ef=101,Tf=102,Cf=103,Rf=104,Pf=200,Yu=201,Lf=202,If=203,mc=204,Gr=205,Df=206,Uf=207,Nf=208,Ff=209,zf=210,Of=211,Vf=212,Bf=213,kf=214,gc=0,vc=1,xc=2,ls=3,_c=4,Mc=5,yc=6,Sc=7,Zu=0,qf=1,Hf=2,Li=0,Gf=1,Wf=2,Xf=3,Yf=4,Zf=5,$f=6,jf=7,Xl="attached",Kf="detached",$u=300,us=301,hs=302,wc=303,bc=304,Qr=306,Zs=1e3,Zn=1001,Ac=1002,Fn=1003,Jf=1004,or=1005,Sn=1006,va=1007,Ri=1008,mi=1009,ju=1010,Ku=1011,$s=1012,pl=1013,Ui=1014,Nn=1015,Ni=1016,ml=1017,gl=1018,fs=1020,Ju=35902,Qu=1021,th=1022,mn=1023,eh=1024,nh=1025,rs=1026,ds=1027,vl=1028,ta=1029,ih=1030,xl=1031,_l=1033,Fr=33776,zr=33777,Or=33778,Vr=33779,Ec=35840,Tc=35841,Cc=35842,Rc=35843,Pc=36196,Lc=37492,Ic=37496,Dc=37808,Uc=37809,Nc=37810,Fc=37811,zc=37812,Oc=37813,Vc=37814,Bc=37815,kc=37816,qc=37817,Hc=37818,Gc=37819,Wc=37820,Xc=37821,Br=36492,Yc=36494,Zc=36495,oh=36283,$c=36284,jc=36285,Kc=36286,Qf=3200,td=3201,sh=0,ed=1,Ti="",Ye="srgb",vs="srgb-linear",ea="linear",Pe="srgb",Lo=7680,Yl=519,nd=512,id=513,od=514,rh=515,sd=516,rd=517,ad=518,cd=519,Zl=35044,$l="300 es",Pi=2e3,Wr=2001;class xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jl=1234567;const Hs=Math.PI/180,ps=180/Math.PI;function to(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Je(i,t,e){return Math.max(t,Math.min(e,i))}function Ml(i,t){return(i%t+t)%t}function ld(i,t,e,n,o){return n+(i-t)*(o-n)/(e-t)}function ud(i,t,e){return i!==t?(e-i)/(t-i):0}function Gs(i,t,e){return(1-e)*i+e*t}function hd(i,t,e,n){return Gs(i,t,1-Math.exp(-e*n))}function fd(i,t=1){return t-Math.abs(Ml(i,t*2)-t)}function dd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function pd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function md(i,t){return i+Math.floor(Math.random()*(t-i+1))}function gd(i,t){return i+Math.random()*(t-i)}function vd(i){return i*(.5-Math.random())}function xd(i){i!==void 0&&(jl=i);let t=jl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _d(i){return i*Hs}function Md(i){return i*ps}function yd(i){return(i&i-1)===0&&i!==0}function Sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bd(i,t,e,n,o){const s=Math.cos,r=Math.sin,a=s(e/2),c=r(e/2),l=s((t+n)/2),u=r((t+n)/2),h=s((t-n)/2),f=r((t-n)/2),d=s((n-t)/2),g=r((n-t)/2);switch(o){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function jo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Te={DEG2RAD:Hs,RAD2DEG:ps,generateUUID:to,clamp:Je,euclideanModulo:Ml,mapLinear:ld,inverseLerp:ud,lerp:Gs,damp:hd,pingpong:fd,smoothstep:dd,smootherstep:pd,randInt:md,randFloat:gd,randFloatSpread:vd,seededRandom:xd,degToRad:_d,radToDeg:Md,isPowerOfTwo:yd,ceilPowerOfTwo:Sd,floorPowerOfTwo:wd,setQuaternionFromProperEuler:bd,normalize:_n,denormalize:jo};class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(t,e,n,o,s,r,a,c,l){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,c,l)}set(t,e,n,o,s,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=o,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=o[0],p=o[3],m=o[6],_=o[1],y=o[4],x=o[7],T=o[2],b=o[5],R=o[8];return s[0]=r*v+a*_+c*T,s[3]=r*p+a*y+c*b,s[6]=r*m+a*x+c*R,s[1]=l*v+u*_+h*T,s[4]=l*p+u*y+h*b,s[7]=l*m+u*x+h*R,s[2]=f*v+d*_+g*T,s[5]=f*p+d*y+g*b,s[8]=f*m+d*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-n*s*u+n*a*c+o*s*l-o*r*c}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*r-a*l,f=a*c-u*s,d=l*s-r*c,g=e*h+n*f+o*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(o*l-u*n)*v,t[2]=(a*n-o*r)*v,t[3]=f*v,t[4]=(u*e-o*c)*v,t[5]=(o*s-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-o*l,o*c,-o*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xa.makeScale(t,e)),this}rotate(t){return this.premultiply(xa.makeRotation(-t)),this}translate(t,e){return this.premultiply(xa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xa=new he;function ah(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){const i=js("canvas");return i.style.display="block",i}const Kl={};function Vs(i){i in Kl||(Kl[i]=!0,console.warn(i))}function Ed(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Td(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const we={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Pe&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Pe&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?ea:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Jl=[.64,.33,.3,.6,.15,.06],Ql=[.2126,.7152,.0722],t0=[.3127,.329],e0=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),n0=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[vs]:{primaries:Jl,whitePoint:t0,transfer:ea,toXYZ:e0,fromXYZ:n0,luminanceCoefficients:Ql,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:Jl,whitePoint:t0,transfer:Pe,toXYZ:e0,fromXYZ:n0,luminanceCoefficients:Ql,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});let Io;class Rd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Io===void 0&&(Io=js("canvas")),Io.width=t.width,Io.height=t.height;const n=Io.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Io}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=js("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Ii(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pd=0;class ch{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=to(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(_a(o[r].image)):s.push(_a(o[r]))}else s=_a(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function _a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ld=0;class cn extends xs{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,n=Zn,o=Zn,s=Sn,r=Ri,a=mn,c=mi,l=cn.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=to(),this.name="",this.source=new ch(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zs:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zs:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=$u;cn.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,n=0,o=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(d+1)/2,T=(m+1)/2,b=(u+f)/4,R=(h+v)/4,E=(g+p)/4;return y>x&&y>T?y<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(y),o=b/n,s=R/n):x>T?x<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(x),n=b/o,s=E/o):T<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(T),n=R/s,o=E/s),this.set(n,o,s,e),this}let _=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Id extends xs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new cn(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,o=t.textures.length;n<o;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ch(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends Id{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class lh extends cn{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dd extends cn{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jn{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let c=n[o+0],l=n[o+1],u=n[o+2],h=n[o+3];const f=s[r+0],d=s[r+1],g=s[r+2],v=s[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==f||l!==d||u!==g){let p=1-a;const m=c*f+l*d+u*g+h*v,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const T=Math.sqrt(y),b=Math.atan2(T,m*_);p=Math.sin(p*b)/T,a=Math.sin(a*b)/T}const x=a*_;if(c=c*p+f*x,l=l*p+d*x,u=u*p+g*x,h=h*p+v*x,p===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],c=n[o+1],l=n[o+2],u=n[o+3],h=s[r],f=s[r+1],d=s[r+2],g=s[r+3];return t[e]=a*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-a*d,t[e+2]=l*g+u*d+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(o/2),h=a(s/2),f=c(n/2),d=c(o/2),g=c(s/2);switch(r){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(r-o)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(o+r)/d,this._z=(s+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(o+r)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(r-o)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*a+o*l-s*c,this._y=o*u+r*c+s*a-n*l,this._z=s*u+r*l+n*c-o*a,this._w=r*u-n*a-o*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*o+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=r*h+this._w*f,this._x=n*h+this._x*f,this._y=o*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,n=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(i0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(i0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*o-a*n),u=2*(a*e-s*o),h=2*(s*n-r*e);return this.x=e+c*l+r*h-a*u,this.y=n+c*u+a*l-s*h,this.z=o+c*h+s*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=o*c-s*a,this.y=s*r-n*c,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ma.copy(this).projectOnVector(t),this.sub(Ma)}reflect(t){return this.sub(Ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ma=new z,i0=new jn;class $n{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Qn):Qn.fromBufferAttribute(s,r),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),rr.subVectors(this.max,Ts),Do.subVectors(t.a,Ts),Uo.subVectors(t.b,Ts),No.subVectors(t.c,Ts),qi.subVectors(Uo,Do),Hi.subVectors(No,Uo),so.subVectors(Do,No);let e=[0,-qi.z,qi.y,0,-Hi.z,Hi.y,0,-so.z,so.y,qi.z,0,-qi.x,Hi.z,0,-Hi.x,so.z,0,-so.x,-qi.y,qi.x,0,-Hi.y,Hi.x,0,-so.y,so.x,0];return!ya(e,Do,Uo,No,rr)||(e=[1,0,0,0,1,0,0,0,1],!ya(e,Do,Uo,No,rr))?!1:(ar.crossVectors(qi,Hi),e=[ar.x,ar.y,ar.z],ya(e,Do,Uo,No,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const _i=[new z,new z,new z,new z,new z,new z,new z,new z],Qn=new z,sr=new $n,Do=new z,Uo=new z,No=new z,qi=new z,Hi=new z,so=new z,Ts=new z,rr=new z,ar=new z,ro=new z;function ya(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){ro.fromArray(i,s);const a=o.x*Math.abs(ro.x)+o.y*Math.abs(ro.y)+o.z*Math.abs(ro.z),c=t.dot(ro),l=e.dot(ro),u=n.dot(ro);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Ud=new $n,Cs=new z,Sa=new z;class zn{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ud.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);const e=Cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(Cs,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(Sa)),this.expandByPoint(Cs.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mi=new z,wa=new z,cr=new z,Gi=new z,ba=new z,lr=new z,Aa=new z;class yl{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){wa.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(wa);const s=t.distanceTo(e)*.5,r=-this.direction.dot(cr),a=Gi.dot(this.direction),c=-Gi.dot(cr),l=Gi.lengthSq(),u=Math.abs(1-r*r);let h,f,d,g;if(u>0)if(h=r*c-a,f=r*a-c,g=s*u,h>=0)if(f>=-g)if(f<=g){const v=1/u;h*=v,f*=v,d=h*(h+r*f+2*a)+f*(r*h+f+2*c)+l}else f=s,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-r*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(r*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=r>0?-s:s,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),o&&o.copy(wa).addScaledVector(cr,f),d}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);const n=Mi.dot(this.direction),o=Mi.dot(Mi)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,o=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,o=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>o)||((a>n||n!==n)&&(n=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,o,s){ba.subVectors(e,t),lr.subVectors(n,t),Aa.crossVectors(ba,lr);let r=this.direction.dot(Aa),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Gi.subVectors(this.origin,t);const c=a*this.direction.dot(lr.crossVectors(Gi,lr));if(c<0)return null;const l=a*this.direction.dot(ba.cross(Gi));if(l<0||c+l>r)return null;const u=-a*Gi.dot(Aa);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(t,e,n,o,s,r,a,c,l,u,h,f,d,g,v,p){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,c,l,u,h,f,d,g,v,p)}set(t,e,n,o,s,r,a,c,l,u,h,f,d,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=o,m[1]=s,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/Fo.setFromMatrixColumn(t,0).length(),s=1/Fo.setFromMatrixColumn(t,1).length(),r=1/Fo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(o),l=Math.sin(o),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=r*u,d=r*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,g=l*u,v=l*h;e[0]=f+v*a,e[4]=g*a-d,e[8]=r*l,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,g=l*u,v=l*h;e[0]=f-v*a,e[4]=-r*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=r*u,e[9]=v-f*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*u,d=r*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*h,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,d=r*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-f*h,e[8]=g*h+d,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-v*h}else if(t.order==="XZY"){const f=r*c,d=r*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+v,e[5]=r*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nd,t,Fd)}lookAt(t,e,n){const o=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Wi.crossVectors(n,In),Wi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Wi.crossVectors(n,In)),Wi.normalize(),ur.crossVectors(In,Wi),o[0]=Wi.x,o[4]=ur.x,o[8]=In.x,o[1]=Wi.y,o[5]=ur.y,o[9]=In.y,o[2]=Wi.z,o[6]=ur.z,o[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],_=n[3],y=n[7],x=n[11],T=n[15],b=o[0],R=o[4],E=o[8],S=o[12],M=o[1],C=o[5],O=o[9],F=o[13],V=o[2],q=o[6],Y=o[10],ct=o[14],J=o[3],et=o[7],gt=o[11],D=o[15];return s[0]=r*b+a*M+c*V+l*J,s[4]=r*R+a*C+c*q+l*et,s[8]=r*E+a*O+c*Y+l*gt,s[12]=r*S+a*F+c*ct+l*D,s[1]=u*b+h*M+f*V+d*J,s[5]=u*R+h*C+f*q+d*et,s[9]=u*E+h*O+f*Y+d*gt,s[13]=u*S+h*F+f*ct+d*D,s[2]=g*b+v*M+p*V+m*J,s[6]=g*R+v*C+p*q+m*et,s[10]=g*E+v*O+p*Y+m*gt,s[14]=g*S+v*F+p*ct+m*D,s[3]=_*b+y*M+x*V+T*J,s[7]=_*R+y*C+x*q+T*et,s[11]=_*E+y*O+x*Y+T*gt,s[15]=_*S+y*F+x*ct+T*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+s*c*h-o*l*h-s*a*f+n*l*f+o*a*d-n*c*d)+v*(+e*c*d-e*l*f+s*r*f-o*r*d+o*l*u-s*c*u)+p*(+e*l*h-e*a*d-s*r*h+n*r*d+s*a*u-n*l*u)+m*(-o*a*u-e*c*h+e*a*f+o*r*h-n*r*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],_=h*p*l-v*f*l+v*c*d-a*p*d-h*c*m+a*f*m,y=g*f*l-u*p*l-g*c*d+r*p*d+u*c*m-r*f*m,x=u*v*l-g*h*l+g*a*d-r*v*d-u*a*m+r*h*m,T=g*h*c-u*v*c-g*a*f+r*v*f+u*a*p-r*h*p,b=e*_+n*y+o*x+s*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/b;return t[0]=_*R,t[1]=(v*f*s-h*p*s-v*o*d+n*p*d+h*o*m-n*f*m)*R,t[2]=(a*p*s-v*c*s+v*o*l-n*p*l-a*o*m+n*c*m)*R,t[3]=(h*c*s-a*f*s-h*o*l+n*f*l+a*o*d-n*c*d)*R,t[4]=y*R,t[5]=(u*p*s-g*f*s+g*o*d-e*p*d-u*o*m+e*f*m)*R,t[6]=(g*c*s-r*p*s-g*o*l+e*p*l+r*o*m-e*c*m)*R,t[7]=(r*f*s-u*c*s+u*o*l-e*f*l-r*o*d+e*c*d)*R,t[8]=x*R,t[9]=(g*h*s-u*v*s-g*n*d+e*v*d+u*n*m-e*h*m)*R,t[10]=(r*v*s-g*a*s+g*n*l-e*v*l-r*n*m+e*a*m)*R,t[11]=(u*a*s-r*h*s-u*n*l+e*h*l+r*n*d-e*a*d)*R,t[12]=T*R,t[13]=(u*v*o-g*h*o+g*n*f-e*v*f-u*n*p+e*h*p)*R,t[14]=(g*a*o-r*v*o-g*n*c+e*v*c+r*n*p-e*a*p)*R,t[15]=(r*h*o-u*a*o+u*n*c-e*h*c-r*n*f+e*a*f)*R,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,c=t.z,l=s*r,u=s*a;return this.set(l*r+n,l*a-o*c,l*c+o*a,0,l*a+o*c,u*a+n,u*c-o*r,0,l*c-o*a,u*c+o*r,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,l=s+s,u=r+r,h=a+a,f=s*l,d=s*u,g=s*h,v=r*u,p=r*h,m=a*h,_=c*l,y=c*u,x=c*h,T=n.x,b=n.y,R=n.z;return o[0]=(1-(v+m))*T,o[1]=(d+x)*T,o[2]=(g-y)*T,o[3]=0,o[4]=(d-x)*b,o[5]=(1-(f+m))*b,o[6]=(p+_)*b,o[7]=0,o[8]=(g+y)*R,o[9]=(p-_)*R,o[10]=(1-(f+v))*R,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=Fo.set(o[0],o[1],o[2]).length();const r=Fo.set(o[4],o[5],o[6]).length(),a=Fo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],ti.copy(this);const l=1/s,u=1/r,h=1/a;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,e.setFromRotationMatrix(ti),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=Pi){const c=this.elements,l=2*s/(e-t),u=2*s/(n-o),h=(e+t)/(e-t),f=(n+o)/(n-o);let d,g;if(a===Pi)d=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Wr)d=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=Pi){const c=this.elements,l=1/(e-t),u=1/(n-o),h=1/(r-s),f=(e+t)*l,d=(n+o)*u;let g,v;if(a===Pi)g=(r+s)*h,v=-2*h;else if(a===Wr)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fo=new z,ti=new Jt,Nd=new z(0,0,0),Fd=new z(1,1,1),Wi=new z,ur=new z,In=new z,o0=new Jt,s0=new jn;class rn{constructor(t=0,e=0,n=0,o=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],c=o[1],l=o[5],u=o[9],h=o[2],f=o[6],d=o[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return o0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(o0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return s0.setFromEuler(this),this.setFromQuaternion(s0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class uh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zd=0;const r0=new z,zo=new jn,yi=new Jt,hr=new z,Rs=new z,Od=new z,Vd=new jn,a0=new z(1,0,0),c0=new z(0,1,0),l0=new z(0,0,1),u0={type:"added"},Bd={type:"removed"},Oo={type:"childadded",child:null},Ea={type:"childremoved",child:null};class Le extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=to(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new z,e=new rn,n=new jn,o=new z(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Jt},normalMatrix:{value:new he}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zo.setFromAxisAngle(t,e),this.quaternion.multiply(zo),this}rotateOnWorldAxis(t,e){return zo.setFromAxisAngle(t,e),this.quaternion.premultiply(zo),this}rotateX(t){return this.rotateOnAxis(a0,t)}rotateY(t){return this.rotateOnAxis(c0,t)}rotateZ(t){return this.rotateOnAxis(l0,t)}translateOnAxis(t,e){return r0.copy(t).applyQuaternion(this.quaternion),this.position.add(r0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(a0,t)}translateY(t){return this.translateOnAxis(c0,t)}translateZ(t){return this.translateOnAxis(l0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hr.copy(t):hr.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Rs,hr,this.up):yi.lookAt(hr,Rs,this.up),this.quaternion.setFromRotationMatrix(yi),o&&(yi.extractRotation(o.matrixWorld),zo.setFromRotationMatrix(yi),this.quaternion.premultiply(zo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(u0),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bd),Ea.child=t,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(u0),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,Od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];o.animations.push(s(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),h=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=o,n;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}Le.DEFAULT_UP=new z(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new z,Si=new z,Ta=new z,wi=new z,Vo=new z,Bo=new z,h0=new z,Ca=new z,Ra=new z,Pa=new z,La=new Ae,Ia=new Ae,Da=new Ae;class si{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),ei.subVectors(t,e),o.cross(ei);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){ei.subVectors(o,e),Si.subVectors(n,e),Ta.subVectors(t,e);const r=ei.dot(ei),a=ei.dot(Si),c=ei.dot(Ta),l=Si.dot(Si),u=Si.dot(Ta),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,g=(r*u-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,o,s,r,a,c){return this.getBarycoord(t,e,n,o,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,wi.x),c.addScaledVector(r,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(t,e,n,o,s,r){return La.setScalar(0),Ia.setScalar(0),Da.setScalar(0),La.fromBufferAttribute(t,e),Ia.fromBufferAttribute(t,n),Da.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(La,s.x),r.addScaledVector(Ia,s.y),r.addScaledVector(Da,s.z),r}static isFrontFacing(t,e,n,o){return ei.subVectors(n,e),Si.subVectors(t,e),ei.cross(Si).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ei.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return si.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return si.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;Vo.subVectors(o,n),Bo.subVectors(s,n),Ca.subVectors(t,n);const c=Vo.dot(Ca),l=Bo.dot(Ca);if(c<=0&&l<=0)return e.copy(n);Ra.subVectors(t,o);const u=Vo.dot(Ra),h=Bo.dot(Ra);if(u>=0&&h<=u)return e.copy(o);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(n).addScaledVector(Vo,r);Pa.subVectors(t,s);const d=Vo.dot(Pa),g=Bo.dot(Pa);if(g>=0&&d<=g)return e.copy(s);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Bo,a);const p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return h0.subVectors(s,o),a=(h-u)/(h-u+(d-g)),e.copy(o).addScaledVector(h0,a);const m=1/(p+v+f);return r=v*m,a=f*m,e.copy(n).addScaledVector(Vo,r).addScaledVector(Bo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=we.workingColorSpace){if(t=Ml(t,1),e=Je(e,0,1),n=Je(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ua(r,s,t+1/3),this.g=Ua(r,s,t),this.b=Ua(r,s,t-1/3)}return we.toWorkingColorSpace(this,o),this}setStyle(t,e=Ye){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){const n=hh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return we.fromWorkingColorSpace(hn.copy(this),t),Math.round(Je(hn.r*255,0,255))*65536+Math.round(Je(hn.g*255,0,255))*256+Math.round(Je(hn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(hn.copy(this),e);const n=hn.r,o=hn.g,s=hn.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case n:c=(o-s)/h+(o<s?6:0);break;case o:c=(s-n)/h+2;break;case s:c=(n-o)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Ye){we.fromWorkingColorSpace(hn.copy(this),t);const e=hn.r,n=hn.g,o=hn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(fr);const n=Gs(Xi.h,fr.h,e),o=Gs(Xi.s,fr.s,e),s=Gs(Xi.l,fr.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Zt;Zt.NAMES=hh;let kd=0;class _s extends xs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=to(),this.name="",this.blending=ss,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=Gr,this.blendEquation=_o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==Qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mc&&(n.blendSrc=this.blendSrc),this.blendDst!==Gr&&(n.blendDst=this.blendDst),this.blendEquation!==_o&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Lo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Lo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ao extends _s{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ci=qd();function qd(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),o=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,o[c]=24,o[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,o[c]=-l-1,o[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,o[c]=13,o[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,o[c]=24,o[c|256]=24):(n[c]=31744,n[c|256]=64512,o[c]=13,o[c|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:o,mantissaTable:s,exponentTable:r,offsetTable:a}}function Hd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Je(i,-65504,65504),Ci.floatView[0]=i;const t=Ci.uint32View[0],e=t>>23&511;return Ci.baseTable[e]+((t&8388607)>>Ci.shiftTable[e])}function Gd(i){const t=i>>10;return Ci.uint32View[0]=Ci.mantissaTable[Ci.offsetTable[t]+(i&1023)]+Ci.exponentTable[t],Ci.floatView[0]}const Wd={toHalfFloat:Hd,fromHalfFloat:Gd},Ge=new z,dr=new Nt;class ne{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zl,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=jo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_n(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jo(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jo(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jo(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),o=_n(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),o=_n(o,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zl&&(t.usage=this.usage),t}}class fh extends ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class dh extends ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xd=0;const Gn=new Jt,Na=new Le,ko=new z,Dn=new $n,Ps=new $n,on=new z;class Ee extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=to(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ah(t)?dh:fh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new he().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Na.lookAt(t),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ko).negate(),this.translate(ko.x,ko.y,ko.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,o=e.count;n<o;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Ps.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Dn.min,Ps.min),Dn.expandByPoint(on),on.addVectors(Dn.max,Ps.max),Dn.expandByPoint(on)):(Dn.expandByPoint(Ps.min),Dn.expandByPoint(Ps.max))}Dn.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)on.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared(on));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)on.fromBufferAttribute(a,l),c&&(ko.fromBufferAttribute(t,l),on.add(ko)),o=Math.max(o,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new z,c[E]=new z;const l=new z,u=new z,h=new z,f=new Nt,d=new Nt,g=new Nt,v=new z,p=new z;function m(E,S,M){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(C),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(C),a[E].add(v),a[S].add(v),a[M].add(v),c[E].add(p),c[S].add(p),c[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,S=_.length;E<S;++E){const M=_[E],C=M.start,O=M.count;for(let F=C,V=C+O;F<V;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const y=new z,x=new z,T=new z,b=new z;function R(E){T.fromBufferAttribute(o,E),b.copy(T);const S=a[E];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(b,S);const C=x.dot(c[E])<0?-1:1;r.setXYZW(E,y.x,y.y,y.z,C)}for(let E=0,S=_.length;E<S;++E){const M=_[E],C=M.start,O=M.count;for(let F=C,V=C+O;F<V;F+=3)R(t.getX(F+0)),R(t.getX(F+1)),R(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const o=new z,s=new z,r=new z,a=new z,c=new z,l=new z,u=new z,h=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),u.subVectors(r,s),h.subVectors(o,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)o.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),u.subVectors(r,s),h.subVectors(o,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let m=0;m<u;m++)f[g++]=l[d++]}return new ne(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,n=this.index.array,o=this.attributes;for(const a in o){const c=o[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const o={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(o[c]=u,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const l in o){const u=o[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const f0=new Jt,ao=new yl,pr=new zn,d0=new z,mr=new z,gr=new z,vr=new z,Fa=new z,xr=new z,p0=new z,_r=new z;class Re extends Le{constructor(t=new Ee,e=new Ao){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){xr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(Fa.fromBufferAttribute(h,t),r?xr.addScaledVector(Fa,u):xr.addScaledVector(Fa.sub(e),u))}e.add(xr)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(s),ao.copy(t.ray).recast(t.near),!(pr.containsPoint(ao.origin)===!1&&(ao.intersectSphere(pr,d0)===null||ao.origin.distanceToSquared(d0)>(t.far-t.near)**2))&&(f0.copy(s).invert(),ao.copy(t.ray).applyMatrix4(f0),!(n.boundingBox!==null&&ao.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ao)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=r[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=_,T=y;x<T;x+=3){const b=a.getX(x),R=a.getX(x+1),E=a.getX(x+2);o=Mr(this,m,t,n,l,u,h,b,R,E),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const _=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);o=Mr(this,r,t,n,l,u,h,_,y,x),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=r[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let x=_,T=y;x<T;x+=3){const b=x,R=x+1,E=x+2;o=Mr(this,m,t,n,l,u,h,b,R,E),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const _=p,y=p+1,x=p+2;o=Mr(this,r,t,n,l,u,h,_,y,x),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}}}function Yd(i,t,e,n,o,s,r,a){let c;if(t.side===wn?c=n.intersectTriangle(r,s,o,!0,a):c=n.intersectTriangle(o,s,r,t.side===Qi,a),c===null)return null;_r.copy(a),_r.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(_r);return l<e.near||l>e.far?null:{distance:l,point:_r.clone(),object:i}}function Mr(i,t,e,n,o,s,r,a,c,l){i.getVertexPosition(a,mr),i.getVertexPosition(c,gr),i.getVertexPosition(l,vr);const u=Yd(i,t,e,n,mr,gr,vr,p0);if(u){const h=new z;si.getBarycoord(p0,mr,gr,vr,h),o&&(u.uv=si.getInterpolatedAttribute(o,a,c,l,h,new Nt)),s&&(u.uv1=si.getInterpolatedAttribute(s,a,c,l,h,new Nt)),r&&(u.normal=si.getInterpolatedAttribute(r,a,c,l,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new z,materialIndex:0};si.getNormal(mr,gr,vr,f.normal),u.face=f,u.barycoord=h}return u}class $e extends Ee{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,o,r,2),g("x","z","y",1,-1,t,n,-e,o,r,3),g("x","y","z",1,-1,t,e,n,o,s,4),g("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(h,2));function g(v,p,m,_,y,x,T,b,R,E,S){const M=x/R,C=T/E,O=x/2,F=T/2,V=b/2,q=R+1,Y=E+1;let ct=0,J=0;const et=new z;for(let gt=0;gt<Y;gt++){const D=gt*C-F;for(let K=0;K<q;K++){const at=K*M-O;et[v]=at*_,et[p]=D*y,et[m]=V,l.push(et.x,et.y,et.z),et[v]=0,et[p]=0,et[m]=b>0?1:-1,u.push(et.x,et.y,et.z),h.push(K/R),h.push(1-gt/E),ct+=1}}for(let gt=0;gt<E;gt++)for(let D=0;D<R;D++){const K=f+D+q*gt,at=f+D+q*(gt+1),P=f+(D+1)+q*(gt+1),Q=f+(D+1)+q*gt;c.push(K,at,Q),c.push(at,P,Q),J+=6}a.addGroup(d,J,S),d+=J,f+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function Mn(i){const t={};for(let e=0;e<i.length;e++){const n=ms(i[e]);for(const o in n)t[o]=n[o]}return t}function Zd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ph(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const $d={clone:ms,merge:Mn};var jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends _s{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class mh extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yi=new z,m0=new Nt,g0=new Nt;class Rn extends mh{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,m0,g0),e.subVectors(g0,m0)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hs*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*o/c,e-=r.offsetY*n/l,o*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qo=-90,Ho=1;class Jd extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Rn(qo,Ho,t,e);o.layers=this.layers,this.add(o);const s=new Rn(qo,Ho,t,e);s.layers=this.layers,this.add(s);const r=new Rn(qo,Ho,t,e);r.layers=this.layers,this.add(r);const a=new Rn(qo,Ho,t,e);a.layers=this.layers,this.add(a);const c=new Rn(qo,Ho,t,e);c.layers=this.layers,this.add(c);const l=new Rn(qo,Ho,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,c]=e;for(const l of e)this.remove(l);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,c),t.setRenderTarget(n,4,o),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,o),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class gh extends cn{constructor(t,e,n,o,s,r,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:us,super(t,e,n,o,s,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qd extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new gh(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new $e(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:di});s.uniforms.tEquirect.value=e;const r=new Re(o,s),a=e.minFilter;return e.minFilter===Ri&&(e.minFilter=Sn),new Jd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}const za=new z,tp=new z,ep=new he;class vo{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=za.subVectors(n,e).cross(tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(za),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ep.getNormalMatrix(t),o=this.coplanarPoint(za).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const co=new zn,yr=new z;class na{constructor(t=new vo,e=new vo,n=new vo,o=new vo,s=new vo,r=new vo){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi){const n=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],c=o[3],l=o[4],u=o[5],h=o[6],f=o[7],d=o[8],g=o[9],v=o[10],p=o[11],m=o[12],_=o[13],y=o[14],x=o[15];if(n[0].setComponents(c-s,f-l,p-d,x-m).normalize(),n[1].setComponents(c+s,f+l,p+d,x+m).normalize(),n[2].setComponents(c+r,f+u,p+g,x+_).normalize(),n[3].setComponents(c-r,f-u,p-g,x-_).normalize(),n[4].setComponents(c-a,f-h,p-v,x-y).normalize(),e===Pi)n[5].setComponents(c+a,f+h,p+v,x+y).normalize();else if(e===Wr)n[5].setComponents(a,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),co.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),co.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(co)}intersectsSprite(t){return co.center.set(0,0,0),co.radius=.7071067811865476,co.applyMatrix4(t.matrixWorld),this.intersectsSphere(co)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(yr.x=o.normal.x>0?t.max.x:t.min.x,yr.y=o.normal.y>0?t.max.y:t.min.y,yr.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(yr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function vh(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function np(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:o,remove:s,update:r}}class vn extends Ee{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),c=Math.floor(o),l=a+1,u=c+1,h=t/a,f=e/c,d=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const _=m*f-r;for(let y=0;y<l;y++){const x=y*h-s;g.push(x,-_,0),v.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){const y=_+l*m,x=_+l*(m+1),T=_+1+l*(m+1),b=_+1+l*m;d.push(y,x,b),d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.width,t.height,t.widthSegments,t.heightSegments)}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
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
#endif`,sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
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
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,em=`struct PhysicalMaterial {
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
}`,nm=`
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,lg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,_g=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,yg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Eg=`#define STANDARD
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
}`,Tg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:ip,alphahash_pars_fragment:op,alphamap_fragment:sp,alphamap_pars_fragment:rp,alphatest_fragment:ap,alphatest_pars_fragment:cp,aomap_fragment:lp,aomap_pars_fragment:up,batching_pars_vertex:hp,batching_vertex:fp,begin_vertex:dp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:vp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:_p,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:yp,color_fragment:Sp,color_pars_fragment:wp,color_pars_vertex:bp,color_vertex:Ap,common:Ep,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Rp,displacementmap_vertex:Pp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Ip,colorspace_fragment:Dp,colorspace_pars_fragment:Up,envmap_fragment:Np,envmap_common_pars_fragment:Fp,envmap_pars_fragment:zp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:$p,envmap_vertex:Vp,fog_vertex:Bp,fog_pars_vertex:kp,fog_fragment:qp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:Yp,lights_pars_begin:Zp,lights_toon_fragment:jp,lights_toon_pars_fragment:Kp,lights_phong_fragment:Jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:tm,lights_physical_pars_fragment:em,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:om,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:cm,map_fragment:lm,map_pars_fragment:um,map_particle_fragment:hm,map_particle_pars_fragment:fm,metalnessmap_fragment:dm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:vm,morphtarget_pars_vertex:xm,morphtarget_vertex:_m,normal_fragment_begin:Mm,normal_fragment_maps:ym,normal_pars_fragment:Sm,normal_pars_vertex:wm,normal_vertex:bm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Rm,opaque_fragment:Pm,packing:Lm,premultiplied_alpha_fragment:Im,project_vertex:Dm,dithering_fragment:Um,dithering_pars_fragment:Nm,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Vm,shadowmap_vertex:Bm,shadowmask_pars_fragment:km,skinbase_vertex:qm,skinning_pars_vertex:Hm,skinning_vertex:Gm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:Ym,tonemapping_fragment:Zm,tonemapping_pars_fragment:$m,transmission_fragment:jm,transmission_pars_fragment:Km,uv_pars_fragment:Jm,uv_pars_vertex:Qm,uv_vertex:tg,worldpos_vertex:eg,background_vert:ng,background_frag:ig,backgroundCube_vert:og,backgroundCube_frag:sg,cube_vert:rg,cube_frag:ag,depth_vert:cg,depth_frag:lg,distanceRGBA_vert:ug,distanceRGBA_frag:hg,equirect_vert:fg,equirect_frag:dg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:vg,meshlambert_vert:xg,meshlambert_frag:_g,meshmatcap_vert:Mg,meshmatcap_frag:yg,meshnormal_vert:Sg,meshnormal_frag:wg,meshphong_vert:bg,meshphong_frag:Ag,meshphysical_vert:Eg,meshphysical_frag:Tg,meshtoon_vert:Cg,meshtoon_frag:Rg,points_vert:Pg,points_frag:Lg,shadow_vert:Ig,shadow_frag:Dg,sprite_vert:Ug,sprite_frag:Ng},Gt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ui={basic:{uniforms:Mn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Mn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Mn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Mn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Mn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Mn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Mn([Gt.points,Gt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Mn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Mn([Gt.common,Gt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Mn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Mn([Gt.sprite,Gt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Mn([Gt.common,Gt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Mn([Gt.lights,Gt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ui.physical={uniforms:Mn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Sr={r:0,b:0,g:0},lo=new rn,Fg=new Jt;function zg(i,t,e,n,o,s,r){const a=new Zt(0);let c=s===!0?0:1,l,u,h=null,f=0,d=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function v(_){let y=!1;const x=g(_);x===null?m(a,c):x&&x.isColor&&(m(x,1),y=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(_,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===Qr)?(u===void 0&&(u=new Re(new $e(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:ms(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),lo.copy(y.backgroundRotation),lo.x*=-1,lo.y*=-1,lo.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(lo.y*=-1,lo.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(lo)),u.material.toneMapped=we.getTransfer(x.colorSpace)!==Pe,(h!==x||f!==x.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Re(new vn(2,2),new gn({name:"BackgroundMaterial",uniforms:ms(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=we.getTransfer(x.colorSpace)!==Pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(Sr,ph(i)),n.buffers.color.setClear(Sr.r,Sr.g,Sr.b,y,r)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:v,addToRenderList:p}}function Og(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=f(null);let s=o,r=!1;function a(M,C,O,F,V){let q=!1;const Y=h(F,O,C);s!==Y&&(s=Y,l(s.object)),q=d(M,F,O,V),q&&g(M,F,O,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,x(M,C,O,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,C,O){const F=O.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let q=V[C.id];q===void 0&&(q={},V[C.id]=q);let Y=q[F];return Y===void 0&&(Y=f(c()),q[F]=Y),Y}function f(M){const C=[],O=[],F=[];for(let V=0;V<e;V++)C[V]=0,O[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:F,object:M,attributes:{},index:null}}function d(M,C,O,F){const V=s.attributes,q=C.attributes;let Y=0;const ct=O.getAttributes();for(const J in ct)if(ct[J].location>=0){const gt=V[J];let D=q[J];if(D===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(D=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(D=M.instanceColor)),gt===void 0||gt.attribute!==D||D&&gt.data!==D.data)return!0;Y++}return s.attributesNum!==Y||s.index!==F}function g(M,C,O,F){const V={},q=C.attributes;let Y=0;const ct=O.getAttributes();for(const J in ct)if(ct[J].location>=0){let gt=q[J];gt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor));const D={};D.attribute=gt,gt&&gt.data&&(D.data=gt.data),V[J]=D,Y++}s.attributes=V,s.attributesNum=Y,s.index=F}function v(){const M=s.newAttributes;for(let C=0,O=M.length;C<O;C++)M[C]=0}function p(M){m(M,0)}function m(M,C){const O=s.newAttributes,F=s.enabledAttributes,V=s.attributeDivisors;O[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),V[M]!==C&&(i.vertexAttribDivisor(M,C),V[M]=C)}function _(){const M=s.newAttributes,C=s.enabledAttributes;for(let O=0,F=C.length;O<F;O++)C[O]!==M[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function y(M,C,O,F,V,q,Y){Y===!0?i.vertexAttribIPointer(M,C,O,V,q):i.vertexAttribPointer(M,C,O,F,V,q)}function x(M,C,O,F){v();const V=F.attributes,q=O.getAttributes(),Y=C.defaultAttributeValues;for(const ct in q){const J=q[ct];if(J.location>=0){let et=V[ct];if(et===void 0&&(ct==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),ct==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),et!==void 0){const gt=et.normalized,D=et.itemSize,K=t.get(et);if(K===void 0)continue;const at=K.buffer,P=K.type,Q=K.bytesPerElement,St=P===i.INT||P===i.UNSIGNED_INT||et.gpuType===pl;if(et.isInterleavedBufferAttribute){const Mt=et.data,pt=Mt.stride,At=et.offset;if(Mt.isInstancedInterleavedBuffer){for(let bt=0;bt<J.locationSize;bt++)m(J.location+bt,Mt.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let bt=0;bt<J.locationSize;bt++)p(J.location+bt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let bt=0;bt<J.locationSize;bt++)y(J.location+bt,D/J.locationSize,P,gt,pt*Q,(At+D/J.locationSize*bt)*Q,St)}else{if(et.isInstancedBufferAttribute){for(let Mt=0;Mt<J.locationSize;Mt++)m(J.location+Mt,et.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Mt=0;Mt<J.locationSize;Mt++)p(J.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Mt=0;Mt<J.locationSize;Mt++)y(J.location+Mt,D/J.locationSize,P,gt,D*Q,D/J.locationSize*Mt*Q,St)}}else if(Y!==void 0){const gt=Y[ct];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(J.location,gt);break;case 3:i.vertexAttrib3fv(J.location,gt);break;case 4:i.vertexAttrib4fv(J.location,gt);break;default:i.vertexAttrib1fv(J.location,gt)}}}}_()}function T(){E();for(const M in n){const C=n[M];for(const O in C){const F=C[O];for(const V in F)u(F[V].object),delete F[V];delete C[O]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const O in C){const F=C[O];for(const V in F)u(F[V].object),delete F[V];delete C[O]}delete n[M.id]}function R(M){for(const C in n){const O=n[C];if(O[M.id]===void 0)continue;const F=O[M.id];for(const V in F)u(F[V].object),delete F[V];delete O[M.id]}}function E(){S(),r=!0,s!==o&&(s=o,l(s.object))}function S(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Vg(i,t,e){let n;function o(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function r(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)r(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];e.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Bg(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(R){return!(R!==mn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const E=R===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==mi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Nn&&!E)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:b}}function kg(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new vo,a=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||o;return o=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!o||g===null||g.length===0||s&&!p)s?u(null):l();else{const _=s?0:n,y=_*4;let x=m.clippingState||null;c.value=x,x=u(g,f,y,d);for(let T=0;T!==y;++T)x[T]=e[T];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,x=d;y!==v;++y,x+=4)r.copy(h[y]).applyMatrix4(_,a),r.normal.toArray(p,x),p[x+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function qg(i){let t=new WeakMap;function e(r,a){return a===wc?r.mapping=us:a===bc&&(r.mapping=hs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===wc||a===bc)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Qd(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",o),e(l.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class ia extends mh{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,c=o-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Jo=4,v0=[.125,.215,.35,.446,.526,.582],Mo=20,Oa=new ia,x0=new Zt;let Va=null,Ba=0,ka=0,qa=!1;const xo=(1+Math.sqrt(5))/2,Go=1/xo,_0=[new z(-xo,Go,0),new z(xo,Go,0),new z(-Go,0,xo),new z(Go,0,xo),new z(0,xo,-Go),new z(0,xo,Go),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class M0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100){Va=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,o,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Va,Ba,ka),this._renderer.xr.enabled=qa,t.scissorTest=!1,wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Va=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Ni,format:mn,colorSpace:vs,depthBuffer:!1},o=y0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=y0(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hg(s)),this._blurMaterial=Gg(s,t,e)}return o}_compileMaterial(t){const e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,n,o){const a=new Rn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(x0),u.toneMapping=Li,u.autoClear=!1;const d=new Ao({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new Re(new $e,d);let v=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,v=!0):(d.color.copy(x0),v=!0);for(let m=0;m<6;m++){const _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const y=this._cubeSize;wr(o,_*y,m>2?y:0,y,y),u.setRenderTarget(o),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===us||t.mapping===hs;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=S0());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new Re(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;wr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Oa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_0[(o-s-1)%_0.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Re(this._lodPlanes[o],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Mo-1),v=s/g,p=isFinite(s)?1+Math.floor(u*v):Mo;p>Mo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Mo}`);const m=[];let _=0;for(let R=0;R<Mo;++R){const E=R/v,S=Math.exp(-E*E/2);m.push(S),R===0?_+=S:R<p&&(_+=2*S)}for(let R=0;R<m.length;R++)m[R]=m[R]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const x=this._sizeLods[o],T=3*x*(o>y-Jo?o-y+Jo:0),b=4*(this._cubeSize-x);wr(e,T,b,3*x,2*x),c.setRenderTarget(e),c.render(h,Oa)}}function Hg(i){const t=[],e=[],n=[];let o=i;const s=i-Jo+1+v0.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let c=1/a;r>i-Jo?c=v0[r-i+Jo-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,p=2,m=1,_=new Float32Array(v*g*d),y=new Float32Array(p*g*d),x=new Float32Array(m*g*d);for(let b=0;b<d;b++){const R=b%3*2/3-1,E=b>2?0:-1,S=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];_.set(S,v*g*b),y.set(f,p*g*b);const M=[b,b,b,b,b,b];x.set(M,m*g*b)}const T=new Ee;T.setAttribute("position",new ne(_,v)),T.setAttribute("uv",new ne(y,p)),T.setAttribute("faceIndex",new ne(x,m)),t.push(T),o>Jo&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function y0(i,t,e){const n=new gi(i,t,e);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function Gg(i,t,e){const n=new Float32Array(Mo),o=new z(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:Mo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function S0(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function w0(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function Wg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===wc||c===bc,u=c===us||c===hs;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new M0(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&o(d)?(e===null&&(e=new M0(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function o(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Xg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function Yg(i,t,e,n){const o={},s=new WeakMap;function r(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}f.removeEventListener("dispose",r),delete o[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return o[f.id]===!0||(f.addEventListener("dispose",r),o[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=h.morphAttributes;for(const g in d){const v=d[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(h){const f=[],d=h.index,g=h.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let y=0,x=_.length;y<x;y+=3){const T=_[y+0],b=_[y+1],R=_[y+2];f.push(T,b,b,R,R,T)}}else if(g!==void 0){const _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const T=y+0,b=y+1,R=y+2;f.push(T,b,b,R,R,T)}}else return;const p=new(ah(f)?dh:fh)(f,1);p.version=v;const m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Zg(i,t,e){let n;function o(f){n=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*r),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*r,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function h(f,d,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/r,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_]*v[_];e.update(m,n,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function $g(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function jg(i,t,e){const n=new WeakMap,o=new Ae;function s(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const b=new Float32Array(x*T*4*h),R=new lh(b,x,T,h);R.type=Nn,R.needsUpdate=!0;const E=y*4;for(let M=0;M<h;M++){const C=p[M],O=m[M],F=_[M],V=x*T*4*M;for(let q=0;q<C.count;q++){const Y=q*E;d===!0&&(o.fromBufferAttribute(C,q),b[V+Y+0]=o.x,b[V+Y+1]=o.y,b[V+Y+2]=o.z,b[V+Y+3]=0),g===!0&&(o.fromBufferAttribute(O,q),b[V+Y+4]=o.x,b[V+Y+5]=o.y,b[V+Y+6]=o.z,b[V+Y+7]=0),v===!0&&(o.fromBufferAttribute(F,q),b[V+Y+8]=o.x,b[V+Y+9]=o.y,b[V+Y+10]=o.z,b[V+Y+11]=F.itemSize===4?o.w:1)}}f={count:h,texture:R,size:new Nt(x,T)},n.set(a,f),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Kg(i,t,e,n){let o=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(o.get(h)!==l&&(t.update(h),o.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;o.get(f)!==l&&(f.update(),o.set(f,l))}return h}function r(){o=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}class wl extends cn{constructor(t,e,n,o,s,r,a,c,l,u=rs){if(u!==rs&&u!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===rs&&(n=Ui),n===void 0&&u===ds&&(n=fs),super(null,o,s,r,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Fn,this.minFilter=c!==void 0?c:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const xh=new cn,b0=new wl(1,1),_h=new lh,Mh=new Dd,yh=new gh,A0=[],E0=[],T0=new Float32Array(16),C0=new Float32Array(9),R0=new Float32Array(4);function Ms(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=A0[o];if(s===void 0&&(s=new Float32Array(o),A0[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oa(i,t){let e=E0[t];e===void 0&&(e=new Int32Array(t),E0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function t1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function e1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function n1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;R0.set(n),i.uniformMatrix2fv(this.addr,!1,R0),en(e,n)}}function i1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;C0.set(n),i.uniformMatrix3fv(this.addr,!1,C0),en(e,n)}}function o1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;T0.set(n),i.uniformMatrix4fv(this.addr,!1,T0),en(e,n)}}function s1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function a1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function c1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function l1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function u1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function h1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function f1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function d1(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(b0.compareFunction=rh,s=b0):s=xh,e.setTexture2D(t||s,o)}function p1(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||Mh,o)}function m1(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||yh,o)}function g1(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||_h,o)}function v1(i){switch(i){case 5126:return Jg;case 35664:return Qg;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return o1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return a1;case 35669:case 35673:return c1;case 5125:return l1;case 36294:return u1;case 36295:return h1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}function x1(i,t){i.uniform1fv(this.addr,t)}function _1(i,t){const e=Ms(t,this.size,2);i.uniform2fv(this.addr,e)}function M1(i,t){const e=Ms(t,this.size,3);i.uniform3fv(this.addr,e)}function y1(i,t){const e=Ms(t,this.size,4);i.uniform4fv(this.addr,e)}function S1(i,t){const e=Ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w1(i,t){const e=Ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b1(i,t){const e=Ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function A1(i,t){i.uniform1iv(this.addr,t)}function E1(i,t){i.uniform2iv(this.addr,t)}function T1(i,t){i.uniform3iv(this.addr,t)}function C1(i,t){i.uniform4iv(this.addr,t)}function R1(i,t){i.uniform1uiv(this.addr,t)}function P1(i,t){i.uniform2uiv(this.addr,t)}function L1(i,t){i.uniform3uiv(this.addr,t)}function I1(i,t){i.uniform4uiv(this.addr,t)}function D1(i,t,e){const n=this.cache,o=t.length,s=oa(e,o);tn(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||xh,s[r])}function U1(i,t,e){const n=this.cache,o=t.length,s=oa(e,o);tn(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||Mh,s[r])}function N1(i,t,e){const n=this.cache,o=t.length,s=oa(e,o);tn(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||yh,s[r])}function F1(i,t,e){const n=this.cache,o=t.length,s=oa(e,o);tn(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||_h,s[r])}function z1(i){switch(i){case 5126:return x1;case 35664:return _1;case 35665:return M1;case 35666:return y1;case 35674:return S1;case 35675:return w1;case 35676:return b1;case 5124:case 35670:return A1;case 35667:case 35671:return E1;case 35668:case 35672:return T1;case 35669:case 35673:return C1;case 5125:return R1;case 36294:return P1;case 36295:return L1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return F1}}class O1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v1(e.type)}}class V1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z1(e.type)}}class B1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const Ha=/(\w+)(\])?(\[|\.)?/g;function P0(i,t){i.seq.push(t),i.map[t.id]=t}function k1(i,t,e){const n=i.name,o=n.length;for(Ha.lastIndex=0;;){const s=Ha.exec(n),r=Ha.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===o){P0(e,l===void 0?new O1(a,i,t):new V1(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new B1(a),P0(e,h)),e=h}}}class kr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);k1(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function L0(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const q1=37297;let H1=0;function G1(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const I0=new he;function W1(i){we._getMatrix(I0,we.workingColorSpace,i);const t=`mat3( ${I0.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function D0(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+G1(i.getShaderSource(t),r)}else return o}function X1(i,t){const e=W1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Y1(i,t){let e;switch(t){case Gf:e="Linear";break;case Wf:e="Reinhard";break;case Xf:e="Cineon";break;case Yf:e="ACESFilmic";break;case $f:e="AgX";break;case jf:e="Neutral";break;case Zf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const br=new z;function Z1(){we.getLuminanceCoefficients(br);const i=br.x.toFixed(4),t=br.y.toFixed(4),e=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function j1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function K1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Bs(i){return i!==""}function U0(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function N0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const J1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(i){return i.replace(J1,tv)}const Q1=new Map;function tv(i,t){let e=se[t];if(e===void 0){const n=Q1.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jc(e)}const ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F0(i){return i.replace(ev,nv)}function nv(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function z0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function iv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function ov(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case hs:t="ENVMAP_TYPE_CUBE";break;case Qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case hs:t="ENVMAP_MODE_REFRACTION";break}return t}function rv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zu:t="ENVMAP_BLENDING_MULTIPLY";break;case qf:t="ENVMAP_BLENDING_MIX";break;case Hf:t="ENVMAP_BLENDING_ADD";break}return t}function av(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cv(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=iv(e),l=ov(e),u=sv(e),h=rv(e),f=av(e),d=$1(e),g=j1(s),v=o.createProgram();let p,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),m.length>0&&(m+=`
`)):(p=[z0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),m=[z0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?se.tonemapping_pars_fragment:"",e.toneMapping!==Li?Y1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,X1("linearToOutputTexel",e.outputColorSpace),Z1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),r=Jc(r),r=U0(r,e),r=N0(r,e),a=Jc(a),a=U0(a,e),a=N0(a,e),r=F0(r),a=F0(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=_+p+r,x=_+m+a,T=L0(o,o.VERTEX_SHADER,y),b=L0(o,o.FRAGMENT_SHADER,x);o.attachShader(v,T),o.attachShader(v,b),e.index0AttributeName!==void 0?o.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(v,0,"position"),o.linkProgram(v);function R(C){if(i.debug.checkShaderErrors){const O=o.getProgramInfoLog(v).trim(),F=o.getShaderInfoLog(T).trim(),V=o.getShaderInfoLog(b).trim();let q=!0,Y=!0;if(o.getProgramParameter(v,o.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,v,T,b);else{const ct=D0(o,T,"vertex"),J=D0(o,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(v,o.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+ct+`
`+J)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||V==="")&&(Y=!1);Y&&(C.diagnostics={runnable:q,programLog:O,vertexShader:{log:F,prefix:p},fragmentShader:{log:V,prefix:m}})}o.deleteShader(T),o.deleteShader(b),E=new kr(o,v),S=K1(o,v)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(v,q1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=b,this}let lv=0;class uv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new hv(t),e.set(t,n)),n}}class hv{constructor(t){this.id=lv++,this.code=t,this.usedTimes=0}}function fv(i,t,e,n,o,s,r){const a=new uh,c=new uv,l=new Set,u=[],h=o.logarithmicDepthBuffer,f=o.vertexTextures;let d=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,M,C,O,F){const V=O.fog,q=F.geometry,Y=S.isMeshStandardMaterial?O.environment:null,ct=(S.isMeshStandardMaterial?e:t).get(S.envMap||Y),J=ct&&ct.mapping===Qr?ct.image.height:null,et=g[S.type];S.precision!==null&&(d=o.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const gt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,D=gt!==void 0?gt.length:0;let K=0;q.morphAttributes.position!==void 0&&(K=1),q.morphAttributes.normal!==void 0&&(K=2),q.morphAttributes.color!==void 0&&(K=3);let at,P,Q,St;if(et){const fe=ui[et];at=fe.vertexShader,P=fe.fragmentShader}else at=S.vertexShader,P=S.fragmentShader,c.update(S),Q=c.getVertexShaderID(S),St=c.getFragmentShaderID(S);const Mt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),At=F.isInstancedMesh===!0,bt=F.isBatchedMesh===!0,Ot=!!S.map,rt=!!S.matcap,Et=!!ct,U=!!S.aoMap,Vt=!!S.lightMap,B=!!S.bumpMap,nt=!!S.normalMap,L=!!S.displacementMap,Z=!!S.emissiveMap,N=!!S.metalnessMap,A=!!S.roughnessMap,w=S.anisotropy>0,j=S.clearcoat>0,st=S.dispersion>0,_t=S.iridescence>0,lt=S.sheen>0,zt=S.transmission>0,Dt=w&&!!S.anisotropyMap,$=j&&!!S.clearcoatMap,yt=j&&!!S.clearcoatNormalMap,tt=j&&!!S.clearcoatRoughnessMap,ut=_t&&!!S.iridescenceMap,Ft=_t&&!!S.iridescenceThicknessMap,xt=lt&&!!S.sheenColorMap,G=lt&&!!S.sheenRoughnessMap,Ht=!!S.specularMap,qt=!!S.specularColorMap,jt=!!S.specularIntensityMap,W=zt&&!!S.transmissionMap,Ut=zt&&!!S.thicknessMap,ht=!!S.gradientMap,wt=!!S.alphaMap,Lt=S.alphaTest>0,Rt=!!S.alphaHash,Bt=!!S.extensions;let ue=Li;S.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(ue=i.toneMapping);const De={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:at,fragmentShader:P,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:St,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:bt,batchingColor:bt&&F._colorsTexture!==null,instancing:At,instancingColor:At&&F.instanceColor!==null,instancingMorph:At&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:vs,alphaToCoverage:!!S.alphaToCoverage,map:Ot,matcap:rt,envMap:Et,envMapMode:Et&&ct.mapping,envMapCubeUVHeight:J,aoMap:U,lightMap:Vt,bumpMap:B,normalMap:nt,displacementMap:f&&L,emissiveMap:Z,normalMapObjectSpace:nt&&S.normalMapType===ed,normalMapTangentSpace:nt&&S.normalMapType===sh,metalnessMap:N,roughnessMap:A,anisotropy:w,anisotropyMap:Dt,clearcoat:j,clearcoatMap:$,clearcoatNormalMap:yt,clearcoatRoughnessMap:tt,dispersion:st,iridescence:_t,iridescenceMap:ut,iridescenceThicknessMap:Ft,sheen:lt,sheenColorMap:xt,sheenRoughnessMap:G,specularMap:Ht,specularColorMap:qt,specularIntensityMap:jt,transmission:zt,transmissionMap:W,thicknessMap:Ut,gradientMap:ht,opaque:S.transparent===!1&&S.blending===ss&&S.alphaToCoverage===!1,alphaMap:wt,alphaTest:Lt,alphaHash:Rt,combine:S.combine,mapUv:Ot&&v(S.map.channel),aoMapUv:U&&v(S.aoMap.channel),lightMapUv:Vt&&v(S.lightMap.channel),bumpMapUv:B&&v(S.bumpMap.channel),normalMapUv:nt&&v(S.normalMap.channel),displacementMapUv:L&&v(S.displacementMap.channel),emissiveMapUv:Z&&v(S.emissiveMap.channel),metalnessMapUv:N&&v(S.metalnessMap.channel),roughnessMapUv:A&&v(S.roughnessMap.channel),anisotropyMapUv:Dt&&v(S.anisotropyMap.channel),clearcoatMapUv:$&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:yt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:G&&v(S.sheenRoughnessMap.channel),specularMapUv:Ht&&v(S.specularMap.channel),specularColorMapUv:qt&&v(S.specularColorMap.channel),specularIntensityMapUv:jt&&v(S.specularIntensityMap.channel),transmissionMapUv:W&&v(S.transmissionMap.channel),thicknessMapUv:Ut&&v(S.thicknessMap.channel),alphaMapUv:wt&&v(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(nt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(Ot||wt),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:pt,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:K,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ot&&S.map.isVideoTexture===!0&&we.getTransfer(S.map.colorSpace)===Pe,decodeVideoTextureEmissive:Z&&S.emissiveMap.isVideoTexture===!0&&we.getTransfer(S.emissiveMap.colorSpace)===Pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ze,flipSided:S.side===wn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function m(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(_(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const M=g[S.type];let C;if(M){const O=ui[M];C=$d.clone(O.uniforms)}else C=S.uniforms;return C}function T(S,M){let C;for(let O=0,F=u.length;O<F;O++){const V=u[O];if(V.cacheKey===M){C=V,++C.usedTimes;break}}return C===void 0&&(C=new cv(i,M,S,s),u.push(C)),C}function b(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function R(S){c.remove(S)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:u,dispose:E}}function dv(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,c){i.get(r)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function pv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function O0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function V0(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(h,f,d,g,v,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=p),t++,m}function a(h,f,d,g,v,p){const m=r(h,f,d,g,v,p);d.transmission>0?n.push(m):d.transparent===!0?o.push(m):e.push(m)}function c(h,f,d,g,v,p){const m=r(h,f,d,g,v,p);d.transmission>0?n.unshift(m):d.transparent===!0?o.unshift(m):e.unshift(m)}function l(h,f){e.length>1&&e.sort(h||pv),n.length>1&&n.sort(f||O0),o.length>1&&o.sort(f||O0)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:c,finish:u,sort:l}}function mv(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new V0,i.set(n,[r])):o>=s.length?(r=new V0,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function gv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Zt};break;case"SpotLight":e={position:new z,direction:new z,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function vv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let xv=0;function _v(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mv(i){const t=new gv,e=vv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const o=new z,s=new Jt,r=new Jt;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,_=0,y=0,x=0,T=0,b=0,R=0;l.sort(_v);for(let S=0,M=l.length;S<M;S++){const C=l[S],O=C.color,F=C.intensity,V=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=O.r*F,h+=O.g*F,f+=O.b*F;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(C.sh.coefficients[Y],F);R++}else if(C.isDirectionalLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const ct=C.shadow,J=e.get(C);J.shadowIntensity=ct.intensity,J.shadowBias=ct.bias,J.shadowNormalBias=ct.normalBias,J.shadowRadius=ct.radius,J.shadowMapSize=ct.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=Y,d++}else if(C.isSpotLight){const Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(O).multiplyScalar(F),Y.distance=V,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,n.spot[v]=Y;const ct=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,ct.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[v]=ct.matrix,C.castShadow){const J=e.get(C);J.shadowIntensity=ct.intensity,J.shadowBias=ct.bias,J.shadowNormalBias=ct.normalBias,J.shadowRadius=ct.radius,J.shadowMapSize=ct.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=q,x++}v++}else if(C.isRectAreaLight){const Y=t.get(C);Y.color.copy(O).multiplyScalar(F),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=Y,p++}else if(C.isPointLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){const ct=C.shadow,J=e.get(C);J.shadowIntensity=ct.intensity,J.shadowBias=ct.bias,J.shadowNormalBias=ct.normalBias,J.shadowRadius=ct.radius,J.shadowMapSize=ct.mapSize,J.shadowCameraNear=ct.camera.near,J.shadowCameraFar=ct.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=Y,g++}else if(C.isHemisphereLight){const Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(F),Y.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[m]=Y,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==p||E.hemiLength!==m||E.numDirectionalShadows!==_||E.numPointShadows!==y||E.numSpotShadows!==x||E.numSpotMaps!==T||E.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=R,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=p,E.hemiLength=m,E.numDirectionalShadows=_,E.numPointShadows=y,E.numSpotShadows=x,E.numSpotMaps=T,E.numLightProbes=R,n.version=xv++)}function c(l,u){let h=0,f=0,d=0,g=0,v=0;const p=u.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){const y=l[m];if(y.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(p),h++}else if(y.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(p),d++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),r.identity(),s.copy(y.matrixWorld),s.premultiply(p),r.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function B0(i){const t=new Mv(i),e=[],n=[];function o(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function yv(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new B0(i),t.set(o,[a])):s>=r.length?(a=new B0(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Sv extends _s{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wv extends _s{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`;function Ev(i,t,e){let n=new na;const o=new Nt,s=new Nt,r=new Ae,a=new Sv({depthPacking:td}),c=new wv,l={},u=e.maxTextureSize,h={[Qi]:wn,[wn]:Qi,[Ze]:Ze},f=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:bv,fragmentShader:Av}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ee;g.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Re(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gu;let m=this.type;this.render=function(b,R,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(di),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const F=m!==Ei&&this.type===Ei,V=m===Ei&&this.type!==Ei;for(let q=0,Y=b.length;q<Y;q++){const ct=b[q],J=ct.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;o.copy(J.mapSize);const et=J.getFrameExtents();if(o.multiply(et),s.copy(J.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(s.x=Math.floor(u/et.x),o.x=s.x*et.x,J.mapSize.x=s.x),o.y>u&&(s.y=Math.floor(u/et.y),o.y=s.y*et.y,J.mapSize.y=s.y)),J.map===null||F===!0||V===!0){const D=this.type!==Ei?{minFilter:Fn,magFilter:Fn}:{};J.map!==null&&J.map.dispose(),J.map=new gi(o.x,o.y,D),J.map.texture.name=ct.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();const gt=J.getViewportCount();for(let D=0;D<gt;D++){const K=J.getViewport(D);r.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),O.viewport(r),J.updateMatrices(ct,D),n=J.getFrustum(),x(R,E,J.camera,ct,this.type)}J.isPointLightShadow!==!0&&this.type===Ei&&_(J,E),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(S,M,C)};function _(b,R){const E=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new gi(o.x,o.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(R,null,E,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(R,null,E,d,v,null)}function y(b,R,E,S){let M=null;const C=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)M=C;else if(M=E.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const O=M.uuid,F=R.uuid;let V=l[O];V===void 0&&(V={},l[O]=V);let q=V[F];q===void 0&&(q=M.clone(),V[F]=q,R.addEventListener("dispose",T)),M=q}if(M.visible=R.visible,M.wireframe=R.wireframe,S===Ei?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=i.properties.get(M);O.light=E}return M}function x(b,R,E,S,M){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Ei)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const F=t.update(b),V=b.material;if(Array.isArray(V)){const q=F.groups;for(let Y=0,ct=q.length;Y<ct;Y++){const J=q[Y],et=V[J.materialIndex];if(et&&et.visible){const gt=y(b,et,S,M);b.onBeforeShadow(i,b,R,E,F,gt,J),i.renderBufferDirect(E,null,F,gt,b,J),b.onAfterShadow(i,b,R,E,F,gt,J)}}}else if(V.visible){const q=y(b,V,S,M);b.onBeforeShadow(i,b,R,E,F,q,null),i.renderBufferDirect(E,null,F,q,b,null),b.onAfterShadow(i,b,R,E,F,q,null)}}const O=b.children;for(let F=0,V=O.length;F<V;F++)x(O[F],R,E,S,M)}function T(b){b.target.removeEventListener("dispose",T);for(const E in l){const S=l[E],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Tv={[gc]:vc,[xc]:yc,[_c]:Sc,[ls]:Mc,[vc]:gc,[yc]:xc,[Sc]:_c,[Mc]:ls};function Cv(i,t){function e(){let W=!1;const Ut=new Ae;let ht=null;const wt=new Ae(0,0,0,0);return{setMask:function(Lt){ht!==Lt&&!W&&(i.colorMask(Lt,Lt,Lt,Lt),ht=Lt)},setLocked:function(Lt){W=Lt},setClear:function(Lt,Rt,Bt,ue,De){De===!0&&(Lt*=ue,Rt*=ue,Bt*=ue),Ut.set(Lt,Rt,Bt,ue),wt.equals(Ut)===!1&&(i.clearColor(Lt,Rt,Bt,ue),wt.copy(Ut))},reset:function(){W=!1,ht=null,wt.set(-1,0,0,0)}}}function n(){let W=!1,Ut=!1,ht=null,wt=null,Lt=null;return{setReversed:function(Rt){if(Ut!==Rt){const Bt=t.get("EXT_clip_control");Ut?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const ue=Lt;Lt=null,this.setClear(ue)}Ut=Rt},getReversed:function(){return Ut},setTest:function(Rt){Rt?Mt(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(Rt){ht!==Rt&&!W&&(i.depthMask(Rt),ht=Rt)},setFunc:function(Rt){if(Ut&&(Rt=Tv[Rt]),wt!==Rt){switch(Rt){case gc:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case xc:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case _c:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case yc:i.depthFunc(i.GREATER);break;case Sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Rt}},setLocked:function(Rt){W=Rt},setClear:function(Rt){Lt!==Rt&&(Ut&&(Rt=1-Rt),i.clearDepth(Rt),Lt=Rt)},reset:function(){W=!1,ht=null,wt=null,Lt=null,Ut=!1}}}function o(){let W=!1,Ut=null,ht=null,wt=null,Lt=null,Rt=null,Bt=null,ue=null,De=null;return{setTest:function(fe){W||(fe?Mt(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(fe){Ut!==fe&&!W&&(i.stencilMask(fe),Ut=fe)},setFunc:function(fe,Fe,Pn){(ht!==fe||wt!==Fe||Lt!==Pn)&&(i.stencilFunc(fe,Fe,Pn),ht=fe,wt=Fe,Lt=Pn)},setOp:function(fe,Fe,Pn){(Rt!==fe||Bt!==Fe||ue!==Pn)&&(i.stencilOp(fe,Fe,Pn),Rt=fe,Bt=Fe,ue=Pn)},setLocked:function(fe){W=fe},setClear:function(fe){De!==fe&&(i.clearStencil(fe),De=fe)},reset:function(){W=!1,Ut=null,ht=null,wt=null,Lt=null,Rt=null,Bt=null,ue=null,De=null}}}const s=new e,r=new n,a=new o,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,_=null,y=null,x=null,T=null,b=null,R=new Zt(0,0,0),E=0,S=!1,M=null,C=null,O=null,F=null,V=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ct=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(J)[1]),Y=ct>=1):J.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Y=ct>=2);let et=null,gt={};const D=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),at=new Ae().fromArray(D),P=new Ae().fromArray(K);function Q(W,Ut,ht,wt){const Lt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(W,Rt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<ht;Bt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Ut,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(Ut+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Rt}const St={};St[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),r.setFunc(ls),B(!1),nt(Hl),Mt(i.CULL_FACE),U(di);function Mt(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function pt(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function At(W,Ut){return h[W]!==Ut?(i.bindFramebuffer(W,Ut),h[W]=Ut,W===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ut),W===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ut),!0):!1}function bt(W,Ut){let ht=d,wt=!1;if(W){ht=f.get(Ut),ht===void 0&&(ht=[],f.set(Ut,ht));const Lt=W.textures;if(ht.length!==Lt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Bt=Lt.length;Rt<Bt;Rt++)ht[Rt]=i.COLOR_ATTACHMENT0+Rt;ht.length=Lt.length,wt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,wt=!0);wt&&i.drawBuffers(ht)}function Ot(W){return g!==W?(i.useProgram(W),g=W,!0):!1}const rt={[_o]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};rt[Cf]=i.MIN,rt[Rf]=i.MAX;const Et={[Pf]:i.ZERO,[Yu]:i.ONE,[Lf]:i.SRC_COLOR,[mc]:i.SRC_ALPHA,[zf]:i.SRC_ALPHA_SATURATE,[Nf]:i.DST_COLOR,[Df]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[Gr]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[Uf]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[Vf]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function U(W,Ut,ht,wt,Lt,Rt,Bt,ue,De,fe){if(W===di){v===!0&&(pt(i.BLEND),v=!1);return}if(v===!1&&(Mt(i.BLEND),v=!0),W!==Xu){if(W!==p||fe!==S){if((m!==_o||x!==_o)&&(i.blendEquation(i.FUNC_ADD),m=_o,x=_o),fe)switch(W){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,y=null,T=null,b=null,R.set(0,0,0),E=0,p=W,S=fe}return}Lt=Lt||Ut,Rt=Rt||ht,Bt=Bt||wt,(Ut!==m||Lt!==x)&&(i.blendEquationSeparate(rt[Ut],rt[Lt]),m=Ut,x=Lt),(ht!==_||wt!==y||Rt!==T||Bt!==b)&&(i.blendFuncSeparate(Et[ht],Et[wt],Et[Rt],Et[Bt]),_=ht,y=wt,T=Rt,b=Bt),(ue.equals(R)===!1||De!==E)&&(i.blendColor(ue.r,ue.g,ue.b,De),R.copy(ue),E=De),p=W,S=!1}function Vt(W,Ut){W.side===Ze?pt(i.CULL_FACE):Mt(i.CULL_FACE);let ht=W.side===wn;Ut&&(ht=!ht),B(ht),W.blending===ss&&W.transparent===!1?U(di):U(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),r.setFunc(W.depthFunc),r.setTest(W.depthTest),r.setMask(W.depthWrite),s.setMask(W.colorWrite);const wt=W.stencilWrite;a.setTest(wt),wt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Z(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function B(W){M!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),M=W)}function nt(W){W!==bf?(Mt(i.CULL_FACE),W!==C&&(W===Hl?i.cullFace(i.BACK):W===Af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),C=W}function L(W){W!==O&&(Y&&i.lineWidth(W),O=W)}function Z(W,Ut,ht){W?(Mt(i.POLYGON_OFFSET_FILL),(F!==Ut||V!==ht)&&(i.polygonOffset(Ut,ht),F=Ut,V=ht)):pt(i.POLYGON_OFFSET_FILL)}function N(W){W?Mt(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function A(W){W===void 0&&(W=i.TEXTURE0+q-1),et!==W&&(i.activeTexture(W),et=W)}function w(W,Ut,ht){ht===void 0&&(et===null?ht=i.TEXTURE0+q-1:ht=et);let wt=gt[ht];wt===void 0&&(wt={type:void 0,texture:void 0},gt[ht]=wt),(wt.type!==W||wt.texture!==Ut)&&(et!==ht&&(i.activeTexture(ht),et=ht),i.bindTexture(W,Ut||St[W]),wt.type=W,wt.texture=Ut)}function j(){const W=gt[et];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _t(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ut(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xt(W){at.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),at.copy(W))}function G(W){P.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),P.copy(W))}function Ht(W,Ut){let ht=l.get(Ut);ht===void 0&&(ht=new WeakMap,l.set(Ut,ht));let wt=ht.get(W);wt===void 0&&(wt=i.getUniformBlockIndex(Ut,W.name),ht.set(W,wt))}function qt(W,Ut){const wt=l.get(Ut).get(W);c.get(Ut)!==wt&&(i.uniformBlockBinding(Ut,wt,W.__bindingPointIndex),c.set(Ut,wt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},et=null,gt={},h={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,_=null,y=null,x=null,T=null,b=null,R=new Zt(0,0,0),E=0,S=!1,M=null,C=null,O=null,F=null,V=null,at.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Mt,disable:pt,bindFramebuffer:At,drawBuffers:bt,useProgram:Ot,setBlending:U,setMaterial:Vt,setFlipSided:B,setCullFace:nt,setLineWidth:L,setPolygonOffset:Z,setScissorTest:N,activeTexture:A,bindTexture:w,unbindTexture:j,compressedTexImage2D:st,compressedTexImage3D:_t,texImage2D:ut,texImage3D:Ft,updateUBOMapping:Ht,uniformBlockBinding:qt,texStorage2D:yt,texStorage3D:tt,texSubImage2D:lt,texSubImage3D:zt,compressedTexSubImage2D:Dt,compressedTexSubImage3D:$,scissor:xt,viewport:G,reset:jt}}function k0(i,t,e,n){const o=Rv(n);switch(e){case Qu:return i*t;case eh:return i*t;case nh:return i*t*2;case vl:return i*t/o.components*o.byteLength;case ta:return i*t/o.components*o.byteLength;case ih:return i*t*2/o.components*o.byteLength;case xl:return i*t*2/o.components*o.byteLength;case th:return i*t*3/o.components*o.byteLength;case mn:return i*t*4/o.components*o.byteLength;case _l:return i*t*4/o.components*o.byteLength;case Fr:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Or:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case Ec:case Cc:return Math.max(i,8)*Math.max(t,8)/2;case Pc:case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Br:case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oh:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rv(i){switch(i){case mi:case ju:return{byteLength:1,components:1};case $s:case Ku:case Ni:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Ui:case pl:case Nn:return{byteLength:4,components:1};case Ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Pv(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return d?new OffscreenCanvas(A,w):js("canvas")}function v(A,w,j){let st=1;const _t=N(A);if((_t.width>j||_t.height>j)&&(st=j/Math.max(_t.width,_t.height)),st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const lt=Math.floor(st*_t.width),zt=Math.floor(st*_t.height);h===void 0&&(h=g(lt,zt));const Dt=w?g(lt,zt):h;return Dt.width=lt,Dt.height=zt,Dt.getContext("2d").drawImage(A,0,0,lt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+lt+"x"+zt+")."),Dt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),A;return A}function p(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,w,j,st,_t=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let lt=w;if(w===i.RED&&(j===i.FLOAT&&(lt=i.R32F),j===i.HALF_FLOAT&&(lt=i.R16F),j===i.UNSIGNED_BYTE&&(lt=i.R8)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(lt=i.R8UI),j===i.UNSIGNED_SHORT&&(lt=i.R16UI),j===i.UNSIGNED_INT&&(lt=i.R32UI),j===i.BYTE&&(lt=i.R8I),j===i.SHORT&&(lt=i.R16I),j===i.INT&&(lt=i.R32I)),w===i.RG&&(j===i.FLOAT&&(lt=i.RG32F),j===i.HALF_FLOAT&&(lt=i.RG16F),j===i.UNSIGNED_BYTE&&(lt=i.RG8)),w===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(lt=i.RG8UI),j===i.UNSIGNED_SHORT&&(lt=i.RG16UI),j===i.UNSIGNED_INT&&(lt=i.RG32UI),j===i.BYTE&&(lt=i.RG8I),j===i.SHORT&&(lt=i.RG16I),j===i.INT&&(lt=i.RG32I)),w===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),j===i.UNSIGNED_INT&&(lt=i.RGB32UI),j===i.BYTE&&(lt=i.RGB8I),j===i.SHORT&&(lt=i.RGB16I),j===i.INT&&(lt=i.RGB32I)),w===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),j===i.UNSIGNED_INT&&(lt=i.RGBA32UI),j===i.BYTE&&(lt=i.RGBA8I),j===i.SHORT&&(lt=i.RGBA16I),j===i.INT&&(lt=i.RGBA32I)),w===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),w===i.RGBA){const zt=_t?ea:we.getTransfer(st);j===i.FLOAT&&(lt=i.RGBA32F),j===i.HALF_FLOAT&&(lt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(lt=zt===Pe?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(A,w){let j;return A?w===null||w===Ui||w===fs?j=i.DEPTH24_STENCIL8:w===Nn?j=i.DEPTH32F_STENCIL8:w===$s&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===fs?j=i.DEPTH_COMPONENT24:w===Nn?j=i.DEPTH_COMPONENT32F:w===$s&&(j=i.DEPTH_COMPONENT16),j}function T(A,w){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==Fn&&A.minFilter!==Sn?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function b(A){const w=A.target;w.removeEventListener("dispose",b),E(w),w.isVideoTexture&&u.delete(w)}function R(A){const w=A.target;w.removeEventListener("dispose",R),M(w)}function E(A){const w=n.get(A);if(w.__webglInit===void 0)return;const j=A.source,st=f.get(j);if(st){const _t=st[w.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&S(A),Object.keys(st).length===0&&f.delete(j)}n.remove(A)}function S(A){const w=n.get(A);i.deleteTexture(w.__webglTexture);const j=A.source,st=f.get(j);delete st[w.__cacheKey],r.memory.textures--}function M(A){const w=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(w.__webglFramebuffer[st]))for(let _t=0;_t<w.__webglFramebuffer[st].length;_t++)i.deleteFramebuffer(w.__webglFramebuffer[st][_t]);else i.deleteFramebuffer(w.__webglFramebuffer[st]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[st])}else{if(Array.isArray(w.__webglFramebuffer))for(let st=0;st<w.__webglFramebuffer.length;st++)i.deleteFramebuffer(w.__webglFramebuffer[st]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let st=0;st<w.__webglColorRenderbuffer.length;st++)w.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[st]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const j=A.textures;for(let st=0,_t=j.length;st<_t;st++){const lt=n.get(j[st]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),r.memory.textures--),n.remove(j[st])}n.remove(A)}let C=0;function O(){C=0}function F(){const A=C;return A>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+o.maxTextures),C+=1,A}function V(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function q(A,w){const j=n.get(A);if(A.isVideoTexture&&L(A),A.isRenderTargetTexture===!1&&A.version>0&&j.__version!==A.version){const st=A.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{P(j,A,w);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function Y(A,w){const j=n.get(A);if(A.version>0&&j.__version!==A.version){P(j,A,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function ct(A,w){const j=n.get(A);if(A.version>0&&j.__version!==A.version){P(j,A,w);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function J(A,w){const j=n.get(A);if(A.version>0&&j.__version!==A.version){Q(j,A,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}const et={[Zs]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Ac]:i.MIRRORED_REPEAT},gt={[Fn]:i.NEAREST,[Jf]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[va]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},D={[nd]:i.NEVER,[cd]:i.ALWAYS,[id]:i.LESS,[rh]:i.LEQUAL,[od]:i.EQUAL,[ad]:i.GEQUAL,[sd]:i.GREATER,[rd]:i.NOTEQUAL};function K(A,w){if(w.type===Nn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Sn||w.magFilter===va||w.magFilter===or||w.magFilter===Ri||w.minFilter===Sn||w.minFilter===va||w.minFilter===or||w.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,et[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,et[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,et[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,gt[w.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,gt[w.minFilter]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,D[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Fn||w.minFilter!==or&&w.minFilter!==Ri||w.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function at(A,w){let j=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",b));const st=w.source;let _t=f.get(st);_t===void 0&&(_t={},f.set(st,_t));const lt=V(w);if(lt!==A.__cacheKey){_t[lt]===void 0&&(_t[lt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,j=!0),_t[lt].usedTimes++;const zt=_t[A.__cacheKey];zt!==void 0&&(_t[A.__cacheKey].usedTimes--,zt.usedTimes===0&&S(w)),A.__cacheKey=lt,A.__webglTexture=_t[lt].texture}return j}function P(A,w,j){let st=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=i.TEXTURE_3D);const _t=at(A,w),lt=w.source;e.bindTexture(st,A.__webglTexture,i.TEXTURE0+j);const zt=n.get(lt);if(lt.version!==zt.__version||_t===!0){e.activeTexture(i.TEXTURE0+j);const Dt=we.getPrimaries(we.workingColorSpace),$=w.colorSpace===Ti?null:we.getPrimaries(w.colorSpace),yt=w.colorSpace===Ti||Dt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let tt=v(w.image,!1,o.maxTextureSize);tt=Z(w,tt);const ut=s.convert(w.format,w.colorSpace),Ft=s.convert(w.type);let xt=y(w.internalFormat,ut,Ft,w.colorSpace,w.isVideoTexture);K(st,w);let G;const Ht=w.mipmaps,qt=w.isVideoTexture!==!0,jt=zt.__version===void 0||_t===!0,W=lt.dataReady,Ut=T(w,tt);if(w.isDepthTexture)xt=x(w.format===ds,w.type),jt&&(qt?e.texStorage2D(i.TEXTURE_2D,1,xt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,xt,tt.width,tt.height,0,ut,Ft,null));else if(w.isDataTexture)if(Ht.length>0){qt&&jt&&e.texStorage2D(i.TEXTURE_2D,Ut,xt,Ht[0].width,Ht[0].height);for(let ht=0,wt=Ht.length;ht<wt;ht++)G=Ht[ht],qt?W&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,G.width,G.height,ut,Ft,G.data):e.texImage2D(i.TEXTURE_2D,ht,xt,G.width,G.height,0,ut,Ft,G.data);w.generateMipmaps=!1}else qt?(jt&&e.texStorage2D(i.TEXTURE_2D,Ut,xt,tt.width,tt.height),W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,ut,Ft,tt.data)):e.texImage2D(i.TEXTURE_2D,0,xt,tt.width,tt.height,0,ut,Ft,tt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){qt&&jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,xt,Ht[0].width,Ht[0].height,tt.depth);for(let ht=0,wt=Ht.length;ht<wt;ht++)if(G=Ht[ht],w.format!==mn)if(ut!==null)if(qt){if(W)if(w.layerUpdates.size>0){const Lt=k0(G.width,G.height,w.format,w.type);for(const Rt of w.layerUpdates){const Bt=G.data.subarray(Rt*Lt/G.data.BYTES_PER_ELEMENT,(Rt+1)*Lt/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Rt,G.width,G.height,1,ut,Bt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,G.width,G.height,tt.depth,ut,G.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,xt,G.width,G.height,tt.depth,0,G.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,G.width,G.height,tt.depth,ut,Ft,G.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,xt,G.width,G.height,tt.depth,0,ut,Ft,G.data)}else{qt&&jt&&e.texStorage2D(i.TEXTURE_2D,Ut,xt,Ht[0].width,Ht[0].height);for(let ht=0,wt=Ht.length;ht<wt;ht++)G=Ht[ht],w.format!==mn?ut!==null?qt?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,G.width,G.height,ut,G.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,xt,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?W&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,G.width,G.height,ut,Ft,G.data):e.texImage2D(i.TEXTURE_2D,ht,xt,G.width,G.height,0,ut,Ft,G.data)}else if(w.isDataArrayTexture)if(qt){if(jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,xt,tt.width,tt.height,tt.depth),W)if(w.layerUpdates.size>0){const ht=k0(tt.width,tt.height,w.format,w.type);for(const wt of w.layerUpdates){const Lt=tt.data.subarray(wt*ht/tt.data.BYTES_PER_ELEMENT,(wt+1)*ht/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,tt.width,tt.height,1,ut,Ft,Lt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ut,Ft,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,tt.width,tt.height,tt.depth,0,ut,Ft,tt.data);else if(w.isData3DTexture)qt?(jt&&e.texStorage3D(i.TEXTURE_3D,Ut,xt,tt.width,tt.height,tt.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ut,Ft,tt.data)):e.texImage3D(i.TEXTURE_3D,0,xt,tt.width,tt.height,tt.depth,0,ut,Ft,tt.data);else if(w.isFramebufferTexture){if(jt)if(qt)e.texStorage2D(i.TEXTURE_2D,Ut,xt,tt.width,tt.height);else{let ht=tt.width,wt=tt.height;for(let Lt=0;Lt<Ut;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,xt,ht,wt,0,ut,Ft,null),ht>>=1,wt>>=1}}else if(Ht.length>0){if(qt&&jt){const ht=N(Ht[0]);e.texStorage2D(i.TEXTURE_2D,Ut,xt,ht.width,ht.height)}for(let ht=0,wt=Ht.length;ht<wt;ht++)G=Ht[ht],qt?W&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,ut,Ft,G):e.texImage2D(i.TEXTURE_2D,ht,xt,ut,Ft,G);w.generateMipmaps=!1}else if(qt){if(jt){const ht=N(tt);e.texStorage2D(i.TEXTURE_2D,Ut,xt,ht.width,ht.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Ft,tt)}else e.texImage2D(i.TEXTURE_2D,0,xt,ut,Ft,tt);p(w)&&m(st),zt.__version=lt.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Q(A,w,j){if(w.image.length!==6)return;const st=at(A,w),_t=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+j);const lt=n.get(_t);if(_t.version!==lt.__version||st===!0){e.activeTexture(i.TEXTURE0+j);const zt=we.getPrimaries(we.workingColorSpace),Dt=w.colorSpace===Ti?null:we.getPrimaries(w.colorSpace),$=w.colorSpace===Ti||zt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const yt=w.isCompressedTexture||w.image[0].isCompressedTexture,tt=w.image[0]&&w.image[0].isDataTexture,ut=[];for(let wt=0;wt<6;wt++)!yt&&!tt?ut[wt]=v(w.image[wt],!0,o.maxCubemapSize):ut[wt]=tt?w.image[wt].image:w.image[wt],ut[wt]=Z(w,ut[wt]);const Ft=ut[0],xt=s.convert(w.format,w.colorSpace),G=s.convert(w.type),Ht=y(w.internalFormat,xt,G,w.colorSpace),qt=w.isVideoTexture!==!0,jt=lt.__version===void 0||st===!0,W=_t.dataReady;let Ut=T(w,Ft);K(i.TEXTURE_CUBE_MAP,w);let ht;if(yt){qt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,Ht,Ft.width,Ft.height);for(let wt=0;wt<6;wt++){ht=ut[wt].mipmaps;for(let Lt=0;Lt<ht.length;Lt++){const Rt=ht[Lt];w.format!==mn?xt!==null?qt?W&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt,0,0,Rt.width,Rt.height,xt,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt,Ht,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt,0,0,Rt.width,Rt.height,xt,G,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt,Ht,Rt.width,Rt.height,0,xt,G,Rt.data)}}}else{if(ht=w.mipmaps,qt&&jt){ht.length>0&&Ut++;const wt=N(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,Ht,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(tt){qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ut[wt].width,ut[wt].height,xt,G,ut[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Ht,ut[wt].width,ut[wt].height,0,xt,G,ut[wt].data);for(let Lt=0;Lt<ht.length;Lt++){const Bt=ht[Lt].image[wt].image;qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt+1,0,0,Bt.width,Bt.height,xt,G,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt+1,Ht,Bt.width,Bt.height,0,xt,G,Bt.data)}}else{qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,xt,G,ut[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Ht,xt,G,ut[wt]);for(let Lt=0;Lt<ht.length;Lt++){const Rt=ht[Lt];qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt+1,0,0,xt,G,Rt.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt+1,Ht,xt,G,Rt.image[wt])}}}p(w)&&m(i.TEXTURE_CUBE_MAP),lt.__version=_t.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function St(A,w,j,st,_t,lt){const zt=s.convert(j.format,j.colorSpace),Dt=s.convert(j.type),$=y(j.internalFormat,zt,Dt,j.colorSpace),yt=n.get(w),tt=n.get(j);if(tt.__renderTarget=w,!yt.__hasExternalTextures){const ut=Math.max(1,w.width>>lt),Ft=Math.max(1,w.height>>lt);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,lt,$,ut,Ft,w.depth,0,zt,Dt,null):e.texImage2D(_t,lt,$,ut,Ft,0,zt,Dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),nt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,_t,tt.__webglTexture,0,B(w)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,_t,tt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(A,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){const st=w.depthTexture,_t=st&&st.isDepthTexture?st.type:null,lt=x(w.stencilBuffer,_t),zt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=B(w);nt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,lt,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,lt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,lt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,A)}else{const st=w.textures;for(let _t=0;_t<st.length;_t++){const lt=st[_t],zt=s.convert(lt.format,lt.colorSpace),Dt=s.convert(lt.type),$=y(lt.internalFormat,zt,Dt,lt.colorSpace),yt=B(w);j&&nt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,$,w.width,w.height):nt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(w.depthTexture);st.__renderTarget=w,(!st.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);const _t=st.__webglTexture,lt=B(w);if(w.depthTexture.format===rs)nt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0);else if(w.depthTexture.format===ds)nt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function At(A){const w=n.get(A),j=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){const st=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){const _t=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",_t)};st.addEventListener("dispose",_t),w.__depthDisposeCallback=_t}w.__boundDepthTexture=st}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");pt(w.__webglFramebuffer,A)}else if(j){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=i.createRenderbuffer(),Mt(w.__webglDepthbuffer[st],A,!1);else{const _t=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Mt(w.__webglDepthbuffer,A,!1);else{const st=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(A,w,j){const st=n.get(A);w!==void 0&&St(st.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&At(A)}function Ot(A){const w=A.texture,j=n.get(A),st=n.get(w);A.addEventListener("dispose",R);const _t=A.textures,lt=A.isWebGLCubeRenderTarget===!0,zt=_t.length>1;if(zt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=w.version,r.memory.textures++),lt){j.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer[Dt]=[];for(let $=0;$<w.mipmaps.length;$++)j.__webglFramebuffer[Dt][$]=i.createFramebuffer()}else j.__webglFramebuffer[Dt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer=[];for(let Dt=0;Dt<w.mipmaps.length;Dt++)j.__webglFramebuffer[Dt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(zt)for(let Dt=0,$=_t.length;Dt<$;Dt++){const yt=n.get(_t[Dt]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),r.memory.textures++)}if(A.samples>0&&nt(A)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Dt=0;Dt<_t.length;Dt++){const $=_t[Dt];j.__webglColorRenderbuffer[Dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Dt]);const yt=s.convert($.format,$.colorSpace),tt=s.convert($.type),ut=y($.internalFormat,yt,tt,$.colorSpace,A.isXRRenderTarget===!0),Ft=B(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,ut,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,j.__webglColorRenderbuffer[Dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(j.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),K(i.TEXTURE_CUBE_MAP,w);for(let Dt=0;Dt<6;Dt++)if(w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)St(j.__webglFramebuffer[Dt][$],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,$);else St(j.__webglFramebuffer[Dt],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);p(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let Dt=0,$=_t.length;Dt<$;Dt++){const yt=_t[Dt],tt=n.get(yt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),K(i.TEXTURE_2D,yt),St(j.__webglFramebuffer,A,yt,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,0),p(yt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Dt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Dt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Dt,st.__webglTexture),K(Dt,w),w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)St(j.__webglFramebuffer[$],A,w,i.COLOR_ATTACHMENT0,Dt,$);else St(j.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,Dt,0);p(w)&&m(Dt),e.unbindTexture()}A.depthBuffer&&At(A)}function rt(A){const w=A.textures;for(let j=0,st=w.length;j<st;j++){const _t=w[j];if(p(_t)){const lt=_(A),zt=n.get(_t).__webglTexture;e.bindTexture(lt,zt),m(lt),e.unbindTexture()}}}const Et=[],U=[];function Vt(A){if(A.samples>0){if(nt(A)===!1){const w=A.textures,j=A.width,st=A.height;let _t=i.COLOR_BUFFER_BIT;const lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(A),Dt=w.length>1;if(Dt)for(let $=0;$<w.length;$++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let $=0;$<w.length;$++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),Dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[$]);const yt=n.get(w[$]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,j,st,0,0,j,st,_t,i.NEAREST),c===!0&&(Et.length=0,U.length=0,Et.push(i.COLOR_ATTACHMENT0+$),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Et.push(lt),U.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Dt)for(let $=0;$<w.length;$++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,zt.__webglColorRenderbuffer[$]);const yt=n.get(w[$]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function B(A){return Math.min(o.maxSamples,A.samples)}function nt(A){const w=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function L(A){const w=r.render.frame;u.get(A)!==w&&(u.set(A,w),A.update())}function Z(A,w){const j=A.colorSpace,st=A.format,_t=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||j!==vs&&j!==Ti&&(we.getTransfer(j)===Pe?(st!==mn||_t!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),w}function N(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=Y,this.setTexture3D=ct,this.setTextureCube=J,this.rebindTextures=bt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=St,this.useMultisampledRTT=nt}function Lv(i,t){function e(n,o=Ti){let s;const r=we.getTransfer(o);if(n===mi)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ju)return i.BYTE;if(n===Ku)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Ni)return i.HALF_FLOAT;if(n===Qu)return i.ALPHA;if(n===th)return i.RGB;if(n===mn)return i.RGBA;if(n===eh)return i.LUMINANCE;if(n===nh)return i.LUMINANCE_ALPHA;if(n===rs)return i.DEPTH_COMPONENT;if(n===ds)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===ta)return i.RED_INTEGER;if(n===ih)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Fr||n===zr||n===Or||n===Vr)if(r===Pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Fr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Fr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Tc||n===Cc||n===Rc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ec)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Lc||n===Ic)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Pc||n===Lc)return r===Pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ic)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===Uc||n===Nc||n===Fc||n===zc||n===Oc||n===Vc||n===Bc||n===kc||n===qc||n===Hc||n===Gc||n===Wc||n===Xc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Dc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Br||n===Yc||n===Zc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Br)return r===Pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oh||n===$c||n===jc||n===Kc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Br)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Iv extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Yn extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dv={type:"move"};class Ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dv)))}return a!==null&&(a.visible=o!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nv=`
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

}`;class Fv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new cn,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new gn({vertexShader:Uv,fragmentShader:Nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zv extends xs{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const v=new Fv,p=e.getContextAttributes();let m=null,_=null;const y=[],x=[],T=new Nt;let b=null;const R=new Rn;R.viewport=new Ae;const E=new Rn;E.viewport=new Ae;const S=[R,E],M=new Iv;let C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let Q=y[P];return Q===void 0&&(Q=new Ga,y[P]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(P){let Q=y[P];return Q===void 0&&(Q=new Ga,y[P]=Q),Q.getGripSpace()},this.getHand=function(P){let Q=y[P];return Q===void 0&&(Q=new Ga,y[P]=Q),Q.getHandSpace()};function F(P){const Q=x.indexOf(P.inputSource);if(Q===-1)return;const St=y[Q];St!==void 0&&(St.update(P.inputSource,P.frame,l||r),St.dispatchEvent({type:P.type,data:P.inputSource}))}function V(){o.removeEventListener("select",F),o.removeEventListener("selectstart",F),o.removeEventListener("selectend",F),o.removeEventListener("squeeze",F),o.removeEventListener("squeezestart",F),o.removeEventListener("squeezeend",F),o.removeEventListener("end",V),o.removeEventListener("inputsourceschange",q);for(let P=0;P<y.length;P++){const Q=x[P];Q!==null&&(x[P]=null,y[P].disconnect(Q))}C=null,O=null,v.reset(),t.setRenderTarget(m),d=null,f=null,h=null,o=null,_=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){s=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){a=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(P){l=P},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(P){if(o=P,o!==null){if(m=t.getRenderTarget(),o.addEventListener("select",F),o.addEventListener("selectstart",F),o.addEventListener("selectend",F),o.addEventListener("squeeze",F),o.addEventListener("squeezestart",F),o.addEventListener("squeezeend",F),o.addEventListener("end",V),o.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),o.renderState.layers===void 0){const Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(o,e,Q),o.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new gi(d.framebufferWidth,d.framebufferHeight,{format:mn,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Q=null,St=null,Mt=null;p.depth&&(Mt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=p.stencil?ds:rs,St=p.stencil?fs:Ui);const pt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};h=new XRWebGLBinding(o,e),f=h.createProjectionLayer(pt),o.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new gi(f.textureWidth,f.textureHeight,{format:mn,type:mi,depthTexture:new wl(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await o.requestReferenceSpace(a),at.setContext(o),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(P){for(let Q=0;Q<P.removed.length;Q++){const St=P.removed[Q],Mt=x.indexOf(St);Mt>=0&&(x[Mt]=null,y[Mt].disconnect(St))}for(let Q=0;Q<P.added.length;Q++){const St=P.added[Q];let Mt=x.indexOf(St);if(Mt===-1){for(let At=0;At<y.length;At++)if(At>=x.length){x.push(St),Mt=At;break}else if(x[At]===null){x[At]=St,Mt=At;break}if(Mt===-1)break}const pt=y[Mt];pt&&pt.connect(St)}}const Y=new z,ct=new z;function J(P,Q,St){Y.setFromMatrixPosition(Q.matrixWorld),ct.setFromMatrixPosition(St.matrixWorld);const Mt=Y.distanceTo(ct),pt=Q.projectionMatrix.elements,At=St.projectionMatrix.elements,bt=pt[14]/(pt[10]-1),Ot=pt[14]/(pt[10]+1),rt=(pt[9]+1)/pt[5],Et=(pt[9]-1)/pt[5],U=(pt[8]-1)/pt[0],Vt=(At[8]+1)/At[0],B=bt*U,nt=bt*Vt,L=Mt/(-U+Vt),Z=L*-U;if(Q.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(Z),P.translateZ(L),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),pt[10]===-1)P.projectionMatrix.copy(Q.projectionMatrix),P.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const N=bt+L,A=Ot+L,w=B-Z,j=nt+(Mt-Z),st=rt*Ot/A*N,_t=Et*Ot/A*N;P.projectionMatrix.makePerspective(w,j,st,_t,N,A),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}function et(P,Q){Q===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(Q.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(o===null)return;let Q=P.near,St=P.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(St=v.depthFar)),M.near=E.near=R.near=Q,M.far=E.far=R.far=St,(C!==M.near||O!==M.far)&&(o.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,O=M.far),R.layers.mask=P.layers.mask|2,E.layers.mask=P.layers.mask|4,M.layers.mask=R.layers.mask|E.layers.mask;const Mt=P.parent,pt=M.cameras;et(M,Mt);for(let At=0;At<pt.length;At++)et(pt[At],Mt);pt.length===2?J(M,R,E):M.projectionMatrix.copy(R.projectionMatrix),gt(P,M,Mt)};function gt(P,Q,St){St===null?P.matrix.copy(Q.matrixWorld):(P.matrix.copy(St.matrixWorld),P.matrix.invert(),P.matrix.multiply(Q.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(Q.projectionMatrix),P.projectionMatrixInverse.copy(Q.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=ps*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(P){c=P,f!==null&&(f.fixedFoveation=P),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=P)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let D=null;function K(P,Q){if(u=Q.getViewerPose(l||r),g=Q,u!==null){const St=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Mt=!1;St.length!==M.cameras.length&&(M.cameras.length=0,Mt=!0);for(let At=0;At<St.length;At++){const bt=St[At];let Ot=null;if(d!==null)Ot=d.getViewport(bt);else{const Et=h.getViewSubImage(f,bt);Ot=Et.viewport,At===0&&(t.setRenderTargetTextures(_,Et.colorTexture,f.ignoreDepthValues?void 0:Et.depthStencilTexture),t.setRenderTarget(_))}let rt=S[At];rt===void 0&&(rt=new Rn,rt.layers.enable(At),rt.viewport=new Ae,S[At]=rt),rt.matrix.fromArray(bt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(bt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),At===0&&(M.matrix.copy(rt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Mt===!0&&M.cameras.push(rt)}const pt=o.enabledFeatures;if(pt&&pt.includes("depth-sensing")){const At=h.getDepthInformation(St[0]);At&&At.isValid&&At.texture&&v.init(t,At,o.renderState)}}for(let St=0;St<y.length;St++){const Mt=x[St],pt=y[St];Mt!==null&&pt!==void 0&&pt.update(Mt,Q,l||r)}D&&D(P,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const at=new vh;at.setAnimationLoop(K),this.setAnimationLoop=function(P){D=P},this.dispose=function(){}}}const uo=new rn,Ov=new Jt;function Vv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ph(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function o(p,m,_,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===wn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===wn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=t.get(m),y=_.envMap,x=_.envMapRotation;y&&(p.envMap.value=y,uo.copy(x),uo.x*=-1,uo.y*=-1,uo.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),p.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(uo)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function Bv(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function l(_,y){let x=o[_.id];x===void 0&&(g(_),x=u(_),o[_.id]=x,_.addEventListener("dispose",p));const T=y.program;n.updateUBOMapping(_,T);const b=t.render.frame;s[_.id]!==b&&(f(_),s[_.id]=b)}function u(_){const y=h();_.__bindingPointIndex=y;const x=i.createBuffer(),T=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function h(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=o[_.id],x=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,R=x.length;b<R;b++){const E=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,M=E.length;S<M;S++){const C=E[S];if(d(C,b,S,T)===!0){const O=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let V=0;for(let q=0;q<F.length;q++){const Y=F[q],ct=v(Y);typeof Y=="number"||typeof Y=="boolean"?(C.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,O+V,C.__data)):Y.isMatrix3?(C.__data[0]=Y.elements[0],C.__data[1]=Y.elements[1],C.__data[2]=Y.elements[2],C.__data[3]=0,C.__data[4]=Y.elements[3],C.__data[5]=Y.elements[4],C.__data[6]=Y.elements[5],C.__data[7]=0,C.__data[8]=Y.elements[6],C.__data[9]=Y.elements[7],C.__data[10]=Y.elements[8],C.__data[11]=0):(Y.toArray(C.__data,V),V+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,x,T){const b=_.value,R=y+"_"+x;if(T[R]===void 0)return typeof b=="number"||typeof b=="boolean"?T[R]=b:T[R]=b.clone(),!0;{const E=T[R];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return T[R]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function g(_){const y=_.uniforms;let x=0;const T=16;for(let R=0,E=y.length;R<E;R++){const S=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,C=S.length;M<C;M++){const O=S[M],F=Array.isArray(O.value)?O.value:[O.value];for(let V=0,q=F.length;V<q;V++){const Y=F[V],ct=v(Y),J=x%T,et=J%ct.boundary,gt=J+et;x+=et,gt!==0&&T-gt<ct.storage&&(x+=T-gt),O.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=ct.storage}}}const b=x%T;return b>0&&(x+=T-b),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){const y=_.target;y.removeEventListener("dispose",p);const x=r.indexOf(y.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(o[y.id]),delete o[y.id],delete s[y.id]}function m(){for(const _ in o)i.deleteBuffer(o[_]);r=[],o={},s={}}return{bind:c,update:l,dispose:m}}class kv{constructor(t={}){const{canvas:e=Ad(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=Li,this.toneMappingExposure=1;const x=this;let T=!1,b=0,R=0,E=null,S=-1,M=null;const C=new Ae,O=new Ae;let F=null;const V=new Zt(0);let q=0,Y=e.width,ct=e.height,J=1,et=null,gt=null;const D=new Ae(0,0,Y,ct),K=new Ae(0,0,Y,ct);let at=!1;const P=new na;let Q=!1,St=!1;const Mt=new Jt,pt=new Jt,At=new z,bt=new Ae,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function Et(){return E===null?J:1}let U=n;function Vt(I,it){return e.getContext(I,it)}try{const I={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dl}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),U===null){const it="webgl2";if(U=Vt(it,I),U===null)throw Vt(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let B,nt,L,Z,N,A,w,j,st,_t,lt,zt,Dt,$,yt,tt,ut,Ft,xt,G,Ht,qt,jt,W;function Ut(){B=new Xg(U),B.init(),qt=new Lv(U,B),nt=new Bg(U,B,t,qt),L=new Cv(U,B),nt.reverseDepthBuffer&&f&&L.buffers.depth.setReversed(!0),Z=new $g(U),N=new dv,A=new Pv(U,B,L,N,nt,qt,Z),w=new qg(x),j=new Wg(x),st=new np(U),jt=new Og(U,st),_t=new Yg(U,st,Z,jt),lt=new Kg(U,_t,st,Z),xt=new jg(U,nt,A),tt=new kg(N),zt=new fv(x,w,j,B,nt,jt,tt),Dt=new Vv(x,N),$=new mv,yt=new yv(B),Ft=new zg(x,w,j,L,lt,d,c),ut=new Ev(x,lt,nt),W=new Bv(U,Z,nt,L),G=new Vg(U,B,Z),Ht=new Zg(U,B,Z),Z.programs=zt.programs,x.capabilities=nt,x.extensions=B,x.properties=N,x.renderLists=$,x.shadowMap=ut,x.state=L,x.info=Z}Ut();const ht=new zv(x,U);this.xr=ht,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const I=B.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=B.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(I){I!==void 0&&(J=I,this.setSize(Y,ct,!1))},this.getSize=function(I){return I.set(Y,ct)},this.setSize=function(I,it,mt=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=I,ct=it,e.width=Math.floor(I*J),e.height=Math.floor(it*J),mt===!0&&(e.style.width=I+"px",e.style.height=it+"px"),this.setViewport(0,0,I,it)},this.getDrawingBufferSize=function(I){return I.set(Y*J,ct*J).floor()},this.setDrawingBufferSize=function(I,it,mt){Y=I,ct=it,J=mt,e.width=Math.floor(I*mt),e.height=Math.floor(it*mt),this.setViewport(0,0,I,it)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(D)},this.setViewport=function(I,it,mt,vt){I.isVector4?D.set(I.x,I.y,I.z,I.w):D.set(I,it,mt,vt),L.viewport(C.copy(D).multiplyScalar(J).round())},this.getScissor=function(I){return I.copy(K)},this.setScissor=function(I,it,mt,vt){I.isVector4?K.set(I.x,I.y,I.z,I.w):K.set(I,it,mt,vt),L.scissor(O.copy(K).multiplyScalar(J).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(I){L.setScissorTest(at=I)},this.setOpaqueSort=function(I){et=I},this.setTransparentSort=function(I){gt=I},this.getClearColor=function(I){return I.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(I=!0,it=!0,mt=!0){let vt=0;if(I){let ot=!1;if(E!==null){const kt=E.texture.format;ot=kt===_l||kt===xl||kt===ta}if(ot){const kt=E.texture.type,k=kt===mi||kt===Ui||kt===$s||kt===fs||kt===ml||kt===gl,X=Ft.getClearColor(),H=Ft.getClearAlpha(),ft=X.r,Ct=X.g,Tt=X.b;k?(g[0]=ft,g[1]=Ct,g[2]=Tt,g[3]=H,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=ft,v[1]=Ct,v[2]=Tt,v[3]=H,U.clearBufferiv(U.COLOR,0,v))}else vt|=U.COLOR_BUFFER_BIT}it&&(vt|=U.DEPTH_BUFFER_BIT),mt&&(vt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(vt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),$.dispose(),yt.dispose(),N.dispose(),w.dispose(),j.dispose(),lt.dispose(),jt.dispose(),W.dispose(),zt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Oi),ht.removeEventListener("sessionend",no),Kn.stop()};function wt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const I=Z.autoReset,it=ut.enabled,mt=ut.autoUpdate,vt=ut.needsUpdate,ot=ut.type;Ut(),Z.autoReset=I,ut.enabled=it,ut.autoUpdate=mt,ut.needsUpdate=vt,ut.type=ot}function Rt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Bt(I){const it=I.target;it.removeEventListener("dispose",Bt),ue(it)}function ue(I){De(I),N.remove(I)}function De(I){const it=N.get(I).programs;it!==void 0&&(it.forEach(function(mt){zt.releaseProgram(mt)}),I.isShaderMaterial&&zt.releaseShaderCache(I))}this.renderBufferDirect=function(I,it,mt,vt,ot,kt){it===null&&(it=Ot);const k=ot.isMesh&&ot.matrixWorld.determinant()<0,X=ai(I,it,mt,vt,ot);L.setMaterial(vt,k);let H=mt.index,ft=1;if(vt.wireframe===!0){if(H=_t.getWireframeAttribute(mt),H===void 0)return;ft=2}const Ct=mt.drawRange,Tt=mt.attributes.position;let Xt=Ct.start*ft,ae=(Ct.start+Ct.count)*ft;kt!==null&&(Xt=Math.max(Xt,kt.start*ft),ae=Math.min(ae,(kt.start+kt.count)*ft)),H!==null?(Xt=Math.max(Xt,0),ae=Math.min(ae,H.count)):Tt!=null&&(Xt=Math.max(Xt,0),ae=Math.min(ae,Tt.count));const ie=ae-Xt;if(ie<0||ie===1/0)return;jt.setup(ot,vt,X,mt,H);let Ve,xe=G;if(H!==null&&(Ve=st.get(H),xe=Ht,xe.setIndex(Ve)),ot.isMesh)vt.wireframe===!0?(L.setLineWidth(vt.wireframeLinewidth*Et()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(ot.isLine){let Kt=vt.linewidth;Kt===void 0&&(Kt=1),L.setLineWidth(Kt*Et()),ot.isLineSegments?xe.setMode(U.LINES):ot.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else ot.isPoints?xe.setMode(U.POINTS):ot.isSprite&&xe.setMode(U.TRIANGLES);if(ot.isBatchedMesh)if(ot._multiDrawInstances!==null)xe.renderMultiDrawInstances(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount,ot._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))xe.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{const Kt=ot._multiDrawStarts,qn=ot._multiDrawCounts,pe=ot._multiDrawCount,an=H?st.get(H).bytesPerElement:1,xi=N.get(vt).currentProgram.getUniforms();for(let ln=0;ln<pe;ln++)xi.setValue(U,"_gl_DrawID",ln),xe.render(Kt[ln]/an,qn[ln])}else if(ot.isInstancedMesh)xe.renderInstances(Xt,ie,ot.count);else if(mt.isInstancedBufferGeometry){const Kt=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,qn=Math.min(mt.instanceCount,Kt);xe.renderInstances(Xt,ie,qn)}else xe.render(Xt,ie)};function fe(I,it,mt){I.transparent===!0&&I.side===Ze&&I.forceSinglePass===!1?(I.side=wn,I.needsUpdate=!0,Jn(I,it,mt),I.side=Qi,I.needsUpdate=!0,Jn(I,it,mt),I.side=Ze):Jn(I,it,mt)}this.compile=function(I,it,mt=null){mt===null&&(mt=I),m=yt.get(mt),m.init(it),y.push(m),mt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(it.layers)&&(m.pushLight(ot),ot.castShadow&&m.pushShadow(ot))}),I!==mt&&I.traverseVisible(function(ot){ot.isLight&&ot.layers.test(it.layers)&&(m.pushLight(ot),ot.castShadow&&m.pushShadow(ot))}),m.setupLights();const vt=new Set;return I.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;const kt=ot.material;if(kt)if(Array.isArray(kt))for(let k=0;k<kt.length;k++){const X=kt[k];fe(X,mt,ot),vt.add(X)}else fe(kt,mt,ot),vt.add(kt)}),y.pop(),m=null,vt},this.compileAsync=function(I,it,mt=null){const vt=this.compile(I,it,mt);return new Promise(ot=>{function kt(){if(vt.forEach(function(k){N.get(k).currentProgram.isReady()&&vt.delete(k)}),vt.size===0){ot(I);return}setTimeout(kt,10)}B.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let Fe=null;function Pn(I){Fe&&Fe(I)}function Oi(){Kn.stop()}function no(){Kn.start()}const Kn=new vh;Kn.setAnimationLoop(Pn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(I){Fe=I,ht.setAnimationLoop(I),I===null?Kn.stop():Kn.start()},ht.addEventListener("sessionstart",Oi),ht.addEventListener("sessionend",no),this.render=function(I,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(it),it=ht.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,it,E),m=yt.get(I,y.length),m.init(it),y.push(m),pt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),P.setFromProjectionMatrix(pt),St=this.localClippingEnabled,Q=tt.init(this.clippingPlanes,St),p=$.get(I,_.length),p.init(),_.push(p),ht.enabled===!0&&ht.isPresenting===!0){const kt=x.xr.getDepthSensingMesh();kt!==null&&io(kt,it,-1/0,x.sortObjects)}io(I,it,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(et,gt),rt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,rt&&Ft.addToRenderList(p,I),this.info.render.frame++,Q===!0&&tt.beginShadows();const mt=m.state.shadowsArray;ut.render(mt,I,it),Q===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const vt=p.opaque,ot=p.transmissive;if(m.setupLights(),it.isArrayCamera){const kt=it.cameras;if(ot.length>0)for(let k=0,X=kt.length;k<X;k++){const H=kt[k];kn(vt,ot,I,H)}rt&&Ft.render(I);for(let k=0,X=kt.length;k<X;k++){const H=kt[k];xn(p,I,H,H.viewport)}}else ot.length>0&&kn(vt,ot,I,it),rt&&Ft.render(I),xn(p,I,it);E!==null&&(A.updateMultisampleRenderTarget(E),A.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(x,I,it),jt.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],Q===!0&&tt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function io(I,it,mt,vt){if(I.visible===!1)return;if(I.layers.test(it.layers)){if(I.isGroup)mt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(it);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||P.intersectsSprite(I)){vt&&bt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(pt);const k=lt.update(I),X=I.material;X.visible&&p.push(I,k,X,mt,bt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||P.intersectsObject(I))){const k=lt.update(I),X=I.material;if(vt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),bt.copy(I.boundingSphere.center)):(k.boundingSphere===null&&k.computeBoundingSphere(),bt.copy(k.boundingSphere.center)),bt.applyMatrix4(I.matrixWorld).applyMatrix4(pt)),Array.isArray(X)){const H=k.groups;for(let ft=0,Ct=H.length;ft<Ct;ft++){const Tt=H[ft],Xt=X[Tt.materialIndex];Xt&&Xt.visible&&p.push(I,k,Xt,mt,bt.z,Tt)}}else X.visible&&p.push(I,k,X,mt,bt.z,null)}}const kt=I.children;for(let k=0,X=kt.length;k<X;k++)io(kt[k],it,mt,vt)}function xn(I,it,mt,vt){const ot=I.opaque,kt=I.transmissive,k=I.transparent;m.setupLightsView(mt),Q===!0&&tt.setGlobalState(x.clippingPlanes,mt),vt&&L.viewport(C.copy(vt)),ot.length>0&&Vi(ot,it,mt),kt.length>0&&Vi(kt,it,mt),k.length>0&&Vi(k,it,mt),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function kn(I,it,mt,vt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[vt.id]===void 0&&(m.state.transmissionRenderTarget[vt.id]=new gi(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?Ni:mi,minFilter:Ri,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const kt=m.state.transmissionRenderTarget[vt.id],k=vt.viewport||C;kt.setSize(k.z,k.w);const X=x.getRenderTarget();x.setRenderTarget(kt),x.getClearColor(V),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),rt&&Ft.render(mt);const H=x.toneMapping;x.toneMapping=Li;const ft=vt.viewport;if(vt.viewport!==void 0&&(vt.viewport=void 0),m.setupLightsView(vt),Q===!0&&tt.setGlobalState(x.clippingPlanes,vt),Vi(I,mt,vt),A.updateMultisampleRenderTarget(kt),A.updateRenderTargetMipmap(kt),B.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Tt=0,Xt=it.length;Tt<Xt;Tt++){const ae=it[Tt],ie=ae.object,Ve=ae.geometry,xe=ae.material,Kt=ae.group;if(xe.side===Ze&&ie.layers.test(vt.layers)){const qn=xe.side;xe.side=wn,xe.needsUpdate=!0,oo(ie,mt,vt,Ve,xe,Kt),xe.side=qn,xe.needsUpdate=!0,Ct=!0}}Ct===!0&&(A.updateMultisampleRenderTarget(kt),A.updateRenderTargetMipmap(kt))}x.setRenderTarget(X),x.setClearColor(V,q),ft!==void 0&&(vt.viewport=ft),x.toneMapping=H}function Vi(I,it,mt){const vt=it.isScene===!0?it.overrideMaterial:null;for(let ot=0,kt=I.length;ot<kt;ot++){const k=I[ot],X=k.object,H=k.geometry,ft=vt===null?k.material:vt,Ct=k.group;X.layers.test(mt.layers)&&oo(X,it,mt,H,ft,Ct)}}function oo(I,it,mt,vt,ot,kt){I.onBeforeRender(x,it,mt,vt,ot,kt),I.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ot.onBeforeRender(x,it,mt,vt,I,kt),ot.transparent===!0&&ot.side===Ze&&ot.forceSinglePass===!1?(ot.side=wn,ot.needsUpdate=!0,x.renderBufferDirect(mt,it,vt,ot,I,kt),ot.side=Qi,ot.needsUpdate=!0,x.renderBufferDirect(mt,it,vt,ot,I,kt),ot.side=Ze):x.renderBufferDirect(mt,it,vt,ot,I,kt),I.onAfterRender(x,it,mt,vt,ot,kt)}function Jn(I,it,mt){it.isScene!==!0&&(it=Ot);const vt=N.get(I),ot=m.state.lights,kt=m.state.shadowsArray,k=ot.state.version,X=zt.getParameters(I,ot.state,kt,it,mt),H=zt.getProgramCacheKey(X);let ft=vt.programs;vt.environment=I.isMeshStandardMaterial?it.environment:null,vt.fog=it.fog,vt.envMap=(I.isMeshStandardMaterial?j:w).get(I.envMap||vt.environment),vt.envMapRotation=vt.environment!==null&&I.envMap===null?it.environmentRotation:I.envMapRotation,ft===void 0&&(I.addEventListener("dispose",Bt),ft=new Map,vt.programs=ft);let Ct=ft.get(H);if(Ct!==void 0){if(vt.currentProgram===Ct&&vt.lightsStateVersion===k)return Ln(I,X),Ct}else X.uniforms=zt.getUniforms(I),I.onBeforeCompile(X,x),Ct=zt.acquireProgram(X,H),ft.set(H,Ct),vt.uniforms=X.uniforms;const Tt=vt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Tt.clippingPlanes=tt.uniform),Ln(I,X),vt.needsLights=bs(I),vt.lightsStateVersion=k,vt.needsLights&&(Tt.ambientLightColor.value=ot.state.ambient,Tt.lightProbe.value=ot.state.probe,Tt.directionalLights.value=ot.state.directional,Tt.directionalLightShadows.value=ot.state.directionalShadow,Tt.spotLights.value=ot.state.spot,Tt.spotLightShadows.value=ot.state.spotShadow,Tt.rectAreaLights.value=ot.state.rectArea,Tt.ltc_1.value=ot.state.rectAreaLTC1,Tt.ltc_2.value=ot.state.rectAreaLTC2,Tt.pointLights.value=ot.state.point,Tt.pointLightShadows.value=ot.state.pointShadow,Tt.hemisphereLights.value=ot.state.hemi,Tt.directionalShadowMap.value=ot.state.directionalShadowMap,Tt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Tt.spotShadowMap.value=ot.state.spotShadowMap,Tt.spotLightMatrix.value=ot.state.spotLightMatrix,Tt.spotLightMap.value=ot.state.spotLightMap,Tt.pointShadowMap.value=ot.state.pointShadowMap,Tt.pointShadowMatrix.value=ot.state.pointShadowMatrix),vt.currentProgram=Ct,vt.uniformsList=null,Ct}function En(I){if(I.uniformsList===null){const it=I.currentProgram.getUniforms();I.uniformsList=kr.seqWithValue(it.seq,I.uniforms)}return I.uniformsList}function Ln(I,it){const mt=N.get(I);mt.outputColorSpace=it.outputColorSpace,mt.batching=it.batching,mt.batchingColor=it.batchingColor,mt.instancing=it.instancing,mt.instancingColor=it.instancingColor,mt.instancingMorph=it.instancingMorph,mt.skinning=it.skinning,mt.morphTargets=it.morphTargets,mt.morphNormals=it.morphNormals,mt.morphColors=it.morphColors,mt.morphTargetsCount=it.morphTargetsCount,mt.numClippingPlanes=it.numClippingPlanes,mt.numIntersection=it.numClipIntersection,mt.vertexAlphas=it.vertexAlphas,mt.vertexTangents=it.vertexTangents,mt.toneMapping=it.toneMapping}function ai(I,it,mt,vt,ot){it.isScene!==!0&&(it=Ot),A.resetTextureUnits();const kt=it.fog,k=vt.isMeshStandardMaterial?it.environment:null,X=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:vs,H=(vt.isMeshStandardMaterial?j:w).get(vt.envMap||k),ft=vt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Ct=!!mt.attributes.tangent&&(!!vt.normalMap||vt.anisotropy>0),Tt=!!mt.morphAttributes.position,Xt=!!mt.morphAttributes.normal,ae=!!mt.morphAttributes.color;let ie=Li;vt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ie=x.toneMapping);const Ve=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,xe=Ve!==void 0?Ve.length:0,Kt=N.get(vt),qn=m.state.lights;if(Q===!0&&(St===!0||I!==M)){const Hn=I===M&&vt.id===S;tt.setState(vt,I,Hn)}let pe=!1;vt.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==qn.state.version||Kt.outputColorSpace!==X||ot.isBatchedMesh&&Kt.batching===!1||!ot.isBatchedMesh&&Kt.batching===!0||ot.isBatchedMesh&&Kt.batchingColor===!0&&ot.colorTexture===null||ot.isBatchedMesh&&Kt.batchingColor===!1&&ot.colorTexture!==null||ot.isInstancedMesh&&Kt.instancing===!1||!ot.isInstancedMesh&&Kt.instancing===!0||ot.isSkinnedMesh&&Kt.skinning===!1||!ot.isSkinnedMesh&&Kt.skinning===!0||ot.isInstancedMesh&&Kt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Kt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Kt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Kt.instancingMorph===!1&&ot.morphTexture!==null||Kt.envMap!==H||vt.fog===!0&&Kt.fog!==kt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==tt.numPlanes||Kt.numIntersection!==tt.numIntersection)||Kt.vertexAlphas!==ft||Kt.vertexTangents!==Ct||Kt.morphTargets!==Tt||Kt.morphNormals!==Xt||Kt.morphColors!==ae||Kt.toneMapping!==ie||Kt.morphTargetsCount!==xe)&&(pe=!0):(pe=!0,Kt.__version=vt.version);let an=Kt.currentProgram;pe===!0&&(an=Jn(vt,it,ot));let xi=!1,ln=!1,As=!1;const Ue=an.getUniforms(),ci=Kt.uniforms;if(L.useProgram(an.program)&&(xi=!0,ln=!0,As=!0),vt.id!==S&&(S=vt.id,ln=!0),xi||M!==I){L.buffers.depth.getReversed()?(Mt.copy(I.projectionMatrix),Td(Mt),Cd(Mt),Ue.setValue(U,"projectionMatrix",Mt)):Ue.setValue(U,"projectionMatrix",I.projectionMatrix),Ue.setValue(U,"viewMatrix",I.matrixWorldInverse);const Bi=Ue.map.cameraPosition;Bi!==void 0&&Bi.setValue(U,At.setFromMatrixPosition(I.matrixWorld)),nt.logarithmicDepthBuffer&&Ue.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(vt.isMeshPhongMaterial||vt.isMeshToonMaterial||vt.isMeshLambertMaterial||vt.isMeshBasicMaterial||vt.isMeshStandardMaterial||vt.isShaderMaterial)&&Ue.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,ln=!0,As=!0)}if(ot.isSkinnedMesh){Ue.setOptional(U,ot,"bindMatrix"),Ue.setOptional(U,ot,"bindMatrixInverse");const Hn=ot.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),Ue.setValue(U,"boneTexture",Hn.boneTexture,A))}ot.isBatchedMesh&&(Ue.setOptional(U,ot,"batchingTexture"),Ue.setValue(U,"batchingTexture",ot._matricesTexture,A),Ue.setOptional(U,ot,"batchingIdTexture"),Ue.setValue(U,"batchingIdTexture",ot._indirectTexture,A),Ue.setOptional(U,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Ue.setValue(U,"batchingColorTexture",ot._colorsTexture,A));const Es=mt.morphAttributes;if((Es.position!==void 0||Es.normal!==void 0||Es.color!==void 0)&&xt.update(ot,mt,an),(ln||Kt.receiveShadow!==ot.receiveShadow)&&(Kt.receiveShadow=ot.receiveShadow,Ue.setValue(U,"receiveShadow",ot.receiveShadow)),vt.isMeshGouraudMaterial&&vt.envMap!==null&&(ci.envMap.value=H,ci.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1),vt.isMeshStandardMaterial&&vt.envMap===null&&it.environment!==null&&(ci.envMapIntensity.value=it.environmentIntensity),ln&&(Ue.setValue(U,"toneMappingExposure",x.toneMappingExposure),Kt.needsLights&&Po(ci,As),kt&&vt.fog===!0&&Dt.refreshFogUniforms(ci,kt),Dt.refreshMaterialUniforms(ci,vt,J,ct,m.state.transmissionRenderTarget[I.id]),kr.upload(U,En(Kt),ci,A)),vt.isShaderMaterial&&vt.uniformsNeedUpdate===!0&&(kr.upload(U,En(Kt),ci,A),vt.uniformsNeedUpdate=!1),vt.isSpriteMaterial&&Ue.setValue(U,"center",ot.center),Ue.setValue(U,"modelViewMatrix",ot.modelViewMatrix),Ue.setValue(U,"normalMatrix",ot.normalMatrix),Ue.setValue(U,"modelMatrix",ot.matrixWorld),vt.isShaderMaterial||vt.isRawShaderMaterial){const Hn=vt.uniformsGroups;for(let Bi=0,ki=Hn.length;Bi<ki;Bi++){const ql=Hn[Bi];W.update(ql,an),W.bind(ql,an)}}return an}function Po(I,it){I.ambientLightColor.needsUpdate=it,I.lightProbe.needsUpdate=it,I.directionalLights.needsUpdate=it,I.directionalLightShadows.needsUpdate=it,I.pointLights.needsUpdate=it,I.pointLightShadows.needsUpdate=it,I.spotLights.needsUpdate=it,I.spotLightShadows.needsUpdate=it,I.rectAreaLights.needsUpdate=it,I.hemisphereLights.needsUpdate=it}function bs(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,it,mt){N.get(I.texture).__webglTexture=it,N.get(I.depthTexture).__webglTexture=mt;const vt=N.get(I);vt.__hasExternalTextures=!0,vt.__autoAllocateDepthBuffer=mt===void 0,vt.__autoAllocateDepthBuffer||B.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),vt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,it){const mt=N.get(I);mt.__webglFramebuffer=it,mt.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(I,it=0,mt=0){E=I,b=it,R=mt;let vt=!0,ot=null,kt=!1,k=!1;if(I){const H=N.get(I);if(H.__useDefaultFramebuffer!==void 0)L.bindFramebuffer(U.FRAMEBUFFER,null),vt=!1;else if(H.__webglFramebuffer===void 0)A.setupRenderTarget(I);else if(H.__hasExternalTextures)A.rebindTextures(I,N.get(I.texture).__webglTexture,N.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Tt=I.depthTexture;if(H.__boundDepthTexture!==Tt){if(Tt!==null&&N.has(Tt)&&(I.width!==Tt.image.width||I.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(I)}}const ft=I.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(k=!0);const Ct=N.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ct[it])?ot=Ct[it][mt]:ot=Ct[it],kt=!0):I.samples>0&&A.useMultisampledRTT(I)===!1?ot=N.get(I).__webglMultisampledFramebuffer:Array.isArray(Ct)?ot=Ct[mt]:ot=Ct,C.copy(I.viewport),O.copy(I.scissor),F=I.scissorTest}else C.copy(D).multiplyScalar(J).floor(),O.copy(K).multiplyScalar(J).floor(),F=at;if(L.bindFramebuffer(U.FRAMEBUFFER,ot)&&vt&&L.drawBuffers(I,ot),L.viewport(C),L.scissor(O),L.setScissorTest(F),kt){const H=N.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+it,H.__webglTexture,mt)}else if(k){const H=N.get(I.texture),ft=it||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,H.__webglTexture,mt||0,ft)}S=-1},this.readRenderTargetPixels=function(I,it,mt,vt,ot,kt,k){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let X=N.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&k!==void 0&&(X=X[k]),X){L.bindFramebuffer(U.FRAMEBUFFER,X);try{const H=I.texture,ft=H.format,Ct=H.type;if(!nt.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=I.width-vt&&mt>=0&&mt<=I.height-ot&&U.readPixels(it,mt,vt,ot,qt.convert(ft),qt.convert(Ct),kt)}finally{const H=E!==null?N.get(E).__webglFramebuffer:null;L.bindFramebuffer(U.FRAMEBUFFER,H)}}},this.readRenderTargetPixelsAsync=async function(I,it,mt,vt,ot,kt,k){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let X=N.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&k!==void 0&&(X=X[k]),X){const H=I.texture,ft=H.format,Ct=H.type;if(!nt.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(it>=0&&it<=I.width-vt&&mt>=0&&mt<=I.height-ot){L.bindFramebuffer(U.FRAMEBUFFER,X);const Tt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Tt),U.bufferData(U.PIXEL_PACK_BUFFER,kt.byteLength,U.STREAM_READ),U.readPixels(it,mt,vt,ot,qt.convert(ft),qt.convert(Ct),0);const Xt=E!==null?N.get(E).__webglFramebuffer:null;L.bindFramebuffer(U.FRAMEBUFFER,Xt);const ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ed(U,ae,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Tt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,kt),U.deleteBuffer(Tt),U.deleteSync(ae),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,it=null,mt=0){I.isTexture!==!0&&(Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),it=arguments[0]||null,I=arguments[1]);const vt=Math.pow(2,-mt),ot=Math.floor(I.image.width*vt),kt=Math.floor(I.image.height*vt),k=it!==null?it.x:0,X=it!==null?it.y:0;A.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,mt,0,0,k,X,ot,kt),L.unbindTexture()},this.copyTextureToTexture=function(I,it,mt=null,vt=null,ot=0){I.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture function signature has changed."),vt=arguments[0]||null,I=arguments[1],it=arguments[2],ot=arguments[3]||0,mt=null);let kt,k,X,H,ft,Ct,Tt,Xt,ae;const ie=I.isCompressedTexture?I.mipmaps[ot]:I.image;mt!==null?(kt=mt.max.x-mt.min.x,k=mt.max.y-mt.min.y,X=mt.isBox3?mt.max.z-mt.min.z:1,H=mt.min.x,ft=mt.min.y,Ct=mt.isBox3?mt.min.z:0):(kt=ie.width,k=ie.height,X=ie.depth||1,H=0,ft=0,Ct=0),vt!==null?(Tt=vt.x,Xt=vt.y,ae=vt.z):(Tt=0,Xt=0,ae=0);const Ve=qt.convert(it.format),xe=qt.convert(it.type);let Kt;it.isData3DTexture?(A.setTexture3D(it,0),Kt=U.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(A.setTexture2DArray(it,0),Kt=U.TEXTURE_2D_ARRAY):(A.setTexture2D(it,0),Kt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,it.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,it.unpackAlignment);const qn=U.getParameter(U.UNPACK_ROW_LENGTH),pe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),an=U.getParameter(U.UNPACK_SKIP_PIXELS),xi=U.getParameter(U.UNPACK_SKIP_ROWS),ln=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ie.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ie.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,H),U.pixelStorei(U.UNPACK_SKIP_ROWS,ft),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ct);const As=I.isDataArrayTexture||I.isData3DTexture,Ue=it.isDataArrayTexture||it.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){const ci=N.get(I),Es=N.get(it),Hn=N.get(ci.__renderTarget),Bi=N.get(Es.__renderTarget);L.bindFramebuffer(U.READ_FRAMEBUFFER,Hn.__webglFramebuffer),L.bindFramebuffer(U.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let ki=0;ki<X;ki++)As&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,N.get(I).__webglTexture,ot,Ct+ki),I.isDepthTexture?(Ue&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,N.get(it).__webglTexture,ot,ae+ki),U.blitFramebuffer(H,ft,kt,k,Tt,Xt,kt,k,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ue?U.copyTexSubImage3D(Kt,ot,Tt,Xt,ae+ki,H,ft,kt,k):U.copyTexSubImage2D(Kt,ot,Tt,Xt,ae+ki,H,ft,kt,k);L.bindFramebuffer(U.READ_FRAMEBUFFER,null),L.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ue?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(Kt,ot,Tt,Xt,ae,kt,k,X,Ve,xe,ie.data):it.isCompressedArrayTexture?U.compressedTexSubImage3D(Kt,ot,Tt,Xt,ae,kt,k,X,Ve,ie.data):U.texSubImage3D(Kt,ot,Tt,Xt,ae,kt,k,X,Ve,xe,ie):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ot,Tt,Xt,kt,k,Ve,xe,ie.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ot,Tt,Xt,ie.width,ie.height,Ve,ie.data):U.texSubImage2D(U.TEXTURE_2D,ot,Tt,Xt,kt,k,Ve,xe,ie);U.pixelStorei(U.UNPACK_ROW_LENGTH,qn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,an),U.pixelStorei(U.UNPACK_SKIP_ROWS,xi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ln),ot===0&&it.generateMipmaps&&U.generateMipmap(Kt),L.unbindTexture()},this.copyTextureToTexture3D=function(I,it,mt=null,vt=null,ot=0){return I.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),mt=arguments[0]||null,vt=arguments[1]||null,I=arguments[2],it=arguments[3],ot=arguments[4]||0),Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,it,mt,vt,ot)},this.initRenderTarget=function(I){N.get(I).__webglFramebuffer===void 0&&A.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?A.setTextureCube(I,0):I.isData3DTexture?A.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?A.setTexture2DArray(I,0):A.setTexture2D(I,0),L.unbindTexture()},this.resetState=function(){b=0,R=0,E=null,L.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}class bl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new bl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Al extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const q0=new z,H0=new Ae,G0=new Ae,qv=new z,W0=new Jt,Ar=new z,Wa=new zn,X0=new Jt,Xa=new yl;class Hv extends Re{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xl,this.bindMatrix=new Jt,this.bindMatrixInverse=new Jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new $n),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ar),this.boundingBox.expandByPoint(Ar)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ar),this.boundingSphere.expandByPoint(Ar)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,o=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(o),t.ray.intersectsSphere(Wa)!==!1&&(X0.copy(o).invert(),Xa.copy(t.ray).applyMatrix4(X0),!(this.boundingBox!==null&&Xa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Xa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Ae,e=this.geometry.attributes.skinWeight;for(let n=0,o=e.count;n<o;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Xl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,o=this.geometry;H0.fromBufferAttribute(o.attributes.skinIndex,t),G0.fromBufferAttribute(o.attributes.skinWeight,t),q0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const r=G0.getComponent(s);if(r!==0){const a=H0.getComponent(s);W0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(qv.copy(q0).applyMatrix4(W0),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Sh extends Le{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Di extends cn{constructor(t=null,e=1,n=1,o,s,r,a,c,l=Fn,u=Fn,h,f){super(null,r,a,c,l,u,o,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Y0=new Jt,Gv=new Jt;class El{constructor(t=[],e=[]){this.uuid=to(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,o=this.bones.length;n<o;n++)this.boneInverses.push(new Jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,o=this.boneTexture;for(let s=0,r=t.length;s<r;s++){const a=t[s]?t[s].matrixWorld:Gv;Y0.multiplyMatrices(a,e[s]),Y0.toArray(n,s*16)}o!==null&&(o.needsUpdate=!0)}clone(){return new El(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Di(e,t,t,mn,Nn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const o=this.bones[e];if(o.name===t)return o}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,o=t.bones.length;n<o;n++){const s=t.bones[n];let r=e[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Sh),this.bones.push(r),this.boneInverses.push(new Jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let o=0,s=e.length;o<s;o++){const r=e[o];t.bones.push(r.uuid);const a=n[o];t.boneInverses.push(a.toArray())}return t}}class Qc extends ne{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wo=new Jt,Z0=new Jt,Er=[],$0=new $n,Wv=new Jt,Ls=new Re,Is=new zn;class So extends Re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,Wv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),$0.copy(t.boundingBox).applyMatrix4(Wo),this.boundingBox.union($0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),Is.copy(t.boundingSphere).applyMatrix4(Wo),this.boundingSphere.union(Is)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),t.ray.intersectsSphere(Is)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,Wo),Z0.multiplyMatrices(n,Wo),Ls.matrixWorld=Z0,Ls.raycast(t,Er);for(let r=0,a=Er.length;r<a;r++){const c=Er[r];c.instanceId=s,c.object=this,e.push(c)}Er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Di(new Float32Array(o*this.count),o,this.count,vl,Nn));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=o*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}function Ya(i,t){return i-t}function Xv(i,t){return i.z-t.z}function Yv(i,t){return t.z-i.z}class Zv{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,o){const s=this.pool,r=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});const a=s[this.index];r.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=o}reset(){this.list.length=0,this.index=0}}const Tn=new Jt,$v=new Zt(1,1,1),Za=new na,Tr=new $n,ho=new zn,Ds=new z,j0=new z,jv=new z,$a=new Zv,fn=new Re,Cr=[];function Kv(i,t,e=0){const n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){const o=i.count;for(let s=0;s<o;s++)for(let r=0;r<n;r++)t.setComponent(s+e,r,i.getComponent(s,r))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function fo(i,t){if(i.constructor!==t.constructor){const e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{const e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}class Jv extends Re{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(t,e,n=e*2,o){super(new Ee,o),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new Di(e,t,t,mn,Nn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Uint32Array(t*t),n=new Di(e,t,t,ta,Ui);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),n=new Di(e,t,t,mn,Nn);n.colorSpace=we.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,o=this._maxIndexCount;if(this._geometryInitialized===!1){for(const s in t.attributes){const r=t.getAttribute(s),{array:a,itemSize:c,normalized:l}=r,u=new a.constructor(n*c),h=new ne(u,c,l);e.setAttribute(s,h)}if(t.getIndex()!==null){const s=n>65535?new Uint32Array(o):new Uint16Array(o);e.setIndex(new ne(s,1))}this._geometryInitialized=!0}}_validateGeometry(t){const e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const o=t.getAttribute(n),s=e.getAttribute(n);if(o.itemSize!==s.itemSize||o.normalized!==s.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);const t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,o=e.length;n<o;n++){if(e[n].active===!1)continue;const s=e[n].geometryIndex;this.getMatrixAt(n,Tn),this.getBoundingBoxAt(s,Tr).applyMatrix4(Tn),t.union(Tr)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);const t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,o=e.length;n<o;n++){if(e[n].active===!1)continue;const s=e[n].geometryIndex;this.getMatrixAt(n,Tn),this.getBoundingSphereAt(s,ho).applyMatrix4(Tn),t.union(ho)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:t};let o=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Ya),o=this._availableInstanceIds.shift(),this._instanceInfo[o]=n):(o=this._instanceInfo.length,this._instanceInfo.push(n));const s=this._matricesTexture;Tn.identity().toArray(s.image.data,o*16),s.needsUpdate=!0;const r=this._colorsTexture;return r&&($v.toArray(r.image.data,o*4),r.needsUpdate=!0),this._visibilityChanged=!0,o}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);const o={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;o.vertexStart=this._nextVertexStart,o.reservedVertexCount=e===-1?t.getAttribute("position").count:e;const r=t.getIndex();if(r!==null&&(o.indexStart=this._nextIndexStart,o.reservedIndexCount=n===-1?r.count:n),o.indexStart!==-1&&o.indexStart+o.reservedIndexCount>this._maxIndexCount||o.vertexStart+o.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Ya),c=this._availableGeometryIds.shift(),s[c]=o):(c=this._geometryCount,this._geometryCount++,s.push(o)),this.setGeometryAt(c,t),this._nextIndexStart=o.indexStart+o.reservedIndexCount,this._nextVertexStart=o.vertexStart+o.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,o=n.getIndex()!==null,s=n.getIndex(),r=e.getIndex(),a=this._geometryInfo[t];if(o&&r.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(const u in n.attributes){const h=e.getAttribute(u),f=n.getAttribute(u);Kv(h,f,c);const d=h.itemSize;for(let g=h.count,v=l;g<v;g++){const p=c+g;for(let m=0;m<d;m++)f.setComponent(p,m,0)}f.needsUpdate=!0,f.addUpdateRange(c*d,l*d)}if(o){const u=a.indexStart,h=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let f=0;f<r.count;f++)s.setX(u+f,c+r.getX(f));for(let f=r.count,d=h;f<d;f++)s.setX(u+f,c);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=o?a.indexStart:a.vertexStart,a.count=o?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;const n=this._instanceInfo;for(let o=0,s=n.length;o<s;o++)n[o].geometryIndex===t&&this.deleteInstance(o);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){const e=this._instanceInfo;return t>=e.length||e[t].active===!1?this:(e[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this)}optimize(){let t=0,e=0;const n=this._geometryInfo,o=n.map((r,a)=>a).sort((r,a)=>n[r].vertexStart-n[a].vertexStart),s=this.geometry;for(let r=0,a=n.length;r<a;r++){const c=o[r],l=n[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==e){const{indexStart:u,vertexStart:h,reservedIndexCount:f}=l,d=s.index,g=d.array,v=t-h;for(let p=u;p<u+f;p++)g[p]=g[p]+v;d.array.copyWithin(e,u,u+f),d.addUpdateRange(e,f),l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){const{vertexStart:u,reservedVertexCount:h}=l,f=s.attributes;for(const d in f){const g=f[d],{array:v,itemSize:p}=g;v.copyWithin(t*p,u*p,(u+h)*p),g.addUpdateRange(t*p,h*p)}l.vertexStart=t}t+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,o=this._geometryInfo[t];if(o.boundingBox===null){const s=new $n,r=n.index,a=n.attributes.position;for(let c=o.start,l=o.start+o.count;c<l;c++){let u=c;r&&(u=r.getX(u)),s.expandByPoint(Ds.fromBufferAttribute(a,u))}o.boundingBox=s}return e.copy(o.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,o=this._geometryInfo[t];if(o.boundingSphere===null){const s=new zn;this.getBoundingBoxAt(t,Tr),Tr.getCenter(s.center);const r=n.index,a=n.attributes.position;let c=0;for(let l=o.start,u=o.start+o.count;l<u;l++){let h=l;r&&(h=r.getX(h)),Ds.fromBufferAttribute(a,h),c=Math.max(c,s.center.distanceToSquared(Ds))}s.radius=Math.sqrt(c),o.boundingSphere=s}return e.copy(o.boundingSphere),e}setMatrixAt(t,e){const n=this._instanceInfo,o=this._matricesTexture,s=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?this:(e.toArray(s,t*16),o.needsUpdate=!0,this)}getMatrixAt(t,e){const n=this._instanceInfo,o=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?null:e.fromArray(o,t*16)}setColorAt(t,e){this._colorsTexture===null&&this._initColorsTexture();const n=this._colorsTexture,o=this._colorsTexture.image.data,s=this._instanceInfo;return t>=s.length||s[t].active===!1?this:(e.toArray(o,t*4),n.needsUpdate=!0,this)}getColorAt(t,e){const n=this._colorsTexture.image.data,o=this._instanceInfo;return t>=o.length||o[t].active===!1?null:e.fromArray(n,t*4)}setVisibleAt(t,e){const n=this._instanceInfo;return t>=n.length||n[t].active===!1||n[t].visible===e?this:(n[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){const e=this._instanceInfo;return t>=e.length||e[t].active===!1?!1:e[t].visible}setGeometryIdAt(t,e){const n=this._instanceInfo,o=this._geometryInfo;return t>=n.length||n[t].active===!1||e>=o.length||o[e].active===!1?null:(n[t].geometryIndex=e,this)}getGeometryIdAt(t){const e=this._instanceInfo;return t>=e.length||e[t].active===!1?-1:e[t].geometryIndex}getGeometryRangeAt(t,e={}){if(t<0||t>=this._geometryCount)return null;const n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){const e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Ya);e[e.length-1]===n.length;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);const o=new Int32Array(t),s=new Int32Array(t);fo(this._multiDrawCounts,o),fo(this._multiDrawStarts,s),this._multiDrawCounts=o,this._multiDrawStarts=s,this._maxInstanceCount=t;const r=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;r.dispose(),this._initIndirectTexture(),fo(r.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),fo(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),fo(c.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){const n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);const s=this.geometry;s.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ee,this._initializeGeometry(s));const r=this.geometry;s.index&&fo(s.index.array,r.index.array);for(const a in s.attributes)fo(s.attributes[a].array,r.attributes[a].array)}raycast(t,e){const n=this._instanceInfo,o=this._geometryInfo,s=this.matrixWorld,r=this.geometry;fn.material=this.material,fn.geometry.index=r.index,fn.geometry.attributes=r.attributes,fn.geometry.boundingBox===null&&(fn.geometry.boundingBox=new $n),fn.geometry.boundingSphere===null&&(fn.geometry.boundingSphere=new zn);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;const l=n[a].geometryIndex,u=o[l];fn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,fn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,fn.geometry.boundingBox),this.getBoundingSphereAt(l,fn.geometry.boundingSphere),fn.raycast(t,Cr);for(let h=0,f=Cr.length;h<f;h++){const d=Cr[h];d.object=this,d.batchId=a,e.push(d)}Cr.length=0}fn.material=null,fn.geometry.index=null,fn.geometry.attributes={},fn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,n,o,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const r=o.getIndex(),a=r===null?1:r.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,g=d.image.data;f&&(Tn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Za.setFromProjectionMatrix(Tn,t.coordinateSystem));let v=0;if(this.sortObjects){Tn.copy(this.matrixWorld).invert(),Ds.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Tn),j0.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Tn);for(let _=0,y=c.length;_<y;_++)if(c[_].visible&&c[_].active){const x=c[_].geometryIndex;this.getMatrixAt(_,Tn),this.getBoundingSphereAt(x,ho).applyMatrix4(Tn);let T=!1;if(f&&(T=!Za.intersectsSphere(ho)),!T){const b=h[x],R=jv.subVectors(ho.center,Ds).dot(j0);$a.push(b.start,b.count,R,_)}}const p=$a.list,m=this.customSort;m===null?p.sort(s.transparent?Yv:Xv):m.call(this,p,n);for(let _=0,y=p.length;_<y;_++){const x=p[_];l[v]=x.start*a,u[v]=x.count,g[v]=x.index,v++}$a.reset()}else for(let p=0,m=c.length;p<m;p++)if(c[p].visible&&c[p].active){const _=c[p].geometryIndex;let y=!1;if(f&&(this.getMatrixAt(p,Tn),this.getBoundingSphereAt(_,ho).applyMatrix4(Tn),y=!Za.intersectsSphere(ho)),!y){const x=h[_];l[v]=x.start*a,u[v]=x.count,g[v]=p,v++}}d.needsUpdate=!0,this._multiDrawCount=v,this._visibilityChanged=!1}onBeforeShadow(t,e,n,o,s,r){this.onBeforeRender(t,null,o,s,r)}}class Qv extends _s{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const K0=new Jt,tl=new yl,Rr=new zn,Pr=new z;class ja extends Le{constructor(t=new Ee,e=new Qv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(o),Rr.radius+=s,t.ray.intersectsSphere(Rr)===!1)return;K0.copy(o).invert(),tl.copy(t.ray).applyMatrix4(K0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let g=f,v=d;g<v;g++){const p=l.getX(g);Pr.fromBufferAttribute(h,p),J0(Pr,p,c,o,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let g=f,v=d;g<v;g++)Pr.fromBufferAttribute(h,g),J0(Pr,g,c,o,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function J0(i,t,e,n,o,s,r){const a=tl.distanceSqToPoint(i);if(a<e){const c=new z;tl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=o.ray.origin.distanceTo(c);if(l<o.near||l>o.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Tl extends cn{constructor(t,e,n,o,s,r,a,c,l){super(t,e,n,o,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(o=Math.floor(a+(c-a)/2),l=n[o]-r,l<0)a=o+1;else if(l>0)c=o-1;else{c=o;break}if(o=c,n[o]===r)return o/(s-1);const u=n[o],f=n[o+1]-u,d=(r-u)/f;return(o+d)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),c=e||(r.isVector2?new Nt:new z);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new z,o=[],s=[],r=[],a=new z,c=new Jt;for(let d=0;d<=t;d++){const g=d/t;o[d]=this.getTangentAt(g,new z)}s[0]=new z,r[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(o[0].x),h=Math.abs(o[0].y),f=Math.abs(o[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(o[d-1],o[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Je(o[d-1].dot(o[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}r[d].crossVectors(o[d],s[d])}if(e===!0){let d=Math.acos(Je(s[0].dot(s[t]),-1,1));d/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(o[g],d*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cl extends vi{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Nt){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class tx extends Cl{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Rl(){let i=0,t=0,e=0,n=0;function o(s,r,a,c){i=s,t=a,e=-3*s+3*r-2*a-c,n=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){o(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,u,h){let f=(r-s)/l-(a-s)/(l+u)+(a-r)/u,d=(a-r)/u-(c-r)/(u+h)+(c-a)/h;f*=u,d*=u,o(r,a,f,d)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const Lr=new z,Ka=new Rl,Ja=new Rl,Qa=new Rl;class ex extends vi{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new z){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=o[(a-1)%s]:(Lr.subVectors(o[0],o[1]).add(o[0]),l=Lr);const h=o[a%s],f=o[(a+1)%s];if(this.closed||a+2<s?u=o[(a+2)%s]:(Lr.subVectors(o[s-1],o[s-2]).add(o[s-1]),u=Lr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Ka.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,p),Ja.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,p),Qa.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Ja.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Qa.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Ka.calc(c),Ja.calc(c),Qa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new z().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Q0(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+r)*c+(-3*e+3*n-2*s-r)*a+s*i+e}function nx(i,t){const e=1-i;return e*e*t}function ix(i,t){return 2*(1-i)*i*t}function ox(i,t){return i*i*t}function Ws(i,t,e,n){return nx(i,t)+ix(i,e)+ox(i,n)}function sx(i,t){const e=1-i;return e*e*e*t}function rx(i,t){const e=1-i;return 3*e*e*i*t}function ax(i,t){return 3*(1-i)*i*i*t}function cx(i,t){return i*i*i*t}function Xs(i,t,e,n,o){return sx(i,t)+rx(i,e)+ax(i,n)+cx(i,o)}class wh extends vi{constructor(t=new Nt,e=new Nt,n=new Nt,o=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new Nt){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Xs(t,o.x,s.x,r.x,a.x),Xs(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lx extends vi{constructor(t=new z,e=new z,n=new z,o=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new z){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Xs(t,o.x,s.x,r.x,a.x),Xs(t,o.y,s.y,r.y,a.y),Xs(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bh extends vi{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ux extends vi{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ah extends vi{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Ws(t,o.x,s.x,r.x),Ws(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hx extends vi{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Ws(t,o.x,s.x,r.x),Ws(t,o.y,s.y,r.y),Ws(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eh extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,c=o[r===0?r:r-1],l=o[r],u=o[r>o.length-2?o.length-1:r+1],h=o[r>o.length-3?o.length-1:r+2];return n.set(Q0(a,c.x,l.x,u.x,h.x),Q0(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new Nt().fromArray(o))}return this}}var el=Object.freeze({__proto__:null,ArcCurve:tx,CatmullRomCurve3:ex,CubicBezierCurve:wh,CubicBezierCurve3:lx,EllipseCurve:Cl,LineCurve:bh,LineCurve3:ux,QuadraticBezierCurve:Ah,QuadraticBezierCurve3:hx,SplineCurve:Eh});class fx extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new el[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,o=this.curves.length;n<o;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(new el[o.type]().fromJSON(o))}return this}}class nl extends fx{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new bh(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,o){const s=new Ah(this.currentPoint.clone(),new Nt(t,e),new Nt(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(t,e,n,o,s,r){const a=new wh(this.currentPoint.clone(),new Nt(t,e),new Nt(n,o),new Nt(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Eh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,o,s,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,o,s,r),this}absarc(t,e,n,o,s,r){return this.absellipse(t,e,n,n,o,s,r),this}ellipse(t,e,n,o,s,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,o,s,r,a,c),this}absellipse(t,e,n,o,s,r,a,c){const l=new Cl(t,e,n,o,s,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Co extends Ee{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=Je(o,0,Math.PI*2);const s=[],r=[],a=[],c=[],l=[],u=1/e,h=new z,f=new Nt,d=new z,g=new z,v=new z;let p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=e;_++){const y=n+_*u*o,x=Math.sin(y),T=Math.cos(y);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*x,h.y=t[b].y,h.z=t[b].x*T,r.push(h.x,h.y,h.z),f.x=_/e,f.y=b/(t.length-1),a.push(f.x,f.y);const R=c[3*b+0]*x,E=c[3*b+1],S=c[3*b+0]*T;l.push(R,E,S)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const x=y+_*t.length,T=x,b=x+t.length,R=x+t.length+1,E=x+1;s.push(T,b,E),s.push(R,E,b)}this.setIndex(s),this.setAttribute("position",new re(r,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.points,t.segments,t.phiStart,t.phiLength)}}class nr extends Co{constructor(t=1,e=1,n=4,o=8){const s=new nl;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),o),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:o}}static fromJSON(t){return new nr(t.radius,t.length,t.capSegments,t.radialSegments)}}class sa extends Ee{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],c=[],l=new z,u=new Nt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*o;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[f]/t+1)/2,u.y=(r[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Me extends Ee{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const l=this;o=Math.floor(o),s=Math.floor(s);const u=[],h=[],f=[],d=[];let g=0;const v=[],p=n/2;let m=0;_(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new re(h,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function _(){const x=new z,T=new z;let b=0;const R=(e-t)/n;for(let E=0;E<=s;E++){const S=[],M=E/s,C=M*(e-t)+t;for(let O=0;O<=o;O++){const F=O/o,V=F*c+a,q=Math.sin(V),Y=Math.cos(V);T.x=C*q,T.y=-M*n+p,T.z=C*Y,h.push(T.x,T.y,T.z),x.set(q,R,Y).normalize(),f.push(x.x,x.y,x.z),d.push(F,1-M),S.push(g++)}v.push(S)}for(let E=0;E<o;E++)for(let S=0;S<s;S++){const M=v[S][E],C=v[S+1][E],O=v[S+1][E+1],F=v[S][E+1];(t>0||S!==0)&&(u.push(M,C,F),b+=3),(e>0||S!==s-1)&&(u.push(C,O,F),b+=3)}l.addGroup(m,b,0),m+=b}function y(x){const T=g,b=new Nt,R=new z;let E=0;const S=x===!0?t:e,M=x===!0?1:-1;for(let O=1;O<=o;O++)h.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;const C=g;for(let O=0;O<=o;O++){const V=O/o*c+a,q=Math.cos(V),Y=Math.sin(V);R.x=S*Y,R.y=p*M,R.z=S*q,h.push(R.x,R.y,R.z),f.push(0,M,0),b.x=q*.5+.5,b.y=Y*.5*M+.5,d.push(b.x,b.y),g++}for(let O=0;O<o;O++){const F=T+O,V=C+O;x===!0?u.push(V,V+1,F):u.push(V+1,V,F),E+=3}l.addGroup(m,E,x===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xr extends Me{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Xr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ra extends Ee{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],r=[];a(o),l(n),u(),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(s.slice(),3)),this.setAttribute("uv",new re(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new z,x=new z,T=new z;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],x),d(e[b+2],T),c(y,x,T,_)}function c(_,y,x,T){const b=T+1,R=[];for(let E=0;E<=b;E++){R[E]=[];const S=_.clone().lerp(x,E/b),M=y.clone().lerp(x,E/b),C=b-E;for(let O=0;O<=C;O++)O===0&&E===b?R[E][O]=S:R[E][O]=S.clone().lerp(M,O/C)}for(let E=0;E<b;E++)for(let S=0;S<2*(b-E)-1;S++){const M=Math.floor(S/2);S%2===0?(f(R[E][M+1]),f(R[E+1][M]),f(R[E][M])):(f(R[E][M+1]),f(R[E+1][M+1]),f(R[E+1][M]))}}function l(_){const y=new z;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(_),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function u(){const _=new z;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];const x=p(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;r.push(x,1-T)}g(),h()}function h(){for(let _=0;_<r.length;_+=6){const y=r[_+0],x=r[_+2],T=r[_+4],b=Math.max(y,x,T),R=Math.min(y,x,T);b>.9&&R<.1&&(y<.2&&(r[_+0]+=1),x<.2&&(r[_+2]+=1),T<.2&&(r[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,y){const x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const _=new z,y=new z,x=new z,T=new z,b=new Nt,R=new Nt,E=new Nt;for(let S=0,M=0;S<s.length;S+=9,M+=6){_.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),b.set(r[M+0],r[M+1]),R.set(r[M+2],r[M+3]),E.set(r[M+4],r[M+5]),T.copy(_).add(y).add(x).divideScalar(3);const C=p(T);v(b,M+0,_,C),v(R,M+2,y,C),v(E,M+4,x,C)}}function v(_,y,x,T){T<0&&_.x===1&&(r[y]=_.x-1),x.x===0&&x.z===0&&(r[y]=T/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.vertices,t.indices,t.radius,t.details)}}class Pl extends nl{constructor(t){super(t),this.uuid=to(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,o=this.holes.length;n<o;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(new nl().fromJSON(o))}return this}}const dx={triangulate:function(i,t,e=2){const n=t&&t.length,o=n?t[0]*e:i.length;let s=Th(i,0,o,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,c,l,u,h,f,d;if(n&&(s=xx(i,t,s,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let g=e;g<o;g+=e)h=i[g],f=i[g+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return Ks(s,r,e,a,c,d,0),r}};function Th(i,t,e,n,o){let s,r;if(o===Rx(i,t,e,n)>0)for(s=t;s<e;s+=n)r=tu(s,i[s],i[s+1],r);else for(s=e-n;s>=t;s-=n)r=tu(s,i[s],i[s+1],r);return r&&aa(r,r.next)&&(Qs(r),r=r.next),r}function Eo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(aa(e,e.next)||ke(e.prev,e,e.next)===0)){if(Qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ks(i,t,e,n,o,s,r){if(!i)return;!r&&s&&wx(i,n,o,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?mx(i,n,o,s):px(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Qs(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=gx(Eo(i),t,e),Ks(i,t,e,n,o,s,2)):r===2&&vx(i,t,e,n,o,s):Ks(Eo(i),t,e,n,o,s,1);break}}}function px(i){const t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;const o=t.x,s=e.x,r=n.x,a=t.y,c=e.y,l=n.y,u=o<s?o<r?o:r:s<r?s:r,h=a<c?a<l?a:l:c<l?c:l,f=o>s?o>r?o:r:s>r?s:r,d=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Qo(o,a,s,c,r,l,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mx(i,t,e,n){const o=i.prev,s=i,r=i.next;if(ke(o,s,r)>=0)return!1;const a=o.x,c=s.x,l=r.x,u=o.y,h=s.y,f=r.y,d=a<c?a<l?a:l:c<l?c:l,g=u<h?u<f?u:f:h<f?h:f,v=a>c?a>l?a:l:c>l?c:l,p=u>h?u>f?u:f:h>f?h:f,m=il(d,g,t,e,n),_=il(v,p,t,e,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=m&&x&&x.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==o&&y!==r&&Qo(a,u,c,h,l,f,y.x,y.y)&&ke(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=p&&x!==o&&x!==r&&Qo(a,u,c,h,l,f,x.x,x.y)&&ke(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==o&&y!==r&&Qo(a,u,c,h,l,f,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=p&&x!==o&&x!==r&&Qo(a,u,c,h,l,f,x.x,x.y)&&ke(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function gx(i,t,e){let n=i;do{const o=n.prev,s=n.next.next;!aa(o,s)&&Ch(o,n,n.next,s)&&Js(o,s)&&Js(s,o)&&(t.push(o.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Qs(n),Qs(n.next),n=i=s),n=n.next}while(n!==i);return Eo(n)}function vx(i,t,e,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Ex(r,a)){let c=Rh(r,a);r=Eo(r,r.next),c=Eo(c,c.next),Ks(r,t,e,n,o,s,0),Ks(c,t,e,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function xx(i,t,e,n){const o=[];let s,r,a,c,l;for(s=0,r=t.length;s<r;s++)a=t[s]*n,c=s<r-1?t[s+1]*n:i.length,l=Th(i,a,c,n,!1),l===l.next&&(l.steiner=!0),o.push(Ax(l));for(o.sort(_x),s=0;s<o.length;s++)e=Mx(o[s],e);return e}function _x(i,t){return i.x-t.x}function Mx(i,t){const e=yx(i,t);if(!e)return t;const n=Rh(e,i);return Eo(n,n.next),Eo(e,e.next)}function yx(i,t){let e=t,n=-1/0,o;const s=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,o=e.x<e.next.x?e:e.next,f===s))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0,h;e=o;do s>=e.x&&e.x>=c&&s!==e.x&&Qo(r<l?s:n,r,c,l,r<l?n:s,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(s-e.x),Js(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Sx(o,e)))&&(o=e,u=h)),e=e.next;while(e!==a);return o}function Sx(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function wx(i,t,e,n){let o=i;do o.z===0&&(o.z=il(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,bx(o)}function bx(i){let t,e,n,o,s,r,a,c,l=1;do{for(e=i,i=null,s=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(o=e,e=e.nextZ,a--):(o=n,n=n.nextZ,c--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;e=n}s.nextZ=null,l*=2}while(r>1);return i}function il(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ax(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qo(i,t,e,n,o,s,r,a){return(o-r)*(t-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(n-a)}function Ex(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Tx(i,t)&&(Js(i,t)&&Js(t,i)&&Cx(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||aa(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function aa(i,t){return i.x===t.x&&i.y===t.y}function Ch(i,t,e,n){const o=Dr(ke(i,t,e)),s=Dr(ke(i,t,n)),r=Dr(ke(e,n,i)),a=Dr(ke(e,n,t));return!!(o!==s&&r!==a||o===0&&Ir(i,e,t)||s===0&&Ir(i,n,t)||r===0&&Ir(e,i,n)||a===0&&Ir(e,t,n))}function Ir(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Dr(i){return i>0?1:i<0?-1:0}function Tx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ch(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Js(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function Cx(i,t){let e=i,n=!1;const o=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Rh(i,t){const e=new ol(i.i,i.x,i.y),n=new ol(t.i,t.x,t.y),o=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function tu(i,t,e,n){const o=new ol(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function Qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ol(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Rx(i,t,e,n){let o=0;for(let s=t,r=e-n;s<e;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class Ys{static area(t){const e=t.length;let n=0;for(let o=e-1,s=0;s<e;o=s++)n+=t[o].x*t[s].y-t[s].x*t[o].y;return n*.5}static isClockWise(t){return Ys.area(t)<0}static triangulateShape(t,e){const n=[],o=[],s=[];eu(t),nu(n,t);let r=t.length;e.forEach(eu);for(let c=0;c<e.length;c++)o.push(r),r+=e[c].length,nu(n,e[c]);const a=dx.triangulate(n,o);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function eu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ca extends Ee{constructor(t=new Pl([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,o=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(s,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Px;let y,x=!1,T,b,R,E;m&&(y=m.getSpacedPoints(u),x=!0,f=!1,T=m.computeFrenetFrames(u,!1),b=new z,R=new z,E=new z),f||(p=0,d=0,g=0,v=0);const S=a.extractPoints(l);let M=S.shape;const C=S.holes;if(!Ys.isClockWise(M)){M=M.reverse();for(let rt=0,Et=C.length;rt<Et;rt++){const U=C[rt];Ys.isClockWise(U)&&(C[rt]=U.reverse())}}const F=Ys.triangulateShape(M,C),V=M;for(let rt=0,Et=C.length;rt<Et;rt++){const U=C[rt];M=M.concat(U)}function q(rt,Et,U){return Et||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(Et,U)}const Y=M.length,ct=F.length;function J(rt,Et,U){let Vt,B,nt;const L=rt.x-Et.x,Z=rt.y-Et.y,N=U.x-rt.x,A=U.y-rt.y,w=L*L+Z*Z,j=L*A-Z*N;if(Math.abs(j)>Number.EPSILON){const st=Math.sqrt(w),_t=Math.sqrt(N*N+A*A),lt=Et.x-Z/st,zt=Et.y+L/st,Dt=U.x-A/_t,$=U.y+N/_t,yt=((Dt-lt)*A-($-zt)*N)/(L*A-Z*N);Vt=lt+L*yt-rt.x,B=zt+Z*yt-rt.y;const tt=Vt*Vt+B*B;if(tt<=2)return new Nt(Vt,B);nt=Math.sqrt(tt/2)}else{let st=!1;L>Number.EPSILON?N>Number.EPSILON&&(st=!0):L<-Number.EPSILON?N<-Number.EPSILON&&(st=!0):Math.sign(Z)===Math.sign(A)&&(st=!0),st?(Vt=-Z,B=L,nt=Math.sqrt(w)):(Vt=L,B=Z,nt=Math.sqrt(w/2))}return new Nt(Vt/nt,B/nt)}const et=[];for(let rt=0,Et=V.length,U=Et-1,Vt=rt+1;rt<Et;rt++,U++,Vt++)U===Et&&(U=0),Vt===Et&&(Vt=0),et[rt]=J(V[rt],V[U],V[Vt]);const gt=[];let D,K=et.concat();for(let rt=0,Et=C.length;rt<Et;rt++){const U=C[rt];D=[];for(let Vt=0,B=U.length,nt=B-1,L=Vt+1;Vt<B;Vt++,nt++,L++)nt===B&&(nt=0),L===B&&(L=0),D[Vt]=J(U[Vt],U[nt],U[L]);gt.push(D),K=K.concat(D)}for(let rt=0;rt<p;rt++){const Et=rt/p,U=d*Math.cos(Et*Math.PI/2),Vt=g*Math.sin(Et*Math.PI/2)+v;for(let B=0,nt=V.length;B<nt;B++){const L=q(V[B],et[B],Vt);Mt(L.x,L.y,-U)}for(let B=0,nt=C.length;B<nt;B++){const L=C[B];D=gt[B];for(let Z=0,N=L.length;Z<N;Z++){const A=q(L[Z],D[Z],Vt);Mt(A.x,A.y,-U)}}}const at=g+v;for(let rt=0;rt<Y;rt++){const Et=f?q(M[rt],K[rt],at):M[rt];x?(R.copy(T.normals[0]).multiplyScalar(Et.x),b.copy(T.binormals[0]).multiplyScalar(Et.y),E.copy(y[0]).add(R).add(b),Mt(E.x,E.y,E.z)):Mt(Et.x,Et.y,0)}for(let rt=1;rt<=u;rt++)for(let Et=0;Et<Y;Et++){const U=f?q(M[Et],K[Et],at):M[Et];x?(R.copy(T.normals[rt]).multiplyScalar(U.x),b.copy(T.binormals[rt]).multiplyScalar(U.y),E.copy(y[rt]).add(R).add(b),Mt(E.x,E.y,E.z)):Mt(U.x,U.y,h/u*rt)}for(let rt=p-1;rt>=0;rt--){const Et=rt/p,U=d*Math.cos(Et*Math.PI/2),Vt=g*Math.sin(Et*Math.PI/2)+v;for(let B=0,nt=V.length;B<nt;B++){const L=q(V[B],et[B],Vt);Mt(L.x,L.y,h+U)}for(let B=0,nt=C.length;B<nt;B++){const L=C[B];D=gt[B];for(let Z=0,N=L.length;Z<N;Z++){const A=q(L[Z],D[Z],Vt);x?Mt(A.x,A.y+y[u-1].y,y[u-1].x+U):Mt(A.x,A.y,h+U)}}}P(),Q();function P(){const rt=o.length/3;if(f){let Et=0,U=Y*Et;for(let Vt=0;Vt<ct;Vt++){const B=F[Vt];pt(B[2]+U,B[1]+U,B[0]+U)}Et=u+p*2,U=Y*Et;for(let Vt=0;Vt<ct;Vt++){const B=F[Vt];pt(B[0]+U,B[1]+U,B[2]+U)}}else{for(let Et=0;Et<ct;Et++){const U=F[Et];pt(U[2],U[1],U[0])}for(let Et=0;Et<ct;Et++){const U=F[Et];pt(U[0]+Y*u,U[1]+Y*u,U[2]+Y*u)}}n.addGroup(rt,o.length/3-rt,0)}function Q(){const rt=o.length/3;let Et=0;St(V,Et),Et+=V.length;for(let U=0,Vt=C.length;U<Vt;U++){const B=C[U];St(B,Et),Et+=B.length}n.addGroup(rt,o.length/3-rt,1)}function St(rt,Et){let U=rt.length;for(;--U>=0;){const Vt=U;let B=U-1;B<0&&(B=rt.length-1);for(let nt=0,L=u+p*2;nt<L;nt++){const Z=Y*nt,N=Y*(nt+1),A=Et+Vt+Z,w=Et+B+Z,j=Et+B+N,st=Et+Vt+N;At(A,w,j,st)}}}function Mt(rt,Et,U){c.push(rt),c.push(Et),c.push(U)}function pt(rt,Et,U){bt(rt),bt(Et),bt(U);const Vt=o.length/3,B=_.generateTopUV(n,o,Vt-3,Vt-2,Vt-1);Ot(B[0]),Ot(B[1]),Ot(B[2])}function At(rt,Et,U,Vt){bt(rt),bt(Et),bt(Vt),bt(Et),bt(U),bt(Vt);const B=o.length/3,nt=_.generateSideWallUV(n,o,B-6,B-3,B-2,B-1);Ot(nt[0]),Ot(nt[1]),Ot(nt[3]),Ot(nt[1]),Ot(nt[2]),Ot(nt[3])}function bt(rt){o.push(c[rt*3+0]),o.push(c[rt*3+1]),o.push(c[rt*3+2])}function Ot(rt){s.push(rt.x),s.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lx(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new el[o.type]().fromJSON(o)),new ca(n,t.options)}}const Px={generateTopUV:function(i,t,e,n,o){const s=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[o*3],u=t[o*3+1];return[new Nt(s,r),new Nt(a,c),new Nt(l,u)]},generateSideWallUV:function(i,t,e,n,o,s){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[o*3],d=t[o*3+1],g=t[o*3+2],v=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new Nt(r,1-c),new Nt(l,1-h),new Nt(f,1-g),new Nt(v,1-m)]:[new Nt(a,1-c),new Nt(u,1-h),new Nt(d,1-g),new Nt(p,1-m)]}};function Lx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class la extends ra{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new la(t.radius,t.detail)}}class Ll extends ra{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,o,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ll(t.radius,t.detail)}}class ua extends Ee{constructor(t=.5,e=1,n=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:o,thetaStart:s,thetaLength:r},n=Math.max(3,n),o=Math.max(1,o);const a=[],c=[],l=[],u=[];let h=t;const f=(e-t)/o,d=new z,g=new Nt;for(let v=0;v<=o;v++){for(let p=0;p<=n;p++){const m=s+p/n*r;d.x=h*Math.cos(m),d.y=h*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let v=0;v<o;v++){const p=v*(n+1);for(let m=0;m<n;m++){const _=m+p,y=_,x=_+n+1,T=_+n+2,b=_+1;a.push(y,x,b),a.push(x,T,b)}}this.setIndex(a),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ua(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pi extends Ee{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const u=[],h=new z,f=new z,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const _=[],y=m/n;let x=0;m===0&&r===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const b=T/e;h.x=-t*Math.cos(o+b*s)*Math.sin(r+y*a),h.y=t*Math.cos(r+y*a),h.z=t*Math.sin(o+b*s)*Math.sin(r+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),p.push(b+x,1-y),_.push(l++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const y=u[m][_+1],x=u[m][_],T=u[m+1][_],b=u[m+1][_+1];(m!==0||r>0)&&d.push(y,x,b),(m!==n-1||c<Math.PI)&&d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bn extends Ee{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],c=[],l=[],u=new z,h=new z,f=new z;for(let d=0;d<=n;d++)for(let g=0;g<=o;g++){const v=g/o*s,p=d/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(v),h.y=(t+e*Math.cos(p))*Math.sin(v),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/o),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=o;g++){const v=(o+1)*d+g-1,p=(o+1)*(d-1)+g-1,m=(o+1)*(d-1)+g,_=(o+1)*d+g;r.push(v,p,_),r.push(p,m,_)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class fi extends _s{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const iu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ix{constructor(t,e,n){const o=this;let s=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&o.onStart!==void 0&&o.onStart(u,r,a),s=!0},this.itemEnd=function(u){r++,o.onProgress!==void 0&&o.onProgress(u,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(u){o.onError!==void 0&&o.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}}const Dx=new Ix;class Il{constructor(t){this.manager=t!==void 0?t:Dx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(o,s){n.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Il.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ux extends Il{constructor(t){super(t)}load(t,e,n,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=iu.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const a=js("img");function c(){u(),iu.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(h){u(),o&&o(h),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Nx extends Il{constructor(t){super(t)}load(t,e,n,o){const s=new cn,r=new Ux(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,o),s}}class ha extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fx extends ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const tc=new Jt,ou=new z,su=new z;class Dl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(ou),su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(su),e.updateMatrixWorld(),tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class zx extends Dl{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ps*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||o!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=o,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ox extends ha{constructor(t,e,n=0,o=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=n,this.angle=o,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new zx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ru=new Jt,Us=new z,ec=new z;class Vx extends Dl{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Us.setFromMatrixPosition(t.matrixWorld),n.position.copy(Us),ec.copy(n.position),ec.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ec),n.updateMatrixWorld(),o.makeTranslation(-Us.x,-Us.y,-Us.z),ru.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ru)}}class Ph extends ha{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new Vx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Bx extends Dl{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kx extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Bx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class qx extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dl);const It={WORLD_SIZE:280,WORLD_HALF:135,SPAWN_POS:{x:0,z:32},CABIN_POS:{x:0,z:10},PORTAL_POS:{x:0,z:-24},TOTAL_SHARDS:10,WEAPON_MAX_DURABILITY:5,FLASHLIGHT_MAX_BATTERY:100,PULSE_COOLDOWN:6,PULSE_SANITY_COST:7,PLAYER:{EYE_HEIGHT:1.72,CROUCH_HEIGHT:1.12,RADIUS:.45,WALK_SPEED:4.8,SPRINT_SPEED:8.2,CROUCH_SPEED:2.7,JUMP_SPEED:6.2,GRAVITY:18,MELEE_RANGE:3.2,MELEE_COOLDOWN:.55,INTERACT_RANGE:3.5},QUALITY_PRESETS:{high:{pixelRatio:1.5,treeCount:3600,rockCount:520,groundCover:1,shadows:!0,shadowMapSize:2048,particles:1},medium:{pixelRatio:1.15,treeCount:2900,rockCount:520,groundCover:.6,shadows:!0,shadowMapSize:1024,particles:.65},low:{pixelRatio:.85,treeCount:2200,rockCount:520,groundCover:.3,shadows:!1,shadowMapSize:512,particles:.35}},LANDMARKS:[{id:"shard_0",name:"Santuário das Cinzas",x:-34,z:22},{id:"shard_1",name:"Árvore dos Enforcados",x:38,z:18},{id:"shard_2",name:"Poço do Silêncio",x:-58,z:-18},{id:"shard_3",name:"Capela Invertida",x:62,z:-26},{id:"shard_4",name:"Monólito da Névoa",x:-24,z:-64},{id:"shard_5",name:"Clareira dos Sussurros",x:32,z:-78},{id:"shard_6",name:"Torre Partida",x:-92,z:54},{id:"shard_7",name:"Ossário da Lua",x:88,z:64},{id:"shard_8",name:"Altar do Purgatório",x:-86,z:-88},{id:"shard_9",name:"Fenda do Abismo",x:94,z:-92}]},Ns=[{index:0,name:"Floresta Enluarada",minShards:0,maxShards:2,corruption:0},{index:1,name:"Fissura do Purgatório",minShards:3,maxShards:5,corruption:.3},{index:2,name:"Entre o Céu e o Inferno",minShards:6,maxShards:8,corruption:.6},{index:3,name:"Limiar do Vazio",minShards:9,maxShards:9,corruption:.9},{index:4,name:"THE VOID",minShards:10,maxShards:10,corruption:1}],Hx=["game:start","game:pause","game:resume","game:restart","game:gameover","game:victory","quality:change","audio:toggle","item:pickup","flashlight:toggle","weapon:swing","weapon:hit","weapon:broken","player:damage","player:footstep","void:pulse","void:phase","portal:opened","lore:open","lore:close"];function Gx(){const i=new Map;for(const o of Hx)i.set(o,new Set);function t(o,s){if(typeof s!="function")return()=>{};let r=i.get(o);return r||(r=new Set,i.set(o,r)),r.add(s),()=>e(o,s)}function e(o,s){const r=i.get(o);r&&r.delete(s)}function n(o,s){const r=i.get(o);if(!(!r||r.size===0))for(const a of[...r])a(s)}return{on:t,off:e,emit:n}}function sl(i){const t=Math.max(0,Math.min(It.TOTAL_SHARDS,Math.floor(i||0)));let e=Ns[0];return t>=10?e=Ns[4]:t>=9?e=Ns[3]:t>=6?e=Ns[2]:t>=3&&(e=Ns[1]),{index:e.index,name:e.name,corruption:t/It.TOTAL_SHARDS}}function au(i="high"){return{screen:"title",quality:Object.prototype.hasOwnProperty.call(It.QUALITY_PRESETS,i)?i:"high",muted:!1,elapsed:0,fps:60,drawCalls:0,deathReason:"",stats:{monstersRepelled:0,hitsLanded:0,notesRead:0,distanceWalked:0},player:{x:It.SPAWN_POS.x,y:It.PLAYER.EYE_HEIGHT,z:It.SPAWN_POS.z,yaw:0,pitch:0,vx:0,vy:0,vz:0,health:100,maxHealth:100,stamina:100,maxStamina:100,sanity:100,maxSanity:100,isGrounded:!0,isSprinting:!1,isCrouching:!1,noiseLevel:0,damageFlash:0,staticIntensity:0,heartbeatRate:62},inventory:{hasFlashlight:!1,flashlightOn:!1,battery:It.FLASHLIGHT_MAX_BATTERY,hasWeapon:!1,weaponName:"Facão Enferrujado",weaponDurability:0,maxDurability:It.WEAPON_MAX_DURABILITY},combat:{swingCooldown:0,swingProgress:0,isSwinging:!1,pulseCooldown:0,pulseActiveTimer:0,nearestShardBearing:0},progression:{shardsCollected:0,totalShards:It.TOTAL_SHARDS,collectedShardIds:[],voidCorruption:0,voidPhaseIndex:0,voidPhaseName:"Floresta Enluarada",portalOpen:!1,activePrompt:null,activeLore:null}}}function Ki(i,t,e){return i<t?t:i>e?e:i}function oi(i,t,e){return i+(t-i)*e}function Be(i,t,e){const n=Ki((e-i)/(t-i),0,1);return n*n*(3-2*n)}function nn(i=1337){let t=i>>>0;return function(){t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Wx(i,t,e=1337){let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,((n^n>>>16)>>>0)/4294967296}function cu(i){return i*i*i*(i*(i*6-15)+10)}function Ur(i,t,e,n,o){const r=Wx(i,t,o)*Math.PI*2;return Math.cos(r)*e+Math.sin(r)*n}function Lh(i,t,e=1337){const n=Math.floor(i),o=Math.floor(t),s=i-n,r=t-o,a=cu(s),c=cu(r),l=Ur(n,o,s,r,e),u=Ur(n+1,o,s-1,r,e),h=Ur(n,o+1,s,r-1,e),f=Ur(n+1,o+1,s-1,r-1,e);return oi(oi(l,u,a),oi(h,f,a),c)}function cs(i,t,e=4,n=2,o=.5,s=1337){let r=0,a=.5,c=1,l=0;for(let u=0;u<e;u++)r+=Lh(i*c,t*c,s+u*97)*a,l+=a,c*=n,a*=o;return l>0?r/l:0}function rl(i,t,e=3,n=2.05,o=.5,s=2027){let r=0,a=.5,c=1,l=0;for(let u=0;u<e;u++){const h=1-Math.abs(Lh(i*c,t*c,s+u*131));r+=h*h*a,l+=a,c*=n,a*=o}return l>0?r/l:0}const lu=`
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
`,Xx=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;function Yx(i){const t=new Al,e=new ia(-1,1,1,-1,0,1),n=new Re(new vn(2,2));n.frustumCulled=!1,t.add(n);const o=i.capabilities.getMaxAnisotropy();function s(l,{srgb:u=!1,half:h=!1,mips:f=!0,repeat:d=!0}={}){const g=Array.isArray(l)?l[0]:l,v=Array.isArray(l)?l[1]:l;return new gi(g,v,{type:h?Ni:mi,format:mn,colorSpace:u?Ye:Ti,wrapS:d?Zs:Zn,wrapT:d?Zs:Zn,minFilter:f?Ri:Sn,magFilter:Sn,generateMipmaps:f,anisotropy:f?Math.min(8,o):1,depthBuffer:!1})}function r(l,u,h={}){const f=new gn({vertexShader:Xx,fragmentShader:u,uniforms:h,depthTest:!1,depthWrite:!1,blending:di});n.material=f;const d=i.getRenderTarget();i.setRenderTarget(l),i.render(t,e),i.setRenderTarget(d),f.dispose()}function a(l,u,h){const f=s(l,{half:!0,mips:!1});r(f,`varying vec2 vUv;
${lu}
${h}
void main(){ gl_FragColor = vec4(height(vUv), 0., 0., 1.); }`);const d=s(l);r(d,`varying vec2 vUv; uniform sampler2D tH; uniform float uS; const float E = 1.0 / ${l.toFixed(1)};
      void main(){
        float h = texture2D(tH, vUv).r;
        float x = texture2D(tH, vUv + vec2(E,0.)).r - texture2D(tH, vUv - vec2(E,0.)).r;
        float y = texture2D(tH, vUv + vec2(0.,E)).r - texture2D(tH, vUv - vec2(0.,E)).r;
        vec3 n = normalize(vec3(-x * uS, -y * uS, 2.0 * E));
        gl_FragColor = vec4(n * 0.5 + 0.5, h);
      }`,{tH:{value:f.texture},uS:{value:u}});const g=s(l,{srgb:!0});return r(g,`varying vec2 vUv; uniform sampler2D tH; const float E = 1.0 / ${l.toFixed(1)};
      ${lu}
${h}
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
      }`,{tH:{value:f.texture}}),f.dispose(),{map:g.texture,normalMap:d.texture}}function c(l,u,h,f){const d=s(l,u);return r(d,h,f),d.texture}return{pbr:a,raw:c,target:s,run:r}}const Zx=""+new URL("bark_d-af5p3LnR.webp",import.meta.url).href,$x=""+new URL("bark_n-DBL-kU2Y.webp",import.meta.url).href,jx=""+new URL("barks_d-DqaezK6e.webp",import.meta.url).href,Kx=""+new URL("barks_n-DsY2jxJs.webp",import.meta.url).href,Jx=""+new URL("deadwood_d-DeFVhEUd.webp",import.meta.url).href,Qx=""+new URL("deadwood_n-BYr7hQvU.webp",import.meta.url).href,t2=""+new URL("litter_d-BpQgoiIy.webp",import.meta.url).href,e2=""+new URL("litter_n-2rS4PG4K.webp",import.meta.url).href,n2=""+new URL("masonry_d-DEXQ241J.webp",import.meta.url).href,i2=""+new URL("masonry_n-tfyPJewK.webp",import.meta.url).href,o2=""+new URL("moss_d-gOaqKBYh.webp",import.meta.url).href,s2=""+new URL("moss_n-B1ce7-3W.webp",import.meta.url).href,r2=""+new URL("mud_d-CH5yZ3Nj.webp",import.meta.url).href,a2=""+new URL("mud_n-BSaMQT7h.webp",import.meta.url).href,c2=""+new URL("planks_d-dooP0I_F.webp",import.meta.url).href,l2=""+new URL("planks_n-DPB1fuN3.webp",import.meta.url).href,u2=""+new URL("plants_d-BwIa6CAG.webp",import.meta.url).href,h2=""+new URL("plants_n-CBLFW2sJ.webp",import.meta.url).href,f2=""+new URL("props_d-CXzRU3Zu.webp",import.meta.url).href,d2=""+new URL("props_n-DUTSdoZK.webp",import.meta.url).href,p2=""+new URL("rock_d-D0bo5U3E.webp",import.meta.url).href,m2=""+new URL("rock_n-C8kawf3F.webp",import.meta.url).href,g2=""+new URL("rust_d-BIa6eHuq.webp",import.meta.url).href,v2=""+new URL("rust_n-BwGy9Oz4.webp",import.meta.url).href,x2=""+new URL("props-7DkyPyuI.json",import.meta.url).href,_2=Object.assign({"../assets/tex/bark_d.webp":Zx,"../assets/tex/bark_n.webp":$x,"../assets/tex/barks_d.webp":jx,"../assets/tex/barks_n.webp":Kx,"../assets/tex/deadwood_d.webp":Jx,"../assets/tex/deadwood_n.webp":Qx,"../assets/tex/litter_d.webp":t2,"../assets/tex/litter_n.webp":e2,"../assets/tex/masonry_d.webp":n2,"../assets/tex/masonry_n.webp":i2,"../assets/tex/moss_d.webp":o2,"../assets/tex/moss_n.webp":s2,"../assets/tex/mud_d.webp":r2,"../assets/tex/mud_n.webp":a2,"../assets/tex/planks_d.webp":c2,"../assets/tex/planks_n.webp":l2,"../assets/tex/plants_d.webp":u2,"../assets/tex/plants_n.webp":h2,"../assets/tex/props_d.webp":f2,"../assets/tex/props_n.webp":d2,"../assets/tex/rock_d.webp":p2,"../assets/tex/rock_n.webp":m2,"../assets/tex/rust_d.webp":g2,"../assets/tex/rust_n.webp":v2}),Ih={litter:{size:2048,tint:[.35,.285,.235],ground:!0},moss:{size:1024,tint:[.95,.9,.85],ground:!0},mud:{size:2048,tint:[.42,.36,.31],ground:!0},rock:{size:1024,tint:[.6,.58,.55],ground:!0},bark:{size:1024,tint:[.62,.58,.54]},planks:{size:1024,tint:[.62,.54,.47]},deadwood:{size:[512,1024],tint:[.95,.86,.76]},masonry:{size:1024,tint:[.75,.75,.75]},rust:{size:512,tint:[.6,.55,.52]},barks:{size:[3072,1024],tint:[.72,.69,.66],clampS:!0},props:{size:[4096,2048],tint:[.78,.76,.73],clampS:!0,clampT:!0}};let yo=null;const M2=i=>new Promise((t,e)=>{const n=_2[`../assets/tex/${i}.webp`];new Nx().load(n,t,void 0,()=>e(new Error(`Não carregou: ${i}`)))});async function y2(i=()=>{}){const t=[...Object.keys(Ih).flatMap(r=>[`${r}_d`,`${r}_n`]),"plants_d","plants_n"];let e=0;const n=r=>(i(++e/(t.length+1)),r),[o,...s]=await Promise.all([fetch(x2).then(r=>{if(!r.ok)throw new Error("Não carregou: props.json");return r.json()}).then(({base64:r})=>Uint8Array.from(atob(r),a=>a.charCodeAt(0)).buffer).then(n),...t.map(r=>M2(r).then(n))]);yo={raw:Object.fromEntries(t.map((r,a)=>[r,s[a]])),pieces:S2(o)}}function S2(i){const t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,o={};for(const s of e){const r=new Ee,a=new Int16Array(i,n+s.pos,s.verts*3),c=new Int8Array(i,n+s.nor,s.verts*4),l=new Uint16Array(i,n+s.uv,s.verts*2),u=new Float32Array(s.verts*3),h=new Float32Array(s.verts*3),f=new Float32Array(s.verts*2);for(let d=0;d<s.verts;d++){for(let g=0;g<3;g++)u[d*3+g]=a[d*3+g]/32767*s.scale,h[d*3+g]=c[d*4+g]/127;f[d*2]=l[d*2]/65535,f[d*2+1]=1-l[d*2+1]/65535}r.setAttribute("position",new ne(u,3)),r.setAttribute("normal",new ne(h,3)),r.setAttribute("uv",new ne(f,2)),r.setIndex(new ne(new Uint16Array(new Uint16Array(i,n+s.idx,s.tris*3)),1)),(o[s.group]||=[]).push({geo:r,size:s.size,atlas:s.atlas})}return o}function w2(i,t,e){for(const[o,s]of Object.entries(Ih)){const r=[].concat(s.size).map(g=>Math.max(128,Math.round(g*t))),a=r.length===1?[r[0],r[0]]:r,c=yo.raw[`${o}_d`],l=yo.raw[`${o}_n`];c.colorSpace=Ye,c.anisotropy=1;const u={tD:{value:c},tN:{value:l},uTint:{value:new z(...s.tint)}},h="varying vec2 vUv; uniform sampler2D tD; uniform sampler2D tN; uniform vec3 uTint;",f=i.raw(a,{srgb:!0},`${h}
      void main() {
        vec3 c = texture2D(tD, vUv).rgb; float x = texture2D(tN, vUv).b;
        gl_FragColor = vec4(c * uTint, ${s.ground?"mix(0.72, 0.98, x)":"clamp(x, 0.25, 1.0)"});
      }`,u),d=i.raw(a,{},`${h}
      void main() {
        vec3 t = texture2D(tN, vUv).rgb; vec2 n = t.rg * 2.0 - 1.0;
        float h = ${s.ground?"t.b":"dot(texture2D(tD, vUv).rgb, vec3(0.333))"};
        gl_FragColor = vec4(vec3(n, sqrt(max(1.0 - dot(n, n), 0.04))) * 0.5 + 0.5, h);
      }`,u);for(const g of[f,d])s.clampS&&(g.wrapS=Zn),s.clampT&&(g.wrapT=Zn);c.dispose(),l.dispose(),e[o]={map:f,normalMap:d}}const n=yo.raw.plants_d;n.colorSpace=Ye;for(const o of[n,yo.raw.plants_n])o.anisotropy=4,o.wrapS=o.wrapT=Zn;e.plants={map:n,normalMap:yo.raw.plants_n}}const fa=i=>yo.pieces[i],uu={shingles:[1024,.09,`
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
    }`]};let $i=null;function b2(i,t=1){if($i)return $i;$i={};for(const e of Object.keys(uu)){const[n,o,s]=uu[e];$i[e]=i.pbr(Math.max(128,Math.round(n*t)),o,s)}return w2(i,t,$i),$i}function da(){if(!$i)throw new Error("Superfícies PBR ainda não foram geradas.");return $i}function Cn(i,t={}){const{triplanar:e=0,space:n="object",extend:o,normal:s=1,...r}=t,a=da()[i],c=new fi({roughness:1,metalness:0,...r});e||(c.map=a.map,c.normalMap=a.normalMap,c.normalScale.setScalar(s));const l=`${i}|${e}|${n}|${s}|${o?o.key:""}`;return c.customProgramCacheKey=()=>l,c.onBeforeCompile=u=>{if(e){u.uniforms.tTriMap={value:a.map},u.uniforms.tTriNormal={value:a.normalMap};const h=n==="world";u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTriPos; varying vec3 vTriN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          {
            vec4 tp = vec4(position, 1.0); vec3 tn = normal;
            ${h?`#ifdef USE_INSTANCING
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
              normal = normalize(normal + v * min(1.0, 1.6 / max(length(v), 1e-4)) * ${s.toFixed(2)});
            }
          }`)}else u.fragmentShader=u.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * texture2D(map, vMapUv).a;");o&&o.apply(u)},c}const qr=new z(.05,.47,-.88).normalize(),Ne={uTime:{value:0},uCorruption:{value:0},uWind:{value:1},uViewer:{value:new z},uPulse:{value:new Ae}},Ul=`
  const vec3 MOON_DIR = vec3(${qr.x.toFixed(5)}, ${qr.y.toFixed(5)}, ${qr.z.toFixed(5)});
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
`;let hu=!1;function A2(){hu||(hu=!0,se.fog_pars_vertex=`
#ifdef USE_FOG
  varying vec3 vFogWorld;
#endif`,se.fog_vertex=`
#ifdef USE_FOG
  vec4 fogWorldPos = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
    fogWorldPos = batchingMatrix * fogWorldPos;
  #endif
  #ifdef USE_INSTANCING
    fogWorldPos = instanceMatrix * fogWorldPos;
  #endif
  vFogWorld = (modelMatrix * fogWorldPos).xyz;
#endif`,se.fog_pars_fragment=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying vec3 vFogWorld;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
  ${Ul}
#endif`,se.fog_fragment=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp(-fogOptical(cameraPosition, vFogWorld, fogDensity));
  #else
    float fogFactor = smoothstep(fogNear, fogFar, distance(cameraPosition, vFogWorld));
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogTint(normalize(vFogWorld - cameraPosition), fogColor), fogFactor);
#endif`)}const Nl=`
  uniform float uTime; uniform float uWind;
  vec2 windAt(vec2 p) {
    float g = sin(p.x * 0.11 + uTime * 0.55) * sin(p.y * 0.09 - uTime * 0.38) * 0.5 + 0.5;
    float gust = 0.35 + g * g * 1.3;
    return vec2(sin(uTime * 1.7 + p.x * 0.7 + p.y * 0.35), cos(uTime * 1.35 + p.y * 0.8)) * gust * uWind;
  }
`;new z(0,1,0);function Fi(i){let t=0;const e=i.map(r=>{const a=r.index?r.toNonIndexed():r;return a.attributes.normal||a.computeVertexNormals(),t+=a.attributes.position.count,a}),n={position:new Float32Array(t*3),normal:new Float32Array(t*3),uv:new Float32Array(t*2),color:new Float32Array(t*3).fill(1)};let o=0;for(const r of e){const a=r.attributes.position.count;n.position.set(r.attributes.position.array.subarray(0,a*3),o*3),n.normal.set(r.attributes.normal.array.subarray(0,a*3),o*3),r.attributes.uv&&n.uv.set(r.attributes.uv.array.subarray(0,a*2),o*2),r.attributes.color&&n.color.set(r.attributes.color.array.subarray(0,a*3),o*3),o+=a,r.dispose()}const s=new Ee;return s.setAttribute("position",new ne(n.position,3)),s.setAttribute("normal",new ne(n.normal,3)),s.setAttribute("uv",new ne(n.uv,2)),s.setAttribute("color",new ne(n.color,3)),s.computeBoundingSphere(),s}const fu=new Jt,E2=new jn,T2=new rn,C2=new z,R2=new z;function ge(i,t=0,e=0,n=0,o=0,s=0,r=0,a=1,c=a,l=a){return fu.compose(C2.set(t,e,n),E2.setFromEuler(T2.set(o,s,r)),R2.set(a,c,l)),i.applyMatrix4(fu),i}function dt(i,t,e=0){const n=i.index?i.toNonIndexed():i,o=n.attributes.position.count,s=new Zt(t),r=new Float32Array(o*3);for(let a=0;a<o;a++){const c=e?1+Math.sin(a*12.9898)*.5*e:1;r[a*3]=s.r*c,r[a*3+1]=s.g*c,r[a*3+2]=s.b*c}return n.setAttribute("color",new ne(r,3)),n}function wo(i,t=.5,e=!1){const n=i.index?i.toNonIndexed():i;n.computeVertexNormals();const o=n.attributes.position,s=n.attributes.normal,r=new Float32Array(o.count*2);for(let a=0;a<o.count;a++){const c=Math.abs(s.getX(a)),l=Math.abs(s.getY(a)),u=Math.abs(s.getZ(a));let h,f;c>=l&&c>=u?(h=o.getZ(a),f=o.getY(a)):l>=u?(h=o.getX(a),f=o.getZ(a)):(h=o.getX(a),f=o.getY(a)),r[a*2]=(e?f:h)*t,r[a*2+1]=(e?h:f)*t}return n.setAttribute("uv",new ne(r,2)),n}function _e(i,t,e,n=.03,o=3,s=1){const r=new $e(i,t,e,o,Math.max(1,Math.round(o*t/Math.max(i,e,.01)))||1,o),a=r.attributes.position,c=new Map,l=nn(s*7919+13),u=i/2,h=t/2,f=e/2;for(let d=0;d<a.count;d++){const g=a.getX(d),v=a.getY(d),p=a.getZ(d),m=`${g.toFixed(3)},${v.toFixed(3)},${p.toFixed(3)}`;let _=c.get(m);if(!_){const y=(Math.abs(g)>u-.001)+(Math.abs(v)>h-.001)+(Math.abs(p)>f-.001),x=y>=2?n*(.6+l()*.9)*(y-1)*.5:0;_=[g-Math.sign(g)*x+(l()-.5)*n*.6,v-Math.sign(v)*x+(l()-.5)*n*.6,p-Math.sign(p)*x+(l()-.5)*n*.6],c.set(m,_)}a.setXYZ(d,_[0],_[1],_[2])}return r.computeVertexNormals(),r}function P2(i,t){const e=[];for(let n=0;n<i.length-1;n++){const o=i[Math.max(0,n-1)],s=i[n],r=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let c=0;c<t;c++){const l=c/t,u=[0,1,2].map(h=>.5*(2*s[h]+(r[h]-o[h])*l+(2*o[h]-5*s[h]+4*r[h]-a[h])*l*l+(3*s[h]-o[h]-3*r[h]+a[h])*l*l*l));e.push([...u,s[3]+(r[3]-s[3])*l])}}return e.push(i[i.length-1]),e}function be(i,{sides:t=8,uRep:e=1,vLen:n=1,flare:o=0,cap:s=!1,seed:r=0,smooth:a=0}={}){a>1&&(i=P2(i,a));const c=[],l=[],u=[],h=[],f=new z,d=new z(1,0,0),g=new z;let v=0;const p=i.map(y=>new z(y[0],y[1],y[2]));for(let y=0;y<p.length;y++){const x=p[Math.max(0,y-1)],T=p[Math.min(p.length-1,y+1)];f.subVectors(T,x).normalize(),y===0?d.set(Math.abs(f.x)>.9?0:1,0,Math.abs(f.x)>.9?1:0):v+=p[y].distanceTo(p[y-1])/n,d.addScaledVector(f,-d.dot(f)).normalize(),g.crossVectors(f,d);const b=i[y][3];for(let R=0;R<=t;R++){const E=R/t*Math.PI*2,S=o?1+o*Math.exp(-y*1.1)*(.5+.5*Math.cos(E*5+r))*1.4:1,M=Math.cos(E),C=Math.sin(E),O=d.x*M+g.x*C,F=d.y*M+g.y*C,V=d.z*M+g.z*C;c.push(p[y].x+O*b*S,p[y].y+F*b*S,p[y].z+V*b*S),l.push(O,F,V),u.push(R/t*e,v)}}const m=t+1;for(let y=0;y<p.length-1;y++)for(let x=0;x<t;x++){const T=y*m+x;h.push(T,T+1,T+m,T+1,T+m+1,T+m)}if(s)for(const[y,x]of[[0,!0],[p.length-1,!1]]){const T=c.length/3,b=p[y];c.push(b.x,b.y,b.z),f.subVectors(p[Math.min(p.length-1,y+1)],p[Math.max(0,y-1)]).normalize(),x&&f.negate(),l.push(f.x,f.y,f.z),u.push(.5,.5);for(let R=0;R<t;R++){const E=y*m+R;x?h.push(T,E+1,E):h.push(T,E,E+1)}}const _=new Ee;return _.setAttribute("position",new re(c,3)),_.setAttribute("normal",new re(l,3)),_.setAttribute("uv",new re(u,2)),_.setIndex(h),_}function He(i,t,e,n=e,o=8,s={}){return be([[...i,e],[(i[0]+t[0])/2,(i[1]+t[1])/2,(i[2]+t[2])/2,(e+n)/2],[...t,n]],{sides:o,cap:!0,...s})}function ys(i,t){const e=i.attributes.position,n=i.attributes.normal,o=new Map;for(let s=0;s<e.count;s++){const r=`${e.getX(s).toFixed(3)},${e.getY(s).toFixed(3)},${e.getZ(s).toFixed(3)}`,a=o.get(r)||[0,0,0];a[0]+=n.getX(s),a[1]+=n.getY(s),a[2]+=n.getZ(s),o.set(r,a)}for(let s=0;s<e.count;s++){const r=e.getX(s),a=e.getY(s),c=e.getZ(s),l=o.get(`${r.toFixed(3)},${a.toFixed(3)},${c.toFixed(3)}`),u=Math.hypot(l[0],l[1],l[2])||1,h=t(r,a,c);e.setXYZ(s,r+l[0]/u*h,a+l[1]/u*h,c+l[2]/u*h)}return i.computeVertexNormals(),i}const Ke={cone(i,t,e,n,o=0,s=.05){const r=t[0]-i[0],a=t[1]-i[1],c=t[2]-i[2],l=1/(r*r+a*a+c*c||1e-9);return{bone:o,k:s,d(u,h,f){const d=u-i[0],g=h-i[1],v=f-i[2];let p=(d*r+g*a+v*c)*l;p=p<0?0:p>1?1:p;const m=d-r*p,_=g-a*p,y=v-c*p;return Math.sqrt(m*m+_*_+y*y)-(e+(n-e)*p)}}},ellipsoid(i,t,e=0,n=.05,o=!1,s=0){const r=Math.cos(-s),a=Math.sin(-s);return{bone:e,k:n,sub:o,d(c,l,u){const h=c-i[0];let f=l-i[1],d=u-i[2];if(s){const p=f*r-d*a;d=f*a+d*r,f=p}const g=Math.hypot(h/t[0],f/t[1],d/t[2]),v=Math.hypot(h/(t[0]*t[0]),f/(t[1]*t[1]),d/(t[2]*t[2]));return v<1e-6?-Math.min(t[0],t[1],t[2]):g*(g-1)/v}}},box(i,t,e=.02,n=0,o=.03,s=!1){return{bone:n,k:o,sub:s,d(r,a,c){const l=Math.abs(r-i[0])-t[0]+e,u=Math.abs(a-i[1])-t[1]+e,h=Math.abs(c-i[2])-t[2]+e;return Math.hypot(Math.max(l,0),Math.max(u,0),Math.max(h,0))+Math.min(Math.max(l,u,h),0)-e}}},fn(i,t=0,e=.03,n=!1){return{bone:t,k:e,sub:n,d:i}}};function Hr(i,t,e,n){let o=1e9;for(let s=0;s<i.length;s++){const r=i[s];let a=r.d(t,e,n);const c=r.k;if(r.sub){a=-a;const l=Math.max(c-Math.abs(o-a),0)/c;o=Math.max(o,a)+l*l*c*.25}else{const l=Math.max(c-Math.abs(o-a),0)/c;o=Math.min(o,a)-l*l*c*.25}}return o}function Fl(i,t,e,n,{detail:o=null,bones:s=0,soft:r=.09,color:a=null}={}){const c=Math.ceil((e[0]-t[0])/n)+1,l=Math.ceil((e[1]-t[1])/n)+1,u=Math.ceil((e[2]-t[2])/n)+1,h=new Float32Array(c*l*u).fill(1),f=(E,S,M)=>E+c*(S+l*M),d=o?(E,S,M)=>Hr(i,E,S,M)+o(E,S,M):(E,S,M)=>Hr(i,E,S,M),g=5,v=n*g*.9+.03;for(let E=0;E<u;E+=g)for(let S=0;S<l;S+=g)for(let M=0;M<c;M+=g){const C=Hr(i,t[0]+(M+g/2)*n,t[1]+(S+g/2)*n,t[2]+(E+g/2)*n),O=Math.abs(C)>v*1.6;for(let F=E;F<Math.min(E+g,u);F++)for(let V=S;V<Math.min(S+g,l);V++)for(let q=M;q<Math.min(M+g,c);q++)h[f(q,V,F)]=O?C:d(t[0]+q*n,t[1]+V*n,t[2]+F*n)}const p=new Int32Array(c*l*u).fill(-1),m=[],_=[];for(let E=0;E<u-1;E++)for(let S=0;S<l-1;S++)for(let M=0;M<c-1;M++){let C=0;for(let Y=0;Y<8;Y++)h[f(M+(Y&1),S+(Y>>1&1),E+(Y>>2))]<0&&(C|=1<<Y);if(C===0||C===255)continue;let O=0,F=0,V=0,q=0;for(let Y=0;Y<8;Y++)for(let ct=0;ct<3;ct++){if(Y&1<<ct)continue;const J=Y|1<<ct;if((C>>Y&1)===(C>>J&1))continue;const et=h[f(M+(Y&1),S+(Y>>1&1),E+(Y>>2))],gt=h[f(M+(J&1),S+(J>>1&1),E+(J>>2))],D=et/(et-gt);O+=(Y&1)+(ct===0?D:0),F+=(Y>>1&1)+(ct===1?D:0),V+=(Y>>2)+(ct===2?D:0),q++}p[f(M,S,E)]=m.length/3,m.push(t[0]+(M+O/q)*n,t[1]+(S+F/q)*n,t[2]+(E+V/q)*n)}const y=(E,S,M,C,O)=>{E<0||S<0||M<0||C<0||(O?_.push(E,M,S,E,C,M):_.push(E,S,M,E,M,C))};for(let E=1;E<u-1;E++)for(let S=1;S<l-1;S++)for(let M=1;M<c-1;M++){const C=h[f(M,S,E)]<0;C!==h[f(M+1,S,E)]<0&&y(p[f(M,S-1,E-1)],p[f(M,S,E-1)],p[f(M,S,E)],p[f(M,S-1,E)],!C),C!==h[f(M,S+1,E)]<0&&y(p[f(M-1,S,E-1)],p[f(M-1,S,E)],p[f(M,S,E)],p[f(M,S,E-1)],!C),C!==h[f(M,S,E+1)]<0&&y(p[f(M-1,S-1,E)],p[f(M,S-1,E)],p[f(M,S,E)],p[f(M-1,S,E)],!C)}const x=m.length/3,T=new Float32Array(x*3),b=n*.35;for(let E=0;E<x;E++){const S=m[E*3],M=m[E*3+1],C=m[E*3+2],O=d(S+b,M,C)-d(S-b,M,C),F=d(S,M+b,C)-d(S,M-b,C),V=d(S,M,C+b)-d(S,M,C-b),q=Math.hypot(O,F,V)||1;T[E*3]=O/q,T[E*3+1]=F/q,T[E*3+2]=V/q}const R=new Ee;if(R.setAttribute("position",new re(m,3)),R.setAttribute("normal",new ne(T,3)),R.setAttribute("uv",new ne(new Float32Array(x*2),2)),a){const E=new Float32Array(x*3);for(let S=0;S<x;S++){const M=a(m[S*3],m[S*3+1],m[S*3+2],T[S*3],T[S*3+1],T[S*3+2]);E[S*3]=M[0],E[S*3+1]=M[1],E[S*3+2]=M[2]}R.setAttribute("color",new ne(E,3))}if(R.setIndex(_),s){const E=new Uint16Array(x*4),S=new Float32Array(x*4),M=new Float32Array(s);for(let C=0;C<x;C++){M.fill(0);let O=1e9;const F=m[C*3],V=m[C*3+1],q=m[C*3+2],Y=i.map(et=>et.sub?1e9:et.d(F,V,q));for(const et of Y)et<O&&(O=et);for(let et=0;et<i.length;et++){if(i[et].sub)continue;const gt=Math.max(0,1-(Y[et]-O)/r);M[i[et].bone]=Math.max(M[i[et].bone],gt*gt)}let ct=0;const J=[];for(let et=0;et<4;et++){let gt=-1;for(let D=0;D<s;D++)!J.includes(D)&&M[D]>0&&(gt<0||M[D]>M[gt])&&(gt=D);if(gt<0)break;J.push(gt),ct+=M[gt]}for(let et=0;et<J.length;et++)E[C*4+et]=J[et],S[C*4+et]=M[J[et]]/ct}R.setAttribute("skinIndex",new ne(E,4)),R.setAttribute("skinWeight",new ne(S,4))}return R.computeBoundingSphere(),R.computeBoundingBox(),R}const{SPAWN_POS:ts,CABIN_POS:Xe,PORTAL_POS:hi,LANDMARKS:Yr}=It,nc=440,ic=220;function tr(i,t,e,n,o,s){const r=o-e,a=s-n,c=Ki(((i-e)*r+(t-n)*a)/(r*r+a*a||1),0,1);return Math.hypot(i-e-r*c,t-n-a*c)}const Dh=[[[0,22],[-14,25],[-34,22]],[[0,22],[16,23],[38,18]],[[0,-8],[-22,-4],[-40,-14],[-58,-18]],[[0,-8],[24,-10],[44,-20],[62,-26]],[[0,-34],[-10,-50],[-24,-64]],[[0,-34],[14,-56],[32,-78]],[[-34,22],[-62,34],[-92,54]],[[38,18],[64,38],[88,64]],[[-24,-64],[-56,-72],[-86,-88]],[[62,-26],[82,-56],[94,-92]]];function Ko(i,t){let e=1e9;for(const n of Dh)for(let o=0;o<n.length-1;o++)e=Math.min(e,tr(i,t,n[o][0],n[o][1],n[o+1][0],n[o+1][1]));return e}function L2(i){const t=[];let e=1;for(const n of Dh){let o=i*.45;for(let s=0;s<n.length-1;s++){const[r,a]=n[s],[c,l]=n[s+1],u=Math.hypot(c-r,l-a);for(;o<u;){const h=o/u;t.push([r+(c-r)*h-(l-a)/u*1.7*e,a+(l-a)*h+(c-r)/u*1.7*e]),e=-e,o+=i}o-=u}}return t}const I2=Yr.map(i=>Ki(cs(i.x*.022+3.1,i.z*.022-1.7,3,2,.5,101)*2.1*.55,-.35,1.35));function pn(i,t){let e=cs(i*.02,t*.02,4,2.05,.5,101)*2.85;e+=rl(i*.036+7.2,t*.036-4.1,2,2.1,.5,404)*.9-.35,e=oi(e,0,1-Be(6,16,Math.hypot(i-ts.x,t-ts.z))),e=oi(e,0,1-Be(7.5,15.5,Math.hypot(i-Xe.x,t-Xe.z)));const n=Math.hypot(i-hi.x,t-hi.z);e=oi(e,0,1-Be(10.5,22,n)),e=oi(e,0,1-Be(3,7.5,tr(i,t,ts.x,ts.z+2,Xe.x,Xe.z+3))),e=oi(e,0,1-Be(2.6,7,tr(i,t,Xe.x,Xe.z-3.5,hi.x,hi.z+6)));for(let r=0;r<Yr.length;r++){const a=Yr[r],c=Math.hypot(i-a.x,t-a.z);c<13&&(e=oi(e,I2[r],1-Be(6,12.5,c)))}const o=cs(i*.035+11.4,t*.035-8.2,2,2,.5,888)*6,s=Math.max(Math.abs(i),Math.abs(t))+o*.5;if(s>108){const r=Be(108,139,s);e+=r*r*21*(.72+.58*rl(i*.055,t*.055,3,2,.5,909))}return Math.abs(i-Xe.x)<3.55&&t>Xe.z-3.05&&t<Xe.z+5.75&&(e=Math.max(e,.06*(1-Be(Xe.z+5.15,Xe.z+5.75,t)))),n<7.8&&(e=Math.max(e,.08*(1-Be(7.1,7.8,n)))),e}function D2(i,t){const e=pn(i,t),n=Math.hypot(i,t);if(n<140)return e;const o=Be(140,215,n);return e+o*(16+34*rl(i*.014+3,t*.014,4,2.1,.5,77))}function U2(){const i=ic+1,t=new vn(nc,nc,ic,ic);t.rotateX(-Math.PI/2);const e=t.attributes.position,n=new Float32Array(i*i*4);for(let d=0;d<e.count;d++){const g=D2(e.getX(d),e.getZ(d));e.setY(d,g),n[d*4]=g,n[d*4+3]=1}t.computeVertexNormals();const o=new Uint16Array(i*i*4);for(let d=0;d<o.length;d++)o[d]=Wd.toHalfFloat(n[d]);const s=new Di(o,i,i,mn,Ni);s.magFilter=s.minFilter=Sn,s.needsUpdate=!0;const r=512,a=It.WORLD_SIZE,c=new Uint8Array(r*r*4);for(let d=0;d<r;d++)for(let g=0;g<r;g++){const v=((g+.5)/r-.5)*a,p=((d+.5)/r-.5)*a,m=cs(v*.22,p*.22,2,2,.5,611)*1.3,_=Math.min(tr(v,p,ts.x,ts.z+2,Xe.x,Xe.z+4),tr(v,p,Xe.x,Xe.z-3.5,hi.x,hi.z+5.5));let y=1-Be(.55,1.75,_+m);y=Math.max(y,(1-Be(.3,1.4,Ko(v,p)+m*.9))*.85);let x=1-Be(6.5,11,Math.hypot(v-hi.x,p-hi.z)+m);for(const C of Yr)x=Math.max(x,(1-Be(2,6,Math.hypot(v-C.x,p-C.z)+m))*.85);const T=Math.abs(v-Xe.x)<3.9&&p>Xe.z-3.4&&p<Xe.z+5.6,b=1-Be(4.5,8,Math.hypot((v-Xe.x)*.9,p-Xe.z-1)+m),R=Be(-.12,.42,cs(v*.055,p*.055,3,2,.5,512));let E=(1-y)*(1-x*.9)*(1-b*.8)*(.45+.55*R);T&&(E=0);const S=(d*r+g)*4;c[S]=Ki(Math.max(y,b*.6),0,1)*255,c[S+1]=Ki(x,0,1)*255;const M=.55+.6*cs(v*.31+5,p*.31,2,2,.5,717)+.3*Be(.05,.6,y)*(1-y);c[S+2]=T?0:Ki(M*(1-y*.8)*(1-x*.45)+.06,.05,1)*255,c[S+3]=Ki(E,0,1)*255}const l=new Di(c,r,r);l.magFilter=l.minFilter=Sn,l.needsUpdate=!0;const u=da(),h=new fi({roughness:1,metalness:0});h.customProgramCacheKey=()=>"ecos-ground",h.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTime:Ne.uTime,uCorruption:Ne.uCorruption,tMask:{value:l},tA:{value:u.litter.map},tAn:{value:u.litter.normalMap},tB:{value:u.moss.map},tBn:{value:u.moss.normalMap},tC:{value:u.mud.map},tCn:{value:u.mud.normalMap},tD:{value:u.rock.map},tDn:{value:u.rock.normalMap}}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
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
          vec4 m = texture2D(tMask, p / ${a.toFixed(1)} + 0.5);
          float slope = 1.0 - normalize(vGn).y;
          float broad = gn(p * 0.045) * 0.6 + gn(p * 0.21) * 0.4;
          // Two rotated scales cross-faded by noise hide the tiling
          vec2 u1 = p * 0.62, u2 = mat2(0.76, 0.65, -0.65, 0.76) * p * 0.51 + 7.3;
          float mixer = smoothstep(0.38, 0.62, gn(p * 0.35 + 9.0)), moss = smoothstep(0.42, 0.78, gn(p * 0.10 + 40.0) * 0.7 + broad * 0.3);
          vec4 a = mix(texture2D(tA, u1), texture2D(tA, u2), mixer);
          vec4 an = mix(texture2D(tAn, u1), texture2D(tAn, u2), mixer);
          vec4 b = texture2D(tB, u2 * 1.25), bn = texture2D(tBn, u2 * 1.25);
          vec4 c = texture2D(tC, u1 * 0.95), cn = texture2D(tCn, u1 * 0.95);
          vec4 d = texture2D(tD, u2 * 0.75), dn = texture2D(tDn, u2 * 0.75);
          // Height-aware blending: leaves fill hollows, stones poke through
          vec4 w = vec4(1.0, moss * (1.0 - m.r), 0.0, 0.0);
          w.z = m.r * 2.2; w.w = smoothstep(0.16, 0.42, slope + (broad - 0.5) * 0.2) * 1.8 + m.g * 0.35;
          vec4 hts = vec4(an.a, bn.a, cn.a, dn.a) + w * 1.1 - step(w, vec4(0.01)) * 9.0;
          float top = max(max(hts.x, hts.y), max(hts.z, hts.w)) - 0.22;
          w = max(hts - top, 0.0); w /= (w.x + w.y + w.z + w.w);
          gAlb = a * w.x + b * w.y + c * w.z + d * w.w;
          gNor = (an * w.x + bn * w.y + cn * w.z + dn * w.w).xyz * 2.0 - 1.0;
          gAlb.rgb *= 0.55 + 0.80 * broad;
          float ash = m.g * smoothstep(0.35, 0.75, gn(p * 0.8) * 0.5 + broad * 0.6);
          gAlb.rgb = mix(gAlb.rgb, vec3(0.085, 0.082, 0.080) * (0.6 + broad), ash * 0.6);
          // Standing water in the lowest hollows
          float wet = smoothstep(0.62, 0.30, cn.a) * smoothstep(0.56, 0.70, gn(p * 0.16 + 3.0)) * m.r;
          gAlb.rgb *= 1.0 - wet * 0.55; gAlb.a = mix(gAlb.a, 0.16, wet); gNor.xy *= 1.0 - wet * 0.8;
          diffuseColor.rgb = gAlb.rgb;

          float corr = clamp(uCorruption, 0.0, 1.0); gCrack = 0.0;
          if (corr > 0.16) {
            vec2 q = p + vec2(gn(p * 0.9), gn(p * 0.9 + 31.0)) * 1.4;
            float r1 = abs(gn(q * 0.16) - 0.5), r2 = abs(gn(q * 0.42 + 5.0) - 0.5);
            float dp = length(p - vec2(${hi.x.toFixed(1)}, ${hi.z.toFixed(1)}));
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
        totalEmissiveRadiance += mix(vec3(0.95, 0.24, 0.04), vec3(0.85, 0.09, 0.045), smoothstep(0.6, 1.0, uCorruption)) * gCrack;`)};const f=new Re(t,h);return f.receiveShadow=!0,f.matrixAutoUpdate=!1,{mesh:f,heightTex:s,maskTex:l,maskSpan:a,size:nc}}function N2(i){const t=new gn({side:wn,depthWrite:!1,fog:!1,uniforms:{uTime:Ne.uTime,uCorruption:Ne.uCorruption,uFog:{value:i.color}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,fragmentShader:`
      varying vec3 vDir;
      uniform float uTime; uniform float uCorruption; uniform vec3 uFog;
      ${Ul}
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

        vec3 zen = mix(mix(vec3(0.0008, 0.0011, 0.0020), vec3(0.0060, 0.0020, 0.0014), hell), vec3(0.0050, 0.0008, 0.0016), last);
        vec3 mid = mix(mix(vec3(0.0022, 0.0028, 0.0046), vec3(0.0200, 0.0052, 0.0026), hell), vec3(0.0210, 0.0022, 0.0030), last);
        vec3 col = mix(mid, zen, pow(up, 0.55));

        // Stars, sparse and varied
        vec2 sp = d.xz / (up + 0.35) * 70.0;
        vec2 si = floor(sp); float sr = h2(si);
        vec2 so = vec2(h2(si + 3.1), h2(si + 7.7)) * 0.6 + 0.2;
        float star = smoothstep(0.10, 0.0, length(fract(sp) - so)) * step(0.90, sr);
        star *= pow(fract(sr * 91.7), 5.0) * (0.7 + 0.3 * sin(uTime * (1.0 + sr * 3.0) + sr * 40.0));
        col += vec3(0.85, 0.92, 1.0) * star * 0.05 * smoothstep(0.06, 0.4, up) * (1.0 - hell * 0.7);

        // Moon disc
        vec3 R = normalize(cross(vec3(0, 1, 0), MOON_DIR)), U = cross(MOON_DIR, R);
        vec2 m = vec2(dot(d, R), dot(d, U)) / 0.034;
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
        vec3 body = mix(vec3(0.0012, 0.0015, 0.0022), vec3(0.0070, 0.0018, 0.0014), hell) + lit * mix(0.07, 0.30, ecl);

        col += surf * disc * mix(0.012, 0.75, ecl);
        float halo = exp(-max(mr - 1.0, 0.0) * 0.75) * 0.14 + exp(-max(mr - 1.0, 0.0) * 0.10) * 0.040;
        col += glowCol * halo * mix(0.05, 0.45, ecl) * (1.0 - disc) * step(0.0, md);
        // Burning corona once totality nears
        float an = atan(m.y, m.x);
        float cor = exp(-abs(mr - 1.02) * 7.0) * (0.6 + 0.8 * n2(vec2(an * 3.0, uTime * 0.25)));
        col += vec3(1.8, 0.42, 0.10) * cor * ecl;
        col = mix(col, body, cloud * 0.97 * smoothstep(0.0, 0.10, up));

        // Vertical wound tearing the zenith open in the final phases
        float tear = abs(d.x + (fbm(vec2(d.y * 7.0, 2.0)) - 0.5) * 0.22);
        float rift = smoothstep(0.55, 1.0, c) * smoothstep(0.22, 0.75, up);
        col += vec3(0.55, 0.10, 0.05) * rift * (exp(-tear * 90.0) * 1.6 + exp(-tear * 14.0) * 0.16);

        // Dissolve into the exact fog colour at the horizon
        float haze = exp(-up * 9.5);
        col = mix(col, fogTint(d, uFog), haze);
        gl_FragColor = vec4(max(col, 0.0), 1.0);
      }`}),e=new Re(new pi(100,32,20),t);return e.frustumCulled=!1,e.renderOrder=-10,e}function F2(i,t,e,n,o,s){const r=t+n/2,a=34;for(let c=0;c<a;c++){const l=c/a,u=e+o-4-l*(o-14),h=n*.47*Math.sin(Math.min(1,l*1.9+.22)*Math.PI*.5)*Math.pow(1-l,.62);for(const f of[-1,1]){const d=78+s()*34+l*24;i.fillStyle=`rgb(${d*.66|0},${d|0},${d*.34|0})`;const g=11;for(let v=0;v<g;v++){const p=v/g,m=r+f*h*p,_=u-h*p*.3+p*p*5,y=7.5*(1-p*.75);i.beginPath(),i.ellipse(m,_-y*.4,2.8*(1-p*.4),y,f*.35,0,Math.PI*2),i.ellipse(m,_+y*.4,2.6*(1-p*.4),y*.8,-f*.35,0,Math.PI*2),i.fill()}}}i.strokeStyle="#46502a",i.lineWidth=3,i.beginPath(),i.moveTo(r,e+o),i.lineTo(r,e+12),i.stroke()}function z2(i){const n=document.createElement("canvas");n.width=512,n.height=1024;const o=n.getContext("2d",{willReadFrequently:!0});o.lineCap="round",F2(o,26,0,460,1024,nn(90210));const s=o.getImageData(0,0,512,1024).data;for(let a=0;a<s.length;a+=4)s[a+3]<8&&(s[a]=58,s[a+1]=84,s[a+2]=30);const r=new Di(s,512,1024);return r.flipY=!0,r.colorSpace=Ye,r.generateMipmaps=!0,r.minFilter=Ri,r.magFilter=Sn,r.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),r.needsUpdate=!0,r}function O2(i,t,e,n,o,s,r,a,c,l,u,h,f){const d=Math.cos(o),g=Math.sin(o),[v,p]=l,m=[];let _=0,y=0,x=s;for(let E=0;E<=u;E++){const S=E/u,M=a*.5*(.55+.45*Math.sin(Math.min(1,S*1.6)*Math.PI*.5));m.push([_,y,M,S]),x-=c/u,_+=Math.cos(x)*(r/u),y+=Math.sin(x)*(r/u)}const T=(E,S)=>{const[M,C,O]=E,F=S*O,V=Math.abs(S)*O*f;return[t+d*M-g*F,e+C-V,n+g*M+d*F]},b=(E,S)=>{const M=E[0],C=E[2],O=Math.hypot(M,C)||1,F=.55+S*.35,V=.75,q=Math.hypot(F,V);return[M/O*F/q,V/q,C/O*F/q]},R=[[-1,0],[0,1]];for(let E=0;E<u;E++)for(const[S,M]of R){const C=[[m[E],S],[m[E],M],[m[E+1],M],[m[E],S],[m[E+1],M],[m[E+1],S]];for(const[O,F]of C){const V=T(O,F),q=b(V,O[3]);i.pos.push(...V),i.nor.push(...q),i.uv.push(v+(p-v)*(F*.5+.5),O[3]*.985+.004);const Y=h*(.42+.58*O[3]);i.col.push(Y,Y,Y)}}}function V2(i){const t=new Ee;return t.setAttribute("position",new re(i.pos,3)),t.setAttribute("normal",new re(i.nor,3)),t.setAttribute("uv",new re(i.uv,2)),t.setAttribute("color",new re(i.col,3)),t}const B2=[0,1,2].map(i=>[(i+64/1024)/3,896/1024/3]);function al(i,t,e=0){const n=i.attributes.uv,[o,s]=B2[t];for(let r=0;r<n.count;r++)n.setXY(r,o+s*Math.min(1,n.getX(r)),n.getY(r)+e);return i}function du(i,t,e,n,o,s){const r=[],a=[],c=[],l=[];for(const d of n){const[g,v]=i(d),[p,m]=i(d+.05);for(let _=0;_<=o;_++){const y=_/o*Math.PI*2,x=Math.cos(y),T=Math.sin(y),b=t(y,d),R=(t(y+.02,d)-t(y-.02,d))/(2*.02)/Math.max(b,.001),E=(t(y,d+.02)-t(y,d-.02))/(2*.02);let S=x+T*R,M=T-x*R,C=-E-((p-g)*x+(m-v)*T)/.05;const O=Math.hypot(S,C,M);r.push(g+x*b,d,v+T*b),a.push(S/O,C/O,M/O),c.push(1-_/o,d/s)}}const h=o+1;for(let d=0;d<n.length-1;d++)for(let g=0;g<o;g++){const v=d*h+g;l.push(v,v+h,v+1,v+1,v+h,v+h+1)}const f=new Ee;return f.setAttribute("position",new re(r,3)),f.setAttribute("normal",new re(a,3)),f.setAttribute("uv",new re(c,2)),f.setIndex(l),f}function Uh(i,{H:t,r0:e,sweep:n=.5}){const o=i()*40,s=i()*6.28,r=l=>{const u=Math.max(0,l)/t;return[Math.sin(u*2.6+o)*n-Math.sin(o)*n,Math.cos(u*2.1+s)*n*.8-Math.cos(s)*n*.8]},a=4+Math.floor(i()*3);return{axis:r,radius:(l,u)=>{const h=Math.min(1,Math.max(0,u)/t),f=Math.exp(-Math.max(0,u+.1)*2.1),d=.5+.5*Math.cos(l*a+o+Math.sin(l*2+s)*.8),g=1+.055*Math.sin(l*2+u*.7+o)+.045*Math.sin(l*3-u*1.3+s)+.03*Math.sin(u*2.9+l+o);return e*(1-h*.72)*g*(1+f*(.35+1.15*d*d))}}}function k2(i,t,e,n,o){const[s,r]=ji[i.kind],{axis:a,radius:c}=Uh(nn(s),r),l=new vn(1,1,14,8),u=l.attributes.position,h=new Jt().compose(new z(i.x,i.y,i.z),new jn().setFromEuler(new rn(i.rx,i.rotY,i.rz,"YXZ")),new z(i.sx,i.sy,i.sz)),f=new z,d=Math.PI/2-t+i.rotY;for(let g=0;g<u.count;g++){const v=(e+u.getY(g)*o)/i.sy,[p,m]=a(v),_=d-u.getX(g)*n/(c(d,v)*i.sx),y=.014+Math.pow(Math.abs(u.getX(g)*u.getY(g))*4,3)*.035,x=c(_,v)+y/i.sx;f.set(p+Math.cos(_)*x,v,m+Math.sin(_)*x).applyMatrix4(h),u.setXYZ(g,f.x,f.y,f.z)}return l.computeVertexNormals(),l}function q2(i,{H:t,r0:e,col:n,sweep:o,fork:s=!1}){const r=nn(i),{axis:a,radius:c}=Uh(r,{H:t,r0:e,sweep:o}),l=e*6.283*1.15,u=[du(a,c,t,[-.5,-.15,.05,.22,.42,.7,1.05,1.5,2.1,2.9,3.9,5.1,6.6,8.4,10.4,12.6,t],22,l)],h=[du(a,c,t,[-.5,.05,.45,1.2,3,6,10,t],9,l)],f=(d,g,v,p,m,_,y)=>{const[x,T]=a(d),b=[[x,d,T,p]];let R=Math.cos(g),E=Math.sin(g),S=m,[M,C,O]=[x,d,T];const F=_?5:8,V=[];for(let q=1;q<=F;q++){R+=(r()-.5)*.5,E+=(r()-.5)*.5,S+=(r()-.42)*.35;const Y=Math.hypot(R,S,E);M+=R/Y*(v/F),C+=S/Y*(v/F),O+=E/Y*(v/F),b.push([M,C,O,p*(1-q/F*.85)+.004]),!_&&q>2&&r()<.7&&V.push([M,C,O,q/F])}u.push(be(b,{sides:_?4:6,uRep:.35,vLen:1.6})),y&&h.push(be(b.filter((q,Y)=>Y%2===0),{sides:3,uRep:.35,vLen:1.6}));for(const[q,Y,ct,J]of V){const et=r()*6.283,gt=[[q,Y,ct,p*(1-J)*.6+.006]];let[D,K,at]=[q,Y,ct];const P=v*(.25+r()*.25);for(let Q=1;Q<=4;Q++)D+=(Math.cos(et)+(r()-.5)*.8)*P*.25,at+=(Math.sin(et)+(r()-.5)*.8)*P*.25,K+=(.25+r()*.5)*P*.25,gt.push([D,K,at,(p*(1-J)*.6+.006)*(1-Q*.22)]);u.push(be(gt,{sides:3,uRep:.2,vLen:1.6}))}};for(let d=0;d<4;d++)f(1.7+r()*3.4,r()*6.283,.35+r()*1.5,.022+r()*.018,.05+r()*.3,1,!1);for(let d=0;d<8;d++)f(5.2+d*1.15+r(),r()*6.283,2.2+r()*2.4,e*(.3-d*.018),.55+r()*.6,0,d%2===0);if(s){const d=r()*6.283;f(2.6,d,7.5,e*.62,2.6,0,!0)}return{near:al(Fi(u),n),mid:al(Fi(h),n)}}function H2(i,t,e,n){const o=nn(i),s=[],r=(a,c,l,u,h)=>{const f=[[...a,u]];let[d,g,v]=a,[p,m,_]=c;const y=h?5:11,x=[];for(let T=1;T<=y;T++){p+=(o()-.5)*(h?.8:.42),_+=(o()-.5)*(h?.8:.42),m+=(o()-.35)*(h?.4:.16);const b=Math.hypot(p,m,_);p/=b,m/=b,_/=b,d+=p*l/y,g+=m*l/y,v+=_*l/y,f.push([d,g,v,u*(1-T/y*.8)+.002]),h<2&&T>(h?1:3)&&o()<.62&&x.push([[d,g,v],[p,m,_],T/y])}s.push(be(f,{sides:h===0?7:3,uRep:.3,vLen:.9}));for(const[T,b,R]of x){const E=o()*6.283;r(T,[b[0]+Math.cos(E)*1.1,b[1]*.45+o()*.35,b[2]+Math.sin(E)*1.1],l*(.22+o()*.2),u*(1-R*.6)*.5,h+1)}};return r([0,-.12,0],[.12,1,.05],t,e,0),al(Fi(s),n)}function Zr(i,t,e,n,{cast:o=!0}={}){let s=0,r=0;for(const p of t)s+=p.attributes.position.count,r+=p.index?p.index.count:p.attributes.position.count;const a=n.reduce((p,m)=>p+m.lod.length,0),c=new Jv(a,s,r,e);c.castShadow=o,c.receiveShadow=!0,c.frustumCulled=!1,c.sortObjects=!1;const l=t.map(p=>c.addGeometry(p)),u=new Le,h=new Zt;for(const p of n)u.position.set(p.x,p.y,p.z),u.rotation.set(p.rx||0,p.rotY||0,p.rz||0,"YXZ"),u.scale.set(p.sx??p.scale??1,p.sy??p.scale??1,p.sz??p.scale??1),u.updateMatrix(),p.slot=p.lod.map(([m])=>{const _=c.addInstance(l[m]);return c.setMatrixAt(_,u.matrix),c.setColorAt(_,h.setScalar(p.tone??1)),c.setVisibleAt(_,!1),_}),p.on=-1;i.add(c);let f=1e9,d=1e9,g=1/0;function v(p,m,_=!1){if(!(!_&&Math.hypot(p-f,m-d)<2)){f=p,d=m;for(let y=0;y<n.length;y++){const x=n[y],T=Math.hypot(x.x-p,x.z-m);let b=-1;if(y<g)for(let R=0;R<x.lod.length;R++)T>=x.lod[R][1]&&T<x.lod[R][2]&&(b=R);b!==x.on&&(x.on>=0&&c.setVisibleAt(x.slot[x.on],!1),b>=0&&c.setVisibleAt(x.slot[b],!0),x.on=b)}}}return{mesh:c,update:v,setLimit(p){g=p,v(f===1e9?0:f,d===1e9?0:d,!0)}}}const ji=[[11,{H:17,r0:.3,col:0}],[23,{H:19,r0:.4,col:1,sweep:.35}],[37,{H:16,r0:.24,col:2,sweep:.8}],[41,{H:18,r0:.34,col:0,sweep:.7,fork:!0}],[59,{H:20,r0:.46,col:2,sweep:.3}],[67,{H:15,r0:.2,col:1,sweep:1}]],Nh=[[5,4.2,.03,2],[8,5.6,.04,0],[13,3,.022,2],[21,6.4,.05,1]],G2=ji.length,W2=Nh.length,X2=i=>ji[i][1].r0*1.12,pu=17,Y2=62;function Z2(i,t,e){const n=[];for(const[c,l]of ji){const u=q2(c,l);n.push(u.near,u.mid)}for(const[c,l,u,h]of Nh)n.push(H2(c,l,u,h));const o=Cn("barks",{normal:1.9}),s=o.onBeforeCompile;o.onBeforeCompile=c=>{s(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBark;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vBark = position + batchingMatrix[3].xyz * vec3(1.7, 0.0, 1.3);`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vBark;
        float bh(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
        float bn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(bh(i), bh(i + vec3(1,0,0)), f.x), mix(bh(i + vec3(0,1,0)), bh(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(bh(i + vec3(0,0,1)), bh(i + vec3(1,0,1)), f.x), mix(bh(i + vec3(0,1,1)), bh(i + vec3(1,1,1)), f.x), f.y), f.z); }`).replace("#include <map_fragment>",`#include <map_fragment>
        { float l = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
          float furrow = clamp(l / 0.17, 0.0, 2.2);
          diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, 0.72) * mix(0.30, 1.0, furrow * furrow * 0.5) ;
          float big = bn(vBark * vec3(1.6, 0.8, 1.6)), fine = bn(vBark * vec3(19.0, 12.0, 19.0)) * 0.6 + bn(vBark * 47.0) * 0.4;
          float lichen = smoothstep(0.50, 0.62, big * 0.75 + fine * 0.42 - 0.04) * smoothstep(0.35, 0.9, furrow);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.225, 0.20) * (0.5 + 0.6 * fine), lichen * 0.62);
          float foot = smoothstep(0.9, 0.0, vBark.y) * smoothstep(0.45, 0.62, big * 0.7 + fine * 0.4);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.060, 0.075, 0.022) * (0.4 + fine), foot * 0.7); }`)};for(const c of t)c.lod=[[c.kind*2,0,pu],[c.kind*2+1,pu,Y2]];for(const c of e)c.lod=[[ji.length*2+c.kind,0,24]];const r=Zr(i,n.slice(0,ji.length*2),o,t);for(const c of e)c.lod[0][0]-=ji.length*2;const a=Zr(i,n.slice(ji.length*2),o,e);return{update(c,l){r.update(c,l),a.update(c,l)},setLimit:(c,l)=>{r.setLimit(c),a.setLimit(Math.floor(e.length*l))}}}function $2(i,t){const e=["rock","stump","log","branch","chip"],n={rock:46,stump:40,log:46,branch:26,chip:12},o=[],s={};for(const r of e)s[r]=o.length,o.push(...fa(r).map(a=>a.geo));for(const r of t)r.lod=[[s[r.group]+r.piece,0,n[r.group]]];return Zr(i,o,Cn("props",{normal:1.2}),t)}function j2(i,t){const e=["bush","scrub","nettle"],n={bush:24,scrub:24,nettle:15},o=[],s={};for(const c of e)s[c]=o.length,o.push(...fa(c).map(l=>l.geo));for(const c of t)c.lod=[[s[c.group]+c.piece,0,n[c.group]]];const r=da().plants,a=new fi({map:r.map,normalMap:r.normalMap,alphaTest:.4,side:Ze,roughness:.62,color:11120021});return a.customProgramCacheKey=()=>"bushes",a.onBeforeCompile=c=>{c.uniforms.uTime=Ne.uTime,c.uniforms.uWind=Ne.uWind,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
${Nl}`).replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_BATCHING
        transformed.xz += windAt(batchingMatrix[3].xz + position.xz) * position.y * 0.035;
      #endif`),c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_maps>",`
      { vec2 nx = texture2D(normalMap, vNormalMapUv).xy * 2.0 - 1.0;
        normal = normalize(tbn * vec3(nx, sqrt(max(1.0 - dot(nx, nx), 0.05)))); }`)},Zr(i,o,a,t)}const K2=i=>fa(i).length,mu=(i,t)=>fa(i)[t].size;function J2(i,{wind:t=!0,backlight:e=1,card:n=!1}={}){const o=new fi({map:i,vertexColors:!0,alphaTest:.42,side:Ze,roughness:.78,metalness:0});return o.alphaToCoverage=!0,o.customProgramCacheKey=()=>`foliage${t}${e}${n}`,o.onBeforeCompile=s=>{s.uniforms.uTime=Ne.uTime,s.uniforms.uWind=Ne.uWind,s.uniforms.uTexSize={value:new Nt(i.image.width,i.image.height)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Nl}`).replace("#include <begin_vertex>",`#include <begin_vertex>
      ${t?`vec3 ip = instanceMatrix[3].xyz;
        float reachW = length(transformed.xz);
        vec2 wv = windAt(ip.xz + transformed.xz * 0.4);
        transformed.xz += wv * (0.010 * reachW + 0.0011 * transformed.y * transformed.y * 0.35);
        transformed.y += (wv.x + wv.y) * 0.014 * reachW;`:""}`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uTexSize;`).replace("#include <alphatest_fragment>",`{ vec2 tx = vMapUv * uTexSize; float ml = max(0.0, 0.5 * log2(max(dot(dFdx(tx), dFdx(tx)), dot(dFdy(tx), dFdy(tx)))));
          diffuseColor.a = min(diffuseColor.a * (1.0 + ml * 0.13), 1.0); }
        #include <alphatest_fragment>`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        ${n?"normal = normalize(normalize(vViewPosition) * 0.80 + mat3(viewMatrix) * vec3(0.0, 0.22, 0.0) + normalize(vNormal) * 0.12);":"normal = normalize(vNormal);"}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
        { // Moonlight bleeding through the needles when looking toward the moon
          float thru = pow(max(dot(-geometryViewDir, directionalLights[0].direction), 0.0), 3.0);
          reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * (thru * ${(.24*e).toFixed(3)} + 0.02);
        }
        #endif`)},o}function gu(i,t,{geo:e,count:n,span:o,mat:s,key:r,minVeg:a=0,height:c=1,seed:l,leaf:u=!1}){const h=nn(l),f=new qx;for(const p of Object.keys(e.attributes))f.setAttribute(p,e.attributes[p]);e.index&&f.setIndex(e.index);const d=new Float32Array(n*4);for(let p=0;p<n;p++)d[p*4]=h()*o,d[p*4+1]=h()*o,d[p*4+2]=h()*Math.PI*2,d[p*4+3]=h();f.setAttribute("aInst",new Qc(d,4)),f.instanceCount=n;const g=s.onBeforeCompile;s.customProgramCacheKey=()=>`cover-${r}`,s.onBeforeCompile=p=>{g&&g(p),Object.assign(p.uniforms,{uTime:Ne.uTime,uWind:Ne.uWind,uViewer:Ne.uViewer,tHeight:{value:t.heightTex},tMask:{value:t.maskTex}}),p.vertexShader.includes("windAt")||(p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
${Nl}`)),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aInst; uniform vec3 uViewer; uniform sampler2D tHeight; uniform sampler2D tMask;
        varying float vTip; varying float vRnd;
        const float SPAN = ${o.toFixed(1)};
        vec2 cvBase; float cvScale; mat2 cvRot;
        float groundY(vec2 p) {
          const float N = ${t.heightTex.image.width.toFixed(1)};
          return texture2D(tHeight, (p / ${t.size.toFixed(1)} + 0.5) * ((N - 1.0) / N) + 0.5 / N).r;
        }
        mat3 leafTip() {
          float t = (fract(aInst.w * 43.7) - 0.5) * 1.1, u = (fract(aInst.w * 19.9) - 0.5) * 1.1;
          float ct = cos(t), st = sin(t), cu = cos(u), su = sin(u);
          return mat3(ct, st, 0.0, -st, ct, 0.0, 0.0, 0.0, 1.0) * mat3(1.0, 0.0, 0.0, 0.0, cu, su, 0.0, -su, cu);
        }
        void coverSetup() {
          cvBase = uViewer.xz + mod(aInst.xy - uViewer.xz, SPAN) - SPAN * 0.5;
          float veg = texture2D(tMask, cvBase / ${t.maskSpan.toFixed(1)} + 0.5).a;
          float edge = 1.0 - smoothstep(SPAN * 0.30, SPAN * 0.49, distance(cvBase, uViewer.xz));
          float keep = smoothstep(${a.toFixed(2)}, ${(a+.28).toFixed(2)}, veg - (aInst.w - 0.5) * 0.42);
          float y = groundY(cvBase);
          keep *= step(y, 6.0);
          ${u?`vec4 mk = texture2D(tMask, cvBase / ${t.maskSpan.toFixed(1)} + 0.5);
          cvScale = edge * step(aInst.w, mk.b) * mix(0.065, 0.150, fract(aInst.w * 13.7)) * step(y, 9.0);`:`cvScale = edge * keep * mix(0.55, 1.25, fract(aInst.w * 13.7)) * ${c.toFixed(2)};`}
          float c = cos(aInst.z), s = sin(aInst.z); cvRot = mat2(c, s, -s, c);
        }`).replace("#include <beginnormal_vertex>",`coverSetup();
        vec3 objectNormal = normal;
        ${u?"mat3 tip = leafTip(); objectNormal = tip * objectNormal;":""}
        objectNormal.xz = cvRot * objectNormal.xz;`).replace("#include <begin_vertex>",u?`vec3 transformed = tip * (position * vec3(1.0, mix(0.3, 2.2, fract(aInst.w * 71.3)), 1.0) * cvScale);
        transformed.xz = cvRot * transformed.xz; vRnd = aInst.w; vTip = 0.0;
        transformed.xz += cvBase; transformed.y += groundY(cvBase) + cvScale * (0.10 + 0.35 * fract(aInst.w * 29.1));`:`vec3 transformed = position * cvScale;
        transformed.xz = cvRot * transformed.xz;
        vTip = clamp(position.y, 0.0, 1.0); vRnd = aInst.w;
        vec2 wv = windAt(cvBase);
        transformed.xz += wv * vTip * vTip * 0.085;
        // Bend away from the walker
        vec2 aw = cvBase - uViewer.xz; float al = length(aw);
        transformed.xz += aw / max(al, 0.05) * smoothstep(1.1, 0.2, al) * vTip * 0.32;
        transformed.xz += cvBase;transformed.y += groundY(cvBase) - 0.02;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vTip; varying float vRnd;`)};const v=new Re(f,s);return v.frustumCulled=!1,v.receiveShadow=!0,i.add(v),{mesh:v,setFraction:p=>{f.instanceCount=Math.floor(n*p)}}}function Q2(i,t,e){const n=new vn(1,1,2,2),o=n.attributes.position;for(let f=0;f<o.count;f++){const d=o.getX(f)*2,g=o.getY(f)*2;o.setXYZ(f,o.getX(f),d*d*.16+g*g*.12+g*d*.05,o.getY(f))}n.computeVertexNormals();const s=n.attributes.normal;for(let f=0;f<s.count;f++)s.getY(f)<0&&s.setXYZ(f,-s.getX(f),-s.getY(f),-s.getZ(f));const r=new fi({map:da().plants.map,alphaTest:.5,side:Ze,roughness:.74});r.alphaToCoverage=!0,r.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <uv_vertex>",`
      { float k = floor(fract(aInst.w * 57.31) * 16.0);
        vMapUv = vec2(0.5, 0.0) + (vec2(mod(k, 4.0), 3.0 - floor(k / 4.0)) + clamp(uv, 0.02, 0.98)) * 0.125; }`),f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`).replace("#include <map_fragment>",`#include <map_fragment>
      { // Most are long dead, a few still hold colour
        float a = fract(vRnd * 91.7), b = fract(vRnd * 37.9);
        float l = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        diffuseColor.rgb = mix(vec3(l) * vec3(1.05, 0.78, 0.55), diffuseColor.rgb * vec3(0.92, 0.76, 0.62), 0.25 + 0.75 * a * a);
        diffuseColor.rgb *= mix(0.10, 1.35, b * b * b); }`)};const a=gu(t,e,{geo:n,count:34e3,span:20,mat:r,key:"leaf",leaf:!0,seed:71}),c=nn(5),l={pos:[],nor:[],uv:[],col:[]};for(let f=0;f<9;f++)O2(l,0,.02,0,f/9*Math.PI*2+c()*.6,1-c()*.45,.8+c()*.35,.34,1.5,[26/512,486/512],5,.7+c()*.5,.25);const u=J2(z2(i),{wind:!1}),h=gu(t,e,{geo:V2(l),count:420,span:46,mat:u,key:"fern",minVeg:.52,height:.72,seed:133});return{setQuality(f){a.setFraction(f),h.setFraction(Math.min(1,f*1.3))}}}function t_(){const i={masonry:[],rock:[],planks:[],wood:[],shingles:[],iron:[],bone:[],cloth:[],glow:[]};let t=0,e=0,n=0,o=0;const s={at(r,a,c,l=0){return t=r,e=a,n=c,o=l,s},add(r,a,c=0,l=0,u=0,h=0,f=0,d=0,g=1){return ge(a,c,l,u,h,f,d,g),ge(a,t,e,n,0,o,0),i[r].push(a),s},world(r,a){const c=Math.cos(o),l=Math.sin(o);return[t+r*c+a*l,n-r*l+a*c]},build(r){const a={masonry:Cn("masonry",{triplanar:.42,space:"world",vertexColors:!0,normal:1}),rock:Cn("rock",{triplanar:.4,space:"world",vertexColors:!0,normal:1.1}),planks:Cn("planks",{vertexColors:!0,normal:1}),wood:Cn("deadwood",{vertexColors:!0,normal:1}),shingles:Cn("shingles",{vertexColors:!0,normal:1.1}),iron:Cn("rust",{triplanar:1.6,space:"world",vertexColors:!0,metalness:.55}),bone:Cn("bone",{triplanar:1.3,space:"world",vertexColors:!0}),cloth:Cn("cloth",{triplanar:1.1,space:"world",vertexColors:!0,side:Ze}),glow:e_()},c=[];for(const d of Object.keys(i)){if(!i[d].length)continue;const g=Fi(i[d]),v=new Re(g,a[d]);v.receiveShadow=d!=="glow",v.matrixAutoUpdate=!1,v.name=`static-${d}`,r.add(v),d!=="glow"&&c.push(g.attributes.position.array)}let l=0;for(const d of c)l+=d.length;const u=new Float32Array(l);l=0;for(const d of c)u.set(d,l),l+=d.length;const h=new Ee;h.setAttribute("position",new ne(u,3));const f=new Re(h,new Ao({side:Ze}));return f.castShadow=!0,f.frustumCulled=!1,f.visible=!1,r.add(f),{proxy:f}}};return s}function e_(){const i=new Ao({vertexColors:!0,toneMapped:!1});return i.customProgramCacheKey=()=>"flame",i.onBeforeCompile=t=>{t.uniforms.uTime=Ne.uTime,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vFl; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vFl = 0.82 + 0.18 * sin(uTime * 9.0 + position.x * 7.0 + position.z * 5.0) * sin(uTime * 5.3 + position.z * 3.0);
      transformed.xz += normal.xz * 0.004 * sin(uTime * 13.0 + position.y * 30.0);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vFl;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= vFl;`)},i}const Xn=(i,t,e)=>new Zt(i,t,e);function es(i,t,e,n,o=.14,s=.022){const r=new Me(s*.85,s*1.15,o,8,1);i.add("bone",dt(r,16777215),t,e+o/2,n);const a=new pi(.013,6,6);a.scale(1,2.3,1),i.add("glow",dt(a,Xn(9,3.6,.9)),t,e+o+.028,n)}function ks(i,t,e,n=.018,o=0){const s=[];for(let r=0;r<=8;r++){const a=r/8;s.push([t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a-Math.sin(a*Math.PI)*o,t[2]+(e[2]-t[2])*a,n])}i.add("cloth",dt(be(s,{sides:5}),9403484))}function $r(i,t,e,n,o,s=1){const r=Math.floor((e-n)/(.115*s));for(let a=0;a<r;a++){const c=new bn(.04*s,.011*s,5,8);c.scale(.7,1.35,1),i.add("iron",dt(c,10129288),t,e-a*.115*s,o,0,a%2*Math.PI*.5,0)}}let oc=null;function ns(){return oc||(oc=Fl([Ke.ellipsoid([0,.1,-.015],[.078,.082,.1],0,.02),Ke.ellipsoid([0,.045,.055],[.056,.055,.05],0,.03),Ke.box([0,-.005,.066],[.036,.03,.03],.012,0,.02),Ke.cone([-.058,.055,.05],[-.062,.05,-.01],.012,.01,0,.015),Ke.cone([.058,.055,.05],[.062,.05,-.01],.012,.01,0,.015),Ke.ellipsoid([-.029,.068,.102],[.02,.018,.026],0,.01,!0),Ke.ellipsoid([.029,.068,.102],[.02,.018,.026],0,.01,!0),Ke.ellipsoid([0,.036,.108],[.01,.016,.02],0,.008,!0),Ke.box([0,-.006,.1],[.03,.0022,.012],.001,0,.004,!0)],[-.1,-.06,-.14],[.1,.2,.13],.0165,{color:(i,t,e)=>{const n=Math.min(Math.hypot(Math.abs(i)-.029,t-.068),Math.hypot(i,t-.036)+.008),o=e>.05?Te.smoothstep(n,.01,.026)*.92+.08:1;return[o,o,o]}})),oc.clone()}const Xo=4,n_=new Zt(1,.46,.15);function i_(i,t,e,n){const o=nn(n),s=pn(t,e),r=1.45+o()*.35,a=(o()-.5)*.22,c=(o()-.5)*.22;i.at(0,0,0,0);const l=[];for(let h=0;h<=7;h++){const f=h/7;l.push([t+a*f+Math.sin(f*7+n)*.012,s-.25+(r+.25)*f,e+c*f+Math.cos(f*6+n)*.012,.022-f*.005])}i.add("wood",dt(be(l,{sides:7,vLen:.8}),10519656));const u=[t+a,s+r,e+c];for(let h=0;h<4;h++){const f=new bn(.03,.016,5,9);i.add("cloth",dt(f,h>1?788486:2759698),u[0],u[1]-.1+h*.03,u[2],Math.PI/2+(o()-.5)*.5,0,o()*3)}return new z(u[0],u[1]+.02,u[2])}function o_(i,t,e,n){const o=pn(t,e);i.at(t,o,e,n);const s=5.3,r=[];for(let f=0;f<=10;f++)r.push([Math.sin(f*.5)*.02+f*.008,-.4+(s+.4)*f/10,0,.115-f*.0028]);i.add("wood",dt(be(r,{sides:14,vLen:1.4,cap:!0}),9270364)),i.add("iron",dt(He([.06,s-.45,0],[.75,s-.05,0],.022,.02,7),6971482)),i.add("iron",dt(He([.75,s-.05,0],[1.42,s-.02,0],.02,.018,7),6971482)),i.add("iron",dt(He([.07,s-1.05,0],[.7,s-.1,0],.012,.012,5),5918794));const a=new Me(.05,.24,.14,18,1,!0);i.add("iron",dt(a,4867136),1.44,s-.1,0);const c=new pi(.062,12,10);i.add("glow",dt(c,Xn(30,19,8.5)),1.44,s-.19,0);const[l,u]=i.world(1.44,0);i.at(0,0,0,0);const h=[];for(let f=0;f<=14;f++){const d=f/14;h.push([t+-26*d,o+s-.15+d*1.5-Math.sin(d*Math.PI)*1.3,e+15*d,.006])}return i.add("iron",dt(be(h,{sides:4}),328965)),new z(l,o+s-.26,u)}function s_(i,t,e){const n=[],o=(g,v,p,m,_,y=1)=>{const x={x:g.x,y:g.y,z:g.z,color:v,power:p,range:m,flick:_,haze:y,seed:n.length*1.7,dist:0};return n.push(x),x},s=t.map(([g,v],p)=>{const m=i_(i,g,v,40+p*13);return o({x:m.x,y:m.y+.16,z:m.z},n_,17,17,.22).flame=!0,m}),r=o_(i,e.x,e.z,e.yaw);o({x:r.x,y:r.y-.05,z:r.z},new Zt(1,.7,.4),26,22,.02,.75);const a=[],c=[];function l(g){for(let y=0;y<Xo;y++){const x=new Ph(16777215,0,18,1.9);x.userData.haze=1,g.add(x),a.push(x),c.push({e:null,level:0})}const v=new vn(.3,.62);v.translate(0,.27,0);const p=new gn({transparent:!0,depthWrite:!1,blending:Xu,blendSrc:Yu,blendDst:Gr,uniforms:{uTime:Ne.uTime},vertexShader:`
        varying vec2 vUv; varying float vS;
        void main() {
          vUv = uv;
          vec3 c = instanceMatrix[3].xyz; vS = c.x * 3.7 + c.z * 1.9;
          vec3 to = cameraPosition - c; vec3 r = normalize(vec3(to.z, 0.0, -to.x));
          gl_Position = projectionMatrix * viewMatrix * vec4(c + r * position.x + vec3(0.0, position.y, 0.0), 1.0);
        }`,fragmentShader:`
        varying vec2 vUv; varying float vS; uniform float uTime;
        float h(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main() {
          float t = uTime + vS; float y = vUv.y;
          float wob = (n(vec2(y * 3.0 - t * 2.6, vS)) - 0.5) * 0.55 * y + (n(vec2(y * 8.0 - t * 5.5, vS + 9.0)) - 0.5) * 0.26 * y;
          float x = (vUv.x - 0.5) * 2.0 + wob;
          float w = 0.50 * pow(max(1.0 - y, 0.0), 0.55) * smoothstep(-0.05, 0.16, y);
          w *= 0.72 + 0.55 * n(vec2(y * 5.0 - t * 4.2, 3.0 + vS));
          float body = smoothstep(w, w * 0.45, abs(x));
          float tongue = smoothstep(0.38, 0.62, n(vec2(x * 3.2, y * 3.4 - t * 3.6)) + (1.0 - y) * 0.42);
          float a = body * tongue;
          float core = smoothstep(w * 0.8, 0.0, abs(x)) * (1.0 - y * 0.55);
          vec3 c = mix(vec3(6.0, 1.35, 0.14), vec3(17.0, 7.6, 1.9), core);
          gl_FragColor = vec4(c * a, a * 0.7);
        }`}),m=new So(v,p,s.length),_=new Jt;s.forEach((y,x)=>m.setMatrixAt(x,_.makeTranslation(y.x,y.y,y.z))),m.frustumCulled=!1,g.add(m)}const u=new Array(Xo).fill(null);let h=1e9,f=1e9;function d(g,v,p){if(p){const y=Math.hypot(p.x-h,p.z-f)>12;h=p.x,f=p.z;for(let x=0;x<Xo;x++)u[x]=null;for(let x=0;x<n.length;x++){const T=n[x];T.dist=Math.hypot(T.x-h,T.z-f)-T.range*.5;for(let b=0;b<Xo;b++)if(!(u[b]&&u[b].dist<=T.dist)){for(let R=Xo-1;R>b;R--)u[R]=u[R-1];u[b]=T;break}}for(const x of c)if(x.e&&u.includes(x.e)?x.level=Math.min(1,x.level+g*1.6):x.level=y?0:Math.max(0,x.level-g*2.4),!(x.level>0&&x.e)){x.e=null;for(let T=0;T<Xo&&!x.e;T++){let b=!1;for(const R of c)R.e===u[T]&&(b=!0);b||(x.e=u[T])}x.level=y?1:0}}const _=f<13.2&&f>6.8&&Math.abs(h)<3.8||f>13.2?1:0;for(let y=0;y<c.length;y++){const{e:x,level:T}=c[y],b=a[y];if(!x){b.intensity=0;continue}const R=v+x.seed,E=Math.sin(R*7.3)*.45+Math.sin(R*17.9+1.2)*.3+Math.cos(R*27.1)*.25;b.position.set(x.x+E*.012,x.y+E*.02,x.z),b.color.copy(x.color),b.distance=x.range,b.intensity=(x.indoor?_:1)*x.power*T*(1+E*x.flick),b.userData.haze=x.haze}}return{add:o,finish:l,update:d,lights:a,emitters:n}}function Fh(i,t,e){const n=t.getImageData(0,0,i.width,i.height);for(let o=0;o<n.data.length;o+=4){if(!n.data[o+3])continue;const s=(e()+e()-1)*15;n.data[o]+=s,n.data[o+1]+=s,n.data[o+2]+=s*.9}t.putImageData(n,0,0)}function r_(i,t,e,n=3){const o=Math.min(2,window.devicePixelRatio||1);i.width=t*o,i.height=e*o;const s=i.getContext("2d");s.scale(o,o);const r=nn(n);s.beginPath(),s.moveTo(16,5),s.lineTo(t-7,3+r()*3),s.lineTo(t-5,e-26);for(let a=t-5;a>14;a-=5+r()*9)s.lineTo(a,e-16-r()*9-Math.sin(a*.012)*8);for(let a=e-26;a>8;a-=17)s.lineTo(16-r()*3,a),s.lineTo(12,a-3),s.lineTo(20+r()*3,a-5),s.lineTo(21,a-11),s.lineTo(11+r()*3,a-12);s.closePath(),s.save(),s.shadowColor="rgba(0,0,0,.75)",s.shadowBlur=26,s.shadowOffsetY=12,s.fillStyle="#cfc6ab",s.fill(),s.restore(),s.clip(),s.strokeStyle="rgba(70, 96, 128, .34)",s.lineWidth=1;for(let a=74;a<e;a+=30)s.beginPath(),s.moveTo(0,a+.5),s.lineTo(t,a+.5+(r()-.5)),s.stroke();s.strokeStyle="rgba(158, 58, 52, .42)",s.beginPath(),s.moveTo(66.5,0),s.lineTo(66.5,e),s.stroke();for(let a=0;a<9;a++){const c=r()*t,l=r()*e,u=30+r()*130,h=s.createRadialGradient(c,l,u*.1,c,l,u),f=.05+r()*.13;h.addColorStop(0,`rgba(84, 62, 34, ${f*.5})`),h.addColorStop(.86,`rgba(84, 62, 34, ${f})`),h.addColorStop(1,"rgba(84, 62, 34, 0)"),s.fillStyle=h,s.fillRect(0,0,t,e)}for(const[a,c,l,u]of[[0,e*.49,t,e*.5],[t*.53,0,t*.52,e]]){const h=l-a>u-c,f=h?s.createLinearGradient(0,c-9,0,c+9):s.createLinearGradient(a-9,0,a+9,0);f.addColorStop(0,"rgba(40,28,14,0)"),f.addColorStop(.48,"rgba(40,28,14,.24)"),f.addColorStop(.52,"rgba(255,250,228,.3)"),f.addColorStop(1,"rgba(255,250,228,0)"),s.fillStyle=f,h?s.fillRect(0,c-9,t,18):s.fillRect(a-9,0,18,e)}Fh(i,s,r)}function zh(i=512){const t=document.createElement("canvas"),e=Math.round(i*1.36);t.width=i,t.height=e;const n=t.getContext("2d",{willReadFrequently:!0}),o=nn(98),s=i/512;n.beginPath(),n.moveTo(6*s,9*s);for(let d=6;d<506;d+=9+o()*22)n.lineTo(d*s,(4+o()*7)*s);for(let d=8;d<e/s-8;d+=14+o()*40)n.lineTo((506-o()*6)*s,d*s);for(let d=504;d>8;d-=9+o()*22)n.lineTo(d*s,e-(4+o()*(d<110?22:7))*s);for(let d=e/s-20;d>8;d-=14+o()*40)n.lineTo((4+o()*6)*s,d*s);n.closePath(),n.clip(),n.fillStyle="#b9ac8c",n.fillRect(0,0,i,e),n.textAlign="center",n.fillStyle="#15120e",n.font=`900 ${80*s}px Impact, Haettenschweiler, 'Arial Narrow Bold', 'Arial Black', sans-serif`,n.fillText("DESAPARECIDO",i/2,92*s,i*.86);const[r,a,c,l]=[136*s,116*s,240*s,286*s],u=document.createElement("canvas");u.width=96,u.height=114;const h=u.getContext("2d",{willReadFrequently:!0});h.fillStyle="#b7b7b7",h.fillRect(0,0,96,114),h.filter="blur(1.2px)",h.fillStyle="#2d2d2d",h.beginPath(),h.ellipse(48,122,47,38,0,0,7),h.fill(),h.fillStyle="#7f7f7f",h.fillRect(38,72,20,18),h.fillStyle="#9a9a9a",h.beginPath(),h.ellipse(48,52,20,27,0,0,7),h.fill(),h.fillStyle="#1c1c1c",h.beginPath(),h.ellipse(48,32,22,15,0,3,6.4),h.fill(),h.fillRect(27,30,5,18),h.fillRect(64,30,5,18),h.fillStyle="#333",h.fillRect(35,46,10,3),h.fillRect(51,46,10,3),h.fillRect(40,66,16,2),h.fillStyle="#5d5d5d",h.fillRect(46,50,4,10),h.beginPath(),h.ellipse(48,72,15,8,0,0,3.15),h.fill();const f=h.getImageData(0,0,96,114).data;n.fillStyle="#a99d80",n.fillRect(r,a,c,l),n.fillStyle="#15120e";for(let d=0;d<114;d++)for(let g=0;g<96;g++){const v=1-f[(d*96+g)*4]/255,p=Math.sqrt(v)*1.16*(.92+o()*.16);n.fillRect(r+g/96*c,a+d/114*l,c/96*p,l/114*p)}n.strokeStyle="#15120e",n.lineWidth=2*s,n.strokeRect(r,a,c,l),n.lineCap="round";for(let d=0;d<46;d++){const g=d%2?.4:.6,v=r+c*(g+(o()-.5)*.12),p=a+l*(.42+(o()-.5)*.05),m=-.9+o()*.7,_=(16+o()*34)*s;n.strokeStyle=o()>.35?"rgba(66, 12, 8, .82)":"rgba(196, 184, 152, .8)",n.lineWidth=(1+o()*2.4)*s,n.beginPath(),n.moveTo(v-Math.cos(m)*_,p-Math.sin(m)*_),n.lineTo(v+Math.cos(m)*_,p+Math.sin(m)*_*(.8+o()*.5)),n.stroke()}n.fillStyle="#1a1610",n.font=`700 ${31*s}px 'Courier New', Courier, monospace`,n.fillText("DIRCEU, 41 ANOS",i/2,450*s),n.font=`600 ${20.5*s}px 'Courier New', Courier, monospace`,["Saiu atrás do cachorro e não","voltou. Visto no poste do fim","da estrada, dia 3 de agosto.","","Qualquer notícia, falar com Neide."].forEach((d,g)=>n.fillText(d,i/2,(490+g*28)*s,i*.9));for(let d=0;d<7;d++){const g=o()*i,v=o()*e,p=(40+o()*150)*s,m=n.createRadialGradient(g,v,p*.3,g,v,p),_=.05+o()*.12;m.addColorStop(0,`rgba(82, 54, 24, ${_*.35})`),m.addColorStop(.9,`rgba(82, 54, 24, ${_})`),m.addColorStop(1,"rgba(82, 54, 24, 0)"),n.fillStyle=m,n.fillRect(0,0,i,e)}for(const[d,g,v,p]of[[0,e*.5,i,e*.503],[i*.497,0,i*.5,e]])n.strokeStyle="rgba(40, 28, 14, .30)",n.lineWidth=1.6*s,n.beginPath(),n.moveTo(d,g),n.lineTo(v,p),n.stroke(),n.strokeStyle="rgba(255, 246, 220, .22)",n.beginPath(),n.moveTo(d+2*s,g+2*s),n.lineTo(v+2*s,p+2*s),n.stroke();return Fh(t,n,o),t}function a_(i,t,e,n,o){const s=nn(4107);i.at(t,0,e);const r=(D,K,at,P)=>n.push({type:"box",minX:t+D,maxX:t+K,minZ:e+at,maxZ:e+P}),a=[10256227,9072728,10717808,8218194],c=D=>D[Math.floor(s()*D.length)],l=(D,K,at,P,Q,St)=>{const pt=[],At=()=>(s()-.5)*.022;for(let bt=0;bt<=5;bt++){const Ot=bt/5;pt.push([D+(P-D)*Ot+At(),K+At(),at+(Q-at)*Ot+At(),St*(1.04-Ot*.08)])}i.add("wood",dt(be(pt,{sides:10,uRep:1,vLen:1.7,cap:!0}),c(a)))},u=(D,K,at,P,Q,St,Mt=0,pt=0,At=0,bt=16777215,Ot="x",rt=.012)=>i.add("planks",dt(wo(_e(D,K,at,rt,3,Math.floor(s()*1e5)),.72,Ot!=="x"),bt),P,Q,St,Mt,pt,At),h=.158,f=.292,d=11;for(let D=0;D<d;D++){const K=.17+D*f,at=.34+s()*.1,P=K+f*.5;if(K>1.3&&K<2.25?(l(-3.5-at,K,-3,-.72,-3,h),l(.72,K,-3,3.5+at,-3,h)):l(-3.5-at,K,-3,3.5+at,-3,h),K<2.36?(l(-3.5-at,K,3,-1.22,3,h),l(1.22,K,3,3.5+at,3,h)):l(-3.5-at,K,3,3.5+at,3,h),D!==d-1)for(const Q of[-1,1])P>1.35&&P<2.2?(l(Q*3.5,P,-3-at,Q*3.5,Q<0?-1.95:-.95,h),l(Q*3.5,P,Q<0?-.55:.35,Q*3.5,3+at,h)):l(Q*3.5,P,-3-at,Q*3.5,3+at,h)}r(-3.68,3.68,-3.2,-2.82),r(-3.68,-3.32,-3.2,3.2),r(3.32,3.68,-3.2,3.2),r(-3.68,-1.22,2.82,3.2),r(1.22,3.68,2.82,3.2);const g=(D,K,at,P,Q,St)=>{const Mt=Math.cos(St),pt=Math.sin(St),At=(bt,Ot,rt,Et,U=0,Vt=.34,B=7165508)=>u(bt,Ot,Vt,D+rt*Mt,K+Et,at-rt*pt,0,St,U,B);At(P+.22,.09,0,Q/2+.03),At(P+.3,.08,0,-Q/2-.03,0,.42),At(.09,Q+.1,-P/2-.04,0),At(.09,Q+.1,P/2+.04,0),At(.035,Q,0,0,0,.05),At(P,.035,0,.02,0,.05)};g(0,1.78,-3,1.36,.92,0),g(-3.5,1.78,-1.25,1.36,.86,Math.PI/2),g(3.5,1.78,-.3,1.26,.86,Math.PI/2);for(const[D,K]of[[-1,-1.25],[1,-.3]])u(.05,.17,1.75,D*3.7,1.62,K,.16,0,0,12101780,"z"),u(.05,.15,1.7,D*3.72,1.96,K,-.11,0,0,10522752,"z");for(let D=0;D<17;D++){const K=-3.28+D*.41;u(.4,.09,6,K,.018+s()*.006,0,0,0,(s()-.5)*.008,c([10323048,9270877,11572856]),"z",.008)}for(let D=0;D<9;D++)u(7.3+s()*.12,.09,.255,(s()-.5)*.08,.015+s()*.008,3.24+D*.262,0,(s()-.5)*.008,0,c([10524038,9142901,11774104]),"x",.012);u(2.8,.12,.42,0,-.06,5.74,0,.02,0,10129280);const v=new vn(2.7,1.8,22,14),p=v.attributes.position;for(let D=0;D<p.count;D++)p.setZ(D,.075+Math.abs(Math.sin(p.getX(D)*3+p.getY(D)*4))*.012);v.rotateX(-Math.PI/2),v.computeVertexNormals();const m=new Float32Array(p.count*3);for(let D=0;D<p.count;D++){const K=Math.abs(p.getX(D))/1.35,at=Math.abs(p.getZ(D))/.9,P=Math.max(K,at),Q=P>.84?[.3,.22,.13]:P>.72?[.05,.035,.03]:[.24,.035,.028];m.set(Q,D*3)}v.setAttribute("color",new ne(m,3)),i.add("cloth",v,.1,0,.62,0,.06,0);const _=.62,y=5.42,x=5.05;for(const D of[-1,1]){const K=new vn(9.6,x,24,12),at=K.attributes.position,P=K.attributes.uv;for(let bt=0;bt<at.count;bt++){const Ot=at.getX(bt)/9.6,rt=.5-at.getY(bt)/x;at.setZ(bt,-Math.sin((Ot+.5)*Math.PI)*.09*(.4+rt)+Math.sin(Ot*23+rt*9)*.014+rt*12%1*0),P.setXY(bt,Ot*4.2,(1-rt)*2.3)}const Q=K.clone(),St=Q.index.array;for(let bt=0;bt<St.length;bt+=3)[St[bt],St[bt+1]]=[St[bt+1],St[bt]];Q.computeVertexNormals(),K.computeVertexNormals();const Mt=(bt,Ot)=>(bt.rotateZ(0),bt.translate(0,-x/2,Ot),bt.rotateX(-(Math.PI/2-_)),bt.rotateY(D*Math.PI/2),bt);i.add("shingles",dt(Mt(K,.06),16777215),D*0,y,1.05),i.add("planks",dt(Mt(Q,-.04),9075304),0,y,1.05);const pt=D*Math.cos(_)*x,At=y-Math.sin(_)*x;u(.07,.17,9.6,pt,At,1.05,0,0,0,6969932,"z");for(const bt of[-3.78,5.88])u(x,.2,.06,D*Math.cos(_)*x/2,y-Math.sin(_)*x/2-.02,bt,0,0,-D*_,6969932);for(let bt=0;bt<8;bt++){const Ot=-3.3+bt*1.24;c_(i,[0,y-.14,Ot],[pt*.99,At-.1,Ot],.055,c(a))}}l(0,y-.08,-3.9,0,6,.11);for(const D of[-1,1])l(D*3.5,3.4,-3.9,D*3.5,5.7,.13);for(const D of[-3.02,3.02])for(let K=0;K<25;K++){const at=-3.66+K*.305,P=Math.max(.1,y-.1-Math.abs(at)*Math.tan(_)-3.2);P<.16||u(.285,P,.05,at,3.2+P/2,D,0,0,(s()-.5)*.012,c([10128508,8747112,11246988]),"z",.008)}for(const D of[-1.4,1.2])l(-3.5,3.08,D,3.5,D,.12);for(const D of[-3.2,3.2])i.add("wood",dt(be([[D,-.2,5.15,.14],[D+.03,1.2,5.15,.115],[D,2.85,5.15,.11]],{sides:9,vLen:1.7}),c(a))),i.add("wood",dt(He([D,2.25,5.15],[D-Math.sign(D)*.6,2.82,5.15],.06,.055,7),c(a))),n.push({type:"cylinder",x:t+D,z:e+5.15,r:.17}),l(D,.92,3.1,D,5.15,.055),l(D,.5,3.1,D,5.15,.045),l(D,.92,5.15,D-Math.sign(D)*1.55,5.15,.055),i.add("wood",dt(He([D-Math.sign(D)*1.55,0,5.15],[D-Math.sign(D)*1.55,1.02,5.15],.06,.055,7),c(a))),r(Math.min(D,D-Math.sign(D)*1.6)-.06,Math.max(D,D-Math.sign(D)*1.6)+.06,5.08,5.22),r(D-.08,D+.08,3.1,5.2);l(-3.7,2.94,5.15,3.7,5.15,.12);for(const D of[-1.24,1.24])u(.13,2.42,.4,D,1.21,3,0,0,0,7165508,"z");u(2.66,.15,.42,0,2.46,3,0,0,.012,7165508);const T=-1.18,b=3.18,R=(D,K,at,P=0)=>ge(ge(D,K,at,P),T,0,b,0,-1.98,.02);for(let D=0;D<5;D++)i.add("planks",dt(wo(R(_e(.215,2.22,.05,.012,2,D+60),.12+D*.222,1.16+(D===3?-.03:0)),.72,!0),c([9402982,8219482])));for(const D of[.42,1.85])i.add("iron",dt(R(new $e(1,.07,.066),.55,D),9274752));i.add("iron",dt(R(new bn(.06,.011,6,14),.98,1.12,.05),11182746));const E=1.25,S=(D,K,at,P,Q,St,Mt=0)=>i.add("masonry",dt(_e(D,K,at,.06,5,Math.floor(s()*1e5)),16777215),P,Q,St,0,Mt,0);S(.98,6.1,1.5,-4.08,3,E),S(1.14,.24,1.66,-4.08,6.1,E),S(.44,1.3,.34,-3.14,.65,E-.7),S(.44,1.3,.34,-3.14,.65,E+.7),S(.52,.3,1.82,-3.12,1.4,E),S(.4,1.5,1.1,-3.18,2.3,E),S(.95,.1,1.6,-3,.08,E),i.add("iron",dt(new $e(.03,1.2,1.1),1184016),-3.33,.7,E),u(.44,.09,1.95,-3.06,1.6,E,0,0,0,8020816,"z");for(let D=0;D<4;D++)i.add("wood",dt(He([-3.12+D*.03,.18+D%2*.07,E-.32+D*.05],[-2.98,.2+D%2*.08,E+.3-D*.05],.05,.045,7),2760988));for(let D=0;D<26;D++){const K=new la(.018+s()*.03,0),at=s();i.add("glow",dt(K,Xn(2.6*at+.1,.5*at+.02,.05*at)),-3.08+(s()-.5)*.26,.15+s()*.07,E+(s()-.5)*.7)}r(-3.42,-2.72,E-.95,E+.95),r(-4.7,-3.5,E-.85,E+.85);for(const[D,K]of[[-.65,.12],[-.52,.07],[.5,.16],[.63,.09]])es(i,-3,1.645,E+D,K);i.add("bone",ns(),-3.02,1.7,E-.02,-.1,Math.PI/2+.3,0,1.15);const M=-1.45;for(let D=0;D<4;D++)u(2.92,.055,.262,(s()-.5)*.04,.845,M-.4+D*.268,0,0,0,c([9269847,8086347,10190948]),"x",.01);for(const D of[-1.26,1.26]){for(const K of[-.42,.42])u(.1,.82,.1,D,.42,M+K,0,0,0,7033922,"z");u(.05,.1,.84,D,.72,M,0,0,0,7033922,"z")}r(-1.46,1.46,M-.56,M+.56),i.add("iron",dt(new Me(.075,.095,.07,14),11569754),1.18,.905,M-.25),i.add("iron",dt(new Me(.028,.055,.05,12),11569754),1.18,.965,M-.25);const C=new pi(.02,8,8);C.scale(1,2.2,1),i.add("glow",dt(C,Xn(11,4.6,1.2)),1.18,1.03,M-.25),es(i,-1.28,.872,M-.32,.17,.028),es(i,-1.18,.872,M-.38,.08,.026),es(i,-1.33,.872,M-.2,.05,.03),[[5906200,.2],[2241594,.18],[4930076,.21]].forEach(([D,K],at)=>i.add("cloth",dt(_e(K,.035,.14,.004,1,at+9),D),-.42+at*.01,.89+at*.037,M-.36,0,.3-at*.28,0)),u(.98,.1,1.96,-2.72,.34,-1.88,0,0,0,7297350,"z"),u(.98,.72,.07,-2.72,.52,-2.82,0,0,0,7297350);for(const D of[-3.15,-2.29])for(const K of[-2.8,-.96])u(.08,.5,.08,D,.27,K,0,0,0,6244921,"z");const F=new vn(.98,1.86,18,30),V=F.attributes.position;for(let D=0;D<V.count;D++){const K=V.getX(D),at=V.getY(D),P=Math.exp(-((K*2.4)**2)-((at+.1)*1.3)**2)*.17;V.setZ(D,.12+P+Math.sin(K*9+at*5)*.013+Math.sin(at*13-K*4)*.011-(Math.abs(K)>.46?.17:0))}F.rotateX(-Math.PI/2),F.computeVertexNormals(),i.add("cloth",dt(F,6051144),-2.72,.36,-1.88);const q=new pi(.2,14,10);q.scale(1.5,.42,.85),i.add("cloth",dt(q,9142898),-2.74,.52,-2.56,.12,.08,0),r(-3.32,-2.18,-2.9,-.88);const Y=2.65,ct=.6;for(let D=0;D<3;D++)u(.355,.055,1.8,Y-.355+D*.36,.815,ct,0,0,0,c([9269847,10190948]),"z",.01);for(const D of[-.44,.44])for(const K of[-.8,.8])u(.09,.8,.09,Y+D,.4,ct+K,0,0,0,7033922,"z");u(.86,.04,1.6,Y,.26,ct,0,0,0,8086347,"z"),r(Y-.56,Y+.56,ct-.92,ct+.92),l_(i,Y+.08,.28,ct-.42,.42,.2,s);for(let D=0;D<5;D++)vu(i,Y-.1+s()*.4,.28,ct+.15+D*.13,.17+s()*.12,s);u(.05,.1,1.5,3.3,2.38,1.9,0,0,0,7033922,"z");for(let D=0;D<4;D++){const K=1.35+D*.36;i.add("iron",dt(new bn(.02,.005,5,8,4.2),11577503),3.25,2.32,K),D%2?$r(i,3.22,2.28,1.45+D*.1,K,.8):(i.add("wood",dt(He([3.24,2.28,K],[3.24,1.72,K],.014,.016,6),8019784)),i.add("iron",dt(new $e(.02,.16,.1),12235434),3.24,1.68,K+.03,.1,0,0))}for(const[D,K]of[[2.35,1.55],[2.35,2.05]]){u(1.5,.045,.26,D,K,-2.7,0,0,0,8086347);for(let at=0;at<7;at++)vu(i,D-.62+at*.2+s()*.05,K+.02,-2.7+(s()-.5)*.06,.12+s()*.16,s)}i.add("planks",dt(wo(new Me(.19,.18,.05,14),1.4),9269847),1.95,.25,-.55,1.35,.4,0);for(let D=0;D<3;D++){const K=D/3*6.283;i.add("wood",dt(He([1.95+Math.cos(K)*.11,.25+Math.sin(K)*.11,-.55],[2.02+Math.cos(K)*.19,.27+Math.sin(K)*.17,-.12],.018,.014,6),8019784))}const J=1.95,et=3.98;$r(i,J,2.86,2.52,et,.9),i.add("iron",dt(new Me(.02,.12,.09,8),9274752),J,2.44,et),i.add("iron",dt(new Me(.105,.115,.03,8),9274752),J,2.12,et);for(let D=0;D<4;D++){const K=D/4*Math.PI*2+.4;i.add("iron",dt(new Me(.007,.007,.28,5),9274752),J+Math.cos(K)*.092,2.27,et+Math.sin(K)*.092)}const gt=new pi(.038,10,10);gt.scale(1,1.9,1),i.add("glow",dt(gt,Xn(16,6,1.3)),J,2.25,et);for(let D=0;D<5;D++)for(let K=0;K<8-D;K++){const at=-3+K*.185+D*.09;at>-1.65||i.add("wood",dt(He([at,.15+D*.155,3.28],[at+(s()-.5)*.03,.15+D*.155,3.7+s()*.12],.078+s()*.012,.075,8),c(a)))}r(-3.2,-1.6,3.2,3.85),u_(i,2.85,.06,4.55),n.push({type:"cylinder",x:t+2.85,z:e+4.55,r:.36}),i.add("bone",ns(),0,2.74,3.24,.25,0,0,1.7);for(const D of[-1,1]){const K=at=>i.add("bone",dt(be(at.map(([P,Q,St,Mt])=>[D*P,Q,St,Mt]),{sides:6}),13154458));K([[.07,2.98,3.2,.022],[.24,3.1,3.24,.02],[.42,3.32,3.3,.014],[.46,3.58,3.3,.005]]),K([[.24,3.1,3.24,.016],[.22,3.3,3.34,.004]]),K([[.36,3.24,3.28,.014],[.58,3.34,3.36,.004]])}for(const[D,K]of[[-.85,.5],[-.62,.36],[.78,.55]]){ks(i,[D,2.86,5.15],[D,2.86-K,5.15],.006);for(let at=0;at<3;at++)i.add("bone",dt(He([D-.05,2.86-K-at*.05,5.15],[D+.05,2.88-K-at*.05,5.16],.008,.006,5),14208176))}i.add("wood",dt(be([[3.9,-.15,7,.42],[3.9,.12,7,.33],[3.9,.46,7,.31]],{sides:13,uRep:2,vLen:1.7,flare:.3,cap:!0}),9072728)),i.add("wood",dt(He([3.98,.48,7.02],[4.42,1.08,7.18],.017,.021,6),10123866)),i.add("iron",dt(_e(.05,.19,.11,.01,1,3),12630192),3.95,.5,7,0,.3,.6),n.push({type:"cylinder",x:t+3.9,z:e+7,r:.45});for(let D=0;D<9;D++)for(const K of[-1,1]){const at=K*(3.4+Math.sin(D*.9+K)*.35),P=9+D*1.75,Q=.95+s()*.3,St=(s()-.5)*.45;if(!(s()<.18)&&(i.add("wood",dt(be([[at,-.2,P,.062],[at+St*.4,Q*.5,P,.055],[at+St,Q,P+(s()-.5)*.15,.045]],{sides:7,vLen:1.7,cap:!0}),c(a))),D<8&&s()<.7)){const Mt=s()<.3?-.55:0;i.add("wood",dt(He([at,.72,P],[K*(3.4+Math.sin((D+1)*.9+K)*.35),.74+Mt,P+1.8],.036,.03,6),c(a)))}}return o.add(h_(t,e)),{tableZ:M,benchX:Y,benchZ:ct,lantern:new z(t+J,2.2,e+et+.12),lamp:new z(t+.75,1.72,e+M+.35),hearth:new z(t-2.65,.55,e+E)}}function c_(i,t,e,n,o){i.add("wood",dt(He(t,e,n,n*.92,6),o))}function vu(i,t,e,n,o,s){const r=.028+s()*.022,a=[new Nt(0,0),new Nt(r,0),new Nt(r,o*.6),new Nt(r*.35,o*.78),new Nt(r*.35,o),new Nt(0,o)],c=[3951158,4863008,3029570,5722175][Math.floor(s()*4)];i.add("iron",dt(new Co(a,9),c),t,e,n)}function l_(i,t,e,n,o,s,r){const a=(c,l,u,h,f,d,g)=>i.add("planks",dt(wo(_e(c,l,u,.008,2,Math.floor(r()*1e5)),.9,g),10521200),t+h,e+f,n+d);for(const c of[-1,1])a(o,s*.46,.02,0,s*.25,c*o/2,!1),a(o,s*.46,.02,0,s*.77,c*o/2,!1),a(.02,s*.46,o,c*o/2,s*.25,0,!0),a(.02,s*.46,o,c*o/2,s*.77,0,!0)}function u_(i,t,e,n,o,s=.86){const r=[];for(let l=0;l<=8;l++)r.push(new Nt(.27+Math.sin(l/8*Math.PI)*.065,l/8*s));const a=new Co(r,16),c=a.attributes.uv;for(let l=0;l<c.count;l++)c.setXY(l,c.getY(l)*.8,c.getX(l)*1.6);i.add("planks",dt(a,10126440),t,e,n),i.add("planks",dt(wo(new Me(.265,.265,.02,16),1),6969414),t,e+s-.04,n);for(const l of[.12,.34,.68,.9]){const u=.275+Math.sin(l*Math.PI)*.065;i.add("iron",dt(new Me(u,u,.045,16,1,!0),9274752),t,e+s*l,n)}}function h_(i,t){const n=document.createElement("canvas");n.width=1024,n.height=1024/2;const o=n.getContext("2d"),s=nn(66),r=(g,v=5,p="rgba(14,11,9,0.85)")=>{for(let m=0;m<4;m++)o.strokeStyle=p,o.globalAlpha=.35+s()*.3,o.lineWidth=v*(.4+s()*.7),o.beginPath(),g.forEach(([_,y],x)=>o[x?"lineTo":"moveTo"](_+(s()-.5)*4,y+(s()-.5)*4)),o.stroke();o.globalAlpha=1};for(let g=0;g<4;g++)for(let v=0;v<5;v++){const p=30+v*74,m=40+g*74;for(let _=0;_<4;_++)r([[p+_*12,m],[p+_*12+3,m+46]],4);r([[p-7,m+38],[p+46,m+8]],4)}const a=560;r([[a,130],[a,330]],20),r([[a,330],[a-20,480]],9),r([[a,330],[a+20,480]],9),r([[a-6,165],[a-52,270],[a-46,400]],7),r([[a+6,165],[a+52,270],[a+46,400]],7),o.fillStyle="rgba(190,180,160,0.5)",o.beginPath(),o.ellipse(a,100,20,29,0,0,7),o.fill();for(const g of[430,470,655,700])r([[g,60+s()*40],[g+4,490]],11);const c=[];for(let g=0;g<150;g++)c.push([870+Math.cos(g*.21)*g*.62,180+Math.sin(g*.21)*g*.62]);r(c,5,"rgba(72,10,8,0.9)"),o.fillStyle="rgba(60,8,6,0.85)",o.font="italic 700 50px Georgia, serif",o.save(),o.translate(760,372),o.rotate(-.05),o.fillText("ELE OUVE",0,0),o.fillText("OS PASSOS",-14,62),o.restore();const l=new Tl(n);l.colorSpace=Ye,l.anisotropy=4;const u=new fi({map:l,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),h=new vn(2,1);ge(h,i+2.35,1.72,t+2.815,0,Math.PI,0);const f=new vn(2,1);ge(f,i-2.35,1.72,t+2.815,0,Math.PI,0);const d=new Re(Fi([h,f]),u);return d.receiveShadow=!0,d}const Zi=[16777215,14276303,12895940,15262422];function xu(i,t,e,n,o){const s=Math.max(3,Math.round(i/.45)),r=Math.max(3,Math.round(t/.45)),a=new $e(i,t,e,s,r,2);a.translate(0,t/2,0);const c=a.attributes.position,u=nn(o)()*40;for(let h=0;h<c.count;h++){const f=c.getX(h),d=c.getY(h),g=d/t,v=n*(.5+.5*Math.sin(f*1.9+u)*Math.sin(f*.73+u*2)+.18*Math.sin(f*7+u));c.setY(h,d-v*t*g*g)}return a.computeVertexNormals(),ys(a,(h,f,d)=>(Math.sin(h*4.1+u)*Math.sin(f*3.7+u)+Math.sin(d*9+h*6))*.022)}function Nr(i,t,e,n,o=0){const s=new $e(i,t,e,6,14,5);s.translate(0,t/2,0);const r=s.attributes.position,c=nn(n)()*60;for(let l=0;l<r.count;l++){const u=r.getY(l)/t,h=1-u*.34-Math.pow(u,7)*.4;r.setX(l,r.getX(l)*h+o*u*u),r.setZ(l,r.getZ(l)*h)}return s.computeVertexNormals(),ys(s,(l,u,h)=>(Math.sin(l*2.3+u*1.1+c)*.05+Math.sin(u*3.4+h*2.6+c)*.045+Math.sin(l*8+h*7+u*5)*.012)*Math.min(1,i))}function po(i,t){const e=new la(i,1);return ys(e,(n,o,s)=>Math.sin(n*9/i*.3+t)*Math.sin(o*8/i*.3+t*2)*Math.sin(s*7/i*.3+1)*i*.32)}function _u(i,t,e,n,o,s,r,a=0){const c=nn(s),l=Math.cos(a),u=Math.sin(a),h=Array.from({length:5},()=>[Math.round(c()*2-1)*.5,Math.round(c()*4-2)*.35]);for(let f=0;f<4;f++){const[d,g]=[h[f],h[f+1]],v=Math.hypot(g[0]-d[0],g[1]-d[1]);if(v<.05)continue;const p=new $e((v+.05)*o,.055*o,.03);i.add("glow",dt(p,r),t+(d[0]+g[0])/2*o*l,e+(d[1]+g[1])/2*o,n-(d[0]+g[0])/2*o*u,0,a,Math.atan2(g[1]-d[1],g[0]-d[0]))}}let sc=null;function Mu(){return sc||(sc=Fl([Ke.ellipsoid([0,0,0],[.16,.13,.15],0,.05),Ke.cone([0,.06,-.05],[0,.42,-.18],.06,.02,0,.07),Ke.cone([-.08,.02,0],[-.3,.08,-.06],.05,.02,0,.06),Ke.cone([.08,.02,0],[.3,.08,-.06],.05,.02,0,.06)],[-.36,-.18,-.26],[.36,.48,.2],.045)),sc.clone()}function yu(i,t,e,n,o,s){const r=(a,c,l=.012)=>i.add("wood",dt(He([t+a[0]*o,e+a[1]*o,n],[t+c[0]*o,e+c[1]*o,n+(s()-.5)*.03],l,l*.7,5),10126186));r([0,.5],[0,-.05]),r([-.32,.27],[.32,.3]),r([0,-.02],[-.22,-.5]),r([0,-.02],[.22,-.5]),r([-.24,.5],[0,.12]),r([.24,.5],[0,.12]);for(let a=0;a<3;a++){const c=new bn(.034*o*2,.007,5,8);i.add("cloth",dt(c,9403484),t,e+(.26+a*.02)*o,n,.4*a,0,0)}}function f_(i,t){const e=It.LANDMARKS,n=[],o=(f,d,g)=>{const[v,p]=i.world(f,d);t.push({type:"cylinder",x:v,z:p,r:g})};let s,r,a;const c=(f,d=0)=>{s=e[f],r=nn(900+f*77),a=pn(s.x,s.z),i.at(s.x,a,s.z,d)},l=(f,d)=>{const[g,v]=i.world(f,d);return pn(g,v)-a},u=(f,d,g,v,p)=>{const[m,_]=i.world(f,g);n.push({x:m,y:a+d,z:_,color:new Zt(v),power:p})},h=(f,d,g,v,p="rock")=>{for(let m=0;m<f;m++){const _=r()*6.283,y=d+r()*(g-d),x=v*(.35+r()*r()*1.3);i.add(p,dt(po(x,m+1),Zi[m%4]),Math.cos(_)*y,l(Math.cos(_)*y,Math.sin(_)*y)+x*.25,Math.sin(_)*y,r(),r()*6,0)}};for(let f=0;f<e.length;f++){c(f,f*.63),i.add("masonry",dt(_e(1.35,.26,1.35,.07,5,f+1),14276303),0,.06,0),i.add("masonry",dt(_e(1.02,.24,1.02,.06,5,f+21),15262422),0,.28,0,0,.12,0),i.add("rock",dt(Nr(.62,.86,.62,f+40),16777215),0,.34,0),i.add("masonry",dt(_e(.84,.14,.84,.05,5,f+61),15262422),0,1.13,0,0,.3,0);for(let d=0;d<4;d++)_u(i,Math.sin(d*Math.PI/2)*.29,.74,Math.cos(d*Math.PI/2)*.29,.2,f*7+d,Xn(.45,.85,1.35),d*Math.PI/2);t.push({type:"cylinder",x:s.x,z:s.z,r:.78})}c(0,.5),i.add("masonry",dt(xu(4.6,3.3,.55,.34,3),16777215),0,-.2,-4.4),o(-1.6,-4.4,.7),o(0,-4.4,.7),o(1.6,-4.4,.7);for(const[f,d,g]of[[-3.7,-3.4,4.2],[3.7,-3.4,3.5],[-3.9,1.9,2.3],[3.8,2.2,3.9]])i.add("wood",dt(be([[f,-.3,d,.2],[f+.06,g*.5,d,.17],[f+.14,g,d+.05,.07]],{sides:9,vLen:1.7,cap:!0}),2630175)),o(f,d,.24);i.add("wood",dt(He([-3.6,4.05,-3.4],[3.8,3.4,-3.4],.14,.12),2301467)),i.add("wood",dt(He([-3.6,4,-3.4],[-3.5,.2,3.6],.13,.1),2630175)),i.add("wood",dt(He([3.8,3.5,-3.4],[3.9,3.75,2.2],.12,.11),2301467));for(let f=0;f<22;f++){const d=(r()-.5)*3.8;es(i,d,f%3?l(d,-3.75):0+.02,-3.95+r()*.5,.05+r()*.2,.022+r()*.012)}for(let f=0;f<5;f++)i.add("bone",ns(),-1.4+f*.7,.08,-3.72+r()*.2,0,(r()-.5)*.8,0,1.15);for(const f of[-1.9,1.9])$r(i,f,3.7,2,-3.4,1.2),i.add("iron",dt(new Me(.2,.1,.14,12),9274752),f,1.93,-3.4),i.add("glow",dt(po(.09,2),Xn(5,1.5,.25)),f,2,-3.4);u(0,1.1,-3.1,16747066,13),c(1,-.8);{const f=[[0,-.6,-4.6,1.15],[.1,.8,-4.5,.8],[-.15,2.6,-4.3,.66],[.25,4.6,-4,.56],[0,6.6,-3.9,.44],[.5,8.6,-4.1,.3],[.3,10.8,-4.6,.1]];i.add("wood",dt(be(f,{sides:16,uRep:4,vLen:2.2,flare:.9,seed:2}),8221288)),o(0,-4.6,1.05);const d=p=>i.add("wood",dt(be(p,{sides:8,uRep:2,vLen:2}),8221288)),g=[],v=[[-4.6,5.3,-1.6,4.4],[-2.6,5.9,1.9,5.2],[2.9,5.5,1.6,4.8],[5,5.8,-2,5],[-4,7.4,-5.8,6.6],[4.2,7.7,-6.4,7]];for(const[p,m,_,y]of v){d([[.05,y,-4.1,.36],[p*.35,y+.9,-4.1+(_+4.1)*.35,.24],[p*.7,m+.35,-4.1+(_+4.1)*.72,.15],[p,m,_,.05]]);for(let x=0;x<6;x++){const T=.4+r()*.6,b=[p*T,y+(m-y)*T+.3,-4.1+(_+4.1)*T];d([[...b,.06],[b[0]+(r()-.5)*1.3,b[1]+r()*.8,b[2]+(r()-.5)*1.3,.035],[b[0]+(r()-.5)*2.6,b[1]+.3+r()*1.2,b[2]+(r()-.5)*2.6,.006]])}g.push([p*.82,m+.2,-4.1+(_+4.1)*.84],[p*.55,m+.4,-4.1+(_+4.1)*.55])}g.slice(0,9).forEach(([p,m,_],y)=>{const x=1.5+r()*1.5;ks(i,[p,m,_],[p,m-x,_],.016);const T=new bn(.15,.017,6,16);if(T.scale(.8,1.3,1),y%3)i.add("cloth",dt(T,9403484),p,m-x-.18,_,0,r()*3,0);else{const b=new Me(.15,.1,1.35,12,12),R=r()*9;ys(b,(E,S,M)=>.07*Math.exp(-(((S-.32)*3.2)**2))+Math.sin(S*21+E*9+R)*.012+Math.sin(M*30)*.008),i.add("cloth",dt(b,10260344),p,m-x-.66,_)}});for(let p=0;p<9;p++){const m=p/9*6.283;d([[Math.cos(m)*.7,.35,-4.6+Math.sin(m)*.7,.28],[Math.cos(m)*1.7,.1,-4.6+Math.sin(m)*1.6,.15],[Math.cos(m+.3)*2.9,-.15,-4.6+Math.sin(m+.3)*2.7,.04]])}}u(.6,2.6,-1.4,8825048,5),c(2,.9);{for(let g=0;g<4;g++)for(let v=0;v<13;v++){const p=(v+g%2*.5)/13*6.283;i.add("masonry",dt(_e(.68,.3,.4,.07,3,g*20+v),Zi[(v+g)%4]),0+Math.cos(p)*1.32,.05+g*.29,-4.1+Math.sin(p)*1.32,0,-p+Math.PI/2,0)}i.add("iron",dt(new Me(1.15,1.15,.05,24),329223),0,.35,-4.1),o(0,-4.1,1.55);for(const g of[-1.55,1.55])i.add("wood",dt(be([[0+g,-.2,-4.1,.12],[0+g,1.5,-4.1,.1],[0+g*.98,3,-4.1,.09]],{sides:8,vLen:1.7}),9072728));i.add("wood",dt(He([0-1.7,2.25,-4.1],[0+1.7,2.25,-4.1],.085,.085,10),9072728)),i.add("wood",dt(He([0-1.8,3.35,-4.1],[0+1.8,3.35,-4.1],.06,.06,7),9072728));for(const g of[-1,1])for(let v=0;v<9;v++)r()<.2||i.add("planks",dt(wo(_e(.36,.04,1.35,.012,2,v),.8,!0),9075820),0-1.55+v*.39,3.02+(r()-.5)*.04,-4.1+g*.6,g*.58,0,(r()-.5)*.06);ks(i,[0,2.2,-4.1],[0,1.3,-4.1],.02),i.add("planks",dt(wo(new Me(.16,.13,.28,12,1,!0),1.2,!0),9072728),0,1.18,-4.1);for(const g of[1.08,1.28])i.add("iron",dt(new bn(.155,.012,5,16),9274752),0,g,-4.1,Math.PI/2);for(let g=0;g<5;g++)i.add("rock",dt(_e(.9+r()*.3,.12,.6,.08,3,g+90),Zi[g%4]),(r()-.5)*.3,.02,-2.6+g*-.02+g*0-g*.05+g*.35,0,r()*.4,0)}h(12,3.6,5.6,.28),u(0,1.9,-3.2,6266778,5),c(3,.35);{for(const m of[-1,1]){for(let x=0;x<4;x++){const T=-3+x*2;i.add("masonry",dt(_e(.55,4.6,.95,.08,4,x+5),Zi[x%4]),m*5.2/2,6.6+4.6/2,T-.55),i.add("masonry",dt(_e(.45,1.2,1.15,.08,4,x+15),Zi[x%4]),m*5.2/2,6.6+.55,T+.45),i.add("masonry",dt(_e(.45,1.5,1.15,.08,4,x+25),Zi[x%4]),m*5.2/2,6.6+4.6-.7,T+.45),i.add("glow",dt(new $e(.06,1.75,.55),Xn(.95,.2,.07)),m*5.2/2,6.6+2.1,T+.45);for(const b of[-.6,0,.6])i.add("iron",dt(new $e(.12,.04,.6),3353898),m*5.2/2,6.6+2.1+b,T+.45);i.add("iron",dt(new $e(.12,1.8,.04),3353898),m*5.2/2,6.6+2.1,T+.45)}const _=new $e(3.75,.2,8+.7,10,1,18),y=_.attributes.uv;for(let x=0;x<y.count;x++)y.setXY(x,y.getX(x)*3,y.getY(x)*2);i.add("shingles",dt(_,16777215),m*1.35,6.6-1.05,0,0,0,m*.82)}i.add("masonry",dt(_e(5.2,4.6,.5,.1,8,71),16777215),0,6.6+4.6/2,-8/2),i.add("masonry",dt(_e(1.6,4.6,.5,.1,5,72),16777215),-1.85,6.6+4.6/2,8/2),i.add("masonry",dt(_e(1.6,4.6,.5,.1,5,73),16777215),1.85,6.6+4.6/2,8/2),i.add("masonry",dt(_e(2.2,1.6,.5,.1,5,74),16777215),0,6.6+.7,8/2),i.add("rock",dt(_e(5.2+.8,.7,8+.8,.35,9,75),16777215),0,6.6+4.6+.25,0);for(let m=0;m<26;m++)i.add("rock",dt(po(.35+r()*.75,m),16777215),(r()-.5)*5.2,6.6+4.6+.55+r()*.6,(r()-.5)*8);i.add("masonry",dt(_e(1.7,2.2,1.7,.08,5,76),16777215),0,6.6-2.1,0);const p=new Xr(1.15,2.9,8,6);i.add("shingles",dt(p,13684944),0,6.6-4.6+0,0,Math.PI,0,0,.92);for(let m=0;m<16;m++){const _=(r()-.5)*5.7,y=(r()-.5)*(8+.5);if(Math.abs(_)<5.2/2-.4&&Math.abs(y)<8/2-.4)continue;const x=1+r()*2.6;i.add("wood",dt(be([[_,6.6+4.6+.2,y,.07],[_*1.08+(r()-.5)*.5,6.6+4.6-x*.5,y*1.06,.04],[_*1.12+(r()-.5)*.9,6.6+4.6-x,y*1.08,.006]],{sides:5}),6969932))}for(let m=0;m<4;m++){const _=.78+m/4*6.283;$r(i,Math.cos(_)*3.1,6.6-.4,.1,Math.sin(_)*4.2,1.7),i.add("rock",dt(po(.55,m+4),16777215),Math.cos(_)*3.1,.15,Math.sin(_)*4.2),o(Math.cos(_)*3.1,Math.sin(_)*4.2,.55)}}h(22,2.4,6.4,.42,"masonry"),u(0,5,0,16734762,13),c(4,.2),i.add("rock",dt(Nr(3,10.5,1.25,8,.7),8028040),0,-.6,-4.6,.07,0,-.04),o(-.8,-4.6,.95),o(.8,-4.6,.95);for(let f=0;f<6;f++)for(let d=0;d<(f>3?1:2);d++)_u(i,(f>3?.35:-.42+d*.86)+f*.05,1.7+f*1.12,-4.02+f*.155,.46,f*9+d+300,Xn(.35,.95,1.5));for(let f=0;f<9;f++){const d=f/9*Math.PI*1.35-.55,g=Math.cos(d)*5.5,v=Math.sin(d)*5;i.add("rock",dt(Nr(.7+r()*.4,1.4+r()*1.6,.5,f+80,(r()-.5)*.4),10133670),g,l(g,v)-.3,v,0,r()*3,(r()-.5)*.2),o(g,v,.48)}u(0,3.2,-3.2,7649535,9),c(5,0);for(let f=0;f<7;f++){const d=f/7*6.283+.25,g=5+r()*.8,v=Math.cos(d)*g,p=Math.sin(d)*g,m=l(v,p),_=3+r()*1.1;for(let y=0;y<3;y++){const x=y/3*6.283+f;i.add("wood",dt(be([[v+Math.cos(x)*.85,m-.2,p+Math.sin(x)*.85,.065],[v+Math.cos(x)*.36,m+_*.55,p+Math.sin(x)*.36,.05],[v-Math.cos(x)*.25,m+_*1.12,p-Math.sin(x)*.25,.015]],{sides:6,vLen:1.7}),10126186))}if(o(v,p,.6),ks(i,[v,m+_*.98,p],[v,m+_*.64,p],.009),yu(i,v,m+_*.48,p,.85,r),f<6){const y=(f+1)/7*6.283+.25,x=[Math.cos(y)*5.3,l(Math.cos(y)*5.3,Math.sin(y)*5.3)+2.8,Math.sin(y)*5.3],T=[v,m+_*.9,p];ks(i,T,x,.01,.6);for(let b=1;b<5;b++){const R=b/5,E=T[0]+(x[0]-T[0])*R,S=T[1]+(x[1]-T[1])*R-Math.sin(R*Math.PI)*.6,M=T[2]+(x[2]-T[2])*R;b%2?i.add("bone",dt(He([E,S,M],[E+.03,S-.32,M],.012,.015,5),14208176)):yu(i,E,S-.3,M,.36,r)}}}for(let f=0;f<26;f++){const d=f/26*6.283;i.add("rock",dt(po(.13+r()*.09,f),16777215),Math.cos(d)*1.9,l(Math.cos(d)*1.9,Math.sin(d)*1.9)+.04,Math.sin(d)*1.9)}u(0,2.2,-2,11060384,4),c(6,.6);{for(let g=0;g<22;g++){const v=g/22,p=v*6.283;if(v>.16&&v<.34)continue;const m=4.2+5.6*Math.pow(Math.abs(Math.sin(p*.5+2.35)),1.6)+Math.sin(g*2.7)*.8,_=Math.cos(p)*5.3,y=Math.sin(p)*5.3,x=xu(1.72,m,.95,.16,g+7),T=l(_,y);i.add("masonry",dt(x,Zi[g%4]),_,T-.4,y,0,-p+Math.PI/2,0),o(_,y,.85),g%5===2&&m>5&&i.add("glow",dt(new $e(.16,1,1.02),Xn(.05,.08,.14)),_,T+3.2,y,0,-p+Math.PI/2,0),g>8&&g<19&&i.add("masonry",dt(_e(1.3,.24,1.15,.06,3,g),Zi[(g+1)%4]),Math.cos(p)*(5.3-1),.5+(g-8)*.58,Math.sin(p)*(5.3-1),0,-p+Math.PI/2,0)}for(const[g,v,p]of[[-2,-4.4,5.4],[1.2,-4.7,5.7]])i.add("wood",dt(He([g,p,v],[g+1.4,p-2.2,v+6.2],.15,.1),5917760))}h(34,1.9,7.6,.44,"masonry"),u(0,3.6,-2.6,9416928,6),c(7,-.5);for(let f=0;f<6;f++){const d=-5.2+f*1.75,g=1-Math.abs(f-2.5)*.1;for(const v of[-1,1]){const p=[];for(let m=0;m<=11;m++){const _=m/11,y=_*Math.PI*.6;p.push([v*Math.sin(y)*3.9*g+v*.12,5.7*g-(1-Math.cos(y))*4.45*g,d+_*.7,.2*(1-_*.72)+.02])}p.reverse(),i.add("bone",dt(be(p,{sides:9}),15129798)),o(v*3.75*g,d+.6,.3)}i.add("bone",Mu(),0,5.75*g,d,0,0,0,1.7),i.add("bone",Mu(),0,5.75*g-.05,d+.85,0,0,0,1.5)}for(let f=0;f<88;f++){const d=f<34?0:f<61?1:f<78?2:3,g=[34,27,17,10][d],p=((f-[0,34,61,78][d])/(g-1)-.5)*(6.6-d*1.4)+(r()-.5)*.08;i.add("bone",ns(),p,.05+d*.24,-5-(r()-.5)*.18,(r()-.5)*.4,(r()-.5)*.8,(r()-.5)*.4,1.5)}for(let f=0;f<40;f++){const d=r()*6.283,g=1.6+r()*3.4,v=Math.cos(d)*g,p=Math.sin(d)*g,m=r()*6.283,_=.18+r()*.16;i.add("bone",dt(be([[v-Math.cos(m)*_,l(v,p)+.05,p-Math.sin(m)*_,.045],[v-Math.cos(m)*_*.7,l(v,p)+.05,p-Math.sin(m)*_*.7,.024],[v+Math.cos(m)*_*.7,l(v,p)+.05,p+Math.sin(m)*_*.7,.024],[v+Math.cos(m)*_,l(v,p)+.05,p+Math.sin(m)*_,.045]],{sides:6}),15129798))}for(let f=0;f<12;f++)es(i,-2.8+f*.5,.02,-4.45+(r()-.5)*.25,.07+r()*.14,.026);u(0,1.4,-3.7,16756838,10),c(8,.78),i.add("rock",dt(_e(3.4,.42,1.8,.14,7,5),9076856),0,.12,-4.3),i.add("rock",dt(_e(2.5,.95,1.05,.12,6,6),8023656),0,.75,-4.35),i.add("rock",dt(_e(3,.22,1.35,.1,7,7),6044212),0,1.3,-4.35),o(-1,-4.3,.9),o(0,-4.3,.9),o(1,-4.3,.9),i.add("bone",ns(),0,1.44,-4.2,0,0,0,1.5);for(const f of[-1,1])for(const[d,g]of[[f*2.9,-3.7],[f*4.3,1.3]]){const v=l(d,g);for(let p=0;p<3;p++){const m=p/3*6.283;i.add("iron",dt(He([d+Math.cos(m)*.38,v,g+Math.sin(m)*.38],[d-Math.cos(m)*.12,v+1.25,g-Math.sin(m)*.12],.024,.02,6),10129544))}i.add("iron",dt(new Me(.4,.18,.28,14,1,!0),10129544),d,v+1.32,g);for(let p=0;p<9;p++){const m=.18+r()*.42,_=new Xr(.05+r()*.055,m,6,3),y=r();i.add("glow",dt(_,Xn(3.8+y*5,.95+y*1.7,.12+y*.2)),d+(r()-.5)*.38,v+1.38+m*.5,g+(r()-.5)*.38,(r()-.5)*.3,0,(r()-.5)*.3)}o(d,g,.42)}for(let f=0;f<15;f++){const d=Math.PI*(1.08+f/14*.84),g=Math.cos(d)*(6.1+r()*.7),v=Math.sin(d)*(6.1+r()*.7),p=2.4+r()*3;i.add("iron",dt(be([[g,l(g,v)-.3,v,.075],[g*.98,l(g,v)+p*.6,v*.98,.05],[g*.93,l(g,v)+p,v*.93,.004]],{sides:6}),9274752)),f%3===1&&i.add("bone",ns(),g*.945,l(g,v)+p*.86,v*.945,.2,Math.atan2(-g,-v),0,1.4),o(g,v,.2)}u(0,2.4,-2.6,16738852,22),c(9,.2);for(let f=0;f<30;f++){const d=f%2?1:-1,g=Math.floor(f/2)/14,v=-7+g*14,p=.42+Math.sin(g*Math.PI)*.75,m=-4.2+Math.sin(g*5)*.55+d*p,_=(1+r()*2.2)*(.5+Math.sin(g*Math.PI)*.9);i.add("rock",dt(Nr(.9+r()*.6,_+.6,.7,f+130,0),5920344),v,l(v,m)-.6,m,d*(.3+r()*.25),r()*.5,(r()-.5)*.45),f%3===0&&o(v,m,.7)}for(let f=0;f<24;f++){const d=f/23,g=-6.4+d*12.8,v=po(.38+Math.sin(d*Math.PI)*.35,f+2);v.scale(1.25,.18,.8);const p=.5+r();i.add("glow",dt(v,Xn(3.4*p,.5*p,.06)),g,l(g,-4.2)+.03,-4.2+Math.sin(d*5)*.55)}for(let f=0;f<8;f++)i.add("rock",dt(po(.3+r()*.5,f+7),5920344),(r()-.5)*9,2.4+r()*3.2,-4.2+(r()-.5)*2.4,r(),r(),0);return u(0,1,-3.4,16726546,24),n}function d_(i,t,e){const{x:n,z:o}=It.PORTAL_POS,s=nn(777);i.at(n,0,o);for(const[_,y,x]of[[1.1,6,1],[2.35,13,1.05],[3.6,20,1.08],[4.85,27,1.08],[6.1,34,1.08],[7.25,41,1.05]])for(let T=0;T<y;T++){const b=(T+_*7%1)/y*Math.PI*2,R=Math.PI*2*_/y*.95;_>6.8&&s()<.16||i.add("masonry",dt(_e(R,.24,x,.045,3,T+Math.floor(_*31)),[16777215,13815752,12566975][T%3]),Math.cos(b)*_,-.035+s()*.015,Math.sin(b)*_,0,-b+Math.PI/2,0)}const r=6.55;for(let _=0;_<It.TOTAL_SHARDS;_++){const y=(_+.5)/It.TOTAL_SHARDS*Math.PI*2,x=Math.sin(y)*r,T=Math.cos(y)*r,b=3.3+s()*.8,R=new $e(.85,b,.62,5,12,4);R.translate(0,b/2,0);const E=R.attributes.position;for(let S=0;S<E.count;S++){const M=E.getY(S)/b,C=1-M*.3-Math.pow(M,8)*.45;E.setX(S,E.getX(S)*C),E.setZ(S,E.getZ(S)*C)}R.computeVertexNormals(),ys(R,(S,M,C)=>Math.sin(S*5+M*3+_)*.025+Math.sin(M*6+C*7+_*2)*.022),i.add("rock",dt(R,11054256),x,-.15,T,(s()-.5)*.1,y,(s()-.5)*.12),e.push({type:"cylinder",x:n+x,z:o+T,r:.54})}const a=15;for(let _=0;_<=a;_++){const y=_/a,x=Math.PI*(1.16-y*1.32),T=3.02,b=1.05+s()*.45;i.add("rock",dt(_e(b,.92,1.35+s()*.35,.16,4,_+400),[9409692,8159625,10527914][_%3]),Math.cos(x)*T,3+Math.sin(x)*T,0,0,0,x,1),_%2===0&&i.add("rock",dt(_e(.55,.5,.8,.14,3,_+440),7370109),Math.cos(x)*(T+.72),3+Math.sin(x)*(T+.72),(s()-.5)*.5,s(),s(),x)}for(const _ of[-1,1])i.add("rock",dt(_e(1.7,1.5,1.9,.22,5,_+460),9409692),_*2.75,.55,0),e.push({type:"box",minX:n+_*2.6-.66,maxX:n+_*2.6+.66,minZ:o-.85,maxZ:o+.85});const c=new Ll(.2,0);c.scale(.8,1.7,.6);const l=new So(c,new Ao({color:16777215}),It.TOTAL_SHARDS),u=new Le;for(let _=0;_<It.TOTAL_SHARDS;_++){const y=Math.PI*(1.06-(_+.5)/It.TOTAL_SHARDS*1.12);u.position.set(n+Math.cos(y)*2.98,3+Math.sin(y)*2.98,o+.74),u.rotation.set(0,0,y-Math.PI/2),u.updateMatrix(),l.setMatrixAt(_,u.matrix)}const h=new Zt(.002,.002,.002),f=new Zt(.3,.35,.33);for(let _=0;_<It.TOTAL_SHARDS;_++)l.setColorAt(_,h);l.frustumCulled=!1,t.add(l);const d={uOpen:{value:0},uTime:Ne.uTime,uGate:{value:new Nt(n,o)}},g=new sa(2.72,56);g.translate(0,3,0);const v=new gn({transparent:!0,side:Ze,uniforms:d,vertexShader:`
      varying vec2 vP; varying vec3 vW;
      void main() {
        vP = uv * 2.0 - 1.0;
        vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      varying vec2 vP; varying vec3 vW;
      uniform float uTime; uniform float uOpen; uniform vec2 uGate;
      float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * n2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; } return v; }
      void main() {
        float r = length(vP);
        float ragged = fbm(vP * 4.0 + uTime * 0.05) * 0.16;
        float hole = smoothstep(0.0, 0.035, uOpen * 1.12 - r - ragged * (1.2 - uOpen));
        if (hole < 0.004) discard;

        vec3 rd = normalize(vW - cameraPosition);
        // Heat-haze where the two airs meet, strongest at the edge
        rd.xy += (vec2(n2(vP * 7.0 + uTime * 0.6), n2(vP * 7.0 - uTime * 0.5)) - 0.5) * 0.05 * smoothstep(0.55, 1.0, r);
        float dz = max(abs(rd.z), 0.02);
        vec3 mist = vec3(0.60, 0.655, 0.63);
        float up = rd.y / dz;
        vec3 col = mix(mist * 1.12, vec3(0.20, 0.255, 0.285), smoothstep(0.02, 0.85, up));
        col += vec3(0.30, 0.17, 0.08) * exp(-abs(up - 0.03) * 16.0) * exp(-pow((rd.x / dz + 0.22) * 2.6, 2.0));

        // Low hills and scrub dissolving into the mist
        float ridge = 0.035 + 0.055 * fbm(vec2(rd.x / dz * 2.2 + 4.0, 1.0));
        col = mix(col, mist * 0.74, smoothstep(0.012, -0.004, up - ridge) * 0.75);
        float bush = 0.004 + 0.042 * fbm(vec2(rd.x / dz * 9.0, 7.0));
        col = mix(col, mist * 0.42, smoothstep(0.006, -0.004, up - bush) * 0.7);

        if (rd.y < 0.0) {
          float t = (vW.y - 0.10) / -rd.y;
          vec2 q = vec2(vW.x - uGate.x + rd.x * t, abs(rd.z) * t);
          float x = abs(q.x + 0.4);
          float fine = n2(q * vec2(34.0, 22.0)), wide = fbm(q * vec2(0.9, 0.35));
          vec3 tar = vec3(0.055, 0.060, 0.062) * (0.65 + 0.6 * fine) * (0.7 + 0.6 * wide);
          tar *= 1.0 - 0.5 * smoothstep(0.03, 0.0, abs(q.x + 0.4 - (fbm(vec2(q.y * 0.6, 3.0)) - 0.5) * 3.0)); // a long crack
          float dash = step(fract(q.y / 7.0), 0.55) * smoothstep(0.075, 0.055, x) * smoothstep(0.25, 0.6, fine + wide * 0.5);
          tar = mix(tar, vec3(0.42, 0.34, 0.13), dash);
          tar = mix(tar, vec3(0.36), smoothstep(0.06, 0.04, abs(x - 3.0)) * smoothstep(0.3, 0.6, fine + wide * 0.4));
          tar += mist * 0.30 * pow(1.0 - min(-rd.y, 1.0), 7.0) * smoothstep(0.40, 0.65, wide); // damp patches hold the sky
          vec3 verge = mix(vec3(0.075, 0.066, 0.048), vec3(0.050, 0.062, 0.034), smoothstep(3.6, 4.6, x + wide)) * (0.5 + fine);
          vec3 land = mix(tar, verge, smoothstep(3.2, 3.45, x + 0.25 * wide));
          col = mix(land * 2.1, col, 1.0 - exp(-length(q) * 0.040));
        }

        // Light poles walking away down one side
        for (int i = 0; i < 6; i++) {
          float d = 7.0 + float(i) * 15.0;
          vec2 q = vec2(vW.x - uGate.x + rd.x / dz * d, vW.y + rd.y / dz * d);
          float w = 0.006 * d * 0.12 + 0.01;
          float pole = smoothstep(w, -w, abs(q.x - 4.7 - q.y * 0.012 * float(i - 2)) - 0.10) * step(q.y, 7.6) * step(0.1, q.y);
          pole = max(pole, smoothstep(w, -w, abs(q.y - 7.0) - 0.06) * step(abs(q.x - 4.7), 0.95));
          col = mix(col, mix(vec3(0.05, 0.052, 0.05), mist, 1.0 - exp(-d * 0.034)), pole);
        }
        // Someone is driving up, a long way off
        vec2 far = vec2(rd.x / dz + 0.008, up + 0.012) ;
        float lamp = exp(-length(far - vec2(0.0055, 0.0)) * 330.0) + exp(-length(far + vec2(0.0055, 0.0)) * 330.0);
        col += vec3(1.0, 0.86, 0.60) * (lamp * 1.6 + exp(-length(far) * 34.0) * 0.20) * (0.85 + 0.15 * sin(uTime * 2.3));

        float lip = smoothstep(0.80, 1.0, r / max(uOpen, 0.01));
        gl_FragColor = vec4(col * 0.80 * (1.0 - lip * 0.45), hole);
      }`}),p=new Re(g,v);p.position.set(n,0,o),p.renderOrder=2,t.add(p);const m=new Ph(12900045,0,30,1.6);return m.position.set(n,3.1,o+1.6),t.add(m),{mesh:p,light:m,uniforms:d,setLit(_,y){l.setColorAt(_,y?f:h),l.instanceColor.needsUpdate=!0}}}function p_(i){const{z:t}=It.PORTAL_POS,e=[];for(let c=0;c<5;c++){const l=new Me(.62,.66,1.18,18,4),u=l.attributes.position;for(let h=0;h<u.count;h++){const f=Math.atan2(u.getZ(h),u.getX(h)),d=1-.07*Math.pow(Math.abs(Math.sin(f*6)),3);u.setX(h,u.getX(h)*d),u.setZ(h,u.getZ(h)*d)}l.computeVertexNormals(),ys(l,(h,f,d)=>Math.sin(h*6+c)*Math.sin(f*5+c*2)*.05*(Math.abs(f)>.5?2.4:1)),l.rotateY(c*.3),l.rotateZ((c%2?1:-1)*.04*c),l.translate(Math.sin(c*2)*.12,-2.6+c*1.27,0),e.push(dt(l,14736078))}const n=_e(1.9,.5,1.9,.12,5,3);n.translate(0,-3.5,0),e.push(dt(n,13683390));const o=30,s=new So(Fi(e),Cn("masonry",{triplanar:.5,vertexColors:!0}),o);s.frustumCulled=!1,s.visible=!1,i.add(s);const r=Array.from({length:o},(c,l)=>{const u=l*2.39996,h=17+l%6*9;return{a:u,d:h,y:11+l%5*6,s:.35+l*7%10*.12,ph:l*1.17,tx:(l%5-2)*.35,tz:((l+2)%5-2)*.3}}),a=new Le;return{update(c,l){if(s.visible=l>.01,!!s.visible){for(let u=0;u<o;u++){const h=r[u],f=h.a+c*.012;a.position.set(Math.cos(f)*h.d,Te.lerp(-14,h.y,l)+Math.sin(c*.45+h.ph)*.9,t+Math.sin(f)*h.d),a.rotation.set(h.tx+c*.03,c*.04+h.ph,h.tz),a.scale.setScalar(h.s),a.updateMatrix(),s.setMatrixAt(u,a.matrix)}s.instanceMatrix.needsUpdate=!0}}}}function m_(){return{cabin:{title:"pra quem acordar aqui",body:`Não foi sonho não. Eu também achei.
Deixei a lanterna e o facão em cima da mesa. O facão aguenta uns cinco golpes, depois tem que passar na pedra.
Atrás da casa tem um arco. Faltam dez pedaços nele. Eu achei quatro.
Não fica esperando amanhecer. Não amanhece.
Dirceu`},landmarks:[{landmarkIndex:1,id:"note_0",title:"dia 6 ou 7",body:`Repara nos grilos. Quando eles param é porque tem coisa perto. Toda vez.
Se parar, apaga a luz e abaixa. Não corre. O do sorriso vem no barulho do pé.
Dirceu`},{landmarkIndex:3,id:"note_1",title:"",body:`Peguei o terceiro e o chão abriu. Fica vermelho lá dentro.
O alto, o das cornetas, hoje falou com a voz do meu irmão. Meu irmão morreu em 98.
Não responde ele.
Dirceu`},{landmarkIndex:5,id:"note_2",title:"sobre aquela batida",body:`Dá pra ver eles atrás das árvores quando a gente solta. Só que depois eu fico um tempo sem lembrar meu nome.
Se for usar, usa pouco.
D.`},{landmarkIndex:7,id:"note_3",title:"Dirceu, se você voltar",body:`Peguei os seus quatro e achei mais três. Se eu não chegar no arco, alguém pega comigo.
Quando juntar os dez vem tudo de uma vez. Não para pra nada. Corre.
Neide`}]}}function g_(){const i=document.createElement("canvas");i.width=256,i.height=320;const t=i.getContext("2d"),e=nn(313);t.fillStyle="#b9a47c",t.fillRect(0,0,256,320);for(let s=0;s<420;s++)t.fillStyle=e()>.5?"rgba(84,58,30,0.07)":"rgba(236,220,182,0.08)",t.beginPath(),t.ellipse(e()*256,e()*320,6+e()*34,4+e()*22,e()*3,0,7),t.fill();t.lineWidth=1.6;for(let s=40;s<285;s+=15){t.strokeStyle=`rgba(30,18,10,${.55+e()*.3})`,t.beginPath();let r=24;const a=150+e()*80;for(t.moveTo(r,s);r<a;)r+=3+e()*4,t.lineTo(r,s+(e()-.5)*8),e()<.16&&t.moveTo(r+=6,s);t.stroke()}const n=t.createRadialGradient(196,250,4,196,250,56);n.addColorStop(0,"rgba(78,10,8,0.75)"),n.addColorStop(.7,"rgba(78,14,8,0.5)"),n.addColorStop(1,"rgba(78,14,8,0)"),t.fillStyle=n,t.fillRect(130,180,126,140);const o=new Tl(i);return o.colorSpace=Ye,o.anisotropy=4,o}function v_(i,t,e="high",n,o=1){const{x:s,z:r}=It.SPAWN_POS,{x:a,z:c}=It.CABIN_POS,{x:l,z:u}=It.PORTAL_POS;A2(),b2(Yx(n),o);const h=new Yn;h.name="ecos-world",i.add(h);const f={fog:[new Zt(.002,.0021,.0027),new Zt(.0085,.0034,.0022),new Zt(.015,.0034,.002),new Zt(.012,.0016,.0022)],moon:[new Zt(.62,.74,1),new Zt(1,.6,.4),new Zt(1,.32,.2)],sky:[new Zt(.03,.034,.046),new Zt(.11,.03,.022)],ground:[new Zt(.012,.01,.008),new Zt(.045,.011,.006)]},d=.03;i.fog=new bl(0,d),i.fog.color.copy(f.fog[0]);const g=new Fx(16777215,16777215,1);g.color.copy(f.sky[0]),g.groundColor.copy(f.ground[0]),i.add(g);const v=.05,p=new kx(16777215,v);p.color.copy(f.moon[0]),p.position.copy(qr).multiplyScalar(110),i.add(p,p.target),h.add(N2(i.fog));const m=U2();h.add(m.mesh);const _=[],y=[],x=It.WORLD_HALF-2;y.push({type:"box",minX:-145,maxX:145,minZ:-145,maxZ:-x},{type:"box",minX:-145,maxX:145,minZ:x,maxZ:145},{type:"box",minX:-145,maxX:-x,minZ:-145,maxZ:145},{type:"box",minX:x,maxX:145,minZ:-145,maxZ:145});const T=t_(),b=a_(T,a,c,y,h),R=f_(T,y),E=d_(T,h,y),S=m_(),M=S.landmarks.map((k,X)=>{const H=It.LANDMARKS[k.landmarkIndex],ft=1.9+X*1.1,Ct=H.x+Math.cos(ft)*3.15,Tt=H.z+Math.sin(ft)*3.15,Xt=pn(Ct,Tt);return T.at(Ct,Xt,Tt,-ft+Math.PI/2),T.add("masonry",dt(_e(.5,.82,.42,.06,4,X+700),14276303),0,.36,0),T.add("masonry",dt(_e(.66,.1,.56,.04,4,X+710),15262422),0,.8,0,.28,0,0),y.push({type:"cylinder",x:Ct,z:Tt,r:.42}),{x:Ct,y:Xt,z:Tt,yaw:-ft+Math.PI/2}}),C=[[-2.5,24.5],[2.7,17.6],[-2.4,.5],[2.3,-9.5]];for(const[k,X]of L2(23))It.LANDMARKS.some(H=>Math.hypot(k-H.x,X-H.z)<11)||C.some(([H,ft])=>Math.hypot(k-H,X-ft)<13)||C.push([k,X]);const O=s_(T,C,{x:2.35,z:28.2,yaw:Math.PI*.93}),{proxy:F}=T.build(h);O.finish(h);const V=new Zt(1,.6,.29);O.add(b.lantern,V,7,13,.14,.6),O.add(b.lamp,V,8.5,9,.08,.35).indoor=!0,O.add(b.hearth,new Zt(1,.36,.11),4.5,7,.3,.35).indoor=!0;for(const k of R)O.add(k,k.color.clone(),k.power*.55,18,.1,.6);const q=nn(202612);function Y(k,X,H=0){if(Math.hypot(k-s,X-r)<3.2+H||Math.abs(k)<2.7+H&&X>3.5-H&&X<39+H||Math.abs(k-a)<7+H&&X>c-6.5-H&&X<c+8.5+H||Math.abs(k)<3.6+H&&X>u-1&&X<c-2||Math.hypot(k-l,X-u)<12.5+H||Ko(k,X)<1.9+H*.6)return!0;for(const ft of It.LANDMARKS)if(Math.hypot(k-ft.x,X-ft.z)<9+H)return!0;return!1}const ct=It.QUALITY_PRESETS.high.treeCount,J=3,et=new Map,gt=(k,X,H)=>{const ft=Math.floor(k/J),Ct=Math.floor(X/J);for(let Tt=-1;Tt<=1;Tt++)for(let Xt=-1;Xt<=1;Xt++)for(const ae of et.get(`${ft+Tt},${Ct+Xt}`)||[])if(Math.hypot(ae.x-k,ae.z-X)<H)return!0;return!1},D=k=>{const X=`${Math.floor(k.x/J)},${Math.floor(k.z/J)}`;et.has(X)||et.set(X,[]),et.get(X).push(k)},K=[],at=(k,X,H=Math.floor(q()*G2),ft=q()*6.283)=>{const Ct=.72+Math.pow(q(),1.4)*.62,Tt=q()<.12?.22:.07,Xt={x:k,y:pn(k,X)-.1,z:X,kind:H,rotY:ft,rx:(q()-.5)*Tt,rz:(q()-.5)*Tt,sx:Ct,sz:Ct,sy:Ct*(.92+q()*.2),tone:.62+q()*.55,colR:X2(H)*Ct+.04};return K.push(Xt),D(Xt),Xt},P={x:4,z:22.4},Q=at(P.x,P.z,1,2.2);for(const[k,X,H]of[[-4.6,27.6,0],[-5.3,21.8,4],[5.6,26,3],[-5,34.5,2],[5.2,35.8,0],[-2.2,40.2,4],[2.9,41,1]])at(k,X,H);let St=0;for(;K.length<ct&&St++<ct*16;){const k=(q()*2-1)*133,X=(q()*2-1)*133;if(Y(k,X))continue;const H=Ko(k,X),ft=Math.min(H,Math.abs(Math.hypot(k,X-6)-14));q()>(ft<16?1:ft<34?.62:.34)||pn(k,X)>12||gt(k,X,1.35+q()*1.1)||at(k,X)}K.sort((k,X)=>Ko(k.x,k.z)-Ko(X.x,X.z));const Mt=(k,X,H,ft,Ct)=>{const Tt=[];for(let Xt=0;Xt<X&&Tt.length<k;Xt++){const ae=(q()*2-1)*124,ie=(q()*2-1)*124,Ve=Ko(ae,ie);Y(ae,ie,H)||gt(ae,ie,ft)||q()>(Ve<9?1:.3)||Tt.push(Ct(ae,ie,pn(ae,ie)))}return Tt},pt=k=>Math.floor(q()*K2(k)),At=Mt(1500,2e4,-.4,.5,(k,X,H)=>({x:k,y:H,z:X,kind:Math.floor(q()*W2),rotY:q()*6.283,rx:(q()-.5)*.35,rz:(q()-.5)*.35,scale:.6+q()*.7,tone:.7+q()*.6})),bt=Z2(h,K,At),Ot=Q2(n,h,m),rt=Mt(It.QUALITY_PRESETS.high.rockCount,9e3,.1,1,(k,X,H)=>{const ft=pt("rock"),Ct=.18+Math.pow(q(),2.2)*.62,Tt=mu("rock",ft),Xt={group:"rock",piece:ft,x:k,y:H-Tt[1]*Ct*(.12+q()*.18),z:X,rotY:q()*6.283,rx:(q()-.5)*.3,rz:(q()-.5)*.3,scale:Ct,tone:.5+q()*.35,colR:Math.min(Tt[0],Tt[2])*.5*Ct};return D(Xt),Xt}),Et=Mt(70,2500,.8,1.6,(k,X,H)=>{const ft=.8+q()*.6,Ct={group:"stump",piece:pt("stump"),x:k,y:H-.07,z:X,rotY:q()*6.283,scale:ft,sy:ft*(1.1+q()*.6),tone:.55+q()*.3,colR:.42*ft};return Ct.sx=Ct.sz=ft,D(Ct),Ct}),U=(k,X,H,ft)=>Math.atan2(pn(k+Math.cos(H)*ft,X-Math.sin(H)*ft)-pn(k-Math.cos(H)*ft,X+Math.sin(H)*ft),ft*2),Vt=Mt(130,3500,1.2,1.4,(k,X,H)=>{const ft=.9+q()*.8,Ct=q()*6.283,Tt=pt("log");return{group:"log",piece:Tt,x:k,y:H-.05,z:X,rotY:Ct,rz:U(k,X,Ct,1.6),scale:ft,tone:.65+q()*.4,half:mu("log",Tt)[0]*.5*ft}}),B=Mt(1500,16e3,-1.6,.3,(k,X,H)=>{const ft=q()<.42,Ct=ft?.8+q()*.9:.9+Math.pow(q(),1.5)*1.6;return{group:ft?"chip":"branch",piece:pt(ft?"chip":"branch"),x:k,y:H-(ft?.005:.03*Ct),z:X,rotY:q()*6.283,rz:(q()-.5)*.5,rx:(q()-.5)*.12,scale:Ct,tone:.9+q()*.7}}),nt=$2(h,[...rt,...Et,...Vt,...B]),L=j2(h,Mt(900,12e3,-.9,.45,(k,X,H)=>{const ft=q(),Ct=ft<.4?"bush":ft<.62?"scrub":"nettle",Tt={bush:4.5+q()*4.5,scrub:.45+q()*.5,nettle:2.6+q()*2.4}[Ct];return{group:Ct,piece:pt(Ct),x:k,y:H-.02,z:X,rotY:q()*6.283,scale:Tt,tone:.45+q()*.5}}));for(const k of Vt)for(let X=-k.half*.8;X<=k.half*.8;X+=.7)y.push({type:"cylinder",x:k.x+Math.cos(k.rotY)*X,z:k.z-Math.sin(k.rotY)*X,r:.24});for(const k of Et)y.push({type:"cylinder",x:k.x,z:k.z,r:k.colR});const Z=p_(h),N=k=>{const X=k.shadow.updateMatrices.bind(k.shadow);k.shadow.updateMatrices=(...H)=>(F.visible=!0,X(...H))},A=[],w=new Set,j=[],st=[],_t=[],lt=new Jt,zt=new jn,Dt=new z,$=new z(1,1,1),yt=new z(0,0,0),tt=new z(0,1,0),ut=(k,X,H,ft,Ct,Tt=0)=>{lt.compose(Dt.set(H,ft,Ct),zt.setFromAxisAngle(tt,Tt),$),k.setMatrixAt(X,lt)},Ft=(k={})=>new fi({vertexColors:!0,roughness:.42,metalness:.75,...k}),xt=k=>Fi(k),G=new Re(xt([dt(ge(new Me(.024,.024,.2,20),0,0,0,0,0,Math.PI/2),2303788),...[-.07,-.05,-.03,-.01,.01,.03].map(k=>dt(ge(new bn(.0243,.0022,6,20),k,0,0,0,Math.PI/2,0),3817543)),dt(ge(new Me(.039,.026,.055,22),.125,0,0,0,0,-Math.PI/2),2896184),dt(ge(new bn(.037,.004,8,24),.152,0,0,0,Math.PI/2,0),10134187),dt(ge(new sa(.034,20),.15,0,0,0,Math.PI/2,0),16773842),dt(ge(new Me(.009,.009,.01,10),.02,.026,0),9183e3)]),Ft());G.position.set(a-.82,.9,c+b.tableZ+.08),G.rotation.y=.5;const Ht=new Re(x_(),Cn("rust",{triplanar:5,metalness:.7,vertexColors:!0}));Ht.position.set(a+.02,.888,c+b.tableZ+.06),Ht.rotation.y=-.35,h.add(G,Ht);const qt=(k,X,H,ft)=>A.push({id:k,type:X,label:H,x:ft.position.x,y:ft.position.y,z:ft.position.z,collected:!1,mesh:ft});qt("flashlight","flashlight","Pegar a lanterna",G),qt("machete","weapon","Pegar o facão",Ht);const jt=new vn(.24,.31,6,8),W=jt.attributes.position;for(let k=0;k<W.count;k++){const X=W.getX(k)/.12,H=W.getY(k)/.155;W.setZ(k,Math.pow(Math.abs(X*H),3)*.035+Math.sin(H*3+X)*.003)}jt.rotateX(-Math.PI/2),jt.computeVertexNormals();const Ut=new So(jt,new fi({map:g_(),roughness:.92,side:Ze,emissive:2760720,emissiveIntensity:.25}),1+M.length);Ut.frustumCulled=!1;const ht=(k,X,H,ft,Ct,Tt,Xt,ae,ie,Ve)=>{zt.setFromEuler(new rn(Ve,ie,0,"YXZ")),Ut.setMatrixAt(X,lt.compose(Dt.set(Tt,Xt,ae),zt,$)),A.push({id:k,type:"lore",label:H,instanceIndex:X,x:Tt,y:Xt,z:ae,collected:!1,mesh:new Le,loreTitle:ft,loreBody:Ct})};ht("note_cabin",0,"Ler o bilhete",S.cabin.title,S.cabin.body,a+.78,.885,c+b.tableZ+.12,.22,0),M.forEach((k,X)=>{const H=S.landmarks[X];ht(H.id,X+1,"Ler o papel",H.title,H.body,k.x,k.y+.875,k.z,k.yaw,.28)}),h.add(Ut);{const k=Math.atan2(.4-Q.x,28-Q.z),X=k2(Q,k,1.72,.44,.6),H=new Tl(zh(512));H.colorSpace=Ye,H.anisotropy=8;const ft=new Re(X,new fi({map:H,color:10261898,roughness:.94,alphaTest:.5,side:Ze})),Ct=pn(Q.x,Q.z)+1.62,Tt=Q.colR;ft.receiveShadow=!0,h.add(ft),A.push({id:"poster",type:"lore",label:"Ler o cartaz",x:Q.x+Math.sin(k)*Tt,y:Ct,z:Q.z+Math.cos(k)*Tt,collected:!1,mesh:ft,loreTitle:"Desaparecido",loreBody:"Dirceu, 41 anos. Visto no poste do fim da estrada, dia 3 de agosto.",poster:!0,aside:"É o poste onde eu acordei. Alguém riscou os olhos dele."})}const wt=[0,2,4,6,8,9],Lt=[1,3,5,7,8,9],Rt=new So(xt([dt(_e(.26,.06,.085,.008,3,2),9411220),dt(ge(_e(.3,.022,.11,.004,2,4),0,-.036,0),5915184)]),new fi({vertexColors:!0,roughness:.8,emissive:2373679,emissiveIntensity:.5}),1+wt.length),Bt=new So(xt([dt(ge(new Me(.034,.034,.085,18),0,-.022,0),1513756),dt(ge(new Me(.0345,.0345,.045,18),0,.042,0),12088362),dt(ge(new Me(.012,.012,.012,12),0,.07,0),13620182),dt(ge(new Me(.034,.034,.128,18),.075,0,.02),1513756),dt(ge(new Me(.0345,.0345,.045,18),.075,.042,.02),12088362),dt(ge(new Me(.012,.012,.012,12),.075,.07,.02),13620182)]),Ft({emissive:3809800,emissiveIntensity:.5}),1+Lt.length);Rt.frustumCulled=Bt.frustumCulled=!1;const ue=(k,X,H)=>{H.collected=!1,H.mesh=new Le,ut(k,H.instanceIndex,H.x,H.y,H.z,H.rotY),A.push(H),X.push(H)},De="Afiar o facão",fe="Pegar a pilha";ue(Rt,st,{id:"whetstone_cabin",type:"whetstone",label:De,instanceIndex:0,x:a+b.benchX-.12,y:.89,z:c+b.benchZ-.36,rotY:.5}),ue(Bt,_t,{id:"battery_cabin",type:"battery",label:fe,instanceIndex:0,x:a+b.benchX-.14,y:.908,z:c+b.benchZ+.38,rotY:0}),wt.forEach((k,X)=>{const H=It.LANDMARKS[k],ft=.55+X*.9,Ct=H.x+Math.cos(ft)*2.95,Tt=H.z+Math.sin(ft)*2.95;ue(Rt,st,{id:`whetstone_${X}`,type:"whetstone",label:De,instanceIndex:X+1,x:Ct,y:pn(Ct,Tt)+.1,z:Tt,rotY:X*.5})}),Lt.forEach((k,X)=>{const H=It.LANDMARKS[k],ft=-1.15+X*1.05,Ct=H.x+Math.cos(ft)*3.15,Tt=H.z+Math.sin(ft)*3.15;ue(Bt,_t,{id:`battery_${X}`,type:"battery",label:fe,instanceIndex:X+1,x:Ct,y:pn(Ct,Tt)+.1,z:Tt,rotY:X*.7})}),h.add(Rt,Bt);const Fe=7,Pn=_e(.3,.4,.21,.02,5,77),Oi=k=>{const X=[];for(let H=0;H<=20;H++){const ft=H/20*Math.PI*2,Ct=Math.cos(ft),Tt=Math.sin(ft),Xt=1/Math.pow(Math.pow(Math.abs(Ct),5)+Math.pow(Math.abs(Tt),5),1/5);X.push(k?[Ct*Xt*.158,Tt*Xt*.208,.012,.007]:[.01,Ct*Xt*.208,Tt*Xt*.114,.007])}return be(X,{sides:5})},no=[];for(let k=0;k<=16;k++)no.push([Math.sin(k*.9)*.012,.2+k/16*Fe,Math.cos(k*1.3)*.01,.0065]);const Kn=xt([dt(Pn,12169378),dt(Oi(!0),5904144),dt(Oi(!1),5904144),dt(be(no,{sides:5}),5904144)]),io=Cn("rock",{triplanar:1.5,normal:1.3,vertexColors:!0}),xn=new So(Kn,io,It.LANDMARKS.length);xn.frustumCulled=!1,It.LANDMARKS.forEach((k,X)=>{const H=pn(k.x,k.z);ut(xn,X,k.x,H+1.6,k.z);const ft={id:k.id,type:"shard",label:"Arrancar o pedaço",shardName:k.name,landmarkIndex:X,x:k.x,y:H+1.85,z:k.z,baseY:H+1.85,collected:!1,mesh:new Le};A.push(ft),j.push(ft)}),h.add(xn);const kn={x:l,z:u,mesh:E.mesh,isOpen:!1};function Vi(k,X){_.length=0,_.push(...y);for(let H=0;H<k;H++)_.push({type:"cylinder",x:K[H].x,z:K[H].z,r:K[H].colR});for(let H=0;H<At.length*X;H++)_.push({type:"cylinder",x:At[H].x,z:At[H].z,r:.1});for(const H of rt)H.colR>.3&&_.push({type:"cylinder",x:H.x,z:H.z,r:H.colR*.9})}function oo(k){const X=typeof k=="string"?It.QUALITY_PRESETS[k]||It.QUALITY_PRESETS.high:k||It.QUALITY_PRESETS.high,H=Math.min(X.treeCount,K.length);bt.setLimit(H,X.groundCover??1),Ot.setQuality(X.groundCover??1),Vi(H,X.groundCover??1)}oo(e);let Jn=0,En=0,Ln=0;function ai(k,X){lt.compose(Dt.set(0,-100,0),zt.identity(),yt),k.setMatrixAt(X,lt),k.instanceMatrix.needsUpdate=!0}function Po(k,X){return Math.abs(k-a)<3.4&&X>c-2.9&&X<c+2.9}function bs(k,X){const H=A.find(ft=>ft.id===k);if(!H)return{ok:!1,message:"",tone:"muted",kind:"none"};if(H.type==="lore")return w.has(H.id)||(w.add(H.id),X&&X.stats&&(X.stats.notesRead=(X.stats.notesRead||0)+1)),X&&X.progression&&(X.progression.activeLore={title:H.loreTitle,body:H.loreBody,poster:H.poster,aside:H.aside}),t?.emit?.("lore:open",{id:H.id,title:H.loreTitle,body:H.loreBody}),{ok:!0,message:H.loreTitle,tone:"lore",kind:"lore"};if(H.collected)return{ok:!1,message:"",tone:"muted",kind:H.type};if(H.type==="flashlight")return H.collected=!0,H.mesh.visible=!1,X&&X.inventory&&(X.inventory.hasFlashlight=!0,X.inventory.flashlightOn=!0,X.inventory.battery=It.FLASHLIGHT_MAX_BATTERY),t?.emit?.("item:pickup",{id:H.id,type:H.type,label:H.label}),{ok:!0,message:"Lanterna Tática equipada [F]",tone:"info",kind:"flashlight"};if(H.type==="weapon")return H.collected=!0,H.mesh.visible=!1,X&&X.inventory&&(X.inventory.hasWeapon=!0,X.inventory.weaponDurability=It.WEAPON_MAX_DURABILITY,X.inventory.maxDurability=It.WEAPON_MAX_DURABILITY),t?.emit?.("item:pickup",{id:H.id,type:H.type,label:H.label}),{ok:!0,message:`Facão Enferrujado equipado [LMB] (${It.WEAPON_MAX_DURABILITY} usos)`,tone:"info",kind:"weapon"};if(H.type==="whetstone"){const ft=X&&X.inventory&&X.inventory.maxDurability||It.WEAPON_MAX_DURABILITY;return X&&X.inventory&&X.inventory.hasWeapon&&X.inventory.weaponDurability>=ft?{ok:!1,message:"Seu facão já está com durabilidade máxima.",tone:"muted",kind:"whetstone"}:(H.collected=!0,H.mesh.visible=!1,ai(Rt,H.instanceIndex),X&&X.inventory&&(X.inventory.hasWeapon=!0,X.inventory.maxDurability=ft,X.inventory.weaponDurability=ft),t?.emit?.("item:pickup",{id:H.id,type:H.type,label:H.label}),{ok:!0,message:`Facão afiado e restaurado (+${ft} Durabilidade).`,tone:"good",kind:"whetstone"})}if(H.type==="battery"){const ft=It.FLASHLIGHT_MAX_BATTERY;return X&&X.inventory&&X.inventory.hasFlashlight&&X.inventory.battery>=ft?{ok:!1,message:"A bateria da lanterna já está cheia.",tone:"muted",kind:"battery"}:(H.collected=!0,H.mesh.visible=!1,ai(Bt,H.instanceIndex),X&&X.inventory&&(X.inventory.battery=Math.min(ft,(X.inventory.battery||0)+50)),t?.emit?.("item:pickup",{id:H.id,type:H.type,label:H.label}),{ok:!0,message:"Bateria recarregada (+50%).",tone:"good",kind:"battery"})}if(H.type==="shard"){H.collected=!0,H.mesh.visible=!1,ai(xn,H.landmarkIndex),E.setLit(H.landmarkIndex,!0);let ft=0;if(X&&X.progression){X.progression.collectedShardIds.includes(H.id)||X.progression.collectedShardIds.push(H.id),ft=Math.min(It.TOTAL_SHARDS,X.progression.shardsCollected+1),X.progression.shardsCollected=ft;const Ct=sl(ft);X.progression.voidCorruption=Ct.corruption,Ct.index!==X.progression.voidPhaseIndex&&(X.progression.voidPhaseIndex=Ct.index,X.progression.voidPhaseName=Ct.name,Ln=Ct.index,t?.emit?.("void:phase",{index:Ct.index,name:Ct.name,corruption:Ct.corruption,shardsCollected:ft}))}else{ft=j.filter(Tt=>Tt.collected).length;const Ct=sl(ft);Ct.index!==Ln&&(Ln=Ct.index,t?.emit?.("void:phase",{index:Ct.index,name:Ct.name,corruption:Ct.corruption,shardsCollected:ft}))}return t?.emit?.("item:pickup",{id:H.id,type:"shard",label:H.label,shardName:H.shardName,shardsCollected:ft}),ft>=It.TOTAL_SHARDS?(kn.isOpen=!0,X&&X.progression&&(X.progression.portalOpen=!0),t?.emit?.("portal:opened",{x:kn.x,z:kn.z}),{ok:!0,message:"Todos os fragmentos reunidos! O Portal do Vazio se abriu ao norte!",tone:"void",kind:"shard"}):{ok:!0,message:`Fragmento coletado: ${H.shardName} (${ft}/${It.TOTAL_SHARDS})`,tone:"shard",kind:"shard"}}return{ok:!1,message:"",tone:"muted",kind:H.type}}function I(k,X){let H=null,ft=1/0;for(let Ct=0;Ct<j.length;Ct++){const Tt=j[Ct];if(Tt.collected)continue;const Xt=Tt.x-k,ae=Tt.z-X,ie=Xt*Xt+ae*ae;ie<ft&&(ft=ie,H=Tt)}return H?{id:H.id,name:H.shardName,x:H.x,z:H.z,dist:Math.sqrt(ft)}:{id:"portal",name:"Portal do Vazio",x:l,z:u,dist:Math.hypot(l-k,u-X),isPortal:!0}}function it(){for(const k of A)k.collected=!1,k.mesh&&(k.mesh.visible=!0);w.clear();for(const k of st)ut(Rt,k.instanceIndex,k.x,k.y,k.z,k.rotY);for(const k of _t)ut(Bt,k.instanceIndex,k.x,k.y,k.z,k.rotY);for(const k of j)ut(xn,k.landmarkIndex,k.x,k.baseY,k.z);for(const k of[Rt,Bt,xn])k.instanceMatrix.needsUpdate=!0;for(let k=0;k<It.TOTAL_SHARDS;k++)E.setLit(k,!1);kn.isOpen=!1,En=0,Jn=0,Ln=0}const mt=new Zt(10466480),vt=new Zt(13886170),ot=new rn;function kt(k,X,H,ft){const Ct=Math.min(Math.max(k||0,0),.1),Tt=X||0,Xt=H&&H.progression,ae=Xt?Ki(Xt.voidCorruption>0?Xt.voidCorruption:(Xt.shardsCollected||0)/It.TOTAL_SHARDS,0,1):0;Jn=oi(Jn,ae,1-Math.exp(-Ct*1.4));const ie=Jn,Ve=Be(.18,.52,ie),xe=Be(.48,.85,ie),Kt=Be(.8,1,ie);Ne.uTime.value=Tt,Ne.uCorruption.value=ie,Ne.uWind.value=1+xe*1.2,i.fog.color.copy(f.fog[0]).lerp(f.fog[1],Ve).lerp(f.fog[2],xe).lerp(f.fog[3],Kt),i.fog.density=d*(1+Ve*.12+xe*.1),p.color.copy(f.moon[0]).lerp(f.moon[1],Ve).lerp(f.moon[2],xe),p.intensity=v*(1-Ve*.12),g.color.copy(f.sky[0]).lerp(f.sky[1],Be(.28,.9,ie)),g.groundColor.copy(f.ground[0]).lerp(f.ground[1],Be(.32,.92,ie)),ft&&(Ne.uViewer.value.copy(ft),bt.update(ft.x,ft.z),nt.update(ft.x,ft.z),L.update(ft.x,ft.z)),O.update(Ct,Tt,ft);for(let pe=0;pe<j.length;pe++){const an=j[pe];if(an.collected)continue;const xi=Math.sin(Tt*.83+pe*1.9)*.012,ln=Math.cos(Tt*.71+pe*2.7)*.012;zt.setFromEuler(ot.set(xi,pe*1.3+Math.sin(Tt*.21+pe)*.9,ln)),lt.compose(Dt.set(an.x+ln*Fe,an.baseY-.25,an.z-xi*Fe),zt,$),xn.setMatrixAt(an.landmarkIndex,lt)}xn.instanceMatrix.needsUpdate=!0,xn.visible=!(Xt&&Xt.shardsCollected>=It.TOTAL_SHARDS);const qn=kn.isOpen||Xt&&Xt.portalOpen?1:0;qn&&(kn.isOpen=!0),En=oi(En,qn,1-Math.exp(-Ct*1.8)),E.uniforms.uOpen.value=En,E.mesh.visible=En>.004,E.light.color.copy(mt).lerp(vt,En),E.light.intensity=.4+ie*1.5+En*34,Z.update(Tt,Be(.46,.78,ie))}return{getHeightAt:pn,colliders:_,interactables:A,consumeInteractable:bs,getNearestUncollectedShard:I,isInsideCabin:Po,portal:kn,setQuality:oo,reset:it,update:kt,lights:{moon:p,pool:O.lights},emitters:O.emitters,poster:P,registerSpotShadow:N,afterRender:()=>{F.visible=!1}}}function x_(){const i=new Pl;i.moveTo(-.13,-.02),i.lineTo(.3,-.036),i.quadraticCurveTo(.44,-.038,.47,.03),i.lineTo(.3,.026),i.lineTo(-.13,.02);const t=new ca(i,{depth:.003,bevelEnabled:!0,bevelThickness:.0015,bevelSize:.0015,bevelSegments:1});t.rotateX(-Math.PI/2);const e=ge(new nr(.017,.11,4,12),-.2,.003,0,0,0,Math.PI/2,1,1,1),n=[-.24,-.2,-.16].map(o=>dt(ge(new bn(.018,.003,6,14),o,.003,0,0,Math.PI/2,0),6969932));return Fi([dt(t,16777215),dt(e,4863270),...n])}const __=(i,t,e)=>{let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function Qt(i,t,e){const n=Math.floor(i),o=Math.floor(t),s=Math.floor(e);let r=i-n,a=t-o,c=e-s;r=r*r*(3-2*r),a=a*a*(3-2*a),c=c*c*(3-2*c);let l=0;for(let u=0;u<8;u++){const h=u&1,f=u>>1&1,d=u>>2;l+=__(n+h,o+f,s+d)*(h?r:1-r)*(f?a:1-a)*(d?c:1-c)}return l*2-1}const oe=(i,t,e)=>i+(t-i)*e,Yt=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},ze=(i,t,e)=>[oe(i[0],t[0],e),oe(i[1],t[1],e),oe(i[2],t[2],e)];function Ss(i){const t=Object.keys(i),e={};t.forEach((o,s)=>e[o]=s);const n=()=>{const o={};return{bones:t.map(r=>{const[a,c,l,u]=i[r],h=new Sh;if(h.name=r,u){const f=i[u];h.position.set(a-f[0],c-f[1],l-f[2]),o[u].add(h)}else h.position.set(a,c,l);return h.userData.rest=h.position.clone(),o[r]=h,h}),by:o}};return{names:t,index:e,defs:i,count:t.length,instantiate:n}}function eo(i){const t=[];function e(o,s,r){const a=o.attributes.position,c=o.attributes.normal,l=a.count,u=new Float32Array(l*3),h=new Float32Array(l*4);let f=o.attributes.skinIndex?.array,d=o.attributes.skinWeight?.array;(!f||r)&&(f=new Uint16Array(l*4),d=new Float32Array(l*4));for(let v=0;v<l;v++){const p=a.getX(v),m=a.getY(v),_=a.getZ(v),y=s(p,m,_,c.getX(v),c.getY(v),c.getZ(v));if(u.set([y[0],y[1],y[2]],v*3),h.set([y[3]??0,y[4]??1,y[5]??1,y[6]??0],v*4),r){const x=r(p,m,_);let T=0;for(let b=0;b<Math.min(4,x.length);b++)T+=x[b][1];for(let b=0;b<Math.min(4,x.length);b++)f[v*4+b]=i.index[x[b][0]],d[v*4+b]=x[b][1]/(T||1)}}const g=o.index?o.index.array:Uint32Array.from({length:l},(v,p)=>p);return t.push({pos:a.array,nor:c.array,col:u,surf:h,si:f,sw:d,idx:g,count:l}),n}const n={flesh(o,s,r,a,c,{detail:l=null,soft:u=.09}={}){const h=o.map(f=>({...f,bone:i.index[f.bone]??0}));return e(Fl(h,s,r,a,{detail:l,bones:i.count,soft:u}),c)},part(o,s,r){return e(o,typeof r=="function"?r:()=>r,typeof s=="function"?s:()=>[[s,1]])},build(){let o=0,s=0;for(const h of t)o+=h.count,s+=h.idx.length;const r=(h,f,d)=>{const g=new h(o*d);let v=0;for(const p of t)g.set(p[f],v),v+=p.count*d;return g},a=new Ee;a.setAttribute("position",new ne(r(Float32Array,"pos",3),3)),a.setAttribute("normal",new ne(r(Float32Array,"nor",3),3)),a.setAttribute("color",new ne(r(Float32Array,"col",3),3)),a.setAttribute("aSurf",new ne(r(Float32Array,"surf",4),4)),a.setAttribute("skinIndex",new ne(r(Uint16Array,"si",4),4)),a.setAttribute("skinWeight",new ne(r(Float32Array,"sw",4),4));const c=new Uint32Array(s);let l=0,u=0;for(const h of t){for(let f=0;f<h.idx.length;f++)c[l++]=h.idx[f]+u;u+=h.count}return a.setIndex(new ne(c,1)),a.computeBoundingSphere(),a}};return n}function Oh(i,t){const e=t.map(n=>i.defs[n]);return(n,o,s)=>{let r=1e9,a=0,c=0;for(let l=0;l<e.length-1;l++){const u=e[l],h=e[l+1],f=[h[0]-u[0],h[1]-u[1],h[2]-u[2]],d=Math.min(1,Math.max(0,((n-u[0])*f[0]+(o-u[1])*f[1]+(s-u[2])*f[2])/(f[0]**2+f[1]**2+f[2]**2))),g=Math.hypot(n-u[0]-f[0]*d,o-u[1]-f[1]*d,s-u[2]-f[2]*d);g<r-1e-6&&(r=g,a=l,c=d)}return c<.5&&a>0?[[t[a],.5+c],[t[a-1],.5-c]]:c>=.5?[[t[a],1.5-c],[t[Math.min(a+1,t.length-1)],c-.5+1e-4]]:[[t[a],1]]}}function Su(i,{folds:t=9,depth:e=.05,tear:n=.25,seed:o=1,open:s=0,seg:r=72,rows:a=26,thick:c=0}={}){const l=[],u=[],h=d=>{const g=d*(i.length-1),v=Math.min(i.length-2,Math.floor(g)),p=g-v;return i[v].map((m,_)=>oe(m,i[v+1][_],p))};for(let d=0;d<=a;d++){const g=d/a,[v,p,m,_=0]=h(g);for(let y=0;y<=r;y++){const x=y/r,T=s/2+x*(Math.PI*2-s),b=Math.sin(T),R=Math.cos(T),E=Qt(b*2.2+o*7,g*1.6,R*2.2),M=1+(Math.sin(T*t+E*2.6+o)*.6+Math.sin(T*t*2.3+E*4+o*2)*.3)*e*Yt(0,.5,g)/Math.max(p,.05),C=Math.max(0,Qt(b*5.5+o,3.3,R*5.5)*.6+Qt(b*14+o,9.1,R*14)*.4+.25);if(l.push(b*(p+c)*M,v+C*n*Yt(.55,1,g),_+R*(m+c)*M),d<a&&y<r){const O=d*(r+1)+y;u.push(O,O+r+1,O+1,O+1,O+r+1,O+r+2)}}}const f=new Ee;return f.setAttribute("position",new re(l,3)),f.setIndex(u),f.computeVertexNormals(),f}function cl(i,{triplanar:t=1.6,normal:e=1,metalness:n=0,wear:o=!1}={}){const s={uReveal:{value:0},uHit:{value:0},uWind2:{value:0},uGlow:{value:1},uGlowTint:{value:new Zt(1,1,1)},uTime:Ne.uTime,uWear:{value:0},uFill:{value:new Zt(0,0,0)}},r=Cn(i,{triplanar:t,normal:e,metalness:n,vertexColors:!0,side:Ze,extend:{key:o?"creature-wear":"creature",apply(a){Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aSurf; varying vec4 vSurf; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            vSurf = aSurf;
            transformed += normal * aSurf.w * 0.09 * sin(uTime * 2.1 + position.y * 4.0 + position.x * 5.0);
            transformed.xz += aSurf.w * 0.06 * vec2(sin(uTime * 1.3 + position.z * 3.0), cos(uTime * 1.7 + position.x * 3.0));`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
            varying vec4 vSurf; uniform float uReveal; uniform float uHit; uniform float uWind2; uniform float uGlow; uniform vec3 uGlowTint; uniform vec3 uFill;`).replace("diffuseColor.rgb *= triCol.rgb;",`{
              // Stained, thin skin: pores from the texture, bruising and dirt pooled in large blotches
              vec3 bp = vTriPos * 1.7;
              float blot = sin(bp.x * 3.1 + sin(bp.y * 2.3) * 1.7) * sin(bp.y * 2.7 + sin(bp.z * 3.3) * 1.9) * sin(bp.z * 2.9 + bp.x * 1.3);
              float grime = smoothstep(-0.25, 0.55, blot + (triCol.g - 0.4) * 1.2);
              diffuseColor.rgb *= mix(vec3(1.0), triCol.rgb * triCol.rgb * 4.2, vSurf.z);
              diffuseColor.rgb *= 0.62 * mix(vec3(1.0), vec3(0.50, 0.40, 0.33), grime * (0.35 + 0.65 * vSurf.z));
            }`).replace("float roughnessFactor = roughness * triCol.a;","float roughnessFactor = clamp(mix(1.0, triCol.a, vSurf.z) * vSurf.y, 0.08, 1.0);").replace("normal = normalize(normal + v * min(1.0, 1.6 / max(length(v), 1e-4)) *","normal = normalize(normal + vSurf.z * v * min(1.0, 1.6 / max(length(v), 1e-4)) *").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
            {
              float fr = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 2.2);
              totalEmissiveRadiance += vColor.rgb * uGlowTint * vSurf.x * uGlow;
              totalEmissiveRadiance += diffuseColor.rgb * uFill * (0.55 + 0.45 * normal.y + 0.25 * normal.x);
              // Cold sky rim keeps silhouettes readable at night
              totalEmissiveRadiance += vec3(0.012, 0.022, 0.040) * fr;
              totalEmissiveRadiance += vec3(0.62, 0.55, 0.42) * uReveal * (fr * 0.55 + 0.03);
              totalEmissiveRadiance += vec3(1.6, 0.30, 0.05) * uWind2 * fr * 0.6;
              totalEmissiveRadiance += vec3(1.0, 0.75, 0.5) * uHit * (0.10 + fr * 0.6);
            }`),o&&(a.fragmentShader=M_(a.fragmentShader,t))}}});return r.userData.u=s,r}function M_(i,t){return i.replace("#include <common>",`#include <common>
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
    }`)}const Pt=(i,t)=>i*t,y_=Te.lerp,pa=(i,t)=>({...i,bone:t}),ce=(i,t,e,n,o,s=.05)=>pa(Ke.cone(t,e,n,o,0,s),i),de=(i,t,e,n=.05,o=0)=>pa(Ke.ellipsoid(t,e,0,n,!1,o),i),yn=(i,t,e=.03,n=0)=>pa(Ke.ellipsoid(i,t,0,e,!0,n),"root"),ll=(i,t,e)=>be([[...i,e],[(i[0]+t[0])/2,(i[1]+t[1])/2,(i[2]+t[2])/2,e*.62],[...t,8e-4]],{sides:6,cap:!1}),On=(i,t=7)=>be(i,{sides:t,cap:!0,smooth:2});function ir(i){const t={};for(const[e,n,o,s,r]of i)for(const a of[-1,1]){const c=a<0?"L":"R";t[e+c]=[n*a,o,s,r.endsWith("*")?r.slice(0,-1)+c:r]}return t}const Vh=[[[-.1,2.62,-.1],[-.36,2.98,-.34],[-.74,3.22,-.38],[-1.1,3.1,-.22],[-1.36,2.72,-.04],[-1.44,2.26,.1]],[[.1,2.62,-.1],[.34,3.02,-.36],[.66,3.38,-.44],[1.06,3.46,-.3],[1.4,3.18,-.1],[1.58,2.76,.06]],[[-.12,2.4,-.12],[-.46,2.52,-.42],[-.9,2.46,-.52],[-1.24,2.14,-.42],[-1.4,1.68,-.24],[-1.36,1.22,-.1]],[[.12,2.4,-.12],[.44,2.46,-.44],[.84,2.34,-.58],[1.18,1.98,-.5],[1.32,1.5,-.3],[1.24,1.06,-.16]]];function S_(){const i={root:[0,0,0,null],hips:[0,1.76,0,"root"],spine:[0,2.08,0,"hips"],chest:[0,2.42,0,"spine"],neck:[0,2.78,0,"chest"],head:[0,2.98,.01,"neck"],...ir([["arm",.255,2.68,0,"chest"],["fore",.325,1.96,-.03,"arm*"],["hand",.345,1.22,.05,"fore*"],["thigh",.105,1.72,0,"hips"],["shin",.125,.92,.02,"thigh*"],["foot",.13,.1,-.02,"shin*"]])};return Vh.forEach((t,e)=>t.slice(0,5).forEach((n,o)=>i[`t${e}_${o}`]=[...n,o?`t${e}_${o-1}`:"chest"])),Ss(i)}function w_(i){const t=eo(i),e=[de("chest",[0,2.48,0],[.19,.3,.118],.05),ce("chest",[-.235,2.665,-.005],[.235,2.665,-.005],.07,.07,.12),ce("spine",[0,2.3,0],[0,1.98,0],.128,.118,.1),ce("hips",[0,1.98,0],[0,1.6,0],.125,.168,.08),de("hips",[0,1.55,0],[.185,.1,.135],.05)];for(const a of[-1,1]){const c=a<0?"L":"R";e.push(ce(`arm${c}`,[Pt(a,.262),2.66,0],[Pt(a,.325),1.96,-.03],.066,.05,.05),ce(`fore${c}`,[Pt(a,.325),1.96,-.03],[Pt(a,.345),1.3,.04],.05,.043,.03),ce(`thigh${c}`,[Pt(a,.098),1.66,0],[Pt(a,.125),.92,.02],.088,.06,.03),ce(`shin${c}`,[Pt(a,.125),.92,.02],[Pt(a,.13),.13,-.02],.06,.056,.03),de(`foot${c}`,[Pt(a,.135),.055,.075],[.052,.05,.165],.03))}t.flesh(e,[-.5,-.02,-.3],[.5,2.84,.34],.0205,(a,c,l,u,h,f)=>{const d=Qt(a*5,c*4,l*5)*.3+1;if(c<.105&&l>-.1)return[.01,.01,.011,0,.28,.1];const g=l>.03&&c>1.5&&c<2.27&&Math.abs(a-.012)<.012?.4:1,v=l>.05&&Math.hypot(a-.035,c-2.18)<.02?3:1,p=.021*d*g*v;return[p,p*1.02,p*1.12,0,.85,1]},{detail:(a,c,l)=>{const u=Math.exp(-(((c-1.96)/.17)**2))*Yt(.24,.29,Math.abs(a)),h=Math.exp(-(((c-.9)/.22)**2))*(c<1.3?1:0);return Math.sin(c*46+Qt(a*9,c*5,l*9)*5)*.0055*(u+h*.8+.12)+Qt(a*7,c*5,l*7)*.006}});const n=(a,c)=>{let l=.3;for(let u=0;u<40;u++){const h=Hr(e,a,c,l);if(h<.002)break;if(l-=h*.8,l<-.02)return-.02}return l},o=(a,c,l,u,h=8,f=16)=>{const d=[],g=[];for(let p=0;p<=f;p++){const m=oe(c,l,p/f),[_,y]=a(m);for(let x=0;x<=h;x++){const T=oe(_,y,x/h);if(d.push(T,m,n(T,m)+u),p<f&&x<h){const b=p*(h+1)+x;g.push(b,b+1,b+h+1,b+1,b+h+2,b+h+1)}}}const v=new Ee;return v.setAttribute("position",new re(d,3)),v.setIndex(g),v.computeVertexNormals(),v},s=a=>(a-2.27)*.17;t.part(o(a=>[-s(a),s(a)],2.27,2.785,.012),"chest",(a,c)=>{const l=.4+Qt(a*20,c*9,1)*.05;return[l,l*.98,l*.93,0,.8,.25]}),t.part(o(a=>a>2.7?[-.022,.022]:[-.014-(2.7-a)*.035,.014+(2.7-a)*.035],2.285,2.78,.019,4,14),"chest",[.06,.004,.006,0,.45,.4]);for(const a of[-1,1])t.part(o(c=>{const l=[Pt(a,s(c)),Pt(a,s(c)+.012+Math.max(0,c-2.27)*.16*(c>2.62?1-(c-2.62)*3.2:1))];return a>0?l:[l[1],l[0]]},2.265,2.755,.02,5,16),"chest",(c,l)=>{const u=.03+Qt(c*20,l*9,1)*.004;return[u,u,u*1.1,0,.42,.5]});t.flesh([ce("neck",[0,2.72,-.02],[0,3.02,-.022],.056,.043,.03),de("head",[0,3.2,-.006],[.112,.15,.132],.04),de("head",[0,3.085,.036],[.07,.105,.078],.09),yn([-.045,3.185,.134],[.03,.024,.024],.07),yn([.045,3.185,.134],[.03,.024,.024],.07),de("head",[0,3.145,.11],[.012,.04,.018],.05),yn([0,3.062,.128],[.04,.006,.013],.035),yn([-.09,3.09,.055],[.02,.05,.04],.06),yn([.09,3.09,.055],[.02,.05,.04],.06)],[-.17,2.72,-.18],[.17,3.42,.18],.0125,(a,c,l)=>{const u=Math.abs(Qt(a*17,c*13,l*17)),h=Yt(.07,0,u)*.22*Yt(3.12,3.3,c),f=Math.exp(-(((Math.abs(a)-.045)/.03)**2)-((c-3.185)/.026)**2)*Yt(.05,.1,l),d=Math.exp(-((a/.04)**2)-((c-3.062)/.01)**2)*Yt(.05,.09,l),g=(.5+Qt(a*8,c*8,l*8)*.06)*(1-h)*(1-f*.62)*(1-d*.45)*oe(.62,1,Yt(2.78,2.98,c));return[g,g*.965,g*.89,.012,.46,0]},{soft:.05}),t.part(ge(be([[-.066,2.8,.01,.016],[0,2.775,.07,.018],[.066,2.8,.01,.016],[0,2.835,-.066,.016],[-.066,2.8,.01,.016]],{sides:6}),0,0,0),"chest",[.46,.45,.42,0,.8,0]);const r=(a,c)=>{const l=oe(.2,.52,Yt(.8,1.22,c));return[l,l*.95,l*.87,0,.5,0]};for(const a of[-1,1]){const c=a<0?"L":"R";t.part(ge(new Me(.049,.05,.05,14),Pt(a,.345),1.285,.042),`fore${c}`,[.42,.41,.39,0,.8,0]),t.part(On([[Pt(a,.345),1.3,.042,.027],[Pt(a,.347),1.21,.055,.031],[Pt(a,.349),1.13,.066,.034],[Pt(a,.349),1.09,.07,.02]],10),`hand${c}`,r);for(let l=0;l<5;l++){const u=l===4,h=u?.105:.032+l*.024,f=u?.2:[.3,.36,.38,.33][l],d=u?1.18:1.115,g=Pt(a,.349),v=(l-1.5)*.02;t.part(On([[g,d,h,.013],[g+Pt(a,.012),d-f*.38,h+v*.7+(u?.05:0),.0105],[g+Pt(a,.004),d-f*.72,h+v+(u?.055:.01),.0085],[g-Pt(a,.02),d-f,h+v+.03,.002]]),`hand${c}`,r)}}return Vh.forEach((a,c)=>{const l=be(a.map((u,h)=>[...u,.046*(1-h/5*.93)+.002]),{sides:8,cap:!0,smooth:5});t.part(l,Oh(i,[0,1,2,3,4].map(u=>`t${c}_${u}`)),(u,h,f)=>{const d=.012+Math.max(0,Qt(u*12,h*12,f*12))*.015;return[d*1.25,d,d*1.1,0,.24,.15]})}),t.build()}function b_(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED"||n==="FLEEING",c=Math.min(1.3,o*.32),l=e*(s?4.6:2.3);i.hips.position.y=i.hips.userData.rest.y+Math.sin(l*2)*.03*c,i.spine.rotation.set(r?.22:a?-.24:s?.16:.03,0,Math.sin(l)*.02),i.chest.rotation.set(r?.12:.02+Math.sin(e*1.1)*.012,0,0);const u=Math.sin(e*.7)>.86?Math.sin(e*34)*.1:0;i.neck.rotation.set(a?-.35:r?-.22:.02,Math.sin(e*.45)*.14,Math.sin(e*.31)*.12),i.head.rotation.set(s?-.12:.05,Math.sin(e*.9)*.08,Math.sin(e*.55)*.2+u);for(const d of[-1,1]){const g=d<0?"L":"R",v=Math.sin(l+(d<0?0:Math.PI));i[`thigh${g}`].rotation.set(-v*.4*c,0,0),i[`shin${g}`].rotation.set(Math.max(0,Math.sin(l+(d<0?0:Math.PI)+1.9))*.75*c,0,0),i[`foot${g}`].rotation.set(v*.12*c,0,0),r?(i[`arm${g}`].rotation.set(-1.55+Math.sin(e*13+d)*.05,0,d*.42),i[`fore${g}`].rotation.set(-.45,0,-d*.3),i[`hand${g}`].rotation.set(-.55+Math.sin(e*17+d)*.12,0,0)):a?(i[`arm${g}`].rotation.set(-.5,0,d*.75),i[`fore${g}`].rotation.set(-.9,0,0),i[`hand${g}`].rotation.set(.3,0,0)):(i[`arm${g}`].rotation.set((s?-.75:0)+v*.22*c,0,d*(s?.16:.03)),i[`fore${g}`].rotation.set((s?-.55:-.1)+v*.1*c,0,0),i[`hand${g}`].rotation.set(-.06+Math.sin(e*1.3+d)*.05,0,0))}const h=r?.34:s?.27:a?.36:.14,f=r?5.5:s?3.4:a?6.5:1.15;for(let d=0;d<4;d++){const g=d%2?1:-1;for(let v=0;v<5;v++){const p=i[`t${d}_${v}`],m=e*f+d*1.7-v*.85;p.rotation.set(Math.sin(m)*h+(r?.14:0),Math.cos(m*.8)*h*.7-(r||s?g*.16:0),Math.sin(m*.63+1)*h)}}}function A_(){return Ss({root:[0,0,0,null],hips:[0,.86,-.46,"root"],spine:[0,1,-.18,"hips"],chest:[0,1.02,.12,"spine"],neck:[0,1,.36,"chest"],head:[0,.98,.54,"neck"],jaw:[0,.915,.6,"head"],...ir([["arm",.2,.98,.24,"chest"],["fore",.4,.66,0,"arm*"],["hand",.35,.115,.36,"fore*"],["thigh",.115,.84,-.46,"hips"],["shin",.28,.66,-.06,"thigh*"],["foot",.245,.13,-.46,"shin*"]])})}function E_(i){const t=eo(i),e=[de("chest",[0,.95,.12],[.165,.15,.215],.05,.1),de("chest",[0,.985,.26],[.15,.095,.105],.06),ce("spine",[0,.985,.02],[0,.93,-.32],.085,.062,.09),de("hips",[0,.855,-.45],[.118,.088,.105],.07),ce("neck",[0,.995,.3],[0,.99,.5],.058,.047,.06)],n=a=>a>.3?1.055:a>-.05?1.085-(a-.12)**2*.6:1.06-(-.05-a)*.3;for(let a=0;a<15;a++){const c=.46-a*.068;e.push(de(c>.3?"neck":c>0?"chest":c>-.32?"spine":"hips",[0,n(c)-.004,c],[.013,.027,.017],.028))}for(const a of[-1,1]){const c=a<0?"L":"R";e.push(de("chest",[Pt(a,.105),1.06,.12],[.05,.02,.095],.045),de(`arm${c}`,[Pt(a,.2),.985,.235],[.056,.055,.06],.05),ce(`arm${c}`,[Pt(a,.2),.98,.24],[Pt(a,.4),.66,0],.043,.028,.03),de(`fore${c}`,[Pt(a,.404),.662,-.008],[.034,.036,.036],.03),ce(`fore${c}`,[Pt(a,.4),.66,0],[Pt(a,.372),.4,.17],.036,.027,.03),ce(`fore${c}`,[Pt(a,.372),.4,.17],[Pt(a,.35),.125,.35],.027,.021,.03),de(`hand${c}`,[Pt(a,.348),.075,.395],[.044,.026,.056],.03),de(`thigh${c}`,[Pt(a,.125),.845,-.455],[.066,.066,.07],.05),ce(`thigh${c}`,[Pt(a,.125),.84,-.45],[Pt(a,.28),.66,-.06],.054,.034,.04),de(`shin${c}`,[Pt(a,.284),.665,-.045],[.038,.042,.038],.03),ce(`shin${c}`,[Pt(a,.28),.66,-.06],[Pt(a,.262),.38,-.28],.037,.028,.03),ce(`shin${c}`,[Pt(a,.262),.38,-.28],[Pt(a,.245),.12,-.47],.026,.021,.03),ce(`foot${c}`,[Pt(a,.245),.11,-.47],[Pt(a,.27),.045,-.3],.029,.023,.03))}const o=[.09,.06,.045],s=(a,c,l)=>{const u=Qt(a*9,c*9,l*9),h=Yt(.06,0,Math.abs(Qt(a*14+5,c*14,l*14)))*.35;let f=ze([.62,.6,.565],[.5,.44,.415],Yt(-.3,.5,u));f=ze(f,[.3,.2,.23],h),f=ze(f,o,Yt(.5,.08,c)*.8);const d=Math.abs(a)>.05&&l>-.1&&l<.28&&c<1.03?Yt(.2,-.9,Math.cos((l-c*.35)*118))*.45:0;return[...ze(f,[.17,.11,.105],d),0,.92,.85]};t.flesh(e,[-.5,0,-.62],[.5,1.16,.56],.0165,s,{soft:.07,detail:(a,c,l)=>{let u=Qt(a*16,c*16,l*16)*.0035;const h=Yt(.03,.09,Math.abs(a))*Yt(1.04,.98,c);return l>-.1&&l<.28&&Math.abs(a)<.19&&(u+=-Math.cos((l-c*.35)*118)*.0075*h),u}}),t.flesh([de("head",[0,1.025,.585],[.083,.088,.118],.03),de("head",[0,.985,.675],[.058,.06,.07],.05),ce("neck",[0,.99,.46],[0,1,.55],.05,.05,.04),ce("head",[-.068,.995,.655],[.068,.995,.655],.019,.019,.03),de("jaw",[0,.88,.66],[.05,.022,.07],.02,.36),ce("jaw",[-.056,.96,.585],[-.044,.885,.65],.015,.013,.02),ce("jaw",[.056,.96,.585],[.044,.885,.65],.015,.013,.02),yn([-.036,1.01,.735],[.026,.021,.04],.016),yn([.036,1.01,.735],[.026,.021,.04],.016),yn([0,.965,.745],[.011,.013,.02],.01),yn([0,.915,.69],[.042,.027,.075],.012)],[-.13,.81,.44],[.13,1.14,.8],.0098,(a,c,l)=>{const u=s(a,c,l),h=Math.exp(-(((Math.abs(a)-.036)/.027)**2)-((c-1.01)/.024)**2)*Yt(.66,.7,l),f=Math.exp(-((a/.046)**2)-((c-.915)/.04)**2)*Yt(.58,.66,l);return[...ze(ze([u[0],u[1],u[2]],[.035,.014,.014],Math.min(1,h*1.15)),[.07,.006,.006],Math.min(1,f*1.25)),0,f>.4?.35:.85,.7*(1-f)]},{soft:.03,detail:(a,c,l)=>Qt(a*30,c*30,l*30)*.0018});for(const a of[-1,1]){t.part(ge(new pi(.0088,10,8),Pt(a,.036),1.009,.715),"head",[1,.72,.36,5,.2,0]);for(let u=0;u<6;u++){const h=.12+u*.24,f=Pt(a,Math.sin(h)*.043),d=.668+Math.cos(h)*.058,g=.021+u*7%3*.006+(u===1?.012:0);t.part(ll([f,.945,d],[f*.92,.945-g,d+.004],.0052),"head",[.52,.44,.28,0,.35,0]),t.part(ll([f*.94,.888,d-.012],[f*.9,.888+g*.95,d-.004],.005),"jaw",[.5,.42,.27,0,.35,0])}const c=a<0?"L":"R",l=(u,h,f)=>{const d=Yt(.4,.56,f);return[oe(.15,.028,d),oe(.105,.022,d),oe(.085,.02,d),0,oe(.8,.28,d),0]};for(let u=0;u<4;u++){const h=(u-1.5)*.026,f=Pt(a,.348)+h,d=[.21,.26,.255,.2][u];t.part(On([[f,.078,.415,.0135],[f+h*.55,.108,.415+d*.36,.0115],[f+h*.9,.07,.415+d*.7,.0088],[f+h*1.1,.006,.415+d*1.12,.0015]]),`hand${c}`,l),t.part(On([[Pt(a,.268)+h*.7,.045,-.31,.0125],[Pt(a,.275)+h*1.1,.05,-.235,.01],[Pt(a,.28)+h*1.3,.008,-.165,.002]]),`foot${c}`,[.085,.058,.045,0,.7,0])}t.part(On([[Pt(a,.318),.085,.375,.012],[Pt(a,.268),.075,.425,.009],[Pt(a,.246),.012,.485,.0015]]),`hand${c}`,l)}return t.build()}function T_(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",c=Math.min(1.35,o*.36),l=e*(s?10.5:4.4),u=i.hips,h=Math.sin(e*2.6)*.02;if(r)u.position.y=u.userData.rest.y-.02,u.rotation.set(-.62,0,0),i.spine.rotation.set(-.3,0,0),i.chest.rotation.set(-.12,0,Math.sin(e*20)*.03),i.neck.rotation.set(.62,0,0),i.head.rotation.set(.42,Math.sin(e*23)*.1,Math.sin(e*17)*.12),i.jaw.rotation.x=.55;else{u.position.y=u.userData.rest.y+Math.abs(Math.sin(l))*.09*c-(a?.1:0),u.rotation.set(a?-.22:Math.sin(l)*.11*c,0,Math.sin(l*.5)*.05*c),i.spine.rotation.set(-Math.sin(l+.7)*.16*c+h,Math.sin(l*.5)*.08,0),i.chest.rotation.set(Math.sin(l+1.1)*.1*c+h,0,0),i.neck.rotation.set(a?-.5:-.08-Math.sin(l)*.08*c,Math.sin(e*1.4)*.22*(s?.2:1),0);const f=Math.sin(e*.9)>.8?Math.sin(e*41)*.12:0;i.head.rotation.set(-.06,Math.sin(e*1.1)*.12,Math.sin(e*.7)*.22+f),i.jaw.rotation.x=s?.3+Math.sin(e*9)*.1:.02+Math.max(0,Math.sin(e*1.9))*.14}for(const f of[-1,1]){const d=f<0?"L":"R",g=l+(f<0?0:s?.7:Math.PI);if(r)i[`arm${d}`].rotation.set(-.85+Math.sin(e*15+f)*.05,0,f*.75),i[`fore${d}`].rotation.set(-.85,0,f*.25),i[`hand${d}`].rotation.set(-.35,0,0),i[`thigh${d}`].rotation.set(.58,0,0),i[`shin${d}`].rotation.set(.02,0,0),i[`foot${d}`].rotation.set(.02,0,0);else{const v=Math.sin(g);i[`arm${d}`].rotation.set(-v*.55*c-(a?.5:0),0,a?f*.4:0),i[`fore${d}`].rotation.set(-Math.max(0,Math.cos(g))*.7*c,0,0),i[`hand${d}`].rotation.set(Math.max(0,Math.cos(g))*.6*c,0,0);const p=Math.sin(g+(s?2.4:Math.PI*.8));i[`thigh${d}`].rotation.set(-p*.5*c,0,0),i[`shin${d}`].rotation.set(Math.max(0,Math.cos(g+2.4))*.55*c,0,0),i[`foot${d}`].rotation.set(p*.25*c,0,0)}}t.uGlow.value=r?2.2:s?1.5:1,t.uGlowTint.value.setRGB(1,r?.35:s?.65:1,r?.2:1)}function C_(){return Ss({root:[0,0,0,null],hips:[0,3.68,0,"root"],spine:[0,4.25,.02,"hips"],chest:[0,4.95,0,"spine"],neck:[0,5.75,-.02,"chest"],head:[0,6.85,.05,"neck"],...ir([["arm",.56,5.52,0,"chest"],["fore",.76,3.92,-.1,"arm*"],["hand",.8,2.12,.14,"fore*"],["thigh",.24,3.62,0,"hips"],["shin",.33,1.92,.1,"thigh*"],["foot",.36,.2,-.06,"shin*"]])})}function R_(i,t,e){const n=[];for(let a=0;a<=16;a++){const c=a/16;n.push(new Nt(.075+(i-.075)*Math.pow(c,2.3)+(a===16?.012:0),c*t))}for(let a=16;a>=2;a--){const c=a/16;n.push(new Nt((.075+(i-.075)*Math.pow(c,2.3))*.93-.004,c*t-.004))}n.push(new Nt(0,.12*t));const s=new Co(n,30);s.rotateX(Math.PI/2);const r=s.attributes.position;for(let a=0;a<r.count;a++){const c=1+Qt(r.getX(a)*3+e,r.getY(a)*3,r.getZ(a)*3)*.05;r.setXY(a,r.getX(a)*c,r.getY(a)*c)}return s.computeVertexNormals(),s}function P_(i){const t=eo(i),e=[de("chest",[0,5.08,.02],[.44,.6,.3],.12),ce("chest",[-.5,5.52,-.02],[.5,5.52,-.02],.125,.125,.22),ce("spine",[0,4.6,-.03],[0,3.95,-.03],.15,.135,.22),de("hips",[0,3.72,0],[.3,.19,.19],.16),ce("neck",[0,5.6,-.02],[0,6.05,-.02],.155,.095,.2),ce("neck",[0,6.05,-.02],[0,6.95,.04],.09,.1,.06)];for(let r=0;r<12;r++){const a=5.62-r*.155;e.push(de(a>4.6?"chest":a>4?"spine":"hips",[0,a,a>4.55?-.27+Math.abs(a-5.05)*.1:-.17],[.04,.05,.065],.06))}for(const r of[-1,1]){const a=r<0?"L":"R";e.push(de(`arm${a}`,[Pt(r,.56),5.5,0],[.155,.165,.15],.1),ce(`arm${a}`,[Pt(r,.57),5.5,0],[Pt(r,.76),3.92,-.1],.105,.068,.06),de(`fore${a}`,[Pt(r,.76),3.92,-.11],[.092,.11,.095],.06),ce(`fore${a}`,[Pt(r,.76),3.92,-.1],[Pt(r,.775),3.2,0],.086,.07,.05),ce(`fore${a}`,[Pt(r,.775),3.2,0],[Pt(r,.8),2.14,.14],.066,.05,.05),de(`hand${a}`,[Pt(r,.805),1.96,.17],[.06,.17,.11],.06),ce(`thigh${a}`,[Pt(r,.22),3.62,0],[Pt(r,.33),1.92,.1],.14,.082,.1),de(`shin${a}`,[Pt(r,.33),1.93,.13],[.1,.125,.095],.06),ce(`shin${a}`,[Pt(r,.33),1.92,.1],[Pt(r,.345),1.2,0],.092,.08,.06),ce(`shin${a}`,[Pt(r,.345),1.2,0],[Pt(r,.36),.18,-.06],.074,.056,.06),ce(`foot${a}`,[Pt(r,.36),.12,-.1],[Pt(r,.385),.055,.4],.088,.062,.07))}const n=(r,a,c)=>{const l=Qt(r*2.4,a*2,c*2.4),u=Qt(r*14,a*1.8,c*14);let h=ze([.4,.255,.185],[.21,.12,.095],Yt(-.4,.4,l));return h=ze(h,[.075,.04,.034],Yt(.1,.55,u)*.8),h=ze(h,[.055,.04,.032],Yt(1.4,.1,a)*.7),[...h,0,.95,1]};t.flesh(e,[-1,-.02,-.42],[1,7,.5],.045,n,{soft:.22,detail:(r,a,c)=>{let l=Math.sin(Math.atan2(c,r)*7+Qt(r*2,a*.9,c*2)*5)*.01+Qt(r*5,a*3,c*5)*.014;return a>4.5&&a<5.42&&Math.abs(r)<.5&&(l+=-Math.cos((a-Math.abs(r)*.35)*48)*.024*Yt(.03,.14,Math.abs(r))*Yt(4.5,4.65,a)),l}});for(let r=0;r<5;r++){const a=r*1.27,c=[];for(let l=0;l<=9;l++){const u=l/9,h=a+u*(r%2?3.4:-2.8),f=oe(.2,.115,Yt(0,.35,u))+Math.sin(u*Math.PI*3+r)*.018;c.push([Math.cos(h)*f,5.55+u*1.28,-.02+u*.05+Math.sin(h)*f,.019])}t.part(be(c,{sides:6}),"neck",[.03,.026,.025,0,.5,.2])}const o=(r,a,c)=>{const l=Qt(r*5,a*5,c*5)+Qt(r*15,a*15,c*15)*.4;return[...ze([.215,.205,.175],[.15,.058,.026],Yt(-.25,.35,l)),0,oe(.55,.95,Yt(-.2,.4,l)),.25]};[{bell:.46,len:.98,m:new Jt().compose(new z(-.1,7.1,.1),new jn().setFromEuler(new rn(.1,-.42,.06)),new z(1,1,1))},{bell:.4,len:.9,m:new Jt().compose(new z(.12,6.78,.06),new jn().setFromEuler(new rn(-.06,.62,-.05)),new z(1,1,1))}].forEach(({bell:r,len:a,m:c},l)=>{const u=c.clone().invert(),h=new z;t.part(R_(r,a,l*9).applyMatrix4(c),"head",(f,d,g,v,p,m)=>{h.set(f,d,g).applyMatrix4(u);const _=new z(v,p,m).transformDirection(u);if(!(_.x*h.x+_.y*h.y<0||h.z<a*.14))return o(f,d,g);const x=Yt(a,a*.25,h.z);return[oe(.16,.24,x),oe(.045,.012,x),oe(.03,.008,x),x*.55,.32,.4]});for(let f=0;f<18;f++){const d=f/18*Math.PI*2+l,g=r*.9,v=.085+f*5%4*.022,p=ll([Math.cos(d)*g,Math.sin(d)*g,a-.035],[Math.cos(d)*(g-v),Math.sin(d)*(g-v),a+.02],.017);t.part(p.applyMatrix4(c),"head",[.5,.43,.29,0,.4,0])}t.part(ge(new bn(r*1.01,.018,7,34),0,0,a).applyMatrix4(c),"head",o)}),t.part(Fi([ge(new Me(.135,.15,.72,14),0,6.96,.03),ge(new Me(.165,.165,.05,14),0,6.66,.03),ge(new Me(.165,.165,.05,14),0,7.3,.03),ge(new Me(.01,.022,.62,6),.03,7.6,0,.05,0,-.1)]),"head",o);for(const r of[-1,1]){const a=r<0?"L":"R",c=(l,u)=>{const h=Yt(1.55,1.05,u);return[oe(.24,.035,h),oe(.14,.026,h),oe(.105,.022,h),0,oe(.9,.4,h),oe(.6,0,h)]};for(let l=0;l<4;l++){const u=.09+l*.06,h=[.8,.98,.95,.76][l],f=Pt(r,.805),d=(l-1.5)*.07;t.part(On([[f,1.9,u,.036],[f+Pt(r,.05),1.86-h*.38,u+d*.6+.03,.03],[f+Pt(r,.02),1.86-h*.7,u+d+.04,.024],[f-Pt(r,.07),1.86-h,u+d+.1,.003]]),`hand${a}`,c)}t.part(On([[Pt(r,.79),2.02,.24,.034],[Pt(r,.74),1.82,.4,.027],[Pt(r,.69),1.56,.45,.003]]),`hand${a}`,c);for(let l=0;l<3;l++){const u=(l-1)*.075;t.part(On([[Pt(r,.385)+u*.7,.07,.36,.045],[Pt(r,.395)+u*1.3,.09,.52,.036],[Pt(r,.4)+u*1.6,.012,.7,.004]]),`foot${a}`,[.055,.036,.03,0,.7,.3])}}return t.build()}function L_(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",c=Math.min(1.2,o*.34),l=e*(s?3.1:1.7);i.hips.position.y=i.hips.userData.rest.y+Math.sin(l*2)*.1*c-(r?.18:0),i.hips.rotation.set(0,Math.sin(l)*.06*c,0),i.spine.rotation.set(r?.32:a?-.2:s?.16:.08,0,Math.sin(l)*.04*c),i.chest.rotation.set(r?.26:.06+Math.sin(e*.9)*.015,Math.sin(l)*.05*c,0),i.neck.rotation.set(r?.1:-.08+Math.sin(e*.5)*.05,0,Math.sin(e*.37)*.07),r?i.head.rotation.set(.45+Math.sin(e*30)*.03,Math.sin(e*27)*.04,0):a?i.head.rotation.set(-.3,Math.sin(e*10)*.4,.3):i.head.rotation.set(s?.28:.1,Math.sin(e*(s?1.4:.42))*(s?.35:1.25),Math.sin(e*.61)*.14);for(const u of[-1,1]){const h=u<0?"L":"R",f=l+(u<0?0:Math.PI);i[`thigh${h}`].rotation.set(-Math.sin(f)*.46*c-(r?.22:0),0,0),i[`shin${h}`].rotation.set(Math.max(0,Math.sin(f+1.9))*.8*c+(r?.36:0),0,0),i[`foot${h}`].rotation.set(Math.sin(f)*.16*c-(r?.14:0),0,0),r?(i[`arm${h}`].rotation.set(-1.25,0,u*.42),i[`fore${h}`].rotation.set(-.55,0,-u*.22),i[`hand${h}`].rotation.set(-.35,0,0)):(i[`arm${h}`].rotation.set(Math.sin(f)*.3*c-(s?.3:.04)-(a?.4:0),0,u*(a?.5:.05)),i[`fore${h}`].rotation.set(-.16-Math.max(0,-Math.sin(f))*.25*c,0,0),i[`hand${h}`].rotation.set(-.1+Math.sin(e*.8+u)*.07,0,0))}t.uGlow.value=r?9:s?3+Math.sin(e*6)*1.2:.6}function I_(){return Ss({root:[0,0,0,null],hips:[0,.86,0,"root"],chest:[0,1.34,0,"hips"],neck:[0,1.58,.05,"chest"],head:[0,1.7,.11,"neck"],...ir([["arm",.21,1.5,.01,"chest"],["fore",.33,1.1,0,"arm*"],["hand",.33,.7,.14,"fore*"]])})}function D_(i){const t=eo(i),e=(s,r,a,c,l,u)=>{const f=.026*(1+Qt(s*6,r*3,a*6)*.5)*oe(.55,1,Yt(0,.6,r)),d=Yt(.45,.02,r)*.02;return[f+d,f*.94+d*.72,f*.98+d*.5,0,1,1,Yt(.75,.05,r)*.9]},n=(s,r)=>{const a=Yt(.75,1.3,r),c=Yt(.65,.15,r);return[["chest",a],["hips",(1-a)*(1-c)+.001],["root",(1-a)*c]]};t.part(Su([[1.6,.1,.09,.02],[1.53,.235,.15,0],[1.36,.265,.175,-.01],[1,.245,.185,-.01],[.55,.33,.27,-.03],[.02,.47,.4,-.05]],{folds:8,depth:.05,tear:.42,seed:3,rows:34,seg:84}),n,e),t.part(Su([[1.63,.105,.095,.02],[1.55,.262,.172,0],[1.34,.318,.21,-.01],[1.05,.33,.235,-.02]],{folds:11,depth:.03,tear:.24,seed:8,rows:18,seg:84}),n,(s,r,a)=>{const c=.034*(1+Qt(s*7,r*4,a*7)*.45);return[c,c*.93,c*.95,0,1,1,Yt(1.35,1.05,r)*.35]}),t.flesh([de("head",[0,1.755,.035],[.17,.205,.185],.04),ce("head",[0,1.86,-.03],[0,1.8,-.22],.11,.03,.1),ce("neck",[0,1.6,.02],[0,1.52,0],.125,.15,.08),yn([0,1.735,.19],[.128,.168,.19],.02)],[-.25,1.46,-.28],[.25,2.02,.28],.0155,(s,r,a)=>{const c=e(s,r+1,a),l=Yt(.142,.118,Math.hypot(s/1,(r-1.735)/1.31))*Yt(0,.05,a);return[c[0]*oe(1.2,.25,l),c[1]*oe(1.2,.25,l),c[2]*oe(1.2,.25,l),0,1,1,0]},{soft:.08,detail:(s,r,a)=>Math.sin(r*34+Qt(s*5,r*4,a*5)*6)*.0045+Qt(s*9,r*9,a*9)*.006});const o=s=>1.628+s*s*7.4;t.flesh([de("head",[0,1.745,.08],[.093,.128,.1],.03),de("head",[0,1.655,.108],[.066,.068,.07],.05),de("head",[0,1.725,.18],[.01,.03,.012],.03),de("head",[-.052,1.705,.148],[.024,.02,.022],.03),de("head",[.052,1.705,.148],[.024,.02,.022],.03),yn([-.037,1.772,.182],[.023,.021,.034],.014),yn([.037,1.772,.182],[.023,.021,.034],.014),pa(Ke.fn((s,r,a)=>Math.max(Math.abs(r-o(s))-.029*Math.sqrt(Math.max(0,1-(s/.082)**2)),Math.abs(s)-.082,.085-a),0,.006,!0),"root")],[-.13,1.56,-.04],[.13,1.9,.22],.0078,(s,r,a)=>{const c=Math.exp(-(((Math.abs(s)-.037)/.026)**2)-((r-1.772)/.025)**2)*Yt(.1,.14,a),l=Yt(.02,0,Math.abs(r-o(s))-.029*Math.sqrt(Math.max(0,1-(s/.084)**2)))*Yt(.094,.08,Math.abs(s)),u=Yt(.035,0,Math.abs(Qt(s*22+3,r*16,4.4)))*.55;let h=ze([.66,.645,.6],[.4,.36,.34],Yt(0,.6,Qt(s*14,r*14,a*14)));return h=ze(h,[.1,.05,.05],u),h=ze(h,[.02,.008,.008],Math.min(1,c*1.4)),h=ze(h,[.085,.004,.005],Math.min(1,l*1.1)),[...h,.03*(1-c)*(1-l),l>.4?.3:.42,0]},{soft:.03});for(const s of[-1,1])t.part(ge(new pi(.007,10,8),Pt(s,.037),1.771,.158),"head",[1,.95,.85,6,.2,0]);for(const s of[1,-1])for(let r=0;r<15;r++){const a=Qt(r*3.7,s*5.1,2.2),c=(r-7)*.0106+a*.0018,l=.029*Math.sqrt(Math.max(0,1-(c/.083)**2))*(.94+a*.22)-.001,u=.158-c*c*7.5-(s<0?.005:0),h=new Me(s>0?.0054:.0034,s>0?.0034:.0054,l,7,1);t.part(ge(h,c,o(c)+s*(l/2+6e-4),u,0,0,c*5+a*.16),"head",[.66+a*.1,.56+a*.1,.36+a*.08,.3,.25,0])}for(const s of[-1,1]){const r=s<0?"L":"R",a=Oh(i,[`arm${r}`,`fore${r}`,`hand${r}`]);t.part(be([[Pt(s,.17),1.5,0,.08],[Pt(s,.27),1.32,-.01,.078],[Pt(s,.33),1.1,0,.074],[Pt(s,.335),.94,.05,.084],[Pt(s,.335),.8,.11,.1]],{sides:14,cap:!1,smooth:3}),a,e);const c=(l,u)=>{const h=Yt(.62,.36,u);return[oe(.46,.05,h),oe(.42,.036,h),oe(.38,.032,h),0,oe(.6,.3,h),0]};t.part(On([[Pt(s,.332),.98,.04,.026],[Pt(s,.333),.78,.115,.019],[Pt(s,.332),.69,.145,.028],[Pt(s,.332),.62,.165,.022]],9),`hand${r}`,c);for(let l=0;l<5;l++){const u=l===4,h=u?.185:.125+l*.02,f=u?.17:[.25,.31,.32,.27][l],d=u?.69:.64,g=Pt(s,.332),v=(l-1.5)*.02;t.part(On([[g,d,h,.0105],[g+Pt(s,.018),d-f*.36,h+v*.6+(u?.05:.012),.0085],[g+Pt(s,.006),d-f*.68,h+v+(u?.06:.03),.0066],[g-Pt(s,.028),d-f,h+v+.055,.001]],6),`hand${r}`,c)}}return t.build()}function U_(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",c=Math.max(0,Math.sin(e*2.7)),l=c*c*Math.sin(e*(s||r?31:17)),u=Math.min(.3,o*.07);i.root.position.y=Math.sin(e*1.9)*.035+.03,i.hips.rotation.set(a?-.28:r?.16:u,Math.sin(e*1.3)*.05,l*.03),i.chest.rotation.set(r?.2:.1+u*.6,0,l*.06),i.neck.rotation.set(r?-.3:-.1-u,l*.1,0),i.head.rotation.set(a?-.35:0,l*.12,Math.sin(e*.63)*.34+l*.22);for(const h of[-1,1]){const f=h<0?"L":"R";if(r)i[`arm${f}`].rotation.set(-1.75+Math.sin(e*19+h)*.06,0,h*.55),i[`fore${f}`].rotation.set(-.55,0,-h*.25),i[`hand${f}`].rotation.set(-.5,0,0);else{const d=s?-1.1:a?-.5:-.12;i[`arm${f}`].rotation.set(d+Math.sin(e*(s?7:1.6)+h)*.1,0,h*(a?.6:.08)),i[`fore${f}`].rotation.set(s?-.45:-.3,0,0),i[`hand${f}`].rotation.set(-.15+l*.2,0,0)}}t.uGlow.value=r?2.4:s?1.6:1}function N_(){return Ss({root:[0,0,0,null],hips:[0,.96,0,"root"],spine:[0,1.16,0,"hips"],chest:[0,1.38,0,"spine"],neck:[0,1.6,.02,"chest"],head:[0,1.7,.05,"neck"],...ir([["arm",.215,1.52,0,"chest"],["fore",.285,1.2,-.02,"arm*"],["hand",.305,.9,.05,"fore*"],["thigh",.1,.94,0,"hips"],["shin",.115,.5,.02,"thigh*"],["foot",.12,.09,-.02,"shin*"]])})}function F_(i){const t=eo(i),e=[de("chest",[0,1.38,0],[.205,.22,.142],.06),ce("chest",[-.18,1.515,-.005],[.18,1.515,-.005],.08,.08,.12),ce("spine",[0,1.26,0],[0,1.04,0],.16,.158,.1),de("hips",[0,.955,0],[.172,.085,.135],.05),de("hips",[0,.885,0],[.15,.085,.12],.04)];for(const c of[-1,1]){const l=c<0?"L":"R";e.push(ce(`arm${l}`,[Pt(c,.215),1.505,0],[Pt(c,.285),1.2,-.02],.074,.06,.05),ce(`fore${l}`,[Pt(c,.285),1.2,-.02],[Pt(c,.303),.955,.038],.06,.052,.03),ce(`thigh${l}`,[Pt(c,.096),.9,0],[Pt(c,.115),.5,.02],.086,.064,.03),ce(`shin${l}`,[Pt(c,.115),.5,.02],[Pt(c,.12),.12,-.015],.064,.064,.03),de(`foot${l}`,[Pt(c,.125),.058,.055],[.052,.058,.142],.025))}t.flesh(e,[-.45,-.02,-.26],[.45,1.64,.28],.0165,(c,l,u)=>{const h=1+Qt(c*6,l*5,u*6)*.35,f=Yt(.12,.45,Qt(c*5+9,l*5,u*5))*Yt(0,.08,u)*Yt(.85,1.15,l);if(l<.115)return[.018*h,.015*h,.013*h,0,.6,.4];if(l<.955&&Math.abs(c)<.24)return[.02*h,.026*h,.042*h,0,.95,1];const d=u>.05&&Math.abs(c)<.006?3:1,g=[.036*h*d,.036*h*d,.04*h*d];return[...ze(g,[.03,.0024,.0024],f),0,oe(1,.4,f),1]},{soft:.07,detail:(c,l,u)=>{const h=Math.exp(-(((l-1.18)/.13)**2))*Yt(.2,.25,Math.abs(c))+Math.exp(-(((l-.5)/.14)**2))+Math.exp(-(((l-.16)/.07)**2))+Math.exp(-(((l-1.02)/.08)**2))*.8+.18;return Math.sin(l*62+Qt(c*8,l*6,u*8)*5.5)*.0062*h+Qt(c*9,l*7,u*9)*.005}}),t.flesh([de("head",[0,1.745,0],[.15,.18,.165],.04),ce("head",[0,1.8,-.06],[0,1.72,-.17],.105,.05,.08),ce("neck",[0,1.62,0],[0,1.53,0],.135,.165,.08),yn([0,1.715,.18],[.112,.146,.165],.018)],[-.24,1.44,-.26],[.24,1.98,.22],.015,(c,l,u)=>{const h=1+Qt(c*7,l*7,u*7)*.3,f=Yt(.122,.1,Math.hypot(c,(l-1.715)/1.3))*Yt(-.01,.04,u),d=.036*h*oe(1,.2,f);return[d,d,d*1.1,0,1,1]},{soft:.07,detail:(c,l,u)=>Math.sin(l*40+Qt(c*6,l*5,u*6)*6)*.004+Qt(c*9,l*9,u*9)*.005});const n=(c,l)=>Math.exp(-(((Math.abs(c)-.036)/.024)**2)-((l-1.742)/.026)**2),o=(c,l)=>{let u=0;for(const[h,f,d]of[[.03,.006,1.612],[.041,.0075,1.575],[.051,.005,1.655]]){const g=h+Math.sin(l*60+h*900)*.0018;u=Math.max(u,Yt(f,f*.4,Math.abs(Math.abs(c+(c>0?.003:0))-g))*Yt(d-.004,d+.006,l)*Yt(1.752,1.735,l))}return u};t.flesh([de("head",[0,1.725,.048],[.088,.12,.09],.02),de("head",[0,1.645,.07],[.06,.058,.064],.05),de("head",[0,1.715,.142],[.01,.032,.014],.03),ce("head",[-.062,1.782,.11],[.062,1.782,.11],.012,.012,.03),yn([-.036,1.742,.15],[.022,.021,.046],.01),yn([.036,1.742,.15],[.022,.021,.046],.01)],[-.12,1.56,-.05],[.12,1.87,.2],.0085,(c,l,u)=>{const h=Math.min(1,n(c,l)*1.7*Yt(.05,.09,u)+o(c,l)*Yt(.04,.07,u)),f=Yt(.12,.42,Qt(c*20,l*20,u*20)),d=ze([.03,.085,.31],[.06,.115,.225],f);return[...ze(d,[.004,.004,.005],h),.1*(1-h),oe(.4,.1,h),0]},{soft:.03,detail:(c,l,u)=>u>.05?-o(c,l)*.004:0});for(const c of[-1,1]){const l=c<0?"L":"R",u=[.022,.018,.017,0,.55,.3];t.part(On([[Pt(c,.303),.965,.036,.034],[Pt(c,.305),.9,.052,.036],[Pt(c,.306),.845,.064,.036],[Pt(c,.306),.815,.068,.022]],10),`hand${l}`,u);for(let h=0;h<4;h++){const f=.036+h*.0185,d=c>0?1:.35;t.part(On([[Pt(c,.31),.835,f,.0125],[Pt(c,.316-d*.002),.785,f+.004,.0115],[Pt(c,.3-d*.016),.758+d*.012,f+.008,.0105],[Pt(c,.284-d*.012),.748+d*.042,f+.01,.007]],7),`hand${l}`,u)}t.part(On([[Pt(c,.296),.875,.09,.013],[Pt(c,.284),.835,.112,.012],[Pt(c,.276),.8,.106,.008]],7),`hand${l}`,u)}const s=new Pl;s.moveTo(-.02,0),s.lineTo(-.03,.3),s.quadraticCurveTo(-.032,.47,-.12,.535),s.quadraticCurveTo(.012,.53,.03,.34),s.lineTo(.024,.2),s.lineTo(.03,.17),s.lineTo(.022,0);const r=new ca(s,{depth:.004,bevelEnabled:!0,bevelThickness:.003,bevelSize:.007,bevelSegments:2,curveSegments:10});r.translate(0,.075,-.002);const a=new Jt().compose(new z(.29,.8,.066),new jn().setFromEuler(new rn(Math.PI*.6,Math.PI/2,0,"XYZ")),new z(1,1,1));return t.part(r.applyMatrix4(a),"handR",(c,l,u)=>{const h=Qt(c*30,l*26,u*26);return[...ze([.3,.31,.32],[.115,.04,.018],Yt(-.15,.45,h+Yt(.45,.15,u)*.4)),0,oe(.22,.7,Yt(-.1,.4,h)),0]}),t.part(new nr(.0145,.16,4,10).applyMatrix4(a),"handR",[.05,.03,.018,0,.7,.4]),t.build()}function z_(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",c=Math.min(1.3,o*.36),l=e*(s?7.6:3.4);i.hips.position.y=i.hips.userData.rest.y+Math.sin(l*2)*.022*c-.015,i.hips.rotation.set(0,Math.sin(l)*.08*c,0),i.spine.rotation.set(a?-.22:s?.24:.1,Math.sin(l)*-.06*c+(r?.35:0),0),i.chest.rotation.set(s?.14:.1+Math.sin(e*1.5)*.015,r?.25:0,0),i.neck.rotation.set(s?-.26:-.02,r?-.45:0,0),i.head.rotation.set(a?-.3:.05,Math.sin(e*.7)*.12,.26+Math.sin(e*.52)*.12);for(const u of[-1,1]){const h=u<0?"L":"R",f=l+(u<0?0:Math.PI);i[`thigh${h}`].rotation.set(-Math.sin(f)*.52*c-.05,0,0),i[`shin${h}`].rotation.set(Math.max(0,Math.sin(f+1.9))*.95*c+.1,0,0),i[`foot${h}`].rotation.set(Math.sin(f)*.18*c-.05,0,0);const d=Math.sin(f)*.34*c;i[`arm${h}`].rotation.set(d-.05,0,u*(a?.6:.1)),i[`fore${h}`].rotation.set(-.28-Math.max(0,-d)*.6,0,0),i[`hand${h}`].rotation.set(0,0,0)}r?(i.armR.rotation.set(-2.55+Math.sin(e*21)*.03,0,.35),i.foreR.rotation.set(-.75,0,0),i.armL.rotation.set(-.95,0,-.35),i.foreL.rotation.set(-.5,0,0)):s&&(i.armR.rotation.x=-.55+Math.sin(l)*.2,i.foreR.rotation.x=-.85),t.uGlow.value=r?3:s?1.8:1}const wu={slender:{rig:S_,sculpt:w_,anim:b_,surface:"cloth",triplanar:2.6,bound:[1.75,3]},rake:{rig:A_,sculpt:E_,anim:T_,surface:"skin",triplanar:2.2,bound:[.8,1.7]},siren:{rig:C_,sculpt:P_,anim:L_,surface:"flesh",triplanar:.75,bound:[3.8,5.2]},smile:{rig:I_,sculpt:D_,anim:U_,surface:"cloth",triplanar:2.2,bound:[1,1.7]},eyeless:{rig:N_,sculpt:F_,anim:z_,surface:"cloth",triplanar:2.8,bound:[1,1.8]}},rc={};function O_(i){const t=wu[i]?i:"rake",e=wu[t];if(!rc[t]){const v=e.rig();rc[t]={skel:v,geometry:e.sculpt(v)}}const{skel:n,geometry:o}=rc[t],s=cl(e.surface,{triplanar:e.triplanar}),r=s.userData.u,a=new Yn,c=new Hv(o,s),{bones:l,by:u}=n.instantiate();c.add(l[0]),c.updateMatrixWorld(!0),c.bind(new El(l)),c.boundingSphere=new zn(new z(0,e.bound[0],0),e.bound[1]),c.receiveShadow=!0,c.name=`creature-${t}`,a.add(c);const h=v=>p=>{v.value=Math.max(0,Math.min(1,p))};let f=0,d=-1;const g={speed:0};return{root:a,parts:u,animate(v,p,m,_=.016){g.speed=y_(g.speed,m||0,1-Math.exp(-Math.min(.2,_)*6)),d<0&&(g.speed=m||0),d=v,e.anim(u,r,v,p,g.speed)},setReveal:h(r.uReveal),setHitFlash:h(r.uHit),setWindup:h(r.uWind2),setShadow(v){f!==v&&(c.castShadow=f=v)}}}const dn=It.WORLD_HALF-4.5,Wn=It.CABIN_POS?.x,Un=It.CABIN_POS?.z,is=It.SPAWN_POS?.x,os=It.SPAWN_POS?.z,bu=It.PORTAL_POS?.x??0,Au=It.PORTAL_POS?.z??-24,ac=Wn-4.25,cc=Wn+4.25,lc=Un-3.75,uc=Un+3.75,V_={slender:"Você olhou tempo demais.",rake:"Ele já estava embaixo de você.",siren:"A voz parecia de alguém que você conhecia.",smile:"Ele ouviu você correndo.",eyeless:"Ele não precisa enxergar."},B_={slender:{name:"O Homem Esguio",height:3.4,radius:.55,hp:100,patrolSpeed:1.5,stalkSpeed:2.35,chaseSpeed:3.85,fleeSpeed:5.8,detectRadius:27,chaseRadius:15,attackReach:2.35,windupDuration:.85,attackCooldown:2.2,damage:20,noiseMult:1,maxVisibleDist:138},rake:{name:"O Rastreador Pálido",height:1.35,radius:.62,hp:80,patrolSpeed:2.2,stalkSpeed:3.6,chaseSpeed:5.65,fleeSpeed:7.4,detectRadius:23,chaseRadius:16,attackReach:2.2,windupDuration:.65,attackCooldown:1.65,damage:16,noiseMult:1.25,maxVisibleDist:120},siren:{name:"Titã das Sirenes",height:7.5,radius:1.05,hp:160,patrolSpeed:1.65,stalkSpeed:2.3,chaseSpeed:3.55,fleeSpeed:4.8,detectRadius:31,chaseRadius:19,attackReach:3.1,windupDuration:.95,attackCooldown:2.45,damage:26,noiseMult:1.15,maxVisibleDist:170},smile:{name:"O Sorridente",height:2.05,radius:.5,hp:75,patrolSpeed:1.9,stalkSpeed:3.2,chaseSpeed:5.2,fleeSpeed:6.8,detectRadius:21,chaseRadius:15,attackReach:2.05,windupDuration:.6,attackCooldown:1.6,damage:14,noiseMult:1.8,maxVisibleDist:120},eyeless:{name:"Observador sem Olhos",height:2.15,radius:.52,hp:90,patrolSpeed:1.75,stalkSpeed:2.8,chaseSpeed:4.75,fleeSpeed:6.2,detectRadius:24,chaseRadius:14,attackReach:2.15,windupDuration:.72,attackCooldown:1.85,damage:18,noiseMult:1.15,maxVisibleDist:125}},hc=[{id:"slender_0",type:"slender",x:-42,z:4},{id:"slender_1",type:"slender",x:48,z:-48},{id:"slender_2",type:"slender",x:-72,z:-62},{id:"rake_0",type:"rake",x:46,z:28},{id:"rake_1",type:"rake",x:-54,z:-22},{id:"rake_2",type:"rake",x:22,z:-88},{id:"siren_0",type:"siren",x:-66,z:22},{id:"siren_1",type:"siren",x:74,z:-68},{id:"smile_0",type:"smile",x:-28,z:76},{id:"smile_1",type:"smile",x:56,z:62},{id:"smile_2",type:"smile",x:-18,z:-58},{id:"eyeless_0",type:"eyeless",x:42,z:-8},{id:"eyeless_1",type:"eyeless",x:-84,z:62}],Yo=new Int16Array(5),Fs=new Float32Array(5);function je(i,t,e){return i<t?t:i>e?e:i}function k_(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function Eu(i,t,e){const n=k_(t-i);return i+n*je(e,0,1)}function ni(i){const t=Math.sin(i*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function Tu(i,t){let e=i,n=t;const o=e-is,s=n-os,r=Math.hypot(o,s);if(r<40){const u=r>.001?1/r:1,h=r>.001?o*u:1,f=r>.001?s*u:0;e=is+h*42,n=os+f*42}const a=e-Wn,c=n-Un,l=Math.hypot(a,c);if(l<26){const u=l>.001?1/l:1,h=l>.001?a*u:1,f=l>.001?c*u:0;e=Wn+h*28,n=Un+f*28}return{x:je(e,-dn,dn),z:je(n,-dn,dn)}}function q_(i,t,e){const n=[];function o(v,p){if(t&&typeof t.getHeightAt=="function"){const m=t.getHeightAt(v,p);return Number.isFinite(m)?m:0}return 0}function s(v,p){return t&&typeof t.isInsideCabin=="function"?!!t.isInsideCabin(v,p):Math.abs(v-Wn)<3.4&&p>Un-2.9&&p<Un+2.9}function r(v){const p=v.radius;if(v.x=je(v.x,-dn+p,dn-p),v.z=je(v.z,-dn+p,dn-p),v.x>ac-p&&v.x<cc+p&&v.z>lc-p&&v.z<uc+p){const y=v.x-(ac-p),x=cc+p-v.x,T=v.z-(lc-p),b=uc+p-v.z,R=Math.min(y,x,T,b);R===y?v.x=ac-p:R===x?v.x=cc+p:R===T?v.z=lc-p:v.z=uc+p}const m=t&&t.colliders;if(!m)return;const _=m.length;for(let y=0;y<_;y++){const x=m[y];if(x){if(x.type==="cylinder"){const T=v.x-x.x,b=v.z-x.z,R=p+(x.r||.5),E=T*T+b*b;if(E<R*R){const S=Math.sqrt(E);if(S>1e-4){const M=(R-S)/S;v.x+=T*M,v.z+=b*M}else v.x+=R}}else if(x.type==="box"){const T=je(v.x,x.minX,x.maxX),b=je(v.z,x.minZ,x.maxZ),R=v.x-T,E=v.z-b,S=R*R+E*E;if(S<p*p)if(S>1e-5){const M=Math.sqrt(S),C=(p-M)/M;v.x+=R*C,v.z+=E*C}else{const M=Math.abs(v.x-x.minX),C=Math.abs(x.maxX-v.x),O=Math.abs(v.z-x.minZ),F=Math.abs(x.maxZ-v.z),V=Math.min(M,C,O,F);V===M?v.x=x.minX-p:V===C?v.x=x.maxX+p:V===O?v.z=x.minZ-p:v.z=x.maxZ+p}}}}}function a(v,p){const m=ni(p)*Math.PI*2,_=10+ni(p+19.3)*18;let y=v._homeX+Math.cos(m)*_,x=v._homeZ+Math.sin(m)*_;if(y=je(y,-dn+6,dn-6),x=je(x,-dn+6,dn-6),Math.hypot(y-Wn,x-Un)<16){const T=Math.atan2(x-Un,y-Wn);y=Wn+Math.cos(T)*18,x=Un+Math.sin(T)*18}v._patrolTargetX=y,v._patrolTargetZ=x,v._patrolWait=1+ni(p+7.7)*2.4}for(let v=0;v<hc.length;v++){const p=hc[v],m=B_[p.type],_=Tu(p.x,p.z),y=O_(p.type),x=o(_.x,_.z);y.root.position.set(_.x,x,_.z),y.root.name=p.id,i.add(y.root);const T={id:p.id,type:p.type,name:m.name,state:"PATROL",x:_.x,y:x,z:_.z,hp:m.hp,maxHp:m.hp,radius:m.radius,height:m.height,revealedTimer:0,staggerTimer:0,fleeTimer:0,attackCooldown:0,windupTimer:0,isWindingUp:!1,distanceToPlayer:Math.hypot(_.x-is,_.z-os),mesh:y.root,_spec:m,_model:y,_homeX:_.x,_homeZ:_.z,_patrolTargetX:_.x,_patrolTargetZ:_.z,_patrolWait:0,_yaw:ni(v+3.1)*Math.PI*2,_attackFlashTimer:0,_hitFlash:0,_fleeFromX:is,_fleeFromZ:os,_noiseActive:!1,_noiseX:_.x,_noiseZ:_.z,_noiseTimer:0,_stepTimer:ni(v+11.4)*1.1,_teleCooldown:8+ni(v+23.7)*7,_animAccum:0,_phaseOffset:v*1.73,_seedCounter:v*31+1,_flankSide:v%2===0?1:-1};r(T),T.y=o(T.x,T.z),T._homeX=T.x,T._homeZ=T.z,T.mesh.position.set(T.x,T.y,T.z),T.mesh.rotation.y=T._yaw,a(T,T._seedCounter++),n.push(T)}function c(v,p,m,_,y){const x=p-v.x,T=m-v.z,b=Math.hypot(x,T);if(b<.08)return 0;const R=1/b,E=Math.min(b,_*y);v.x+=x*R*E,v.z+=T*R*E;const S=Math.atan2(x,T);return v._yaw=Eu(v._yaw,S,y*6.5),E/Math.max(y,1e-4)}function l(v,p,m,_,y){if(!m||!_)return;const x=je(v,0,.05);if(x<=0)return;const T=_.x,b=_.z,R=y?Math.hypot(y.x,y.z):0,E=R>.001?y.x/R:0,S=R>.001?y.z/R:-1,M=s(T,b),C=!!m.player?.isCrouching,O=!!(m.inventory?.hasFlashlight&&m.inventory?.flashlightOn&&m.inventory?.battery>0),F=je(m.player?.noiseLevel||0,0,1.5),V=!!m.progression?.portalOpen;let q=1;C&&(q*=.52),O||(q*=.62);let Y=0;if(V){for(let at=0;at<5;at++)Yo[at]=-1,Fs[at]=1e9;for(let at=0;at<n.length;at++){const P=n[at];if(P.state==="FLEEING"||P.state==="STAGGERED")continue;const Q=Math.hypot(P.x-T,P.z-b),St=Math.hypot(P.x-bu,P.z-Au),Mt=Math.min(Q,St);for(let pt=0;pt<5;pt++)if(Mt<Fs[pt]){for(let At=4;At>pt;At--)Fs[At]=Fs[At-1],Yo[At]=Yo[At-1];Fs[pt]=Mt,Yo[pt]=at;break}}for(let at=0;at<5;at++)Yo[at]>=0&&Y++}const ct=u()+.25;let J=0,et=0,gt=!1,D=1e9,K=Math.max(0,(m.player.sirenRumble||0)-x*1.65);for(let at=0;at<n.length;at++){const P=n[at],Q=P._spec,St=T-P.x,Mt=b-P.z,pt=Math.hypot(St,Mt);P.distanceToPlayer=pt,P.revealedTimer>0&&(P.revealedTimer=Math.max(0,P.revealedTimer-x)),P.attackCooldown>0&&(P.attackCooldown=Math.max(0,P.attackCooldown-x)),P._hitFlash>0&&(P._hitFlash=Math.max(0,P._hitFlash-x*4.5)),P._noiseTimer>0&&(P._noiseTimer-=x,P._noiseTimer<=0&&(P._noiseActive=!1));let At=0;pt>.001&&(At=(-St*E+-Mt*S)/pt);let bt=!1;if(Y>0){for(let L=0;L<5;L++)if(Yo[L]===at){bt=!0;break}}if(P.type==="slender"){if(pt<28&&At>.45&&!M&&P.state!=="FLEEING"){const L=je(1-pt/28,0,1),Z=.2+L*.78;Z>J&&(J=Z),et+=2.6+L*9.2}else pt<10&&!M&&P.state!=="FLEEING"&&(J=Math.max(J,.28),et+=2);if(P._teleCooldown-=x,P._teleCooldown<=0&&pt>22&&pt<85&&At<.18&&!M&&P.state!=="STAGGERED"&&P.state!=="FLEEING"&&P.state!=="WINDUP"&&m.screen==="playing"){const L=P._seedCounter+++p,Z=Math.atan2(-S,-E)+(ni(L)-.5)*1.9,N=18+ni(L+4.3)*11,A=je(T+Math.cos(Z)*N,-dn+5,dn-5),w=je(b+Math.sin(Z)*N,-dn+5,dn-5);Math.hypot(A-Wn,w-Un)>10&&Math.hypot(A-is,w-os)>10?(P.x=A,P.z=w,r(P),P.distanceToPlayer=Math.hypot(T-P.x,b-P.z),P._yaw=Math.atan2(T-P.x,b-P.z),P._teleCooldown=11+ni(L+9.2)*7):P._teleCooldown=3.5}}if(P.type==="siren"&&P.state!=="STAGGERED"&&(P._stepTimer-=x,P._stepTimer<=0&&(P._stepTimer=P.state==="CHASE"?.92:1.38,pt<58))){const L=je(1-pt/58,0,1);K=Math.max(K,L*.92)}pt<D&&P.state!=="FLEEING"&&(D=pt);const Ot=F*18*Q.noiseMult,rt=Q.detectRadius*q+Ot,Et=Q.chaseRadius*(O?1:.72)+Ot*.7;let U=0;switch(P.state){case"STAGGERED":{P.isWindingUp=!1,P.staggerTimer-=x,P.staggerTimer<=0&&(P.staggerTimer=0,P.state="FLEEING",P.fleeTimer<=0&&(P.fleeTimer=9));break}case"FLEEING":{P.isWindingUp=!1,P.fleeTimer-=x;const L=P.x-P._fleeFromX,Z=P.z-P._fleeFromZ,N=Math.hypot(L,Z),A=N>.01?P.x+L/N*28:P.x+25,w=N>.01?P.z+Z/N*28:P.z;U=c(P,A,w,Q.fleeSpeed,x),(P.fleeTimer<=0||pt>=34)&&(P.fleeTimer=0,P.hp=P.maxHp,P.state="PATROL",a(P,P._seedCounter+++p));break}case"WINDUP":{P.isWindingUp=!0,P.windupTimer-=x,P._yaw=Eu(P._yaw,Math.atan2(St,Mt),x*11),P.windupTimer<=0&&(P.isWindingUp=!1,P.state="ATTACK",P._attackFlashTimer=.18,!(M&&!(pt<2.25&&Math.abs(P.x-Wn)<1.25&&P.z>Un+2.8))&&pt<=Q.attackReach+.95&&m.screen==="playing"&&(m.player.health=Math.max(0,m.player.health-Q.damage),m.player.damageFlash=Math.min(1,(m.player.damageFlash||0)+.85),m.player.health<=0&&!m.deathReason&&(m.deathReason=V_[P.type]||"Você não viu o que era."),e?.emit?.("player:damage",{amount:Q.damage,source:P.name,creatureType:P.type})),P.attackCooldown=Q.attackCooldown);break}case"ATTACK":{P.isWindingUp=!1,P._attackFlashTimer-=x,P._attackFlashTimer<=0&&(P.state=pt<Et*1.4?"CHASE":"STALK");break}case"CHASE":{if(gt=!0,P.isWindingUp=!1,M){const A=p*.52+P._phaseOffset,w=Wn+Math.cos(A)*6.8,j=Un+Math.sin(A)*6.4;U=c(P,w,j,Q.stalkSpeed,x),pt>26&&!bt&&(P.state="PATROL");break}if(pt<=Q.attackReach&&P.attackCooldown<=0&&m.screen==="playing"){P.state="WINDUP",P.isWindingUp=!0,P.windupTimer=Q.windupDuration;break}const L=bt?Q.chaseSpeed*1.16:Q.chaseSpeed;let Z=T,N=b;bt&&pt>18&&(Z=T*.65+bu*.35,N=b*.65+Au*.35),U=c(P,Z,N,L,x),!bt&&pt>rt*1.65&&!P._noiseActive&&(P.state="STALK");break}case"STALK":{if(P.isWindingUp=!1,bt){P.state="CHASE";break}if(M){const N=p*.36+P._phaseOffset,A=Wn+Math.cos(N)*7.6,w=Un+Math.sin(N)*7.2;U=c(P,A,w,Q.patrolSpeed*1.15,x),pt>34&&(P.state="PATROL");break}if(pt<=Et||P._noiseActive&&P.type==="smile"){P.state="CHASE";break}if(pt>rt*1.45&&!P._noiseActive){P.state="PATROL";break}let L=T,Z=b;if(P._noiseActive)L=P._noiseX,Z=P._noiseZ;else if(P.type==="eyeless"&&pt>7){const N=Math.atan2(P.z-b,P.x-T)+P._flankSide*.6;L=T+Math.cos(N)*Math.max(4,pt*.4),Z=b+Math.sin(N)*Math.max(4,pt*.4)}U=c(P,L,Z,Q.stalkSpeed,x);break}case"PATROL":default:{if(P.isWindingUp=!1,bt){P.state="CHASE";break}if(P._noiseActive){P.state=P.type==="smile"?"CHASE":"STALK";break}if(pt<=rt&&!M){P.state=pt<=Et?"CHASE":"STALK";break}P._patrolWait>0?P._patrolWait-=x:Math.hypot(P._patrolTargetX-P.x,P._patrolTargetZ-P.z)<1.8?a(P,P._seedCounter+++p):U=c(P,P._patrolTargetX,P._patrolTargetZ,Q.patrolSpeed,x);break}}r(P),P.y=o(P.x,P.z),P.mesh.position.set(P.x,P.y,P.z),P.mesh.rotation.y=P._yaw;const Vt=pt<Q.maxVisibleDist||P.revealedTimer>0;if(P.mesh.visible=Vt,!Vt)continue;P._model.setShadow(pt<14&&pt<=ct);const B=P.revealedTimer>0?Math.min(1,P.revealedTimer/1):0,nt=P.isWindingUp?.55+Math.sin(p*24)*.35:0;P._model.setReveal(B),P._model.setWindup(nt),P._model.setHitFlash(P._hitFlash),pt>70?(P._animAccum+=x,P._animAccum>=.08&&(P._model.animate(p+P._phaseOffset,P.state,U,P._animAccum),P._animAccum=0)):(P._model.animate(p+P._phaseOffset,P.state,U,x),P._animAccum=0)}if(m.player){const at=m.player.staticIntensity||0,P=D<9?(1-D/9)*.24:0,Q=Math.max(J,P);m.player.staticIntensity=at+(Q-at)*Math.min(1,x*4),et>0&&m.screen==="playing"&&(m.player.sanity=Math.max(0,(m.player.sanity??100)-et*x)),m.player.sirenRumble=je(K,0,1);const St=je((m.player.health??100)/Math.max(1,m.player.maxHealth??100),0,1),Mt=je((m.player.sanity??100)/Math.max(1,m.player.maxSanity??100),0,1),pt=gt?44:D<18?(1-D/18)*32:0,At=je(62+pt+(1-St)*36+(1-Mt)*26,60,165),bt=m.player.heartbeatRate||62;m.player.heartbeatRate=bt+(At-bt)*Math.min(1,x*2.5)}}function u(){let v=1/0,p=1/0;for(let m=0;m<n.length;m++){const _=n[m].distanceToPlayer;_<v?(p=v,v=_):_<p&&(p=_)}return p}function h(v,p,m=It.PLAYER.MELEE_RANGE,_=!0){if(!v)return{hit:!1};const y=v.x,x=v.z,T=p?p.x:0,b=p?p.z:-1,R=Math.hypot(T,b),E=R>.001?T/R:0,S=R>.001?b/R:-1;let M=null,C=1e9;for(let et=0;et<n.length;et++){const gt=n[et],D=gt.x-y,K=gt.z-x,at=Math.hypot(D,K),P=m+gt.radius*.45;at>P||!((at>.001?(D*E+K*S)/at:1)>.35||at<1.8||R<=.001&&at<2.2)||at<C&&(C=at,M=gt)}if(!M)return{hit:!1};const O=!!M.isWindingUp,F=_?O?2.5:1.2:.8,V=_?9:3.5,q=_?O?5.2:3.8:1.8;let Y=M.x-y,ct=M.z-x;const J=Math.hypot(Y,ct);return J>.001?(Y/=J,ct/=J):(Y=E,ct=S),M.x+=Y*q,M.z+=ct*q,r(M),M.y=o(M.x,M.z),M.mesh.position.set(M.x,M.y,M.z),M.isWindingUp=!1,M.windupTimer=0,M.staggerTimer=F,M.fleeTimer=V,M.attackCooldown=_?1.85:1.2,M.state="STAGGERED",M._fleeFromX=y,M._fleeFromZ=x,M._hitFlash=1,M._noiseActive=!1,M.hp=Math.max(10,M.hp-(_?O?45:30:12)),M.distanceToPlayer=Math.hypot(M.x-y,M.z-x),M._model.setWindup(0),M._model.setHitFlash(1),M._model.animate(0,"STAGGERED",0,.016),{hit:!0,creatureId:M.id,creatureType:M.type,creatureName:M.name,parried:O,repelled:!0,point:{x:M.x,y:M.y+M.height*.55,z:M.z},newState:M.state}}function f(v,p=26){if(!v)return;const m=v.x,_=v.z;for(let y=0;y<n.length;y++){const x=n[y];if(x.state==="STAGGERED"||x.state==="FLEEING")continue;const T=p*x._spec.noiseMult,b=Math.hypot(x.x-m,x.z-_);b<=T&&(x._noiseActive=!0,x._noiseX=m,x._noiseZ=_,x._noiseTimer=x.type==="smile"?6.5:4.2,x.state==="PATROL"&&(x.state=x.type==="smile"&&b<T*.8?"CHASE":"STALK"))}}function d(v,p=65){if(!v)return;const m=v.x,_=v.z;for(let y=0;y<n.length;y++){const x=n[y];Math.hypot(x.x-m,x.z-_)<=p&&(x.revealedTimer=3.5,x.mesh.visible=!0,x._model.setReveal(1))}}function g(){for(let v=0;v<n.length;v++){const p=n[v],m=hc[v],_=Tu(m.x,m.z);p.x=_.x,p.z=_.z,r(p),p.y=o(p.x,p.z),p._homeX=p.x,p._homeZ=p.z,p.hp=p.maxHp,p.state="PATROL",p.revealedTimer=0,p.staggerTimer=0,p.fleeTimer=0,p.attackCooldown=0,p.windupTimer=0,p.isWindingUp=!1,p._attackFlashTimer=0,p._hitFlash=0,p._noiseActive=!1,p._noiseTimer=0,p._animAccum=0,p._yaw=ni(v+3.1)*Math.PI*2,p._teleCooldown=8+ni(v+23.7)*7,p.distanceToPlayer=Math.hypot(p.x-is,p.z-os),p.mesh.position.set(p.x,p.y,p.z),p.mesh.rotation.y=p._yaw,p.mesh.visible=!0,p._model.setReveal(0),p._model.setWindup(0),p._model.setHitFlash(0),a(p,v*31+1)}}return{creatures:n,update:l,handleMeleeHit:h,alertNoise:f,revealPulse:d,reset:g}}const zl=Ss({root:[0,0,0,null]}),bo=(i,t,e,n,o=.02)=>({...Ke.cone(i,t,e,n,0,o),bone:"root"}),jr=(i,t,e=.02,n=0)=>({...Ke.ellipsoid(i,t,0,e,!1,n),bone:"root"}),Bh=(i,t,e)=>{const n=Qt(i*70,t*70,e*70)*.5+Qt(i*22,t*22,e*22)*.5,o=Yt(.1,0,Math.abs(Qt(i*48+4,t*48,e*48))),s=ze([.074,.046,.03],[.036,.023,.017],Yt(-.3,.4,n));return[...ze(s,[.014,.009,.007],o*.7),0,oe(.5,.78,Yt(-.3,.3,n)),.3]},H_=(i,t,e)=>{const n=1+Qt(i*26,t*26,e*26)*.35;return[.034*n,.041*n,.036*n,0,1,1]};function kh(i,t,e,n){const o=new z(e[0]-t[0],e[1]-t[1],e[2]-t[2]),s=o.length();o.normalize();const r=[],a=22;for(let h=0;h<=a;h++){const f=h/a,d=Math.sin(f*38+Math.sin(f*13+n)*2.2)*.0024*(1-f*.5),g=(h===0?.031:.0385)+f*.017+(f<.12?.002:d);r.push([t[0]+o.x*s*f,t[1]+o.y*s*f,t[2]+o.z*s*f,g])}const c=be(r,{sides:26,cap:!0}),l=c.attributes.position,u=c.attributes.normal;for(let h=0;h<l.count;h++){const f=Qt(l.getX(h)*30+n,l.getY(h)*30,l.getZ(h)*30)*.0035;l.setXYZ(h,l.getX(h)+u.getX(h)*f,l.getY(h)+u.getY(h)*f,l.getZ(h)+u.getZ(h)*f)}c.computeVertexNormals(),i.part(c,"root",H_),i.part(be([0,1,2,3,4].map(h=>[t[0]-o.x*.03+o.x*h*.01,t[1]-o.y*.03+o.y*h*.01,t[2]-o.z*.03+o.z*h*.01,.0275+h%2*.0014]),{sides:22}),"root",[.026,.021,.019,0,.95,.8])}function qh(i,t,e,n,o=7){const s=[];for(let r=0;r<o;r++){const a=i(oe(t,e,r/o)),c=i(oe(t,e,(r+1)/o)),l=r===2||r===4?1.1:1;s.push(bo(a,c,n*(1-r*.022)*l,n*(1-(r+1)*.022),.004))}return s}function G_(){const i=eo(zl),t=(r,a,c)=>{const l=Yt(.25,.6,Qt(r*60,a*60,c*40));return[oe(.03,.12,l*.7),oe(.032,.115,l*.7),oe(.036,.11,l*.7),0,oe(.42,.3,l),.12]},e=[[0,.118],[.0175,.118],[.0195,.114],[.0195,.088],[.0215,.086],[.0225,.08],[.0225,-.07],[.024,-.078],[.025,-.092],[.033,-.118],[.0345,-.128],[.0345,-.15],[.0365,-.153],[.0365,-.176],[.0335,-.178],[.0325,-.164],[0,-.16]].map(([r,a])=>new Nt(r,a)),n=new Co(e,34);n.rotateX(Math.PI/2),i.part(n,"root",(r,a,c)=>c<-.155&&Math.hypot(r,a)<.0338?[1,.86,.62,3.2,.2,0]:t(r,a,c));for(let r=0;r<9;r++)i.part(ge(new bn(.0226,.0013,5,30),0,0,.074-r*.0055),"root",t);for(let r=0;r<10;r++){const a=r/10*Math.PI*2;i.part(ge(new $e(.0055,.003,.018),Math.cos(a)*.0352,Math.sin(a)*.0352,-.139,0,0,a+Math.PI/2),"root",t)}i.part(ge(new nr(.0058,.008,4,10),0,.0235,-.052,Math.PI/2,0,0),"root",[.16,.022,.014,.15,.5,0]);const o=.0325,s=[jr([-.0345,-.004,.012],[.015,.029,.044],.02),jr([-.027,.018,.03],[.016,.017,.026],.02),bo([-.034,-.006,.04],[-.044,-.024,.09],.0235,.022,.03),bo([-.028,.022,.03],[-.012,.0335,-.004],.0125,.0112,.012),bo([-.012,.0335,-.004],[.001,.033,-.034],.0112,.0095,.006)];return[[-.026,.01],[-.004,.0106],[.018,.0102],[.039,.009]].forEach(([r,a],c)=>{s.push(...qh(l=>[Math.cos(l)*o,Math.sin(l)*o,r-Math.sin((l-Math.PI)*.6)*.004],Math.PI*1.02,Math.PI*(2.18-c*.03),a))}),i.flesh(s,[-.075,-.06,-.055],[.055,.055,.1],.0036,Bh,{soft:.02,detail:(r,a,c)=>Qt(r*90,a*90,c*90)*7e-4}),kh(i,[-.044,-.026,.094],[-.115,-.15,.42],2),i.build()}const Hh=new Jt().compose(new z(-.004,.015,-.008),new jn().setFromEuler(new rn(-.34,.12,.08)),new z(1,1,1));function W_(){const i=eo(zl),t=.028,e=[jr([.029,-.01,.008],[.0145,.044,.029],.02),jr([.018,.01,.027],[.017,.027,.016],.02),bo([.027,-.018,.024],[.033,-.052,.076],.024,.022,.03),bo([.012,.024,.03],[-.014,.037,.022],.0125,.0112,.012),bo([-.014,.037,.022],[-.029,.04,-.004],.0112,.0094,.006)];[[.019,.0104],[-.003,.0109],[-.025,.0104],[-.046,.0092]].forEach(([o,s],r)=>{e.push(...qh(a=>[Math.cos(a)*t,o-Math.sin(a*.5)*.004,-Math.sin(a)*t*1.08],-.08,Math.PI*(1.2-r*.02),s))}),i.flesh(e,[-.055,-.085,-.055],[.07,.065,.095],.0036,Bh,{soft:.02,detail:(o,s,r)=>Qt(o*90,s*90,r*90)*7e-4});const n=new z(.115,-.2,.4).applyMatrix4(Hh.clone().invert());return kh(i,[.0335,-.055,.08],n.toArray(),5),i.build()}const Cu=.43;function Ru(i){const t=.0165+i*.0035-Math.max(0,i-.8)**1.6*.42,e=-.0185-Math.sin(Math.min(1,i*1.12)*Math.PI*.62)*.0135,n=Math.max(0,(i-.86)/.14);return[t,oe(e,t-4e-4,n**2.4)]}function Pu(i=1){const t=eo(zl),e=i<1?14:64,n=14;for(const r of[1,-1]){const a=[],c=[];for(let u=0;u<=e;u++)for(let h=0;h<=n;h++){const f=h/n,d=i<1?1-(.32+.32*Math.abs(Qt(f*7,3.1,1))+h%3*.1):1,g=u/e*i*d,[v,p]=Ru(g),m=f>.98?Math.max(0,Qt(g*70,1,7))*.0016:0,_=oe(v,p,f)+m,y=.0021*(f<.68?1:1-(f-.68)/.32)*(1-g*.35),x=f>.12&&f<.34&&g<.62?7e-4:0;if(a.push(_,.068+g*Cu,r*(y-x)),u<e&&h<n){const T=u*(n+1)+h;r>0?c.push(T,T+n+1,T+1,T+1,T+n+1,T+n+2):c.push(T,T+1,T+n+1,T+1,T+n+2,T+n+1)}}const l=new Ee;l.setAttribute("position",new re(a,3)),l.setIndex(c),l.computeVertexNormals(),t.part(l,"root",(u,h,f)=>{const d=(h-.068)/Cu,[g,v]=Ru(d),p=(u-g)/(v-g||1),m=Qt(u*46,h*26,r*3)*.6+Qt(u*130,h*90,r*5)*.4,_=Yt(.66,.74,p),y=Yt(-.1,.42,m+(1-_)*.24-_*.42),x=Yt(.25,.42,Qt(u*30+9,h*13,2))*Yt(.45,.85,d)*.85;let T=ze([.105,.112,.12],[.27,.28,.29],_);return T=ze(T,[.115,.044,.018],y*.92),T=ze(T,[.06,.006,.005],x),[...T,0,oe(oe(.34,.22,_),.85,y*(1-x)),.45]})}const o=(r,a,c)=>{const l=Qt(r*120,a*14,c*120);return[...ze([.105,.052,.026],[.048,.025,.014],Yt(-.4,.4,l)),0,.62,.25]},s=be([[0,.068,0,.015],[5e-4,.04,0,.0158],[0,.005,0,.017],[-.001,-.035,0,.016],[-.002,-.066,0,.0172],[-.006,-.09,0,.0205],[-.008,-.101,0,.015]],{sides:18,cap:!0,smooth:3});s.scale(1,1,.78),t.part(s,"root",o);for(const r of[.044,-.012,-.07])t.part(ge(new Me(.0042,.0042,.029,10),0,r,0,Math.PI/2,0,0),"root",[.26,.19,.1,0,.35,0]);for(let r=0;r<6;r++)t.part(ge(new bn(.017,.0024,6,20).scale(1,.8,1),0,.036-r*.0046,0,Math.PI/2+.12,0,0),"root",[.05,.032,.021,0,.8,.4]);return t.part(ge(new $e(.05,.0075,.02),-.001,.069,0),"root",[.12,.07,.045,0,.55,.6]),t.build()}function X_(){const i=new ua(.13,.36,40,6,-.95,1.85),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){const o=(Math.hypot(t.getX(n),t.getY(n))-.13)/.23,s=(Math.atan2(t.getY(n),t.getX(n))+.95)/1.85,r=Math.pow(o,2.2)*Yt(1,.86,o)*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,s))),1.4);e.fill(r,n*3,n*3+3)}return i.setAttribute("color",new ne(e,3)),i}function Y_(){const i=new ua(.03,.095,56,8),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){const o=(Math.hypot(t.getX(n),t.getY(n))-.03)/.065;e.fill(Math.pow(o,5)*Yt(1,.86,o)*1.6,n*3,n*3+3)}return i.setAttribute("color",new ne(e,3)),i}function Z_(i){const t=new Yn;t.name="ViewmodelRoot",i.add(t);const e=cl("cloth",{triplanar:7}),n=cl("rust",{triplanar:5,metalness:.45,wear:!0}),o=e.userData.u.uGlow,s=n.userData.u,r=[e.userData.u,s],a=(pt,At,bt)=>{const Ot=new Re(pt,At);return Ot.receiveShadow=!0,Ot.frustumCulled=!1,bt.add(Ot),Ot},c=new Yn;t.add(c);const l=new Yn;c.add(l),a(G_(),e,l);const u=new Ox(16771535,0,46,.74,1,.85);u.position.set(-.14,-.09,-.3),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.camera.near=.35,u.shadow.camera.far=46,u.shadow.bias=-.0012,u.shadow.normalBias=.03,u.shadow.autoUpdate=!1,i.add(u);const h=new Le;h.position.set(0,-.03,-15),i.add(h),u.target=h;const f=new Ao({color:14261059,vertexColors:!0,transparent:!0,opacity:0,blending:Ji,depthWrite:!1,side:Ze}),d=new Re(Y_(),f);d.position.set(0,.01,-.2),d.visible=!1,l.add(d);const g=new Yn;t.add(g);const v=new Yn;g.add(v);const p=new Yn;Hh.decompose(p.position,p.quaternion,p.scale),v.add(p),a(W_(),e,p);const m=a(Pu(1),n,p),_=a(Pu(.3),n,p);_.visible=!1;const y=new Ao({color:14411506,vertexColors:!0,transparent:!0,opacity:0,blending:Ji,depthWrite:!1,side:Ze}),x=new Re(X_(),y);x.position.set(.02,-.02,-.42),x.rotation.set(.18,.05,.72),x.visible=!1,t.add(x);let T=0,b=0,R=0,E=0,S=0,M=0,C=0,O=0,F=0,V=0,q=!1,Y=0,ct=.42,J=!0,et=!1,gt=!1;const D=new z(-.27,-.22,-.36),K=new z(.29,-.24,-.37);function at(pt){q=!0,Y=0,J=!!pt,ct=J?.42:.3,y.color.setHex(J?16770238:12110040)}function P(){V=1}function Q(pt,At,bt,Ot){const rt=Math.min(Math.max(pt||.016,.001),.1),Et=bt.screen!=="title";if(t.visible=Et,!Et){u.intensity=0,u.shadow.autoUpdate=!1,d.visible=!1,x.visible=!1;return}const U=bt.inventory,Vt=bt.player,B=Ot?Ot.moveSpeed:0,nt=Ot?Ot.yawDelta:0,L=Ot?Ot.pitchDelta:0;U.hasFlashlight&&!et&&(O=0),U.hasWeapon&&!gt&&(F=0),et=!!U.hasFlashlight,gt=!!U.hasWeapon,O+=((U.hasFlashlight?1:0)-O)*Math.min(1,rt*9),F+=((U.hasWeapon?1:0)-F)*Math.min(1,rt*9);const Z=Te.clamp(nt*.42,-.055,.055),N=Te.clamp(L*.36,-.045,.045);T+=(Z-T)*Math.min(1,rt*12),b+=(N-b)*Math.min(1,rt*12),S+=((Vt.isCrouching?1:0)-S)*Math.min(1,rt*10),M+=((Vt.isSprinting&&B>1?1:0)-M)*Math.min(1,rt*9);const A=Te.clamp(B/5.5,0,1.5),w=Vt.isGrounded?A:A*.15;E+=(w-E)*Math.min(1,rt*10);const j=Vt.isSprinting?12.2:Vt.isCrouching?5.6:8.1;R+=rt*j*(.35+A*.85);const st=Math.sin(At*1.15)*.0022,_t=Math.cos(At*1.65)*.0032,lt=Math.sin(R)*.011*E,zt=Math.abs(Math.cos(R))*.012*E,Dt=!!(U.hasFlashlight&&U.flashlightOn&&U.battery>0),$=Dt?18:14;C+=((Dt?1:0)-C)*Math.min(1,rt*$);let yt=1;if(Dt){if(U.battery<20){const Lt=1-U.battery/20;Math.sin(At*37.3)*Math.sin(At*17.1)+Math.sin(At*63.7)*.45>.72-Lt*.42?yt*=.25+.35*(1-Lt):yt*=.86+.14*Math.sin(At*29)}if(Vt.staticIntensity>.35){const Lt=(Vt.staticIntensity-.35)/.65;Math.sin(At*51.7)*Math.cos(At*23.9)>.55-Lt*.38&&(yt*=Math.max(.1,.55-Lt*.45))}}const tt=Math.max(0,C*yt),ut=tt>.006;u.shadow.autoUpdate=ut,u.intensity=ut?tt*33:0,o.value=tt;for(const Lt of r)Lt.uFill.value.setRGB(.045+.3*tt,.04+.24*tt,.04+.17*tt);if(V>0){V=Math.max(0,V-rt*1.9),d.visible=V>.01,f.opacity=V*.12;const Lt=1+(1-V)*2.4;d.scale.set(Lt,Lt,1)}else d.visible=!1,f.opacity=0;c.visible=U.hasFlashlight||O>.02,c.position.set(D.x+T*.85-lt*.85+st+S*.03,D.y+b*.8-zt*.9+_t-S*.035-(1-O)*.28+V*.04,D.z+M*.03-V*.035),l.rotation.set(.04-M*.28+Math.sin(R)*.02*E+V*.12,-.06+M*.22-T*1.4,.03+M*.16);const Ft=U.hasWeapon||F>.02,xt=U.weaponDurability;m.visible=Ft&&xt>0,_.visible=!!(U.hasWeapon&&xt<=0),s.uWear.value=Math.max(0,Math.min(4,(U.maxDurability||5)-xt)),s.uWind2.value=xt===1?.1+.1*Math.sin(At*9.5):0,p.rotation.z=.08+(xt===1?Math.sin(At*26)*.01:0);let G=0,Ht=0,qt=0,jt=0,W=0,Ut=0,ht=0;if(q){Y+=rt;const Lt=Math.min(1,Y/ct);if(J)if(Lt<.2){const Rt=Lt/.2,Bt=Rt*Rt;G=.08*Bt,Ht=.16*Bt,qt=.06*Bt,jt=-.35*Bt,W=-.45*Bt,Ut=-.68*Bt}else if(Lt<.48){const Rt=(Lt-.2)/.28,Bt=1-Math.pow(1-Rt,3);G=Te.lerp(.08,-.36,Bt),Ht=Te.lerp(.16,-.1,Bt),qt=Te.lerp(.06,-.16,Math.sin(Rt*Math.PI)),jt=Te.lerp(-.35,.98,Bt),W=Te.lerp(-.45,.65,Bt),Ut=Te.lerp(-.68,1.38,Bt),ht=Math.sin(Rt*Math.PI)*.44,x.rotation.z=.9-Rt*1.45,x.scale.set(1+Rt*.15,.72,1)}else{const Rt=(Lt-.48)/.52,Bt=1-Math.pow(1-Rt,2);G=Te.lerp(-.36,0,Bt),Ht=Te.lerp(-.1,0,Bt),jt=Te.lerp(.98,0,Bt),W=Te.lerp(.65,0,Bt),Ut=Te.lerp(1.38,0,Bt)}else{const Rt=Lt<.35?Lt/.35:1-(Lt-.35)/.65,Bt=Math.sin(Rt*Math.PI*.5);G=-.11*Bt,Ht=.08*Bt,qt=-.19*Bt,jt=.48*Bt,W=.25*Bt,Ut=.2*Bt,Lt>.15&&Lt<.55&&(ht=Math.sin((Lt-.15)/.4*Math.PI)*.16,x.rotation.z=.25,x.scale.set(.55,.42,1))}Lt>=1&&(q=!1)}y.opacity=ht,x.visible=ht>.005;const wt=U.hasWeapon?F:q?1:.25;g.visible=U.hasWeapon||q||F>.02,g.position.set(K.x+T+lt+st-S*.025+G,K.y+b-zt+_t-S*.04-(1-wt)*.24+Ht,K.z+M*.055+qt),v.rotation.set(.08-M*.38-Math.cos(R)*.022*E+jt,.14-M*.22-T*1.6+W,-.16-M*.28+Ut)}function St(){q=!1,Y=0,C=0,V=0,T=0,b=0,R=0,E=0,S=0,M=0,et=!1,gt=!1,O=0,F=0,u.intensity=0,x.visible=!1,y.opacity=0,d.visible=!1,f.opacity=0,s.uWear.value=0,s.uWind2.value=0}function Mt(){i.remove(t),i.remove(u),i.remove(h),t.traverse(pt=>pt.geometry?.dispose());for(const pt of[e,n,f,y])pt.dispose()}return{root:t,flashlightSpot:u,flashlightTarget:h,setShadows(pt){u.castShadow=pt},update:Q,triggerSwing:at,triggerPulse:P,reset:St,dispose:Mt}}const Zo=1.38,Lu=.0022,Iu=.0038,Du=1.95,Uu=1.4,$_=1.1,j_=.45,K_=3,Nu=.12;function J_(i){if(!i)return!1;const t=i.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||i.isContentEditable}function Fu(i){return typeof i=="boolean"?i?1:0:typeof i=="number"&&Number.isFinite(i)?Te.clamp(i,-1,1):0}function Q_(i,t,e,n){t&&i&&!i.parent&&t.add(i),i.rotation.order="YXZ";const o=Z_(i),s=new Set,r={forward:null,right:null,sprint:null,crouch:null,jump:!1,yawDelta:0,pitchDelta:0,interact:!1,toggleLight:!1,attack:!1,pulse:!1};let a=!1,c=!1,l=!1,u=!1,h=0,f=!1,d=0,g=0,v=!1,p=-1,m=0,_=0,y=0,x=0,T=!1,b=0,R=0,E=0,S=It.PLAYER.EYE_HEIGHT,M=!1,C=0,O=0,F=0,V=null,q=null,Y="title";const ct=new z,J=new z,et={x:0,y:0,z:0},gt={moveSpeed:0,yawDelta:0,pitchDelta:0};function D($,yt){n&&typeof n.emit=="function"&&n.emit($,yt)}function K(){if(!(!e||typeof e.requestPointerLock!="function"))try{const $=e.requestPointerLock();$&&typeof $.catch=="function"&&$.catch(()=>{})}catch{}}function at(){try{document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}catch{}}function P(){a=!1,c=!1,l=!1,u=!1,h=0,d=0,g=0}function Q($){$&&$.progression&&$.progression.activeLore&&($.progression.activeLore=null,D("lore:close"))}function St(){f=!!(e&&document.pointerLockElement===e),f&&(v=!1,p=-1)}function Mt(){f=!1}function pt($){const yt=$.code;if(yt==="Escape"&&!$.repeat&&V){if(V.progression.activeLore){Q(V),$.preventDefault();return}if(V.screen==="playing"){at(),D("game:pause"),$.preventDefault();return}}if(J_($.target))return;const tt=!V||V.screen==="playing",ut=!!(V&&V.progression.activeLore);if(tt&&(yt==="Space"||yt==="ArrowUp"||yt==="ArrowDown"||yt==="ArrowLeft"||yt==="ArrowRight")&&$.preventDefault(),s.add(yt),!($.repeat||!V)){if(ut){(yt==="KeyE"||yt==="Enter")&&(Q(V),$.preventDefault());return}V.screen==="playing"&&(yt==="KeyE"?a=!0:yt==="KeyF"?c=!0:yt==="KeyQ"?u=!0:yt==="Space"?h=Nu:(yt==="KeyJ"||yt==="Enter"&&($.target===document.body||$.target===e))&&(l=!0))}}function At($){s.delete($.code)}function bt($){if(!(!V||V.screen!=="playing"||V.progression.activeLore)&&!(e&&$.target!==e)){if(f){$.button===0&&(l=!0);return}($.button===0||$.button===2)&&(v=!0,p=$.button,m=$.clientX,_=$.clientY,y=$.clientX,x=$.clientY,T=!1)}}function Ot($){if(!(!V||V.screen!=="playing"||V.progression.activeLore)){if(f){d-=($.movementX||0)*Lu,g-=($.movementY||0)*Lu;return}if(v){const yt=$.clientX-m,tt=$.clientY-_;m=$.clientX,_=$.clientY,Math.hypot($.clientX-y,$.clientY-x)>6&&(T=!0),d-=yt*Iu,g-=tt*Iu}}}function rt($){if(!v)return;const yt=$.button===0&&p===0&&!T;v=!1,p=-1,yt&&V&&V.screen==="playing"&&!V.progression.activeLore&&e&&$.target===e&&(l=!0,K())}function Et($){V&&V.screen==="playing"&&$.preventDefault()}function U(){s.clear(),v=!1,p=-1}function Vt(){document.hidden&&(s.clear(),v=!1,p=-1)}document.addEventListener("pointerlockchange",St),document.addEventListener("pointerlockerror",Mt),window.addEventListener("keydown",pt),window.addEventListener("keyup",At),window.addEventListener("mousemove",Ot),window.addEventListener("mouseup",rt),window.addEventListener("blur",U),document.addEventListener("visibilitychange",Vt),e&&(e.addEventListener("mousedown",bt),e.addEventListener("contextmenu",Et));function B($,yt,tt){const ut=It.PLAYER.RADIUS,Ft=It.WORLD_HALF-2;let xt=Te.clamp($,-Ft,Ft),G=Te.clamp(yt,-Ft,Ft);if(Array.isArray(tt))for(let qt=0;qt<2;qt++){for(let jt=0;jt<tt.length;jt++){const W=tt[jt];if(W){if(W.type==="cylinder"){const Ut=xt-W.x,ht=G-W.z,wt=ut+(W.r||0),Lt=Ut*Ut+ht*ht;if(Lt<wt*wt)if(Lt>1e-8){const Rt=Math.sqrt(Lt),Bt=(wt-Rt)/Rt;xt+=Ut*Bt,G+=ht*Bt}else xt+=wt}else if(W.type==="box"){const Ut=Te.clamp(xt,W.minX,W.maxX),ht=Te.clamp(G,W.minZ,W.maxZ),wt=xt-Ut,Lt=G-ht,Rt=wt*wt+Lt*Lt;if(Rt<ut*ut)if(Rt>1e-8){const Bt=Math.sqrt(Rt),ue=(ut-Bt)/Bt;xt+=wt*ue,G+=Lt*ue}else{const Bt=xt-W.minX,ue=W.maxX-xt,De=G-W.minZ,fe=W.maxZ-G,Fe=Math.min(Bt,ue,De,fe);Fe===Bt?xt=W.minX-ut:Fe===ue?xt=W.maxX+ut:Fe===De?G=W.minZ-ut:G=W.maxZ+ut}}}}xt=Te.clamp(xt,-Ft,Ft),G=Te.clamp(G,-Ft,Ft)}et.x=xt,et.z=G}function nt($,yt){const tt=yt&&yt.interactables;if(!Array.isArray(tt)||tt.length===0)return null;const ut=$.player,Ft=It.PLAYER.INTERACT_RANGE,xt=Ft*Ft,G=ct.x,Ht=ct.y,qt=ct.z;let jt=null,W=-1/0;for(let Ut=0;Ut<tt.length;Ut++){const ht=tt[Ut];if(!ht||ht.collected)continue;const wt=ht.x-ut.x,Lt=ht.y-(ut.y-.35),Rt=ht.z-ut.z,Bt=wt*wt+Lt*Lt+Rt*Rt;if(Bt>xt)continue;const ue=Math.sqrt(Bt),De=ue>1e-4?1/ue:0,fe=(wt*G+Lt*Ht+Rt*qt)*De;if(ue>2.1&&fe<.22||ue<=2.1&&fe<-.25)continue;const Fe=fe*1.45-ue*.42;Fe>W&&(W=Fe,jt=ht)}return jt}function L($,yt){const tt=Math.cos(yt);ct.set(-Math.sin($)*tt,Math.sin(yt),-Math.cos($)*tt)}function Z($,yt){const tt=$.player,ut=$.inventory,Ft=$.combat;Ft.swingCooldown=It.PLAYER.MELEE_COOLDOWN,Ft.isSwinging=!0,Ft.swingProgress=0;const xt=!!(ut.hasWeapon&&ut.weaponDurability>0);if(o.triggerSwing(xt),D("weapon:swing",{hasWeapon:xt}),tt.noiseLevel=Math.max(tt.noiseLevel,xt?.78:.48),yt&&typeof yt.alertNoise=="function"&&(et.x=tt.x,et.y=tt.y,et.z=tt.z,yt.alertNoise(et,xt?14:9)),!yt||typeof yt.handleMeleeHit!="function")return;J.set(tt.x,tt.y,tt.z),L(b,R);const G=yt.handleMeleeHit(J,ct,It.PLAYER.MELEE_RANGE,xt);G&&G.hit&&($.stats.hitsLanded+=1,G.repelled!==!1&&($.stats.monstersRepelled+=1),xt&&!G.parried&&(ut.weaponDurability=Math.max(0,ut.weaponDurability-1)),F=Math.min(.08,F+(G.parried?.048:.026)),D("weapon:hit",{result:G,hasWeapon:xt,durability:ut.weaponDurability}),xt&&!G.parried&&ut.weaponDurability===0&&D("weapon:broken",{weaponName:ut.weaponName}))}function N($,yt,tt){const ut=$.player,Ft=$.combat;Ft.pulseCooldown=It.PULSE_COOLDOWN,Ft.pulseActiveTimer=3.5,ut.sanity=Math.max(5,ut.sanity-It.PULSE_SANITY_COST),et.x=ut.x,et.y=ut.y-.25,et.z=ut.z,tt&&typeof tt.revealPulse=="function"&&tt.revealPulse(et,65);let xt=null;if(yt&&typeof yt.getNearestUncollectedShard=="function"){const G=yt.getNearestUncollectedShard(ut.x,ut.z);if(G){const Ht=typeof yt.getHeightAt=="function"?yt.getHeightAt(G.x,G.z)+1.4:1.4;xt={x:G.x,y:Ht,z:G.z,name:G.name,isPortal:!!G.isPortal}}}o.triggerPulse(),D("void:pulse",{origin:{x:ut.x,y:ut.y-.25,z:ut.z},targetPos:xt})}function A($,yt){if($.progression.activeLore){Q($);return}if(!yt||typeof yt.consumeInteractable!="function")return;const tt=nt($,yt);if(!tt)return;let ut=!1;const Ft=()=>{ut=!0},xt=n&&typeof n.on=="function"&&typeof n.off=="function";xt&&n.on("item:pickup",Ft);let G;try{G=yt.consumeInteractable(tt.id,$)}finally{xt&&n.off("item:pickup",Ft)}G&&G.ok&&(tt.type==="lore"?!$.progression.activeLore&&tt.loreTitle&&($.progression.activeLore={title:tt.loreTitle,body:tt.loreBody||"",poster:tt.poster,aside:tt.aside},D("lore:open",$.progression.activeLore)):ut||D("item:pickup",{id:tt.id,type:tt.type,kind:G.kind||tt.type,message:G.message,tone:G.tone||"neutral"}))}function w($,yt){if(!yt||typeof yt.getNearestUncollectedShard!="function"){$.combat.nearestShardBearing=0;return}const tt=yt.getNearestUncollectedShard($.player.x,$.player.z);if(!tt){$.combat.nearestShardBearing=0;return}const ut=tt.x-$.player.x,Ft=tt.z-$.player.z,xt=-Math.sin(b),G=-Math.cos(b),Ht=Math.cos(b),qt=-Math.sin(b),jt=ut*xt+Ft*G,W=ut*Ht+Ft*qt;$.combat.nearestShardBearing=Math.atan2(W,jt)}function j($){i.position.set($.x,$.y,$.z),i.rotation.order="YXZ",i.rotation.y=b,i.rotation.x=Te.clamp(R+F,-Zo,Zo)}function st($,yt,tt,ut,Ft){V=tt,ut&&(q=ut);const xt=Math.min(Math.max($||.016,.001),.1),G=tt.player,Ht=tt.inventory,qt=tt.combat;if(Y==="playing"&&tt.screen!=="playing"&&(at(),v=!1,p=-1,P()),Y=tt.screen,tt.screen==="title"){gt.moveSpeed=0,gt.yawDelta=0,gt.pitchDelta=0,o.update(xt,yt,tt,gt);return}if(tt.screen!=="playing"){P(),gt.moveSpeed=0,gt.yawDelta=0,gt.pitchDelta=0,o.update(xt,yt,tt,gt);return}if(G.health<=0){G.health=0,tt.screen="gameover",at(),D("game:gameover",{reason:tt.deathReason});return}if(F=Math.max(0,F-xt*.24),G.damageFlash=Math.max(0,G.damageFlash-xt*1.85),G.staticIntensity=Math.max(0,G.staticIntensity-xt*.35),qt.swingCooldown>0&&(qt.swingCooldown=Math.max(0,qt.swingCooldown-xt)),qt.isSwinging&&(qt.swingProgress+=xt/It.PLAYER.MELEE_COOLDOWN,qt.swingProgress>=1&&(qt.swingProgress=0,qt.isSwinging=!1)),qt.pulseCooldown>0&&(qt.pulseCooldown=Math.max(0,qt.pulseCooldown-xt)),qt.pulseActiveTimer>0&&(qt.pulseActiveTimer=Math.max(0,qt.pulseActiveTimer-xt)),Ht.hasFlashlight&&Ht.flashlightOn&&(Ht.battery=Math.max(0,Ht.battery-$_*xt),Ht.battery<=0&&(Ht.battery=0,Ht.flashlightOn=!1,D("flashlight:toggle",{on:!1,battery:0,depleted:!0}))),tt.progression.activeLore){r.interact&&(r.interact=!1,Q(tt)),tt.progression.activePrompt=null,G.vx=0,G.vz=0,G.isSprinting=!1,P(),j(G),gt.moveSpeed=0,gt.yawDelta=0,gt.pitchDelta=0,o.update(xt,yt,tt,gt);return}let jt=d+r.yawDelta,W=g+r.pitchDelta;d=0,g=0,r.yawDelta=0,r.pitchDelta=0,s.has("ArrowLeft")&&(jt+=Du*xt),s.has("ArrowRight")&&(jt-=Du*xt),s.has("ArrowUp")&&(W+=Uu*xt),s.has("ArrowDown")&&(W-=Uu*xt),b+=jt,R=Te.clamp(R+W,-Zo,Zo),G.yaw=b,G.pitch=R,L(b,R);let Ut=(s.has("KeyW")?1:0)-(s.has("KeyS")?1:0),ht=(s.has("KeyD")?1:0)-(s.has("KeyA")?1:0);r.forward!==null&&(Ut=r.forward),r.right!==null&&(ht=r.right);const wt=r.crouch!==null?!!r.crouch:s.has("KeyC")||s.has("ControlLeft")||s.has("ControlRight"),Lt=r.sprint!==null?!!r.sprint:s.has("ShiftLeft")||s.has("ShiftRight");r.jump?(h=Nu,r.jump=!1):h>0&&(h=Math.max(0,h-xt));let Rt=Math.hypot(Ut,ht);Rt>1&&(Ut/=Rt,ht/=Rt,Rt=1),G.stamina<=.1?M=!0:G.stamina>=12&&(M=!1);const Bt=Rt>.1&&Lt&&!wt&&!M;if(G.isCrouching=wt,G.isSprinting=Bt,G.isSprinting)G.stamina=Math.max(0,G.stamina-22*xt);else{const ft=Rt>.1?13:20;G.stamina=Math.min(G.maxStamina,G.stamina+ft*xt)}const ue=G.isCrouching?It.PLAYER.CROUCH_HEIGHT:It.PLAYER.EYE_HEIGHT;S+=(ue-S)*Math.min(1,xt*11);const De=-Math.sin(b),fe=-Math.cos(b),Fe=Math.cos(b),Pn=-Math.sin(b),Oi=G.isCrouching?It.PLAYER.CROUCH_SPEED:G.isSprinting?It.PLAYER.SPRINT_SPEED:It.PLAYER.WALK_SPEED,no=(De*Ut+Fe*ht)*Oi,Kn=(fe*Ut+Pn*ht)*Oi,io=Rt>.05?G.isGrounded?18:6.5:G.isGrounded?14:2.5,xn=Math.min(1,xt*io);G.vx+=(no-G.vx)*xn,G.vz+=(Kn-G.vz)*xn;const kn=G.x,Vi=G.z,oo=G.x+G.vx*xt,Jn=G.z+G.vz*xt;B(oo,Jn,ut?ut.colliders:null),G.x=et.x,G.z=et.z;const En=Math.hypot(G.x-kn,G.z-Vi),Ln=En/xt;tt.stats.distanceWalked+=En;const ai=ut&&typeof ut.getHeightAt=="function"?ut.getHeightAt(G.x,G.z):0;h>0&&G.isGrounded&&(G.vy=It.PLAYER.JUMP_SPEED,G.isGrounded=!1,h=0),G.isGrounded?E-ai<=.45?(E=ai,G.vy=0):G.isGrounded=!1:(G.vy-=It.PLAYER.GRAVITY*xt,E+=G.vy*xt,E<=ai&&(E=ai,G.vy=0,G.isGrounded=!0)),G.y=E+S;const Po=ut&&typeof ut.isInsideCabin=="function"?ut.isInsideCabin(G.x,G.z):!1;if(G.isGrounded&&Ln>.55){C+=En;const ft=G.isSprinting?2.9:G.isCrouching?1.85:2.25;C>=ft&&(C-=ft,D("player:footstep",{surface:Po?"wood":"dirt",sprinting:G.isSprinting}))}const bs=Ln<.3?G.isCrouching?.03:.05:G.isCrouching?.16:G.isSprinting?.96:.42;G.noiseLevel+=(bs-G.noiseLevel)*Math.min(1,xt*7),G.isSprinting&&Ln>4.5?(O-=xt,O<=0&&(O=j_,Ft&&typeof Ft.alertNoise=="function"&&(et.x=G.x,et.y=G.y,et.z=G.z,Ft.alertNoise(et,26)))):O=Math.min(O,.12);const I=tt.progression.voidCorruption||0;Po?G.sanity=Math.min(G.maxSanity,G.sanity+3.2*xt):(!Ht.flashlightOn||Ht.battery<=0)&&(G.sanity=Math.max(5,G.sanity-(.28+I*.45)*xt));const it=1-G.health/Math.max(1,G.maxHealth),mt=1-G.sanity/Math.max(1,G.maxSanity),vt=Te.clamp(62+it*36+mt*28+G.staticIntensity*34+(G.isSprinting?22:0)+I*12,60,160);G.heartbeatRate+=(vt-G.heartbeatRate)*Math.min(1,xt*2.5),j(G);const ot=c||r.toggleLight,kt=a||r.interact,k=l||r.attack,X=u||r.pulse;c=!1,a=!1,l=!1,u=!1,r.toggleLight=!1,r.interact=!1,r.attack=!1,r.pulse=!1,ot&&Ht.hasFlashlight&&Ht.battery>0&&(Ht.flashlightOn=!Ht.flashlightOn,D("flashlight:toggle",{on:Ht.flashlightOn,battery:Ht.battery})),kt&&A(tt,ut),k&&qt.swingCooldown<=0&&Z(tt,Ft),X&&qt.pulseCooldown<=0&&N(tt,ut,Ft);const H=nt(tt,ut);if(tt.progression.activePrompt=H?{id:H.id,type:H.type,label:H.label,key:"E"}:null,w(tt,ut),tt.progression.portalOpen===!0&&Math.hypot(G.x-It.PORTAL_POS.x,G.z-It.PORTAL_POS.z)<K_){tt.screen="victory",at(),D("game:victory",{elapsed:tt.elapsed,shards:tt.progression.shardsCollected});return}j(G),gt.moveSpeed=G.isGrounded?Ln:Ln*.35,gt.yawDelta=jt,gt.pitchDelta=W,o.update(xt,yt,tt,gt)}function _t($,yt,tt=0,ut=0){b=tt,R=Te.clamp(ut,-Zo,Zo),F=0;const Ft=q&&typeof q.getHeightAt=="function"?q.getHeightAt($,yt):E;E=Ft,V&&(V.player.x=$,V.player.z=yt,V.player.y=Ft+S,V.player.yaw=b,V.player.pitch=R,V.player.vx=0,V.player.vy=0,V.player.vz=0,V.player.isGrounded=!0),i.position.set($,Ft+S,yt),i.rotation.order="YXZ",i.rotation.y=b,i.rotation.x=R}function lt($){if(!$||$.clear===!0){r.forward=null,r.right=null,r.sprint=null,r.crouch=null,r.jump=!1,r.yawDelta=0,r.pitchDelta=0,r.interact=!1,r.toggleLight=!1,r.attack=!1,r.pulse=!1;return}"forward"in $&&(r.forward=$.forward===null?null:Fu($.forward)),"right"in $&&(r.right=$.right===null?null:Fu($.right)),"sprint"in $&&(r.sprint=$.sprint===null?null:!!$.sprint),"crouch"in $&&(r.crouch=$.crouch===null?null:!!$.crouch),$.jump&&(r.jump=!0),typeof $.yawDelta=="number"&&Number.isFinite($.yawDelta)&&(r.yawDelta+=$.yawDelta),typeof $.pitchDelta=="number"&&Number.isFinite($.pitchDelta)&&(r.pitchDelta+=$.pitchDelta),$.interact&&(r.interact=!0),$.toggleLight&&(r.toggleLight=!0),$.attack&&(r.attack=!0),$.pulse&&(r.pulse=!0)}function zt($){if(s.clear(),P(),lt({clear:!0}),v=!1,p=-1,M=!1,C=0,O=0,F=0,b=0,R=0,E=q&&typeof q.getHeightAt=="function"?q.getHeightAt(It.SPAWN_POS.x,It.SPAWN_POS.z):0,S=It.PLAYER.EYE_HEIGHT,$){V=$;const yt=$.player;yt.x=It.SPAWN_POS.x,yt.z=It.SPAWN_POS.z,yt.y=E+It.PLAYER.EYE_HEIGHT,yt.yaw=0,yt.pitch=0,yt.vx=0,yt.vy=0,yt.vz=0,yt.isGrounded=!0,yt.isSprinting=!1,yt.isCrouching=!1,yt.noiseLevel=0,yt.damageFlash=0,yt.staticIntensity=0,yt.heartbeatRate=62,$.progression.activePrompt=null,$.progression.activeLore=null,j(yt)}else i.position.set(It.SPAWN_POS.x,E+It.PLAYER.EYE_HEIGHT,It.SPAWN_POS.z),i.rotation.order="YXZ",i.rotation.y=0,i.rotation.x=0;o.reset()}function Dt(){at(),document.removeEventListener("pointerlockchange",St),document.removeEventListener("pointerlockerror",Mt),window.removeEventListener("keydown",pt),window.removeEventListener("keyup",At),window.removeEventListener("mousemove",Ot),window.removeEventListener("mouseup",rt),window.removeEventListener("blur",U),document.removeEventListener("visibilitychange",Vt),e&&(e.removeEventListener("mousedown",bt),e.removeEventListener("contextmenu",Et)),o.dispose()}return{flashlight:o.flashlightSpot,setShadows:o.setShadows,update:st,setPosition:_t,setExternalInput:lt,reset:zt,dispose:Dt}}const tM="modulepreload",eM=function(i,t){return new URL(i,t).href},zu={},nM=function(t,e,n){let o=Promise.resolve();if(e&&e.length>0){let r=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");o=r(e.map(u=>{if(u=eM(u,n),u in zu)return;zu[u]=!0;const h=u.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(!!n)for(let v=a.length-1;v>=0;v--){const p=a[v];if(p.href===u&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":tM,h||(g.as="script"),g.crossOrigin="",g.href=u,l&&g.setAttribute("nonce",l),document.head.appendChild(g),h)return new Promise((v,p)=>{g.addEventListener("load",v),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return o.then(r=>{for(const a of r||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},te=44100,Qe=Math.PI*2;function me(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const le=i=>new Float32Array(Math.ceil(i*te)),Ol=(i,t,e)=>i<t?t:i>e?e:i,Ce=(i,t,e)=>{const n=Ol((e-i)/(t-i),0,1);return n*n*(3-2*n)},ye=(i,t,e)=>t+(e-t)*i();function sn(i){return t=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++){const[n,o]=i[e];if(t<n){const[s,r]=i[e-1];return r+(o-r)*Ce(0,1,(t-s)/(n-s))}}return i[i.length-1][1]}}function Ie(i,t,e=0){const n=e?Math.max(2,Math.round(e*t)):4096,o=e?n/e:t,s=Array.from({length:n},()=>i());return r=>{const a=r*o,c=Math.floor(a),l=a-c,u=l*l*(3-2*l);return s[(c%n+n)%n]*(1-u)+s[((c+1)%n+n)%n]*u}}function ve(i,t){const e=le(i);for(let n=0;n<e.length;n++)e[n]=t()*2-1;return e}function Ro(i,t){const e=le(i);let n=0,o=0,s=0,r=0,a=0,c=0;for(let l=0;l<e.length;l++){const u=t()*2-1;n=.99886*n+u*.0555179,o=.99332*o+u*.0750759,s=.969*s+u*.153852,r=.8665*r+u*.3104856,a=.55*a+u*.5329522,c=-.7616*c-u*.016898,e[l]=(n+o+s+r+a+c+u*.5362)*.16}return e}function $t(i,t,e,n=.707){const o=new Float32Array(i.length),s=typeof e=="function",r=1/n;let a=0,c=0,l=0,u=0,h=0,f=0;for(let d=0;d<i.length;d++){if(d===0||s&&(d&15)===0){const m=Ol(s?e(d/te):e,10,te*.46);a=Math.tan(Math.PI*m/te),c=1/(1+a*(a+r)),l=a*c,u=a*l}const g=i[d]-f,v=c*h+l*g,p=f+l*h+u*g;h=2*v-h,f=2*p-f,o[d]=t==="lp"?p:t==="bp"?v*r:i[d]-r*v-p}return o}function ee(i,t){for(let e=0;e<i.length;e++)i[e]*=t(e/te);return i}function Wt(i,t,e=0,n=1){const o=Math.round(e*te),s=Math.min(t.length,i.length-o);for(let r=Math.max(0,-o);r<s;r++)i[o+r]+=t[r]*n;return i}function Bn(i,t){const e=1/Math.tanh(t);for(let n=0;n<i.length;n++)i[n]=Math.tanh(i[n]*t)*e;return i}function An(i,t,e=new Float32Array(i.length)){for(const[n,o,s]of t){if(n>te*.45)continue;const r=Math.exp(-6.91/(o*te)),a=2*r*Math.cos(Qe*n/te),c=-r*r,l=s*(1-r)*2;let u=0,h=0,f=0,d=0;for(let g=0;g<i.length;g++){const v=l*(i[g]-f)+a*u+c*h;f=d,d=i[g],h=u,u=v,e[g]+=v}}return e}const Oe=(i,t=.001)=>e=>e<t?e/t:Math.exp(-6.91*(e-t)/i);function Se(i,t=.9,e=.004){const n=$t(i,"hp",22,.7);let o=1e-9;for(let r=0;r<n.length;r++)o=Math.max(o,Math.abs(n[r]));const s=Math.max(1,Math.round(e*te));for(let r=0;r<n.length;r++)n[r]*=t/o*Math.min(1,r/Math.min(s,40),(n.length-1-r)/s);return n}function ws(i,t=1.5){const e=Math.round(t*te),n=i.length-e,o=i.slice(0,n);for(let s=0;s<e;s++){const r=s/e*Math.PI*.5;o[s]=i[s]*Math.sin(r)+i[n+s]*Math.cos(r)}return o}function Gh(i,t){const e=i.slice(0,Math.floor(t*te)),n=e.length;for(let o=0;o<n;o++)e[o]*=Math.min(1,(n-o)/(n*.45));return e}function Wh(i,t,e=.9){const n=le(t*1.3);let o=0;for(let s=0;s<n.length;s++){const r=s/te;o+=Qe*i*(1+e*Math.exp(-r*55))/te,n[s]=Math.sin(o)*Oe(t,.002)(r)}return n}function To(i,t){let e=0;for(let o=0;o<i.length;o++)e+=i[o]*i[o];const n=t/Math.sqrt(e/i.length+1e-12);for(let o=0;o<i.length;o++)i[o]=Math.tanh(i[o]*n*.9)/.9;return i}function Vn(i,t,{count:e,at:n,f:o,q:s=2.5,len:r=[4e-4,.002],gain:a=1,skew:c=3}){for(let l=0;l<e;l++){const u=n(t),h=a*Math.pow(t(),c)*(t()<.5?-1:1),f=ye(t,o[0],o[1]),d=Qe*f/te,g=Math.exp(-1/(ye(t,r[0],r[1])*te*s)),v=Math.floor(u*te);let p=h,m=t()*Qe;for(let _=v;_<i.length&&Math.abs(p)>1e-5;_++)_>=0&&(i[_]+=p*Math.sin(m)*(.7+.6*t())),m+=d,p*=g}return i}function Vl(i){const t=me(i),e=le(.42),n=ye(t,.085,.125);for(const[o,s]of[[.002,1],[n,.55]]){const r=ee(ve(.2,t),Oe(ye(t,.03,.05),.003)),a=$t(r,"lp",ye(t,95,135),1.3);Wt(e,a,o,9*s),Wt(e,$t(ee(ve(.2,t),Oe(.09,.008)),"bp",ye(t,320,520),.8),o,.85*s)}return Vn(e,t,{count:210,at:o=>.004+Math.pow(o(),1.7)*.11,f:[900,5200],gain:.5}),Vn(e,t,{count:170,at:o=>n+(o()+o())*.075,f:[1500,8200],gain:.42}),Vn(e,t,{count:7,at:o=>n+o()*.13,f:[700,2400],len:[6e-4,.0016],gain:.7,skew:2}),Se($t(e,"lp",8200),.85,.05)}const iM=[[78,.16,1],[131,.2,.9],[204,.15,.75],[318,.12,.55],[467,.09,.4],[702,.07,.28],[1130,.05,.18],[1890,.03,.1]],ri=(i,t,e=.05,n=1)=>i.map(([o,s,r])=>[o*n*(1+(t()-.5)*2*e),s*ye(t,.8,1.25),r*ye(t,.6,1.2)]);function ma(i,t,e,n,o){const s=le(i);let r=.005;for(;r<i-.02;){const a=ye(t,.45,1)*o(r),c=Math.floor(r*te),l=Math.floor(ye(t,6,26));for(let u=0;u<l&&c+u<s.length;u++)s[c+u]+=a*(1-u/l)*(t()*.7+.5);r+=1/Math.max(3,e(r))*ye(t,.72,1.3)}return An(s,n)}function er(i,t=1){const e=me(i),n=ye(e,.9,1.9),o=ye(e,55,120),s=sn([[0,o*.3],[n*.35,o],[n*.6,o*.62],[n*.8,o*.9],[n,14]]),r=sn([[0,0],[n*.12,.7],[n*.5,1],[n*.8,.55],[n,0]]),a=ri([[410,.05,.6],[690,.06,1],[1060,.045,.9],[1580,.035,.6],[2350,.025,.4],[3400,.018,.22]],e,.12,t);return Se(ma(n+.15,e,s,a,r),.7,.05)}function Xh(i){const t=me(i),e=le(.55),n=ri(iM,t,.08),o=le(.55);for(const[r,a,c]of[[.002,1,.006],[ye(t,.09,.13),.42,.009]])Wt(o,$t(ee(ve(.05,t),Oe(c,8e-4)),"lp",2600),r,a);An(o,n,e);let s=0;for(const r of e)s=Math.max(s,Math.abs(r));for(let r=0;r<e.length;r++)e[r]/=s;return Vn(e,t,{count:60,at:r=>.003+r()*.17,f:[1200,5200],gain:.09}),t()<.45&&Wt(e,Gh(er(i+91,.8),.45),.06,.13),Se(e,.85,.08)}function Yh(i){const t=me(i),e=le(.7),n=3+Math.floor(t()*4);let o=.004;for(let s=0;s<n;s++){const r=ee(ve(.12,t),Oe(ye(t,.004,.012),2e-4)),a=s===1?1:ye(t,.15,.5);Wt(e,An(r,ri([[520,.05,1],[1240,.04,1],[2300,.025,.8],[4100,.015,.6]],t,.2)),o,a*9),Wt(e,r,o,a*.5),o+=ye(t,.012,.09)}return Vn(e,t,{count:120,at:s=>.05+Math.pow(s(),2)*.5,f:[1100,6e3],gain:.16}),Se(e,.85,.1)}function Zh(i){const n=me(i),o=Ie(n,.33,21),s=Ie(n,1.4,21),r=a=>Ol(o(a)*.8+s(a)*.3-.08,0,1);return[0,1].map(a=>{const c=me(i+7+a*31),l=a*.35,u=v=>r((v-l+21)%21),h=Ro(24,c),f=ve(24,c),d=ee($t(h,"lp",v=>110+u(v)*260,.7),v=>.16+u(v)*.5);Wt(d,ee($t(h,"bp",v=>260+u(v)*430,.9),v=>.3+Math.pow(u(v),1.5)*1.9));const g=Ie(c,9);return Wt(d,ee($t($t(f,"hp",1500),"lp",v=>2600+u(v)*4200,.6),v=>.012+Math.pow(u(v),2.2)*(.2+.16*g(v)))),Wt(d,ee($t($t(h,"bp",v=>520+u(v)*330+a*40,14),"bp",v=>520+u(v)*330+a*40,6),v=>Math.pow(u(v),3)*.7)),To($t(ws(d,3),"hp",70),.13)})}function $h(i){const e=le(18),n=le(18),o=me(i),s=(r,a,c,l)=>{const u=e.length,h=Math.floor(a*te),f=Math.cos(c*Math.PI*.5)*l,d=Math.sin(c*Math.PI*.5)*l,g=Math.floor((c-.5)*26);for(let v=0;v<r.length;v++)e[(h+v+Math.max(0,g)+u)%u]+=r[v]*f,n[(h+v+Math.max(0,-g)+u)%u]+=r[v]*d};for(let r=0;r<9;r++){const a=ye(o,3900,5100),c=o(),l=Math.pow(ye(o,.16,.8),2),u=18/Math.round(18/ye(o,.42,.95)),h=3+Math.floor(o()*2),f=Ie(o,.35,18);for(let d=o()*u;d<18;d+=u){if(f(d)<.32)continue;const g=le(.024*h+.03);for(let v=0;v<h;v++){const p=Math.floor(v*.0225*te);for(let m=0;m<.016*te;m++){const _=m/(.016*te),y=Math.pow(Math.sin(Math.PI*Math.pow(_,.7)),2)*(.55+.2*v);g[p+m]+=y*Math.sin(Qe*(a-260*_)*(m/te))*(.85+.3*o())}}s(g,d+(o()-.5)*.03,c,l),s($t(g,"lp",3600),d+.021+o()*.01,1-c*.8,l*.22)}}for(const[r,a]of[[2870,.22],[3120,.81]]){const c=Ie(o,.4,18),l=le(18);let u=0;for(let h=0;h<l.length;h++){const f=h/te;u+=Qe*(r+14*Math.sin(Qe*f*(5/18)))/te,l[h]=Math.sin(u)*Math.pow(.5+.5*Math.sin(Qe*f*Math.round(846)/18),2)*(.25+c(f))}s(l,0,a,.03)}for(const[r,a,c,l]of[[2.4,3.6,590,.12],[9.1,4.8,545,.18],[6.7,2.2,640,.9],[14.8,2.5,612,.86]]){const u=le(a);let h=0;for(let f=0;f<u.length;f++){const d=f/te;h+=Qe*c/te;const g=Math.pow(Math.max(0,Math.sin(Qe*d*15.5)),1.5);u[f]=(Math.sin(h)+.3*Math.sin(2*h+.4))*g*Ce(0,.5,d)*Ce(a,a-.25,d)}s($t(u,"lp",1100),r,l,.075)}return[To(e,.05),To(n,.05)]}function jh(i){const n=me(i),o=Ie(n,7),s=Ie(n,.8,11),r=ee($t(Ro(12,n),"lp",c=>220+s(c)*420,.7),c=>(.4+o(c)*.8)*.5);Wt(r,ee($t(ve(12,n),"bp",3800,.5),c=>.03+.05*s(c)));const a=le(12);Vn(a,n,{count:420,at:c=>c()*12,f:[600,6500],len:[5e-4,.003],gain:.9,skew:7});for(let c=0;c<9;c++){const l=n()*11;Wt(a,An(ee(ve(.1,n),Oe(.006,3e-4)),ri([[340,.05,1],[820,.04,1],[1700,.03,.7]],n,.2)),l,5),Vn(a,n,{count:24,at:u=>l+u()*u()*.35,f:[1800,7e3],gain:.3})}return Wt(r,a,0,.8),To($t(ws(r,1),"hp",90),.07)}function Kh(i){return[0,1].map(n=>{const o=me(i+n*17),s=Ro(27,o),r=le(27);[31.3,44.9,58.1,83.7,97.3,139,187,263,341,487,733,1019].forEach((u,h)=>{const f=Ie(o,.16+h*.03,24),d=Ie(o,.1,24),g=$t(s,"bp",v=>u*(.97+.06*d(v))*(1+n*.006),26+h*3);Wt(r,ee(g,v=>Math.pow(f(v),2.2)),0,h<3?2.6:5.5+h*.9)});const c=Ie(o,.7,24);Wt(r,ee($t(s,"lp",75,1),u=>.35+.7*c(u)));const l=ma(27,o,u=>7+16*c(u),[[118,.5,1],[277,.4,.8],[619,.3,.45],[1370,.2,.2]],u=>Math.pow(c(u),4));return Wt(r,l,0,2.2),To($t(Bn(ws(r,3),1.2),"hp",38),.15)})}function Jh(i){return[0,1].map(n=>{const o=me(i+n*5),s=Ro(12+1.5,o),r=l=>.5+.5*Math.sin(Qe*l*(8/12)+n*Math.PI*.5),a=ee($t(s,"lp",l=>150+r(l)*420,1.3),()=>.9);Wt(a,ee($t(s,"bp",l=>420+r(l)*900,2.2),l=>.8+2*r(l)));const c=Ie(o,.5,12);for(const[l,u,h]of[[610,18,1.6],[980,20,1],[2450,16,.4]])Wt(a,ee($t(s,"bp",f=>l*(.94+.12*c(f)),u),f=>c(f)*c(f)),0,h*2.4);return To($t(ws(a,1.5),"hp",50),.18)})}function Bl(i){const n=me(i),o=ve(7+.5,n),s=Ie(n,23),r=Ie(n,1.7,7),a=ee($t($t(o,"hp",500),"lp",5200),u=>.25+.75*Ce(.35,.6,s(u)));Vn(a,n,{count:700,at:u=>u()*(7+.5),f:[700,4200],gain:2.2,skew:4});let c=0;for(let u=0;u<a.length;u++){const h=u/te;c+=Qe*(500+2300*Math.pow(r(h),2))/te,a[u]+=Math.sin(c)*.14*Ce(.4,.8,r(h+1.3))}const l=zi({sec:7+.5,seed:i+3,f0:u=>105+30*r(u*2),jitter:.03,breath:.3,formants:cf(me(i+9),7+.5),env:u=>Ce(.45,.6,r(u*1.9+2))});return Wt(a,$t(l,"bp",1300,.8),0,.5),To(Bn(ws(a,.5),1.6),.13)}function Qh(){const i=me(5),t=le(.62);for(const[e,n,o,s]of[[.01,48,1,.13],[.235,63,.72,.09]]){const r=le(.3);let a=0;for(let c=0;c<r.length;c++){const l=c/te;a+=Qe*n*(1+.9*Math.exp(-l*45))/te,r[c]=Math.sin(a)*Oe(s*2.4,.007)(l)}Wt(r,$t(ee(ve(.3,i),Oe(.05,.004)),"lp",170,1),0,1.6),Wt(t,r,e,o)}return Se($t(Bn(t,5),"lp",520),.9,.05)}function Kr(i,t){const e=me(i),n=t?ye(e,.5,.62):ye(e,.62,.8),o=ve(n,e),s=sn(t?[[0,0],[n*.6,1],[n*.86,.7],[n,0]]:[[0,0],[n*.13,1],[n*.45,.5],[n,0]]),r=Ie(e,26),a=le(n),c=t?[[850,5,.6],[1750,6,1],[3300,5,.75],[5600,3,.35]]:[[560,4,1],[1250,5,.9],[2500,5,.45],[4300,3,.16]];for(const[l,u,h]of c)Wt(a,$t(o,"bp",f=>l*(t?.92+.2*(f/n):1.08-.2*(f/n)),u),0,h);return Wt(a,$t(o,"lp",900),0,.08),Se(ee($t(a,"lp",t?5200:3600),l=>s(l)*(.75+.4*r(l))),.6,.03)}function ul(i){const t=me(i?41:42),e=le(.16),n=[[430,.02,.8],[1480,.014,.8],[2350,.012,1],[3900,.009,.9],[6100,.006,.6]];for(const[o,s]of i?[[.002,.35],[.031,1]]:[[.002,.8],[.024,.4]]){const r=ee(ve(.05,t),Oe(.0022,1e-4));Wt(e,An(r,ri(n,t,.1,i?1:.9)),o,s*8),Wt(e,r,o,s*.12)}return Se(e,.7,.03)}function tf(i){const t=me(i),e=.42,n=ye(t,.13,.17),o=a=>Math.exp(-Math.pow((a-n)/.058,2)),s=ve(e,t),r=ee($t(s,"bp",a=>240+1500*o(a),2.2),a=>Math.pow(o(a),1.6));return Wt(r,ee($t(s,"bp",a=>700+3600*o(a),5),a=>Math.pow(o(a),3)),0,.35),Wt(r,ee($t(s,"lp",300),a=>o(a-.02)),0,.6),Se(r,.7,.05)}function kl(i){const t=me(i),e=le(.6);Wt(e,$t(ee(ve(.3,t),Oe(.07,.0015)),"lp",s=>900*Math.exp(-s*30)+110,1.1),.002,3.4),Wt(e,Wh(ye(t,74,92),.17),.002,1.1);const n=Ie(t,48),o=Ie(t,17);return Wt(e,ee($t(ve(.34,t),"bp",s=>380+1500*o(s),4),s=>Math.pow(n(s),3)*Oe(.3,.012)(s)),.022,1.15),Vn(e,t,{count:22,at:s=>.004+s()*.05,f:[900,3400],len:[.001,.003],gain:.8}),An(ee(ve(.6,t),Oe(.004,2e-4)),[[1870,.12,.12],[3240,.09,.1],[5150,.06,.07]],e),Se($t(Bn(e,1.8),"lp",6500),.95,.08)}const gs=[[617,.5,.5],[1093,.8,.7],[1871,1.1,1],[2963,.9,.85],[4337,.65,.6],[6151,.45,.4],[8237,.3,.25]];function ef(){const i=me(77),t=le(1.9),e=ee(ve(1.9,i),Oe(.005,1e-4));An(e,ri(gs,i,.03),t);let n=0;for(const o of t)n=Math.max(n,Math.abs(o));for(let o=0;o<t.length;o++)t[o]=t[o]/n*.8;Wt(t,$t(ee(ve(.2,i),Oe(.03,3e-4)),"lp",3200),0,1.1);for(const[o,s]of[[.46,.4],[.61,.24],[.7,.12]]){const r=ee(ve(.5,i),Oe(.003,2e-4));Wt(t,An(r,ri(gs,i,.02,1.62).map(([a,c,l])=>[a,c*.16,l])),o,s*6),Vn(t,i,{count:50,at:a=>o+a()*.09,f:[900,5e3],gain:.14*s*4})}return Se(t,.9,.3)}function nf(){const i=me(301),t=le(2.1);for(const[e,n]of[[.03,.5],[.72,.46],[1.36,.6]]){const o=ve(n+.25,i),s=c=>Ce(0,.07,c)*Ce(n,n-.09,c),r=Ie(i,170),a=ee($t(o,"bp",c=>2700+2600*(c/n),1.4),c=>s(c)*(.45+.8*r(c)));Wt(t,a,e,.5),Wt(t,An(a,ri(gs,i,.01)),e,1.5),Wt(t,$t(a,"lp",900),e,.5)}return Se(t,.6,.15)}function Jr(i,t){const e=me(i),n=t?.7:.45,o=le(n),s=Ie(e,t?15:11),r=c=>Ce(0,.04,c)*Ce(n,n*.45,c);Wt(o,ee($t(ve(n,e),"bp",t?3900:1500,.6),c=>r(c)*Math.pow(s(c),2.2)),0,t?.4:.9);const a=Array.from({length:t?9:4},()=>Math.pow(e(),1.3)*n*.8);return Vn(o,e,{count:t?420:90,at:c=>a[Math.floor(c()*a.length)]+c()*c()*.08,f:t?[1700,9e3]:[500,2600],gain:t?.42:.2}),t||Wt(o,$t(ee(ve(.1,e),Oe(.03,.002)),"lp",420),.05,1.4),Se(o,.6,.06)}function of(){const i=me(19),t=le(.9);Wt(t,Jr(20,!1),0,.5);const e=ee(ve(.8,i),Oe(.003,2e-4));Wt(t,An(e,gs.map(([o,s,r])=>[o*1.04,s*.35,r])),.11,5);const n=ve(.3,i);return Wt(t,An(ee($t(n,"hp",2500),o=>Ce(0,.05,o)*Ce(.3,.1,o)),gs.map(([o,s,r])=>[o,s*.4,r])),.17,1.2),Se(t,.65,.2)}function sf(){const i=me(88),t=le(4.2),e=[[611,2.4,.4],[1187,3.2,1],[1193.4,3,.9],[1931,2.6,.7],[1940,2.2,.6],[2777,2,.5],[3643,1.5,.4],[5179,1,.3],[7013,.6,.2]],n=An(ee(ve(3.4,i),Oe(.006,3e-4)),e);let o=0;for(const r of n)o=Math.max(o,Math.abs(r));const s=le(.75);for(let r=0;r<s.length;r++)s[r]=n[s.length-1-r]/o*Math.pow(r/s.length,2.4);return Wt(t,s,0,.5),Wt(t,n,.75,.75/o),Vn(t,i,{count:90,at:r=>.75+r()*r()*.5,f:[3e3,9500],len:[.002,.006],gain:.12}),Wt(t,$t(ee(ve(1.4,i),Oe(.9,.01)),"lp",85,1.4),.75,3),Se(t,.7,.4)}function rf(){const i=me(9),t=le(3.4),e=.16;Wt(t,ee($t(ve(e,i),"bp",s=>300+2400*(s/e),1.4),s=>Math.pow(s/e,3)),0,.5);const n=le(2.4);let o=0;for(let s=0;s<n.length;s++){const r=s/te;o+=Qe*(27+60*Math.exp(-r*9))/te,n[s]=Math.sin(o)*Oe(2,.004)(r)}Wt(t,Bn(n,2.4),e,.8),Wt(t,ee($t(Ro(3,i),"lp",s=>140+3e3*Math.exp(-s*2.4),.8),Oe(2.6,.004)),e,3.6);for(let s=0;s<26;s++){const r=Math.pow(i(),.8)*1.7,a=An(ee(ve(.12,i),Oe(.004,3e-4)),ri([[330,.05,1],[760,.04,.8],[1500,.02,.4]],i,.25));Wt(t,a,e+.08+r,1.6*Math.exp(-r*1.5))}return Se(t,.95,.5)}function hl(i,t,e){const n=me(i),o=le(t),s=sn([[0,0],[t*.12,.8],[t*.3,.45],[t*.52,1],[t,0]]);Wt(o,ee($t(Ro(t,n),"lp",c=>90+330*s(c),.9),c=>1.7*s(c)));const r=e?[[92,.12,1],[173,.1,1],[340,.07,.8],[690,.05,.5],[1500,.03,.25]]:[[61,.8,1],[97,.9,1],[163,.8,.9],[283,.7,.8],[457,.5,.5],[811,.4,.3],[1429,.3,.15]],a=Ie(n,1.3);return Wt(o,ma(t,n,c=>(e?26:13)+60*s(c)*a(c),r,s),0,e?11:16),e&&Vn(o,n,{count:900,at:c=>c()*t*.85,f:[300,3200],len:[.001,.004],gain:.5,skew:4}),Se(Bn(o,1.5),.9,t*.2)}function af(i){const t=me(i),e=le(.95);Wt(e,kl(i+1),0,.9);const n=Ie(t,130);return Wt(e,ee($t(ve(.25,t),"bp",o=>1500+5e3*o,.9),o=>(n(o)>.45?1:.1)*Ce(0,.01,o)*Ce(.25,.05,o)),.01,.6),Wt(e,Kr(i+5,!0),.27,.5),Se(e,.95,.05)}function cf(i,t){const e=[[730,1090,2440],[530,1840,2480],[270,2290,3010],[570,840,2410],[300,870,2240],[640,1190,2390]],n=[[],[],[]];for(let o=0;o<t+.3;o+=ye(i,.09,.24)){const s=e[Math.floor(i()*e.length)];for(let r=0;r<3;r++)n[r].push([o,s[r]])}return[[sn(n[0]),7,1],[sn(n[1]),9,.7],[sn(n[2]),9,.35]]}function zi({sec:i,seed:t,f0:e,jitter:n=.02,rough:o=0,breath:s=.2,formants:r,env:a,open:c=.62}){const l=me(t),u=le(i),h=Ie(l,31),f=Ie(l,5);let d=0,g=1,v=0,p=1,m=0;for(let y=0;y<u.length;y++){const x=y/te;d+=e(x)*p*(1+(h(x)-.5)*n*3+(f(x)-.5)*n*4)/te,d>=1&&(d-=1,v++,p=1+(l()-.5)*2*n,g=(v&1?1-o:1)*(1-l()*n*4));const T=d<c?.5*(1-Math.cos(Math.PI*d/c)):d<c+.16?Math.cos(Math.PI*(d-c)/.32):0,b=(T-m)*g*Math.min(14,1300/Math.max(e(x),30));m=T,u[y]=(b*(1-s)+(l()*2-1)*s*(.25+.75*T))*a(x)}const _=le(i);for(const[y,x,T]of r)Wt(_,$t(u,"bp",y,x),0,T);return _}const fl=(i,t,e)=>{const n=Ie(i,e);return o=>Ce(0,.05,o)*Ce(t,t*.72,o)*(.55+.6*n(o))};function lf(i){const t=me(i),e=ye(t,1.15,1.6),n=ye(t,760,980),o=sn([[0,260],[.09,n*.8],[e*.4,n],[e*.62,n*.72],[e*.75,n*.95],[e,170]]),s=zi({sec:e,seed:i,f0:o,jitter:.075,rough:.55,breath:.34,env:fl(t,e,34),open:.45,formants:[[a=>900+380*Math.sin(Math.PI*a/e),4,1],[a=>1750+500*Math.sin(Math.PI*a/e),5,.95],[3150,5,.7],[4700,4,.4]]}),r=zi({sec:e,seed:i+1,f0:a=>o(a)*.247,jitter:.12,rough:.7,breath:.2,env:fl(t,e,21),formants:[[420,3,1],[1100,4,.7]]});return Wt(s,r,.02,.8),Se(Bn(Se(s,1),2.6),.9,.12)}function uf(i,t=52,e=.2){const n=me(i),o=ye(n,1.3,2.1),s=sn([[0,t*.7],[o*.3,t],[o*.7,t*.8],[o,t*.5]]),r=zi({sec:o,seed:i,f0:s,jitter:.16,rough:.6,breath:e,env:fl(n,o,13),open:.35,formants:[[a=>340+120*Math.sin(a*3.1),4,1],[a=>900+240*Math.sin(a*2.3+1),5,.7],[2300,5,.3],[3500,4,.12]]});return Se($t(Bn(Se(r,1),2),"lp",2900),.8,.2)}function hf(i){const t=le(2.9);return Wt(t,zi({sec:1.25,seed:i,f0:sn([[0,34],[1.25,24]]),jitter:.2,rough:.4,breath:.72,env:sn([[0,0],[.35,.8],[1.05,1],[1.25,0]]),formants:[[620,4,.8],[1550,5,1],[2900,5,.6]]}),0),Wt(t,zi({sec:1.45,seed:i+1,f0:sn([[0,47],[1.45,21]]),jitter:.22,rough:.5,breath:.5,env:sn([[0,0],[.12,1],[.7,.55],[1.45,0]]),formants:[[430,4,1],[1020,5,.85],[2350,5,.35]]}),1.4,1.25),Se($t(Bn(Se(t,1),1.7),"lp",4600),.75,.15)}function ff(i){const t=me(i),e=le(2.8);let n=.03,o=ye(t,250,300),s=.215;const r=7+Math.floor(t()*3);for(let a=0;a<r;a++){const c=ye(t,.09,.14),l=o;Wt(e,zi({sec:c+.05,seed:i*7+a,f0:u=>l*(1.13-1.6*u),jitter:.035,rough:a>r-4?.5:.1,breath:.5,env:u=>Ce(0,.02,u)*Ce(c+.05,.03,u),formants:[[560,6,1],[1900,8,.8],[2650,8,.5],[3900,5,.25]]}),n,1-a*.05),n+=s*ye(t,.85,1.12),s*=1.035,o*=.945}for(let a=0;a<6;a++)Wt(e,An(ee(ve(.06,t),Oe(.002,1e-4)),ri([[1750,.014,1],[2900,.011,.9],[4600,.007,.5]],t,.08)),n+.06+a*ye(t,.05,.075),1.6);return Se($t(e,"lp",5600),.75,.1)}function df(i){const t=me(i),e=1.5,n=sn([[0,90],[.5,260],[1,170],[e,60]]),o=ma(e,t,n,ri(gs,t,.02,1.2),s=>Ce(0,.2,s)*Ce(e,1,s));return Se(o,.5,.2)}function pf(i){const t=me(i),e=3.6,n=sn([[0,0],[2.5,1],[2.72,.9],[2.76,0],[e,0]]),o=le(e);let s=0,r=0;for(let c=0;c<o.length;c++){const l=c/te;s+=Qe*(43+5*l)/te,r+=Qe*(6900+90*Math.sin(l*2.2))/te,o[c]=(Math.sin(s)+.7*Math.sin(s*1.057))*.5*n(l)+Math.sin(r)*.035*n(l)}const a=Ie(t,60);return Wt(o,ee($t(ve(e,t),"bp",c=>700+1100*c,1.2),c=>Math.pow(n(c),2)*(a(c)>.5?1:.12)),0,1.3),Se(Bn(o,3.2),.8,.2)}function mf(i,t=3){const e=le(i.length/te),n=Bn(Se(i,1),t);for(const[o,s,r]of[[480,2.2,.8],[870,3.2,1],[1480,3.5,.8],[2300,3.5,.5],[3400,3,.22]])Wt(e,$t(n,"bp",o,s),0,r);return e}function gf(i){const t=me(i),e=9,n=sn([[0,60],[2.9,415],[4.6,440],[5.4,428],[e,95]]),o=Ie(t,3.1),s=le(e);let r=0,a=0;for(let c=0;c<s.length;c++){const l=c/te,u=n(l)*(.988+.024*o(l));r=(r+u/te)%1,a=(a+u*1.2/te)%1;const h=f=>Ce(0,.12,f)-Ce(.42,.62,f);s[c]=(h(r)+.72*h(a)-.8)*Ce(0,1.6,l)*Ce(e,5.6,l)}return Wt(s,ee(ve(e,t),c=>.05*Ce(0,2,c)*Ce(e,6,c))),Se(mf(s,2.2),.9,.6)}function vf(i){const t=me(i),e=4.4,n=Ie(t,6),o=zi({sec:e,seed:i,f0:s=>92+46*n(s),jitter:.02,breath:.12,formants:cf(t,e),env:s=>Ce(.3,.42,n(s*1.3+4))*Ce(0,.2,s)*Ce(e,e-.5,s)});Se(o,1).forEach((s,r)=>o[r]=s);for(let s=0;s<o.length;s++){const r=s/te;(r>.25&&r<.62||r>2.05&&r<2.9&&n(r*3)>.35)&&(o[s]=o[s]*.2+.4*(Math.sin(Qe*853*r)+Math.sin(Qe*960*r)))}return Wt(o,Bl(i+2).subarray(0,o.length),0,.7),Se(mf(o,4),.85,.2)}function xf(i){const t=me(i),e=le(1.3);return Wt(e,$t(ee(ve(1.1,t),Oe(.5,.006)),"lp",n=>50+240*Math.exp(-n*14),1.4),0,5),Wt(e,Vl(i+2),.01,.6),Wt(e,Gh(er(i+4,.55),.95),.25,.22),Wt(e,Wh(44,.5),.003,.9),Se(Bn(e,1.6),.95,.3)}function _f(i){const t=me(i),e=le(3.4);for(const[n,o,s]of[[.05,.28,395],[.62,.16,410],[.88,.16,408],[1.35,.62,388],[2.3,.45,372]]){const r=le(o);let a=0;for(let c=0;c<r.length;c++){const l=c/te,u=l/o;a+=Qe*s*(.95+.07*Math.sin(Math.PI*u))/te,r[c]=(Math.sin(a)+.16*Math.sin(2*a)+.05*Math.sin(3*a))*Math.pow(Math.sin(Math.PI*Math.pow(u,.8)),1.5)}Wt(r,ee($t(ve(o,t),"bp",s*1.4,3),c=>Math.sin(Math.PI*c/o)),0,.12),Wt(e,r,n)}return Se(e,.6,.1)}function Mf(i){return[0,1].map(t=>{const e=me(i+t*101),n=2.6,o=le(n);for(let s=0;s<70;s++){const r=.012+Math.pow(e(),1.6)*.42,a=2+Math.floor(r*60),c=Math.exp(-r*7)*ye(e,.3,1)*(e()<.5?-1:1)/Math.sqrt(a),l=Math.floor(r*te);for(let u=0;u<a;u++)o[l+u]+=c}return Wt(o,ee($t(ve(n,e),"lp",s=>400+4200*Math.exp(-s*3.2),.6),s=>.1*Ce(.01,.12,s)*Math.exp(-s*2.5))),Wt(o,ee($t(ve(n,e),"lp",700),s=>.07*Math.exp(-Math.pow((s-.85)/.22,2)))),Se(o,.6,.2)})}function yf(i){return[0,1].map(t=>{const e=me(i+t*13),n=ee($t(ve(.5,e),"lp",o=>900+5200*Math.exp(-o*16),.6),o=>Math.exp(-o*17));for(let o=0;o<14;o++)n[Math.floor(ye(e,.003,.03)*te)]+=ye(e,-1.4,1.4);return Se(n,.6,.1)})}function Sf(i){const t=$t($t(i,"hp",420,.5),"lp",9e3,.5),e=Math.min(t.length,Math.floor(.125*te));let n=0,o=1e-12;for(let s=0;s<t.length;s++)n+=t[s]*t[s]-(s>=e?t[s-e]*t[s-e]:0),s>=e-1&&(o=Math.max(o,n/e));return 10*Math.log10(o)}const We=(i,t)=>Array.from({length:i},(e,n)=>t(n)),oM={switchOn:()=>[ul(!0)],switchOff:()=>[ul(!1)],forestRoom:()=>[Mf(1)],cabinRoom:()=>[yf(2)],stepDirt:()=>We(8,i=>Vl(100+i*7)),stepWood:()=>We(6,i=>Xh(200+i*7)),wind:()=>[Zh(11)],night:()=>[$h(12)],heart:()=>[Qh()],rustle:()=>We(2,i=>Jr(30+i,!1)),metal:()=>[of()],paper:()=>We(2,i=>Jr(50+i,!0)),swing:()=>We(3,i=>tf(60+i)),hit:()=>We(3,i=>kl(70+i*3)),wound:()=>We(2,i=>af(80+i*9)),breathIn:()=>We(3,i=>Kr(90+i,!0)),breathOut:()=>We(3,i=>Kr(95+i,!1)),creak:()=>We(4,i=>er(400+i*3)),treeCreak:()=>We(3,i=>er(430+i*3,.42)),snap:()=>We(3,i=>Yh(450+i)),owl:()=>[_f(460)],fire:()=>[jh(13)],pulse:()=>[rf()],shard:()=>[sf()],broken:()=>[ef()],sharpen:()=>[nf()],static:()=>[Bl(14)],growl:()=>We(3,i=>uf(500+i*5,46+i*9)),scream:()=>We(3,i=>lf(520+i*5)),rasp:()=>We(2,i=>hf(540+i*5)),laugh:()=>We(2,i=>ff(560+i*5)),knife:()=>We(2,i=>df(580+i)),presence:()=>[pf(590)],siren:()=>[gf(600)],sirenSpeak:()=>We(2,i=>vf(610+i*4)),heavyStep:()=>We(2,i=>xf(620+i*6)),void:()=>[Kh(15)],rupture:()=>We(2,i=>hl(640+i,5.5,!1)),portalOpen:()=>[hl(650,6.5,!0)],portal:()=>[Jh(16)]},sM=Object.freeze(Object.defineProperty({__proto__:null,RATE:te,RECIPES:oM,add:Wt,bladeBreak:ef,branchSnap:Yh,breath:Kr,buf:le,cabinRoom:yf,creak:er,curve:sn,drive:Bn,filt:$t,finish:Se,fireBed:jh,forestRoom:Mf,growl:uf,heartbeat:Qh,heavyStep:xf,hitFlesh:kl,knifeDrag:df,laugh:ff,loop:ws,loudness:Sf,metalGrab:of,modal:An,nightBed:$h,owl:_f,pink:Ro,portalBed:Jh,presence:pf,pulse:rf,rakeScream:lf,rasp:hf,rng:me,rupture:hl,rustle:Jr,shape:ee,shard:sf,sharpen:nf,sirenSpeak:vf,sirenWail:gf,staticBed:Bl,stepDirt:Vl,stepWood:Xh,swing:tf,switchClick:ul,voice:zi,voidBed:Kh,wander:Ie,white:ve,windBed:Zh,wound:af},Symbol.toStringTag,{value:"Module"})),rM=""+new URL("breathIn-0-D_fcHqxI.mp3",import.meta.url).href,aM=""+new URL("breathIn-1-DuGK4L5d.mp3",import.meta.url).href,cM=""+new URL("breathIn-2-Dgsd-tEI.mp3",import.meta.url).href,lM=""+new URL("breathOut-0-C0ZNCuc3.mp3",import.meta.url).href,uM=""+new URL("breathOut-1-yOqsoejc.mp3",import.meta.url).href,hM=""+new URL("breathOut-2-SfdtvYAj.mp3",import.meta.url).href,fM=""+new URL("creak-0-CfVxf7LI.mp3",import.meta.url).href,dM=""+new URL("creak-1-WberzT8a.mp3",import.meta.url).href,pM=""+new URL("creak-2-DTNKeMNo.mp3",import.meta.url).href,mM=""+new URL("creak-3-BRla4v2w.mp3",import.meta.url).href,gM=""+new URL("fire-0-BEET55jd.mp3",import.meta.url).href,vM=""+new URL("growl-0-_0E67Mgz.mp3",import.meta.url).href,xM=""+new URL("growl-1-BdH1VhOp.mp3",import.meta.url).href,_M=""+new URL("growl-2-felI7IE_.mp3",import.meta.url).href,MM=""+new URL("heart-0-Ba3aF4oj.mp3",import.meta.url).href,yM=""+new URL("hit-0-BUuZrghQ.mp3",import.meta.url).href,SM=""+new URL("hit-1-B9e06-1b.mp3",import.meta.url).href,wM=""+new URL("hit-2-OdMrMemY.mp3",import.meta.url).href,bM=""+new URL("knife-0-BAUgLw4R.mp3",import.meta.url).href,AM=""+new URL("knife-1-B9dJLJPb.mp3",import.meta.url).href,EM=""+new URL("knife-2-CLTSaMgj.mp3",import.meta.url).href,TM=""+new URL("laugh-0-94hOiJag.mp3",import.meta.url).href,CM=""+new URL("laugh-1-DjDThG9M.mp3",import.meta.url).href,RM=""+new URL("laugh-2-DgtVlwdo.mp3",import.meta.url).href,PM=""+new URL("metal-0-CdsKX0jK.mp3",import.meta.url).href,LM=""+new URL("metal-1-6XY_pIlt.mp3",import.meta.url).href,IM=""+new URL("night-0-CXOdhY3L.mp3",import.meta.url).href,DM=""+new URL("owl-0-Dr6coo7e.mp3",import.meta.url).href,UM=""+new URL("owl-1-BTRrJA1S.mp3",import.meta.url).href,NM=""+new URL("paper-0-DxlwOr_b.mp3",import.meta.url).href,FM=""+new URL("paper-1-CtrpNUf6.mp3",import.meta.url).href,zM=""+new URL("rasp-0-CehTqLXC.mp3",import.meta.url).href,OM=""+new URL("rasp-1-DmqXVFHx.mp3",import.meta.url).href,VM=""+new URL("rustle-0-dqPWz_S0.mp3",import.meta.url).href,BM=""+new URL("rustle-1-DszdfhBl.mp3",import.meta.url).href,kM=""+new URL("scream-0-C_eWm5Wr.mp3",import.meta.url).href,qM=""+new URL("scream-1-C3BOvQxH.mp3",import.meta.url).href,HM=""+new URL("scream-2-BsGFJ2GF.mp3",import.meta.url).href,GM=""+new URL("sharpen-0-BOVi2MVY.mp3",import.meta.url).href,WM=""+new URL("siren-0-DTa4l5co.mp3",import.meta.url).href,XM=""+new URL("siren-1-CmI1RqJU.mp3",import.meta.url).href,YM=""+new URL("snap-0-D4hx1nC-.mp3",import.meta.url).href,ZM=""+new URL("snap-1-PNWeWNmQ.mp3",import.meta.url).href,$M=""+new URL("snap-2-D6PK7uzm.mp3",import.meta.url).href,jM=""+new URL("snap-3-BgkCYOWG.mp3",import.meta.url).href,KM=""+new URL("stepDirt-0-DES6is5T.mp3",import.meta.url).href,JM=""+new URL("stepDirt-1-B0CQBNQc.mp3",import.meta.url).href,QM=""+new URL("stepDirt-2-BZu1e56L.mp3",import.meta.url).href,ty=""+new URL("stepDirt-3-BxOguVr3.mp3",import.meta.url).href,ey=""+new URL("stepDirt-4-7xcTlgwV.mp3",import.meta.url).href,ny=""+new URL("stepDirt-5-BRgXoU2G.mp3",import.meta.url).href,iy=""+new URL("stepDirt-6-D74a84wc.mp3",import.meta.url).href,oy=""+new URL("stepDirt-7-BEyhTdiz.mp3",import.meta.url).href,sy=""+new URL("stepWood-0-DU9k9htM.mp3",import.meta.url).href,ry=""+new URL("stepWood-1-Bngt1C5C.mp3",import.meta.url).href,ay=""+new URL("stepWood-2-DXNxdwDl.mp3",import.meta.url).href,cy=""+new URL("stepWood-3-CqtB6SEQ.mp3",import.meta.url).href,ly=""+new URL("stepWood-4-BFFs1uNp.mp3",import.meta.url).href,uy=""+new URL("stepWood-5-Bu6e0Svt.mp3",import.meta.url).href,hy=""+new URL("swing-0-CdRu2RIZ.mp3",import.meta.url).href,fy=""+new URL("swing-1-B36bHqpr.mp3",import.meta.url).href,dy=""+new URL("swing-2--ZdNFWzA.mp3",import.meta.url).href,py="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMQAAAAAAAAAAAAAA//twwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAALAAAOsQAqKioqKioqKio/Pz8/Pz8/Pz9VVVVVVVVVVVVqampqampqamp/f39/f39/f3+VlZWVlZWVlZWqqqqqqqqqqqrAwMDAwMDAwMDV1dXV1dXV1dXq6urq6urq6ur///////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAUlAAAAAAAADrGDJuz0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7cMQAAA7l8OQUFQAKWsVjJxTQAeAAFGAC/Map558wfj88+efQ89/U8eGGVPPPzzzz6GTDP/9DDzz3/+e6HnvT8888988//q9DDG0MMMM6n//V5h57/57+Yee/5+hn//oYYY0xp555GPxFg2A2BeFhBgLgFwQx0LsG8RYtk6DweMPGIx+PywAHh4eHgAAAhArAAAAAbqPj21G76qJYF/SC1lv4yA3Bx/Z1G5IEonZ2oVHkxMCs3HAMj7WfT0GDmFn+pb9Q80ymS6R5X0N13po3Ui5fUaOsv9b/1oaW1zdOsvumtRfe+z/0KlqWzqu1l6B44PAYBFzdWtN3+YGhkUT9ky+8uIf/XqJpYUAv7zNAbjAzSf//d1lI3IKyCYm6JLjnkdZtanSYAwM1CWTQETCWVtvOROabnGH/+3LECwASMVN5uYeQEmsx62ce0ABNQE9F1ZiwbOi6EQoY1Eh0j+YWmrMPwhB65YUfXMVCx1vH6sctf51x/n4qFEZERnpEv7Z+vHgRGdj/v6v9//G46r9909LV3bV9V//s4P96tEUig1T7/+M3+P///neomd/+nvAzW+J6XrvPx/nOv/SJDZ/Sk0PZcCagHu6bmxgAEHQAAAAGoOSwYcFGvFcr7n5PGVEWM+YC8FVWZGSg2RlDuHqsumZLEkVpHSiOAwZY9B4pjgMDI2ZI1HqMY3Yol8xLxITpYaG6LroHVpnTY9QNXW7oqNTB3rQL59BIvsaHjRkDyJqTUVLuccuqlBBlufMzyCVWhd9Z2rdNSVioyfTRPN66lJOg/vpV1X/1IOu51363f///+hV2uONICkgABJAADjD5h//7cMQHABH5U2WYx4AKQaVok57wABo5oOpIcXpgZBg2jehLASOEjr8sm4kjGplquYIKsCyImfUFTM/gQcZHpJOwJ5v1G8Leq0raIqXKbt/9dfNf9602J5tVmlcy/Xx6Pv/86ywvpoj9WQtM/8n+cU1/r0z/phUzi9jvH029/E0L1rnGvj/6+c//x9SQ3u/GiP4g5Mw/XJGgdGSBbK3Uzg5SxHWQRLp1PLtSsTG0YYG98yr50qhTxFKrTpNFxYWBSiOhhFhh6P1WO4zbPGOrUeVlgQsxZK0hbjQMYzEzq24ltYtb3iWjxItWGn3CgRtVsxb88+aXzS2Pma0Wz5ma4uswWF7EoxWhVfbvWNamsWtauLZs9ruCA5IkPsnXDluvnpIeGf////cqAF3TAGJEUgTFAZiTIDKZLsr/+3LECIDPsQM2h7DWQmA9JOGEiyEW5FnU/SjFWzUxXQk7sqNbSb5TvHFSDGPYW0qBEels6bW1Kx83BjLrTR7B8qBTeyMw1VprI5FO1dIijzklJW1WBhJi6BqhjtyTfj9qXmOUbimEkcwqlkgaFCzjQiIlRCAga6vt57xEIv//7f6AH1A+CmFrCIXgQrBYpJX1hzTOrdWAc5utOQ/DLAmzug61/shryl0mHKBP61qMLGVrYdfgl+a1OAoYoUrqSlJYVLHX4pSus3OLmpvvMLET6aV3Wv9TMlWibVUpTPCZhvHY1HJ9mabpeU46pCjQrQ4kYUBIRTazGPYyGBbkRNat16Gr3LZEXXX/////rehzIqWTV0bQEFIF78oQHkAA+uzlMFOgaS1+i3vLsWkEbf6tHZfMynk1TP8+8P/7cMQQANJR7yEMDFsKSMAjVPQXIZoXVh1mNVsbSIbaG3K+8+213WwlVBOwDT41KSn5XEgIaBUCkxMpERq6UKWYOs0L9K4PJgsjAg6xlKakVwkMzIqTbbZlIChkTMRGkKUpFKpTW3a66fy//3/////UiIphbRRxaCTGO7FI5ZhaEUKuJynPooBR18mYxSGCLD+hQMxmXyXiPWeRrQk8W19BalYqIpvP21sXyEp9LEzULhHY3rRBNFg/ASONlCEgbqKSLDRi8S0ErfUhzQ3fhkonylI+6aIS3rWm3XWYmVqToe6I1ymEVSz7XZlKm6dHbu3kWtKU/Lp1///+vZWceHA4IuMD4cBzqo4Y9mUwwxREgdGEMNKWMcF5JfKY+HwuAwvbOcybTtY+OmnY2rU5dJNdLJuPQzwfRKL/+3LED4IQ3gEWBgk7icE9o6SRluByxBOlTOH0cax56DW+k6xjOMxymY1qld7mMhXddcQY1FpKJKUimM+0roQScMqpOk6ObZ/pqzZfR/k91sh3pJ1ryNozr////9/9/3jCxFZoqgWQDyBmicgT/uHUWHS51wfTTnah9mKFTzQF0jXBtsPlDWyvqxhKGMpqpq4mZcvpFKmnK/FVSIraOOEwWKhuAhoKYlB9BHrbtcihQsPIZN9LBHMr2uiO9Xdmdr619V0N/q2z+7L+nb93U3+q+T6fp+n/mUVEIqBXCA4CMNHqySuUFdyjhNDxYlWqAAFl6pE61AUMobb3R96WFeh1DCjf1dQ4kFRIocjj0nElvUDsKhcqsLKZ6IqxpldnIzJdNd5f03Z6r/6f2/X+v/629f+n/331//66IP/7cMQmAgxB8x0hhLpJuMCi1GCn4YjWHjncJnFxQy9XHgUoiQwoiOsIndsZweHWwU6rK12bx9jzmGoKaMnKuEtxHG71TdGjn7/5vrzDZXvK3vWtky/SaQt2XsMl/vZkBOza8X/WflL/oX7VQxHrrsYTl0/da+Xzdyvv+WjaXxBqA8CorI3Y0WqMFjSaF9xFZdpI6clqqycGxFUAABppADlF0Uent3MSj27vVUadqxg6AgHhcFka3sdc/msibJWf3Bs7SrJroyJ59t9z+P+pH5+DmRhjeSkZ8WeLEp85r///z8IdSOtkvPbZLP//l//8bNpxMkh9DSAA0EHJwEFBGJrXVMB8Bq3QkGNepG7kCbbbiumkZk+N4qxkrELEzHAeI0dIFVoUgTXRlCTfOFcLnwoCA2BCoXHxQYH/+3LET4AOVfsVIwTfCWcQ5LT0jThYuQC0TfLyeMe50thTBhg6jjM0eYFf6F+v//q/f7fJ2t//ijjpetA1CGKP3sGKcD3xx9J4npcSxHLDfvYtM6netjFbcXG9S0ZIV81hOTIrmODFhT1rLSFG/r/zyPQpGvken6mf58zs+JxV95V8/////P9/XznzDqv9f////3/ty2izRcsDy1MLTdrWRTYUWmSDR+UptRalU4mKgBKgKtNOWhYDBOfXeKwTBOfoKAgGDaAUEipGGxXPIMJlyfUCBu0AUQOnOaFG3B7eMQFSbIDHHHggUc921w4XTRjfNnG1XqMf/1o7LzyXoLIK7R4x//7BoKGnB/QKHgoaHnS1AUQUW1L8Qm8uJOQNUAQtGFcnn7jIczSTEAYdkZi602t17TESR1HoAP/7cMR7gA2B+xInhTuJio2jaBMkAIdh5Jx0uutW9MhQEBK3+Yxpf2Q1DOrZszq39/qX/mf5v8t/////L/l60f6St/Tdv/qn//MGxEBfhOIkBkBFqzFwwnsOJvTocKDNFxgvYUJXXzJnF9e1WGZiVzNvEJ9CfW+N1+fE8vcw+fc15CfELnMOYf4v381lNScK///5Zf+Jh/+ThhiFxM1/89////K8CowWFjiVX+GU0oPhYVVTSRUORwKjDpVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUUgAAVqvE6yokNP5EpIaZRqxzm3Tesqjt/6Kj/+3LEpgIMicUS57BPAaU/3cjwozi//6oqI7enVFRUVUOz9L//ymVUf6r//6J+6qio7f9jFGkOzsYqIqHZ2Mqt/v+VSDxUPAKEgsKChMUdn0RU1RUR2MUymERooLFhqkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7cMSgA8yeALEngK8IAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=",my="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMQAAAAAAAAAAAAAA//twwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAKAAANeAAuLi4uLi4uLi5FRUVFRUVFRUVFXV1dXV1dXV1dXXR0dHR0dHR0dHSLi4uLi4uLi4uLoqKioqKioqKiorq6urq6urq6urrR0dHR0dHR0dHR6Ojo6Ojo6Ojo6P////////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJATbAAAAAAAADXgCKgRjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7cMQAAA+SEN4UNQACXzMp/ykwQuInXeB3PRETMM5hhn559Dzzz/88//8wnPmGGN/nuh58xp5+eeeeefnnnnnnnvPP/5hjdDzz3mGNMM6GVMMM//570MMaphjf+p5+ef+phhhhlT3/zyQxq/5555890MMMMIB4IsWycoFwAoAABAEcAACAQgthfkwXANg0ICRgWAVwRwRwVgZhsLhMJA6Fcc8+BtyIFCGgwnwh2uNAk91h04Xr5Pk4iHrhsYhD5uLjc3DC4FzhcwLn+eURQkjQgopgYIDBBPfppuzrFAClByyuQARn/vfhjMN/IYRAUoMuVv/QQTTTZby+blssjjJMnG//322m4+BcBBDNAnDpFyNIt//6H/88HSGJwi4zaRADRBMgZXImQ9X5evyRvMxCpZvMViMVgkD/+3LEB4ASPV+HuPaAGgSlafuesAF4HcS/5fk7JRTWzLgRULpopjgLwy1LAzBIANsYUdpYizFMJGOdxhj5kbL4FHJYoAthAMiSJM+aoqTdh7miKYczSWxIs/rJQFvI5oZl83rk02Uv+MIShoZDCDwHOX3WzpPWgl/zd5capBBMvqddaroot/8prUyy+nQYwNGMCUcaLcNjZU4AhmQAAAACX4NIgYucYg5SWQo5kSoXBIJZzbnJg7huPDuPE46H4NcFiDqWjyO10HrKGuvebTEWOkmjaO5GFH0+judp3fcKGxOSvY/iUWcXxtrlJf7qUm7t0MNjzn1/+7dLZa22zW12328ccWq7hKUUw/XCj9/7wneIK452/N+3koAAAACSsAUVeKOI6iZsaicWpn6bs98WWrlBNyRzD9WpJP/7cMQQgJI5LTUMsNaSU6Jk4ZYa0Hn6Qqh6fa0l12S2lHmB5sGQIk0lGaGhtsL1DaJXWToyf8+KZr2RPPYkS/pk2itOCiRRxqLbRMCI0SoAkVRRo0SNKSU3BUe8FovWekneDteKNnKl99Or/KeqqUbA1cBR4DMdRWWpDQM0gqIiIatWVGB2AJAAykdAS4bUcGCu4PxbJAdqJxhwp6PMuhuldqepopLVBY5DTtx9qL8OjKk5lbXFYlHiiVaFNYdWmAJVBaVpz3f8jE4yj9L1KN2etGzWgtGqr/AmAI5IqnNOuCQVs6lwodc9pJUxaspI9+1+nRlFu3nts8ueDpgkJUBoSqbEwFEjTAotQOPKuYoKWnihI0ed///89KIA5AACmYIFCJ9FygQ0NTSPu9W3+npiOxWUxC5C6Wn/+3LEDwCSTgsfDBi6yk9BYoGBn5kpMH6dqexZEnUyajf50nvjDzU9JLv66NTVNLYjTVr1uW1JaYV6O3SWNvntVWArKZFVbmtiuXpWEa1n/51Rsaqtl3kvDt3coibvVnGsJGvbqhcx3DpkSuVl2MzdCN/sqdbf0r0pr//////HowMrw6hThIVGtLi0lpiXytQ4kaT9fOrRR23ZlWdyzTXItD27ENuZKIeic1dk1uErFiTgyijk8UiV+k1LKWgitia+u+1NLpV+sa8s5crVZSEoMJGs8yUhiYUFEhVKQSyHQRhh3W3U1yFXe5bN+vdnWarV1zKVU1FTzk95o4d+Ze6Mv+b11Y+c+vR//////y4UA0SoQsLgsA4aDYfUue3VQYNsh8gNoXoVIC6hLy0sWfz1iQojC+hMKy3J5f/7cMQOABFeDxKnmVdCTcGhRPHDqHKpW7utYbrrSmbR02NLGjEmidJJG/JPgc+WjnNuYbZfUb//RV39bL4b5vM+Q+7szj7B1557eZmrOe6Po9FUw7vVZrHf6to+a31XW/N5ibIa6Wtzr//////8hIRqIFgpSoC4njIRROSjcVRcMBCkTCBhThwwnwhcTL22uuHcaS2Y0jWsxo8COxrcJlcYEZTybhPf5HLMzNuM+XcDM1beI6WtZhZjblvlrsGIMRGCZWr93djpmquXLayHfjfuvUY8iSchw/I4cKeWyT//5kf7/+5xjB6BeEbWFM8+kLMEty+VN//qbqQ+r+h0LOXUSSFjC9gsYlAWwY4dg4SiXzg5yRES8hVQJPEQXMBZXzUNxGNatLh4e+EVDw5EzOmNKu155ua4mlv/+3LEEIENcgkOJAVdSclBIaSBN3FzR1LFcmiN00btpEzzB0ZsuSsyJR5Ky1lM6lReG3Ob/wy8/pyeZkVBnvPLBLtC//Vui/R/zedrQjAqBeBehWEGBcTheBICsKw+cGACKBAJGgJB01C088E+tNFXskxcITVTNSkkH1n4qQkNW0syT21dyO6XUzH30LUZOd1dmNcxDXMte7uW1HleSv0K3vZXN/N9Ccv+6bvYj39W3Mq3Z0RKsZF////1tqb5iTx5hZjEMhgSVHOSxaJWQh2Fl5EAgiWplXrCYPZey/Yfzz2ZS1+qpshfdlhJ72GvXLwXlSYVpJWlWFZEBGRZB2ZKqPJ2alKH8Mj60v/8j//rmk5WceYmZ4OJ5Sl////9Oh5clHgIQpFoQYXIWQPmCLOFULsuPDE9rP4E2P/7cMQ0AAxuDREhhV1B2cHgwGC3MFzZ2rb4+vNQ+bD9l82f0Ezdf53ITSI7KADV3iEJqxCFmTLBZhAYAvSZJlZE64BIsCZ4jBCng0JCJk////9NBe7GLJXrq1uui1bo0kXZGowdv////6ZxAJsI2CpC8gdBKBjhxkkSQJwMMOQM5JCeCIHw0SAQAMCinlQ1SO7Ru8doctDblZBooznohUAQXZjCF2tNSOTJT3HYkCajmAQQEBBMrDBZiaG3sLiRF2ZyYnmC8M9////4ALFLJ6Y+UjZphDExmKf/1eQf//oalRmDSGoOghgFQIAbALgKoLYlBmAoF4Xb0Mxz1zUgzqoIKzSpf/+DqJYKJUMGcSriV2Hq7arDI2JU9cyL5NfuqyfaV1jHkaoOeUhsaiWMHP2i/qRHVWexqTH/+3LEWQFOGhEHAoVbgdHBoAAxtrnf///+i/r6ntW0yNk2RZ3RS9ST6T/+dPS9/1t/6Z1jpIArwRUE/HYFvCbhSicDDEMdptMq6VhWl0vXBNaV40JD56kSiJrtMxCIKmjIRhUXNRPCGmYcTRomyMKNBkeaiEYYQ0JuIeQhHsOYTrKEK/N///qrfuYv0azhkhsk5lUpJTrZqpkktX+i1H/UpH/ZNikF5EmEBEcByMAToPYXkEhHsWjDDAEgaw+I0EKhmiCFRCYRCcMwoudyoBOX9HzcpWlKVjN9Ho+nKqPlKrI6lLMZX0ehubMZymfQxnKYwYVmczfqJ///M9SlhWmMajlRDZSshqGMs1CtRNW///qLzf0UkloEkHKAugBeAoRQCfDDhOQixDHaJiJMPE2e9CMhsJNMwCENCP/7cMR4g85eDvIBhbfBz8IcABE3OCRzMn/NCNCPCI0//CRMJZNZ/+ahgTqxrP/zVrJ/KTWyw1/sMvNQwJ1zv+UsP2lL9lkP/zv/YayUjLWU1hrP/l8mWof+a0nRU7K/9fZJFS1oP2SMVs9FR81TIELSKUDbg5EVwcZEC+GVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+3LElwPOLgqsAI4dSAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==",gy=""+new URL("treeCreak-0-Db66_7Bi.mp3",import.meta.url).href,vy=""+new URL("treeCreak-1-BpWo9cE4.mp3",import.meta.url).href,xy=""+new URL("treeCreak-2-Cc0Fh9bz.mp3",import.meta.url).href,_y=""+new URL("wind-0-DgjpBMC-.mp3",import.meta.url).href,My=""+new URL("wound-0-BUg6yym7.mp3",import.meta.url).href,yy=""+new URL("wound-1-BwMYT5H3.mp3",import.meta.url).href,Sy=Object.assign({"../assets/audio/breathIn-0.mp3":rM,"../assets/audio/breathIn-1.mp3":aM,"../assets/audio/breathIn-2.mp3":cM,"../assets/audio/breathOut-0.mp3":lM,"../assets/audio/breathOut-1.mp3":uM,"../assets/audio/breathOut-2.mp3":hM,"../assets/audio/creak-0.mp3":fM,"../assets/audio/creak-1.mp3":dM,"../assets/audio/creak-2.mp3":pM,"../assets/audio/creak-3.mp3":mM,"../assets/audio/fire-0.mp3":gM,"../assets/audio/growl-0.mp3":vM,"../assets/audio/growl-1.mp3":xM,"../assets/audio/growl-2.mp3":_M,"../assets/audio/heart-0.mp3":MM,"../assets/audio/hit-0.mp3":yM,"../assets/audio/hit-1.mp3":SM,"../assets/audio/hit-2.mp3":wM,"../assets/audio/knife-0.mp3":bM,"../assets/audio/knife-1.mp3":AM,"../assets/audio/knife-2.mp3":EM,"../assets/audio/laugh-0.mp3":TM,"../assets/audio/laugh-1.mp3":CM,"../assets/audio/laugh-2.mp3":RM,"../assets/audio/metal-0.mp3":PM,"../assets/audio/metal-1.mp3":LM,"../assets/audio/night-0.mp3":IM,"../assets/audio/owl-0.mp3":DM,"../assets/audio/owl-1.mp3":UM,"../assets/audio/paper-0.mp3":NM,"../assets/audio/paper-1.mp3":FM,"../assets/audio/rasp-0.mp3":zM,"../assets/audio/rasp-1.mp3":OM,"../assets/audio/rustle-0.mp3":VM,"../assets/audio/rustle-1.mp3":BM,"../assets/audio/scream-0.mp3":kM,"../assets/audio/scream-1.mp3":qM,"../assets/audio/scream-2.mp3":HM,"../assets/audio/sharpen-0.mp3":GM,"../assets/audio/siren-0.mp3":WM,"../assets/audio/siren-1.mp3":XM,"../assets/audio/snap-0.mp3":YM,"../assets/audio/snap-1.mp3":ZM,"../assets/audio/snap-2.mp3":$M,"../assets/audio/snap-3.mp3":jM,"../assets/audio/stepDirt-0.mp3":KM,"../assets/audio/stepDirt-1.mp3":JM,"../assets/audio/stepDirt-2.mp3":QM,"../assets/audio/stepDirt-3.mp3":ty,"../assets/audio/stepDirt-4.mp3":ey,"../assets/audio/stepDirt-5.mp3":ny,"../assets/audio/stepDirt-6.mp3":iy,"../assets/audio/stepDirt-7.mp3":oy,"../assets/audio/stepWood-0.mp3":sy,"../assets/audio/stepWood-1.mp3":ry,"../assets/audio/stepWood-2.mp3":ay,"../assets/audio/stepWood-3.mp3":cy,"../assets/audio/stepWood-4.mp3":ly,"../assets/audio/stepWood-5.mp3":uy,"../assets/audio/swing-0.mp3":hy,"../assets/audio/swing-1.mp3":fy,"../assets/audio/swing-2.mp3":dy,"../assets/audio/switchOff-0.mp3":py,"../assets/audio/switchOn-0.mp3":my,"../assets/audio/treeCreak-0.mp3":gy,"../assets/audio/treeCreak-1.mp3":vy,"../assets/audio/treeCreak-2.mp3":xy,"../assets/audio/wind-0.mp3":_y,"../assets/audio/wound-0.mp3":My,"../assets/audio/wound-1.mp3":yy}),wy=new Set(["wind","night","fire"]),wf=Object.entries(Sy).map(([i,t])=>{const[,e,n]=i.match(/([A-Za-z]+)-(\d+)\.mp3$/);return{name:e,index:Number(n),url:t}}),fc=[...new Set(wf.map(i=>i.name))];function by(i,t){const e=Math.floor(t*.08),n=i.subarray(e,i.length-e),o=Math.floor(t*1.2),s=n.slice(0,n.length-o);for(let r=0;r<o;r++){const a=r/o*(Math.PI/2);s[r]=n[r]*Math.sin(a)+n[s.length+r]*Math.cos(a)}return s}async function Ay(i,t,e){const n=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new Set;await Promise.all(wf.map(async({name:s,index:r,url:a})=>{try{const c=await fetch(a);if(!c.ok)throw new Error(String(c.status));let u=(await new n(1,1,i).decodeAudioData(await c.arrayBuffer())).getChannelData(0);wy.has(s)&&(u=by(u,i)),t({name:s,index:r,channels:[u],level:Sf(u)})}catch{o.add(s)}}));for(const s of o)e(s)}const Ey={stepDirt:-31,stepWood:-31,wind:-33,night:-38,heart:-30,rustle:-30,metal:-26,paper:-29,swing:-26,hit:-17,wound:-16,breathIn:-33,breathOut:-34,creak:-30,treeCreak:-24,snap:-20,owl:-22,fire:-25,pulse:-17,shard:-22,broken:-18,sharpen:-26,static:-21,switchOn:-30,switchOff:-31,growl:-17,scream:-11,rasp:-19,laugh:-19,knife:-23,presence:-19,siren:-11,sirenSpeak:-14,heavyStep:-15,void:-31,rupture:-17,portalOpen:-15,portal:-19},Ou=1.25,Ty=26,dc={siren:{ref:26,idle:["siren","sirenSpeak"],alert:["siren"],windup:["growl"],hurt:["sirenSpeak"],every:[26,55],reach:170,step:"heavyStep",stride:3.4,rate:.82,stepRef:9},rake:{ref:5,idle:["growl"],alert:["scream"],windup:["growl"],hurt:["scream"],every:[9,20],reach:45,step:"stepDirt",stride:.85,rate:1,stepRef:3},smile:{ref:5,idle:["laugh"],alert:["laugh"],windup:["rasp"],hurt:["scream"],every:[13,28],reach:50,step:"stepDirt",stride:1.5,rate:.9,stepRef:2.4},eyeless:{ref:4,idle:["rasp","knife"],alert:["knife","growl"],windup:["rasp"],hurt:["growl"],every:[8,19],reach:38,step:"stepDirt",stride:1.4,rate:1.06,stepRef:2.6},slender:{ref:7,idle:["presence"],alert:["presence"],windup:["presence"],hurt:["presence"],every:[14,26],reach:34,step:null,stride:1,rate:1,stepRef:1}},qs=(i,t,e)=>Math.max(t,Math.min(e,i)),mo=(i,t,e)=>{const n=qs((e-i)/(t-i),0,1);return n*n*(3-2*n)},li=(i,t)=>i+(t-i)*Math.random(),Vu=i=>i[Math.floor(Math.random()*i.length)];function Cy(i){const t=new Map,e=new Map,n=[],o=new Map,s=[];let r=null,a=null,c=null,l=!1,u=!1;const h={x:0,y:1.7,z:0,yaw:0};let f="title",d=!1,g=null;function v({name:B,index:nt,channels:L,level:Z}){t.has(B)||t.set(B,[]),t.get(B)[nt]={channels:L,level:Z,buffer:null},c&&(B==="forestRoom"||B==="cabinRoom")&&b()}const p=new Set(fc);let m=-1;Ay(te,B=>{u||v(B)},B=>p.delete(B)).catch(()=>p.clear()).then(()=>{m=p.size,m<fc.length&&_()});try{r=new Worker(new URL(""+new URL("render.worker-BhjeeRQ1.js",import.meta.url).href,import.meta.url),{type:"module"}),r.onmessage=({data:B})=>{if(!B.done)return v(B);r.terminate(),r=null},r.postMessage(fc),r.onerror=()=>{r=null,_()}}catch{_()}async function _(){const{RECIPES:B,loudness:nt}=await nM(async()=>{const{RECIPES:L,loudness:Z}=await Promise.resolve().then(()=>sM);return{RECIPES:L,loudness:Z}},void 0,import.meta.url);for(const[L,Z]of Object.entries(B)){if(u)return;t.has(L)||p.has(L)||(await new Promise(N=>setTimeout(N,30)),Z().forEach((N,A)=>{const w=N instanceof Float32Array?[N]:N;v({name:L,index:A,channels:w,level:Math.max(...w.map(nt))})}))}}function y(B){return B.buffer||(B.buffer=a.createBuffer(B.channels.length,B.channels[0].length,te),B.channels.forEach((nt,L)=>B.buffer.copyToChannel(nt,L)),B.channels=null),B.buffer}const x=(B,nt)=>{const L=a.createGain();return L.gain.value=B,nt&&L.connect(nt),L};function T(){const B=a.createDynamicsCompressor();B.threshold.value=-9,B.knee.value=6,B.ratio.value=10,B.attack.value=.003,B.release.value=.16,B.connect(a.destination);const nt=x(l?0:Ou,B),L=a.createBiquadFilter();L.type="lowpass",L.frequency.value=2e4,L.Q.value=.4;const Z=x(1,L);L.connect(nt);const N=a.createConvolver(),A=a.createConvolver();N.normalize=A.normalize=!0,N.connect(Z),A.connect(nt),c={master:nt,wall:L,outside:Z,forest:N,cabin:A,body:x(1,nt),toForest:x(1,N),toCabin:x(0,A)},b()}function b(){for(const[B,nt]of[[c.forest,"forestRoom"],[c.cabin,"cabinRoom"]]){const L=t.get(nt)?.[0];if(L&&!B.buffer){const Z=y(L);Z.sampleRate===a.sampleRate?B.buffer=Z:R(Z).then(N=>{u||(B.buffer=N)}).catch(()=>{})}}}function R(B){const nt=new OfflineAudioContext(B.numberOfChannels,Math.ceil(B.duration*a.sampleRate),a.sampleRate),L=nt.createBufferSource();return L.buffer=B,L.connect(nt.destination),L.start(),nt.startRendering()}const E=(B,nt,L=.25)=>B.setTargetAtTime(nt,a.currentTime,L);function S(){if(!u)try{if(!a){const B=window.AudioContext||window.webkitAudioContext;if(!B)return;a=new B,T()}a.state==="suspended"&&a.resume()?.catch?.(()=>{})}catch{a=null,c=null}}function M(B){l=!!B,c&&E(c.master.gain,l?0:Ou,.05)}function C(B){const nt=t.get(B)?.filter(Boolean);if(!nt?.length)return null;let L=Vu(nt);return nt.length>1&&L===nt.last&&(L=nt[(nt.indexOf(L)+1)%nt.length]),nt.last=L,L}const O=(B,nt)=>Math.min(3,10**(((Ey[B]??-24)-nt.level)/20));function F(B,nt={}){if(!c||u||n.length>=Ty)return null;const L=C(B);if(!L)return null;try{const Z=a.createBufferSource();Z.buffer=y(L),Z.playbackRate.value=(nt.rate??1)*li(.96,1.04);const N=x(O(B,L)*(nt.gain??1)*li(.88,1.08));Z.connect(N);const A={src:Z,amp:N,name:B,tag:nt.tag,at:nt.at,y:nt.y??1.4,follow:nt.follow,pan:null,air:null};let w=N,j=nt.wet??.25;if(nt.at){const _t=Math.hypot(nt.at.x-h.x,nt.at.z-h.z);A.air=a.createBiquadFilter(),A.air.type="lowpass",A.air.Q.value=.4,A.pan=a.createPanner(),A.pan.panningModel="HRTF",A.pan.distanceModel="inverse",A.pan.refDistance=nt.ref??4,A.pan.rolloffFactor=1.15,N.connect(A.air).connect(A.pan),w=A.pan,q(A,0),j=.3+.9*mo(5,60,_t)}const st=d&&!nt.outside&&!nt.at;return w.connect(nt.at||nt.outside?c.outside:c.body),j>0&&w.connect(x(j,st?c.toCabin:c.toForest)),Z.onended=()=>{const _t=n.indexOf(A);_t>=0&&n.splice(_t,1),w.disconnect()},Z.start(a.currentTime+(nt.delay??0)),n.push(A),o.set(B,(o.get(B)||0)+1),A}catch{return null}}function V(B,nt,L,Z,N){B.positionX?N?(E(B.positionX,nt,N),E(B.positionY,L,N),E(B.positionZ,Z,N)):(B.positionX.value=nt,B.positionY.value=L,B.positionZ.value=Z):B.setPosition(nt,L,Z)}function q(B,nt){const L=Math.hypot(B.at.x-h.x,B.at.z-h.z),Z=900+17e3*Math.exp(-L/38);nt?E(B.air.frequency,Z,nt):B.air.frequency.value=Z,V(B.pan,B.at.x,B.y,B.at.z,nt)}function Y(B,nt,{outside:L=!0,at:Z=null,y:N=1,ref:A=3,time:w=.6,sound:j=B}={}){let st=e.get(B);if(!st){const lt=t.get(j)?.[0];if(!lt||nt<.001)return;const zt=a.createBufferSource();zt.buffer=y(lt),zt.loop=!0;const Dt=x(0);let $=null;zt.connect(Dt),Z?($=a.createPanner(),$.panningModel="HRTF",$.distanceModel="inverse",$.refDistance=A,$.rolloffFactor=1.4,V($,Z.x,N,Z.z,0),Dt.connect($),$.connect(L?c.outside:c.body)):Dt.connect(L?c.outside:c.body),zt.start(0,Math.random()*zt.buffer.duration),st={src:zt,amp:Dt,pan:$,at:Z,unit:O(j,lt),last:-1},e.set(B,st)}st.pan&&st.at!==Z&&(st.at=Z,V(st.pan,Z.x,N,Z.z,.12));const _t=nt*st.unit;Math.abs(_t-st.last)>4e-4&&(st.last=_t,E(st.amp.gain,_t,w))}function ct(B,nt=.25){for(const L of n)if(B(L)){E(L.amp.gain,0,nt);try{L.src.stop(a.currentTime+nt*5)}catch{}}}const J=new Map;let et=[],gt=null,D=0,K=9,at=.5,P=!0,Q=0,St=6;function Mt(B){let nt=J.get(B);if(!nt){const L=dc[B.type];nt={state:B.state,x:B.x,z:B.z,next:li(2,L?L.every[1]:20),quiet:0},J.set(B,nt)}return nt}function pt(B,nt,L){const Z=dc[B.type];if(!Z||B.distanceToPlayer>Z.reach)return;const N=Vu(Z[L]);if(N==="siren"&&L==="idle"){if(St>0)return;St=24}L!=="idle"&&ct(w=>w.tag===B.id,.05);const A=B.type==="smile"&&N==="scream"?.72:B.type==="eyeless"&&N==="growl"?1.2:1;F(N,{at:B,y:B.type==="siren"?7:B.type==="rake"?.8:1.7,ref:Z.ref,follow:!0,tag:B.id,rate:A}),nt.next=li(...Z.every),nt.quiet=1.1}function At(B,nt){let L=1/0;St-=B;for(let Z=0;Z<nt.length;Z++){const N=nt[Z],A=dc[N.type];if(!A)continue;const w=Mt(N),j=N.distanceToPlayer;if(N.state!=="FLEEING"&&j<L&&(L=j),w.quiet-=B,N.state!==w.state){const _t=w.state==="PATROL"||w.state==="STALK";N.state==="CHASE"&&_t?pt(N,w,"alert"):N.state==="WINDUP"&&w.quiet<=0?pt(N,w,"windup"):(N.state==="STAGGERED"||N.state==="FLEEING"&&w.state!=="STAGGERED")&&pt(N,w,"hurt"),w.state=N.state}w.next-=B*(N.state==="CHASE"?2.2:N.state==="STALK"?1.3:1),w.next<=0&&(w.next=li(...A.every),N.state!=="STAGGERED"&&pt(N,w,"idle"));const st=Math.hypot(N.x-w.x,N.z-w.z);st>A.stride&&(st<6&&A.step&&j<A.stepRef*11&&F(A.step,{at:{x:N.x,z:N.z},y:.1,ref:A.stepRef,rate:A.rate,gain:N.state==="CHASE"?1.5:1}),w.x=N.x,w.z=N.z)}return L}function bt(B){if(d&&Math.random()<.6){F("creak",{at:{x:h.x+li(-2.5,2.5),z:h.z+li(-2.5,2.5)},y:li(0,3),ref:2});return}const nt=Math.random()*Math.PI*2,L=li(9,34),Z={x:h.x+Math.cos(nt)*L,z:h.z+Math.sin(nt)*L},N=Math.random();N<.22&&B<.45?F("owl",{at:Z,y:9,ref:9}):N<.68?F("treeCreak",{at:Z,y:6,ref:7}):F("snap",{at:Z,y:.3,ref:6})}function Ot(B,nt,L,Z){if(!(!c||!L||u))try{const N=qs(B||0,0,.1);D+=N;const A=L.player;g=L;const w=L.screen==="playing";L.screen!==f&&((L.screen==="gameover"||L.screen==="victory")&&ct(()=>!0,.35),L.screen==="victory"&&F("portalOpen",{gain:.6}),f=L.screen),h.x=A.x,h.y=A.y,h.z=A.z,h.yaw=A.yaw;const j=a.listener,st=-Math.sin(A.yaw),_t=-Math.cos(A.yaw);j.positionX?(E(j.positionX,A.x,.02),E(j.positionY,A.y,.02),E(j.positionZ,A.z,.02),E(j.forwardX,st,.02),E(j.forwardZ,_t,.02)):(j.setPosition(A.x,A.y,A.z),j.setOrientation(st,0,_t,0,1,0));const lt=It.CABIN_POS;d=w&&Math.abs(A.x-lt.x)<3.6&&Math.abs(A.z-lt.z)<3;const zt=qs(L.progression.voidCorruption||0,0,1),Dt=L.screen==="gameover";E(c.wall.frequency,d?1100:Dt?260:f==="paused"?700:2e4,.18),E(c.outside.gain,d?.72:f==="paused"?.4:1,.2),E(c.toCabin.gain,d?.9:0,.1);const $=w&&Z?At(N,Z):1/0;for(const qt of n)qt.follow&&qt.pan&&q(qt,.05);const yt=mo(9,27,$);Y("wind",(.75+zt*.5)*(Dt?.5:1)),Y("night",Dt?0:yt*Math.pow(1-zt,1.6),{time:yt<.5?.25:2.5}),Y("fire",1,{outside:!1,at:{x:lt.x-2.65,z:lt.z+1.25},y:.5,ref:1.3});let tt=null,ut=24;for(let qt=0;qt<et.length;qt++){const jt=Math.hypot(et[qt].x-A.x,et[qt].z-A.z);jt<ut&&(ut=jt,tt=et[qt])}if(tt&&(gt=tt),gt&&Y("torch",tt?mo(24,14,ut):0,{sound:"fire",at:gt,y:1.6,ref:1.1,time:.3}),Y("void",Dt?.7:zt<.05?0:.35+zt*1.5,{time:1.5}),Y("portal",L.progression.portalOpen&&w?1:0,{at:It.PORTAL_POS,y:3,ref:7}),Y("static",w?Math.pow(qs(A.staticIntensity||0,0,1),1.3):0,{outside:!1,time:.05}),!w||L.progression.activeLore)return;K-=N,K<=0&&(K=li(11,30)*(1-zt*.45),bt(zt));const Ft=A.health/A.maxHealth,xt=A.sanity/A.maxSanity,G=Math.max(mo(.6,.1,Ft),mo(.6,.15,xt)*.8,mo(84,150,A.heartbeatRate||62),(A.staticIntensity||0)*.7);at-=N,at<=0&&(at=60/qs(A.heartbeatRate||62,48,170),G>.1&&F("heart",{gain:.35+G*1.3,wet:0}));const Ht=Math.max(mo(.6,.12,A.stamina/A.maxStamina),G>.55?G*.7:0);Q-=N,Q<=0&&(Ht>.08&&(F(P?"breathIn":"breathOut",{gain:.35+Ht*1.25,rate:.92+Ht*.22,wet:.08}),P=!P),Q=1.05-Ht*.5)}catch{}}const rt={"player:footstep":B=>{const nt=g?.player.isCrouching;F(B?.surface==="wood"?"stepWood":"stepDirt",{gain:B?.sprinting?1.5:nt?.4:.9,rate:B?.sprinting?1.07:nt?.92:1,wet:B?.surface==="wood"?.4:.1})},"flashlight:toggle":B=>F(B?.on?"switchOn":"switchOff",{wet:.12}),"weapon:swing":()=>F("swing",{wet:.1}),"weapon:hit":B=>F("hit",{wet:.35,gain:B?.result?.parried?1.2:1})&&B?.result?.parried&&F("metal",{gain:1.6,rate:1.2}),"weapon:broken":()=>F("broken",{wet:.4,delay:.03}),"item:pickup":B=>{const nt=B?.type||B?.kind;nt==="shard"?F("shard",{wet:.6}):nt==="whetstone"?F("sharpen",{wet:.3}):nt==="weapon"?F("metal",{wet:.4}):(F("rustle",{wet:.2}),F("switchOn",{delay:.24,wet:.2,rate:.85}))},"player:damage":()=>F("wound",{wet:.15}),"void:pulse":()=>F("pulse",{wet:.7}),"void:phase":()=>F("rupture",{outside:!0,wet:.5}),"portal:opened":()=>F("portalOpen",{at:It.PORTAL_POS,y:3,ref:40}),"lore:open":()=>F("paper"),"lore:close":()=>F("paper",{gain:.6,rate:1.1}),"game:gameover":()=>F("rupture",{rate:.6,gain:.8}),"game:restart":()=>{J.clear(),K=9,St=6}};for(const[B,nt]of Object.entries(rt)){const L=i?.on?.(B,nt);L&&s.push(L)}function Et(){u||(u=!0,s.forEach(B=>B()),r?.terminate(),a?.close?.().catch?.(()=>{}),a=null,c=null)}function U(){return{ready:t.size,rendering:!!r||m<0,recorded:m,context:a?.state??"none",voices:n.map(B=>B.name),heard:Object.fromEntries(o),beds:Object.fromEntries([...e].map(([B,nt])=>[B,+nt.last.toFixed(3)]))}}function Vt(B){et=B}return{init:S,update:Ot,setMuted:M,setFlames:Vt,dispose:Et,inspect:U}}function bi(i,t,e){return i<t?t:i>e?e:i}const zs=380,$o=18,ii=48,Bu=58,Ry=20;function Py(i,t,e){const n=t&&typeof t.fov=="number"?t.fov:72,o=new z,s=new z,r=new z,a=new z,c=new z,l=new z,u=new z;let h=0,f=0,d=n,g=!1,v=!1,p=0;const m=3.2;let _=!1,y=0;const x=3.6;let T=!1;const b=new Float32Array(zs*3),R=new Float32Array(zs*3),E=new Float32Array(zs);for(let N=0;N<zs;N++){const A=N*3;b[A+0]=Math.random(),b[A+1]=Math.random(),b[A+2]=Math.random(),R[A+0]=Math.random(),R[A+1]=Math.random(),R[A+2]=N/zs,E[N]=.55+Math.random()*1.15}const S=new Ee;S.setAttribute("position",new ne(b,3)),S.setAttribute("aSeed",new ne(R,3)),S.setAttribute("aScale",new ne(E,1));const M=new gn({transparent:!0,depthWrite:!1,blending:Ji,uniforms:{uTime:{value:0},uPlayerPos:{value:new z(0,1.72,32)},uCorruption:{value:0},uDensity:{value:1},uPixelRatio:{value:1}},vertexShader:`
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

        vec3 box = vec3(${Bu.toFixed(1)}, ${Ry.toFixed(1)}, ${Bu.toFixed(1)});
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
    `}),C=new ja(S,M);C.frustumCulled=!1,C.renderOrder=4,i.add(C);const O=Ne.uPulse.value.set(0,0,0,0),F=new Float32Array($o*3),V=new Float32Array($o),q=new Float32Array($o);for(let N=0;N<$o;N++){const A=1-N/($o-1);V[N]=N===0?44:12+A*22,q[N]=N===0?1:Math.pow(A,1.55)*.72}const Y=new Ee;Y.setAttribute("position",new ne(F,3)),Y.setAttribute("aSize",new ne(V,1)),Y.setAttribute("aAlpha",new ne(q,1));const ct=new gn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ji,uniforms:{uGlobalAlpha:{value:0},uPixelRatio:{value:1},uColor:{value:new Zt(10406143)},uTipColor:{value:new Zt(15911033)}},vertexShader:`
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
    `}),J=new ja(Y,ct);J.visible=!1,J.frustumCulled=!1,J.renderOrder=9,i.add(J);const et=new Float32Array(ii*3),gt=new Float32Array(ii*3),D=new Float32Array(ii*3),K=new Float32Array(ii),at=new Float32Array(ii),P=new Float32Array(ii),Q=new Float32Array(ii);let St=0,Mt=0;const pt=new Ee;pt.setAttribute("position",new ne(et,3)),pt.setAttribute("aColor",new ne(D,3)),pt.setAttribute("aSize",new ne(P,1)),pt.setAttribute("aAlpha",new ne(Q,1));const At=new gn({transparent:!0,depthWrite:!1,blending:Ji,uniforms:{uPixelRatio:{value:1}},vertexShader:`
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
    `}),bt=new ja(pt,At);bt.visible=!1,bt.frustumCulled=!1,bt.renderOrder=7,i.add(bt);function Ot(N,A,w,j,st,_t,lt,zt,Dt,$,yt,tt,ut){for(let Ft=0;Ft<j;Ft++){const xt=St;St=(St+1)%ii;const G=xt*3;et[G+0]=N+(Math.random()-.5)*.25,et[G+1]=A+(Math.random()-.5)*.25,et[G+2]=w+(Math.random()-.5)*.25;const Ht=Math.random()*Math.PI*2,qt=.15+Math.random()*.85,jt=yt*(.45+Math.random()*.75);gt[G+0]=Math.cos(Ht)*jt,gt[G+1]=qt*jt,gt[G+2]=Math.sin(Ht)*jt;const W=Math.random();D[G+0]=st+(zt-st)*W,D[G+1]=_t+(Dt-_t)*W,D[G+2]=lt+($-lt)*W;const Ut=ut*(.65+Math.random()*.65);K[xt]=Ut,at[xt]=Ut,P[xt]=tt*(.7+Math.random()*.7),Q[xt]=1}Mt=Math.min(ii,Mt+j),bt.visible=!0,pt.attributes.position.needsUpdate=!0,pt.attributes.aColor.needsUpdate=!0,pt.attributes.aSize.needsUpdate=!0,pt.attributes.aAlpha.needsUpdate=!0}function rt(N){h=bi(h+(N||0),0,1)}function Et(N,A){const w=N&&typeof N.x=="number"?N.x:t.position.x,j=N&&typeof N.y=="number"?N.y:t.position.y-1,st=N&&typeof N.z=="number"?N.z:t.position.z;if(o.set(w,j,st),O.set(w,st,0,0),v=!0,p=0,A&&typeof A.x=="number"&&typeof A.z=="number"){l.set(w,j+1.15,st);const _t=A.x,lt=A.z,zt=typeof A.y=="number"?A.y+1.2:j+1.2;a.set(_t-w,zt-l.y,lt-st);const Dt=a.length(),$=Math.min(Dt,34);Dt>.5&&a.multiplyScalar($/Dt),s.copy(l).add(a),c.copy(l).lerp(s,.5),c.y+=3+Math.min(4,$*.08),T=!0,_=!0,y=0,J.visible=!0}else T=!1,_=!1,J.visible=!1}function U(N,A){const w=1-N;A.x=w*w*l.x+2*w*N*c.x+N*N*s.x,A.y=w*w*l.y+2*w*N*c.y+N*N*s.y,A.z=w*w*l.z+2*w*N*c.z+N*N*s.z}const Vt=[];function B(N,A){!e||typeof e.on!="function"||(e.on(N,A),Vt.push([N,A]))}B("void:pulse",N=>{Et(N?.origin,N?.targetPos),rt(.28)}),B("weapon:hit",N=>{const A=N?.result||N,w=!!A?.parried,j=A?.point;let st,_t,lt;j&&typeof j.x=="number"?(st=j.x,_t=typeof j.y=="number"?j.y:t.position.y,lt=j.z):(t.getWorldPosition(u),t.getWorldDirection(r),st=u.x+r.x*1.9,_t=u.y+r.y*1.9,lt=u.z+r.z*1.9),w?(Ot(st,_t,lt,24,1,.88,.45,1,.98,.85,6.2,26,.52),rt(.46)):(Ot(st,_t,lt,16,.95,.36,.16,.72,.12,.12,4.8,20,.42),rt(.32))}),B("weapon:broken",()=>{t.getWorldPosition(u),t.getWorldDirection(r),Ot(u.x+r.x*.95,u.y+r.y*.95-.15,u.z+r.z*.95,26,.82,.86,.92,.95,.42,.18,4.2,24,.72),rt(.65)}),B("player:damage",()=>{t.getWorldPosition(u),t.getWorldDirection(r),Ot(u.x+r.x*.7,u.y+r.y*.7,u.z+r.z*.7,14,.78,.12,.12,.45,.04,.04,2.6,28,.42),rt(.75)}),B("portal:opened",N=>{const A=typeof N?.x=="number"?N.x:0,w=typeof N?.z=="number"?N.z:-24;Ot(A,3.2,w,38,1,.74,.28,.82,.22,.18,9.5,42,1.35),rt(.55)}),B("void:phase",N=>{const A=N?.index??0;rt(.22+A*.07)});function nt(N,A,w,j){const st=bi(N||.016,.001,.05),_t=A||0,lt=bi(w?.progression?.voidCorruption??0,0,1),zt=typeof window<"u"?Math.min(window.devicePixelRatio||1,1.75):1;let Dt=1;if(w?.quality==="medium"?Dt=.65:w?.quality==="low"&&(Dt=.35),M.uniforms.uTime.value=_t,M.uniforms.uCorruption.value=lt,M.uniforms.uDensity.value=Dt,M.uniforms.uPixelRatio.value=zt,j?M.uniforms.uPlayerPos.value.set(j.x,typeof j.y=="number"?j.y:1.72,j.z):t&&M.uniforms.uPlayerPos.value.copy(t.position),v){p+=st;const ut=bi(p/m,0,1),Ft=1.5+Math.pow(ut,.72)*72;O.z=Ft,O.w=ut<.12?ut/.12:Math.pow(1-(ut-.12)/.88,1.45),p>=m&&(v=!1,O.w=0)}if(_&&T){y+=st;const ut=bi(y/x,0,1),Ft=bi(Math.pow(ut/.72,.82),0,1),xt=Y.attributes.position;for(let Ht=0;Ht<$o;Ht++){const qt=Ht*.028,jt=bi(Ft-qt,0,1);U(jt,a);const W=Math.sin(_t*7.5-Ht*.55)*.16*(1-ut*.4),Ut=Math.cos(_t*5.2-Ht*.4)*.14,ht=Ht*3;F[ht+0]=a.x+W,F[ht+1]=a.y+Ut+(ut>.72?Math.sin((ut-.72)*14)*.25:0),F[ht+2]=a.z-W*.6}xt.needsUpdate=!0;const G=ut<.1?ut/.1:ut>.76?1-(ut-.76)/.24:1;ct.uniforms.uGlobalAlpha.value=bi(G,0,1),ct.uniforms.uPixelRatio.value=zt,w?.progression?.portalOpen?(ct.uniforms.uColor.value.setHex(15244349),ct.uniforms.uTipColor.value.setHex(16773314)):(ct.uniforms.uColor.value.setHex(10406143),ct.uniforms.uTipColor.value.setHex(15911033)),y>=x&&(_=!1,J.visible=!1)}if(Mt>0){At.uniforms.uPixelRatio.value=zt;let ut=0;const Ft=Math.exp(-st*2.8);for(let xt=0;xt<ii;xt++){if(K[xt]<=0){Q[xt]=0;continue}if(K[xt]-=st,K[xt]<=0){K[xt]=0,Q[xt]=0;continue}ut++;const G=xt*3;gt[G+0]*=Ft,gt[G+1]=gt[G+1]*Ft-6.8*st,gt[G+2]*=Ft,et[G+0]+=gt[G+0]*st,et[G+1]+=gt[G+1]*st,et[G+2]+=gt[G+2]*st,Q[xt]=bi(K[xt]/Math.max(.05,at[xt]),0,1)}Mt=ut,pt.attributes.position.needsUpdate=!0,pt.attributes.aAlpha.needsUpdate=!0,ut===0&&(bt.visible=!1)}const $=!w||w.screen==="playing";h>0&&(h=Math.max(0,h-st*1.65));const yt=h*h,tt=$?yt*5.2+(v&&p<.8?Math.sin(p/.8*Math.PI)*2.6:0):0;if(f+=(tt-f)*Math.min(1,st*14),t){const ut=n+f;Math.abs(ut-d)>.02?(t.fov=ut,d=ut,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix()):Math.abs(f)<=.02&&d!==n&&(t.fov=n,d=n,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix()),$&&yt>.001?(t.rotation.z=Math.sin(_t*47)*yt*.028,g=!0):g&&(t.rotation.z=0,g=!1)}}function L(){h=0,f=0,v=!1,p=0,O.w=0,_=!1,y=0,T=!1,J.visible=!1;for(let N=0;N<ii;N++)K[N]=0,Q[N]=0;Mt=0,bt.visible=!1,pt.attributes.aAlpha.needsUpdate=!0,M.uniforms.uCorruption.value=0,t&&(t.fov=n,d=n,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix(),t.rotation.z=0,g=!1)}function Z(){for(let N=0;N<Vt.length;N++){const[A,w]=Vt[N];e&&typeof e.off=="function"&&e.off(A,w)}Vt.length=0,i.remove(C),i.remove(J),i.remove(bt),S.dispose(),M.dispose(),Y.dispose(),ct.dispose(),pt.dispose(),At.dispose()}return{update:nt,triggerPulseWave:Et,addTrauma:rt,reset:L,dispose:Z}}const Ly=1,Iy=new URLSearchParams(window.location.search).has("fps"),Dy=4.6,Uy=.7,Ny=110,Fy=1,zy="Do outro lado era estrada. Cinco da manhã, um caminhão passando. O motorista jurou que não tem mata nenhuma ali.",Oy="Você não viu o que era.";function Vy(i){let t=i;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function go(i){return Number.isFinite(i)?i<0?0:i>1?1:i:0}function ku(i){const t=Math.max(0,Math.floor(i||0)),e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function By(i){return i?typeof i=="string"?i.trim():typeof i=="object"&&typeof i.label=="string"?i.label.trim():"":""}function ky(i){if(!i)return"neutral";const t=String(i).toLowerCase();return t==="amber"||t==="shard"||t==="portal"||t==="gold"?"amber":t==="danger"||t==="crimson"||t==="error"||t==="warning"?"danger":t==="lore"||t==="info"?"info":"neutral"}const qu="WASD anda, mouse olha, F lanterna, C agacha, Shift corre, E pega e lê, clique usa o facão, Q solta o pulso, Esc para.";function qy(i,t,e={}){if(!i)throw new Error("createUI requires a valid rootEl container.");i.innerHTML="",i.innerHTML=`
    <div class="fx-damage" aria-hidden="true"></div>

    <div class="hud-layer is-hidden">
      <div class="hud-task"><b data-role="task"></b><span data-role="count"></span></div>
      <div class="hud-battery" data-role="battery" aria-hidden="true"><i data-role="charge"></i></div>
      <div class="hud-bearing" data-role="bearing" aria-hidden="true">
        <svg viewBox="0 0 24 30"><path d="M2 2.5 L6.5 1 L12.4 15.5 L18.8 0.6 L22 3.2 L13.6 22.8 L12.1 29 L10.4 22.4 Z"/></svg>
      </div>
      <div class="hud-fps${Iy?"":" is-hidden"}" data-role="fps-badge"></div>
      <div class="hud-dot" data-role="reticle" aria-hidden="true"></div>
      <svg class="hud-pulse" data-role="pulse-box" viewBox="0 0 60 60" aria-hidden="true">
        <path data-role="pulse-fill" pathLength="1" d="M30 5.5 C43 4.6 55.2 16 54.6 30.4 C54.4 44 43.6 55 29.4 54.6 C15.6 54.4 5 43.4 5.4 29.6 C5.6 16.4 16.4 5.8 31.6 5.2"/>
      </svg>
      <div class="hud-act" data-role="prompt">
        <span data-role="prompt-text"></span>
        <div class="hud-ring"><b data-role="prompt-verb"></b><i>E</i></div>
      </div>
      <div class="hud-body" data-role="vitals">
        ${[["health","vida"],["stamina","fôlego"],["sanity","lucidez"],["blade","facão"]].map(([M,C])=>`<div class="stroke stroke--${M}" data-role="${M}"><span>${C}</span><i><u></u></i></div>`).join("")}
      </div>
    </div>

    <div class="toast-container" data-role="toasts" aria-live="polite"></div>

    <section class="screen title-overlay" data-role="title-overlay">
      <h1>Ecos do Vazio</h1>
      <div class="menu">
        <button id="start-game-btn" type="button">Entrar</button>
        <div data-role="title-options">
          <div class="menu__options" data-role="options">
            <label>Qualidade
              <select id="quality-select" aria-label="Qualidade gráfica">
                <option value="high">alta</option>
                <option value="medium">média</option>
                <option value="low">baixa</option>
              </select>
            </label>
            <button id="mute-btn" type="button" aria-pressed="false">Som ligado</button>
          </div>
        </div>
      </div>
      <p class="aside">${qu}<br />Melhor de fone, com a luz apagada.</p>
    </section>

    <section class="screen pause-overlay is-hidden" data-role="pause-overlay" role="dialog" aria-modal="true" aria-label="Jogo pausado">
      <h2 data-role="pause-task">Parado</h2>
      <div class="menu">
        <button id="resume-btn" type="button">Voltar</button>
        <button id="restart-btn" type="button">Começar de novo</button>
        <div data-role="pause-options"></div>
      </div>
      <p class="aside">${qu}</p>
    </section>

    <section id="end-overlay" class="screen is-hidden" role="dialog" aria-modal="true" aria-live="assertive">
      <h2 data-role="end-title"></h2>
      <p class="end-message" data-role="end-message"></p>
      <p class="end-tally" data-role="end-tally"></p>
      <div class="menu"><button id="play-again-btn" type="button">Tentar de novo</button></div>
    </section>

    <section class="screen lore-overlay is-hidden" data-role="lore-overlay" role="dialog" aria-modal="true" aria-label="Bilhete">
      <article class="page">
        <canvas data-role="page" aria-hidden="true"></canvas>
        <h3 data-role="lore-title"></h3>
        <p data-role="lore-body"></p>
      </article>
      <p class="lore-aside" data-role="lore-aside"></p>
      <button id="close-lore-btn" type="button">Guardar</button>
    </section>
  `;const n=M=>i.querySelector(M),o=M=>n(`[data-role="${M}"]`),s={fxDamage:n(".fx-damage"),muteBtn:n("#mute-btn"),hudLayer:n(".hud-layer"),task:o("task"),count:o("count"),battery:o("battery"),charge:o("charge"),bearing:o("bearing"),fpsBadge:o("fps-badge"),pulseBox:o("pulse-box"),pulseFill:o("pulse-fill"),reticle:o("reticle"),prompt:o("prompt"),promptText:o("prompt-text"),promptVerb:o("prompt-verb"),toasts:o("toasts"),titleOverlay:o("title-overlay"),titleOptions:o("title-options"),pauseOverlay:o("pause-overlay"),pauseTask:o("pause-task"),pauseOptions:o("pause-options"),options:o("options"),qualitySelect:n("#quality-select"),startBtn:n("#start-game-btn"),resumeBtn:n("#resume-btn"),restartBtn:n("#restart-btn"),endOverlay:n("#end-overlay"),endTitle:o("end-title"),endMessage:o("end-message"),endTally:o("end-tally"),playAgainBtn:n("#play-again-btn"),loreOverlay:o("lore-overlay"),page:o("page"),loreTitle:o("lore-title"),loreBody:o("lore-body"),loreAside:o("lore-aside"),closeLoreBtn:n("#close-lore-btn")},r=Object.fromEntries(["health","stamina","sanity","blade"].map(M=>{const C=o(M);return[M,{el:C,fill:C.querySelector("u"),value:-1,shown:null,hold:0,low:null}]}));function a(M,C,O,{low:F=.3,hold:V=1.8,always:q=!1,step:Y=.004}={}){Math.abs(C-M.value)>=Y&&(M.value>=0&&(M.hold=V),M.value=C,M.fill.style.transform=`scaleX(${C.toFixed(3)})`),M.hold=Math.max(0,M.hold-O);const ct=q||M.hold>0||C<F;ct!==M.shown&&M.el.classList.toggle("is-shown",M.shown=ct),C<F!==M.low&&M.el.classList.toggle("is-low",M.low=C<F)}const c={screen:"",muted:null,quality:"",shards:-1,fps:-1,pulseReady:null,promptText:"",loreKey:"",endSignature:"",behind:null,portal:null,task:"",charge:-1,lamp:null},l=[];let u=0,h=0;function f(M,C="neutral"){const O=typeof M=="string"?M.trim():"";if(!O)return;for(;l.length>=Ly;)l.shift().el.remove();const F=document.createElement("div");F.className=`toast toast--${ky(C)}`,F.textContent=O,s.toasts.appendChild(F),l.push({el:F,remaining:Dy,leaving:!1})}function d(){for(;l.length>0;)l.pop().el.remove()}function g(M){if(l.length===0)return;const C=Math.min(Math.max(M||0,0),.25);for(let O=l.length-1;O>=0;O-=1){const F=l[O];F.remaining-=C,!F.leaving&&F.remaining<=Uy&&(F.leaving=!0,F.el.classList.add("is-leaving")),F.remaining<=0&&(F.el.remove(),l.splice(O,1))}}function v(M,C){if(c.screen!==M&&(c.screen=M,s.titleOverlay.classList.toggle("is-hidden",M!=="title"),s.toasts.classList.toggle("is-hidden",M!=="playing"),s.hudLayer.classList.toggle("is-hidden",M!=="playing"),s.pauseOverlay.classList.toggle("is-hidden",M!=="paused"),s.endOverlay.classList.toggle("is-hidden",M!=="gameover"&&M!=="victory"),M==="title"?s.titleOptions.appendChild(s.options):M==="paused"&&s.pauseOptions.appendChild(s.options),M==="title"&&(d(),c.endSignature="")),M==="gameover"||M==="victory"){const O=C.progression||{},F=`${M}|${C.deathReason||""}|${O.shardsCollected}|${Math.floor(C.elapsed||0)}`;if(c.endSignature!==F){c.endSignature=F;const V=M==="victory",q=O.shardsCollected??0;s.endOverlay.classList.toggle("is-gameover",!V),s.endTitle.textContent=V?"Você saiu":"Você morreu",s.endMessage.textContent=V?zy:C.deathReason||Oy,s.endTally.textContent=V?`Levou ${ku(C.elapsed)}.`:`Durou ${ku(C.elapsed)}. Achou ${q} de ${It.TOTAL_SHARDS}.`,s.playAgainBtn.textContent=V?"Jogar outra vez":"Tentar de novo"}}}function p(M,C){if(!C)return;const O=Math.min(Math.max(M||0,0),.25),F=C.screen||"title",V=C.player||{},q=C.inventory||{},Y=C.combat||{},ct=C.progression||{};v(F,C),C.quality&&c.quality!==C.quality&&(c.quality=C.quality,s.qualitySelect.value=C.quality);const J=!!C.muted;c.muted!==J&&(c.muted=J,s.muteBtn.setAttribute("aria-pressed",String(J)),s.muteBtn.textContent=J?"Som desligado":"Som ligado");const et=ct.activeLore,gt=et?`${et.title||""}|${et.body||""}`:"";if(c.loreKey!==gt){c.loreKey=gt;const nt=!!et;if(s.loreOverlay.classList.toggle("is-hidden",!nt),nt){s.loreTitle.textContent=et.title||"",s.loreBody.textContent=et.body||"";const L=s.page.parentElement,Z=!!et.poster;if(L.classList.toggle("page--poster",Z),s.loreAside.textContent=et.aside||"",Z){const N=zh(760);s.page.width=N.width,s.page.height=N.height,s.page.getContext("2d").drawImage(N,0,0)}else r_(s.page,L.offsetWidth||480,L.offsetHeight||320,(et.body||"").length)}}const D=F==="playing",K=go((V.sanity??100)/(V.maxSanity||100)),at=go((V.health??100)/(V.maxHealth||100)),P=D?go((V.damageFlash??0)*.6+(at<.35?(.35-at)*.95:0)):0;if(s.fxDamage.style.opacity=P.toFixed(3),u>0&&(u=Math.max(0,u-O),u===0&&s.reticle.classList.remove("is-hit")),g(O),!D)return;const Q=Math.max(0,Math.min(It.TOTAL_SHARDS,ct.shardsCollected??0));c.shards!==Q&&(c.shards=Q,s.count.textContent=Q?`${Q} de ${It.TOTAL_SHARDS}`:"");const St=ct.portalOpen?"Corra pro arco":q.hasFlashlight||Q?"Ache os dez pedaços do arco":"Entre no casebre";c.task!==St&&(c.task=St,s.task.textContent=St,s.pauseTask.textContent=St);const Mt=Vy((Y.nearestShardBearing??0)*Fy),pt=Math.max(-1,Math.min(1,Mt/(Math.PI*.5)));s.bearing.style.transform=`translate3d(${(pt*Ny).toFixed(1)}px, 0, 0) rotate(${(-pt*38).toFixed(1)}deg)`;const At=Math.abs(Mt)>Math.PI*.5;c.behind!==At&&s.bearing.classList.toggle("is-behind",c.behind=At);const bt=!!ct.portalOpen;if(c.portal!==bt&&s.bearing.classList.toggle("is-portal",c.portal=bt),h-=O,h<=0){h=.25;const nt=Math.max(0,Math.round(C.fps??0));c.fps!==nt&&(c.fps=nt,s.fpsBadge.textContent=`${nt} fps`)}const Ot=Math.max(0,Y.pulseCooldown??0),rt=Ot<=.02;rt||(s.pulseFill.style.strokeDashoffset=go(Ot/It.PULSE_COOLDOWN).toFixed(3)),c.pulseReady!==rt&&s.pulseBox.classList.toggle("is-cooling",!(c.pulseReady=rt)),a(r.health,at,O,{low:.5,hold:4}),a(r.stamina,go((V.stamina??100)/(V.maxStamina||100)),O,{low:.35,hold:.7}),a(r.sanity,K,O,{low:.45,hold:2.5,step:.02});const Et=!!q.hasFlashlight;c.lamp!==Et&&s.battery.classList.toggle("is-hidden",!(c.lamp=Et));const U=Math.ceil(go((q.battery??0)/It.FLASHLIGHT_MAX_BATTERY)*20)/20;c.charge!==U&&(c.charge=U,s.charge.style.transform=`scaleX(${U})`,s.battery.classList.toggle("is-low",U<.25));const Vt=q.hasWeapon?go((q.weaponDurability??0)/It.WEAPON_MAX_DURABILITY):1;a(r.blade,Vt,O,{low:.21,hold:3});const B=et?"":By(ct.activePrompt);c.promptText!==B&&(c.promptText=B,s.prompt.classList.toggle("is-ready",B!==""),s.reticle.classList.toggle("is-interactive",B!==""),B&&(s.promptText.textContent=B,s.promptVerb.textContent=B.split(" ")[0]))}const m=()=>e.onStart?.(),_=()=>e.onResume?.(),y=()=>e.onRestart?.(),x=()=>e.onRestart?.(),T=()=>e.onMuteToggle?.(),b=()=>e.onCloseLore?.(),R=M=>e.onQualityChange?.(M.target.value);s.startBtn.addEventListener("click",m),s.resumeBtn.addEventListener("click",_),s.restartBtn.addEventListener("click",y),s.playAgainBtn.addEventListener("click",x),s.muteBtn.addEventListener("click",T),s.closeLoreBtn.addEventListener("click",b),s.qualitySelect.addEventListener("change",R);const E=[];t&&typeof t.on=="function"&&((C,O)=>{const F=t.on(C,O);typeof F=="function"?E.push(F):typeof t.off=="function"&&E.push(()=>t.off(C,O))})("weapon:hit",()=>{u=.18,s.reticle.classList.add("is-hit")});function S(){s.startBtn.removeEventListener("click",m),s.resumeBtn.removeEventListener("click",_),s.restartBtn.removeEventListener("click",y),s.playAgainBtn.removeEventListener("click",x),s.muteBtn.removeEventListener("click",T),s.closeLoreBtn.removeEventListener("click",b),s.qualitySelect.removeEventListener("change",R);for(const M of E)M();E.length=0,d(),i.innerHTML=""}return{update:p,showToast:f,dispose:S}}const Hy=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,ga=`
  uniform sampler2D tDepth;
  uniform mat4 uInvProj; uniform mat4 uCamWorld;
  vec3 viewPos(vec2 uv) {
    float z = texture2D(tDepth, uv).r;
    vec4 p = uInvProj * vec4(vec3(uv, z) * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`,Gy=`
  #include <packing>
  varying vec2 vUv;
  ${ga}
  uniform mat4 uProj; uniform vec2 uRes; uniform float uTime; uniform float uFrame;
  uniform sampler2D tMoonShadow; uniform mat4 uMoonMat; uniform float uMoonOn; uniform vec3 uMoonCol;
  uniform sampler2D tSpotShadow; uniform mat4 uSpotMat; uniform float uSpotShadowOn;
  uniform vec3 uSpotPos; uniform vec3 uSpotDir; uniform vec3 uSpotCol; uniform vec2 uSpotCos;
  uniform vec4 uLampP[4]; uniform vec3 uLampC[4];
  uniform vec4 uPulse; uniform float uCorruption;
  uniform float uMist; uniform int uSteps; uniform float uAO;
  ${Ul}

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
    vec3 ro = uCamWorld[3].xyz;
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
      float dens = (0.0060 + ground * 0.026 * smoothstep(0.30, 0.80, nz)) * uMist;
      vec3 L = vec3(0.0);
      if (uMoonOn > 0.5) L += uMoonCol * phaseM * shadowAt(tMoonShadow, uMoonMat, p);
      else L += uMoonCol * phaseM * 0.35;
      vec3 sd = p - uSpotPos; float sl = length(sd);
      float cone = smoothstep(uSpotCos.x, uSpotCos.y, dot(sd / max(sl, 1e-3), uSpotDir));
      if (cone > 0.0) {
        float sh = uSpotShadowOn > 0.5 ? shadowAt(tSpotShadow, uSpotMat, p) : 1.0;
        L += uSpotCol * cone * sh / (1.0 + sl * sl * 0.10) * (0.55 + 0.9 * nz);
      }
      sum += L * dens * dt * trans;
      trans *= exp(-dens * dt);
    }
    // Damp air glowing around every flame: the closed form of light scattered along
    // the ray, so halos stay smooth however far the flame is
    for (int i = 0; i < 4; i++) {
      vec3 lc = uLampC[i];
      if (lc.r + lc.g + lc.b < 1e-4) continue;
      vec3 toL = uLampP[i].xyz - ro;
      float b = dot(toL, rd);
      float hh = sqrt(max(dot(toL, toL) - b * b, 0.0) + 0.012);
      float g = (atan((dist - b) / hh) + atan(b / hh)) / hh;
      float fall = exp(-hh * 0.30) * exp(-max(b, 0.0) * 0.016);
      sum += lc * g * fall * uLampP[i].w * uMist;
    }
    if (uPulse.w > 0.001 && depth < 160.0) {
      // Echolocation: a thin front with fading echoes painted onto whatever it crosses
      float back = uPulse.z - length(wp.xz - uPulse.xy);
      float w = 0.35 + uPulse.z * 0.012;
      float ring = exp(-back * back / (w * w)) * 0.55;
      for (int e = 1; e <= 3; e++) { float b = back - float(e) * (1.4 + uPulse.z * 0.05); ring += exp(-b * b / (w * w)) * 0.16 / float(e); }
      ring += step(0.0, back) * exp(-back * 0.35) * 0.05;
      sum += mix(vec3(0.62, 0.70, 0.66), vec3(1.0, 0.62, 0.40), uCorruption) * ring * 0.42 * uPulse.w * smoothstep(1.5, 9.0, dist);
    }
    // Nothing right against the lens (hands, blade) should wear a veil of haze
    gl_FragColor = vec4(min(sum, vec3(8.0)) * smoothstep(0.45, 2.2, dist), ao);
  }
`,Wy=`
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uPx;
  ${ga}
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
`,Xy=`
  varying vec2 vUv; uniform sampler2D tColor; uniform mat4 uReproj; uniform float uShutter; uniform vec2 uRes;
  ${ga}
  void main() {
    float z = texture2D(tDepth, vUv).r;
    vec4 c = texture2D(tColor, vUv);
    float d0 = -viewPos(vUv).z;
    vec4 prev = uReproj * vec4(vec3(vUv, z) * 2.0 - 1.0, 1.0);
    vec2 vel = (vUv - (prev.xy / prev.w * 0.5 + 0.5)) * uShutter * smoothstep(0.6, 1.4, d0);
    float px = length(vel * uRes);
    if (px < 1.2) { gl_FragColor = c; return; }
    vel *= min(1.0, uRes.y * 0.055 / px);
    float j = ign(gl_FragCoord.xy) - 0.5;
    vec3 acc = c.rgb; float ws = 1.0;
    for (int i = 0; i < 12; i++) {
      vec2 uv = vUv + vel * ((float(i) + 0.5 + j) / 12.0 - 0.5);
      float w = step(d0 * 0.90, -viewPos(uv).z);
      acc += min(texture2D(tColor, uv).rgb, vec3(12.0)) * w; ws += w;
    }
    gl_FragColor = vec4(acc / ws, 1.0);
  }
`,Yy=`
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
`,Zy=`
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uPx; uniform float uGain;
  void main() {
    vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
    c += (texture2D(tSrc, vUv + vec2(uPx.x, 0)).rgb + texture2D(tSrc, vUv - vec2(uPx.x, 0)).rgb
        + texture2D(tSrc, vUv + vec2(0, uPx.y)).rgb + texture2D(tSrc, vUv - vec2(0, uPx.y)).rgb) * 2.0;
    c += texture2D(tSrc, vUv + uPx).rgb + texture2D(tSrc, vUv - uPx).rgb
       + texture2D(tSrc, vUv + uPx * vec2(1, -1)).rgb + texture2D(tSrc, vUv + uPx * vec2(-1, 1)).rgb;
    gl_FragColor = vec4(c / 16.0 * uGain, 1.0);
  }
`,$y=`
  varying vec2 vUv;
  ${ga}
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
    float asp = uRes.x / uRes.y;
    vec2 cc = c * vec2(asp, 1.0) / max(asp, 1.0) * 1.35;
    float r2 = dot(cc, cc);
    // Cheap wide lens: straight trunks bow outwards toward the frame edge
    const float K = 0.30;
    float corner = 0.4556 * (1.0 + 1.0 / (max(asp, 1.0) * max(asp, 1.0)));
    vec2 uv = 0.5 + c * (1.0 + K * r2) / (1.0 + K * corner);
    // Fear bends the edges of vision; calm play stays perfectly stable
    uv += c * r2 * (sin(uTime * 2.1) * 0.030 + 0.020) * uFear;
    float tear = step(0.985, h12(vec2(floor(uv.y * 46.0), floor(uTime * 14.0)))) * smoothstep(0.55, 1.0, uFear);
    uv.x += tear * (h12(vec2(floor(uTime * 14.0), 3.0)) - 0.5) * 0.045;

    vec2 ca = c * r2 * (0.0050 + 0.030 * uFear + 0.03 * uHurt);
    vec3 col = vec3(texture2D(tColor, uv + ca).r, texture2D(tColor, uv).g, texture2D(tColor, uv - ca).b);
    vec2 px = 1.0 / uRes;
    // Sharp in the middle, soft at the rim, like the glass on a small camera
    float soft = smoothstep(0.10, 0.62, r2) * uRes.y / 1080.0 * 3.4;
    vec2 o = px * max(1.0, soft);
    vec3 nb = texture2D(tColor, uv + vec2(o.x, 0)).rgb + texture2D(tColor, uv - vec2(o.x, 0)).rgb
            + texture2D(tColor, uv + vec2(0, o.y)).rgb + texture2D(tColor, uv - vec2(0, o.y)).rgb;
    vec3 dg = texture2D(tColor, uv + o * 0.8).rgb + texture2D(tColor, uv - o * 0.8).rgb
            + texture2D(tColor, uv + o * vec2(0.8, -0.8)).rgb + texture2D(tColor, uv + o * vec2(-0.8, 0.8)).rgb;
    float rim = smoothstep(0.9, 2.2, soft);
    vec3 crisp = max(col + (col - nb * 0.25) * uSharp / (1.0 + dot(col, vec3(1.0)) * 4.0), 0.0);
    col = mix(crisp, (col + nb + dg) / 9.0, rim);

    // Haze is half resolution: take it only from neighbours at the same depth
    vec2 hr = vec2(textureSize(tScatter, 0)), hp = uv * hr - 0.5, hb = floor(hp), hf = hp - hb;
    float zc = -viewPos(uv).z;
    vec4 sc = vec4(0.0); float sw = 0.0;
    for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
      vec2 t = (hb + vec2(i, j) + 0.5) / hr;
      float k = ((i == 0 ? 1.0 - hf.x : hf.x) * (j == 0 ? 1.0 - hf.y : hf.y) + 0.02) * (1e-3 + exp(-abs(-viewPos(t).z - zc) / (0.05 * zc + 0.03)));
      sc += texture2D(tScatter, t) * k; sw += k;
    }
    sc /= sw;
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col *= mix(sc.a, 1.0, smoothstep(0.35, 1.6, lum));
    col += sc.rgb;
    // Halation: strong light bleeds back through the film base as red
    col += texture2D(tBloom, uv).rgb * vec3(0.16, 0.105, 0.075);

    float vig = 1.0 - smoothstep(0.08, 0.80, r2 * (1.0 + 0.6 * uFear)) * (0.72 + 0.2 * uFear);
    col *= vig * uExposure;
    col = mix(col, col * vec3(1.35, 0.35, 0.28), uHurt * smoothstep(0.02, 0.40, r2));

    col = agx(col);
    // Consumer camera at the end of its gain: brown shadows that never quite close, thin highlights
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    float sat = mix(1.02, 0.92, smoothstep(0.2, 0.8, uCorruption)) - 0.45 * uFear;
    col = max(l + (col - l) * sat, 0.0);
    col = pow(col, vec3(1.22)) * 1.08;
    col *= mix(vec3(1.03, 1.0, 0.97), vec3(1.05, 1.0, 0.92), smoothstep(0.05, 0.5, l));
    col = clamp(agxEotf(col), 0.0, 1.0);
    col = col * 0.985 + vec3(0.013, 0.0105, 0.0095);

    // Grain has a size: clumps about 1/800 of the frame, strongest where there is some light
    float cell = max(uRes.y / 800.0, 1.0);
    vec2 gp = gl_FragCoord.xy / cell + fract(uTime * 0.37) * 911.0;
    vec2 gi = floor(gp), gf = fract(gp);
    float g = mix(mix(h12(gi), h12(gi + vec2(1, 0)), gf.x), mix(h12(gi + vec2(0, 1)), h12(gi + vec2(1, 1)), gf.x), gf.y) - 0.5;
    float g2 = h12(gl_FragCoord.xy + fract(uTime * 0.71) * 517.0) - 0.5;
    col += (g + g2 * 0.45) * (0.052 + 0.06 * uFear) * (0.16 + 1.25 * smoothstep(0.0, 0.24, l)) * (1.0 - 0.7 * smoothstep(0.35, 0.9, l));
    gl_FragColor = vec4(col, 1.0);
  }
`,pc={high:{samples:4,steps:18,ao:1,half:.5},medium:{samples:2,steps:12,ao:1,half:.4},low:{samples:0,steps:7,ao:0,half:.3}};function jy(i){const t=new Al,e=new ia(-1,1,1,-1,0,1),n=new Re(new vn(2,2));n.frustumCulled=!1,t.add(n);const o=(D,K)=>new gn({vertexShader:Hy,fragmentShader:D,uniforms:K,depthTest:!1,depthWrite:!1,blending:di}),s=new Di(new Uint8Array([255,255,255,255]),1,1);s.needsUpdate=!0;const r={tDepth:{value:null},uInvProj:{value:new Jt},uCamWorld:{value:new Jt}},a=o(Gy,{...r,uProj:{value:new Jt},uRes:{value:new Nt},uTime:Ne.uTime,uPulse:Ne.uPulse,uCorruption:Ne.uCorruption,uFrame:{value:0},tMoonShadow:{value:s},uMoonMat:{value:new Jt},uMoonOn:{value:0},uMoonCol:{value:new Zt},tSpotShadow:{value:s},uSpotMat:{value:new Jt},uSpotShadowOn:{value:0},uSpotPos:{value:new z},uSpotDir:{value:new z(0,0,-1)},uSpotCol:{value:new Zt(0,0,0)},uSpotCos:{value:new Nt(.9,.95)},uLampP:{value:Array.from({length:4},()=>new Ae)},uLampC:{value:Array.from({length:4},()=>new z)},uMist:{value:1},uSteps:{value:16},uAO:{value:1}}),c=o(Wy,{...r,tSrc:{value:null},uPx:{value:new Nt}}),l=o(Yy,{tSrc:{value:null},uPx:{value:new Nt},uFirst:{value:0}}),u=o(Zy,{tSrc:{value:null},uPx:{value:new Nt},uGain:{value:1}});u.blending=Ji,u.transparent=!0;const h=o(Xy,{...r,tColor:{value:null},uReproj:{value:new Jt},uShutter:{value:1},uRes:{value:new Nt}}),f=o($y,{...r,tColor:{value:null},tScatter:{value:null},tBloom:{value:null},uTime:Ne.uTime,uCorruption:Ne.uCorruption,uExposure:{value:1},uFear:{value:0},uHurt:{value:0},uSharp:{value:.35},uRes:{value:new Nt}});let d=pc.high,g=null,v=null,p=null,m=null,_=[],y=2,x=2,T=0;const b=(D,K)=>new gi(Math.max(2,Math.floor(D)),Math.max(2,Math.floor(K)),{type:Ni,depthBuffer:!1});function R(){for(const D of[g,v,p,m,..._])D&&(D.depthTexture?.dispose(),D.dispose());_=[]}function E(){R(),g=new gi(y,x,{type:Ni,samples:d.samples}),g.depthTexture=new wl(y,x,Ui),v=b(y*d.half,x*d.half),p=b(y*d.half,x*d.half),m=b(y,x);for(let D=1;D<=4;D++)_.push(b(y/2**D,x/2**D));a.uniforms.uSteps.value=d.steps,a.uniforms.uAO.value=d.ao,f.uniforms.uRes.value.set(y,x),h.uniforms.uRes.value.set(y,x)}function S(D,K){D=Math.max(2,Math.floor(D)),K=Math.max(2,Math.floor(K)),!(D===y&&K===x&&g)&&(y=D,x=K,E())}function M(D){d=pc[D]||pc.high,g&&E()}function C(D,K){n.material=D,i.setRenderTarget(K),i.render(t,e)}const O=new z,F=new z,V=new Jt,q=new Jt,Y=new z(1e9,0,0),ct=new z;let J=0,et=1/60;function gt(D,K,at){const P=i.autoClear;i.info.autoReset=!1,i.info.reset(),i.setRenderTarget(g),i.autoClear=!0,i.render(D,K),i.shadowMap.autoUpdate=!1,i.autoClear=!1;const{moon:Q,spot:St,lamps:Mt,fear:pt,hurt:At,exposure:bt,mist:Ot}=at;r.tDepth.value=g.depthTexture,r.uInvProj.value.copy(K.projectionMatrixInverse),r.uCamWorld.value.copy(K.matrixWorld);const rt=a.uniforms;rt.uProj.value.copy(K.projectionMatrix),rt.uRes.value.set(v.width,v.height),rt.uFrame.value=T=(T+1)%8,rt.uMist.value=Ot;const Et=Q.castShadow&&Q.shadow.map;rt.uMoonOn.value=Et?1:0,rt.tMoonShadow.value=Et?Et.texture:s,rt.uMoonMat.value.copy(Q.shadow.matrix),rt.uMoonCol.value.copy(Q.color).multiplyScalar(Q.intensity*.2);const U=St&&St.visible&&St.intensity>.01;if(rt.uSpotCol.value.setRGB(0,0,0),U){St.getWorldPosition(O),St.target.getWorldPosition(F),rt.uSpotPos.value.copy(O),rt.uSpotDir.value.copy(F).sub(O).normalize(),rt.uSpotCol.value.copy(St.color).multiplyScalar(St.intensity*.012),rt.uSpotCos.value.set(Math.cos(St.angle),Math.cos(St.angle*(1-St.penumbra)));const Z=St.castShadow&&St.shadow.map;rt.uSpotShadowOn.value=Z?1:0,rt.tSpotShadow.value=Z?Z.texture:s,rt.uSpotMat.value.copy(St.shadow.matrix)}for(let Z=0;Z<4;Z++){const N=Mt[Z];rt.uLampP.value[Z].set(N.position.x,N.position.y,N.position.z,N.userData.haze),rt.uLampC.value[Z].set(N.color.r,N.color.g,N.color.b).multiplyScalar(N.intensity*.0013)}C(a,v),K.getWorldPosition(O),K.getWorldDirection(F);const Vt=O.distanceToSquared(Y)>4||F.dot(ct)<.7,B=performance.now();et+=(Math.min(.1,Math.max(.004,(B-J)/1e3))-et)*.08,J=B,V.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse);const nt=h.uniforms;nt.uReproj.value.copy(K.matrixWorld).multiply(K.projectionMatrixInverse).premultiply(Vt?V:q),nt.uShutter.value=Math.min(1.6,1/60/et),nt.tColor.value=g.texture,q.copy(V),Y.copy(O),ct.copy(F),C(h,m),c.uniforms.tSrc.value=v.texture,c.uniforms.uPx.value.set(1/v.width,1/v.height),C(c,p);for(let Z=0;Z<_.length;Z++){const N=Z===0?m:_[Z-1];l.uniforms.tSrc.value=N.texture,l.uniforms.uPx.value.set(1/N.width,1/N.height),l.uniforms.uFirst.value=Z===0?1:0,C(l,_[Z])}for(let Z=_.length-1;Z>0;Z--){u.uniforms.tSrc.value=_[Z].texture;const N=Z===_.length-1?2:1;u.uniforms.uPx.value.set(N/_[Z].width,N/_[Z].height),u.uniforms.uGain.value=Z===_.length-1?1.7:1,C(u,_[Z-1])}const L=f.uniforms;L.tColor.value=m.texture,L.tScatter.value=p.texture,L.tBloom.value=_[0].texture,L.uFear.value=pt,L.uHurt.value=At,L.uExposure.value=bt,C(f,null),i.shadowMap.autoUpdate=!0,i.autoClear=P}return{render:gt,setSize:S,setQuality:M,dispose(){R();for(const D of[a,c,h,l,u,f])D.dispose()}}}const Os=1/60,Ky=.05,Hu=4;function qe(i){return Number((Number.isFinite(i)?i:0).toFixed(2))}function Ai(i){return Number((Number.isFinite(i)?i:0).toFixed(3))}function Jy(){const i=document.getElementById("game-canvas"),t=document.getElementById("ui-root");if(!i||!t)throw new Error("Elementos obrigatórios #game-canvas ou #ui-root não encontrados.");return{canvas:i,uiRoot:t}}function Qy(){const{canvas:i,uiRoot:t}=Jy(),e=Gx(),n=au("high"),o=new kv({canvas:i,antialias:!1,powerPreference:"high-performance"});o.toneMapping=Li,o.shadowMap.type=Wu,o.outputColorSpace=Ye,o.setSize(window.innerWidth,window.innerHeight);const s=new Al,r=new Rn(72,window.innerWidth/Math.max(1,window.innerHeight),.05,420);r.rotation.order="YXZ",s.add(r);const a=Number(new URLSearchParams(window.location.search).get("tex"))||1,c=v_(s,e,n.quality,o,a),l=jy(o),u=q_(s,c,e),h=Q_(r,s,i,e),f=Cy(e);f.setFlames(c.emitters.filter(L=>L.flame));const d=Py(s,r,e);function g(L){const Z=Object.prototype.hasOwnProperty.call(It.QUALITY_PRESETS,L)?L:"high",N=It.QUALITY_PRESETS[Z];n.quality=Z,l.setQuality(Z),o.shadowMap.enabled=!!N.shadows,o.shadowMap.needsUpdate=!0,c.setQuality(N),h.setShadows(!!N.shadows),m()}let v=1,p=!1;function m(){const L=It.QUALITY_PRESETS[n.quality]||It.QUALITY_PRESETS.high;o.setPixelRatio(Math.min(window.devicePixelRatio||1,L.pixelRatio)*v),o.setSize(window.innerWidth,Math.max(1,window.innerHeight)),l.setSize(i.width,i.height)}o.shadowMap.enabled=!!It.QUALITY_PRESETS[n.quality].shadows,c.registerSpotShadow(h.flashlight),m();const _=new z(It.SPAWN_POS.x,It.PLAYER.EYE_HEIGHT,It.SPAWN_POS.z),y=new z(0,0,-1),x=new z(0,5.2,6);let T=0,b=0,R=0,E=performance.now(),S=0,M=!1,C=!1,O=0,F=!1,V=new URLSearchParams(window.location.search).has("freeze"),q=60,Y=-3;function ct(){const L=n.player,Z=Math.cos(L.pitch);_.set(L.x,L.y,L.z),y.set(-Math.sin(L.yaw)*Z,Math.sin(L.pitch),-Math.cos(L.yaw)*Z)}function J(L){const Z=-.9+Math.sin(L*.21)*.1,N=38.4+Math.cos(L*.17)*.1,A=c.getHeightAt(Z,N)+1.62+Math.sin(L*.9)*.012;r.position.set(Z,A,N);const w=r.aspect>1.2?-1.7:.6;x.set(w+Math.sin(L*.33)*.1+Math.sin(L*1.3)*.02,2.35+Math.cos(L*.27)*.08,28),r.lookAt(x),r.rotation.order="YXZ",_.set(Z,A,N)}function et(){if(!(!i||typeof i.requestPointerLock!="function"))try{const L=i.requestPointerLock();L&&typeof L.catch=="function"&&L.catch(()=>{})}catch{}}function gt(){try{document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}catch{}}function D(){const L=n.quality,Z=n.muted,N=au(L);n.screen="playing",n.quality=L,n.muted=Z,n.elapsed=0,n.deathReason="",Object.assign(n.stats,N.stats),Object.assign(n.player,N.player),Object.assign(n.inventory,N.inventory),Object.assign(n.combat,N.combat),Object.assign(n.progression,N.progression),n.progression.collectedShardIds=[],b=0,R=0,S=0,c.reset(),u.reset(),d.reset(),h.reset(n),h.setPosition(It.SPAWN_POS.x,It.SPAWN_POS.z,0,.05),ct(),c.update(0,T,n,_)}function K(){if(!C){C=!0;try{f.init(),f.setMuted(n.muted),n.screen==="title"?(n.screen="playing",n.progression.activeLore=null,n.progression.activePrompt=null,n.deathReason="",b=0,R=0,S=0,h.update(.016,b,n,c,u),h.setPosition(It.SPAWN_POS.x,It.SPAWN_POS.z,0,.05),ct(),c.update(0,b,n,_),et(),e.emit("game:start",{quality:n.quality}),At.showToast("Tem uma casa ali. Com luz acesa.")):n.screen==="paused"&&at()}finally{C=!1}}}function at(){n.screen==="paused"&&(n.screen="playing",R=0,E=performance.now(),et(),e.emit("game:resume",{}))}function P(){if(!M){M=!0;try{f.init(),f.setMuted(n.muted),D(),et(),e.emit("game:restart",{quality:n.quality}),At.showToast("De novo aqui.")}finally{M=!1}}}const Q=()=>{f.init(),f.setMuted(n.muted)};window.addEventListener("pointerdown",Q,{once:!0}),window.addEventListener("keydown",Q,{once:!0});function St(){n.muted=!n.muted,f.setMuted(n.muted),e.emit("audio:toggle",{muted:n.muted})}function Mt(){n.progression.activeLore&&(n.progression.activeLore=null,e.emit("lore:close",{}))}function pt(L){g(L),e.emit("quality:change",{quality:n.quality})}const At=qy(t,e,{onStart:K,onResume:at,onRestart:P,onQualityChange:pt,onMuteToggle:St,onCloseLore:Mt}),bt=[];function Ot(L,Z){bt.push(e.on(L,Z))}Ot("item:pickup",L=>{if(!L)return;if(L.message){At.showToast(L.message,L.tone||"info");return}const Z=It.TOTAL_SHARDS-(L.shardsCollected??n.progression.shardsCollected),N={flashlight:"Funciona. F liga e desliga.",weapon:"Cego, mas serve. Clique pra golpear.",whetstone:"Pronto. Mais cinco golpes.",battery:"Pilha.",shard:Z===9?"É um pedaço do arco. Faltam nove. Q mostra o que tem em volta.":[8,6,5,3,2].includes(Z)?`Faltam ${["","","dois","três","","cinco","seis","","oito"][Z]}.`:""}[L.type];N&&At.showToast(N)}),Ot("weapon:broken",()=>{At.showToast("Quebrou. Preciso de uma pedra de amolar.","danger")}),Ot("void:phase",L=>{const Z=["","O chão está abrindo.","Tem coisa caindo do céu. Devagar.","Ele sabe que falta um."][L?.index??n.progression.voidPhaseIndex];Z&&At.showToast(Z)}),Ot("portal:opened",()=>{At.showToast("O arco acendeu. Corre.","danger")}),Ot("lore:open",()=>{gt()}),Ot("lore:close",()=>{n.progression.activeLore=null}),Ot("game:pause",()=>{n.screen==="playing"&&(n.screen="paused",gt())}),Ot("game:resume",()=>{n.screen==="paused"&&(n.screen="playing",R=0)}),Ot("game:start",()=>{!C&&n.screen==="title"&&K()}),Ot("game:restart",()=>{M||P()}),Ot("game:victory",()=>{n.screen="victory",gt()}),Ot("game:gameover",()=>{n.screen="gameover",gt()});function rt(){const L=window.innerWidth,Z=Math.max(1,window.innerHeight);r.aspect=L/Z,r.updateProjectionMatrix(),m(),V&&U()}window.addEventListener("resize",rt),J(0),c.update(0,0,n,_),h.update(.016,0,n,c,u),At.update(0,n);const Et={moon:c.lights.moon,lamps:c.lights.pool,spot:h.flashlight,fear:0,hurt:0,exposure:1,mist:1};function U(){const L=n.player,Z=n.screen==="playing"||n.screen==="paused",N=Z?Math.max(0,1-L.sanity/55)*.55:0;Et.fear=Math.min(1,Math.max(N,Z?(L.staticIntensity||0)*.8:0)),Et.hurt=Z?Math.min(1,(L.damageFlash||0)*.7+Math.max(0,.35-L.health/100)):0,Et.exposure=1.18,l.render(s,r,Et),c.afterRender(),n.drawCalls=o.info.render.calls}function Vt(L){if(n.screen==="title"){T+=L,J(T),h.update(L,T,n,c,u),c.update(L,T,n,_),d.update(L,T,n,_),f.update(L,T,n);return}if(n.screen==="paused"){T+=L,f.update(L,T,n);return}if(n.screen!=="playing"){T+=L,h.update(L,T,n,c,u),c.update(L,T,n,_),d.update(L,T,n,_),f.update(L,T,n);return}if(n.progression.activeLore!==null){const Z=n.inventory.battery,N=n.inventory.flashlightOn,A=n.combat.pulseCooldown,w=n.combat.swingCooldown;h.update(L,b,n,c,u),n.inventory.battery=Z,n.inventory.flashlightOn=N,n.combat.pulseCooldown=A,n.combat.swingCooldown=w,f.update(L,b,n);return}if(b+=L,n.elapsed=b,h.update(L,b,n,c,u),n.screen==="playing")if(ct(),u.update(L,b,n,_,y),n.player.health<=0&&n.screen==="playing")n.player.health=0,n.deathReason||(n.deathReason="Ele chegou antes."),n.screen="gameover",gt(),e.emit("game:gameover",{reason:n.deathReason});else{const Z=n.player.sirenRumble||0;Z>.35&&Z>S+.14&&d.addTrauma((Z-.25)*.24),S=Z}c.update(L,b,n,_),d.update(L,b,n,_),f.update(L,b,n,u.creatures)}function B(L){if(F||(O=requestAnimationFrame(B),V))return;const Z=Math.max(0,(L-E)*.001);if(E=L,Z>5e-4&&Z<1){const w=1/Z;if(q=q*.9+w*.1,n.fps=Math.round(q),Y+=Z,!p&&Y>1.2){Y=0;const j=q<50?v*.88:q>58.5?v*1.05:v,st=Math.min(1,Math.max(.5,j));Math.abs(st-v)>.02&&(v=st,m())}}const N=Math.min(Z,Ky);R+=N;let A=0;for(;R>=Os&&A<Hu;)Vt(Os),R-=Os,A++;A===Hu&&(R=0),U(),At.update(N,n)}window.render_game_to_text=()=>{const L=n.player,Z=n.progression,N=sl(Z.shardsCollected),A={screen:n.screen,elapsed:qe(n.elapsed),fps:n.fps,drawCalls:n.drawCalls,player:{x:qe(L.x),y:qe(L.y),z:qe(L.z),yaw:Ai(L.yaw),pitch:Ai(L.pitch),health:qe(L.health),stamina:qe(L.stamina),sanity:qe(L.sanity),isCrouching:!!L.isCrouching,isSprinting:!!L.isSprinting},inventory:{hasFlashlight:!!n.inventory.hasFlashlight,flashlightOn:!!n.inventory.flashlightOn,battery:qe(n.inventory.battery),hasWeapon:!!n.inventory.hasWeapon,weaponName:n.inventory.weaponName,weaponDurability:n.inventory.weaponDurability,maxDurability:n.inventory.maxDurability},combat:{swingCooldown:Ai(n.combat.swingCooldown),swingProgress:Ai(n.combat.swingProgress),isSwinging:!!n.combat.isSwinging,pulseCooldown:Ai(n.combat.pulseCooldown),pulseActiveTimer:Ai(n.combat.pulseActiveTimer),nearestShardBearing:Ai(n.combat.nearestShardBearing)},progression:{shardsCollected:Z.shardsCollected,totalShards:Z.totalShards,voidPhaseIndex:Z.voidPhaseIndex??N.index,voidPhaseName:Z.voidPhaseName||N.name,portalOpen:!!Z.portalOpen,activePrompt:Z.activePrompt?.label||null,hasActiveLore:!!Z.activeLore},stats:{monstersRepelled:n.stats.monstersRepelled,hitsLanded:n.stats.hitsLanded,notesRead:n.stats.notesRead,distanceWalked:qe(n.stats.distanceWalked)},monsters:u.creatures.map(w=>({id:w.id,type:w.type,state:w.state,dist:qe(w.distanceToPlayer),x:qe(w.x),z:qe(w.z),revealed:w.revealedTimer>0,isWindingUp:!!w.isWindingUp}))};return JSON.stringify(A)},window.advanceTime=(L=1e3/60)=>{const Z=Number.isFinite(L)&&L>0?L:16.666666666666668,N=Math.max(1,Math.round(Z/(1e3/60)));for(let A=0;A<N;A++)Vt(Os);U(),At.update(N*Os,n)},window.__VOID_DEBUG__={audio:()=>f.inspect(),freeze(L=!0){V=L,p=L,L&&(v=1,m())},triangles:()=>o.info.render.triangles,scene:s,teleportPlayer(L,Z,N=0,A=0){return h.setPosition(L,Z,N,A),ct(),c.update(0,b,n,_),U(),At.update(0,n),{x:qe(n.player.x),y:qe(n.player.y),z:qe(n.player.z),yaw:Ai(n.player.yaw),pitch:Ai(n.player.pitch)}},setExternalInput(L){h.setExternalInput(L)},getWorldInfo(){return{interactables:c.interactables.map(L=>({id:L.id,type:L.type,label:L.label,x:qe(L.x),y:qe(L.y),z:qe(L.z),collected:!!L.collected,...L.shardName?{shardName:L.shardName}:{}})),landmarks:It.LANDMARKS,portalPos:It.PORTAL_POS}},collectShard(L,Z=!0){const N=c.consumeInteractable(L,n);return Z&&(c.update(0,b,n,_),U(),At.update(0,n)),N},placeCreatureNearPlayer(L,Z=2){const N=u.creatures,A=N.find($=>$.type===L&&$.state!=="FLEEING")||N.find($=>$.type===L)||N[0];if(!A)return null;const w=n.player,j=-Math.sin(w.yaw),st=-Math.cos(w.yaw),_t=Number.isFinite(Z)?Z:2,lt=Te.clamp(w.x+j*_t,-130,It.WORLD_HALF-5),zt=Te.clamp(w.z+st*_t,-130,It.WORLD_HALF-5),Dt=c.getHeightAt(lt,zt);return A.x=lt,A.z=zt,A.y=Dt,A.state="STALK",A.staggerTimer=0,A.fleeTimer=0,A.windupTimer=0,A.isWindingUp=!1,A.attackCooldown=1.25,A.distanceToPlayer=Math.hypot(w.x-lt,w.z-zt),A._yaw=Math.atan2(w.x-lt,w.z-zt),A.mesh&&(A.mesh.position.set(lt,Dt,zt),A.mesh.rotation.y=A._yaw,A.mesh.visible=!0),U(),{id:A.id,type:A.type,state:A.state,x:qe(lt),z:qe(zt),dist:qe(A.distanceToPlayer)}},forceDamage(L){const Z=Math.max(0,Number(L)||0);return n.player.health=Math.max(0,n.player.health-Z),n.player.damageFlash=Math.min(1,(n.player.damageFlash||0)+.9),e.emit("player:damage",{amount:Z,source:"debug"}),n.player.health<=0&&n.screen==="playing"&&(n.deathReason=n.deathReason||"Consumido pelas trevas (teste).",n.screen="gameover",gt(),e.emit("game:gameover",{reason:n.deathReason})),At.update(0,n),U(),{health:qe(n.player.health),screen:n.screen}},setWeaponDurability(L){const Z=n.inventory.maxDurability||It.WEAPON_MAX_DURABILITY,N=Math.max(0,Math.min(Z,Math.floor(Number(L)||0)));return n.inventory.hasWeapon=!0,n.inventory.weaponDurability=N,At.update(0,n),{hasWeapon:n.inventory.hasWeapon,weaponDurability:n.inventory.weaponDurability,maxDurability:Z}},getState(){return{screen:n.screen,quality:n.quality,muted:n.muted,elapsed:n.elapsed,fps:n.fps,drawCalls:n.drawCalls,deathReason:n.deathReason,stats:{...n.stats},player:{...n.player},inventory:{...n.inventory},combat:{...n.combat},progression:{...n.progression,collectedShardIds:[...n.progression.collectedShardIds]}}}};function nt(){if(!F){F=!0,O&&cancelAnimationFrame(O),window.removeEventListener("resize",rt),window.removeEventListener("beforeunload",nt);for(const L of bt)L();bt.length=0,h.dispose(),d.dispose(),f.dispose(),At.dispose(),l.dispose(),o.dispose()}}window.addEventListener("beforeunload",nt),U(),E=performance.now(),O=requestAnimationFrame(B)}async function t3(){const i=document.getElementById("boot"),t=i?.querySelector("[data-progress]");try{await y2(e=>t?.style.setProperty("transform",`scaleX(${e.toFixed(3)})`)),Qy(),i&&(i.classList.add("is-done"),setTimeout(()=>i.remove(),1e3))}catch(e){if(console.error(e),i){i.textContent="Não foi possível abrir a floresta neste navegador.";const n=document.createElement("small");n.textContent="O jogo precisa de WebGL 2. Ative a aceleração de hardware ou tente outro navegador.",i.appendChild(n)}}}requestAnimationFrame(()=>setTimeout(t3,0));
