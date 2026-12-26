(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nc="170",nf=0,Pc=1,of=2,Cu=1,Ru=2,bi=3,ji=0,En=1,Ye=2,fi=0,es=1,Li=2,Lc=3,Dc=4,sf=5,vo=100,rf=101,af=102,cf=103,lf=104,uf=200,hf=201,ff=202,df=203,o0=204,s0=205,pf=206,mf=207,gf=208,vf=209,xf=210,_f=211,Mf=212,yf=213,Sf=214,r0=0,a0=1,c0=2,ss=3,l0=4,u0=5,h0=6,f0=7,Pu=0,wf=1,bf=2,Di=0,Ef=1,Tf=2,Af=3,Cf=4,Rf=5,Pf=6,Lf=7,Ic="attached",Df="detached",Lu=300,rs=301,as=302,d0=303,p0=304,Kr=306,Xs=1e3,Ri=1001,m0=1002,On=1003,If=1004,nr=1005,vn=1006,ca=1007,hi=1008,di=1009,Du=1010,Iu=1011,qs=1012,ic=1013,Ji=1014,oi=1015,Ni=1016,oc=1017,sc=1018,cs=1020,Uu=35902,Nu=1021,Fu=1022,Cn=1023,Ou=1024,zu=1025,ns=1026,ls=1027,rc=1028,ac=1029,Bu=1030,cc=1031,lc=1033,Dr=33776,Ir=33777,Ur=33778,Nr=33779,g0=35840,v0=35841,x0=35842,_0=35843,M0=36196,y0=37492,S0=37496,w0=37808,b0=37809,E0=37810,T0=37811,A0=37812,C0=37813,R0=37814,P0=37815,L0=37816,D0=37817,I0=37818,U0=37819,N0=37820,F0=37821,Fr=36492,O0=36494,z0=36495,ku=36283,B0=36284,k0=36285,H0=36286,Uf=3200,Nf=3201,Hu=0,Ff=1,Ti="",rn="srgb",ms="srgb-linear",jr="linear",Le="srgb",Co=7680,Uc=519,Of=512,zf=513,Bf=514,Gu=515,kf=516,Hf=517,Gf=518,Vf=519,Nc=35044,Wf=35048,Fc="300 es",Pi=2e3,kr=2001;class gs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Oc=1234567;const ks=Math.PI/180,us=180/Math.PI;function Qi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function Qe(i,t,e){return Math.max(t,Math.min(e,i))}function uc(i,t){return(i%t+t)%t}function Xf(i,t,e,n,o){return n+(i-t)*(o-n)/(e-t)}function qf(i,t,e){return i!==t?(e-i)/(t-i):0}function Hs(i,t,e){return(1-e)*i+e*t}function Yf(i,t,e,n){return Hs(i,t,1-Math.exp(-e*n))}function $f(i,t=1){return t-Math.abs(uc(i,t*2)-t)}function Zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Kf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Jf(i,t){return i+Math.random()*(t-i)}function Qf(i){return i*(.5-Math.random())}function td(i){i!==void 0&&(Oc=i);let t=Oc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ed(i){return i*ks}function nd(i){return i*us}function id(i){return(i&i-1)===0&&i!==0}function od(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rd(i,t,e,n,o){const s=Math.cos,r=Math.sin,a=s(e/2),c=r(e/2),l=s((t+n)/2),u=r((t+n)/2),h=s((t-n)/2),f=r((t-n)/2),d=s((n-t)/2),v=r((n-t)/2);switch(o){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*v,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*v,a*l);break;case"ZYZ":i.set(c*v,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Yo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ce={DEG2RAD:ks,RAD2DEG:us,generateUUID:Qi,clamp:Qe,euclideanModulo:uc,mapLinear:Xf,inverseLerp:qf,lerp:Hs,damp:Yf,pingpong:$f,smoothstep:Zf,smootherstep:Kf,randInt:jf,randFloat:Jf,randFloatSpread:Qf,seededRandom:td,degToRad:ed,radToDeg:nd,isPowerOfTwo:id,ceilPowerOfTwo:od,floorPowerOfTwo:sd,setQuaternionFromProperEuler:rd,normalize:yn,denormalize:Yo};class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pe{constructor(t,e,n,o,s,r,a,c,l){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,c,l)}set(t,e,n,o,s,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=o,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],v=n[8],g=o[0],p=o[3],m=o[6],_=o[1],y=o[4],x=o[7],T=o[2],b=o[5],A=o[8];return s[0]=r*g+a*_+c*T,s[3]=r*p+a*y+c*b,s[6]=r*m+a*x+c*A,s[1]=l*g+u*_+h*T,s[4]=l*p+u*y+h*b,s[7]=l*m+u*x+h*A,s[2]=f*g+d*_+v*T,s[5]=f*p+d*y+v*b,s[8]=f*m+d*x+v*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-n*s*u+n*a*c+o*s*l-o*r*c}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*r-a*l,f=a*c-u*s,d=l*s-r*c,v=e*h+n*f+o*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=h*g,t[1]=(o*l-u*n)*g,t[2]=(a*n-o*r)*g,t[3]=f*g,t[4]=(u*e-o*c)*g,t[5]=(o*s-a*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(r*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-o*l,o*c,-o*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(la.makeScale(t,e)),this}rotate(t){return this.premultiply(la.makeRotation(-t)),this}translate(t,e){return this.premultiply(la.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const la=new pe;function Vu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ad(){const i=Hr("canvas");return i.style.display="block",i}const zc={};function Us(i){i in zc||(zc[i]=!0,console.warn(i))}function cd(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function ld(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ud(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ee={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Le&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Le&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?jr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Bc=[.64,.33,.3,.6,.15,.06],kc=[.2126,.7152,.0722],Hc=[.3127,.329],Gc=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[ms]:{primaries:Bc,whitePoint:Hc,transfer:jr,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:kc,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:Bc,whitePoint:Hc,transfer:Le,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:kc,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});let Ro;class hd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ro===void 0&&(Ro=Hr("canvas")),Ro.width=t.width,Ro.height=t.height;const n=Ro.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ro}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Hr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Ii(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fd=0;class Wu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(ua(o[r].image)):s.push(ua(o[r]))}else s=ua(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dd=0;class xn extends gs{constructor(t=xn.DEFAULT_IMAGE,e=xn.DEFAULT_MAPPING,n=Ri,o=Ri,s=vn,r=hi,a=Cn,c=di,l=xn.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Qi(),this.name="",this.source=new Wu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case m0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case m0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Lu;xn.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,o=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],v=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(v+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(d+1)/2,T=(m+1)/2,b=(u+f)/4,A=(h+g)/4,w=(v+p)/4;return y>x&&y>T?y<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(y),o=b/n,s=A/n):x>T?x<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(x),n=b/o,s=w/o):T<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(T),n=A/s,o=w/s),this.set(n,o,s,e),this}let _=Math.sqrt((p-v)*(p-v)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(h-g)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pd extends gs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new xn(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,o=t.textures.length;n<o;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends pd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xu extends xn{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=On,this.minFilter=On,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class md extends xn{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=On,this.minFilter=On,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let c=n[o+0],l=n[o+1],u=n[o+2],h=n[o+3];const f=s[r+0],d=s[r+1],v=s[r+2],g=s[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=v,t[e+3]=g;return}if(h!==g||c!==f||l!==d||u!==v){let p=1-a;const m=c*f+l*d+u*v+h*g,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const T=Math.sqrt(y),b=Math.atan2(T,m*_);p=Math.sin(p*b)/T,a=Math.sin(a*b)/T}const x=a*_;if(c=c*p+f*x,l=l*p+d*x,u=u*p+v*x,h=h*p+g*x,p===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],c=n[o+1],l=n[o+2],u=n[o+3],h=s[r],f=s[r+1],d=s[r+2],v=s[r+3];return t[e]=a*v+u*h+c*d-l*f,t[e+1]=c*v+u*f+l*h-a*d,t[e+2]=l*v+u*d+a*f-c*h,t[e+3]=u*v-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(o/2),h=a(s/2),f=c(n/2),d=c(o/2),v=c(s/2);switch(r){case"XYZ":this._x=f*u*h+l*d*v,this._y=l*d*h-f*u*v,this._z=l*u*v+f*d*h,this._w=l*u*h-f*d*v;break;case"YXZ":this._x=f*u*h+l*d*v,this._y=l*d*h-f*u*v,this._z=l*u*v-f*d*h,this._w=l*u*h+f*d*v;break;case"ZXY":this._x=f*u*h-l*d*v,this._y=l*d*h+f*u*v,this._z=l*u*v+f*d*h,this._w=l*u*h-f*d*v;break;case"ZYX":this._x=f*u*h-l*d*v,this._y=l*d*h+f*u*v,this._z=l*u*v-f*d*h,this._w=l*u*h+f*d*v;break;case"YZX":this._x=f*u*h+l*d*v,this._y=l*d*h+f*u*v,this._z=l*u*v-f*d*h,this._w=l*u*h-f*d*v;break;case"XZY":this._x=f*u*h-l*d*v,this._y=l*d*h-f*u*v,this._z=l*u*v+f*d*h,this._w=l*u*h+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(r-o)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(o+r)/d,this._z=(s+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(o+r)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(r-o)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*a+o*l-s*c,this._y=o*u+r*c+s*a-n*l,this._z=s*u+r*l+n*c-o*a,this._w=r*u-n*a-o*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*o+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=r*h+this._w*f,this._x=n*h+this._x*f,this._y=o*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,n=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*o-a*n),u=2*(a*e-s*o),h=2*(s*n-r*e);return this.x=e+c*l+r*h-a*u,this.y=n+c*u+a*l-s*h,this.z=o+c*h+s*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=o*c-s*a,this.y=s*r-n*c,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ha.copy(this).projectOnVector(t),this.sub(ha)}reflect(t){return this.sub(ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ha=new z,Wc=new qn;class to{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Kn):Kn.fromBufferAttribute(s,r),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(t.matrixWorld),this.union(ir)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),or.subVectors(this.max,Ss),Po.subVectors(t.a,Ss),Lo.subVectors(t.b,Ss),Do.subVectors(t.c,Ss),Gi.subVectors(Lo,Po),Vi.subVectors(Do,Lo),so.subVectors(Po,Do);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-so.z,so.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,so.z,0,-so.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-so.y,so.x,0];return!fa(e,Po,Lo,Do,or)||(e=[1,0,0,0,1,0,0,0,1],!fa(e,Po,Lo,Do,or))?!1:(sr.crossVectors(Gi,Vi),e=[sr.x,sr.y,sr.z],fa(e,Po,Lo,Do,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const vi=[new z,new z,new z,new z,new z,new z,new z,new z],Kn=new z,ir=new to,Po=new z,Lo=new z,Do=new z,Gi=new z,Vi=new z,so=new z,Ss=new z,or=new z,sr=new z,ro=new z;function fa(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){ro.fromArray(i,s);const a=o.x*Math.abs(ro.x)+o.y*Math.abs(ro.y)+o.z*Math.abs(ro.z),c=t.dot(ro),l=e.dot(ro),u=n.dot(ro);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const gd=new to,ws=new z,da=new z;class zi{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):gd.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ws.subVectors(t,this.center);const e=ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(ws,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ws.copy(t.center).add(da)),this.expandByPoint(ws.copy(t.center).sub(da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xi=new z,pa=new z,rr=new z,Wi=new z,ma=new z,ar=new z,ga=new z;class hc{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){pa.copy(t).add(e).multiplyScalar(.5),rr.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(pa);const s=t.distanceTo(e)*.5,r=-this.direction.dot(rr),a=Wi.dot(this.direction),c=-Wi.dot(rr),l=Wi.lengthSq(),u=Math.abs(1-r*r);let h,f,d,v;if(u>0)if(h=r*c-a,f=r*a-c,v=s*u,h>=0)if(f>=-v)if(f<=v){const g=1/u;h*=g,f*=g,d=h*(h+r*f+2*a)+f*(r*h+f+2*c)+l}else f=s,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-v?(h=Math.max(0,-(-r*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=v?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(r*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=r>0?-s:s,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),o&&o.copy(pa).addScaledVector(rr,f),d}intersectSphere(t,e){xi.subVectors(t.center,this.origin);const n=xi.dot(this.direction),o=xi.dot(xi)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,o=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,o=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>o)||((a>n||n!==n)&&(n=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,o,s){ma.subVectors(e,t),ar.subVectors(n,t),ga.crossVectors(ma,ar);let r=this.direction.dot(ga),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Wi.subVectors(this.origin,t);const c=a*this.direction.dot(ar.crossVectors(Wi,ar));if(c<0)return null;const l=a*this.direction.dot(ma.cross(Wi));if(l<0||c+l>r)return null;const u=-a*Wi.dot(ga);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,o,s,r,a,c,l,u,h,f,d,v,g,p){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,c,l,u,h,f,d,v,g,p)}set(t,e,n,o,s,r,a,c,l,u,h,f,d,v,g,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=o,m[1]=s,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=v,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/Io.setFromMatrixColumn(t,0).length(),s=1/Io.setFromMatrixColumn(t,1).length(),r=1/Io.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(o),l=Math.sin(o),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=r*u,d=r*h,v=a*u,g=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+v*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=v+d*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,v=l*u,g=l*h;e[0]=f+g*a,e[4]=v*a-d,e[8]=r*l,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=d*a-v,e[6]=g+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,v=l*u,g=l*h;e[0]=f-g*a,e[4]=-r*h,e[8]=v+d*a,e[1]=d+v*a,e[5]=r*u,e[9]=g-f*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*u,d=r*h,v=a*u,g=a*h;e[0]=c*u,e[4]=v*l-d,e[8]=f*l+g,e[1]=c*h,e[5]=g*l+f,e[9]=d*l-v,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,d=r*l,v=a*c,g=a*l;e[0]=c*u,e[4]=g-f*h,e[8]=v*h+d,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+v,e[10]=f-g*h}else if(t.order==="XZY"){const f=r*c,d=r*l,v=a*c,g=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+g,e[5]=r*u,e[9]=d*h-v,e[2]=v*h-d,e[6]=a*u,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,xd)}lookAt(t,e,n){const o=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Xi.crossVectors(n,Un),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Xi.crossVectors(n,Un)),Xi.normalize(),cr.crossVectors(Un,Xi),o[0]=Xi.x,o[4]=cr.x,o[8]=Un.x,o[1]=Xi.y,o[5]=cr.y,o[9]=Un.y,o[2]=Xi.z,o[6]=cr.z,o[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],v=n[2],g=n[6],p=n[10],m=n[14],_=n[3],y=n[7],x=n[11],T=n[15],b=o[0],A=o[4],w=o[8],S=o[12],M=o[1],P=o[5],N=o[9],U=o[13],F=o[2],Y=o[6],k=o[10],J=o[14],X=o[3],Q=o[7],ft=o[11],I=o[15];return s[0]=r*b+a*M+c*F+l*X,s[4]=r*A+a*P+c*Y+l*Q,s[8]=r*w+a*N+c*k+l*ft,s[12]=r*S+a*U+c*J+l*I,s[1]=u*b+h*M+f*F+d*X,s[5]=u*A+h*P+f*Y+d*Q,s[9]=u*w+h*N+f*k+d*ft,s[13]=u*S+h*U+f*J+d*I,s[2]=v*b+g*M+p*F+m*X,s[6]=v*A+g*P+p*Y+m*Q,s[10]=v*w+g*N+p*k+m*ft,s[14]=v*S+g*U+p*J+m*I,s[3]=_*b+y*M+x*F+T*X,s[7]=_*A+y*P+x*Y+T*Q,s[11]=_*w+y*N+x*k+T*ft,s[15]=_*S+y*U+x*J+T*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],v=t[3],g=t[7],p=t[11],m=t[15];return v*(+s*c*h-o*l*h-s*a*f+n*l*f+o*a*d-n*c*d)+g*(+e*c*d-e*l*f+s*r*f-o*r*d+o*l*u-s*c*u)+p*(+e*l*h-e*a*d-s*r*h+n*r*d+s*a*u-n*l*u)+m*(-o*a*u-e*c*h+e*a*f+o*r*h-n*r*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],v=t[12],g=t[13],p=t[14],m=t[15],_=h*p*l-g*f*l+g*c*d-a*p*d-h*c*m+a*f*m,y=v*f*l-u*p*l-v*c*d+r*p*d+u*c*m-r*f*m,x=u*g*l-v*h*l+v*a*d-r*g*d-u*a*m+r*h*m,T=v*h*c-u*g*c-v*a*f+r*g*f+u*a*p-r*h*p,b=e*_+n*y+o*x+s*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=_*A,t[1]=(g*f*s-h*p*s-g*o*d+n*p*d+h*o*m-n*f*m)*A,t[2]=(a*p*s-g*c*s+g*o*l-n*p*l-a*o*m+n*c*m)*A,t[3]=(h*c*s-a*f*s-h*o*l+n*f*l+a*o*d-n*c*d)*A,t[4]=y*A,t[5]=(u*p*s-v*f*s+v*o*d-e*p*d-u*o*m+e*f*m)*A,t[6]=(v*c*s-r*p*s-v*o*l+e*p*l+r*o*m-e*c*m)*A,t[7]=(r*f*s-u*c*s+u*o*l-e*f*l-r*o*d+e*c*d)*A,t[8]=x*A,t[9]=(v*h*s-u*g*s-v*n*d+e*g*d+u*n*m-e*h*m)*A,t[10]=(r*g*s-v*a*s+v*n*l-e*g*l-r*n*m+e*a*m)*A,t[11]=(u*a*s-r*h*s-u*n*l+e*h*l+r*n*d-e*a*d)*A,t[12]=T*A,t[13]=(u*g*o-v*h*o+v*n*f-e*g*f-u*n*p+e*h*p)*A,t[14]=(v*a*o-r*g*o-v*n*c+e*g*c+r*n*p-e*a*p)*A,t[15]=(r*h*o-u*a*o+u*n*c-e*h*c-r*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,c=t.z,l=s*r,u=s*a;return this.set(l*r+n,l*a-o*c,l*c+o*a,0,l*a+o*c,u*a+n,u*c-o*r,0,l*c-o*a,u*c+o*r,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,l=s+s,u=r+r,h=a+a,f=s*l,d=s*u,v=s*h,g=r*u,p=r*h,m=a*h,_=c*l,y=c*u,x=c*h,T=n.x,b=n.y,A=n.z;return o[0]=(1-(g+m))*T,o[1]=(d+x)*T,o[2]=(v-y)*T,o[3]=0,o[4]=(d-x)*b,o[5]=(1-(f+m))*b,o[6]=(p+_)*b,o[7]=0,o[8]=(v+y)*A,o[9]=(p-_)*A,o[10]=(1-(f+g))*A,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=Io.set(o[0],o[1],o[2]).length();const r=Io.set(o[4],o[5],o[6]).length(),a=Io.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],jn.copy(this);const l=1/s,u=1/r,h=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,e.setFromRotationMatrix(jn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=Pi){const c=this.elements,l=2*s/(e-t),u=2*s/(n-o),h=(e+t)/(e-t),f=(n+o)/(n-o);let d,v;if(a===Pi)d=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===kr)d=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=Pi){const c=this.elements,l=1/(e-t),u=1/(n-o),h=1/(r-s),f=(e+t)*l,d=(n+o)*u;let v,g;if(a===Pi)v=(r+s)*h,g=-2*h;else if(a===kr)v=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Io=new z,jn=new se,vd=new z(0,0,0),xd=new z(1,1,1),Xi=new z,cr=new z,Un=new z,Xc=new se,qc=new qn;class cn{constructor(t=0,e=0,n=0,o=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],c=o[1],l=o[5],u=o[9],h=o[2],f=o[6],d=o[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class qu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _d=0;const Yc=new z,Uo=new qn,_i=new se,lr=new z,bs=new z,Md=new z,yd=new qn,$c=new z(1,0,0),Zc=new z(0,1,0),Kc=new z(0,0,1),jc={type:"added"},Sd={type:"removed"},No={type:"childadded",child:null},va={type:"childremoved",child:null};class Ie extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new z,e=new cn,n=new qn,o=new z(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new se},normalMatrix:{value:new pe}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Uo.setFromAxisAngle(t,e),this.quaternion.multiply(Uo),this}rotateOnWorldAxis(t,e){return Uo.setFromAxisAngle(t,e),this.quaternion.premultiply(Uo),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(Zc,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(Zc,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lr.copy(t):lr.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(bs,lr,this.up):_i.lookAt(lr,bs,this.up),this.quaternion.setFromRotationMatrix(_i),o&&(_i.extractRotation(o.matrixWorld),Uo.setFromRotationMatrix(_i),this.quaternion.premultiply(Uo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jc),No.child=t,this.dispatchEvent(No),No.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),va.child=t,this.dispatchEvent(va),va.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jc),No.child=t,this.dispatchEvent(No),No.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,Md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];o.animations.push(s(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),h=r(t.shapes),f=r(t.skeletons),d=r(t.animations),v=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=o,n;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}Ie.DEFAULT_UP=new z(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new z,Mi=new z,xa=new z,yi=new z,Fo=new z,Oo=new z,Jc=new z,_a=new z,Ma=new z,ya=new z,Sa=new Te,wa=new Te,ba=new Te;class ii{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),Jn.subVectors(t,e),o.cross(Jn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){Jn.subVectors(o,e),Mi.subVectors(n,e),xa.subVectors(t,e);const r=Jn.dot(Jn),a=Jn.dot(Mi),c=Jn.dot(xa),l=Mi.dot(Mi),u=Mi.dot(xa),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,v=(r*u-a*c)*f;return s.set(1-d-v,v,d)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,o,s,r,a,c){return this.getBarycoord(t,e,n,o,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,yi.x),c.addScaledVector(r,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(t,e,n,o,s,r){return Sa.setScalar(0),wa.setScalar(0),ba.setScalar(0),Sa.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),ba.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(Sa,s.x),r.addScaledVector(wa,s.y),r.addScaledVector(ba,s.z),r}static isFrontFacing(t,e,n,o){return Jn.subVectors(n,e),Mi.subVectors(t,e),Jn.cross(Mi).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Jn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ii.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return ii.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;Fo.subVectors(o,n),Oo.subVectors(s,n),_a.subVectors(t,n);const c=Fo.dot(_a),l=Oo.dot(_a);if(c<=0&&l<=0)return e.copy(n);Ma.subVectors(t,o);const u=Fo.dot(Ma),h=Oo.dot(Ma);if(u>=0&&h<=u)return e.copy(o);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(n).addScaledVector(Fo,r);ya.subVectors(t,s);const d=Fo.dot(ya),v=Oo.dot(ya);if(v>=0&&d<=v)return e.copy(s);const g=d*l-c*v;if(g<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(n).addScaledVector(Oo,a);const p=u*v-d*h;if(p<=0&&h-u>=0&&d-v>=0)return Jc.subVectors(s,o),a=(h-u)/(h-u+(d-v)),e.copy(o).addScaledVector(Jc,a);const m=1/(p+g+f);return r=g*m,a=f*m,e.copy(n).addScaledVector(Fo,r).addScaledVector(Oo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Ea(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=Ee.workingColorSpace){if(t=uc(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ea(r,s,t+1/3),this.g=Ea(r,s,t),this.b=Ea(r,s,t-1/3)}return Ee.toWorkingColorSpace(this,o),this}setStyle(t,e=rn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const n=Yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Ee.fromWorkingColorSpace(mn.copy(this),t),Math.round(Qe(mn.r*255,0,255))*65536+Math.round(Qe(mn.g*255,0,255))*256+Math.round(Qe(mn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(mn.copy(this),e);const n=mn.r,o=mn.g,s=mn.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case n:c=(o-s)/h+(o<s?6:0);break;case o:c=(s-n)/h+2;break;case s:c=(n-o)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=rn){Ee.fromWorkingColorSpace(mn.copy(this),t);const e=mn.r,n=mn.g,o=mn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(ur);const n=Hs(qi.h,ur.h,e),o=Hs(qi.s,ur.s,e),s=Hs(qi.l,ur.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new Kt;Kt.NAMES=Yu;let wd=0;class vs extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Qi(),this.name="",this.blending=es,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=o0,this.blendDst=s0,this.blendEquation=vo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==o0&&(n.blendSrc=this.blendSrc),this.blendDst!==s0&&(n.blendDst=this.blendDst),this.blendEquation!==vo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Co&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Co&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Co&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fi extends vs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ai=bd();function bd(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),o=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,o[c]=24,o[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,o[c]=-l-1,o[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,o[c]=13,o[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,o[c]=24,o[c|256]=24):(n[c]=31744,n[c|256]=64512,o[c]=13,o[c|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:o,mantissaTable:s,exponentTable:r,offsetTable:a}}function Ed(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Qe(i,-65504,65504),Ai.floatView[0]=i;const t=Ai.uint32View[0],e=t>>23&511;return Ai.baseTable[e]+((t&8388607)>>Ai.shiftTable[e])}function Td(i){const t=i>>10;return Ai.uint32View[0]=Ai.mantissaTable[Ai.offsetTable[t]+(i&1023)]+Ai.exponentTable[t],Ai.floatView[0]}const Ad={toHalfFloat:Ed,fromHalfFloat:Td},We=new z,hr=new Ft;class ue{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hr.fromBufferAttribute(this,e),hr.applyMatrix3(t),this.setXY(e,hr.x,hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yo(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yo(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yo(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),o=yn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),o=yn(o,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nc&&(t.usage=this.usage),t}}class $u extends ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zu extends ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Cd=0;const Gn=new se,Ta=new Ie,zo=new z,Nn=new to,Es=new to,sn=new z;class Re extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vu(t)?Zu:$u)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new pe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Ta.lookAt(t),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zo).negate(),this.translate(zo.x,zo.y,zo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ce(n,3))}else{for(let n=0,o=e.count;n<o;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new to);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Es.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Nn.min,Es.min),Nn.expandByPoint(sn),sn.addVectors(Nn.max,Es.max),Nn.expandByPoint(sn)):(Nn.expandByPoint(Es.min),Nn.expandByPoint(Es.max))}Nn.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)sn.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared(sn));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)sn.fromBufferAttribute(a,l),c&&(zo.fromBufferAttribute(t,l),sn.add(zo)),o=Math.max(o,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new z,c[w]=new z;const l=new z,u=new z,h=new z,f=new Ft,d=new Ft,v=new Ft,g=new z,p=new z;function m(w,S,M){l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),f.fromBufferAttribute(s,w),d.fromBufferAttribute(s,S),v.fromBufferAttribute(s,M),u.sub(l),h.sub(l),d.sub(f),v.sub(f);const P=1/(d.x*v.y-v.x*d.y);isFinite(P)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(P),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(P),a[w].add(g),a[S].add(g),a[M].add(g),c[w].add(p),c[S].add(p),c[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let w=0,S=_.length;w<S;++w){const M=_[w],P=M.start,N=M.count;for(let U=P,F=P+N;U<F;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const y=new z,x=new z,T=new z,b=new z;function A(w){T.fromBufferAttribute(o,w),b.copy(T);const S=a[w];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(b,S);const P=x.dot(c[w])<0?-1:1;r.setXYZW(w,y.x,y.y,y.z,P)}for(let w=0,S=_.length;w<S;++w){const M=_[w],P=M.start,N=M.count;for(let U=P,F=P+N;U<F;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const o=new z,s=new z,r=new z,a=new z,c=new z,l=new z,u=new z,h=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){const v=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);o.fromBufferAttribute(e,v),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,p),u.subVectors(r,s),h.subVectors(o,s),u.cross(h),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)o.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),u.subVectors(r,s),h.subVectors(o,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,v=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let m=0;m<u;m++)f[v++]=l[d++]}return new ue(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,o=this.attributes;for(const a in o){const c=o[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const o={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(o[c]=u,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const l in o){const u=o[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qc=new se,ao=new hc,fr=new zi,tl=new z,dr=new z,pr=new z,mr=new z,Aa=new z,gr=new z,el=new z,vr=new z;class De extends Ie{constructor(t=new Re,e=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){gr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(Aa.fromBufferAttribute(h,t),r?gr.addScaledVector(Aa,u):gr.addScaledVector(Aa.sub(e),u))}e.add(gr)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(s),ao.copy(t.ray).recast(t.near),!(fr.containsPoint(ao.origin)===!1&&(ao.intersectSphere(fr,tl)===null||ao.origin.distanceToSquared(tl)>(t.far-t.near)**2))&&(Qc.copy(s).invert(),ao.copy(t.ray).applyMatrix4(Qc),!(n.boundingBox!==null&&ao.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ao)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,g=f.length;v<g;v++){const p=f[v],m=r[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=_,T=y;x<T;x+=3){const b=a.getX(x),A=a.getX(x+1),w=a.getX(x+2);o=xr(this,m,t,n,l,u,h,b,A,w),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const v=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=v,m=g;p<m;p+=3){const _=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);o=xr(this,r,t,n,l,u,h,_,y,x),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,g=f.length;v<g;v++){const p=f[v],m=r[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let x=_,T=y;x<T;x+=3){const b=x,A=x+1,w=x+2;o=xr(this,m,t,n,l,u,h,b,A,w),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const v=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=v,m=g;p<m;p+=3){const _=p,y=p+1,x=p+2;o=xr(this,r,t,n,l,u,h,_,y,x),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}}}function Rd(i,t,e,n,o,s,r,a){let c;if(t.side===En?c=n.intersectTriangle(r,s,o,!0,a):c=n.intersectTriangle(o,s,r,t.side===ji,a),c===null)return null;vr.copy(a),vr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(vr);return l<e.near||l>e.far?null:{distance:l,point:vr.clone(),object:i}}function xr(i,t,e,n,o,s,r,a,c,l){i.getVertexPosition(a,dr),i.getVertexPosition(c,pr),i.getVertexPosition(l,mr);const u=Rd(i,t,e,n,dr,pr,mr,el);if(u){const h=new z;ii.getBarycoord(el,dr,pr,mr,h),o&&(u.uv=ii.getInterpolatedAttribute(o,a,c,l,h,new Ft)),s&&(u.uv1=ii.getInterpolatedAttribute(s,a,c,l,h,new Ft)),r&&(u.normal=ii.getInterpolatedAttribute(r,a,c,l,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new z,materialIndex:0};ii.getNormal(dr,pr,mr,f.normal),u.face=f,u.barycoord=h}return u}class $e extends Re{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],u=[],h=[];let f=0,d=0;v("z","y","x",-1,-1,n,e,t,r,s,0),v("z","y","x",1,-1,n,e,-t,r,s,1),v("x","z","y",1,1,t,n,e,o,r,2),v("x","z","y",1,-1,t,n,-e,o,r,3),v("x","y","z",1,-1,t,e,n,o,s,4),v("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(h,2));function v(g,p,m,_,y,x,T,b,A,w,S){const M=x/A,P=T/w,N=x/2,U=T/2,F=b/2,Y=A+1,k=w+1;let J=0,X=0;const Q=new z;for(let ft=0;ft<k;ft++){const I=ft*P-U;for(let st=0;st<Y;st++){const ct=st*M-N;Q[g]=ct*_,Q[p]=I*y,Q[m]=F,l.push(Q.x,Q.y,Q.z),Q[g]=0,Q[p]=0,Q[m]=b>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(st/A),h.push(1-ft/w),J+=1}}for(let ft=0;ft<w;ft++)for(let I=0;I<A;I++){const st=f+I+Y*ft,ct=f+I+Y*(ft+1),R=f+(I+1)+Y*(ft+1),rt=f+(I+1)+Y*ft;c.push(st,ct,rt),c.push(ct,R,rt),X+=6}a.addGroup(d,X,S),d+=X,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function hs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function Sn(i){const t={};for(let e=0;e<i.length;e++){const n=hs(i[e]);for(const o in n)t[o]=n[o]}return t}function Pd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ku(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const Ld={clone:hs,merge:Sn};var Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends vs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=Pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ju extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yi=new z,nl=new Ft,il=new Ft;class An extends ju{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return us*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,nl,il),e.subVectors(il,nl)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ks*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*o/c,e-=r.offsetY*n/l,o*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bo=-90,ko=1;class Ud extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new An(Bo,ko,t,e);o.layers=this.layers,this.add(o);const s=new An(Bo,ko,t,e);s.layers=this.layers,this.add(s);const r=new An(Bo,ko,t,e);r.layers=this.layers,this.add(r);const a=new An(Bo,ko,t,e);a.layers=this.layers,this.add(a);const c=new An(Bo,ko,t,e);c.layers=this.layers,this.add(c);const l=new An(Bo,ko,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,c]=e;for(const l of e)this.remove(l);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,c),t.setRenderTarget(n,4,o),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,o),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Ju extends xn{constructor(t,e,n,o,s,r,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,n,o,s,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nd extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new Ju(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new $e(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:fi});s.uniforms.tEquirect.value=e;const r=new De(o,s),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=vn),new Ud(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}const Ca=new z,Fd=new z,Od=new pe;class mo{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=Ca.subVectors(n,e).cross(Fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ca),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Od.getNormalMatrix(t),o=this.coplanarPoint(Ca).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const co=new zi,_r=new z;class fc{constructor(t=new mo,e=new mo,n=new mo,o=new mo,s=new mo,r=new mo){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi){const n=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],c=o[3],l=o[4],u=o[5],h=o[6],f=o[7],d=o[8],v=o[9],g=o[10],p=o[11],m=o[12],_=o[13],y=o[14],x=o[15];if(n[0].setComponents(c-s,f-l,p-d,x-m).normalize(),n[1].setComponents(c+s,f+l,p+d,x+m).normalize(),n[2].setComponents(c+r,f+u,p+v,x+_).normalize(),n[3].setComponents(c-r,f-u,p-v,x-_).normalize(),n[4].setComponents(c-a,f-h,p-g,x-y).normalize(),e===Pi)n[5].setComponents(c+a,f+h,p+g,x+y).normalize();else if(e===kr)n[5].setComponents(a,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),co.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),co.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(co)}intersectsSprite(t){return co.center.set(0,0,0),co.radius=.7071067811865476,co.applyMatrix4(t.matrixWorld),this.intersectsSphere(co)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(_r.x=o.normal.x>0?t.max.x:t.min.x,_r.y=o.normal.y>0?t.max.y:t.min.y,_r.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qu(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function zd(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<h.length;d++){const v=h[f],g=h[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,v=h.length;d<v;d++){const g=h[d];i.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:o,remove:s,update:r}}class Rn extends Re{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),c=Math.floor(o),l=a+1,u=c+1,h=t/a,f=e/c,d=[],v=[],g=[],p=[];for(let m=0;m<u;m++){const _=m*f-r;for(let y=0;y<l;y++){const x=y*h-s;v.push(x,-_,0),g.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){const y=_+l*m,x=_+l*(m+1),T=_+1+l*(m+1),b=_+1+l*m;d.push(y,x,b),d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new ce(v,3)),this.setAttribute("normal",new ce(g,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kd=`#ifdef USE_ALPHAHASH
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
#endif`,Hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xd=`#ifdef USE_AOMAP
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
#endif`,qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yd=`#ifdef USE_BATCHING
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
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
#endif`,Qd=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tp=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fp=`PhysicalMaterial material;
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
#endif`,Op=`struct PhysicalMaterial {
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
}`,zp=`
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gm=`varying vec3 vWorldDirection;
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
}`,Wm=`#include <common>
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
}`,Xm=`#if DEPTH_PACKING == 3200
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
}`,qm=`#define DISTANCE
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
}`,Ym=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Qm=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define LAMBERT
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
}`,n1=`#define MATCAP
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
}`,i1=`#define MATCAP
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
}`,o1=`#define NORMAL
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
}`,s1=`#define NORMAL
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
}`,r1=`#define PHONG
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
}`,a1=`#define PHONG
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
}`,c1=`#define STANDARD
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
}`,l1=`#define STANDARD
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
}`,u1=`#define TOON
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
}`,h1=`#define TOON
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
}`,f1=`uniform float size;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 color;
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
}`,g1=`uniform float rotation;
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
}`,v1=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Bd,alphahash_pars_fragment:kd,alphamap_fragment:Hd,alphamap_pars_fragment:Gd,alphatest_fragment:Vd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:qd,batching_pars_vertex:Yd,batching_vertex:$d,begin_vertex:Zd,beginnormal_vertex:Kd,bsdfs:jd,iridescence_fragment:Jd,bumpmap_pars_fragment:Qd,clipping_planes_fragment:tp,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:np,clipping_planes_vertex:ip,color_fragment:op,color_pars_fragment:sp,color_pars_vertex:rp,color_vertex:ap,common:cp,cube_uv_reflection_fragment:lp,defaultnormal_vertex:up,displacementmap_pars_vertex:hp,displacementmap_vertex:fp,emissivemap_fragment:dp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:vp,envmap_common_pars_fragment:xp,envmap_pars_fragment:_p,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Lp,envmap_vertex:yp,fog_vertex:Sp,fog_pars_vertex:wp,fog_fragment:bp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Tp,lightmap_pars_fragment:Ap,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Rp,lights_pars_begin:Pp,lights_toon_fragment:Dp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Up,lights_phong_pars_fragment:Np,lights_physical_fragment:Fp,lights_physical_pars_fragment:Op,lights_fragment_begin:zp,lights_fragment_maps:Bp,lights_fragment_end:kp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Wp,map_fragment:Xp,map_pars_fragment:qp,map_particle_fragment:Yp,map_particle_pars_fragment:$p,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:jp,morphcolor_vertex:Jp,morphnormal_vertex:Qp,morphtarget_pars_vertex:tm,morphtarget_vertex:em,normal_fragment_begin:nm,normal_fragment_maps:im,normal_pars_fragment:om,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:um,iridescence_pars_fragment:hm,opaque_fragment:fm,packing:dm,premultiplied_alpha_fragment:pm,project_vertex:mm,dithering_fragment:gm,dithering_pars_fragment:vm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:ym,shadowmap_vertex:Sm,shadowmask_pars_fragment:wm,skinbase_vertex:bm,skinning_pars_vertex:Em,skinning_vertex:Tm,skinnormal_vertex:Am,specularmap_fragment:Cm,specularmap_pars_fragment:Rm,tonemapping_fragment:Pm,tonemapping_pars_fragment:Lm,transmission_fragment:Dm,transmission_pars_fragment:Im,uv_pars_fragment:Um,uv_pars_vertex:Nm,uv_vertex:Fm,worldpos_vertex:Om,background_vert:zm,background_frag:Bm,backgroundCube_vert:km,backgroundCube_frag:Hm,cube_vert:Gm,cube_frag:Vm,depth_vert:Wm,depth_frag:Xm,distanceRGBA_vert:qm,distanceRGBA_frag:Ym,equirect_vert:$m,equirect_frag:Zm,linedashed_vert:Km,linedashed_frag:jm,meshbasic_vert:Jm,meshbasic_frag:Qm,meshlambert_vert:t1,meshlambert_frag:e1,meshmatcap_vert:n1,meshmatcap_frag:i1,meshnormal_vert:o1,meshnormal_frag:s1,meshphong_vert:r1,meshphong_frag:a1,meshphysical_vert:c1,meshphysical_frag:l1,meshtoon_vert:u1,meshtoon_frag:h1,points_vert:f1,points_frag:d1,shadow_vert:p1,shadow_frag:m1,sprite_vert:g1,sprite_frag:v1},Wt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},li={basic:{uniforms:Sn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Sn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Sn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Sn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Sn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Sn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Sn([Wt.points,Wt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Sn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Sn([Wt.common,Wt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Sn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Sn([Wt.sprite,Wt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:Sn([Wt.common,Wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:Sn([Wt.lights,Wt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};li.physical={uniforms:Sn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const Mr={r:0,b:0,g:0},lo=new cn,x1=new se;function _1(i,t,e,n,o,s,r){const a=new Kt(0);let c=s===!0?0:1,l,u,h=null,f=0,d=null;function v(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function g(_){let y=!1;const x=v(_);x===null?m(a,c):x&&x.isColor&&(m(x,1),y=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(_,y){const x=v(y);x&&(x.isCubeTexture||x.mapping===Kr)?(u===void 0&&(u=new De(new $e(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:hs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),lo.copy(y.backgroundRotation),lo.x*=-1,lo.y*=-1,lo.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(lo.y*=-1,lo.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(x1.makeRotationFromEuler(lo)),u.material.toneMapped=Ee.getTransfer(x.colorSpace)!==Le,(h!==x||f!==x.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new De(new Rn(2,2),new fn({name:"BackgroundMaterial",uniforms:hs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(x.colorSpace)!==Le,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(Mr,Ku(i)),n.buffers.color.setClear(Mr.r,Mr.g,Mr.b,y,r)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:g,addToRenderList:p}}function M1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=f(null);let s=o,r=!1;function a(M,P,N,U,F){let Y=!1;const k=h(U,N,P);s!==k&&(s=k,l(s.object)),Y=d(M,U,N,F),Y&&v(M,U,N,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,x(M,P,N,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,P,N){const U=N.wireframe===!0;let F=n[M.id];F===void 0&&(F={},n[M.id]=F);let Y=F[P.id];Y===void 0&&(Y={},F[P.id]=Y);let k=Y[U];return k===void 0&&(k=f(c()),Y[U]=k),k}function f(M){const P=[],N=[],U=[];for(let F=0;F<e;F++)P[F]=0,N[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,P,N,U){const F=s.attributes,Y=P.attributes;let k=0;const J=N.getAttributes();for(const X in J)if(J[X].location>=0){const ft=F[X];let I=Y[X];if(I===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(I=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(I=M.instanceColor)),ft===void 0||ft.attribute!==I||I&&ft.data!==I.data)return!0;k++}return s.attributesNum!==k||s.index!==U}function v(M,P,N,U){const F={},Y=P.attributes;let k=0;const J=N.getAttributes();for(const X in J)if(J[X].location>=0){let ft=Y[X];ft===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor));const I={};I.attribute=ft,ft&&ft.data&&(I.data=ft.data),F[X]=I,k++}s.attributes=F,s.attributesNum=k,s.index=U}function g(){const M=s.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function p(M){m(M,0)}function m(M,P){const N=s.newAttributes,U=s.enabledAttributes,F=s.attributeDivisors;N[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),F[M]!==P&&(i.vertexAttribDivisor(M,P),F[M]=P)}function _(){const M=s.newAttributes,P=s.enabledAttributes;for(let N=0,U=P.length;N<U;N++)P[N]!==M[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function y(M,P,N,U,F,Y,k){k===!0?i.vertexAttribIPointer(M,P,N,F,Y):i.vertexAttribPointer(M,P,N,U,F,Y)}function x(M,P,N,U){g();const F=U.attributes,Y=N.getAttributes(),k=P.defaultAttributeValues;for(const J in Y){const X=Y[J];if(X.location>=0){let Q=F[J];if(Q===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){const ft=Q.normalized,I=Q.itemSize,st=t.get(Q);if(st===void 0)continue;const ct=st.buffer,R=st.type,rt=st.bytesPerElement,Rt=R===i.INT||R===i.UNSIGNED_INT||Q.gpuType===ic;if(Q.isInterleavedBufferAttribute){const Mt=Q.data,at=Mt.stride,bt=Q.offset;if(Mt.isInstancedInterleavedBuffer){for(let Tt=0;Tt<X.locationSize;Tt++)m(X.location+Tt,Mt.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Tt=0;Tt<X.locationSize;Tt++)p(X.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Tt=0;Tt<X.locationSize;Tt++)y(X.location+Tt,I/X.locationSize,R,ft,at*rt,(bt+I/X.locationSize*Tt)*rt,Rt)}else{if(Q.isInstancedBufferAttribute){for(let Mt=0;Mt<X.locationSize;Mt++)m(X.location+Mt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)p(X.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Mt=0;Mt<X.locationSize;Mt++)y(X.location+Mt,I/X.locationSize,R,ft,I*rt,I/X.locationSize*Mt*rt,Rt)}}else if(k!==void 0){const ft=k[J];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(X.location,ft);break;case 3:i.vertexAttrib3fv(X.location,ft);break;case 4:i.vertexAttrib4fv(X.location,ft);break;default:i.vertexAttrib1fv(X.location,ft)}}}}_()}function T(){w();for(const M in n){const P=n[M];for(const N in P){const U=P[N];for(const F in U)u(U[F].object),delete U[F];delete P[N]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const N in P){const U=P[N];for(const F in U)u(U[F].object),delete U[F];delete P[N]}delete n[M.id]}function A(M){for(const P in n){const N=n[P];if(N[M.id]===void 0)continue;const U=N[M.id];for(const F in U)u(U[F].object),delete U[F];delete N[M.id]}}function w(){S(),r=!0,s!==o&&(s=o,l(s.object))}function S(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:p,disableUnusedAttributes:_}}function y1(i,t,e){let n;function o(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function r(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let v=0;v<h;v++)d+=u[v];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)r(l[v],u[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let v=0;for(let g=0;g<h;g++)v+=u[g]*f[g];e.update(v,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function S1(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(A){return!(A!==Cn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const w=A===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==di&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==oi&&!w)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=v>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:b}}function w1(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new mo,a=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||o;return o=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const v=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!o||v===null||v.length===0||s&&!p)s?u(null):l();else{const _=s?0:n,y=_*4;let x=m.clippingState||null;c.value=x,x=u(v,f,y,d);for(let T=0;T!==y;++T)x[T]=e[T];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,v){const g=h!==null?h.length:0;let p=null;if(g!==0){if(p=c.value,v!==!0||p===null){const m=d+g*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,x=d;y!==g;++y,x+=4)r.copy(h[y]).applyMatrix4(_,a),r.normal.toArray(p,x),p[x+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function b1(i){let t=new WeakMap;function e(r,a){return a===d0?r.mapping=rs:a===p0&&(r.mapping=as),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===d0||a===p0)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Nd(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",o),e(l.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Js extends ju{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,c=o-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const $o=4,ol=[.125,.215,.35,.446,.526,.582],xo=20,Ra=new Js,sl=new Kt;let Pa=null,La=0,Da=0,Ia=!1;const go=(1+Math.sqrt(5))/2,Ho=1/go,rl=[new z(-go,Ho,0),new z(go,Ho,0),new z(-Ho,0,go),new z(Ho,0,go),new z(0,go,-Ho),new z(0,go,Ho),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100){Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,o,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ul(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pa,La,Da),this._renderer.xr.enabled=Ia,t.scissorTest=!1,yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Ni,format:Cn,colorSpace:ms,depthBuffer:!1},o=cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E1(s)),this._blurMaterial=T1(s,t,e)}return o}_compileMaterial(t){const e=new De(this._lodPlanes[0],t);this._renderer.compile(e,Ra)}_sceneToCubeUV(t,e,n,o){const a=new An(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(sl),u.toneMapping=Di,u.autoClear=!1;const d=new Fi({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),v=new De(new $e,d);let g=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,g=!0):(d.color.copy(sl),g=!0);for(let m=0;m<6;m++){const _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const y=this._cubeSize;yr(o,_*y,m>2?y:0,y,y),u.setRenderTarget(o),g&&u.render(v,a),u.render(t,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===rs||t.mapping===as;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=ul()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ll());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new De(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;yr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Ra)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rl[(o-s-1)%rl.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new De(this._lodPlanes[o],l),f=l.uniforms,d=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*xo-1),g=s/v,p=isFinite(s)?1+Math.floor(u*g):xo;p>xo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${xo}`);const m=[];let _=0;for(let A=0;A<xo;++A){const w=A/g,S=Math.exp(-w*w/2);m.push(S),A===0?_+=S:A<p&&(_+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=v,f.mipInt.value=y-n;const x=this._sizeLods[o],T=3*x*(o>y-$o?o-y+$o:0),b=4*(this._cubeSize-x);yr(e,T,b,3*x,2*x),c.setRenderTarget(e),c.render(h,Ra)}}function E1(i){const t=[],e=[],n=[];let o=i;const s=i-$o+1+ol.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let c=1/a;r>i-$o?c=ol[r-i+$o-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,v=6,g=3,p=2,m=1,_=new Float32Array(g*v*d),y=new Float32Array(p*v*d),x=new Float32Array(m*v*d);for(let b=0;b<d;b++){const A=b%3*2/3-1,w=b>2?0:-1,S=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];_.set(S,g*v*b),y.set(f,p*v*b);const M=[b,b,b,b,b,b];x.set(M,m*v*b)}const T=new Re;T.setAttribute("position",new ue(_,g)),T.setAttribute("uv",new ue(y,p)),T.setAttribute("faceIndex",new ue(x,m)),t.push(T),o>$o&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cl(i,t,e){const n=new si(i,t,e);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function T1(i,t,e){const n=new Float32Array(xo),o=new z(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:xo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:dc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function ll(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function ul(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}function A1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===d0||c===p0,u=c===rs||c===as;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new al(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&o(d)?(e===null&&(e=new al(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function o(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function C1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&Us("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function R1(i,t,e,n){const o={},s=new WeakMap;function r(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);for(const v in f.morphAttributes){const g=f.morphAttributes[v];for(let p=0,m=g.length;p<m;p++)t.remove(g[p])}f.removeEventListener("dispose",r),delete o[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return o[f.id]===!0||(f.addEventListener("dispose",r),o[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const v in f)t.update(f[v],i.ARRAY_BUFFER);const d=h.morphAttributes;for(const v in d){const g=d[v];for(let p=0,m=g.length;p<m;p++)t.update(g[p],i.ARRAY_BUFFER)}}function l(h){const f=[],d=h.index,v=h.attributes.position;let g=0;if(d!==null){const _=d.array;g=d.version;for(let y=0,x=_.length;y<x;y+=3){const T=_[y+0],b=_[y+1],A=_[y+2];f.push(T,b,b,A,A,T)}}else if(v!==void 0){const _=v.array;g=v.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const T=y+0,b=y+1,A=y+2;f.push(T,b,b,A,A,T)}}else return;const p=new(Vu(f)?Zu:$u)(f,1);p.version=g;const m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function P1(i,t,e){let n;function o(f){n=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*r),e.update(d,n,1)}function l(f,d,v){v!==0&&(i.drawElementsInstanced(n,d,s,f*r,v),e.update(d,n,v))}function u(f,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,v);let p=0;for(let m=0;m<v;m++)p+=d[m];e.update(p,n,1)}function h(f,d,v,g){if(v===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/r,d[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,g,0,v);let m=0;for(let _=0;_<v;_++)m+=d[_]*g[_];e.update(m,n,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function L1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function D1(i,t,e){const n=new WeakMap,o=new Te;function s(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let x=a.attributes.position.count*y,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const b=new Float32Array(x*T*4*h),A=new Xu(b,x,T,h);A.type=oi,A.needsUpdate=!0;const w=y*4;for(let M=0;M<h;M++){const P=p[M],N=m[M],U=_[M],F=x*T*4*M;for(let Y=0;Y<P.count;Y++){const k=Y*w;d===!0&&(o.fromBufferAttribute(P,Y),b[F+k+0]=o.x,b[F+k+1]=o.y,b[F+k+2]=o.z,b[F+k+3]=0),v===!0&&(o.fromBufferAttribute(N,Y),b[F+k+4]=o.x,b[F+k+5]=o.y,b[F+k+6]=o.z,b[F+k+7]=0),g===!0&&(o.fromBufferAttribute(U,Y),b[F+k+8]=o.x,b[F+k+9]=o.y,b[F+k+10]=o.z,b[F+k+11]=U.itemSize===4?o.w:1)}}f={count:h,texture:A,size:new Ft(x,T)},n.set(a,f),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];const v=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function I1(i,t,e,n){let o=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(o.get(h)!==l&&(t.update(h),o.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;o.get(f)!==l&&(f.update(),o.set(f,l))}return h}function r(){o=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}class pc extends xn{constructor(t,e,n,o,s,r,a,c,l,u=ns){if(u!==ns&&u!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ns&&(n=Ji),n===void 0&&u===ls&&(n=cs),super(null,o,s,r,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:On,this.minFilter=c!==void 0?c:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const th=new xn,hl=new pc(1,1),eh=new Xu,nh=new md,ih=new Ju,fl=[],dl=[],pl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);function xs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=fl[o];if(s===void 0&&(s=new Float32Array(o),fl[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jr(i,t){let e=dl[t];e===void 0&&(e=new Int32Array(t),dl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function U1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function F1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function O1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function z1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;gl.set(n),i.uniformMatrix2fv(this.addr,!1,gl),nn(e,n)}}function B1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;ml.set(n),i.uniformMatrix3fv(this.addr,!1,ml),nn(e,n)}}function k1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;pl.set(n),i.uniformMatrix4fv(this.addr,!1,pl),nn(e,n)}}function H1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function V1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function W1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function X1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function Y1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function $1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Z1(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(hl.compareFunction=Gu,s=hl):s=th,e.setTexture2D(t||s,o)}function K1(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||nh,o)}function j1(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||ih,o)}function J1(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||eh,o)}function Q1(i){switch(i){case 5126:return U1;case 35664:return N1;case 35665:return F1;case 35666:return O1;case 35674:return z1;case 35675:return B1;case 35676:return k1;case 5124:case 35670:return H1;case 35667:case 35671:return G1;case 35668:case 35672:return V1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return q1;case 36295:return Y1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return j1;case 36289:case 36303:case 36311:case 36292:return J1}}function tg(i,t){i.uniform1fv(this.addr,t)}function eg(i,t){const e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function ng(i,t){const e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function ig(i,t){const e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function og(i,t){const e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sg(i,t){const e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rg(i,t){const e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ag(i,t){i.uniform1iv(this.addr,t)}function cg(i,t){i.uniform2iv(this.addr,t)}function lg(i,t){i.uniform3iv(this.addr,t)}function ug(i,t){i.uniform4iv(this.addr,t)}function hg(i,t){i.uniform1uiv(this.addr,t)}function fg(i,t){i.uniform2uiv(this.addr,t)}function dg(i,t){i.uniform3uiv(this.addr,t)}function pg(i,t){i.uniform4uiv(this.addr,t)}function mg(i,t,e){const n=this.cache,o=t.length,s=Jr(e,o);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||th,s[r])}function gg(i,t,e){const n=this.cache,o=t.length,s=Jr(e,o);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||nh,s[r])}function vg(i,t,e){const n=this.cache,o=t.length,s=Jr(e,o);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||ih,s[r])}function xg(i,t,e){const n=this.cache,o=t.length,s=Jr(e,o);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||eh,s[r])}function _g(i){switch(i){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return og;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return ug;case 5125:return hg;case 36294:return fg;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}class Mg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q1(e.type)}}class yg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_g(e.type)}}class Sg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function vl(i,t){i.seq.push(t),i.map[t.id]=t}function wg(i,t,e){const n=i.name,o=n.length;for(Ua.lastIndex=0;;){const s=Ua.exec(n),r=Ua.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===o){vl(e,l===void 0?new Mg(a,i,t):new yg(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Sg(a),vl(e,h)),e=h}}}class Or{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);wg(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function xl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const bg=37297;let Eg=0;function Tg(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const _l=new pe;function Ag(i){Ee._getMatrix(_l,Ee.workingColorSpace,i);const t=`mat3( ${_l.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ml(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+Tg(i.getShaderSource(t),r)}else return o}function Cg(i,t){const e=Ag(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rg(i,t){let e;switch(t){case Ef:e="Linear";break;case Tf:e="Reinhard";break;case Af:e="Cineon";break;case Cf:e="ACESFilmic";break;case Pf:e="AgX";break;case Lf:e="Neutral";break;case Rf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Sr=new z;function Pg(){Ee.getLuminanceCoefficients(Sr);const i=Sr.x.toFixed(4),t=Sr.y.toFixed(4),e=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function Dg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ig(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Ns(i){return i!==""}function yl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function G0(i){return i.replace(Ug,Fg)}const Ng=new Map;function Fg(i,t){let e=ae[t];if(e===void 0){const n=Ng.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return G0(e)}const Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(i){return i.replace(Og,zg)}function zg(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function bl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Bg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function kg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case as:t="ENVMAP_TYPE_CUBE";break;case Kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case as:t="ENVMAP_MODE_REFRACTION";break}return t}function Gg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pu:t="ENVMAP_BLENDING_MULTIPLY";break;case wf:t="ENVMAP_BLENDING_MIX";break;case bf:t="ENVMAP_BLENDING_ADD";break}return t}function Vg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Wg(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Bg(e),l=kg(e),u=Hg(e),h=Gg(e),f=Vg(e),d=Lg(e),v=Dg(s),g=o.createProgram();let p,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ns).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ns).join(`
`),m.length>0&&(m+=`
`)):(p=[bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),m=[bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?ae.tonemapping_pars_fragment:"",e.toneMapping!==Di?Rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Cg("linearToOutputTexel",e.outputColorSpace),Pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ns).join(`
`)),r=G0(r),r=yl(r,e),r=Sl(r,e),a=G0(a),a=yl(a,e),a=Sl(a,e),r=wl(r),a=wl(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=_+p+r,x=_+m+a,T=xl(o,o.VERTEX_SHADER,y),b=xl(o,o.FRAGMENT_SHADER,x);o.attachShader(g,T),o.attachShader(g,b),e.index0AttributeName!==void 0?o.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(g,0,"position"),o.linkProgram(g);function A(P){if(i.debug.checkShaderErrors){const N=o.getProgramInfoLog(g).trim(),U=o.getShaderInfoLog(T).trim(),F=o.getShaderInfoLog(b).trim();let Y=!0,k=!0;if(o.getProgramParameter(g,o.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,g,T,b);else{const J=Ml(o,T,"vertex"),X=Ml(o,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(g,o.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+J+`
`+X)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||F==="")&&(k=!1);k&&(P.diagnostics={runnable:Y,programLog:N,vertexShader:{log:U,prefix:p},fragmentShader:{log:F,prefix:m}})}o.deleteShader(T),o.deleteShader(b),w=new Or(o,g),S=Ig(o,g)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(g,bg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=b,this}let Xg=0;class qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Yg(t),e.set(t,n)),n}}class Yg{constructor(t){this.id=Xg++,this.code=t,this.usedTimes=0}}function $g(i,t,e,n,o,s,r){const a=new qu,c=new qg,l=new Set,u=[],h=o.logarithmicDepthBuffer,f=o.vertexTextures;let d=o.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,M,P,N,U){const F=N.fog,Y=U.geometry,k=S.isMeshStandardMaterial?N.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),X=J&&J.mapping===Kr?J.image.height:null,Q=v[S.type];S.precision!==null&&(d=o.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const ft=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,I=ft!==void 0?ft.length:0;let st=0;Y.morphAttributes.position!==void 0&&(st=1),Y.morphAttributes.normal!==void 0&&(st=2),Y.morphAttributes.color!==void 0&&(st=3);let ct,R,rt,Rt;if(Q){const ve=li[Q];ct=ve.vertexShader,R=ve.fragmentShader}else ct=S.vertexShader,R=S.fragmentShader,c.update(S),rt=c.getVertexShaderID(S),Rt=c.getFragmentShaderID(S);const Mt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),bt=U.isInstancedMesh===!0,Tt=U.isBatchedMesh===!0,V=!!S.map,B=!!S.matcap,K=!!J,L=!!S.aoMap,pt=!!S.lightMap,ot=!!S.bumpMap,Et=!!S.normalMap,O=!!S.displacementMap,ht=!!S.emissiveMap,W=!!S.metalnessMap,C=!!S.roughnessMap,E=S.anisotropy>0,Z=S.clearcoat>0,ut=S.dispersion>0,yt=S.iridescence>0,mt=S.sheen>0,zt=S.transmission>0,Ut=E&&!!S.anisotropyMap,q=Z&&!!S.clearcoatMap,St=Z&&!!S.clearcoatNormalMap,tt=Z&&!!S.clearcoatRoughnessMap,dt=yt&&!!S.iridescenceMap,Nt=yt&&!!S.iridescenceThicknessMap,xt=mt&&!!S.sheenColorMap,G=mt&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,Ht=!!S.specularColorMap,te=!!S.specularIntensityMap,H=zt&&!!S.transmissionMap,It=zt&&!!S.thicknessMap,lt=!!S.gradientMap,wt=!!S.alphaMap,At=S.alphaTest>0,Pt=!!S.alphaHash,kt=!!S.extensions;let ge=Di;S.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(ge=i.toneMapping);const Fe={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:ct,fragmentShader:R,defines:S.defines,customVertexShaderID:rt,customFragmentShaderID:Rt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&U._colorsTexture!==null,instancing:bt,instancingColor:bt&&U.instanceColor!==null,instancingMorph:bt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:ms,alphaToCoverage:!!S.alphaToCoverage,map:V,matcap:B,envMap:K,envMapMode:K&&J.mapping,envMapCubeUVHeight:X,aoMap:L,lightMap:pt,bumpMap:ot,normalMap:Et,displacementMap:f&&O,emissiveMap:ht,normalMapObjectSpace:Et&&S.normalMapType===Ff,normalMapTangentSpace:Et&&S.normalMapType===Hu,metalnessMap:W,roughnessMap:C,anisotropy:E,anisotropyMap:Ut,clearcoat:Z,clearcoatMap:q,clearcoatNormalMap:St,clearcoatRoughnessMap:tt,dispersion:ut,iridescence:yt,iridescenceMap:dt,iridescenceThicknessMap:Nt,sheen:mt,sheenColorMap:xt,sheenRoughnessMap:G,specularMap:Gt,specularColorMap:Ht,specularIntensityMap:te,transmission:zt,transmissionMap:H,thicknessMap:It,gradientMap:lt,opaque:S.transparent===!1&&S.blending===es&&S.alphaToCoverage===!1,alphaMap:wt,alphaTest:At,alphaHash:Pt,combine:S.combine,mapUv:V&&g(S.map.channel),aoMapUv:L&&g(S.aoMap.channel),lightMapUv:pt&&g(S.lightMap.channel),bumpMapUv:ot&&g(S.bumpMap.channel),normalMapUv:Et&&g(S.normalMap.channel),displacementMapUv:O&&g(S.displacementMap.channel),emissiveMapUv:ht&&g(S.emissiveMap.channel),metalnessMapUv:W&&g(S.metalnessMap.channel),roughnessMapUv:C&&g(S.roughnessMap.channel),anisotropyMapUv:Ut&&g(S.anisotropyMap.channel),clearcoatMapUv:q&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:St&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:G&&g(S.sheenRoughnessMap.channel),specularMapUv:Gt&&g(S.specularMap.channel),specularColorMapUv:Ht&&g(S.specularColorMap.channel),specularIntensityMapUv:te&&g(S.specularIntensityMap.channel),transmissionMapUv:H&&g(S.transmissionMap.channel),thicknessMapUv:It&&g(S.thicknessMap.channel),alphaMapUv:wt&&g(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Et||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Y.attributes.uv&&(V||wt),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:at,skinning:U.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:st,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:V&&S.map.isVideoTexture===!0&&Ee.getTransfer(S.map.colorSpace)===Le,decodeVideoTextureEmissive:ht&&S.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(S.emissiveMap.colorSpace)===Le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ye,flipSided:S.side===En,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:kt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&S.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function m(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(_(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const M=v[S.type];let P;if(M){const N=li[M];P=Ld.clone(N.uniforms)}else P=S.uniforms;return P}function T(S,M){let P;for(let N=0,U=u.length;N<U;N++){const F=u[N];if(F.cacheKey===M){P=F,++P.usedTimes;break}}return P===void 0&&(P=new Wg(i,M,S,s),u.push(P)),P}function b(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function A(S){c.remove(S)}function w(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:w}}function Zg(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,c){i.get(r)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function Kg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function El(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tl(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(h,f,d,v,g,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:v,renderOrder:h.renderOrder,z:g,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=v,m.renderOrder=h.renderOrder,m.z=g,m.group=p),t++,m}function a(h,f,d,v,g,p){const m=r(h,f,d,v,g,p);d.transmission>0?n.push(m):d.transparent===!0?o.push(m):e.push(m)}function c(h,f,d,v,g,p){const m=r(h,f,d,v,g,p);d.transmission>0?n.unshift(m):d.transparent===!0?o.unshift(m):e.unshift(m)}function l(h,f){e.length>1&&e.sort(h||Kg),n.length>1&&n.sort(f||El),o.length>1&&o.sort(f||El)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:c,finish:u,sort:l}}function jg(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new Tl,i.set(n,[r])):o>=s.length?(r=new Tl,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Kt};break;case"SpotLight":e={position:new z,direction:new z,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function Qg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let tv=0;function ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nv(i){const t=new Jg,e=Qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const o=new z,s=new se,r=new se;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,v=0,g=0,p=0,m=0,_=0,y=0,x=0,T=0,b=0,A=0;l.sort(ev);for(let S=0,M=l.length;S<M;S++){const P=l[S],N=P.color,U=P.intensity,F=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=N.r*U,h+=N.g*U,f+=N.b*U;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],U);A++}else if(P.isDirectionalLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,X=e.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=P.shadow.matrix,_++}n.directional[d]=k,d++}else if(P.isSpotLight){const k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(N).multiplyScalar(U),k.distance=F,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[g]=k;const J=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,J.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[g]=J.matrix,P.castShadow){const X=e.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[g]=X,n.spotShadowMap[g]=Y,x++}g++}else if(P.isRectAreaLight){const k=t.get(P);k.color.copy(N).multiplyScalar(U),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=k,p++}else if(P.isPointLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const J=P.shadow,X=e.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[v]=X,n.pointShadowMap[v]=Y,n.pointShadowMatrix[v]=P.shadow.matrix,y++}n.point[v]=k,v++}else if(P.isHemisphereLight){const k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(U),k.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[m]=k,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const w=n.hash;(w.directionalLength!==d||w.pointLength!==v||w.spotLength!==g||w.rectAreaLength!==p||w.hemiLength!==m||w.numDirectionalShadows!==_||w.numPointShadows!==y||w.numSpotShadows!==x||w.numSpotMaps!==T||w.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=p,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,w.directionalLength=d,w.pointLength=v,w.spotLength=g,w.rectAreaLength=p,w.hemiLength=m,w.numDirectionalShadows=_,w.numPointShadows=y,w.numSpotShadows=x,w.numSpotMaps=T,w.numLightProbes=A,n.version=tv++)}function c(l,u){let h=0,f=0,d=0,v=0,g=0;const p=u.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){const y=l[m];if(y.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(p),h++}else if(y.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(p),d++}else if(y.isRectAreaLight){const x=n.rectArea[v];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),r.identity(),s.copy(y.matrixWorld),s.premultiply(p),r.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),v++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function Al(i){const t=new nv(i),e=[],n=[];function o(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function iv(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new Al(i),t.set(o,[a])):s>=r.length?(a=new Al(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class ov extends vs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sv extends vs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
}`;function cv(i,t,e){let n=new fc;const o=new Ft,s=new Ft,r=new Te,a=new ov({depthPacking:Nf}),c=new sv,l={},u=e.maxTextureSize,h={[ji]:En,[En]:ji,[Ye]:Ye},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:rv,fragmentShader:av}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const v=new Re;v.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new De(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cu;let m=this.type;this.render=function(b,A,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(fi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const U=m!==bi&&this.type===bi,F=m===bi&&this.type!==bi;for(let Y=0,k=b.length;Y<k;Y++){const J=b[Y],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;o.copy(X.mapSize);const Q=X.getFrameExtents();if(o.multiply(Q),s.copy(X.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(s.x=Math.floor(u/Q.x),o.x=s.x*Q.x,X.mapSize.x=s.x),o.y>u&&(s.y=Math.floor(u/Q.y),o.y=s.y*Q.y,X.mapSize.y=s.y)),X.map===null||U===!0||F===!0){const I=this.type!==bi?{minFilter:On,magFilter:On}:{};X.map!==null&&X.map.dispose(),X.map=new si(o.x,o.y,I),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const ft=X.getViewportCount();for(let I=0;I<ft;I++){const st=X.getViewport(I);r.set(s.x*st.x,s.y*st.y,s.x*st.z,s.y*st.w),N.viewport(r),X.updateMatrices(J,I),n=X.getFrustum(),x(A,w,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===bi&&_(X,w),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(S,M,P)};function _(b,A){const w=t.update(g);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new si(o.x,o.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,w,f,g,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,w,d,g,null)}function y(b,A,w,S){let M=null;const P=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)M=P;else if(M=w.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=M.uuid,U=A.uuid;let F=l[N];F===void 0&&(F={},l[N]=F);let Y=F[U];Y===void 0&&(Y=M.clone(),F[U]=Y,A.addEventListener("dispose",T)),M=Y}if(M.visible=A.visible,M.wireframe=A.wireframe,S===bi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=i.properties.get(M);N.light=w}return M}function x(b,A,w,S,M){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===bi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const U=t.update(b),F=b.material;if(Array.isArray(F)){const Y=U.groups;for(let k=0,J=Y.length;k<J;k++){const X=Y[k],Q=F[X.materialIndex];if(Q&&Q.visible){const ft=y(b,Q,S,M);b.onBeforeShadow(i,b,A,w,U,ft,X),i.renderBufferDirect(w,null,U,ft,b,X),b.onAfterShadow(i,b,A,w,U,ft,X)}}}else if(F.visible){const Y=y(b,F,S,M);b.onBeforeShadow(i,b,A,w,U,Y,null),i.renderBufferDirect(w,null,U,Y,b,null),b.onAfterShadow(i,b,A,w,U,Y,null)}}const N=b.children;for(let U=0,F=N.length;U<F;U++)x(N[U],A,w,S,M)}function T(b){b.target.removeEventListener("dispose",T);for(const w in l){const S=l[w],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const lv={[r0]:a0,[c0]:h0,[l0]:f0,[ss]:u0,[a0]:r0,[h0]:c0,[f0]:l0,[u0]:ss};function uv(i,t){function e(){let H=!1;const It=new Te;let lt=null;const wt=new Te(0,0,0,0);return{setMask:function(At){lt!==At&&!H&&(i.colorMask(At,At,At,At),lt=At)},setLocked:function(At){H=At},setClear:function(At,Pt,kt,ge,Fe){Fe===!0&&(At*=ge,Pt*=ge,kt*=ge),It.set(At,Pt,kt,ge),wt.equals(It)===!1&&(i.clearColor(At,Pt,kt,ge),wt.copy(It))},reset:function(){H=!1,lt=null,wt.set(-1,0,0,0)}}}function n(){let H=!1,It=!1,lt=null,wt=null,At=null;return{setReversed:function(Pt){if(It!==Pt){const kt=t.get("EXT_clip_control");It?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const ge=At;At=null,this.setClear(ge)}It=Pt},getReversed:function(){return It},setTest:function(Pt){Pt?Mt(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(Pt){lt!==Pt&&!H&&(i.depthMask(Pt),lt=Pt)},setFunc:function(Pt){if(It&&(Pt=lv[Pt]),wt!==Pt){switch(Pt){case r0:i.depthFunc(i.NEVER);break;case a0:i.depthFunc(i.ALWAYS);break;case c0:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case l0:i.depthFunc(i.EQUAL);break;case u0:i.depthFunc(i.GEQUAL);break;case h0:i.depthFunc(i.GREATER);break;case f0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Pt}},setLocked:function(Pt){H=Pt},setClear:function(Pt){At!==Pt&&(It&&(Pt=1-Pt),i.clearDepth(Pt),At=Pt)},reset:function(){H=!1,lt=null,wt=null,At=null,It=!1}}}function o(){let H=!1,It=null,lt=null,wt=null,At=null,Pt=null,kt=null,ge=null,Fe=null;return{setTest:function(ve){H||(ve?Mt(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(ve){It!==ve&&!H&&(i.stencilMask(ve),It=ve)},setFunc:function(ve,Oe,Ln){(lt!==ve||wt!==Oe||At!==Ln)&&(i.stencilFunc(ve,Oe,Ln),lt=ve,wt=Oe,At=Ln)},setOp:function(ve,Oe,Ln){(Pt!==ve||kt!==Oe||ge!==Ln)&&(i.stencilOp(ve,Oe,Ln),Pt=ve,kt=Oe,ge=Ln)},setLocked:function(ve){H=ve},setClear:function(ve){Fe!==ve&&(i.clearStencil(ve),Fe=ve)},reset:function(){H=!1,It=null,lt=null,wt=null,At=null,Pt=null,kt=null,ge=null,Fe=null}}}const s=new e,r=new n,a=new o,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],v=null,g=!1,p=null,m=null,_=null,y=null,x=null,T=null,b=null,A=new Kt(0,0,0),w=0,S=!1,M=null,P=null,N=null,U=null,F=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,J=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=J>=2);let Q=null,ft={};const I=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),ct=new Te().fromArray(I),R=new Te().fromArray(st);function rt(H,It,lt,wt){const At=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(H,Pt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<lt;kt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(It+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Pt}const Rt={};Rt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),r.setFunc(ss),ot(!1),Et(Pc),Mt(i.CULL_FACE),L(fi);function Mt(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function at(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function bt(H,It){return h[H]!==It?(i.bindFramebuffer(H,It),h[H]=It,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=It),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=It),!0):!1}function Tt(H,It){let lt=d,wt=!1;if(H){lt=f.get(It),lt===void 0&&(lt=[],f.set(It,lt));const At=H.textures;if(lt.length!==At.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,kt=At.length;Pt<kt;Pt++)lt[Pt]=i.COLOR_ATTACHMENT0+Pt;lt.length=At.length,wt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(lt)}function V(H){return v!==H?(i.useProgram(H),v=H,!0):!1}const B={[vo]:i.FUNC_ADD,[rf]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};B[cf]=i.MIN,B[lf]=i.MAX;const K={[uf]:i.ZERO,[hf]:i.ONE,[ff]:i.SRC_COLOR,[o0]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[gf]:i.DST_COLOR,[pf]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[s0]:i.ONE_MINUS_SRC_ALPHA,[vf]:i.ONE_MINUS_DST_COLOR,[mf]:i.ONE_MINUS_DST_ALPHA,[_f]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[yf]:i.CONSTANT_ALPHA,[Sf]:i.ONE_MINUS_CONSTANT_ALPHA};function L(H,It,lt,wt,At,Pt,kt,ge,Fe,ve){if(H===fi){g===!0&&(at(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),H!==sf){if(H!==p||ve!==S){if((m!==vo||x!==vo)&&(i.blendEquation(i.FUNC_ADD),m=vo,x=vo),ve)switch(H){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Li:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Li:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,y=null,T=null,b=null,A.set(0,0,0),w=0,p=H,S=ve}return}At=At||It,Pt=Pt||lt,kt=kt||wt,(It!==m||At!==x)&&(i.blendEquationSeparate(B[It],B[At]),m=It,x=At),(lt!==_||wt!==y||Pt!==T||kt!==b)&&(i.blendFuncSeparate(K[lt],K[wt],K[Pt],K[kt]),_=lt,y=wt,T=Pt,b=kt),(ge.equals(A)===!1||Fe!==w)&&(i.blendColor(ge.r,ge.g,ge.b,Fe),A.copy(ge),w=Fe),p=H,S=!1}function pt(H,It){H.side===Ye?at(i.CULL_FACE):Mt(i.CULL_FACE);let lt=H.side===En;It&&(lt=!lt),ot(lt),H.blending===es&&H.transparent===!1?L(fi):L(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),s.setMask(H.colorWrite);const wt=H.stencilWrite;a.setTest(wt),wt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ht(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function Et(H){H!==nf?(Mt(i.CULL_FACE),H!==P&&(H===Pc?i.cullFace(i.BACK):H===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),P=H}function O(H){H!==N&&(k&&i.lineWidth(H),N=H)}function ht(H,It,lt){H?(Mt(i.POLYGON_OFFSET_FILL),(U!==It||F!==lt)&&(i.polygonOffset(It,lt),U=It,F=lt)):at(i.POLYGON_OFFSET_FILL)}function W(H){H?Mt(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function C(H){H===void 0&&(H=i.TEXTURE0+Y-1),Q!==H&&(i.activeTexture(H),Q=H)}function E(H,It,lt){lt===void 0&&(Q===null?lt=i.TEXTURE0+Y-1:lt=Q);let wt=ft[lt];wt===void 0&&(wt={type:void 0,texture:void 0},ft[lt]=wt),(wt.type!==H||wt.texture!==It)&&(Q!==lt&&(i.activeTexture(lt),Q=lt),i.bindTexture(H,It||Rt[H]),wt.type=H,wt.texture=It)}function Z(){const H=ft[Q];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function dt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xt(H){ct.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ct.copy(H))}function G(H){R.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),R.copy(H))}function Gt(H,It){let lt=l.get(It);lt===void 0&&(lt=new WeakMap,l.set(It,lt));let wt=lt.get(H);wt===void 0&&(wt=i.getUniformBlockIndex(It,H.name),lt.set(H,wt))}function Ht(H,It){const wt=l.get(It).get(H);c.get(It)!==wt&&(i.uniformBlockBinding(It,wt,H.__bindingPointIndex),c.set(It,wt))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,ft={},h={},f=new WeakMap,d=[],v=null,g=!1,p=null,m=null,_=null,y=null,x=null,T=null,b=null,A=new Kt(0,0,0),w=0,S=!1,M=null,P=null,N=null,U=null,F=null,ct.set(0,0,i.canvas.width,i.canvas.height),R.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Mt,disable:at,bindFramebuffer:bt,drawBuffers:Tt,useProgram:V,setBlending:L,setMaterial:pt,setFlipSided:ot,setCullFace:Et,setLineWidth:O,setPolygonOffset:ht,setScissorTest:W,activeTexture:C,bindTexture:E,unbindTexture:Z,compressedTexImage2D:ut,compressedTexImage3D:yt,texImage2D:dt,texImage3D:Nt,updateUBOMapping:Gt,uniformBlockBinding:Ht,texStorage2D:St,texStorage3D:tt,texSubImage2D:mt,texSubImage3D:zt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:q,scissor:xt,viewport:G,reset:te}}function Cl(i,t,e,n){const o=hv(n);switch(e){case Nu:return i*t;case Ou:return i*t;case zu:return i*t*2;case rc:return i*t/o.components*o.byteLength;case ac:return i*t/o.components*o.byteLength;case Bu:return i*t*2/o.components*o.byteLength;case cc:return i*t*2/o.components*o.byteLength;case Fu:return i*t*3/o.components*o.byteLength;case Cn:return i*t*4/o.components*o.byteLength;case lc:return i*t*4/o.components*o.byteLength;case Dr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case v0:case _0:return Math.max(i,16)*Math.max(t,8)/4;case g0:case x0:return Math.max(i,8)*Math.max(t,8)/2;case M0:case y0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case S0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case w0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case b0:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case E0:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case T0:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case A0:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case C0:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case R0:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case P0:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case L0:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case D0:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case I0:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case U0:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case N0:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case F0:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fr:case O0:case z0:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ku:case B0:return Math.ceil(i/4)*Math.ceil(t/4)*8;case k0:case H0:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hv(i){switch(i){case di:case Du:return{byteLength:1,components:1};case qs:case Iu:case Ni:return{byteLength:2,components:1};case oc:case sc:return{byteLength:2,components:4};case Ji:case ic:case oi:return{byteLength:4,components:1};case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function fv(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,E){return d?new OffscreenCanvas(C,E):Hr("canvas")}function g(C,E,Z){let ut=1;const yt=W(C);if((yt.width>Z||yt.height>Z)&&(ut=Z/Math.max(yt.width,yt.height)),ut<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const mt=Math.floor(ut*yt.width),zt=Math.floor(ut*yt.height);h===void 0&&(h=v(mt,zt));const Ut=E?v(mt,zt):h;return Ut.width=mt,Ut.height=zt,Ut.getContext("2d").drawImage(C,0,0,mt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+mt+"x"+zt+")."),Ut}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),C;return C}function p(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,E,Z,ut,yt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let mt=E;if(E===i.RED&&(Z===i.FLOAT&&(mt=i.R32F),Z===i.HALF_FLOAT&&(mt=i.R16F),Z===i.UNSIGNED_BYTE&&(mt=i.R8)),E===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(mt=i.R8UI),Z===i.UNSIGNED_SHORT&&(mt=i.R16UI),Z===i.UNSIGNED_INT&&(mt=i.R32UI),Z===i.BYTE&&(mt=i.R8I),Z===i.SHORT&&(mt=i.R16I),Z===i.INT&&(mt=i.R32I)),E===i.RG&&(Z===i.FLOAT&&(mt=i.RG32F),Z===i.HALF_FLOAT&&(mt=i.RG16F),Z===i.UNSIGNED_BYTE&&(mt=i.RG8)),E===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(mt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(mt=i.RG16UI),Z===i.UNSIGNED_INT&&(mt=i.RG32UI),Z===i.BYTE&&(mt=i.RG8I),Z===i.SHORT&&(mt=i.RG16I),Z===i.INT&&(mt=i.RG32I)),E===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),Z===i.UNSIGNED_INT&&(mt=i.RGB32UI),Z===i.BYTE&&(mt=i.RGB8I),Z===i.SHORT&&(mt=i.RGB16I),Z===i.INT&&(mt=i.RGB32I)),E===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(mt=i.RGBA32UI),Z===i.BYTE&&(mt=i.RGBA8I),Z===i.SHORT&&(mt=i.RGBA16I),Z===i.INT&&(mt=i.RGBA32I)),E===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),E===i.RGBA){const zt=yt?jr:Ee.getTransfer(ut);Z===i.FLOAT&&(mt=i.RGBA32F),Z===i.HALF_FLOAT&&(mt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(mt=zt===Le?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function x(C,E){let Z;return C?E===null||E===Ji||E===cs?Z=i.DEPTH24_STENCIL8:E===oi?Z=i.DEPTH32F_STENCIL8:E===qs&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ji||E===cs?Z=i.DEPTH_COMPONENT24:E===oi?Z=i.DEPTH_COMPONENT32F:E===qs&&(Z=i.DEPTH_COMPONENT16),Z}function T(C,E){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==On&&C.minFilter!==vn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function b(C){const E=C.target;E.removeEventListener("dispose",b),w(E),E.isVideoTexture&&u.delete(E)}function A(C){const E=C.target;E.removeEventListener("dispose",A),M(E)}function w(C){const E=n.get(C);if(E.__webglInit===void 0)return;const Z=C.source,ut=f.get(Z);if(ut){const yt=ut[E.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&S(C),Object.keys(ut).length===0&&f.delete(Z)}n.remove(C)}function S(C){const E=n.get(C);i.deleteTexture(E.__webglTexture);const Z=C.source,ut=f.get(Z);delete ut[E.__cacheKey],r.memory.textures--}function M(C){const E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(E.__webglFramebuffer[ut]))for(let yt=0;yt<E.__webglFramebuffer[ut].length;yt++)i.deleteFramebuffer(E.__webglFramebuffer[ut][yt]);else i.deleteFramebuffer(E.__webglFramebuffer[ut]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ut])}else{if(Array.isArray(E.__webglFramebuffer))for(let ut=0;ut<E.__webglFramebuffer.length;ut++)i.deleteFramebuffer(E.__webglFramebuffer[ut]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ut=0;ut<E.__webglColorRenderbuffer.length;ut++)E.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ut]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Z=C.textures;for(let ut=0,yt=Z.length;ut<yt;ut++){const mt=n.get(Z[ut]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),r.memory.textures--),n.remove(Z[ut])}n.remove(C)}let P=0;function N(){P=0}function U(){const C=P;return C>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+o.maxTextures),P+=1,C}function F(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function Y(C,E){const Z=n.get(C);if(C.isVideoTexture&&O(C),C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){const ut=C.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(Z,C,E);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+E)}function k(C,E){const Z=n.get(C);if(C.version>0&&Z.__version!==C.version){R(Z,C,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+E)}function J(C,E){const Z=n.get(C);if(C.version>0&&Z.__version!==C.version){R(Z,C,E);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+E)}function X(C,E){const Z=n.get(C);if(C.version>0&&Z.__version!==C.version){rt(Z,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+E)}const Q={[Xs]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[m0]:i.MIRRORED_REPEAT},ft={[On]:i.NEAREST,[If]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[ca]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},I={[Of]:i.NEVER,[Vf]:i.ALWAYS,[zf]:i.LESS,[Gu]:i.LEQUAL,[Bf]:i.EQUAL,[Gf]:i.GEQUAL,[kf]:i.GREATER,[Hf]:i.NOTEQUAL};function st(C,E){if(E.type===oi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===vn||E.magFilter===ca||E.magFilter===nr||E.magFilter===hi||E.minFilter===vn||E.minFilter===ca||E.minFilter===nr||E.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Q[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Q[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Q[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ft[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ft[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,I[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===On||E.minFilter!==nr&&E.minFilter!==hi||E.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,o.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ct(C,E){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",b));const ut=E.source;let yt=f.get(ut);yt===void 0&&(yt={},f.set(ut,yt));const mt=F(E);if(mt!==C.__cacheKey){yt[mt]===void 0&&(yt[mt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),yt[mt].usedTimes++;const zt=yt[C.__cacheKey];zt!==void 0&&(yt[C.__cacheKey].usedTimes--,zt.usedTimes===0&&S(E)),C.__cacheKey=mt,C.__webglTexture=yt[mt].texture}return Z}function R(C,E,Z){let ut=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ut=i.TEXTURE_3D);const yt=ct(C,E),mt=E.source;e.bindTexture(ut,C.__webglTexture,i.TEXTURE0+Z);const zt=n.get(mt);if(mt.version!==zt.__version||yt===!0){e.activeTexture(i.TEXTURE0+Z);const Ut=Ee.getPrimaries(Ee.workingColorSpace),q=E.colorSpace===Ti?null:Ee.getPrimaries(E.colorSpace),St=E.colorSpace===Ti||Ut===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let tt=g(E.image,!1,o.maxTextureSize);tt=ht(E,tt);const dt=s.convert(E.format,E.colorSpace),Nt=s.convert(E.type);let xt=y(E.internalFormat,dt,Nt,E.colorSpace,E.isVideoTexture);st(ut,E);let G;const Gt=E.mipmaps,Ht=E.isVideoTexture!==!0,te=zt.__version===void 0||yt===!0,H=mt.dataReady,It=T(E,tt);if(E.isDepthTexture)xt=x(E.format===ls,E.type),te&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,xt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,xt,tt.width,tt.height,0,dt,Nt,null));else if(E.isDataTexture)if(Gt.length>0){Ht&&te&&e.texStorage2D(i.TEXTURE_2D,It,xt,Gt[0].width,Gt[0].height);for(let lt=0,wt=Gt.length;lt<wt;lt++)G=Gt[lt],Ht?H&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,G.width,G.height,dt,Nt,G.data):e.texImage2D(i.TEXTURE_2D,lt,xt,G.width,G.height,0,dt,Nt,G.data);E.generateMipmaps=!1}else Ht?(te&&e.texStorage2D(i.TEXTURE_2D,It,xt,tt.width,tt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,dt,Nt,tt.data)):e.texImage2D(i.TEXTURE_2D,0,xt,tt.width,tt.height,0,dt,Nt,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ht&&te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,xt,Gt[0].width,Gt[0].height,tt.depth);for(let lt=0,wt=Gt.length;lt<wt;lt++)if(G=Gt[lt],E.format!==Cn)if(dt!==null)if(Ht){if(H)if(E.layerUpdates.size>0){const At=Cl(G.width,G.height,E.format,E.type);for(const Pt of E.layerUpdates){const kt=G.data.subarray(Pt*At/G.data.BYTES_PER_ELEMENT,(Pt+1)*At/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Pt,G.width,G.height,1,dt,kt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,G.width,G.height,tt.depth,dt,G.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,xt,G.width,G.height,tt.depth,0,G.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,G.width,G.height,tt.depth,dt,Nt,G.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,xt,G.width,G.height,tt.depth,0,dt,Nt,G.data)}else{Ht&&te&&e.texStorage2D(i.TEXTURE_2D,It,xt,Gt[0].width,Gt[0].height);for(let lt=0,wt=Gt.length;lt<wt;lt++)G=Gt[lt],E.format!==Cn?dt!==null?Ht?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,G.width,G.height,dt,G.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,xt,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?H&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,G.width,G.height,dt,Nt,G.data):e.texImage2D(i.TEXTURE_2D,lt,xt,G.width,G.height,0,dt,Nt,G.data)}else if(E.isDataArrayTexture)if(Ht){if(te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,xt,tt.width,tt.height,tt.depth),H)if(E.layerUpdates.size>0){const lt=Cl(tt.width,tt.height,E.format,E.type);for(const wt of E.layerUpdates){const At=tt.data.subarray(wt*lt/tt.data.BYTES_PER_ELEMENT,(wt+1)*lt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,tt.width,tt.height,1,dt,Nt,At)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,Nt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,tt.width,tt.height,tt.depth,0,dt,Nt,tt.data);else if(E.isData3DTexture)Ht?(te&&e.texStorage3D(i.TEXTURE_3D,It,xt,tt.width,tt.height,tt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,Nt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,xt,tt.width,tt.height,tt.depth,0,dt,Nt,tt.data);else if(E.isFramebufferTexture){if(te)if(Ht)e.texStorage2D(i.TEXTURE_2D,It,xt,tt.width,tt.height);else{let lt=tt.width,wt=tt.height;for(let At=0;At<It;At++)e.texImage2D(i.TEXTURE_2D,At,xt,lt,wt,0,dt,Nt,null),lt>>=1,wt>>=1}}else if(Gt.length>0){if(Ht&&te){const lt=W(Gt[0]);e.texStorage2D(i.TEXTURE_2D,It,xt,lt.width,lt.height)}for(let lt=0,wt=Gt.length;lt<wt;lt++)G=Gt[lt],Ht?H&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,dt,Nt,G):e.texImage2D(i.TEXTURE_2D,lt,xt,dt,Nt,G);E.generateMipmaps=!1}else if(Ht){if(te){const lt=W(tt);e.texStorage2D(i.TEXTURE_2D,It,xt,lt.width,lt.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Nt,tt)}else e.texImage2D(i.TEXTURE_2D,0,xt,dt,Nt,tt);p(E)&&m(ut),zt.__version=mt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function rt(C,E,Z){if(E.image.length!==6)return;const ut=ct(C,E),yt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Z);const mt=n.get(yt);if(yt.version!==mt.__version||ut===!0){e.activeTexture(i.TEXTURE0+Z);const zt=Ee.getPrimaries(Ee.workingColorSpace),Ut=E.colorSpace===Ti?null:Ee.getPrimaries(E.colorSpace),q=E.colorSpace===Ti||zt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const St=E.isCompressedTexture||E.image[0].isCompressedTexture,tt=E.image[0]&&E.image[0].isDataTexture,dt=[];for(let wt=0;wt<6;wt++)!St&&!tt?dt[wt]=g(E.image[wt],!0,o.maxCubemapSize):dt[wt]=tt?E.image[wt].image:E.image[wt],dt[wt]=ht(E,dt[wt]);const Nt=dt[0],xt=s.convert(E.format,E.colorSpace),G=s.convert(E.type),Gt=y(E.internalFormat,xt,G,E.colorSpace),Ht=E.isVideoTexture!==!0,te=mt.__version===void 0||ut===!0,H=yt.dataReady;let It=T(E,Nt);st(i.TEXTURE_CUBE_MAP,E);let lt;if(St){Ht&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Gt,Nt.width,Nt.height);for(let wt=0;wt<6;wt++){lt=dt[wt].mipmaps;for(let At=0;At<lt.length;At++){const Pt=lt[At];E.format!==Cn?xt!==null?Ht?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,At,0,0,Pt.width,Pt.height,xt,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,At,Gt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,At,0,0,Pt.width,Pt.height,xt,G,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,At,Gt,Pt.width,Pt.height,0,xt,G,Pt.data)}}}else{if(lt=E.mipmaps,Ht&&te){lt.length>0&&It++;const wt=W(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Gt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(tt){Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,dt[wt].width,dt[wt].height,xt,G,dt[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Gt,dt[wt].width,dt[wt].height,0,xt,G,dt[wt].data);for(let At=0;At<lt.length;At++){const kt=lt[At].image[wt].image;Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,At+1,0,0,kt.width,kt.height,xt,G,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,At+1,Gt,kt.width,kt.height,0,xt,G,kt.data)}}else{Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,xt,G,dt[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Gt,xt,G,dt[wt]);for(let At=0;At<lt.length;At++){const Pt=lt[At];Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,At+1,0,0,xt,G,Pt.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,At+1,Gt,xt,G,Pt.image[wt])}}}p(E)&&m(i.TEXTURE_CUBE_MAP),mt.__version=yt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Rt(C,E,Z,ut,yt,mt){const zt=s.convert(Z.format,Z.colorSpace),Ut=s.convert(Z.type),q=y(Z.internalFormat,zt,Ut,Z.colorSpace),St=n.get(E),tt=n.get(Z);if(tt.__renderTarget=E,!St.__hasExternalTextures){const dt=Math.max(1,E.width>>mt),Nt=Math.max(1,E.height>>mt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,mt,q,dt,Nt,E.depth,0,zt,Ut,null):e.texImage2D(yt,mt,q,dt,Nt,0,zt,Ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,yt,tt.__webglTexture,0,ot(E)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,yt,tt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(C,E,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){const ut=E.depthTexture,yt=ut&&ut.isDepthTexture?ut.type:null,mt=x(E.stencilBuffer,yt),zt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=ot(E);Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,mt,E.width,E.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,C)}else{const ut=E.textures;for(let yt=0;yt<ut.length;yt++){const mt=ut[yt],zt=s.convert(mt.format,mt.colorSpace),Ut=s.convert(mt.type),q=y(mt.internalFormat,zt,Ut,mt.colorSpace),St=ot(E);Z&&Et(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,q,E.width,E.height):Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ut=n.get(E.depthTexture);ut.__renderTarget=E,(!ut.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Y(E.depthTexture,0);const yt=ut.__webglTexture,mt=ot(E);if(E.depthTexture.format===ns)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0);else if(E.depthTexture.format===ls)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function bt(C){const E=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const ut=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ut){const yt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ut.removeEventListener("dispose",yt)};ut.addEventListener("dispose",yt),E.__depthDisposeCallback=yt}E.__boundDepthTexture=ut}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");at(E.__webglFramebuffer,C)}else if(Z){E.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ut]),E.__webglDepthbuffer[ut]===void 0)E.__webglDepthbuffer[ut]=i.createRenderbuffer(),Mt(E.__webglDepthbuffer[ut],C,!1);else{const yt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,mt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Mt(E.__webglDepthbuffer,C,!1);else{const ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(C,E,Z){const ut=n.get(C);E!==void 0&&Rt(ut.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&bt(C)}function V(C){const E=C.texture,Z=n.get(C),ut=n.get(E);C.addEventListener("dispose",A);const yt=C.textures,mt=C.isWebGLCubeRenderTarget===!0,zt=yt.length>1;if(zt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=E.version,r.memory.textures++),mt){Z.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer[Ut]=[];for(let q=0;q<E.mipmaps.length;q++)Z.__webglFramebuffer[Ut][q]=i.createFramebuffer()}else Z.__webglFramebuffer[Ut]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ut=0;Ut<E.mipmaps.length;Ut++)Z.__webglFramebuffer[Ut]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(zt)for(let Ut=0,q=yt.length;Ut<q;Ut++){const St=n.get(yt[Ut]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&Et(C)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ut=0;Ut<yt.length;Ut++){const q=yt[Ut];Z.__webglColorRenderbuffer[Ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Ut]);const St=s.convert(q.format,q.colorSpace),tt=s.convert(q.type),dt=y(q.internalFormat,St,tt,q.colorSpace,C.isXRRenderTarget===!0),Nt=ot(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,dt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(Z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),st(i.TEXTURE_CUBE_MAP,E);for(let Ut=0;Ut<6;Ut++)if(E.mipmaps&&E.mipmaps.length>0)for(let q=0;q<E.mipmaps.length;q++)Rt(Z.__webglFramebuffer[Ut][q],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,q);else Rt(Z.__webglFramebuffer[Ut],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);p(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let Ut=0,q=yt.length;Ut<q;Ut++){const St=yt[Ut],tt=n.get(St);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),st(i.TEXTURE_2D,St),Rt(Z.__webglFramebuffer,C,St,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,0),p(St)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Ut=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ut=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,ut.__webglTexture),st(Ut,E),E.mipmaps&&E.mipmaps.length>0)for(let q=0;q<E.mipmaps.length;q++)Rt(Z.__webglFramebuffer[q],C,E,i.COLOR_ATTACHMENT0,Ut,q);else Rt(Z.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,Ut,0);p(E)&&m(Ut),e.unbindTexture()}C.depthBuffer&&bt(C)}function B(C){const E=C.textures;for(let Z=0,ut=E.length;Z<ut;Z++){const yt=E[Z];if(p(yt)){const mt=_(C),zt=n.get(yt).__webglTexture;e.bindTexture(mt,zt),m(mt),e.unbindTexture()}}}const K=[],L=[];function pt(C){if(C.samples>0){if(Et(C)===!1){const E=C.textures,Z=C.width,ut=C.height;let yt=i.COLOR_BUFFER_BIT;const mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(C),Ut=E.length>1;if(Ut)for(let q=0;q<E.length;q++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let q=0;q<E.length;q++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),Ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[q]);const St=n.get(E[q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,Z,ut,0,0,Z,ut,yt,i.NEAREST),c===!0&&(K.length=0,L.length=0,K.push(i.COLOR_ATTACHMENT0+q),C.depthBuffer&&C.resolveDepthBuffer===!1&&(K.push(mt),L.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ut)for(let q=0;q<E.length;q++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,zt.__webglColorRenderbuffer[q]);const St=n.get(E[q]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ot(C){return Math.min(o.maxSamples,C.samples)}function Et(C){const E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function O(C){const E=r.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function ht(C,E){const Z=C.colorSpace,ut=C.format,yt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==ms&&Z!==Ti&&(Ee.getTransfer(Z)===Le?(ut!==Cn||yt!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),E}function W(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=k,this.setTexture3D=J,this.setTextureCube=X,this.rebindTextures=Tt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Et}function dv(i,t){function e(n,o=Ti){let s;const r=Ee.getTransfer(o);if(n===di)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return i.BYTE;if(n===Iu)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Ni)return i.HALF_FLOAT;if(n===Nu)return i.ALPHA;if(n===Fu)return i.RGB;if(n===Cn)return i.RGBA;if(n===Ou)return i.LUMINANCE;if(n===zu)return i.LUMINANCE_ALPHA;if(n===ns)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===Bu)return i.RG;if(n===cc)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===Dr||n===Ir||n===Ur||n===Nr)if(r===Le)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Dr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Dr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===g0||n===v0||n===x0||n===_0)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===g0)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===v0)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===x0)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_0)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===M0||n===y0||n===S0)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===M0||n===y0)return r===Le?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===S0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===w0||n===b0||n===E0||n===T0||n===A0||n===C0||n===R0||n===P0||n===L0||n===D0||n===I0||n===U0||n===N0||n===F0)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===w0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===b0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===E0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===T0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===A0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===C0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===R0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===P0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===L0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===D0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===I0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===U0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===N0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===F0)return r===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fr||n===O0||n===z0)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Fr)return r===Le?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===O0)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===z0)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ku||n===B0||n===k0||n===H0)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===B0)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===k0)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===H0)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class pv extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Xn extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mv={type:"move"};class Na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const g of t.hand.values()){const p=e.getJointPose(g,n),m=this._getHandJoint(l,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,v=.005;l.inputState.pinching&&f>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mv)))}return a!==null&&(a.visible=o!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const gv=`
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

}`;class xv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new xn,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fn({vertexShader:gv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _v extends gs{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,v=null;const g=new xv,p=e.getContextAttributes();let m=null,_=null;const y=[],x=[],T=new Ft;let b=null;const A=new An;A.viewport=new Te;const w=new An;w.viewport=new Te;const S=[A,w],M=new pv;let P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let rt=y[R];return rt===void 0&&(rt=new Na,y[R]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(R){let rt=y[R];return rt===void 0&&(rt=new Na,y[R]=rt),rt.getGripSpace()},this.getHand=function(R){let rt=y[R];return rt===void 0&&(rt=new Na,y[R]=rt),rt.getHandSpace()};function U(R){const rt=x.indexOf(R.inputSource);if(rt===-1)return;const Rt=y[rt];Rt!==void 0&&(Rt.update(R.inputSource,R.frame,l||r),Rt.dispatchEvent({type:R.type,data:R.inputSource}))}function F(){o.removeEventListener("select",U),o.removeEventListener("selectstart",U),o.removeEventListener("selectend",U),o.removeEventListener("squeeze",U),o.removeEventListener("squeezestart",U),o.removeEventListener("squeezeend",U),o.removeEventListener("end",F),o.removeEventListener("inputsourceschange",Y);for(let R=0;R<y.length;R++){const rt=x[R];rt!==null&&(x[R]=null,y[R].disconnect(rt))}P=null,N=null,g.reset(),t.setRenderTarget(m),d=null,f=null,h=null,o=null,_=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){s=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){a=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(R){l=R},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return o},this.setSession=async function(R){if(o=R,o!==null){if(m=t.getRenderTarget(),o.addEventListener("select",U),o.addEventListener("selectstart",U),o.addEventListener("selectend",U),o.addEventListener("squeeze",U),o.addEventListener("squeezestart",U),o.addEventListener("squeezeend",U),o.addEventListener("end",F),o.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),o.renderState.layers===void 0){const rt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(o,e,rt),o.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new si(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let rt=null,Rt=null,Mt=null;p.depth&&(Mt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=p.stencil?ls:ns,Rt=p.stencil?cs:Ji);const at={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};h=new XRWebGLBinding(o,e),f=h.createProjectionLayer(at),o.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new si(f.textureWidth,f.textureHeight,{format:Cn,type:di,depthTexture:new pc(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await o.requestReferenceSpace(a),ct.setContext(o),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(R){for(let rt=0;rt<R.removed.length;rt++){const Rt=R.removed[rt],Mt=x.indexOf(Rt);Mt>=0&&(x[Mt]=null,y[Mt].disconnect(Rt))}for(let rt=0;rt<R.added.length;rt++){const Rt=R.added[rt];let Mt=x.indexOf(Rt);if(Mt===-1){for(let bt=0;bt<y.length;bt++)if(bt>=x.length){x.push(Rt),Mt=bt;break}else if(x[bt]===null){x[bt]=Rt,Mt=bt;break}if(Mt===-1)break}const at=y[Mt];at&&at.connect(Rt)}}const k=new z,J=new z;function X(R,rt,Rt){k.setFromMatrixPosition(rt.matrixWorld),J.setFromMatrixPosition(Rt.matrixWorld);const Mt=k.distanceTo(J),at=rt.projectionMatrix.elements,bt=Rt.projectionMatrix.elements,Tt=at[14]/(at[10]-1),V=at[14]/(at[10]+1),B=(at[9]+1)/at[5],K=(at[9]-1)/at[5],L=(at[8]-1)/at[0],pt=(bt[8]+1)/bt[0],ot=Tt*L,Et=Tt*pt,O=Mt/(-L+pt),ht=O*-L;if(rt.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(ht),R.translateZ(O),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),at[10]===-1)R.projectionMatrix.copy(rt.projectionMatrix),R.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const W=Tt+O,C=V+O,E=ot-ht,Z=Et+(Mt-ht),ut=B*V/C*W,yt=K*V/C*W;R.projectionMatrix.makePerspective(E,Z,ut,yt,W,C),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function Q(R,rt){rt===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(rt.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(o===null)return;let rt=R.near,Rt=R.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),M.near=w.near=A.near=rt,M.far=w.far=A.far=Rt,(P!==M.near||N!==M.far)&&(o.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,N=M.far),A.layers.mask=R.layers.mask|2,w.layers.mask=R.layers.mask|4,M.layers.mask=A.layers.mask|w.layers.mask;const Mt=R.parent,at=M.cameras;Q(M,Mt);for(let bt=0;bt<at.length;bt++)Q(at[bt],Mt);at.length===2?X(M,A,w):M.projectionMatrix.copy(A.projectionMatrix),ft(R,M,Mt)};function ft(R,rt,Rt){Rt===null?R.matrix.copy(rt.matrixWorld):(R.matrix.copy(Rt.matrixWorld),R.matrix.invert(),R.matrix.multiply(rt.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(rt.projectionMatrix),R.projectionMatrixInverse.copy(rt.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=us*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(R){c=R,f!==null&&(f.fixedFoveation=R),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=R)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let I=null;function st(R,rt){if(u=rt.getViewerPose(l||r),v=rt,u!==null){const Rt=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Mt=!1;Rt.length!==M.cameras.length&&(M.cameras.length=0,Mt=!0);for(let bt=0;bt<Rt.length;bt++){const Tt=Rt[bt];let V=null;if(d!==null)V=d.getViewport(Tt);else{const K=h.getViewSubImage(f,Tt);V=K.viewport,bt===0&&(t.setRenderTargetTextures(_,K.colorTexture,f.ignoreDepthValues?void 0:K.depthStencilTexture),t.setRenderTarget(_))}let B=S[bt];B===void 0&&(B=new An,B.layers.enable(bt),B.viewport=new Te,S[bt]=B),B.matrix.fromArray(Tt.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(Tt.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(V.x,V.y,V.width,V.height),bt===0&&(M.matrix.copy(B.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Mt===!0&&M.cameras.push(B)}const at=o.enabledFeatures;if(at&&at.includes("depth-sensing")){const bt=h.getDepthInformation(Rt[0]);bt&&bt.isValid&&bt.texture&&g.init(t,bt,o.renderState)}}for(let Rt=0;Rt<y.length;Rt++){const Mt=x[Rt],at=y[Rt];Mt!==null&&at!==void 0&&at.update(Mt,rt,l||r)}I&&I(R,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),v=null}const ct=new Qu;ct.setAnimationLoop(st),this.setAnimationLoop=function(R){I=R},this.dispose=function(){}}}const uo=new cn,Mv=new se;function yv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ku(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function o(p,m,_,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),v(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),g(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===En&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===En&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=t.get(m),y=_.envMap,x=_.envMapRotation;y&&(p.envMap.value=y,uo.copy(x),uo.x*=-1,uo.y*=-1,uo.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),p.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(uo)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){const _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function Sv(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function l(_,y){let x=o[_.id];x===void 0&&(v(_),x=u(_),o[_.id]=x,_.addEventListener("dispose",p));const T=y.program;n.updateUBOMapping(_,T);const b=t.render.frame;s[_.id]!==b&&(f(_),s[_.id]=b)}function u(_){const y=h();_.__bindingPointIndex=y;const x=i.createBuffer(),T=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function h(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=o[_.id],x=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,A=x.length;b<A;b++){const w=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,M=w.length;S<M;S++){const P=w[S];if(d(P,b,S,T)===!0){const N=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let F=0;for(let Y=0;Y<U.length;Y++){const k=U[Y],J=g(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,N+F,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,F),F+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,x,T){const b=_.value,A=y+"_"+x;if(T[A]===void 0)return typeof b=="number"||typeof b=="boolean"?T[A]=b:T[A]=b.clone(),!0;{const w=T[A];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return T[A]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function v(_){const y=_.uniforms;let x=0;const T=16;for(let A=0,w=y.length;A<w;A++){const S=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,P=S.length;M<P;M++){const N=S[M],U=Array.isArray(N.value)?N.value:[N.value];for(let F=0,Y=U.length;F<Y;F++){const k=U[F],J=g(k),X=x%T,Q=X%J.boundary,ft=X+Q;x+=Q,ft!==0&&T-ft<J.storage&&(x+=T-ft),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=J.storage}}}const b=x%T;return b>0&&(x+=T-b),_.__size=x,_.__cache={},this}function g(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){const y=_.target;y.removeEventListener("dispose",p);const x=r.indexOf(y.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(o[y.id]),delete o[y.id],delete s[y.id]}function m(){for(const _ in o)i.deleteBuffer(o[_]);r=[],o={},s={}}return{bind:c,update:l,dispose:m}}class wv{constructor(t={}){const{canvas:e=ad(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const v=new Uint32Array(4),g=new Int32Array(4);let p=null,m=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Di,this.toneMappingExposure=1;const x=this;let T=!1,b=0,A=0,w=null,S=-1,M=null;const P=new Te,N=new Te;let U=null;const F=new Kt(0);let Y=0,k=e.width,J=e.height,X=1,Q=null,ft=null;const I=new Te(0,0,k,J),st=new Te(0,0,k,J);let ct=!1;const R=new fc;let rt=!1,Rt=!1;const Mt=new se,at=new se,bt=new z,Tt=new Te,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let B=!1;function K(){return w===null?X:1}let L=n;function pt(D,et){return e.getContext(D,et)}try{const D={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nc}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),L===null){const et="webgl2";if(L=pt(et,D),L===null)throw pt(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ot,Et,O,ht,W,C,E,Z,ut,yt,mt,zt,Ut,q,St,tt,dt,Nt,xt,G,Gt,Ht,te,H;function It(){ot=new C1(L),ot.init(),Ht=new dv(L,ot),Et=new S1(L,ot,t,Ht),O=new uv(L,ot),Et.reverseDepthBuffer&&f&&O.buffers.depth.setReversed(!0),ht=new L1(L),W=new Zg,C=new fv(L,ot,O,W,Et,Ht,ht),E=new b1(x),Z=new A1(x),ut=new zd(L),te=new M1(L,ut),yt=new R1(L,ut,ht,te),mt=new I1(L,yt,ut,ht),xt=new D1(L,Et,C),tt=new w1(W),zt=new $g(x,E,Z,ot,Et,te,tt),Ut=new yv(x,W),q=new jg,St=new iv(ot),Nt=new _1(x,E,Z,O,mt,d,c),dt=new cv(x,mt,Et),H=new Sv(L,ht,Et,O),G=new y1(L,ot,ht),Gt=new P1(L,ot,ht),ht.programs=zt.programs,x.capabilities=Et,x.extensions=ot,x.properties=W,x.renderLists=q,x.shadowMap=dt,x.state=O,x.info=ht}It();const lt=new _v(x,L);this.xr=lt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const D=ot.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=ot.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(D){D!==void 0&&(X=D,this.setSize(k,J,!1))},this.getSize=function(D){return D.set(k,J)},this.setSize=function(D,et,gt=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=D,J=et,e.width=Math.floor(D*X),e.height=Math.floor(et*X),gt===!0&&(e.style.width=D+"px",e.style.height=et+"px"),this.setViewport(0,0,D,et)},this.getDrawingBufferSize=function(D){return D.set(k*X,J*X).floor()},this.setDrawingBufferSize=function(D,et,gt){k=D,J=et,X=gt,e.width=Math.floor(D*gt),e.height=Math.floor(et*gt),this.setViewport(0,0,D,et)},this.getCurrentViewport=function(D){return D.copy(P)},this.getViewport=function(D){return D.copy(I)},this.setViewport=function(D,et,gt,vt){D.isVector4?I.set(D.x,D.y,D.z,D.w):I.set(D,et,gt,vt),O.viewport(P.copy(I).multiplyScalar(X).round())},this.getScissor=function(D){return D.copy(st)},this.setScissor=function(D,et,gt,vt){D.isVector4?st.set(D.x,D.y,D.z,D.w):st.set(D,et,gt,vt),O.scissor(N.copy(st).multiplyScalar(X).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(D){O.setScissorTest(ct=D)},this.setOpaqueSort=function(D){Q=D},this.setTransparentSort=function(D){ft=D},this.getClearColor=function(D){return D.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(D=!0,et=!0,gt=!0){let vt=0;if(D){let it=!1;if(w!==null){const Bt=w.texture.format;it=Bt===lc||Bt===cc||Bt===ac}if(it){const Bt=w.texture.type,Vt=Bt===di||Bt===Ji||Bt===qs||Bt===cs||Bt===oc||Bt===sc,Zt=Nt.getClearColor(),qt=Nt.getClearAlpha(),ee=Zt.r,j=Zt.g,$=Zt.b;Vt?(v[0]=ee,v[1]=j,v[2]=$,v[3]=qt,L.clearBufferuiv(L.COLOR,0,v)):(g[0]=ee,g[1]=j,g[2]=$,g[3]=qt,L.clearBufferiv(L.COLOR,0,g))}else vt|=L.COLOR_BUFFER_BIT}et&&(vt|=L.DEPTH_BUFFER_BIT),gt&&(vt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(vt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),q.dispose(),St.dispose(),W.dispose(),E.dispose(),Z.dispose(),mt.dispose(),te.dispose(),H.dispose(),zt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",_n),lt.removeEventListener("sessionend",no),un.stop()};function wt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const D=ht.autoReset,et=dt.enabled,gt=dt.autoUpdate,vt=dt.needsUpdate,it=dt.type;It(),ht.autoReset=D,dt.enabled=et,dt.autoUpdate=gt,dt.needsUpdate=vt,dt.type=it}function Pt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function kt(D){const et=D.target;et.removeEventListener("dispose",kt),ge(et)}function ge(D){Fe(D),W.remove(D)}function Fe(D){const et=W.get(D).programs;et!==void 0&&(et.forEach(function(gt){zt.releaseProgram(gt)}),D.isShaderMaterial&&zt.releaseShaderCache(D))}this.renderBufferDirect=function(D,et,gt,vt,it,Bt){et===null&&(et=V);const Vt=it.isMesh&&it.matrixWorld.determinant()<0,Zt=Bi(D,et,gt,vt,it);O.setMaterial(vt,Vt);let qt=gt.index,ee=1;if(vt.wireframe===!0){if(qt=yt.getWireframeAttribute(gt),qt===void 0)return;ee=2}const j=gt.drawRange,$=gt.attributes.position;let nt=j.start*ee,Ct=(j.start+j.count)*ee;Bt!==null&&(nt=Math.max(nt,Bt.start*ee),Ct=Math.min(Ct,(Bt.start+Bt.count)*ee)),qt!==null?(nt=Math.max(nt,0),Ct=Math.min(Ct,qt.count)):$!=null&&(nt=Math.max(nt,0),Ct=Math.min(Ct,$.count));const Ot=Ct-nt;if(Ot<0||Ot===1/0)return;te.setup(it,vt,Zt,gt,qt);let Jt,Qt=G;if(qt!==null&&(Jt=ut.get(qt),Qt=Gt,Qt.setIndex(Jt)),it.isMesh)vt.wireframe===!0?(O.setLineWidth(vt.wireframeLinewidth*K()),Qt.setMode(L.LINES)):Qt.setMode(L.TRIANGLES);else if(it.isLine){let Xt=vt.linewidth;Xt===void 0&&(Xt=1),O.setLineWidth(Xt*K()),it.isLineSegments?Qt.setMode(L.LINES):it.isLineLoop?Qt.setMode(L.LINE_LOOP):Qt.setMode(L.LINE_STRIP)}else it.isPoints?Qt.setMode(L.POINTS):it.isSprite&&Qt.setMode(L.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)Qt.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Qt.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{const Xt=it._multiDrawStarts,Ue=it._multiDrawCounts,_e=it._multiDrawCount,dn=qt?ut.get(qt).bytesPerElement:1,gi=W.get(vt).currentProgram.getUniforms();for(let on=0;on<_e;on++)gi.setValue(L,"_gl_DrawID",on),Qt.render(Xt[on]/dn,Ue[on])}else if(it.isInstancedMesh)Qt.renderInstances(nt,Ot,it.count);else if(gt.isInstancedBufferGeometry){const Xt=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,Ue=Math.min(gt.instanceCount,Xt);Qt.renderInstances(nt,Ot,Ue)}else Qt.render(nt,Ot)};function ve(D,et,gt){D.transparent===!0&&D.side===Ye&&D.forceSinglePass===!1?(D.side=En,D.needsUpdate=!0,$n(D,et,gt),D.side=ji,D.needsUpdate=!0,$n(D,et,gt),D.side=Ye):$n(D,et,gt)}this.compile=function(D,et,gt=null){gt===null&&(gt=D),m=St.get(gt),m.init(et),y.push(m),gt.traverseVisible(function(it){it.isLight&&it.layers.test(et.layers)&&(m.pushLight(it),it.castShadow&&m.pushShadow(it))}),D!==gt&&D.traverseVisible(function(it){it.isLight&&it.layers.test(et.layers)&&(m.pushLight(it),it.castShadow&&m.pushShadow(it))}),m.setupLights();const vt=new Set;return D.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;const Bt=it.material;if(Bt)if(Array.isArray(Bt))for(let Vt=0;Vt<Bt.length;Vt++){const Zt=Bt[Vt];ve(Zt,gt,it),vt.add(Zt)}else ve(Bt,gt,it),vt.add(Bt)}),y.pop(),m=null,vt},this.compileAsync=function(D,et,gt=null){const vt=this.compile(D,et,gt);return new Promise(it=>{function Bt(){if(vt.forEach(function(Vt){W.get(Vt).currentProgram.isReady()&&vt.delete(Vt)}),vt.size===0){it(D);return}setTimeout(Bt,10)}ot.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Oe=null;function Ln(D){Oe&&Oe(D)}function _n(){un.stop()}function no(){un.start()}const un=new Qu;un.setAnimationLoop(Ln),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(D){Oe=D,lt.setAnimationLoop(D),D===null?un.stop():un.start()},lt.addEventListener("sessionstart",_n),lt.addEventListener("sessionend",no),this.render=function(D,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(et),et=lt.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,et,w),m=St.get(D,y.length),m.init(et),y.push(m),at.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),R.setFromProjectionMatrix(at),Rt=this.localClippingEnabled,rt=tt.init(this.clippingPlanes,Rt),p=q.get(D,_.length),p.init(),_.push(p),lt.enabled===!0&&lt.isPresenting===!0){const Bt=x.xr.getDepthSensingMesh();Bt!==null&&Dn(Bt,et,-1/0,x.sortObjects)}Dn(D,et,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Q,ft),B=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,B&&Nt.addToRenderList(p,D),this.info.render.frame++,rt===!0&&tt.beginShadows();const gt=m.state.shadowsArray;dt.render(gt,D,et),rt===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const vt=p.opaque,it=p.transmissive;if(m.setupLights(),et.isArrayCamera){const Bt=et.cameras;if(it.length>0)for(let Vt=0,Zt=Bt.length;Vt<Zt;Vt++){const qt=Bt[Vt];oo(vt,it,D,qt)}B&&Nt.render(D);for(let Vt=0,Zt=Bt.length;Vt<Zt;Vt++){const qt=Bt[Vt];io(p,D,qt,qt.viewport)}}else it.length>0&&oo(vt,it,D,et),B&&Nt.render(D),io(p,D,et);w!==null&&(C.updateMultisampleRenderTarget(w),C.updateRenderTargetMipmap(w)),D.isScene===!0&&D.onAfterRender(x,D,et),te.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],rt===!0&&tt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function Dn(D,et,gt,vt){if(D.visible===!1)return;if(D.layers.test(et.layers)){if(D.isGroup)gt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(et);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||R.intersectsSprite(D)){vt&&Tt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(at);const Vt=mt.update(D),Zt=D.material;Zt.visible&&p.push(D,Vt,Zt,gt,Tt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||R.intersectsObject(D))){const Vt=mt.update(D),Zt=D.material;if(vt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Tt.copy(D.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Tt.copy(Vt.boundingSphere.center)),Tt.applyMatrix4(D.matrixWorld).applyMatrix4(at)),Array.isArray(Zt)){const qt=Vt.groups;for(let ee=0,j=qt.length;ee<j;ee++){const $=qt[ee],nt=Zt[$.materialIndex];nt&&nt.visible&&p.push(D,Vt,nt,gt,Tt.z,$)}}else Zt.visible&&p.push(D,Vt,Zt,gt,Tt.z,null)}}const Bt=D.children;for(let Vt=0,Zt=Bt.length;Vt<Zt;Vt++)Dn(Bt[Vt],et,gt,vt)}function io(D,et,gt,vt){const it=D.opaque,Bt=D.transmissive,Vt=D.transparent;m.setupLightsView(gt),rt===!0&&tt.setGlobalState(x.clippingPlanes,gt),vt&&O.viewport(P.copy(vt)),it.length>0&&Yn(it,et,gt),Bt.length>0&&Yn(Bt,et,gt),Vt.length>0&&Yn(Vt,et,gt),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function oo(D,et,gt,vt){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[vt.id]===void 0&&(m.state.transmissionRenderTarget[vt.id]=new si(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Ni:di,minFilter:hi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const Bt=m.state.transmissionRenderTarget[vt.id],Vt=vt.viewport||P;Bt.setSize(Vt.z,Vt.w);const Zt=x.getRenderTarget();x.setRenderTarget(Bt),x.getClearColor(F),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),B&&Nt.render(gt);const qt=x.toneMapping;x.toneMapping=Di;const ee=vt.viewport;if(vt.viewport!==void 0&&(vt.viewport=void 0),m.setupLightsView(vt),rt===!0&&tt.setGlobalState(x.clippingPlanes,vt),Yn(D,gt,vt),C.updateMultisampleRenderTarget(Bt),C.updateRenderTargetMipmap(Bt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let j=!1;for(let $=0,nt=et.length;$<nt;$++){const Ct=et[$],Ot=Ct.object,Jt=Ct.geometry,Qt=Ct.material,Xt=Ct.group;if(Qt.side===Ye&&Ot.layers.test(vt.layers)){const Ue=Qt.side;Qt.side=En,Qt.needsUpdate=!0,Hn(Ot,gt,vt,Jt,Qt,Xt),Qt.side=Ue,Qt.needsUpdate=!0,j=!0}}j===!0&&(C.updateMultisampleRenderTarget(Bt),C.updateRenderTargetMipmap(Bt))}x.setRenderTarget(Zt),x.setClearColor(F,Y),ee!==void 0&&(vt.viewport=ee),x.toneMapping=qt}function Yn(D,et,gt){const vt=et.isScene===!0?et.overrideMaterial:null;for(let it=0,Bt=D.length;it<Bt;it++){const Vt=D[it],Zt=Vt.object,qt=Vt.geometry,ee=vt===null?Vt.material:vt,j=Vt.group;Zt.layers.test(gt.layers)&&Hn(Zt,et,gt,qt,ee,j)}}function Hn(D,et,gt,vt,it,Bt){D.onBeforeRender(x,et,gt,vt,it,Bt),D.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),it.onBeforeRender(x,et,gt,vt,D,Bt),it.transparent===!0&&it.side===Ye&&it.forceSinglePass===!1?(it.side=En,it.needsUpdate=!0,x.renderBufferDirect(gt,et,vt,it,D,Bt),it.side=ji,it.needsUpdate=!0,x.renderBufferDirect(gt,et,vt,it,D,Bt),it.side=Ye):x.renderBufferDirect(gt,et,vt,it,D,Bt),D.onAfterRender(x,et,gt,vt,it,Bt)}function $n(D,et,gt){et.isScene!==!0&&(et=V);const vt=W.get(D),it=m.state.lights,Bt=m.state.shadowsArray,Vt=it.state.version,Zt=zt.getParameters(D,it.state,Bt,et,gt),qt=zt.getProgramCacheKey(Zt);let ee=vt.programs;vt.environment=D.isMeshStandardMaterial?et.environment:null,vt.fog=et.fog,vt.envMap=(D.isMeshStandardMaterial?Z:E).get(D.envMap||vt.environment),vt.envMapRotation=vt.environment!==null&&D.envMap===null?et.environmentRotation:D.envMapRotation,ee===void 0&&(D.addEventListener("dispose",kt),ee=new Map,vt.programs=ee);let j=ee.get(qt);if(j!==void 0){if(vt.currentProgram===j&&vt.lightsStateVersion===Vt)return ai(D,Zt),j}else Zt.uniforms=zt.getUniforms(D),D.onBeforeCompile(Zt,x),j=zt.acquireProgram(Zt,qt),ee.set(qt,j),vt.uniforms=Zt.uniforms;const $=vt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&($.clippingPlanes=tt.uniform),ai(D,Zt),vt.needsLights=ys(D),vt.lightsStateVersion=Vt,vt.needsLights&&($.ambientLightColor.value=it.state.ambient,$.lightProbe.value=it.state.probe,$.directionalLights.value=it.state.directional,$.directionalLightShadows.value=it.state.directionalShadow,$.spotLights.value=it.state.spot,$.spotLightShadows.value=it.state.spotShadow,$.rectAreaLights.value=it.state.rectArea,$.ltc_1.value=it.state.rectAreaLTC1,$.ltc_2.value=it.state.rectAreaLTC2,$.pointLights.value=it.state.point,$.pointLightShadows.value=it.state.pointShadow,$.hemisphereLights.value=it.state.hemi,$.directionalShadowMap.value=it.state.directionalShadowMap,$.directionalShadowMatrix.value=it.state.directionalShadowMatrix,$.spotShadowMap.value=it.state.spotShadowMap,$.spotLightMatrix.value=it.state.spotLightMatrix,$.spotLightMap.value=it.state.spotLightMap,$.pointShadowMap.value=it.state.pointShadowMap,$.pointShadowMatrix.value=it.state.pointShadowMatrix),vt.currentProgram=j,vt.uniformsList=null,j}function Zn(D){if(D.uniformsList===null){const et=D.currentProgram.getUniforms();D.uniformsList=Or.seqWithValue(et.seq,D.uniforms)}return D.uniformsList}function ai(D,et){const gt=W.get(D);gt.outputColorSpace=et.outputColorSpace,gt.batching=et.batching,gt.batchingColor=et.batchingColor,gt.instancing=et.instancing,gt.instancingColor=et.instancingColor,gt.instancingMorph=et.instancingMorph,gt.skinning=et.skinning,gt.morphTargets=et.morphTargets,gt.morphNormals=et.morphNormals,gt.morphColors=et.morphColors,gt.morphTargetsCount=et.morphTargetsCount,gt.numClippingPlanes=et.numClippingPlanes,gt.numIntersection=et.numClipIntersection,gt.vertexAlphas=et.vertexAlphas,gt.vertexTangents=et.vertexTangents,gt.toneMapping=et.toneMapping}function Bi(D,et,gt,vt,it){et.isScene!==!0&&(et=V),C.resetTextureUnits();const Bt=et.fog,Vt=vt.isMeshStandardMaterial?et.environment:null,Zt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ms,qt=(vt.isMeshStandardMaterial?Z:E).get(vt.envMap||Vt),ee=vt.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,j=!!gt.attributes.tangent&&(!!vt.normalMap||vt.anisotropy>0),$=!!gt.morphAttributes.position,nt=!!gt.morphAttributes.normal,Ct=!!gt.morphAttributes.color;let Ot=Di;vt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ot=x.toneMapping);const Jt=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Qt=Jt!==void 0?Jt.length:0,Xt=W.get(vt),Ue=m.state.lights;if(rt===!0&&(Rt===!0||D!==M)){const hn=D===M&&vt.id===S;tt.setState(vt,D,hn)}let _e=!1;vt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Ue.state.version||Xt.outputColorSpace!==Zt||it.isBatchedMesh&&Xt.batching===!1||!it.isBatchedMesh&&Xt.batching===!0||it.isBatchedMesh&&Xt.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&Xt.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&Xt.instancing===!1||!it.isInstancedMesh&&Xt.instancing===!0||it.isSkinnedMesh&&Xt.skinning===!1||!it.isSkinnedMesh&&Xt.skinning===!0||it.isInstancedMesh&&Xt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Xt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Xt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Xt.instancingMorph===!1&&it.morphTexture!==null||Xt.envMap!==qt||vt.fog===!0&&Xt.fog!==Bt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==tt.numPlanes||Xt.numIntersection!==tt.numIntersection)||Xt.vertexAlphas!==ee||Xt.vertexTangents!==j||Xt.morphTargets!==$||Xt.morphNormals!==nt||Xt.morphColors!==Ct||Xt.toneMapping!==Ot||Xt.morphTargetsCount!==Qt)&&(_e=!0):(_e=!0,Xt.__version=vt.version);let dn=Xt.currentProgram;_e===!0&&(dn=$n(vt,et,it));let gi=!1,on=!1,ki=!1;const de=dn.getUniforms(),Ze=Xt.uniforms;if(O.useProgram(dn.program)&&(gi=!0,on=!0,ki=!0),vt.id!==S&&(S=vt.id,on=!0),gi||M!==D){O.buffers.depth.getReversed()?(Mt.copy(D.projectionMatrix),ld(Mt),ud(Mt),de.setValue(L,"projectionMatrix",Mt)):de.setValue(L,"projectionMatrix",D.projectionMatrix),de.setValue(L,"viewMatrix",D.matrixWorldInverse);const In=de.map.cameraPosition;In!==void 0&&In.setValue(L,bt.setFromMatrixPosition(D.matrixWorld)),Et.logarithmicDepthBuffer&&de.setValue(L,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(vt.isMeshPhongMaterial||vt.isMeshToonMaterial||vt.isMeshLambertMaterial||vt.isMeshBasicMaterial||vt.isMeshStandardMaterial||vt.isShaderMaterial)&&de.setValue(L,"isOrthographic",D.isOrthographicCamera===!0),M!==D&&(M=D,on=!0,ki=!0)}if(it.isSkinnedMesh){de.setOptional(L,it,"bindMatrix"),de.setOptional(L,it,"bindMatrixInverse");const hn=it.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),de.setValue(L,"boneTexture",hn.boneTexture,C))}it.isBatchedMesh&&(de.setOptional(L,it,"batchingTexture"),de.setValue(L,"batchingTexture",it._matricesTexture,C),de.setOptional(L,it,"batchingIdTexture"),de.setValue(L,"batchingIdTexture",it._indirectTexture,C),de.setOptional(L,it,"batchingColorTexture"),it._colorsTexture!==null&&de.setValue(L,"batchingColorTexture",it._colorsTexture,C));const Mn=gt.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&xt.update(it,gt,dn),(on||Xt.receiveShadow!==it.receiveShadow)&&(Xt.receiveShadow=it.receiveShadow,de.setValue(L,"receiveShadow",it.receiveShadow)),vt.isMeshGouraudMaterial&&vt.envMap!==null&&(Ze.envMap.value=qt,Ze.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),vt.isMeshStandardMaterial&&vt.envMap===null&&et.environment!==null&&(Ze.envMapIntensity.value=et.environmentIntensity),on&&(de.setValue(L,"toneMappingExposure",x.toneMappingExposure),Xt.needsLights&&Ao(Ze,ki),Bt&&vt.fog===!0&&Ut.refreshFogUniforms(Ze,Bt),Ut.refreshMaterialUniforms(Ze,vt,X,J,m.state.transmissionRenderTarget[D.id]),Or.upload(L,Zn(Xt),Ze,C)),vt.isShaderMaterial&&vt.uniformsNeedUpdate===!0&&(Or.upload(L,Zn(Xt),Ze,C),vt.uniformsNeedUpdate=!1),vt.isSpriteMaterial&&de.setValue(L,"center",it.center),de.setValue(L,"modelViewMatrix",it.modelViewMatrix),de.setValue(L,"normalMatrix",it.normalMatrix),de.setValue(L,"modelMatrix",it.matrixWorld),vt.isShaderMaterial||vt.isRawShaderMaterial){const hn=vt.uniformsGroups;for(let In=0,Hi=hn.length;In<Hi;In++){const Rc=hn[In];H.update(Rc,dn),H.bind(Rc,dn)}}return dn}function Ao(D,et){D.ambientLightColor.needsUpdate=et,D.lightProbe.needsUpdate=et,D.directionalLights.needsUpdate=et,D.directionalLightShadows.needsUpdate=et,D.pointLights.needsUpdate=et,D.pointLightShadows.needsUpdate=et,D.spotLights.needsUpdate=et,D.spotLightShadows.needsUpdate=et,D.rectAreaLights.needsUpdate=et,D.hemisphereLights.needsUpdate=et}function ys(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(D,et,gt){W.get(D.texture).__webglTexture=et,W.get(D.depthTexture).__webglTexture=gt;const vt=W.get(D);vt.__hasExternalTextures=!0,vt.__autoAllocateDepthBuffer=gt===void 0,vt.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),vt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,et){const gt=W.get(D);gt.__webglFramebuffer=et,gt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(D,et=0,gt=0){w=D,b=et,A=gt;let vt=!0,it=null,Bt=!1,Vt=!1;if(D){const qt=W.get(D);if(qt.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(L.FRAMEBUFFER,null),vt=!1;else if(qt.__webglFramebuffer===void 0)C.setupRenderTarget(D);else if(qt.__hasExternalTextures)C.rebindTextures(D,W.get(D.texture).__webglTexture,W.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const $=D.depthTexture;if(qt.__boundDepthTexture!==$){if($!==null&&W.has($)&&(D.width!==$.image.width||D.height!==$.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(D)}}const ee=D.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Vt=!0);const j=W.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(j[et])?it=j[et][gt]:it=j[et],Bt=!0):D.samples>0&&C.useMultisampledRTT(D)===!1?it=W.get(D).__webglMultisampledFramebuffer:Array.isArray(j)?it=j[gt]:it=j,P.copy(D.viewport),N.copy(D.scissor),U=D.scissorTest}else P.copy(I).multiplyScalar(X).floor(),N.copy(st).multiplyScalar(X).floor(),U=ct;if(O.bindFramebuffer(L.FRAMEBUFFER,it)&&vt&&O.drawBuffers(D,it),O.viewport(P),O.scissor(N),O.setScissorTest(U),Bt){const qt=W.get(D.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+et,qt.__webglTexture,gt)}else if(Vt){const qt=W.get(D.texture),ee=et||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.__webglTexture,gt||0,ee)}S=-1},this.readRenderTargetPixels=function(D,et,gt,vt,it,Bt,Vt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=W.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Vt!==void 0&&(Zt=Zt[Vt]),Zt){O.bindFramebuffer(L.FRAMEBUFFER,Zt);try{const qt=D.texture,ee=qt.format,j=qt.type;if(!Et.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(j)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=D.width-vt&&gt>=0&&gt<=D.height-it&&L.readPixels(et,gt,vt,it,Ht.convert(ee),Ht.convert(j),Bt)}finally{const qt=w!==null?W.get(w).__webglFramebuffer:null;O.bindFramebuffer(L.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(D,et,gt,vt,it,Bt,Vt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=W.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Vt!==void 0&&(Zt=Zt[Vt]),Zt){const qt=D.texture,ee=qt.format,j=qt.type;if(!Et.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(j))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(et>=0&&et<=D.width-vt&&gt>=0&&gt<=D.height-it){O.bindFramebuffer(L.FRAMEBUFFER,Zt);const $=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,$),L.bufferData(L.PIXEL_PACK_BUFFER,Bt.byteLength,L.STREAM_READ),L.readPixels(et,gt,vt,it,Ht.convert(ee),Ht.convert(j),0);const nt=w!==null?W.get(w).__webglFramebuffer:null;O.bindFramebuffer(L.FRAMEBUFFER,nt);const Ct=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await cd(L,Ct,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,$),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Bt),L.deleteBuffer($),L.deleteSync(Ct),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,et=null,gt=0){D.isTexture!==!0&&(Us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),et=arguments[0]||null,D=arguments[1]);const vt=Math.pow(2,-gt),it=Math.floor(D.image.width*vt),Bt=Math.floor(D.image.height*vt),Vt=et!==null?et.x:0,Zt=et!==null?et.y:0;C.setTexture2D(D,0),L.copyTexSubImage2D(L.TEXTURE_2D,gt,0,0,Vt,Zt,it,Bt),O.unbindTexture()},this.copyTextureToTexture=function(D,et,gt=null,vt=null,it=0){D.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture function signature has changed."),vt=arguments[0]||null,D=arguments[1],et=arguments[2],it=arguments[3]||0,gt=null);let Bt,Vt,Zt,qt,ee,j,$,nt,Ct;const Ot=D.isCompressedTexture?D.mipmaps[it]:D.image;gt!==null?(Bt=gt.max.x-gt.min.x,Vt=gt.max.y-gt.min.y,Zt=gt.isBox3?gt.max.z-gt.min.z:1,qt=gt.min.x,ee=gt.min.y,j=gt.isBox3?gt.min.z:0):(Bt=Ot.width,Vt=Ot.height,Zt=Ot.depth||1,qt=0,ee=0,j=0),vt!==null?($=vt.x,nt=vt.y,Ct=vt.z):($=0,nt=0,Ct=0);const Jt=Ht.convert(et.format),Qt=Ht.convert(et.type);let Xt;et.isData3DTexture?(C.setTexture3D(et,0),Xt=L.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(C.setTexture2DArray(et,0),Xt=L.TEXTURE_2D_ARRAY):(C.setTexture2D(et,0),Xt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,et.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,et.unpackAlignment);const Ue=L.getParameter(L.UNPACK_ROW_LENGTH),_e=L.getParameter(L.UNPACK_IMAGE_HEIGHT),dn=L.getParameter(L.UNPACK_SKIP_PIXELS),gi=L.getParameter(L.UNPACK_SKIP_ROWS),on=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ot.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ot.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qt),L.pixelStorei(L.UNPACK_SKIP_ROWS,ee),L.pixelStorei(L.UNPACK_SKIP_IMAGES,j);const ki=D.isDataArrayTexture||D.isData3DTexture,de=et.isDataArrayTexture||et.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const Ze=W.get(D),Mn=W.get(et),hn=W.get(Ze.__renderTarget),In=W.get(Mn.__renderTarget);O.bindFramebuffer(L.READ_FRAMEBUFFER,hn.__webglFramebuffer),O.bindFramebuffer(L.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let Hi=0;Hi<Zt;Hi++)ki&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,W.get(D).__webglTexture,it,j+Hi),D.isDepthTexture?(de&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,W.get(et).__webglTexture,it,Ct+Hi),L.blitFramebuffer(qt,ee,Bt,Vt,$,nt,Bt,Vt,L.DEPTH_BUFFER_BIT,L.NEAREST)):de?L.copyTexSubImage3D(Xt,it,$,nt,Ct+Hi,qt,ee,Bt,Vt):L.copyTexSubImage2D(Xt,it,$,nt,Ct+Hi,qt,ee,Bt,Vt);O.bindFramebuffer(L.READ_FRAMEBUFFER,null),O.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else de?D.isDataTexture||D.isData3DTexture?L.texSubImage3D(Xt,it,$,nt,Ct,Bt,Vt,Zt,Jt,Qt,Ot.data):et.isCompressedArrayTexture?L.compressedTexSubImage3D(Xt,it,$,nt,Ct,Bt,Vt,Zt,Jt,Ot.data):L.texSubImage3D(Xt,it,$,nt,Ct,Bt,Vt,Zt,Jt,Qt,Ot):D.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,it,$,nt,Bt,Vt,Jt,Qt,Ot.data):D.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,it,$,nt,Ot.width,Ot.height,Jt,Ot.data):L.texSubImage2D(L.TEXTURE_2D,it,$,nt,Bt,Vt,Jt,Qt,Ot);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ue),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_e),L.pixelStorei(L.UNPACK_SKIP_PIXELS,dn),L.pixelStorei(L.UNPACK_SKIP_ROWS,gi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,on),it===0&&et.generateMipmaps&&L.generateMipmap(Xt),O.unbindTexture()},this.copyTextureToTexture3D=function(D,et,gt=null,vt=null,it=0){return D.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),gt=arguments[0]||null,vt=arguments[1]||null,D=arguments[2],et=arguments[3],it=arguments[4]||0),Us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,et,gt,vt,it)},this.initRenderTarget=function(D){W.get(D).__webglFramebuffer===void 0&&C.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?C.setTextureCube(D,0):D.isData3DTexture?C.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?C.setTexture2DArray(D,0):C.setTexture2D(D,0),O.unbindTexture()},this.resetState=function(){b=0,A=0,w=null,O.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}class mc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new mc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qr extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Rl=new z,Pl=new Te,Ll=new Te,bv=new z,Dl=new se,wr=new z,Fa=new zi,Il=new se,Oa=new hc;class Ev extends De{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ic,this.bindMatrix=new se,this.bindMatrixInverse=new se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new to),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,wr),this.boundingBox.expandByPoint(wr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,wr),this.boundingSphere.expandByPoint(wr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,o=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(o),t.ray.intersectsSphere(Fa)!==!1&&(Il.copy(o).invert(),Oa.copy(t.ray).applyMatrix4(Il),!(this.boundingBox!==null&&Oa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Oa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Te,e=this.geometry.attributes.skinWeight;for(let n=0,o=e.count;n<o;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ic?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Df?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,o=this.geometry;Pl.fromBufferAttribute(o.attributes.skinIndex,t),Ll.fromBufferAttribute(o.attributes.skinWeight,t),Rl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const r=Ll.getComponent(s);if(r!==0){const a=Pl.getComponent(s);Dl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(bv.copy(Rl).applyMatrix4(Dl),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class oh extends Ie{constructor(){super(),this.isBone=!0,this.type="Bone"}}class fs extends xn{constructor(t=null,e=1,n=1,o,s,r,a,c,l=On,u=On,h,f){super(null,r,a,c,l,u,o,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ul=new se,Tv=new se;class gc{constructor(t=[],e=[]){this.uuid=Qi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,o=this.bones.length;n<o;n++)this.boneInverses.push(new se)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new se;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,o=this.boneTexture;for(let s=0,r=t.length;s<r;s++){const a=t[s]?t[s].matrixWorld:Tv;Ul.multiplyMatrices(a,e[s]),Ul.toArray(n,s*16)}o!==null&&(o.needsUpdate=!0)}clone(){return new gc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new fs(e,t,t,Cn,oi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const o=this.bones[e];if(o.name===t)return o}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,o=t.bones.length;n<o;n++){const s=t.bones[n];let r=e[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new oh),this.bones.push(r),this.boneInverses.push(new se().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let o=0,s=e.length;o<s;o++){const r=e[o];t.bones.push(r.uuid);const a=n[o];t.boneInverses.push(a.toArray())}return t}}class Gr extends ue{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Go=new se,Nl=new se,br=[],Fl=new to,Av=new se,Ts=new De,As=new zi;class Ci extends De{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,Av)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new to),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Go),Fl.copy(t.boundingBox).applyMatrix4(Go),this.boundingBox.union(Fl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Go),As.copy(t.boundingSphere).applyMatrix4(Go),this.boundingSphere.union(As)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(n),t.ray.intersectsSphere(As)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,Go),Nl.multiplyMatrices(n,Go),Ts.matrixWorld=Nl,Ts.raycast(t,br);for(let r=0,a=br.length;r<a;r++){const c=br[r];c.instanceId=s,c.object=this,e.push(c)}br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(o*this.count),o,this.count,rc,oi));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=o*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Cv extends vs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ol=new se,V0=new hc,Er=new zi,Tr=new z;class za extends Ie{constructor(t=new Re,e=new Cv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(o),Er.radius+=s,t.ray.intersectsSphere(Er)===!1)return;Ol.copy(o).invert(),V0.copy(t.ray).applyMatrix4(Ol);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let v=f,g=d;v<g;v++){const p=l.getX(v);Tr.fromBufferAttribute(h,p),zl(Tr,p,c,o,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let v=f,g=d;v<g;v++)Tr.fromBufferAttribute(h,v),zl(Tr,v,c,o,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function zl(i,t,e,n,o,s,r){const a=V0.distanceSqToPoint(i);if(a<e){const c=new z;V0.closestPointToPoint(i,c),c.applyMatrix4(n);const l=o.ray.origin.distanceTo(c);if(l<o.near||l>o.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class sh extends xn{constructor(t,e,n,o,s,r,a,c,l){super(t,e,n,o,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(o=Math.floor(a+(c-a)/2),l=n[o]-r,l<0)a=o+1;else if(l>0)c=o-1;else{c=o;break}if(o=c,n[o]===r)return o/(s-1);const u=n[o],f=n[o+1]-u,d=(r-u)/f;return(o+d)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),c=e||(r.isVector2?new Ft:new z);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new z,o=[],s=[],r=[],a=new z,c=new se;for(let d=0;d<=t;d++){const v=d/t;o[d]=this.getTangentAt(v,new z)}s[0]=new z,r[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(o[0].x),h=Math.abs(o[0].y),f=Math.abs(o[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(o[d-1],o[d]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Qe(o[d-1].dot(o[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,v))}r[d].crossVectors(o[d],s[d])}if(e===!0){let d=Math.acos(Qe(s[0].dot(s[t]),-1,1));d/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let v=1;v<=t;v++)s[v].applyMatrix4(c.makeRotationAxis(o[v],d*v)),r[v].crossVectors(o[v],s[v])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vc extends mi{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Rv extends vc{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function xc(){let i=0,t=0,e=0,n=0;function o(s,r,a,c){i=s,t=a,e=-3*s+3*r-2*a-c,n=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){o(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,u,h){let f=(r-s)/l-(a-s)/(l+u)+(a-r)/u,d=(a-r)/u-(c-r)/(u+h)+(c-a)/h;f*=u,d*=u,o(r,a,f,d)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const Ar=new z,Ba=new xc,ka=new xc,Ha=new xc;class Pv extends mi{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new z){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=o[(a-1)%s]:(Ar.subVectors(o[0],o[1]).add(o[0]),l=Ar);const h=o[a%s],f=o[(a+1)%s];if(this.closed||a+2<s?u=o[(a+2)%s]:(Ar.subVectors(o[s-1],o[s-2]).add(o[s-1]),u=Ar),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),v<1e-4&&(v=g),p<1e-4&&(p=g),Ba.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,v,g,p),ka.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,v,g,p),Ha.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,v,g,p)}else this.curveType==="catmullrom"&&(Ba.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),ka.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ha.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Ba.calc(c),ka.calc(c),Ha.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new z().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bl(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+r)*c+(-3*e+3*n-2*s-r)*a+s*i+e}function Lv(i,t){const e=1-i;return e*e*t}function Dv(i,t){return 2*(1-i)*i*t}function Iv(i,t){return i*i*t}function Gs(i,t,e,n){return Lv(i,t)+Dv(i,e)+Iv(i,n)}function Uv(i,t){const e=1-i;return e*e*e*t}function Nv(i,t){const e=1-i;return 3*e*e*i*t}function Fv(i,t){return 3*(1-i)*i*i*t}function Ov(i,t){return i*i*i*t}function Vs(i,t,e,n,o){return Uv(i,t)+Nv(i,e)+Fv(i,n)+Ov(i,o)}class rh extends mi{constructor(t=new Ft,e=new Ft,n=new Ft,o=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new Ft){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Vs(t,o.x,s.x,r.x,a.x),Vs(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zv extends mi{constructor(t=new z,e=new z,n=new z,o=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new z){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Vs(t,o.x,s.x,r.x,a.x),Vs(t,o.y,s.y,r.y,a.y),Vs(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ah extends mi{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bv extends mi{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ch extends mi{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Gs(t,o.x,s.x,r.x),Gs(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kv extends mi{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Gs(t,o.x,s.x,r.x),Gs(t,o.y,s.y,r.y),Gs(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lh extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,c=o[r===0?r:r-1],l=o[r],u=o[r>o.length-2?o.length-1:r+1],h=o[r>o.length-3?o.length-1:r+2];return n.set(Bl(a,c.x,l.x,u.x,h.x),Bl(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new Ft().fromArray(o))}return this}}var W0=Object.freeze({__proto__:null,ArcCurve:Rv,CatmullRomCurve3:Pv,CubicBezierCurve:rh,CubicBezierCurve3:zv,EllipseCurve:vc,LineCurve:ah,LineCurve3:Bv,QuadraticBezierCurve:ch,QuadraticBezierCurve3:kv,SplineCurve:lh});class Hv extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new W0[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,o=this.curves.length;n<o;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(new W0[o.type]().fromJSON(o))}return this}}class X0 extends Hv{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ah(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,o){const s=new ch(this.currentPoint.clone(),new Ft(t,e),new Ft(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(t,e,n,o,s,r){const a=new rh(this.currentPoint.clone(),new Ft(t,e),new Ft(n,o),new Ft(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new lh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,o,s,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,o,s,r),this}absarc(t,e,n,o,s,r){return this.absellipse(t,e,n,n,o,s,r),this}ellipse(t,e,n,o,s,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,o,s,r,a,c),this}absellipse(t,e,n,o,s,r,a,c){const l=new vc(t,e,n,o,s,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class bo extends Re{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=Qe(o,0,Math.PI*2);const s=[],r=[],a=[],c=[],l=[],u=1/e,h=new z,f=new Ft,d=new z,v=new z,g=new z;let p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(v)}for(let _=0;_<=e;_++){const y=n+_*u*o,x=Math.sin(y),T=Math.cos(y);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*x,h.y=t[b].y,h.z=t[b].x*T,r.push(h.x,h.y,h.z),f.x=_/e,f.y=b/(t.length-1),a.push(f.x,f.y);const A=c[3*b+0]*x,w=c[3*b+1],S=c[3*b+0]*T;l.push(A,w,S)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const x=y+_*t.length,T=x,b=x+t.length,A=x+t.length+1,w=x+1;s.push(T,b,w),s.push(A,w,b)}this.setIndex(s),this.setAttribute("position",new ce(r,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.points,t.segments,t.phiStart,t.phiLength)}}class Qs extends bo{constructor(t=1,e=1,n=4,o=8){const s=new X0;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),o),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:o}}static fromJSON(t){return new Qs(t.radius,t.length,t.capSegments,t.radialSegments)}}class ta extends Re{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],c=[],l=new z,u=new Ft;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*o;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[f]/t+1)/2,u.y=(r[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ye extends Re{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const l=this;o=Math.floor(o),s=Math.floor(s);const u=[],h=[],f=[],d=[];let v=0;const g=[],p=n/2;let m=0;_(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function _(){const x=new z,T=new z;let b=0;const A=(e-t)/n;for(let w=0;w<=s;w++){const S=[],M=w/s,P=M*(e-t)+t;for(let N=0;N<=o;N++){const U=N/o,F=U*c+a,Y=Math.sin(F),k=Math.cos(F);T.x=P*Y,T.y=-M*n+p,T.z=P*k,h.push(T.x,T.y,T.z),x.set(Y,A,k).normalize(),f.push(x.x,x.y,x.z),d.push(U,1-M),S.push(v++)}g.push(S)}for(let w=0;w<o;w++)for(let S=0;S<s;S++){const M=g[S][w],P=g[S+1][w],N=g[S+1][w+1],U=g[S][w+1];(t>0||S!==0)&&(u.push(M,P,U),b+=3),(e>0||S!==s-1)&&(u.push(P,N,U),b+=3)}l.addGroup(m,b,0),m+=b}function y(x){const T=v,b=new Ft,A=new z;let w=0;const S=x===!0?t:e,M=x===!0?1:-1;for(let N=1;N<=o;N++)h.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),v++;const P=v;for(let N=0;N<=o;N++){const F=N/o*c+a,Y=Math.cos(F),k=Math.sin(F);A.x=S*k,A.y=p*M,A.z=S*Y,h.push(A.x,A.y,A.z),f.push(0,M,0),b.x=Y*.5+.5,b.y=k*.5*M+.5,d.push(b.x,b.y),v++}for(let N=0;N<o;N++){const U=T+N,F=P+N;x===!0?u.push(F,F+1,U):u.push(F+1,F,U),w+=3}l.addGroup(m,w,x===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vr extends ye{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Vr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ea extends Re{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],r=[];a(o),l(n),u(),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(s.slice(),3)),this.setAttribute("uv",new ce(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new z,x=new z,T=new z;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],x),d(e[b+2],T),c(y,x,T,_)}function c(_,y,x,T){const b=T+1,A=[];for(let w=0;w<=b;w++){A[w]=[];const S=_.clone().lerp(x,w/b),M=y.clone().lerp(x,w/b),P=b-w;for(let N=0;N<=P;N++)N===0&&w===b?A[w][N]=S:A[w][N]=S.clone().lerp(M,N/P)}for(let w=0;w<b;w++)for(let S=0;S<2*(b-w)-1;S++){const M=Math.floor(S/2);S%2===0?(f(A[w][M+1]),f(A[w+1][M]),f(A[w][M])):(f(A[w][M+1]),f(A[w+1][M+1]),f(A[w+1][M]))}}function l(_){const y=new z;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(_),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function u(){const _=new z;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];const x=p(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;r.push(x,1-T)}v(),h()}function h(){for(let _=0;_<r.length;_+=6){const y=r[_+0],x=r[_+2],T=r[_+4],b=Math.max(y,x,T),A=Math.min(y,x,T);b>.9&&A<.1&&(y<.2&&(r[_+0]+=1),x<.2&&(r[_+2]+=1),T<.2&&(r[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,y){const x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function v(){const _=new z,y=new z,x=new z,T=new z,b=new Ft,A=new Ft,w=new Ft;for(let S=0,M=0;S<s.length;S+=9,M+=6){_.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),b.set(r[M+0],r[M+1]),A.set(r[M+2],r[M+3]),w.set(r[M+4],r[M+5]),T.copy(_).add(y).add(x).divideScalar(3);const P=p(T);g(b,M+0,_,P),g(A,M+2,y,P),g(w,M+4,x,P)}}function g(_,y,x,T){T<0&&_.x===1&&(r[y]=_.x-1),x.x===0&&x.z===0&&(r[y]=T/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.vertices,t.indices,t.radius,t.details)}}class _c extends X0{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,o=this.holes.length;n<o;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(new X0().fromJSON(o))}return this}}const Gv={triangulate:function(i,t,e=2){const n=t&&t.length,o=n?t[0]*e:i.length;let s=uh(i,0,o,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,c,l,u,h,f,d;if(n&&(s=Yv(i,t,s,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let v=e;v<o;v+=e)h=i[v],f=i[v+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return Ys(s,r,e,a,c,d,0),r}};function uh(i,t,e,n,o){let s,r;if(o===o2(i,t,e,n)>0)for(s=t;s<e;s+=n)r=kl(s,i[s],i[s+1],r);else for(s=e-n;s>=t;s-=n)r=kl(s,i[s],i[s+1],r);return r&&na(r,r.next)&&(Zs(r),r=r.next),r}function So(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(na(e,e.next)||He(e.prev,e,e.next)===0)){if(Zs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ys(i,t,e,n,o,s,r){if(!i)return;!r&&s&&Jv(i,n,o,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?Wv(i,n,o,s):Vv(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Zs(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Xv(So(i),t,e),Ys(i,t,e,n,o,s,2)):r===2&&qv(i,t,e,n,o,s):Ys(So(i),t,e,n,o,s,1);break}}}function Vv(i){const t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;const o=t.x,s=e.x,r=n.x,a=t.y,c=e.y,l=n.y,u=o<s?o<r?o:r:s<r?s:r,h=a<c?a<l?a:l:c<l?c:l,f=o>s?o>r?o:r:s>r?s:r,d=a>c?a>l?a:l:c>l?c:l;let v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=f&&v.y>=h&&v.y<=d&&Zo(o,a,s,c,r,l,v.x,v.y)&&He(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Wv(i,t,e,n){const o=i.prev,s=i,r=i.next;if(He(o,s,r)>=0)return!1;const a=o.x,c=s.x,l=r.x,u=o.y,h=s.y,f=r.y,d=a<c?a<l?a:l:c<l?c:l,v=u<h?u<f?u:f:h<f?h:f,g=a>c?a>l?a:l:c>l?c:l,p=u>h?u>f?u:f:h>f?h:f,m=q0(d,v,t,e,n),_=q0(g,p,t,e,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=m&&x&&x.z<=_;){if(y.x>=d&&y.x<=g&&y.y>=v&&y.y<=p&&y!==o&&y!==r&&Zo(a,u,c,h,l,f,y.x,y.y)&&He(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=g&&x.y>=v&&x.y<=p&&x!==o&&x!==r&&Zo(a,u,c,h,l,f,x.x,x.y)&&He(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=g&&y.y>=v&&y.y<=p&&y!==o&&y!==r&&Zo(a,u,c,h,l,f,y.x,y.y)&&He(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=g&&x.y>=v&&x.y<=p&&x!==o&&x!==r&&Zo(a,u,c,h,l,f,x.x,x.y)&&He(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Xv(i,t,e){let n=i;do{const o=n.prev,s=n.next.next;!na(o,s)&&hh(o,n,n.next,s)&&$s(o,s)&&$s(s,o)&&(t.push(o.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Zs(n),Zs(n.next),n=i=s),n=n.next}while(n!==i);return So(n)}function qv(i,t,e,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&e2(r,a)){let c=fh(r,a);r=So(r,r.next),c=So(c,c.next),Ys(r,t,e,n,o,s,0),Ys(c,t,e,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function Yv(i,t,e,n){const o=[];let s,r,a,c,l;for(s=0,r=t.length;s<r;s++)a=t[s]*n,c=s<r-1?t[s+1]*n:i.length,l=uh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),o.push(t2(l));for(o.sort($v),s=0;s<o.length;s++)e=Zv(o[s],e);return e}function $v(i,t){return i.x-t.x}function Zv(i,t){const e=Kv(i,t);if(!e)return t;const n=fh(e,i);return So(n,n.next),So(e,e.next)}function Kv(i,t){let e=t,n=-1/0,o;const s=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,o=e.x<e.next.x?e:e.next,f===s))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0,h;e=o;do s>=e.x&&e.x>=c&&s!==e.x&&Zo(r<l?s:n,r,c,l,r<l?n:s,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(s-e.x),$s(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&jv(o,e)))&&(o=e,u=h)),e=e.next;while(e!==a);return o}function jv(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function Jv(i,t,e,n){let o=i;do o.z===0&&(o.z=q0(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,Qv(o)}function Qv(i){let t,e,n,o,s,r,a,c,l=1;do{for(e=i,i=null,s=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(o=e,e=e.nextZ,a--):(o=n,n=n.nextZ,c--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;e=n}s.nextZ=null,l*=2}while(r>1);return i}function q0(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function t2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zo(i,t,e,n,o,s,r,a){return(o-r)*(t-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(n-a)}function e2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!n2(i,t)&&($s(i,t)&&$s(t,i)&&i2(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||na(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function na(i,t){return i.x===t.x&&i.y===t.y}function hh(i,t,e,n){const o=Rr(He(i,t,e)),s=Rr(He(i,t,n)),r=Rr(He(e,n,i)),a=Rr(He(e,n,t));return!!(o!==s&&r!==a||o===0&&Cr(i,e,t)||s===0&&Cr(i,n,t)||r===0&&Cr(e,i,n)||a===0&&Cr(e,t,n))}function Cr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Rr(i){return i>0?1:i<0?-1:0}function n2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $s(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function i2(i,t){let e=i,n=!1;const o=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fh(i,t){const e=new Y0(i.i,i.x,i.y),n=new Y0(t.i,t.x,t.y),o=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function kl(i,t,e,n){const o=new Y0(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function Zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Y0(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function o2(i,t,e,n){let o=0;for(let s=t,r=e-n;s<e;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class Ws{static area(t){const e=t.length;let n=0;for(let o=e-1,s=0;s<e;o=s++)n+=t[o].x*t[s].y-t[s].x*t[o].y;return n*.5}static isClockWise(t){return Ws.area(t)<0}static triangulateShape(t,e){const n=[],o=[],s=[];Hl(t),Gl(n,t);let r=t.length;e.forEach(Hl);for(let c=0;c<e.length;c++)o.push(r),r+=e[c].length,Gl(n,e[c]);const a=Gv.triangulate(n,o);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Hl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ia extends Re{constructor(t=new _c([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,o=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(s,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:s2;let y,x=!1,T,b,A,w;m&&(y=m.getSpacedPoints(u),x=!0,f=!1,T=m.computeFrenetFrames(u,!1),b=new z,A=new z,w=new z),f||(p=0,d=0,v=0,g=0);const S=a.extractPoints(l);let M=S.shape;const P=S.holes;if(!Ws.isClockWise(M)){M=M.reverse();for(let B=0,K=P.length;B<K;B++){const L=P[B];Ws.isClockWise(L)&&(P[B]=L.reverse())}}const U=Ws.triangulateShape(M,P),F=M;for(let B=0,K=P.length;B<K;B++){const L=P[B];M=M.concat(L)}function Y(B,K,L){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(K,L)}const k=M.length,J=U.length;function X(B,K,L){let pt,ot,Et;const O=B.x-K.x,ht=B.y-K.y,W=L.x-B.x,C=L.y-B.y,E=O*O+ht*ht,Z=O*C-ht*W;if(Math.abs(Z)>Number.EPSILON){const ut=Math.sqrt(E),yt=Math.sqrt(W*W+C*C),mt=K.x-ht/ut,zt=K.y+O/ut,Ut=L.x-C/yt,q=L.y+W/yt,St=((Ut-mt)*C-(q-zt)*W)/(O*C-ht*W);pt=mt+O*St-B.x,ot=zt+ht*St-B.y;const tt=pt*pt+ot*ot;if(tt<=2)return new Ft(pt,ot);Et=Math.sqrt(tt/2)}else{let ut=!1;O>Number.EPSILON?W>Number.EPSILON&&(ut=!0):O<-Number.EPSILON?W<-Number.EPSILON&&(ut=!0):Math.sign(ht)===Math.sign(C)&&(ut=!0),ut?(pt=-ht,ot=O,Et=Math.sqrt(E)):(pt=O,ot=ht,Et=Math.sqrt(E/2))}return new Ft(pt/Et,ot/Et)}const Q=[];for(let B=0,K=F.length,L=K-1,pt=B+1;B<K;B++,L++,pt++)L===K&&(L=0),pt===K&&(pt=0),Q[B]=X(F[B],F[L],F[pt]);const ft=[];let I,st=Q.concat();for(let B=0,K=P.length;B<K;B++){const L=P[B];I=[];for(let pt=0,ot=L.length,Et=ot-1,O=pt+1;pt<ot;pt++,Et++,O++)Et===ot&&(Et=0),O===ot&&(O=0),I[pt]=X(L[pt],L[Et],L[O]);ft.push(I),st=st.concat(I)}for(let B=0;B<p;B++){const K=B/p,L=d*Math.cos(K*Math.PI/2),pt=v*Math.sin(K*Math.PI/2)+g;for(let ot=0,Et=F.length;ot<Et;ot++){const O=Y(F[ot],Q[ot],pt);Mt(O.x,O.y,-L)}for(let ot=0,Et=P.length;ot<Et;ot++){const O=P[ot];I=ft[ot];for(let ht=0,W=O.length;ht<W;ht++){const C=Y(O[ht],I[ht],pt);Mt(C.x,C.y,-L)}}}const ct=v+g;for(let B=0;B<k;B++){const K=f?Y(M[B],st[B],ct):M[B];x?(A.copy(T.normals[0]).multiplyScalar(K.x),b.copy(T.binormals[0]).multiplyScalar(K.y),w.copy(y[0]).add(A).add(b),Mt(w.x,w.y,w.z)):Mt(K.x,K.y,0)}for(let B=1;B<=u;B++)for(let K=0;K<k;K++){const L=f?Y(M[K],st[K],ct):M[K];x?(A.copy(T.normals[B]).multiplyScalar(L.x),b.copy(T.binormals[B]).multiplyScalar(L.y),w.copy(y[B]).add(A).add(b),Mt(w.x,w.y,w.z)):Mt(L.x,L.y,h/u*B)}for(let B=p-1;B>=0;B--){const K=B/p,L=d*Math.cos(K*Math.PI/2),pt=v*Math.sin(K*Math.PI/2)+g;for(let ot=0,Et=F.length;ot<Et;ot++){const O=Y(F[ot],Q[ot],pt);Mt(O.x,O.y,h+L)}for(let ot=0,Et=P.length;ot<Et;ot++){const O=P[ot];I=ft[ot];for(let ht=0,W=O.length;ht<W;ht++){const C=Y(O[ht],I[ht],pt);x?Mt(C.x,C.y+y[u-1].y,y[u-1].x+L):Mt(C.x,C.y,h+L)}}}R(),rt();function R(){const B=o.length/3;if(f){let K=0,L=k*K;for(let pt=0;pt<J;pt++){const ot=U[pt];at(ot[2]+L,ot[1]+L,ot[0]+L)}K=u+p*2,L=k*K;for(let pt=0;pt<J;pt++){const ot=U[pt];at(ot[0]+L,ot[1]+L,ot[2]+L)}}else{for(let K=0;K<J;K++){const L=U[K];at(L[2],L[1],L[0])}for(let K=0;K<J;K++){const L=U[K];at(L[0]+k*u,L[1]+k*u,L[2]+k*u)}}n.addGroup(B,o.length/3-B,0)}function rt(){const B=o.length/3;let K=0;Rt(F,K),K+=F.length;for(let L=0,pt=P.length;L<pt;L++){const ot=P[L];Rt(ot,K),K+=ot.length}n.addGroup(B,o.length/3-B,1)}function Rt(B,K){let L=B.length;for(;--L>=0;){const pt=L;let ot=L-1;ot<0&&(ot=B.length-1);for(let Et=0,O=u+p*2;Et<O;Et++){const ht=k*Et,W=k*(Et+1),C=K+pt+ht,E=K+ot+ht,Z=K+ot+W,ut=K+pt+W;bt(C,E,Z,ut)}}}function Mt(B,K,L){c.push(B),c.push(K),c.push(L)}function at(B,K,L){Tt(B),Tt(K),Tt(L);const pt=o.length/3,ot=_.generateTopUV(n,o,pt-3,pt-2,pt-1);V(ot[0]),V(ot[1]),V(ot[2])}function bt(B,K,L,pt){Tt(B),Tt(K),Tt(pt),Tt(K),Tt(L),Tt(pt);const ot=o.length/3,Et=_.generateSideWallUV(n,o,ot-6,ot-3,ot-2,ot-1);V(Et[0]),V(Et[1]),V(Et[3]),V(Et[1]),V(Et[2]),V(Et[3])}function Tt(B){o.push(c[B*3+0]),o.push(c[B*3+1]),o.push(c[B*3+2])}function V(B){s.push(B.x),s.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return r2(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new W0[o.type]().fromJSON(o)),new ia(n,t.options)}}const s2={generateTopUV:function(i,t,e,n,o){const s=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[o*3],u=t[o*3+1];return[new Ft(s,r),new Ft(a,c),new Ft(l,u)]},generateSideWallUV:function(i,t,e,n,o,s){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[o*3],d=t[o*3+1],v=t[o*3+2],g=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new Ft(r,1-c),new Ft(l,1-h),new Ft(f,1-v),new Ft(g,1-m)]:[new Ft(a,1-c),new Ft(u,1-h),new Ft(d,1-v),new Ft(p,1-m)]}};function r2(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class tr extends ea{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tr(t.radius,t.detail)}}class Mc extends ea{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,o,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Mc(t.radius,t.detail)}}class oa extends Re{constructor(t=.5,e=1,n=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:o,thetaStart:s,thetaLength:r},n=Math.max(3,n),o=Math.max(1,o);const a=[],c=[],l=[],u=[];let h=t;const f=(e-t)/o,d=new z,v=new Ft;for(let g=0;g<=o;g++){for(let p=0;p<=n;p++){const m=s+p/n*r;d.x=h*Math.cos(m),d.y=h*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),v.x=(d.x/e+1)/2,v.y=(d.y/e+1)/2,u.push(v.x,v.y)}h+=f}for(let g=0;g<o;g++){const p=g*(n+1);for(let m=0;m<n;m++){const _=m+p,y=_,x=_+n+1,T=_+n+2,b=_+1;a.push(y,x,b),a.push(x,T,b)}}this.setIndex(a),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ui extends Re{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const u=[],h=new z,f=new z,d=[],v=[],g=[],p=[];for(let m=0;m<=n;m++){const _=[],y=m/n;let x=0;m===0&&r===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const b=T/e;h.x=-t*Math.cos(o+b*s)*Math.sin(r+y*a),h.y=t*Math.cos(r+y*a),h.z=t*Math.sin(o+b*s)*Math.sin(r+y*a),v.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),p.push(b+x,1-y),_.push(l++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const y=u[m][_+1],x=u[m][_],T=u[m+1][_],b=u[m+1][_+1];(m!==0||r>0)&&d.push(y,x,b),(m!==n-1||c<Math.PI)&&d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new ce(v,3)),this.setAttribute("normal",new ce(g,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pn extends Re{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],c=[],l=[],u=new z,h=new z,f=new z;for(let d=0;d<=n;d++)for(let v=0;v<=o;v++){const g=v/o*s,p=d/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(g),h.y=(t+e*Math.cos(p))*Math.sin(g),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(v/o),l.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=o;v++){const g=(o+1)*d+v-1,p=(o+1)*(d-1)+v-1,m=(o+1)*(d-1)+v,_=(o+1)*d+v;r.push(g,p,_),r.push(p,m,_)}this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ki extends vs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sa extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class a2 extends sa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ga=new se,Vl=new z,Wl=new z;class yc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fc,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Vl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vl),Wl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wl),e.updateMatrixWorld(),Ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class c2 extends yc{constructor(){super(new An(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=us*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||o!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=o,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class l2 extends sa{constructor(t,e,n=0,o=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.distance=n,this.angle=o,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new c2}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Xl=new se,Cs=new z,Va=new z;class u2 extends yc{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Cs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cs),Va.copy(n.position),Va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Va),n.updateMatrixWorld(),o.makeTranslation(-Cs.x,-Cs.y,-Cs.z),Xl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl)}}class Fs extends sa{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new u2}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class h2 extends yc{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class f2 extends sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new h2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class d2 extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nc);const Dt={WORLD_SIZE:280,WORLD_HALF:135,SPAWN_POS:{x:0,z:32},CABIN_POS:{x:0,z:10},PORTAL_POS:{x:0,z:-24},TOTAL_SHARDS:10,WEAPON_MAX_DURABILITY:5,FLASHLIGHT_MAX_BATTERY:100,PULSE_COOLDOWN:6,PULSE_SANITY_COST:7,PLAYER:{EYE_HEIGHT:1.72,CROUCH_HEIGHT:1.12,RADIUS:.45,WALK_SPEED:4.8,SPRINT_SPEED:8.2,CROUCH_SPEED:2.7,JUMP_SPEED:6.2,GRAVITY:18,MELEE_RANGE:3.2,MELEE_COOLDOWN:.55,INTERACT_RANGE:3.5},QUALITY_PRESETS:{high:{pixelRatio:1.5,treeCount:1500,rockCount:260,groundCover:1,shadows:!0,shadowMapSize:2048,particles:1},medium:{pixelRatio:1.15,treeCount:1150,rockCount:170,groundCover:.6,shadows:!0,shadowMapSize:1024,particles:.65},low:{pixelRatio:.85,treeCount:800,rockCount:100,groundCover:.3,shadows:!1,shadowMapSize:512,particles:.35}},LANDMARKS:[{id:"shard_0",name:"Santuário das Cinzas",x:-34,z:22},{id:"shard_1",name:"Árvore dos Enforcados",x:38,z:18},{id:"shard_2",name:"Poço do Silêncio",x:-58,z:-18},{id:"shard_3",name:"Capela Invertida",x:62,z:-26},{id:"shard_4",name:"Monólito da Névoa",x:-24,z:-64},{id:"shard_5",name:"Clareira dos Sussurros",x:32,z:-78},{id:"shard_6",name:"Torre Partida",x:-92,z:54},{id:"shard_7",name:"Ossário da Lua",x:88,z:64},{id:"shard_8",name:"Altar do Purgatório",x:-86,z:-88},{id:"shard_9",name:"Fenda do Abismo",x:94,z:-92}]},Rs=[{index:0,name:"Floresta Enluarada",minShards:0,maxShards:2,corruption:0},{index:1,name:"Fissura do Purgatório",minShards:3,maxShards:5,corruption:.3},{index:2,name:"Entre o Céu e o Inferno",minShards:6,maxShards:8,corruption:.6},{index:3,name:"Limiar do Vazio",minShards:9,maxShards:9,corruption:.9},{index:4,name:"THE VOID",minShards:10,maxShards:10,corruption:1}],p2=["game:start","game:pause","game:resume","game:restart","game:gameover","game:victory","quality:change","audio:toggle","item:pickup","flashlight:toggle","weapon:swing","weapon:hit","weapon:broken","player:damage","player:footstep","void:pulse","void:phase","portal:opened","lore:open","lore:close"];function m2(){const i=new Map;for(const o of p2)i.set(o,new Set);function t(o,s){if(typeof s!="function")return()=>{};let r=i.get(o);return r||(r=new Set,i.set(o,r)),r.add(s),()=>e(o,s)}function e(o,s){const r=i.get(o);r&&r.delete(s)}function n(o,s){const r=i.get(o);if(!(!r||r.size===0))for(const a of[...r])a(s)}return{on:t,off:e,emit:n}}function $0(i){const t=Math.max(0,Math.min(Dt.TOTAL_SHARDS,Math.floor(i||0)));let e=Rs[0];return t>=10?e=Rs[4]:t>=9?e=Rs[3]:t>=6?e=Rs[2]:t>=3&&(e=Rs[1]),{index:e.index,name:e.name,corruption:t/Dt.TOTAL_SHARDS}}function ql(i="high"){return{screen:"title",quality:Object.prototype.hasOwnProperty.call(Dt.QUALITY_PRESETS,i)?i:"high",muted:!1,elapsed:0,fps:60,drawCalls:0,deathReason:"",stats:{monstersRepelled:0,hitsLanded:0,notesRead:0,distanceWalked:0},player:{x:Dt.SPAWN_POS.x,y:Dt.PLAYER.EYE_HEIGHT,z:Dt.SPAWN_POS.z,yaw:0,pitch:0,vx:0,vy:0,vz:0,health:100,maxHealth:100,stamina:100,maxStamina:100,sanity:100,maxSanity:100,isGrounded:!0,isSprinting:!1,isCrouching:!1,noiseLevel:0,damageFlash:0,staticIntensity:0,heartbeatRate:62},inventory:{hasFlashlight:!1,flashlightOn:!1,battery:Dt.FLASHLIGHT_MAX_BATTERY,hasWeapon:!1,weaponName:"Facão Enferrujado",weaponDurability:0,maxDurability:Dt.WEAPON_MAX_DURABILITY},combat:{swingCooldown:0,swingProgress:0,isSwinging:!1,pulseCooldown:0,pulseActiveTimer:0,nearestShardBearing:0},progression:{shardsCollected:0,totalShards:Dt.TOTAL_SHARDS,collectedShardIds:[],voidCorruption:0,voidPhaseIndex:0,voidPhaseName:"Floresta Enluarada",portalOpen:!1,activePrompt:null,activeLore:null}}}function Zi(i,t,e){return i<t?t:i>e?e:i}function ni(i,t,e){return i+(t-i)*e}function ze(i,t,e){const n=Zi((e-i)/(t-i),0,1);return n*n*(3-2*n)}function ln(i=1337){let t=i>>>0;return function(){t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function g2(i,t,e=1337){let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,((n^n>>>16)>>>0)/4294967296}function Yl(i){return i*i*i*(i*(i*6-15)+10)}function Pr(i,t,e,n,o){const r=g2(i,t,o)*Math.PI*2;return Math.cos(r)*e+Math.sin(r)*n}function dh(i,t,e=1337){const n=Math.floor(i),o=Math.floor(t),s=i-n,r=t-o,a=Yl(s),c=Yl(r),l=Pr(n,o,s,r,e),u=Pr(n+1,o,s-1,r,e),h=Pr(n,o+1,s,r-1,e),f=Pr(n+1,o+1,s-1,r-1,e);return ni(ni(l,u,a),ni(h,f,a),c)}function ds(i,t,e=4,n=2,o=.5,s=1337){let r=0,a=.5,c=1,l=0;for(let u=0;u<e;u++)r+=dh(i*c,t*c,s+u*97)*a,l+=a,c*=n,a*=o;return l>0?r/l:0}function Z0(i,t,e=3,n=2.05,o=.5,s=2027){let r=0,a=.5,c=1,l=0;for(let u=0;u<e;u++){const h=1-Math.abs(dh(i*c,t*c,s+u*131));r+=h*h*a,l+=a,c*=n,a*=o}return l>0?r/l:0}const $l=`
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
`,v2=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;function x2(i){const t=new Qr,e=new Js(-1,1,1,-1,0,1),n=new De(new Rn(2,2));n.frustumCulled=!1,t.add(n);const o=i.capabilities.getMaxAnisotropy();function s(l,{srgb:u=!1,half:h=!1,mips:f=!0,repeat:d=!0}={}){const v=Array.isArray(l)?l[0]:l,g=Array.isArray(l)?l[1]:l;return new si(v,g,{type:h?Ni:di,format:Cn,colorSpace:u?rn:Ti,wrapS:d?Xs:Ri,wrapT:d?Xs:Ri,minFilter:f?hi:vn,magFilter:vn,generateMipmaps:f,anisotropy:f?Math.min(8,o):1,depthBuffer:!1})}function r(l,u,h={}){const f=new fn({vertexShader:v2,fragmentShader:u,uniforms:h,depthTest:!1,depthWrite:!1,blending:fi});n.material=f;const d=i.getRenderTarget();i.setRenderTarget(l),i.render(t,e),i.setRenderTarget(d),f.dispose()}function a(l,u,h){const f=s(l,{half:!0,mips:!1});r(f,`varying vec2 vUv;
${$l}
${h}
void main(){ gl_FragColor = vec4(height(vUv), 0., 0., 1.); }`);const d=s(l);r(d,`varying vec2 vUv; uniform sampler2D tH; uniform float uS; const float E = 1.0 / ${l.toFixed(1)};
      void main(){
        float h = texture2D(tH, vUv).r;
        float x = texture2D(tH, vUv + vec2(E,0.)).r - texture2D(tH, vUv - vec2(E,0.)).r;
        float y = texture2D(tH, vUv + vec2(0.,E)).r - texture2D(tH, vUv - vec2(0.,E)).r;
        vec3 n = normalize(vec3(-x * uS, -y * uS, 2.0 * E));
        gl_FragColor = vec4(n * 0.5 + 0.5, h);
      }`,{tH:{value:f.texture},uS:{value:u}});const v=s(l,{srgb:!0});return r(v,`varying vec2 vUv; uniform sampler2D tH; const float E = 1.0 / ${l.toFixed(1)};
      ${$l}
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
      }`,{tH:{value:f.texture}}),f.dispose(),{map:v.texture,normalMap:d.texture}}function c(l,u,h,f){const d=s(l,u);return r(d,h,f),d.texture}return{pbr:a,raw:c,target:s,run:r}}const Zl={litter:[1024,.05,`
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
    }`]};let _o=null;function _2(i,t=1){if(_o)return _o;_o={};for(const e of Object.keys(Zl)){const[n,o,s]=Zl[e];_o[e]=i.pbr(Math.max(128,Math.round(n*t)),o,s)}return _o}function ph(){if(!_o)throw new Error("Superfícies PBR ainda não foram geradas.");return _o}function wn(i,t={}){const{triplanar:e=0,space:n="object",extend:o,normal:s=1,...r}=t,a=ph()[i],c=new Ki({roughness:1,metalness:0,...r});e||(c.map=a.map,c.normalMap=a.normalMap,c.normalScale.setScalar(s));const l=`${i}|${e}|${n}|${s}|${o?o.key:""}`;return c.customProgramCacheKey=()=>l,c.onBeforeCompile=u=>{if(e){u.uniforms.tTriMap={value:a.map},u.uniforms.tTriNormal={value:a.normalMap};const h=n==="world";u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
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
          }`)}else u.fragmentShader=u.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * texture2D(map, vMapUv).a;");o&&o.apply(u)},c}const os=new z(.05,.47,-.88).normalize(),Ge={uTime:{value:0},uCorruption:{value:0},uWind:{value:1},uViewer:{value:new z},uPulse:{value:new Te}},Sc=`
  const vec3 MOON_DIR = vec3(${os.x.toFixed(5)}, ${os.y.toFixed(5)}, ${os.z.toFixed(5)});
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
`;let Kl=!1;function M2(){Kl||(Kl=!0,ae.fog_pars_vertex=`
#ifdef USE_FOG
  varying vec3 vFogWorld;
#endif`,ae.fog_vertex=`
#ifdef USE_FOG
  vec4 fogWorldPos = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    fogWorldPos = instanceMatrix * fogWorldPos;
  #endif
  vFogWorld = (modelMatrix * fogWorldPos).xyz;
#endif`,ae.fog_pars_fragment=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying vec3 vFogWorld;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
  ${Sc}
#endif`,ae.fog_fragment=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp(-fogOptical(cameraPosition, vFogWorld, fogDensity));
  #else
    float fogFactor = smoothstep(fogNear, fogFar, distance(cameraPosition, vFogWorld));
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogTint(normalize(vFogWorld - cameraPosition), fogColor), fogFactor);
#endif`)}const mh=`
  uniform float uTime; uniform float uWind;
  vec2 windAt(vec2 p) {
    float g = sin(p.x * 0.11 + uTime * 0.55) * sin(p.y * 0.09 - uTime * 0.38) * 0.5 + 0.5;
    float gust = 0.35 + g * g * 1.3;
    return vec2(sin(uTime * 1.7 + p.x * 0.7 + p.y * 0.35), cos(uTime * 1.35 + p.y * 0.8)) * gust * uWind;
  }
`;new z(0,1,0);function pi(i){let t=0;const e=i.map(r=>{const a=r.index?r.toNonIndexed():r;return a.attributes.normal||a.computeVertexNormals(),t+=a.attributes.position.count,a}),n={position:new Float32Array(t*3),normal:new Float32Array(t*3),uv:new Float32Array(t*2),color:new Float32Array(t*3).fill(1)};let o=0;for(const r of e){const a=r.attributes.position.count;n.position.set(r.attributes.position.array.subarray(0,a*3),o*3),n.normal.set(r.attributes.normal.array.subarray(0,a*3),o*3),r.attributes.uv&&n.uv.set(r.attributes.uv.array.subarray(0,a*2),o*2),r.attributes.color&&n.color.set(r.attributes.color.array.subarray(0,a*3),o*3),o+=a,r.dispose()}const s=new Re;return s.setAttribute("position",new ue(n.position,3)),s.setAttribute("normal",new ue(n.normal,3)),s.setAttribute("uv",new ue(n.uv,2)),s.setAttribute("color",new ue(n.color,3)),s.computeBoundingSphere(),s}const jl=new se,y2=new qn,S2=new cn,w2=new z,b2=new z;function xe(i,t=0,e=0,n=0,o=0,s=0,r=0,a=1,c=a,l=a){return jl.compose(w2.set(t,e,n),y2.setFromEuler(S2.set(o,s,r)),b2.set(a,c,l)),i.applyMatrix4(jl),i}function _t(i,t,e=0){const n=i.index?i.toNonIndexed():i,o=n.attributes.position.count,s=new Kt(t),r=new Float32Array(o*3);for(let a=0;a<o;a++){const c=e?1+Math.sin(a*12.9898)*.5*e:1;r[a*3]=s.r*c,r[a*3+1]=s.g*c,r[a*3+2]=s.b*c}return n.setAttribute("color",new ue(r,3)),n}function Mo(i,t=.5,e=!1){const n=i.index?i.toNonIndexed():i;n.computeVertexNormals();const o=n.attributes.position,s=n.attributes.normal,r=new Float32Array(o.count*2);for(let a=0;a<o.count;a++){const c=Math.abs(s.getX(a)),l=Math.abs(s.getY(a)),u=Math.abs(s.getZ(a));let h,f;c>=l&&c>=u?(h=o.getZ(a),f=o.getY(a)):l>=u?(h=o.getX(a),f=o.getZ(a)):(h=o.getX(a),f=o.getY(a)),r[a*2]=(e?f:h)*t,r[a*2+1]=(e?h:f)*t}return n.setAttribute("uv",new ue(r,2)),n}function be(i,t,e,n=.03,o=3,s=1){const r=new $e(i,t,e,o,Math.max(1,Math.round(o*t/Math.max(i,e,.01)))||1,o),a=r.attributes.position,c=new Map,l=ln(s*7919+13),u=i/2,h=t/2,f=e/2;for(let d=0;d<a.count;d++){const v=a.getX(d),g=a.getY(d),p=a.getZ(d),m=`${v.toFixed(3)},${g.toFixed(3)},${p.toFixed(3)}`;let _=c.get(m);if(!_){const y=(Math.abs(v)>u-.001)+(Math.abs(g)>h-.001)+(Math.abs(p)>f-.001),x=y>=2?n*(.6+l()*.9)*(y-1)*.5:0;_=[v-Math.sign(v)*x+(l()-.5)*n*.6,g-Math.sign(g)*x+(l()-.5)*n*.6,p-Math.sign(p)*x+(l()-.5)*n*.6],c.set(m,_)}a.setXYZ(d,_[0],_[1],_[2])}return r.computeVertexNormals(),r}function E2(i,t){const e=[];for(let n=0;n<i.length-1;n++){const o=i[Math.max(0,n-1)],s=i[n],r=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let c=0;c<t;c++){const l=c/t,u=[0,1,2].map(h=>.5*(2*s[h]+(r[h]-o[h])*l+(2*o[h]-5*s[h]+4*r[h]-a[h])*l*l+(3*s[h]-o[h]-3*r[h]+a[h])*l*l*l));e.push([...u,s[3]+(r[3]-s[3])*l])}}return e.push(i[i.length-1]),e}function Ae(i,{sides:t=8,uRep:e=1,vLen:n=1,flare:o=0,cap:s=!1,seed:r=0,smooth:a=0}={}){a>1&&(i=E2(i,a));const c=[],l=[],u=[],h=[],f=new z,d=new z(1,0,0),v=new z;let g=0;const p=i.map(y=>new z(y[0],y[1],y[2]));for(let y=0;y<p.length;y++){const x=p[Math.max(0,y-1)],T=p[Math.min(p.length-1,y+1)];f.subVectors(T,x).normalize(),y===0?d.set(Math.abs(f.x)>.9?0:1,0,Math.abs(f.x)>.9?1:0):g+=p[y].distanceTo(p[y-1])/n,d.addScaledVector(f,-d.dot(f)).normalize(),v.crossVectors(f,d);const b=i[y][3];for(let A=0;A<=t;A++){const w=A/t*Math.PI*2,S=o?1+o*Math.exp(-y*1.1)*(.5+.5*Math.cos(w*5+r))*1.4:1,M=Math.cos(w),P=Math.sin(w),N=d.x*M+v.x*P,U=d.y*M+v.y*P,F=d.z*M+v.z*P;c.push(p[y].x+N*b*S,p[y].y+U*b*S,p[y].z+F*b*S),l.push(N,U,F),u.push(A/t*e,g)}}const m=t+1;for(let y=0;y<p.length-1;y++)for(let x=0;x<t;x++){const T=y*m+x;h.push(T,T+1,T+m,T+1,T+m+1,T+m)}if(s)for(const[y,x]of[[0,!0],[p.length-1,!1]]){const T=c.length/3,b=p[y];c.push(b.x,b.y,b.z),f.subVectors(p[Math.min(p.length-1,y+1)],p[Math.max(0,y-1)]).normalize(),x&&f.negate(),l.push(f.x,f.y,f.z),u.push(.5,.5);for(let A=0;A<t;A++){const w=y*m+A;x?h.push(T,w+1,w):h.push(T,w,w+1)}}const _=new Re;return _.setAttribute("position",new ce(c,3)),_.setAttribute("normal",new ce(l,3)),_.setAttribute("uv",new ce(u,2)),_.setIndex(h),_}function je(i,t,e,n=e,o=8,s={}){return Ae([[...i,e],[(i[0]+t[0])/2,(i[1]+t[1])/2,(i[2]+t[2])/2,(e+n)/2],[...t,n]],{sides:o,cap:!0,...s})}function Eo(i,t){const e=i.attributes.position,n=i.attributes.normal,o=new Map;for(let s=0;s<e.count;s++){const r=`${e.getX(s).toFixed(3)},${e.getY(s).toFixed(3)},${e.getZ(s).toFixed(3)}`,a=o.get(r)||[0,0,0];a[0]+=n.getX(s),a[1]+=n.getY(s),a[2]+=n.getZ(s),o.set(r,a)}for(let s=0;s<e.count;s++){const r=e.getX(s),a=e.getY(s),c=e.getZ(s),l=o.get(`${r.toFixed(3)},${a.toFixed(3)},${c.toFixed(3)}`),u=Math.hypot(l[0],l[1],l[2])||1,h=t(r,a,c);e.setXYZ(s,r+l[0]/u*h,a+l[1]/u*h,c+l[2]/u*h)}return i.computeVertexNormals(),i}const Je={cone(i,t,e,n,o=0,s=.05){const r=t[0]-i[0],a=t[1]-i[1],c=t[2]-i[2],l=1/(r*r+a*a+c*c||1e-9);return{bone:o,k:s,d(u,h,f){const d=u-i[0],v=h-i[1],g=f-i[2];let p=(d*r+v*a+g*c)*l;p=p<0?0:p>1?1:p;const m=d-r*p,_=v-a*p,y=g-c*p;return Math.sqrt(m*m+_*_+y*y)-(e+(n-e)*p)}}},ellipsoid(i,t,e=0,n=.05,o=!1,s=0){const r=Math.cos(-s),a=Math.sin(-s);return{bone:e,k:n,sub:o,d(c,l,u){const h=c-i[0];let f=l-i[1],d=u-i[2];if(s){const p=f*r-d*a;d=f*a+d*r,f=p}const v=Math.hypot(h/t[0],f/t[1],d/t[2]),g=Math.hypot(h/(t[0]*t[0]),f/(t[1]*t[1]),d/(t[2]*t[2]));return g<1e-6?-Math.min(t[0],t[1],t[2]):v*(v-1)/g}}},box(i,t,e=.02,n=0,o=.03,s=!1){return{bone:n,k:o,sub:s,d(r,a,c){const l=Math.abs(r-i[0])-t[0]+e,u=Math.abs(a-i[1])-t[1]+e,h=Math.abs(c-i[2])-t[2]+e;return Math.hypot(Math.max(l,0),Math.max(u,0),Math.max(h,0))+Math.min(Math.max(l,u,h),0)-e}}},fn(i,t=0,e=.03,n=!1){return{bone:t,k:e,sub:n,d:i}}};function zr(i,t,e,n){let o=1e9;for(let s=0;s<i.length;s++){const r=i[s];let a=r.d(t,e,n);const c=r.k;if(r.sub){a=-a;const l=Math.max(c-Math.abs(o-a),0)/c;o=Math.max(o,a)+l*l*c*.25}else{const l=Math.max(c-Math.abs(o-a),0)/c;o=Math.min(o,a)-l*l*c*.25}}return o}function wc(i,t,e,n,{detail:o=null,bones:s=0,soft:r=.09,color:a=null}={}){const c=Math.ceil((e[0]-t[0])/n)+1,l=Math.ceil((e[1]-t[1])/n)+1,u=Math.ceil((e[2]-t[2])/n)+1,h=new Float32Array(c*l*u).fill(1),f=(w,S,M)=>w+c*(S+l*M),d=o?(w,S,M)=>zr(i,w,S,M)+o(w,S,M):(w,S,M)=>zr(i,w,S,M),v=5,g=n*v*.9+.03;for(let w=0;w<u;w+=v)for(let S=0;S<l;S+=v)for(let M=0;M<c;M+=v){const P=zr(i,t[0]+(M+v/2)*n,t[1]+(S+v/2)*n,t[2]+(w+v/2)*n),N=Math.abs(P)>g*1.6;for(let U=w;U<Math.min(w+v,u);U++)for(let F=S;F<Math.min(S+v,l);F++)for(let Y=M;Y<Math.min(M+v,c);Y++)h[f(Y,F,U)]=N?P:d(t[0]+Y*n,t[1]+F*n,t[2]+U*n)}const p=new Int32Array(c*l*u).fill(-1),m=[],_=[];for(let w=0;w<u-1;w++)for(let S=0;S<l-1;S++)for(let M=0;M<c-1;M++){let P=0;for(let k=0;k<8;k++)h[f(M+(k&1),S+(k>>1&1),w+(k>>2))]<0&&(P|=1<<k);if(P===0||P===255)continue;let N=0,U=0,F=0,Y=0;for(let k=0;k<8;k++)for(let J=0;J<3;J++){if(k&1<<J)continue;const X=k|1<<J;if((P>>k&1)===(P>>X&1))continue;const Q=h[f(M+(k&1),S+(k>>1&1),w+(k>>2))],ft=h[f(M+(X&1),S+(X>>1&1),w+(X>>2))],I=Q/(Q-ft);N+=(k&1)+(J===0?I:0),U+=(k>>1&1)+(J===1?I:0),F+=(k>>2)+(J===2?I:0),Y++}p[f(M,S,w)]=m.length/3,m.push(t[0]+(M+N/Y)*n,t[1]+(S+U/Y)*n,t[2]+(w+F/Y)*n)}const y=(w,S,M,P,N)=>{w<0||S<0||M<0||P<0||(N?_.push(w,M,S,w,P,M):_.push(w,S,M,w,M,P))};for(let w=1;w<u-1;w++)for(let S=1;S<l-1;S++)for(let M=1;M<c-1;M++){const P=h[f(M,S,w)]<0;P!==h[f(M+1,S,w)]<0&&y(p[f(M,S-1,w-1)],p[f(M,S,w-1)],p[f(M,S,w)],p[f(M,S-1,w)],!P),P!==h[f(M,S+1,w)]<0&&y(p[f(M-1,S,w-1)],p[f(M-1,S,w)],p[f(M,S,w)],p[f(M,S,w-1)],!P),P!==h[f(M,S,w+1)]<0&&y(p[f(M-1,S-1,w)],p[f(M,S-1,w)],p[f(M,S,w)],p[f(M-1,S,w)],!P)}const x=m.length/3,T=new Float32Array(x*3),b=n*.35;for(let w=0;w<x;w++){const S=m[w*3],M=m[w*3+1],P=m[w*3+2],N=d(S+b,M,P)-d(S-b,M,P),U=d(S,M+b,P)-d(S,M-b,P),F=d(S,M,P+b)-d(S,M,P-b),Y=Math.hypot(N,U,F)||1;T[w*3]=N/Y,T[w*3+1]=U/Y,T[w*3+2]=F/Y}const A=new Re;if(A.setAttribute("position",new ce(m,3)),A.setAttribute("normal",new ue(T,3)),A.setAttribute("uv",new ue(new Float32Array(x*2),2)),a){const w=new Float32Array(x*3);for(let S=0;S<x;S++){const M=a(m[S*3],m[S*3+1],m[S*3+2],T[S*3],T[S*3+1],T[S*3+2]);w[S*3]=M[0],w[S*3+1]=M[1],w[S*3+2]=M[2]}A.setAttribute("color",new ue(w,3))}if(A.setIndex(_),s){const w=new Uint16Array(x*4),S=new Float32Array(x*4),M=new Float32Array(s);for(let P=0;P<x;P++){M.fill(0);let N=1e9;const U=m[P*3],F=m[P*3+1],Y=m[P*3+2],k=i.map(Q=>Q.sub?1e9:Q.d(U,F,Y));for(const Q of k)Q<N&&(N=Q);for(let Q=0;Q<i.length;Q++){if(i[Q].sub)continue;const ft=Math.max(0,1-(k[Q]-N)/r);M[i[Q].bone]=Math.max(M[i[Q].bone],ft*ft)}let J=0;const X=[];for(let Q=0;Q<4;Q++){let ft=-1;for(let I=0;I<s;I++)!X.includes(I)&&M[I]>0&&(ft<0||M[I]>M[ft])&&(ft=I);if(ft<0)break;X.push(ft),J+=M[ft]}for(let Q=0;Q<X.length;Q++)w[P*4+Q]=X[Q],S[P*4+Q]=M[X[Q]]/J}A.setAttribute("skinIndex",new ue(w,4)),A.setAttribute("skinWeight",new ue(S,4))}return A.computeBoundingSphere(),A.computeBoundingBox(),A}const{SPAWN_POS:Ko,CABIN_POS:qe,PORTAL_POS:ui,LANDMARKS:Wr}=Dt,Wa=440,Xa=220;function Ks(i,t,e,n,o,s){const r=o-e,a=s-n,c=Zi(((i-e)*r+(t-n)*a)/(r*r+a*a||1),0,1);return Math.hypot(i-e-r*c,t-n-a*c)}const T2=[[[0,22],[-14,25],[-34,22]],[[0,22],[16,23],[38,18]],[[0,-8],[-22,-4],[-40,-14],[-58,-18]],[[0,-8],[24,-10],[44,-20],[62,-26]],[[0,-34],[-10,-50],[-24,-64]],[[0,-34],[14,-56],[32,-78]],[[-34,22],[-62,34],[-92,54]],[[38,18],[64,38],[88,64]],[[-24,-64],[-56,-72],[-86,-88]],[[62,-26],[82,-56],[94,-92]]];function gh(i,t){let e=1e9;for(const n of T2)for(let o=0;o<n.length-1;o++)e=Math.min(e,Ks(i,t,n[o][0],n[o][1],n[o+1][0],n[o+1][1]));return e}const A2=Wr.map(i=>Zi(ds(i.x*.022+3.1,i.z*.022-1.7,3,2,.5,101)*2.1*.55,-.35,1.35));function Vn(i,t){let e=ds(i*.02,t*.02,4,2.05,.5,101)*2.85;e+=Z0(i*.036+7.2,t*.036-4.1,2,2.1,.5,404)*.9-.35,e=ni(e,0,1-ze(6,16,Math.hypot(i-Ko.x,t-Ko.z))),e=ni(e,0,1-ze(7.5,15.5,Math.hypot(i-qe.x,t-qe.z)));const n=Math.hypot(i-ui.x,t-ui.z);e=ni(e,0,1-ze(10.5,22,n)),e=ni(e,0,1-ze(3,7.5,Ks(i,t,Ko.x,Ko.z+2,qe.x,qe.z+3))),e=ni(e,0,1-ze(2.6,7,Ks(i,t,qe.x,qe.z-3.5,ui.x,ui.z+6)));for(let r=0;r<Wr.length;r++){const a=Wr[r],c=Math.hypot(i-a.x,t-a.z);c<13&&(e=ni(e,A2[r],1-ze(6,12.5,c)))}const o=ds(i*.035+11.4,t*.035-8.2,2,2,.5,888)*6,s=Math.max(Math.abs(i),Math.abs(t))+o*.5;if(s>108){const r=ze(108,139,s);e+=r*r*21*(.72+.58*Z0(i*.055,t*.055,3,2,.5,909))}return Math.abs(i-qe.x)<3.55&&t>qe.z-3.05&&t<qe.z+5.75&&(e=Math.max(e,.06*(1-ze(qe.z+5.15,qe.z+5.75,t)))),n<7.8&&(e=Math.max(e,.08*(1-ze(7.1,7.8,n)))),e}function vh(i,t){const e=Vn(i,t),n=Math.hypot(i,t);if(n<140)return e;const o=ze(140,215,n);return e+o*(16+34*Z0(i*.014+3,t*.014,4,2.1,.5,77))}function C2(){const i=Xa+1,t=new Rn(Wa,Wa,Xa,Xa);t.rotateX(-Math.PI/2);const e=t.attributes.position,n=new Float32Array(i*i*4);for(let d=0;d<e.count;d++){const v=vh(e.getX(d),e.getZ(d));e.setY(d,v),n[d*4]=v,n[d*4+3]=1}t.computeVertexNormals();const o=new Uint16Array(i*i*4);for(let d=0;d<o.length;d++)o[d]=Ad.toHalfFloat(n[d]);const s=new fs(o,i,i,Cn,Ni);s.magFilter=s.minFilter=vn,s.needsUpdate=!0;const r=512,a=Dt.WORLD_SIZE,c=new Uint8Array(r*r*4);for(let d=0;d<r;d++)for(let v=0;v<r;v++){const g=((v+.5)/r-.5)*a,p=((d+.5)/r-.5)*a,m=ds(g*.22,p*.22,2,2,.5,611)*1.3,_=Math.min(Ks(g,p,Ko.x,Ko.z+2,qe.x,qe.z+4),Ks(g,p,qe.x,qe.z-3.5,ui.x,ui.z+5.5));let y=1-ze(.9,2.7,_+m);y=Math.max(y,(1-ze(.4,1.7,gh(g,p)+m*.9))*.85);let x=1-ze(6.5,11,Math.hypot(g-ui.x,p-ui.z)+m);for(const M of Wr)x=Math.max(x,(1-ze(2,6,Math.hypot(g-M.x,p-M.z)+m))*.85);const T=Math.abs(g-qe.x)<3.9&&p>qe.z-3.4&&p<qe.z+5.6,b=1-ze(4.5,8,Math.hypot((g-qe.x)*.9,p-qe.z-1)+m),A=ze(-.12,.42,ds(g*.055,p*.055,3,2,.5,512));let w=(1-y)*(1-x*.9)*(1-b*.8)*(.45+.55*A);T&&(w=0);const S=(d*r+v)*4;c[S]=Zi(Math.max(y,b*.6),0,1)*255,c[S+1]=Zi(x,0,1)*255,c[S+2]=Zi(A,0,1)*255,c[S+3]=Zi(w,0,1)*255}const l=new fs(c,r,r);l.magFilter=l.minFilter=vn,l.needsUpdate=!0;const u=ph(),h=new Ki({roughness:1,metalness:0});h.customProgramCacheKey=()=>"ecos-ground",h.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTime:Ge.uTime,uCorruption:Ge.uCorruption,tMask:{value:l},tA:{value:u.litter.map},tAn:{value:u.litter.normalMap},tB:{value:u.moss.map},tBn:{value:u.moss.normalMap},tC:{value:u.mud.map},tCn:{value:u.mud.normalMap},tD:{value:u.rock.map},tDn:{value:u.rock.normalMap}}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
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
            float dp = length(p - vec2(${ui.x.toFixed(1)}, ${ui.z.toFixed(1)}));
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
        totalEmissiveRadiance += mix(vec3(0.95, 0.24, 0.04), vec3(0.85, 0.09, 0.045), smoothstep(0.6, 1.0, uCorruption)) * gCrack;`)};const f=new De(t,h);return f.receiveShadow=!0,f.matrixAutoUpdate=!1,{mesh:f,heightTex:s,maskTex:l,maskSpan:a,size:Wa}}function R2(i){const t=new fn({side:En,depthWrite:!1,fog:!1,uniforms:{uTime:Ge.uTime,uCorruption:Ge.uCorruption,uFog:{value:i.color}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,fragmentShader:`
      varying vec3 vDir;
      uniform float uTime; uniform float uCorruption; uniform vec3 uFog;
      ${Sc}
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
        vec3 body = mix(vec3(0.0055, 0.0085, 0.0145), vec3(0.018, 0.0050, 0.0045), hell) + lit;

        col += surf * disc * mix(1.55, 1.7, ecl);
        float halo = exp(-max(mr - 1.0, 0.0) * 0.75) * 0.14 + exp(-max(mr - 1.0, 0.0) * 0.10) * 0.040;
        col += glowCol * halo * (1.0 - disc) * step(0.0, md);
        // Burning corona once totality nears
        float an = atan(m.y, m.x);
        float cor = exp(-abs(mr - 1.02) * 7.0) * (0.6 + 0.8 * n2(vec2(an * 3.0, uTime * 0.25)));
        col += vec3(1.8, 0.42, 0.10) * cor * ecl;
        col = mix(col, body, cloud * 0.90 * smoothstep(0.0, 0.10, up));

        // Vertical wound tearing the zenith open in the final phases
        float tear = abs(d.x + (fbm(vec2(d.y * 7.0, 2.0)) - 0.5) * 0.22);
        float rift = smoothstep(0.55, 1.0, c) * smoothstep(0.22, 0.75, up);
        col += vec3(0.55, 0.10, 0.05) * rift * (exp(-tear * 90.0) * 1.6 + exp(-tear * 14.0) * 0.16);

        // Dissolve into the exact fog colour at the horizon
        float haze = exp(-up * 9.5);
        col = mix(col, fogTint(d, uFog), haze);
        gl_FragColor = vec4(max(col, 0.0), 1.0);
      }`}),e=new De(new Ui(100,32,20),t);return e.frustumCulled=!1,e.renderOrder=-10,e}function Jl(i,t,e,n,o,s,r,a){const c=t+n/2,l=e+o-2,u=(d,v,g,p,m,_)=>{const y=Math.max(5,Math.round(p/2.1));let x=d,T=v,b=g;const A=(s()-.5)*.01-Math.sign(Math.cos(g))*.004,w=[];for(let S=0;S<=y;S++)w.push([x,T,b,S/y]),b+=A+(s()-.5)*.03,x+=Math.cos(b)*(p/y),T+=Math.sin(b)*(p/y);i.strokeStyle="#3a2a1c",i.lineWidth=Math.max(1.2,m*.16),i.beginPath(),w.forEach(([S,M],P)=>i[P?"lineTo":"moveTo"](S,M)),i.stroke(),i.lineWidth=1.35;for(const[S,M,P,N]of w)for(let U=0;U<3;U++)if(!(s()>r))for(const F of[-1,1]){const[Y,k,J]=a[Math.floor(s()*a.length)],X=_*(.55+N*.55)*(.72+s()*.56);i.strokeStyle=`rgb(${Y*X|0},${k*X|0},${J*X|0})`;const Q=P+F*(.35+s()*.62),ft=m*(.75+s()*.5)*(1-N*N*.55);i.beginPath(),i.moveTo(S,M),i.lineTo(S+Math.cos(Q)*ft,M+Math.sin(Q)*ft),i.stroke()}return w},h=u(c,l,-Math.PI/2,o*.95,17,.8),f=27;for(let d=o*.05;d<o*.92;d+=f*(.8+s()*.45)){const v=d/(o*.95),[g,p,m]=h[Math.min(h.length-1,Math.floor(v*h.length))];for(const _ of[-1,1]){if(s()>r+.25)continue;const y=n*.52*Math.pow(1-v,.68)*(.55+.45*Math.min(1,v*5))*(.72+s()*.36);if(y<14)continue;const x=m+_*(.72+s()*.22),T=u(g,p,x,y,15,.85+s()*.3);for(let b=.28+s()*.1;b<.85;b+=.17+s()*.08){const[A,w,S]=T[Math.floor(b*T.length)],M=y*.36*(1-b*.6);M>16&&u(A,w,S+(s()<.5?-1:1)*(.6+s()*.25),M,12,.95+s()*.3)}}}}function P2(i,t,e,n,o,s){const r=t+n/2,a=34;for(let c=0;c<a;c++){const l=c/a,u=e+o-4-l*(o-14),h=n*.47*Math.sin(Math.min(1,l*1.9+.22)*Math.PI*.5)*Math.pow(1-l,.62);for(const f of[-1,1]){const d=78+s()*34+l*24;i.fillStyle=`rgb(${d*.66|0},${d|0},${d*.34|0})`;const v=11;for(let g=0;g<v;g++){const p=g/v,m=r+f*h*p,_=u-h*p*.3+p*p*5,y=7.5*(1-p*.75);i.beginPath(),i.ellipse(m,_-y*.4,2.8*(1-p*.4),y,f*.35,0,Math.PI*2),i.ellipse(m,_+y*.4,2.6*(1-p*.4),y*.8,-f*.35,0,Math.PI*2),i.fill()}}}i.strokeStyle="#46502a",i.lineWidth=3,i.beginPath(),i.moveTo(r,e+o),i.lineTo(r,e+12),i.stroke()}function L2(i){const e=document.createElement("canvas");e.width=1024*2,e.height=1024;const n=e.getContext("2d",{willReadFrequently:!0});n.lineCap="round";const o=ln(90210);Jl(n,0,0,640,1024,o,.74,[[62,88,60],[48,76,54],[80,100,62],[66,86,68]]),Jl(n,660,0,500,1024,o,.55,[[70,78,50],[92,84,52],[54,66,44]]),P2(n,1200,0,460,1024,o);const r=n.createLinearGradient(1700,0,1024*2,0);r.addColorStop(0,"#2b211b"),r.addColorStop(.5,"#5a4a3f"),r.addColorStop(1,"#2b211b"),n.fillStyle=r,n.fillRect(1690,0,358,1024);for(let u=0;u<900;u++)n.fillStyle=o()<.6?"rgba(14,9,7,0.35)":"rgba(140,120,104,0.16)",n.fillRect(1690+o()*358,o()*1024,2+o()*5,10+o()*60);const c=n.getImageData(0,0,1024*2,1024).data;for(let u=0;u<c.length;u+=4)if(c[u+3]<8){const h=u/4%2048;c[u]=h<1190?38:58,c[u+1]=h<1190?54:84,c[u+2]=h<1190?34:30}const l=new fs(c,1024*2,1024);return l.flipY=!0,l.colorSpace=rn,l.generateMipmaps=!0,l.minFilter=hi,l.magFilter=vn,l.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),l.needsUpdate=!0,l}const ho=2048,Ei={bough:[0,640/ho],sparse:[660/ho,1160/ho],fern:[1200/ho,1660/ho],bark:[1700/ho,2040/ho]};function Os(i,t,e,n,o,s,r,a,c,l,u,h,f){const d=Math.cos(o),v=Math.sin(o),[g,p]=l,m=[];let _=0,y=0,x=s;for(let w=0;w<=u;w++){const S=w/u,M=a*.5*(.55+.45*Math.sin(Math.min(1,S*1.6)*Math.PI*.5));m.push([_,y,M,S]),x-=c/u,_+=Math.cos(x)*(r/u),y+=Math.sin(x)*(r/u)}const T=(w,S)=>{const[M,P,N]=w,U=S*N,F=Math.abs(S)*N*f;return[t+d*M-v*U,e+P-F,n+v*M+d*U]},b=(w,S)=>{const M=w[0],P=w[2],N=Math.hypot(M,P)||1,U=.55+S*.35,F=.75,Y=Math.hypot(U,F);return[M/N*U/Y,F/Y,P/N*U/Y]},A=f>0?[[-1,0],[0,1]]:[[-1,1]];for(let w=0;w<u;w++)for(const[S,M]of A){const P=[[m[w],S],[m[w],M],[m[w+1],M],[m[w],S],[m[w+1],M],[m[w+1],S]];for(const[N,U]of P){const F=T(N,U),Y=b(F,N[3]);i.pos.push(...F),i.nor.push(...Y),i.uv.push(g+(p-g)*(U*.5+.5),N[3]*.985+.004);const k=h*(.42+.58*N[3]);i.col.push(k,k,k)}}}function Xr(i){const t=new Re;return t.setAttribute("position",new ce(i.pos,3)),t.setAttribute("normal",new ce(i.nor,3)),t.setAttribute("uv",new ce(i.uv,2)),t.setAttribute("color",new ce(i.col,3)),t}function Ql(i,t){const e=ln(i),{H:n,r0:o,crown:s,width:r,whorls:a,per:c,sparse:l}=t,u=[e()*.5-.25,e()*.5-.25],h=T=>{const b=T/n;return[u[0]*b*b*1.6,u[1]*b*b*1.6]},f=[],d=11;for(let T=0;T<=d;T++){const b=Math.pow(T/d,1.5),A=b*n-(T===0?.35:0),[w,S]=h(Math.max(0,A));f.push([w,A,S,o*Math.pow(1-b,.85)*(1+.5*Math.exp(-A*2.2))+.012])}const v=[Ae(f,{sides:11,uRep:2,vLen:2.6,flare:.55,seed:i%7})],g=11;for(let T=0;T<g;T++){const b=.9+e()*(s+1.6),A=e()*Math.PI*2,[w,S]=h(b),M=.35+e()*1.5,P=Math.cos(A),N=Math.sin(A),U=.08+e()*.35;v.push(Ae([[w,b,S,.036],[w+P*M*.5,b+.05-U*.2,S+N*M*.5,.022],[w+P*M+(e()-.5)*.2,b-U,S+N*M+(e()-.5)*.2,.006]],{sides:4,vLen:2}))}const p={pos:[],nor:[],uv:[],col:[]},m={pos:[],nor:[],uv:[],col:[]};for(let T=0;T<a;T++){const b=(T+e()*.6)/a,A=s+(n-s-.25)*Math.pow(b,.92),w=Math.pow(1-b,.78)*(.86+e()*.28)*(.55+.45*Math.min(1,b*6+.3)),S=Math.max(3,Math.round(c*(1-b*.45))),M=e()*Math.PI*2,[P,N]=h(A);for(let U=0;U<S;U++){if(l&&e()<.22)continue;const F=M+U/S*Math.PI*2+(e()-.5)*.5,Y=Math.max(.35,r*w*(.78+e()*.4)),k=Ce.lerp(-.05,.75,Math.pow(b,1.6))+(e()-.5)*.22,J=l||e()<.14?Ei.sparse:Ei.bough,X=Y*(J===Ei.bough?.7:.55)+.22,Q=.72+e()*.5;Os(p,P,A,N,F,k,Y,X,.62+e()*.35,J,3,Q,.42),U%2===0&&Os(m,P,A,N,F,k,Y*1.08,X*1.75,.7,J,2,Q,.4)}}Os(p,h(n-1)[0],n-1,h(n-1)[1],0,1.45,1.35,.55,.05,Ei.sparse,2,1,.3),Os(p,h(n-1)[0],n-1,h(n-1)[1],1.6,1.45,1.35,.55,.05,Ei.sparse,2,1,.3);const _=Xr(p),y=Ae(f.filter((T,b)=>b%3===0||b===d),{sides:5}).toNonIndexed(),x=y.attributes.uv;for(let T=0;T<x.count;T++)x.setXY(T,Ei.bark[0]+.01+(Ei.bark[1]-Ei.bark[0]-.02)*(x.getX(T)%1.0001),.02+x.getY(T)*.12%.95);return{trunk:pi(v),foliage:_,mid:pi([Xr(m),y]),H:n,width:r}}function D2(i){const t=ln(i),e=[],n=(o,s,r,a,c)=>{const l=[[o[0],o[1],o[2],a]];let[u,h,f]=o,[d,v,g]=s;const p=c===0?8:5,m=[];for(let _=1;_<=p;_++){d+=(t()-.5)*(c?.55:.24),v+=(t()-.35)*(c?.35:.1),g+=(t()-.5)*(c?.55:.24);const y=Math.hypot(d,v,g);d/=y,v/=y,g/=y,u+=d*(r/p),h+=v*(r/p),f+=g*(r/p);const x=_/p;l.push([u,h,f,a*(1-x*.82)+.004]),c<3&&x>(c?.25:.38)&&t()<(c?.6:.95)&&m.push([[u,h,f],[d,v,g],x])}e.push(Ae(l,{sides:c===0?10:c===1?6:4,uRep:c===0?2:1,vLen:2,flare:c===0?.8:0,seed:i}));for(const[_,y,x]of m){const T=t()*Math.PI*2,b=.75+t()*.6;n(_,[y[0]+Math.cos(T)*b,y[1]*.5+.18+t()*.3,y[2]+Math.sin(T)*b],r*(.44+t()*.2)*(1.15-x*.5),a*(1-x*.75)*.62,c+1)}};return n([0,-.3,0],[.06,1,.02],6.4,.3,0),pi(e)}function I2(i){const t=ln(i),e=t()*50,n=new tr(1,4),o=Array.from({length:9},()=>[new z(t()-.5,t()*.8-.25,t()-.5).normalize(),.68+t()*.22]),s=n.attributes.position,r=new z;for(let a=0;a<s.count;a++){r.fromBufferAttribute(s,a);for(const[c,l]of o){const u=r.dot(c)-l;u>0&&r.addScaledVector(c,-u*.86)}s.setXYZ(a,r.x,r.y*.78,r.z)}return n.computeVertexNormals(),Eo(n,(a,c,l)=>Math.sin(a*5+e)*Math.sin(c*6+e)*Math.sin(l*5.5)*.045)}function U2(i){const t=ln(i),e=[];for(let o=0;o<=8;o++){const s=o/8;e.push([(s-.5)*6.2,Math.sin(s*3+i)*.05,Math.sin(s*2.2)*.22,.3-s*.11+(o===0?.1:0)])}const n=[Ae(e,{sides:12,uRep:2,vLen:2.4,cap:!0})];for(let o=0;o<7;o++){const s=(t()-.3)*4.4,r=t()*Math.PI-.2,a=.3+t()*.8;n.push(Ae([[s,0,.1,.06],[s+.1,Math.sin(r)*a*.6,Math.cos(r)*a*.6,.04],[s+.25,Math.sin(r)*a,Math.cos(r)*a,.012]],{sides:5,vLen:2}))}for(let o=0;o<9;o++){const s=o/9*Math.PI*2+t(),r=.6+t()*.5;n.push(Ae([[-3,0,0,.11],[-3.25,Math.sin(s)*r*.6,Math.cos(s)*r*.6,.06],[-3.1-t()*.3,Math.sin(s)*r,Math.cos(s)*r,.012]],{sides:5,vLen:2}))}return pi(n)}function Br(i,{wind:t=!0,backlight:e=1,card:n=!1}={}){const o=new Ki({map:i,vertexColors:!0,alphaTest:.42,side:Ye,roughness:.78,metalness:0});return o.alphaToCoverage=!0,o.customProgramCacheKey=()=>`foliage${t}${e}${n}`,o.onBeforeCompile=s=>{s.uniforms.uTime=Ge.uTime,s.uniforms.uWind=Ge.uWind,s.uniforms.uTexSize={value:new Ft(i.image.width,i.image.height)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${mh}`).replace("#include <begin_vertex>",`#include <begin_vertex>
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
        #endif`)},o}function N2(i,t,e,n){const o=[256,512],s=new si(o[0],o[1],{colorSpace:rn,generateMipmaps:!0,minFilter:hi,magFilter:vn}),r=new Qr,a=t.width*1.12,c=new Js(-a,a,t.H+.1,-.1,-20,20);r.add(new De(t.trunk,new Fi({map:e})));const l=new Fi({map:n,vertexColors:!0,alphaTest:.3,side:Ye});r.add(new De(t.foliage,l));const u=i.getClearColor(new Kt),h=i.getClearAlpha();i.setClearColor(1054479,0),i.setRenderTarget(s),i.clear(),i.render(r,c),i.setRenderTarget(null),i.setClearColor(u,h),s.texture.image={width:o[0],height:o[1]};const f={pos:[],nor:[],uv:[],col:[]};for(let d=0;d<3;d++){const v=d/3*Math.PI,g=Math.cos(v)*a,p=Math.sin(v)*a;for(const[m,_]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const y=(m*2-1)*g,x=(m*2-1)*p;f.pos.push(y,_*(t.H+.2)-.1,x);const T=Math.hypot(y,x)||1;f.nor.push(y/T*.6,.8,x/T*.6),f.uv.push(m,_),f.col.push(1,1,1)}}return{geo:Xr(f),tex:s.texture}}const F2=30,O2=74;function z2(i,t,e){const n=L2(i),o=wn("bark",{vertexColors:!1,normal:1.1}),s=[Ql(11,{H:13.5,r0:.27,crown:2.3,width:2.9,whorls:25,per:6,sparse:!1}),Ql(29,{H:17,r0:.31,crown:5.4,width:2.5,whorls:24,per:6,sparse:!0})],r=Br(n),a=Br(n,{wind:!1}),c=(x,T,b,A)=>{const w=new Ci(x,T,b);return w.count=0,w.frustumCulled=!1,w.castShadow=A,w.receiveShadow=!0,w.instanceMatrix.setUsage(Wf),t.add(w),w},l=s.map((x,T)=>{const b=e.filter(P=>P.kind===T),A=N2(i,x,o.map,n),w=b.length,S=P=>(P.instanceColor=new Gr(new Float32Array(w*3).fill(1),3),P),M=P=>(P.userData.lod="mid",P);return{list:b,trunk:c(x.trunk,o,w,!0),leaf:S(c(x.foliage,r,w,!0)),mid:S(M(c(x.mid,a,w,!0))),far:S(c(A.geo,Br(A.tex,{wind:!1,backlight:.22,card:!0}),w,!1))}}),u=new se,h=new qn,f=new cn,d=new z,v=new z;for(const x of e)h.setFromEuler(f.set(x.leanX,x.rotY,x.leanZ)),x.matrix=new Float32Array(16),u.compose(d.set(x.x,x.y,x.z),h,v.set(x.scale,x.scale*x.tall,x.scale)).toArray(x.matrix);let g=1e9,p=1e9,m=e.length;function _(x,T){const b=x.count++;if(x.instanceMatrix.array.set(T.matrix,b*16),x.instanceColor){const A=x.instanceColor.array;A[b*3]=T.r,A[b*3+1]=T.g,A[b*3+2]=T.b}}function y(x,T,b=!1){if(!(!b&&Math.hypot(x-g,T-p)<2.5)){g=x,p=T;for(const A of l){A.trunk.count=A.leaf.count=A.mid.count=A.far.count=0;for(const w of A.list){if(w.index>=m&&!w.decor)continue;const S=Math.hypot(w.x-x,w.z-T);S<F2?(_(A.trunk,w),_(A.leaf,w)):S<O2?_(A.mid,w):_(A.far,w)}for(const w of[A.trunk,A.leaf,A.mid,A.far])w.instanceMatrix.clearUpdateRanges(),w.instanceMatrix.addUpdateRange(0,w.count*16),w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.clearUpdateRanges(),w.instanceColor.addUpdateRange(0,w.count*3),w.instanceColor.needsUpdate=!0)}}}return{atlas:n,update:y,setLimit(x){m=x,y(g===1e9?0:g,p===1e9?0:p,!0)}}}function qa(i,t,e,n,{cast:o=!0}={}){const s=new Ci(t,e,n.length),r=new Ie;return n.forEach((a,c)=>{r.position.set(a.x,a.y,a.z),r.rotation.set(a.rx||0,a.rotY||0,a.rz||0),r.scale.set(a.sx??a.scale??1,a.sy??a.scale??1,a.sz??a.scale??1),r.updateMatrix(),s.setMatrixAt(c,r.matrix)}),s.castShadow=o,s.receiveShadow=!0,s.frustumCulled=!1,i.add(s),s}function tu(i,t,{geo:e,count:n,span:o,mat:s,key:r,minVeg:a,height:c,seed:l}){const u=ln(l),h=new d2;for(const g of Object.keys(e.attributes))h.setAttribute(g,e.attributes[g]);e.index&&h.setIndex(e.index);const f=new Float32Array(n*4);for(let g=0;g<n;g++)f[g*4]=u()*o,f[g*4+1]=u()*o,f[g*4+2]=u()*Math.PI*2,f[g*4+3]=u();h.setAttribute("aInst",new Gr(f,4)),h.instanceCount=n;const d=s.onBeforeCompile;s.customProgramCacheKey=()=>`cover-${r}`,s.onBeforeCompile=g=>{d&&d(g),Object.assign(g.uniforms,{uTime:Ge.uTime,uWind:Ge.uWind,uViewer:Ge.uViewer,tHeight:{value:t.heightTex},tMask:{value:t.maskTex}}),g.vertexShader.includes("windAt")||(g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
${mh}`)),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aInst; uniform vec3 uViewer; uniform sampler2D tHeight; uniform sampler2D tMask;
        varying float vTip; varying float vRnd;
        const float SPAN = ${o.toFixed(1)};
        vec2 cvBase; float cvScale; mat2 cvRot;
        float groundY(vec2 p) {
          const float N = ${t.heightTex.image.width.toFixed(1)};
          return texture2D(tHeight, (p / ${t.size.toFixed(1)} + 0.5) * ((N - 1.0) / N) + 0.5 / N).r;
        }
        void coverSetup() {
          cvBase = uViewer.xz + mod(aInst.xy - uViewer.xz, SPAN) - SPAN * 0.5;
          float veg = texture2D(tMask, cvBase / ${t.maskSpan.toFixed(1)} + 0.5).a;
          float edge = 1.0 - smoothstep(SPAN * 0.30, SPAN * 0.49, distance(cvBase, uViewer.xz));
          float keep = smoothstep(${a.toFixed(2)}, ${(a+.28).toFixed(2)}, veg - (aInst.w - 0.5) * 0.42);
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
        transformed.xz += cvBase; transformed.y += groundY(cvBase) - 0.02;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float vTip; varying float vRnd;`)};const v=new De(h,s);return v.frustumCulled=!1,v.receiveShadow=!0,i.add(v),{mesh:v,setFraction:g=>{h.instanceCount=Math.floor(n*g)}}}function B2(i,t,e){const n=ln(5),o=[],s=[],r=[];for(let d=0;d<7;d++){const v=n()*Math.PI*2,g=n()*.13,p=Math.cos(v)*g,m=Math.sin(v)*g,_=v+(n()-.5)*1.6,y=.55+n()*.45,x=.12+n()*.42,T=.013+n()*.01,b=Math.cos(_),A=Math.sin(_),w=o.length/3;for(const S of[0,.38,.72,1]){const M=x*S*S,P=T*(1-S*S*.95);for(const N of S===1?[0]:[-1,1])o.push(p+b*M-A*P*N,y*S,m+A*M+b*P*N),s.push(b*.35-A*N*.35,.86,A*.35+b*N*.35)}r.push(w,w+1,w+3,w,w+3,w+2,w+2,w+3,w+5,w+2,w+5,w+4,w+4,w+5,w+6)}const a=new Re;a.setAttribute("position",new ce(o,3)),a.setAttribute("normal",new ce(s,3)),a.setIndex(r);const c=new Ki({roughness:.72,side:Ye});c.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`vec3 gc = mix(vec3(0.030, 0.042, 0.012), vec3(0.105, 0.112, 0.040), vTip);
         gc = mix(gc, vec3(0.170, 0.128, 0.062) * (0.4 + vTip), step(0.62, fract(vRnd * 7.7)) * 0.75);
         diffuseColor.rgb = gc * mix(0.30, 1.0, vTip);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)};const l=tu(i,t,{geo:a,count:14e3,span:40,mat:c,key:"grass",minVeg:.22,height:.44,seed:71}),u={pos:[],nor:[],uv:[],col:[]};for(let d=0;d<7;d++)Os(u,0,.02,0,d/7*Math.PI*2+n()*.6,1.05-n()*.3,1,.36,1.5,Ei.fern,4,.8+n()*.4,.25);const h=Br(e,{wind:!1}),f=tu(i,t,{geo:Xr(u),count:620,span:58,mat:h,key:"fern",minVeg:.62,height:.92,seed:133});return{setQuality(d){l.setFraction(d),f.setFraction(Math.min(1,d*1.3))}}}function k2(){const i={masonry:[],rock:[],planks:[],wood:[],shingles:[],iron:[],bone:[],cloth:[],glow:[]};let t=0,e=0,n=0,o=0;const s={at(r,a,c,l=0){return t=r,e=a,n=c,o=l,s},add(r,a,c=0,l=0,u=0,h=0,f=0,d=0,v=1){return xe(a,c,l,u,h,f,d,v),xe(a,t,e,n,0,o,0),i[r].push(a),s},world(r,a){const c=Math.cos(o),l=Math.sin(o);return[t+r*c+a*l,n-r*l+a*c]},build(r){const a={masonry:wn("masonry",{triplanar:.42,space:"world",vertexColors:!0,normal:1}),rock:wn("rock",{triplanar:.4,space:"world",vertexColors:!0,normal:1.1}),planks:wn("planks",{vertexColors:!0,normal:1}),wood:wn("deadwood",{vertexColors:!0,normal:1}),shingles:wn("shingles",{vertexColors:!0,normal:1.1}),iron:wn("rust",{triplanar:1.6,space:"world",vertexColors:!0,metalness:.55}),bone:wn("bone",{triplanar:1.3,space:"world",vertexColors:!0}),cloth:wn("cloth",{triplanar:1.1,space:"world",vertexColors:!0,side:Ye}),glow:H2()},c=[];for(const d of Object.keys(i)){if(!i[d].length)continue;const v=pi(i[d]),g=new De(v,a[d]);g.receiveShadow=d!=="glow",g.matrixAutoUpdate=!1,g.name=`static-${d}`,r.add(g),d!=="glow"&&c.push(v.attributes.position.array)}let l=0;for(const d of c)l+=d.length;const u=new Float32Array(l);l=0;for(const d of c)u.set(d,l),l+=d.length;const h=new Re;h.setAttribute("position",new ue(u,3));const f=new De(h,new Fi({side:Ye}));return f.castShadow=!0,f.frustumCulled=!1,f.visible=!1,r.add(f),{proxy:f}}};return s}function H2(){const i=new Fi({vertexColors:!0,toneMapped:!1});return i.customProgramCacheKey=()=>"flame",i.onBeforeCompile=t=>{t.uniforms.uTime=Ge.uTime,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vFl; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vFl = 0.82 + 0.18 * sin(uTime * 9.0 + position.x * 7.0 + position.z * 5.0) * sin(uTime * 5.3 + position.z * 3.0);
      transformed.xz += normal.xz * 0.004 * sin(uTime * 13.0 + position.y * 30.0);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vFl;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= vFl;`)},i}const ei=(i,t,e)=>new Kt(i,t,e);function jo(i,t,e,n,o=.14,s=.022){const r=new ye(s*.85,s*1.15,o,8,1);i.add("bone",_t(r,16777215),t,e+o/2,n);const a=new Ui(.013,6,6);a.scale(1,2.3,1),i.add("glow",_t(a,ei(9,3.6,.9)),t,e+o+.028,n)}function zs(i,t,e,n=.018,o=0){const s=[];for(let r=0;r<=8;r++){const a=r/8;s.push([t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a-Math.sin(a*Math.PI)*o,t[2]+(e[2]-t[2])*a,n])}i.add("cloth",_t(Ae(s,{sides:5}),9403484))}function qr(i,t,e,n,o,s=1){const r=Math.floor((e-n)/(.115*s));for(let a=0;a<r;a++){const c=new Pn(.04*s,.011*s,5,8);c.scale(.7,1.35,1),i.add("iron",_t(c,10129288),t,e-a*.115*s,o,0,a%2*Math.PI*.5,0)}}let Ya=null;function Jo(){return Ya||(Ya=wc([Je.ellipsoid([0,.1,-.015],[.078,.082,.1],0,.02),Je.ellipsoid([0,.045,.055],[.056,.055,.05],0,.03),Je.box([0,-.005,.066],[.036,.03,.03],.012,0,.02),Je.cone([-.058,.055,.05],[-.062,.05,-.01],.012,.01,0,.015),Je.cone([.058,.055,.05],[.062,.05,-.01],.012,.01,0,.015),Je.ellipsoid([-.029,.068,.102],[.02,.018,.026],0,.01,!0),Je.ellipsoid([.029,.068,.102],[.02,.018,.026],0,.01,!0),Je.ellipsoid([0,.036,.108],[.01,.016,.02],0,.008,!0),Je.box([0,-.006,.1],[.03,.0022,.012],.001,0,.004,!0)],[-.1,-.06,-.14],[.1,.2,.13],.0165,{color:(i,t,e)=>{const n=Math.min(Math.hypot(Math.abs(i)-.029,t-.068),Math.hypot(i,t-.036)+.008),o=e>.05?Ce.smoothstep(n,.01,.026)*.92+.08:1;return[o,o,o]}})),Ya.clone()}function G2(i,t,e,n,o){const s=ln(4107);i.at(t,0,e);const r=(I,st,ct,R)=>n.push({type:"box",minX:t+I,maxX:t+st,minZ:e+ct,maxZ:e+R}),a=[10256227,9072728,10717808,8218194],c=I=>I[Math.floor(s()*I.length)],l=(I,st,ct,R,rt,Rt)=>{const at=[],bt=()=>(s()-.5)*.022;for(let Tt=0;Tt<=5;Tt++){const V=Tt/5;at.push([I+(R-I)*V+bt(),st+bt(),ct+(rt-ct)*V+bt(),Rt*(1.04-V*.08)])}i.add("wood",_t(Ae(at,{sides:10,uRep:1,vLen:1.7,cap:!0}),c(a)))},u=(I,st,ct,R,rt,Rt,Mt=0,at=0,bt=0,Tt=16777215,V="x",B=.012)=>i.add("planks",_t(Mo(be(I,st,ct,B,3,Math.floor(s()*1e5)),.72,V!=="x"),Tt),R,rt,Rt,Mt,at,bt),h=.158,f=.292,d=11;for(let I=0;I<d;I++){const st=.17+I*f,ct=.34+s()*.1,R=st+f*.5;if(st>1.3&&st<2.25?(l(-3.5-ct,st,-3,-.72,-3,h),l(.72,st,-3,3.5+ct,-3,h)):l(-3.5-ct,st,-3,3.5+ct,-3,h),st<2.36?(l(-3.5-ct,st,3,-1.22,3,h),l(1.22,st,3,3.5+ct,3,h)):l(-3.5-ct,st,3,3.5+ct,3,h),I!==d-1)for(const rt of[-1,1])R>1.35&&R<2.2?(l(rt*3.5,R,-3-ct,rt*3.5,rt<0?-1.95:-.95,h),l(rt*3.5,R,rt<0?-.55:.35,rt*3.5,3+ct,h)):l(rt*3.5,R,-3-ct,rt*3.5,3+ct,h)}r(-3.68,3.68,-3.2,-2.82),r(-3.68,-3.32,-3.2,3.2),r(3.32,3.68,-3.2,3.2),r(-3.68,-1.22,2.82,3.2),r(1.22,3.68,2.82,3.2);const v=(I,st,ct,R,rt,Rt)=>{const Mt=Math.cos(Rt),at=Math.sin(Rt),bt=(Tt,V,B,K,L=0,pt=.34,ot=7165508)=>u(Tt,V,pt,I+B*Mt,st+K,ct-B*at,0,Rt,L,ot);bt(R+.22,.09,0,rt/2+.03),bt(R+.3,.08,0,-rt/2-.03,0,.42),bt(.09,rt+.1,-R/2-.04,0),bt(.09,rt+.1,R/2+.04,0),bt(.035,rt,0,0,0,.05),bt(R,.035,0,.02,0,.05)};v(0,1.78,-3,1.36,.92,0),v(-3.5,1.78,-1.25,1.36,.86,Math.PI/2),v(3.5,1.78,-.3,1.26,.86,Math.PI/2);for(const[I,st]of[[-1,-1.25],[1,-.3]])u(.05,.17,1.75,I*3.7,1.62,st,.16,0,0,12101780,"z"),u(.05,.15,1.7,I*3.72,1.96,st,-.11,0,0,10522752,"z");for(let I=0;I<17;I++){const st=-3.28+I*.41;u(.4,.09,6,st,.018+s()*.006,0,0,0,(s()-.5)*.008,c([10323048,9270877,11572856]),"z",.008)}for(let I=0;I<9;I++)u(7.3+s()*.12,.09,.255,(s()-.5)*.08,.015+s()*.008,3.24+I*.262,0,(s()-.5)*.008,0,c([10524038,9142901,11774104]),"x",.012);u(2.8,.12,.42,0,-.06,5.74,0,.02,0,10129280);const g=new Rn(2.7,1.8,22,14),p=g.attributes.position;for(let I=0;I<p.count;I++)p.setZ(I,.075+Math.abs(Math.sin(p.getX(I)*3+p.getY(I)*4))*.012);g.rotateX(-Math.PI/2),g.computeVertexNormals();const m=new Float32Array(p.count*3);for(let I=0;I<p.count;I++){const st=Math.abs(p.getX(I))/1.35,ct=Math.abs(p.getZ(I))/.9,R=Math.max(st,ct),rt=R>.84?[.3,.22,.13]:R>.72?[.05,.035,.03]:[.24,.035,.028];m.set(rt,I*3)}g.setAttribute("color",new ue(m,3)),i.add("cloth",g,.1,0,.62,0,.06,0);const _=.62,y=5.42,x=5.05;for(const I of[-1,1]){const st=new Rn(9.6,x,24,12),ct=st.attributes.position,R=st.attributes.uv;for(let Tt=0;Tt<ct.count;Tt++){const V=ct.getX(Tt)/9.6,B=.5-ct.getY(Tt)/x;ct.setZ(Tt,-Math.sin((V+.5)*Math.PI)*.09*(.4+B)+Math.sin(V*23+B*9)*.014+B*12%1*0),R.setXY(Tt,V*4.2,(1-B)*2.3)}const rt=st.clone(),Rt=rt.index.array;for(let Tt=0;Tt<Rt.length;Tt+=3)[Rt[Tt],Rt[Tt+1]]=[Rt[Tt+1],Rt[Tt]];rt.computeVertexNormals(),st.computeVertexNormals();const Mt=(Tt,V)=>(Tt.rotateZ(0),Tt.translate(0,-x/2,V),Tt.rotateX(-(Math.PI/2-_)),Tt.rotateY(I*Math.PI/2),Tt);i.add("shingles",_t(Mt(st,.06),16777215),I*0,y,1.05),i.add("planks",_t(Mt(rt,-.04),9075304),0,y,1.05);const at=I*Math.cos(_)*x,bt=y-Math.sin(_)*x;u(.07,.17,9.6,at,bt,1.05,0,0,0,6969932,"z");for(const Tt of[-3.78,5.88])u(x,.2,.06,I*Math.cos(_)*x/2,y-Math.sin(_)*x/2-.02,Tt,0,0,-I*_,6969932);for(let Tt=0;Tt<8;Tt++){const V=-3.3+Tt*1.24;V2(i,[0,y-.14,V],[at*.99,bt-.1,V],.055,c(a))}}l(0,y-.08,-3.9,0,6,.11);for(const I of[-1,1])l(I*3.5,3.4,-3.9,I*3.5,5.7,.13);for(const I of[-3.02,3.02])for(let st=0;st<25;st++){const ct=-3.66+st*.305,R=Math.max(.1,y-.1-Math.abs(ct)*Math.tan(_)-3.2);R<.16||u(.285,R,.05,ct,3.2+R/2,I,0,0,(s()-.5)*.012,c([10128508,8747112,11246988]),"z",.008)}for(const I of[-1.4,1.2])l(-3.5,3.08,I,3.5,I,.12);for(const I of[-3.2,3.2])i.add("wood",_t(Ae([[I,-.2,5.15,.14],[I+.03,1.2,5.15,.115],[I,2.85,5.15,.11]],{sides:9,vLen:1.7}),c(a))),i.add("wood",_t(je([I,2.25,5.15],[I-Math.sign(I)*.6,2.82,5.15],.06,.055,7),c(a))),n.push({type:"cylinder",x:t+I,z:e+5.15,r:.17}),l(I,.92,3.1,I,5.15,.055),l(I,.5,3.1,I,5.15,.045),l(I,.92,5.15,I-Math.sign(I)*1.55,5.15,.055),i.add("wood",_t(je([I-Math.sign(I)*1.55,0,5.15],[I-Math.sign(I)*1.55,1.02,5.15],.06,.055,7),c(a))),r(Math.min(I,I-Math.sign(I)*1.6)-.06,Math.max(I,I-Math.sign(I)*1.6)+.06,5.08,5.22),r(I-.08,I+.08,3.1,5.2);l(-3.7,2.94,5.15,3.7,5.15,.12);for(const I of[-1.24,1.24])u(.13,2.42,.4,I,1.21,3,0,0,0,7165508,"z");u(2.66,.15,.42,0,2.46,3,0,0,.012,7165508);const T=-1.18,b=3.18,A=(I,st,ct,R=0)=>xe(xe(I,st,ct,R),T,0,b,0,-1.98,.02);for(let I=0;I<5;I++)i.add("planks",_t(Mo(A(be(.215,2.22,.05,.012,2,I+60),.12+I*.222,1.16+(I===3?-.03:0)),.72,!0),c([9402982,8219482])));for(const I of[.42,1.85])i.add("iron",_t(A(new $e(1,.07,.066),.55,I),9274752));i.add("iron",_t(A(new Pn(.06,.011,6,14),.98,1.12,.05),11182746));const w=1.25,S=(I,st,ct,R,rt,Rt,Mt=0)=>i.add("masonry",_t(be(I,st,ct,.06,5,Math.floor(s()*1e5)),16777215),R,rt,Rt,0,Mt,0);S(.98,6.1,1.5,-4.08,3,w),S(1.14,.24,1.66,-4.08,6.1,w),S(.44,1.3,.34,-3.14,.65,w-.7),S(.44,1.3,.34,-3.14,.65,w+.7),S(.52,.3,1.82,-3.12,1.4,w),S(.4,1.5,1.1,-3.18,2.3,w),S(.95,.1,1.6,-3,.08,w),i.add("iron",_t(new $e(.03,1.2,1.1),1184016),-3.33,.7,w),u(.44,.09,1.95,-3.06,1.6,w,0,0,0,8020816,"z");for(let I=0;I<4;I++)i.add("wood",_t(je([-3.12+I*.03,.18+I%2*.07,w-.32+I*.05],[-2.98,.2+I%2*.08,w+.3-I*.05],.05,.045,7),2760988));for(let I=0;I<26;I++){const st=new tr(.018+s()*.03,0),ct=s();i.add("glow",_t(st,ei(2.6*ct+.1,.5*ct+.02,.05*ct)),-3.08+(s()-.5)*.26,.15+s()*.07,w+(s()-.5)*.7)}r(-3.42,-2.72,w-.95,w+.95),r(-4.7,-3.5,w-.85,w+.85);for(const[I,st]of[[-.65,.12],[-.52,.07],[.5,.16],[.63,.09]])jo(i,-3,1.645,w+I,st);i.add("bone",Jo(),-3.02,1.7,w-.02,-.1,Math.PI/2+.3,0,1.15);const M=-1.45;for(let I=0;I<4;I++)u(2.92,.055,.262,(s()-.5)*.04,.845,M-.4+I*.268,0,0,0,c([9269847,8086347,10190948]),"x",.01);for(const I of[-1.26,1.26]){for(const st of[-.42,.42])u(.1,.82,.1,I,.42,M+st,0,0,0,7033922,"z");u(.05,.1,.84,I,.72,M,0,0,0,7033922,"z")}r(-1.46,1.46,M-.56,M+.56),i.add("iron",_t(new ye(.075,.095,.07,14),11569754),1.18,.905,M-.25),i.add("iron",_t(new ye(.028,.055,.05,12),11569754),1.18,.965,M-.25);const P=new Ui(.02,8,8);P.scale(1,2.2,1),i.add("glow",_t(P,ei(11,4.6,1.2)),1.18,1.03,M-.25),jo(i,-1.28,.872,M-.32,.17,.028),jo(i,-1.18,.872,M-.38,.08,.026),jo(i,-1.33,.872,M-.2,.05,.03),[[5906200,.2],[2241594,.18],[4930076,.21]].forEach(([I,st],ct)=>i.add("cloth",_t(be(st,.035,.14,.004,1,ct+9),I),-.42+ct*.01,.89+ct*.037,M-.36,0,.3-ct*.28,0)),u(.98,.1,1.96,-2.72,.34,-1.88,0,0,0,7297350,"z"),u(.98,.72,.07,-2.72,.52,-2.82,0,0,0,7297350);for(const I of[-3.15,-2.29])for(const st of[-2.8,-.96])u(.08,.5,.08,I,.27,st,0,0,0,6244921,"z");const U=new Rn(.98,1.86,18,30),F=U.attributes.position;for(let I=0;I<F.count;I++){const st=F.getX(I),ct=F.getY(I),R=Math.exp(-((st*2.4)**2)-((ct+.1)*1.3)**2)*.17;F.setZ(I,.12+R+Math.sin(st*9+ct*5)*.013+Math.sin(ct*13-st*4)*.011-(Math.abs(st)>.46?.17:0))}U.rotateX(-Math.PI/2),U.computeVertexNormals(),i.add("cloth",_t(U,6051144),-2.72,.36,-1.88);const Y=new Ui(.2,14,10);Y.scale(1.5,.42,.85),i.add("cloth",_t(Y,9142898),-2.74,.52,-2.56,.12,.08,0),r(-3.32,-2.18,-2.9,-.88);const k=2.65,J=.6;for(let I=0;I<3;I++)u(.355,.055,1.8,k-.355+I*.36,.815,J,0,0,0,c([9269847,10190948]),"z",.01);for(const I of[-.44,.44])for(const st of[-.8,.8])u(.09,.8,.09,k+I,.4,J+st,0,0,0,7033922,"z");u(.86,.04,1.6,k,.26,J,0,0,0,8086347,"z"),r(k-.56,k+.56,J-.92,J+.92),W2(i,k+.08,.28,J-.42,.42,.2,s);for(let I=0;I<5;I++)eu(i,k-.1+s()*.4,.28,J+.15+I*.13,.17+s()*.12,s);u(.05,.1,1.5,3.3,2.38,1.9,0,0,0,7033922,"z");for(let I=0;I<4;I++){const st=1.35+I*.36;i.add("iron",_t(new Pn(.02,.005,5,8,4.2),11577503),3.25,2.32,st),I%2?qr(i,3.22,2.28,1.45+I*.1,st,.8):(i.add("wood",_t(je([3.24,2.28,st],[3.24,1.72,st],.014,.016,6),8019784)),i.add("iron",_t(new $e(.02,.16,.1),12235434),3.24,1.68,st+.03,.1,0,0))}for(const[I,st]of[[2.35,1.55],[2.35,2.05]]){u(1.5,.045,.26,I,st,-2.7,0,0,0,8086347);for(let ct=0;ct<7;ct++)eu(i,I-.62+ct*.2+s()*.05,st+.02,-2.7+(s()-.5)*.06,.12+s()*.16,s)}i.add("planks",_t(Mo(new ye(.19,.18,.05,14),1.4),9269847),1.95,.25,-.55,1.35,.4,0);for(let I=0;I<3;I++){const st=I/3*6.283;i.add("wood",_t(je([1.95+Math.cos(st)*.11,.25+Math.sin(st)*.11,-.55],[2.02+Math.cos(st)*.19,.27+Math.sin(st)*.17,-.12],.018,.014,6),8019784))}const X=1.95,Q=3.98;qr(i,X,2.86,2.52,Q,.9),i.add("iron",_t(new ye(.02,.12,.09,8),9274752),X,2.44,Q),i.add("iron",_t(new ye(.105,.115,.03,8),9274752),X,2.12,Q);for(let I=0;I<4;I++){const st=I/4*Math.PI*2+.4;i.add("iron",_t(new ye(.007,.007,.28,5),9274752),X+Math.cos(st)*.092,2.27,Q+Math.sin(st)*.092)}const ft=new Ui(.038,10,10);ft.scale(1,1.9,1),i.add("glow",_t(ft,ei(16,6,1.3)),X,2.25,Q);for(let I=0;I<5;I++)for(let st=0;st<8-I;st++){const ct=-3+st*.185+I*.09;ct>-1.65||i.add("wood",_t(je([ct,.15+I*.155,3.28],[ct+(s()-.5)*.03,.15+I*.155,3.7+s()*.12],.078+s()*.012,.075,8),c(a)))}r(-3.2,-1.6,3.2,3.85),X2(i,2.85,.06,4.55),n.push({type:"cylinder",x:t+2.85,z:e+4.55,r:.36}),i.add("bone",Jo(),0,2.74,3.24,.25,0,0,1.7);for(const I of[-1,1]){const st=ct=>i.add("bone",_t(Ae(ct.map(([R,rt,Rt,Mt])=>[I*R,rt,Rt,Mt]),{sides:6}),13154458));st([[.07,2.98,3.2,.022],[.24,3.1,3.24,.02],[.42,3.32,3.3,.014],[.46,3.58,3.3,.005]]),st([[.24,3.1,3.24,.016],[.22,3.3,3.34,.004]]),st([[.36,3.24,3.28,.014],[.58,3.34,3.36,.004]])}for(const[I,st]of[[-.85,.5],[-.62,.36],[.78,.55]]){zs(i,[I,2.86,5.15],[I,2.86-st,5.15],.006);for(let ct=0;ct<3;ct++)i.add("bone",_t(je([I-.05,2.86-st-ct*.05,5.15],[I+.05,2.88-st-ct*.05,5.16],.008,.006,5),14208176))}i.add("wood",_t(Ae([[3.9,-.15,7,.42],[3.9,.12,7,.33],[3.9,.46,7,.31]],{sides:13,uRep:2,vLen:1.7,flare:.3,cap:!0}),9072728)),i.add("wood",_t(je([3.98,.48,7.02],[4.42,1.08,7.18],.017,.021,6),10123866)),i.add("iron",_t(be(.05,.19,.11,.01,1,3),12630192),3.95,.5,7,0,.3,.6),n.push({type:"cylinder",x:t+3.9,z:e+7,r:.45});for(let I=0;I<9;I++)for(const st of[-1,1]){const ct=st*(3.4+Math.sin(I*.9+st)*.35),R=9+I*1.75,rt=.95+s()*.3,Rt=(s()-.5)*.45;if(!(s()<.18)&&(i.add("wood",_t(Ae([[ct,-.2,R,.062],[ct+Rt*.4,rt*.5,R,.055],[ct+Rt,rt,R+(s()-.5)*.15,.045]],{sides:7,vLen:1.7,cap:!0}),c(a))),I<8&&s()<.7)){const Mt=s()<.3?-.55:0;i.add("wood",_t(je([ct,.72,R],[st*(3.4+Math.sin((I+1)*.9+st)*.35),.74+Mt,R+1.8],.036,.03,6),c(a)))}}return o.add(q2(t,e)),{tableZ:M,benchX:k,benchZ:J,lantern:new z(t+X,2.2,e+Q+.12),lamp:new z(t+.75,1.72,e+M+.35),hearth:new z(t-2.65,.55,e+w)}}function V2(i,t,e,n,o){i.add("wood",_t(je(t,e,n,n*.92,6),o))}function eu(i,t,e,n,o,s){const r=.028+s()*.022,a=[new Ft(0,0),new Ft(r,0),new Ft(r,o*.6),new Ft(r*.35,o*.78),new Ft(r*.35,o),new Ft(0,o)],c=[3951158,4863008,3029570,5722175][Math.floor(s()*4)];i.add("iron",_t(new bo(a,9),c),t,e,n)}function W2(i,t,e,n,o,s,r){const a=(c,l,u,h,f,d,v)=>i.add("planks",_t(Mo(be(c,l,u,.008,2,Math.floor(r()*1e5)),.9,v),10521200),t+h,e+f,n+d);for(const c of[-1,1])a(o,s*.46,.02,0,s*.25,c*o/2,!1),a(o,s*.46,.02,0,s*.77,c*o/2,!1),a(.02,s*.46,o,c*o/2,s*.25,0,!0),a(.02,s*.46,o,c*o/2,s*.77,0,!0)}function X2(i,t,e,n,o,s=.86){const r=[];for(let l=0;l<=8;l++)r.push(new Ft(.27+Math.sin(l/8*Math.PI)*.065,l/8*s));const a=new bo(r,16),c=a.attributes.uv;for(let l=0;l<c.count;l++)c.setXY(l,c.getY(l)*.8,c.getX(l)*1.6);i.add("planks",_t(a,10126440),t,e,n),i.add("planks",_t(Mo(new ye(.265,.265,.02,16),1),6969414),t,e+s-.04,n);for(const l of[.12,.34,.68,.9]){const u=.275+Math.sin(l*Math.PI)*.065;i.add("iron",_t(new ye(u,u,.045,16,1,!0),9274752),t,e+s*l,n)}}function q2(i,t){const n=document.createElement("canvas");n.width=1024,n.height=1024/2;const o=n.getContext("2d"),s=ln(66),r=(v,g=5,p="rgba(14,11,9,0.85)")=>{for(let m=0;m<4;m++)o.strokeStyle=p,o.globalAlpha=.35+s()*.3,o.lineWidth=g*(.4+s()*.7),o.beginPath(),v.forEach(([_,y],x)=>o[x?"lineTo":"moveTo"](_+(s()-.5)*4,y+(s()-.5)*4)),o.stroke();o.globalAlpha=1};for(let v=0;v<4;v++)for(let g=0;g<5;g++){const p=30+g*74,m=40+v*74;for(let _=0;_<4;_++)r([[p+_*12,m],[p+_*12+3,m+46]],4);r([[p-7,m+38],[p+46,m+8]],4)}const a=560;r([[a,130],[a,330]],20),r([[a,330],[a-20,480]],9),r([[a,330],[a+20,480]],9),r([[a-6,165],[a-52,270],[a-46,400]],7),r([[a+6,165],[a+52,270],[a+46,400]],7),o.fillStyle="rgba(190,180,160,0.5)",o.beginPath(),o.ellipse(a,100,20,29,0,0,7),o.fill();for(const v of[430,470,655,700])r([[v,60+s()*40],[v+4,490]],11);const c=[];for(let v=0;v<150;v++)c.push([870+Math.cos(v*.21)*v*.62,180+Math.sin(v*.21)*v*.62]);r(c,5,"rgba(72,10,8,0.9)"),o.fillStyle="rgba(60,8,6,0.85)",o.font="italic 700 50px Georgia, serif",o.save(),o.translate(760,372),o.rotate(-.05),o.fillText("ELE OUVE",0,0),o.fillText("OS PASSOS",-14,62),o.restore();const l=new sh(n);l.colorSpace=rn,l.anisotropy=4;const u=new Ki({map:l,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),h=new Rn(2,1);xe(h,i+2.35,1.72,t+2.815,0,Math.PI,0);const f=new Rn(2,1);xe(f,i-2.35,1.72,t+2.815,0,Math.PI,0);const d=new De(pi([h,f]),u);return d.receiveShadow=!0,d}const $i=[16777215,14276303,12895940,15262422];function nu(i,t,e,n,o){const s=Math.max(3,Math.round(i/.45)),r=Math.max(3,Math.round(t/.45)),a=new $e(i,t,e,s,r,2);a.translate(0,t/2,0);const c=a.attributes.position,u=ln(o)()*40;for(let h=0;h<c.count;h++){const f=c.getX(h),d=c.getY(h),v=d/t,g=n*(.5+.5*Math.sin(f*1.9+u)*Math.sin(f*.73+u*2)+.18*Math.sin(f*7+u));c.setY(h,d-g*t*v*v)}return a.computeVertexNormals(),Eo(a,(h,f,d)=>(Math.sin(h*4.1+u)*Math.sin(f*3.7+u)+Math.sin(d*9+h*6))*.022)}function Lr(i,t,e,n,o=0){const s=new $e(i,t,e,6,14,5);s.translate(0,t/2,0);const r=s.attributes.position,c=ln(n)()*60;for(let l=0;l<r.count;l++){const u=r.getY(l)/t,h=1-u*.34-Math.pow(u,7)*.4;r.setX(l,r.getX(l)*h+o*u*u),r.setZ(l,r.getZ(l)*h)}return s.computeVertexNormals(),Eo(s,(l,u,h)=>(Math.sin(l*2.3+u*1.1+c)*.05+Math.sin(u*3.4+h*2.6+c)*.045+Math.sin(l*8+h*7+u*5)*.012)*Math.min(1,i))}function fo(i,t){const e=new tr(i,1);return Eo(e,(n,o,s)=>Math.sin(n*9/i*.3+t)*Math.sin(o*8/i*.3+t*2)*Math.sin(s*7/i*.3+1)*i*.32)}function iu(i,t,e,n,o,s,r,a=0){const c=ln(s),l=Math.cos(a),u=Math.sin(a),h=Array.from({length:5},()=>[Math.round(c()*2-1)*.5,Math.round(c()*4-2)*.35]);for(let f=0;f<4;f++){const[d,v]=[h[f],h[f+1]],g=Math.hypot(v[0]-d[0],v[1]-d[1]);if(g<.05)continue;const p=new $e((g+.05)*o,.055*o,.03);i.add("glow",_t(p,r),t+(d[0]+v[0])/2*o*l,e+(d[1]+v[1])/2*o,n-(d[0]+v[0])/2*o*u,0,a,Math.atan2(v[1]-d[1],v[0]-d[0]))}}let $a=null;function ou(){return $a||($a=wc([Je.ellipsoid([0,0,0],[.16,.13,.15],0,.05),Je.cone([0,.06,-.05],[0,.42,-.18],.06,.02,0,.07),Je.cone([-.08,.02,0],[-.3,.08,-.06],.05,.02,0,.06),Je.cone([.08,.02,0],[.3,.08,-.06],.05,.02,0,.06)],[-.36,-.18,-.26],[.36,.48,.2],.045)),$a.clone()}function su(i,t,e,n,o,s){const r=(a,c,l=.012)=>i.add("wood",_t(je([t+a[0]*o,e+a[1]*o,n],[t+c[0]*o,e+c[1]*o,n+(s()-.5)*.03],l,l*.7,5),10126186));r([0,.5],[0,-.05]),r([-.32,.27],[.32,.3]),r([0,-.02],[-.22,-.5]),r([0,-.02],[.22,-.5]),r([-.24,.5],[0,.12]),r([.24,.5],[0,.12]);for(let a=0;a<3;a++){const c=new Pn(.034*o*2,.007,5,8);i.add("cloth",_t(c,9403484),t,e+(.26+a*.02)*o,n,.4*a,0,0)}}function Y2(i,t){const e=Dt.LANDMARKS,n=[],o=(f,d,v)=>{const[g,p]=i.world(f,d);t.push({type:"cylinder",x:g,z:p,r:v})};let s,r,a;const c=(f,d=0)=>{s=e[f],r=ln(900+f*77),a=Vn(s.x,s.z),i.at(s.x,a,s.z,d)},l=(f,d)=>{const[v,g]=i.world(f,d);return Vn(v,g)-a},u=(f,d,v,g,p)=>{const[m,_]=i.world(f,v);n.push({x:m,y:a+d,z:_,color:new Kt(g),power:p})},h=(f,d,v,g,p="rock")=>{for(let m=0;m<f;m++){const _=r()*6.283,y=d+r()*(v-d),x=g*(.35+r()*r()*1.3);i.add(p,_t(fo(x,m+1),$i[m%4]),Math.cos(_)*y,l(Math.cos(_)*y,Math.sin(_)*y)+x*.25,Math.sin(_)*y,r(),r()*6,0)}};for(let f=0;f<e.length;f++){c(f,f*.63),i.add("masonry",_t(be(1.35,.26,1.35,.07,5,f+1),14276303),0,.06,0),i.add("masonry",_t(be(1.02,.24,1.02,.06,5,f+21),15262422),0,.28,0,0,.12,0),i.add("rock",_t(Lr(.62,.86,.62,f+40),16777215),0,.34,0),i.add("masonry",_t(be(.84,.14,.84,.05,5,f+61),15262422),0,1.13,0,0,.3,0);for(let d=0;d<4;d++)iu(i,Math.sin(d*Math.PI/2)*.29,.74,Math.cos(d*Math.PI/2)*.29,.2,f*7+d,ei(.45,.85,1.35),d*Math.PI/2);t.push({type:"cylinder",x:s.x,z:s.z,r:.78})}c(0,.5),i.add("masonry",_t(nu(4.6,3.3,.55,.34,3),16777215),0,-.2,-4.4),o(-1.6,-4.4,.7),o(0,-4.4,.7),o(1.6,-4.4,.7);for(const[f,d,v]of[[-3.7,-3.4,4.2],[3.7,-3.4,3.5],[-3.9,1.9,2.3],[3.8,2.2,3.9]])i.add("wood",_t(Ae([[f,-.3,d,.2],[f+.06,v*.5,d,.17],[f+.14,v,d+.05,.07]],{sides:9,vLen:1.7,cap:!0}),2630175)),o(f,d,.24);i.add("wood",_t(je([-3.6,4.05,-3.4],[3.8,3.4,-3.4],.14,.12),2301467)),i.add("wood",_t(je([-3.6,4,-3.4],[-3.5,.2,3.6],.13,.1),2630175)),i.add("wood",_t(je([3.8,3.5,-3.4],[3.9,3.75,2.2],.12,.11),2301467));for(let f=0;f<22;f++){const d=(r()-.5)*3.8;jo(i,d,f%3?l(d,-3.75):0+.02,-3.95+r()*.5,.05+r()*.2,.022+r()*.012)}for(let f=0;f<5;f++)i.add("bone",Jo(),-1.4+f*.7,.08,-3.72+r()*.2,0,(r()-.5)*.8,0,1.15);for(const f of[-1.9,1.9])qr(i,f,3.7,2,-3.4,1.2),i.add("iron",_t(new ye(.2,.1,.14,12),9274752),f,1.93,-3.4),i.add("glow",_t(fo(.09,2),ei(5,1.5,.25)),f,2,-3.4);u(0,1.1,-3.1,16747066,13),c(1,-.8);{const f=[[0,-.6,-4.6,1.15],[.1,.8,-4.5,.8],[-.15,2.6,-4.3,.66],[.25,4.6,-4,.56],[0,6.6,-3.9,.44],[.5,8.6,-4.1,.3],[.3,10.8,-4.6,.1]];i.add("wood",_t(Ae(f,{sides:16,uRep:4,vLen:2.2,flare:.9,seed:2}),8221288)),o(0,-4.6,1.05);const d=p=>i.add("wood",_t(Ae(p,{sides:8,uRep:2,vLen:2}),8221288)),v=[],g=[[-4.6,5.3,-1.6,4.4],[-2.6,5.9,1.9,5.2],[2.9,5.5,1.6,4.8],[5,5.8,-2,5],[-4,7.4,-5.8,6.6],[4.2,7.7,-6.4,7]];for(const[p,m,_,y]of g){d([[.05,y,-4.1,.36],[p*.35,y+.9,-4.1+(_+4.1)*.35,.24],[p*.7,m+.35,-4.1+(_+4.1)*.72,.15],[p,m,_,.05]]);for(let x=0;x<6;x++){const T=.4+r()*.6,b=[p*T,y+(m-y)*T+.3,-4.1+(_+4.1)*T];d([[...b,.06],[b[0]+(r()-.5)*1.3,b[1]+r()*.8,b[2]+(r()-.5)*1.3,.035],[b[0]+(r()-.5)*2.6,b[1]+.3+r()*1.2,b[2]+(r()-.5)*2.6,.006]])}v.push([p*.82,m+.2,-4.1+(_+4.1)*.84],[p*.55,m+.4,-4.1+(_+4.1)*.55])}v.slice(0,9).forEach(([p,m,_],y)=>{const x=1.5+r()*1.5;zs(i,[p,m,_],[p,m-x,_],.016);const T=new Pn(.15,.017,6,16);if(T.scale(.8,1.3,1),y%3)i.add("cloth",_t(T,9403484),p,m-x-.18,_,0,r()*3,0);else{const b=new ye(.15,.1,1.35,12,12),A=r()*9;Eo(b,(w,S,M)=>.07*Math.exp(-(((S-.32)*3.2)**2))+Math.sin(S*21+w*9+A)*.012+Math.sin(M*30)*.008),i.add("cloth",_t(b,10260344),p,m-x-.66,_)}});for(let p=0;p<9;p++){const m=p/9*6.283;d([[Math.cos(m)*.7,.35,-4.6+Math.sin(m)*.7,.28],[Math.cos(m)*1.7,.1,-4.6+Math.sin(m)*1.6,.15],[Math.cos(m+.3)*2.9,-.15,-4.6+Math.sin(m+.3)*2.7,.04]])}}u(.6,2.6,-1.4,8825048,5),c(2,.9);{for(let v=0;v<4;v++)for(let g=0;g<13;g++){const p=(g+v%2*.5)/13*6.283;i.add("masonry",_t(be(.68,.3,.4,.07,3,v*20+g),$i[(g+v)%4]),0+Math.cos(p)*1.32,.05+v*.29,-4.1+Math.sin(p)*1.32,0,-p+Math.PI/2,0)}i.add("iron",_t(new ye(1.15,1.15,.05,24),329223),0,.35,-4.1),o(0,-4.1,1.55);for(const v of[-1.55,1.55])i.add("wood",_t(Ae([[0+v,-.2,-4.1,.12],[0+v,1.5,-4.1,.1],[0+v*.98,3,-4.1,.09]],{sides:8,vLen:1.7}),9072728));i.add("wood",_t(je([0-1.7,2.25,-4.1],[0+1.7,2.25,-4.1],.085,.085,10),9072728)),i.add("wood",_t(je([0-1.8,3.35,-4.1],[0+1.8,3.35,-4.1],.06,.06,7),9072728));for(const v of[-1,1])for(let g=0;g<9;g++)r()<.2||i.add("planks",_t(Mo(be(.36,.04,1.35,.012,2,g),.8,!0),9075820),0-1.55+g*.39,3.02+(r()-.5)*.04,-4.1+v*.6,v*.58,0,(r()-.5)*.06);zs(i,[0,2.2,-4.1],[0,1.3,-4.1],.02),i.add("planks",_t(Mo(new ye(.16,.13,.28,12,1,!0),1.2,!0),9072728),0,1.18,-4.1);for(const v of[1.08,1.28])i.add("iron",_t(new Pn(.155,.012,5,16),9274752),0,v,-4.1,Math.PI/2);for(let v=0;v<5;v++)i.add("rock",_t(be(.9+r()*.3,.12,.6,.08,3,v+90),$i[v%4]),(r()-.5)*.3,.02,-2.6+v*-.02+v*0-v*.05+v*.35,0,r()*.4,0)}h(12,3.6,5.6,.28),u(0,1.9,-3.2,6266778,5),c(3,.35);{for(const m of[-1,1]){for(let x=0;x<4;x++){const T=-3+x*2;i.add("masonry",_t(be(.55,4.6,.95,.08,4,x+5),$i[x%4]),m*5.2/2,6.6+4.6/2,T-.55),i.add("masonry",_t(be(.45,1.2,1.15,.08,4,x+15),$i[x%4]),m*5.2/2,6.6+.55,T+.45),i.add("masonry",_t(be(.45,1.5,1.15,.08,4,x+25),$i[x%4]),m*5.2/2,6.6+4.6-.7,T+.45),i.add("glow",_t(new $e(.06,1.75,.55),ei(.95,.2,.07)),m*5.2/2,6.6+2.1,T+.45);for(const b of[-.6,0,.6])i.add("iron",_t(new $e(.12,.04,.6),3353898),m*5.2/2,6.6+2.1+b,T+.45);i.add("iron",_t(new $e(.12,1.8,.04),3353898),m*5.2/2,6.6+2.1,T+.45)}const _=new $e(3.75,.2,8+.7,10,1,18),y=_.attributes.uv;for(let x=0;x<y.count;x++)y.setXY(x,y.getX(x)*3,y.getY(x)*2);i.add("shingles",_t(_,16777215),m*1.35,6.6-1.05,0,0,0,m*.82)}i.add("masonry",_t(be(5.2,4.6,.5,.1,8,71),16777215),0,6.6+4.6/2,-8/2),i.add("masonry",_t(be(1.6,4.6,.5,.1,5,72),16777215),-1.85,6.6+4.6/2,8/2),i.add("masonry",_t(be(1.6,4.6,.5,.1,5,73),16777215),1.85,6.6+4.6/2,8/2),i.add("masonry",_t(be(2.2,1.6,.5,.1,5,74),16777215),0,6.6+.7,8/2),i.add("rock",_t(be(5.2+.8,.7,8+.8,.35,9,75),16777215),0,6.6+4.6+.25,0);for(let m=0;m<26;m++)i.add("rock",_t(fo(.35+r()*.75,m),16777215),(r()-.5)*5.2,6.6+4.6+.55+r()*.6,(r()-.5)*8);i.add("masonry",_t(be(1.7,2.2,1.7,.08,5,76),16777215),0,6.6-2.1,0);const p=new Vr(1.15,2.9,8,6);i.add("shingles",_t(p,13684944),0,6.6-4.6+0,0,Math.PI,0,0,.92);for(let m=0;m<16;m++){const _=(r()-.5)*5.7,y=(r()-.5)*(8+.5);if(Math.abs(_)<5.2/2-.4&&Math.abs(y)<8/2-.4)continue;const x=1+r()*2.6;i.add("wood",_t(Ae([[_,6.6+4.6+.2,y,.07],[_*1.08+(r()-.5)*.5,6.6+4.6-x*.5,y*1.06,.04],[_*1.12+(r()-.5)*.9,6.6+4.6-x,y*1.08,.006]],{sides:5}),6969932))}for(let m=0;m<4;m++){const _=.78+m/4*6.283;qr(i,Math.cos(_)*3.1,6.6-.4,.1,Math.sin(_)*4.2,1.7),i.add("rock",_t(fo(.55,m+4),16777215),Math.cos(_)*3.1,.15,Math.sin(_)*4.2),o(Math.cos(_)*3.1,Math.sin(_)*4.2,.55)}}h(22,2.4,6.4,.42,"masonry"),u(0,5,0,16734762,13),c(4,.2),i.add("rock",_t(Lr(3,10.5,1.25,8,.7),8028040),0,-.6,-4.6,.07,0,-.04),o(-.8,-4.6,.95),o(.8,-4.6,.95);for(let f=0;f<6;f++)for(let d=0;d<(f>3?1:2);d++)iu(i,(f>3?.35:-.42+d*.86)+f*.05,1.7+f*1.12,-4.02+f*.155,.46,f*9+d+300,ei(.35,.95,1.5));for(let f=0;f<9;f++){const d=f/9*Math.PI*1.35-.55,v=Math.cos(d)*5.5,g=Math.sin(d)*5;i.add("rock",_t(Lr(.7+r()*.4,1.4+r()*1.6,.5,f+80,(r()-.5)*.4),10133670),v,l(v,g)-.3,g,0,r()*3,(r()-.5)*.2),o(v,g,.48)}u(0,3.2,-3.2,7649535,9),c(5,0);for(let f=0;f<7;f++){const d=f/7*6.283+.25,v=5+r()*.8,g=Math.cos(d)*v,p=Math.sin(d)*v,m=l(g,p),_=3+r()*1.1;for(let y=0;y<3;y++){const x=y/3*6.283+f;i.add("wood",_t(Ae([[g+Math.cos(x)*.85,m-.2,p+Math.sin(x)*.85,.065],[g+Math.cos(x)*.36,m+_*.55,p+Math.sin(x)*.36,.05],[g-Math.cos(x)*.25,m+_*1.12,p-Math.sin(x)*.25,.015]],{sides:6,vLen:1.7}),10126186))}if(o(g,p,.6),zs(i,[g,m+_*.98,p],[g,m+_*.64,p],.009),su(i,g,m+_*.48,p,.85,r),f<6){const y=(f+1)/7*6.283+.25,x=[Math.cos(y)*5.3,l(Math.cos(y)*5.3,Math.sin(y)*5.3)+2.8,Math.sin(y)*5.3],T=[g,m+_*.9,p];zs(i,T,x,.01,.6);for(let b=1;b<5;b++){const A=b/5,w=T[0]+(x[0]-T[0])*A,S=T[1]+(x[1]-T[1])*A-Math.sin(A*Math.PI)*.6,M=T[2]+(x[2]-T[2])*A;b%2?i.add("bone",_t(je([w,S,M],[w+.03,S-.32,M],.012,.015,5),14208176)):su(i,w,S-.3,M,.36,r)}}}for(let f=0;f<26;f++){const d=f/26*6.283;i.add("rock",_t(fo(.13+r()*.09,f),16777215),Math.cos(d)*1.9,l(Math.cos(d)*1.9,Math.sin(d)*1.9)+.04,Math.sin(d)*1.9)}u(0,2.2,-2,11060384,4),c(6,.6);{for(let v=0;v<22;v++){const g=v/22,p=g*6.283;if(g>.16&&g<.34)continue;const m=4.2+5.6*Math.pow(Math.abs(Math.sin(p*.5+2.35)),1.6)+Math.sin(v*2.7)*.8,_=Math.cos(p)*5.3,y=Math.sin(p)*5.3,x=nu(1.72,m,.95,.16,v+7),T=l(_,y);i.add("masonry",_t(x,$i[v%4]),_,T-.4,y,0,-p+Math.PI/2,0),o(_,y,.85),v%5===2&&m>5&&i.add("glow",_t(new $e(.16,1,1.02),ei(.05,.08,.14)),_,T+3.2,y,0,-p+Math.PI/2,0),v>8&&v<19&&i.add("masonry",_t(be(1.3,.24,1.15,.06,3,v),$i[(v+1)%4]),Math.cos(p)*(5.3-1),.5+(v-8)*.58,Math.sin(p)*(5.3-1),0,-p+Math.PI/2,0)}for(const[v,g,p]of[[-2,-4.4,5.4],[1.2,-4.7,5.7]])i.add("wood",_t(je([v,p,g],[v+1.4,p-2.2,g+6.2],.15,.1),5917760))}h(34,1.9,7.6,.44,"masonry"),u(0,3.6,-2.6,9416928,6),c(7,-.5);for(let f=0;f<6;f++){const d=-5.2+f*1.75,v=1-Math.abs(f-2.5)*.1;for(const g of[-1,1]){const p=[];for(let m=0;m<=11;m++){const _=m/11,y=_*Math.PI*.6;p.push([g*Math.sin(y)*3.9*v+g*.12,5.7*v-(1-Math.cos(y))*4.45*v,d+_*.7,.2*(1-_*.72)+.02])}p.reverse(),i.add("bone",_t(Ae(p,{sides:9}),15129798)),o(g*3.75*v,d+.6,.3)}i.add("bone",ou(),0,5.75*v,d,0,0,0,1.7),i.add("bone",ou(),0,5.75*v-.05,d+.85,0,0,0,1.5)}for(let f=0;f<88;f++){const d=f<34?0:f<61?1:f<78?2:3,v=[34,27,17,10][d],p=((f-[0,34,61,78][d])/(v-1)-.5)*(6.6-d*1.4)+(r()-.5)*.08;i.add("bone",Jo(),p,.05+d*.24,-5-(r()-.5)*.18,(r()-.5)*.4,(r()-.5)*.8,(r()-.5)*.4,1.5)}for(let f=0;f<40;f++){const d=r()*6.283,v=1.6+r()*3.4,g=Math.cos(d)*v,p=Math.sin(d)*v,m=r()*6.283,_=.18+r()*.16;i.add("bone",_t(Ae([[g-Math.cos(m)*_,l(g,p)+.05,p-Math.sin(m)*_,.045],[g-Math.cos(m)*_*.7,l(g,p)+.05,p-Math.sin(m)*_*.7,.024],[g+Math.cos(m)*_*.7,l(g,p)+.05,p+Math.sin(m)*_*.7,.024],[g+Math.cos(m)*_,l(g,p)+.05,p+Math.sin(m)*_,.045]],{sides:6}),15129798))}for(let f=0;f<12;f++)jo(i,-2.8+f*.5,.02,-4.45+(r()-.5)*.25,.07+r()*.14,.026);u(0,1.4,-3.7,16756838,10),c(8,.78),i.add("rock",_t(be(3.4,.42,1.8,.14,7,5),9076856),0,.12,-4.3),i.add("rock",_t(be(2.5,.95,1.05,.12,6,6),8023656),0,.75,-4.35),i.add("rock",_t(be(3,.22,1.35,.1,7,7),6044212),0,1.3,-4.35),o(-1,-4.3,.9),o(0,-4.3,.9),o(1,-4.3,.9),i.add("bone",Jo(),0,1.44,-4.2,0,0,0,1.5);for(const f of[-1,1])for(const[d,v]of[[f*2.9,-3.7],[f*4.3,1.3]]){const g=l(d,v);for(let p=0;p<3;p++){const m=p/3*6.283;i.add("iron",_t(je([d+Math.cos(m)*.38,g,v+Math.sin(m)*.38],[d-Math.cos(m)*.12,g+1.25,v-Math.sin(m)*.12],.024,.02,6),10129544))}i.add("iron",_t(new ye(.4,.18,.28,14,1,!0),10129544),d,g+1.32,v);for(let p=0;p<9;p++){const m=.18+r()*.42,_=new Vr(.05+r()*.055,m,6,3),y=r();i.add("glow",_t(_,ei(3.8+y*5,.95+y*1.7,.12+y*.2)),d+(r()-.5)*.38,g+1.38+m*.5,v+(r()-.5)*.38,(r()-.5)*.3,0,(r()-.5)*.3)}o(d,v,.42)}for(let f=0;f<15;f++){const d=Math.PI*(1.08+f/14*.84),v=Math.cos(d)*(6.1+r()*.7),g=Math.sin(d)*(6.1+r()*.7),p=2.4+r()*3;i.add("iron",_t(Ae([[v,l(v,g)-.3,g,.075],[v*.98,l(v,g)+p*.6,g*.98,.05],[v*.93,l(v,g)+p,g*.93,.004]],{sides:6}),9274752)),f%3===1&&i.add("bone",Jo(),v*.945,l(v,g)+p*.86,g*.945,.2,Math.atan2(-v,-g),0,1.4),o(v,g,.2)}u(0,2.4,-2.6,16738852,22),c(9,.2);for(let f=0;f<30;f++){const d=f%2?1:-1,v=Math.floor(f/2)/14,g=-7+v*14,p=.42+Math.sin(v*Math.PI)*.75,m=-4.2+Math.sin(v*5)*.55+d*p,_=(1+r()*2.2)*(.5+Math.sin(v*Math.PI)*.9);i.add("rock",_t(Lr(.9+r()*.6,_+.6,.7,f+130,0),5920344),g,l(g,m)-.6,m,d*(.3+r()*.25),r()*.5,(r()-.5)*.45),f%3===0&&o(g,m,.7)}for(let f=0;f<24;f++){const d=f/23,v=-6.4+d*12.8,g=fo(.38+Math.sin(d*Math.PI)*.35,f+2);g.scale(1.25,.18,.8);const p=.5+r();i.add("glow",_t(g,ei(3.4*p,.5*p,.06)),v,l(v,-4.2)+.03,-4.2+Math.sin(d*5)*.55)}for(let f=0;f<8;f++)i.add("rock",_t(fo(.3+r()*.5,f+7),5920344),(r()-.5)*9,2.4+r()*3.2,-4.2+(r()-.5)*2.4,r(),r(),0);return u(0,1,-3.4,16726546,24),n}function $2(i,t,e){const{x:n,z:o}=Dt.PORTAL_POS,s=ln(777);i.at(n,0,o);for(const[_,y,x]of[[1.1,6,1],[2.35,13,1.05],[3.6,20,1.08],[4.85,27,1.08],[6.1,34,1.08],[7.25,41,1.05]])for(let T=0;T<y;T++){const b=(T+_*7%1)/y*Math.PI*2,A=Math.PI*2*_/y*.95;_>6.8&&s()<.16||i.add("masonry",_t(be(A,.24,x,.045,3,T+Math.floor(_*31)),[16777215,13815752,12566975][T%3]),Math.cos(b)*_,-.035+s()*.015,Math.sin(b)*_,0,-b+Math.PI/2,0)}const r=6.55;for(let _=0;_<Dt.TOTAL_SHARDS;_++){const y=(_+.5)/Dt.TOTAL_SHARDS*Math.PI*2,x=Math.sin(y)*r,T=Math.cos(y)*r,b=3.3+s()*.8,A=new $e(.85,b,.62,5,12,4);A.translate(0,b/2,0);const w=A.attributes.position;for(let S=0;S<w.count;S++){const M=w.getY(S)/b,P=1-M*.3-Math.pow(M,8)*.45;w.setX(S,w.getX(S)*P),w.setZ(S,w.getZ(S)*P)}A.computeVertexNormals(),Eo(A,(S,M,P)=>Math.sin(S*5+M*3+_)*.025+Math.sin(M*6+P*7+_*2)*.022),i.add("rock",_t(A,11054256),x,-.15,T,(s()-.5)*.1,y,(s()-.5)*.12),e.push({type:"cylinder",x:n+x,z:o+T,r:.54})}const a=15;for(let _=0;_<=a;_++){const y=_/a,x=Math.PI*(1.16-y*1.32),T=3.02,b=1.05+s()*.45;i.add("rock",_t(be(b,.92,1.35+s()*.35,.16,4,_+400),[9409692,8159625,10527914][_%3]),Math.cos(x)*T,3+Math.sin(x)*T,0,0,0,x,1),_%2===0&&i.add("rock",_t(be(.55,.5,.8,.14,3,_+440),7370109),Math.cos(x)*(T+.72),3+Math.sin(x)*(T+.72),(s()-.5)*.5,s(),s(),x)}for(const _ of[-1,1])i.add("rock",_t(be(1.7,1.5,1.9,.22,5,_+460),9409692),_*2.75,.55,0),e.push({type:"box",minX:n+_*2.6-.66,maxX:n+_*2.6+.66,minZ:o-.85,maxZ:o+.85});const c=new Mc(.2,0);c.scale(.8,1.7,.6);const l=new Ci(c,new Fi({color:16777215}),Dt.TOTAL_SHARDS),u=new Ie;for(let _=0;_<Dt.TOTAL_SHARDS;_++){const y=Math.PI*(1.06-(_+.5)/Dt.TOTAL_SHARDS*1.12);u.position.set(n+Math.cos(y)*2.98,3+Math.sin(y)*2.98,o+.74),u.rotation.set(0,0,y-Math.PI/2),u.updateMatrix(),l.setMatrixAt(_,u.matrix)}const h=new Kt(.002,.002,.002),f=new Kt(.3,.35,.33);for(let _=0;_<Dt.TOTAL_SHARDS;_++)l.setColorAt(_,h);l.frustumCulled=!1,t.add(l);const d={uOpen:{value:0},uTime:Ge.uTime,uGate:{value:new Ft(n,o)}},v=new ta(2.72,56);v.translate(0,3,0);const g=new fn({transparent:!0,side:Ye,uniforms:d,vertexShader:`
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
      }`}),p=new De(v,g);p.position.set(n,0,o),p.renderOrder=2,t.add(p);const m=new Fs(12900045,0,30,1.6);return m.position.set(n,3.1,o+1.6),t.add(m),{mesh:p,light:m,uniforms:d,setLit(_,y){l.setColorAt(_,y?f:h),l.instanceColor.needsUpdate=!0}}}function Z2(i){const{z:t}=Dt.PORTAL_POS,e=[];for(let c=0;c<5;c++){const l=new ye(.62,.66,1.18,18,4),u=l.attributes.position;for(let h=0;h<u.count;h++){const f=Math.atan2(u.getZ(h),u.getX(h)),d=1-.07*Math.pow(Math.abs(Math.sin(f*6)),3);u.setX(h,u.getX(h)*d),u.setZ(h,u.getZ(h)*d)}l.computeVertexNormals(),Eo(l,(h,f,d)=>Math.sin(h*6+c)*Math.sin(f*5+c*2)*.05*(Math.abs(f)>.5?2.4:1)),l.rotateY(c*.3),l.rotateZ((c%2?1:-1)*.04*c),l.translate(Math.sin(c*2)*.12,-2.6+c*1.27,0),e.push(_t(l,14736078))}const n=be(1.9,.5,1.9,.12,5,3);n.translate(0,-3.5,0),e.push(_t(n,13683390));const o=30,s=new Ci(pi(e),wn("masonry",{triplanar:.5,vertexColors:!0}),o);s.frustumCulled=!1,s.visible=!1,i.add(s);const r=Array.from({length:o},(c,l)=>{const u=l*2.39996,h=17+l%6*9;return{a:u,d:h,y:11+l%5*6,s:.35+l*7%10*.12,ph:l*1.17,tx:(l%5-2)*.35,tz:((l+2)%5-2)*.3}}),a=new Ie;return{update(c,l){if(s.visible=l>.01,!!s.visible){for(let u=0;u<o;u++){const h=r[u],f=h.a+c*.012;a.position.set(Math.cos(f)*h.d,Ce.lerp(-14,h.y,l)+Math.sin(c*.45+h.ph)*.9,t+Math.sin(f)*h.d),a.rotation.set(h.tx+c*.03,c*.04+h.ph,h.tz),a.scale.setScalar(h.s),a.updateMatrix(),s.setMatrixAt(u,a.matrix)}s.instanceMatrix.needsUpdate=!0}}}}function K2(){return{cabin:{title:"pra quem acordar aqui",body:`Não foi sonho não. Eu também achei.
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
Neide`}]}}function j2(){const i=document.createElement("canvas");i.width=256,i.height=320;const t=i.getContext("2d"),e=ln(313);t.fillStyle="#b9a47c",t.fillRect(0,0,256,320);for(let s=0;s<420;s++)t.fillStyle=e()>.5?"rgba(84,58,30,0.07)":"rgba(236,220,182,0.08)",t.beginPath(),t.ellipse(e()*256,e()*320,6+e()*34,4+e()*22,e()*3,0,7),t.fill();t.lineWidth=1.6;for(let s=40;s<285;s+=15){t.strokeStyle=`rgba(30,18,10,${.55+e()*.3})`,t.beginPath();let r=24;const a=150+e()*80;for(t.moveTo(r,s);r<a;)r+=3+e()*4,t.lineTo(r,s+(e()-.5)*8),e()<.16&&t.moveTo(r+=6,s);t.stroke()}const n=t.createRadialGradient(196,250,4,196,250,56);n.addColorStop(0,"rgba(78,10,8,0.75)"),n.addColorStop(.7,"rgba(78,14,8,0.5)"),n.addColorStop(1,"rgba(78,14,8,0)"),t.fillStyle=n,t.fillRect(130,180,126,140);const o=new sh(i);return o.colorSpace=rn,o.anisotropy=4,o}function J2(i,t,e="high",n,o=1){const{x:s,z:r}=Dt.SPAWN_POS,{x:a,z:c}=Dt.CABIN_POS,{x:l,z:u}=Dt.PORTAL_POS;M2(),_2(x2(n),o);const h=new Xn;h.name="ecos-world",i.add(h);const f={fog:[new Kt(.0078,.0125,.0155),new Kt(.033,.017,.014),new Kt(.042,.01,.007),new Kt(.024,.0035,.007)],moon:[new Kt(.66,.86,.96),new Kt(1,.7,.48),new Kt(1,.4,.26)],sky:[new Kt(.09,.13,.165),new Kt(.26,.08,.07)],ground:[new Kt(.022,.026,.022),new Kt(.09,.025,.012)]},d=.015;i.fog=new mc(0,d),i.fog.color.copy(f.fog[0]);const v=new a2(16777215,16777215,1);v.color.copy(f.sky[0]),v.groundColor.copy(f.ground[0]),i.add(v);const g=1.75,p=new f2(16777215,g);p.color.copy(f.moon[0]),p.castShadow=!0,p.shadow.mapSize.set(2048,2048);const m=42;Object.assign(p.shadow.camera,{left:-m,right:m,top:m,bottom:-m,near:5,far:220}),p.shadow.bias=-6e-4,p.shadow.normalBias=.05,i.add(p,p.target),h.add(R2(i.fog));const _=C2();h.add(_.mesh);const y=[],x=[],T=Dt.WORLD_HALF-2;x.push({type:"box",minX:-145,maxX:145,minZ:-145,maxZ:-T},{type:"box",minX:-145,maxX:145,minZ:T,maxZ:145},{type:"box",minX:-145,maxX:-T,minZ:-145,maxZ:145},{type:"box",minX:T,maxX:145,minZ:-145,maxZ:145});const b=k2(),A=G2(b,a,c,x,h),w=Y2(b,x),S=$2(b,h,x),M=K2(),P=M.landmarks.map((j,$)=>{const nt=Dt.LANDMARKS[j.landmarkIndex],Ct=1.9+$*1.1,Ot=nt.x+Math.cos(Ct)*3.15,Jt=nt.z+Math.sin(Ct)*3.15,Qt=Vn(Ot,Jt);return b.at(Ot,Qt,Jt,-Ct+Math.PI/2),b.add("masonry",_t(be(.5,.82,.42,.06,4,$+700),14276303),0,.36,0),b.add("masonry",_t(be(.66,.1,.56,.04,4,$+710),15262422),0,.8,0,.28,0,0),x.push({type:"cylinder",x:Ot,z:Jt,r:.42}),{x:Ot,y:Qt,z:Jt,yaw:-Ct+Math.PI/2}}),{proxy:N}=b.build(h),U=new Fs(16763274,8,15,1.9);U.position.copy(A.lantern);const F=new Fs(16763794,11,13,1.7);F.position.copy(A.lamp);const Y=new Fs(16746054,3.5,8,1.8);Y.position.copy(A.hearth);const k=new Fs(16777215,0,26,1.7);h.add(U,F,Y,k);const J=ln(202612);function X(j,$,nt=0){if(Math.hypot(j-s,$-r)<7.5+nt||Math.abs(j)<4.6+nt&&$>3.5-nt&&$<39+nt||Math.abs(j-a)<7+nt&&$>c-6.5-nt&&$<c+8.5+nt||Math.abs(j)<3.6+nt&&$>u-1&&$<c-2||Math.hypot(j-l,$-u)<12.5+nt||gh(j,$)<1.9+nt*.6)return!0;for(const Ct of Dt.LANDMARKS)if(Math.hypot(j-Ct.x,$-Ct.z)<9+nt)return!0;return!1}const Q=()=>(J()-.5)*.09,ft=Dt.QUALITY_PRESETS.high.treeCount,I=[],st=3,ct=new Map,R=(j,$,nt)=>{const Ct=Math.floor(j/st),Ot=Math.floor($/st);for(let Jt=-1;Jt<=1;Jt++)for(let Qt=-1;Qt<=1;Qt++)for(const Xt of ct.get(`${Ct+Jt},${Ot+Qt}`)||[])if(Math.hypot(Xt.x-j,Xt.z-$)<nt)return!0;return!1},rt=j=>{const $=`${Math.floor(j.x/st)},${Math.floor(j.z/st)}`;ct.has($)||ct.set($,[]),ct.get($).push(j)},Rt=(j,$,nt,Ct)=>{const Ot=.62+Math.pow(J(),.8)*.72,Jt=.72+J()*.5;return{x:j,y:nt-.12,z:$,decor:Ct,index:I.length,kind:J()<.62?0:1,rotY:J()*Math.PI*2,leanX:Q(),leanZ:Q(),scale:Ot,tall:.9+J()*.28,r:Jt*(.9+J()*.22),g:Jt,b:Jt*(.86+J()*.2),colR:.3*Ot+.06}};let Mt=0;for(;I.length<ft&&Mt++<ft*14;){const j=(J()*2-1)*122,$=(J()*2-1)*122;if(X(j,$))continue;const nt=ds(j*.045,$*.045,2,2,.5,321);if(J()>ze(-.42,.22,nt)*.9+.1)continue;const Ct=Vn(j,$);if(Ct>5.5||R(j,$,1.7))continue;const Ot=Rt(j,$,Ct,!1);I.push(Ot),rt(Ot)}const at=I.length;for(let j=0;j<900;j++){const $=J()*Math.PI*2,nt=116+Math.pow(J(),.8)*88,Ct=Math.cos($)*nt,Ot=Math.sin($)*nt;Math.max(Math.abs(Ct),Math.abs(Ot))<124||I.push({...Rt(Ct,Ot,vh(Ct,Ot)-.4,!0),scale:.95+J()*.7})}const bt=z2(n,h,I),Tt=B2(h,_,bt.atlas),V=(j,$,nt,Ct)=>{const Ot=[];for(let Jt=0;Jt<$&&Ot.length<j;Jt++){const Qt=(J()*2-1)*118,Xt=(J()*2-1)*118;if(X(Qt,Xt,nt)||R(Qt,Xt,1.5))continue;const Ue=Ct(Qt,Xt,Vn(Qt,Xt));Ot.push(Ue),rt(Ue)}return Ot},B=V(90,1200,.6,(j,$,nt)=>{const Ct=.8+J()*.7;return{x:j,y:nt-.1,z:$,rotY:J()*6.283,rx:(J()-.5)*.12,rz:(J()-.5)*.12,scale:Ct,colR:.32*Ct}}),K=V(70,1200,2.2,(j,$,nt)=>{const Ct=.7+J()*.6,Ot=J()*6.283,Jt=Math.atan2(Vn(j+Math.cos(Ot)*2.4,$-Math.sin(Ot)*2.4)-Vn(j-Math.cos(Ot)*2.4,$+Math.sin(Ot)*2.4),4.8);return{x:j,y:nt+.17*Ct,z:$,rotY:Ot,rz:Jt,scale:Ct}}),L=V(Dt.QUALITY_PRESETS.high.rockCount,5e3,.4,(j,$,nt)=>{const Ct=.28+Math.pow(J(),2.4)*1.75,Ot=Ct*(.8+J()*.6),Jt=Ct*(.8+J()*.6),Qt=Ct*(.6+J()*.6);return{x:j,y:nt+Qt*.12,z:$,rotY:J()*6.283,sx:Ot,sy:Qt,sz:Jt,colR:Math.max(Ot,Jt)*.86}});qa(h,D2(5),wn("deadwood",{normal:1.1}),B);const pt=qa(h,U2(3),wn("bark",{normal:1.1,color:12103844}),K),ot=qa(h,I2(9),wn("rock",{triplanar:.45,space:"world",normal:1.1}),L);for(const j of K)for(const $ of[-2.1,-.7,.7,2.1])x.push({type:"cylinder",x:j.x+Math.cos(j.rotY)*$*j.scale,z:j.z-Math.sin(j.rotY)*$*j.scale,r:.36*j.scale});const Et=Z2(h),O=[],ht=(j,$)=>{const nt=j.shadow.updateMatrices.bind(j.shadow);j.shadow.updateMatrices=(...Ct)=>{N.visible=!0;for(const Ot of O)Ot.castShadow=!$;return nt(...Ct)}};ht(p,!1),pt.castShadow=!1,O.push(ot),h.traverse(j=>{j.isInstancedMesh&&j.castShadow&&j.userData.lod==="mid"&&O.push(j)});const W=[],C=new Set,E=[],Z=[],ut=[],yt=new se,mt=new qn,zt=new z,Ut=new z(1,1,1),q=new z(0,0,0),St=new z(0,1,0),tt=(j,$,nt,Ct,Ot,Jt=0)=>{yt.compose(zt.set(nt,Ct,Ot),mt.setFromAxisAngle(St,Jt),Ut),j.setMatrixAt($,yt)},dt=(j={})=>new Ki({vertexColors:!0,roughness:.42,metalness:.75,...j}),Nt=j=>pi(j),xt=new De(Nt([_t(xe(new ye(.024,.024,.2,20),0,0,0,0,0,Math.PI/2),2303788),...[-.07,-.05,-.03,-.01,.01,.03].map(j=>_t(xe(new Pn(.0243,.0022,6,20),j,0,0,0,Math.PI/2,0),3817543)),_t(xe(new ye(.039,.026,.055,22),.125,0,0,0,0,-Math.PI/2),2896184),_t(xe(new Pn(.037,.004,8,24),.152,0,0,0,Math.PI/2,0),10134187),_t(xe(new ta(.034,20),.15,0,0,0,Math.PI/2,0),16773842),_t(xe(new ye(.009,.009,.01,10),.02,.026,0),9183e3)]),dt());xt.position.set(a-.82,.9,c+A.tableZ+.08),xt.rotation.y=.5;const G=new De(Q2(),wn("rust",{triplanar:5,metalness:.7,vertexColors:!0}));G.position.set(a+.02,.888,c+A.tableZ+.06),G.rotation.y=-.35,h.add(xt,G);const Gt=(j,$,nt,Ct)=>W.push({id:j,type:$,label:nt,x:Ct.position.x,y:Ct.position.y,z:Ct.position.z,collected:!1,mesh:Ct});Gt("flashlight","flashlight","Pegar a lanterna",xt),Gt("machete","weapon","Pegar o facão",G);const Ht=new Rn(.24,.31,6,8),te=Ht.attributes.position;for(let j=0;j<te.count;j++){const $=te.getX(j)/.12,nt=te.getY(j)/.155;te.setZ(j,Math.pow(Math.abs($*nt),3)*.035+Math.sin(nt*3+$)*.003)}Ht.rotateX(-Math.PI/2),Ht.computeVertexNormals();const H=new Ci(Ht,new Ki({map:j2(),roughness:.92,side:Ye,emissive:2760720,emissiveIntensity:.25}),1+P.length);H.frustumCulled=!1;const It=(j,$,nt,Ct,Ot,Jt,Qt,Xt,Ue,_e)=>{mt.setFromEuler(new cn(_e,Ue,0,"YXZ")),H.setMatrixAt($,yt.compose(zt.set(Jt,Qt,Xt),mt,Ut)),W.push({id:j,type:"lore",label:nt,instanceIndex:$,x:Jt,y:Qt,z:Xt,collected:!1,mesh:new Ie,loreTitle:Ct,loreBody:Ot})};It("note_cabin",0,"Ler o bilhete",M.cabin.title,M.cabin.body,a+.78,.885,c+A.tableZ+.12,.22,0),P.forEach((j,$)=>{const nt=M.landmarks[$];It(nt.id,$+1,"Ler o papel",nt.title,nt.body,j.x,j.y+.875,j.z,j.yaw,.28)}),h.add(H);const lt=[0,2,4,6,8,9],wt=[1,3,5,7,8,9],At=new Ci(Nt([_t(be(.26,.06,.085,.008,3,2),9411220),_t(xe(be(.3,.022,.11,.004,2,4),0,-.036,0),5915184)]),new Ki({vertexColors:!0,roughness:.8,emissive:2373679,emissiveIntensity:.5}),1+lt.length),Pt=new Ci(Nt([_t(xe(new ye(.034,.034,.085,18),0,-.022,0),1513756),_t(xe(new ye(.0345,.0345,.045,18),0,.042,0),12088362),_t(xe(new ye(.012,.012,.012,12),0,.07,0),13620182),_t(xe(new ye(.034,.034,.128,18),.075,0,.02),1513756),_t(xe(new ye(.0345,.0345,.045,18),.075,.042,.02),12088362),_t(xe(new ye(.012,.012,.012,12),.075,.07,.02),13620182)]),dt({emissive:3809800,emissiveIntensity:.5}),1+wt.length);At.frustumCulled=Pt.frustumCulled=!1;const kt=(j,$,nt)=>{nt.collected=!1,nt.mesh=new Ie,tt(j,nt.instanceIndex,nt.x,nt.y,nt.z,nt.rotY),W.push(nt),$.push(nt)},ge="Afiar o facão",Fe="Pegar a pilha";kt(At,Z,{id:"whetstone_cabin",type:"whetstone",label:ge,instanceIndex:0,x:a+A.benchX-.12,y:.89,z:c+A.benchZ-.36,rotY:.5}),kt(Pt,ut,{id:"battery_cabin",type:"battery",label:Fe,instanceIndex:0,x:a+A.benchX-.14,y:.908,z:c+A.benchZ+.38,rotY:0}),lt.forEach((j,$)=>{const nt=Dt.LANDMARKS[j],Ct=.55+$*.9,Ot=nt.x+Math.cos(Ct)*2.95,Jt=nt.z+Math.sin(Ct)*2.95;kt(At,Z,{id:`whetstone_${$}`,type:"whetstone",label:ge,instanceIndex:$+1,x:Ot,y:Vn(Ot,Jt)+.1,z:Jt,rotY:$*.5})}),wt.forEach((j,$)=>{const nt=Dt.LANDMARKS[j],Ct=-1.15+$*1.05,Ot=nt.x+Math.cos(Ct)*3.15,Jt=nt.z+Math.sin(Ct)*3.15;kt(Pt,ut,{id:`battery_${$}`,type:"battery",label:Fe,instanceIndex:$+1,x:Ot,y:Vn(Ot,Jt)+.1,z:Jt,rotY:$*.7})}),h.add(At,Pt);const ve=Nt([ru(.15,.62,3),...[0,1,2,3].map(j=>{const $=j/4*Math.PI*2;return xe(ru(.018+j%3*.008,.1+j%2*.06,11+j),Math.cos($)*.33,Math.sin(j*2.1)*.24,Math.sin($)*.33,.3*j,0,.35)})]),Oe={uTime:Ge.uTime,uTint:{value:new Kt}},Ln=new fn({uniforms:Oe,vertexShader:`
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
      }`}),_n=new Ci(ve,Ln,Dt.LANDMARKS.length);_n.frustumCulled=!1;const no=new Rn(1,34,1,1);no.translate(0,17,0);const un=new Ci(no,new fn({transparent:!0,depthWrite:!1,blending:Li,side:Ye,uniforms:Oe,vertexShader:`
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
          gl_FragColor = vec4(mix(vec3(dot(uTint, vec3(0.333))), uTint, 0.25) * a * 0.085, 1.0);
        }`}),Dt.LANDMARKS.length);un.frustumCulled=!1,Dt.LANDMARKS.forEach((j,$)=>{const nt=Vn(j.x,j.z);tt(un,$,j.x,nt+1.2,j.z),tt(_n,$,j.x,nt+1.85,j.z);const Ct={id:j.id,type:"shard",label:"Arrancar o pedaço",shardName:j.name,landmarkIndex:$,x:j.x,y:nt+1.85,z:j.z,baseY:nt+1.85,collected:!1,mesh:new Ie};W.push(Ct),E.push(Ct)}),h.add(_n,un);const Dn={x:l,z:u,mesh:S.mesh,isOpen:!1};function io(j,$){y.length=0,y.push(...x);for(let nt=0;nt<Math.min(j,at);nt++)y.push({type:"cylinder",x:I[nt].x,z:I[nt].z,r:I[nt].colR});for(const nt of B)y.push({type:"cylinder",x:nt.x,z:nt.z,r:nt.colR});for(let nt=0;nt<Math.min($,L.length);nt++)L[nt].colR>.5&&y.push({type:"cylinder",x:L[nt].x,z:L[nt].z,r:L[nt].colR})}function oo(j){const $=typeof j=="string"?Dt.QUALITY_PRESETS[j]||Dt.QUALITY_PRESETS.high:j||Dt.QUALITY_PRESETS.high,nt=Math.min($.treeCount,at),Ct=Math.min($.rockCount,L.length);bt.setLimit(nt),ot.count=Ct,Tt.setQuality($.groundCover??1),p.castShadow=!!$.shadows;const Ot=$.shadowMapSize||1024;p.shadow.mapSize.x!==Ot&&(p.shadow.mapSize.set(Ot,Ot),p.shadow.map?.dispose(),p.shadow.map=null),io(nt,Ct)}oo(e);let Yn=0,Hn=0,$n=0;function Zn(j,$){yt.compose(zt.set(0,-100,0),mt.identity(),q),j.setMatrixAt($,yt),j.instanceMatrix.needsUpdate=!0}function ai(j){Zn(un,j)}function Bi(j,$){return Math.abs(j-a)<3.4&&$>c-2.9&&$<c+2.9}function Ao(j,$){const nt=W.find(Ct=>Ct.id===j);if(!nt)return{ok:!1,message:"",tone:"muted",kind:"none"};if(nt.type==="lore")return C.has(nt.id)||(C.add(nt.id),$&&$.stats&&($.stats.notesRead=($.stats.notesRead||0)+1)),$&&$.progression&&($.progression.activeLore={title:nt.loreTitle,body:nt.loreBody}),t?.emit?.("lore:open",{id:nt.id,title:nt.loreTitle,body:nt.loreBody}),{ok:!0,message:nt.loreTitle,tone:"lore",kind:"lore"};if(nt.collected)return{ok:!1,message:"",tone:"muted",kind:nt.type};if(nt.type==="flashlight")return nt.collected=!0,nt.mesh.visible=!1,$&&$.inventory&&($.inventory.hasFlashlight=!0,$.inventory.flashlightOn=!0,$.inventory.battery=Dt.FLASHLIGHT_MAX_BATTERY),t?.emit?.("item:pickup",{id:nt.id,type:nt.type,label:nt.label}),{ok:!0,message:"Lanterna Tática equipada [F]",tone:"info",kind:"flashlight"};if(nt.type==="weapon")return nt.collected=!0,nt.mesh.visible=!1,$&&$.inventory&&($.inventory.hasWeapon=!0,$.inventory.weaponDurability=Dt.WEAPON_MAX_DURABILITY,$.inventory.maxDurability=Dt.WEAPON_MAX_DURABILITY),t?.emit?.("item:pickup",{id:nt.id,type:nt.type,label:nt.label}),{ok:!0,message:`Facão Enferrujado equipado [LMB] (${Dt.WEAPON_MAX_DURABILITY} usos)`,tone:"info",kind:"weapon"};if(nt.type==="whetstone"){const Ct=$&&$.inventory&&$.inventory.maxDurability||Dt.WEAPON_MAX_DURABILITY;return $&&$.inventory&&$.inventory.hasWeapon&&$.inventory.weaponDurability>=Ct?{ok:!1,message:"Seu facão já está com durabilidade máxima.",tone:"muted",kind:"whetstone"}:(nt.collected=!0,nt.mesh.visible=!1,Zn(At,nt.instanceIndex),$&&$.inventory&&($.inventory.hasWeapon=!0,$.inventory.maxDurability=Ct,$.inventory.weaponDurability=Ct),t?.emit?.("item:pickup",{id:nt.id,type:nt.type,label:nt.label}),{ok:!0,message:`Facão afiado e restaurado (+${Ct} Durabilidade).`,tone:"good",kind:"whetstone"})}if(nt.type==="battery"){const Ct=Dt.FLASHLIGHT_MAX_BATTERY;return $&&$.inventory&&$.inventory.hasFlashlight&&$.inventory.battery>=Ct?{ok:!1,message:"A bateria da lanterna já está cheia.",tone:"muted",kind:"battery"}:(nt.collected=!0,nt.mesh.visible=!1,Zn(Pt,nt.instanceIndex),$&&$.inventory&&($.inventory.battery=Math.min(Ct,($.inventory.battery||0)+50)),t?.emit?.("item:pickup",{id:nt.id,type:nt.type,label:nt.label}),{ok:!0,message:"Bateria recarregada (+50%).",tone:"good",kind:"battery"})}if(nt.type==="shard"){nt.collected=!0,nt.mesh.visible=!1,Zn(_n,nt.landmarkIndex),ai(nt.landmarkIndex),S.setLit(nt.landmarkIndex,!0);let Ct=0;if($&&$.progression){$.progression.collectedShardIds.includes(nt.id)||$.progression.collectedShardIds.push(nt.id),Ct=Math.min(Dt.TOTAL_SHARDS,$.progression.shardsCollected+1),$.progression.shardsCollected=Ct;const Ot=$0(Ct);$.progression.voidCorruption=Ot.corruption,Ot.index!==$.progression.voidPhaseIndex&&($.progression.voidPhaseIndex=Ot.index,$.progression.voidPhaseName=Ot.name,$n=Ot.index,t?.emit?.("void:phase",{index:Ot.index,name:Ot.name,corruption:Ot.corruption,shardsCollected:Ct}))}else{Ct=E.filter(Jt=>Jt.collected).length;const Ot=$0(Ct);Ot.index!==$n&&($n=Ot.index,t?.emit?.("void:phase",{index:Ot.index,name:Ot.name,corruption:Ot.corruption,shardsCollected:Ct}))}return t?.emit?.("item:pickup",{id:nt.id,type:"shard",label:nt.label,shardName:nt.shardName,shardsCollected:Ct}),Ct>=Dt.TOTAL_SHARDS?(Dn.isOpen=!0,$&&$.progression&&($.progression.portalOpen=!0),t?.emit?.("portal:opened",{x:Dn.x,z:Dn.z}),{ok:!0,message:"Todos os fragmentos reunidos! O Portal do Vazio se abriu ao norte!",tone:"void",kind:"shard"}):{ok:!0,message:`Fragmento coletado: ${nt.shardName} (${Ct}/${Dt.TOTAL_SHARDS})`,tone:"shard",kind:"shard"}}return{ok:!1,message:"",tone:"muted",kind:nt.type}}function ys(j,$){let nt=null,Ct=1/0;for(let Ot=0;Ot<E.length;Ot++){const Jt=E[Ot];if(Jt.collected)continue;const Qt=Jt.x-j,Xt=Jt.z-$,Ue=Qt*Qt+Xt*Xt;Ue<Ct&&(Ct=Ue,nt=Jt)}return nt?{id:nt.id,name:nt.shardName,x:nt.x,z:nt.z,dist:Math.sqrt(Ct)}:{id:"portal",name:"Portal do Vazio",x:l,z:u,dist:Math.hypot(l-j,u-$),isPortal:!0}}function D(){for(const j of W)j.collected=!1,j.mesh&&(j.mesh.visible=!0);C.clear();for(const j of Z)tt(At,j.instanceIndex,j.x,j.y,j.z,j.rotY);for(const j of ut)tt(Pt,j.instanceIndex,j.x,j.y,j.z,j.rotY);for(const j of E)tt(_n,j.landmarkIndex,j.x,j.baseY,j.z),tt(un,j.landmarkIndex,j.x,j.baseY-.65,j.z);for(const j of[At,Pt,_n,un])j.instanceMatrix.needsUpdate=!0;for(let j=0;j<Dt.TOTAL_SHARDS;j++)S.setLit(j,!1);Dn.isOpen=!1,Hn=0,Yn=0,$n=0}const et=[new Kt(.42,.72,1.15),new Kt(1.35,.72,.26),new Kt(1.35,.2,.12)],gt=new Kt(10466480),vt=new Kt(13886170),it=new cn,Bt=new z().crossVectors(St,os).normalize(),Vt=new z().crossVectors(os,Bt).normalize();let Zt=-1,qt=0;function ee(j,$,nt,Ct){const Ot=Math.min(Math.max(j||0,0),.1),Jt=$||0,Qt=nt&&nt.progression,Xt=Qt?Zi(Qt.voidCorruption>0?Qt.voidCorruption:(Qt.shardsCollected||0)/Dt.TOTAL_SHARDS,0,1):0;Yn=ni(Yn,Xt,1-Math.exp(-Ot*1.4));const Ue=Yn,_e=ze(.18,.52,Ue),dn=ze(.48,.85,Ue),gi=ze(.8,1,Ue);if(Ge.uTime.value=Jt,Ge.uCorruption.value=Ue,Ge.uWind.value=1+dn*1.2,i.fog.color.copy(f.fog[0]).lerp(f.fog[1],_e).lerp(f.fog[2],dn).lerp(f.fog[3],gi),i.fog.density=d*(1+_e*.12+dn*.1),p.color.copy(f.moon[0]).lerp(f.moon[1],_e).lerp(f.moon[2],dn),p.intensity=g*(1-_e*.12),v.color.copy(f.sky[0]).lerp(f.sky[1],ze(.28,.9,Ue)),v.groundColor.copy(f.ground[0]).lerp(f.ground[1],ze(.32,.92,Ue)),Ct){if(Ge.uViewer.value.copy(Ct),bt.update(Ct.x,Ct.z),p.castShadow){const Mn=m*2/p.shadow.mapSize.x;zt.set(Ct.x,0,Ct.z-6);const hn=Math.round(zt.dot(Bt)/Mn)*Mn-zt.dot(Bt),In=Math.round(zt.dot(Vt)/Mn)*Mn-zt.dot(Vt);zt.addScaledVector(Bt,hn).addScaledVector(Vt,In),p.target.position.copy(zt),p.position.copy(zt).addScaledVector(os,110),p.target.updateMatrixWorld()}let de=-1,Ze=2116;for(let Mn=0;Mn<w.length;Mn++){const hn=w[Mn],In=(hn.x-Ct.x)**2+(hn.z-Ct.z)**2;In<Ze&&(Ze=In,de=Mn)}de!==Zt?(qt=Math.max(0,qt-Ot*2),qt===0&&(Zt=de,de>=0&&(k.position.set(w[de].x,w[de].y,w[de].z),k.color.copy(w[de].color)))):de>=0&&(qt=Math.min(1,qt+Ot*.9))}const on=Math.sin(Jt*7.3)*.5+Math.sin(Jt*17.9+1.2)*.3+Math.cos(Jt*23.1)*.2;U.intensity=8*(1+on*.16),F.intensity=11*(1+Math.sin(Jt*9.1+2)*.05+on*.05),Y.intensity=3.5*(1+on*.3),k.intensity=Zt>=0?w[Zt].power*qt*(1+on*.12):0,Oe.uTint.value.copy(et[0]).lerp(et[1],ze(.3,.78,Ue)).lerp(et[2],gi);for(let de=0;de<E.length;de++){const Ze=E[de];Ze.collected||(mt.setFromEuler(it.set(.08,Jt*.55+de*.7,.06)),yt.compose(zt.set(Ze.x,Ze.baseY+Math.sin(Jt*1.5+de*.9)*.07,Ze.z),mt,Ut),_n.setMatrixAt(Ze.landmarkIndex,yt))}_n.instanceMatrix.needsUpdate=!0,_n.visible=un.visible=!(Qt&&Qt.shardsCollected>=Dt.TOTAL_SHARDS);const ki=Dn.isOpen||Qt&&Qt.portalOpen?1:0;ki&&(Dn.isOpen=!0),Hn=ni(Hn,ki,1-Math.exp(-Ot*1.8)),S.uniforms.uOpen.value=Hn,S.mesh.visible=Hn>.004,S.light.color.copy(gt).lerp(vt,Hn),S.light.intensity=.4+Ue*1.5+Hn*34,Et.update(Jt,ze(.46,.78,Ue))}return{getHeightAt:Vn,colliders:y,interactables:W,consumeInteractable:Ao,getNearestUncollectedShard:ys,isInsideCabin:Bi,portal:Dn,setQuality:oo,reset:D,update:ee,lights:{moon:p,lamp:U},registerSpotShadow:j=>ht(j,!0),afterRender:()=>{N.visible=!1}}}function ru(i,t,e){const n=ln(e+5),o=new ye(i*.72,i,t,6,1,!0),s=o.attributes.position,r=[];for(let d=0;d<6;d++)r.push([.8+n()*.45,(n()-.5)*t*.25]);for(let d=0;d<s.count;d++){const v=d%7%6;s.setXYZ(d,s.getX(d)*r[v][0],s.getY(d)+(s.getY(d)>0?r[v][1]:-r[v][1]*.6),s.getZ(d)*r[v][0])}const a=o.toNonIndexed(),c=Array.from(a.attributes.position.array),l=d=>Array.from({length:6},(v,g)=>[s.getX(d*7+g),s.getY(d*7+g),s.getZ(d*7+g)]),u=l(0),h=l(1);for(let d=0;d<6;d++)c.push(...u[d],...u[(d+1)%6],i*.15,t*.92,0),c.push(...h[(d+1)%6],...h[d],-i*.1,-t*.98,0);const f=new Re;return f.setAttribute("position",new ce(c,3)),f.computeVertexNormals(),f}function Q2(){const i=new _c;i.moveTo(-.13,-.02),i.lineTo(.3,-.036),i.quadraticCurveTo(.44,-.038,.47,.03),i.lineTo(.3,.026),i.lineTo(-.13,.02);const t=new ia(i,{depth:.003,bevelEnabled:!0,bevelThickness:.0015,bevelSize:.0015,bevelSegments:1});t.rotateX(-Math.PI/2);const e=xe(new Qs(.017,.11,4,12),-.2,.003,0,0,0,Math.PI/2,1,1,1),n=[-.24,-.2,-.16].map(o=>_t(xe(new Pn(.018,.003,6,14),o,.003,0,0,Math.PI/2,0),6969932));return pi([_t(t,16777215),_t(e,4863270),...n])}const tx=(i,t,e)=>{let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function ne(i,t,e){const n=Math.floor(i),o=Math.floor(t),s=Math.floor(e);let r=i-n,a=t-o,c=e-s;r=r*r*(3-2*r),a=a*a*(3-2*a),c=c*c*(3-2*c);let l=0;for(let u=0;u<8;u++){const h=u&1,f=u>>1&1,d=u>>2;l+=tx(n+h,o+f,s+d)*(h?r:1-r)*(f?a:1-a)*(d?c:1-c)}return l*2-1}const re=(i,t,e)=>i+(t-i)*e,$t=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Be=(i,t,e)=>[re(i[0],t[0],e),re(i[1],t[1],e),re(i[2],t[2],e)];function _s(i){const t=Object.keys(i),e={};t.forEach((o,s)=>e[o]=s);const n=()=>{const o={};return{bones:t.map(r=>{const[a,c,l,u]=i[r],h=new oh;if(h.name=r,u){const f=i[u];h.position.set(a-f[0],c-f[1],l-f[2]),o[u].add(h)}else h.position.set(a,c,l);return h.userData.rest=h.position.clone(),o[r]=h,h}),by:o}};return{names:t,index:e,defs:i,count:t.length,instantiate:n}}function eo(i){const t=[];function e(o,s,r){const a=o.attributes.position,c=o.attributes.normal,l=a.count,u=new Float32Array(l*3),h=new Float32Array(l*4);let f=o.attributes.skinIndex?.array,d=o.attributes.skinWeight?.array;(!f||r)&&(f=new Uint16Array(l*4),d=new Float32Array(l*4));for(let g=0;g<l;g++){const p=a.getX(g),m=a.getY(g),_=a.getZ(g),y=s(p,m,_,c.getX(g),c.getY(g),c.getZ(g));if(u.set([y[0],y[1],y[2]],g*3),h.set([y[3]??0,y[4]??1,y[5]??1,y[6]??0],g*4),r){const x=r(p,m,_);let T=0;for(let b=0;b<Math.min(4,x.length);b++)T+=x[b][1];for(let b=0;b<Math.min(4,x.length);b++)f[g*4+b]=i.index[x[b][0]],d[g*4+b]=x[b][1]/(T||1)}}const v=o.index?o.index.array:Uint32Array.from({length:l},(g,p)=>p);return t.push({pos:a.array,nor:c.array,col:u,surf:h,si:f,sw:d,idx:v,count:l}),n}const n={flesh(o,s,r,a,c,{detail:l=null,soft:u=.09}={}){const h=o.map(f=>({...f,bone:i.index[f.bone]??0}));return e(wc(h,s,r,a,{detail:l,bones:i.count,soft:u}),c)},part(o,s,r){return e(o,typeof r=="function"?r:()=>r,typeof s=="function"?s:()=>[[s,1]])},build(){let o=0,s=0;for(const h of t)o+=h.count,s+=h.idx.length;const r=(h,f,d)=>{const v=new h(o*d);let g=0;for(const p of t)v.set(p[f],g),g+=p.count*d;return v},a=new Re;a.setAttribute("position",new ue(r(Float32Array,"pos",3),3)),a.setAttribute("normal",new ue(r(Float32Array,"nor",3),3)),a.setAttribute("color",new ue(r(Float32Array,"col",3),3)),a.setAttribute("aSurf",new ue(r(Float32Array,"surf",4),4)),a.setAttribute("skinIndex",new ue(r(Uint16Array,"si",4),4)),a.setAttribute("skinWeight",new ue(r(Float32Array,"sw",4),4));const c=new Uint32Array(s);let l=0,u=0;for(const h of t){for(let f=0;f<h.idx.length;f++)c[l++]=h.idx[f]+u;u+=h.count}return a.setIndex(new ue(c,1)),a.computeBoundingSphere(),a}};return n}function xh(i,t){const e=t.map(n=>i.defs[n]);return(n,o,s)=>{let r=1e9,a=0,c=0;for(let l=0;l<e.length-1;l++){const u=e[l],h=e[l+1],f=[h[0]-u[0],h[1]-u[1],h[2]-u[2]],d=Math.min(1,Math.max(0,((n-u[0])*f[0]+(o-u[1])*f[1]+(s-u[2])*f[2])/(f[0]**2+f[1]**2+f[2]**2))),v=Math.hypot(n-u[0]-f[0]*d,o-u[1]-f[1]*d,s-u[2]-f[2]*d);v<r-1e-6&&(r=v,a=l,c=d)}return c<.5&&a>0?[[t[a],.5+c],[t[a-1],.5-c]]:c>=.5?[[t[a],1.5-c],[t[Math.min(a+1,t.length-1)],c-.5+1e-4]]:[[t[a],1]]}}function au(i,{folds:t=9,depth:e=.05,tear:n=.25,seed:o=1,open:s=0,seg:r=72,rows:a=26,thick:c=0}={}){const l=[],u=[],h=d=>{const v=d*(i.length-1),g=Math.min(i.length-2,Math.floor(v)),p=v-g;return i[g].map((m,_)=>re(m,i[g+1][_],p))};for(let d=0;d<=a;d++){const v=d/a,[g,p,m,_=0]=h(v);for(let y=0;y<=r;y++){const x=y/r,T=s/2+x*(Math.PI*2-s),b=Math.sin(T),A=Math.cos(T),w=ne(b*2.2+o*7,v*1.6,A*2.2),M=1+(Math.sin(T*t+w*2.6+o)*.6+Math.sin(T*t*2.3+w*4+o*2)*.3)*e*$t(0,.5,v)/Math.max(p,.05),P=Math.max(0,ne(b*5.5+o,3.3,A*5.5)*.6+ne(b*14+o,9.1,A*14)*.4+.25);if(l.push(b*(p+c)*M,g+P*n*$t(.55,1,v),_+A*(m+c)*M),d<a&&y<r){const N=d*(r+1)+y;u.push(N,N+r+1,N+1,N+1,N+r+1,N+r+2)}}}const f=new Re;return f.setAttribute("position",new ce(l,3)),f.setIndex(u),f.computeVertexNormals(),f}function K0(i,{triplanar:t=1.6,normal:e=1,metalness:n=0,wear:o=!1}={}){const s={uReveal:{value:0},uHit:{value:0},uWind2:{value:0},uGlow:{value:1},uGlowTint:{value:new Kt(1,1,1)},uTime:Ge.uTime,uWear:{value:0},uFill:{value:new Kt(0,0,0)}},r=wn(i,{triplanar:t,normal:e,metalness:n,vertexColors:!0,side:Ye,extend:{key:o?"creature-wear":"creature",apply(a){Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
            }`),o&&(a.fragmentShader=ex(a.fragmentShader,t))}}});return r.userData.u=s,r}function ex(i,t){return i.replace("#include <common>",`#include <common>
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
    }`)}const Lt=(i,t)=>i*t,nx=Ce.lerp,ra=(i,t)=>({...i,bone:t}),le=(i,t,e,n,o,s=.05)=>ra(Je.cone(t,e,n,o,0,s),i),me=(i,t,e,n=.05,o=0)=>ra(Je.ellipsoid(t,e,0,n,!1,o),i),bn=(i,t,e=.03,n=0)=>ra(Je.ellipsoid(i,t,0,e,!0,n),"root"),j0=(i,t,e)=>Ae([[...i,e],[(i[0]+t[0])/2,(i[1]+t[1])/2,(i[2]+t[2])/2,e*.62],[...t,8e-4]],{sides:6,cap:!1}),zn=(i,t=7)=>Ae(i,{sides:t,cap:!0,smooth:2});function er(i){const t={};for(const[e,n,o,s,r]of i)for(const a of[-1,1]){const c=a<0?"L":"R";t[e+c]=[n*a,o,s,r.endsWith("*")?r.slice(0,-1)+c:r]}return t}const _h=[[[-.1,2.62,-.1],[-.36,2.98,-.34],[-.74,3.22,-.38],[-1.1,3.1,-.22],[-1.36,2.72,-.04],[-1.44,2.26,.1]],[[.1,2.62,-.1],[.34,3.02,-.36],[.66,3.38,-.44],[1.06,3.46,-.3],[1.4,3.18,-.1],[1.58,2.76,.06]],[[-.12,2.4,-.12],[-.46,2.52,-.42],[-.9,2.46,-.52],[-1.24,2.14,-.42],[-1.4,1.68,-.24],[-1.36,1.22,-.1]],[[.12,2.4,-.12],[.44,2.46,-.44],[.84,2.34,-.58],[1.18,1.98,-.5],[1.32,1.5,-.3],[1.24,1.06,-.16]]];function ix(){const i={root:[0,0,0,null],hips:[0,1.76,0,"root"],spine:[0,2.08,0,"hips"],chest:[0,2.42,0,"spine"],neck:[0,2.78,0,"chest"],head:[0,2.98,.01,"neck"],...er([["arm",.255,2.68,0,"chest"],["fore",.325,1.96,-.03,"arm*"],["hand",.345,1.22,.05,"fore*"],["thigh",.105,1.72,0,"hips"],["shin",.125,.92,.02,"thigh*"],["foot",.13,.1,-.02,"shin*"]])};return _h.forEach((t,e)=>t.slice(0,5).forEach((n,o)=>i[`t${e}_${o}`]=[...n,o?`t${e}_${o-1}`:"chest"])),_s(i)}function ox(i){const t=eo(i),e=[me("chest",[0,2.48,0],[.19,.3,.118],.05),le("chest",[-.235,2.665,-.005],[.235,2.665,-.005],.07,.07,.12),le("spine",[0,2.3,0],[0,1.98,0],.128,.118,.1),le("hips",[0,1.98,0],[0,1.6,0],.125,.168,.08),me("hips",[0,1.55,0],[.185,.1,.135],.05)];for(const a of[-1,1]){const c=a<0?"L":"R";e.push(le(`arm${c}`,[Lt(a,.262),2.66,0],[Lt(a,.325),1.96,-.03],.066,.05,.05),le(`fore${c}`,[Lt(a,.325),1.96,-.03],[Lt(a,.345),1.3,.04],.05,.043,.03),le(`thigh${c}`,[Lt(a,.098),1.66,0],[Lt(a,.125),.92,.02],.088,.06,.03),le(`shin${c}`,[Lt(a,.125),.92,.02],[Lt(a,.13),.13,-.02],.06,.056,.03),me(`foot${c}`,[Lt(a,.135),.055,.075],[.052,.05,.165],.03))}t.flesh(e,[-.5,-.02,-.3],[.5,2.84,.34],.0205,(a,c,l,u,h,f)=>{const d=ne(a*5,c*4,l*5)*.3+1;if(c<.105&&l>-.1)return[.01,.01,.011,0,.28,.1];const v=l>.03&&c>1.5&&c<2.27&&Math.abs(a-.012)<.012?.4:1,g=l>.05&&Math.hypot(a-.035,c-2.18)<.02?3:1,p=.021*d*v*g;return[p,p*1.02,p*1.12,0,.85,1]},{detail:(a,c,l)=>{const u=Math.exp(-(((c-1.96)/.17)**2))*$t(.24,.29,Math.abs(a)),h=Math.exp(-(((c-.9)/.22)**2))*(c<1.3?1:0);return Math.sin(c*46+ne(a*9,c*5,l*9)*5)*.0055*(u+h*.8+.12)+ne(a*7,c*5,l*7)*.006}});const n=(a,c)=>{let l=.3;for(let u=0;u<40;u++){const h=zr(e,a,c,l);if(h<.002)break;if(l-=h*.8,l<-.02)return-.02}return l},o=(a,c,l,u,h=8,f=16)=>{const d=[],v=[];for(let p=0;p<=f;p++){const m=re(c,l,p/f),[_,y]=a(m);for(let x=0;x<=h;x++){const T=re(_,y,x/h);if(d.push(T,m,n(T,m)+u),p<f&&x<h){const b=p*(h+1)+x;v.push(b,b+1,b+h+1,b+1,b+h+2,b+h+1)}}}const g=new Re;return g.setAttribute("position",new ce(d,3)),g.setIndex(v),g.computeVertexNormals(),g},s=a=>(a-2.27)*.17;t.part(o(a=>[-s(a),s(a)],2.27,2.785,.012),"chest",(a,c)=>{const l=.4+ne(a*20,c*9,1)*.05;return[l,l*.98,l*.93,0,.8,.25]}),t.part(o(a=>a>2.7?[-.022,.022]:[-.014-(2.7-a)*.035,.014+(2.7-a)*.035],2.285,2.78,.019,4,14),"chest",[.06,.004,.006,0,.45,.4]);for(const a of[-1,1])t.part(o(c=>{const l=[Lt(a,s(c)),Lt(a,s(c)+.012+Math.max(0,c-2.27)*.16*(c>2.62?1-(c-2.62)*3.2:1))];return a>0?l:[l[1],l[0]]},2.265,2.755,.02,5,16),"chest",(c,l)=>{const u=.03+ne(c*20,l*9,1)*.004;return[u,u,u*1.1,0,.42,.5]});t.flesh([le("neck",[0,2.72,-.02],[0,3.02,-.022],.056,.043,.03),me("head",[0,3.2,-.006],[.112,.15,.132],.04),me("head",[0,3.085,.036],[.07,.105,.078],.09),bn([-.045,3.185,.134],[.03,.024,.024],.07),bn([.045,3.185,.134],[.03,.024,.024],.07),me("head",[0,3.145,.11],[.012,.04,.018],.05),bn([0,3.062,.128],[.04,.006,.013],.035),bn([-.09,3.09,.055],[.02,.05,.04],.06),bn([.09,3.09,.055],[.02,.05,.04],.06)],[-.17,2.72,-.18],[.17,3.42,.18],.0125,(a,c,l)=>{const u=Math.abs(ne(a*17,c*13,l*17)),h=$t(.07,0,u)*.22*$t(3.12,3.3,c),f=Math.exp(-(((Math.abs(a)-.045)/.03)**2)-((c-3.185)/.026)**2)*$t(.05,.1,l),d=Math.exp(-((a/.04)**2)-((c-3.062)/.01)**2)*$t(.05,.09,l),v=(.5+ne(a*8,c*8,l*8)*.06)*(1-h)*(1-f*.62)*(1-d*.45)*re(.62,1,$t(2.78,2.98,c));return[v,v*.965,v*.89,.012,.46,0]},{soft:.05}),t.part(xe(Ae([[-.066,2.8,.01,.016],[0,2.775,.07,.018],[.066,2.8,.01,.016],[0,2.835,-.066,.016],[-.066,2.8,.01,.016]],{sides:6}),0,0,0),"chest",[.46,.45,.42,0,.8,0]);const r=(a,c)=>{const l=re(.2,.52,$t(.8,1.22,c));return[l,l*.95,l*.87,0,.5,0]};for(const a of[-1,1]){const c=a<0?"L":"R";t.part(xe(new ye(.049,.05,.05,14),Lt(a,.345),1.285,.042),`fore${c}`,[.42,.41,.39,0,.8,0]),t.part(zn([[Lt(a,.345),1.3,.042,.027],[Lt(a,.347),1.21,.055,.031],[Lt(a,.349),1.13,.066,.034],[Lt(a,.349),1.09,.07,.02]],10),`hand${c}`,r);for(let l=0;l<5;l++){const u=l===4,h=u?.105:.032+l*.024,f=u?.2:[.3,.36,.38,.33][l],d=u?1.18:1.115,v=Lt(a,.349),g=(l-1.5)*.02;t.part(zn([[v,d,h,.013],[v+Lt(a,.012),d-f*.38,h+g*.7+(u?.05:0),.0105],[v+Lt(a,.004),d-f*.72,h+g+(u?.055:.01),.0085],[v-Lt(a,.02),d-f,h+g+.03,.002]]),`hand${c}`,r)}}return _h.forEach((a,c)=>{const l=Ae(a.map((u,h)=>[...u,.046*(1-h/5*.93)+.002]),{sides:8,cap:!0,smooth:5});t.part(l,xh(i,[0,1,2,3,4].map(u=>`t${c}_${u}`)),(u,h,f)=>{const d=.012+Math.max(0,ne(u*12,h*12,f*12))*.015;return[d*1.25,d,d*1.1,0,.24,.15]})}),t.build()}function sx(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED"||n==="FLEEING",c=Math.min(1.3,o*.32),l=e*(s?4.6:2.3);i.hips.position.y=i.hips.userData.rest.y+Math.sin(l*2)*.03*c,i.spine.rotation.set(r?.22:a?-.24:s?.16:.03,0,Math.sin(l)*.02),i.chest.rotation.set(r?.12:.02+Math.sin(e*1.1)*.012,0,0);const u=Math.sin(e*.7)>.86?Math.sin(e*34)*.1:0;i.neck.rotation.set(a?-.35:r?-.22:.02,Math.sin(e*.45)*.14,Math.sin(e*.31)*.12),i.head.rotation.set(s?-.12:.05,Math.sin(e*.9)*.08,Math.sin(e*.55)*.2+u);for(const d of[-1,1]){const v=d<0?"L":"R",g=Math.sin(l+(d<0?0:Math.PI));i[`thigh${v}`].rotation.set(-g*.4*c,0,0),i[`shin${v}`].rotation.set(Math.max(0,Math.sin(l+(d<0?0:Math.PI)+1.9))*.75*c,0,0),i[`foot${v}`].rotation.set(g*.12*c,0,0),r?(i[`arm${v}`].rotation.set(-1.55+Math.sin(e*13+d)*.05,0,d*.42),i[`fore${v}`].rotation.set(-.45,0,-d*.3),i[`hand${v}`].rotation.set(-.55+Math.sin(e*17+d)*.12,0,0)):a?(i[`arm${v}`].rotation.set(-.5,0,d*.75),i[`fore${v}`].rotation.set(-.9,0,0),i[`hand${v}`].rotation.set(.3,0,0)):(i[`arm${v}`].rotation.set((s?-.75:0)+g*.22*c,0,d*(s?.16:.03)),i[`fore${v}`].rotation.set((s?-.55:-.1)+g*.1*c,0,0),i[`hand${v}`].rotation.set(-.06+Math.sin(e*1.3+d)*.05,0,0))}const h=r?.34:s?.27:a?.36:.14,f=r?5.5:s?3.4:a?6.5:1.15;for(let d=0;d<4;d++){const v=d%2?1:-1;for(let g=0;g<5;g++){const p=i[`t${d}_${g}`],m=e*f+d*1.7-g*.85;p.rotation.set(Math.sin(m)*h+(r?.14:0),Math.cos(m*.8)*h*.7-(r||s?v*.16:0),Math.sin(m*.63+1)*h)}}}function rx(){return _s({root:[0,0,0,null],hips:[0,.86,-.46,"root"],spine:[0,1,-.18,"hips"],chest:[0,1.02,.12,"spine"],neck:[0,1,.36,"chest"],head:[0,.98,.54,"neck"],jaw:[0,.915,.6,"head"],...er([["arm",.2,.98,.24,"chest"],["fore",.4,.66,0,"arm*"],["hand",.35,.115,.36,"fore*"],["thigh",.115,.84,-.46,"hips"],["shin",.28,.66,-.06,"thigh*"],["foot",.245,.13,-.46,"shin*"]])})}function ax(i){const t=eo(i),e=[me("chest",[0,.95,.12],[.165,.15,.215],.05,.1),me("chest",[0,.985,.26],[.15,.095,.105],.06),le("spine",[0,.985,.02],[0,.93,-.32],.085,.062,.09),me("hips",[0,.855,-.45],[.118,.088,.105],.07),le("neck",[0,.995,.3],[0,.99,.5],.058,.047,.06)],n=a=>a>.3?1.055:a>-.05?1.085-(a-.12)**2*.6:1.06-(-.05-a)*.3;for(let a=0;a<15;a++){const c=.46-a*.068;e.push(me(c>.3?"neck":c>0?"chest":c>-.32?"spine":"hips",[0,n(c)-.004,c],[.013,.027,.017],.028))}for(const a of[-1,1]){const c=a<0?"L":"R";e.push(me("chest",[Lt(a,.105),1.06,.12],[.05,.02,.095],.045),me(`arm${c}`,[Lt(a,.2),.985,.235],[.056,.055,.06],.05),le(`arm${c}`,[Lt(a,.2),.98,.24],[Lt(a,.4),.66,0],.043,.028,.03),me(`fore${c}`,[Lt(a,.404),.662,-.008],[.034,.036,.036],.03),le(`fore${c}`,[Lt(a,.4),.66,0],[Lt(a,.372),.4,.17],.036,.027,.03),le(`fore${c}`,[Lt(a,.372),.4,.17],[Lt(a,.35),.125,.35],.027,.021,.03),me(`hand${c}`,[Lt(a,.348),.075,.395],[.044,.026,.056],.03),me(`thigh${c}`,[Lt(a,.125),.845,-.455],[.066,.066,.07],.05),le(`thigh${c}`,[Lt(a,.125),.84,-.45],[Lt(a,.28),.66,-.06],.054,.034,.04),me(`shin${c}`,[Lt(a,.284),.665,-.045],[.038,.042,.038],.03),le(`shin${c}`,[Lt(a,.28),.66,-.06],[Lt(a,.262),.38,-.28],.037,.028,.03),le(`shin${c}`,[Lt(a,.262),.38,-.28],[Lt(a,.245),.12,-.47],.026,.021,.03),le(`foot${c}`,[Lt(a,.245),.11,-.47],[Lt(a,.27),.045,-.3],.029,.023,.03))}const o=[.09,.06,.045],s=(a,c,l)=>{const u=ne(a*9,c*9,l*9),h=$t(.06,0,Math.abs(ne(a*14+5,c*14,l*14)))*.35;let f=Be([.62,.6,.565],[.5,.44,.415],$t(-.3,.5,u));f=Be(f,[.3,.2,.23],h),f=Be(f,o,$t(.5,.08,c)*.8);const d=Math.abs(a)>.05&&l>-.1&&l<.28&&c<1.03?$t(.2,-.9,Math.cos((l-c*.35)*118))*.45:0;return[...Be(f,[.17,.11,.105],d),0,.92,.85]};t.flesh(e,[-.5,0,-.62],[.5,1.16,.56],.0165,s,{soft:.07,detail:(a,c,l)=>{let u=ne(a*16,c*16,l*16)*.0035;const h=$t(.03,.09,Math.abs(a))*$t(1.04,.98,c);return l>-.1&&l<.28&&Math.abs(a)<.19&&(u+=-Math.cos((l-c*.35)*118)*.0075*h),u}}),t.flesh([me("head",[0,1.025,.585],[.083,.088,.118],.03),me("head",[0,.985,.675],[.058,.06,.07],.05),le("neck",[0,.99,.46],[0,1,.55],.05,.05,.04),le("head",[-.068,.995,.655],[.068,.995,.655],.019,.019,.03),me("jaw",[0,.88,.66],[.05,.022,.07],.02,.36),le("jaw",[-.056,.96,.585],[-.044,.885,.65],.015,.013,.02),le("jaw",[.056,.96,.585],[.044,.885,.65],.015,.013,.02),bn([-.036,1.01,.735],[.026,.021,.04],.016),bn([.036,1.01,.735],[.026,.021,.04],.016),bn([0,.965,.745],[.011,.013,.02],.01),bn([0,.915,.69],[.042,.027,.075],.012)],[-.13,.81,.44],[.13,1.14,.8],.0098,(a,c,l)=>{const u=s(a,c,l),h=Math.exp(-(((Math.abs(a)-.036)/.027)**2)-((c-1.01)/.024)**2)*$t(.66,.7,l),f=Math.exp(-((a/.046)**2)-((c-.915)/.04)**2)*$t(.58,.66,l);return[...Be(Be([u[0],u[1],u[2]],[.035,.014,.014],Math.min(1,h*1.15)),[.07,.006,.006],Math.min(1,f*1.25)),0,f>.4?.35:.85,.7*(1-f)]},{soft:.03,detail:(a,c,l)=>ne(a*30,c*30,l*30)*.0018});for(const a of[-1,1]){t.part(xe(new Ui(.0088,10,8),Lt(a,.036),1.009,.715),"head",[1,.72,.36,5,.2,0]);for(let u=0;u<6;u++){const h=.12+u*.24,f=Lt(a,Math.sin(h)*.043),d=.668+Math.cos(h)*.058,v=.021+u*7%3*.006+(u===1?.012:0);t.part(j0([f,.945,d],[f*.92,.945-v,d+.004],.0052),"head",[.52,.44,.28,0,.35,0]),t.part(j0([f*.94,.888,d-.012],[f*.9,.888+v*.95,d-.004],.005),"jaw",[.5,.42,.27,0,.35,0])}const c=a<0?"L":"R",l=(u,h,f)=>{const d=$t(.4,.56,f);return[re(.15,.028,d),re(.105,.022,d),re(.085,.02,d),0,re(.8,.28,d),0]};for(let u=0;u<4;u++){const h=(u-1.5)*.026,f=Lt(a,.348)+h,d=[.21,.26,.255,.2][u];t.part(zn([[f,.078,.415,.0135],[f+h*.55,.108,.415+d*.36,.0115],[f+h*.9,.07,.415+d*.7,.0088],[f+h*1.1,.006,.415+d*1.12,.0015]]),`hand${c}`,l),t.part(zn([[Lt(a,.268)+h*.7,.045,-.31,.0125],[Lt(a,.275)+h*1.1,.05,-.235,.01],[Lt(a,.28)+h*1.3,.008,-.165,.002]]),`foot${c}`,[.085,.058,.045,0,.7,0])}t.part(zn([[Lt(a,.318),.085,.375,.012],[Lt(a,.268),.075,.425,.009],[Lt(a,.246),.012,.485,.0015]]),`hand${c}`,l)}return t.build()}function cx(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",c=Math.min(1.35,o*.36),l=e*(s?10.5:4.4),u=i.hips,h=Math.sin(e*2.6)*.02;if(r)u.position.y=u.userData.rest.y-.02,u.rotation.set(-.62,0,0),i.spine.rotation.set(-.3,0,0),i.chest.rotation.set(-.12,0,Math.sin(e*20)*.03),i.neck.rotation.set(.62,0,0),i.head.rotation.set(.42,Math.sin(e*23)*.1,Math.sin(e*17)*.12),i.jaw.rotation.x=.55;else{u.position.y=u.userData.rest.y+Math.abs(Math.sin(l))*.09*c-(a?.1:0),u.rotation.set(a?-.22:Math.sin(l)*.11*c,0,Math.sin(l*.5)*.05*c),i.spine.rotation.set(-Math.sin(l+.7)*.16*c+h,Math.sin(l*.5)*.08,0),i.chest.rotation.set(Math.sin(l+1.1)*.1*c+h,0,0),i.neck.rotation.set(a?-.5:-.08-Math.sin(l)*.08*c,Math.sin(e*1.4)*.22*(s?.2:1),0);const f=Math.sin(e*.9)>.8?Math.sin(e*41)*.12:0;i.head.rotation.set(-.06,Math.sin(e*1.1)*.12,Math.sin(e*.7)*.22+f),i.jaw.rotation.x=s?.3+Math.sin(e*9)*.1:.02+Math.max(0,Math.sin(e*1.9))*.14}for(const f of[-1,1]){const d=f<0?"L":"R",v=l+(f<0?0:s?.7:Math.PI);if(r)i[`arm${d}`].rotation.set(-.85+Math.sin(e*15+f)*.05,0,f*.75),i[`fore${d}`].rotation.set(-.85,0,f*.25),i[`hand${d}`].rotation.set(-.35,0,0),i[`thigh${d}`].rotation.set(.58,0,0),i[`shin${d}`].rotation.set(.02,0,0),i[`foot${d}`].rotation.set(.02,0,0);else{const g=Math.sin(v);i[`arm${d}`].rotation.set(-g*.55*c-(a?.5:0),0,a?f*.4:0),i[`fore${d}`].rotation.set(-Math.max(0,Math.cos(v))*.7*c,0,0),i[`hand${d}`].rotation.set(Math.max(0,Math.cos(v))*.6*c,0,0);const p=Math.sin(v+(s?2.4:Math.PI*.8));i[`thigh${d}`].rotation.set(-p*.5*c,0,0),i[`shin${d}`].rotation.set(Math.max(0,Math.cos(v+2.4))*.55*c,0,0),i[`foot${d}`].rotation.set(p*.25*c,0,0)}}t.uGlow.value=r?2.2:s?1.5:1,t.uGlowTint.value.setRGB(1,r?.35:s?.65:1,r?.2:1)}function lx(){return _s({root:[0,0,0,null],hips:[0,3.68,0,"root"],spine:[0,4.25,.02,"hips"],chest:[0,4.95,0,"spine"],neck:[0,5.75,-.02,"chest"],head:[0,6.85,.05,"neck"],...er([["arm",.56,5.52,0,"chest"],["fore",.76,3.92,-.1,"arm*"],["hand",.8,2.12,.14,"fore*"],["thigh",.24,3.62,0,"hips"],["shin",.33,1.92,.1,"thigh*"],["foot",.36,.2,-.06,"shin*"]])})}function ux(i,t,e){const n=[];for(let a=0;a<=16;a++){const c=a/16;n.push(new Ft(.075+(i-.075)*Math.pow(c,2.3)+(a===16?.012:0),c*t))}for(let a=16;a>=2;a--){const c=a/16;n.push(new Ft((.075+(i-.075)*Math.pow(c,2.3))*.93-.004,c*t-.004))}n.push(new Ft(0,.12*t));const s=new bo(n,30);s.rotateX(Math.PI/2);const r=s.attributes.position;for(let a=0;a<r.count;a++){const c=1+ne(r.getX(a)*3+e,r.getY(a)*3,r.getZ(a)*3)*.05;r.setXY(a,r.getX(a)*c,r.getY(a)*c)}return s.computeVertexNormals(),s}function hx(i){const t=eo(i),e=[me("chest",[0,5.08,.02],[.44,.6,.3],.12),le("chest",[-.5,5.52,-.02],[.5,5.52,-.02],.125,.125,.22),le("spine",[0,4.6,-.03],[0,3.95,-.03],.15,.135,.22),me("hips",[0,3.72,0],[.3,.19,.19],.16),le("neck",[0,5.6,-.02],[0,6.05,-.02],.155,.095,.2),le("neck",[0,6.05,-.02],[0,6.95,.04],.09,.1,.06)];for(let r=0;r<12;r++){const a=5.62-r*.155;e.push(me(a>4.6?"chest":a>4?"spine":"hips",[0,a,a>4.55?-.27+Math.abs(a-5.05)*.1:-.17],[.04,.05,.065],.06))}for(const r of[-1,1]){const a=r<0?"L":"R";e.push(me(`arm${a}`,[Lt(r,.56),5.5,0],[.155,.165,.15],.1),le(`arm${a}`,[Lt(r,.57),5.5,0],[Lt(r,.76),3.92,-.1],.105,.068,.06),me(`fore${a}`,[Lt(r,.76),3.92,-.11],[.092,.11,.095],.06),le(`fore${a}`,[Lt(r,.76),3.92,-.1],[Lt(r,.775),3.2,0],.086,.07,.05),le(`fore${a}`,[Lt(r,.775),3.2,0],[Lt(r,.8),2.14,.14],.066,.05,.05),me(`hand${a}`,[Lt(r,.805),1.96,.17],[.06,.17,.11],.06),le(`thigh${a}`,[Lt(r,.22),3.62,0],[Lt(r,.33),1.92,.1],.14,.082,.1),me(`shin${a}`,[Lt(r,.33),1.93,.13],[.1,.125,.095],.06),le(`shin${a}`,[Lt(r,.33),1.92,.1],[Lt(r,.345),1.2,0],.092,.08,.06),le(`shin${a}`,[Lt(r,.345),1.2,0],[Lt(r,.36),.18,-.06],.074,.056,.06),le(`foot${a}`,[Lt(r,.36),.12,-.1],[Lt(r,.385),.055,.4],.088,.062,.07))}const n=(r,a,c)=>{const l=ne(r*2.4,a*2,c*2.4),u=ne(r*14,a*1.8,c*14);let h=Be([.4,.255,.185],[.21,.12,.095],$t(-.4,.4,l));return h=Be(h,[.075,.04,.034],$t(.1,.55,u)*.8),h=Be(h,[.055,.04,.032],$t(1.4,.1,a)*.7),[...h,0,.95,1]};t.flesh(e,[-1,-.02,-.42],[1,7,.5],.045,n,{soft:.22,detail:(r,a,c)=>{let l=Math.sin(Math.atan2(c,r)*7+ne(r*2,a*.9,c*2)*5)*.01+ne(r*5,a*3,c*5)*.014;return a>4.5&&a<5.42&&Math.abs(r)<.5&&(l+=-Math.cos((a-Math.abs(r)*.35)*48)*.024*$t(.03,.14,Math.abs(r))*$t(4.5,4.65,a)),l}});for(let r=0;r<5;r++){const a=r*1.27,c=[];for(let l=0;l<=9;l++){const u=l/9,h=a+u*(r%2?3.4:-2.8),f=re(.2,.115,$t(0,.35,u))+Math.sin(u*Math.PI*3+r)*.018;c.push([Math.cos(h)*f,5.55+u*1.28,-.02+u*.05+Math.sin(h)*f,.019])}t.part(Ae(c,{sides:6}),"neck",[.03,.026,.025,0,.5,.2])}const o=(r,a,c)=>{const l=ne(r*5,a*5,c*5)+ne(r*15,a*15,c*15)*.4;return[...Be([.215,.205,.175],[.15,.058,.026],$t(-.25,.35,l)),0,re(.55,.95,$t(-.2,.4,l)),.25]};[{bell:.46,len:.98,m:new se().compose(new z(-.1,7.1,.1),new qn().setFromEuler(new cn(.1,-.42,.06)),new z(1,1,1))},{bell:.4,len:.9,m:new se().compose(new z(.12,6.78,.06),new qn().setFromEuler(new cn(-.06,.62,-.05)),new z(1,1,1))}].forEach(({bell:r,len:a,m:c},l)=>{const u=c.clone().invert(),h=new z;t.part(ux(r,a,l*9).applyMatrix4(c),"head",(f,d,v,g,p,m)=>{h.set(f,d,v).applyMatrix4(u);const _=new z(g,p,m).transformDirection(u);if(!(_.x*h.x+_.y*h.y<0||h.z<a*.14))return o(f,d,v);const x=$t(a,a*.25,h.z);return[re(.16,.24,x),re(.045,.012,x),re(.03,.008,x),x*.55,.32,.4]});for(let f=0;f<18;f++){const d=f/18*Math.PI*2+l,v=r*.9,g=.085+f*5%4*.022,p=j0([Math.cos(d)*v,Math.sin(d)*v,a-.035],[Math.cos(d)*(v-g),Math.sin(d)*(v-g),a+.02],.017);t.part(p.applyMatrix4(c),"head",[.5,.43,.29,0,.4,0])}t.part(xe(new Pn(r*1.01,.018,7,34),0,0,a).applyMatrix4(c),"head",o)}),t.part(pi([xe(new ye(.135,.15,.72,14),0,6.96,.03),xe(new ye(.165,.165,.05,14),0,6.66,.03),xe(new ye(.165,.165,.05,14),0,7.3,.03),xe(new ye(.01,.022,.62,6),.03,7.6,0,.05,0,-.1)]),"head",o);for(const r of[-1,1]){const a=r<0?"L":"R",c=(l,u)=>{const h=$t(1.55,1.05,u);return[re(.24,.035,h),re(.14,.026,h),re(.105,.022,h),0,re(.9,.4,h),re(.6,0,h)]};for(let l=0;l<4;l++){const u=.09+l*.06,h=[.8,.98,.95,.76][l],f=Lt(r,.805),d=(l-1.5)*.07;t.part(zn([[f,1.9,u,.036],[f+Lt(r,.05),1.86-h*.38,u+d*.6+.03,.03],[f+Lt(r,.02),1.86-h*.7,u+d+.04,.024],[f-Lt(r,.07),1.86-h,u+d+.1,.003]]),`hand${a}`,c)}t.part(zn([[Lt(r,.79),2.02,.24,.034],[Lt(r,.74),1.82,.4,.027],[Lt(r,.69),1.56,.45,.003]]),`hand${a}`,c);for(let l=0;l<3;l++){const u=(l-1)*.075;t.part(zn([[Lt(r,.385)+u*.7,.07,.36,.045],[Lt(r,.395)+u*1.3,.09,.52,.036],[Lt(r,.4)+u*1.6,.012,.7,.004]]),`foot${a}`,[.055,.036,.03,0,.7,.3])}}return t.build()}function fx(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",c=Math.min(1.2,o*.34),l=e*(s?3.1:1.7);i.hips.position.y=i.hips.userData.rest.y+Math.sin(l*2)*.1*c-(r?.18:0),i.hips.rotation.set(0,Math.sin(l)*.06*c,0),i.spine.rotation.set(r?.32:a?-.2:s?.16:.08,0,Math.sin(l)*.04*c),i.chest.rotation.set(r?.26:.06+Math.sin(e*.9)*.015,Math.sin(l)*.05*c,0),i.neck.rotation.set(r?.1:-.08+Math.sin(e*.5)*.05,0,Math.sin(e*.37)*.07),r?i.head.rotation.set(.45+Math.sin(e*30)*.03,Math.sin(e*27)*.04,0):a?i.head.rotation.set(-.3,Math.sin(e*10)*.4,.3):i.head.rotation.set(s?.28:.1,Math.sin(e*(s?1.4:.42))*(s?.35:1.25),Math.sin(e*.61)*.14);for(const u of[-1,1]){const h=u<0?"L":"R",f=l+(u<0?0:Math.PI);i[`thigh${h}`].rotation.set(-Math.sin(f)*.46*c-(r?.22:0),0,0),i[`shin${h}`].rotation.set(Math.max(0,Math.sin(f+1.9))*.8*c+(r?.36:0),0,0),i[`foot${h}`].rotation.set(Math.sin(f)*.16*c-(r?.14:0),0,0),r?(i[`arm${h}`].rotation.set(-1.25,0,u*.42),i[`fore${h}`].rotation.set(-.55,0,-u*.22),i[`hand${h}`].rotation.set(-.35,0,0)):(i[`arm${h}`].rotation.set(Math.sin(f)*.3*c-(s?.3:.04)-(a?.4:0),0,u*(a?.5:.05)),i[`fore${h}`].rotation.set(-.16-Math.max(0,-Math.sin(f))*.25*c,0,0),i[`hand${h}`].rotation.set(-.1+Math.sin(e*.8+u)*.07,0,0))}t.uGlow.value=r?9:s?3+Math.sin(e*6)*1.2:.6}function dx(){return _s({root:[0,0,0,null],hips:[0,.86,0,"root"],chest:[0,1.34,0,"hips"],neck:[0,1.58,.05,"chest"],head:[0,1.7,.11,"neck"],...er([["arm",.21,1.5,.01,"chest"],["fore",.33,1.1,0,"arm*"],["hand",.33,.7,.14,"fore*"]])})}function px(i){const t=eo(i),e=(s,r,a,c,l,u)=>{const f=.026*(1+ne(s*6,r*3,a*6)*.5)*re(.55,1,$t(0,.6,r)),d=$t(.45,.02,r)*.02;return[f+d,f*.94+d*.72,f*.98+d*.5,0,1,1,$t(.75,.05,r)*.9]},n=(s,r)=>{const a=$t(.75,1.3,r),c=$t(.65,.15,r);return[["chest",a],["hips",(1-a)*(1-c)+.001],["root",(1-a)*c]]};t.part(au([[1.6,.1,.09,.02],[1.53,.235,.15,0],[1.36,.265,.175,-.01],[1,.245,.185,-.01],[.55,.33,.27,-.03],[.02,.47,.4,-.05]],{folds:8,depth:.05,tear:.42,seed:3,rows:34,seg:84}),n,e),t.part(au([[1.63,.105,.095,.02],[1.55,.262,.172,0],[1.34,.318,.21,-.01],[1.05,.33,.235,-.02]],{folds:11,depth:.03,tear:.24,seed:8,rows:18,seg:84}),n,(s,r,a)=>{const c=.034*(1+ne(s*7,r*4,a*7)*.45);return[c,c*.93,c*.95,0,1,1,$t(1.35,1.05,r)*.35]}),t.flesh([me("head",[0,1.755,.035],[.17,.205,.185],.04),le("head",[0,1.86,-.03],[0,1.8,-.22],.11,.03,.1),le("neck",[0,1.6,.02],[0,1.52,0],.125,.15,.08),bn([0,1.735,.19],[.128,.168,.19],.02)],[-.25,1.46,-.28],[.25,2.02,.28],.0155,(s,r,a)=>{const c=e(s,r+1,a),l=$t(.142,.118,Math.hypot(s/1,(r-1.735)/1.31))*$t(0,.05,a);return[c[0]*re(1.2,.25,l),c[1]*re(1.2,.25,l),c[2]*re(1.2,.25,l),0,1,1,0]},{soft:.08,detail:(s,r,a)=>Math.sin(r*34+ne(s*5,r*4,a*5)*6)*.0045+ne(s*9,r*9,a*9)*.006});const o=s=>1.628+s*s*7.4;t.flesh([me("head",[0,1.745,.08],[.093,.128,.1],.03),me("head",[0,1.655,.108],[.066,.068,.07],.05),me("head",[0,1.725,.18],[.01,.03,.012],.03),me("head",[-.052,1.705,.148],[.024,.02,.022],.03),me("head",[.052,1.705,.148],[.024,.02,.022],.03),bn([-.037,1.772,.182],[.023,.021,.034],.014),bn([.037,1.772,.182],[.023,.021,.034],.014),ra(Je.fn((s,r,a)=>Math.max(Math.abs(r-o(s))-.029*Math.sqrt(Math.max(0,1-(s/.082)**2)),Math.abs(s)-.082,.085-a),0,.006,!0),"root")],[-.13,1.56,-.04],[.13,1.9,.22],.0078,(s,r,a)=>{const c=Math.exp(-(((Math.abs(s)-.037)/.026)**2)-((r-1.772)/.025)**2)*$t(.1,.14,a),l=$t(.02,0,Math.abs(r-o(s))-.029*Math.sqrt(Math.max(0,1-(s/.084)**2)))*$t(.094,.08,Math.abs(s)),u=$t(.035,0,Math.abs(ne(s*22+3,r*16,4.4)))*.55;let h=Be([.66,.645,.6],[.4,.36,.34],$t(0,.6,ne(s*14,r*14,a*14)));return h=Be(h,[.1,.05,.05],u),h=Be(h,[.02,.008,.008],Math.min(1,c*1.4)),h=Be(h,[.085,.004,.005],Math.min(1,l*1.1)),[...h,.03*(1-c)*(1-l),l>.4?.3:.42,0]},{soft:.03});for(const s of[-1,1])t.part(xe(new Ui(.007,10,8),Lt(s,.037),1.771,.158),"head",[1,.95,.85,6,.2,0]);for(const s of[1,-1])for(let r=0;r<15;r++){const a=ne(r*3.7,s*5.1,2.2),c=(r-7)*.0106+a*.0018,l=.029*Math.sqrt(Math.max(0,1-(c/.083)**2))*(.94+a*.22)-.001,u=.158-c*c*7.5-(s<0?.005:0),h=new ye(s>0?.0054:.0034,s>0?.0034:.0054,l,7,1);t.part(xe(h,c,o(c)+s*(l/2+6e-4),u,0,0,c*5+a*.16),"head",[.66+a*.1,.56+a*.1,.36+a*.08,.3,.25,0])}for(const s of[-1,1]){const r=s<0?"L":"R",a=xh(i,[`arm${r}`,`fore${r}`,`hand${r}`]);t.part(Ae([[Lt(s,.17),1.5,0,.08],[Lt(s,.27),1.32,-.01,.078],[Lt(s,.33),1.1,0,.074],[Lt(s,.335),.94,.05,.084],[Lt(s,.335),.8,.11,.1]],{sides:14,cap:!1,smooth:3}),a,e);const c=(l,u)=>{const h=$t(.62,.36,u);return[re(.46,.05,h),re(.42,.036,h),re(.38,.032,h),0,re(.6,.3,h),0]};t.part(zn([[Lt(s,.332),.98,.04,.026],[Lt(s,.333),.78,.115,.019],[Lt(s,.332),.69,.145,.028],[Lt(s,.332),.62,.165,.022]],9),`hand${r}`,c);for(let l=0;l<5;l++){const u=l===4,h=u?.185:.125+l*.02,f=u?.17:[.25,.31,.32,.27][l],d=u?.69:.64,v=Lt(s,.332),g=(l-1.5)*.02;t.part(zn([[v,d,h,.0105],[v+Lt(s,.018),d-f*.36,h+g*.6+(u?.05:.012),.0085],[v+Lt(s,.006),d-f*.68,h+g+(u?.06:.03),.0066],[v-Lt(s,.028),d-f,h+g+.055,.001]],6),`hand${r}`,c)}}return t.build()}function mx(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",c=Math.max(0,Math.sin(e*2.7)),l=c*c*Math.sin(e*(s||r?31:17)),u=Math.min(.3,o*.07);i.root.position.y=Math.sin(e*1.9)*.035+.03,i.hips.rotation.set(a?-.28:r?.16:u,Math.sin(e*1.3)*.05,l*.03),i.chest.rotation.set(r?.2:.1+u*.6,0,l*.06),i.neck.rotation.set(r?-.3:-.1-u,l*.1,0),i.head.rotation.set(a?-.35:0,l*.12,Math.sin(e*.63)*.34+l*.22);for(const h of[-1,1]){const f=h<0?"L":"R";if(r)i[`arm${f}`].rotation.set(-1.75+Math.sin(e*19+h)*.06,0,h*.55),i[`fore${f}`].rotation.set(-.55,0,-h*.25),i[`hand${f}`].rotation.set(-.5,0,0);else{const d=s?-1.1:a?-.5:-.12;i[`arm${f}`].rotation.set(d+Math.sin(e*(s?7:1.6)+h)*.1,0,h*(a?.6:.08)),i[`fore${f}`].rotation.set(s?-.45:-.3,0,0),i[`hand${f}`].rotation.set(-.15+l*.2,0,0)}}t.uGlow.value=r?2.4:s?1.6:1}function gx(){return _s({root:[0,0,0,null],hips:[0,.96,0,"root"],spine:[0,1.16,0,"hips"],chest:[0,1.38,0,"spine"],neck:[0,1.6,.02,"chest"],head:[0,1.7,.05,"neck"],...er([["arm",.215,1.52,0,"chest"],["fore",.285,1.2,-.02,"arm*"],["hand",.305,.9,.05,"fore*"],["thigh",.1,.94,0,"hips"],["shin",.115,.5,.02,"thigh*"],["foot",.12,.09,-.02,"shin*"]])})}function vx(i){const t=eo(i),e=[me("chest",[0,1.38,0],[.205,.22,.142],.06),le("chest",[-.18,1.515,-.005],[.18,1.515,-.005],.08,.08,.12),le("spine",[0,1.26,0],[0,1.04,0],.16,.158,.1),me("hips",[0,.955,0],[.172,.085,.135],.05),me("hips",[0,.885,0],[.15,.085,.12],.04)];for(const c of[-1,1]){const l=c<0?"L":"R";e.push(le(`arm${l}`,[Lt(c,.215),1.505,0],[Lt(c,.285),1.2,-.02],.074,.06,.05),le(`fore${l}`,[Lt(c,.285),1.2,-.02],[Lt(c,.303),.955,.038],.06,.052,.03),le(`thigh${l}`,[Lt(c,.096),.9,0],[Lt(c,.115),.5,.02],.086,.064,.03),le(`shin${l}`,[Lt(c,.115),.5,.02],[Lt(c,.12),.12,-.015],.064,.064,.03),me(`foot${l}`,[Lt(c,.125),.058,.055],[.052,.058,.142],.025))}t.flesh(e,[-.45,-.02,-.26],[.45,1.64,.28],.0165,(c,l,u)=>{const h=1+ne(c*6,l*5,u*6)*.35,f=$t(.12,.45,ne(c*5+9,l*5,u*5))*$t(0,.08,u)*$t(.85,1.15,l);if(l<.115)return[.018*h,.015*h,.013*h,0,.6,.4];if(l<.955&&Math.abs(c)<.24)return[.02*h,.026*h,.042*h,0,.95,1];const d=u>.05&&Math.abs(c)<.006?3:1,v=[.036*h*d,.036*h*d,.04*h*d];return[...Be(v,[.03,.0024,.0024],f),0,re(1,.4,f),1]},{soft:.07,detail:(c,l,u)=>{const h=Math.exp(-(((l-1.18)/.13)**2))*$t(.2,.25,Math.abs(c))+Math.exp(-(((l-.5)/.14)**2))+Math.exp(-(((l-.16)/.07)**2))+Math.exp(-(((l-1.02)/.08)**2))*.8+.18;return Math.sin(l*62+ne(c*8,l*6,u*8)*5.5)*.0062*h+ne(c*9,l*7,u*9)*.005}}),t.flesh([me("head",[0,1.745,0],[.15,.18,.165],.04),le("head",[0,1.8,-.06],[0,1.72,-.17],.105,.05,.08),le("neck",[0,1.62,0],[0,1.53,0],.135,.165,.08),bn([0,1.715,.18],[.112,.146,.165],.018)],[-.24,1.44,-.26],[.24,1.98,.22],.015,(c,l,u)=>{const h=1+ne(c*7,l*7,u*7)*.3,f=$t(.122,.1,Math.hypot(c,(l-1.715)/1.3))*$t(-.01,.04,u),d=.036*h*re(1,.2,f);return[d,d,d*1.1,0,1,1]},{soft:.07,detail:(c,l,u)=>Math.sin(l*40+ne(c*6,l*5,u*6)*6)*.004+ne(c*9,l*9,u*9)*.005});const n=(c,l)=>Math.exp(-(((Math.abs(c)-.036)/.024)**2)-((l-1.742)/.026)**2),o=(c,l)=>{let u=0;for(const[h,f,d]of[[.03,.006,1.612],[.041,.0075,1.575],[.051,.005,1.655]]){const v=h+Math.sin(l*60+h*900)*.0018;u=Math.max(u,$t(f,f*.4,Math.abs(Math.abs(c+(c>0?.003:0))-v))*$t(d-.004,d+.006,l)*$t(1.752,1.735,l))}return u};t.flesh([me("head",[0,1.725,.048],[.088,.12,.09],.02),me("head",[0,1.645,.07],[.06,.058,.064],.05),me("head",[0,1.715,.142],[.01,.032,.014],.03),le("head",[-.062,1.782,.11],[.062,1.782,.11],.012,.012,.03),bn([-.036,1.742,.15],[.022,.021,.046],.01),bn([.036,1.742,.15],[.022,.021,.046],.01)],[-.12,1.56,-.05],[.12,1.87,.2],.0085,(c,l,u)=>{const h=Math.min(1,n(c,l)*1.7*$t(.05,.09,u)+o(c,l)*$t(.04,.07,u)),f=$t(.12,.42,ne(c*20,l*20,u*20)),d=Be([.03,.085,.31],[.06,.115,.225],f);return[...Be(d,[.004,.004,.005],h),.1*(1-h),re(.4,.1,h),0]},{soft:.03,detail:(c,l,u)=>u>.05?-o(c,l)*.004:0});for(const c of[-1,1]){const l=c<0?"L":"R",u=[.022,.018,.017,0,.55,.3];t.part(zn([[Lt(c,.303),.965,.036,.034],[Lt(c,.305),.9,.052,.036],[Lt(c,.306),.845,.064,.036],[Lt(c,.306),.815,.068,.022]],10),`hand${l}`,u);for(let h=0;h<4;h++){const f=.036+h*.0185,d=c>0?1:.35;t.part(zn([[Lt(c,.31),.835,f,.0125],[Lt(c,.316-d*.002),.785,f+.004,.0115],[Lt(c,.3-d*.016),.758+d*.012,f+.008,.0105],[Lt(c,.284-d*.012),.748+d*.042,f+.01,.007]],7),`hand${l}`,u)}t.part(zn([[Lt(c,.296),.875,.09,.013],[Lt(c,.284),.835,.112,.012],[Lt(c,.276),.8,.106,.008]],7),`hand${l}`,u)}const s=new _c;s.moveTo(-.02,0),s.lineTo(-.03,.3),s.quadraticCurveTo(-.032,.47,-.12,.535),s.quadraticCurveTo(.012,.53,.03,.34),s.lineTo(.024,.2),s.lineTo(.03,.17),s.lineTo(.022,0);const r=new ia(s,{depth:.004,bevelEnabled:!0,bevelThickness:.003,bevelSize:.007,bevelSegments:2,curveSegments:10});r.translate(0,.075,-.002);const a=new se().compose(new z(.29,.8,.066),new qn().setFromEuler(new cn(Math.PI*.6,Math.PI/2,0,"XYZ")),new z(1,1,1));return t.part(r.applyMatrix4(a),"handR",(c,l,u)=>{const h=ne(c*30,l*26,u*26);return[...Be([.3,.31,.32],[.115,.04,.018],$t(-.15,.45,h+$t(.45,.15,u)*.4)),0,re(.22,.7,$t(-.1,.4,h)),0]}),t.part(new Qs(.0145,.16,4,10).applyMatrix4(a),"handR",[.05,.03,.018,0,.7,.4]),t.build()}function xx(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",c=Math.min(1.3,o*.36),l=e*(s?7.6:3.4);i.hips.position.y=i.hips.userData.rest.y+Math.sin(l*2)*.022*c-.015,i.hips.rotation.set(0,Math.sin(l)*.08*c,0),i.spine.rotation.set(a?-.22:s?.24:.1,Math.sin(l)*-.06*c+(r?.35:0),0),i.chest.rotation.set(s?.14:.1+Math.sin(e*1.5)*.015,r?.25:0,0),i.neck.rotation.set(s?-.26:-.02,r?-.45:0,0),i.head.rotation.set(a?-.3:.05,Math.sin(e*.7)*.12,.26+Math.sin(e*.52)*.12);for(const u of[-1,1]){const h=u<0?"L":"R",f=l+(u<0?0:Math.PI);i[`thigh${h}`].rotation.set(-Math.sin(f)*.52*c-.05,0,0),i[`shin${h}`].rotation.set(Math.max(0,Math.sin(f+1.9))*.95*c+.1,0,0),i[`foot${h}`].rotation.set(Math.sin(f)*.18*c-.05,0,0);const d=Math.sin(f)*.34*c;i[`arm${h}`].rotation.set(d-.05,0,u*(a?.6:.1)),i[`fore${h}`].rotation.set(-.28-Math.max(0,-d)*.6,0,0),i[`hand${h}`].rotation.set(0,0,0)}r?(i.armR.rotation.set(-2.55+Math.sin(e*21)*.03,0,.35),i.foreR.rotation.set(-.75,0,0),i.armL.rotation.set(-.95,0,-.35),i.foreL.rotation.set(-.5,0,0)):s&&(i.armR.rotation.x=-.55+Math.sin(l)*.2,i.foreR.rotation.x=-.85),t.uGlow.value=r?3:s?1.8:1}const cu={slender:{rig:ix,sculpt:ox,anim:sx,surface:"cloth",triplanar:2.6,bound:[1.75,3]},rake:{rig:rx,sculpt:ax,anim:cx,surface:"skin",triplanar:2.2,bound:[.8,1.7]},siren:{rig:lx,sculpt:hx,anim:fx,surface:"flesh",triplanar:.75,bound:[3.8,5.2]},smile:{rig:dx,sculpt:px,anim:mx,surface:"cloth",triplanar:2.2,bound:[1,1.7]},eyeless:{rig:gx,sculpt:vx,anim:xx,surface:"cloth",triplanar:2.8,bound:[1,1.8]}},Za={};function _x(i){const t=cu[i]?i:"rake",e=cu[t];if(!Za[t]){const g=e.rig();Za[t]={skel:g,geometry:e.sculpt(g)}}const{skel:n,geometry:o}=Za[t],s=K0(e.surface,{triplanar:e.triplanar}),r=s.userData.u,a=new Xn,c=new Ev(o,s),{bones:l,by:u}=n.instantiate();c.add(l[0]),c.updateMatrixWorld(!0),c.bind(new gc(l)),c.boundingSphere=new zi(new z(0,e.bound[0],0),e.bound[1]),c.receiveShadow=!0,c.name=`creature-${t}`,a.add(c);const h=g=>p=>{g.value=Math.max(0,Math.min(1,p))};let f=0,d=-1;const v={speed:0};return{root:a,parts:u,animate(g,p,m,_=.016){v.speed=nx(v.speed,m||0,1-Math.exp(-Math.min(.2,_)*6)),d<0&&(v.speed=m||0),d=g,e.anim(u,r,g,p,v.speed)},setReveal:h(r.uReveal),setHitFlash:h(r.uHit),setWindup:h(r.uWind2),setShadow(g){f!==g&&(c.castShadow=f=g)}}}const gn=Dt.WORLD_HALF-4.5,Wn=Dt.CABIN_POS?.x,Fn=Dt.CABIN_POS?.z,Qo=Dt.SPAWN_POS?.x,ts=Dt.SPAWN_POS?.z,lu=Dt.PORTAL_POS?.x??0,uu=Dt.PORTAL_POS?.z??-24,Ka=Wn-4.25,ja=Wn+4.25,Ja=Fn-3.75,Qa=Fn+3.75,Mx={slender:"Você olhou tempo demais.",rake:"Ele já estava embaixo de você.",siren:"A voz parecia de alguém que você conhecia.",smile:"Ele ouviu você correndo.",eyeless:"Ele não precisa enxergar."},yx={slender:{name:"O Homem Esguio",height:3.4,radius:.55,hp:100,patrolSpeed:1.5,stalkSpeed:2.35,chaseSpeed:3.85,fleeSpeed:5.8,detectRadius:27,chaseRadius:15,attackReach:2.35,windupDuration:.85,attackCooldown:2.2,damage:20,noiseMult:1,maxVisibleDist:138},rake:{name:"O Rastreador Pálido",height:1.35,radius:.62,hp:80,patrolSpeed:2.2,stalkSpeed:3.6,chaseSpeed:5.65,fleeSpeed:7.4,detectRadius:23,chaseRadius:16,attackReach:2.2,windupDuration:.65,attackCooldown:1.65,damage:16,noiseMult:1.25,maxVisibleDist:120},siren:{name:"Titã das Sirenes",height:7.5,radius:1.05,hp:160,patrolSpeed:1.65,stalkSpeed:2.3,chaseSpeed:3.55,fleeSpeed:4.8,detectRadius:31,chaseRadius:19,attackReach:3.1,windupDuration:.95,attackCooldown:2.45,damage:26,noiseMult:1.15,maxVisibleDist:170},smile:{name:"O Sorridente",height:2.05,radius:.5,hp:75,patrolSpeed:1.9,stalkSpeed:3.2,chaseSpeed:5.2,fleeSpeed:6.8,detectRadius:21,chaseRadius:15,attackReach:2.05,windupDuration:.6,attackCooldown:1.6,damage:14,noiseMult:1.8,maxVisibleDist:120},eyeless:{name:"Observador sem Olhos",height:2.15,radius:.52,hp:90,patrolSpeed:1.75,stalkSpeed:2.8,chaseSpeed:4.75,fleeSpeed:6.2,detectRadius:24,chaseRadius:14,attackReach:2.15,windupDuration:.72,attackCooldown:1.85,damage:18,noiseMult:1.15,maxVisibleDist:125}},t0=[{id:"slender_0",type:"slender",x:-42,z:4},{id:"slender_1",type:"slender",x:48,z:-48},{id:"slender_2",type:"slender",x:-72,z:-62},{id:"rake_0",type:"rake",x:46,z:28},{id:"rake_1",type:"rake",x:-54,z:-22},{id:"rake_2",type:"rake",x:22,z:-88},{id:"siren_0",type:"siren",x:-66,z:22},{id:"siren_1",type:"siren",x:74,z:-68},{id:"smile_0",type:"smile",x:-28,z:76},{id:"smile_1",type:"smile",x:56,z:62},{id:"smile_2",type:"smile",x:-18,z:-58},{id:"eyeless_0",type:"eyeless",x:42,z:-8},{id:"eyeless_1",type:"eyeless",x:-84,z:62}],Vo=new Int16Array(5),Ps=new Float32Array(5);function Ke(i,t,e){return i<t?t:i>e?e:i}function Sx(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function hu(i,t,e){const n=Sx(t-i);return i+n*Ke(e,0,1)}function Qn(i){const t=Math.sin(i*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function fu(i,t){let e=i,n=t;const o=e-Qo,s=n-ts,r=Math.hypot(o,s);if(r<40){const u=r>.001?1/r:1,h=r>.001?o*u:1,f=r>.001?s*u:0;e=Qo+h*42,n=ts+f*42}const a=e-Wn,c=n-Fn,l=Math.hypot(a,c);if(l<26){const u=l>.001?1/l:1,h=l>.001?a*u:1,f=l>.001?c*u:0;e=Wn+h*28,n=Fn+f*28}return{x:Ke(e,-gn,gn),z:Ke(n,-gn,gn)}}function wx(i,t,e){const n=[];function o(g,p){if(t&&typeof t.getHeightAt=="function"){const m=t.getHeightAt(g,p);return Number.isFinite(m)?m:0}return 0}function s(g,p){return t&&typeof t.isInsideCabin=="function"?!!t.isInsideCabin(g,p):Math.abs(g-Wn)<3.4&&p>Fn-2.9&&p<Fn+2.9}function r(g){const p=g.radius;if(g.x=Ke(g.x,-gn+p,gn-p),g.z=Ke(g.z,-gn+p,gn-p),g.x>Ka-p&&g.x<ja+p&&g.z>Ja-p&&g.z<Qa+p){const y=g.x-(Ka-p),x=ja+p-g.x,T=g.z-(Ja-p),b=Qa+p-g.z,A=Math.min(y,x,T,b);A===y?g.x=Ka-p:A===x?g.x=ja+p:A===T?g.z=Ja-p:g.z=Qa+p}const m=t&&t.colliders;if(!m)return;const _=m.length;for(let y=0;y<_;y++){const x=m[y];if(x){if(x.type==="cylinder"){const T=g.x-x.x,b=g.z-x.z,A=p+(x.r||.5),w=T*T+b*b;if(w<A*A){const S=Math.sqrt(w);if(S>1e-4){const M=(A-S)/S;g.x+=T*M,g.z+=b*M}else g.x+=A}}else if(x.type==="box"){const T=Ke(g.x,x.minX,x.maxX),b=Ke(g.z,x.minZ,x.maxZ),A=g.x-T,w=g.z-b,S=A*A+w*w;if(S<p*p)if(S>1e-5){const M=Math.sqrt(S),P=(p-M)/M;g.x+=A*P,g.z+=w*P}else{const M=Math.abs(g.x-x.minX),P=Math.abs(x.maxX-g.x),N=Math.abs(g.z-x.minZ),U=Math.abs(x.maxZ-g.z),F=Math.min(M,P,N,U);F===M?g.x=x.minX-p:F===P?g.x=x.maxX+p:F===N?g.z=x.minZ-p:g.z=x.maxZ+p}}}}}function a(g,p){const m=Qn(p)*Math.PI*2,_=10+Qn(p+19.3)*18;let y=g._homeX+Math.cos(m)*_,x=g._homeZ+Math.sin(m)*_;if(y=Ke(y,-gn+6,gn-6),x=Ke(x,-gn+6,gn-6),Math.hypot(y-Wn,x-Fn)<16){const T=Math.atan2(x-Fn,y-Wn);y=Wn+Math.cos(T)*18,x=Fn+Math.sin(T)*18}g._patrolTargetX=y,g._patrolTargetZ=x,g._patrolWait=1+Qn(p+7.7)*2.4}for(let g=0;g<t0.length;g++){const p=t0[g],m=yx[p.type],_=fu(p.x,p.z),y=_x(p.type),x=o(_.x,_.z);y.root.position.set(_.x,x,_.z),y.root.name=p.id,i.add(y.root);const T={id:p.id,type:p.type,name:m.name,state:"PATROL",x:_.x,y:x,z:_.z,hp:m.hp,maxHp:m.hp,radius:m.radius,height:m.height,revealedTimer:0,staggerTimer:0,fleeTimer:0,attackCooldown:0,windupTimer:0,isWindingUp:!1,distanceToPlayer:Math.hypot(_.x-Qo,_.z-ts),mesh:y.root,_spec:m,_model:y,_homeX:_.x,_homeZ:_.z,_patrolTargetX:_.x,_patrolTargetZ:_.z,_patrolWait:0,_yaw:Qn(g+3.1)*Math.PI*2,_attackFlashTimer:0,_hitFlash:0,_fleeFromX:Qo,_fleeFromZ:ts,_noiseActive:!1,_noiseX:_.x,_noiseZ:_.z,_noiseTimer:0,_stepTimer:Qn(g+11.4)*1.1,_teleCooldown:8+Qn(g+23.7)*7,_animAccum:0,_phaseOffset:g*1.73,_seedCounter:g*31+1,_flankSide:g%2===0?1:-1};r(T),T.y=o(T.x,T.z),T._homeX=T.x,T._homeZ=T.z,T.mesh.position.set(T.x,T.y,T.z),T.mesh.rotation.y=T._yaw,a(T,T._seedCounter++),n.push(T)}function c(g,p,m,_,y){const x=p-g.x,T=m-g.z,b=Math.hypot(x,T);if(b<.08)return 0;const A=1/b,w=Math.min(b,_*y);g.x+=x*A*w,g.z+=T*A*w;const S=Math.atan2(x,T);return g._yaw=hu(g._yaw,S,y*6.5),w/Math.max(y,1e-4)}function l(g,p,m,_,y){if(!m||!_)return;const x=Ke(g,0,.05);if(x<=0)return;const T=_.x,b=_.z,A=y?Math.hypot(y.x,y.z):0,w=A>.001?y.x/A:0,S=A>.001?y.z/A:-1,M=s(T,b),P=!!m.player?.isCrouching,N=!!(m.inventory?.hasFlashlight&&m.inventory?.flashlightOn&&m.inventory?.battery>0),U=Ke(m.player?.noiseLevel||0,0,1.5),F=!!m.progression?.portalOpen;let Y=1;P&&(Y*=.52),N||(Y*=.62);let k=0;if(F){for(let ct=0;ct<5;ct++)Vo[ct]=-1,Ps[ct]=1e9;for(let ct=0;ct<n.length;ct++){const R=n[ct];if(R.state==="FLEEING"||R.state==="STAGGERED")continue;const rt=Math.hypot(R.x-T,R.z-b),Rt=Math.hypot(R.x-lu,R.z-uu),Mt=Math.min(rt,Rt);for(let at=0;at<5;at++)if(Mt<Ps[at]){for(let bt=4;bt>at;bt--)Ps[bt]=Ps[bt-1],Vo[bt]=Vo[bt-1];Ps[at]=Mt,Vo[at]=ct;break}}for(let ct=0;ct<5;ct++)Vo[ct]>=0&&k++}const J=u()+.25;let X=0,Q=0,ft=!1,I=1e9,st=Math.max(0,(m.player.sirenRumble||0)-x*1.65);for(let ct=0;ct<n.length;ct++){const R=n[ct],rt=R._spec,Rt=T-R.x,Mt=b-R.z,at=Math.hypot(Rt,Mt);R.distanceToPlayer=at,R.revealedTimer>0&&(R.revealedTimer=Math.max(0,R.revealedTimer-x)),R.attackCooldown>0&&(R.attackCooldown=Math.max(0,R.attackCooldown-x)),R._hitFlash>0&&(R._hitFlash=Math.max(0,R._hitFlash-x*4.5)),R._noiseTimer>0&&(R._noiseTimer-=x,R._noiseTimer<=0&&(R._noiseActive=!1));let bt=0;at>.001&&(bt=(-Rt*w+-Mt*S)/at);let Tt=!1;if(k>0){for(let O=0;O<5;O++)if(Vo[O]===ct){Tt=!0;break}}if(R.type==="slender"){if(at<28&&bt>.45&&!M&&R.state!=="FLEEING"){const O=Ke(1-at/28,0,1),ht=.2+O*.78;ht>X&&(X=ht),Q+=2.6+O*9.2}else at<10&&!M&&R.state!=="FLEEING"&&(X=Math.max(X,.28),Q+=2);if(R._teleCooldown-=x,R._teleCooldown<=0&&at>22&&at<85&&bt<.18&&!M&&R.state!=="STAGGERED"&&R.state!=="FLEEING"&&R.state!=="WINDUP"&&m.screen==="playing"){const O=R._seedCounter+++p,ht=Math.atan2(-S,-w)+(Qn(O)-.5)*1.9,W=18+Qn(O+4.3)*11,C=Ke(T+Math.cos(ht)*W,-gn+5,gn-5),E=Ke(b+Math.sin(ht)*W,-gn+5,gn-5);Math.hypot(C-Wn,E-Fn)>10&&Math.hypot(C-Qo,E-ts)>10?(R.x=C,R.z=E,r(R),R.distanceToPlayer=Math.hypot(T-R.x,b-R.z),R._yaw=Math.atan2(T-R.x,b-R.z),R._teleCooldown=11+Qn(O+9.2)*7):R._teleCooldown=3.5}}if(R.type==="siren"&&R.state!=="STAGGERED"&&(R._stepTimer-=x,R._stepTimer<=0&&(R._stepTimer=R.state==="CHASE"?.92:1.38,at<58))){const O=Ke(1-at/58,0,1);st=Math.max(st,O*.92)}at<I&&R.state!=="FLEEING"&&(I=at);const V=U*18*rt.noiseMult,B=rt.detectRadius*Y+V,K=rt.chaseRadius*(N?1:.72)+V*.7;let L=0;switch(R.state){case"STAGGERED":{R.isWindingUp=!1,R.staggerTimer-=x,R.staggerTimer<=0&&(R.staggerTimer=0,R.state="FLEEING",R.fleeTimer<=0&&(R.fleeTimer=9));break}case"FLEEING":{R.isWindingUp=!1,R.fleeTimer-=x;const O=R.x-R._fleeFromX,ht=R.z-R._fleeFromZ,W=Math.hypot(O,ht),C=W>.01?R.x+O/W*28:R.x+25,E=W>.01?R.z+ht/W*28:R.z;L=c(R,C,E,rt.fleeSpeed,x),(R.fleeTimer<=0||at>=34)&&(R.fleeTimer=0,R.hp=R.maxHp,R.state="PATROL",a(R,R._seedCounter+++p));break}case"WINDUP":{R.isWindingUp=!0,R.windupTimer-=x,R._yaw=hu(R._yaw,Math.atan2(Rt,Mt),x*11),R.windupTimer<=0&&(R.isWindingUp=!1,R.state="ATTACK",R._attackFlashTimer=.18,!(M&&!(at<2.25&&Math.abs(R.x-Wn)<1.25&&R.z>Fn+2.8))&&at<=rt.attackReach+.95&&m.screen==="playing"&&(m.player.health=Math.max(0,m.player.health-rt.damage),m.player.damageFlash=Math.min(1,(m.player.damageFlash||0)+.85),m.player.health<=0&&!m.deathReason&&(m.deathReason=Mx[R.type]||"Você não viu o que era."),e?.emit?.("player:damage",{amount:rt.damage,source:R.name,creatureType:R.type})),R.attackCooldown=rt.attackCooldown);break}case"ATTACK":{R.isWindingUp=!1,R._attackFlashTimer-=x,R._attackFlashTimer<=0&&(R.state=at<K*1.4?"CHASE":"STALK");break}case"CHASE":{if(ft=!0,R.isWindingUp=!1,M){const C=p*.52+R._phaseOffset,E=Wn+Math.cos(C)*6.8,Z=Fn+Math.sin(C)*6.4;L=c(R,E,Z,rt.stalkSpeed,x),at>26&&!Tt&&(R.state="PATROL");break}if(at<=rt.attackReach&&R.attackCooldown<=0&&m.screen==="playing"){R.state="WINDUP",R.isWindingUp=!0,R.windupTimer=rt.windupDuration;break}const O=Tt?rt.chaseSpeed*1.16:rt.chaseSpeed;let ht=T,W=b;Tt&&at>18&&(ht=T*.65+lu*.35,W=b*.65+uu*.35),L=c(R,ht,W,O,x),!Tt&&at>B*1.65&&!R._noiseActive&&(R.state="STALK");break}case"STALK":{if(R.isWindingUp=!1,Tt){R.state="CHASE";break}if(M){const W=p*.36+R._phaseOffset,C=Wn+Math.cos(W)*7.6,E=Fn+Math.sin(W)*7.2;L=c(R,C,E,rt.patrolSpeed*1.15,x),at>34&&(R.state="PATROL");break}if(at<=K||R._noiseActive&&R.type==="smile"){R.state="CHASE";break}if(at>B*1.45&&!R._noiseActive){R.state="PATROL";break}let O=T,ht=b;if(R._noiseActive)O=R._noiseX,ht=R._noiseZ;else if(R.type==="eyeless"&&at>7){const W=Math.atan2(R.z-b,R.x-T)+R._flankSide*.6;O=T+Math.cos(W)*Math.max(4,at*.4),ht=b+Math.sin(W)*Math.max(4,at*.4)}L=c(R,O,ht,rt.stalkSpeed,x);break}case"PATROL":default:{if(R.isWindingUp=!1,Tt){R.state="CHASE";break}if(R._noiseActive){R.state=R.type==="smile"?"CHASE":"STALK";break}if(at<=B&&!M){R.state=at<=K?"CHASE":"STALK";break}R._patrolWait>0?R._patrolWait-=x:Math.hypot(R._patrolTargetX-R.x,R._patrolTargetZ-R.z)<1.8?a(R,R._seedCounter+++p):L=c(R,R._patrolTargetX,R._patrolTargetZ,rt.patrolSpeed,x);break}}r(R),R.y=o(R.x,R.z),R.mesh.position.set(R.x,R.y,R.z),R.mesh.rotation.y=R._yaw;const pt=at<rt.maxVisibleDist||R.revealedTimer>0;if(R.mesh.visible=pt,!pt)continue;R._model.setShadow(at<14&&at<=J);const ot=R.revealedTimer>0?Math.min(1,R.revealedTimer/1):0,Et=R.isWindingUp?.55+Math.sin(p*24)*.35:0;R._model.setReveal(ot),R._model.setWindup(Et),R._model.setHitFlash(R._hitFlash),at>70?(R._animAccum+=x,R._animAccum>=.08&&(R._model.animate(p+R._phaseOffset,R.state,L,R._animAccum),R._animAccum=0)):(R._model.animate(p+R._phaseOffset,R.state,L,x),R._animAccum=0)}if(m.player){const ct=m.player.staticIntensity||0,R=I<9?(1-I/9)*.24:0,rt=Math.max(X,R);m.player.staticIntensity=ct+(rt-ct)*Math.min(1,x*4),Q>0&&m.screen==="playing"&&(m.player.sanity=Math.max(0,(m.player.sanity??100)-Q*x)),m.player.sirenRumble=Ke(st,0,1);const Rt=Ke((m.player.health??100)/Math.max(1,m.player.maxHealth??100),0,1),Mt=Ke((m.player.sanity??100)/Math.max(1,m.player.maxSanity??100),0,1),at=ft?44:I<18?(1-I/18)*32:0,bt=Ke(62+at+(1-Rt)*36+(1-Mt)*26,60,165),Tt=m.player.heartbeatRate||62;m.player.heartbeatRate=Tt+(bt-Tt)*Math.min(1,x*2.5)}}function u(){let g=1/0,p=1/0;for(let m=0;m<n.length;m++){const _=n[m].distanceToPlayer;_<g?(p=g,g=_):_<p&&(p=_)}return p}function h(g,p,m=Dt.PLAYER.MELEE_RANGE,_=!0){if(!g)return{hit:!1};const y=g.x,x=g.z,T=p?p.x:0,b=p?p.z:-1,A=Math.hypot(T,b),w=A>.001?T/A:0,S=A>.001?b/A:-1;let M=null,P=1e9;for(let Q=0;Q<n.length;Q++){const ft=n[Q],I=ft.x-y,st=ft.z-x,ct=Math.hypot(I,st),R=m+ft.radius*.45;ct>R||!((ct>.001?(I*w+st*S)/ct:1)>.35||ct<1.8||A<=.001&&ct<2.2)||ct<P&&(P=ct,M=ft)}if(!M)return{hit:!1};const N=!!M.isWindingUp,U=_?N?2.5:1.2:.8,F=_?9:3.5,Y=_?N?5.2:3.8:1.8;let k=M.x-y,J=M.z-x;const X=Math.hypot(k,J);return X>.001?(k/=X,J/=X):(k=w,J=S),M.x+=k*Y,M.z+=J*Y,r(M),M.y=o(M.x,M.z),M.mesh.position.set(M.x,M.y,M.z),M.isWindingUp=!1,M.windupTimer=0,M.staggerTimer=U,M.fleeTimer=F,M.attackCooldown=_?1.85:1.2,M.state="STAGGERED",M._fleeFromX=y,M._fleeFromZ=x,M._hitFlash=1,M._noiseActive=!1,M.hp=Math.max(10,M.hp-(_?N?45:30:12)),M.distanceToPlayer=Math.hypot(M.x-y,M.z-x),M._model.setWindup(0),M._model.setHitFlash(1),M._model.animate(0,"STAGGERED",0,.016),{hit:!0,creatureId:M.id,creatureType:M.type,creatureName:M.name,parried:N,repelled:!0,point:{x:M.x,y:M.y+M.height*.55,z:M.z},newState:M.state}}function f(g,p=26){if(!g)return;const m=g.x,_=g.z;for(let y=0;y<n.length;y++){const x=n[y];if(x.state==="STAGGERED"||x.state==="FLEEING")continue;const T=p*x._spec.noiseMult,b=Math.hypot(x.x-m,x.z-_);b<=T&&(x._noiseActive=!0,x._noiseX=m,x._noiseZ=_,x._noiseTimer=x.type==="smile"?6.5:4.2,x.state==="PATROL"&&(x.state=x.type==="smile"&&b<T*.8?"CHASE":"STALK"))}}function d(g,p=65){if(!g)return;const m=g.x,_=g.z;for(let y=0;y<n.length;y++){const x=n[y];Math.hypot(x.x-m,x.z-_)<=p&&(x.revealedTimer=3.5,x.mesh.visible=!0,x._model.setReveal(1))}}function v(){for(let g=0;g<n.length;g++){const p=n[g],m=t0[g],_=fu(m.x,m.z);p.x=_.x,p.z=_.z,r(p),p.y=o(p.x,p.z),p._homeX=p.x,p._homeZ=p.z,p.hp=p.maxHp,p.state="PATROL",p.revealedTimer=0,p.staggerTimer=0,p.fleeTimer=0,p.attackCooldown=0,p.windupTimer=0,p.isWindingUp=!1,p._attackFlashTimer=0,p._hitFlash=0,p._noiseActive=!1,p._noiseTimer=0,p._animAccum=0,p._yaw=Qn(g+3.1)*Math.PI*2,p._teleCooldown=8+Qn(g+23.7)*7,p.distanceToPlayer=Math.hypot(p.x-Qo,p.z-ts),p.mesh.position.set(p.x,p.y,p.z),p.mesh.rotation.y=p._yaw,p.mesh.visible=!0,p._model.setReveal(0),p._model.setWindup(0),p._model.setHitFlash(0),a(p,g*31+1)}}return{creatures:n,update:l,handleMeleeHit:h,alertNoise:f,revealPulse:d,reset:v}}const bc=_s({root:[0,0,0,null]}),yo=(i,t,e,n,o=.02)=>({...Je.cone(i,t,e,n,0,o),bone:"root"}),Yr=(i,t,e=.02,n=0)=>({...Je.ellipsoid(i,t,0,e,!1,n),bone:"root"}),Mh=(i,t,e)=>{const n=ne(i*70,t*70,e*70)*.5+ne(i*22,t*22,e*22)*.5,o=$t(.1,0,Math.abs(ne(i*48+4,t*48,e*48))),s=Be([.074,.046,.03],[.036,.023,.017],$t(-.3,.4,n));return[...Be(s,[.014,.009,.007],o*.7),0,re(.5,.78,$t(-.3,.3,n)),.3]},bx=(i,t,e)=>{const n=1+ne(i*26,t*26,e*26)*.35;return[.034*n,.041*n,.036*n,0,1,1]};function yh(i,t,e,n){const o=new z(e[0]-t[0],e[1]-t[1],e[2]-t[2]),s=o.length();o.normalize();const r=[],a=22;for(let h=0;h<=a;h++){const f=h/a,d=Math.sin(f*38+Math.sin(f*13+n)*2.2)*.0024*(1-f*.5),v=(h===0?.031:.0385)+f*.017+(f<.12?.002:d);r.push([t[0]+o.x*s*f,t[1]+o.y*s*f,t[2]+o.z*s*f,v])}const c=Ae(r,{sides:26,cap:!0}),l=c.attributes.position,u=c.attributes.normal;for(let h=0;h<l.count;h++){const f=ne(l.getX(h)*30+n,l.getY(h)*30,l.getZ(h)*30)*.0035;l.setXYZ(h,l.getX(h)+u.getX(h)*f,l.getY(h)+u.getY(h)*f,l.getZ(h)+u.getZ(h)*f)}c.computeVertexNormals(),i.part(c,"root",bx),i.part(Ae([0,1,2,3,4].map(h=>[t[0]-o.x*.03+o.x*h*.01,t[1]-o.y*.03+o.y*h*.01,t[2]-o.z*.03+o.z*h*.01,.0275+h%2*.0014]),{sides:22}),"root",[.026,.021,.019,0,.95,.8])}function Sh(i,t,e,n,o=7){const s=[];for(let r=0;r<o;r++){const a=i(re(t,e,r/o)),c=i(re(t,e,(r+1)/o)),l=r===2||r===4?1.1:1;s.push(yo(a,c,n*(1-r*.022)*l,n*(1-(r+1)*.022),.004))}return s}function Ex(){const i=eo(bc),t=(r,a,c)=>{const l=$t(.25,.6,ne(r*60,a*60,c*40));return[re(.03,.12,l*.7),re(.032,.115,l*.7),re(.036,.11,l*.7),0,re(.42,.3,l),.12]},e=[[0,.118],[.0175,.118],[.0195,.114],[.0195,.088],[.0215,.086],[.0225,.08],[.0225,-.07],[.024,-.078],[.025,-.092],[.033,-.118],[.0345,-.128],[.0345,-.15],[.0365,-.153],[.0365,-.176],[.0335,-.178],[.0325,-.164],[0,-.16]].map(([r,a])=>new Ft(r,a)),n=new bo(e,34);n.rotateX(Math.PI/2),i.part(n,"root",(r,a,c)=>c<-.155&&Math.hypot(r,a)<.0338?[1,.86,.62,3.2,.2,0]:t(r,a,c));for(let r=0;r<9;r++)i.part(xe(new Pn(.0226,.0013,5,30),0,0,.074-r*.0055),"root",t);for(let r=0;r<10;r++){const a=r/10*Math.PI*2;i.part(xe(new $e(.0055,.003,.018),Math.cos(a)*.0352,Math.sin(a)*.0352,-.139,0,0,a+Math.PI/2),"root",t)}i.part(xe(new Qs(.0058,.008,4,10),0,.0235,-.052,Math.PI/2,0,0),"root",[.16,.022,.014,.15,.5,0]);const o=.0325,s=[Yr([-.0345,-.004,.012],[.015,.029,.044],.02),Yr([-.027,.018,.03],[.016,.017,.026],.02),yo([-.034,-.006,.04],[-.044,-.024,.09],.0235,.022,.03),yo([-.028,.022,.03],[-.012,.0335,-.004],.0125,.0112,.012),yo([-.012,.0335,-.004],[.001,.033,-.034],.0112,.0095,.006)];return[[-.026,.01],[-.004,.0106],[.018,.0102],[.039,.009]].forEach(([r,a],c)=>{s.push(...Sh(l=>[Math.cos(l)*o,Math.sin(l)*o,r-Math.sin((l-Math.PI)*.6)*.004],Math.PI*1.02,Math.PI*(2.18-c*.03),a))}),i.flesh(s,[-.075,-.06,-.055],[.055,.055,.1],.0036,Mh,{soft:.02,detail:(r,a,c)=>ne(r*90,a*90,c*90)*7e-4}),yh(i,[-.044,-.026,.094],[-.115,-.15,.42],2),i.build()}const wh=new se().compose(new z(-.004,.015,-.008),new qn().setFromEuler(new cn(-.34,.12,.08)),new z(1,1,1));function Tx(){const i=eo(bc),t=.028,e=[Yr([.029,-.01,.008],[.0145,.044,.029],.02),Yr([.018,.01,.027],[.017,.027,.016],.02),yo([.027,-.018,.024],[.033,-.052,.076],.024,.022,.03),yo([.012,.024,.03],[-.014,.037,.022],.0125,.0112,.012),yo([-.014,.037,.022],[-.029,.04,-.004],.0112,.0094,.006)];[[.019,.0104],[-.003,.0109],[-.025,.0104],[-.046,.0092]].forEach(([o,s],r)=>{e.push(...Sh(a=>[Math.cos(a)*t,o-Math.sin(a*.5)*.004,-Math.sin(a)*t*1.08],-.08,Math.PI*(1.2-r*.02),s))}),i.flesh(e,[-.055,-.085,-.055],[.07,.065,.095],.0036,Mh,{soft:.02,detail:(o,s,r)=>ne(o*90,s*90,r*90)*7e-4});const n=new z(.115,-.2,.4).applyMatrix4(wh.clone().invert());return yh(i,[.0335,-.055,.08],n.toArray(),5),i.build()}const du=.43;function pu(i){const t=.0165+i*.0035-Math.max(0,i-.8)**1.6*.42,e=-.0185-Math.sin(Math.min(1,i*1.12)*Math.PI*.62)*.0135,n=Math.max(0,(i-.86)/.14);return[t,re(e,t-4e-4,n**2.4)]}function mu(i=1){const t=eo(bc),e=i<1?14:64,n=14;for(const r of[1,-1]){const a=[],c=[];for(let u=0;u<=e;u++)for(let h=0;h<=n;h++){const f=h/n,d=i<1?1-(.32+.32*Math.abs(ne(f*7,3.1,1))+h%3*.1):1,v=u/e*i*d,[g,p]=pu(v),m=f>.98?Math.max(0,ne(v*70,1,7))*.0016:0,_=re(g,p,f)+m,y=.0021*(f<.68?1:1-(f-.68)/.32)*(1-v*.35),x=f>.12&&f<.34&&v<.62?7e-4:0;if(a.push(_,.068+v*du,r*(y-x)),u<e&&h<n){const T=u*(n+1)+h;r>0?c.push(T,T+n+1,T+1,T+1,T+n+1,T+n+2):c.push(T,T+1,T+n+1,T+1,T+n+2,T+n+1)}}const l=new Re;l.setAttribute("position",new ce(a,3)),l.setIndex(c),l.computeVertexNormals(),t.part(l,"root",(u,h,f)=>{const d=(h-.068)/du,[v,g]=pu(d),p=(u-v)/(g-v||1),m=ne(u*46,h*26,r*3)*.6+ne(u*130,h*90,r*5)*.4,_=$t(.66,.74,p),y=$t(-.1,.42,m+(1-_)*.24-_*.42),x=$t(.25,.42,ne(u*30+9,h*13,2))*$t(.45,.85,d)*.85;let T=Be([.105,.112,.12],[.27,.28,.29],_);return T=Be(T,[.115,.044,.018],y*.92),T=Be(T,[.06,.006,.005],x),[...T,0,re(re(.34,.22,_),.85,y*(1-x)),.45]})}const o=(r,a,c)=>{const l=ne(r*120,a*14,c*120);return[...Be([.105,.052,.026],[.048,.025,.014],$t(-.4,.4,l)),0,.62,.25]},s=Ae([[0,.068,0,.015],[5e-4,.04,0,.0158],[0,.005,0,.017],[-.001,-.035,0,.016],[-.002,-.066,0,.0172],[-.006,-.09,0,.0205],[-.008,-.101,0,.015]],{sides:18,cap:!0,smooth:3});s.scale(1,1,.78),t.part(s,"root",o);for(const r of[.044,-.012,-.07])t.part(xe(new ye(.0042,.0042,.029,10),0,r,0,Math.PI/2,0,0),"root",[.26,.19,.1,0,.35,0]);for(let r=0;r<6;r++)t.part(xe(new Pn(.017,.0024,6,20).scale(1,.8,1),0,.036-r*.0046,0,Math.PI/2+.12,0,0),"root",[.05,.032,.021,0,.8,.4]);return t.part(xe(new $e(.05,.0075,.02),-.001,.069,0),"root",[.12,.07,.045,0,.55,.6]),t.build()}function Ax(){const i=new oa(.13,.36,40,6,-.95,1.85),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){const o=(Math.hypot(t.getX(n),t.getY(n))-.13)/.23,s=(Math.atan2(t.getY(n),t.getX(n))+.95)/1.85,r=Math.pow(o,2.2)*$t(1,.86,o)*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,s))),1.4);e.fill(r,n*3,n*3+3)}return i.setAttribute("color",new ue(e,3)),i}function Cx(){const i=new oa(.03,.095,56,8),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){const o=(Math.hypot(t.getX(n),t.getY(n))-.03)/.065;e.fill(Math.pow(o,5)*$t(1,.86,o)*1.6,n*3,n*3+3)}return i.setAttribute("color",new ue(e,3)),i}function Rx(i){const t=new Xn;t.name="ViewmodelRoot",i.add(t);const e=K0("cloth",{triplanar:7}),n=K0("rust",{triplanar:5,metalness:.45,wear:!0}),o=e.userData.u.uGlow,s=n.userData.u,r=[e.userData.u,s],a=(at,bt,Tt)=>{const V=new De(at,bt);return V.receiveShadow=!0,V.frustumCulled=!1,Tt.add(V),V},c=new Xn;t.add(c);const l=new Xn;c.add(l),a(Ex(),e,l);const u=new l2(16771522,0,56,.5,.75,.82);u.position.set(-.14,-.09,-.3),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.camera.near=.35,u.shadow.camera.far=46,u.shadow.bias=-.0012,u.shadow.normalBias=.03,u.shadow.autoUpdate=!1,i.add(u);const h=new Ie;h.position.set(0,-.03,-15),i.add(h),u.target=h;const f=new Fi({color:14261059,vertexColors:!0,transparent:!0,opacity:0,blending:Li,depthWrite:!1,side:Ye}),d=new De(Cx(),f);d.position.set(0,.01,-.2),d.visible=!1,l.add(d);const v=new Xn;t.add(v);const g=new Xn;v.add(g);const p=new Xn;wh.decompose(p.position,p.quaternion,p.scale),g.add(p),a(Tx(),e,p);const m=a(mu(1),n,p),_=a(mu(.3),n,p);_.visible=!1;const y=new Fi({color:14411506,vertexColors:!0,transparent:!0,opacity:0,blending:Li,depthWrite:!1,side:Ye}),x=new De(Ax(),y);x.position.set(.02,-.02,-.42),x.rotation.set(.18,.05,.72),x.visible=!1,t.add(x);let T=0,b=0,A=0,w=0,S=0,M=0,P=0,N=0,U=0,F=0,Y=!1,k=0,J=.42,X=!0,Q=!1,ft=!1;const I=new z(-.27,-.22,-.36),st=new z(.29,-.24,-.37);function ct(at){Y=!0,k=0,X=!!at,J=X?.42:.3,y.color.setHex(X?16770238:12110040)}function R(){F=1}function rt(at,bt,Tt,V){const B=Math.min(Math.max(at||.016,.001),.1),K=Tt.screen!=="title";if(t.visible=K,!K){u.intensity=0,u.shadow.autoUpdate=!1,d.visible=!1,x.visible=!1;return}const L=Tt.inventory,pt=Tt.player,ot=V?V.moveSpeed:0,Et=V?V.yawDelta:0,O=V?V.pitchDelta:0;L.hasFlashlight&&!Q&&(N=0),L.hasWeapon&&!ft&&(U=0),Q=!!L.hasFlashlight,ft=!!L.hasWeapon,N+=((L.hasFlashlight?1:0)-N)*Math.min(1,B*9),U+=((L.hasWeapon?1:0)-U)*Math.min(1,B*9);const ht=Ce.clamp(Et*.42,-.055,.055),W=Ce.clamp(O*.36,-.045,.045);T+=(ht-T)*Math.min(1,B*12),b+=(W-b)*Math.min(1,B*12),S+=((pt.isCrouching?1:0)-S)*Math.min(1,B*10),M+=((pt.isSprinting&&ot>1?1:0)-M)*Math.min(1,B*9);const C=Ce.clamp(ot/5.5,0,1.5),E=pt.isGrounded?C:C*.15;w+=(E-w)*Math.min(1,B*10);const Z=pt.isSprinting?12.2:pt.isCrouching?5.6:8.1;A+=B*Z*(.35+C*.85);const ut=Math.sin(bt*1.15)*.0022,yt=Math.cos(bt*1.65)*.0032,mt=Math.sin(A)*.011*w,zt=Math.abs(Math.cos(A))*.012*w,Ut=!!(L.hasFlashlight&&L.flashlightOn&&L.battery>0),q=Ut?18:14;P+=((Ut?1:0)-P)*Math.min(1,B*q);let St=1;if(Ut){if(L.battery<20){const At=1-L.battery/20;Math.sin(bt*37.3)*Math.sin(bt*17.1)+Math.sin(bt*63.7)*.45>.72-At*.42?St*=.25+.35*(1-At):St*=.86+.14*Math.sin(bt*29)}if(pt.staticIntensity>.35){const At=(pt.staticIntensity-.35)/.65;Math.sin(bt*51.7)*Math.cos(bt*23.9)>.55-At*.38&&(St*=Math.max(.1,.55-At*.45))}}const tt=Math.max(0,P*St),dt=tt>.006;u.shadow.autoUpdate=dt,u.intensity=dt?tt*42:0,o.value=tt;for(const At of r)At.uFill.value.setRGB(.1+.34*tt,.14+.26*tt,.21+.15*tt);if(F>0){F=Math.max(0,F-B*1.9),d.visible=F>.01,f.opacity=F*.55;const At=1+(1-F)*2.4;d.scale.set(At,At,1)}else d.visible=!1,f.opacity=0;c.visible=L.hasFlashlight||N>.02,c.position.set(I.x+T*.85-mt*.85+ut+S*.03,I.y+b*.8-zt*.9+yt-S*.035-(1-N)*.28+F*.04,I.z+M*.03-F*.035),l.rotation.set(.04-M*.28+Math.sin(A)*.02*w+F*.12,-.06+M*.22-T*1.4,.03+M*.16);const Nt=L.hasWeapon||U>.02,xt=L.weaponDurability;m.visible=Nt&&xt>0,_.visible=!!(L.hasWeapon&&xt<=0),s.uWear.value=Math.max(0,Math.min(4,(L.maxDurability||5)-xt)),s.uWind2.value=xt===1?.1+.1*Math.sin(bt*9.5):0,p.rotation.z=.08+(xt===1?Math.sin(bt*26)*.01:0);let G=0,Gt=0,Ht=0,te=0,H=0,It=0,lt=0;if(Y){k+=B;const At=Math.min(1,k/J);if(X)if(At<.2){const Pt=At/.2,kt=Pt*Pt;G=.08*kt,Gt=.16*kt,Ht=.06*kt,te=-.35*kt,H=-.45*kt,It=-.68*kt}else if(At<.48){const Pt=(At-.2)/.28,kt=1-Math.pow(1-Pt,3);G=Ce.lerp(.08,-.36,kt),Gt=Ce.lerp(.16,-.1,kt),Ht=Ce.lerp(.06,-.16,Math.sin(Pt*Math.PI)),te=Ce.lerp(-.35,.98,kt),H=Ce.lerp(-.45,.65,kt),It=Ce.lerp(-.68,1.38,kt),lt=Math.sin(Pt*Math.PI)*.44,x.rotation.z=.9-Pt*1.45,x.scale.set(1+Pt*.15,.72,1)}else{const Pt=(At-.48)/.52,kt=1-Math.pow(1-Pt,2);G=Ce.lerp(-.36,0,kt),Gt=Ce.lerp(-.1,0,kt),te=Ce.lerp(.98,0,kt),H=Ce.lerp(.65,0,kt),It=Ce.lerp(1.38,0,kt)}else{const Pt=At<.35?At/.35:1-(At-.35)/.65,kt=Math.sin(Pt*Math.PI*.5);G=-.11*kt,Gt=.08*kt,Ht=-.19*kt,te=.48*kt,H=.25*kt,It=.2*kt,At>.15&&At<.55&&(lt=Math.sin((At-.15)/.4*Math.PI)*.16,x.rotation.z=.25,x.scale.set(.55,.42,1))}At>=1&&(Y=!1)}y.opacity=lt,x.visible=lt>.005;const wt=L.hasWeapon?U:Y?1:.25;v.visible=L.hasWeapon||Y||U>.02,v.position.set(st.x+T+mt+ut-S*.025+G,st.y+b-zt+yt-S*.04-(1-wt)*.24+Gt,st.z+M*.055+Ht),g.rotation.set(.08-M*.38-Math.cos(A)*.022*w+te,.14-M*.22-T*1.6+H,-.16-M*.28+It)}function Rt(){Y=!1,k=0,P=0,F=0,T=0,b=0,A=0,w=0,S=0,M=0,Q=!1,ft=!1,N=0,U=0,u.intensity=0,x.visible=!1,y.opacity=0,d.visible=!1,f.opacity=0,s.uWear.value=0,s.uWind2.value=0}function Mt(){i.remove(t),i.remove(u),i.remove(h),t.traverse(at=>at.geometry?.dispose());for(const at of[e,n,f,y])at.dispose()}return{root:t,flashlightSpot:u,flashlightTarget:h,setShadows(at){u.castShadow=at},update:rt,triggerSwing:ct,triggerPulse:R,reset:Rt,dispose:Mt}}const Wo=1.38,gu=.0022,vu=.0038,xu=1.95,_u=1.4,Px=1.1,Lx=.45,Dx=3,Mu=.12;function Ix(i){if(!i)return!1;const t=i.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||i.isContentEditable}function yu(i){return typeof i=="boolean"?i?1:0:typeof i=="number"&&Number.isFinite(i)?Ce.clamp(i,-1,1):0}function Ux(i,t,e,n){t&&i&&!i.parent&&t.add(i),i.rotation.order="YXZ";const o=Rx(i),s=new Set,r={forward:null,right:null,sprint:null,crouch:null,jump:!1,yawDelta:0,pitchDelta:0,interact:!1,toggleLight:!1,attack:!1,pulse:!1};let a=!1,c=!1,l=!1,u=!1,h=0,f=!1,d=0,v=0,g=!1,p=-1,m=0,_=0,y=0,x=0,T=!1,b=0,A=0,w=0,S=Dt.PLAYER.EYE_HEIGHT,M=!1,P=0,N=0,U=0,F=null,Y=null,k="title";const J=new z,X=new z,Q={x:0,y:0,z:0},ft={moveSpeed:0,yawDelta:0,pitchDelta:0};function I(q,St){n&&typeof n.emit=="function"&&n.emit(q,St)}function st(){if(!(!e||typeof e.requestPointerLock!="function"))try{const q=e.requestPointerLock();q&&typeof q.catch=="function"&&q.catch(()=>{})}catch{}}function ct(){try{document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}catch{}}function R(){a=!1,c=!1,l=!1,u=!1,h=0,d=0,v=0}function rt(q){q&&q.progression&&q.progression.activeLore&&(q.progression.activeLore=null,I("lore:close"))}function Rt(){f=!!(e&&document.pointerLockElement===e),f&&(g=!1,p=-1)}function Mt(){f=!1}function at(q){const St=q.code;if(St==="Escape"&&!q.repeat&&F){if(F.progression.activeLore){rt(F),q.preventDefault();return}if(F.screen==="playing"){ct(),I("game:pause"),q.preventDefault();return}}if(Ix(q.target))return;const tt=!F||F.screen==="playing",dt=!!(F&&F.progression.activeLore);if(tt&&(St==="Space"||St==="ArrowUp"||St==="ArrowDown"||St==="ArrowLeft"||St==="ArrowRight")&&q.preventDefault(),s.add(St),!(q.repeat||!F)){if(dt){(St==="KeyE"||St==="Enter")&&(rt(F),q.preventDefault());return}F.screen==="playing"&&(St==="KeyE"?a=!0:St==="KeyF"?c=!0:St==="KeyQ"?u=!0:St==="Space"?h=Mu:(St==="KeyJ"||St==="Enter"&&(q.target===document.body||q.target===e))&&(l=!0))}}function bt(q){s.delete(q.code)}function Tt(q){if(!(!F||F.screen!=="playing"||F.progression.activeLore)&&!(e&&q.target!==e)){if(f){q.button===0&&(l=!0);return}(q.button===0||q.button===2)&&(g=!0,p=q.button,m=q.clientX,_=q.clientY,y=q.clientX,x=q.clientY,T=!1)}}function V(q){if(!(!F||F.screen!=="playing"||F.progression.activeLore)){if(f){d-=(q.movementX||0)*gu,v-=(q.movementY||0)*gu;return}if(g){const St=q.clientX-m,tt=q.clientY-_;m=q.clientX,_=q.clientY,Math.hypot(q.clientX-y,q.clientY-x)>6&&(T=!0),d-=St*vu,v-=tt*vu}}}function B(q){if(!g)return;const St=q.button===0&&p===0&&!T;g=!1,p=-1,St&&F&&F.screen==="playing"&&!F.progression.activeLore&&e&&q.target===e&&(l=!0,st())}function K(q){F&&F.screen==="playing"&&q.preventDefault()}function L(){s.clear(),g=!1,p=-1}function pt(){document.hidden&&(s.clear(),g=!1,p=-1)}document.addEventListener("pointerlockchange",Rt),document.addEventListener("pointerlockerror",Mt),window.addEventListener("keydown",at),window.addEventListener("keyup",bt),window.addEventListener("mousemove",V),window.addEventListener("mouseup",B),window.addEventListener("blur",L),document.addEventListener("visibilitychange",pt),e&&(e.addEventListener("mousedown",Tt),e.addEventListener("contextmenu",K));function ot(q,St,tt){const dt=Dt.PLAYER.RADIUS,Nt=Dt.WORLD_HALF-2;let xt=Ce.clamp(q,-Nt,Nt),G=Ce.clamp(St,-Nt,Nt);if(Array.isArray(tt))for(let Ht=0;Ht<2;Ht++){for(let te=0;te<tt.length;te++){const H=tt[te];if(H){if(H.type==="cylinder"){const It=xt-H.x,lt=G-H.z,wt=dt+(H.r||0),At=It*It+lt*lt;if(At<wt*wt)if(At>1e-8){const Pt=Math.sqrt(At),kt=(wt-Pt)/Pt;xt+=It*kt,G+=lt*kt}else xt+=wt}else if(H.type==="box"){const It=Ce.clamp(xt,H.minX,H.maxX),lt=Ce.clamp(G,H.minZ,H.maxZ),wt=xt-It,At=G-lt,Pt=wt*wt+At*At;if(Pt<dt*dt)if(Pt>1e-8){const kt=Math.sqrt(Pt),ge=(dt-kt)/kt;xt+=wt*ge,G+=At*ge}else{const kt=xt-H.minX,ge=H.maxX-xt,Fe=G-H.minZ,ve=H.maxZ-G,Oe=Math.min(kt,ge,Fe,ve);Oe===kt?xt=H.minX-dt:Oe===ge?xt=H.maxX+dt:Oe===Fe?G=H.minZ-dt:G=H.maxZ+dt}}}}xt=Ce.clamp(xt,-Nt,Nt),G=Ce.clamp(G,-Nt,Nt)}Q.x=xt,Q.z=G}function Et(q,St){const tt=St&&St.interactables;if(!Array.isArray(tt)||tt.length===0)return null;const dt=q.player,Nt=Dt.PLAYER.INTERACT_RANGE,xt=Nt*Nt,G=J.x,Gt=J.y,Ht=J.z;let te=null,H=-1/0;for(let It=0;It<tt.length;It++){const lt=tt[It];if(!lt||lt.collected)continue;const wt=lt.x-dt.x,At=lt.y-(dt.y-.35),Pt=lt.z-dt.z,kt=wt*wt+At*At+Pt*Pt;if(kt>xt)continue;const ge=Math.sqrt(kt),Fe=ge>1e-4?1/ge:0,ve=(wt*G+At*Gt+Pt*Ht)*Fe;if(ge>2.1&&ve<.22||ge<=2.1&&ve<-.25)continue;const Oe=ve*1.45-ge*.42;Oe>H&&(H=Oe,te=lt)}return te}function O(q,St){const tt=Math.cos(St);J.set(-Math.sin(q)*tt,Math.sin(St),-Math.cos(q)*tt)}function ht(q,St){const tt=q.player,dt=q.inventory,Nt=q.combat;Nt.swingCooldown=Dt.PLAYER.MELEE_COOLDOWN,Nt.isSwinging=!0,Nt.swingProgress=0;const xt=!!(dt.hasWeapon&&dt.weaponDurability>0);if(o.triggerSwing(xt),I("weapon:swing",{hasWeapon:xt}),tt.noiseLevel=Math.max(tt.noiseLevel,xt?.78:.48),St&&typeof St.alertNoise=="function"&&(Q.x=tt.x,Q.y=tt.y,Q.z=tt.z,St.alertNoise(Q,xt?14:9)),!St||typeof St.handleMeleeHit!="function")return;X.set(tt.x,tt.y,tt.z),O(b,A);const G=St.handleMeleeHit(X,J,Dt.PLAYER.MELEE_RANGE,xt);G&&G.hit&&(q.stats.hitsLanded+=1,G.repelled!==!1&&(q.stats.monstersRepelled+=1),xt&&!G.parried&&(dt.weaponDurability=Math.max(0,dt.weaponDurability-1)),U=Math.min(.08,U+(G.parried?.048:.026)),I("weapon:hit",{result:G,hasWeapon:xt,durability:dt.weaponDurability}),xt&&!G.parried&&dt.weaponDurability===0&&I("weapon:broken",{weaponName:dt.weaponName}))}function W(q,St,tt){const dt=q.player,Nt=q.combat;Nt.pulseCooldown=Dt.PULSE_COOLDOWN,Nt.pulseActiveTimer=3.5,dt.sanity=Math.max(5,dt.sanity-Dt.PULSE_SANITY_COST),Q.x=dt.x,Q.y=dt.y-.25,Q.z=dt.z,tt&&typeof tt.revealPulse=="function"&&tt.revealPulse(Q,65);let xt=null;if(St&&typeof St.getNearestUncollectedShard=="function"){const G=St.getNearestUncollectedShard(dt.x,dt.z);if(G){const Gt=typeof St.getHeightAt=="function"?St.getHeightAt(G.x,G.z)+1.4:1.4;xt={x:G.x,y:Gt,z:G.z,name:G.name,isPortal:!!G.isPortal}}}o.triggerPulse(),I("void:pulse",{origin:{x:dt.x,y:dt.y-.25,z:dt.z},targetPos:xt})}function C(q,St){if(q.progression.activeLore){rt(q);return}if(!St||typeof St.consumeInteractable!="function")return;const tt=Et(q,St);if(!tt)return;let dt=!1;const Nt=()=>{dt=!0},xt=n&&typeof n.on=="function"&&typeof n.off=="function";xt&&n.on("item:pickup",Nt);let G;try{G=St.consumeInteractable(tt.id,q)}finally{xt&&n.off("item:pickup",Nt)}G&&G.ok&&(tt.type==="lore"?!q.progression.activeLore&&tt.loreTitle&&(q.progression.activeLore={title:tt.loreTitle,body:tt.loreBody||""},I("lore:open",q.progression.activeLore)):dt||I("item:pickup",{id:tt.id,type:tt.type,kind:G.kind||tt.type,message:G.message,tone:G.tone||"neutral"}))}function E(q,St){if(!St||typeof St.getNearestUncollectedShard!="function"){q.combat.nearestShardBearing=0;return}const tt=St.getNearestUncollectedShard(q.player.x,q.player.z);if(!tt){q.combat.nearestShardBearing=0;return}const dt=tt.x-q.player.x,Nt=tt.z-q.player.z,xt=-Math.sin(b),G=-Math.cos(b),Gt=Math.cos(b),Ht=-Math.sin(b),te=dt*xt+Nt*G,H=dt*Gt+Nt*Ht;q.combat.nearestShardBearing=Math.atan2(H,te)}function Z(q){i.position.set(q.x,q.y,q.z),i.rotation.order="YXZ",i.rotation.y=b,i.rotation.x=Ce.clamp(A+U,-Wo,Wo)}function ut(q,St,tt,dt,Nt){F=tt,dt&&(Y=dt);const xt=Math.min(Math.max(q||.016,.001),.1),G=tt.player,Gt=tt.inventory,Ht=tt.combat;if(k==="playing"&&tt.screen!=="playing"&&(ct(),g=!1,p=-1,R()),k=tt.screen,tt.screen==="title"){ft.moveSpeed=0,ft.yawDelta=0,ft.pitchDelta=0,o.update(xt,St,tt,ft);return}if(tt.screen!=="playing"){R(),ft.moveSpeed=0,ft.yawDelta=0,ft.pitchDelta=0,o.update(xt,St,tt,ft);return}if(G.health<=0){G.health=0,tt.screen="gameover",ct(),I("game:gameover",{reason:tt.deathReason});return}if(U=Math.max(0,U-xt*.24),G.damageFlash=Math.max(0,G.damageFlash-xt*1.85),G.staticIntensity=Math.max(0,G.staticIntensity-xt*.35),Ht.swingCooldown>0&&(Ht.swingCooldown=Math.max(0,Ht.swingCooldown-xt)),Ht.isSwinging&&(Ht.swingProgress+=xt/Dt.PLAYER.MELEE_COOLDOWN,Ht.swingProgress>=1&&(Ht.swingProgress=0,Ht.isSwinging=!1)),Ht.pulseCooldown>0&&(Ht.pulseCooldown=Math.max(0,Ht.pulseCooldown-xt)),Ht.pulseActiveTimer>0&&(Ht.pulseActiveTimer=Math.max(0,Ht.pulseActiveTimer-xt)),Gt.hasFlashlight&&Gt.flashlightOn&&(Gt.battery=Math.max(0,Gt.battery-Px*xt),Gt.battery<=0&&(Gt.battery=0,Gt.flashlightOn=!1,I("flashlight:toggle",{on:!1,battery:0,depleted:!0}))),tt.progression.activeLore){r.interact&&(r.interact=!1,rt(tt)),tt.progression.activePrompt=null,G.vx=0,G.vz=0,G.isSprinting=!1,R(),Z(G),ft.moveSpeed=0,ft.yawDelta=0,ft.pitchDelta=0,o.update(xt,St,tt,ft);return}let te=d+r.yawDelta,H=v+r.pitchDelta;d=0,v=0,r.yawDelta=0,r.pitchDelta=0,s.has("ArrowLeft")&&(te+=xu*xt),s.has("ArrowRight")&&(te-=xu*xt),s.has("ArrowUp")&&(H+=_u*xt),s.has("ArrowDown")&&(H-=_u*xt),b+=te,A=Ce.clamp(A+H,-Wo,Wo),G.yaw=b,G.pitch=A,O(b,A);let It=(s.has("KeyW")?1:0)-(s.has("KeyS")?1:0),lt=(s.has("KeyD")?1:0)-(s.has("KeyA")?1:0);r.forward!==null&&(It=r.forward),r.right!==null&&(lt=r.right);const wt=r.crouch!==null?!!r.crouch:s.has("KeyC")||s.has("ControlLeft")||s.has("ControlRight"),At=r.sprint!==null?!!r.sprint:s.has("ShiftLeft")||s.has("ShiftRight");r.jump?(h=Mu,r.jump=!1):h>0&&(h=Math.max(0,h-xt));let Pt=Math.hypot(It,lt);Pt>1&&(It/=Pt,lt/=Pt,Pt=1),G.stamina<=.1?M=!0:G.stamina>=12&&(M=!1);const kt=Pt>.1&&At&&!wt&&!M;if(G.isCrouching=wt,G.isSprinting=kt,G.isSprinting)G.stamina=Math.max(0,G.stamina-22*xt);else{const ee=Pt>.1?13:20;G.stamina=Math.min(G.maxStamina,G.stamina+ee*xt)}const ge=G.isCrouching?Dt.PLAYER.CROUCH_HEIGHT:Dt.PLAYER.EYE_HEIGHT;S+=(ge-S)*Math.min(1,xt*11);const Fe=-Math.sin(b),ve=-Math.cos(b),Oe=Math.cos(b),Ln=-Math.sin(b),_n=G.isCrouching?Dt.PLAYER.CROUCH_SPEED:G.isSprinting?Dt.PLAYER.SPRINT_SPEED:Dt.PLAYER.WALK_SPEED,no=(Fe*It+Oe*lt)*_n,un=(ve*It+Ln*lt)*_n,Dn=Pt>.05?G.isGrounded?18:6.5:G.isGrounded?14:2.5,io=Math.min(1,xt*Dn);G.vx+=(no-G.vx)*io,G.vz+=(un-G.vz)*io;const oo=G.x,Yn=G.z,Hn=G.x+G.vx*xt,$n=G.z+G.vz*xt;ot(Hn,$n,dt?dt.colliders:null),G.x=Q.x,G.z=Q.z;const Zn=Math.hypot(G.x-oo,G.z-Yn),ai=Zn/xt;tt.stats.distanceWalked+=Zn;const Bi=dt&&typeof dt.getHeightAt=="function"?dt.getHeightAt(G.x,G.z):0;h>0&&G.isGrounded&&(G.vy=Dt.PLAYER.JUMP_SPEED,G.isGrounded=!1,h=0),G.isGrounded?w-Bi<=.45?(w=Bi,G.vy=0):G.isGrounded=!1:(G.vy-=Dt.PLAYER.GRAVITY*xt,w+=G.vy*xt,w<=Bi&&(w=Bi,G.vy=0,G.isGrounded=!0)),G.y=w+S;const Ao=dt&&typeof dt.isInsideCabin=="function"?dt.isInsideCabin(G.x,G.z):!1;if(G.isGrounded&&ai>.55){P+=Zn;const ee=G.isSprinting?2.9:G.isCrouching?1.85:2.25;P>=ee&&(P-=ee,I("player:footstep",{surface:Ao?"wood":"dirt",sprinting:G.isSprinting}))}const ys=ai<.3?G.isCrouching?.03:.05:G.isCrouching?.16:G.isSprinting?.96:.42;G.noiseLevel+=(ys-G.noiseLevel)*Math.min(1,xt*7),G.isSprinting&&ai>4.5?(N-=xt,N<=0&&(N=Lx,Nt&&typeof Nt.alertNoise=="function"&&(Q.x=G.x,Q.y=G.y,Q.z=G.z,Nt.alertNoise(Q,26)))):N=Math.min(N,.12);const D=tt.progression.voidCorruption||0;Ao?G.sanity=Math.min(G.maxSanity,G.sanity+3.2*xt):(!Gt.flashlightOn||Gt.battery<=0)&&(G.sanity=Math.max(5,G.sanity-(.28+D*.45)*xt));const et=1-G.health/Math.max(1,G.maxHealth),gt=1-G.sanity/Math.max(1,G.maxSanity),vt=Ce.clamp(62+et*36+gt*28+G.staticIntensity*34+(G.isSprinting?22:0)+D*12,60,160);G.heartbeatRate+=(vt-G.heartbeatRate)*Math.min(1,xt*2.5),Z(G);const it=c||r.toggleLight,Bt=a||r.interact,Vt=l||r.attack,Zt=u||r.pulse;c=!1,a=!1,l=!1,u=!1,r.toggleLight=!1,r.interact=!1,r.attack=!1,r.pulse=!1,it&&Gt.hasFlashlight&&Gt.battery>0&&(Gt.flashlightOn=!Gt.flashlightOn,I("flashlight:toggle",{on:Gt.flashlightOn,battery:Gt.battery})),Bt&&C(tt,dt),Vt&&Ht.swingCooldown<=0&&ht(tt,Nt),Zt&&Ht.pulseCooldown<=0&&W(tt,dt,Nt);const qt=Et(tt,dt);if(tt.progression.activePrompt=qt?{id:qt.id,type:qt.type,label:qt.label,key:"E"}:null,E(tt,dt),tt.progression.portalOpen===!0&&Math.hypot(G.x-Dt.PORTAL_POS.x,G.z-Dt.PORTAL_POS.z)<Dx){tt.screen="victory",ct(),I("game:victory",{elapsed:tt.elapsed,shards:tt.progression.shardsCollected});return}Z(G),ft.moveSpeed=G.isGrounded?ai:ai*.35,ft.yawDelta=te,ft.pitchDelta=H,o.update(xt,St,tt,ft)}function yt(q,St,tt=0,dt=0){b=tt,A=Ce.clamp(dt,-Wo,Wo),U=0;const Nt=Y&&typeof Y.getHeightAt=="function"?Y.getHeightAt(q,St):w;w=Nt,F&&(F.player.x=q,F.player.z=St,F.player.y=Nt+S,F.player.yaw=b,F.player.pitch=A,F.player.vx=0,F.player.vy=0,F.player.vz=0,F.player.isGrounded=!0),i.position.set(q,Nt+S,St),i.rotation.order="YXZ",i.rotation.y=b,i.rotation.x=A}function mt(q){if(!q||q.clear===!0){r.forward=null,r.right=null,r.sprint=null,r.crouch=null,r.jump=!1,r.yawDelta=0,r.pitchDelta=0,r.interact=!1,r.toggleLight=!1,r.attack=!1,r.pulse=!1;return}"forward"in q&&(r.forward=q.forward===null?null:yu(q.forward)),"right"in q&&(r.right=q.right===null?null:yu(q.right)),"sprint"in q&&(r.sprint=q.sprint===null?null:!!q.sprint),"crouch"in q&&(r.crouch=q.crouch===null?null:!!q.crouch),q.jump&&(r.jump=!0),typeof q.yawDelta=="number"&&Number.isFinite(q.yawDelta)&&(r.yawDelta+=q.yawDelta),typeof q.pitchDelta=="number"&&Number.isFinite(q.pitchDelta)&&(r.pitchDelta+=q.pitchDelta),q.interact&&(r.interact=!0),q.toggleLight&&(r.toggleLight=!0),q.attack&&(r.attack=!0),q.pulse&&(r.pulse=!0)}function zt(q){if(s.clear(),R(),mt({clear:!0}),g=!1,p=-1,M=!1,P=0,N=0,U=0,b=0,A=0,w=Y&&typeof Y.getHeightAt=="function"?Y.getHeightAt(Dt.SPAWN_POS.x,Dt.SPAWN_POS.z):0,S=Dt.PLAYER.EYE_HEIGHT,q){F=q;const St=q.player;St.x=Dt.SPAWN_POS.x,St.z=Dt.SPAWN_POS.z,St.y=w+Dt.PLAYER.EYE_HEIGHT,St.yaw=0,St.pitch=0,St.vx=0,St.vy=0,St.vz=0,St.isGrounded=!0,St.isSprinting=!1,St.isCrouching=!1,St.noiseLevel=0,St.damageFlash=0,St.staticIntensity=0,St.heartbeatRate=62,q.progression.activePrompt=null,q.progression.activeLore=null,Z(St)}else i.position.set(Dt.SPAWN_POS.x,w+Dt.PLAYER.EYE_HEIGHT,Dt.SPAWN_POS.z),i.rotation.order="YXZ",i.rotation.y=0,i.rotation.x=0;o.reset()}function Ut(){ct(),document.removeEventListener("pointerlockchange",Rt),document.removeEventListener("pointerlockerror",Mt),window.removeEventListener("keydown",at),window.removeEventListener("keyup",bt),window.removeEventListener("mousemove",V),window.removeEventListener("mouseup",B),window.removeEventListener("blur",L),document.removeEventListener("visibilitychange",pt),e&&(e.removeEventListener("mousedown",Tt),e.removeEventListener("contextmenu",K)),o.dispose()}return{flashlight:o.flashlightSpot,setShadows:o.setShadows,update:ut,setPosition:yt,setExternalInput:mt,reset:zt,dispose:Ut}}const Nx="modulepreload",Fx=function(i,t){return new URL(i,t).href},Su={},Ox=function(t,e,n){let o=Promise.resolve();if(e&&e.length>0){let r=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");o=r(e.map(u=>{if(u=Fx(u,n),u in Su)return;Su[u]=!0;const h=u.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(!!n)for(let g=a.length-1;g>=0;g--){const p=a[g];if(p.href===u&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const v=document.createElement("link");if(v.rel=h?"stylesheet":Nx,h||(v.as="script"),v.crossOrigin="",v.href=u,l&&v.setAttribute("nonce",l),document.head.appendChild(v),h)return new Promise((g,p)=>{v.addEventListener("load",g),v.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return o.then(r=>{for(const a of r||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},ie=44100,tn=Math.PI*2;function fe(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const he=i=>new Float32Array(Math.ceil(i*ie)),Ec=(i,t,e)=>i<t?t:i>e?e:i,Pe=(i,t,e)=>{const n=Ec((e-i)/(t-i),0,1);return n*n*(3-2*n)},Se=(i,t,e)=>t+(e-t)*i();function an(i){return t=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++){const[n,o]=i[e];if(t<n){const[s,r]=i[e-1];return r+(o-r)*Pe(0,1,(t-s)/(n-s))}}return i[i.length-1][1]}}function Ne(i,t,e=0){const n=e?Math.max(2,Math.round(e*t)):4096,o=e?n/e:t,s=Array.from({length:n},()=>i());return r=>{const a=r*o,c=Math.floor(a),l=a-c,u=l*l*(3-2*l);return s[(c%n+n)%n]*(1-u)+s[((c+1)%n+n)%n]*u}}function Me(i,t){const e=he(i);for(let n=0;n<e.length;n++)e[n]=t()*2-1;return e}function To(i,t){const e=he(i);let n=0,o=0,s=0,r=0,a=0,c=0;for(let l=0;l<e.length;l++){const u=t()*2-1;n=.99886*n+u*.0555179,o=.99332*o+u*.0750759,s=.969*s+u*.153852,r=.8665*r+u*.3104856,a=.55*a+u*.5329522,c=-.7616*c-u*.016898,e[l]=(n+o+s+r+a+c+u*.5362)*.16}return e}function jt(i,t,e,n=.707){const o=new Float32Array(i.length),s=typeof e=="function",r=1/n;let a=0,c=0,l=0,u=0,h=0,f=0;for(let d=0;d<i.length;d++){if(d===0||s&&(d&15)===0){const m=Ec(s?e(d/ie):e,10,ie*.46);a=Math.tan(Math.PI*m/ie),c=1/(1+a*(a+r)),l=a*c,u=a*l}const v=i[d]-f,g=c*h+l*v,p=f+l*h+u*v;h=2*g-h,f=2*p-f,o[d]=t==="lp"?p:t==="bp"?g*r:i[d]-r*g-p}return o}function oe(i,t){for(let e=0;e<i.length;e++)i[e]*=t(e/ie);return i}function Yt(i,t,e=0,n=1){const o=Math.round(e*ie),s=Math.min(t.length,i.length-o);for(let r=Math.max(0,-o);r<s;r++)i[o+r]+=t[r]*n;return i}function kn(i,t){const e=1/Math.tanh(t);for(let n=0;n<i.length;n++)i[n]=Math.tanh(i[n]*t)*e;return i}function Tn(i,t,e=new Float32Array(i.length)){for(const[n,o,s]of t){if(n>ie*.45)continue;const r=Math.exp(-6.91/(o*ie)),a=2*r*Math.cos(tn*n/ie),c=-r*r,l=s*(1-r)*2;let u=0,h=0,f=0,d=0;for(let v=0;v<i.length;v++){const g=l*(i[v]-f)+a*u+c*h;f=d,d=i[v],h=u,u=g,e[v]+=g}}return e}const ke=(i,t=.001)=>e=>e<t?e/t:Math.exp(-6.91*(e-t)/i);function we(i,t=.9,e=.004){const n=jt(i,"hp",22,.7);let o=1e-9;for(let r=0;r<n.length;r++)o=Math.max(o,Math.abs(n[r]));const s=Math.max(1,Math.round(e*ie));for(let r=0;r<n.length;r++)n[r]*=t/o*Math.min(1,r/Math.min(s,40),(n.length-1-r)/s);return n}function Ms(i,t=1.5){const e=Math.round(t*ie),n=i.length-e,o=i.slice(0,n);for(let s=0;s<e;s++){const r=s/e*Math.PI*.5;o[s]=i[s]*Math.sin(r)+i[n+s]*Math.cos(r)}return o}function bh(i,t){const e=i.slice(0,Math.floor(t*ie)),n=e.length;for(let o=0;o<n;o++)e[o]*=Math.min(1,(n-o)/(n*.45));return e}function Eh(i,t,e=.9){const n=he(t*1.3);let o=0;for(let s=0;s<n.length;s++){const r=s/ie;o+=tn*i*(1+e*Math.exp(-r*55))/ie,n[s]=Math.sin(o)*ke(t,.002)(r)}return n}function wo(i,t){let e=0;for(let o=0;o<i.length;o++)e+=i[o]*i[o];const n=t/Math.sqrt(e/i.length+1e-12);for(let o=0;o<i.length;o++)i[o]=Math.tanh(i[o]*n*.9)/.9;return i}function Bn(i,t,{count:e,at:n,f:o,q:s=2.5,len:r=[4e-4,.002],gain:a=1,skew:c=3}){for(let l=0;l<e;l++){const u=n(t),h=a*Math.pow(t(),c)*(t()<.5?-1:1),f=Se(t,o[0],o[1]),d=tn*f/ie,v=Math.exp(-1/(Se(t,r[0],r[1])*ie*s)),g=Math.floor(u*ie);let p=h,m=t()*tn;for(let _=g;_<i.length&&Math.abs(p)>1e-5;_++)_>=0&&(i[_]+=p*Math.sin(m)*(.7+.6*t())),m+=d,p*=v}return i}function Tc(i){const t=fe(i),e=he(.42),n=Se(t,.085,.125);for(const[o,s]of[[.002,1],[n,.55]]){const r=oe(Me(.2,t),ke(Se(t,.03,.05),.003)),a=jt(r,"lp",Se(t,95,135),1.3);Yt(e,a,o,9*s),Yt(e,jt(oe(Me(.2,t),ke(.09,.008)),"bp",Se(t,320,520),.8),o,.85*s)}return Bn(e,t,{count:210,at:o=>.004+Math.pow(o(),1.7)*.11,f:[900,5200],gain:.5}),Bn(e,t,{count:170,at:o=>n+(o()+o())*.075,f:[1500,8200],gain:.42}),Bn(e,t,{count:7,at:o=>n+o()*.13,f:[700,2400],len:[6e-4,.0016],gain:.7,skew:2}),we(jt(e,"lp",8200),.85,.05)}const zx=[[78,.16,1],[131,.2,.9],[204,.15,.75],[318,.12,.55],[467,.09,.4],[702,.07,.28],[1130,.05,.18],[1890,.03,.1]],ri=(i,t,e=.05,n=1)=>i.map(([o,s,r])=>[o*n*(1+(t()-.5)*2*e),s*Se(t,.8,1.25),r*Se(t,.6,1.2)]);function aa(i,t,e,n,o){const s=he(i);let r=.005;for(;r<i-.02;){const a=Se(t,.45,1)*o(r),c=Math.floor(r*ie),l=Math.floor(Se(t,6,26));for(let u=0;u<l&&c+u<s.length;u++)s[c+u]+=a*(1-u/l)*(t()*.7+.5);r+=1/Math.max(3,e(r))*Se(t,.72,1.3)}return Tn(s,n)}function js(i,t=1){const e=fe(i),n=Se(e,.9,1.9),o=Se(e,55,120),s=an([[0,o*.3],[n*.35,o],[n*.6,o*.62],[n*.8,o*.9],[n,14]]),r=an([[0,0],[n*.12,.7],[n*.5,1],[n*.8,.55],[n,0]]),a=ri([[410,.05,.6],[690,.06,1],[1060,.045,.9],[1580,.035,.6],[2350,.025,.4],[3400,.018,.22]],e,.12,t);return we(aa(n+.15,e,s,a,r),.7,.05)}function Th(i){const t=fe(i),e=he(.55),n=ri(zx,t,.08),o=he(.55);for(const[r,a,c]of[[.002,1,.006],[Se(t,.09,.13),.42,.009]])Yt(o,jt(oe(Me(.05,t),ke(c,8e-4)),"lp",2600),r,a);Tn(o,n,e);let s=0;for(const r of e)s=Math.max(s,Math.abs(r));for(let r=0;r<e.length;r++)e[r]/=s;return Bn(e,t,{count:60,at:r=>.003+r()*.17,f:[1200,5200],gain:.09}),t()<.45&&Yt(e,bh(js(i+91,.8),.45),.06,.13),we(e,.85,.08)}function Ah(i){const t=fe(i),e=he(.7),n=3+Math.floor(t()*4);let o=.004;for(let s=0;s<n;s++){const r=oe(Me(.12,t),ke(Se(t,.004,.012),2e-4)),a=s===1?1:Se(t,.15,.5);Yt(e,Tn(r,ri([[520,.05,1],[1240,.04,1],[2300,.025,.8],[4100,.015,.6]],t,.2)),o,a*9),Yt(e,r,o,a*.5),o+=Se(t,.012,.09)}return Bn(e,t,{count:120,at:s=>.05+Math.pow(s(),2)*.5,f:[1100,6e3],gain:.16}),we(e,.85,.1)}function Ch(i){const n=fe(i),o=Ne(n,.33,21),s=Ne(n,1.4,21),r=a=>Ec(o(a)*.8+s(a)*.3-.08,0,1);return[0,1].map(a=>{const c=fe(i+7+a*31),l=a*.35,u=g=>r((g-l+21)%21),h=To(24,c),f=Me(24,c),d=oe(jt(h,"lp",g=>110+u(g)*260,.7),g=>.16+u(g)*.5);Yt(d,oe(jt(h,"bp",g=>260+u(g)*430,.9),g=>.3+Math.pow(u(g),1.5)*1.9));const v=Ne(c,9);return Yt(d,oe(jt(jt(f,"hp",1500),"lp",g=>2600+u(g)*4200,.6),g=>.012+Math.pow(u(g),2.2)*(.2+.16*v(g)))),Yt(d,oe(jt(jt(h,"bp",g=>520+u(g)*330+a*40,14),"bp",g=>520+u(g)*330+a*40,6),g=>Math.pow(u(g),3)*.7)),wo(jt(Ms(d,3),"hp",70),.13)})}function Rh(i){const e=he(18),n=he(18),o=fe(i),s=(r,a,c,l)=>{const u=e.length,h=Math.floor(a*ie),f=Math.cos(c*Math.PI*.5)*l,d=Math.sin(c*Math.PI*.5)*l,v=Math.floor((c-.5)*26);for(let g=0;g<r.length;g++)e[(h+g+Math.max(0,v)+u)%u]+=r[g]*f,n[(h+g+Math.max(0,-v)+u)%u]+=r[g]*d};for(let r=0;r<9;r++){const a=Se(o,3900,5100),c=o(),l=Math.pow(Se(o,.16,.8),2),u=18/Math.round(18/Se(o,.42,.95)),h=3+Math.floor(o()*2),f=Ne(o,.35,18);for(let d=o()*u;d<18;d+=u){if(f(d)<.32)continue;const v=he(.024*h+.03);for(let g=0;g<h;g++){const p=Math.floor(g*.0225*ie);for(let m=0;m<.016*ie;m++){const _=m/(.016*ie),y=Math.pow(Math.sin(Math.PI*Math.pow(_,.7)),2)*(.55+.2*g);v[p+m]+=y*Math.sin(tn*(a-260*_)*(m/ie))*(.85+.3*o())}}s(v,d+(o()-.5)*.03,c,l),s(jt(v,"lp",3600),d+.021+o()*.01,1-c*.8,l*.22)}}for(const[r,a]of[[2870,.22],[3120,.81]]){const c=Ne(o,.4,18),l=he(18);let u=0;for(let h=0;h<l.length;h++){const f=h/ie;u+=tn*(r+14*Math.sin(tn*f*(5/18)))/ie,l[h]=Math.sin(u)*Math.pow(.5+.5*Math.sin(tn*f*Math.round(846)/18),2)*(.25+c(f))}s(l,0,a,.03)}for(const[r,a,c,l]of[[2.4,3.6,590,.12],[9.1,4.8,545,.18],[6.7,2.2,640,.9],[14.8,2.5,612,.86]]){const u=he(a);let h=0;for(let f=0;f<u.length;f++){const d=f/ie;h+=tn*c/ie;const v=Math.pow(Math.max(0,Math.sin(tn*d*15.5)),1.5);u[f]=(Math.sin(h)+.3*Math.sin(2*h+.4))*v*Pe(0,.5,d)*Pe(a,a-.25,d)}s(jt(u,"lp",1100),r,l,.075)}return[wo(e,.05),wo(n,.05)]}function Ph(i){const n=fe(i),o=Ne(n,7),s=Ne(n,.8,11),r=oe(jt(To(12,n),"lp",c=>220+s(c)*420,.7),c=>(.4+o(c)*.8)*.5);Yt(r,oe(jt(Me(12,n),"bp",3800,.5),c=>.03+.05*s(c)));const a=he(12);Bn(a,n,{count:420,at:c=>c()*12,f:[600,6500],len:[5e-4,.003],gain:.9,skew:7});for(let c=0;c<9;c++){const l=n()*11;Yt(a,Tn(oe(Me(.1,n),ke(.006,3e-4)),ri([[340,.05,1],[820,.04,1],[1700,.03,.7]],n,.2)),l,5),Bn(a,n,{count:24,at:u=>l+u()*u()*.35,f:[1800,7e3],gain:.3})}return Yt(r,a,0,.8),wo(jt(Ms(r,1),"hp",90),.07)}function Lh(i){return[0,1].map(n=>{const o=fe(i+n*17),s=To(27,o),r=he(27);[31.3,44.9,58.1,83.7,97.3,139,187,263,341,487,733,1019].forEach((u,h)=>{const f=Ne(o,.16+h*.03,24),d=Ne(o,.1,24),v=jt(s,"bp",g=>u*(.97+.06*d(g))*(1+n*.006),26+h*3);Yt(r,oe(v,g=>Math.pow(f(g),2.2)),0,h<3?2.6:5.5+h*.9)});const c=Ne(o,.7,24);Yt(r,oe(jt(s,"lp",75,1),u=>.35+.7*c(u)));const l=aa(27,o,u=>7+16*c(u),[[118,.5,1],[277,.4,.8],[619,.3,.45],[1370,.2,.2]],u=>Math.pow(c(u),4));return Yt(r,l,0,2.2),wo(jt(kn(Ms(r,3),1.2),"hp",38),.15)})}function Dh(i){return[0,1].map(n=>{const o=fe(i+n*5),s=To(12+1.5,o),r=l=>.5+.5*Math.sin(tn*l*(8/12)+n*Math.PI*.5),a=oe(jt(s,"lp",l=>150+r(l)*420,1.3),()=>.9);Yt(a,oe(jt(s,"bp",l=>420+r(l)*900,2.2),l=>.8+2*r(l)));const c=Ne(o,.5,12);for(const[l,u,h]of[[610,18,1.6],[980,20,1],[2450,16,.4]])Yt(a,oe(jt(s,"bp",f=>l*(.94+.12*c(f)),u),f=>c(f)*c(f)),0,h*2.4);return wo(jt(Ms(a,1.5),"hp",50),.18)})}function Ac(i){const n=fe(i),o=Me(7+.5,n),s=Ne(n,23),r=Ne(n,1.7,7),a=oe(jt(jt(o,"hp",500),"lp",5200),u=>.25+.75*Pe(.35,.6,s(u)));Bn(a,n,{count:700,at:u=>u()*(7+.5),f:[700,4200],gain:2.2,skew:4});let c=0;for(let u=0;u<a.length;u++){const h=u/ie;c+=tn*(500+2300*Math.pow(r(h),2))/ie,a[u]+=Math.sin(c)*.14*Pe(.4,.8,r(h+1.3))}const l=Oi({sec:7+.5,seed:i+3,f0:u=>105+30*r(u*2),jitter:.03,breath:.3,formants:Hh(fe(i+9),7+.5),env:u=>Pe(.45,.6,r(u*1.9+2))});return Yt(a,jt(l,"bp",1300,.8),0,.5),wo(kn(Ms(a,.5),1.6),.13)}function Ih(){const i=fe(5),t=he(.62);for(const[e,n,o,s]of[[.01,48,1,.13],[.235,63,.72,.09]]){const r=he(.3);let a=0;for(let c=0;c<r.length;c++){const l=c/ie;a+=tn*n*(1+.9*Math.exp(-l*45))/ie,r[c]=Math.sin(a)*ke(s*2.4,.007)(l)}Yt(r,jt(oe(Me(.3,i),ke(.05,.004)),"lp",170,1),0,1.6),Yt(t,r,e,o)}return we(jt(kn(t,5),"lp",520),.9,.05)}function $r(i,t){const e=fe(i),n=t?Se(e,.5,.62):Se(e,.62,.8),o=Me(n,e),s=an(t?[[0,0],[n*.6,1],[n*.86,.7],[n,0]]:[[0,0],[n*.13,1],[n*.45,.5],[n,0]]),r=Ne(e,26),a=he(n),c=t?[[850,5,.6],[1750,6,1],[3300,5,.75],[5600,3,.35]]:[[560,4,1],[1250,5,.9],[2500,5,.45],[4300,3,.16]];for(const[l,u,h]of c)Yt(a,jt(o,"bp",f=>l*(t?.92+.2*(f/n):1.08-.2*(f/n)),u),0,h);return Yt(a,jt(o,"lp",900),0,.08),we(oe(jt(a,"lp",t?5200:3600),l=>s(l)*(.75+.4*r(l))),.6,.03)}function J0(i){const t=fe(i?41:42),e=he(.16),n=[[430,.02,.8],[1480,.014,.8],[2350,.012,1],[3900,.009,.9],[6100,.006,.6]];for(const[o,s]of i?[[.002,.35],[.031,1]]:[[.002,.8],[.024,.4]]){const r=oe(Me(.05,t),ke(.0022,1e-4));Yt(e,Tn(r,ri(n,t,.1,i?1:.9)),o,s*8),Yt(e,r,o,s*.12)}return we(e,.7,.03)}function Uh(i){const t=fe(i),e=.42,n=Se(t,.13,.17),o=a=>Math.exp(-Math.pow((a-n)/.058,2)),s=Me(e,t),r=oe(jt(s,"bp",a=>240+1500*o(a),2.2),a=>Math.pow(o(a),1.6));return Yt(r,oe(jt(s,"bp",a=>700+3600*o(a),5),a=>Math.pow(o(a),3)),0,.35),Yt(r,oe(jt(s,"lp",300),a=>o(a-.02)),0,.6),we(r,.7,.05)}function Cc(i){const t=fe(i),e=he(.6);Yt(e,jt(oe(Me(.3,t),ke(.07,.0015)),"lp",s=>900*Math.exp(-s*30)+110,1.1),.002,3.4),Yt(e,Eh(Se(t,74,92),.17),.002,1.1);const n=Ne(t,48),o=Ne(t,17);return Yt(e,oe(jt(Me(.34,t),"bp",s=>380+1500*o(s),4),s=>Math.pow(n(s),3)*ke(.3,.012)(s)),.022,1.15),Bn(e,t,{count:22,at:s=>.004+s()*.05,f:[900,3400],len:[.001,.003],gain:.8}),Tn(oe(Me(.6,t),ke(.004,2e-4)),[[1870,.12,.12],[3240,.09,.1],[5150,.06,.07]],e),we(jt(kn(e,1.8),"lp",6500),.95,.08)}const ps=[[617,.5,.5],[1093,.8,.7],[1871,1.1,1],[2963,.9,.85],[4337,.65,.6],[6151,.45,.4],[8237,.3,.25]];function Nh(){const i=fe(77),t=he(1.9),e=oe(Me(1.9,i),ke(.005,1e-4));Tn(e,ri(ps,i,.03),t);let n=0;for(const o of t)n=Math.max(n,Math.abs(o));for(let o=0;o<t.length;o++)t[o]=t[o]/n*.8;Yt(t,jt(oe(Me(.2,i),ke(.03,3e-4)),"lp",3200),0,1.1);for(const[o,s]of[[.46,.4],[.61,.24],[.7,.12]]){const r=oe(Me(.5,i),ke(.003,2e-4));Yt(t,Tn(r,ri(ps,i,.02,1.62).map(([a,c,l])=>[a,c*.16,l])),o,s*6),Bn(t,i,{count:50,at:a=>o+a()*.09,f:[900,5e3],gain:.14*s*4})}return we(t,.9,.3)}function Fh(){const i=fe(301),t=he(2.1);for(const[e,n]of[[.03,.5],[.72,.46],[1.36,.6]]){const o=Me(n+.25,i),s=c=>Pe(0,.07,c)*Pe(n,n-.09,c),r=Ne(i,170),a=oe(jt(o,"bp",c=>2700+2600*(c/n),1.4),c=>s(c)*(.45+.8*r(c)));Yt(t,a,e,.5),Yt(t,Tn(a,ri(ps,i,.01)),e,1.5),Yt(t,jt(a,"lp",900),e,.5)}return we(t,.6,.15)}function Zr(i,t){const e=fe(i),n=t?.7:.45,o=he(n),s=Ne(e,t?15:11),r=c=>Pe(0,.04,c)*Pe(n,n*.45,c);Yt(o,oe(jt(Me(n,e),"bp",t?3900:1500,.6),c=>r(c)*Math.pow(s(c),2.2)),0,t?.4:.9);const a=Array.from({length:t?9:4},()=>Math.pow(e(),1.3)*n*.8);return Bn(o,e,{count:t?420:90,at:c=>a[Math.floor(c()*a.length)]+c()*c()*.08,f:t?[1700,9e3]:[500,2600],gain:t?.42:.2}),t||Yt(o,jt(oe(Me(.1,e),ke(.03,.002)),"lp",420),.05,1.4),we(o,.6,.06)}function Oh(){const i=fe(19),t=he(.9);Yt(t,Zr(20,!1),0,.5);const e=oe(Me(.8,i),ke(.003,2e-4));Yt(t,Tn(e,ps.map(([o,s,r])=>[o*1.04,s*.35,r])),.11,5);const n=Me(.3,i);return Yt(t,Tn(oe(jt(n,"hp",2500),o=>Pe(0,.05,o)*Pe(.3,.1,o)),ps.map(([o,s,r])=>[o,s*.4,r])),.17,1.2),we(t,.65,.2)}function zh(){const i=fe(88),t=he(4.2),e=[[611,2.4,.4],[1187,3.2,1],[1193.4,3,.9],[1931,2.6,.7],[1940,2.2,.6],[2777,2,.5],[3643,1.5,.4],[5179,1,.3],[7013,.6,.2]],n=Tn(oe(Me(3.4,i),ke(.006,3e-4)),e);let o=0;for(const r of n)o=Math.max(o,Math.abs(r));const s=he(.75);for(let r=0;r<s.length;r++)s[r]=n[s.length-1-r]/o*Math.pow(r/s.length,2.4);return Yt(t,s,0,.5),Yt(t,n,.75,.75/o),Bn(t,i,{count:90,at:r=>.75+r()*r()*.5,f:[3e3,9500],len:[.002,.006],gain:.12}),Yt(t,jt(oe(Me(1.4,i),ke(.9,.01)),"lp",85,1.4),.75,3),we(t,.7,.4)}function Bh(){const i=fe(9),t=he(3.4),e=.16;Yt(t,oe(jt(Me(e,i),"bp",s=>300+2400*(s/e),1.4),s=>Math.pow(s/e,3)),0,.5);const n=he(2.4);let o=0;for(let s=0;s<n.length;s++){const r=s/ie;o+=tn*(27+60*Math.exp(-r*9))/ie,n[s]=Math.sin(o)*ke(2,.004)(r)}Yt(t,kn(n,2.4),e,.8),Yt(t,oe(jt(To(3,i),"lp",s=>140+3e3*Math.exp(-s*2.4),.8),ke(2.6,.004)),e,3.6);for(let s=0;s<26;s++){const r=Math.pow(i(),.8)*1.7,a=Tn(oe(Me(.12,i),ke(.004,3e-4)),ri([[330,.05,1],[760,.04,.8],[1500,.02,.4]],i,.25));Yt(t,a,e+.08+r,1.6*Math.exp(-r*1.5))}return we(t,.95,.5)}function Q0(i,t,e){const n=fe(i),o=he(t),s=an([[0,0],[t*.12,.8],[t*.3,.45],[t*.52,1],[t,0]]);Yt(o,oe(jt(To(t,n),"lp",c=>90+330*s(c),.9),c=>1.7*s(c)));const r=e?[[92,.12,1],[173,.1,1],[340,.07,.8],[690,.05,.5],[1500,.03,.25]]:[[61,.8,1],[97,.9,1],[163,.8,.9],[283,.7,.8],[457,.5,.5],[811,.4,.3],[1429,.3,.15]],a=Ne(n,1.3);return Yt(o,aa(t,n,c=>(e?26:13)+60*s(c)*a(c),r,s),0,e?11:16),e&&Bn(o,n,{count:900,at:c=>c()*t*.85,f:[300,3200],len:[.001,.004],gain:.5,skew:4}),we(kn(o,1.5),.9,t*.2)}function kh(i){const t=fe(i),e=he(.95);Yt(e,Cc(i+1),0,.9);const n=Ne(t,130);return Yt(e,oe(jt(Me(.25,t),"bp",o=>1500+5e3*o,.9),o=>(n(o)>.45?1:.1)*Pe(0,.01,o)*Pe(.25,.05,o)),.01,.6),Yt(e,$r(i+5,!0),.27,.5),we(e,.95,.05)}function Hh(i,t){const e=[[730,1090,2440],[530,1840,2480],[270,2290,3010],[570,840,2410],[300,870,2240],[640,1190,2390]],n=[[],[],[]];for(let o=0;o<t+.3;o+=Se(i,.09,.24)){const s=e[Math.floor(i()*e.length)];for(let r=0;r<3;r++)n[r].push([o,s[r]])}return[[an(n[0]),7,1],[an(n[1]),9,.7],[an(n[2]),9,.35]]}function Oi({sec:i,seed:t,f0:e,jitter:n=.02,rough:o=0,breath:s=.2,formants:r,env:a,open:c=.62}){const l=fe(t),u=he(i),h=Ne(l,31),f=Ne(l,5);let d=0,v=1,g=0,p=1,m=0;for(let y=0;y<u.length;y++){const x=y/ie;d+=e(x)*p*(1+(h(x)-.5)*n*3+(f(x)-.5)*n*4)/ie,d>=1&&(d-=1,g++,p=1+(l()-.5)*2*n,v=(g&1?1-o:1)*(1-l()*n*4));const T=d<c?.5*(1-Math.cos(Math.PI*d/c)):d<c+.16?Math.cos(Math.PI*(d-c)/.32):0,b=(T-m)*v*Math.min(14,1300/Math.max(e(x),30));m=T,u[y]=(b*(1-s)+(l()*2-1)*s*(.25+.75*T))*a(x)}const _=he(i);for(const[y,x,T]of r)Yt(_,jt(u,"bp",y,x),0,T);return _}const tc=(i,t,e)=>{const n=Ne(i,e);return o=>Pe(0,.05,o)*Pe(t,t*.72,o)*(.55+.6*n(o))};function Gh(i){const t=fe(i),e=Se(t,1.15,1.6),n=Se(t,760,980),o=an([[0,260],[.09,n*.8],[e*.4,n],[e*.62,n*.72],[e*.75,n*.95],[e,170]]),s=Oi({sec:e,seed:i,f0:o,jitter:.075,rough:.55,breath:.34,env:tc(t,e,34),open:.45,formants:[[a=>900+380*Math.sin(Math.PI*a/e),4,1],[a=>1750+500*Math.sin(Math.PI*a/e),5,.95],[3150,5,.7],[4700,4,.4]]}),r=Oi({sec:e,seed:i+1,f0:a=>o(a)*.247,jitter:.12,rough:.7,breath:.2,env:tc(t,e,21),formants:[[420,3,1],[1100,4,.7]]});return Yt(s,r,.02,.8),we(kn(we(s,1),2.6),.9,.12)}function Vh(i,t=52,e=.2){const n=fe(i),o=Se(n,1.3,2.1),s=an([[0,t*.7],[o*.3,t],[o*.7,t*.8],[o,t*.5]]),r=Oi({sec:o,seed:i,f0:s,jitter:.16,rough:.6,breath:e,env:tc(n,o,13),open:.35,formants:[[a=>340+120*Math.sin(a*3.1),4,1],[a=>900+240*Math.sin(a*2.3+1),5,.7],[2300,5,.3],[3500,4,.12]]});return we(jt(kn(we(r,1),2),"lp",2900),.8,.2)}function Wh(i){const t=he(2.9);return Yt(t,Oi({sec:1.25,seed:i,f0:an([[0,34],[1.25,24]]),jitter:.2,rough:.4,breath:.72,env:an([[0,0],[.35,.8],[1.05,1],[1.25,0]]),formants:[[620,4,.8],[1550,5,1],[2900,5,.6]]}),0),Yt(t,Oi({sec:1.45,seed:i+1,f0:an([[0,47],[1.45,21]]),jitter:.22,rough:.5,breath:.5,env:an([[0,0],[.12,1],[.7,.55],[1.45,0]]),formants:[[430,4,1],[1020,5,.85],[2350,5,.35]]}),1.4,1.25),we(jt(kn(we(t,1),1.7),"lp",4600),.75,.15)}function Xh(i){const t=fe(i),e=he(2.8);let n=.03,o=Se(t,250,300),s=.215;const r=7+Math.floor(t()*3);for(let a=0;a<r;a++){const c=Se(t,.09,.14),l=o;Yt(e,Oi({sec:c+.05,seed:i*7+a,f0:u=>l*(1.13-1.6*u),jitter:.035,rough:a>r-4?.5:.1,breath:.5,env:u=>Pe(0,.02,u)*Pe(c+.05,.03,u),formants:[[560,6,1],[1900,8,.8],[2650,8,.5],[3900,5,.25]]}),n,1-a*.05),n+=s*Se(t,.85,1.12),s*=1.035,o*=.945}for(let a=0;a<6;a++)Yt(e,Tn(oe(Me(.06,t),ke(.002,1e-4)),ri([[1750,.014,1],[2900,.011,.9],[4600,.007,.5]],t,.08)),n+.06+a*Se(t,.05,.075),1.6);return we(jt(e,"lp",5600),.75,.1)}function qh(i){const t=fe(i),e=1.5,n=an([[0,90],[.5,260],[1,170],[e,60]]),o=aa(e,t,n,ri(ps,t,.02,1.2),s=>Pe(0,.2,s)*Pe(e,1,s));return we(o,.5,.2)}function Yh(i){const t=fe(i),e=3.6,n=an([[0,0],[2.5,1],[2.72,.9],[2.76,0],[e,0]]),o=he(e);let s=0,r=0;for(let c=0;c<o.length;c++){const l=c/ie;s+=tn*(43+5*l)/ie,r+=tn*(6900+90*Math.sin(l*2.2))/ie,o[c]=(Math.sin(s)+.7*Math.sin(s*1.057))*.5*n(l)+Math.sin(r)*.035*n(l)}const a=Ne(t,60);return Yt(o,oe(jt(Me(e,t),"bp",c=>700+1100*c,1.2),c=>Math.pow(n(c),2)*(a(c)>.5?1:.12)),0,1.3),we(kn(o,3.2),.8,.2)}function $h(i,t=3){const e=he(i.length/ie),n=kn(we(i,1),t);for(const[o,s,r]of[[480,2.2,.8],[870,3.2,1],[1480,3.5,.8],[2300,3.5,.5],[3400,3,.22]])Yt(e,jt(n,"bp",o,s),0,r);return e}function Zh(i){const t=fe(i),e=9,n=an([[0,60],[2.9,415],[4.6,440],[5.4,428],[e,95]]),o=Ne(t,3.1),s=he(e);let r=0,a=0;for(let c=0;c<s.length;c++){const l=c/ie,u=n(l)*(.988+.024*o(l));r=(r+u/ie)%1,a=(a+u*1.2/ie)%1;const h=f=>Pe(0,.12,f)-Pe(.42,.62,f);s[c]=(h(r)+.72*h(a)-.8)*Pe(0,1.6,l)*Pe(e,5.6,l)}return Yt(s,oe(Me(e,t),c=>.05*Pe(0,2,c)*Pe(e,6,c))),we($h(s,2.2),.9,.6)}function Kh(i){const t=fe(i),e=4.4,n=Ne(t,6),o=Oi({sec:e,seed:i,f0:s=>92+46*n(s),jitter:.02,breath:.12,formants:Hh(t,e),env:s=>Pe(.3,.42,n(s*1.3+4))*Pe(0,.2,s)*Pe(e,e-.5,s)});we(o,1).forEach((s,r)=>o[r]=s);for(let s=0;s<o.length;s++){const r=s/ie;(r>.25&&r<.62||r>2.05&&r<2.9&&n(r*3)>.35)&&(o[s]=o[s]*.2+.4*(Math.sin(tn*853*r)+Math.sin(tn*960*r)))}return Yt(o,Ac(i+2).subarray(0,o.length),0,.7),we($h(o,4),.85,.2)}function jh(i){const t=fe(i),e=he(1.3);return Yt(e,jt(oe(Me(1.1,t),ke(.5,.006)),"lp",n=>50+240*Math.exp(-n*14),1.4),0,5),Yt(e,Tc(i+2),.01,.6),Yt(e,bh(js(i+4,.55),.95),.25,.22),Yt(e,Eh(44,.5),.003,.9),we(kn(e,1.6),.95,.3)}function Jh(i){const t=fe(i),e=he(3.4);for(const[n,o,s]of[[.05,.28,395],[.62,.16,410],[.88,.16,408],[1.35,.62,388],[2.3,.45,372]]){const r=he(o);let a=0;for(let c=0;c<r.length;c++){const l=c/ie,u=l/o;a+=tn*s*(.95+.07*Math.sin(Math.PI*u))/ie,r[c]=(Math.sin(a)+.16*Math.sin(2*a)+.05*Math.sin(3*a))*Math.pow(Math.sin(Math.PI*Math.pow(u,.8)),1.5)}Yt(r,oe(jt(Me(o,t),"bp",s*1.4,3),c=>Math.sin(Math.PI*c/o)),0,.12),Yt(e,r,n)}return we(e,.6,.1)}function Qh(i){return[0,1].map(t=>{const e=fe(i+t*101),n=2.6,o=he(n);for(let s=0;s<70;s++){const r=.012+Math.pow(e(),1.6)*.42,a=2+Math.floor(r*60),c=Math.exp(-r*7)*Se(e,.3,1)*(e()<.5?-1:1)/Math.sqrt(a),l=Math.floor(r*ie);for(let u=0;u<a;u++)o[l+u]+=c}return Yt(o,oe(jt(Me(n,e),"lp",s=>400+4200*Math.exp(-s*3.2),.6),s=>.1*Pe(.01,.12,s)*Math.exp(-s*2.5))),Yt(o,oe(jt(Me(n,e),"lp",700),s=>.07*Math.exp(-Math.pow((s-.85)/.22,2)))),we(o,.6,.2)})}function tf(i){return[0,1].map(t=>{const e=fe(i+t*13),n=oe(jt(Me(.5,e),"lp",o=>900+5200*Math.exp(-o*16),.6),o=>Math.exp(-o*17));for(let o=0;o<14;o++)n[Math.floor(Se(e,.003,.03)*ie)]+=Se(e,-1.4,1.4);return we(n,.6,.1)})}function Bx(i){const t=jt(jt(i,"hp",420,.5),"lp",9e3,.5),e=Math.min(t.length,Math.floor(.125*ie));let n=0,o=1e-12;for(let s=0;s<t.length;s++)n+=t[s]*t[s]-(s>=e?t[s-e]*t[s-e]:0),s>=e-1&&(o=Math.max(o,n/e));return 10*Math.log10(o)}const Xe=(i,t)=>Array.from({length:i},(e,n)=>t(n)),kx={switchOn:()=>[J0(!0)],switchOff:()=>[J0(!1)],forestRoom:()=>[Qh(1)],cabinRoom:()=>[tf(2)],stepDirt:()=>Xe(8,i=>Tc(100+i*7)),stepWood:()=>Xe(6,i=>Th(200+i*7)),wind:()=>[Ch(11)],night:()=>[Rh(12)],heart:()=>[Ih()],rustle:()=>Xe(2,i=>Zr(30+i,!1)),metal:()=>[Oh()],paper:()=>Xe(2,i=>Zr(50+i,!0)),swing:()=>Xe(3,i=>Uh(60+i)),hit:()=>Xe(3,i=>Cc(70+i*3)),wound:()=>Xe(2,i=>kh(80+i*9)),breathIn:()=>Xe(3,i=>$r(90+i,!0)),breathOut:()=>Xe(3,i=>$r(95+i,!1)),creak:()=>Xe(4,i=>js(400+i*3)),treeCreak:()=>Xe(3,i=>js(430+i*3,.42)),snap:()=>Xe(3,i=>Ah(450+i)),owl:()=>[Jh(460)],fire:()=>[Ph(13)],pulse:()=>[Bh()],shard:()=>[zh()],broken:()=>[Nh()],sharpen:()=>[Fh()],static:()=>[Ac(14)],growl:()=>Xe(3,i=>Vh(500+i*5,46+i*9)),scream:()=>Xe(3,i=>Gh(520+i*5)),rasp:()=>Xe(2,i=>Wh(540+i*5)),laugh:()=>Xe(2,i=>Xh(560+i*5)),knife:()=>Xe(2,i=>qh(580+i)),presence:()=>[Yh(590)],siren:()=>[Zh(600)],sirenSpeak:()=>Xe(2,i=>Kh(610+i*4)),heavyStep:()=>Xe(2,i=>jh(620+i*6)),void:()=>[Lh(15)],rupture:()=>Xe(2,i=>Q0(640+i,5.5,!1)),portalOpen:()=>[Q0(650,6.5,!0)],portal:()=>[Dh(16)]},Hx=Object.freeze(Object.defineProperty({__proto__:null,RATE:ie,RECIPES:kx,add:Yt,bladeBreak:Nh,branchSnap:Ah,breath:$r,buf:he,cabinRoom:tf,creak:js,curve:an,drive:kn,filt:jt,finish:we,fireBed:Ph,forestRoom:Qh,growl:Vh,heartbeat:Ih,heavyStep:jh,hitFlesh:Cc,knifeDrag:qh,laugh:Xh,loop:Ms,loudness:Bx,metalGrab:Oh,modal:Tn,nightBed:Rh,owl:Jh,pink:To,portalBed:Dh,presence:Yh,pulse:Bh,rakeScream:Gh,rasp:Wh,rng:fe,rupture:Q0,rustle:Zr,shape:oe,shard:zh,sharpen:Fh,sirenSpeak:Kh,sirenWail:Zh,staticBed:Ac,stepDirt:Tc,stepWood:Th,swing:Uh,switchClick:J0,voice:Oi,voidBed:Lh,wander:Ne,white:Me,windBed:Ch,wound:kh},Symbol.toStringTag,{value:"Module"})),Gx={stepDirt:-31,stepWood:-31,wind:-33,night:-42,heart:-30,rustle:-30,metal:-26,paper:-29,swing:-26,hit:-17,wound:-16,breathIn:-33,breathOut:-34,creak:-30,treeCreak:-24,snap:-20,owl:-22,fire:-25,pulse:-17,shard:-22,broken:-18,sharpen:-26,static:-21,switchOn:-30,switchOff:-31,growl:-17,scream:-11,rasp:-19,laugh:-19,knife:-23,presence:-19,siren:-11,sirenSpeak:-14,heavyStep:-15,void:-31,rupture:-17,portalOpen:-15,portal:-19},wu=1.25,Vx=26,e0={siren:{ref:26,idle:["siren","sirenSpeak"],alert:["siren"],windup:["growl"],hurt:["sirenSpeak"],every:[26,55],reach:170,step:"heavyStep",stride:3.4,rate:.82,stepRef:9},rake:{ref:5,idle:["growl"],alert:["scream"],windup:["growl"],hurt:["scream"],every:[9,20],reach:45,step:"stepDirt",stride:.85,rate:1,stepRef:3},smile:{ref:5,idle:["laugh"],alert:["laugh"],windup:["rasp"],hurt:["scream"],every:[13,28],reach:50,step:"stepDirt",stride:1.5,rate:.9,stepRef:2.4},eyeless:{ref:4,idle:["rasp","knife"],alert:["knife","growl"],windup:["rasp"],hurt:["growl"],every:[8,19],reach:38,step:"stepDirt",stride:1.4,rate:1.06,stepRef:2.6},slender:{ref:7,idle:["presence"],alert:["presence"],windup:["presence"],hurt:["presence"],every:[14,26],reach:34,step:null,stride:1,rate:1,stepRef:1}},Bs=(i,t,e)=>Math.max(t,Math.min(e,i)),Xo=(i,t,e)=>{const n=Bs((e-i)/(t-i),0,1);return n*n*(3-2*n)},ci=(i,t)=>i+(t-i)*Math.random(),bu=i=>i[Math.floor(Math.random()*i.length)];function Wx(i){const t=new Map,e=new Map,n=[],o=new Map,s=[];let r=null,a=null,c=null,l=!1,u=!1;const h={x:0,y:1.7,z:0,yaw:0};let f="title",d=!1,v=null;function g({name:V,index:B,channels:K,level:L}){t.has(V)||t.set(V,[]),t.get(V)[B]={channels:K,level:L,buffer:null},c&&(V==="forestRoom"||V==="cabinRoom")&&x()}try{r=new Worker(new URL(""+new URL("render.worker-DhLsL9Sq.js",import.meta.url).href,import.meta.url),{type:"module"}),r.onmessage=({data:V})=>{if(!V.done)return g(V);r.terminate(),r=null},r.onerror=()=>{r=null,p()}}catch{p()}async function p(){const{RECIPES:V,loudness:B}=await Ox(async()=>{const{RECIPES:K,loudness:L}=await Promise.resolve().then(()=>Hx);return{RECIPES:K,loudness:L}},void 0,import.meta.url);for(const[K,L]of Object.entries(V)){if(u)return;t.has(K)||(await new Promise(pt=>setTimeout(pt,30)),L().forEach((pt,ot)=>{const Et=pt instanceof Float32Array?[pt]:pt;g({name:K,index:ot,channels:Et,level:Math.max(...Et.map(B))})}))}}function m(V){return V.buffer||(V.buffer=a.createBuffer(V.channels.length,V.channels[0].length,ie),V.channels.forEach((B,K)=>V.buffer.copyToChannel(B,K)),V.channels=null),V.buffer}const _=(V,B)=>{const K=a.createGain();return K.gain.value=V,B&&K.connect(B),K};function y(){const V=a.createDynamicsCompressor();V.threshold.value=-9,V.knee.value=6,V.ratio.value=10,V.attack.value=.003,V.release.value=.16,V.connect(a.destination);const B=_(l?0:wu,V),K=a.createBiquadFilter();K.type="lowpass",K.frequency.value=2e4,K.Q.value=.4;const L=_(1,K);K.connect(B);const pt=a.createConvolver(),ot=a.createConvolver();pt.normalize=ot.normalize=!0,pt.connect(L),ot.connect(B),c={master:B,wall:K,outside:L,forest:pt,cabin:ot,body:_(1,B),toForest:_(1,pt),toCabin:_(0,ot)},x()}function x(){for(const[V,B]of[[c.forest,"forestRoom"],[c.cabin,"cabinRoom"]]){const K=t.get(B)?.[0];if(K&&!V.buffer){const L=m(K);L.sampleRate===a.sampleRate?V.buffer=L:T(L).then(pt=>{u||(V.buffer=pt)}).catch(()=>{})}}}function T(V){const B=new OfflineAudioContext(V.numberOfChannels,Math.ceil(V.duration*a.sampleRate),a.sampleRate),K=B.createBufferSource();return K.buffer=V,K.connect(B.destination),K.start(),B.startRendering()}const b=(V,B,K=.25)=>V.setTargetAtTime(B,a.currentTime,K);function A(){if(!u)try{if(!a){const V=window.AudioContext||window.webkitAudioContext;if(!V)return;a=new V,y()}a.state==="suspended"&&a.resume()?.catch?.(()=>{})}catch{a=null,c=null}}function w(V){l=!!V,c&&b(c.master.gain,l?0:wu,.05)}function S(V){const B=t.get(V)?.filter(Boolean);if(!B?.length)return null;let K=bu(B);return B.length>1&&K===B.last&&(K=B[(B.indexOf(K)+1)%B.length]),B.last=K,K}const M=(V,B)=>Math.min(3,10**(((Gx[V]??-24)-B.level)/20));function P(V,B={}){if(!c||u||n.length>=Vx)return null;const K=S(V);if(!K)return null;try{const L=a.createBufferSource();L.buffer=m(K),L.playbackRate.value=(B.rate??1)*ci(.96,1.04);const pt=_(M(V,K)*(B.gain??1)*ci(.88,1.08));L.connect(pt);const ot={src:L,amp:pt,name:V,tag:B.tag,at:B.at,y:B.y??1.4,follow:B.follow,pan:null,air:null};let Et=pt,O=B.wet??.25;if(B.at){const W=Math.hypot(B.at.x-h.x,B.at.z-h.z);ot.air=a.createBiquadFilter(),ot.air.type="lowpass",ot.air.Q.value=.4,ot.pan=a.createPanner(),ot.pan.panningModel="HRTF",ot.pan.distanceModel="inverse",ot.pan.refDistance=B.ref??4,ot.pan.rolloffFactor=1.15,pt.connect(ot.air).connect(ot.pan),Et=ot.pan,U(ot,0),O=.3+.9*Xo(5,60,W)}const ht=d&&!B.outside&&!B.at;return Et.connect(B.at||B.outside?c.outside:c.body),O>0&&Et.connect(_(O,ht?c.toCabin:c.toForest)),L.onended=()=>{const W=n.indexOf(ot);W>=0&&n.splice(W,1),Et.disconnect()},L.start(a.currentTime+(B.delay??0)),n.push(ot),o.set(V,(o.get(V)||0)+1),ot}catch{return null}}function N(V,B,K,L,pt){V.positionX?pt?(b(V.positionX,B,pt),b(V.positionY,K,pt),b(V.positionZ,L,pt)):(V.positionX.value=B,V.positionY.value=K,V.positionZ.value=L):V.setPosition(B,K,L)}function U(V,B){const K=Math.hypot(V.at.x-h.x,V.at.z-h.z),L=900+17e3*Math.exp(-K/38);B?b(V.air.frequency,L,B):V.air.frequency.value=L,N(V.pan,V.at.x,V.y,V.at.z,B)}function F(V,B,{outside:K=!0,at:L=null,y:pt=1,ref:ot=3,time:Et=.6}={}){let O=e.get(V);if(!O){const W=t.get(V)?.[0];if(!W||B<.001)return;const C=a.createBufferSource();C.buffer=m(W),C.loop=!0;const E=_(0);if(C.connect(E),L){const Z=a.createPanner();Z.panningModel="HRTF",Z.distanceModel="inverse",Z.refDistance=ot,Z.rolloffFactor=1.4,N(Z,L.x,pt,L.z,0),E.connect(Z),Z.connect(K?c.outside:c.body)}else E.connect(K?c.outside:c.body);C.start(0,Math.random()*C.buffer.duration),O={src:C,amp:E,unit:M(V,W),last:-1},e.set(V,O)}const ht=B*O.unit;Math.abs(ht-O.last)>4e-4&&(O.last=ht,b(O.amp.gain,ht,Et))}function Y(V,B=.25){for(const K of n)if(V(K)){b(K.amp.gain,0,B);try{K.src.stop(a.currentTime+B*5)}catch{}}}const k=new Map;let J=0,X=9,Q=.5,ft=!0,I=0,st=6;function ct(V){let B=k.get(V);if(!B){const K=e0[V.type];B={state:V.state,x:V.x,z:V.z,next:ci(2,K?K.every[1]:20),quiet:0},k.set(V,B)}return B}function R(V,B,K){const L=e0[V.type];if(!L||V.distanceToPlayer>L.reach)return;const pt=bu(L[K]);if(pt==="siren"&&K==="idle"){if(st>0)return;st=24}K!=="idle"&&Y(Et=>Et.tag===V.id,.05);const ot=V.type==="smile"&&pt==="scream"?.72:V.type==="eyeless"&&pt==="growl"?1.2:1;P(pt,{at:V,y:V.type==="siren"?7:V.type==="rake"?.8:1.7,ref:L.ref,follow:!0,tag:V.id,rate:ot}),B.next=ci(...L.every),B.quiet=1.1}function rt(V,B){let K=1/0;st-=V;for(let L=0;L<B.length;L++){const pt=B[L],ot=e0[pt.type];if(!ot)continue;const Et=ct(pt),O=pt.distanceToPlayer;if(pt.state!=="FLEEING"&&O<K&&(K=O),Et.quiet-=V,pt.state!==Et.state){const W=Et.state==="PATROL"||Et.state==="STALK";pt.state==="CHASE"&&W?R(pt,Et,"alert"):pt.state==="WINDUP"&&Et.quiet<=0?R(pt,Et,"windup"):(pt.state==="STAGGERED"||pt.state==="FLEEING"&&Et.state!=="STAGGERED")&&R(pt,Et,"hurt"),Et.state=pt.state}Et.next-=V*(pt.state==="CHASE"?2.2:pt.state==="STALK"?1.3:1),Et.next<=0&&(Et.next=ci(...ot.every),pt.state!=="STAGGERED"&&R(pt,Et,"idle"));const ht=Math.hypot(pt.x-Et.x,pt.z-Et.z);ht>ot.stride&&(ht<6&&ot.step&&O<ot.stepRef*11&&P(ot.step,{at:{x:pt.x,z:pt.z},y:.1,ref:ot.stepRef,rate:ot.rate,gain:pt.state==="CHASE"?1.5:1}),Et.x=pt.x,Et.z=pt.z)}return K}function Rt(V){if(d&&Math.random()<.6){P("creak",{at:{x:h.x+ci(-2.5,2.5),z:h.z+ci(-2.5,2.5)},y:ci(0,3),ref:2});return}const B=Math.random()*Math.PI*2,K=ci(9,34),L={x:h.x+Math.cos(B)*K,z:h.z+Math.sin(B)*K},pt=Math.random();pt<.22&&V<.45?P("owl",{at:L,y:9,ref:9}):pt<.68?P("treeCreak",{at:L,y:6,ref:7}):P("snap",{at:L,y:.3,ref:6})}function Mt(V,B,K,L){if(!(!c||!K||u))try{const pt=Bs(V||0,0,.1);J+=pt;const ot=K.player;v=K;const Et=K.screen==="playing";K.screen!==f&&((K.screen==="gameover"||K.screen==="victory")&&Y(()=>!0,.35),K.screen==="victory"&&P("portalOpen",{gain:.6}),f=K.screen),h.x=ot.x,h.y=ot.y,h.z=ot.z,h.yaw=ot.yaw;const O=a.listener,ht=-Math.sin(ot.yaw),W=-Math.cos(ot.yaw);O.positionX?(b(O.positionX,ot.x,.02),b(O.positionY,ot.y,.02),b(O.positionZ,ot.z,.02),b(O.forwardX,ht,.02),b(O.forwardZ,W,.02)):(O.setPosition(ot.x,ot.y,ot.z),O.setOrientation(ht,0,W,0,1,0));const C=Dt.CABIN_POS;d=Et&&Math.abs(ot.x-C.x)<3.6&&Math.abs(ot.z-C.z)<3;const E=Bs(K.progression.voidCorruption||0,0,1),Z=K.screen==="gameover";b(c.wall.frequency,d?1100:Z?260:f==="paused"?700:2e4,.18),b(c.outside.gain,d?.72:f==="paused"?.4:1,.2),b(c.toCabin.gain,d?.9:0,.1);const ut=Et&&L?rt(pt,L):1/0;for(const St of n)St.follow&&St.pan&&U(St,.05);const yt=Xo(9,27,ut);if(F("wind",(.75+E*.5)*(Z?.5:1)),F("night",Z?0:yt*Math.pow(1-E,1.6),{time:yt<.5?.25:2.5}),F("fire",1,{outside:!1,at:{x:C.x-2.65,z:C.z+1.25},y:.5,ref:1.3}),F("void",Z?.7:E<.05?0:.35+E*1.5,{time:1.5}),F("portal",K.progression.portalOpen&&Et?1:0,{at:Dt.PORTAL_POS,y:3,ref:7}),F("static",Et?Math.pow(Bs(ot.staticIntensity||0,0,1),1.3):0,{outside:!1,time:.05}),!Et||K.progression.activeLore)return;X-=pt,X<=0&&(X=ci(11,30)*(1-E*.45),Rt(E));const mt=ot.health/ot.maxHealth,zt=ot.sanity/ot.maxSanity,Ut=Math.max(Xo(.6,.1,mt),Xo(.6,.15,zt)*.8,Xo(84,150,ot.heartbeatRate||62),(ot.staticIntensity||0)*.7);Q-=pt,Q<=0&&(Q=60/Bs(ot.heartbeatRate||62,48,170),Ut>.1&&P("heart",{gain:.35+Ut*1.3,wet:0}));const q=Math.max(Xo(.6,.12,ot.stamina/ot.maxStamina),Ut>.55?Ut*.7:0);I-=pt,I<=0&&(q>.08&&(P(ft?"breathIn":"breathOut",{gain:.35+q*1.25,rate:.92+q*.22,wet:.08}),ft=!ft),I=1.05-q*.5)}catch{}}const at={"player:footstep":V=>{const B=v?.player.isCrouching;P(V?.surface==="wood"?"stepWood":"stepDirt",{gain:V?.sprinting?1.5:B?.4:.9,rate:V?.sprinting?1.07:B?.92:1,wet:V?.surface==="wood"?.4:.1})},"flashlight:toggle":V=>P(V?.on?"switchOn":"switchOff",{wet:.12}),"weapon:swing":()=>P("swing",{wet:.1}),"weapon:hit":V=>P("hit",{wet:.35,gain:V?.result?.parried?1.2:1})&&V?.result?.parried&&P("metal",{gain:1.6,rate:1.2}),"weapon:broken":()=>P("broken",{wet:.4,delay:.03}),"item:pickup":V=>{const B=V?.type||V?.kind;B==="shard"?P("shard",{wet:.6}):B==="whetstone"?P("sharpen",{wet:.3}):B==="weapon"?P("metal",{wet:.4}):(P("rustle",{wet:.2}),P("switchOn",{delay:.24,wet:.2,rate:.85}))},"player:damage":()=>P("wound",{wet:.15}),"void:pulse":()=>P("pulse",{wet:.7}),"void:phase":()=>P("rupture",{outside:!0,wet:.5}),"portal:opened":()=>P("portalOpen",{at:Dt.PORTAL_POS,y:3,ref:40}),"lore:open":()=>P("paper"),"lore:close":()=>P("paper",{gain:.6,rate:1.1}),"game:gameover":()=>P("rupture",{rate:.6,gain:.8}),"game:restart":()=>{k.clear(),X=9,st=6}};for(const[V,B]of Object.entries(at)){const K=i?.on?.(V,B);K&&s.push(K)}function bt(){u||(u=!0,s.forEach(V=>V()),r?.terminate(),a?.close?.().catch?.(()=>{}),a=null,c=null)}function Tt(){return{ready:t.size,rendering:!!r,context:a?.state??"none",voices:n.map(V=>V.name),heard:Object.fromEntries(o),beds:Object.fromEntries([...e].map(([V,B])=>[V,+B.last.toFixed(3)]))}}return{init:A,update:Mt,setMuted:w,dispose:bt,inspect:Tt}}function Si(i,t,e){return i<t?t:i>e?e:i}const Ls=380,qo=18,ti=48,Eu=58,Xx=20;function qx(i,t,e){const n=t&&typeof t.fov=="number"?t.fov:72,o=new z,s=new z,r=new z,a=new z,c=new z,l=new z,u=new z;let h=0,f=0,d=n,v=!1,g=!1,p=0;const m=3.2;let _=!1,y=0;const x=3.6;let T=!1;const b=new Float32Array(Ls*3),A=new Float32Array(Ls*3),w=new Float32Array(Ls);for(let W=0;W<Ls;W++){const C=W*3;b[C+0]=Math.random(),b[C+1]=Math.random(),b[C+2]=Math.random(),A[C+0]=Math.random(),A[C+1]=Math.random(),A[C+2]=W/Ls,w[W]=.55+Math.random()*1.15}const S=new Re;S.setAttribute("position",new ue(b,3)),S.setAttribute("aSeed",new ue(A,3)),S.setAttribute("aScale",new ue(w,1));const M=new fn({transparent:!0,depthWrite:!1,blending:Li,uniforms:{uTime:{value:0},uPlayerPos:{value:new z(0,1.72,32)},uCorruption:{value:0},uDensity:{value:1},uPixelRatio:{value:1}},vertexShader:`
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

        vec3 box = vec3(${Eu.toFixed(1)}, ${Xx.toFixed(1)}, ${Eu.toFixed(1)});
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
    `}),P=new za(S,M);P.frustumCulled=!1,P.renderOrder=4,i.add(P);const N=Ge.uPulse.value.set(0,0,0,0),U=new Float32Array(qo*3),F=new Float32Array(qo),Y=new Float32Array(qo);for(let W=0;W<qo;W++){const C=1-W/(qo-1);F[W]=W===0?44:12+C*22,Y[W]=W===0?1:Math.pow(C,1.55)*.72}const k=new Re;k.setAttribute("position",new ue(U,3)),k.setAttribute("aSize",new ue(F,1)),k.setAttribute("aAlpha",new ue(Y,1));const J=new fn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Li,uniforms:{uGlobalAlpha:{value:0},uPixelRatio:{value:1},uColor:{value:new Kt(10406143)},uTipColor:{value:new Kt(15911033)}},vertexShader:`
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
    `}),X=new za(k,J);X.visible=!1,X.frustumCulled=!1,X.renderOrder=9,i.add(X);const Q=new Float32Array(ti*3),ft=new Float32Array(ti*3),I=new Float32Array(ti*3),st=new Float32Array(ti),ct=new Float32Array(ti),R=new Float32Array(ti),rt=new Float32Array(ti);let Rt=0,Mt=0;const at=new Re;at.setAttribute("position",new ue(Q,3)),at.setAttribute("aColor",new ue(I,3)),at.setAttribute("aSize",new ue(R,1)),at.setAttribute("aAlpha",new ue(rt,1));const bt=new fn({transparent:!0,depthWrite:!1,blending:Li,uniforms:{uPixelRatio:{value:1}},vertexShader:`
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
    `}),Tt=new za(at,bt);Tt.visible=!1,Tt.frustumCulled=!1,Tt.renderOrder=7,i.add(Tt);function V(W,C,E,Z,ut,yt,mt,zt,Ut,q,St,tt,dt){for(let Nt=0;Nt<Z;Nt++){const xt=Rt;Rt=(Rt+1)%ti;const G=xt*3;Q[G+0]=W+(Math.random()-.5)*.25,Q[G+1]=C+(Math.random()-.5)*.25,Q[G+2]=E+(Math.random()-.5)*.25;const Gt=Math.random()*Math.PI*2,Ht=.15+Math.random()*.85,te=St*(.45+Math.random()*.75);ft[G+0]=Math.cos(Gt)*te,ft[G+1]=Ht*te,ft[G+2]=Math.sin(Gt)*te;const H=Math.random();I[G+0]=ut+(zt-ut)*H,I[G+1]=yt+(Ut-yt)*H,I[G+2]=mt+(q-mt)*H;const It=dt*(.65+Math.random()*.65);st[xt]=It,ct[xt]=It,R[xt]=tt*(.7+Math.random()*.7),rt[xt]=1}Mt=Math.min(ti,Mt+Z),Tt.visible=!0,at.attributes.position.needsUpdate=!0,at.attributes.aColor.needsUpdate=!0,at.attributes.aSize.needsUpdate=!0,at.attributes.aAlpha.needsUpdate=!0}function B(W){h=Si(h+(W||0),0,1)}function K(W,C){const E=W&&typeof W.x=="number"?W.x:t.position.x,Z=W&&typeof W.y=="number"?W.y:t.position.y-1,ut=W&&typeof W.z=="number"?W.z:t.position.z;if(o.set(E,Z,ut),N.set(E,ut,0,0),g=!0,p=0,C&&typeof C.x=="number"&&typeof C.z=="number"){l.set(E,Z+1.15,ut);const yt=C.x,mt=C.z,zt=typeof C.y=="number"?C.y+1.2:Z+1.2;a.set(yt-E,zt-l.y,mt-ut);const Ut=a.length(),q=Math.min(Ut,34);Ut>.5&&a.multiplyScalar(q/Ut),s.copy(l).add(a),c.copy(l).lerp(s,.5),c.y+=3+Math.min(4,q*.08),T=!0,_=!0,y=0,X.visible=!0}else T=!1,_=!1,X.visible=!1}function L(W,C){const E=1-W;C.x=E*E*l.x+2*E*W*c.x+W*W*s.x,C.y=E*E*l.y+2*E*W*c.y+W*W*s.y,C.z=E*E*l.z+2*E*W*c.z+W*W*s.z}const pt=[];function ot(W,C){!e||typeof e.on!="function"||(e.on(W,C),pt.push([W,C]))}ot("void:pulse",W=>{K(W?.origin,W?.targetPos),B(.28)}),ot("weapon:hit",W=>{const C=W?.result||W,E=!!C?.parried,Z=C?.point;let ut,yt,mt;Z&&typeof Z.x=="number"?(ut=Z.x,yt=typeof Z.y=="number"?Z.y:t.position.y,mt=Z.z):(t.getWorldPosition(u),t.getWorldDirection(r),ut=u.x+r.x*1.9,yt=u.y+r.y*1.9,mt=u.z+r.z*1.9),E?(V(ut,yt,mt,24,1,.88,.45,1,.98,.85,6.2,26,.52),B(.46)):(V(ut,yt,mt,16,.95,.36,.16,.72,.12,.12,4.8,20,.42),B(.32))}),ot("weapon:broken",()=>{t.getWorldPosition(u),t.getWorldDirection(r),V(u.x+r.x*.95,u.y+r.y*.95-.15,u.z+r.z*.95,26,.82,.86,.92,.95,.42,.18,4.2,24,.72),B(.65)}),ot("player:damage",()=>{t.getWorldPosition(u),t.getWorldDirection(r),V(u.x+r.x*.7,u.y+r.y*.7,u.z+r.z*.7,14,.78,.12,.12,.45,.04,.04,2.6,28,.42),B(.75)}),ot("portal:opened",W=>{const C=typeof W?.x=="number"?W.x:0,E=typeof W?.z=="number"?W.z:-24;V(C,3.2,E,38,1,.74,.28,.82,.22,.18,9.5,42,1.35),B(.55)}),ot("void:phase",W=>{const C=W?.index??0;B(.22+C*.07)});function Et(W,C,E,Z){const ut=Si(W||.016,.001,.05),yt=C||0,mt=Si(E?.progression?.voidCorruption??0,0,1),zt=typeof window<"u"?Math.min(window.devicePixelRatio||1,1.75):1;let Ut=1;if(E?.quality==="medium"?Ut=.65:E?.quality==="low"&&(Ut=.35),M.uniforms.uTime.value=yt,M.uniforms.uCorruption.value=mt,M.uniforms.uDensity.value=Ut,M.uniforms.uPixelRatio.value=zt,Z?M.uniforms.uPlayerPos.value.set(Z.x,typeof Z.y=="number"?Z.y:1.72,Z.z):t&&M.uniforms.uPlayerPos.value.copy(t.position),g){p+=ut;const dt=Si(p/m,0,1),Nt=1.5+Math.pow(dt,.72)*72;N.z=Nt,N.w=dt<.12?dt/.12:Math.pow(1-(dt-.12)/.88,1.45),p>=m&&(g=!1,N.w=0)}if(_&&T){y+=ut;const dt=Si(y/x,0,1),Nt=Si(Math.pow(dt/.72,.82),0,1),xt=k.attributes.position;for(let Gt=0;Gt<qo;Gt++){const Ht=Gt*.028,te=Si(Nt-Ht,0,1);L(te,a);const H=Math.sin(yt*7.5-Gt*.55)*.16*(1-dt*.4),It=Math.cos(yt*5.2-Gt*.4)*.14,lt=Gt*3;U[lt+0]=a.x+H,U[lt+1]=a.y+It+(dt>.72?Math.sin((dt-.72)*14)*.25:0),U[lt+2]=a.z-H*.6}xt.needsUpdate=!0;const G=dt<.1?dt/.1:dt>.76?1-(dt-.76)/.24:1;J.uniforms.uGlobalAlpha.value=Si(G,0,1),J.uniforms.uPixelRatio.value=zt,E?.progression?.portalOpen?(J.uniforms.uColor.value.setHex(15244349),J.uniforms.uTipColor.value.setHex(16773314)):(J.uniforms.uColor.value.setHex(10406143),J.uniforms.uTipColor.value.setHex(15911033)),y>=x&&(_=!1,X.visible=!1)}if(Mt>0){bt.uniforms.uPixelRatio.value=zt;let dt=0;const Nt=Math.exp(-ut*2.8);for(let xt=0;xt<ti;xt++){if(st[xt]<=0){rt[xt]=0;continue}if(st[xt]-=ut,st[xt]<=0){st[xt]=0,rt[xt]=0;continue}dt++;const G=xt*3;ft[G+0]*=Nt,ft[G+1]=ft[G+1]*Nt-6.8*ut,ft[G+2]*=Nt,Q[G+0]+=ft[G+0]*ut,Q[G+1]+=ft[G+1]*ut,Q[G+2]+=ft[G+2]*ut,rt[xt]=Si(st[xt]/Math.max(.05,ct[xt]),0,1)}Mt=dt,at.attributes.position.needsUpdate=!0,at.attributes.aAlpha.needsUpdate=!0,dt===0&&(Tt.visible=!1)}const q=!E||E.screen==="playing";h>0&&(h=Math.max(0,h-ut*1.65));const St=h*h,tt=q?St*5.2+(g&&p<.8?Math.sin(p/.8*Math.PI)*2.6:0):0;if(f+=(tt-f)*Math.min(1,ut*14),t){const dt=n+f;Math.abs(dt-d)>.02?(t.fov=dt,d=dt,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix()):Math.abs(f)<=.02&&d!==n&&(t.fov=n,d=n,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix()),q&&St>.001?(t.rotation.z=Math.sin(yt*47)*St*.028,v=!0):v&&(t.rotation.z=0,v=!1)}}function O(){h=0,f=0,g=!1,p=0,N.w=0,_=!1,y=0,T=!1,X.visible=!1;for(let W=0;W<ti;W++)st[W]=0,rt[W]=0;Mt=0,Tt.visible=!1,at.attributes.aAlpha.needsUpdate=!0,M.uniforms.uCorruption.value=0,t&&(t.fov=n,d=n,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix(),t.rotation.z=0,v=!1)}function ht(){for(let W=0;W<pt.length;W++){const[C,E]=pt[W];e&&typeof e.off=="function"&&e.off(C,E)}pt.length=0,i.remove(P),i.remove(X),i.remove(Tt),S.dispose(),M.dispose(),k.dispose(),J.dispose(),at.dispose(),bt.dispose()}return{update:Et,triggerPulseWave:K,addTrauma:B,reset:O,dispose:ht}}const n0={A:[.86,[[.42,0,0,1],[.44,.02,.86,1],[.16,.66,.72,.62]]],C:[.7,[[.66,.1,.3,0],[.32,0,.02,.36],[.02,.34,.06,.74],[.04,.72,.34,1],[.3,1,.7,.86]]],D:[.74,[[.06,0,.04,1],[0,.02,.46,.14],[.44,.12,.74,.52],[.74,.48,.42,.9],[.46,.88,0,1]]],E:[.62,[[.05,0,.03,1],[0,.03,.6,0],[.03,.49,.48,.46],[0,.98,.62,.95]]],Ê:[.62,[[.05,0,.03,1],[0,.03,.6,0],[.03,.49,.48,.46],[0,.98,.62,.95],[.12,-.12,.32,-.3],[.3,-.3,.52,-.12]]],I:[.12,[[.07,0,.05,1]]],M:[.96,[[.08,.02,0,1],[.08,0,.48,.66],[.46,.68,.86,0],[.86,0,.96,1]]],O:[.8,[[.4,0,0,.46],[0,.42,.38,1],[.34,1,.8,.54],[.8,.56,.38,0]]],P:[.64,[[.05,0,.03,1],[0,.02,.62,.22],[.64,.2,.04,.55]]],R:[.72,[[.05,0,.03,1],[0,.02,.64,.24],[.66,.22,.04,.52],[.1,.48,.72,1]]],S:[.66,[[.64,.1,.24,0],[.26,0,.03,.27],[.02,.25,.64,.7],[.66,.68,.34,1],[.38,1,0,.88]]],U:[.76,[[.02,0,.06,.8],[.04,.76,.36,1],[.32,1,.72,.76],[.7,.8,.76,0]]],V:[.84,[[0,0,.42,1],[.84,0,.4,1]]],Z:[.76,[[.02,.04,.76,0],[.76,0,0,.98],[0,.98,.76,.93]]]," ":[.4,[]]};function ec(i,t,e,n,o,s,r,a="#d8ccb0"){const c=o-e,l=s-n,u=Math.hypot(c,l)||1,h=-l/u,f=c/u,d=Math.max(10,Math.round(u/2.2)),v=(t()-.5)*u*.035,g=.16+t()*.2,p=[],m=[];let _=t(),y=t();for(let A=0;A<=d;A++){const w=A/d,S=w<g?Math.pow(w/g,.7):Math.pow(1-(w-g)/(1-g),.62);_+=(t()-.5)*.4-(_-.5)*.2,y+=(t()-.5)*.4-(y-.5)*.2;const M=e+c*w+h*v*Math.sin(Math.PI*w),P=n+l*w+f*v*Math.sin(Math.PI*w),N=t()<.018?r*.7*t():0;p.push([M+h*r*.5*S*(.75+_*.5)+h*N,P+f*r*.5*S*(.75+_*.5)+f*N]),m.push([M-h*r*.5*S*(.75+y*.5),P-f*r*.5*S*(.75+y*.5)])}const x=(A,w)=>{if(i.beginPath(),A.forEach(([S,M],P)=>P?i.lineTo(S,M):i.moveTo(S,M)),w)for(let S=w.length-1;S>=0;S--)i.lineTo(w[S][0],w[S][1])};x(p,m),i.closePath(),i.fillStyle=a,i.fill(),i.save(),i.clip();const T=p.map(([A,w],S)=>[A*.42+m[S][0]*.58,w*.42+m[S][1]*.58]),b=h*.5+f<0;x(b?p:m,T),i.closePath(),i.fillStyle="rgba(38, 28, 18, 0.5)",i.fill(),i.globalAlpha=.35,i.lineWidth=Math.max(.6,r*.05);for(let A=0;A<4;A++){const w=(t()-.5)*r*.7;i.beginPath(),i.moveTo(e+h*w,n+f*w),i.lineTo(o+h*(w+(t()-.5)*r*.3),s+f*w),i.strokeStyle=A&1?"#fff6dc":"#1c140c",i.stroke()}i.restore()}function Yx(i,t,{seed:e=7,tone:n,weight:o=.085,gap:s=.2,leading:r=1.3}={}){const a=fe(e),c=Math.min(2,window.devicePixelRatio||1),l=g=>[...g].reduce((p,m)=>p+((n0[m]?.[0]??.4)+s)*t,0),u=t*.38,h=Math.max(...i.map(l))+u*2,f=t*(1+r*(i.length-1))+u*2,d=document.createElement("canvas");d.width=Math.ceil(h*c),d.height=Math.ceil(f*c),d.style.width=`${h}px`,d.style.height=`${f}px`,d.style.margin=`${-u}px`;const v=d.getContext("2d");return v.scale(c,c),i.forEach((g,p)=>{let m=u;const _=u+p*r*t;for(const y of g){const[x,T]=n0[y]||n0[" "],b=t*(.96+a()*.1),A=t*(.95+a()*.12),w=(a()-.5)*t*.07;for(const[S,M,P,N]of T){const U=()=>(a()-.5)*t*.04,F=m+S*b+U(),Y=_+M*A+w+U(),k=m+P*b+U(),J=_+N*A+w+U(),X=Math.hypot(k-F,J-Y)||1,Q=(k-F)/X,ft=(J-Y)/X,I=3+Math.floor(a()*3);for(let st=0;st<I;st++){const ct=st===I-1,R=ct?0:(a()-.5)*t*.085,rt=-t*(.03+a()*.06),Rt=t*(ct?.05+a()*.08:a()*.2-.06),Mt=ct?0:(a()-.5)*t*.06;v.globalAlpha=ct?1:.5+a()*.4,ec(v,a,F+Q*rt-ft*R,Y+ft*rt+Q*R,k+Q*Rt-ft*(R+Mt),J+ft*Rt+Q*(R+Mt),t*o*(ct?.9+a()*.35:.22+a()*.34),n)}v.globalAlpha=1}m+=(x+s)*t}}),d}function $x(i,t,e,n){const o=Math.min(2,window.devicePixelRatio||1),s=30,r=150;i.width=r*o,i.height=s*o,i.style.width=`${r}px`,i.style.height=`${s}px`;const a=i.getContext("2d");a.scale(o,o);const c=fe(21);for(let l=0;l<e;l++){const u=Math.floor(l/5),h=l%5,f=7+u*66+h*11,d=[c()*3-1.5,c()*4-2,c()*3-1.5,c()*4-2],v=l<t;a.globalAlpha=v?1:.16;const g=fe(40+l);h<4?ec(a,g,f+d[0],4+d[1],f+d[2]-1,25+d[3],v?4.2:2,n):ec(a,g,f-48,21+d[1],f+3,7+d[3],v?4.2:2,n)}}function Zx(i,t,e,n=3){const o=Math.min(2,window.devicePixelRatio||1);i.width=t*o,i.height=e*o;const s=i.getContext("2d");s.scale(o,o);const r=fe(n);s.beginPath(),s.moveTo(16,5),s.lineTo(t-7,3+r()*3),s.lineTo(t-5,e-26);for(let c=t-5;c>14;c-=5+r()*9)s.lineTo(c,e-16-r()*9-Math.sin(c*.012)*8);for(let c=e-26;c>8;c-=17)s.lineTo(16-r()*3,c),s.lineTo(12,c-3),s.lineTo(20+r()*3,c-5),s.lineTo(21,c-11),s.lineTo(11+r()*3,c-12);s.closePath(),s.save(),s.shadowColor="rgba(0,0,0,.75)",s.shadowBlur=26,s.shadowOffsetY=12,s.fillStyle="#cfc6ab",s.fill(),s.restore(),s.clip(),s.strokeStyle="rgba(70, 96, 128, .34)",s.lineWidth=1;for(let c=74;c<e;c+=30)s.beginPath(),s.moveTo(0,c+.5),s.lineTo(t,c+.5+(r()-.5)),s.stroke();s.strokeStyle="rgba(158, 58, 52, .42)",s.beginPath(),s.moveTo(66.5,0),s.lineTo(66.5,e),s.stroke();for(let c=0;c<9;c++){const l=r()*t,u=r()*e,h=30+r()*130,f=s.createRadialGradient(l,u,h*.1,l,u,h),d=.05+r()*.13;f.addColorStop(0,`rgba(84, 62, 34, ${d*.5})`),f.addColorStop(.86,`rgba(84, 62, 34, ${d})`),f.addColorStop(1,"rgba(84, 62, 34, 0)"),s.fillStyle=f,s.fillRect(0,0,t,e)}for(const[c,l,u,h]of[[0,e*.49,t,e*.5],[t*.53,0,t*.52,e]]){const f=u-c>h-l,d=f?s.createLinearGradient(0,l-9,0,l+9):s.createLinearGradient(c-9,0,c+9,0);d.addColorStop(0,"rgba(40,28,14,0)"),d.addColorStop(.48,"rgba(40,28,14,.24)"),d.addColorStop(.52,"rgba(255,250,228,.3)"),d.addColorStop(1,"rgba(255,250,228,0)"),s.fillStyle=d,f?s.fillRect(0,l-9,t,18):s.fillRect(c-9,0,18,e)}const a=s.getImageData(0,0,i.width,i.height);for(let c=0;c<a.data.length;c+=4){if(!a.data[c+3])continue;const l=(r()+r()-1)*15;a.data[c]+=l,a.data[c+1]+=l,a.data[c+2]+=l*.9}s.putImageData(a,0,0)}const Kx=1,jx=new URLSearchParams(window.location.search).has("fps"),Jx=4.6,Qx=.7,t_=130,e_=1,n_="Do outro lado era estrada. Cinco da manhã, um caminhão passando. O motorista jurou que não tem mata nenhuma ali.",i_="Você não viu o que era.",Ds="#d6cbb0",o_="#a83a2c";function s_(i){let t=i;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function po(i){return Number.isFinite(i)?i<0?0:i>1?1:i:0}function Tu(i){const t=Math.max(0,Math.floor(i||0)),e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function r_(i){return i?typeof i=="string"?i.trim():typeof i=="object"&&typeof i.label=="string"?i.label.trim():"":""}function a_(i){if(!i)return"neutral";const t=String(i).toLowerCase();return t==="amber"||t==="shard"||t==="portal"||t==="gold"?"amber":t==="danger"||t==="crimson"||t==="error"||t==="warning"?"danger":t==="lore"||t==="info"?"info":"neutral"}const c_=[["WASD","anda"],["Shift","corre"],["C","agacha"],["E","pega, lê, abre"],["F","lanterna"],["Clique","facão"],["Q","pulso"],["Esc","para"]];function l_(i,t,e={}){if(!i)throw new Error("createUI requires a valid rootEl container.");i.innerHTML="",i.innerHTML=`
    <div class="fx-damage" aria-hidden="true"></div>

    <div class="hud-layer is-hidden">
      <canvas class="hud-tally" data-role="tally" aria-hidden="true"></canvas>
      <div class="hud-bearing" data-role="bearing" aria-hidden="true">
        <svg viewBox="0 0 24 30"><path d="M2 2.5 L6.5 1 L12.4 15.5 L18.8 0.6 L22 3.2 L13.6 22.8 L12.1 29 L10.4 22.4 Z"/></svg>
      </div>
      <div class="hud-fps${jx?"":" is-hidden"}" data-role="fps-badge"></div>
      <div class="hud-dot" data-role="reticle" aria-hidden="true"></div>
      <svg class="hud-pulse" data-role="pulse-box" viewBox="0 0 60 60" aria-hidden="true">
        <path data-role="pulse-fill" pathLength="1" d="M30 5.5 C43 4.6 55.2 16 54.6 30.4 C54.4 44 43.6 55 29.4 54.6 C15.6 54.4 5 43.4 5.4 29.6 C5.6 16.4 16.4 5.8 31.6 5.2"/>
      </svg>
      <div class="hud-prompt is-hidden" data-role="prompt"><b>E</b> <span data-role="prompt-text"></span></div>
      <div class="hud-body" data-role="vitals">
        ${[["health","vida"],["stamina","fôlego"],["sanity","lucidez"],["battery","pilha"],["blade","facão"]].map(([N,U])=>`<div class="stroke stroke--${N}" data-role="${N}"><span>${U}</span><i><u></u></i></div>`).join("")}
      </div>
    </div>

    <div class="toast-container" data-role="toasts" aria-live="polite"></div>

    <section class="screen title-overlay" data-role="title-overlay">
      <h1 class="carved" data-role="title-mark"><span class="sr">Ecos do Vazio</span></h1>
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
      <p class="aside">Melhor de fone, com a luz apagada.</p>
    </section>

    <section class="screen pause-overlay is-hidden" data-role="pause-overlay" role="dialog" aria-modal="true" aria-label="Jogo pausado">
      <h2 class="carved" data-role="pause-mark"><span class="sr">Parado</span></h2>
      <div class="menu">
        <button id="resume-btn" type="button">Voltar</button>
        <button id="restart-btn" type="button">Começar de novo</button>
        <div data-role="pause-options"></div>
      </div>
      <dl class="keys">${c_.map(([N,U])=>`<dt>${N}</dt><dd>${U}</dd>`).join("")}</dl>
    </section>

    <section id="end-overlay" class="screen is-hidden" role="dialog" aria-modal="true" aria-live="assertive">
      <h2 class="carved" data-role="end-mark"><span class="sr" data-role="end-title"></span></h2>
      <p class="end-message" data-role="end-message"></p>
      <p class="end-tally" data-role="end-tally"></p>
      <div class="menu"><button id="play-again-btn" type="button">Tentar de novo</button></div>
    </section>

    <section class="screen lore-overlay is-hidden" data-role="lore-overlay" role="dialog" aria-modal="true" aria-label="Bilhete">
      <article class="page">
        <canvas data-role="page" aria-hidden="true"></canvas>
        <h3 data-role="lore-title"></h3>
        <p data-role="lore-body"></p>
        <button id="close-lore-btn" type="button">Guardar <b>E</b></button>
      </article>
    </section>
  `;const n=N=>i.querySelector(N),o=N=>n(`[data-role="${N}"]`),s={fxDamage:n(".fx-damage"),muteBtn:n("#mute-btn"),hudLayer:n(".hud-layer"),tally:o("tally"),bearing:o("bearing"),fpsBadge:o("fps-badge"),pulseBox:o("pulse-box"),pulseFill:o("pulse-fill"),reticle:o("reticle"),prompt:o("prompt"),promptText:o("prompt-text"),toasts:o("toasts"),titleOverlay:o("title-overlay"),titleMark:o("title-mark"),titleOptions:o("title-options"),pauseOverlay:o("pause-overlay"),pauseMark:o("pause-mark"),pauseOptions:o("pause-options"),options:o("options"),qualitySelect:n("#quality-select"),startBtn:n("#start-game-btn"),resumeBtn:n("#resume-btn"),restartBtn:n("#restart-btn"),endOverlay:n("#end-overlay"),endMark:o("end-mark"),endTitle:o("end-title"),endMessage:o("end-message"),endTally:o("end-tally"),playAgainBtn:n("#play-again-btn"),loreOverlay:o("lore-overlay"),page:o("page"),loreTitle:o("lore-title"),loreBody:o("lore-body"),closeLoreBtn:n("#close-lore-btn")},r=Object.fromEntries(["health","stamina","sanity","battery","blade"].map(N=>{const U=o(N);return[N,{el:U,fill:U.querySelector("u"),value:-1,shown:null,hold:0,low:null}]}));function a(N,U,F,{low:Y=.3,hold:k=1.8,always:J=!1,step:X=.004}={}){Math.abs(U-N.value)>=X&&(N.value>=0&&(N.hold=k),N.value=U,N.fill.style.transform=`scaleX(${U.toFixed(3)})`),N.hold=Math.max(0,N.hold-F);const Q=J||N.hold>0||U<Y;Q!==N.shown&&N.el.classList.toggle("is-shown",N.shown=Q),U<Y!==N.low&&N.el.classList.toggle("is-low",N.low=U<Y)}function c(N,U,F){N.querySelector("canvas")?.remove();const Y=Math.max(...U.map(J=>J.length)),k=Math.min(window.innerHeight*.15,window.innerWidth*.86/(Y*.92));N.appendChild(Yx(U,k,F))}function l(){c(s.titleMark,["ECOS","DO VAZIO"],{seed:12,tone:Ds}),c(s.pauseMark,["PARADO"],{seed:5,tone:Ds}),u.endSignature&&c(s.endMark,u.endLines,{seed:9,tone:u.endTone})}const u={screen:"",muted:null,quality:"",shards:-1,fps:-1,pulseReady:null,promptText:"",loreKey:"",endSignature:"",endLines:[],endTone:Ds,behind:null,portal:null};l(),window.addEventListener("resize",l);const h=[];let f=0,d=0;function v(N,U="neutral"){const F=typeof N=="string"?N.trim():"";if(!F)return;for(;h.length>=Kx;)h.shift().el.remove();const Y=document.createElement("div");Y.className=`toast toast--${a_(U)}`,Y.textContent=F,s.toasts.appendChild(Y),h.push({el:Y,remaining:Jx,leaving:!1})}function g(){for(;h.length>0;)h.pop().el.remove()}function p(N){if(h.length===0)return;const U=Math.min(Math.max(N||0,0),.25);for(let F=h.length-1;F>=0;F-=1){const Y=h[F];Y.remaining-=U,!Y.leaving&&Y.remaining<=Qx&&(Y.leaving=!0,Y.el.classList.add("is-leaving")),Y.remaining<=0&&(Y.el.remove(),h.splice(F,1))}}function m(N,U){if(u.screen!==N&&(u.screen=N,s.titleOverlay.classList.toggle("is-hidden",N!=="title"),s.toasts.classList.toggle("is-hidden",N!=="playing"),s.hudLayer.classList.toggle("is-hidden",N!=="playing"),s.pauseOverlay.classList.toggle("is-hidden",N!=="paused"),s.endOverlay.classList.toggle("is-hidden",N!=="gameover"&&N!=="victory"),N==="title"?s.titleOptions.appendChild(s.options):N==="paused"&&s.pauseOptions.appendChild(s.options),N==="title"&&(g(),u.endSignature="")),N==="gameover"||N==="victory"){const F=U.progression||{},Y=`${N}|${U.deathReason||""}|${F.shardsCollected}|${Math.floor(U.elapsed||0)}`;if(u.endSignature!==Y){u.endSignature=Y;const k=N==="victory",J=F.shardsCollected??0;u.endLines=k?["VOCÊ","SAIU"]:["VOCÊ","MORREU"],u.endTone=k?Ds:o_,c(s.endMark,u.endLines,{seed:9,tone:u.endTone}),s.endOverlay.classList.toggle("is-gameover",!k),s.endTitle.textContent=k?"Você saiu":"Você morreu",s.endMessage.textContent=k?n_:U.deathReason||i_,s.endTally.textContent=k?`Levou ${Tu(U.elapsed)}.`:`Durou ${Tu(U.elapsed)}. Achou ${J} de ${Dt.TOTAL_SHARDS}.`,s.playAgainBtn.textContent=k?"Jogar outra vez":"Tentar de novo"}}}function _(N,U){if(!U)return;const F=Math.min(Math.max(N||0,0),.25),Y=U.screen||"title",k=U.player||{},J=U.inventory||{},X=U.combat||{},Q=U.progression||{};m(Y,U),U.quality&&u.quality!==U.quality&&(u.quality=U.quality,s.qualitySelect.value=U.quality);const ft=!!U.muted;u.muted!==ft&&(u.muted=ft,s.muteBtn.setAttribute("aria-pressed",String(ft)),s.muteBtn.textContent=ft?"Som desligado":"Som ligado");const I=Q.activeLore,st=I?`${I.title||""}|${I.body||""}`:"";if(u.loreKey!==st){u.loreKey=st;const O=!!I;if(s.loreOverlay.classList.toggle("is-hidden",!O),O){s.loreTitle.textContent=I.title||"",s.loreBody.textContent=I.body||"";const ht=s.page.parentElement.getBoundingClientRect();Zx(s.page,s.page.parentElement.offsetWidth||ht.width,s.page.parentElement.offsetHeight||ht.height,(I.body||"").length)}}const ct=Y==="playing",R=po((k.sanity??100)/(k.maxSanity||100)),rt=po((k.health??100)/(k.maxHealth||100)),Rt=ct?po((k.damageFlash??0)*.6+(rt<.35?(.35-rt)*.95:0)):0;if(s.fxDamage.style.opacity=Rt.toFixed(3),f>0&&(f=Math.max(0,f-F),f===0&&s.reticle.classList.remove("is-hit")),p(F),!ct)return;const Mt=Math.max(0,Math.min(Dt.TOTAL_SHARDS,Q.shardsCollected??0));u.shards!==Mt&&(u.shards=Mt,$x(s.tally,Mt,Dt.TOTAL_SHARDS,Ds));const at=s_((X.nearestShardBearing??0)*e_),bt=Math.max(-1,Math.min(1,at/(Math.PI*.5)));s.bearing.style.transform=`translate3d(${(bt*t_).toFixed(1)}px, 0, 0) rotate(${(-bt*38).toFixed(1)}deg)`;const Tt=Math.abs(at)>Math.PI*.5;u.behind!==Tt&&s.bearing.classList.toggle("is-behind",u.behind=Tt);const V=!!Q.portalOpen;if(u.portal!==V&&s.bearing.classList.toggle("is-portal",u.portal=V),d-=F,d<=0){d=.25;const O=Math.max(0,Math.round(U.fps??0));u.fps!==O&&(u.fps=O,s.fpsBadge.textContent=`${O} fps`)}const B=Math.max(0,X.pulseCooldown??0),K=B<=.02;K||(s.pulseFill.style.strokeDashoffset=po(B/Dt.PULSE_COOLDOWN).toFixed(3)),u.pulseReady!==K&&s.pulseBox.classList.toggle("is-cooling",!(u.pulseReady=K)),a(r.health,rt,F,{low:.5,hold:4}),a(r.stamina,po((k.stamina??100)/(k.maxStamina||100)),F,{low:.35,hold:.7}),a(r.sanity,R,F,{low:.45,hold:2.5,step:.02});const L=!!J.hasFlashlight,pt=po((J.battery??0)/Dt.FLASHLIGHT_MAX_BATTERY);a(r.battery,L?pt:1,F,{low:.25,hold:2.5,step:.1});const ot=J.hasWeapon?po((J.weaponDurability??0)/Dt.WEAPON_MAX_DURABILITY):1;a(r.blade,ot,F,{low:.21,hold:3});const Et=I?"":r_(Q.activePrompt);u.promptText!==Et&&(u.promptText=Et,s.prompt.classList.toggle("is-hidden",Et===""),s.reticle.classList.toggle("is-interactive",Et!==""),s.promptText.textContent=Et)}const y=()=>e.onStart?.(),x=()=>e.onResume?.(),T=()=>e.onRestart?.(),b=()=>e.onRestart?.(),A=()=>e.onMuteToggle?.(),w=()=>e.onCloseLore?.(),S=N=>e.onQualityChange?.(N.target.value);s.startBtn.addEventListener("click",y),s.resumeBtn.addEventListener("click",x),s.restartBtn.addEventListener("click",T),s.playAgainBtn.addEventListener("click",b),s.muteBtn.addEventListener("click",A),s.closeLoreBtn.addEventListener("click",w),s.qualitySelect.addEventListener("change",S);const M=[];t&&typeof t.on=="function"&&((U,F)=>{const Y=t.on(U,F);typeof Y=="function"?M.push(Y):typeof t.off=="function"&&M.push(()=>t.off(U,F))})("weapon:hit",()=>{f=.18,s.reticle.classList.add("is-hit")});function P(){s.startBtn.removeEventListener("click",y),s.resumeBtn.removeEventListener("click",x),s.restartBtn.removeEventListener("click",T),s.playAgainBtn.removeEventListener("click",b),s.muteBtn.removeEventListener("click",A),s.closeLoreBtn.removeEventListener("click",w),s.qualitySelect.removeEventListener("change",S);for(const N of M)N();M.length=0,window.removeEventListener("resize",l),g(),i.innerHTML=""}return{update:_,showToast:v,dispose:P}}const u_=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,ef=`
  uniform sampler2D tDepth;
  uniform mat4 uInvProj; uniform mat4 uCamWorld;
  vec3 viewPos(vec2 uv) {
    float z = texture2D(tDepth, uv).r;
    vec4 p = uInvProj * vec4(vec3(uv, z) * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`,h_=`
  #include <packing>
  varying vec2 vUv;
  ${ef}
  uniform mat4 uProj; uniform vec2 uRes; uniform float uTime; uniform float uFrame;
  uniform sampler2D tMoonShadow; uniform mat4 uMoonMat; uniform float uMoonOn; uniform vec3 uMoonCol;
  uniform sampler2D tSpotShadow; uniform mat4 uSpotMat; uniform float uSpotShadowOn;
  uniform vec3 uSpotPos; uniform vec3 uSpotDir; uniform vec3 uSpotCol; uniform vec2 uSpotCos;
  uniform vec4 uLampA; uniform vec3 uLampCol;
  uniform vec4 uPulse; uniform float uCorruption;
  uniform float uMist; uniform int uSteps; uniform float uAO;
  ${Sc}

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
      sum += mix(vec3(0.62, 0.70, 0.66), vec3(1.0, 0.62, 0.40), uCorruption) * ring * uPulse.w * smoothstep(1.0, 5.0, dist);
    }
    // Nothing right against the lens (hands, blade) should wear a veil of haze
    gl_FragColor = vec4(min(sum, vec3(8.0)) * smoothstep(0.45, 2.2, dist), ao);
  }
`,f_=`
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uPx;
  ${ef}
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
`,d_=`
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
`,p_=`
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uPx; uniform float uGain;
  void main() {
    vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
    c += (texture2D(tSrc, vUv + vec2(uPx.x, 0)).rgb + texture2D(tSrc, vUv - vec2(uPx.x, 0)).rgb
        + texture2D(tSrc, vUv + vec2(0, uPx.y)).rgb + texture2D(tSrc, vUv - vec2(0, uPx.y)).rgb) * 2.0;
    c += texture2D(tSrc, vUv + uPx).rgb + texture2D(tSrc, vUv - uPx).rgb
       + texture2D(tSrc, vUv + uPx * vec2(1, -1)).rgb + texture2D(tSrc, vUv + uPx * vec2(-1, 1)).rgb;
    gl_FragColor = vec4(c / 16.0 * uGain, 1.0);
  }
`,m_=`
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
    // Halation: strong light bleeds back through the film base as red
    col += texture2D(tBloom, uv).rgb * vec3(0.20, 0.13, 0.10);

    float vig = 1.0 - smoothstep(0.10, 0.62, r2 * (1.0 + 0.6 * uFear)) * (0.62 + 0.25 * uFear);
    col *= vig * uExposure;
    col = mix(col, col * vec3(1.35, 0.35, 0.28), uHurt * smoothstep(0.02, 0.40, r2));

    col = agx(col);
    // Pushed night stock: dense blacks, thin colour, moonlight that leans to grey-green
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    float sat = mix(0.74, 0.62, smoothstep(0.2, 0.8, uCorruption)) - 0.3 * uFear;
    vec3 thin = l + (col - l) * sat;
    vec3 tint = mix(vec3(0.90, 1.02, 0.96), vec3(1.10, 0.96, 0.90), uCorruption);
    col = pow(max(thin, 0.0), vec3(1.46)) * 1.12 * mix(tint, vec3(1.03, 1.0, 0.93), smoothstep(0.08, 0.6, l));
    col = clamp(agxEotf(col), 0.0, 1.0);

    // Grain has a size: clumps about 1/900 of the frame, strongest in the lower mids
    float cell = max(uRes.y / 900.0, 1.0);
    vec2 gp = gl_FragCoord.xy / cell + fract(uTime * 0.37) * 911.0;
    vec2 gi = floor(gp), gf = fract(gp);
    float g = mix(mix(h12(gi), h12(gi + vec2(1, 0)), gf.x), mix(h12(gi + vec2(0, 1)), h12(gi + vec2(1, 1)), gf.x), gf.y) - 0.5;
    col += g * (0.055 + 0.05 * uFear) * (0.30 + 1.1 * smoothstep(0.0, 0.22, l)) * (1.0 - 0.75 * smoothstep(0.35, 0.9, l));
    gl_FragColor = vec4(col, 1.0);
  }
`,i0={high:{samples:4,steps:18,ao:1,half:.5},medium:{samples:2,steps:12,ao:1,half:.4},low:{samples:0,steps:7,ao:0,half:.3}};function g_(i){const t=new Qr,e=new Js(-1,1,1,-1,0,1),n=new De(new Rn(2,2));n.frustumCulled=!1,t.add(n);const o=(U,F)=>new fn({vertexShader:u_,fragmentShader:U,uniforms:F,depthTest:!1,depthWrite:!1,blending:fi}),s=new fs(new Uint8Array([255,255,255,255]),1,1);s.needsUpdate=!0;const r={tDepth:{value:null},uInvProj:{value:new se},uCamWorld:{value:new se}},a=o(h_,{...r,uProj:{value:new se},uRes:{value:new Ft},uTime:Ge.uTime,uPulse:Ge.uPulse,uCorruption:Ge.uCorruption,uFrame:{value:0},tMoonShadow:{value:s},uMoonMat:{value:new se},uMoonOn:{value:0},uMoonCol:{value:new Kt},tSpotShadow:{value:s},uSpotMat:{value:new se},uSpotShadowOn:{value:0},uSpotPos:{value:new z},uSpotDir:{value:new z(0,0,-1)},uSpotCol:{value:new Kt(0,0,0)},uSpotCos:{value:new Ft(.9,.95)},uLampA:{value:new Te},uLampCol:{value:new Kt(0,0,0)},uMist:{value:1},uSteps:{value:16},uAO:{value:1}}),c=o(f_,{...r,tSrc:{value:null},uPx:{value:new Ft}}),l=o(d_,{tSrc:{value:null},uPx:{value:new Ft},uFirst:{value:0}}),u=o(p_,{tSrc:{value:null},uPx:{value:new Ft},uGain:{value:1}});u.blending=Li,u.transparent=!0;const h=o(m_,{tColor:{value:null},tScatter:{value:null},tBloom:{value:null},uTime:Ge.uTime,uCorruption:Ge.uCorruption,uExposure:{value:1},uFear:{value:0},uHurt:{value:0},uSharp:{value:.35},uRes:{value:new Ft}});let f=i0.high,d=null,v=null,g=null,p=[],m=2,_=2,y=0;const x=(U,F)=>new si(Math.max(2,Math.floor(U)),Math.max(2,Math.floor(F)),{type:Ni,depthBuffer:!1});function T(){for(const U of[d,v,g,...p])U&&(U.depthTexture?.dispose(),U.dispose());p=[]}function b(){T(),d=new si(m,_,{type:Ni,samples:f.samples}),d.depthTexture=new pc(m,_,Ji),v=x(m*f.half,_*f.half),g=x(m*f.half,_*f.half);for(let U=1;U<=4;U++)p.push(x(m/2**U,_/2**U));a.uniforms.uSteps.value=f.steps,a.uniforms.uAO.value=f.ao,h.uniforms.uRes.value.set(m,_)}function A(U,F){U=Math.max(2,Math.floor(U)),F=Math.max(2,Math.floor(F)),!(U===m&&F===_&&d)&&(m=U,_=F,b())}function w(U){f=i0[U]||i0.high,d&&b()}function S(U,F){n.material=U,i.setRenderTarget(F),i.render(t,e)}const M=new z,P=new z;function N(U,F,Y){const k=i.autoClear;i.info.autoReset=!1,i.info.reset(),i.setRenderTarget(d),i.autoClear=!0,i.render(U,F),i.shadowMap.autoUpdate=!1,i.autoClear=!1;const{moon:J,spot:X,lamp:Q,fear:ft,hurt:I,exposure:st,mist:ct}=Y;r.tDepth.value=d.depthTexture,r.uInvProj.value.copy(F.projectionMatrixInverse),r.uCamWorld.value.copy(F.matrixWorld);const R=a.uniforms;R.uProj.value.copy(F.projectionMatrix),R.uRes.value.set(v.width,v.height),R.uFrame.value=y=(y+1)%8,R.uMist.value=ct;const rt=J.castShadow&&J.shadow.map;R.uMoonOn.value=rt?1:0,R.tMoonShadow.value=rt?rt.texture:s,R.uMoonMat.value.copy(J.shadow.matrix),R.uMoonCol.value.copy(J.color).multiplyScalar(J.intensity*.2);const Rt=X&&X.visible&&X.intensity>.01;if(R.uSpotCol.value.setRGB(0,0,0),Rt){X.getWorldPosition(M),X.target.getWorldPosition(P),R.uSpotPos.value.copy(M),R.uSpotDir.value.copy(P).sub(M).normalize(),R.uSpotCol.value.copy(X.color).multiplyScalar(X.intensity*.03),R.uSpotCos.value.set(Math.cos(X.angle),Math.cos(X.angle*(1-X.penumbra)));const at=X.castShadow&&X.shadow.map;R.uSpotShadowOn.value=at?1:0,R.tSpotShadow.value=at?at.texture:s,R.uSpotMat.value.copy(X.shadow.matrix)}R.uLampA.value.set(Q.position.x,Q.position.y,Q.position.z,1),R.uLampCol.value.copy(Q.color).multiplyScalar(Q.intensity*.1),S(a,v),c.uniforms.tSrc.value=v.texture,c.uniforms.uPx.value.set(1/v.width,1/v.height),S(c,g);for(let at=0;at<p.length;at++){const bt=at===0?d:p[at-1];l.uniforms.tSrc.value=bt.texture,l.uniforms.uPx.value.set(1/bt.width,1/bt.height),l.uniforms.uFirst.value=at===0?1:0,S(l,p[at])}for(let at=p.length-1;at>0;at--){u.uniforms.tSrc.value=p[at].texture;const bt=at===p.length-1?2:1;u.uniforms.uPx.value.set(bt/p[at].width,bt/p[at].height),u.uniforms.uGain.value=at===p.length-1?1.7:1,S(u,p[at-1])}const Mt=h.uniforms;Mt.tColor.value=d.texture,Mt.tScatter.value=g.texture,Mt.tBloom.value=p[0].texture,Mt.uFear.value=ft,Mt.uHurt.value=I,Mt.uExposure.value=st,S(h,null),i.shadowMap.autoUpdate=!0,i.autoClear=k}return{render:N,setSize:A,setQuality:w,dispose(){T();for(const U of[a,c,l,u,h])U.dispose()}}}const Is=1/60,v_=.05,Au=4;function Ve(i){return Number((Number.isFinite(i)?i:0).toFixed(2))}function wi(i){return Number((Number.isFinite(i)?i:0).toFixed(3))}function x_(){const i=document.getElementById("game-canvas"),t=document.getElementById("ui-root");if(!i||!t)throw new Error("Elementos obrigatórios #game-canvas ou #ui-root não encontrados.");return{canvas:i,uiRoot:t}}function __(){const{canvas:i,uiRoot:t}=x_(),e=m2(),n=ql("high"),o=new wv({canvas:i,antialias:!1,powerPreference:"high-performance"});o.toneMapping=Di,o.shadowMap.type=Ru,o.outputColorSpace=rn,o.setSize(window.innerWidth,window.innerHeight);const s=new Qr,r=new An(72,window.innerWidth/Math.max(1,window.innerHeight),.05,420);r.rotation.order="YXZ",s.add(r);const a=Number(new URLSearchParams(window.location.search).get("tex"))||1,c=J2(s,e,n.quality,o,a),l=g_(o),u=wx(s,c,e),h=Ux(r,s,i,e),f=Wx(e),d=qx(s,r,e);function v(O){const ht=Object.prototype.hasOwnProperty.call(Dt.QUALITY_PRESETS,O)?O:"high",W=Dt.QUALITY_PRESETS[ht];n.quality=ht,l.setQuality(ht),o.shadowMap.enabled=!!W.shadows,o.shadowMap.needsUpdate=!0,c.setQuality(W),h.setShadows(!!W.shadows),m()}let g=1,p=!1;function m(){const O=Dt.QUALITY_PRESETS[n.quality]||Dt.QUALITY_PRESETS.high;o.setPixelRatio(Math.min(window.devicePixelRatio||1,O.pixelRatio)*g),o.setSize(window.innerWidth,Math.max(1,window.innerHeight)),l.setSize(i.width,i.height)}o.shadowMap.enabled=!!Dt.QUALITY_PRESETS[n.quality].shadows,c.registerSpotShadow(h.flashlight),m();const _=new z(Dt.SPAWN_POS.x,Dt.PLAYER.EYE_HEIGHT,Dt.SPAWN_POS.z),y=new z(0,0,-1),x=new z(0,5.2,6);let T=0,b=0,A=0,w=performance.now(),S=0,M=!1,P=!1,N=0,U=!1,F=new URLSearchParams(window.location.search).has("freeze"),Y=60,k=-3;function J(){const O=n.player,ht=Math.cos(O.pitch);_.set(O.x,O.y,O.z),y.set(-Math.sin(O.yaw)*ht,Math.sin(O.pitch),-Math.cos(O.yaw)*ht)}function X(O){const ht=Math.sin(O*.16)*7,W=31.2+Math.cos(O*.12)*2.8,E=c.getHeightAt(ht,W)+3.45+Math.sin(O*.23)*.35;r.position.set(ht,E,W);const Z=r.aspect>1.2?-6.4:0;x.set(Z+Math.sin(O*.11)*1.4,5.2+Math.cos(O*.15)*.25,6),r.lookAt(x),r.rotation.order="YXZ",_.set(ht,E,W)}function Q(){if(!(!i||typeof i.requestPointerLock!="function"))try{const O=i.requestPointerLock();O&&typeof O.catch=="function"&&O.catch(()=>{})}catch{}}function ft(){try{document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}catch{}}function I(){const O=n.quality,ht=n.muted,W=ql(O);n.screen="playing",n.quality=O,n.muted=ht,n.elapsed=0,n.deathReason="",Object.assign(n.stats,W.stats),Object.assign(n.player,W.player),Object.assign(n.inventory,W.inventory),Object.assign(n.combat,W.combat),Object.assign(n.progression,W.progression),n.progression.collectedShardIds=[],b=0,A=0,S=0,c.reset(),u.reset(),d.reset(),h.reset(n),h.setPosition(Dt.SPAWN_POS.x,Dt.SPAWN_POS.z,0,.05),J(),c.update(0,T,n,_)}function st(){if(!P){P=!0;try{f.init(),f.setMuted(n.muted),n.screen==="title"?(n.screen="playing",n.progression.activeLore=null,n.progression.activePrompt=null,n.deathReason="",b=0,A=0,S=0,h.update(.016,b,n,c,u),h.setPosition(Dt.SPAWN_POS.x,Dt.SPAWN_POS.z,0,.05),J(),c.update(0,b,n,_),Q(),e.emit("game:start",{quality:n.quality}),bt.showToast("Tem uma casa ali. Com luz acesa.")):n.screen==="paused"&&ct()}finally{P=!1}}}function ct(){n.screen==="paused"&&(n.screen="playing",A=0,w=performance.now(),Q(),e.emit("game:resume",{}))}function R(){if(!M){M=!0;try{f.init(),f.setMuted(n.muted),I(),Q(),e.emit("game:restart",{quality:n.quality}),bt.showToast("De novo aqui.")}finally{M=!1}}}const rt=()=>{f.init(),f.setMuted(n.muted)};window.addEventListener("pointerdown",rt,{once:!0}),window.addEventListener("keydown",rt,{once:!0});function Rt(){n.muted=!n.muted,f.setMuted(n.muted),e.emit("audio:toggle",{muted:n.muted})}function Mt(){n.progression.activeLore&&(n.progression.activeLore=null,e.emit("lore:close",{}))}function at(O){v(O),e.emit("quality:change",{quality:n.quality})}const bt=l_(t,e,{onStart:st,onResume:ct,onRestart:R,onQualityChange:at,onMuteToggle:Rt,onCloseLore:Mt}),Tt=[];function V(O,ht){Tt.push(e.on(O,ht))}V("item:pickup",O=>{if(!O)return;if(O.message){bt.showToast(O.message,O.tone||"info");return}const ht=Dt.TOTAL_SHARDS-(O.shardsCollected??n.progression.shardsCollected),W={flashlight:"Funciona. F liga e desliga.",weapon:"Cego, mas serve. Clique pra golpear.",whetstone:"Pronto. Mais cinco golpes.",battery:"Pilha.",shard:ht===9?"É um pedaço do arco. Faltam nove. Q mostra o que tem em volta.":[8,6,5,3,2].includes(ht)?`Faltam ${["","","dois","três","","cinco","seis","","oito"][ht]}.`:""}[O.type];W&&bt.showToast(W)}),V("weapon:broken",()=>{bt.showToast("Quebrou. Preciso de uma pedra de amolar.","danger")}),V("void:phase",O=>{const ht=["","O chão está abrindo.","Tem coisa caindo do céu. Devagar.","Ele sabe que falta um."][O?.index??n.progression.voidPhaseIndex];ht&&bt.showToast(ht)}),V("portal:opened",()=>{bt.showToast("O arco acendeu. Corre.","danger")}),V("lore:open",()=>{ft()}),V("lore:close",()=>{n.progression.activeLore=null}),V("game:pause",()=>{n.screen==="playing"&&(n.screen="paused",ft())}),V("game:resume",()=>{n.screen==="paused"&&(n.screen="playing",A=0)}),V("game:start",()=>{!P&&n.screen==="title"&&st()}),V("game:restart",()=>{M||R()}),V("game:victory",()=>{n.screen="victory",ft()}),V("game:gameover",()=>{n.screen="gameover",ft()});function B(){const O=window.innerWidth,ht=Math.max(1,window.innerHeight);r.aspect=O/ht,r.updateProjectionMatrix(),m(),F&&L()}window.addEventListener("resize",B),X(0),c.update(0,0,n,_),h.update(.016,0,n,c,u),bt.update(0,n);const K={moon:c.lights.moon,lamp:c.lights.lamp,spot:h.flashlight,fear:0,hurt:0,exposure:1,mist:1};function L(){const O=n.player,ht=n.screen==="playing"||n.screen==="paused",W=ht?Math.max(0,1-O.sanity/55)*.55:0;K.fear=Math.min(1,Math.max(W,ht?(O.staticIntensity||0)*.8:0)),K.hurt=ht?Math.min(1,(O.damageFlash||0)*.7+Math.max(0,.35-O.health/100)):0,K.exposure=1.18,l.render(s,r,K),c.afterRender(),n.drawCalls=o.info.render.calls}function pt(O){if(n.screen==="title"){T+=O,X(T),h.update(O,T,n,c,u),c.update(O,T,n,_),d.update(O,T,n,_),f.update(O,T,n);return}if(n.screen==="paused"){T+=O,f.update(O,T,n);return}if(n.screen!=="playing"){T+=O,h.update(O,T,n,c,u),c.update(O,T,n,_),d.update(O,T,n,_),f.update(O,T,n);return}if(n.progression.activeLore!==null){const ht=n.inventory.battery,W=n.inventory.flashlightOn,C=n.combat.pulseCooldown,E=n.combat.swingCooldown;h.update(O,b,n,c,u),n.inventory.battery=ht,n.inventory.flashlightOn=W,n.combat.pulseCooldown=C,n.combat.swingCooldown=E,f.update(O,b,n);return}if(b+=O,n.elapsed=b,h.update(O,b,n,c,u),n.screen==="playing")if(J(),u.update(O,b,n,_,y),n.player.health<=0&&n.screen==="playing")n.player.health=0,n.deathReason||(n.deathReason="Ele chegou antes."),n.screen="gameover",ft(),e.emit("game:gameover",{reason:n.deathReason});else{const ht=n.player.sirenRumble||0;ht>.35&&ht>S+.14&&d.addTrauma((ht-.25)*.24),S=ht}c.update(O,b,n,_),d.update(O,b,n,_),f.update(O,b,n,u.creatures)}function ot(O){if(U||(N=requestAnimationFrame(ot),F))return;const ht=Math.max(0,(O-w)*.001);if(w=O,ht>5e-4&&ht<1){const E=1/ht;if(Y=Y*.9+E*.1,n.fps=Math.round(Y),k+=ht,!p&&k>1.2){k=0;const Z=Y<50?g*.88:Y>58.5?g*1.05:g,ut=Math.min(1,Math.max(.5,Z));Math.abs(ut-g)>.02&&(g=ut,m())}}const W=Math.min(ht,v_);A+=W;let C=0;for(;A>=Is&&C<Au;)pt(Is),A-=Is,C++;C===Au&&(A=0),L(),bt.update(W,n)}window.render_game_to_text=()=>{const O=n.player,ht=n.progression,W=$0(ht.shardsCollected),C={screen:n.screen,elapsed:Ve(n.elapsed),fps:n.fps,drawCalls:n.drawCalls,player:{x:Ve(O.x),y:Ve(O.y),z:Ve(O.z),yaw:wi(O.yaw),pitch:wi(O.pitch),health:Ve(O.health),stamina:Ve(O.stamina),sanity:Ve(O.sanity),isCrouching:!!O.isCrouching,isSprinting:!!O.isSprinting},inventory:{hasFlashlight:!!n.inventory.hasFlashlight,flashlightOn:!!n.inventory.flashlightOn,battery:Ve(n.inventory.battery),hasWeapon:!!n.inventory.hasWeapon,weaponName:n.inventory.weaponName,weaponDurability:n.inventory.weaponDurability,maxDurability:n.inventory.maxDurability},combat:{swingCooldown:wi(n.combat.swingCooldown),swingProgress:wi(n.combat.swingProgress),isSwinging:!!n.combat.isSwinging,pulseCooldown:wi(n.combat.pulseCooldown),pulseActiveTimer:wi(n.combat.pulseActiveTimer),nearestShardBearing:wi(n.combat.nearestShardBearing)},progression:{shardsCollected:ht.shardsCollected,totalShards:ht.totalShards,voidPhaseIndex:ht.voidPhaseIndex??W.index,voidPhaseName:ht.voidPhaseName||W.name,portalOpen:!!ht.portalOpen,activePrompt:ht.activePrompt?.label||null,hasActiveLore:!!ht.activeLore},stats:{monstersRepelled:n.stats.monstersRepelled,hitsLanded:n.stats.hitsLanded,notesRead:n.stats.notesRead,distanceWalked:Ve(n.stats.distanceWalked)},monsters:u.creatures.map(E=>({id:E.id,type:E.type,state:E.state,dist:Ve(E.distanceToPlayer),x:Ve(E.x),z:Ve(E.z),revealed:E.revealedTimer>0,isWindingUp:!!E.isWindingUp}))};return JSON.stringify(C)},window.advanceTime=(O=1e3/60)=>{const ht=Number.isFinite(O)&&O>0?O:16.666666666666668,W=Math.max(1,Math.round(ht/(1e3/60)));for(let C=0;C<W;C++)pt(Is);L(),bt.update(W*Is,n)},window.__VOID_DEBUG__={audio:()=>f.inspect(),freeze(O=!0){F=O,p=O,O&&(g=1,m())},triangles:()=>o.info.render.triangles,scene:s,teleportPlayer(O,ht,W=0,C=0){return h.setPosition(O,ht,W,C),J(),c.update(0,b,n,_),L(),bt.update(0,n),{x:Ve(n.player.x),y:Ve(n.player.y),z:Ve(n.player.z),yaw:wi(n.player.yaw),pitch:wi(n.player.pitch)}},setExternalInput(O){h.setExternalInput(O)},getWorldInfo(){return{interactables:c.interactables.map(O=>({id:O.id,type:O.type,label:O.label,x:Ve(O.x),y:Ve(O.y),z:Ve(O.z),collected:!!O.collected,...O.shardName?{shardName:O.shardName}:{}})),landmarks:Dt.LANDMARKS,portalPos:Dt.PORTAL_POS}},collectShard(O,ht=!0){const W=c.consumeInteractable(O,n);return ht&&(c.update(0,b,n,_),L(),bt.update(0,n)),W},placeCreatureNearPlayer(O,ht=2){const W=u.creatures,C=W.find(q=>q.type===O&&q.state!=="FLEEING")||W.find(q=>q.type===O)||W[0];if(!C)return null;const E=n.player,Z=-Math.sin(E.yaw),ut=-Math.cos(E.yaw),yt=Number.isFinite(ht)?ht:2,mt=Ce.clamp(E.x+Z*yt,-130,Dt.WORLD_HALF-5),zt=Ce.clamp(E.z+ut*yt,-130,Dt.WORLD_HALF-5),Ut=c.getHeightAt(mt,zt);return C.x=mt,C.z=zt,C.y=Ut,C.state="STALK",C.staggerTimer=0,C.fleeTimer=0,C.windupTimer=0,C.isWindingUp=!1,C.attackCooldown=1.25,C.distanceToPlayer=Math.hypot(E.x-mt,E.z-zt),C._yaw=Math.atan2(E.x-mt,E.z-zt),C.mesh&&(C.mesh.position.set(mt,Ut,zt),C.mesh.rotation.y=C._yaw,C.mesh.visible=!0),L(),{id:C.id,type:C.type,state:C.state,x:Ve(mt),z:Ve(zt),dist:Ve(C.distanceToPlayer)}},forceDamage(O){const ht=Math.max(0,Number(O)||0);return n.player.health=Math.max(0,n.player.health-ht),n.player.damageFlash=Math.min(1,(n.player.damageFlash||0)+.9),e.emit("player:damage",{amount:ht,source:"debug"}),n.player.health<=0&&n.screen==="playing"&&(n.deathReason=n.deathReason||"Consumido pelas trevas (teste).",n.screen="gameover",ft(),e.emit("game:gameover",{reason:n.deathReason})),bt.update(0,n),L(),{health:Ve(n.player.health),screen:n.screen}},setWeaponDurability(O){const ht=n.inventory.maxDurability||Dt.WEAPON_MAX_DURABILITY,W=Math.max(0,Math.min(ht,Math.floor(Number(O)||0)));return n.inventory.hasWeapon=!0,n.inventory.weaponDurability=W,bt.update(0,n),{hasWeapon:n.inventory.hasWeapon,weaponDurability:n.inventory.weaponDurability,maxDurability:ht}},getState(){return{screen:n.screen,quality:n.quality,muted:n.muted,elapsed:n.elapsed,fps:n.fps,drawCalls:n.drawCalls,deathReason:n.deathReason,stats:{...n.stats},player:{...n.player},inventory:{...n.inventory},combat:{...n.combat},progression:{...n.progression,collectedShardIds:[...n.progression.collectedShardIds]}}}};function Et(){if(!U){U=!0,N&&cancelAnimationFrame(N),window.removeEventListener("resize",B),window.removeEventListener("beforeunload",Et);for(const O of Tt)O();Tt.length=0,h.dispose(),d.dispose(),f.dispose(),bt.dispose(),l.dispose(),o.dispose()}}window.addEventListener("beforeunload",Et),L(),w=performance.now(),N=requestAnimationFrame(ot)}function M_(){const i=document.getElementById("boot");try{__(),i&&(i.classList.add("is-done"),setTimeout(()=>i.remove(),1e3))}catch(t){if(console.error(t),i){i.textContent="Não foi possível abrir a floresta neste navegador.";const e=document.createElement("small");e.textContent="O jogo precisa de WebGL 2. Ative a aceleração de hardware ou tente outro navegador.",i.appendChild(e)}}}requestAnimationFrame(()=>setTimeout(M_,0));
